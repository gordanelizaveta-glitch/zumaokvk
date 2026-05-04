////////////////////////////////////////////////////////////
// CANVAS
////////////////////////////////////////////////////////////
var stage;
var canvasW=0;
var canvasH=0;

// share disabled stub (required to prevent crashes)
var shareSettings = {
	enable: false
};

var __storyOpen = false;
var __pausedBeforeHide = null;

// --- STORY ---
var storyContainer;
var storySlide;
var storyButtonNext;
var storyButtonSkip;

var storyIndex = 0;
var currentStoryData = [];
var storyCloseCallback = null;

// какая история показывается перед каким уровнем
// levelIndex: 0 = 1 уровень, 4 = 5 уровень, 14 = 15 уровень, и т.д.
var storyConfigByLevel = {
  0: [
    { landscape:'bg_story1', portrait:'bg_story1_p' },
    { landscape:'bg_story2', portrait:'bg_story2_p' },
    { landscape:'bg_story3', portrait:'bg_story3_p' }
  ],

  4: [
    { landscape:'2bg_story1', portrait:'2bg_story1_p' },
    { landscape:'2bg_story2', portrait:'2bg_story2_p' },
    { landscape:'2bg_story3', portrait:'2bg_story3_p' }
  ],

  14: [
    { landscape:'3bg_story1', portrait:'3bg_story1_p' },
    { landscape:'3bg_story2', portrait:'3bg_story2_p' },
    { landscape:'3bg_story3', portrait:'3bg_story3_p' }
  ],

  29: [
    { landscape:'4bg_story1', portrait:'4bg_story1_p' },
    { landscape:'4bg_story2', portrait:'4bg_story2_p' },
    { landscape:'4bg_story3', portrait:'4bg_story3_p' }
  ],

  44: [
    { landscape:'5bg_story1', portrait:'5bg_story1_p' },
    { landscape:'5bg_story2', portrait:'5bg_story2_p' }
  ]
};

function getStoryDataForLevel(levelIndex){
  levelIndex = Number(levelIndex);
  return storyConfigByLevel.hasOwnProperty(levelIndex) ? storyConfigByLevel[levelIndex] : null;
}

function getStoryDataForCurrentLevel(){
  if (typeof gameData === 'undefined') return null;
  return getStoryDataForLevel(gameData.levelIndex);
}
/*!
 * 
 * START GAME CANVAS - This is the function that runs to setup game canvas
 * 
 */
function initGameCanvas(w,h){
	const gameCanvas = document.getElementById("gameCanvas");
	gameCanvas.width = w;
	gameCanvas.height = h;
	
	canvasW=w;
	canvasH=h;
	stage = new createjs.Stage("gameCanvas",{ antialias: true });
	
	createjs.Touch.enable(stage);
	stage.enableMouseOver(20);
	stage.mouseMoveOutside = true;
	
	createjs.Ticker.framerate = 60;
	createjs.Ticker.addEventListener("tick", tick);
}

var safeZoneGuide = false;
var canvasContainer, mainContainer, gameContainer, resultContainer, exitContainer, optionsContainer;
var guideline, bg, bgP, bgLevel, bgLevelP, bgGame, bgGameP, bgWinLose, bgWinLoseP, logo, logoP;
var itemExit, itemExitP, popTitleTxt, popDescTxt, buttonConfirm, buttonCancel;
var itemResult, itemResultP, resultFoxWin, resultFoxLose, buttonContinue, buttonNextlvl,resultTitleTxt, resultDescTxt, buttonSave;
var resultTitleOutlineTxt,resultDescOutlineTxt,resultShareTxt,resultShareOutlineTxt,resultScoreTxt,popTitleOutlineTxt,popDescOutlineTxt;
var buttonSettings, buttonSoundOn, buttonSoundOff, buttonExit;

var levelContainer,puzzleContainer,puzzleBgContainer,puzzlePathContainer,puzzleEffectContainer,editContainer,editPathContainer,puzzleDesignOverlayContainer,puzzleDesignContainer,marblesContainer,marblesAimContainer,marblesAimMoveContainer,marblesAimMarblesContainer,marblesShootContainer,marblesShootTailContainer,gameScoreContainer,gameStatusContainer,gamePowersContainer;
var buttonStart,buttonLevel,buttonEndless,selectLevelTitleTxt,buttonLevelArrowL,buttonLevelArrowR;
var thunderEffect,itemPlate,itemShoot,itemShootTop,itemShootTopBlink,touchScreen,touchRotate,itemScore,gameScoreTxt,gameScoreComboTxt,itemStatus,itemStatusLevel,gameStatusTxt,buttonRainbow,buttonRainbowDisabled,buttonThunder,buttonThunderDisabled,buttonFireball,buttonFireballDisabled,itemCountRainbow,itemCountThunder,itemCountFireball,powerThunderCountTxt,powerRainbowCountTxt,powerFireballCountTxt,resultLevelTxt;
$.level = {};
$.puzzle = {};

/*!
 * 
 * BUILD GAME CANVAS ASSERTS - This is the function that runs to build game canvas asserts
 * 
 */
function buildGameCanvas(){
	canvasContainer = new createjs.Container();
	mainContainer = new createjs.Container();
	gameContainer = new createjs.Container();
	exitContainer = new createjs.Container();
	resultContainer = new createjs.Container();
	
	levelContainer = new createjs.Container();
	puzzleContainer = new createjs.Container();
	puzzleBgContainer = new createjs.Container();
	puzzlePathContainer = new createjs.Container();
	puzzleEffectContainer = new createjs.Container();
	editContainer = new createjs.Container();
	editPathContainer = new createjs.Container();
	puzzleDesignOverlayContainer = new createjs.Container();
	puzzleDesignContainer = new createjs.Container();
	marblesContainer = new createjs.Container();
	marblesAimContainer = new createjs.Container();
	marblesAimMoveContainer = new createjs.Container();
	marblesAimMarblesContainer = new createjs.Container();
	marblesShootContainer = new createjs.Container();
	marblesShootTailContainer = new createjs.Container();
	gameScoreContainer = new createjs.Container();
	gameStatusContainer = new createjs.Container();
	gamePowersContainer = new createjs.Container();

	mainContainer.visible = false;
levelContainer.visible = false;
gameContainer.visible = false;
resultContainer.visible = false;
exitContainer.visible = false;
	
	
	bg = new createjs.Bitmap(loader.getResult('background'));
	bgP = new createjs.Bitmap(loader.getResult('backgroundP'));
	bgGame = new createjs.Bitmap(loader.getResult('backgroundGame'));
    bgGameP = new createjs.Bitmap(loader.getResult('backgroundGameP'));
	bgLevel = new createjs.Bitmap(loader.getResult('bgLevel'));
bgLevelP = new createjs.Bitmap(loader.getResult('bgLevelP'));
bgLevel.visible = false;
bgLevelP.visible = false;
	// result background (win/lose)
	bgWinLose = new createjs.Bitmap(loader.getResult('bgWinLose'));
	bgWinLoseP = new createjs.Bitmap(loader.getResult('bgWinLoseP'));
	bgWinLose.visible = false;
	bgWinLoseP.visible = false;

	logo = new createjs.Bitmap(loader.getResult('logo'));
	centerReg(logo);
	
	buttonStart = new createjs.Bitmap(loader.getResult('buttonStart'));
	centerReg(buttonStart);

	buttonLevel = new createjs.Bitmap(loader.getResult('buttonLevel'));
	centerReg(buttonLevel);

	buttonEndless = new createjs.Bitmap(loader.getResult('buttonEndless'));
	centerReg(buttonEndless);

	buttonLevel.visible = false;
buttonEndless.visible = false;

	//select
	var levelData = {sX:0, sY:0, x:0, y:0, space:5, size:80, count:0};
	var totalW = (selectData.column-1) * levelData.size;
	totalW += (selectData.column-1) * levelData.space;
	var totalH = (selectData.row-1) * levelData.size;
	totalH += (selectData.row-1) * levelData.space;

	levelData.sX = -(totalW/2);
	levelData.sY = -(totalH/2);
	levelData.y = levelData.sY;

	for(var r=0; r<selectData.row; r++){
	levelData.x = levelData.sX;
	for(var c=0; c<selectData.column; c++){
		$.level[r+'_'+c] = new createjs.Bitmap(loader.getResult('itemLevelLock'));
		centerReg($.level[r+'_'+c]);
		$.level[r+'_'+c].x = levelData.x;
		$.level[r+'_'+c].y = levelData.y;
		$.level[r+'_'+c].visible = false;

		$.level[r+'_unlock_'+c] = new createjs.Bitmap(loader.getResult('itemLevel'));
		centerReg($.level[r+'_unlock_'+c]);
		$.level[r+'_unlock_'+c].x = levelData.x;
		$.level[r+'_unlock_'+c].y = levelData.y;
		$.level[r+'_unlock_'+c].visible = false;

		$.level[r+'_text_'+c] = new createjs.Text();
		$.level[r+'_text_'+c].font = "30px forqueregular";
		$.level[r+'_text_'+c].color = '#fff';
		$.level[r+'_text_'+c].textAlign = "center";
		$.level[r+'_text_'+c].textBaseline = 'alphabetic';
		$.level[r+'_text_'+c].x = levelData.x;
		$.level[r+'_text_'+c].y = levelData.y + 8;
		$.level[r+'_text_'+c].visible = false;
		$.level[r+'_text_'+c].hitArea = new createjs.Shape(
			new createjs.Graphics().beginFill("#000").drawRect(0,0,0,0)
		);

		$.level[r+'_unlock_'+c].text = $.level[r+'_text_'+c];

		levelContainer.addChild(
			$.level[r+'_'+c],
			$.level[r+'_unlock_'+c],
			$.level[r+'_text_'+c]
		);

		levelData.x += levelData.size + levelData.space;
		levelData.count++;
	}
	levelData.y += levelData.size + levelData.space;
}

	selectLevelTitleTxt = new createjs.Text();
	selectLevelTitleTxt.font = "55px forqueregular";
	selectLevelTitleTxt.color = '#fff';
	selectLevelTitleTxt.textAlign = "center";
	selectLevelTitleTxt.textBaseline='alphabetic';
	selectLevelTitleTxt.text = textStrings.selectLevel;

	buttonLevelArrowL = new createjs.Bitmap(loader.getResult('buttonLeft'));
	centerReg(buttonLevelArrowL);
	buttonLevelArrowR = new createjs.Bitmap(loader.getResult('buttonRight'));
	centerReg(buttonLevelArrowR);
	buttonLevelArrowL.x = -270;
	buttonLevelArrowR.x = 270;

	levelContainer.addChild(selectLevelTitleTxt, buttonLevelArrowL, buttonLevelArrowR);
	
	//game
	var _frameW = 110;
	var _frameH = 553;
	var _frame = {"regX":_frameW/2, "regY":_frameH + 50, "width": _frameW, "height": _frameH, "count": 3};
	var _animations = {
		animate:{frames: [0,1,2], speed:1},
	};
						
	var spritesheetData = new createjs.SpriteSheet({
		"images": [loader.getResult('itemThunderEffect').src],
		"frames": _frame,
		"animations": _animations
	});
	
	thunderEffect = new createjs.Sprite(spritesheetData, "animate");
thunderEffect.framerate = 30;
thunderEffect.rotation = 180;
thunderEffect.alpha = 0;

	itemPlate = new createjs.Bitmap(loader.getResult('itemPlate'));
	centerReg(itemPlate);
	itemShoot = new createjs.Bitmap(loader.getResult('itemShoot'));
	centerReg(itemShoot);
	itemShootTop = new createjs.Bitmap(loader.getResult('itemShootTop'));
	centerReg(itemShootTop);
	itemShootTopBlink = new createjs.Bitmap(loader.getResult('itemShootTopBlink'));
centerReg(itemShootTopBlink);
itemShootTopBlink.visible = false;
	marblesAimMoveContainer.addChild(itemShoot, marblesAimMarblesContainer, itemShootTop, itemShootTopBlink, thunderEffect);
	marblesAimContainer.addChild(marblesAimMoveContainer);

	touchScreen = new createjs.Shape();	
	touchScreen.hitArea = new createjs.Shape(new createjs.Graphics().beginFill("#000").drawRect(-(landscapeSize.w/2), -(portraitSize.h/2), landscapeSize.w, portraitSize.h));

	touchRotate = new createjs.Shape();	
	touchRotate.hitArea = new createjs.Shape(new createjs.Graphics().beginFill("#000").drawCircle(0, 0, 60));

	itemScore = new createjs.Bitmap(loader.getResult('itemScore'));
	centerReg(itemScore);
	gameScoreTxt = new createjs.Text();
	gameScoreTxt.font = "35px forqueregular";
	gameScoreTxt.color = '#fff';
	gameScoreTxt.textAlign = "center";
	gameScoreTxt.textBaseline='alphabetic';
	gameScoreTxt.y = 15;

	gameScoreComboTxt = new createjs.Text();
	gameScoreComboTxt.font = "30px forqueregular";
	gameScoreComboTxt.color = '#FFBF00';
	gameScoreComboTxt.textAlign = "center";
	gameScoreComboTxt.textBaseline='alphabetic';
	gameScoreComboTxt.y = 60;
	gameScoreContainer.addChild(itemScore, gameScoreTxt, gameScoreComboTxt);

	itemStatus = new createjs.Bitmap(loader.getResult('itemStatus'));
	centerReg(itemStatus);
	itemStatusLevel = new createjs.Bitmap(loader.getResult('itemStatusLevel'));
	centerReg(itemStatusLevel);
	gameStatusTxt = new createjs.Text();
	gameStatusTxt.font = "40px forqueregular";
	gameStatusTxt.color = '#fff';
	gameStatusTxt.textAlign = "center";
	gameStatusTxt.textBaseline='alphabetic';
	gameStatusTxt.text=textStrings.gameOver;
	gameStatusTxt.y = 15;
	gameStatusContainer.addChild(itemStatus, itemStatusLevel, gameStatusTxt);

	buttonRainbow = new createjs.Bitmap(loader.getResult('buttonRainbow'));
	centerReg(buttonRainbow);
	buttonRainbowDisabled = new createjs.Bitmap(loader.getResult('buttonRainbowDisabled'));
	centerReg(buttonRainbowDisabled);
	buttonRainbow.y = buttonRainbowDisabled.y = -70;

	buttonThunder = new createjs.Bitmap(loader.getResult('buttonThunder'));
	centerReg(buttonThunder);
	buttonThunderDisabled = new createjs.Bitmap(loader.getResult('buttonThunderDisabled'));
	centerReg(buttonThunderDisabled);
	buttonThunder.y = buttonThunderDisabled.y = 0;

	buttonFireball = new createjs.Bitmap(loader.getResult('buttonFireball'));
	centerReg(buttonFireball);
	buttonFireballDisabled = new createjs.Bitmap(loader.getResult('buttonFireballDisabled'));
	centerReg(buttonFireballDisabled);
	buttonFireball.y = buttonFireballDisabled.y = 70;

	itemCountRainbow = new createjs.Bitmap(loader.getResult('itemCount'));
	centerReg(itemCountRainbow);
	itemCountThunder = new createjs.Bitmap(loader.getResult('itemCount'));
	centerReg(itemCountThunder);
	itemCountFireball = new createjs.Bitmap(loader.getResult('itemCount'));
	centerReg(itemCountFireball);
	itemCountRainbow.x = 30;
	itemCountRainbow.y = buttonRainbow.y + 25;
	itemCountThunder.x = 30;
	itemCountThunder.y = buttonThunder.y + 25;
	itemCountFireball.x = 30;
	itemCountFireball.y = buttonFireball.y + 25;

	powerThunderCountTxt = new createjs.Text();
	powerThunderCountTxt.font = "18px forqueregular";
	powerThunderCountTxt.color = '#000';
	powerThunderCountTxt.textAlign = "center";
	powerThunderCountTxt.textBaseline='alphabetic';
	powerThunderCountTxt.x = itemCountThunder.x;
	powerThunderCountTxt.y = itemCountThunder.y + 5;

	powerRainbowCountTxt = new createjs.Text();
	powerRainbowCountTxt.font = "18px forqueregular";
	powerRainbowCountTxt.color = '#000';
	powerRainbowCountTxt.textAlign = "center";
	powerRainbowCountTxt.textBaseline='alphabetic';
	powerRainbowCountTxt.x = itemCountRainbow.x;
	powerRainbowCountTxt.y = itemCountRainbow.y + 5;

	powerFireballCountTxt = new createjs.Text();
	powerFireballCountTxt.font = "18px forqueregular";
	powerFireballCountTxt.color = '#000';
	powerFireballCountTxt.textAlign = "center";
	powerFireballCountTxt.textBaseline='alphabetic';
	powerFireballCountTxt.x = itemCountFireball.x;
	powerFireballCountTxt.y = itemCountFireball.y + 5;

	gamePowersContainer.addChild(buttonFireballDisabled, buttonFireball, buttonRainbowDisabled, buttonRainbow, buttonThunderDisabled, buttonThunder, itemCountRainbow, itemCountThunder, itemCountFireball, powerThunderCountTxt, powerRainbowCountTxt, powerFireballCountTxt);

	//result
	//result
	itemResult = new createjs.Bitmap(loader.getResult('itemResult'));
	centerReg(itemResult);
	itemResultP = new createjs.Bitmap(loader.getResult('itemResultP'));
	centerReg(itemResultP);

	// fox on result background
	resultFoxWin = new createjs.Bitmap(loader.getResult('foxWin'));
	resultFoxLose = new createjs.Bitmap(loader.getResult('foxLose'));
	resultFoxWin.visible = false;
	resultFoxLose.visible = false;

	// anchor: left-bottom
	resultFoxWin.regX = 0;
	resultFoxWin.regY = (resultFoxWin.image && (resultFoxWin.image.naturalHeight || resultFoxWin.image.height)) || 0;
	resultFoxLose.regX = 0;
	resultFoxLose.regY = (resultFoxLose.image && (resultFoxLose.image.naturalHeight || resultFoxLose.image.height)) || 0;

	
	buttonContinue = new createjs.Bitmap(loader.getResult('buttonContinue'));
	centerReg(buttonContinue);

	// TODO: replace asset 'buttonContinue' with final NEXT LEVEL button (design pending)
	buttonNext = new createjs.Bitmap(loader.getResult('buttonNextlvl'));
    centerReg(buttonNext);

	// RETRY LEVEL button (temporary asset)
    // TODO RETRY_LEVEL_BUTTON_ASSET
    buttonRetry = new createjs.Bitmap(loader.getResult('buttonRetry'));
    centerReg(buttonRetry);


	
	resultTitleTxt = new createjs.Text();
	resultTitleTxt.font = "55px forqueregular";
	resultTitleTxt.color = '#fff';
	resultTitleTxt.textAlign = "center";
	resultTitleTxt.textBaseline='alphabetic';
	resultTitleTxt.text = textStrings.resultTitle;

	resultTitleOutlineTxt = new createjs.Text();
	resultTitleOutlineTxt.font = "55px forqueregular";
	resultTitleOutlineTxt.color = '#000';
	resultTitleOutlineTxt.textAlign = "center";
	resultTitleOutlineTxt.textBaseline='alphabetic';
	resultTitleOutlineTxt.outline = 6;
	resultTitleOutlineTxt.text = textStrings.resultTitle;
	resultTitleOutlineTxt.visible = false;
	
	resultDescTxt = new createjs.Text();
	resultDescTxt.font = "65px forqueregular";
	resultDescTxt.color = '#3AD030';
	resultDescTxt.textAlign = "center";
	resultDescTxt.textBaseline='alphabetic';
	resultDescTxt.text = textStrings.resultDesc;

	resultDescOutlineTxt = new createjs.Text();
	resultDescOutlineTxt.font = "65px forqueregular";
	resultDescOutlineTxt.color = '#000';
	resultDescOutlineTxt.textAlign = "center";
	resultDescOutlineTxt.textBaseline='alphabetic';
	resultDescOutlineTxt.alpha = .5;

	resultLevelTxt = new createjs.Text();
	resultLevelTxt.font = "30px forqueregular";
	resultLevelTxt.color = '#fff';
	resultLevelTxt.textAlign = "center";
	resultLevelTxt.textBaseline='alphabetic';
	resultLevelTxt.text = textStrings.resultDesc;

	resultTitleTxt.y = resultTitleOutlineTxt.y = -100;
	resultLevelTxt.y = -65;
	resultDescTxt.y = resultDescOutlineTxt.y = 5;
	resultDescOutlineTxt.y = resultDescTxt.y + 5;
	buttonNext.y = 80;
    buttonContinue.y = 150;
	buttonRetry.y = 80;      // чтобы встал на место Next
    buttonRetry.x = 0;       // на всякий случай, по центру


	if ( typeof toggleScoreboardSave == 'function' ) { 
		buttonSave = new createjs.Bitmap(loader.getResult('buttonSave'));
		centerReg(buttonSave);
        buttonSave.y = (buttonSave.image.naturalHeight/2) + 10;
        shareSaveContainer.addChild(buttonSave);
	}	
	
//options	
buttonSoundOn = new createjs.Bitmap(loader.getResult('buttonSoundOn'));
centerReg(buttonSoundOn);

buttonSoundOff = new createjs.Bitmap(loader.getResult('buttonSoundOff'));
centerReg(buttonSoundOff);

buttonSoundOn.visible = false;

buttonExit = new createjs.Bitmap(loader.getResult('buttonExit'));
centerReg(buttonExit);

buttonSettings = new createjs.Bitmap(loader.getResult('buttonSettings'));
centerReg(buttonSettings);

createHitarea(buttonSoundOn);
createHitarea(buttonSoundOff);
createHitarea(buttonExit);
createHitarea(buttonSettings);

optionsContainer = new createjs.Container();
optionsContainer.addChild(buttonSoundOn, buttonSoundOff, buttonExit);
optionsContainer.visible = false;
	
	//exit
	//exit
	itemExit = new createjs.Bitmap(loader.getResult('itemExit'));
	centerReg(itemExit);
	itemExitP = new createjs.Bitmap(loader.getResult('itemExitP'));
	centerReg(itemExitP);
	
	buttonConfirm = new createjs.Bitmap(loader.getResult('buttonConfirm'));
	centerReg(buttonConfirm);
	
	buttonCancel = new createjs.Bitmap(loader.getResult('buttonCancel'));
	centerReg(buttonCancel);
	
	popTitleTxt = new createjs.Text();
	popTitleTxt.font = "55px forqueregular";
	popTitleTxt.color = "#fff";
	popTitleTxt.textAlign = "center";
	popTitleTxt.textBaseline='alphabetic';
	popTitleTxt.text = textStrings.exitTitle;

	popTitleOutlineTxt = new createjs.Text();
	popTitleOutlineTxt.font = "55px forqueregular";
	popTitleOutlineTxt.color = '#000';
	popTitleOutlineTxt.textAlign = "center";
	popTitleOutlineTxt.textBaseline='alphabetic';
	popTitleOutlineTxt.outline = 6;
	popTitleOutlineTxt.text = textStrings.exitTitle;
	
	popDescTxt = new createjs.Text();
	popDescTxt.font = "35px forqueregular";
	popDescTxt.lineHeight = 35;
	popDescTxt.color = "#fff";
	popDescTxt.textAlign = "center";
	popDescTxt.textBaseline='alphabetic';
	popDescTxt.text = textStrings.exitMessage;

	popDescOutlineTxt = new createjs.Text();
	popDescOutlineTxt.font = "35px forqueregular";
	popDescOutlineTxt.lineHeight = 35;
	popDescOutlineTxt.color = '#000';
	popDescOutlineTxt.textAlign = "center";
	popDescOutlineTxt.textBaseline='alphabetic';
	popDescOutlineTxt.outline = 4;
	popDescOutlineTxt.text = textStrings.exitMessage;

	popTitleTxt.y = popTitleOutlineTxt.y = -100;
	popDescTxt.y = popDescOutlineTxt.y = -35;
	buttonConfirm.x = 0;
	buttonConfirm.y = 70;
	buttonCancel.x = 0;
	buttonCancel.y = 140;

	popTitleOutlineTxt.visible = popDescOutlineTxt.visible = false;
	
	exitContainer.addChild(itemExit, itemExitP, popTitleOutlineTxt, popTitleTxt, popDescOutlineTxt, popDescTxt, buttonConfirm, buttonCancel);
	exitContainer.visible = false;
	
	guideline = new createjs.Shape();
	
	mainContainer.addChild(logo, buttonStart, buttonLevel, buttonEndless);
	puzzleContainer.addChild(
  puzzleBgContainer,
  puzzlePathContainer,          // путь ниже
  puzzleDesignContainer,        // лисенок/дыры выше пути
  editContainer,
  marblesContainer,
  puzzleDesignOverlayContainer,
  itemPlate,
  marblesAimContainer,
  marblesShootTailContainer,
  marblesShootContainer
);

	gameContainer.addChild(bgGame, bgGameP, puzzleContainer, puzzleEffectContainer, gameScoreContainer, gameStatusContainer, touchScreen, touchRotate, gamePowersContainer);
	resultContainer.addChild(resultFoxWin, resultFoxLose, itemResult, itemResultP, buttonNext, buttonRetry, buttonContinue, resultTitleOutlineTxt, resultTitleTxt, resultDescOutlineTxt, resultDescTxt, resultLevelTxt);


	canvasContainer.addChild(
  bg, bgP,
  bgLevel, bgLevelP,
  bgWinLose, bgWinLoseP,
  mainContainer, levelContainer, gameContainer, resultContainer,
  exitContainer, optionsContainer, buttonSettings, guideline
);
	stage.addChild(canvasContainer);

	// === STORY OVERLAY (всегда поверх всей игры) ===
	// Важно: добавляем в stage (не в mainContainer), чтобы история была видна и на экране game.
	storyContainer = new createjs.Container();
	storyContainer.visible = false;
	storyContainer.alpha = 1;
	stage.addChild(storyContainer);

	var storyBlocker = new createjs.Shape();
storyBlocker.graphics.beginFill("rgba(0,0,0,0.01)").drawRect(0, 0, stageW, stageH);
storyBlocker.addEventListener("mousedown", function(evt){
  evt.stopPropagation();
});
storyBlocker.addEventListener("pressup", function(evt){
  evt.stopPropagation();
});
storyContainer.addChild(storyBlocker);

// один цельный слайд истории
storySlide = new createjs.Bitmap(loader.getResult('bg_story1'));
storySlide.x = 0;
storySlide.y = 0;
storyContainer.addChild(storySlide);

	// кнопка пропустить
	storyButtonSkip = new createjs.Bitmap(loader.getResult('buttonSkip'));
	centerReg(storyButtonSkip);
	storyButtonSkip.cursor = "pointer";
	createHitarea(storyButtonSkip);
	storyContainer.addChild(storyButtonSkip);

	// кнопка далее / спасти
	storyButtonNext = new createjs.Bitmap(loader.getResult('buttonNextStory'));
	centerReg(storyButtonNext);
	storyButtonNext.cursor = "pointer";
	createHitarea(storyButtonNext);
	storyContainer.addChild(storyButtonNext);

	// клики
	storyButtonSkip.addEventListener("click", function(){
	if (window.GAEvents) {
		GAEvents.storySkip(gameData.levelIndex, storyIndex);
	}

	closeStory();
});

	storyButtonNext.addEventListener("click", function(){
  if(storyIndex < currentStoryData.length - 1){
    if (window.GAEvents) {
      GAEvents.storyNext(gameData.levelIndex, storyIndex);
    }

    storyIndex++;
    updateStoryScene();
  }else{
    if (window.GAEvents) {
      GAEvents.storyComplete(gameData.levelIndex);
    }

    closeStory();
  }
});



	
	changeViewport(viewport.isLandscape);
	resizeGameFunc();

	// apply translated strings to already created Text objects
     if (typeof textStrings !== 'undefined') {
     if (typeof selectLevelTitleTxt !== 'undefined') selectLevelTitleTxt.text = textStrings.selectLevel;

     if (typeof popTitleTxt !== 'undefined') popTitleTxt.text = textStrings.exitTitle;
     if (typeof popDescTxt !== 'undefined') popDescTxt.text = textStrings.exitMessage;
     if (typeof popDescOutlineTxt !== 'undefined') popDescOutlineTxt.text = textStrings.exitMessage;

     if (typeof resultTitleTxt !== 'undefined') resultTitleTxt.text = textStrings.resultTitle;
     if (typeof resultTitleOutlineTxt !== 'undefined') resultTitleOutlineTxt.text = textStrings.resultTitle;
    }

if (!window.__storyVisibilityHooked) {
  window.__storyVisibilityHooked = true;

  document.addEventListener('visibilitychange', function () {
    if (typeof gameData === 'undefined') return;

    if (document.hidden) {
      // запоминаем состояние и ставим паузу
      __pausedBeforeHide = gameData.paused;
      gameData.paused = true;
      if (typeof pauseGameplayTweens === 'function') pauseGameplayTweens();

      // ✅ ДОБАВИТЬ: жестко стопаем тикер
      try { if (window.createjs && createjs.Ticker) createjs.Ticker.paused = true; } catch(e){}

    } else {
      // вернулись во вкладку:
      if (__storyOpen) {
        // если история открыта — пауза ДОЛЖНА остаться
        gameData.paused = true;
        if (typeof pauseGameplayTweens === 'function') pauseGameplayTweens();

        // ✅ ДОБАВИТЬ: держим тикер на паузе
        try { if (window.createjs && createjs.Ticker) createjs.Ticker.paused = true; } catch(e){}

      } else {
        // если история не открыта — возвращаем как было
        if (__pausedBeforeHide !== null) gameData.paused = __pausedBeforeHide;
        if (!gameData.paused && typeof resumeGameplayTweens === 'function') resumeGameplayTweens();

        // ✅ ДОБАВИТЬ: возвращаем тикер
        try { if (window.createjs && createjs.Ticker) createjs.Ticker.paused = false; } catch(e){}
      }
    }
  });
}

}




function changeViewport(isLandscape){
	if(isLandscape){
		//landscape
		stageW=landscapeSize.w;
		stageH=landscapeSize.h;
		contentW = landscapeSize.cW;
		contentH = landscapeSize.cH;
	}else{
		//portrait
		stageW=portraitSize.w;
		stageH=portraitSize.h;
		contentW = portraitSize.cW;
		contentH = portraitSize.cH;
	}
	
	canvasW=stageW;
	canvasH=stageH;
	
	changeCanvasViewport();
}
function refreshScreenBackgrounds(){
  if (typeof bg === 'undefined') return;

  var isLevelSelect = (curPage === 'level');
  var isLevelGame = (typeof gameData !== 'undefined' && gameData.mode === 'level' && curPage === 'game');
  var isResult = (curPage === 'result');

  if (viewport.isLandscape){
    bg.visible = !isLevelSelect && !isLevelGame && !isResult;
    bgP.visible = false;

    bgLevel.visible = isLevelSelect;
    bgLevelP.visible = false;

    bgGame.visible = isLevelGame;
    bgGameP.visible = false;

    bgWinLose.visible = isResult;
    bgWinLoseP.visible = false;
  } else {
    bg.visible = false;
    bgP.visible = !isLevelSelect && !isLevelGame && !isResult;

    bgLevel.visible = false;
    bgLevelP.visible = isLevelSelect;

    bgGame.visible = false;
    bgGameP.visible = isLevelGame;

    bgWinLose.visible = false;
    bgWinLoseP.visible = isResult;
  }
}
function changeCanvasViewport(){
  if(canvasContainer!=undefined){
    stage.scaleX = stage.scaleY = dpr;

    refreshScreenBackgrounds();

    if(safeZoneGuide){
      guideline.graphics.clear().setStrokeStyle(2).beginStroke('red').drawRect((stageW-contentW)/2, (stageH-contentH)/2, contentW, contentH);
    }

    exitContainer.x = canvasW/2;
    exitContainer.y = canvasH/2;

    resultContainer.x = canvasW/2;
    resultContainer.y = canvasH/2;

    logo.scaleX = logo.scaleY = 1;

    var showLevelGameBg = (typeof gameData !== 'undefined' && gameData.mode == 'level' && curPage == 'game');
    var showResultBg = (curPage == 'result');

    if(viewport.isLandscape){
      bg.visible = (curPage != 'level' && !showLevelGameBg && !showResultBg);
      bgP.visible = false;

      bgWinLose.visible = showResultBg;
      bgWinLoseP.visible = false;
      bgWinLose.x = bg.x;
      bgWinLose.y = bg.y;
      bgWinLose.scaleX = bg.scaleX;
      bgWinLose.scaleY = bg.scaleY;

      bgLevel.visible = (curPage == 'level');
      bgLevelP.visible = false;
      bgLevel.x = bg.x;
      bgLevel.y = bg.y;
      bgLevel.scaleX = bg.scaleX;
      bgLevel.scaleY = bg.scaleY;

      bgGame.visible = showLevelGameBg;
      bgGameP.visible = false;
      bgGame.x = bg.x;
      bgGame.y = bg.y;
      bgGame.scaleX = bg.scaleX;
      bgGame.scaleY = bg.scaleY;

      logo.x = canvasW/2;
      logo.y = canvasH/100 * 40;

      buttonStart.x = canvasW/2;
      buttonStart.y = canvasH/100 * 75;

      buttonLevel.x = canvasW/2 - 110;
      buttonLevel.y = canvasH/100 * 75;

      buttonEndless.x = canvasW/2 + 110;
      buttonEndless.y = canvasH/100 * 75;

      levelContainer.x = canvasW/2;
      levelContainer.y = canvasH/2;
      selectLevelTitleTxt.y = -(canvasH/100 * 30);

      itemResult.visible = false;
      itemResultP.visible = false;
      positionResultFox();

      itemExit.visible = true;
      itemExitP.visible = false;

    }else{
      bg.visible = false;
      bgP.visible = (curPage != 'level' && !showLevelGameBg && !showResultBg);

      bgWinLose.visible = false;
      bgWinLoseP.visible = showResultBg;
      bgWinLoseP.x = bgP.x;
      bgWinLoseP.y = bgP.y;
      bgWinLoseP.scaleX = bgP.scaleX;
      bgWinLoseP.scaleY = bgP.scaleY;

      bgLevel.visible = false;
      bgLevelP.visible = (curPage == 'level');
      bgLevelP.x = bgP.x;
      bgLevelP.y = bgP.y;
      bgLevelP.scaleX = bgP.scaleX;
      bgLevelP.scaleY = bgP.scaleY;

      bgGame.visible = false;
      bgGameP.visible = showLevelGameBg;
      bgGameP.x = bgP.x;
      bgGameP.y = bgP.y;
      bgGameP.scaleX = bgP.scaleX;
      bgGameP.scaleY = bgP.scaleY;

      logo.x = canvasW/2;
      logo.y = canvasH/100 * 40;
      logo.scaleX = logo.scaleY = .8;

      buttonStart.x = canvasW/2;
      buttonStart.y = canvasH/100 * 60;

      buttonLevel.x = canvasW/2;
      buttonLevel.y = canvasH/100 * 58;

      buttonEndless.x = canvasW/2;
      buttonEndless.y = canvasH/100 * 65;

      levelContainer.x = canvasW/2;
      levelContainer.y = canvasH/2;
      selectLevelTitleTxt.y = -(canvasH/100 * 20);

      itemResult.visible = false;
      itemResultP.visible = false;
      positionResultFox();

      itemExit.visible = false;
      itemExitP.visible = true;
    }
  }

  if (typeof window.syncFinalVideoLayout === 'function') {
    window.syncFinalVideoLayout();
  }
}



function positionResultFox(){
  if(!resultContainer || !resultFoxWin || !resultFoxLose) return;

  // привязка к "безопасной" области
  var padX = 12;   // небольшой отступ от левого края
  var padB = 0;    // низ в край (если хочешь чуть приподнять - поставь 8-12)

  var left = -contentW/2 + offset.x + padX;
  var bottom = contentH/2 - offset.y - padB;

  // авто-масштаб: в портрете меньше, чтобы не залезал на кнопки
  var baseScale = viewport.isLandscape ? 1 : 0.75;

  // ограничим по высоте (чтобы точно не перекрывал центр)
  var maxFoxH = contentH * (viewport.isLandscape ? 0.45 : 0.33);

  function applyFox(bmp){
    if(!bmp || !bmp.image) return;

    var imgH = bmp.image.naturalHeight || bmp.image.height || 1;

    // scale так, чтобы высота не превышала maxFoxH
    var s = baseScale;
    if(imgH * s > maxFoxH){
      s = maxFoxH / imgH;
    }

    bmp.scaleX = s;
    bmp.scaleY = s;

    // левый-низ
    bmp.x = left;
    bmp.y = bottom;

    // regY уже должен быть "низ" (ты его ставила при создании),
    // но если вдруг нет - можно раскомментировать:
    // bmp.regX = 0;
    // bmp.regY = imgH;
  }

  applyFox(resultFoxWin);
  applyFox(resultFoxLose);
}

function updateResultUI() {
  var isWin = (gameData.lastResult === 'win');

  // ✅ Заголовок: всегда обновляем И белый текст, И обводку одним и тем же
  var title = isWin ? textStrings.resultTitleLevel : textStrings.resultTitle;

  if (typeof resultTitleTxt !== 'undefined') resultTitleTxt.text = title;
  if (typeof resultTitleOutlineTxt !== 'undefined') resultTitleOutlineTxt.text = title;

  // Кнопки
  if (typeof buttonNext !== 'undefined')  buttonNext.visible = isWin;
  if (typeof buttonRetry !== 'undefined') buttonRetry.visible = !isWin;

  // Лис на фоне (если у тебя уже добавлено)
  if (typeof resultFoxWin !== 'undefined')  resultFoxWin.visible = isWin;
  if (typeof resultFoxLose !== 'undefined') resultFoxLose.visible = !isWin;
}

var __storyOpen = false;

function hardPauseForStory(){
  __storyOpen = true;

  // стопаем игровой тик полностью
  if (window.createjs && createjs.Ticker) createjs.Ticker.paused = true;

  // подстраховка: ставим флаг паузы игры тоже
  if (typeof gameData !== 'undefined') gameData.paused = true;
  if (typeof pauseGameplayTweens === 'function') pauseGameplayTweens();
}

function hardResumeAfterStory(){
  __storyOpen = false;

  // снимаем стоп тика
  if (window.createjs && createjs.Ticker) createjs.Ticker.paused = false;

  if (typeof resumeGameplayTweens === 'function') resumeGameplayTweens();
  if (typeof gameData !== 'undefined') gameData.paused = false;

  // ещё страховка: сброс состояний конца уровня
  if (typeof gameData !== 'undefined') {
    gameData.over = false;
    gameData.complete = false;
  }
}

/*!
 * 
 * RESIZE GAME CANVAS - This is the function that runs to resize game canvas
 * 
 */
function layoutStory(){
  if(!storyContainer || !storySlide) return;

  var data = currentStoryData[storyIndex];
  if(!data) return;

  // выбираем нужную версию по ориентации
  var assetId = viewport.isLandscape ? data.landscape : data.portrait;
  var img = loader.getResult(assetId);
  if (img) {
    storySlide.image = img;
  }

  // реальные размеры изображения
  var imgW = storySlide.image ? (storySlide.image.naturalWidth || storySlide.image.width) : 1;
  var imgH = storySlide.image ? (storySlide.image.naturalHeight || storySlide.image.height) : 1;

  // contain: без растяжения и без обрезки
  var scale = Math.min(canvasW / imgW, canvasH / imgH);

  storySlide.scaleX = scale;
  storySlide.scaleY = scale;

  // центрируем
  storySlide.x = (canvasW - imgW * scale) / 2;
  storySlide.y = (canvasH - imgH * scale) / 2;

  // safe area для кнопок
  var safeLeft   = (typeof offset !== 'undefined' && offset.x != null) ? offset.x : 0;
  var safeTop    = (typeof offset !== 'undefined' && offset.y != null) ? offset.y : 0;
  var safeRight  = canvasW - safeLeft;
  var safeBottom = canvasH - safeTop;

  var safeW = safeRight - safeLeft;
  var safeH = safeBottom - safeTop;

  function sx(p){ return safeLeft + safeW * p; }
  function sy(p){ return safeTop  + safeH * p; }

  // кнопки оставляем как раньше
  if(viewport.isLandscape){
    storyButtonSkip.x = sx(0.08);
    storyButtonSkip.y = sy(0.90);

    storyButtonNext.x = sx(0.90);
    storyButtonNext.y = sy(0.90);
  }else{
    storyButtonSkip.x = sx(0.22);
    storyButtonSkip.y = sy(0.92);

    storyButtonNext.x = sx(0.78);
    storyButtonNext.y = sy(0.92);
  }
}

function forceHideStory(){
  if(!storyContainer) return;
  storyContainer.visible = false;
  storyContainer.alpha = 0;
  storyContainer.mouseEnabled = false;
  storyContainer.mouseChildren = false;
}

function updateStoryScene(){
  if(!storyContainer || !currentStoryData || !currentStoryData.length) return;

  // на последнем слайде меняем кнопку
  if(storyIndex === currentStoryData.length - 1){
    var btn = loader.getResult('buttonSaveFox');
    if(btn) storyButtonNext.image = btn;
  }else{
    var btn2 = loader.getResult('buttonNextStory');
    if(btn2) storyButtonNext.image = btn2;
  }

  layoutStory();
}

function showStory(storyArr, onClose){
  if(!storyArr || !storyArr.length) return false;

  // Скрываем баннер на экране истории
  if (typeof hideBannerAd === 'function') {
    hideBannerAd();
  }

  currentStoryData = storyArr.slice(0);
  storyCloseCallback = (typeof onClose === 'function') ? onClose : null;

  hardPauseForStory();

  storyIndex = 0;
  storyContainer.visible = true;
  storyContainer.alpha = 1;
  storyContainer.mouseEnabled = true;
  storyContainer.mouseChildren = true;

  // важно: всегда обновляем первый кадр
  updateStoryScene();

  layoutStory();

  // блокируем клики по игре
  stage.mouseEnabled = false;

  // ПАУЗА игры на время истории
  if (typeof gameData !== 'undefined') gameData.paused = true;
  if (typeof pauseGameplayTweens === 'function') pauseGameplayTweens();

  return true;
}

function closeStoryAndContinue(){
  storyContainer.visible = false;
  storyContainer.alpha = 0;
  storyContainer.mouseEnabled = false;
  storyContainer.mouseChildren = false;
  stage.mouseEnabled = true;

  hardResumeAfterStory();

  var callback = storyCloseCallback;
  storyCloseCallback = null;

  // запуск на следующем тике, чтобы клик не "пробил"
  setTimeout(function(){
    if (typeof callback === 'function') {
      callback();
    } else {
      if (gameData && gameData.complete && typeof goPage === 'function') {
  goPage('result');
} else {
  startGame();
}
    }
  }, 0);
}

function closeStory() {
  closeStoryAndContinue();
}

function resizeCanvas(){

 	if(canvasContainer!=undefined){
		
		buttonSettings.x = (canvasW - offset.x) - 50;
		buttonSettings.y = offset.y + 45;
		
		var distanceNum = 60;
var nextCount = 1;

buttonSoundOn.x = buttonSoundOff.x = buttonSettings.x;
buttonSoundOn.y = buttonSoundOff.y = buttonSettings.y + distanceNum;

	   if(curPage == 'main' || curPage == 'result'){
  buttonExit.visible = false;
} else {
  buttonExit.visible = true;
  buttonExit.x = buttonSettings.x;
  buttonExit.y = buttonSettings.y + (distanceNum * (nextCount + 1));
}

resizePuzzle();
		positionResultFox();
	}

	// обновляем story layout при любом ресайзе
if (typeof layoutStory === 'function') {
  layoutStory();
  }
}

/*!
 * 
 * REMOVE GAME CANVAS - This is the function that runs to remove game canvas
 * 
 */
 function removeGameCanvas(){
	 stage.autoClear = true;
	 stage.removeAllChildren();
	 stage.update();
	 createjs.Ticker.removeEventListener("tick", tick);
	 createjs.Ticker.removeEventListener("tick", stage);
 }

/*!
 * 
 * CANVAS LOOP - This is the function that runs for canvas loop
 * 
 */ 
function tick(event) {
	updateGame(event);
	stage.update(event);
}

/*!
 * 
 * CANVAS MISC FUNCTIONS
 * 
 */
function centerReg(obj){
	if(obj.image == undefined){
		return;
	}

	obj.regX=obj.image.naturalWidth/2;
	obj.regY=obj.image.naturalHeight/2;
}

function createHitarea(obj){
	obj.hitArea = new createjs.Shape(new createjs.Graphics().beginFill("#000").drawRect(0, 0, obj.image.naturalWidth, obj.image.naturalHeight));	
}