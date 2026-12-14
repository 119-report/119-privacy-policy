(function () {
    'use strict';

    var desktop = document.getElementById('nfa-site-menu');
    var mobile = document.getElementById('mobile-nav');
    var backdrop = document.getElementById('nfa-menu-backdrop');
    var opener = document.querySelector('.nfa-menu-open');
    var closer = document.getElementById('close-nav');
    var groupButton = null;

    if (!desktop || !mobile || !opener) { return; }

    // 고정 헤더의 위치와 쌓임 순서에 영향을 받지 않도록 바깥으로 옮긴다.
    document.body.appendChild(mobile);
    document.body.appendChild(backdrop);

    function each(root, selector, callback) {
        Array.prototype.forEach.call(root.querySelectorAll(selector), callback);
    }

    function expanded(button, value) {
        button.setAttribute('aria-expanded', String(value));
        if (value) { button.classList.add('active'); }
        else { button.classList.remove('active'); }
    }

    function panel(button) {
        return document.getElementById(button.getAttribute('aria-controls'));
    }

    function closeDesktop(restoreFocus) {
        if (!groupButton) { return; }
        panel(groupButton).classList.remove('is-open');
        expanded(groupButton, false);
        backdrop.classList.remove('active');
        document.body.classList.remove('is-gnb-web');
        if (restoreFocus) { groupButton.focus(); }
        groupButton = null;
    }

    function setSectionActive(trigger, active) {
        trigger.classList.toggle('active', active);
        trigger.nextElementSibling.classList.toggle('active', active);
        if (trigger.hasAttribute('aria-expanded')) {
            trigger.setAttribute('aria-expanded', String(active));
        }
    }

    function selectSection(trigger) {
        var list = panel(groupButton).querySelector('.gnb-main-list');
        var active = list.querySelector('.gnb-sub-trigger.active');
        if (active) {
            setSectionActive(active, false);
        }
        setSectionActive(trigger, true);
        fitPanel(list);
    }

    function fitPanel(list) {
        var section = list.querySelector('.gnb-sub-list.active');
        list.style.minHeight = '';
        if (section) { list.style.minHeight = section.scrollHeight + 'px'; }
    }

    each(desktop, 'button.gnb-main-trigger', function (button) {
        button.addEventListener('click', function () {
            var wasOpen = groupButton === button;
            var first;
            closeDesktop(false);
            if (wasOpen) { return; }
            groupButton = button;
            expanded(button, true);
            panel(button).classList.add('is-open');
            backdrop.classList.add('active');
            document.body.classList.add('is-gnb-web');
            first = panel(button).querySelector('.gnb-sub-trigger.active') || panel(button).querySelector('.gnb-sub-trigger');
            if (first && first.nextElementSibling) { selectSection(first); }
        });
    });
    each(desktop, 'button.gnb-sub-trigger', function (button) {
        button.addEventListener('click', function () { selectSection(button); });
    });
    backdrop.addEventListener('click', function () { closeDesktop(true); });
    function closeOutside(event) {
        if (!desktop.contains(event.target)) { closeDesktop(false); }
    }
    document.addEventListener('focusin', closeOutside);
    document.addEventListener('click', closeOutside);

    function closeMobile(restoreFocus) {
        mobile.classList.remove('is-open');
        mobile.classList.remove('is-backdrop');
        mobile.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('is-gnb-mobile');
        expanded(opener, false);
        if (restoreFocus) { opener.focus(); }
    }

    opener.addEventListener('click', function () {
        closeDesktop(false);
        mobile.classList.add('is-open');
        mobile.classList.add('is-backdrop');
        mobile.setAttribute('aria-hidden', 'false');
        document.body.classList.add('is-gnb-mobile');
        expanded(opener, true);
        closer.focus();
    });
    closer.addEventListener('click', function () { closeMobile(true); });
    mobile.addEventListener('click', function (event) {
        if (event.target === mobile) { closeMobile(true); }
    });
    each(mobile, '.has-depth3', function (button) {
        button.addEventListener('click', function () {
            var open = panel(button).classList.toggle('is-open');
            expanded(button, open);
        });
    });
    each(mobile, '.menu-wrap .gnb-main-trigger', function (link, index) {
        if (index === 0) { link.classList.add('active'); }
        link.addEventListener('click', function (event) {
            var section = document.getElementById(link.hash.substring(1));
            event.preventDefault();
            mobile.querySelector('.menu-wrap .active').classList.remove('active');
            link.classList.add('active');
            section.querySelector('.sub-title a').focus();
            section.scrollIntoView(true);
        });
    });
    mobile.querySelector('.nfa-menu-search').addEventListener('submit', function (event) {
        var input = this.elements.searchTerm;
        input.value = input.value.trim();
        if (input.value.length < 2) {
            event.preventDefault();
            window.alert('검색어를 두 글자 이상 입력해주세요.');
            input.focus();
        }
    });

    document.addEventListener('keydown', function (event) {
        var controls;
        var first;
        var last;
        if (!mobile.classList.contains('is-open')) {
            if (event.keyCode === 27) { closeDesktop(true); }
            return;
        }
        if (event.keyCode === 27) { closeMobile(true); return; }
        if (event.keyCode !== 9) { return; }
        controls = Array.prototype.filter.call(mobile.querySelectorAll('a[href], button, select, input'), function (element) {
            return element.offsetWidth > 0 && window.getComputedStyle(element).visibility !== 'hidden';
        });
        first = controls[0];
        last = controls[controls.length - 1];
        if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
        }
    });
    window.addEventListener('resize', function () {
        if (desktop.offsetWidth && mobile.classList.contains('is-open')) {
            closeMobile(false);
            desktop.querySelector('button, a').focus();
        } else if (!desktop.offsetWidth && groupButton) {
            closeDesktop(false);
            opener.focus();
        } else if (groupButton) {
            fitPanel(panel(groupButton).querySelector('.gnb-main-list'));
        }
    });
}());
