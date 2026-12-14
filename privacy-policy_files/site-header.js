(function () {
    'use strict';

    var header = document.getElementById('krds-header');
    var dialog = document.getElementById('nfa-site-search-dialog');
    var opener = document.getElementById('nfa-header-search-open');
    // 헤더와 모바일 전체메뉴의 화면크기·언어 선택을 함께 처리한다. 모바일 메뉴는 body로 옮겨지므로 문서 전체에서 찾는다.
    var sizes = {sm: 56.25, md: 62.5, lg: 68.75, xlg: 75, xxlg: 81.25};
    var currentDrop = null;

    if (!header || !dialog) { return; }

    function closeDrop(restoreFocus) {
        if (!currentDrop) { return; }
        currentDrop.setAttribute('aria-expanded', 'false');
        if (restoreFocus) { currentDrop.focus(); }
        currentDrop = null;
    }

    Array.prototype.forEach.call(document.querySelectorAll('#krds-header .drop-btn, #mobile-nav .drop-btn'), function (button) {
        button.setAttribute('aria-expanded', 'false');
        button.addEventListener('click', function () {
            var open = currentDrop !== button;
            closeDrop(false);
            if (open) {
                currentDrop = button;
                button.setAttribute('aria-expanded', 'true');
            }
        });
    });
    function closeOutside(event) {
        if (currentDrop && !currentDrop.parentNode.contains(event.target)) { closeDrop(false); }
    }
    document.addEventListener('click', closeOutside);
    document.addEventListener('focusin', closeOutside);
    document.addEventListener('keydown', function (event) {
        if (event.keyCode === 27) { closeDrop(true); }
    });

    function setScale(size) {
        document.documentElement.style.fontSize = sizes[size] + '%';
        Array.prototype.forEach.call(document.querySelectorAll('#krds-header .drop-list [data-nfa-scale], #mobile-nav .drop-list [data-nfa-scale]'), function (item) {
            var selected = item.getAttribute('data-nfa-scale') === size;
            item.classList.toggle('active', selected);
            item.setAttribute('aria-pressed', String(selected));
            item.querySelector('.sr-only').textContent = selected ? '선택됨' : '';
        });
    }
    Array.prototype.forEach.call(document.querySelectorAll('#krds-header [data-nfa-scale], #mobile-nav [data-nfa-scale]'), function (item) {
        item.addEventListener('click', function () {
            setScale(item.getAttribute('data-nfa-scale'));
            closeDrop(true);
        });
    });

    function validateSearch(event) {
        var input = this.elements.searchTerm;
        input.value = input.value.trim();
        if (input.value.length < 2) {
            event.preventDefault();
            window.alert('검색어를 두 글자 이상 입력해주세요.');
            input.focus();
        }
    }
    header.querySelector('.nfa-site-search').addEventListener('submit', validateSearch);
    dialog.querySelector('form').addEventListener('submit', validateSearch);

    function restoreSearchFocus() {
        document.body.classList.remove('nfa-search-open');
        if (opener.offsetWidth) { opener.focus(); }
        else { header.querySelector('.nfa-site-search input[type="search"]').focus(); }
    }
    function closeSearch() {
        if (!dialog.hasAttribute('open')) { return; }
        if (typeof dialog.close === 'function') { dialog.close(); }
        else {
            dialog.removeAttribute('open');
            restoreSearchFocus();
        }
    }
    opener.addEventListener('click', function () {
        closeDrop(false);
        if (typeof dialog.showModal === 'function') { dialog.showModal(); }
        else { dialog.setAttribute('open', ''); }
        document.body.classList.add('nfa-search-open');
        dialog.querySelector('input[type="search"]').focus();
    });
    dialog.querySelector('.nfa-search-close').addEventListener('click', closeSearch);
    dialog.addEventListener('close', restoreSearchFocus);
    dialog.addEventListener('keydown', function (event) {
        if (event.keyCode === 27) {
            event.preventDefault();
            closeSearch();
        } else if (event.keyCode === 9 && typeof dialog.showModal !== 'function') {
            var first = dialog.querySelector('input[type="search"]');
            var last = dialog.querySelector('.nfa-search-close');
            if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
            else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
        }
    });
    window.addEventListener('resize', function () {
        if (!opener.offsetWidth) { closeSearch(); }
        else { closeDrop(false); }
    });
}());
