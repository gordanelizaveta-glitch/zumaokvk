////////////////////////////////////////////////////////////
// SOUND (CreateJS) + Platform audio gate
// Universal audio layer for web / VK / OK
////////////////////////////////////////////////////////////

const enableDesktopAudio = true; // audio for desktop
const enableMobileAudio = true;  // audio for mobile and tablet

const muteSoundOn = false; // mute sound by default
const muteMusicOn = false; // mute music by default

var audioOn;
var soundMute = muteSoundOn;
var musicMute = muteMusicOn;
var currentMusicId = null;

$.sound = {};
var soundID = 0;
var soundPushArr = [];
var soundLoopPushArr = [];
var musicPushArr = [];

// ===== Platform audio gate =====
window.__audioUnlocked = false;
window.__audioPausedByPlatform = false;

function isSoundAllowed() {
	return !soundMute;
}

function isMusicAllowed() {
	return !musicMute;
}

function isCreateJSAudioReady() {
	return !!(window.createjs && createjs.Sound);
}

(function initSoundSystem() {
	try {
		var isMobile = false;

		if (typeof MobileDetect !== 'undefined') {
			var md = new MobileDetect(window.navigator.userAgent);
			isMobile = !!(md.mobile() || md.tablet());
		}

		if (typeof isDesktop !== 'undefined') {
			isMobile = !isDesktop;
		}

		audioOn = isMobile ? enableMobileAudio : enableDesktopAudio;

		if (audioOn && isCreateJSAudioReady()) {
			try {
				createjs.Sound.registerPlugins([
					createjs.WebAudioPlugin,
					createjs.HTMLAudioPlugin
				]);
			} catch (e) {}
		}
	} catch (e) {
		audioOn = false;
	}
})();

(function bindPlatformAudioEvents() {
	if (!window.Platform || typeof Platform.on !== 'function') return;

	Platform.on('audioUnlock', function () {
		window.__audioUnlocked = true;

		tryResumeWebAudio();

		// silent warmup
		try {
			if (isCreateJSAudioReady()) {
				createjs.Sound.play('soundButton', { volume: 0 });
			}
		} catch (e) {}

		if (currentMusicId && isMusicAllowed() && !window.__audioPausedByPlatform) {
			try {
				_forceRestoreCurrentMusic();
			} catch (e) {}
		}
	});

	Platform.on('audioPause', function () {
		window.__audioPausedByPlatform = true;

		try {
			_pauseAllInstances();
		} catch (e) {}
	});

	Platform.on('audioResume', function () {
		window.__audioPausedByPlatform = false;
		if (!window.__audioUnlocked) return;

		function reviveAudio() {
			if (window.__audioPausedByPlatform) return;

			tryResumeWebAudio();

			try {
				_resumeAllInstances();
			} catch (e) {}

			try {
				_forceRestoreCurrentMusic();
			} catch (e) {}
		}

		reviveAudio();
		setTimeout(reviveAudio, 100);
		setTimeout(reviveAudio, 350);
		setTimeout(reviveAudio, 700);
	});
})();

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

function _pauseAllInstances() {
	for (var i = 0; i < soundPushArr.length; i++) {
		var id = soundPushArr[i];
		if ($.sound[id]) $.sound[id].paused = true;
	}

	for (var j = 0; j < soundLoopPushArr.length; j++) {
		var sid = soundLoopPushArr[j];
		if ($.sound[sid]) $.sound[sid].paused = true;
	}

	for (var k = 0; k < musicPushArr.length; k++) {
		var mid = musicPushArr[k];
		if ($.sound[mid]) $.sound[mid].paused = true;
	}
}

function _resumeAllInstances() {
	if (window.__audioPausedByPlatform) return;

	if (isSoundAllowed() && !soundMute) {
		for (var i = 0; i < soundPushArr.length; i++) {
			var id = soundPushArr[i];
			if ($.sound[id]) $.sound[id].paused = false;
		}

		for (var j = 0; j < soundLoopPushArr.length; j++) {
			var sid = soundLoopPushArr[j];
			if ($.sound[sid]) $.sound[sid].paused = false;
		}
	}

	if (isMusicAllowed() && !musicMute) {
		for (var k = 0; k < musicPushArr.length; k++) {
			var mid = musicPushArr[k];
			if ($.sound[mid]) $.sound[mid].paused = false;
		}
	}
}

function _canPlaySound() {
	if (!audioOn) return false;
	if (!isCreateJSAudioReady()) return false;
	if (!window.__audioUnlocked) return false;
	if (window.__audioPausedByPlatform) return false;
	if (!isSoundAllowed()) return false;
	return true;
}

function _canPlayMusic() {
	if (!audioOn) return false;
	if (!isCreateJSAudioReady()) return false;
	if (!window.__audioUnlocked) return false;
	if (window.__audioPausedByPlatform) return false;
	if (!isMusicAllowed()) return false;
	return true;
}

function _ensureInArray(arr, value) {
	if (arr.indexOf(value) === -1) {
		arr.push(value);
	}
}

function _removeFromArray(arr, value) {
	var index = arr.indexOf(value);
	if (index !== -1) {
		arr.splice(index, 1);
	}
}

function _safePlayInstance(inst) {
	if (!inst) return;

	try {
		inst.paused = false;
	} catch (e) {}

	try {
		inst.play();
	} catch (e) {}
}

function _forceRestoreCurrentMusic() {
	if (!audioOn) return;
	if (!isCreateJSAudioReady()) return;
	if (!currentMusicId) return;
	if (!window.__audioUnlocked) return;
	if (window.__audioPausedByPlatform) return;
	if (!isMusicAllowed() || musicMute) return;

	var soundName = currentMusicId;
	var inst = $.sound[soundName];

	if (inst) {
		_safePlayInstance(inst);

		try {
			setMusicVolume(soundName);
		} catch (e) {}
		return;
	}

	try {
		playMusicLoop(soundName);
	} catch (e) {}
}

////////////////////////////////////////////////////////////
// PUBLIC API
////////////////////////////////////////////////////////////

function playSound(soundName, vol) {
	if (!_canPlaySound()) return;

	var thisSoundID = soundID;
	soundPushArr.push(thisSoundID);
	soundID++;

	var defaultVol = vol == undefined ? 1 : vol;

	try {
		$.sound[thisSoundID] = createjs.Sound.play(soundName);
	} catch (e) {
		$.sound[thisSoundID] = null;
	}

	if (!$.sound[thisSoundID]) {
		_removeFromArray(soundPushArr, thisSoundID);
		return;
	}

	$.sound[thisSoundID].defaultVol = defaultVol;
	setSoundVolume(thisSoundID);

	try {
		$.sound[thisSoundID].removeAllEventListeners();
		$.sound[thisSoundID].addEventListener("complete", function () {
			_removeFromArray(soundPushArr, thisSoundID);
			delete $.sound[thisSoundID];
		});
	} catch (e) {}
}

function playSoundLoop(soundName) {
	if (!_canPlaySound()) return;

	if ($.sound[soundName] == null) {
		_ensureInArray(soundLoopPushArr, soundName);

		try {
			$.sound[soundName] = createjs.Sound.play(soundName);
		} catch (e) {
			$.sound[soundName] = null;
		}

		if (!$.sound[soundName]) {
			_removeFromArray(soundLoopPushArr, soundName);
			return;
		}

		$.sound[soundName].defaultVol = 1;
		setSoundLoopVolume(soundName);

		try {
			$.sound[soundName].removeAllEventListeners();
			$.sound[soundName].addEventListener("complete", function () {
				if (_canPlaySound() && $.sound[soundName]) {
					_safePlayInstance($.sound[soundName]);
				}
			});
		} catch (e) {}
	}
}

function toggleSoundLoop(soundName, con) {
	if (!audioOn) return;
	if ($.sound[soundName] != null) {
		if (con) {
			if (_canPlaySound()) {
				_safePlayInstance($.sound[soundName]);
				setSoundLoopVolume(soundName);
			}
		} else {
			try {
				$.sound[soundName].paused = true;
			} catch (e) {}
		}
	}
}

function stopSoundLoop(soundName) {
	if (!audioOn) return;

	if ($.sound[soundName] != null) {
		try {
			$.sound[soundName].stop();
		} catch (e) {}
		$.sound[soundName] = null;
		_removeFromArray(soundLoopPushArr, soundName);
	}
}

function playMusicLoop(soundName) {
	currentMusicId = soundName;

	if (!_canPlayMusic()) return;

	if ($.sound[soundName] == null) {
		_ensureInArray(musicPushArr, soundName);

		try {
			$.sound[soundName] = createjs.Sound.play(soundName);
		} catch (e) {
			$.sound[soundName] = null;
		}

		if (!$.sound[soundName]) {
			_removeFromArray(musicPushArr, soundName);
			return;
		}

		$.sound[soundName].defaultVol = 1;
		setMusicVolume(soundName);

		try {
			$.sound[soundName].removeAllEventListeners();
			$.sound[soundName].addEventListener("complete", function () {
				if (_canPlayMusic() && $.sound[soundName]) {
					_safePlayInstance($.sound[soundName]);
				}
			});
		} catch (e) {}
	} else {
		_safePlayInstance($.sound[soundName]);

		try {
			setMusicVolume(soundName);
		} catch (e) {}
	}
}

function toggleMusicLoop(soundName, con) {
	// Фоновая музыка отключена полностью.
	// Если где-то остался вызов playMusicLoop(...), он ничего не включит.
	if ($.sound && $.sound[soundName]) {
		try {
			$.sound[soundName].paused = true;
		} catch (e) {}
	}
}

function stopMusicLoop(soundName) {
	if (!audioOn) return;

	if ($.sound[soundName] != null) {
		try {
			$.sound[soundName].stop();
		} catch (e) {}
		$.sound[soundName] = null;
		_removeFromArray(musicPushArr, soundName);
	}

	if (currentMusicId === soundName) {
		currentMusicId = null;
	}
}

function stopSound() {
	if (!isCreateJSAudioReady()) return;

	try {
		createjs.Sound.stop();
	} catch (e) {}

	soundPushArr.length = 0;
	soundLoopPushArr.length = 0;
	musicPushArr.length = 0;
}

function toggleSoundInMute(con) {
	if (!audioOn) return;

	soundMute = con;

	for (var n = 0; n < soundPushArr.length; n++) {
		setSoundVolume(soundPushArr[n]);
	}
	for (var m = 0; m < soundLoopPushArr.length; m++) {
		setSoundLoopVolume(soundLoopPushArr[m]);
	}
}

function toggleMusicInMute(con) {
	// Фоновая музыка отключена полностью.
	musicMute = true;
}

function setSoundVolume(id, vol) {
	if (!audioOn) return;

	var soundIndex = soundPushArr.indexOf(id);
	if (soundIndex != -1 && $.sound[soundPushArr[soundIndex]]) {
		var defaultVol = vol == undefined ? $.sound[soundPushArr[soundIndex]].defaultVol : vol;
		var volume = soundMute === false ? defaultVol : 0;

		if (window.__audioPausedByPlatform) volume = 0;

		$.sound[soundPushArr[soundIndex]].volume = volume;
		$.sound[soundPushArr[soundIndex]].defaultVol = defaultVol;
	}
}

function setSoundLoopVolume(soundLoop, vol) {
	if (!audioOn) return;

	var soundLoopIndex = soundLoopPushArr.indexOf(soundLoop);
	if (soundLoopIndex != -1 && $.sound[soundLoopPushArr[soundLoopIndex]]) {
		var defaultVol = vol == undefined ? $.sound[soundLoopPushArr[soundLoopIndex]].defaultVol : vol;
		var volume = soundMute === false ? defaultVol : 0;

		if (window.__audioPausedByPlatform) volume = 0;

		$.sound[soundLoopPushArr[soundLoopIndex]].volume = volume;
		$.sound[soundLoopPushArr[soundLoopIndex]].defaultVol = defaultVol;
	}
}

function setMusicVolume(soundLoop, vol) {
	if (!audioOn) return;

	var musicIndex = musicPushArr.indexOf(soundLoop);
	if (musicIndex != -1 && $.sound[musicPushArr[musicIndex]]) {
		var defaultVol = vol == undefined ? $.sound[musicPushArr[musicIndex]].defaultVol : vol;
		var volume = musicMute === false ? defaultVol : 0;

		if (window.__audioPausedByPlatform) volume = 0;

		$.sound[musicPushArr[musicIndex]].volume = volume;
		$.sound[musicPushArr[musicIndex]].defaultVol = defaultVol;
	}
}