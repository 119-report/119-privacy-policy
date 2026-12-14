$(function(){
	var delay = 300;
	var timer = null;
	resizeHandler();

	$(window).resize(function(){
		clearTimeout(timer);
		timer = setTimeout(resizeHandler,delay);
	});

	// matchHeight
	$('.top-menu > li').each(function(){
		$(this).find('.depth2 > li').matchHeight({
			byRow:true
		});
	});
});

function resizeHandler() {
	var width = $(window).innerWidth();

	if(width < 1025) {
		removeEvent();
		mobileNav();
	}else{
		removeEvent();
		pcNav();
	}
}

function removeEvent() {
	$('#gnb li,#gnb a,button.btn-menu,#gnb button,#gnb div,.lnb.depth4 .on > a').off('mouseover mouseout mouseleave focus blur click');
}

function pcNav(){
	$('#gnb').removeClass('mobile');
	if($('#gnb').hasClass('open')){
		$('#gnb').removeClass('open');
		$('#gnb div,#gnb ul.#gnb a').removeClass('open');
		$('button.btn-menu').removeClass('open');
	}
	if($('button.btn-menu-close').length){
		$('button.btn-menu-close').remove();
	}
	$('.gnb-container > ul > li ').removeClass('__over');
	var navWrap = $('.gnb-container');
	var nav = navWrap.find('> ul > li');
	var navA = nav.find('a');
	var navDiv = $('.topmenu > li > .menu-div');
	var navbg = $('.nav-bg');
	var depth3Open = $('.depth3 > li');

	nav.on('mouseover focus', function(e) {
		var menuDivHeight = $(this).children('.menu-div').outerHeight();
		// $(this).addClass('__over').siblings('li').removeClass('__over');
		$(this).addClass('__over').removeClass('__active').siblings('li').removeClass('__over').addClass('__active');
		if ($(this).children('.menu-div').length){
			navbg.css({'height':menuDivHeight});
		}
	}).on('mouseleave', function(e) {
		// nav.removeClass('__over');
		nav.removeClass('__over').removeClass('__active');
		depth3Open.removeClass('__open');
		navbg.css({'height':0});
	});
	navDiv.on('mouseover focus', function(e) {
		nav.removeClass('__over');
		$(this).parent().addClass('__over');
	});
	navWrap.on('mouseleave',function(e) {
		nav.removeClass('__over');
		navbg.css({'height':0});
	});
	$('.gnb-container > ul > li > a').on('focus', function(e) {
		var menuDivHeight = $(this).next('.menu-div').outerHeight();
		$(this).parent('li').addClass('__over').siblings('li').removeClass('__over');
		if ($(this).next('.menu-div').length){
			navbg.css({'height':menuDivHeight});
		}
	});
	$('*').not(navA).on('focus',function() {
		nav.removeClass('__over');
		navbg.css({'height':0});
	});

	// Add class to the 3 depth menu
	$('.top-menu > li > div > ul > li > div > ul > li > a').each(function(){
		if ($(this).closest('li').find('ul').length) {
			$(this).addClass('hasChild');
		}
	});

	//3depth menu click
	$('.gnb-container .depth3 .hasChild').on('click', function(e) {
		e.preventDefault;
		$(this).parent('li').toggleClass('__open').siblings('li').removeClass('__open');
		
		var menuDivHeight = $(this).parents('.menu-div').parents('.menu-div').outerHeight();
		//  var menuNext = $(this).next('.menu-div').outerHeight();
		//  console.log(menuNext);
		// console.log(menuDivHeight);
		if ($(this).parents('.menu-div').length){
			navbg.css({'height':menuDivHeight});
		}
		// if($(this).parent('li').hasClass('__open').length){
		// 	$(this).next('.menu-div').css({'max-height':500});
		// }
	});

	

}

function mobileNav(){
	var $gnb = $('#gnb'),
		$gnbWrap = $('.gnb-wrap'),
		$gnbCon = $('.gnb-container'),
		$body = $('body');
	$gnb.addClass('mobile');
	$('.btn-menu').on('click', function(e){
		e.preventDefault();
		$(this).toggleClass('open');
		$gnb.toggleClass('open');
		$body.toggleClass('menuopen');
		if(!$(this).hasClass('open')){
			$gnb.removeClass('open');
			$body.removeClass('menuopen');
			$('.top-menu > li > a').removeClass('open').next().removeClass('open');
			$('.top-menu > li > div > ul > li > a').removeClass('open').next().removeClass('open');
		}
	});

	// Add class to the 1 depth menu
	$('.top-menu > li > a').each(function(){
		if ($(this).closest('li').find('ul').length) {
			$(this).addClass('hasChild');
		}
	});

	// accordion menu : Mobile menu 1depth
	$('.top-menu > li > a').on('click', function(e) {
		e.preventDefault();
		if($(this).hasClass('open')){
			$(this).removeClass('open');
			$('.top-menu > li > div > ul > li > ul').removeClass('open');
		}else{
			$('.top-menu > li > a').removeClass('open');
			$(this).addClass('open');
		}
		if($(this).next().hasClass('open')){
			$(this).next().removeClass('open');
		}else{
			$('.top-menu > li > div').removeClass('open');
			$(this).next().addClass('open');
			$('.top-menu > li > div > ul > li > a').removeClass('open').next().removeClass('open');
		}
	});

	// Add class to the 2 depth menu
	$('.top-menu > li > div > ul > li > a').each(function(){
		if ($(this).closest('li').find('ul').length) {
			$(this).addClass('hasChild');
		}
	});

	// accordion menu : Mobile menu 2depth
	$('.top-menu > li > div > ul > li > a').on('click', function(e) {
		if ($(this).closest('li').find('ul').length) {
			e.preventDefault();
			if($(this).next().hasClass('open')){
				$(this).removeClass('open').next().removeClass('open');
			}else{
				$('.top-menu > li > div > ul > li > a').removeClass('open').next().removeClass('open');
				$(this).addClass('open').next().addClass('open');
			}
		}
	});

	// mobile lnb menu depth4
	$('.lnb.depth4 .on > a').on('click', function(e) {
		e.preventDefault();
		$(this).parents('ul').toggleClass('__open');
	});
}