////////////////////////////////////////////////////////////
// ADS MANAGER
// Universal ad logic for VK / OK via Platform.showAd()
// Banner ads via Platform.showBanner() / Platform.hideBanner()
////////////////////////////////////////////////////////////

(function () {
	'use strict';

	// ===== CONFIG =====
	var AD_COOLDOWN = 90 * 1000; // 90 seconds between interstitial ads
	var SESSION_KEY = '__ads_session_started';
	var LAST_AD_TIME_KEY = '__ads_last_time';

	// ===== STATE =====
	var sessionStarted = false;
	var lastAdTime = 0;
	var adInProgress = false;

	var bannerVisible = false;
	var bannerInProgress = false;
	var lastBannerPlacement = null;

	// ===== STORAGE HELPERS =====
	function safeSessionGet(key) {
		try {
			return sessionStorage.getItem(key);
		} catch (e) {
			return null;
		}
	}

	function safeSessionSet(key, value) {
		try {
			sessionStorage.setItem(key, value);
		} catch (e) {}
	}

	function safeLocalGet(key) {
		try {
			return localStorage.getItem(key);
		} catch (e) {
			return null;
		}
	}

	function safeLocalSet(key, value) {
		try {
			localStorage.setItem(key, value);
		} catch (e) {}
	}

	// ===== INIT =====
	function initAdsSession() {
		sessionStarted = true;
		safeSessionSet(SESSION_KEY, '1');
	}

	function loadState() {
		sessionStarted = safeSessionGet(SESSION_KEY) === '1';

		var storedTime = parseInt(safeLocalGet(LAST_AD_TIME_KEY), 10);
		lastAdTime = isNaN(storedTime) ? 0 : storedTime;
	}

	function saveLastAdTime() {
		lastAdTime = Date.now();
		safeLocalSet(LAST_AD_TIME_KEY, String(lastAdTime));
	}

	// ===== CONDITIONS =====
	function isFirstGameInSession() {
		return !sessionStarted;
	}

	function isCooldownPassed() {
		return (Date.now() - lastAdTime) >= AD_COOLDOWN;
	}

	function isInterstitialReady() {
		return !!(window.Platform && typeof window.Platform.showAd === 'function');
	}

	function isBannerReady() {
		return !!(
			window.Platform &&
			typeof window.Platform.showBanner === 'function' &&
			typeof window.Platform.hideBanner === 'function'
		);
	}

	function canShowAd() {
		if (adInProgress) return false;
		if (isFirstGameInSession()) return false;
		if (!isCooldownPassed()) return false;
		if (!isInterstitialReady()) return false;
		return true;
	}

	// ===== CALLBACK GUARD =====
	function once(fn) {
		var called = false;

		return function () {
			if (called) return;
			called = true;
			fn.apply(null, arguments);
		};
	}

	// ===== INTERSTITIAL ADS =====
	/**
	 * tryShowAd
	 * Universal interstitial call.
	 * First game in session -> no ad.
	 * Cooldown respected.
	 * Gameplay must never be blocked if ad fails.
	 *
	 * @param {Function} callback
	 */
	window.tryShowAd = function (callback) {
		if (typeof callback !== 'function') {
			callback = function () {};
		}

		var done = once(function () {
			callback();
		});

		// IMPORTANT:
		// No ad on first game start in current browser session.
		// Just mark session as started and continue gameplay.
		if (!sessionStarted) {
			initAdsSession();
			done();
			return;
		}

		// Skip ad if conditions are not met.
		if (!canShowAd()) {
			done();
			return;
		}

		adInProgress = true;

		try {
			window.Platform.showAd({
				onOpen: function () {
					if (window.GAEvents) {
						GAEvents.adShow('interstitial', 'between_screens');
					}
				},

				onClose: function () {
					adInProgress = false;
					saveLastAdTime();

					if (window.GAEvents) {
						GAEvents.design('ads:close:interstitial:between_screens');
					}

					done();
				},

				onError: function () {
					adInProgress = false;

					if (window.GAEvents) {
						GAEvents.adFail('interstitial', 'between_screens');
					}

					// If ad failed — do not block gameplay.
					done();
				}
			});
		} catch (e) {
			adInProgress = false;

			if (window.GAEvents) {
				GAEvents.adFail('interstitial', 'between_screens');
			}

			done();
		}
	};

	// ===== BANNER ADS =====
	/**
	 * showBannerAd
	 * Shows sticky banner on supported platforms.
	 *
	 * @param {String} placement Usually 'bottom' or 'top'
	 */
	window.showBannerAd = function (placement) {
		placement = placement || 'bottom';

		if (bannerVisible && lastBannerPlacement === placement) {
			return;
		}

		if (bannerInProgress) {
			return;
		}

		if (!isBannerReady()) {
			console.warn('[ADS] Banner API is not available');

			if (window.GAEvents) {
				GAEvents.adFail('banner', placement);
			}

			return;
		}

		bannerInProgress = true;
		lastBannerPlacement = placement;

		try {
			var result = window.Platform.showBanner({
				placement: placement,
				position: placement
			});

			if (result && typeof result.then === 'function') {
				result.then(function () {
					bannerVisible = true;
					bannerInProgress = false;

					if (window.GAEvents) {
						GAEvents.adShow('banner', placement);
					}

					console.log('[ADS] Banner shown:', placement);
				}).catch(function (err) {
					bannerVisible = false;
					bannerInProgress = false;
					lastBannerPlacement = null;

					if (window.GAEvents) {
						GAEvents.adFail('banner', placement);
					}

					console.warn('[ADS] Banner show failed:', err);
				});
			} else {
				bannerVisible = true;
				bannerInProgress = false;

				if (window.GAEvents) {
					GAEvents.adShow('banner', placement);
				}

				console.log('[ADS] Banner shown:', placement);
			}
		} catch (e) {
			bannerVisible = false;
			bannerInProgress = false;
			lastBannerPlacement = null;

			if (window.GAEvents) {
				GAEvents.adFail('banner', placement);
			}

			console.warn('[ADS] Banner show error:', e);
		}
	};

	/**
	 * hideBannerAd
	 * Hides sticky banner on supported platforms.
	 */
	window.hideBannerAd = function () {
		if (!bannerVisible && !bannerInProgress) {
			return;
		}

		if (!isBannerReady()) {
			bannerVisible = false;
			bannerInProgress = false;
			lastBannerPlacement = null;
			console.warn('[ADS] Banner API is not available');
			return;
		}

		try {
			var result = window.Platform.hideBanner();

			if (result && typeof result.then === 'function') {
				result.then(function () {
					bannerVisible = false;
					bannerInProgress = false;
					lastBannerPlacement = null;

					console.log('[ADS] Banner hidden');
				}).catch(function (err) {
					// Even if platform hide failed, reset local state
					// so the game does not get stuck.
					bannerVisible = false;
					bannerInProgress = false;
					lastBannerPlacement = null;

					console.warn('[ADS] Banner hide failed:', err);
				});
			} else {
				bannerVisible = false;
				bannerInProgress = false;
				lastBannerPlacement = null;

				console.log('[ADS] Banner hidden');
			}
		} catch (e) {
			bannerVisible = false;
			bannerInProgress = false;
			lastBannerPlacement = null;

			console.warn('[ADS] Banner hide error:', e);
		}
	};

	window.isBannerAdVisible = function () {
		return bannerVisible;
	};

	// ===== OPTIONAL HELPERS =====
	window.AdsManager = {
		canShowAd: canShowAd,

		isFirstGameInSession: isFirstGameInSession,

		getLastAdTime: function () {
			return lastAdTime;
		},

		resetSession: function () {
			sessionStarted = false;

			try {
				sessionStorage.removeItem(SESSION_KEY);
			} catch (e) {}
		},

		isInterstitialInProgress: function () {
			return adInProgress;
		},

		isBannerVisible: function () {
			return bannerVisible;
		},

		showBanner: function (placement) {
			window.showBannerAd(placement || 'bottom');
		},

		hideBanner: function () {
			window.hideBannerAd();
		}
	};

	// ===== BOOT =====
	loadState();

})();