////////////////////////////////////////////////////////////
// PLATFORM (Universal: web | vk | ok)
// - Works both on external live server and inside VK / OK
// - Safe platform detection
// - Safe save/load with timeout fallback
// - Safe ads bridge
// - Audio pause/resume integration
////////////////////////////////////////////////////////////

(function () {
  'use strict';

  const STORAGE = {
    LOCAL_PROGRESS_KEY: 'game_progress',
    LOCAL_PROGRESS_META_KEY: 'game_progress_meta',
    VK_PROGRESS_KEY: 'game_progress'
  };

  const TIMEOUTS = {
    INIT: 1200,
    STORAGE: 1000,
    VK_AD: 12000,
    OK_AD: 12000
  };

  const Platform = {
    name: 'web',
    lang: 'ru',
    isReady: false,

    _initPromise: null,
    _pauseReasons: new Set(),

    _vkBridge: null,
    _okReady: false,
    _okAdCallbacks: [],
    _readySent: false,
    _audioUnlocked: false,
    _audioPausedByVisibility: false,
    _adInProgress: false,

    _listeners: {},

    ////////////////////////////////////////////////////////////
    // HELPERS
    ////////////////////////////////////////////////////////////

    _withTimeout(promise, timeoutMs) {
      return Promise.race([
        promise,
        new Promise(function (_, reject) {
          setTimeout(function () {
            reject(new Error('timeout'));
          }, timeoutMs);
        })
      ]);
    },

    _getQueryParams() {
      const out = {};
      try {
        const usp = new URLSearchParams(window.location.search);
        usp.forEach(function (value, key) {
          out[key] = value;
        });
      } catch (e) {}
      return out;
    },

    _normalizeLang(lang) {
      const value = String(lang || 'ru').toLowerCase().slice(0, 2);
      if (value === 'ru' || value === 'en' || value === 'tr') return value;
      return 'ru';
    },

    ////////////////////////////////////////////////////////////
    // DETECT
    ////////////////////////////////////////////////////////////

    _hasVKBridgeObject() {
      return !!(window.vkBridge && typeof window.vkBridge.send === 'function');
    },

    _hasOKObject() {
      return !!(window.FAPI && typeof window.FAPI.init === 'function');
    },

    _hasVKLaunchParams() {
      const params = this._getQueryParams();

      return !!(
        params.vk_app_id ||
        params.vk_platform ||
        params.vk_viewer_id ||
        params.sign ||
        params.vk_are_notifications_enabled
      );
    },

    _hasOKLaunchParams() {
      const params = this._getQueryParams();

      return !!(
        params.logged_user_id ||
        params.session_key ||
        params.session_secret_key ||
        params.application_key ||
        params.api_server ||
        params.apiconnection
      );
    },

    _hasVK() {
      return this._hasVKBridgeObject() && this._hasVKLaunchParams();
    },

    _hasOK() {
      return this._hasOKObject() && this._hasOKLaunchParams();
    },

    _detectPlatform() {
      if (this._hasVK()) return 'vk';
      if (this._hasOK()) return 'ok';
      return 'web';
    },

    ////////////////////////////////////////////////////////////
    // INIT
    ////////////////////////////////////////////////////////////

    init() {
      if (this.isReady) {
        return Promise.resolve(this.name);
      }

      if (this._initPromise) {
        return this._initPromise;
      }

      const self = this;

      this._initPromise = (async function () {
        self.name = self._detectPlatform();

        if (self.name === 'vk') {
          await self._initVK();
        } else if (self.name === 'ok') {
          self._initOK();
        } else {
          self._initWeb();
        }

        self.isReady = true;
        return self.name;
      })().catch(function () {
        self.name = 'web';
        self._initWeb();
        self.isReady = true;
        return self.name;
      });

      return this._initPromise;
    },

    async _initVK() {
      this._vkBridge = window.vkBridge;

      try {
        await this._withTimeout(
          this._vkBridge.send('VKWebAppInit'),
          TIMEOUTS.INIT
        );
      } catch (e) {
        // Even if VK init failed, keep platform as vk only if launch params exist.
      }

      this.lang = this._detectVKLanguage();
      document.documentElement.lang = this.lang;

      this._bindVKEvents();
      this._setProgressMeta({ mode: 'vk_storage' });
    },

    _initOK() {
      this._vkBridge = window.vkBridge;
      this._installOKCallbackBridge();

      try {
        const okParams = this._getOKRequestParameters();

        if (okParams && Object.keys(okParams).length) {
          window.FAPI.init(
            okParams.api_server || '',
            okParams.apiconnection || okParams.session_key || '',
            okParams.app_key || okParams.application_key || ''
          );
          this._okReady = true;
        }
      } catch (e) {
        this._okReady = false;
      }

      this.lang = this._detectOKLanguage();
      document.documentElement.lang = this.lang;

      if (!this._getProgressMeta()) {
        this._setProgressMeta({ mode: 'local' });
      }
    },

    _initWeb() {
      const navLang = navigator.language ? navigator.language.slice(0, 2) : 'ru';
      this.lang = this._normalizeLang(navLang || 'ru');
      document.documentElement.lang = this.lang;

      if (!this._getProgressMeta()) {
        this._setProgressMeta({ mode: 'local' });
      }
    },

    async gameReady() {
      if (this._readySent) return;
      await this.init();
      this._readySent = true;
    },

    ////////////////////////////////////////////////////////////
    // LANGUAGE
    ////////////////////////////////////////////////////////////

    _detectVKLanguage() {
      const params = this._getQueryParams();

      return this._normalizeLang(
        params.vk_language ||
        params.language ||
        navigator.language ||
        'ru'
      );
    },

    _detectOKLanguage() {
      const params = this._getQueryParams();

      return this._normalizeLang(
        params.lang ||
        params.application_language ||
        params.application_lang ||
        navigator.language ||
        'ru'
      );
    },

    ////////////////////////////////////////////////////////////
    // VK EVENTS
    ////////////////////////////////////////////////////////////

    _bindVKEvents() {
      if (!this._vkBridge || typeof this._vkBridge.subscribe !== 'function') {
        return;
      }

      try {
        this._vkBridge.subscribe((event) => {
          if (!event || !event.detail) return;

          const type = event.detail.type;

          if (
            type === 'VKWebAppViewHide' ||
            type === 'VKWebAppWindowBlur'
          ) {
            this.pauseAudio('vk_visibility');
          }

          if (
            type === 'VKWebAppViewRestore' ||
            type === 'VKWebAppWindowFocus'
          ) {
            this.resumeAudio('vk_visibility');
            scheduleResumeResize();
          }
        });
      } catch (e) {}
    },

    ////////////////////////////////////////////////////////////
    // OK CALLBACKS
    ////////////////////////////////////////////////////////////

    _installOKCallbackBridge() {
      const self = this;
      const prevCallback = window.API_callback;

      window.API_callback = function (method, result, data) {
        try {
          self._handleOKCallback(method, result, data);
        } catch (e) {}

        if (typeof prevCallback === 'function') {
          try {
            prevCallback(method, result, data);
          } catch (e) {}
        }
      };
    },

    _handleOKCallback(method, result, data) {
      if (method !== 'showAd' && method !== 'loadAd' && method !== 'showLoadedAd') {
        return;
      }

      const callbacks = this._okAdCallbacks.slice();

      callbacks.forEach(function (entry) {
        try {
          entry(method, result, data);
        } catch (e) {}
      });
    },

    _pushOKAdCallback(handler) {
      this._okAdCallbacks.push(handler);

      return () => {
        this._okAdCallbacks = this._okAdCallbacks.filter(function (cb) {
          return cb !== handler;
        });
      };
    },

    _getOKRequestParameters() {
      try {
        if (
          window.FAPI &&
          window.FAPI.Util &&
          typeof window.FAPI.Util.getRequestParameters === 'function'
        ) {
          return window.FAPI.Util.getRequestParameters() || {};
        }
      } catch (e) {}

      return this._getQueryParams();
    },

    ////////////////////////////////////////////////////////////
    // STORAGE META
    ////////////////////////////////////////////////////////////

    _setProgressMeta(meta) {
      try {
        localStorage.setItem(
          STORAGE.LOCAL_PROGRESS_META_KEY,
          JSON.stringify(meta || {})
        );
      } catch (e) {}
    },

    _getProgressMeta() {
      try {
        const raw = localStorage.getItem(STORAGE.LOCAL_PROGRESS_META_KEY);
        return raw ? JSON.parse(raw) : null;
      } catch (e) {
        return null;
      }
    },

    ////////////////////////////////////////////////////////////
    // SAVE / LOAD
    ////////////////////////////////////////////////////////////

    async saveProgress(data) {
      await this.init();

      if (this.name === 'vk' && this._vkBridge) {
        try {
          await this._withTimeout(
            this._vkBridge.send('VKWebAppStorageSet', {
              key: STORAGE.VK_PROGRESS_KEY,
              value: JSON.stringify(data || {})
            }),
            TIMEOUTS.STORAGE
          );

          this._setProgressMeta({ mode: 'vk_storage' });
          return;
        } catch (e) {
          // fallback below
        }
      }

      try {
        localStorage.setItem(STORAGE.LOCAL_PROGRESS_KEY, JSON.stringify(data || null));
        this._setProgressMeta({ mode: 'local' });
      } catch (e) {}
    },

    async loadProgress() {
      await this.init();

      if (this.name === 'vk' && this._vkBridge) {
        try {
          const res = await this._withTimeout(
            this._vkBridge.send('VKWebAppStorageGet', {
              keys: [STORAGE.VK_PROGRESS_KEY]
            }),
            TIMEOUTS.STORAGE
          );

          if (
            res &&
            Array.isArray(res.keys) &&
            res.keys.length > 0 &&
            res.keys[0] &&
            res.keys[0].value
          ) {
            return JSON.parse(res.keys[0].value);
          }

          return null;
        } catch (e) {
          // fallback below
        }
      }

      try {
        const raw = localStorage.getItem(STORAGE.LOCAL_PROGRESS_KEY);
        return raw ? JSON.parse(raw) : null;
      } catch (e) {
        return null;
      }
    },

    ////////////////////////////////////////////////////////////
    // AUDIO
    ////////////////////////////////////////////////////////////

    unlockAudio() {
      if (this._audioUnlocked) return;
      this._audioUnlocked = true;
      this._emit('audioUnlock');
      tryResumeWebAudio();
    },

    pauseAudio(reason) {
      const r = reason || 'unknown';
      const wasPaused = this._pauseReasons.size > 0;
      this._pauseReasons.add(r);

      if (!wasPaused) {
        this._emit('audioPause', { reason: r });
      }
    },

    resumeAudio(reason) {
      const r = reason || 'unknown';
      const wasPaused = this._pauseReasons.size > 0;

      if (wasPaused) {
        this._pauseReasons.delete(r);
      }

      if (this._pauseReasons.size === 0 && wasPaused) {
        this._emit('audioResume', { reason: r });
      }
    },

    ////////////////////////////////////////////////////////////
    // ADS
    ////////////////////////////////////////////////////////////

    async showAd({ onOpen, onClose, onError } = {}) {
      await this.init();

      if (this._adInProgress) {
        if (typeof onError === 'function') onError();
        return;
      }

      if (this.name === 'vk') {
        return this._showVKInterstitial({ onOpen, onClose, onError });
      }

      if (this.name === 'ok') {
        return this._showOKInterstitial({ onOpen, onClose, onError });
      }

      if (typeof onClose === 'function') onClose();
    },

    async _showVKInterstitial({ onOpen, onClose, onError } = {}) {
      if (!this._vkBridge) {
        if (typeof onError === 'function') onError();
        return;
      }

      this._adInProgress = true;
      this.pauseAudio('ad');

      if (typeof onOpen === 'function') {
        try { onOpen(); } catch (e) {}
      }

      try {
        const res = await this._withTimeout(
          this._vkBridge.send('VKWebAppShowNativeAds', {
            ad_format: 'interstitial'
          }),
          TIMEOUTS.VK_AD
        );

        this._adInProgress = false;
        this.resumeAudio('ad');
        scheduleResumeResize();

        if (res && (res.result === true || typeof res.result === 'undefined')) {
          if (typeof onClose === 'function') onClose();
          return;
        }

        if (typeof onError === 'function') onError();
      } catch (e) {
        this._adInProgress = false;
        this.resumeAudio('ad');
        scheduleResumeResize();

        if (typeof onError === 'function') onError();
      }
    },

    async _showOKInterstitial({ onOpen, onClose, onError } = {}) {
      if (!this._vkBridge) {
        if (typeof onError === 'function') onError();
        return;
      }

      this._adInProgress = true;
      this.pauseAudio('ad');

      if (typeof onOpen === 'function') {
        try { onOpen(); } catch (e) {}
      }

      const finishClose = () => {
        this._adInProgress = false;
        this.resumeAudio('ad');
        scheduleResumeResize();

        if (typeof onClose === 'function') onClose();
      };

      const finishError = () => {
        this._adInProgress = false;
        this.resumeAudio('ad');
        scheduleResumeResize();

        if (typeof onError === 'function') onError();
      };

      try {
        try {
          await this._withTimeout(
            this._vkBridge.send('VKWebAppCheckNativeAds', {
              ad_format: 'interstitial'
            }),
            TIMEOUTS.OK_AD
          );
        } catch (e) {
          // Check may be unsupported in some OK environments.
          // Still try the actual ad call required by moderation.
        }

        const res = await this._withTimeout(
          this._vkBridge.send('VKWebAppShowNativeAds', {
            ad_format: 'interstitial'
          }),
          TIMEOUTS.OK_AD
        );

        if (res && (res.result === true || typeof res.result === 'undefined')) {
          finishClose();
          return;
        }

        finishError();
      } catch (e) {
        finishError();
      }
    },

    async showInterstitial() {
      return this.showAd({});
    },

        ////////////////////////////////////////////////////////////
    // BANNER ADS
    ////////////////////////////////////////////////////////////

    async showBanner({ position, onOpen, onClose, onError } = {}) {
      await this.init();

      position = position || 'bottom';

      if (this.name === 'vk') {
        return this._showVKBanner({ position, onOpen, onError });
      }

      if (this.name === 'ok') {
        return this._showOKBanner({ position, onOpen, onError });
      }

      if (typeof onError === 'function') onError();
    },

    async hideBanner({ onClose, onError } = {}) {
      await this.init();

      if (this.name === 'vk') {
        return this._hideVKBanner({ onClose, onError });
      }

      if (this.name === 'ok') {
        return this._hideOKBanner({ onClose, onError });
      }

      if (typeof onClose === 'function') onClose();
    },

    async _showVKBanner({ position, onOpen, onError } = {}) {
      if (!this._vkBridge) {
        if (typeof onError === 'function') onError();
        return;
      }

      try {
        await this._withTimeout(
          this._vkBridge.send('VKWebAppShowBannerAd', {
            banner_location: position || 'bottom',
            banner_align: position || 'bottom'
          }),
          TIMEOUTS.VK_AD
        );

        if (typeof onOpen === 'function') onOpen();
      } catch (e) {
        if (typeof onError === 'function') onError(e);
      }
    },

    async _hideVKBanner({ onClose, onError } = {}) {
      if (!this._vkBridge) {
        if (typeof onError === 'function') onError();
        return;
      }

      try {
        await this._withTimeout(
          this._vkBridge.send('VKWebAppHideBannerAd'),
          TIMEOUTS.VK_AD
        );

        if (typeof onClose === 'function') onClose();
      } catch (e) {
        if (typeof onError === 'function') onError(e);
      }
    },

    async _showOKBanner({ position, onOpen, onError } = {}) {
      if (!window.FAPI || typeof window.FAPI.invokeUIMethod !== 'function') {
        if (typeof onError === 'function') onError();
        return;
      }

      try {
        // OK сначала запускает поиск баннера.
        window.FAPI.invokeUIMethod('requestBannerAds');

        // Небольшая пауза, чтобы SDK успел найти баннер.
        setTimeout(function () {
          try {
            window.FAPI.invokeUIMethod('showBannerAds');

            if (typeof onOpen === 'function') onOpen();
          } catch (e) {
            if (typeof onError === 'function') onError(e);
          }
        }, 600);
      } catch (e) {
        if (typeof onError === 'function') onError(e);
      }
    },

    async _hideOKBanner({ onClose, onError } = {}) {
      if (!window.FAPI || typeof window.FAPI.invokeUIMethod !== 'function') {
        if (typeof onError === 'function') onError();
        return;
      }

      try {
        window.FAPI.invokeUIMethod('hideBannerAds');

        if (typeof onClose === 'function') onClose();
      } catch (e) {
        if (typeof onError === 'function') onError(e);
      }
    },

    ////////////////////////////////////////////////////////////
    // EVENTS
    ////////////////////////////////////////////////////////////

    on(event, cb) {
      if (!this._listeners[event]) this._listeners[event] = [];
      this._listeners[event].push(cb);
    },

    _emit(event, payload) {
      (this._listeners[event] || []).forEach(function (cb) {
        try {
          cb(payload);
        } catch (e) {}
      });
    }
  };

  //////////////////////////////////////////////////////////////
  // RESIZE / VISIBILITY HELPERS
  //////////////////////////////////////////////////////////////

  var __platformResumeResizeTimer = null;

  function scheduleResumeResize() {
    clearTimeout(__platformResumeResizeTimer);
    __platformResumeResizeTimer = setTimeout(function () {
      try { refreshDPR(); } catch (e) {}
      try { resizeGameFunc(); } catch (e) {}
    }, 120);
  }

  function handleShown() {
    Platform._audioPausedByVisibility = false;
    tryResumeWebAudio();
    Platform.resumeAudio('visibility');
  }

  function trySuspendWebAudio() {
    try {
      if (window.createjs && createjs.WebAudioPlugin && createjs.WebAudioPlugin.context) {
        const ctx = createjs.WebAudioPlugin.context;
        if (ctx.state === 'running') {
          ctx.suspend();
        }
      }
    } catch (e) {}
  }

  function handleHidden() {
    Platform._audioPausedByVisibility = true;
    trySuspendWebAudio();
    Platform.pauseAudio('visibility');
  }

  function tryResumeWebAudio() {
    try {
      if (
        window.createjs &&
        createjs.WebAudioPlugin &&
        createjs.WebAudioPlugin.context
      ) {
        const ctx = createjs.WebAudioPlugin.context;
        if (ctx.state === 'suspended') {
          ctx.resume();
        }
      }
    } catch (e) {}
  }

  //////////////////////////////////////////////////////////////
  // GLOBAL BINDINGS
  //////////////////////////////////////////////////////////////

  document.addEventListener('visibilitychange', function () {
    if (document.hidden) handleHidden();
    else handleShown();
  });

  window.addEventListener('blur', handleHidden);
  window.addEventListener('focus', handleShown);

  window.addEventListener('pagehide', handleHidden);
  window.addEventListener('pageshow', handleShown);

  document.addEventListener('pointerdown', function () {
    Platform.unlockAudio();
  }, { once: true, passive: true });

  window.Platform = Platform;
})();