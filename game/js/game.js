////////////////////////////////////////////////////////////
// GAME v1.5
////////////////////////////////////////////////////////////

/*!
 * 
 * GAME SETTING CUSTOMIZATION START
 * 
 */

const marbleSettings = [
	{
		src:'assets/ball_01.png',
		texture:'assets/item_texture.png',
	},
	{
		src:'assets/ball_02.png',
		texture:'assets/item_texture.png',
	},
	{
		src:'assets/ball_03.png',
		texture:'assets/item_texture.png',
	},
	{
		src:'assets/ball_04.png',
		texture:'assets/item_texture.png',
	},
	{
		src:'assets/ball_05.png',
		texture:'assets/item_texture.png',
	},
	{
		src:'assets/ball_06.png',
		texture:'assets/item_texture.png',
	},
	{
		src:'assets/ball_07.png',
		texture:'assets/item_texture.png',
	},
	{
		src:'assets/ball_08.png',
		texture:'assets/item_texture.png',
	},
	{
		src:'assets/ball_09.png',
		texture:'assets/item_texture.png',
	},
	{
		src:'assets/ball_10.png',
		texture:'assets/item_texture.png',
	},
	{
		src:'assets/ball_11.png',
		texture:'assets/item_texture.png',
	},
	{
		src:'assets/ball_12.png',
		texture:'assets/item_texture.png',
	}
];

// --- FOX IDLE ANIMATION ---
var foxIdleOrder = [
  'item_fox_idle_01',
  'item_fox_idle_01',
  'item_fox_idle_01',
  'item_fox_idle_02',
  'item_fox_idle_03',
  'item_fox_idle_03',
  'item_fox_idle_02'
];

var finalVideoActive = false;
var finalResultOnlyHome = false;
var finalVideoEls = null;
var fullGameCompleteSent = false;
const FINAL_LEVEL_INDEX = 49; // 50-й уровень


var foxIdleInstances = [];
var foxIdleFrameIndex = 0;
var foxIdleFrameTick = 0;
var foxIdleSpeed = 15; // больше = медленнее

var startLocked = false;
var levelLocked = false;
var endlessLocked = false;


function createFoxIdleInstance(){
  var con = new createjs.Container();
  var frames = [];

  for(var i=0; i<foxIdleOrder.length; i++){
    var bmp = new createjs.Bitmap(loader.getResult(foxIdleOrder[i]));
    centerReg(bmp);
    bmp.visible = false;
    con.addChild(bmp);
    frames.push(bmp);
  }

  frames[0].visible = true;

  var inst = {container: con, frames: frames};
  foxIdleInstances.push(inst);
  return inst;
}

function updateFoxIdleAnimation(){
  if(!foxIdleInstances.length){ return; }

  foxIdleFrameTick++;
  if(foxIdleFrameTick < foxIdleSpeed){ return; }
  foxIdleFrameTick = 0;

  foxIdleFrameIndex++;
  if(foxIdleFrameIndex >= foxIdleOrder.length){
    foxIdleFrameIndex = 0;
  }

  for(var n=0; n<foxIdleInstances.length; n++){
    var frames = foxIdleInstances[n].frames;
    for(var k=0; k<frames.length; k++){
      frames[k].visible = (k === foxIdleFrameIndex);
    }
  }
}


// --- FOX ALERT ANIMATION ---
var foxAlertOrder = [
  'item_fox_alert_01',
  'item_fox_alert_02',
  'item_fox_alert_03',
  'item_fox_alert_02'
];

var foxAlertInstances = [];
var foxAlertFrameIndex = 0;
var foxAlertFrameTick = 0;
var foxAlertSpeed = 34; // скорость тревожной анимации (меньше = быстрее)

function createFoxAlertInstance(){
  var con = new createjs.Container();
  var frames = [];

  for(var i=0; i<foxAlertOrder.length; i++){
    var bmp = new createjs.Bitmap(loader.getResult(foxAlertOrder[i]));
    centerReg(bmp);
    bmp.visible = false;
    con.addChild(bmp);
    frames.push(bmp);
  }

  frames[0].visible = true;

  var inst = {container: con, frames: frames};
  foxAlertInstances.push(inst);
  return inst;
  
}

function updateFoxAlertAnimation(){
  if(!foxAlertInstances.length){ return; }

  foxAlertFrameTick++;
  if(foxAlertFrameTick < foxAlertSpeed){ return; }
  foxAlertFrameTick = 0;

  foxAlertFrameIndex++;
  if(foxAlertFrameIndex >= foxAlertOrder.length){
    foxAlertFrameIndex = 0;
  }

  for(var n=0; n<foxAlertInstances.length; n++){
    var frames = foxAlertInstances[n].frames;
    for(var k=0; k<frames.length; k++){
      frames[k].visible = (k === foxAlertFrameIndex);
    }
  }
}



//game settings
const gameSettings = {
	marbleRadius:20,
	marbleBounceEffect:true,
	alertColor:'#FF0000',
	score:50,
	comboScore:10,
	tailColor:'#fff',
	fireColor:'#FF8000',
	endless:{
		shoot:{x:-8, y:-165},
		paths:[
			{
				path:[{x:388, y:-202},{x:402, y:-41},{x:300, y:94},{x:178, y:228},{x:11, y:224},{x:-174, y:233},{x:-290, y:130},{x:-403, y:-8},{x:-382, y:-140},{x:-374, y:-200},{x:-334, y:-204},{x:-291, y:-204},{x:-286, y:-149},{x:-286, y:38},{x:-156, y:95},{x:17, y:170},{x:162, y:86},{x:299, y:-20},{x:293, y:-142},{x:297, y:-193},{x:253, y:-202},{x:205, y:-199},{x:201, y:-133},{x:173, y:14},{x:-2, y:28},{x:-211, y:20},{x:-204, y:-195}],
				pathStroke:40,
				pathColor:'#000000',
				pathAlpha:0.5,
				startProgress:0,
				marbles:{
					list:[],
					total:50,
					range:[2,3],
					types:3,
				},
				preview:10,
				speed:50,
				stage:{
					speedIncrease:3,
					marblesTotalIncrease:5,
					marblesTypesIncrease:1,
				}
			},
		],
		powers:{
			rainbow:1,
			thunder:1,
			fireball:1
		},
	}
};

//game text display
const textStrings = {
	selectLevel:'ВЫБРАТЬ УРОВЕНЬ',
	scoreDisplay:'[NUMBER]',
	scoreCombo:'Комбо x [NUMBER]',
	gameOver:'Потрачено',
	levelComplete:'Уровень [NUMBER] пройден',
	stageComplete:'Этап [NUMBER] пройден',
	exitTitle:'Главное меню',
	exitMessage:'Вы уверены, что хотите\nпокинуть игру?',
	share:'',
	resultTitle:'Проигрыш',
	resultTitleLevel:'Отличная работа!',
	resultLevel:'Уровень [NUMBER]',
	resultStage:'Этап [NUMBER]',
	resultDesc:'[NUMBER] очков',
}

function applyI18nTexts() {
  if (!window.I18N) return;

  const t = (key, fallback) => {
    const val = I18N.t(key);
    return (val && val !== key) ? val : fallback;
  };

  textStrings.selectLevel      = t('selectLevel', textStrings.selectLevel);
  textStrings.scoreDisplay     = t('scoreDisplay', textStrings.scoreDisplay);
  textStrings.scoreCombo       = t('scoreCombo', textStrings.scoreCombo);
  textStrings.gameOver         = t('gameOver', textStrings.gameOver);
  textStrings.levelComplete    = t('levelComplete', textStrings.levelComplete);
  textStrings.stageComplete    = t('stageComplete', textStrings.stageComplete);
  textStrings.exitTitle        = t('exitTitle', textStrings.exitTitle);
  textStrings.exitMessage      = t('exitMessage', textStrings.exitMessage);

  textStrings.share            = t('share', textStrings.share);
  textStrings.resultTitle      = t('resultTitle', textStrings.resultTitle);
  textStrings.resultTitleLevel = t('resultTitleLevel', textStrings.resultTitleLevel);
  textStrings.resultLevel      = t('resultLevel', textStrings.resultLevel);
  textStrings.resultStage      = t('resultStage', textStrings.resultStage);
  textStrings.resultDesc       = t('resultDesc', textStrings.resultDesc);
}


$.editor = {enable:false};
var contentData = [];
const playerData = {score:0};
const gameData = {paused:true, mode:'level', levelIndex:0, stageIndex:0, shots:[], paths:[], over:false, aim:false, complete:false, levelCompleted:1, thunderRange:150};
const tweenData = {score:0, tweenScore:0};
const selectData = {page:0, total:1, max:20, column:5, row:4};
const cookieName = 'marbleblast2025';
const build_id = 0x326D7;
const cerify_key = 'AeTGQnYDANZnmtQA94I2M2BQH-U';

/*!
 * 
 * DATA UPDATE - This is the function that runs to update data
 * 
 */
function retrieveLevelData(){
	var curLevel = Cookies.get(cookieName);
	if(curLevel != undefined){
		gameData.levelCompleted = Number(curLevel);
		gameData.levelCompleted = gameData.levelCompleted >= contentData.length ? contentData.length : gameData.levelCompleted;
		findSelectPage(gameData.levelCompleted);
	}
}

function saveLevelData(){
	if(Number(gameData.levelIndex) >= gameData.levelCompleted){
		gameData.levelCompleted = Number(gameData.levelIndex) + 1;
		gameData.levelCompleted = gameData.levelCompleted >= contentData.length ? contentData.length : gameData.levelCompleted;

		Cookies.set(cookieName, gameData.levelCompleted, {expires:360});

		saveProgressToPlatform();
	}
}

async function loadProgressFromPlatform(){
  // пробуем облако/локал через Platform
  if (window.Platform && typeof Platform.loadProgress === 'function') {
    try {
      const p = await Platform.loadProgress();
      if (p && typeof p.levelCompleted === 'number') {
        gameData.levelCompleted = Number(p.levelCompleted);
        gameData.levelCompleted = gameData.levelCompleted >= contentData.length ? contentData.length : gameData.levelCompleted;
        findSelectPage(gameData.levelCompleted);

        // держим cookie в синхроне как fallback
        try { Cookies.set(cookieName, gameData.levelCompleted, {expires:360}); } catch (e) {}
        return;
      }
    } catch (e) {}
  }

  // если облака нет или пусто - старый local cookie
  retrieveLevelData();
}

function saveProgressToPlatform(){
  if (window.Platform && typeof Platform.saveProgress === 'function') {
    try {
      Platform.saveProgress({
        levelCompleted: Number(gameData.levelCompleted)
      });
    } catch (e) {}
  }
}


/*!
 * 
 * GAME BUTTONS - This is the function that runs to setup button event
 * 
 */
function buildGameButton(){
	
	if(isDesktop){
		
	}

	if(audioOn){
		if(muteSoundOn){
			toggleSoundMute(true);
		}
	}

	// --- START BUTTON FX (ONE IMAGE) ---
buttonStart.cursor = "pointer";

var START_SCALE_NORMAL = 1;
var START_SCALE_HOVER  = 1.03; // легкий эффект наведения (можешь 1.02-1.06)
var START_SCALE_PRESS  = 0.95; // -5%
var START_SCALE_BOUNCE = 1.10; // +10%

startLocked = false;

// фиксируем позицию, чтобы ничего не прыгало
centerReg(buttonStart);
createHitarea(buttonStart);
var startX = buttonStart.x;
var startY = buttonStart.y;

// hover - мягко увеличиваем
buttonStart.addEventListener("mouseover", function(){
    if (startLocked || !isDesktop) return;

    TweenMax.to(buttonStart, 0.10, {
        scaleX: START_SCALE_HOVER,
        scaleY: START_SCALE_HOVER,
        ease: Power1.easeOut,
        overwrite: true
    });
});

// out - вернуть размер
buttonStart.addEventListener("mouseout", function(){
    if (startLocked || !isDesktop) return;

    TweenMax.to(buttonStart, 0.10, {
        scaleX: START_SCALE_NORMAL,
        scaleY: START_SCALE_NORMAL,
        ease: Power1.easeOut,
        overwrite: true
    });
});

// press down - уменьшаем
buttonStart.addEventListener("mousedown", function(){
    if (startLocked) return;

    TweenMax.to(buttonStart, 0.08, {
        scaleX: START_SCALE_PRESS,
        scaleY: START_SCALE_PRESS,
        ease: Power1.easeOut,
        overwrite: true
    });
});

// release - bounce + действие
buttonStart.addEventListener("pressup", function(){
    if (startLocked) return;
    startLocked = true;

    // блокируем клики по другим элементам во время анимации
    stage.mouseEnabled = false;

    TweenMax.to(buttonStart, 0.12, {
        scaleX: START_SCALE_BOUNCE,
        scaleY: START_SCALE_BOUNCE,
        ease: Back.easeOut.config(2),
        overwrite: true,
        onComplete: function(){

            TweenMax.to(buttonStart, 0.10, {
                scaleX: START_SCALE_NORMAL,
                scaleY: START_SCALE_NORMAL,
                ease: Power1.easeOut,
                overwrite: true,
                onComplete: function(){

                    playSound("soundButton");

                    // сначала скрываем старт
                    buttonStart.visible = false;

                    // показываем меню в следующий тик, чтобы не "прокликать" дальше
                    setTimeout(function(){
                        buttonLevel.visible = true;
                        buttonEndless.visible = true;

                        // вернуть на всякий случай позицию/состояние
                        buttonStart.x = startX;
                        buttonStart.y = startY;

                        stage.mouseEnabled = true;
                        startLocked = false;
                    }, 0);
                }
            });
        }
    });
});
// --- /START BUTTON FX ---


buttonLevel.cursor = "pointer";
centerReg(buttonLevel);
createHitarea(buttonLevel);

levelLocked = false;
var levelBaseScaleX = (buttonLevel.scaleX != null) ? buttonLevel.scaleX : 1;
var levelBaseScaleY = (buttonLevel.scaleY != null) ? buttonLevel.scaleY : 1;

buttonLevel.addEventListener("mouseover", function(){
	if(levelLocked || !isDesktop) return;
	TweenMax.to(buttonLevel, 0.10, {
		scaleX: levelBaseScaleX * 1.03,
		scaleY: levelBaseScaleY * 1.03,
		ease: Power1.easeOut,
		overwrite: true
	});
});

buttonLevel.addEventListener("mouseout", function(){
	if(levelLocked || !isDesktop) return;
	TweenMax.to(buttonLevel, 0.10, {
		scaleX: levelBaseScaleX,
		scaleY: levelBaseScaleY,
		ease: Power1.easeOut,
		overwrite: true
	});
});

buttonLevel.addEventListener("mousedown", function(){
	if(levelLocked) return;
	TweenMax.to(buttonLevel, 0.08, {
		scaleX: levelBaseScaleX * 0.95,
		scaleY: levelBaseScaleY * 0.95,
		ease: Power1.easeOut,
		overwrite: true
	});
});

buttonLevel.addEventListener("pressup", function(){
	if(levelLocked) return;
	levelLocked = true;

	// чтобы не прокликались другие элементы во время анимации
	stage.mouseEnabled = false;

	TweenMax.to(buttonLevel, 0.12, {
		scaleX: levelBaseScaleX * 1.10,
		scaleY: levelBaseScaleY * 1.10,
		ease: Back.easeOut.config(2),
		overwrite: true,
		onComplete: function(){
			TweenMax.to(buttonLevel, 0.10, {
				scaleX: levelBaseScaleX,
				scaleY: levelBaseScaleY,
				ease: Power1.easeOut,
				overwrite: true,
				onComplete: function(){
					setTimeout(function(){
						playSound('soundButton');

                       if (window.GAEvents) {
	                   GAEvents.menuMode('levels');
                }

                        gameData.mode = 'level';
                        goPage('level');

						stage.mouseEnabled = true;
						levelLocked = false;
					}, 0);
				}
			});
		}
	});
});

buttonEndless.cursor = "pointer";
centerReg(buttonEndless);
createHitarea(buttonEndless);

endlessLocked = false;
var endlessBaseScaleX = (buttonEndless.scaleX != null) ? buttonEndless.scaleX : 1;
var endlessBaseScaleY = (buttonEndless.scaleY != null) ? buttonEndless.scaleY : 1;

buttonEndless.addEventListener("mouseover", function(){
	if(endlessLocked || !isDesktop) return;
	TweenMax.to(buttonEndless, 0.10, {
		scaleX: endlessBaseScaleX * 1.03,
		scaleY: endlessBaseScaleY * 1.03,
		ease: Power1.easeOut,
		overwrite: true
	});
});

buttonEndless.addEventListener("mouseout", function(){
	if(endlessLocked || !isDesktop) return;
	TweenMax.to(buttonEndless, 0.10, {
		scaleX: endlessBaseScaleX,
		scaleY: endlessBaseScaleY,
		ease: Power1.easeOut,
		overwrite: true
	});
});

buttonEndless.addEventListener("mousedown", function(){
	if(endlessLocked) return;
	TweenMax.to(buttonEndless, 0.08, {
		scaleX: endlessBaseScaleX * 0.95,
		scaleY: endlessBaseScaleY * 0.95,
		ease: Power1.easeOut,
		overwrite: true
	});
});

buttonEndless.addEventListener("pressup", function(){
	if(endlessLocked) return;
	endlessLocked = true;

	stage.mouseEnabled = false;

	TweenMax.to(buttonEndless, 0.12, {
		scaleX: endlessBaseScaleX * 1.10,
		scaleY: endlessBaseScaleY * 1.10,
		ease: Back.easeOut.config(2),
		overwrite: true,
		onComplete: function(){
			TweenMax.to(buttonEndless, 0.10, {
				scaleX: endlessBaseScaleX,
				scaleY: endlessBaseScaleY,
				ease: Power1.easeOut,
				overwrite: true,
				onComplete: function(){
					setTimeout(function(){
						playSound('soundButton');

if (window.GAEvents) {
	GAEvents.menuMode('endless');
}

gameData.mode = 'game';
gameData.stageIndex = 0;
gameData.stageScore = 0;
						gameData.stagePowers = {
							rainbow:gameSettings.endless.powers.rainbow,
							thunder:gameSettings.endless.powers.thunder,
							fireball:gameSettings.endless.powers.fireball
						};
						goPage('game');

						stage.mouseEnabled = true;
						endlessLocked = false;
					}, 0);
				}
			});
		}
	});
});

	
	buttonContinue.cursor = "pointer";
buttonContinue.addEventListener("click", function (evt) {
  playSound('soundButton');

  tryShowAd(function () {
    goPage('main');
  });
});

// NEXT LEVEL button
// TODO NEXT_LEVEL_BUTTON
if (typeof buttonNext !== 'undefined') {
  buttonNext.cursor = "pointer";
  buttonNext.addEventListener("click", function (evt) {
    playSound('soundButton');

    // защита: только победа
    if (gameData.lastResult !== 'win') return;

    tryShowAd(function () {
      // levelIndex уже увеличен в endGame('complete')
      goPage('game');
    });
  });
}

// RETRY LEVEL button
// TODO RETRY_LEVEL_BUTTON
if (typeof buttonRetry !== 'undefined') {
  buttonRetry.cursor = "pointer";
  buttonRetry.addEventListener("click", function (evt) {
    playSound('soundButton');

    // защита: только проигрыш
    if (gameData.lastResult !== 'lose') return;

    tryShowAd(function () {
      // перезапуск текущего уровня
      goPage('game');
    });
  });
}

		
	buttonSoundOff.cursor = "pointer";
	buttonSoundOff.addEventListener("click", function(evt) {
		toggleSoundMute(true);
	});
	
	buttonSoundOn.cursor = "pointer";
	buttonSoundOn.addEventListener("click", function(evt) {
		toggleSoundMute(false);
	});

	
	buttonExit.cursor = "pointer";
	buttonExit.addEventListener("click", function(evt) {
		togglePop(true);
		toggleOptions(false);
	});
	
	buttonSettings.cursor = "pointer";
	buttonSettings.addEventListener("click", function(evt) {
		toggleOptions();
	});
	
	buttonConfirm.cursor = "pointer";
	buttonConfirm.addEventListener("click", function(evt) {
		playSound('soundButton');
		togglePop(false);
		
		stopGame();
		goPage('main');
	});
	
	buttonCancel.cursor = "pointer";
	buttonCancel.addEventListener("click", function(evt) {
		playSound('soundButton');
		togglePop(false);
	});

	buttonThunder.cursor = "pointer";
	buttonThunder.addEventListener("click", function(evt) {
		useGamePowers('thunder');
	});
	buttonThunderDisabled.addEventListener("click", function(evt) {
		
	});

	buttonRainbow.cursor = "pointer";
	buttonRainbow.addEventListener("click", function(evt) {
		useGamePowers('rainbow');
	});
	buttonRainbowDisabled.addEventListener("click", function(evt) {
		
	});

	buttonFireball.cursor = "pointer";
	buttonFireball.addEventListener("click", function(evt) {
		useGamePowers('fireball');
	});
	buttonFireballDisabled.addEventListener("click", function(evt) {
		
	});

	touchRotate.cursor = "pointer";
	touchRotate.addEventListener("click", function(evt) {
		playSound('soundButton');
		gameData.aim = false;
		switchMarble();
	});
	touchRotate.addEventListener("mouseover", function(evt) {
		gameData.aim = false;
	});
	touchRotate.addEventListener("mouseout", function(evt) {
		gameData.aim = true;
	});

	touchScreen.addEventListener("click", function(evt) {
  gameData.aim = true;
  rotateAimShooter(evt.stageX, evt.stageY);
  blastMarble();
});

	buildSelectLevel();

	// --- LEVEL SELECT ARROWS ---
if (typeof buttonLevelArrowL !== 'undefined' && typeof buttonLevelArrowR !== 'undefined') {
  buttonLevelArrowL.cursor = "pointer";
  buttonLevelArrowR.cursor = "pointer";

  createHitarea(buttonLevelArrowL);
  createHitarea(buttonLevelArrowR);

  buttonLevelArrowL.removeAllEventListeners("click");
  buttonLevelArrowR.removeAllEventListeners("click");

  buttonLevelArrowL.addEventListener("click", function () {
    if (curPage !== 'level') return;
    if (selectData.page <= 1) return;
    playSound('soundButton');
    toggleSelect(false); // влево = page--
  });

  buttonLevelArrowR.addEventListener("click", function () {
    if (curPage !== 'level') return;
    if (selectData.page >= selectData.total) return;
    playSound('soundButton');
    toggleSelect(true); // вправо = page++
  });
}

}

/*!
 * 
 * SELECT LEVEL - This is the function that runs to display select levels
 * 
 */
function buildSelectLevel(){
	selectData.total = contentData.length/selectData.max;
	
	if (String(selectData.total).indexOf('.') > -1){
		selectData.total=Math.floor(selectData.total)+1;
	}
	toggleSelect(false);
	for(var r=0; r<selectData.row; r++){
		for(var c=0; c<selectData.column; c++){
			$.level[r+'_unlock_'+c].cursor = "pointer";
			$.level[r+'_unlock_'+c].addEventListener("click", function(evt) {
	gameData.levelIndex = Number(evt.target.text.text) - 1;
	playSound('soundButton');

	if (window.GAEvents) {
		GAEvents.design(
			"menu:level_select:level_" +
			String(gameData.levelIndex + 1).padStart(2, "0")
		);
	}

	goPage("game");
});
		}
	}
}

function toggleSelect(con){
	if(con){
		selectData.page++;
		selectData.page = selectData.page > selectData.total ? selectData.total : selectData.page;
	}else{
		selectData.page--;
		selectData.page = selectData.page < 1 ? 1 : selectData.page;
	}
	selectPage(selectData.page);
}

function selectPage(num){
  selectData.page = num;
  selectData.page = selectData.page < 1 ? 1 : selectData.page;

  var startNum = (selectData.page-1) * selectData.max;

  for(var r=0; r<selectData.row; r++){
    for(var c=0; c<selectData.column; c++){

      const lockedIcon = $.level[r+'_'+c];            // базовая иконка (закрытый уровень)
      const unlockedBtn = $.level[r+'_unlock_'+c];    // "открытый" элемент (кнопка/иконка с цифрой)

      // по умолчанию прячем оба, дальше решим
      lockedIcon.visible = false;
      unlockedBtn.visible = false;

      if(startNum < contentData.length){
        $.level[r+'_text_'+c].text = startNum+1;
        unlockedBtn.text.visible = true;

        // решаем, открыт уровень или нет
        const isUnlocked = (startNum < gameData.levelCompleted);

        if(isUnlocked){
          // важно: показываем ТОЛЬКО unlocked, а locked скрываем
          lockedIcon.visible = false;
          unlockedBtn.visible = true;

          if(gameData.revealLevel && (gameData.levelIndex+1) == $.level[r+'_text_'+c].text){
            unlockLevelTween(r,c);
          }
        }else{
          // уровень закрыт: показываем ТОЛЬКО locked, unlock скрываем
          lockedIcon.visible = true;
          unlockedBtn.visible = false;

          // без цифры
          $.level[r+'_text_'+c].text = '';
        }
      }else{
        // слота уровня нет
        lockedIcon.visible = false;
        unlockedBtn.visible = false;
        unlockedBtn.text.visible = false;
      }

      startNum++;
    }
  }

  buttonLevelArrowL.visible = (selectData.page != 1);
  buttonLevelArrowR.visible = !(selectData.page == selectData.total || selectData.total == 1);
}

function unlockLevelTween(r,c){
	gameData.revealLevel = false;

	$.level[r+'_'+c].visible = false;
	$.level[r+'_unlock_'+c].visible = true;
	$.level[r+'_unlock_'+c].alpha = 0;
	$.level[r+'_text_'+c].alpha = 0;

	TweenMax.to($.level[r+'_unlock_'+c], .5, {delay:.5, alpha:1, scaleX:1.2, scaleY:1.2, overwrite:true, onStart:function(){
		playSound('soundUnlock');
	}, onComplete:function(){
		TweenMax.to($.level[r+'_unlock_'+c], .5, {scaleX:1, scaleY:1, overwrite:true});
	}});
	TweenMax.to($.level[r+'_text_'+c], .5, {delay:.5, alpha:1, overwrite:true});
}

function findSelectPage(level){
	for(var n=0; n<10; n++){
		var startNum = (n+1) * selectData.max;
		if(level <= startNum){
			selectData.page = n+1;
			n = 10;
		}
	}
}

function pauseGameplayTweens(){
  if (typeof TweenMax === 'undefined' || !TweenMax.getAllTweens) return;
  if (!gameData) return;

  // уже на паузе — просто увеличиваем счётчик причин
  if (gameData._tweensPauseLock > 0) {
    gameData._tweensPauseLock++;
    return;
  }

  gameData._tweensPauseLock = 1;
  gameData._pausedTweens = [];

  var all = TweenMax.getAllTweens();
  for (var i = 0; i < all.length; i++){
    var t = all[i];
    if (t && !t.paused()){
      gameData._pausedTweens.push(t);
      t.paused(true);
    }
  }
}

function resumeGameplayTweens(){
  if (!gameData) return;

  // если пауза была наложена несколько раз, снимаем по одной причине
  if (gameData._tweensPauseLock > 1) {
    gameData._tweensPauseLock--;
    return;
  }

  if (gameData._tweensPauseLock !== 1) return;
  gameData._tweensPauseLock = 0;

  if (!gameData._pausedTweens) return;

  for (var i = 0; i < gameData._pausedTweens.length; i++){
    var t = gameData._pausedTweens[i];
    if (t) t.paused(false);
  }

  gameData._pausedTweens = [];
}

/*!
 * 
 * TOGGLE POP - This is the function that runs to toggle popup overlay
 * 
 */
function togglePop(con){
  exitContainer.visible = con;

  // Пауза только во время игры и пока не game over
  if (typeof gameData === 'undefined' || curPage !== 'game' || gameData.over) return;

  if (con) {
    gameData.paused = true;
    pauseGameplayTweens();
    try { stopSoundLoop('soundAlert'); } catch(e) {}
    try { stopSoundLoop('soundMovement'); } catch(e) {}
  } else {
    gameData.paused = false;
    resumeGameplayTweens();
    // звук движения включай только если тебе надо:
    // try { playSoundLoop('soundMovement'); } catch(e) {}
  }
}


/*!
 * 
 * DISPLAY PAGES - This is the function that runs to display pages
 * 
 */

function setLetterboxColor(hex){
	// canvas (CreateJS)
	if (stage && stage.canvas){
		stage.canvas.style.backgroundColor = hex;

		// очень часто фон задается родителем canvas
		if (stage.canvas.parentElement){
			stage.canvas.parentElement.style.backgroundColor = hex;

			// иногда еще и у "деда"
			if (stage.canvas.parentElement.parentElement){
				stage.canvas.parentElement.parentElement.style.backgroundColor = hex;
			}
		}
	}

	// на всякий случай - страница целиком
	document.body.style.backgroundColor = hex;
	document.documentElement.style.backgroundColor = hex;
}

var curPage=''


function goPage(page){
	curPage = page;

	// Banner ads by screen
if (page === 'main' || page === 'level' || page === 'result') {
	if (typeof showBannerAd === 'function') {
		showBannerAd('bottom');
	}
} else {
	if (typeof hideBannerAd === 'function') {
		hideBannerAd();
	}
}

	// letterbox color by page
	if(page === 'game'){
		setLetterboxColor('#000000');
	}else{
		setLetterboxColor('#000000');
	}

	mainContainer.visible = false;
	levelContainer.visible = false;
	gameContainer.visible = false;
	resultContainer.visible = false;
	togglePop(false);
	toggleOptions(false);

	var targetContainer = null;

	switch(page){
		case 'main':
			targetContainer = mainContainer;

			stage.mouseEnabled = true;

			startLocked = false;
			levelLocked = false;
			endlessLocked = false;

			buttonStart.visible = true;
			buttonLevel.visible = false;
			buttonEndless.visible = false;

			buttonStart.scaleX = buttonStart.scaleY = 1;
			buttonLevel.scaleX = buttonLevel.scaleY = 1;
			buttonEndless.scaleX = buttonEndless.scaleY = 1;

			stopMusicLoop('musicGame');
stopMusicLoop('musicMain');
		break;

		case 'level':
			targetContainer = levelContainer;
			selectPage(selectData.page);
		break;

		case 'game':
			targetContainer = gameContainer;

			stopMusicLoop('musicMain');
stopMusicLoop('musicGame');

			// сброс состояния перед входом в любой уровень
			gameData.over = false;
			gameData.complete = false;
			gameData.lastResult = null;

			startGame();
		break;

		case 'result':
			targetContainer = resultContainer;

			stopGame();
stopMusicLoop('musicGame');
stopMusicLoop('musicMain');
playSound('soundResult');

			resultTitleTxt.text = textStrings.resultTitle;
			if(gameData.mode == 'level'){
				resultLevelTxt.text = textStrings.resultLevel.replace('[NUMBER]', gameData.levelIndex + 1);
			}else{
				resultLevelTxt.text = textStrings.resultStage.replace('[NUMBER]', gameData.stageIndex + 1);
			}

			if(gameData.complete){
				resultLevelTxt.text = textStrings.resultLevel.replace('[NUMBER]', gameData.levelIndex);
				resultTitleTxt.text = textStrings.resultTitleLevel;
			}

			if (typeof window.updateResultUI === 'function') {
				window.updateResultUI();
			}

			tweenData.tweenScore = 0;
			TweenMax.to(tweenData, .5, {
				tweenScore: playerData.score,
				overwrite: true,
				onUpdate: function(){
					resultDescTxt.text = resultDescOutlineTxt.text =
						textStrings.resultDesc.replace('[NUMBER]', addCommas(Math.floor(tweenData.tweenScore)));
				}
			});

			saveGame(playerData.score);
		break;
	}

	if(targetContainer != null){
		targetContainer.visible = true;
		targetContainer.alpha = 0;
		TweenMax.to(targetContainer, .5, {alpha:1, overwrite:true});
	}

	// на случай если resizeCanvas где-то перезаписывает стиль
	if(page === 'game'){
		setLetterboxColor('#000000');
	}else{
		setLetterboxColor('#000000');
	}

	if (typeof refreshScreenBackgrounds === 'function') {
		refreshScreenBackgrounds();
	}

	resizeCanvas();

	if (typeof changeCanvasViewport === 'function') {
		changeCanvasViewport();
	}
}

/*!
 * 
 * START GAME - This is the function that runs to start game
 * 
 */
function startGame(){
	// всегда сбрасываем состояние прошлого уровня
	gameData.over = false;
	gameData.complete = false;
	gameData.paused = false;
	gameData.aim = false;
	gameData.lastResult = null;

	// если после истории/результата остались паузы у тикера или твинов — снимаем
	try {
		if (window.createjs && createjs.Ticker) {
			createjs.Ticker.paused = false;
		}
	} catch(e){}

	if (typeof resumeGameplayTweens === 'function') {
		resumeGameplayTweens();
	}

	gameData.paused = setGameLaunch();
prepareLevel();

if (window.GAEvents) {
	GAEvents.levelStart(
		gameData.mode,
		gameData.levelIndex,
		gameData.stageIndex
	);
}
}

function rotateEndFoxByOrientation(){
  if(typeof gameData === 'undefined' || !gameData.paths) return;

  var isLandscape = viewport.isLandscape;

  var foxRot = isLandscape ? 0 : -90;
  var foxScale = isLandscape ? 1 : 0.8; // 20% меньше в портрете

  for(var i = 0; i < gameData.paths.length; i++){
    var idle = gameData.paths[i].idle;
    if(!idle) continue;

    if(idle.foxIdle && idle.foxIdle.container){
      idle.foxIdle.container.rotation = foxRot;
      idle.foxIdle.container.scaleX = foxScale;
      idle.foxIdle.container.scaleY = foxScale;
    }

    if(idle.foxAlert && idle.foxAlert.container){
      idle.foxAlert.container.rotation = foxRot;
      idle.foxAlert.container.scaleX = foxScale;
      idle.foxAlert.container.scaleY = foxScale;
    }
  }
}

function clampShooterIntoScreen(){
  if(typeof puzzleContainer === 'undefined' || typeof marblesAimContainer === 'undefined') return;

  // Берем координаты пушки в пикселях экрана
  var pt = puzzleContainer.localToGlobal(marblesAimContainer.x, marblesAimContainer.y);
  pt.x = pt.x / dpr;
  pt.y = pt.y / dpr;

  // "безопасные" отступы от краев (подгони, если нужно)
  var padL = offset.x + 20;
  var padR = offset.x + 20;
  var padT = offset.y + 20;
  var padB = offset.y + 20;

  // Если пушка вылезла - сдвигаем весь puzzleContainer обратно
  if(pt.x < padL){
    puzzleContainer.x += (padL - pt.x);
  }else if(pt.x > canvasW - padR){
    puzzleContainer.x -= (pt.x - (canvasW - padR));
  }

  if(pt.y < padT){
    puzzleContainer.y += (padT - pt.y);
  }else if(pt.y > canvasH - padB){
    puzzleContainer.y -= (pt.y - (canvasH - padB));
  }

  // puzzleEffectContainer должен ехать вместе с puzzleContainer
  if(typeof puzzleEffectContainer !== 'undefined' && puzzleEffectContainer){
    puzzleEffectContainer.x = puzzleContainer.x;
    puzzleEffectContainer.y = puzzleContainer.y;
  }
}

function clampShooterBoundsIntoScreen(){
  if(!puzzleContainer || !marblesAimContainer) return;

  // Габариты пушки в координатах стейджа (с учетом scale/rotation)
  var b = marblesAimContainer.getTransformedBounds();
  if(!b) return;

  // Переводим в "экранные" px (как ты уже делаешь с dpr)
  var left   = b.x / dpr;
  var top    = b.y / dpr;
  var right  = (b.x + b.width) / dpr;
  var bottom = (b.y + b.height) / dpr;

  // safe-отступы (та же логика, что у UI)
  var pad = 10;
  var minX = offset.x + pad;
  var maxX = canvasW - offset.x - pad;
  var minY = offset.y + pad;
  var maxY = canvasH - offset.y - pad;

  // Сдвигаем ВЕСЬ уровень, чтобы пушка полностью влезла
  if(left < minX){
    puzzleContainer.x += (minX - left);
  }else if(right > maxX){
    puzzleContainer.x -= (right - maxX);
  }

  if(top < minY){
    puzzleContainer.y += (minY - top);
  }else if(bottom > maxY){
    puzzleContainer.y -= (bottom - maxY);
  }

  // эффекты держим синхронно (если есть)
  if(typeof puzzleEffectContainer !== 'undefined' && puzzleEffectContainer){
    puzzleEffectContainer.x = puzzleContainer.x;
    puzzleEffectContainer.y = puzzleContainer.y;
  }

  // пересчитываем точку для тача (важно, чтобы прицел не "съехал")
  if(typeof touchRotate !== 'undefined'){
    var pt = puzzleContainer.localToGlobal(marblesAimContainer.x, marblesAimContainer.y);
    touchRotate.x = (pt.x / dpr);
    touchRotate.y = (pt.y / dpr);
  }
}

function clampShooterOnly(){
  if(!puzzleContainer || !marblesAimContainer) return;

  var b = marblesAimContainer.getTransformedBounds();
  if(!b) return;

  // bounds в экранные px
  var left   = b.x / dpr;
  var top    = b.y / dpr;
  var right  = (b.x + b.width) / dpr;
  var bottom = (b.y + b.height) / dpr;

  // safe зона
  var pad = 10;
  var minX = offset.x + pad;
  var maxX = canvasW - offset.x - pad;
  var minY = offset.y + pad;
  var maxY = canvasH - offset.y - pad;

  // сдвиг в глобальных px
  var dx = 0, dy = 0;
  if(left < minX) dx = (minX - left);
  else if(right > maxX) dx = -(right - maxX);

  if(top < minY) dy = (minY - top);
  else if(bottom > maxY) dy = -(bottom - maxY);

  if(dx === 0 && dy === 0) return;

  // ограничим сдвиг, чтобы не улетала
  var maxShift = 160;
  if(dx > maxShift) dx = maxShift;
  if(dx < -maxShift) dx = -maxShift;
  if(dy > maxShift) dy = maxShift;
  if(dy < -maxShift) dy = -maxShift;

  // перевод глобального dx/dy в локальный с учетом трансформаций puzzleContainer
  var p0 = puzzleContainer.globalToLocal(0, 0);
  var p1 = puzzleContainer.globalToLocal(dx * dpr, dy * dpr);

  marblesAimContainer.x += (p1.x - p0.x);
  marblesAimContainer.y += (p1.y - p0.y);
}

function resizePuzzle(){
  // центруем уровень (как было)
  puzzleContainer.x = puzzleEffectContainer.x = canvasW/2;
  puzzleContainer.y = puzzleEffectContainer.y = canvasH/2;

  // зона тача
  touchScreen.x = canvasW/2;
  touchScreen.y = canvasH/2;

  // UI
  gameScoreContainer.x = offset.x + 130;
  gameScoreContainer.y = offset.y + 50;

  gameStatusContainer.x = canvasW/2;
  gameStatusContainer.y = canvasH/2;

  gamePowersContainer.x = canvasW - (offset.x + 50);
  gamePowersContainer.y = canvasH/2;

  // ориентация уровня (оставляем твою логику)
  if(viewport.isLandscape){
    puzzleContainer.rotation = 0;
  }else{
    puzzleContainer.rotation = 90;
  }

  // ✅ ТОЛЬКО ПУШКУ делаем меньше в портрете (25%)
  // ВАЖНО: НЕ трогаем parent, иначе уменьшается всё поле.
  var shooterScale = viewport.isLandscape ? 1 : 0.75;

  if(typeof marblesAimContainer !== 'undefined' && marblesAimContainer){
    marblesAimContainer.scaleX = shooterScale;
    marblesAimContainer.scaleY = shooterScale;
  }

  // Подставка пушки у тебя идет отдельным объектом (itemPlate) — уменьшаем её так же
  if(typeof itemPlate !== 'undefined' && itemPlate){
    itemPlate.scaleX = shooterScale;
    itemPlate.scaleY = shooterScale;
  }

  // Лис-индикатор в конце пути (если ты уже добавляла эту функцию)
  if(typeof rotateEndFoxByOrientation === 'function'){
    rotateEndFoxByOrientation();
  }

  // ✅ пересчет точки наведения ПОСЛЕ поворота/масштаба
  var pt = puzzleContainer.localToGlobal(marblesAimContainer.x, marblesAimContainer.y);
  pt.x = pt.x/dpr;
  pt.y = pt.y/dpr;
  touchRotate.x = pt.x;
  touchRotate.y = pt.y;
}

 /*!
 * 
 * STOP GAME - This is the function that runs to stop play game
 * 
 */
function stopGame(){	
	gameData.paused = true;
	puzzlePathContainer.removeAllChildren();
	marblesContainer.removeAllChildren();
	puzzleDesignContainer.removeAllChildren();
	puzzleDesignOverlayContainer.removeAllChildren();
	marblesAimMarblesContainer.removeChild();
	marblesShootContainer.removeChild();

	stopSoundLoop('soundAlert');
	stopSoundLoop('soundMovement');
	TweenMax.killAll(false, true, false);
}

function saveGame(score){
	if ( typeof toggleScoreboardSave == 'function' ) { 
		$.scoreData.score = score;
		if(typeof type != 'undefined'){
			$.scoreData.type = type;	
		}
		toggleScoreboardSave(true);
	}

	/*$.ajax({
      type: "POST",
      url: 'saveResults.php',
      data: {score:score},
      success: function (result) {
          console.log(result);
      }
    });*/
}

 /*!
 * 
 * PREPARE STAGE - This is the function that runs to prepare stage
 * 
 */
function prepareLevel(){
	puzzleEffectContainer.removeAllChildren();
	puzzlePathContainer.removeAllChildren();
	marblesContainer.removeAllChildren();
	puzzleDesignContainer.removeAllChildren();
	puzzleDesignOverlayContainer.removeAllChildren();
	marblesAimMarblesContainer.removeAllChildren();
	foxIdleInstances.length = 0;
    foxIdleFrameIndex = 0;
    foxIdleFrameTick = 0;
	foxAlertInstances.length = 0;
    foxAlertFrameIndex = 0;
    foxAlertFrameTick = 0;
	gameStatusContainer.alpha = 0;
	gameScoreComboTxt.text = '';

	playerData.score = gameData.mode == 'level' ? 0 : gameData.stageScore;
	gameData.aim = true;
	gameData.over = false;
	gameData.complete = false;

	gameData.tweenSpeedAdjust = .2;
	gameData.blastCon = true;
	gameData.nextIndex = -1;
	gameData.targetObj = null;
	gameData.targetNextObj = null;
	gameData.shots = [];
	gameData.paths = [];
	gameData.tails = [];
	gameData.alert = false;
	gameData.lastBall = null;

	gameData.powers = {
		next:'',
		rainbow:gameData.mode == 'level' ? contentData[gameData.levelIndex].powers.rainbow : gameData.stagePowers.rainbow,
		thunder:gameData.mode == 'level' ? contentData[gameData.levelIndex].powers.thunder : gameData.stagePowers.thunder,
		fireball:gameData.mode == 'level' ? contentData[gameData.levelIndex].powers.fireball : gameData.stagePowers.fireball,
	}

	thunderEffect.alpha = 0;
	puzzleBgContainer.removeAllChildren();

	var isPlay = true;
	if($.editor.enable){
		puzzleBgContainer.addChild($.puzzle[gameData.levelIndex]);
		if(edit.option != 'play'){
			isPlay = false;
		}
	}else{
		if(gameData.mode == 'level'){			
			var bgPuzzle = new createjs.Bitmap(loader.getResult('bgPuzzle'+gameData.levelIndex));
		}else{			
			var bgPuzzle = new createjs.Bitmap(loader.getResult('mapEndless'));
		}
		centerReg(bgPuzzle);
		puzzleBgContainer.addChild(bgPuzzle);
	}

	updateGameScore();
	updateGamePowers();

	marblesAimContainer.x = itemPlate.x = gameData.mode == 'level' ? contentData[gameData.levelIndex].shoot.x : gameSettings.endless.shoot.x;
	marblesAimContainer.y = itemPlate.y = gameData.mode == 'level' ? contentData[gameData.levelIndex].shoot.y : gameSettings.endless.shoot.y;
	marblesAimContainer.rotation = 0;
	itemShootTopBlink.visible = false;

	if(isPlay){
		gamePowersContainer.visible = true;
		if(gameData.powers.rainbow == 0 && gameData.powers.thunder == 0 && gameData.powers.fireball == 0){
			gamePowersContainer.visible = false;
		}

		playSound('soundStart');
		playSoundLoop('soundMovement');
		touchScreen.visible = true;
		touchRotate.visible = true;

		var paths = gameData.mode == 'level' ? contentData[gameData.levelIndex].paths : gameSettings.endless.paths;
		for(var n=0; n<paths.length; n++){
			createLoop(n);
		}
		fastForwardTime();
		showNextMarble();
	}else{
		touchScreen.visible = false;
		touchRotate.visible = false;
	}
	
	loopShootBlink();
	resizePuzzle();
}

function loopShootBlink(){
	var blinkTimer = randomIntFromInterval(1,3);
	itemShootTopBlink.visible = false;
	TweenMax.to(itemShootTopBlink, blinkTimer, {overwrite:true, onComplete:function(){
		blinkTimer = randomIntFromInterval(1,2) * .1;
		itemShootTopBlink.visible = true;
		TweenMax.to(itemShootTopBlink, blinkTimer, {overwrite:true, onComplete:loopShootBlink});
	}});
}

 /*!
 * 
 * CREATE LOOP - This is the function that runs to create new loop
 * 
 */
 function createLoop(pathIndex){
	var targetPaths = gameData.mode == 'level' ? contentData[gameData.levelIndex].paths : gameSettings.endless.paths;
	var path = targetPaths[pathIndex].path.slice();
	var marbles = generateMarblesList(pathIndex);
	marbles.push(-1);

	var posLength = (marbles.length * (gameSettings.marbleRadius*2));
	var checkAngle = getDirection(targetPaths[pathIndex].path[1].x, targetPaths[pathIndex].path[1].y, targetPaths[pathIndex].path[0].x, targetPaths[pathIndex].path[0].y);
	var posStart = getAnglePosition(targetPaths[pathIndex].path[0].x, targetPaths[pathIndex].path[0].y, posLength, checkAngle);
	var posCenter = getCenterPosition(targetPaths[pathIndex].path[0].x, targetPaths[pathIndex].path[0].y, posStart.x, posStart.y);
	path.unshift({x:posCenter.x, y:posCenter.y});
	path.unshift({x:posStart.x, y:posStart.y});

	gameData.paths.push({
		idle:{},
		balls:[],
		tweenSpace:0,
		removeCount:0,
		insertIndex:-1,
		progressStart:0,
		progressAlert:.8,
		timeScale:1,
		tweenSpeed:gameData.mode == 'level' ? targetPaths[pathIndex].speed : targetPaths[pathIndex].speed - (targetPaths[pathIndex].stage.speedIncrease * (gameData.stageIndex+1)),
		preview:targetPaths[pathIndex].preview,
		path:path,
		pathAlert:null,
		alert:false,
		bounce:false,
	});

	var pathIndex = gameData.paths.length-1
	var currentPath = gameData.paths[pathIndex];

	findMarbleSpace(pathIndex);
	currentPath.progressStart = convertProgress(currentPath.tweenSpace * marbles.length);
	var startProgress = gameData.mode == 'level' ? contentData[gameData.levelIndex].paths[pathIndex].startProgress : gameSettings.endless.paths[pathIndex].startProgress;
	if(startProgress != 0){
		currentPath.progressStart = startProgress;
	}

	//guide
	var pathShape = drawPath(pathIndex);
	currentPath.pathAlert = drawPath(pathIndex, true);
	currentPath.pathAlert.alpha = 0;
	puzzlePathContainer.addChild(pathShape, currentPath.pathAlert);

	var caveExit = new createjs.Container();
	centerReg(caveExit);
	caveExit.tween = TweenMax.to(caveExit, currentPath.tweenSpeed, {bezier:{type:"quadratic", values:currentPath.path, autoRotate:true}, ease:Linear.easeNone, repeat:0, overwrite:true});
	caveExit.tween.paused(true);
	caveExit.tween.progress(1);

	// --- FOX вместо выходной дыры (пока только idle) ---
    var foxIdle = createFoxIdleInstance();
    foxIdle.container.tween = TweenMax.to(foxIdle.container, currentPath.tweenSpeed, {
    bezier:{type:"quadratic", values:currentPath.path, autoRotate: false},
    ease:Linear.easeNone,
    repeat:0,
    overwrite:true
    });
    foxIdle.container.tween.paused(true);
    foxIdle.container.tween.progress(1);

	// --- FOX ALERT (тревожный), из 3 кадров ---
var foxAlert = createFoxAlertInstance();
foxAlert.container.tween = TweenMax.to(foxAlert.container, currentPath.tweenSpeed, {
  bezier:{type:"quadratic", values:currentPath.path, autoRotate:false},
  ease:Linear.easeNone,
  repeat:0,
  overwrite:true
});
foxAlert.container.tween.paused(true);
foxAlert.container.tween.progress(1);

// по умолчанию тревожный скрыт
foxAlert.container.visible = false;

// (опционально) смещение, чтобы дорожка не "резала" лиса
// направление последнего сегмента пути (от предпоследней точки к последней)
var pts = currentPath.path;
var end = pts[pts.length - 1];
var prev = pts[pts.length - 2];

var vx = end.x - prev.x;
var vy = end.y - prev.y;

var len = Math.sqrt(vx * vx + vy * vy) || 1;
vx /= len;
vy /= len;

// нормаль (вбок), если понадобится
var nx = -vy;
var ny = vx;

// настройка
var offsetForward = 25; // насколько "вперед" вдоль пути сдвинуть лиса
var offsetSide = 0;     // насколько "в сторону" (попробуй 5 или -5 если надо)

var ox = vx * offsetForward + nx * offsetSide;
var oy = vy * offsetForward + ny * offsetSide;

foxIdle.container.x += ox;
foxIdle.container.y += oy;
foxAlert.container.x += ox;
foxAlert.container.y += oy;


// сохраним в path, чтобы togglePathAlert мог переключать
currentPath.idle.foxIdle = foxIdle;
currentPath.idle.foxAlert = foxAlert;


    // дыру пока оставляем в проекте (на будущие состояния), но сейчас прячем
    caveExit.visible = false;

	var caveEnter = new createjs.Bitmap(loader.getResult('itemCaveEnter'));
	centerReg(caveEnter);
	caveEnter.tween = TweenMax.to(caveEnter, currentPath.tweenSpeed, {bezier:{type:"quadratic", values:currentPath.path, autoRotate:true}, ease:Linear.easeNone, repeat:0, overwrite:true});
	caveEnter.tween.paused(true);
	caveEnter.tween.progress(currentPath.progressStart);

	var caveEnterTop = new createjs.Bitmap(loader.getResult('itemCaveEnterTop'));
	centerReg(caveEnterTop);
	caveEnterTop.tween = TweenMax.to(caveEnterTop, currentPath.tweenSpeed, {bezier:{type:"quadratic", values:currentPath.path, autoRotate:true}, ease:Linear.easeNone, repeat:0, overwrite:true});
	caveEnterTop.tween.paused(true);
	caveEnterTop.tween.progress(currentPath.progressStart);

	puzzleDesignOverlayContainer.addChild(caveEnterTop);
	puzzleDesignContainer.addChild(caveEnter, caveExit, foxIdle.container, foxAlert.container);
puzzleDesignContainer.setChildIndex(foxAlert.container, puzzleDesignContainer.numChildren-1);
puzzleDesignContainer.setChildIndex(foxIdle.container, puzzleDesignContainer.numChildren-1);


	var progress = currentPath.tweenSpace * marbles.length;
	for(var b=0; b<marbles.length; b++){
		createMarble(pathIndex, marbles[b], progress);
		progress -= currentPath.tweenSpace;
	}

	sortMarbleIndex(pathIndex);
}

function generateMarblesList(pathIndex){
	var targetPaths = gameData.mode == 'level' ? contentData[gameData.levelIndex].paths : gameSettings.endless.paths;
	if(targetPaths[pathIndex].marbles.list.length > 0){
		return targetPaths[pathIndex].marbles.list.slice();
	}else{
		var totalMarble = targetPaths[pathIndex].marbles.total;
		var marbleTypes = targetPaths[pathIndex].marbles.types;
		var marbleRange = targetPaths[pathIndex].marbles.range;
		if(gameData.mode != 'level'){
			totalMarble = totalMarble + (targetPaths[pathIndex].stage.marblesTotalIncrease * (gameData.stageIndex));
			marbleTypes = marbleTypes + (targetPaths[pathIndex].stage.marblesTypesIncrease * (gameData.stageIndex));
			marbleTypes = marbleTypes > marbleSettings.length-1 ? marbleSettings.length-1 : marbleTypes;
		}

		var marbleTypesArr = [];
		var marbleTypesArrIndex = 0;
		for(var n=0; n<marbleTypes; n++){
			marbleTypesArr.push(n);
		}
		shuffle(marbleTypesArr);

		var lastMarbleIndex = -1;
		var marblesList = [];
		var sameCount = 0;
		var sameCountMax = randomIntFromInterval(marbleRange[0], marbleRange[1]);
		for(var n=0; n<totalMarble; n++){
			lastMarbleIndex = marbleTypesArr[marbleTypesArrIndex];
			marblesList.push(marbleTypesArr[marbleTypesArrIndex]);
			sameCount++;
			if(sameCount >= sameCountMax){
				marbleTypesArrIndex++;
				if(marbleTypesArrIndex > marbleTypesArr.length-1){
					marbleTypesArrIndex = 0;
					if(marbleTypesArr.length > 2){
						for(var s=0; s<10; s++){
							shuffle(marbleTypesArr);
							if(lastMarbleIndex != marbleTypesArr[0]){
								s = 10;
							}
						}
					}
				}

				sameCount = 0;
				sameCountMax = randomIntFromInterval(marbleRange[0], marbleRange[1]);
			}
		}

		return marblesList;
	}
}

function drawPath(pathIndex, alert){
	var targetPaths = gameData.mode == 'level' ? contentData[gameData.levelIndex].paths : gameSettings.endless.paths;
	var strokeSize = targetPaths[pathIndex].pathStroke;
	var pathColor = alert == true ? gameSettings.alertColor : targetPaths[pathIndex].pathColor;
	var pathShape = new createjs.Shape();
	pathShape.graphics.setStrokeStyle(strokeSize,'round','round').beginStroke(pathColor).moveTo(targetPaths[pathIndex].path[0].x, targetPaths[pathIndex].path[0].y);
	pathShape.alpha = targetPaths[pathIndex].pathAlpha;

	for(var p=0;p<targetPaths[pathIndex].path.length;p++){
		if(targetPaths[pathIndex].path.length - p > 2 && isEven(p)){
			pathShape.graphics.curveTo(targetPaths[pathIndex].path[p+1].x, targetPaths[pathIndex].path[p+1].y, targetPaths[pathIndex].path[p+2].x, targetPaths[pathIndex].path[p+2].y);
		}
	}
	return pathShape;
}

function findMarbleSpace(pathIndex){
	var progress = 0.00001;
	var progressLoopIncrease = 0.00005;

	var thisPath = gameData.paths[pathIndex];
	var tempBallA = {x:0, y:0};
	var tempBallB = {x:0, y:0};
	tempBallA.tween = TweenMax.to(tempBallA, thisPath.tweenSpeed, {bezier:{type:"quadratic", values:thisPath.path, autoRotate:true}, ease:Linear.easeNone, repeat:0, overwrite:true});
	tempBallB.tween = TweenMax.to(tempBallB, thisPath.tweenSpeed, {bezier:{type:"quadratic", values:thisPath.path, autoRotate:true}, ease:Linear.easeNone, repeat:0, overwrite:true});
	tempBallA.tween.paused(true);
	tempBallB.tween.paused(true);
	tempBallA.tween.progress(progress);
	tempBallB.tween.progress(progress);

	var progressLoop = progressLoopIncrease;
	var totalLoop = 1000;
	for(var n=0; n<totalLoop; n++){
		tempBallB.tween.progress(progressLoop);
		var checkDistance = getDistance(tempBallA.x, tempBallA.y, tempBallB.x, tempBallB.y);
		if(checkDistance > gameSettings.marbleRadius*2){
			thisPath.tweenSpace = progressLoop;
			n = totalLoop;
		}
		progressLoop += progressLoopIncrease;
	}
	thisPath.tweenSpace = Number(thisPath.tweenSpace.toFixed(4));
}

 /*!
 * 
 * BALL FORWARD - This is the function that runs to forward
 * 
 */
function fastForwardTime(){
	for(var n=0; n<gameData.paths.length; n++){
		var thisPath = gameData.paths[n];
		thisPath.timeScale = 10;
		for(var b=0; b<thisPath.balls.length; b++){
			var thisBall = thisPath.balls[b];
			thisBall.tween.timeScale(thisPath.timeScale);
		}

		startForwardTime(n);
	}
}

function startForwardTime(pathIndex){
	var thisPath = gameData.paths[pathIndex];
	TweenMax.to(thisPath.idle, 3, {overwrite:true, onUpdate:function(){
		var totalPresent = 0;
		for(var b=0; b<thisPath.balls.length; b++){
			var thisBall = thisPath.balls[b];
			if(thisBall.tween.progress() >= thisPath.progressStart){
				totalPresent++;
			}
		}

		if(totalPresent >= thisPath.preview){
			TweenMax.killTweensOf(thisPath.idle);
			stopForwardTime(pathIndex);
		}
	}, onComplete:stopForwardTime, onCompleteParams:[pathIndex]});
}

function stopForwardTime(pathIndex){
	var thisPath = gameData.paths[pathIndex];
	thisPath.timeScale = 1;
	for(var b=0; b<thisPath.balls.length; b++){
		var thisBall = thisPath.balls[b];
		thisBall.tween.timeScale(thisPath.timeScale);
	}
}

 /*!
 * 
 * NEXT BALL - This is the function that runs to show next ball
 * 
 */
function showNextMarble(){
	marblesShootContainer.removeChild();

	if(gameData.nextIndex == -1){
		gameData.nextIndex = getExistingColor();
	}

	var ballIndex = gameData.nextIndex;
	gameData.nextIndex = getExistingColor();

	if(gameData.targetNextObj == null){
		gameData.targetObj = createAsset(-1, ballIndex);
		gameData.targetObj.rotation = 90;
		marblesAimMarblesContainer.addChild(gameData.targetObj);
	}else{
		if(gameData.powers.next != ''){
			marblesAimMarblesContainer.removeChild(gameData.targetObj);

			gameData.targetObj = createAsset(-1, ballIndex, gameData.powers.next);
			gameData.targetObj.rotation = 90;
			marblesAimMarblesContainer.addChild(gameData.targetObj);
		}else{
			gameData.targetObj = gameData.targetNextObj;
		}
	}
	gameData.targetObj.texture.gotoAndPlay('animate');
	TweenMax.to(gameData.targetObj, .2, {y:40, scale:1, overwrite:true});

	gameData.targetNextObj = createAsset(-1, gameData.nextIndex);
	gameData.targetNextObj.scale = .6;
	gameData.targetNextObj.y = -50;
	gameData.targetNextObj.rotation = 90;
	gameData.targetNextObj.texture.gotoAndPlay('animate');
	marblesAimMarblesContainer.addChild(gameData.targetNextObj);
	TweenMax.to(gameData.targetNextObj, .2, {y:-28, overwrite:true});
}

function getExistingColor(){
	var existColorArr = [];
	for(var n=0; n<gameData.paths.length; n++){
		var thisPath = gameData.paths[n];
		for(var b=0; b<thisPath.balls.length; b++){
			if(existColorArr.indexOf(thisPath.balls[b].ballIndex) == -1 && thisPath.balls[b].ballIndex != -1){
				existColorArr.push(thisPath.balls[b].ballIndex);
			}
		}
	}

	if(existColorArr.length == 0){
		return Math.floor(Math.random()*marbleSettings.length);
	}else{
		shuffle(existColorArr);
		return existColorArr[0];
	}
}

function switchMarble(){
	var tempObj = gameData.targetObj;
	gameData.targetObj = gameData.targetNextObj;
	gameData.targetNextObj = tempObj;

	TweenMax.to(gameData.targetObj, .1, {y:40, scale:1, overwrite:true});
	TweenMax.to(gameData.targetNextObj, .1, {y:-28, overwrite:true});
}

function blastMarble(){
	if(!gameData.blastCon){
		return;
	}

	playSound('soundShoot');
	marblesAimMarblesContainer.removeChild(gameData.targetObj);
	
	var ptAim = puzzleContainer.globalToLocal(stage.mouseX, stage.mouseY);
	var angle = getDirection(marblesAimContainer.x, marblesAimContainer.y, ptAim.x, ptAim.y);
	if(gameData.targetObj.power == 'thunder'){
		var radiusSize = 50;
		for(var s=0; s<25; s++){
			var ptRadius = getAnglePosition(marblesAimContainer.x, marblesAimContainer.y, radiusSize, angle);
			removePowerMarbles(ptRadius, gameData.targetObj.power);
			radiusSize += 50;
		}
		updateGameScore();

		playSound('soundShock');
		thunderEffect.alpha = 1;
		TweenMax.to(thunderEffect, .2, {overwrite:true, onComplete:function(){
			TweenMax.to(thunderEffect, .2, {alpha:0, overwrite:true});
		}});
	}else if(gameData.targetObj.power == 'fireball'){
		playSound('soundFire');
		var pt = marblesAimContainer.localToLocal(gameData.targetObj.x, gameData.targetObj.y, marblesContainer);
		var fireTotal = 10;
		var fireAngleDivide = 150/fireTotal;
		var fireAngle = angle-75;
		for(var n=0; n<fireTotal; n++){
			animateFireball(pt, fireAngle);
			fireAngle += fireAngleDivide;
		}
	}else{
		var pt = marblesAimContainer.localToLocal(gameData.targetObj.x, gameData.targetObj.y, marblesContainer);
		var newCircleShape = createAsset(-1, gameData.targetObj.ballIndex, gameData.targetObj.power);
		newCircleShape.active = true;
		newCircleShape.x = pt.x;
		newCircleShape.y = pt.y;
		marblesShootContainer.addChild(newCircleShape);
		gameData.shots.push(newCircleShape);

		var pt = getAnglePosition(marblesAimContainer.x, marblesAimContainer.y, 1200, angle);
		newCircleShape.rotation = angle;
		var lastPos = {x:newCircleShape.x, y:newCircleShape.y};
		TweenMax.to(newCircleShape, 1.5, {x:pt.x, y:pt.y, overwrite:true, onUpdate:function(){
			if(getDistance(lastPos.x, lastPos.y, newCircleShape.x, newCircleShape.y) > 10){
				drawMarbleTail(newCircleShape);
				lastPos.x = newCircleShape.x;
				lastPos.y = newCircleShape.y;
			}
		}, onComplete:function(){
			newCircleShape.active = false;
			marblesShootContainer.removeChild(newCircleShape);
			marblesShootTailContainer.removeChild(newCircleShape.shapeTail);
		}});
	}

	marblesAimMoveContainer.y = -15;
	TweenMax.to(marblesAimMoveContainer, .3, {y:0, ease:bounceBack.easeIn, overwrite:true});
	showNextMarble();
}

function animateFireball(pt, fireAngle){
	var power = gameData.targetObj.power;
	var newCircleShape = createAsset(-1, gameData.targetObj.ballIndex, gameData.targetObj.power);
	newCircleShape.active = true;
	newCircleShape.x = pt.x;
	newCircleShape.y = pt.y;
	marblesShootContainer.addChild(newCircleShape);

	var pt = getAnglePosition(marblesAimContainer.x, marblesAimContainer.y, 1200, fireAngle);
	newCircleShape.rotation = fireAngle;
	var lastPos = {x:newCircleShape.x, y:newCircleShape.y};
	TweenMax.to(newCircleShape, 1.5, {x:pt.x, y:pt.y, ease:Sine.easeOut, overwrite:true, onUpdate:function(){
		if(getDistance(lastPos.x, lastPos.y, newCircleShape.x, newCircleShape.y) > 10){
			drawMarbleTail(newCircleShape);
			lastPos.x = newCircleShape.x;
			lastPos.y = newCircleShape.y;
		}
		if(removePowerMarbles(newCircleShape, power)){
			playSound('soundFireExplode');
			TweenMax.killTweensOf(newCircleShape);
			newCircleShape.active = false;
			marblesShootContainer.removeChild(newCircleShape);
			marblesShootTailContainer.removeChild(newCircleShape.shapeTail);
		};
	}, onComplete:function(){
		TweenMax.to(newCircleShape, .2, {alpha:0, overwrite:true, onComplete:function(){
			newCircleShape.active = false;
			marblesShootContainer.removeChild(newCircleShape);
			marblesShootTailContainer.removeChild(newCircleShape.shapeTail);
		}});
	}});
}

 /*!
 * 
 * DRAW MARBLE TAIL - This is the function that runs to draw marble tail
 * 
 */
function drawMarbleTail(thisBall) {
	thisBall.shapeTail.removeAllChildren();

	var pt = new createjs.Point(thisBall.x, thisBall.y);
	thisBall.tails.unshift(pt);
	thisBall.tails = thisBall.tails.slice(0,20);

	var points = thisBall.tails;
	var length = thisBall.tails.length - 2;
	var radiusNum = gameSettings.marbleRadius * 2;
	var alphaNum = .5;
	var tailColor = thisBall.power == 'fireball' ? gameSettings.fireColor : gameSettings.tailColor;
    for(var i = 0; i <= length; i++) {
		var midPt = getMidPoint(points[i+1], points[i]);
		var trail = new createjs.Shape();
		trail.graphics.setStrokeStyle(radiusNum,'round','round').beginStroke(tailColor).mt(points[i].x,points[i].y).curveTo(midPt.x, midPt.y, points[i+1].x,points[i+1].y).endStroke();
		trail.alpha = alphaNum;
		thisBall.shapeTail.addChild(trail);

		radiusNum -= 3;
		radiusNum = radiusNum < 0 ? 0 : radiusNum;
		alphaNum -= .05;
		alphaNum = alphaNum < 0 ? 0 : alphaNum;
    }
}

function getMidPoint(p1, p2) {
	return {
	  x: p1.x + (p2.x - p1.x) / 2,
	  y: p1.y + (p2.y - p1.y) / 2
	};
}

 /*!
 * 
 * CREATE BALL - This is the function that runs to create ball
 * 
 */
function createAsset(pathIndex, index, power){
	var randomBallIndex = index == undefined ? Math.floor(Math.random()*marbleSettings.length) : index;
	var circleContainer = new createjs.Container();
	var newDotFront = new createjs.Shape();
	newDotFront.graphics.beginFill('#fff').drawCircle(0,0,5);
	newDotFront.x = gameSettings.marbleRadius;
	var newDotBack = new createjs.Shape();
	newDotBack.graphics.beginFill('#ccff00').drawCircle(0,0,5);
	newDotBack.x = -gameSettings.marbleRadius;

	var newTexture;
	var newMarble = new createjs.Bitmap(loader.getResult('itemCavePush'));
	if(randomBallIndex != -1){
		if(power == 'rainbow'){
			newMarble = new createjs.Bitmap(loader.getResult('itemRainbow'));
		}else if(power == 'thunder'){
			newMarble = new createjs.Bitmap(loader.getResult('itemThunder'));
		}else if(power == 'fireball'){
			newMarble = new createjs.Bitmap(loader.getResult('itemFireball'));
		}else{
			newMarble = new createjs.Bitmap(loader.getResult('marble'+randomBallIndex));
		}
		
		var _frameW = 42;
		var _frameH = 39;
		var _frame = {"regX":_frameW/2, "regY":_frameH/2, "width": _frameW, "height": _frameH, "count": 10};
		var _animations = {
			animate:{frames: [9,8,7,6,5,4,3,2,1,0], speed:1},
		};
							
		var spritesheetData = new createjs.SpriteSheet({
			"images": [loader.getResult('marbleTexture'+randomBallIndex).src],
			"frames": _frame,
			"animations": _animations
		});
		
		newTexture = new createjs.Sprite(spritesheetData, "animate");
		newTexture.framerate = 30;
		newTexture.gotoAndStop(randomIntFromInterval(0,9));
	}
	centerReg(newMarble);
	var tempTxt = new createjs.Text();
	tempTxt.font = "20px forqueregular";
	tempTxt.color = '#fff';
	tempTxt.textAlign = "center";
	tempTxt.textBaseline='alphabetic';
	tempTxt.alpha = 0;

	circleContainer.addChild(newMarble, newTexture, tempTxt);

	var shapeTail = new createjs.Container();
	marblesShootTailContainer.addChild(shapeTail);

	circleContainer.circle = newMarble;
	circleContainer.texture = newTexture;
	circleContainer.ballIndex = randomBallIndex;
	circleContainer.tweenAdjust = {progress:0, oriProgress:0};
	circleContainer.newDotFront = newDotFront;
	circleContainer.newDotBack = newDotBack;
	circleContainer.tempTxt = tempTxt;
	circleContainer.lastProgress = 0;
	circleContainer.tails = [];
	circleContainer.shapeTail = shapeTail;
	circleContainer.power = power;

	if(pathIndex != -1){
		var thisPath = gameData.paths[pathIndex];
		circleContainer.x = thisPath.path[0].x;
		circleContainer.y = thisPath.path[0].y;
		circleContainer.tween = TweenMax.to(circleContainer, thisPath.tweenSpeed, {bezier:{type:"quadratic", values:thisPath.path, autoRotate:true}, ease:Linear.easeNone, repeat:0, overwrite:true});
		circleContainer.state = 'play';
	}

	return circleContainer;
}

function createMarble(pathIndex, index, progress){
	var thisPath = gameData.paths[pathIndex];
	var newCircleShape = createAsset(pathIndex, index);
	newCircleShape.tween.timeScale(thisPath.timeScale);
	if(progress != undefined){
		newCircleShape.tween.progress(progress);
	}
	newCircleShape.index = thisPath.balls.length;
	newCircleShape.groupID = -1;
	newCircleShape.lastProgress = progress;
	marblesContainer.addChild(newCircleShape);
	thisPath.balls.push(newCircleShape);
}

 /*!
 * 
 * MERGE GROUP - This is the function that runs to merge group
 * 
 */
function mergeGroup(pathIndex, index, thisShot){
	var thisPath = gameData.paths[pathIndex];
	thisPath.removeCount = 0;

	var isFront = false;
	var targetBall = thisPath.balls[index];
	var frontPt = targetBall.localToLocal(targetBall.newDotFront.x, targetBall.newDotFront.y, marblesContainer);
	var backPt = targetBall.localToLocal(targetBall.newDotBack.x, targetBall.newDotBack.y, marblesContainer);
	var getFrontDistance = getDistance(thisShot.x, thisShot.y, frontPt.x, frontPt.y);
	var getBackDistance = getDistance(thisShot.x, thisShot.y, backPt.x, backPt.y);

	if(thisShot.power == 'rainbow'){
		thisShot.active = false;
		playSound('soundRainbow');
		marblesShootContainer.removeChild(thisShot);
		marblesShootTailContainer.removeChild(thisShot.shapeTail);
		removePowerMarbles(targetBall.ballIndex, thisShot.power);
		return;
	}

	if(getFrontDistance < getBackDistance){
		isFront = true;
	}
	
	var newCircleShape = createAsset(pathIndex, thisShot.ballIndex);
	marblesContainer.addChild(newCircleShape);

	if(isFront){
		insertIntoArray(thisPath.balls, index, newCircleShape);
		thisPath.insertIndex = index;
		newCircleShape.tween.progress(convertProgress(thisPath.balls[index+1].tween.progress() + thisPath.tweenSpace));
	}else{
		insertIntoArray(thisPath.balls, index+1, newCircleShape);
		thisPath.insertIndex = index+1;
		newCircleShape.tween.progress(thisPath.balls[index].tween.progress());
	}
	sortMarbleIndex(pathIndex);
	setMarbleState(pathIndex);

	var backBall = null;
	for(var b=index; b>=0; b--){
		var thisBall = thisPath.balls[b];
		if(backBall == null){
			backBall = thisBall;
		}
		if(thisBall.state == 'play'){
			tweenMergeProgress(pathIndex, thisBall);
		}else if(thisBall.state == 'idle'){
			var progress = convertProgress(thisBall.tween.progress() - backBall.tween.progress());
			if(progress <= thisPath.tweenSpace*2){
				tweenMergeProgress(pathIndex, thisBall);
			}else{
				b = -1;
			}
		}
		backBall = thisBall;
	}

	playSound('soundJoin');
	var pt = marblesShootContainer.localToLocal(thisShot.x, thisShot.y, newCircleShape);
	newCircleShape.circle.x = pt.x;
	newCircleShape.circle.y = pt.y;
	newCircleShape.texture.x = pt.x;
	newCircleShape.texture.y = pt.y;
	TweenMax.to(newCircleShape.circle, gameData.tweenSpeedAdjust, {x:0, y:0, overwrite:true, onComplete:removeSameMarble, onCompleteParams:[pathIndex, newCircleShape]});
	TweenMax.to(newCircleShape.texture, gameData.tweenSpeedAdjust, {x:0, y:0, overwrite:true});

	thisShot.active = false;
	marblesShootContainer.removeChild(thisShot);
	marblesShootTailContainer.removeChild(thisShot.shapeTail);
}

function tweenMergeProgress(pathIndex, thisBall){
	var thisPath = gameData.paths[pathIndex];
	if(thisBall.index == thisPath.insertIndex){
		return;
	}

	var prevBall = thisPath.balls[thisPath.insertIndex];
	thisBall.tweenAdjust.progress = 0;
	var tweenProgress = thisPath.tweenSpace * ((thisPath.insertIndex - thisBall.index)-1);
	TweenMax.to(thisBall.tweenAdjust, gameData.tweenSpeedAdjust, {progress:thisPath.tweenSpace, overwrite:true, onUpdate:function(){
		thisBall.tween.progress(convertProgress(prevBall.tween.progress() + (tweenProgress + thisBall.tweenAdjust.progress)));
	}});
}

 /*!
 * 
 * REMOVE BALL - This is the function that runs to remove ball
 * 
 */
function removeSameMarble(pathIndex, insertBall){
	var thisPath = gameData.paths[pathIndex];
	if(thisPath.bounce){
		return;
	}

	thisPath.removeCount++;
	var removeGroup = [];
	removeGroup.push(insertBall);

	for(var b=insertBall.index+1; b<thisPath.balls.length; b++){
		var thisBall = thisPath.balls[b];
		if(removeGroup[0].ballIndex == thisBall.ballIndex && removeGroup[0].groupID == thisBall.groupID){
			removeGroup.push(thisBall);
		}else{
			b = thisPath.balls.length;
		}
	}
	
	for(var b=insertBall.index-1; b>=0; b--){
		var thisBall = thisPath.balls[b];
		if(removeGroup[0].ballIndex == thisBall.ballIndex && removeGroup[0].groupID == thisBall.groupID){
			removeGroup.push(thisBall);
		}else{
			b = -1;
		}
	}

	if(removeGroup.length >= 3){
		if(thisPath.removeCount > 1){
			var pt = puzzleContainer.localToLocal(insertBall.x, insertBall.y, puzzleEffectContainer);
			createEffect(pt.x, pt.y, gameSettings.comboScore, 'combo', thisPath.removeCount);
			animateComboText(thisPath.removeCount);
			playerData.score += gameSettings.comboScore;
		}
		playerData.score += gameSettings.score * removeGroup.length;
		updateGameScore();

		for(var r=0; r<removeGroup.length; r++){
			removeMarble(pathIndex, removeGroup[r]);
		}
	}
	checkChainMarble(pathIndex);
}

function removeMarble(pathIndex, thisBall){
	var pt = marblesContainer.localToLocal(thisBall.x, thisBall.y, puzzleEffectContainer);
	createEffect(pt.x, pt.y, gameSettings.score, 'score');

	var randomSound = Math.floor(Math.random()*3)+1;
	playSound('soundSmash'+randomSound);

	var thisPath = gameData.paths[pathIndex];
	var stopCon = false;
	for(var b=thisPath.balls.length; b>=0; b--){
		if(thisBall == thisPath.balls[b]){
			stopCon = true;
			thisPath.balls[b].state = 'stop';
			thisPath.balls[b].tween.paused(true);
			
			startExplode(thisPath.balls[b]);
			animateRemoveMarble(thisPath.balls[b]);
			thisPath.balls.splice(b,1);
		}else if(stopCon){
			thisPath.balls[b].state = 'idle';
			thisPath.balls[b].tween.paused(true);
		}
	}
}

function startExplode(thisBall){
	var totalExplode = randomIntFromInterval(3,6);
	for(var n=0; n<totalExplode; n++){
		var randomRock = Math.floor(Math.random() * 5)+1;
		var newExplode = new createjs.Bitmap(loader.getResult('itemRock'+randomRock));
		centerReg(newExplode);
		newExplode.x = thisBall.x;
		newExplode.y = thisBall.y;
		newExplode.rotation = randomIntFromInterval(0,360);
		marblesContainer.addChild(newExplode);
		animateExplode(newExplode);
	}
}

function animateExplode(thisExplode){
	var range = gameSettings.marbleRadius * 2;
	var tweenSpeed = randomIntFromInterval(2,5) * .1;
	var randomX = randomIntFromInterval(-range,range);
	var randomY = randomIntFromInterval(-range,range);
	var randomRotate = randomIntFromInterval(-90,90);
	TweenMax.to(thisExplode, tweenSpeed, {x:thisExplode.x + randomX, y:thisExplode.y + randomY, rotation:thisExplode.rotation + randomRotate, overwrite:true, onComplete:function(){
		TweenMax.to(thisExplode, tweenSpeed, {delay:.5, alpha:0, overwrite:true, onComplete:function(){
			marblesContainer.removeChild(thisExplode);
		}});
	}});
}

function animateRemoveMarble(thisBall){
	TweenMax.to(thisBall, gameData.tweenSpeedAdjust*2, {scale:0, overwrite:true, onComplete:function(){
		marblesContainer.removeChild(thisBall);
		marblesShootTailContainer.removeChild(thisBall.shapeTail);
	}});
}

/*!
 * 
 * CREATE EFFECT - This is the function that runs to create effect
 * 
 */
function createEffect(x,y,score,type,combo){
	var newEffectContainer = new createjs.Container();
	var effectTxt = new createjs.Text();
	effectTxt.font = "28px forqueregular";
	effectTxt.color = '#fff';
	effectTxt.textAlign = "center";
	effectTxt.textBaseline='alphabetic';

	var effectOutlineTxt = new createjs.Text();
	effectOutlineTxt.font = "28px forqueregular";
	effectOutlineTxt.color = '#000';
	effectOutlineTxt.textAlign = "center";
	effectOutlineTxt.textBaseline='alphabetic';
	effectOutlineTxt.outline = 2;

	if(type == 'score'){
		effectTxt.text = '+'+score;
		effectOutlineTxt.text = '+'+score;
	}else{
		effectTxt.color = '#FFBF00';
		effectTxt.text = textStrings.scoreCombo.replace('[NUMBER]', combo)+' +'+score;
		effectOutlineTxt.text = textStrings.scoreCombo.replace('[NUMBER]', combo) + ' +'+score;
	}

	newEffectContainer.x = x;
	newEffectContainer.y = y;
	if(type == 'combo'){
		newEffectContainer.y -= 25;
	}
	newEffectContainer.addChild(effectOutlineTxt, effectTxt);
	puzzleEffectContainer.addChild(newEffectContainer);
	animateText(newEffectContainer);
}

function animateText(newEffectContainer){
	newEffectContainer.alpha = 0;
	TweenMax.to(newEffectContainer, .5, {delay:0, y:newEffectContainer.y-10, alpha:1, ease:Sine.easeOut, overwrite:true, onComplete:function(){
		TweenMax.to(newEffectContainer, .5, {y:newEffectContainer.y-30, alpha:0, ease:Sine.easeIn, overwrite:true, onComplete:function(){
			puzzleEffectContainer.addChild(newEffectContainer);
		}});
	}});
}

function animateComboText(removeCount){
	gameScoreComboTxt.alpha = 1;
	gameScoreComboTxt.text = textStrings.scoreCombo.replace('[NUMBER]', removeCount);
	TweenMax.to(gameScoreComboTxt, .5, {delay:2, alpha:0, overwrite:true});
}

 /*!
 * 
 * MISC BALL - This is the function that runs for misc function
 * 
 */
function sortMarbleIndex(pathIndex){
	var thisPath = gameData.paths[pathIndex];
	var groupID = 0;
	for(var b=0; b<thisPath.balls.length; b++){
		var thisBall = thisPath.balls[b];
		thisBall.index = b;
		
		if(b != 0){
			var frontBall = thisPath.balls[b-1];
			if(!checkCollision(pathIndex, frontBall, thisBall)){
				groupID++;
			}
		}
		thisBall.tempTxt.text = groupID;
		thisBall.groupID = groupID;
	}
}

function checkCollision(pathIndex, thisBall, nextBall){
	var thisPath = gameData.paths[pathIndex];
	var checkDistance = getDistance(nextBall.x, nextBall.y, thisBall.x, thisBall.y);
	if(Math.round(checkDistance) <= gameSettings.marbleRadius){
		return true;
	}else{
		var progressDistance = convertProgress(thisBall.tween.progress() - nextBall.tween.progress());
		if(progressDistance <= thisPath.tweenSpace){
			return true;
		}else{
			return false;
		}
	}
}

 function adjustMarbleSpace(pathIndex){
	var thisPath = gameData.paths[pathIndex];
	var lastBall = null;
	for(var b=thisPath.balls.length-1; b>=0; b--){
		var thisBall = thisPath.balls[b];
		if(lastBall == null){
			lastBall = thisBall;
		}else{
			if(checkCollision(pathIndex, thisBall, lastBall)){
				thisBall.tween.progress(lastBall.tween.progress() + thisPath.tweenSpace);
			}
			lastBall = thisBall;
		}
	}
}

function setMarbleState(pathIndex){
	var thisPath = gameData.paths[pathIndex];
	var thisState = 'idle';
	var backBall = null;
	if(thisPath.insertIndex+1 < thisPath.balls.length){
		backBall = thisPath.balls[thisPath.insertIndex+1];
		var insertBall = thisPath.balls[thisPath.insertIndex];
		if(checkCollision(pathIndex, insertBall, backBall)){	
			thisState = backBall.state;
		}
	}
	for(var b=thisPath.insertIndex; b>=0; b--){
		var thisBall = thisPath.balls[b];
		if(thisState == 'idle'){
			if(thisBall != undefined){
				thisBall.state = thisState;
				thisBall.tween.paused(true);
			}
		}
	}
}

var insertIntoArray = (array, index, ...values) => {
	while (index > array.length) {
		array.push(undefined);
	}
	array.splice(index, 0, ...values);
};

function getDuration(distance, pixelsPerSecond){
	var duration = distance / pixelsPerSecond;
	return duration;
}

function convertProgress(progressDistance){
	return Number(progressDistance.toFixed(4));
}

 /*!
 * 
 * CHAIN BALL - This is the function that runs to chain ball
 * 
 */
function checkChainMarble(pathIndex){
	var thisPath = gameData.paths[pathIndex];
	sortMarbleIndex(pathIndex);
	adjustMarbleSpace(pathIndex);

	var chainGroup = [];
	var frontBall = null;
	for(var b=0; b<thisPath.balls.length; b++){
		var thisBall = thisPath.balls[b];
		if(b != 0){
			if(thisBall.groupID != frontBall.groupID){
				if(thisBall.ballIndex == frontBall.ballIndex){
					startChainMarble(pathIndex, thisBall, chainGroup);
					b = thisPath.balls.length;
				}else if(b == thisPath.balls.length-1 && thisBall.ballIndex == -1){
					startChainMarble(pathIndex, thisBall, chainGroup);
					b = thisPath.balls.length;
				}
				chainGroup.length = 0;
			}
		}
		frontBall = thisBall;
		chainGroup.push(thisBall);
	}
	//TweenMax.pauseAll(true, true);
}

function startChainMarble(pathIndex, chainBall, chainGroup){
	var thisPath = gameData.paths[pathIndex];
	var loopIndex = 0;
	var chainTweenSpeed = getDuration(getDistance(chainBall.x, chainBall.y, chainGroup[chainGroup.length-1].x, chainGroup[chainGroup.length-1].y), 300);
	for(var b=chainGroup.length-1; b>=0; b--){
		var thisBall = chainGroup[b];
		thisBall.tweenAdjust.progress = thisBall.tween.progress();
		var tweenProgress = convertProgress(chainBall.tween.progress() + (thisPath.tweenSpace * loopIndex));
		tweenChainProgress(pathIndex, chainTweenSpeed, thisBall, chainBall, loopIndex+1, tweenProgress);
		loopIndex++;
	};

	TweenMax.to(thisPath.idle, chainTweenSpeed, {overwrite:true, onComplete:function(){
		sortMarbleIndex(pathIndex);
		adjustMarbleSpace(pathIndex);
		playSound('soundJoin');

		TweenMax.to(thisPath.idle, .1, {overwrite:true, onComplete:function(){
			if(gameSettings.marbleBounceEffect){
				bounceBack(pathIndex, chainBall);
			}else{
				removeSameMarble(pathIndex, chainBall);
			}
		}});
	}});
}

function tweenChainProgress(pathIndex, chainTweenSpeed, thisBall, chainBall, loopIndex, tweenProgress){
	var thisPath = gameData.paths[pathIndex];
	thisBall.tweenAdjust.progress = thisBall.tween.progress();
	TweenMax.to(thisBall.tweenAdjust, chainTweenSpeed, {progress:tweenProgress, ease:Circ.easeIn, overwrite:true, onUpdate:function(){
		if(convertProgress(thisBall.tween.progress()-chainBall.tween.progress()) < (thisPath.tweenSpace*loopIndex)){
			TweenMax.killTweensOf(thisBall.tweenAdjust);
		}else{
			thisBall.tween.progress(thisBall.tweenAdjust.progress);
		}
	}});
}

 /*!
 * 
 * BOUNCE BALL - This is the function that runs to bounce ball
 * 
 */
 function bounceBack(pathIndex, chainBall){
	var thisPath = gameData.paths[pathIndex];
	thisPath.bounce = true;
	var bounceGroup = [];
	for(var b=0; b<thisPath.balls.length; b++){
		var thisBall = thisPath.balls[b];
		if(thisBall.groupID == chainBall.groupID){
			bounceGroup.push(thisBall);
			tweenBackwardProgress(pathIndex, thisBall);
		}
	}

	TweenMax.to(thisPath.idle, gameData.tweenSpeedAdjust, {overwrite:true, onComplete:function(){	
		for(var b=0; b<bounceGroup.length; b++){
			var thisBall = bounceGroup[b];
			if(thisBall.state == 'play'){
				thisBall.tween.paused(false);
			}
		}
		thisPath.bounce = false;
		removeSameMarble(pathIndex, chainBall);
	}});
}

function tweenBackwardProgress(pathIndex, thisBall){
	var thisPath = gameData.paths[pathIndex];
	thisBall.tween.paused(true);
	thisBall.tweenAdjust.oriProgress = thisBall.tween.progress();
	thisBall.tweenAdjust.progress = 0;
	
	var progress = convertProgress((thisPath.tweenSpace/2) * thisPath.removeCount);
	TweenMax.to(thisBall.tweenAdjust, gameData.tweenSpeedAdjust, {progress:progress, ease:Circ.easeOut, overwrite:true, onUpdate:function(){
		var updateProgress = convertProgress(thisBall.tweenAdjust.oriProgress - thisBall.tweenAdjust.progress);
		updateProgress = updateProgress < 0 ? 0 : updateProgress;
		thisBall.tween.progress(updateProgress);
	}});
}

 /*!
 * 
 * LOOP BALL - This is the function that runs to loop ball
 * 
 */
function loopMarbles(){
	var noMoreBallsCount = 0;
	var isAlert = false;
	for(var n=0; n<gameData.paths.length; n++){
		var thisPath = gameData.paths[n];
		var thisPathAlert = false;

		for(var b=0; b<thisPath.balls.length; b++){
			var thisBall = thisPath.balls[b];
			if(thisBall.tween.progress() >= thisPath.progressStart-(thisPath.tweenSpace * .3)){
				marblesContainer.setChildIndex(thisBall, marblesContainer.numChildren - 1);
				thisBall.visible = true;
				updateMarbleFrame(n, thisBall);
			}else{
				thisBall.visible = false;
			}

			if(thisBall.tween.progress() >= thisPath.progressAlert){
				isAlert = true;
				thisPathAlert = true;
			}

			if(b<thisPath.balls.length-1){
				var prevBall = thisPath.balls[b+1];
				if(checkCollision(n, thisBall, prevBall) && thisBall.state == 'idle' && prevBall.state == 'play'){
					sortMarbleIndex(n);
					adjustMarbleSpace(n);
					thisBall.state = 'play';
					thisBall.tween.paused(false);
				}
			}
	
			if(thisBall.tween.progress() >= 1){
				thisBall.state = 'stop';
				thisBall.tween.paused(true);
				thisPath.balls.splice(b,1);
				if(thisBall.ballIndex == -1){
					marblesContainer.removeChild(thisBall);
					marblesShootTailContainer.removeChild(thisBall.shapeTail);
				}else{
					gameData.lastBall = thisBall;
					endGame('gameover');
				}
			}
	
			for(var s=0; s<gameData.shots.length; s++){
				var thisShot = gameData.shots[s];
				var checkDistance = getDistance(thisShot.x, thisShot.y, thisBall.x, thisBall.y);
				if(checkDistance <= (gameSettings.marbleRadius*2) && thisShot.active && thisBall.ballIndex != -1 && thisBall.visible){
					TweenMax.killTweensOf(thisShot);
					mergeGroup(n, b, thisShot);
					s = gameData.shots.length;
				}
			}
		}

		if(thisPathAlert){
			togglePathAlert(n, true);
		}else{
			togglePathAlert(n, false);
		}

		if(thisPath.balls.length == 1 && thisPath.balls[0].ballIndex == -1){
			noMoreBallsCount++;
		}	
	}

	updateGameAlertSound(isAlert);
	if(noMoreBallsCount == gameData.paths.length){
		if(gameData.mode == 'level'){
			endGame('complete');
		}else{
			endGame('endless');
		}
	}

	for(var s=0; s<gameData.shots.length; s++){
		var thisShot = gameData.shots[s];
		if(!thisShot.active){
			gameData.shots.splice(s,1);
		}
	}
}

function updateMarbleFrame(pathIndex, thisBall){
	var thisPath = gameData.paths[pathIndex];
	if(thisBall.ballIndex != -1){
		var tweenSpace = thisPath.tweenSpace/15;
		if(Math.abs(thisBall.lastProgress - thisBall.tween.progress()) > tweenSpace){
			var currentFrame = thisBall.texture.currentFrame;
			if(thisBall.lastProgress > thisBall.tween.progress()){
				currentFrame++;
				currentFrame = currentFrame > 9 ? 0 : currentFrame;
			}else{
				currentFrame--;
				currentFrame = currentFrame < 0 ? 9 : currentFrame;
			}
	
			thisBall.texture.gotoAndStop(currentFrame);
			thisBall.lastProgress = thisBall.tween.progress();
		}
	}
}

function updateGameAlertSound(con){
	if(gameData.over){
		return;
	}

	if(!gameData.alert && con){
		gameData.alert = true;
		playSoundLoop('soundAlert');
	}else if(!con){
		gameData.alert = false;
		stopSoundLoop('soundAlert');
	}
}

function togglePathAlert(pathIndex, con){
	var thisPath = gameData.paths[pathIndex];
	if(!thisPath){ return; }

	if(con){
		// включаем alert, если еще не включен
		if(!thisPath.alert){
			thisPath.alert = true;
			animatePathAlert(thisPath.pathAlert);
		}

		// переключаем лисенка в тревожное состояние
		if(thisPath.idle && thisPath.idle.foxIdle && thisPath.idle.foxAlert){
			thisPath.idle.foxIdle.container.visible = false;
			thisPath.idle.foxAlert.container.visible = true;
		}

	}else{
		// выключаем alert
		thisPath.alert = false;
		TweenMax.killTweensOf(thisPath.pathAlert);
		thisPath.pathAlert.alpha = 0;

		// возвращаем спокойного лисенка
		if(thisPath.idle && thisPath.idle.foxIdle && thisPath.idle.foxAlert){
			thisPath.idle.foxIdle.container.visible = true;
			thisPath.idle.foxAlert.container.visible = false;
		}
	}
}



function animatePathAlert(pathAlert){
	pathAlert.alpha = 0;
	TweenMax.to(pathAlert, .3, {alpha:.3, overwrite:true, onComplete:function(){
		TweenMax.to(pathAlert, .3, {alpha:0, overwrite:true, onComplete:animatePathAlert, onCompleteParams:[pathAlert]});
	}});
}

/*!
 * 
 * GAME POWERS - This is the function that runs to use game powers
 * 
 */
function useGamePowers(type){
	var canUserPower = false;
	for(var n=0; n<gameData.paths.length; n++){
		var thisPath = gameData.paths[n];
		if(thisPath.balls.length > 0){
			canUserPower = true;
		}
	}

	if(!canUserPower){
		playSound('soundError');
		return;
	}

	playSound('soundPower');
	if(type == 'rainbow'){
		gameData.powers.rainbow--;
	}else if(type == 'thunder'){
		gameData.powers.thunder--;
	}else{
		gameData.powers.fireball--;
	}
	gameData.powers.next = type;
	updateGamePowers();
	showNextMarble();
	gameData.powers.next = '';
}

function removePowerMarbles(data, power){
	var isCollision = false;
	for(var n=0; n<gameData.paths.length; n++){
		var thisPath = gameData.paths[n];
		var startPause = false;
		for(var b=thisPath.balls.length-1; b>=0; b--){
			var thisBall = thisPath.balls[b];
			if(thisBall == undefined || thisBall.ballIndex == -1){
				continue;
			}

			if(startPause && thisBall.ballIndex != -1){
				thisPath.balls[b].state = 'idle';
				thisPath.balls[b].tween.paused(true);
			}

			var isHit = false;
			if(power == 'rainbow'){
				if(thisBall.visible && thisBall.ballIndex == data){
					isHit = true;
				}
			}else if(power == 'thunder'){
				var checkDistance = getDistance(data.x, data.y, thisBall.x, thisBall.y);
				if(thisBall.visible && checkDistance <= gameData.thunderRange){
					isHit = true;
				}
			}else if(power == 'fireball'){
				var checkDistance = getDistance(data.x, data.y, thisBall.x, thisBall.y);
				if(thisBall.visible && checkDistance <= gameSettings.marbleRadius){
					isHit = isCollision = true;
				}
			}

			if(isHit){
				startPause = true;
				var pt = marblesContainer.localToLocal(thisBall.x, thisBall.y, puzzleEffectContainer);
				createEffect(pt.x, pt.y, gameSettings.score, 'score');

				var randomSound = Math.floor(Math.random()*3)+1;
				playSound('soundSmash'+randomSound);

				startExplode(thisPath.balls[b]);
				animateRemoveMarble(thisPath.balls[b]);
				thisPath.balls.splice(b,1);
				playerData.score += gameSettings.score;
				b++;
			}
		}

		sortMarbleIndex(n);
		adjustMarbleSpace(n);
	}
	updateGameScore();
	return isCollision;
}

/*!
 * 
 * UPDATE SCORE - This is the function that runs to update score
 * 
 */
function updateGameScore(){
	TweenMax.to(tweenData, 1, {score:playerData.score, overwrite:true, onUpdate:function(){
		gameScoreTxt.text = textStrings.scoreDisplay.replace('[NUMBER]', addCommas(Math.round(tweenData.score)));
	}});
}

function updateGamePowers(){
	powerRainbowCountTxt.text = gameData.powers.rainbow;
	powerThunderCountTxt.text = gameData.powers.thunder;
	powerFireballCountTxt.text = gameData.powers.fireball;

	itemCountRainbow.visible = powerRainbowCountTxt.visible = false;
	itemCountThunder.visible = powerThunderCountTxt.visible = false;
	itemCountFireball.visible = powerFireballCountTxt.visible = false;
	buttonThunder.visible = buttonRainbow.visible = buttonFireball.visible = false;
	if(gameData.powers.rainbow > 0){
		itemCountRainbow.visible = powerRainbowCountTxt.visible = buttonRainbow.visible = true;
	}
	if(gameData.powers.thunder > 0){
		itemCountThunder.visible = powerThunderCountTxt.visible = buttonThunder.visible = true;
	}
	if(gameData.powers.fireball > 0){
		itemCountFireball.visible = powerFireballCountTxt.visible = buttonFireball.visible = true;
	}
}

function showFinalVideo(onDone){
	finalVideoActive = true;
	gameData.paused = true;

	var prevMusicId = null;
	try {
		if (typeof currentMusicId !== 'undefined') {
			prevMusicId = currentMusicId;
			currentMusicId = null;
		}
	} catch(e){}

	try { stopMusicLoop('musicGame'); } catch(e){}
	try { stopMusicLoop('musicMain'); } catch(e){}
	try { stopSoundLoop('soundMovement'); } catch(e){}
	try { stopSoundLoop('soundAlert'); } catch(e){}

	var overlay = document.createElement('div');
	overlay.id = 'finalVideoOverlay';
	overlay.style.position = 'fixed';
	overlay.style.left = '0';
	overlay.style.top = '0';
	overlay.style.width = '100vw';
	overlay.style.height = '100vh';
	overlay.style.zIndex = '9998';
	overlay.style.pointerEvents = 'none';
	overlay.style.overflow = 'hidden';
	overlay.style.backgroundRepeat = 'no-repeat';
	overlay.style.backgroundPosition = 'center center';
	overlay.style.backgroundSize = 'cover';

	if (viewport && !viewport.isLandscape){
		overlay.style.backgroundImage = "url('assets/fbg_p.png')";
		overlay.style.backgroundColor = 'transparent';
	}else{
		overlay.style.backgroundImage = 'none';
		overlay.style.backgroundColor = '#000';
	}

	var videoWrap = document.createElement('div');
	videoWrap.style.position = 'absolute';
	videoWrap.style.left = '0';
	videoWrap.style.top = '0';
	videoWrap.style.right = '0';
	videoWrap.style.bottom = '0';
	videoWrap.style.display = 'flex';
	videoWrap.style.alignItems = 'center';
	videoWrap.style.justifyContent = 'center';

	var video = document.createElement('video');
	video.src = 'assets/final.video.mp4';
	video.preload = 'auto';
	video.autoplay = true;
	video.playsInline = true;
	video.controls = false;
	video.muted = true;
	video.setAttribute('webkit-playsinline', 'true');
	video.style.display = 'block';
	video.style.objectFit = 'contain';
	video.style.background = 'transparent';

	if (viewport && viewport.isLandscape){
		video.style.width = '100%';
		video.style.height = '100%';
		video.style.maxWidth = '100%';
		video.style.maxHeight = '100%';
	}else{
		video.style.width = '100%';
		video.style.height = 'auto';
		video.style.maxWidth = '100%';
		video.style.maxHeight = '100%';
	}

	var skipBtn = document.createElement('img');
	skipBtn.id = 'finalVideoSkipBtn';
	skipBtn.src = 'assets/button_skip.png';
	skipBtn.alt = 'Skip';
	skipBtn.style.position = 'absolute';
	skipBtn.style.right = '24px';
	skipBtn.style.bottom = '24px';
	skipBtn.style.zIndex = '2';
	skipBtn.style.pointerEvents = 'auto';
	skipBtn.style.cursor = 'pointer';
	skipBtn.style.width = '160px';
	skipBtn.style.height = 'auto';
	skipBtn.draggable = false;

	var audio = new Audio('assets/sounds/finalaudio.mp3');
audio.preload = 'auto';

var allowFinalAudio =
	audioOn &&
	(typeof muteSoundOn === 'undefined' || !muteSoundOn) &&
	window.__audioUnlocked;

	videoWrap.appendChild(video);
	overlay.appendChild(videoWrap);
	overlay.appendChild(skipBtn);
	document.body.appendChild(overlay);

	finalVideoEls = {
		overlay: overlay,
		video: video,
		audio: audio,
		skipBtn: skipBtn,
		onDone: onDone
	};

	function syncVideoLayout(){
		if (!finalVideoEls || !finalVideoEls.overlay || !finalVideoEls.video) return;

		finalVideoEls.overlay.style.top = '0';
		finalVideoEls.overlay.style.width = '100vw';
		finalVideoEls.overlay.style.height = '100vh';

		if (viewport && viewport.isLandscape){
			finalVideoEls.overlay.style.backgroundImage = 'none';
			finalVideoEls.overlay.style.backgroundColor = '#000';

			finalVideoEls.video.style.width = '100%';
			finalVideoEls.video.style.height = '100%';
			finalVideoEls.video.style.maxWidth = '100%';
			finalVideoEls.video.style.maxHeight = '100%';
		}else{
			finalVideoEls.overlay.style.backgroundColor = 'transparent';
			finalVideoEls.overlay.style.backgroundImage = "url('assets/fbg_p.png')";
			finalVideoEls.overlay.style.backgroundRepeat = 'no-repeat';
			finalVideoEls.overlay.style.backgroundPosition = 'center center';
			finalVideoEls.overlay.style.backgroundSize = 'cover';

			finalVideoEls.video.style.width = '100%';
			finalVideoEls.video.style.height = 'auto';
			finalVideoEls.video.style.maxWidth = '100%';
			finalVideoEls.video.style.maxHeight = '100%';
		}

		if (finalVideoEls.skipBtn){
			if (viewport && viewport.isLandscape){
				finalVideoEls.skipBtn.style.right = '24px';
				finalVideoEls.skipBtn.style.bottom = '24px';
				finalVideoEls.skipBtn.style.width = '160px';
			}else{
				finalVideoEls.skipBtn.style.right = '20px';
				finalVideoEls.skipBtn.style.bottom = '20px';
				finalVideoEls.skipBtn.style.width = '140px';
			}
		}
	}

	window.syncFinalVideoLayout = syncVideoLayout;
	syncVideoLayout();

	var finished = false;
	var shouldBePlaying = true;
	var visibilityWatcher = null;
	var platformPauseWatcher = null;
	var syncingWatcher = null;
	var lastPlatformPauseState = !!window.__audioPausedByPlatform;

	function tryResumeMedia(){
		if (finished) return;
		if (!shouldBePlaying) return;
		if (document.hidden) return;
		if (window.__audioPausedByPlatform) return;

		try {
			if (video.paused) {
				var vp = video.play();
				if (vp && typeof vp.catch === 'function') {
					vp.catch(function(){});
				}
			}
		} catch(e){}

		if (allowFinalAudio){
			try {
				if (Math.abs((audio.currentTime || 0) - (video.currentTime || 0)) > 0.35) {
					audio.currentTime = video.currentTime || 0;
				}
				var ap = audio.play();
				if (ap && typeof ap.catch === 'function') {
					ap.catch(function(){});
				}
			} catch(e){}
		}
	}

	function pauseMedia(){
		if (finished) return;

		try { video.pause(); } catch(e){}
		try { audio.pause(); } catch(e){}
	}

	function handleVisibilityChange(){
		if (document.hidden){
			pauseMedia();
		}else{
			setTimeout(tryResumeMedia, 50);
			setTimeout(tryResumeMedia, 250);
			setTimeout(tryResumeMedia, 700);
		}
	}

	function handleWindowBlur(){
		pauseMedia();
	}

	function handleWindowFocus(){
		setTimeout(tryResumeMedia, 50);
		setTimeout(tryResumeMedia, 250);
		setTimeout(tryResumeMedia, 700);
	}

	function finishFinalVideo(){
		if (finished) return;
		finished = true;
		shouldBePlaying = false;

		document.removeEventListener('visibilitychange', handleVisibilityChange);
		window.removeEventListener('blur', handleWindowBlur);
		window.removeEventListener('focus', handleWindowFocus);
		window.removeEventListener('pageshow', handleWindowFocus);

		if (visibilityWatcher){
			clearInterval(visibilityWatcher);
			visibilityWatcher = null;
		}
		if (platformPauseWatcher){
			clearInterval(platformPauseWatcher);
			platformPauseWatcher = null;
		}
		if (syncingWatcher){
			clearInterval(syncingWatcher);
			syncingWatcher = null;
		}

		try { audio.pause(); } catch(e){}
		try { video.pause(); } catch(e){}

		if (overlay.parentNode){
			overlay.parentNode.removeChild(overlay);
		}

		try {
			if (typeof currentMusicId !== 'undefined') {
				currentMusicId = prevMusicId;
			}
		} catch(e){}

		finalVideoActive = false;
		finalVideoEls = null;
		gameData.paused = false;
		finalResultOnlyHome = true;

		if (typeof onDone === 'function'){
			onDone();
		}
	}

	skipBtn.addEventListener('click', function(){
		finishFinalVideo();
	});

	document.addEventListener('visibilitychange', handleVisibilityChange);
	window.addEventListener('blur', handleWindowBlur);
	window.addEventListener('focus', handleWindowFocus);
	window.addEventListener('pageshow', handleWindowFocus);

	visibilityWatcher = setInterval(function(){
		if (finished) return;
		if (!document.hidden && shouldBePlaying && video.paused && !window.__audioPausedByPlatform){
			tryResumeMedia();
		}
	}, 500);

	platformPauseWatcher = setInterval(function(){
		var cur = !!window.__audioPausedByPlatform;
		if (cur !== lastPlatformPauseState){
			lastPlatformPauseState = cur;
			if (cur){
				pauseMedia();
			}else{
				setTimeout(tryResumeMedia, 50);
				setTimeout(tryResumeMedia, 250);
				setTimeout(tryResumeMedia, 700);
			}
		}
	}, 200);

	syncingWatcher = setInterval(function(){
		if (finished) return;
		if (!allowFinalAudio) return;
		if (document.hidden) return;
		if (window.__audioPausedByPlatform) return;
		if (video.paused) return;

		try {
			if (Math.abs((audio.currentTime || 0) - (video.currentTime || 0)) > 0.35) {
				audio.currentTime = video.currentTime || 0;
			}
		} catch(e){}
	}, 300);

	video.addEventListener('pause', function(){
		if (finished) return;
		if (document.hidden || window.__audioPausedByPlatform){
			try { audio.pause(); } catch(e){}
		}
	});

	video.addEventListener('ended', function(){
		finishFinalVideo();
	}, {once:true});

	video.addEventListener('error', function(){
		finishFinalVideo();
	}, {once:true});

	tryResumeMedia();
}

window.updateResultUI = function(){
	buttonContinue.visible = true;
	buttonNext.visible = false;
	buttonRetry.visible = false;

	if (typeof resultFoxWin !== 'undefined') resultFoxWin.visible = false;
	if (typeof resultFoxLose !== 'undefined') resultFoxLose.visible = false;

	if (gameData.lastResult === 'lose'){
		buttonRetry.visible = true;
		if (typeof resultFoxLose !== 'undefined') resultFoxLose.visible = true;
		return;
	}

	if (finalResultOnlyHome){
		buttonContinue.visible = true;
		buttonNext.visible = false;
		buttonRetry.visible = false;
		if (typeof resultFoxWin !== 'undefined') resultFoxWin.visible = true;
		return;
	}

	if (gameData.lastResult === 'win'){
		buttonNext.visible = true;
		buttonContinue.visible = true;
		buttonRetry.visible = false;
		if (typeof resultFoxWin !== 'undefined') resultFoxWin.visible = true;
	}
};

/*!
 * 
 * END GAME - This is the function that runs to end game
 * 
 */
function endGame(type){
	var completedLevelIndex = gameData.levelIndex;

	if(gameData.over){
		return;
	}

	stopSoundLoop('soundAlert');
	stopSoundLoop('soundMovement');
	gameData.over = true;
	gameData.paused = true;
	gameData.blastCon = false;
	gameData.alert = false;

	for(var n=0; n<gameData.paths.length; n++){
		var thisPath = gameData.paths[n];
		TweenMax.killTweensOf(thisPath.idle);
		for(var b=0; b<thisPath.balls.length; b++){
			var thisBall = thisPath.balls[b];
			thisBall.tween.paused(true);
			TweenMax.killTweensOf(thisBall);
			TweenMax.killTweensOf(thisBall.tweenAdjust);
		}
	}

	if(gameData.lastBall != null){
		TweenMax.to(gameData.lastBall, .5, {scale:0, alpha:0, overwrite:true});
	}

	if(!$.editor.enable){
		if(type == 'gameover'){
			gameData.lastResult = 'lose';
			gameData.complete = false;
		}else if(type == 'complete'){
			gameData.lastResult = 'win';
		}else if(type == 'endless'){
			gameData.lastResult = 'win';
		}

		if (window.GAEvents) {
			GAEvents.levelEnd(
				type,
				gameData.mode,
				completedLevelIndex,
				gameData.stageIndex,
				playerData.score
			);
		}

		itemStatus.visible = true;
		itemStatusLevel.visible = false;

		var tweenSpeed = 2;

		if(type == 'gameover'){
			playSound('soundFail');
			gameStatusTxt.font = "40px forqueregular";
			gameStatusTxt.y = 15;
			gameStatusTxt.text = textStrings.gameOver;

		}else if(type == 'complete'){
			gameData.complete = true;
			itemStatus.visible = false;
			itemStatusLevel.visible = true;

			tweenSpeed = 3;
			playSound('soundComplete');
			gameStatusTxt.text = textStrings.levelComplete.replace('[NUMBER]', gameData.levelIndex+1);

			gameData.revealLevel = false;

			// Analytics: новый максимальный достигнутый уровень
if (gameData.mode === 'level') {
	var completedLevelNumber = completedLevelIndex + 1;
	var maxLevelKey = cookieName + '_max_level_reported';
	var previousMaxLevel = 0;

	try {
		previousMaxLevel = Number(localStorage.getItem(maxLevelKey)) || 0;
	} catch(e) {
		previousMaxLevel = Number(Cookies.get(maxLevelKey)) || 0;
	}

	if (completedLevelNumber > previousMaxLevel) {
		if (window.GAEvents && typeof GAEvents.maxLevelReached === 'function') {
			GAEvents.maxLevelReached(completedLevelNumber);
		}

		try {
			localStorage.setItem(maxLevelKey, completedLevelNumber);
		} catch(e) {
			Cookies.set(maxLevelKey, completedLevelNumber, {expires:360});
		}
	}
}
			gameData.levelIndex++;

			if(gameData.levelIndex >= gameData.levelCompleted && gameData.levelIndex < contentData.length){
				gameData.revealLevel = true;
			}

			var nextLevel = gameData.levelIndex+1;
			nextLevel = nextLevel > contentData.length ? contentData.length : nextLevel;
			findSelectPage(nextLevel);
			saveLevelData();

		}else if(type == 'endless'){
			gameData.complete = true;
			itemStatus.visible = false;
			itemStatusLevel.visible = true;

			tweenSpeed = 3;
			playSound('soundComplete');
			gameStatusTxt.text = textStrings.stageComplete.replace('[NUMBER]', gameData.stageIndex+1);

			gameData.stagePowers.rainbow = gameData.powers.rainbow;
			gameData.stagePowers.thunder = gameData.powers.thunder;
			gameData.stagePowers.fireball = gameData.powers.fireball;
			gameData.stageScore += playerData.score;
			gameData.stageIndex++;
		}

		var isFinalLevelWin =
			gameData.mode === 'level' &&
			type === 'complete' &&
			completedLevelIndex === FINAL_LEVEL_INDEX;

		if (isFinalLevelWin && !fullGameCompleteSent && window.GAEvents) {
			fullGameCompleteSent = true;
			GAEvents.fullGameComplete();
		}

		gameStatusContainer.alpha = 0;
		TweenMax.to(gameStatusContainer, .5, {alpha:1, overwrite:true});

		TweenMax.to(gameContainer, tweenSpeed, {
			overwrite:true,
			onComplete:function(){

				if (isFinalLevelWin) {
					showFinalVideo(function(){
						goPage('result');
					});
					return;
				}

				if(gameData.mode == 'level'){
					finalResultOnlyHome = false;

					var storyArr = null;

					if (
						type === 'complete' &&
						typeof getStoryDataForLevel === 'function' &&
						typeof showStory === 'function'
					) {
						storyArr = getStoryDataForLevel(completedLevelIndex);
					}

					if (type === 'complete' && storyArr) {
						showStory(storyArr, function(){
							gameData.complete = true;
							gameData.lastResult = 'win';
							finalResultOnlyHome = false;

							goPage('result');
						});
					} else {
						goPage('result');
					}

				}else{
					if(type == 'gameover'){
						finalResultOnlyHome = false;
						goPage('result');
					}else{
						goPage('game');
					}
				}
			}
		});
	}
}



/*!
 * 
 * UPDATE GAME - This is the function that runs to loop game update
 * 
 */
function updateGame(event){
	if(!gameData.paused){
		if(gameData.aim){
			rotateAimShooter();
		}
		loopMarbles();
	}
}

function rotateAimShooter(stageX, stageY){
  // если координаты не передали, берем как раньше
  var x = (typeof stageX === 'number') ? stageX : stage.mouseX;
  var y = (typeof stageY === 'number') ? stageY : stage.mouseY;

  var pt = puzzleContainer.globalToLocal(x, y);
  marblesAimContainer.rotation = setDirection(marblesAimContainer.x, marblesAimContainer.y, pt.x, pt.y);
}

/*!
 * 
 * MILLISECONDS CONVERT - This is the function that runs to convert milliseconds to time
 * 
 */
function millisecondsToTimeGame(milli) {
	var milliseconds = milli % 1000;
	var seconds = Math.floor((milli / 1000) % 60);
	var minutes = Math.floor((milli / (60 * 1000)) % 60);
	
	if(seconds<10){
		seconds = '0'+seconds;  
	}
	
	if(minutes<10){
		minutes = '0'+minutes;  
	}
	
	return minutes+':'+seconds;
}

/*!
 * 
 * OPTIONS - This is the function that runs to toggle options
 * 
 */

function toggleOptions(con){
	if(optionsContainer.visible){
		optionsContainer.visible = false;
	}else{
		optionsContainer.visible = true;
	}
	if(con!=undefined){
		optionsContainer.visible = con;
	}
}


/*!
 * 
 * OPTIONS - This is the function that runs to mute and fullscreen
 * 
 */
function toggleSoundMute(con){
	buttonSoundOff.visible = buttonSoundOn.visible = false;
	toggleSoundInMute(con);
	if(con){
		buttonSoundOn.visible = true;
	}else{
		buttonSoundOff.visible = true;	
	}
}


function toggleFullScreen() {
  if (!document.fullscreenElement &&    // alternative standard method
      !document.mozFullScreenElement && !document.webkitFullscreenElement && !document.msFullscreenElement ) {  // current working methods
    if (document.documentElement.requestFullscreen) {
      document.documentElement.requestFullscreen();
    } else if (document.documentElement.msRequestFullscreen) {
      document.documentElement.msRequestFullscreen();
    } else if (document.documentElement.mozRequestFullScreen) {
      document.documentElement.mozRequestFullScreen();
    } else if (document.documentElement.webkitRequestFullscreen) {
      document.documentElement.webkitRequestFullscreen(Element.ALLOW_KEYBOARD_INPUT);
    }
  } else {
    if (document.exitFullscreen) {
      document.exitFullscreen();
    } else if (document.msExitFullscreen) {
      document.msExitFullscreen();
    } else if (document.mozCancelFullScreen) {
      document.mozCancelFullScreen();
    } else if (document.webkitExitFullscreen) {
      document.webkitExitFullscreen();
    }
  }
}
