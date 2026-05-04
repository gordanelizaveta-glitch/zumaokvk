////////////////////////////////////////////////////////////
// EDIT PUZZLE
////////////////////////////////////////////////////////////
var edit = {show:true, option:'', isLandscape:true, pathIndex:0, pointIndex:0, dotWidth:8, dotEdit:'#ccff00', dotCurve:'#FFFF00', dotPoint:'#FF7F00', dotStart:'#00FF00', dotEnd:'#FF0000',};
var editDot;
var puzzleLoader, puzzleFileFest;

/*!
 * 
 * EDIT READY
 * 
 */
$(function() {
	$.editor.enable = true;
});

function loadEditPage(){
	optionsContainer.removeChild(buttonExit);
	
	$.get('editTools.html', function(data){
		$('body').prepend(data);
		$('#editWrapper').show();
		toggleEditOption();
		buildEditCanvas();
		buildEditButtons();

		gamePowersContainer.visible = false;
		buttonSettings.visible = false;
	});		
}

function buildEditCanvas(){	
	editDot = new createjs.Shape();
	editDot.alpha = .5;
	editDot.graphics.beginFill(edit.dotEdit).drawCircle(0, 0, edit.dotWidth + 5);
	editDot.visible = false;
	
	puzzleBgContainer.addEventListener("dblclick", function(evt) {
		if(edit.option == 'path'){
			actionPathPoint('new');
		}
	});
}

/*!
 * 
 * BUILD EDIT BUTTONS - This is the function that runs to build edit buttons
 * 
 */
function buildEditButtons(){
	$('#toggleShowOption').click(function(){
		toggleShowOption();
	});
	
	$("#viewport").change(function() {
		if($(this).val() != ''){
			if($(this).val() == 'true'){
				viewport.isLandscape = edit.isLandscape = true;	
			}else{
				viewport.isLandscape = edit.isLandscape = false;
			}
			
			changeViewport(viewport.isLandscape);
			resizeGameFunc();
		}
	});
	
	//puzzles list
	gameData.levelIndex = 0;
	buildLevelDropdown();
	
	$('#togglePanel').click(function(){
		togglePanel();
	});
	
	$("#levelsList").change(function() {
		if($(this).val() != ''){
			gameData.levelIndex = $(this).val();
			loadLevelData();
		}
	});
	
	$('#prevLevel').click(function(){
		toggleLevel(false);
	});
	
	$('#nextLevel').click(function(){
		toggleLevel(true);
	});
	
	$('#addLevel').click(function(){
		actionLevel('new');
	});
	
	$('#removeLevel').click(function(){
		actionLevel('remove');
	});
	
	$('#moveLevelUp').click(function(){
		actionLevel('moveup');
	});
	
	$('#moveLevelDown').click(function(){
		actionLevel('movedown');
	});
	
	$('#editPath').click(function(){
		toggleEditOption('path', true);
	});

	$('#editLevel').click(function(){
		toggleEditOption('level', true);
	});

	//level
	$("#pathsList").change(function() {
		if($(this).val() != ''){
			edit.pathIndex = $(this).val();
			loadPathData();
		}
	});
	
	$('#prevPath').click(function(){
		togglePath(false);
	});
	
	$('#nextPath').click(function(){
		togglePath(true);
	});
	
	$('#addPath').click(function(){
		actionPath('new');
	});
	
	$('#removePath').click(function(){
		actionPath('remove');
	});
	
	$('#removePoint').click(function(){
		actionPathPoint('remove');
	});

	$('#updatePoint').click(function(){
		updatePointData();
	});

	$('#levelBack').click(function(){
		toggleEditOption();
	});

	$('#pathBack').click(function(){
		toggleEditOption();
	});

	$('#updateLevel').click(function(){
		updateLevelData();
		loadPuzzleAssets();
	});

	$('#updatePath').click(function(){
		updateLevelData();
		loadPuzzleAssets();
	});

	//test play
	$('#testPlay').click(function(){
		toggleEditOption('play');
	});

	$('#stopTestPlay').click(function(){
		toggleGamePlay(false);
		toggleEditOption();
	});
	
	//generate
	$('#generateJSON').click(function(){
		generateJSON();
	});

	$('#saveJSON').click(function(){
		toggleEditOption('save');
	});

	$('#buttonSaveJSON').click(function(){
		saveJSON();
	});

	$('#saveBack').click(function(){
		toggleEditOption();
	});
}

 /*!
 * 
 * TOGGLE DISPLAY OPTION - This is the function that runs to toggle display option
 * 
 */
 
function toggleShowOption(){
	if(edit.show){
		edit.show = false;
		$('#editOption').hide();
		$('#toggleShowOption').val('Show Edit Option');
	}else{
		edit.show = true;
		$('#editOption').show();
		$('#toggleShowOption').val('Hide Edit Option');
	}
}

/*!
 * 
 * TOGGLE EDIT OPTION - This is the function that runs to toggle edit option
 * 
 */
function toggleEditOption(con){
	edit.option = con;
	edit.option = edit.option == undefined ? "default" : edit.option;
	
	$('#editLevelWrapper').hide();
	$('#editLevelBuildWrapper').hide();
	$('#editPathBuildWrapper').hide();
	$('#playWrapper').hide();
	$('#saveWrapper').hide();
	$('#hiddenEditWrapper').hide();

	if(con == 'level'){
		$('#editLevelBuildWrapper').show();
		editContainer.visible = true;
		gamePowersContainer.visible = false;
		edit.pathIndex = 0;
		loadPathData();
	}else if(con == 'path'){
		$('#editPathBuildWrapper').show();
		editContainer.visible = true;
		gamePowersContainer.visible = false;
		edit.pathIndex = 0;
		loadPathData();
	}else if(con == 'save'){
		$('#saveWrapper').show();
		checkSaveFeature();
	}else if(con == 'play'){
		$('#playWrapper').show();
		toggleGamePlay(true);
	}else{
		$('#editLevelWrapper').show();
	}
}


/*!
 * 
 * BUILD PUZZLE DROPDOWN - This is the function that runs to build puzzle dropdown
 * 
 */
function buildLevelDropdown(){
	$('#levelsList').empty();
	for(var n=0;n<contentData.length;n++){
		$('#levelsList').append($("<option/>", {
			value: n,
			text: 'Level '+(n+1)
		}));
	}
	$('#levelsList').val(gameData.levelIndex);
	
	loadLevelData();
}

/*!
 * 
 * TOGGLE PUZZLE - This is the function that runs to toggle puzzle
 * 
 */
function toggleLevel(con){
	if(con){
		gameData.levelIndex++;
		gameData.levelIndex = gameData.levelIndex > contentData.length - 1 ? 0 : gameData.levelIndex;
	}else{
		gameData.levelIndex--;
		gameData.levelIndex = gameData.levelIndex < 0 ? contentData.length - 1 : gameData.levelIndex;
	}
	
	$('#levelsList').prop("selectedIndex", gameData.levelIndex);
	loadLevelData();
}

/*!
 * 
 * LOAD EDITOR PUZZLE - This is the function that runs to load editor data
 * 
 */
function loadLevelData(){
	toggleEditOption();

	editContainer.visible = true;
	gamePowersContainer.visible = false;
	edit.pathIndex = 0;
	edit.pointIndex = 0;
	buildPathDropdown();
	prepareLevel();

	$('#bgImage').val(contentData[gameData.levelIndex].background);
	$('#shootX').val(contentData[gameData.levelIndex].shoot.x);
	$('#shootY').val(contentData[gameData.levelIndex].shoot.y);
	$('#powerRainbow').val(contentData[gameData.levelIndex].powers.rainbow);
	$('#powerThunder').val(contentData[gameData.levelIndex].powers.thunder);
	$('#powerFireball').val(contentData[gameData.levelIndex].powers.fireball);
	
	loadPuzzleAssets();
	buildAimDrag(itemPlate);
	buildPointData();
}

/*!
 * 
 * EDITOR ACTION - This is the function that runs to for editor action
 * 
 */
function actionLevel(action){
	switch(action){
		case 'new':
			contentData.push({
				background:'assets/map_endless.png',
				shoot:{ x:0, y:0},
				paths:[
					{
						path:[{x:-355, y:-33},{x:-305, y:17},{x:-255, y:67}],
						pathStroke:50,
						pathColor:'#000000',
						pathAlpha:0.5,
						startProgress:0,
						marbles:{
							list:[],
							total:10,
							range:[1,3],
							types:3,
						},
						preview:0,
						speed:10,
					}
				],
				powers:{
					rainbow:0,
					thunder:0,
					fireball:0
				}
			});
			gameData.levelIndex = contentData.length - 1;
			buildLevelDropdown();
		break;
		
		case 'remove':
			if(contentData.length > 1){
				contentData.splice(gameData.levelIndex, 1);
				gameData.levelIndex = 0;
				buildLevelDropdown();
			}
		break;
		
		case 'moveup':
			if(gameData.levelIndex-1 >= 0){
				swapArray(contentData, gameData.levelIndex-1, gameData.levelIndex);
				gameData.levelIndex--;
				buildLevelDropdown();
			}
		break;
		
		case 'movedown':
			if(gameData.levelIndex+1 < contentData.length){
				swapArray(contentData, gameData.levelIndex+1, gameData.levelIndex);
				gameData.levelIndex++;
				buildLevelDropdown();
			}
		break;
	}
}

/*!
 * 
 * UPDATE LEVEL - This is the function that runs to update level
 * 
 */
function updateLevelData(){
	contentData[gameData.levelIndex].background = $('#bgImage').val();
	contentData[gameData.levelIndex].shoot.x = Number($('#shootX').val());
	contentData[gameData.levelIndex].shoot.y = Number($('#shootY').val());
	contentData[gameData.levelIndex].powers.rainbow = Number($('#powerRainbow').val());
	contentData[gameData.levelIndex].powers.thunder = Number($('#powerThunder').val());
	contentData[gameData.levelIndex].powers.fireball = Number($('#powerFireball').val());
	

	if($('#pathMarbles').val().length > 0){
		contentData[gameData.levelIndex].paths[edit.pathIndex].marbles.list = $('#pathMarbles').val().split(",");
	}
	contentData[gameData.levelIndex].paths[edit.pathIndex].marbles.total = Number($('#pathMarblesTotal').val());
	var rangeArray = $('#pathMarblesRange').val().split(",");
	contentData[gameData.levelIndex].paths[edit.pathIndex].marbles.range[0] = Number(rangeArray[0]);
	contentData[gameData.levelIndex].paths[edit.pathIndex].marbles.range[1] = Number(rangeArray[1]);
	contentData[gameData.levelIndex].paths[edit.pathIndex].marbles.types = Number($('#pathMarblesTypes').val());
	contentData[gameData.levelIndex].paths[edit.pathIndex].preview = Number($('#pathPreview').val());
	contentData[gameData.levelIndex].paths[edit.pathIndex].speed = Number($('#pathSpeed').val());

	contentData[gameData.levelIndex].paths[edit.pathIndex].pathStroke = Number($('#pathStroke').val());
	contentData[gameData.levelIndex].paths[edit.pathIndex].pathColor = $('#pathColor').val();
	contentData[gameData.levelIndex].paths[edit.pathIndex].pathAlpha = Number($('#pathAlpha').val());
	contentData[gameData.levelIndex].paths[edit.pathIndex].startProgress = Number($('#pathStartProgress').val());

	buildPointData();
}

/*!
 * 
 * BUILD PATH DROPDOWN - This is the function that runs to build puzzle dropdown
 * 
 */
function buildPathDropdown(){
	$('#pathsList').empty();
	for(var n=0;n<contentData[gameData.levelIndex].paths.length;n++){
		$('#pathsList').append($("<option/>", {
			value: n,
			text: 'Path '+(n+1)
		}));
	}
	$('#pathsList').val(edit.pathIndex);
	
	loadPathData();
}

/*!
 * 
 * TOGGLE PATH - This is the function that runs to toggle path
 * 
 */
function togglePath(con){
	if(con){
		edit.pathIndex++;
		edit.pathIndex = edit.pathIndex > contentData[gameData.levelIndex].paths.length - 1 ? 0 : edit.pathIndex;
	}else{
		edit.pathIndex--;
		edit.pathIndex = edit.pathIndex < 0 ? contentData[gameData.levelIndex].paths.length - 1 : edit.pathIndex;
	}
	$('#pathsList').prop("selectedIndex", edit.pathIndex);
	loadPathData();
}

/*!
 * 
 * LOAD EDITOR PATH - This is the function that runs to load editor data
 * 
 */
function loadPathData(){
	$('#pathMarbles').val(contentData[gameData.levelIndex].paths[edit.pathIndex].marbles.list);
	$('#pathMarblesTotal').val(contentData[gameData.levelIndex].paths[edit.pathIndex].marbles.total);
	$('#pathMarblesRange').val(contentData[gameData.levelIndex].paths[edit.pathIndex].marbles.range);
	$('#pathMarblesTypes').val(contentData[gameData.levelIndex].paths[edit.pathIndex].marbles.types);
	$('#pathStroke').val(contentData[gameData.levelIndex].paths[edit.pathIndex].pathStroke);
	$('#pathColor').val(contentData[gameData.levelIndex].paths[edit.pathIndex].pathColor);
	$('#pathStartProgress').val(contentData[gameData.levelIndex].paths[edit.pathIndex].startProgress);
	$('#pathAlpha').val(contentData[gameData.levelIndex].paths[edit.pathIndex].pathAlpha);
	$('#pathPreview').val(contentData[gameData.levelIndex].paths[edit.pathIndex].preview);
	$('#pathSpeed').val(contentData[gameData.levelIndex].paths[edit.pathIndex].speed);

	buildPointData();
}

/*!
 * 
 * EDITOR ACTION - This is the function that runs to for editor action
 * 
 */
function actionPath(action){
	switch(action){
		case 'new':
			contentData[gameData.levelIndex].paths.push({
				path:[{x:-355, y:-33},{x:-305, y:17},{x:-255, y:67}],
				pathStroke:50,
				pathColor:'#000000',
				pathAlpha:0.5,
				marbles:{
					list:[],
					total:10,
					range:[1,3],
					types:3,
				},
				preview:0,
				speed:40,
			});
			edit.pathIndex = contentData[gameData.levelIndex].paths.length - 1;
			buildPathDropdown();
		break;
		
		case 'remove':
			if(contentData[gameData.levelIndex].paths.length > 1){
				contentData[gameData.levelIndex].paths.splice(edit.pathIndex, 1);
				edit.pathIndex = 0;
				buildPathDropdown();
			}
		break;
	}
}

/*!
 * 
 * LOAD POINT DATA - This is the function that runs to load editor data
 * 
 */
function loadPointData(){
	if(contentData[gameData.levelIndex].paths[edit.pathIndex].path.length > 0){
		$('#pointX').val(contentData[gameData.levelIndex].paths[edit.pathIndex].path[edit.pointIndex].x);
		$('#pointY').val(contentData[gameData.levelIndex].paths[edit.pathIndex].path[edit.pointIndex].y);
	}
}

function updatePointData(){
	if(contentData[gameData.levelIndex].paths[edit.pathIndex].path.length > 0){
		contentData[gameData.levelIndex].paths[edit.pathIndex].path[edit.pointIndex].x = Number($('#pointX').val());
		contentData[gameData.levelIndex].paths[edit.pathIndex].path[edit.pointIndex].y = Number($('#pointY').val());
		buildPointData();
	}
}

/*!
 * 
 * BUILD POINT DATA - This is the function that runs to build point data
 * 
 */
function buildPointData(){
	editContainer.removeAllChildren();
	editPathContainer.removeAllChildren();
	editContainer.addChild(editPathContainer, editDot);
	
	drawDots();
	drawEditLines();
	loadPointData();
}

/*!
 * 
 * EDITOR ACTION - This is the function that runs to for editor action
 * 
 */
function actionPathPoint(action){
	switch(action){
		case 'new':
			var pt = puzzleContainer.globalToLocal(stage.mouseX, stage.mouseY);
			pt.x = Math.floor(pt.x);
			pt.y = Math.floor(pt.y);

			if(contentData[gameData.levelIndex].paths[edit.pathIndex].path.length == 0){
				contentData[gameData.levelIndex].paths[edit.pathIndex].path = [{x:pt.x, y:pt.y}, {x:pt.x+50, y:pt.y+50},{x:pt.x+100, y:pt.y+100}];
				edit.pointIndex = 0;
			}else{
				var pointNum = edit.pointIndex;
				if(isEven(edit.pointIndex)){
					pointNum++;
				}
				contentData[gameData.levelIndex].paths[edit.pathIndex].path.splice(pointNum, 0, {x:pt.x-30, y:pt.y-30},{x:pt.x, y:pt.y});
				edit.pointIndex = pointNum;
			}
			
			buildPointData();
		break;
		
		case 'remove':
			var pointNum = edit.pointIndex;
			if(pointNum == 0 && contentData[gameData.levelIndex].paths[edit.pathIndex].path.length > 2){
				pointNum++;			
			}else{
				if(isEven(edit.pointIndex)){
					pointNum--;
				}
			}

			contentData[gameData.levelIndex].paths[edit.pathIndex].path.splice(pointNum, 2);
			edit.pointIndex = contentData[gameData.levelIndex].paths[edit.pathIndex].path.length-1;
			edit.pointIndex = edit.pointIndex < 0 ? 0 : edit.pointIndex;
			editDot.visible = false;

			buildPointData();
		break;
	}
}

/*!
 * 
 * REDRAW POINT - This is the function that runs to redraw point
 * 
 */
function drawEditLines(){
	editPathContainer.removeAllChildren();
	
	for(var n=0;n<contentData[gameData.levelIndex].paths.length;n++){
		if(contentData[gameData.levelIndex].paths[edit.pathIndex].path.length > 0){
			var pathShape = drawPath(n);
			editPathContainer.addChild(pathShape);
			if(n != edit.pathIndex){
				pathShape.alpha = .2;
			}
		}
	}
}

/*!
 * 
 * DRAW ALL POINTS - This is the function that runs to draw all points
 * 
 */
function drawDots(){
	if(edit.option == 'default'){
		return;
	}

	for(var n=0;n<contentData[gameData.levelIndex].paths[edit.pathIndex].path.length;n++){
		drawDot(n, contentData[gameData.levelIndex].paths[edit.pathIndex].path[n].x, contentData[gameData.levelIndex].paths[edit.pathIndex].path[n].y);
	}
}

/*!
 * 
 * DRAW SINGLE POINT - This is the function that runs to draw single point
 * 
 */
function drawDot(n,x,y){
	var circle = new createjs.Shape();
	var colourCheckDot = isEven(n) == true ? edit.dotPoint : edit.dotCurve;
	colourCheckDot = n == 0 ? edit.dotStart : colourCheckDot;
	colourCheckDot = n == contentData[gameData.levelIndex].paths[edit.pathIndex].path.length-1 ? edit.dotEnd : colourCheckDot;
	
	circle.graphics.beginFill(colourCheckDot).drawCircle(0, 0, edit.dotWidth);
	circle.x = x;
	circle.y = y;
	editContainer.addChild(circle);
	
	circle.cursor = "pointer";
	circle.name = n;
	circle.addEventListener("mousedown", function(evt) {
		toggleDragEvent(evt, 'drag')
	});
	circle.addEventListener("pressmove", function(evt) {
		toggleDragEvent(evt, 'move')
	});
	circle.addEventListener("pressup", function(evt) {
		toggleDragEvent(evt, 'drop')
	});
}

/*!
 * 
 * POINT EVENT - This is the function that runs to for point event handler
 * 
 */
function toggleDragEvent(obj, con){
	switch(con){
		case 'drag':
			if(viewport.isLandscape){	
				obj.target.offset = {x:obj.target.x-(obj.stageX), y:obj.target.y-(obj.stageY)};
			}else{
				obj.target.offset = {x:obj.target.x-(obj.stageY), y:obj.target.y-(obj.stageX), stageX:obj.stageX};
			}
			obj.target.alpha = .5;
			
			edit.pointIndex = obj.target.name;
			toggleEditDot(obj.target.x, obj.target.y, obj.target.name);
		break;
		
		case 'move':
			obj.target.alpha = .5;
			if(viewport.isLandscape){
				obj.target.x = (obj.stageX) + obj.target.offset.x;
				obj.target.y = (obj.stageY) + obj.target.offset.y;
			}else{
				obj.target.x = (obj.stageY) + obj.target.offset.x;
				var stageX = obj.target.offset.stageX - obj.stageX;
				var newY = (obj.target.offset.stageX + stageX) + obj.target.offset.y;
				obj.target.y = newY;
			}
			toggleEditDot(obj.target.x, obj.target.y, obj.target.name);
			
			contentData[gameData.levelIndex].paths[edit.pathIndex].path[obj.target.name].x = Math.round(obj.target.x);
			contentData[gameData.levelIndex].paths[edit.pathIndex].path[obj.target.name].y = Math.round(obj.target.y);
			
			loadPointData();
			drawEditLines();
		break;
		
		case 'drop':
			obj.target.alpha = 1;
		break;
	}
}

/*!
 * 
 * TOGGLE EDIT POINT - This is the function that runs to toggle edit point
 * 
 */
function toggleEditDot(x, y, name){
	editDot.x = x;
	editDot.y = y;
	editDot.visible = true;
	
	loadPointData();
}

/*!
 * 
 * LOAD PUZZLE ASSETS - This is the function that runs to load puzzle assets
 * 
 */
function loadPuzzleAssets(){
	puzzleFileFest = [];
	if(contentData[gameData.levelIndex].background != ''){
		puzzleFileFest.push({src:contentData[gameData.levelIndex].background, id:'puzzleBg'});
	}
	
	puzzleLoader = new createjs.LoadQueue(false);
	puzzleLoader.addEventListener("complete", handlePuzzleComplete);
	puzzleLoader.loadManifest(puzzleFileFest);
}

function handlePuzzleComplete() {
	$.puzzle[gameData.levelIndex] = new createjs.Bitmap(puzzleLoader.getResult('puzzleBg'));
	centerReg($.puzzle[gameData.levelIndex]);
	prepareLevel();
};

/*!
 * 
 * SETUP BG EVENTS - This is the function that runs to setup bg events
 * 
 */
function buildAimDrag(obj){
	removeAimEvents(obj);

	obj.addEventListener("mousedown", function(evt) {
		toggleAimEvent(evt, 'drag')
	});
	obj.addEventListener("pressmove", function(evt) {
		toggleAimEvent(evt, 'move')
	});
	obj.addEventListener("pressup", function(evt) {
		toggleAimEvent(evt, 'release');
	});
}

function removeAimEvents(obj){
	obj.removeAllEventListeners("mousedown");
	obj.removeAllEventListeners("pressmove");
	obj.removeAllEventListeners("pressup");
}

function toggleAimEvent(obj, con){
	if(edit.option == 'default'){
		return;
	}

	switch(con){
		case 'drag':
			if(viewport.isLandscape){	
				obj.target.offset = {x:obj.target.x-(obj.stageX), y:obj.target.y-(obj.stageY)};
			}else{
				obj.target.offset = {x:obj.target.x-(obj.stageY), y:obj.target.y-(obj.stageX), stageX:obj.stageX};
			}
		break;
		
		case 'move':
			if(viewport.isLandscape){
				obj.target.x = (obj.stageX) + obj.target.offset.x;
				obj.target.y = (obj.stageY) + obj.target.offset.y;
			}else{
				obj.target.x = (obj.stageY) + obj.target.offset.x;
				var stageX = obj.target.offset.stageX - obj.stageX;
				var newY = (obj.target.offset.stageX + stageX) + obj.target.offset.y;
				obj.target.y = newY;
			}

			$('#shootX').val(Math.floor(obj.target.x));
			$('#shootY').val(Math.floor(obj.target.y));

			contentData[gameData.levelIndex].shoot.x = Number($('#shootX').val());
			contentData[gameData.levelIndex].shoot.y = Number($('#shootY').val());

			marblesAimContainer.x = Number($('#shootX').val());
			marblesAimContainer.y = Number($('#shootY').val());
		break;
		
		case 'release':

		break;
	}
}

/*!
 * 
 * GENERATE JSON - This is the function that runs to generate json
 * 
 */
function generateJSON(){
	const minified = document.getElementById("minifiedJSON");
    const minifiedValue = minified.value;
	var outputJSON = minifiedValue == 'yes' ? JSON.stringify(contentData) : JSON.stringify(contentData, null, 2);
	$('#outputJSON').val(outputJSON);	
}

function checkSaveFeature(){
	$('#saveStatus').html("");
	$('#savePassword').val("");

	var saveFeatureUnlock = document.getElementById("saveFeatureUnlock");
	if (window.getComputedStyle(saveFeatureUnlock).display === "none") {
		$.ajax({
			url: "save.php",
			type: "HEAD",
			success: function() {
				$('#saveFeatureLock').hide();
				$('#saveFeatureUnlock').show(); 
			},
			error: function() {
			
			}
		});
	}
}

function saveJSON(){
	var pass = $('#savePassword').val().trim();
    if (!pass) {
        $('#saveStatus').html("Please enter password");
        return;
    }
	
	const minified = document.getElementById("minified");
    const minifiedValue = minified.value;
	var jsonStr = minifiedValue == 'yes' ? JSON.stringify(contentData) : JSON.stringify(contentData, null, 2);

	$.ajax({
        type: "POST",
        url: "save.php",
        data: { password: pass, data: jsonStr }
    }).done(function(o) {
        let data;
        try {
            data = JSON.parse(o);
        } catch(e) {
			$('#saveStatus').html("Error: invalid server response!");
            return;
        }

        if (data.status === true) {
            $('#saveStatus').html("File saved successfully!");
            $('#savePassword').val("");
        } else {
            var errorMsg = data.error || "Wrong password, file cannot save!";
			$('#saveStatus').html(errorMsg);
        }
    });
}

/*!
 * 
 * TOGGLE GAME PLAY - This is the function that runs to toggle game play
 * 
 */
function toggleGamePlay(con){
	if(con){
		toggleGameStatus('Game start:');
		editContainer.visible = false;
		stopGame();
		startGame();
	}else{
		editContainer.visible = true;
		stopGame();
		loadLevelData();
	}
}

function toggleGameStatus(text){
	$('#gameStatus').html(text);
}