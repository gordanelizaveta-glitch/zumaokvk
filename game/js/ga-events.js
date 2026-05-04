(function () {
  var GAME_KEY = "df2f058d40a0f77ef8c634239c1d7b0d";
  var SECRET_KEY = "77b2e432139e211606ae1ff55941965bb0607255";
  var BUILD = "1.0.0";
  var DEBUG = true;

  var sessionStartTime = Date.now();
  var loadingStartTime = window.__gameLoadStartTime || Date.now();
  var levelStartTime = null;

  function ready() {
  return typeof window.GameAnalytics === "function" &&
    GAME_KEY !== "PASTE_GAME_KEY_HERE" &&
    SECRET_KEY !== "PASTE_SECRET_KEY_HERE";
}

  function ga() {
    if (!ready()) return;

    try {
      window.GameAnalytics.apply(null, arguments);
    } catch (e) {
      if (DEBUG) console.warn("[GA]", e);
    }
  }

  function levelName(levelIndex) {
    return "level_" + String(Number(levelIndex) + 1).padStart(2, "0");
  }

  function stageName(stageIndex) {
    return "stage_" + String(Number(stageIndex) + 1).padStart(2, "0");
  }

  function secondsSince(time) {
    return Math.round((Date.now() - time) / 1000);
  }

  function detectDeviceType() {
    var ua = navigator.userAgent || "";

    if (/tablet|ipad|playbook|silk/i.test(ua)) return "tablet";
    if (/mobile|iphone|ipod|android/i.test(ua)) return "mobile";

    return "desktop";
  }

  function detectOS() {
    var ua = navigator.userAgent || "";

    if (/android/i.test(ua)) return "android";
    if (/iphone|ipad|ipod/i.test(ua)) return "ios";
    if (/windows/i.test(ua)) return "windows";
    if (/mac os/i.test(ua)) return "macos";
    if (/linux/i.test(ua)) return "linux";

    return "other";
  }

  function safe(message) {
    return String(message || "unknown_error").substring(0, 800);
  }

window.GAEvents = {
  init: function () {
    if (!ready()) {
      console.warn("[GA] Вставь GAME_KEY и SECRET_KEY в js/ga-events.js");
      return;
    }

    ga("setEnabledInfoLog", DEBUG);
    ga("configureBuild", BUILD);
    ga("initialize", GAME_KEY, SECRET_KEY);

    this.design("game:open");
    this.design("device:type:" + detectDeviceType());
    this.design("device:os:" + detectOS());
  },

  design: function (eventId, value) {
    if (typeof value === "number") {
      ga("addDesignEvent", eventId, value);
    } else {
      ga("addDesignEvent", eventId);
    }
  },

  error: function (message) {
    ga("addErrorEvent", "Error", safe(message));
  },

  loadingComplete: function () {
    this.design("performance:loading_complete", secondsSince(loadingStartTime));
  },

  menuMode: function (mode) {
    this.design("menu:mode:" + mode);
  },

  maxLevelReached: function (levelNumber) {
    levelNumber = Number(levelNumber) || 0;

    if (levelNumber <= 0) return;

    var levelId = "level_" + String(levelNumber).padStart(2, "0");

    // Событие для распределения игроков по максимальному достигнутому уровню
    this.design("player:max_level_reached:" + levelId);

    // Числовое значение — удобно для среднего / максимального достигнутого уровня
    this.design("player:max_level_reached_value", levelNumber);
  },

  storyOpen: function (levelIndex, slidesCount) {
    this.design("story:open:" + levelName(levelIndex));
    this.design("story:slides_count", Number(slidesCount) || 0);
  },

  storyNext: function (levelIndex, slideIndex) {
    this.design(
      "story:next:" +
      levelName(levelIndex) +
      ":slide_" +
      String(Number(slideIndex) + 1)
    );
  },

  storySkip: function (levelIndex, slideIndex) {
    this.design(
      "story:skip:" +
      levelName(levelIndex) +
      ":slide_" +
      String(Number(slideIndex) + 1)
    );
  },

  storyComplete: function (levelIndex) {
    this.design("story:complete:" + levelName(levelIndex));
  },

  levelStart: function (mode, levelIndex, stageIndex) {
    levelStartTime = Date.now();

    if (mode === "level") {
      ga("addProgressionEvent", "Start", "levels", "normal", levelName(levelIndex));
    } else {
      ga("addProgressionEvent", "Start", "endless", "stage", stageName(stageIndex));
    }
  },

  levelEnd: function (type, mode, levelIndex, stageIndex, score) {
    var playTimeSec = levelStartTime ? secondsSince(levelStartTime) : 0;
    var status = type === "gameover" ? "Fail" : "Complete";

    score = Number(score) || 0;

    if (mode === "level") {
      ga("addProgressionEvent", status, "levels", "normal", levelName(levelIndex), score);
      this.design("time:level:" + levelName(levelIndex), playTimeSec);
    } else {
      ga("addProgressionEvent", status, "endless", "stage", stageName(stageIndex), score);
      this.design("time:endless:" + stageName(stageIndex), playTimeSec);
    }
  },

  fullGameComplete: function () {
    this.design("game:full_complete", secondsSince(sessionStartTime));
  },

  adShow: function (type, placement) {
    type = type || "interstitial";
    placement = placement || "unknown";

    if (type === "banner") {
      ga("addAdEvent", "Show", "Banner", "platform", placement);
    } else if (type === "rewarded") {
      ga("addAdEvent", "Show", "RewardedVideo", "platform", placement);
    } else {
      ga("addAdEvent", "Show", "Interstitial", "platform", placement);
    }

    this.design("ads:show:" + type + ":" + placement);
  },

  adFail: function (type, placement) {
    type = type || "interstitial";
    placement = placement || "unknown";

    if (type === "banner") {
      ga("addAdEvent", "FailedShow", "Banner", "platform", placement);
    } else if (type === "rewarded") {
      ga("addAdEvent", "FailedShow", "RewardedVideo", "platform", placement);
    } else {
      ga("addAdEvent", "FailedShow", "Interstitial", "platform", placement);
    }

    this.design("ads:fail:" + type + ":" + placement);
  }
};

  window.addEventListener("error", function (event) {
    var file = event.filename ? " | " + event.filename.split("/").pop() : "";
    var line = event.lineno ? ":" + event.lineno : "";

    window.GAEvents.error((event.message || "JS error") + file + line);
  });

  window.addEventListener("unhandledrejection", function (event) {
    var reason = event.reason && (
      event.reason.stack ||
      event.reason.message ||
      event.reason
    );

    window.GAEvents.error("Promise rejection: " + safe(reason));
  });

  window.GAEvents.init();
})();