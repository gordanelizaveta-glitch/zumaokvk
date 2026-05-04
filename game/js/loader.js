////////////////////////////////////////////////////////////
// CANVAS LOADER
////////////////////////////////////////////////////////////

 /*!
 * 
 * START CANVAS PRELOADER - This is the function that runs to preload canvas asserts
 * 
 */
function initPreload(){
	toggleLoader(true);
	checkMobileEvent();
	
	$(window).resize(function(){
		clearTimeout(resizeTimer);
		resizeTimer = setTimeout(checkMobileOrientation, 1000);
	});
	resizeGameFunc();
	
	loader = new createjs.LoadQueue(false);
	manifest=[
			{src:"js/content.json", id: "contentData", type: createjs.Types.JSON},
			{src:'assets/background.png', id:'background'},
			{src:'assets/background_p.png', id:'backgroundP'},
			{src:'assets/logo.png', id:'logo'},
			{src:'assets/button_start.png', id:'buttonStart'},
			{src:'assets/background_game.png', id:'backgroundGame'},
            {src:'assets/background_game_p.png', id:'backgroundGameP'},
			{src:'assets/bg_level_l.png', id:'bgLevel'},
{src:'assets/bg_level_p.png', id:'bgLevelP'},

			{src:'assets/bg_story1.png', id:'bg_story1'},
{src:'assets/bg_story1_p.png', id:'bg_story1_p'},

{src:'assets/bg_story2.png', id:'bg_story2'},
{src:'assets/bg_story2_p.png', id:'bg_story2_p'},

{src:'assets/bg_story3.png', id:'bg_story3'},
{src:'assets/bg_story3_p.png', id:'bg_story3_p'},

			{src:'assets/2bg_story1.png', id:'2bg_story1'},
			{src:'assets/2bg_story1_p.png', id:'2bg_story1_p'},
			{src:'assets/2bg_story2.png', id:'2bg_story2'},
			{src:'assets/2bg_story2_p.png', id:'2bg_story2_p'},
			{src:'assets/2bg_story3.png', id:'2bg_story3'},
			{src:'assets/2bg_story3_p.png', id:'2bg_story3_p'},

			{src:'assets/3bg_story1.png', id:'3bg_story1'},
			{src:'assets/3bg_story1_p.png', id:'3bg_story1_p'},
			{src:'assets/3bg_story2.png', id:'3bg_story2'},
			{src:'assets/3bg_story2_p.png', id:'3bg_story2_p'},
			{src:'assets/3bg_story3.png', id:'3bg_story3'},
			{src:'assets/3bg_story3_p.png', id:'3bg_story3_p'},

			{src:'assets/4bg_story1.png', id:'4bg_story1'},
			{src:'assets/4bg_story1_p.png', id:'4bg_story1_p'},
			{src:'assets/4bg_story2.png', id:'4bg_story2'},
			{src:'assets/4bg_story2_p.png', id:'4bg_story2_p'},
			{src:'assets/4bg_story3.png', id:'4bg_story3'},
			{src:'assets/4bg_story3_p.png', id:'4bg_story3_p'},

			{src:'assets/5bg_story1.png', id:'5bg_story1'},
			{src:'assets/5bg_story1_p.png', id:'5bg_story1_p'},
			{src:'assets/5bg_story2.png', id:'5bg_story2'},
			{src:'assets/5bg_story2_p.png', id:'5bg_story2_p'},

            {src:'assets/button_skip.png', id:'buttonSkip'},
            {src:'assets/button_nextstory.png', id:'buttonNextStory'},
            {src:'assets/button_savefox.png', id:'buttonSaveFox'},


			{src:'assets/bg_win_lose.png', id:'bgWinLose'},
			{src:'assets/bg_win_lose_p.png', id:'bgWinLoseP'},
			{src:'assets/fox_win.png', id:'foxWin'},
			{src:'assets/fox_lose.png', id:'foxLose'},
			{src:'assets/button_level.png', id:'buttonLevel'},
			{src:'assets/button_endless.png', id:'buttonEndless'},

			{src:'assets/item_level.png', id:'itemLevel'},
			{src:'assets/item_level_lock.png', id:'itemLevelLock'},

			{src:'assets/button_left.png', id:'buttonLeft'},
			{src:'assets/button_right.png', id:'buttonRight'},
			{src:'assets/item_status.png', id:'itemStatus'},
			{src:'assets/item_status_level.png', id:'itemStatusLevel'},
			{src:'assets/item_score.png', id:'itemScore'},
			{src:'assets/item_shoot.png', id:'itemShoot'},
			{src:'assets/item_shoot_top.png', id:'itemShootTop'},
			{src:'assets/item_shoot_top_blink.png', id:'itemShootTopBlink'},
			{src:'assets/item_plate.png', id:'itemPlate'},
			{src:'assets/item_cave_enter.png', id:'itemCaveEnter'},
			{src:'assets/item_cave_enter_top.png', id:'itemCaveEnterTop'},
			{src:'assets/item_cave_exit.png', id:'itemCaveExit'},
			{src:'assets/item_cave_push.png', id:'itemCavePush'},
			{src:'assets/item_rock1.png', id:'itemRock1'},
			{src:'assets/item_rock2.png', id:'itemRock2'},
			{src:'assets/item_rock3.png', id:'itemRock3'},
			{src:'assets/item_rock4.png', id:'itemRock4'},
			{src:'assets/item_rock5.png', id:'itemRock5'},

			{src:'assets/button_rainbow.png', id:'buttonRainbow'},
			{src:'assets/button_rainbow_disabled.png', id:'buttonRainbowDisabled'},
			{src:'assets/button_thunder.png', id:'buttonThunder'},
			{src:'assets/button_thunder_disabled.png', id:'buttonThunderDisabled'},
			{src:'assets/button_fireball.png', id:'buttonFireball'},
			{src:'assets/button_fireball_disabled.png', id:'buttonFireballDisabled'},
			{src:'assets/item_count.png', id:'itemCount'},
			{src:'assets/item_rainbow.png', id:'itemRainbow'},
			{src:'assets/item_thunder.png', id:'itemThunder'},
			{src:'assets/item_thunder_effect.png', id:'itemThunderEffect'},
			{src:'assets/item_fireball.png', id:'itemFireball'},
			{src:'assets/map_endless.png', id:'mapEndless'},

			{src:'assets/item_fox_idle_01.png', id:'item_fox_idle_01'},
            {src:'assets/item_fox_idle_02.png', id:'item_fox_idle_02'},
            {src:'assets/item_fox_idle_03.png', id:'item_fox_idle_03'},
			{src:'assets/item_fox_alert_01.png', id:'item_fox_alert_01'},
            {src:'assets/item_fox_alert_02.png', id:'item_fox_alert_02'},
            {src:'assets/item_fox_alert_03.png', id:'item_fox_alert_03'},

			{src:'assets/button_continue.png', id:'buttonContinue'},
			{src:'assets/button_nextlvl.png', id:'buttonNextlvl'}, 
			{src:'assets/button_restart.png', id:'buttonRetry'}, 
			{src:'assets/item_result.png', id:'itemResult'},
			{src:'assets/item_result_p.png', id:'itemResultP'},
			{src:'assets/item_exit.png', id:'itemExit'},
			{src:'assets/item_exit_p.png', id:'itemExitP'},
			{src:'assets/button_confirm.png', id:'buttonConfirm'},
			{src:'assets/button_cancel.png', id:'buttonCancel'},
			{src:'assets/button_sound_on.png', id:'buttonSoundOn'},
			{src:'assets/button_sound_off.png', id:'buttonSoundOff'},
			{src:'assets/button_exit.png', id:'buttonExit'},
			{src:'assets/button_settings.png', id:'buttonSettings'}
	];

	for(var n=0; n<marbleSettings.length; n++){
		manifest.push({src:marbleSettings[n].src, id:'marble'+n});
		manifest.push({src:marbleSettings[n].texture, id:'marbleTexture'+n});
	}

	for(var n=0; n<contentData.length; n++){
		manifest.push({src:contentData[n].background, id:'bgPuzzle'+n});
	}
	
	if ( typeof addScoreboardAssets == 'function' ) { 
		addScoreboardAssets();
	}
	
	audioOn = true;
	if(!isDesktop){
		if(!enableMobileAudio){
			audioOn=false;
		}
	}else{
		if(!enableDesktopAudio){
			audioOn=false;
		}
	}
	
	if(audioOn){
		manifest.push({src:'assets/sounds/sound_click.ogg', id:'soundButton'});
		manifest.push({src:'assets/sounds/sound_start.ogg', id:'soundStart'});
		manifest.push({src:'assets/sounds/sound_result.ogg', id:'soundResult'});
		manifest.push({src:'assets/sounds/sound_fail.ogg', id:'soundFail'});
		manifest.push({src:'assets/sounds/sound_complete.ogg', id:'soundComplete'});
		manifest.push({src:'assets/sounds/sound_shoot.ogg', id:'soundShoot'});
		manifest.push({src:'assets/sounds/sound_join.ogg', id:'soundJoin'});
		manifest.push({src:'assets/sounds/sound_smash1.ogg', id:'soundSmash1'});
		manifest.push({src:'assets/sounds/sound_smash2.ogg', id:'soundSmash2'});
		manifest.push({src:'assets/sounds/sound_smash3.ogg', id:'soundSmash3'});
		manifest.push({src:'assets/sounds/sound_break.ogg', id:'soundBreak'});
		manifest.push({src:'assets/sounds/sound_movement.ogg', id:'soundMovement'});
		manifest.push({src:'assets/sounds/sound_alert.ogg', id:'soundAlert'});
		manifest.push({src:'assets/sounds/sound_unlock.ogg', id:'soundUnlock'});
		manifest.push({src:'assets/sounds/sound_power.ogg', id:'soundPower'});
		manifest.push({src:'assets/sounds/sound_rainbow.ogg', id:'soundRainbow'});
		manifest.push({src:'assets/sounds/sound_shock.ogg', id:'soundShock'});
		manifest.push({src:'assets/sounds/sound_error.ogg', id:'soundError'});
		manifest.push({src:'assets/sounds/sound_fire.ogg', id:'soundFire'});
		manifest.push({src:'assets/sounds/sound_fire_explode.ogg', id:'soundFireExplode'});
		manifest.push({src:'assets/sounds/music_game.ogg', id:'musicGame'});
		
		createjs.Sound.alternateExtensions = ["mp3"];
		loader.installPlugin(createjs.Sound);
	}
	
	loader.addEventListener("complete", handleComplete);
	loader.addEventListener("fileload", fileComplete);
	loader.addEventListener("error",handleFileError);
	loader.on("progress", handleProgress, this);
	loader.loadManifest(manifest);
}

/*!
 * 
 * CANVAS FILE COMPLETE EVENT - This is the function that runs to update when file loaded complete
 * 
 */
function fileComplete(evt) {
	var item = evt.item;
	//console.log("Event Callback file loaded ", item.id);
}

/*!
 * 
 * CANVAS FILE HANDLE EVENT - This is the function that runs to handle file error
 * 
 */
function handleFileError(evt) {
	console.log("error ", evt);

	if (window.GAEvents) {
		GAEvents.error(
			"Loader error: " +
			(evt && evt.item ? evt.item.src : "unknown file")
		);
	}
}

/*!
 * 
 * CANVAS PRELOADER UPDATE - This is the function that runs to update preloder progress
 * 
 */
function handleProgress() {
	$('#mainLoader span').html(Math.round(loader.progress/1*100)+'%');
}

/*!
 * 
 * CANVAS PRELOADER COMPLETE - This is the function that runs when preloader is complete
 * 
 */
async function handleComplete() {
  if (window.GAEvents) {
    GAEvents.loadingComplete();
  }

  toggleLoader(false);

  // Platform уже инициализирован в index.html
  if (window.Platform) {
    try { await Platform.gameReady(); } catch (e) {}
  }

  await initMain();
}

/*!
 * 
 * TOGGLE LOADER - This is the function that runs to display/hide loader
 * 
 */
function toggleLoader(con){
	if(con){
		$('#mainLoader').show();
	}else{
		$('#mainLoader').hide();
	}
}