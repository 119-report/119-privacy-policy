$(function() {
	// 본문 콘텐츠 소셜 공유
	var currentUrl = encodeURIComponent($(location).attr('href'));
	var title = encodeURIComponent($(document).attr('title'));
	var fb = "http://www.facebook.com/sharer/sharer.php?u=" + currentUrl + "&amp;t="+title;
	var tw = "http://twitter.com/intent/tweet?text=" + title + "&url=" + currentUrl;
	$('.sns a.fb').attr('href',fb);
	$('.sns a.tw').attr('href',tw);

	// btn sns share
	if($('.sidebar .util').length){
		$('.sidebar .util .sns h3').on('click', function(){
			$(this).parent('.sns').toggleClass('__open');
			$('.sns-content').animate({width:'toggle'});
			if($(this).parent('.sns').hasClass('__open')){
				$('.sns-content .ico-util.fb').focus();
			}else {
				$(this).focus();
			}
		});
	}

	// URL copy
	$(".btn-url-copy").click(function(){
		$(".btn-url-copy").attr('data-clipboard-text', document.location.href);
		var clipboard = new Clipboard('.btn-url-copy'); 
		clipboard.on('success',function(e){
			alert('주소가 복사되었습니다.');
			clipboard.destroy();
		});
	});

	// header select language
	if( $('.header-menu .select-box.lang').length){
		$('.select-box.lang .select-title').on('click', function(){
			$(this).parent().toggleClass('__open-select');
		});
	}

	//Select2 setting
//	if ($('.select').length) {
//		$('.select-custom > select').select2({
//			minimumResultsForSearch: Infinity,
//			dropdownAutoWidth : true,
//			width: 'auto'
//		});
//	}

	// btn-search
	if($('.header-menu .section-search').length){
		var searchOpen = $('.header-menu .section-search > h3');
		searchOpen.on('click', function(){
			$(this).toggleClass('open').next().addClass('open');
			if(!$(this).hasClass('open')){
				$(this).removeClass('open').next().removeClass('open');
			}
		});
	}

	// main section-job job-tabmenu
	if($('.section-job').length){
		var jobTabmenu = $('.section-job .job-tabmenu > li > a');
		var jobTabmenuContent = $('.section-job .jobitem-area .tabmenu-content');

		jobTabmenu.on('click',function(e){
			e.preventDefault();
			var tabActive = $(this).attr('href');

			$(this).attr('title','열림').parent('li').addClass('__on').siblings('li').removeClass('__on').children('a').attr('title','');
			jobTabmenuContent.children(tabActive).addClass('__on').siblings('li').removeClass('__on');
			
			return false;
		});
	}

		// main #footer .related-site
	if($('#footer .related-site').length){
		var linkBtn = $('.related-site .site-content > dl > dt > button'),
			linkClose = $('.related-site .site-content .link-list .btn-close');

		linkBtn.on('click',function(){
			/*$(this).closest('dl').siblings('dl').children('.link-list').removeClass('__open');
			$(this).parent('dt').siblings('.link-list').addClass('__open');*/

			var isOpen = $(this).parent('dt').siblings('.link-list').hasClass('__open');
			
			$('.link-list').removeClass('__open');
			if(!isOpen){
				$(this).parent('dt').siblings('.link-list').addClass('__open');
			}
		});
		linkClose.on('click',function(){
			$(this).parent('.link-list').removeClass('__open');
		});
	}
	
	// main #footer .related-site
	if($('#footer .related-site').length){
		var linkBtn = $('.related-site .site-content > dl > dt > button'),
			linkClose = $('.related-site .site-content .link-list2 .btn-close');

		linkBtn.on('click',function(){
			/*$(this).closest('dl').siblings('dl').children('.link-list2').removeClass('__open');
			$(this).parent('dt').siblings('.link-list2').addClass('__open');*/
			var isOpen = $(this).parent('dt').siblings('.link-list2').hasClass('__open');
			
			$('.link-list2').removeClass('__open');
			if(!isOpen){
				$(this).parent('dt').siblings('.link-list2').addClass('__open');
			}
		});
		linkClose.on('click',function(){
			$(this).parent('.link-list2').removeClass('__open');
		});
	}	


	// sub breadcrumb scrollbar
	if ($('.breadcrumb').length && $.fn && typeof $.fn.mCustomScrollbar === 'function') {
		$('.breadcrumb').mCustomScrollbar({
			axis:"x", // horizontal scrollbar
			theme:"dark-thin"
		});
	} else {
		// 플러그인 없으면 그냥 기본 스크롤로 대체(최소 피해)
		$('.breadcrumb').css({ overflowX: 'auto' });
	}

	// findmap
	if($('.findmap').length){
		var mapActive = $('.findmap .map-select a');
		var mapActivecontent = $('.findmap .map-content');

		mapActive.on('click', function(e){
			e.preventDefault();
			$(this).addClass('__active').siblings('a').removeClass('__active');
			var activeTab = $(this).attr('href');
			mapActivecontent.children(activeTab).addClass('__active').siblings('li').removeClass('__active');
			
			//hyc 2022.02.07 start : 카카오맥 세팅 로직 추가
			if(typeof initKakaoMap !== "undefined")
			if($("#activeTab1").data("kakaoMapInit") == false){
				$("#activeTab1").data("kakaoMapInit", true);
				initKakaoMap();
			}
			//hyc 2022.02.07 end : 카카오맥 세팅 로직 추가
		});
	}

	// scroll Up
	$('#scroll-btn .scroll-up').on('click',function(){
		$('html, body').stop().animate({
			scrollTop : '0'
		});
	});

	// matchHeight .fire-stations
	if($('.fire-stations .stations-area').length){
		$('.fire-stations .stations-area > li .stations-list > li').matchHeight({
			byRow:true
		});
	}

	// matchHeight .main .slider-visual
	if($('.main .slider-visual').length){
		$('.slider-visual .slides').matchHeight({
			byRow:true
		});
	}

	// matchHeight .sub .nfa-photonews
	if($('.sub .nfa-photonews').length){
		$('.nfa-photonews .gallery_wrap .item').matchHeight({
			byRow:true
		});
	}

       // section-catgorymenu
	if($('.section-categorymenu').length){
		var active_name = $('.section-categorymenu .inner > ul > li.active button').text();
		if(active_name != ''){
			$('.section-categorymenu .inner .btn-categorymenu-title').text(active_name);
		}
		$('.section-categorymenu .inner .btn-categorymenu-title').on('click', function(e) {
			e.preventDefault();
			$(this).parents('section').toggleClass('__open');
		});
	}

	// select-box custom
	$('.select-custom').each(function(){
		var before_name = $.trim($(this).find('option:selected').text());
		$(this).find('label').text(before_name);
	});

	// board-sortable
	var $brdSortable = $('.section-sortable-list .cont_top .btn_area'),
		$brdSortable_btn = $brdSortable.find('.btn_sortable');
	if($brdSortable.length){
		$brdSortable_btn.on('click',function(){
			$(this).addClass('active').siblings().removeClass('active');
		});
	}

});

// select-box custom
	function schange(id){
	var select_name = $('.select-custom #' + id).children('option:selected').text();
	$('.select-custom #' + id).siblings('label').text(select_name);
	//console.log(select_name);
}


//20210517 tab2 알림판 슬라이드 dada
	
	// hyc942 2022.02.07 start : Swiper is not defined 에러 예외처리
	/* var swiper2 = new Swiper('.outsidePpz-container', {
		slidesPerView: 1,
		spaceBetween: 0,
		centeredSlides: true,
		direction:'horizontal',
		loop: true,
		autoplay: {delay: 4500, disableOnInteraction: false,},
		speed:1000,
		navigation: {
		nextEl: '.outppz_next',
		prevEl: '.outppz_prev',
		},
	}); */
	/*
	var swiper2 = null;
	
	if(typeof Swiper !== "undefined"){
		swiper2 = new Swiper('.outsidePpz-container', {
			slidesPerView: 1,
			spaceBetween: 0,
			centeredSlides: true,
			direction:'horizontal',
			loop: true,
			autoplay: {delay: 4500, disableOnInteraction: false,},
			speed:1000,
			navigation: {
			nextEl: '.outppz_next',
			prevEl: '.outppz_prev',
			},
		});
	} */
	
	//swiper2 대체 jQuery 슬라이드 스크립트
	(function(){
		var $wrapper = $('.swiper-wrapper');
		var $slides = $wrapper.children('.swiper-slide');
		var total = $slides.length;
		var current = 0;
		var interval = null;
		var delay = 4500;
		var playing = true;

		function showSlide(idx) {
			$slides.removeClass('active').hide();
			$slides.eq(idx).addClass('active').show();
		}

		function nextSlide() {
			current = (current + 1) % total;
			showSlide(current);
		}

		function prevSlide() {
			current = (current - 1 + total) % total;
			showSlide(current);
		}

		function startAuto() {
			if(interval) clearInterval(interval);
			interval = setInterval(nextSlide, delay);
			playing = true;
			$('.outppz_play').hide();
			$('.outppz_stop').show();
		}

		function stopAuto() {
			if(interval) clearInterval(interval);
			playing = false;
			$('.outppz_play').show();
			$('.outppz_stop').hide();
		}

		// 초기화
		if(total > 0) {
			$slides.hide();
			showSlide(current);
			startAuto();
		}

		// 버튼 이벤트
		$('.outppz_prev button').on('click', function(){
			prevSlide();
			if(playing) { startAuto(); }
		});
		$('.outppz_next button').on('click', function(){
			nextSlide();
			if(playing) { startAuto(); }
		});
		$('.outppz_stop a').on('click', function(e){
			e.preventDefault();
			stopAuto();
		});
		$('.outppz_play a').on('click', function(e){
			e.preventDefault();
			startAuto();
		});
	})();
	
	// hyc942 2022.02.07 end : Swiper is not defined 에러 예외처리
	$('.outppz_control .outppz_play').click(function(e){
			swiper2.autoplay.start();

		$(".outppz_control .outppz_stop").css("display","inline-block");
		$(".outppz_control .outppz_play").css("display","none");
		});
		$(".outppz_control .outppz_stop").click(function(e){
		swiper2.autoplay.stop();

		$(".outppz_control .outppz_stop").css("display","none");
		$(".outppz_control .outppz_play").css("display","inline-block");
	});

  //20210521 tab1 알림판 슬라이드 dada
  jQuery('.full-slide').slick({
	fade: true,
	autoplay: true,
	dots: true,
	infinite: true,
	speed: 800,
	arrows: false,
	cssEase: 'linear',
  });
  // Full Slide JS END
  
  var zoomLevel = 10;
  
  function zoomScrin(zoomVal) {
      var $body = $( "body");
      if(zoomVal == 0) {
          zoomLevel = 10;
      }
      if (zoomVal == 'plus' && zoomLevel < 15){
          zoomLevel += 1;
      } else if (zoomVal == 'minus' && zoomLevel > 5) {
          zoomLevel -= 1;
      }
      if (zoomLevel > 4 && zoomLevel < 16) {
          var level = zoomLevel / 10;
          $body.css({ "zoom":level, "-moz-transform":"scale(" + level + ")" });
      }
  }
  
//모바일 화면 검색 fnc
const krdsFunc = {
    // 팝업 오픈/클로즈 처리
    popupEvent: function($id) {
        const $clickBtn = document.activeElement; // 팝업 트리거 버튼
        const $openTarget = document.querySelector($id); // 팝업 대상
        const $openTargetType = $openTarget.getAttribute('data-type'); // 팝업 타입 (full 여부)
        const $focusPopupWrap = document.querySelector($id); // 팝업 래퍼
        const $focusPopup = document.querySelector(`${$id} .popup`); // 팝업 내용 요소
        const $closeBtn = document.querySelector(`${$id} .popup-close`); // 팝업 닫기 버튼

        // 팝업 오픈 처리
        $openTarget.classList.remove("is-close");
        $openTarget.classList.add("is-open");
        document.body.classList.add("scroll-no"); // 스크롤 잠금
        
        // 팝업 타입에 따른 포커스 처리 (전체 화면 팝업과 일반 팝업 분기)
        if ($openTargetType == 'full') {
            $openTarget.setAttribute("tabindex", 0);
            $focusPopupWrap.focus();
        } else {
            $focusPopup.setAttribute("tabindex", 0);
            $focusPopup.focus();
        }

        /*// 팝업 닫기 버튼 클릭 이벤트 처리
        $closeBtn.addEventListener("click", function() {
            $openTarget.classList.remove("is-open");
            $openTarget.classList.add("is-close"); // 닫힘 애니메이션 적용
            $focusPopup.removeAttribute("tabindex");
            $clickBtn.focus(); // 원래 클릭했던 버튼으로 포커스 복귀
            
            // 닫힘 애니메이션이 끝난 후 정리
            setTimeout(function() {
                $openTarget.classList.remove("is-close");
                document.body.classList.remove("scroll-no"); // 스크롤 복구
            }, 600); // 600ms 후 애니메이션 종료
        });*/
        
     // 팝업 닫기 버튼 클릭 이벤트 처리
        $closeBtn.addEventListener("click", function() {
            $openTarget.classList.remove("is-open");
            $openTarget.classList.add("is-close"); // 닫힘 애니메이션 적용
            $focusPopup.removeAttribute("tabindex");
            $clickBtn.focus(); // 원래 클릭했던 버튼으로 포커스 복귀
            
            document.body.classList.remove("scroll-no"); // 스크롤 복구
        });

    }
};

/**
 * 네이버 로그인 팝업 창을 여는 함수
 */
function openNaverLoginPopup(returnUrl) {
    var popupWidth = 440;
    var popupHeight = 350;
    var left = (window.screen.width / 2) - (popupWidth / 2);
    var top = (window.screen.height / 2) - (popupHeight / 2);
    var url = '/socialLogin/naver/popupPage.jsp' + (returnUrl ? '?returnUrl=' + encodeURIComponent(returnUrl) : '');
    window.open(url, 'NaverLoginPopup', 'width=' + popupWidth + ',height=' + popupHeight + ',top=' + top + ',left=' + left + ',resizable=no,scrollbars=no,status=no');
}

/**
 * 네이버 로그인 폼을 제출하는 함수
 * 이 함수는 동적으로 로그인 폼을 생성하고, 현재 URL을 returnUrl로 추가하여 제출합니다.
 */
function submitNaverLoginForm(returnUrl) {
    // 폼이 이미 존재하는지 확인하여 중복 생성 방지
    var existingForm = document.getElementById('dynamicNaverLoginForm');
    if (!existingForm) {
        // 동적으로 폼 생성
        var form = document.createElement('form');
        form.method = 'post';
        form.action = '/socialLogin/naver/naverLogin.jsp';
		//form.action = '/socialLogin/naverLogin.do';
        form.id = 'dynamicNaverLoginForm';

        // returnUrl 파라미터 처리
        var returnUrlValue = returnUrl || (window.location.pathname + window.location.search);
        var returnUrlInput = document.createElement('input');
        returnUrlInput.type = 'hidden';
        returnUrlInput.name = 'returnUrl';
        returnUrlInput.value = returnUrlValue;
        // 폼에 returnUrl 입력 필드를 추가합니다.
        form.appendChild(returnUrlInput);

        // 생성된 폼을 문서의 body에 추가
        document.body.appendChild(form);
    }

    // 폼 제출
    var formToSubmit = document.getElementById('dynamicNaverLoginForm');
    if (formToSubmit) {
        formToSubmit.submit();
    } else {
        alert('폼을 생성할 수 없습니다.');
    }
}