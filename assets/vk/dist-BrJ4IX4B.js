// node_modules/@vkontakte/vk-bridge/dist/284.js
function e() {
	try {
		if ("u" > typeof localStorage && localStorage.getItem("vk-bridge-log") === "1" || "u" > typeof location && (new URLSearchParams(location.hash.replace(/^#/, "")).get("vk_log") === "1" || new URLSearchParams(location.search).get("vk_log") === "1")) return !0;
	} catch {}
	return !1;
}
function t(e) {
	if (e && typeof e == "object" && "request_id" in e) return e.request_id ?? void 0;
}
function n(e) {
	let n = [], r = (e, t) => {
		n.push({
			id: 0,
			dir: "out",
			method: String(e ?? ""),
			data: t,
			ts: Date.now(),
			requestId: t?.request_id
		});
	}, i = (e) => {
		let r = e?.detail?.data;
		n.push({
			id: 0,
			dir: "in",
			method: String(e?.detail?.type ?? ""),
			data: r,
			ts: Date.now(),
			requestId: t(r)
		});
	};
	return e.__setOnSend?.(r), e.subscribe(i), {
		pending: n,
		incomingListener: i,
		onSend: r
	};
}
function r(e, t) {
	e.__setOnSend?.(void 0), e.unsubscribe?.(t.incomingListener);
}
// node_modules/@vkontakte/vk-bridge/dist/index.js
function i() {
	return {
		current: 0,
		next() {
			return ++this.current;
		}
	};
}
function a(e) {
	let t = i(), n = {};
	return {
		add(r, i) {
			let a = i ?? `${t.next()}_${e}`;
			return n[a] = r, a;
		},
		resolve(e, t, r) {
			let i = n[e];
			i && (r(t) ? i.resolve(t) : i.reject(t), n[e] = null);
		}
	};
}
function o(e, t, n, r) {
	let i = a(n);
	return t((e) => {
		if (e.detail?.data && typeof e.detail.data == "object" && "request_id" in e.detail.data) {
			let { request_id: t, ...n } = e.detail.data;
			t && i.resolve(t, n, (e) => !("error_type" in e));
		}
	}), function(t, n = {}) {
		return new Promise((a, o) => {
			let s = i.add({
				resolve: a,
				reject: o
			}, n.request_id), c = {
				...n,
				request_id: s
			};
			r?.(t, c), e(t, c);
		});
	};
}
function s() {
	return Math.random().toString(36).substring(2, 5);
}
var c = "u" > typeof window, l = !!(c && window.AndroidBridge), u = !!(c && window.webkit?.messageHandlers?.VKWebAppClose), d = !!(c && window.ReactNativeWebView && typeof window.ReactNativeWebView.postMessage == "function"), f = c && !l && !u, p = f && /(^\?|&)vk_platform=mobile_web(&|$)/.test(location.search), m = f && !p, h = f ? "message" : "VKWebAppEvent", g = [
	"VKWebAppInit",
	"VKWebAppGetCommunityAuthToken",
	"VKWebAppAddToCommunity",
	"VKWebAppAddToHomeScreenInfo",
	"VKWebAppClose",
	"VKWebAppCopyText",
	"VKWebAppCreateHash",
	"VKWebAppGetUserInfo",
	"VKWebAppSetLocation",
	"VKWebAppSendToClient",
	"VKWebAppGetClientVersion",
	"VKWebAppGetPhoneNumber",
	"VKWebAppGetEmail",
	"VKWebAppGetGroupInfo",
	"VKWebAppGetGeodata",
	"VKWebAppGetCommunityToken",
	"VKWebAppGetConfig",
	"VKWebAppGetLaunchParams",
	"VKWebAppSetTitle",
	"VKWebAppGetAuthToken",
	"VKWebAppCallAPIMethod",
	"VKWebAppJoinGroup",
	"VKWebAppLeaveGroup",
	"VKWebAppAllowMessagesFromGroup",
	"VKWebAppDenyNotifications",
	"VKWebAppAllowNotifications",
	"VKWebAppOpenPayForm",
	"VKWebAppOpenApp",
	"VKWebAppShare",
	"VKWebAppShowWallPostBox",
	"VKWebAppScroll",
	"VKWebAppShowOrderBox",
	"VKWebAppShowLeaderBoardBox",
	"VKWebAppShowInviteBox",
	"VKWebAppShowRequestBox",
	"VKWebAppAddToFavorites",
	"VKWebAppShowStoryBox",
	"VKWebAppStorageGet",
	"VKWebAppStorageGetKeys",
	"VKWebAppStorageSet",
	"VKWebAppFlashGetInfo",
	"VKWebAppSubscribeStoryApp",
	"VKWebAppOpenWallPost",
	"VKWebAppCheckAllowedScopes",
	"VKWebAppCheckBannerAd",
	"VKWebAppHideBannerAd",
	"VKWebAppShowBannerAd",
	"VKWebAppCheckNativeAds",
	"VKWebAppShowNativeAds",
	"VKWebAppRetargetingPixel",
	"VKWebAppConversionHit",
	"VKWebAppShowSubscriptionBox",
	"VKWebAppCheckSurvey",
	"VKWebAppShowSurvey",
	"VKWebAppScrollTop",
	"VKWebAppScrollTopStart",
	"VKWebAppScrollTopStop",
	"VKWebAppShowSlidesSheet",
	"VKWebAppTranslate",
	"VKWebAppRecommend",
	"VKWebAppAddToProfile",
	"VKWebAppGetFriends",
	...m ? [
		"VKWebAppResizeWindow",
		"VKWebAppAddToMenu",
		"VKWebAppShowInstallPushBox",
		"VKWebAppShowCommunityWidgetPreviewBox",
		"VKWebAppCallStart",
		"VKWebAppCallJoin",
		"VKWebAppCallGetStatus"
	] : ["VKWebAppShowImages"]
], _, v = c ? window.AndroidBridge : void 0, y = u ? window.webkit.messageHandlers : void 0, b = f ? parent : void 0;
function x(e) {
	let t, n = [], r = s();
	function i(n, r) {
		v?.[n] ? v[n](JSON.stringify(r)) : y?.[n] && typeof y[n].postMessage == "function" ? y[n].postMessage?.(r) : d ? window.ReactNativeWebView.postMessage(JSON.stringify({
			handler: n,
			params: r
		})) : b && typeof b.postMessage == "function" && b.postMessage({
			handler: n,
			params: r,
			type: "vk-connect",
			webFrameId: t,
			connectVersion: e
		}, "*");
	}
	function a(e) {
		n.push(e);
	}
	function c(e) {
		let t = n.indexOf(e);
		t > -1 && n.splice(t, 1);
	}
	function p(e) {
		return l ? !!(v && typeof v[e] == "function") : u ? !!(y?.[e] && typeof y[e].postMessage == "function") : f ? g.includes(e) : !1;
	}
	function m(e) {
		return console.warn("bridge.supports method is deprecated. Use bridge.supportsAsync instead."), p(e);
	}
	function x() {
		return u || l;
	}
	function S() {
		return f && window.parent !== window;
	}
	function C() {
		return x() || S();
	}
	function w() {
		return !C();
	}
	function T(e) {
		if (u || l) return [...n].map((t) => t.call(null, e));
		let r = e?.data;
		if (!f || !r) return;
		if (d && typeof r == "string") try {
			r = JSON.parse(r);
		} catch {}
		let { type: i, data: a, frameId: o } = r;
		i && (i === "VKWebAppSettings" ? t = o : [...n].map((e) => e({ detail: {
			type: i,
			data: a
		} })));
	}
	d && /(android)/i.test(navigator.userAgent) ? document.addEventListener(h, T) : "u" > typeof window && "addEventListener" in window && window.addEventListener(h, T);
	let E, D = o(i, a, r, (e, t) => {
		E?.(e, t);
	});
	async function O(e) {
		if (l || u) return p(e);
		if (_) return _.has(e);
		try {
			let e = await D("SetSupportedHandlers");
			_ = new Set(e.supportedHandlers);
		} catch {
			_ = /* @__PURE__ */ new Set(["VKWebAppInit"]);
		}
		return _.has(e);
	}
	return a((e) => {
		e.detail && e.detail.type === "SetSupportedHandlers" && (_ = new Set(e.detail.data.supportedHandlers));
	}), {
		send: D,
		sendPromise: D,
		subscribe: a,
		unsubscribe: c,
		supports: m,
		supportsAsync: O,
		isWebView: x,
		isIframe: S,
		isEmbedded: C,
		isStandalone: w,
		__setOnSend(e) {
			E = e;
		}
	};
}
var S = { rE: "3.1.0" };
function C(t, i = () => import("./218-DL2GIx4o.js").then((e) => e.logger_namespaceObject)) {
	if (!e() || "u" < typeof window) return;
	let a = n(t);
	i().then((e) => e.attachLogger(t, a)).catch(() => {
		r(t, a);
	});
}
var w = x(S.rE);
C(w);
export { w as default, e as n, r, n as t };
