////////////////////////////////////////////////////////////
// MOBILE
////////////////////////////////////////////////////////////
var resizeTimer;

/*!
 * 
 * START MOBILE CHECK - This is the function that runs for mobile event
 * 
 */
function checkMobileEvent(){
	if(!isDesktop){
		$( window ).off('orientationchange').on( "orientationchange", function( event ) {
			$('#canvasHolder').hide();
			$('#rotateHolder').hide();
			
			clearTimeout(resizeTimer);
			resizeTimer = setTimeout(function(){
				refreshDPR();
				checkMobileOrientation();
			}, 80);

			setTimeout(function(){
				refreshDPR();
				checkMobileOrientation();
			}, 250);

			setTimeout(function(){
				refreshDPR();
				checkMobileOrientation();
				$('#canvasHolder').show();
			}, 500);
		});

		$(window).off('resize.mobilefix').on('resize.mobilefix', function () {
			clearTimeout(resizeTimer);
			resizeTimer = setTimeout(function(){
				refreshDPR();
				checkMobileOrientation();
			}, 80);
		});

		checkMobileOrientation();
	}
}

/*!
 * 
 * INITIAL MOBILE SHARP START - repeat working orientation flow on first load
 * 
 */
function runInitialMobileSharpStart(){
	$('#canvasHolder').hide();
	$('#rotateHolder').hide();

	refreshDPR();
	checkMobileOrientation();

	clearTimeout(resizeTimer);
	resizeTimer = setTimeout(function(){
		refreshDPR();
		checkMobileOrientation();
	}, 80);

	setTimeout(function(){
		refreshDPR();
		checkMobileOrientation();
	}, 250);

	setTimeout(function(){
		refreshDPR();
		checkMobileOrientation();
		$('#canvasHolder').show();
	}, 500);
}

/*!
 * 
 * MOBILE ORIENTATION CHECK - This is the function that runs to check mobile orientation
 * 
 */
function checkMobileOrientation() {
	var isLandscape=false;
	if(window.innerWidth>window.innerHeight){
		isLandscape=true;
	}
	
	if($.editor.enable){
		viewport.isLandscape = edit.isLandscape;
	}else{
		viewport.isLandscape = isLandscape;	
	}
	
	changeViewport(viewport.isLandscape);
	resizeGameFunc();
}

/*!
 * 
 * TOGGLE ROTATE MESSAGE - This is the function that runs to display/hide rotate instruction
 * 
 */
function toggleRotate(con){
	if(con){
		$('#rotateHolder').fadeIn();
	}else{
		$('#rotateHolder').fadeOut();		
	}
	resizeGameFunc();
}