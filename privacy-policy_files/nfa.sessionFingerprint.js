(function(window, document) {
	"use strict";

	var COOKIE_NAME = "NFA_BROWSER_FP";
	var FIELD_NAME = "browserFingerprint";
	var HEADER_NAME = "X-Browser-Fingerprint";
	var cachedValue = "";

	function normalize(value) {
		return String(value || "").replace(/[|=;\r\n]/g, "_").substring(0, 120);
	}

	function getBrowserFamily() {
		var ua = navigator.userAgent || "";
		if (ua.indexOf("Edg/") > -1 || ua.indexOf("Edge/") > -1) {
			return "edge";
		}
		if (ua.indexOf("OPR/") > -1 || ua.indexOf("Opera") > -1) {
			return "opera";
		}
		if (ua.indexOf("Chrome/") > -1 || ua.indexOf("CriOS/") > -1) {
			return "chrome";
		}
		if (ua.indexOf("Firefox/") > -1 || ua.indexOf("FxiOS/") > -1) {
			return "firefox";
		}
		if (ua.indexOf("Safari/") > -1) {
			return "safari";
		}
		if (ua.indexOf("Trident/") > -1 || ua.indexOf("MSIE") > -1) {
			return "ie";
		}
		return "etc";
	}

	function getScreenBucket() {
		var screenObj = window.screen || {};
		var width = Number(screenObj.width || 0);
		var height = Number(screenObj.height || 0);
		var max = Math.max(width, height);
		var min = Math.min(width, height);
		var colorDepth = Number(screenObj.colorDepth || 0);

		if (max >= 3000) {
			return "xl-" + min + "-" + colorDepth;
		}
		if (max >= 1900) {
			return "lg-" + min + "-" + colorDepth;
		}
		if (max >= 1200) {
			return "md-" + min + "-" + colorDepth;
		}
		return "sm-" + min + "-" + colorDepth;
	}

	function getTouchSupport() {
		var touchPoints = navigator.maxTouchPoints || navigator.msMaxTouchPoints || 0;
		return (("ontouchstart" in window) || touchPoints > 0) ? "Y" : "N";
	}

	function getRenderBucket() {
		var canvas;
		var context;
		var data;
		var hash = 0;
		var i;

		try {
			canvas = document.createElement("canvas");
			canvas.width = 120;
			canvas.height = 24;
			context = canvas.getContext("2d");
			if (!context) {
				return "none";
			}
			context.textBaseline = "top";
			context.font = "14px Arial";
			context.fillStyle = "#f60";
			context.fillRect(0, 0, 120, 24);
			context.fillStyle = "#069";
			context.fillText("nfa-session", 2, 4);
			data = canvas.toDataURL();

			for (i = 0; i < data.length; i++) {
				hash = ((hash << 5) - hash) + data.charCodeAt(i);
				hash = hash & hash;
			}
			return String(Math.abs(hash % 100000));
		} catch (e) {
			return "blocked";
		}
	}

	function buildFingerprint() {
		var parts = [];
		parts.push("browser=" + normalize(getBrowserFamily()));
		parts.push("platform=" + normalize(navigator.platform || ""));
		parts.push("screen=" + normalize(getScreenBucket()));
		parts.push("touch=" + normalize(getTouchSupport()));
		parts.push("render=" + normalize(getRenderBucket()));
		return parts.join("|");
	}

	function writeCookie(value) {
		var cookie = COOKIE_NAME + "=" + encodeURIComponent(value) + "; path=/; SameSite=Lax";
		if (window.location.protocol === "https:") {
			cookie += "; Secure";
		}
		document.cookie = cookie;
	}

	function ensureField(form, value) {
		var inputs = form.getElementsByTagName("input");
		var field = null;
		var i;

		for (i = 0; i < inputs.length; i++) {
			if (inputs[i].name === FIELD_NAME) {
				field = inputs[i];
				break;
			}
		}
		if (!field) {
			field = document.createElement("input");
			field.type = "hidden";
			field.name = FIELD_NAME;
			form.appendChild(field);
		}
		field.value = value;
	}

	function isLoginForm(form) {
		var action = form.getAttribute("action") || "";
		return action.indexOf("/exeLogin.do") > -1
			|| action.indexOf("/exeLoginPopup.do") > -1
			|| action.indexOf("/exeLoginGpkiInsert.do") > -1;
	}

	function applyToLoginForms(value) {
		var forms = document.getElementsByTagName("form");
		var i;

		for (i = 0; i < forms.length; i++) {
			if (isLoginForm(forms[i])) {
				ensureField(forms[i], value);
			}
		}
	}

	function refresh() {
		var value = buildFingerprint();
		cachedValue = value;
		writeCookie(value);
		applyToLoginForms(value);
		return value;
	}

	function getCurrentValue() {
		if (!cachedValue) {
			cachedValue = buildFingerprint();
			writeCookie(cachedValue);
		}
		return cachedValue;
	}

	function bindSubmitRefresh() {
		var forms = document.getElementsByTagName("form");
		var i;

		for (i = 0; i < forms.length; i++) {
			if (isLoginForm(forms[i]) && forms[i].addEventListener) {
				forms[i].addEventListener("submit", refresh, false);
			}
		}
	}

	function isSameOrigin(url) {
		var link;
		var value = String(url || "");

		if (!value || (value.indexOf("//") !== 0 && value.indexOf("http://") !== 0 && value.indexOf("https://") !== 0)) {
			return true;
		}
		link = document.createElement("a");
		link.href = value;
		return link.protocol === window.location.protocol && link.host === window.location.host;
	}

	function bindAjaxHeader() {
		var originalOpen;
		var originalSend;

		if (!window.XMLHttpRequest || !window.XMLHttpRequest.prototype) {
			return;
		}
		if (window.XMLHttpRequest.prototype._nfaSessionFingerprintBound) {
			return;
		}
		originalOpen = window.XMLHttpRequest.prototype.open;
		originalSend = window.XMLHttpRequest.prototype.send;
		if (!originalOpen || !originalSend) {
			return;
		}
		window.XMLHttpRequest.prototype._nfaSessionFingerprintBound = true;

		window.XMLHttpRequest.prototype.open = function(method, url) {
			this._nfaSessionFingerprintSameOrigin = isSameOrigin(url);
			return originalOpen.apply(this, arguments);
		};
		window.XMLHttpRequest.prototype.send = function() {
			if (this._nfaSessionFingerprintSameOrigin && this.setRequestHeader) {
				try {
					this.setRequestHeader(HEADER_NAME, getCurrentValue());
				} catch (e) {
					// Some legacy XHR states reject extra headers; cookie fallback remains available.
				}
			}
			return originalSend.apply(this, arguments);
		};
	}

	function init() {
		refresh();
		bindSubmitRefresh();
		bindAjaxHeader();
	}

	if (document.readyState === "loading") {
		if (document.addEventListener) {
			document.addEventListener("DOMContentLoaded", init, false);
		} else {
			window.attachEvent("onload", init);
		}
	} else {
		init();
	}

	window.NfaSessionFingerprint = {
		cookieName: COOKIE_NAME,
		fieldName: FIELD_NAME,
		refresh: refresh,
		value: getCurrentValue
	};
})(window, document);
