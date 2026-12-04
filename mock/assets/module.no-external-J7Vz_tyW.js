// ../xmas-handoff-v4/node_modules/posthog-js/dist/module.no-external.js
var e = {
	DEBUG: !1,
	LIB_VERSION: "1.457.1",
	LIB_NAME: "web",
	JS_SDK_VERSION: "0.15.2"
}, t = e, n = "u" > typeof window ? window : void 0, r = "u" > typeof globalThis ? globalThis : n, i = r?.navigator, a = r?.document, o = r?.location, s = r?.fetch, c = r?.XMLHttpRequest && "withCredentials" in new r.XMLHttpRequest() ? r.XMLHttpRequest : void 0, l = r?.AbortController, u = r?.CompressionStream, d = i?.userAgent, f = typeof globalThis < "u" ? globalThis : n;
f && typeof self > "u" && (f.self = f), f && typeof File > "u" && (f.File = function() {});
var p = n ?? {}, m = (e) => e?.config.require_subresource_integrity ? e.__loadExternalDependency : p.__PosthogExtensions__?.loadExternalDependency, h = "$early_access_features", g = "$active_feature_flags", _ = "$feature_flag_details", v = "$feature_flag_errors", y = "$feature_flag_evaluated_at", b = "$feature_flag_request_id", x = "$minimal_flag_called_events", S = "$enabled_feature_flags", C = "$stored_group_properties", w = "$stored_person_properties", T = "$flag_call_reported", E = "$flag_call_reported_session_id", D = "$feature_flag_payloads", O = "$override_feature_flags", k = "$override_feature_flag_payloads", ee = "visibilitychange", te = "$web_vitals_enabled_server_side", ne = "$web_vitals_allowed_metrics", re = "$autocapture_disabled_server_side", ie = "$exception_capture_enabled_server_side", ae = function(e) {
	return e.AnonymousId = "anonymous_id", e.DistinctId = "distinct_id", e.Props = "props", e.EnablePersonProcessing = "enable_person_processing", e.PersonMode = "person_mode", e.FeatureFlagDetails = "feature_flag_details", e.FeatureFlags = "feature_flags", e.FeatureFlagPayloads = "feature_flag_payloads", e.BootstrapFeatureFlagDetails = "bootstrap_feature_flag_details", e.BootstrapFeatureFlags = "bootstrap_feature_flags", e.BootstrapFeatureFlagPayloads = "bootstrap_feature_flag_payloads", e.OverrideFeatureFlags = "override_feature_flags", e.Queue = "queue", e.AiQueue = "ai_queue", e.AiCaptureQueue = "ai_capture_queue", e.LogsQueue = "logs_queue", e.OptedOut = "opted_out", e.SessionId = "session_id", e.SessionStartTimestamp = "session_start_timestamp", e.SessionLastTimestamp = "session_timestamp", e.PersonProperties = "person_properties", e.GroupProperties = "group_properties", e.InstalledAppBuild = "installed_app_build", e.InstalledAppVersion = "installed_app_version", e.SessionReplay = "session_replay", e.PushRegistered = "push_registered", e.SessionReplayEventTriggerActivatedSession = "session_replay_event_trigger_activated_session", e.SessionReplayTriggerGroupsActivation = "session_replay_trigger_groups_activation", e.SurveyLastSeenDate = "survey_last_seen_date", e.SurveysInProgress = "surveys_in_progress", e.SurveysSeen = "surveys_seen", e.Surveys = "surveys", e.RemoteConfig = "remote_config", e.FlagsEndpointWasHit = "flags_endpoint_was_hit", e.DeviceId = "device_id", e;
}({}), oe = function(e) {
	return e.GZipJS = "gzip-js", e.Base64 = "base64", e;
}({}), se = [
	"$snapshot",
	"$pageview",
	"$pageleave",
	"$set",
	"survey dismissed",
	"survey sent",
	"survey shown",
	"$identify",
	"$groupidentify",
	"$create_alias",
	"$$client_ingestion_warning",
	"$web_experiment_applied",
	"$feature_enrollment_update",
	"$feature_flag_called"
], ce = ["token"];
function A(e, t) {
	return e.indexOf(t) !== -1;
}
var j = function(e) {
	return e.trim();
}, le = function(e) {
	return e.replace(/^\$/, "");
};
function ue(e) {
	let t = [];
	return JSON.stringify(e, function(e, n) {
		if (typeof n == "bigint") return n.toString();
		if (typeof n != "function" && typeof n != "symbol") {
			if (n instanceof Error) return {
				name: n.name,
				message: n.message,
				stack: n.stack
			};
			if (n && typeof n == "object") {
				for (; t.length > 0 && t[t.length - 1] !== this;) t.pop();
				if (t.includes(n)) return "[Circular]";
				t.push(n);
			}
			return n;
		}
	}) ?? "null";
}
var de = Object.prototype, fe = de.hasOwnProperty, pe = de.toString, M = Array.isArray || function(e) {
	return pe.call(e) === "[object Array]";
}, N = (e) => typeof e == "function", P = (e) => e === Object(e) && !M(e), me = (e) => {
	if (P(e)) {
		for (let t in e) if (fe.call(e, t)) return !1;
		return !0;
	}
	return !1;
}, F = (e) => e === void 0, I = (e) => pe.call(e) == "[object String]", L = (e) => I(e) && e.trim().length === 0, R = (e) => e === null, z = (e) => F(e) || R(e), B = (e) => pe.call(e) == "[object Number]" && e == e, he = (e) => B(e) && e > 0, V = (e) => pe.call(e) === "[object Boolean]", ge = (e) => A(se, e), _e = (e) => A(ce, e);
function ve(e) {
	return typeof e != "object" || !e;
}
function ye(e, t) {
	return {}.toString.call(e) === `[object ${t}]`;
}
function be(e) {
	switch ({}.toString.call(e)) {
		case "[object Error]":
		case "[object Exception]":
		case "[object DOMException]":
		case "[object DOMError]":
		case "[object WebAssembly.Exception]": return !0;
		default: return Se(e, Error);
	}
}
function xe(e) {
	return "u" > typeof Event && Se(e, Event);
}
function Se(e, t) {
	try {
		return e instanceof t;
	} catch {
		return !1;
	}
}
var Ce = [
	!0,
	"true",
	1,
	"1",
	"yes"
], we = (e) => A(Ce, e), Te = [
	!1,
	"false",
	0,
	"0",
	"no"
];
function Ee(e, t, n, r, i, a, o) {
	try {
		var s = e[a](o), c = s.value;
	} catch (e) {
		n(e);
		return;
	}
	s.done ? t(c) : Promise.resolve(c).then(r, i);
}
function H(e) {
	return function() {
		var t = this, n = arguments;
		return new Promise(function(r, i) {
			var a = e.apply(t, n);
			function o(e) {
				Ee(a, r, i, o, s, "next", e);
			}
			function s(e) {
				Ee(a, r, i, o, s, "throw", e);
			}
			o(void 0);
		});
	};
}
var De = /* @__PURE__ */ "amazonbot,amazonproductbot,app.hypefactors.com,applebot,archive.org_bot,awariobot,backlinksextendedbot,baiduspider,bingbot,bingpreview,chrome-lighthouse,dataforseobot,deepscan,duckduckbot,facebookexternal,facebookcatalog,http://yandex.com/bots,hubspot,ia_archiver,leikibot,linkedinbot,meta-externalagent,mj12bot,msnbot,nessus,petalbot,pinterestbot,prerender,rogerbot,screaming frog,sebot-wa,sitebulb,slackbot,slurp,trendictionbot,turnitin,twitterbot,vercel-screenshot,vercelbot,yahoo! slurp,yandexbot,zoombot,bot.htm,bot.php,(bot;,bot/,crawler,ahrefsbot,ahrefssiteaudit,semrushbot,siteauditbot,splitsignalbot,gptbot,oai-searchbot,chatgpt-user,perplexitybot,better uptime bot,sentryuptimebot,uptimerobot,headlesschrome,lightpanda,cypress,google-hoteladsverifier,adsbot-google,apis-google,duplexweb-google,feedfetcher-google,google favicon,google web preview,google-read-aloud,googlebot,googleother,google-cloudvertexbot,googleweblight,mediapartners-google,storebot-google,google-inspectiontool,bytespider".split(","), Oe = /* @__PURE__ */ new Map(), ke = function(e, t = []) {
	if (!e) return !1;
	let n = function(e, t) {
		let n = "";
		for (let e = 0; t.length > e; e++) {
			let r = t[e];
			n += r.length + ":" + r;
		}
		return e.length + ":" + e + "|" + t.length + ":" + n;
	}(e, t), r = Oe.get(n);
	if (r !== void 0) return r;
	let i = e.toLowerCase(), a = De.concat(t).some((e) => i.indexOf(e.toLowerCase()) !== -1);
	return 256 > Oe.size || Oe.clear(), Oe.set(n, a), a;
};
function Ae(e, t, n, r, i) {
	return t > n && (r.warn("min cannot be greater than max."), t = n), B(e) ? e > n ? (r.warn(" cannot be  greater than max: " + n + ". Using max value instead."), n) : t > e ? (r.warn(" cannot be less than min: " + t + ". Using min value instead."), t) : e : (r.warn(" must be a number. using max or fallback. max: " + n + ", fallback: " + i), Ae(i ?? n, t, n, r));
}
var je = class {
	constructor(e) {
		this._buckets = {}, this._onBucketRateLimited = e._onBucketRateLimited, this._bucketSize = Ae(e.bucketSize, 0, 100, e._logger), this._refillRate = Ae(e.refillRate, 0, this._bucketSize, e._logger), this._refillInterval = Ae(e.refillInterval, 0, 864e5, e._logger);
	}
	_applyRefill(e, t) {
		let n = Math.floor((t - e.lastAccess) / this._refillInterval);
		n > 0 && (e.tokens = Math.min(e.tokens + n * this._refillRate, this._bucketSize), e.lastAccess += n * this._refillInterval);
	}
	consumeRateLimit(e) {
		var t;
		let n = Date.now(), r = String(e), i = this._buckets[r];
		return i ? this._applyRefill(i, n) : (i = {
			tokens: this._bucketSize,
			lastAccess: n
		}, this._buckets[r] = i), i.tokens === 0 || (i.tokens--, i.tokens === 0 && ((t = this._onBucketRateLimited) == null || t.call(this, e)), i.tokens === 0);
	}
	stop() {
		this._buckets = {};
	}
}, Me = "Mobile", Ne = "Android", Pe = "Tablet", Fe = "Android Tablet", Ie = "iPad", Le = "Apple Watch", Re = "Safari", ze = "BlackBerry", Be = "Samsung Internet", Ve = "Chrome", He = "Chrome iOS", Ue = "Internet Explorer", We = "Internet Explorer Mobile", Ge = "Opera", Ke = "Microsoft Edge", qe = "Firefox", Je = "Firefox iOS", Ye = "Nintendo", Xe = "PlayStation", Ze = "Xbox", Qe = "Android Mobile", $e = "Mobile Safari", et = "Windows", tt = "Windows Phone", nt = "Nokia", rt = "Ouya", it = "Generic tablet", at = "Konqueror", ot = "Oculus Browser", st = "Vivaldi", ct = "Yandex", lt = "Whale", ut = "DuckDuckGo", dt = "Pale Moon", ft = "Waterfox", pt = "Brave", mt = "Claude", ht = "Codex", gt = "ChatGPT", _t = "Google Search App", vt = /* @__PURE__ */ RegExp("Version/(\\d+(\\.\\d+)?)"), yt = /* @__PURE__ */ RegExp("(Claude|Codex|ChatGPT)\\/(\\d+(\\.\\d+)?)"), bt = new RegExp(Ze, "i"), xt = /* @__PURE__ */ RegExp("PlayStation \\w+", "i"), St = /* @__PURE__ */ RegExp("Nintendo \\w+", "i"), Ct = /* @__PURE__ */ RegExp("BlackBerry|PlayBook|BB10", "i"), wt = {
	"NT3.51": "NT 3.11",
	"NT4.0": "NT 4.0",
	"5.0": "2000",
	5.1: "XP",
	5.2: "XP",
	"6.0": "Vista",
	6.1: "7",
	6.2: "8",
	6.3: "8.1",
	6.4: "10",
	"10.0": "10"
}, Tt = function(e, t, n, r) {
	return t ||= "", function(e) {
		return e?.brave ? pt : null;
	}(n) || (r?.detectGoogleSearchApp && A(e, "GSA/") ? _t : A(e, " OPR/") && A(e, "Mini") ? "Opera Mini" : A(e, " OPR/") ? Ge : Ct.test(e) ? ze : A(e, "IEMobile") || A(e, "WPDesktop") ? We : A(e, "OculusBrowser") ? ot : A(e, "SamsungBrowser") ? Be : A(e, "Edge") || A(e, "Edg/") ? Ke : A(e, "Vivaldi/") ? st : A(e, "YaBrowser/") ? ct : A(e, "Whale/") ? lt : A(e, "DuckDuckGo/") || A(e, "Ddg/") ? ut : A(e, "Claude/") ? mt : A(e, "Codex/") ? ht : A(e, "ChatGPT/") ? gt : A(e, "FBIOS") ? "Facebook Mobile" : A(e, "UCWEB") || A(e, "UCBrowser") ? "UC Browser" : A(e, "CriOS") ? He : A(e, "CrMo") || A(e, Ve) ? Ve : A(e, Ne) && A(e, Re) ? Qe : A(e, "FxiOS") ? Je : A(e.toLowerCase(), at.toLowerCase()) ? at : A(e, "Brave/") ? pt : ((e, t) => t && A(t, "Apple") || function(e) {
		return A(e, Re) && !A(e, Ve) && !A(e, Ne);
	}(e))(e, t) ? A(e, Me) ? $e : Re : A(e, "PaleMoon/") ? dt : A(e, "Waterfox/") ? ft : A(e, qe) ? qe : A(e, "MSIE") || A(e, "Trident/") ? Ue : A(e, "Gecko") ? qe : "");
}, Et = {
	[We]: [/* @__PURE__ */ RegExp("rv:(\\d+(\\.\\d+)?)")],
	[Ke]: [/* @__PURE__ */ RegExp("Edge?\\/(\\d+(\\.\\d+)?)")],
	[Ve]: [/* @__PURE__ */ RegExp("(Chrome|CrMo)\\/(\\d+(\\.\\d+)?)")],
	[He]: [/* @__PURE__ */ RegExp("CriOS\\/(\\d+(\\.\\d+)?)")],
	"UC Browser": [/* @__PURE__ */ RegExp("(UCBrowser|UCWEB)\\/(\\d+(\\.\\d+)?)")],
	[Re]: [vt],
	[$e]: [vt],
	[Ge]: [/* @__PURE__ */ RegExp("(Opera|OPR)\\/(\\d+(\\.\\d+)?)")],
	[qe]: [/* @__PURE__ */ RegExp("Firefox\\/(\\d+(\\.\\d+)?)")],
	[Je]: [/* @__PURE__ */ RegExp("FxiOS\\/(\\d+(\\.\\d+)?)")],
	[at]: [/* @__PURE__ */ RegExp("Konqueror[:/]?(\\d+(\\.\\d+)?)", "i")],
	[ze]: [/* @__PURE__ */ RegExp("BlackBerry (\\d+(\\.\\d+)?)"), vt],
	[Qe]: [/* @__PURE__ */ RegExp("android\\s(\\d+(\\.\\d+)?)", "i")],
	[Be]: [/* @__PURE__ */ RegExp("SamsungBrowser\\/(\\d+(\\.\\d+)?)")],
	[ot]: [/* @__PURE__ */ RegExp("OculusBrowser\\/(\\d+(\\.\\d+)?)")],
	[st]: [/* @__PURE__ */ RegExp("Vivaldi\\/(\\d+(\\.\\d+)?)")],
	[ct]: [/* @__PURE__ */ RegExp("YaBrowser\\/(\\d+(\\.\\d+)?)")],
	[lt]: [/* @__PURE__ */ RegExp("Whale\\/(\\d+(\\.\\d+)?)")],
	[pt]: [/* @__PURE__ */ RegExp("Brave\\/(\\d+(\\.\\d+)?)")],
	[mt]: [yt],
	[ht]: [yt],
	[gt]: [yt],
	[ut]: [/* @__PURE__ */ RegExp("(DuckDuckGo|Ddg)\\/(\\d+(\\.\\d+)?)")],
	[dt]: [/* @__PURE__ */ RegExp("PaleMoon\\/(\\d+(\\.\\d+)?)")],
	[ft]: [/* @__PURE__ */ RegExp("Waterfox\\/(\\d+(\\.\\d+)?)")],
	[_t]: [/* @__PURE__ */ RegExp("GSA\\/(\\d+(\\.\\d+)?)")],
	[Ue]: [/* @__PURE__ */ RegExp("(rv:|MSIE )(\\d+(\\.\\d+)?)")],
	Mozilla: [/* @__PURE__ */ RegExp("rv:(\\d+(\\.\\d+)?)")]
}, Dt = function(e, t, n, r) {
	let i = Et[Tt(e, t, n, r)];
	if (F(i)) return null;
	for (let t = 0; i.length > t; t++) {
		let n = e.match(i[t]);
		if (n) return parseFloat(n[n.length - 2]);
	}
	return null;
}, Ot = [
	[/* @__PURE__ */ RegExp("Xbox; Xbox (.*?)[);]", "i"), (e) => [Ze, e && e[1] || ""]],
	[new RegExp(Ye, "i"), [Ye, ""]],
	[new RegExp(Xe, "i"), [Xe, ""]],
	[Ct, [ze, ""]],
	[new RegExp(et, "i"), (e, t) => {
		if (/Phone/.test(t) || /WPDesktop/.test(t)) return [tt, ""];
		if (new RegExp(Me).test(t) && !/IEMobile\b/.test(t)) return ["Windows Mobile", ""];
		let n = /Windows NT ([0-9.]+)/i.exec(t);
		if (n && n[1]) {
			let e = wt[n[1]] || "";
			return /arm/i.test(t) && (e = "RT"), [et, e];
		}
		return [et, ""];
	}],
	[/((iPhone|iPad|iPod).*?OS (\d+)_(\d+)_?(\d+)?|iPhone)/, (e) => e && e[3] ? ["iOS", [
		e[3],
		e[4],
		e[5] || "0"
	].join(".")] : ["iOS", ""]],
	[/(watch.*\/(\d+\.\d+\.\d+)|watch os,(\d+\.\d+),)/i, (e) => {
		let t = "";
		return e && e.length >= 3 && (t = F(e[2]) ? e[3] : e[2]), ["watchOS", t];
	}],
	[/* @__PURE__ */ RegExp("(Android (\\d+)\\.(\\d+)\\.?(\\d+)?|Android)", "i"), (e) => e && e[2] ? [Ne, [
		e[2],
		e[3],
		e[4] || "0"
	].join(".")] : [Ne, ""]],
	[/Mac OS X (\d+)[_.](\d+)[_.]?(\d+)?/i, (e) => {
		let t = ["Mac OS X", ""];
		return e && e[1] && (t[1] = [
			e[1],
			e[2],
			e[3] || "0"
		].join(".")), t;
	}],
	[/Mac/i, ["Mac OS X", ""]],
	[/CrOS/, ["Chrome OS", ""]],
	[/Linux|debian/i, ["Linux", ""]]
], kt = function(e) {
	for (let t = 0; Ot.length > t; t++) {
		let [n, r] = Ot[t], i = n.exec(e), a = i && (N(r) ? r(i, e) : r);
		if (a) return a;
	}
	return ["", ""];
}, At = function(e) {
	return St.test(e) ? Ye : xt.test(e) ? Xe : bt.test(e) ? Ze : new RegExp(rt, "i").test(e) ? rt : (/* @__PURE__ */ RegExp("(Windows Phone|WPDesktop)", "i")).test(e) ? tt : /iPad/.test(e) ? Ie : /iPod/.test(e) ? "iPod Touch" : /iPhone/.test(e) ? "iPhone" : /(watch)(?: ?os[,/]|\d,\d\/)[\d.]+/i.test(e) ? Le : Ct.test(e) ? ze : /(kobo)\s(ereader|touch)/i.test(e) ? "Kobo" : new RegExp(nt, "i").test(e) ? nt : /(kf[a-z]{2}wi|aeo[c-r]{2})( bui|\))/i.test(e) || /(kf[a-z]+)( bui|\)).+silk\//i.test(e) ? "Kindle Fire" : /(Android|ZTE)/i.test(e) ? new RegExp(Me).test(e) && !/(9138B|TB782B|Nexus [97]|pixel c|HUAWEISHT|BTV|noble nook|smart ultra 6)/i.test(e) || /pixel[\daxl ]{1,6}/i.test(e) && !/pixel c/i.test(e) || /(huaweimed-al00|tah-|APA|SM-G92|i980|zte|U304AA)/i.test(e) || /lmy47v/i.test(e) && !/QTAQZ3/i.test(e) ? Ne : Fe : (/* @__PURE__ */ RegExp("(pda|Mobile)", "i")).test(e) ? "Generic mobile" : new RegExp(Pe, "i").test(e) && !(/* @__PURE__ */ RegExp("Tablet pc", "i")).test(e) ? it : "";
}, jt = function(e, t) {
	let n = At(e);
	return n === Ie || n === Fe || n === "Kobo" || n === "Kindle Fire" || n === it ? Pe : n === Ye || n === Ze || n === Xe || n === rt ? "Console" : n === Le ? "Wearable" : n ? Me : t?.userAgentDataPlatform === "Android" && (t?.maxTouchPoints ?? 0) > 0 ? 600 > Math.min((r = t?.screenWidth) ?? 0, (i = t?.screenHeight) ?? 0) / ((a = t?.devicePixelRatio) ?? 1) ? Me : Pe : "Desktop";
	var r, i, a;
}, Mt = /\bFBAV\/(\d+(?:\.\d+)*)/i, Nt = [
	[/\bInstagram(?:[ /](\d+(?:\.\d+)*))?\b/i, "Instagram"],
	[/\bBarcelona[ /](\d+(?:\.\d+)*)?/i, "Threads"],
	[
		/\b(?:MessengerForiOS|(?:FBAN|FB_IAB)\/Orca-Android)\b/i,
		"Messenger",
		Mt
	],
	[
		/\bFBAN\/EMA\b/i,
		"Facebook Lite",
		Mt
	],
	[
		/\b(?:FBIOS|(?:FBAN|FB_IAB)\/(?:FB4A|FBIOS))\b/i,
		"Facebook",
		Mt
	],
	[/\bLinkedInApp(?:\]?\/(\d+(?:\.\d+)*))?\b/i, "LinkedIn"],
	[/\bTwitter(?:Android| for (?:iPhone|iPad|Android))(?:\/(\d+(?:\.\d+)*))?\b/i, "Twitter"],
	[
		/\b(?:musical_ly|trill)(?:[_/](\d+\.\d+(?:\.\d+)*))?(?=\b|_)/i,
		"TikTok",
		/\bapp_version\/(\d+(?:\.\d+)*)/i
	],
	[/\b(?:MicroMessenger|WeChat)\/(\d+(?:\.\d+)*)?/i, "WeChat"],
	[/\bLine\/(\d+(?:\.\d+)*)?/i, "Line"],
	[/\bGSA\/(\d+(?:\.\d+)*)?/i, "Google"],
	[/\[Pinterest\/(?:iOS|Android)\b|\bPinterest(?: for (?:Android(?: Tablet)?|iOS))?\/(\d+(?:\.\d+)*)/i, "Pinterest"],
	[/\b(?:WA4A|WAiOS)\/(\d+(?:\.\d+)*)?/i, "WhatsApp"],
	[/\bSnapchat[ /](\d+(?:\.\d+)*)?/i, "Snapchat"],
	[/\bBing(?:Web|Sapphire)\/(\d+(?:\.\d+)*)?/i, "Bing"],
	[
		/\bNAVER\(inapp; search;/i,
		"Naver",
		/\bNAVER\(inapp; search;[^;)]*; (\d+(?:\.\d+)*)/i
	],
	[/\bKAKAOTALK[ /](\d+\.\d+(?:\.\d+)*)?/i, "KakaoTalk"]
], Pt = "[Truncated]", Ft = "[Unserializable]";
function It(e) {
	let t = "";
	for (let n = 0; e.length > n; n++) {
		let r = e.charCodeAt(n);
		if (55296 > r || r > 56319) t += 56320 > r || r > 57343 ? e[n] : "�";
		else {
			let r = e.charCodeAt(n + 1);
			56320 > r || r > 57343 ? t += "�" : (t += e[n] + e[n + 1], n++);
		}
	}
	return t;
}
function Lt(e, t) {
	if (!t) return e;
	let n = [];
	try {
		n = Object.keys(t);
	} catch {
		n = [];
	}
	for (let r of n) {
		let n;
		try {
			n = t[r];
		} catch {
			n = Ft;
		}
		Object.defineProperty(e, r, {
			value: n,
			enumerable: !0,
			writable: !0,
			configurable: !0
		});
	}
	return e;
}
var Rt = 3e5, zt = class {
	record(e) {
		if (e.kind === "too-large") return;
		if (e.kind !== "retry-later") return void this.reset();
		if (!e.retryAfterMs) return;
		let t = this.isOpen(), n = Date.now(), r = Math.min(e.retryAfterMs, Rt);
		if (!t) return this._installedAt = n, void (this._until = n + r);
		this._until = Math.max(this._until, Math.min(n + r, this._installedAt + Rt));
	}
	remainingMs() {
		let e = Date.now();
		if (this._installedAt - 5e3 > e) return this.reset(), 0;
		let t = Math.min(Rt, Math.max(0, this._until - e));
		return t === 0 && this.reset(), t;
	}
	isOpen() {
		return this.remainingMs() > 0;
	}
	reset() {
		this._until = 0, this._installedAt = 0;
	}
	constructor() {
		this._until = 0, this._installedAt = 0;
	}
}, Bt = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
function Vt(e, t) {
	return typeof (n = e) == "string" && Bt.test(n) ? e : t();
	var n;
}
function Ht(e, t) {
	let n = Error(t);
	try {
		Object.defineProperty(n, "name", {
			value: e,
			writable: !0,
			enumerable: !0,
			configurable: !0
		});
	} catch {}
	return n;
}
function Ut(e) {
	return e && e.split("#")[0];
}
function Wt(e, t) {
	let n = setTimeout(e, t);
	return n != null && n.unref && n?.unref(), n;
}
function Gt(e, t, n) {
	return Kt.apply(this, arguments);
}
function Kt() {
	return (Kt = H(function* (e, t, n) {
		let r;
		try {
			return yield Promise.race([e, new Promise((e, i) => {
				r = Wt(() => {
					try {
						n?.(), e();
					} catch (e) {
						i(e);
					}
				}, t);
			})]);
		} finally {
			clearTimeout(r);
		}
	})).apply(this, arguments);
}
function qt(e) {
	return qt = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
		return typeof e;
	} : function(e) {
		return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
	}, qt(e);
}
function Jt(e, t, n) {
	return (t = function(e) {
		var t = function(e) {
			if (qt(e) != "object" || !e) return e;
			var t = e[Symbol.toPrimitive];
			if (t !== void 0) {
				var n = t.call(e, "string");
				if (qt(n) != "object") return n;
				throw TypeError("@@toPrimitive must return a primitive value.");
			}
			return String(e);
		}(e);
		return qt(t) == "symbol" ? t : t + "";
	}(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function Yt(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function U(e) {
	for (var t = 1; arguments.length > t; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? Yt(Object(n), !0).forEach(function(t) {
			Jt(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Yt(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function Xt(e, t) {
	let n = `$survey_${t}/${e.id}`;
	return e.current_iteration && e.current_iteration > 0 && (n = `$survey_${t}/${e.id}/${e.current_iteration}`), n;
}
function Zt(e) {
	var t;
	return !!((t = e.conditions) != null && (t = t.events) != null && (t = t.values) != null && t.length);
}
var Qt = (e, t) => {
	let n = e[t];
	if (n === "*") return {
		length: 1,
		min: 0,
		max: 1 / 0
	};
	if (n === "+") return {
		length: 1,
		min: 1,
		max: 1 / 0
	};
	if (n === "?") return {
		length: 1,
		min: 0,
		max: 1
	};
	if (n !== "{") return null;
	let r = /^\{(\d+)(,(\d*))?\}/.exec(e.slice(t));
	if (!r) return null;
	let i = Number(r[1]), a = r[2] ? r[3] === "" ? 1 / 0 : Number(r[3]) : i;
	return {
		length: r[0].length,
		min: i,
		max: a
	};
}, $t = (e) => ({
	atoms: [],
	variable: !1,
	complex: !1,
	flags: e
}), en = /^\(\?([ims]*)(?:-([ims]*))?:/, tn = (e, t, n) => ["i", "s"].filter((r) => 0 > n.indexOf(r) && (e + t).indexOf(r) >= 0).join(""), nn = {
	n: "\n",
	r: "\r",
	t: "	",
	f: "\f",
	v: "\v"
}, rn = (e, t) => t ? [e, e.toUpperCase()] : [e], an = (e) => {
	if (e.complex) return !1;
	let t = e.flags.indexOf("i") >= 0, n = ((e, t) => {
		let n = {
			delimiterPositions: Object.create(null),
			optionalLiterals: Object.create(null),
			literalsBySpelling: Object.create(null),
			nonLiteralSources: [],
			variableTermsBefore: [],
			variableTerms: 0
		}, r = Object.create(null);
		return e.atoms.forEach((e, i) => {
			var a;
			n.variableTermsBefore.push(n.variableTerms), e.max > e.min && n.variableTerms++;
			let o = e.literal;
			o === void 0 ? e.zeroWidth || r[e.source] || (r[e.source] = !0, n.nonLiteralSources.push(e.source)) : (((e) => e.literal !== void 0 && e.min === e.max && e.min > 0)(e) ? ((a = n.delimiterPositions)[o] || (a[o] = [])).push(i) : n.optionalLiterals[o] = !0, rn(o, t).forEach((e) => {
				let t = n.literalsBySpelling[e];
				n.literalsBySpelling[e] = t === void 0 || t === o ? o : null;
			}));
		}), n;
	})(e, t), r = Object.keys(n.delimiterPositions);
	if (r.length === 0 || n.nonLiteralSources.length * r.length > 1e4) return !1;
	let i = (a = e.flags, n.nonLiteralSources.map((e) => {
		try {
			return RegExp(`^(?:${e})$`, a);
		} catch {
			return /[^]/;
		}
	}));
	var a;
	return r.some((e) => ((e, t, n, r) => !t.optionalLiterals[e] && rn(e, n).every((n) => t.literalsBySpelling[n] === e) && !r.some((t) => t.test(e)))(e, n, t, i) && ((e, t) => {
		let n = t.variableTermsBefore;
		for (let r = 0; e.length > r; r++) if ((e.length > r + 1 ? n[e[r + 1]] : t.variableTerms + n[e[0]]) - n[e[r]] > 1) return !1;
		return !0;
	})(n.delimiterPositions[e], n));
}, on = "invalid", sn = "unsafe", cn = /* @__PURE__ */ new Map(), ln = /* @__PURE__ */ new Set(), un = (e) => {
	if (typeof e != "string") return on;
	let t = cn.get(e);
	if (t !== void 0) return t;
	let n;
	try {
		n = new RegExp(e);
	} catch {
		n = on;
	}
	return n !== on && ((e) => {
		let t = [$t("")], n, r, i = !1;
		for (let a = 0; e.length > a; a++) {
			let o = e[a], s = n, c = r, l = i && o === "?";
			n = void 0, r = void 0, i = !1;
			let u = t[t.length - 1];
			if (l) continue;
			let d = s || c ? Qt(e, a) : null;
			if (d) {
				if (s && d.max > 1 && s.variable && !an(s)) return !0;
				c && (c.min *= d.min, c.max *= d.max), u.variable ||= d.max > d.min, a += d.length - 1, i = !0;
				continue;
			}
			let f;
			if (o === "\\") {
				let t = e[a + 1] ?? "";
				a++, /[uxckpP0-9]/.test(t) ? (u.complex = !0, f = {
					source: "[^]",
					min: 1,
					max: 1
				}) : f = t === "b" || t === "B" ? {
					source: "",
					zeroWidth: !0,
					min: 1,
					max: 1
				} : /[dDwWsS]/.test(t) ? {
					source: `\\${t}`,
					min: 1,
					max: 1
				} : {
					source: `\\${t}`,
					literal: nn[t] ?? t,
					min: 1,
					max: 1
				};
			} else if (o === "[") {
				let t = a;
				for (a++; e.length > a && e[a] !== "]"; a++) e[a] === "\\" && a++;
				f = {
					source: e.slice(t, a + 1),
					min: 1,
					max: 1
				};
			} else if (o === "(") {
				let n = $t(u.flags);
				if (e[a + 1] === "?") {
					let t = e.slice(a), r = /^\(\?(?::|=|!|<=|<!|<[^>]*>)/.exec(t), i = r ? null : en.exec(t);
					r ? (a += r[0].length - 1, n.complex = /^\(\?<?[=!]/.test(r[0])) : i ? (a += i[0].length - 1, n.complex = !0, n.flags = tn(u.flags, i[1], i[2] ?? "")) : (a++, n.complex = !0);
				}
				t.push(n);
			} else if (o === ")") {
				if (t.length > 1) {
					let e = t.pop(), r = t[t.length - 1];
					r.variable ||= e.variable, r.complex = !0, n = e;
				}
			} else o === "|" ? u.complex = !0 : f = o === "^" || o === "$" ? {
				source: "",
				zeroWidth: !0,
				min: 1,
				max: 1
			} : o === "." ? {
				source: ".",
				min: 1,
				max: 1
			} : {
				source: o,
				literal: o,
				min: 1,
				max: 1
			};
			f && (u.atoms.push(f), r = f);
		}
		return !1;
	})(e) && (n = sn, !ln.has(e) && 100 > ln.size && (ln.add(e), ((e) => {
		try {
			let t = "u" > typeof console ? console.warn : void 0;
			for (; typeof t == "function" && "__rrweb_original__" in t;) t = t.__rrweb_original__;
			typeof t == "function" && t.call(console, "[PostHog]", `Ignoring regex "${e}": a repeated group containing repetition can stall matching, so filters using it never match.`);
		} catch {}
	})(e))), 100 > cn.size || cn.clear(), cn.set(e, n), n;
}, dn = (e) => un(e) === sn, fn = (e, t) => {
	let n = un(t);
	if (n === on || n === sn) return !1;
	try {
		return n.test(e);
	} catch {
		return !1;
	}
}, pn = (e) => e.toLowerCase(), mn = {
	exact: (e, t) => t.some((t) => e.some((e) => t === e)),
	is_not: (e, t) => t.every((t) => e.every((e) => t !== e)),
	regex: (e, t) => t.some((t) => e.some((e) => fn(t, e))),
	not_regex: (e, t) => !e.some(dn) && t.every((t) => e.every((e) => !fn(t, e))),
	icontains: (e, t) => t.map(pn).some((t) => e.map(pn).some((e) => t.includes(e))),
	not_icontains: (e, t) => t.map(pn).every((t) => e.map(pn).every((e) => !t.includes(e))),
	gt: (e, t) => t.some((t) => {
		let n = parseFloat(t);
		return !isNaN(n) && e.some((e) => n > parseFloat(e));
	}),
	lt: (e, t) => t.some((t) => {
		let n = parseFloat(t);
		return !isNaN(n) && e.some((e) => n < parseFloat(e));
	})
};
function hn(e, t) {
	return !e || Object.entries(e).every(([e, n]) => {
		let r = t?.[e];
		if (r == null) return !1;
		let i = mn[n.operator];
		return !!i && i(n.values.map(String), [String(r)]);
	});
}
var gn, _n, vn, yn;
function bn(e) {
	let t = globalThis._posthogChunkIds, n = globalThis._debugIds;
	if (!t && !n) return;
	let r = t ? Object.keys(t) : [], i = n ? Object.keys(n) : [];
	if (yn && xn(t, r, _n) && xn(n, i, vn)) return yn;
	_n = t ? U({}, t) : void 0, vn = n ? U({}, n) : void 0, yn = {}, gn ??= {};
	let a = (t, n) => {
		for (let r of t) {
			let t = n[r];
			if (!t) continue;
			let i = gn?.[r];
			if (i) {
				yn[i] = t;
				continue;
			}
			let a = e(r);
			for (let e = a.length - 1; e >= 0; e--) {
				let n = a[e]?.filename;
				if (n) {
					yn[n] = t, gn[r] = n;
					break;
				}
			}
		}
	};
	return n && a(i, n), t && a(r, t), yn;
}
function xn(e, t, n) {
	return e && n ? t.length === Object.keys(n).length && t.every((t) => e[t] === n[t]) : e === n;
}
var Sn = class {
	constructor(e, t, n = []) {
		this.coercers = e, this.stackParser = t, this.modifiers = n;
	}
	buildFromUnknown(e, t = {}) {
		let n = t && t.mechanism || {
			handled: !0,
			type: "generic"
		}, r = this.buildCoercingContext(n, t, 0).apply(e), i = this.buildParsingContext(t), a = this.parseStacktrace(r, i);
		return {
			$exception_list: this.convertToExceptionList(a, n),
			$exception_level: "error"
		};
	}
	modifyFrames(e) {
		var t = this;
		return H(function* () {
			for (let n of e) n.stacktrace && n.stacktrace.frames && M(n.stacktrace.frames) && (n.stacktrace.frames = yield t.applyModifiers(n.stacktrace.frames));
			return e;
		})();
	}
	coerceFallback(e) {
		return {
			type: "Error",
			value: "Unknown error",
			stack: e.syntheticException?.stack,
			synthetic: !0
		};
	}
	parseStacktrace(e, t) {
		let n, r;
		if (e.cause != null && (n = this.parseStacktrace(e.cause, t)), e.stack != "" && e.stack != null) try {
			r = this.applyChunkIds(this.stackParser(e.stack, e.synthetic ? t.skipFirstLines : 0), t.chunkIdMap);
		} catch {}
		return U(U({}, e), {}, {
			cause: n,
			stack: r,
			errors: e.errors?.map((e) => this.parseStacktrace(e, t))
		});
	}
	applyChunkIds(e, t) {
		return e.map((e) => (e.filename && t && (e.chunk_id = t[e.filename]), e));
	}
	applyCoercers(e, t) {
		for (let n of this.coercers) if (n.match(e)) return n.coerce(e, t);
		return this.coerceFallback(t);
	}
	applyModifiers(e) {
		var t = this;
		return H(function* () {
			let n = e;
			for (let e of t.modifiers) n = yield e(n);
			return n;
		})();
	}
	convertToExceptionList(e, t) {
		let n = [], r = (e, i, a) => {
			let o = n.length, s = i === void 0 ? U(U({ type: typeof t.type == "string" && t.type.length > 0 ? t.type : "generic" }, typeof t.handled == "boolean" ? { handled: t.handled } : t.handled === void 0 ? { handled: !0 } : {}), {}, {
				synthetic: typeof t.synthetic == "boolean" ? t.synthetic : e.synthetic,
				exception_id: o
			}) : {
				type: "chained",
				source: a,
				synthetic: e.synthetic,
				exception_id: o,
				parent_id: i
			}, c = {
				type: e.type,
				value: e.value,
				mechanism: s
			};
			e.stack && (c.stacktrace = {
				type: "raw",
				frames: e.stack
			}), n.push(c), e.cause && r(e.cause, o, "cause");
			for (let t of e.errors ?? []) r(t, o, "member");
		};
		return r(e), n;
	}
	buildParsingContext(e) {
		return {
			chunkIdMap: bn(this.stackParser),
			skipFirstLines: e.skipFirstLines ?? 1
		};
	}
	getAggregateErrors(e) {
		try {
			if (be(e)) {
				let t = Object.getPrototypeOf(e);
				for (let n = 0; t && 100 > n; n++) {
					let n = Object.getOwnPropertyDescriptor(t, "constructor")?.value;
					if (typeof n == "function" && n.name === "AggregateError") {
						let t = e.errors;
						return M(t) ? t : void 0;
					}
					t = Object.getPrototypeOf(t);
				}
			}
		} catch {}
	}
	buildCoercingContext(e, t, n = 0) {
		let r = 0, i = 0, a = !1, o = /* @__PURE__ */ new Set(), s = [], c = {}, l = (e, t, n = 0) => {
			let l = u(t, n), d = l.apply;
			if (l.apply = (t) => {
				s.push(e);
				try {
					return d(t);
				} finally {
					s.pop();
				}
			}, n > 4 || n > 0 && s.indexOf(e) !== -1) return this.coerceFallback(l);
			let f = typeof e == "object" && !!e || typeof e == "function";
			if (n === 0 && r >= 50 || f && o.has(e)) return;
			f && o.add(e), n === 0 && r++;
			let p = this.getAggregateErrors(e), m, h;
			a ||= !!p;
			try {
				if (m = this.applyCoercers(e, l), !m) throw c;
			} catch (e) {
				if (e === c) return void (n === 0 && r--);
				if (!a) throw e;
				m = this.coerceFallback(l);
			}
			if (!p || r >= 50) return m;
			try {
				h = p.length;
			} catch {
				return m;
			}
			if (!Number.isInteger(h) || 0 > h || h > 4294967295) return m;
			let g = [];
			for (let e = 0; 50 > r && 1e3 > i && h > e; e++) {
				let n;
				i++;
				try {
					n = l.next(p[e]);
				} catch {
					r++, n = this.coerceFallback(u(t + 1));
				}
				n && g.push(n);
			}
			return U(U({}, m), {}, { errors: g });
		}, u = (n, r = 0) => U(U({}, t), {}, {
			syntheticException: n == 0 ? t.syntheticException : void 0,
			mechanism: n == 0 ? e : {},
			apply(e) {
				let t = l(e, n, r + 1);
				if (!t) throw c;
				return t;
			},
			next: (e) => l(e, n + 1)
		}), d = u(n);
		return U(U({}, d), {}, { apply: (e) => l(e, n) ?? this.coerceFallback(d) });
	}
}, Cn = /^([a-z][a-z0-9.+-]+):/i, wn = [
	"http",
	"https",
	"file",
	"blob",
	"app",
	"capacitor",
	"ionic",
	"webpack",
	"webpack-internal",
	"ng"
];
function Tn(e) {
	if (!e || e === "<anonymous>") return !1;
	let t = Cn.exec(e);
	return !t || wn.includes(t[1].toLowerCase());
}
function En(e, t, n, r, i) {
	let a = {
		platform: e,
		filename: t,
		function: n === "<anonymous>" ? "?" : n,
		in_app: Tn(t)
	};
	return F(r) || (a.lineno = r), F(i) || (a.colno = i), a;
}
var Dn = (e, t) => {
	let n = e.indexOf("safari-extension") !== -1, r = e.indexOf("safari-web-extension") !== -1;
	return n || r ? [e.indexOf("@") === -1 ? "?" : e.split("@")[0], n ? `safari-extension:${t}` : `safari-web-extension:${t}`] : [e, t];
}, On = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i, kn = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i, An = /\((\S*)(?::(\d+))(?::(\d+))\)/, jn = (e, t) => {
	let n = On.exec(e);
	if (n) {
		let [, e, r, i] = n;
		return En(t, e, "?", +r, +i);
	}
	let r = kn.exec(e);
	if (r) {
		if (r[2] && r[2].indexOf("eval") === 0) {
			let e = An.exec(r[2]);
			e && (r[2] = e[1], r[3] = e[2], r[4] = e[3]);
		}
		let [e, n] = Dn(r[1] || "?", r[2]);
		return En(t, n, e, r[3] ? +r[3] : void 0, r[4] ? +r[4] : void 0);
	}
}, Mn = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i, Nn = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i, Pn = (e, t) => {
	let n = Mn.exec(e);
	if (n) {
		if (n[3] && n[3].indexOf(" > eval") > -1) {
			let e = Nn.exec(n[3]);
			e && (n[1] = n[1] || "eval", n[3] = e[1], n[4] = e[2], n[5] = "");
		}
		let e = n[3], r = n[1] || "?";
		return [r, e] = Dn(r, e), En(t, e, r, n[4] ? +n[4] : void 0, n[5] ? +n[5] : void 0);
	}
}, Fn = /\(error: (.*)\)/;
function In(e, t) {
	return e.filename === t.filename && e.function === t.function && e.module === t.module && e.lineno === t.lineno && e.colno === t.colno;
}
function Ln(e) {
	for (let t = 1; 10 >= t; t++) {
		let n = e.length - 2 * t;
		if (0 > n) break;
		let r = !0;
		for (let i = 0; t > i; i++) if (!In(e[n + i], e[n + t + i])) {
			r = !1;
			break;
		}
		if (r) {
			for (let r = 0; t > r; r++) e[n + r] = e[n + t + r];
			return e.length = n + t, {
				start: n,
				length: t
			};
		}
	}
}
function Rn(e, t) {
	let n = t.start + t.length, r = Bn(e, t);
	r && e.splice(n + r === e.length ? n : t.start, r);
}
function zn(e, t) {
	let n = t.start;
	for (; n > 0 && In(e[n - 1], e[n - 1 + t.length]);) n--;
	return t.start - n;
}
function Bn(e, t) {
	let n = t.start + t.length, r = n;
	for (; e.length > r && In(e[r], e[r - t.length]);) r++;
	return r - n;
}
function Vn(e, t) {
	let n = t[0], r = e.length - (n ? zn(e, n) : 0);
	for (let n of t) r -= Bn(e, n);
	return r;
}
function Hn(e, t, n) {
	for (let r = 0; e.length > r; r++) {
		let i = e[(t + r) % e.length], a = e[(n + r) % e.length];
		if (i !== a) return a > i;
	}
	return !1;
}
var Un = class {
	match(e) {
		return this.isDOMException(e) || this.isDOMError(e);
	}
	coerce(e, t) {
		let n = I(e.stack);
		return {
			type: this.getType(e),
			value: this.getValue(e),
			stack: n ? e.stack : void 0,
			cause: e.cause ? t.next(e.cause) : void 0,
			synthetic: !1
		};
	}
	getType(e) {
		return this.isDOMError(e) ? "DOMError" : "DOMException";
	}
	getValue(e) {
		let t = e.name || (this.isDOMError(e) ? "DOMError" : "DOMException");
		return e.message ? `${t}: ${e.message}` : t;
	}
	isDOMException(e) {
		return ye(e, "DOMException");
	}
	isDOMError(e) {
		return ye(e, "DOMError");
	}
}, Wn = class {
	match(e) {
		return be(e);
	}
	coerce(e, t) {
		let n = this.getStack(e), r = n === void 0 ? t.syntheticException?.stack : void 0, i = !!r;
		return {
			type: this.getType(e),
			value: this.getMessage(e, t),
			stack: n ?? r,
			cause: e.cause ? t.next(e.cause) : void 0,
			synthetic: i
		};
	}
	getType(e) {
		return e.name || e.constructor.name;
	}
	getMessage(e, t) {
		let n = e.message;
		return String(n.error && typeof n.error.message == "string" ? n.error.message : n);
	}
	getStack(e) {
		try {
			let t = e.stacktrace;
			if (typeof t == "string" && t.length > 0) return t;
			let n = e.stack;
			return typeof n == "string" && n.length > 0 ? n : void 0;
		} catch {
			return;
		}
	}
}, Gn = class {
	match(e) {
		return !!ye(e, "ErrorEvent") && (e.error != null || this._hasUsableMessage(e));
	}
	coerce(e, t) {
		if (e.error != null) return t.apply(e.error);
		let n = t.apply(e.message);
		return U(U({}, n), {}, {
			stack: this._buildLocationStack(e) ?? n.stack,
			synthetic: !0
		});
	}
	_hasUsableMessage(e) {
		return I(e.message) && e.message.length > 0;
	}
	_buildLocationStack(e) {
		let t = e, n = t.lineno ?? 0, r = t.colno ?? 0;
		if (I(t.filename) && t.filename.length !== 0 && n !== 0) return `Error\n    at ${t.filename}:${n}:${r}`;
	}
}, Kn = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i, qn = class {
	match(e) {
		return typeof e == "string";
	}
	coerce(e, t) {
		let [n, r] = this.getInfos(e);
		return {
			type: n ?? "Error",
			value: r ?? e,
			stack: t.syntheticException?.stack,
			synthetic: !0
		};
	}
	getInfos(e) {
		let t = "Error", n = e, r = e.match(Kn);
		return r && (t = r[1], n = r[2]), [t, n];
	}
}, Jn = [
	"fatal",
	"error",
	"warning",
	"log",
	"info",
	"debug"
];
function Yn(e, t = 40) {
	let n = Object.keys(e);
	if (n.sort(), !n.length) return "[object has no keys]";
	let r = "";
	for (let e of n) {
		let n = r ? `${r}, ${e}` : e;
		if (n.length > t) break;
		r = n;
	}
	return r;
}
var Xn = class {
	match(e) {
		return typeof e == "object" && !!e;
	}
	coerce(e, t) {
		let n = this.getErrorPropertyFromObject(e);
		return n ? t.apply(n) : {
			type: this.getType(e),
			value: this.getValue(e),
			stack: this.getStack(e) ?? t.syntheticException?.stack,
			level: this.isSeverityLevel(e.level) ? e.level : "error",
			synthetic: !0
		};
	}
	getType(e) {
		if (xe(e)) return e.constructor.name;
		let t = "name" in e ? e.name : void 0;
		return I(t) && !L(t) ? t : "Error";
	}
	getValue(e) {
		if ("name" in e && typeof e.name == "string") {
			let t = `'${e.name}' captured as exception`;
			return "message" in e && typeof e.message == "string" && (t += ` with message: '${e.message}'`), t;
		}
		if ("message" in e && typeof e.message == "string") return e.message;
		let t = this.getObjectClassName(e);
		return `${t && t !== "Object" ? `'${t}'` : "Object"} captured as exception with keys: ${Yn(e)}`;
	}
	isSeverityLevel(e) {
		return I(e) && !L(e) && Jn.indexOf(e) >= 0;
	}
	getStack(e) {
		try {
			return I(e.stacktrace) && e.stacktrace.length > 0 ? e.stacktrace : I(e.stack) && e.stack.length > 0 ? e.stack : void 0;
		} catch {
			return;
		}
	}
	getErrorPropertyFromObject(e) {
		for (let t in e) if ({}.hasOwnProperty.call(e, t)) {
			let n = e[t];
			if (be(n)) return n;
		}
	}
	getObjectClassName(e) {
		try {
			let t = Object.getPrototypeOf(e);
			return t ? t.constructor.name : void 0;
		} catch {
			return;
		}
	}
}, Zn = class {
	match(e) {
		return xe(e);
	}
	coerce(e, t) {
		let n = e.constructor.name;
		return {
			type: n,
			value: `${n} captured as exception with keys: ${Yn(e)}`,
			stack: t.syntheticException?.stack,
			synthetic: !0
		};
	}
}, Qn = class {
	match(e) {
		return ve(e);
	}
	coerce(e, t) {
		return {
			type: "Error",
			value: `Primitive value captured as exception: ${String(e)}`,
			stack: t.syntheticException?.stack,
			synthetic: !0
		};
	}
}, $n = class {
	match(e) {
		return ye(e, "PromiseRejectionEvent") || this.isCustomEventWrappingRejection(e);
	}
	isCustomEventWrappingRejection(e) {
		if (!xe(e)) return !1;
		try {
			let t = e.detail;
			return typeof t == "object" && !!t && "reason" in t;
		} catch {
			return !1;
		}
	}
	coerce(e, t) {
		let n = this.getUnhandledRejectionReason(e);
		return ve(n) ? {
			type: "UnhandledRejection",
			value: `Non-Error promise rejection captured with value: ${String(n)}`,
			stack: t.syntheticException?.stack,
			synthetic: !0
		} : t.apply(n);
	}
	getUnhandledRejectionReason(e) {
		try {
			if ("reason" in e) return e.reason;
			if ("detail" in e && e.detail != null && typeof e.detail == "object" && "reason" in e.detail) return e.detail.reason;
		} catch {}
		return e;
	}
}, er = "$message", tr = "$timestamp", nr = /* @__PURE__ */ new Set([er, tr]), rr = {
	enabled: !0,
	max_bytes: 32768
};
function ir(e) {
	return e ? {
		enabled: e.enabled ?? rr.enabled,
		max_bytes: or(e.max_bytes, rr.max_bytes)
	} : U({}, rr);
}
var ar = class {
	constructor(e) {
		this._entries = [], this._totalBytes = 0, this._config = ir(e);
	}
	setConfig(e) {
		this._config = ir(e), this._trimToMaxBytes();
	}
	add(e) {
		let t = function(e) {
			let t;
			try {
				t = ue(e);
			} catch {
				return;
			}
			try {
				let e = JSON.parse(t);
				if (!P(e)) return;
				let n = e, r = n[er], i = n[tr];
				return !I(r) || r.trim().length === 0 || !I(i) && !B(i) ? void 0 : {
					step: n,
					json: t
				};
			} catch {
				return;
			}
		}(e);
		if (!t) return;
		let n = function(e) {
			if ("u" > typeof TextEncoder) return new TextEncoder().encode(e).length;
			let t = encodeURIComponent(e), n = 0;
			for (let e = 0; t.length > e; e++) t[e] === "%" ? (n += 1, e += 2) : n += 1;
			return n;
		}(t.json);
		n > this._config.max_bytes || (this._entries.push({
			step: t.step,
			bytes: n
		}), this._totalBytes += n, this._trimToMaxBytes());
	}
	getAttachable() {
		return this._entries.map((e) => e.step);
	}
	clear() {
		this._entries = [], this._totalBytes = 0;
	}
	clearThrough(e) {
		let t = this._entries.findIndex((t) => t.step === e);
		if (t !== -1) {
			for (let e = 0; t >= e; e++) this._totalBytes -= this._entries[e].bytes;
			this._entries.splice(0, t + 1);
		}
	}
	size() {
		return this._entries.length;
	}
	_trimToMaxBytes() {
		for (; this._totalBytes > this._config.max_bytes && this._entries.length > 0;) {
			let e = this._entries.shift();
			e && (this._totalBytes -= e.bytes);
		}
	}
};
function or(e, t) {
	if (!B(e) || 1 / 0 === e || -1 / 0 === e) return t;
	let n = Math.floor(e);
	return 0 > n ? t : n;
}
var sr = "$error_tracking_suppression_rules", cr = "$error_tracking_capture_extension_exceptions", lr = "webkit-masked-url:", ur = [{
	value: "isolatedAPI.contexts.topHostname",
	exact: !1
}, {
	value: "No response from target",
	exact: !0
}], dr = [
	"chrome-extension://",
	"moz-extension://",
	"safari-extension:",
	"safari-web-extension:",
	lr
], fr = ["__firefox__", "__gCrWeb"];
function pr() {
	return new Sn([
		new Un(),
		new $n(),
		new Gn(),
		new Wn(),
		new Zn(),
		new Xn(),
		new qn(),
		new Qn()
	], function(e, ...t) {
		return (n, r = 0) => {
			let i = [], a = n.split("\n"), o = Math.min(a.length, r + 1e3), s = [];
			for (let n = r; o > n; n++) {
				let r = a[n];
				if (r.length > 1024) continue;
				let o = Fn.test(r) ? r.replace(Fn, "$1") : r;
				if (!o.match(/\S*Error: /)) {
					for (let n of t) {
						let t = n(o, e);
						if (t) {
							i.push(t);
							let e = Ln(i);
							if (e) {
								for (let t = s.length - 1; t >= 0; t--) {
									let n = s[t];
									if (e.start >= n.start + n.length) break;
									s.pop();
								}
								s.push(e);
							}
							break;
						}
					}
					if (Vn(i, s) >= 50) break;
				}
			}
			let c = [...s].sort((e, t) => t.start - e.start), l = c[c.length - 1];
			if (l) {
				let e = zn(i, l);
				i.splice(l.start - e, e);
				for (let t of c) t.start -= e;
			}
			for (let e of c) Rn(i, e);
			return s.some((e) => e.start === 0 && i.length === e.length) && function(e) {
				let t = e.map((e) => `${e.function}|${e.filename}|${e.lineno}|${e.colno}|${e.module}`), n = 0;
				for (let e = 1; t.length > e; e++) Hn(t, e, n) && (n = e);
				e.push(...e.splice(0, n));
			}(i), function(e) {
				if (!e.length) return [];
				let t = Array.from(e);
				return t.reverse(), t.slice(0, 50).map((e) => {
					return U(U({}, e), {}, {
						filename: e.filename || (n = t, n[n.length - 1] || {}).filename,
						function: e.function || "?"
					});
					var n;
				});
			}(i);
		};
	}("web:javascript", jn, Pn));
}
var mr = (e) => be(e) && (e.name === "RangeError" && e.message.indexOf("Maximum call stack size exceeded") === 0 || e.name === "InternalError" && e.message === "too much recursion");
function hr(e, t, n, r) {
	try {
		if (!I(t) || t.trim().length === 0) return void r.warn("Ignoring exception step because message must be a non-empty string");
		let { sanitizedProperties: i, droppedKeys: a } = function(e) {
			if (!e) return {
				sanitizedProperties: {},
				droppedKeys: []
			};
			let t = [];
			return {
				sanitizedProperties: Object.keys(e).reduce((n, r) => nr.has(r) ? (t.push(r), n) : (n[r] = e[r], n), {}),
				droppedKeys: t
			};
		}(P(n) ? U({}, n) : {});
		a.length > 0 && r.warn("Ignoring reserved exception step fields", { droppedKeys: a }), e.add(U({
			[er]: t,
			[tr]: (/* @__PURE__ */ new Date()).toISOString()
		}, i));
	} catch (e) {
		r.error("Failed to add exception step. Ignoring breadcrumb.", e);
	}
}
function gr(e, t, n, r) {
	let i = e;
	if (t && z(e.$exception_steps)) try {
		let n = t.getAttachable();
		n.length > 0 && (i = U(U({}, e), {}, { $exception_steps: n }));
	} catch (e) {
		n.error("Failed to read buffered exception steps. Capturing exception without steps.", e);
	}
	if (!r?.hasExplicitRelease) {
		if (r?.configuredRelease) return U(U({}, i), r.configuredRelease);
		let e = function() {
			if ("u" > typeof process) {
				let e = process.env.POSTHOG_RELEASE_ID?.trim();
				if (e) return e;
			}
			let e = globalThis._posthogReleaseId;
			return typeof e == "string" && e.length > 0 ? e : void 0;
		}();
		if (e) return U(U({}, i), {}, { $release_id: e });
	}
	return i;
}
var _r = "$session_recording_remote_config", vr = "$replay_sample_rate", yr = "$replay_override_sampling", br = "$replay_override_linked_flag", xr = "$replay_override_url_trigger", Sr = "$replay_override_event_trigger", Cr = "$session_is_sampled", wr = "$session_past_minimum_duration", Tr = "$session_recording_url_trigger_activated_session", Er = "$session_recording_event_trigger_activated_session", Dr = "$sdk_debug_replay_event_trigger_status", Or = "$sdk_debug_replay_linked_flag_trigger_status", kr = "$sdk_debug_replay_matched_recording_trigger_groups", Ar = "$sdk_debug_replay_pending_trigger_conditions", jr = "$sdk_debug_replay_remote_trigger_matching_config", Mr = "$sdk_debug_replay_trigger_groups_count", Nr = "$sdk_debug_replay_url_trigger_status", Pr = "$session_recording_start_reason";
function Fr(e) {
	return "ph_replay_pending_buffer_" + JSON.stringify([e.persistence_name || e.token, e.token]);
}
var Ir = "disabled", Lr = "lazy_loading", Rr = "$surveys", zr = "$surveys_loaded_at", Br = "PostHog loadExternalDependency extension not found.", Vr = "$surveys_activated", Hr = "$surveys_activated_session", Ur = "$surveys_activated_timestamps", Wr = "$people_distinct_id", Gr = "distinct_id", Kr = "$device_id", qr = "$device_model", Jr = "__alias", Yr = "__cmpns", Xr = "$fbc", Zr = "$fbc_persistence", Qr = "$fbp", $r = "$fbp_persistence", ei = "__timers", ti = "$heatmaps_enabled_server_side", ni = "$heatmaps_url_allowlist", ri = "$dead_clicks_enabled_server_side", ii = "$product_tours_enabled_server_side", ai = "$logs_capture_enabled_server_side", oi = "$session_recording_enabled_server_side", si = "$sesid", ci = "$debug_first_full_snapshot_timestamp", li = "$sess_rec_flush_size", ui = "$groups", di = "ph_product_tours", fi = "$product_tours_activated", pi = "$product_tours_activated_session", mi = "$conversations_widget_session_id", hi = "$conversations_ticket_id", gi = "$conversations_widget_state", _i = "$conversations_user_traits", vi = "$user_state", yi = "$client_session_props", bi = "$capture_rate_limit", xi = "$initial_campaign_params", Si = "$initial_referrer_info", Ci = "$initial_person_info", wi = "$epp", Ti = "$posthog_cookieless", Ei = "$cookieless_mode", Di = "$sdk_debug_extensions_init_method", Oi = "$sdk_debug_extensions_init_time_ms", ki = "$sdk_debug_recording_script_not_loaded", Ai = "$sdk_debug_replay_stale_config", ji = "anonymous", Mi = "identified", Ni = "identified_only", Pi = "beforeunload", Fi = "$pageview", Ii = "$pageleave", Li = "$identify", Ri = "$groupidentify", zi = (e) => {
	if (typeof e != "string") return e;
	try {
		return JSON.parse(e);
	} catch {
		return e;
	}
};
function Bi(e) {
	return typeof e == "string" || e;
}
function Vi(e) {
	return typeof e == "string" ? e : void 0;
}
var Hi = /* @__PURE__ */ "$feature_flag.$feature_flag_response.$feature_flag_has_experiment.$feature_flag_id.$feature_flag_version.$feature_flag_reason.$feature_flag_request_id.$feature_flag_evaluated_at.$feature_flag_error.locally_evaluated.$groups.$process_person_profile.$geoip_disable.$current_url.$pathname.$referring_domain.utm_source.utm_medium.utm_campaign.utm_content.utm_term.gad_source.mc_cid.gclid.gclsrc.dclid.gbraid.wbraid.fbclid.msclkid.twclid.li_fat_id.igshid.ttclid.rdt_cid.epik.qclid.sccid.oppref.bfcid.irclid._kx.$session_id.$window_id.$lib.$lib_version.$device_id.$is_server.$release_id".split("."), Ui = "NativeGzipValidationError", Wi = (e) => e.length >= 2 && e[0] === 31 && e[1] === 139, Gi = (e, t) => e === oe.GZipJS || t === oe.GZipJS || t === "gzip", Ki = (e) => !(!e || typeof e != "object") && ("name" in e ? String(e.name) : "") === "NotReadableError", qi, Ji = (e) => {
	throw Ht(Ui, `Native gzip produced invalid output: ${e}`);
}, Yi = 0, Xi = !1, Zi = function() {
	var e = H(function* (e, t) {
		18 > e.size && Ji("too-short");
		let n = new Uint8Array(yield e.slice(0, 10).arrayBuffer());
		Wi(n) && n[2] === 8 || Ji("invalid-header");
		let r = new DataView(yield e.slice(e.size - 8).arrayBuffer()), i = t.length >>> 0;
		r.getUint32(4, !0) !== i && Ji("invalid-size"), (Xi || 3 > Yi) && (r.getUint32(0, !0) !== ((e) => {
			let t = (() => {
				if (qi) return qi;
				qi = [];
				for (let e = 0; 256 > e; e++) {
					let t = e;
					for (let e = 0; 8 > e; e++) t = 1 & t ? 3988292384 ^ t >>> 1 : t >>> 1;
					qi[e] = t >>> 0;
				}
				return qi;
			})(), n = 4294967295;
			for (let r = 0; e.length > r; r++) n = t[255 & (n ^ e[r])] ^ n >>> 8;
			return (4294967295 ^ n) >>> 0;
		})(t) && (Xi = !0, Ji("invalid-crc")), Yi++);
	});
	return function(t, n) {
		return e.apply(this, arguments);
	};
}();
function Qi() {
	return Qi = H(function* (e, t = !0, n) {
		try {
			let t = new TextEncoder().encode(e), n = new globalThis.CompressionStream("gzip"), i = n.writable.getWriter(), a = i.write(t).then(() => i.close()).catch((r = H(function* (e) {
				try {
					yield i.abort(e);
				} catch {}
				throw e;
			}), function(e) {
				return r.apply(this, arguments);
			})), o = new Response(n.readable).blob(), [s] = yield Promise.all([o, a]);
			return yield Zi(s, t), s;
		} catch (e) {
			if (n?.rethrow) throw e;
			return t && console.error("Failed to gzip compress data", e), null;
		}
		var r;
	}), Qi.apply(this, arguments);
}
function $i(e, t) {
	if (e == null) return {};
	var n, r, i = function(e, t) {
		if (e == null) return {};
		var n = {};
		for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
			if (t.includes(r)) continue;
			n[r] = e[r];
		}
		return n;
	}(e, t);
	if (Object.getOwnPropertySymbols) {
		var a = Object.getOwnPropertySymbols(e);
		for (r = 0; a.length > r; r++) t.includes(n = a[r]) || {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
	}
	return i;
}
var ea = "[redacted]", ta = /^[A-Za-z0-9+/\n\r]+=*$/, na = /^[A-Za-z0-9_-]+={0,2}$/, ra = /[-_]/, ia = /^data:[^,\s]*;base64,/i, aa = /^[A-Za-z0-9+/_-]+={0,2}$/, oa = /\bph[a-z]_[A-Za-z0-9_-]{20,}\b/g, sa = /^(authorization|cookie|set-cookie|x-api-key|api[-_]?key|api[-_]?token|access[-_]?token|refresh[-_]?token|token|password|secret|client[-_]?secret|private[-_]?key)$/i, ca = /[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi, la = /[\s<>"]/, ua = new RegExp(ca.source, "i"), da = /[a-z][a-z0-9+.-]{0,63}:\/\//i, fa = RegExp(`^${da.source}`, "i"), pa = new RegExp(da.source, "gi"), ma = /(^|[-_./;])(auth|token|secret|password|passwd|pwd|credential|signature|sig|key|hmac|sas|bearer|jwt|session|sessionid)([-_./;]|$)/i, ha = /^(code|AWSAccessKeyId|GoogleAccessId|Policy)$/i, ga = /[\u00A0\u1680\u2000-\u200A\u202F\u205F\u3000]/g, _a = /[A-Za-z0-9._%+-]{1,64}@[A-Za-z0-9.-]{1,255}\.[A-Za-z]{2,24}/g, va = /\b(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\b/g, ya = /(^|[^\w:])((?:(?:[0-9A-Fa-f]{1,4}:){7}[0-9A-Fa-f]{1,4}|(?:[0-9A-Fa-f]{1,4}:){1,7}:|(?:[0-9A-Fa-f]{1,4}:){1,6}:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,5}|::(?:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,6})))(?=$|[^\w:])/g, ba = /\b\d{3}[ .-]\d{2}[ .-]\d{4}\b/g, xa = /\d+/g, Sa = /(^|[^\w+])((?:\+?1[ ./-]?)?(?:\(\d{3}\)[ ./-]?|\d{3}[ ./-])\d{3}[ ./-]\d{4})(?![\w])/g, Ca = /(^|[^\w])(\+\d{1,3}(?:[ ./()-]{0,2}\d){7,13})(?![\w])/g;
function wa(e) {
	return function(e) {
		return sa.test(e);
	}(e) || ma.test(e) || ha.test(e);
}
function Ta(e) {
	return e.split("&", 129).length > 128;
}
function Ea(e, t, n) {
	return wa(e) || t.includes(";") && function(e) {
		return e.split(";").some((e) => wa(e.split("=", 1)[0]));
	}(t) ? ea : ua.test(t) ? n ? Ma(t, {
		allowNestedUrls: !1,
		stripPunctuation: !0
	}) : ea : t;
}
function Da(e, t) {
	let n = new URLSearchParams(), r = !1, i = !1;
	for (let [a, o] of new URLSearchParams(e)) {
		let e = Na(a), s = Na(o);
		r ||= e !== a || s !== o;
		let c = Ea(e, s, t);
		r ||= c !== s, i = wa(e) || c !== s, n.append(e, c);
	}
	return {
		changed: r,
		lastFieldSensitive: i,
		serialized: n.toString()
	};
}
function Oa(e, t) {
	if (!e.includes("=")) return {
		value: ka(e, t),
		lastFieldSensitive: !1
	};
	let n = Da(e, t);
	return {
		value: n.changed ? n.serialized : e,
		lastFieldSensitive: n.lastFieldSensitive
	};
}
function ka(e, t) {
	return t ? Ma(e, {
		allowNestedUrls: !1,
		stripPunctuation: !0
	}) : ua.test(e) ? ea : e;
}
function Aa(e, t, n) {
	return e === "#" ? !t.fragment && (t.fragment = !0) : e === "?" && (t.fragment ? n !== "=" && !t.fragmentQuery && (t.fragmentQuery = !0) : !t.query && (t.query = !0));
}
function ja(e, t) {
	if (e.length > 8192 && fa.test(e)) return ea;
	let { address: n, suffix: r } = t.stripPunctuation ? function(e) {
		let t = e.length;
		for (; t > 0 && ".,;:!?)]}'".includes(e[t - 1]);) t--;
		return {
			address: e.slice(0, t),
			suffix: e.slice(t)
		};
	}(e) : {
		address: e,
		suffix: ""
	}, i;
	try {
		i = new URL(n);
	} catch {
		return ea + r;
	}
	let a = i.search.slice(1), o = i.hash !== "", s = function(e) {
		let t = e.slice(1), n = t.indexOf("?");
		return 0 > n ? {
			head: t,
			tail: null
		} : {
			head: t.slice(0, n),
			tail: t.slice(n + 1)
		};
	}(i.hash);
	if (Ta(a) || Ta(s.head) || Ta(s.tail ?? "")) return ea + r;
	let c = !1;
	(i.username || i.password) && (i.username = ea, i.password = "", c = !0);
	let l = Da(a, t.allowNestedUrls);
	l.changed && (i.search = l.serialized, c = !0);
	let u = Oa(s.head, t.allowNestedUrls), d = s.tail === null ? null : (f = s.tail, u.lastFieldSensitive ? {
		value: f === "" ? "" : ea,
		lastFieldSensitive: !0
	} : Oa(f, t.allowNestedUrls));
	var f;
	let p = d === null ? u.value : `${u.value}?${d.value}`;
	p !== i.hash.slice(1) && (i.hash = p, c = !0);
	let m = o ? d ?? u : l;
	return (c ? Na(i.toString()) : n) + (m.lastFieldSensitive ? "" : r);
}
function Ma(e, t) {
	return e.replace(ca, (n) => function(e, t) {
		let n = function(e) {
			if (!e.includes("://")) return [];
			let t = [...e.matchAll(pa)].map((e) => e.index), n = [], r = {
				query: !1,
				fragment: !1,
				fragmentQuery: !1
			}, i = 0, a = !1, o = "";
			for (let s = 0; e.length > s && t.length > i; s++) {
				t[i] === s && (s > 0 && o !== "=" && n.push(s), i++);
				let c = e[s];
				Aa(c, r, o) ? (o = c, a = !0) : a && "=&".includes(c) && (o = c);
			}
			return n;
		}(e);
		if (n.length === 0) return ja(e, t);
		let r = "", i = 0;
		for (let a of n) r += ja(e.slice(i, a), U(U({}, t), {}, { stripPunctuation: !1 })), i = a;
		return r + ja(e.slice(i), t);
	}(n, U(U({}, t), {}, { stripPunctuation: t.stripPunctuation && n.length !== e.length })));
}
function Na(e) {
	return e.replace(oa, ea);
}
function Pa(e, t) {
	return function(e) {
		return e.length >= 10240 && (ta.test(e) || function(e) {
			let t = ia.exec(e);
			if (!t) return !1;
			let n;
			try {
				n = decodeURIComponent(e.slice(t[0].length));
			} catch {
				return !1;
			}
			return aa.test(n.replace(/[\r\n]/g, ""));
		}(e) || ra.test(e) && na.test(e));
	}(e) ? "[binary data redacted - not supported by PostHog MCP analytics]" : function(e, t, n) {
		let r = 4 * n.maxStringLength;
		if (e.length > r) {
			let i = t(e.slice(0, function(e, t) {
				let n = t;
				for (; n > 0 && !la.test(e[n - 1]);) n--;
				return n;
			}(e, r)));
			if (i.length >= 2 * n.maxStringLength) return i + n.truncationSuffix;
		}
		return t(e);
	}(e, (e) => function(e) {
		return Ma(e, {
			allowNestedUrls: !0,
			stripPunctuation: !0
		});
	}(function(e) {
		let t = e.replace(ga, " ");
		return t = t.replace(_a, ea), t = t.replace(va, ea), t = t.replace(ya, `$1${ea}`), t = function(e) {
			let t = "", n = 0;
			for (let r = za(e, 0); r !== null; r = za(e, r[1])) t += e.slice(n, r[0]) + Ba(e.slice(r[0], r[1])), n = r[1];
			return t + e.slice(n);
		}(t), t = t.replace(ba, ea), t = t.replace(Sa, `$1${ea}`), t = t.replace(Ca, `$1${ea}`), t;
	}(Na(e))), t);
}
function Fa(e) {
	let t = 0, n = !1;
	for (let r = e.length - 1; r >= 0; r--) {
		let i = e.charCodeAt(r) - 48;
		if (0 > i || i > 9) return !1;
		n && (i *= 2, i > 9 && (i -= 9)), t += i, n = !n;
	}
	return t % 10 == 0;
}
function Ia(e, t) {
	let n = e.charCodeAt(t);
	return n >= 48 && 57 >= n;
}
function La(e, t) {
	let n = e.charCodeAt(t);
	return Ia(e, t) || n === 95 || n >= 65 && 90 >= n || n >= 97 && 122 >= n;
}
function Ra(e, t) {
	let n = t;
	for (; Ia(e, n);) n++;
	return n;
}
function za(e, t) {
	for (let n = t; e.length > n; n++) {
		if (!Ia(e, n) || La(e, n - 1)) continue;
		let t = 0, r = -1, i = n;
		for (;;) {
			let n = Ra(e, i);
			if (t += n - i, 13 > t || La(e, n) || (r = n), i = n + 1, !" ./-".includes(e.charAt(n)) || !Ia(e, i)) break;
		}
		if (r >= 0) return [n, r];
		n = i - 1;
	}
	return null;
}
function Ba(e) {
	let t = [];
	for (let n = xa.exec(e); n !== null; n = xa.exec(e)) t.push({
		digits: n[0],
		start: n.index,
		end: n.index + n[0].length
	});
	let n = "", r = 0, i = 0;
	for (; t.length > i;) {
		let a = "", o = -1;
		for (let e = i; t.length > e && (a += t[e].digits, 19 >= a.length); e++) a.length >= 13 && Fa(a) && (o = e);
		0 > o ? i++ : (n += e.slice(r, t[i].start) + ea, r = t[o].end, i = o + 1);
	}
	return n + e.slice(r);
}
var Va = {}.propertyIsEnumerable;
function Ha(e, t) {
	try {
		return Ga(e, t, {
			ancestors: /* @__PURE__ */ new WeakSet(),
			remainingNodes: 1e4
		}, 0);
	} catch {
		return [];
	}
}
function Ua(e, t, n, r) {
	if (0 >= n.remainingNodes) return { stringValue: Pt };
	if (n.remainingNodes--, V(e)) return { boolValue: e };
	if (typeof e == "bigint") return function(e, t) {
		let n = e.toString(), r = BigInt("9223372036854775808");
		return e >= r || -r > e ? (t?.debug(`Attribute ${n} is outside the int64 range; encoding it as a string`), { stringValue: n }) : { intValue: n };
	}(e, t);
	if (typeof e == "number") {
		if (!Number.isFinite(e)) return { stringValue: String(e) };
		if (Number.isInteger(e)) {
			if (Number.isSafeInteger(e)) return { intValue: String(e) };
			if (typeof BigInt > "u") return { stringValue: String(e) };
			let n = BigInt(e).toString();
			return e >= 0x8000000000000000 || -0x8000000000000000 > e ? (t?.debug(`Attribute ${n} is outside the int64 range; encoding it as a string`), { stringValue: n }) : { intValue: n };
		}
		return { doubleValue: e };
	}
	if (typeof e == "string") return { stringValue: It(e) };
	if (typeof e == "function") return { stringValue: "[Function]" };
	if (typeof e == "symbol") return { stringValue: String(e) };
	if (typeof e == "object" && e) {
		if (n.ancestors.has(e)) return { stringValue: "[Circular]" };
		if (r >= 20) return { stringValue: Pt };
		if (e instanceof Date) {
			let t = e.getTime(), n = Number.isFinite(t) ? e.toISOString() : String(e);
			return { stringValue: typeof n == "string" ? It(n) : String(n) };
		}
		n.ancestors.add(e);
		try {
			try {
				let i = e.toJSON;
				if (typeof i == "function") return Ua(i.call(e), t, n, r + 1);
			} catch {}
			return M(e) ? { arrayValue: { values: Wa(e, t, n, r + 1) } } : { kvlistValue: { values: Ga(e, t, n, r + 1) } };
		} finally {
			n.ancestors.delete(e);
		}
	}
	return { stringValue: It(String(e)) };
}
function Wa(e, t, n, r) {
	let i = [], a = Math.min(e.length, 1e3), o = 0;
	for (; a > o && n.remainingNodes > 0; o++) try {
		let a = o in e ? e[o] : void 0;
		if (z(a)) continue;
		i.push(Ua(a, t, n, r));
	} catch {
		i.push({ stringValue: Ft });
	}
	return e.length > o && i.push({ stringValue: Pt }), i;
}
function Ga(e, t, n, r) {
	let i = [];
	for (let a in e) if (Va.call(e, a)) {
		if (!a) {
			t?.debug("Dropping an attribute with an empty key");
			continue;
		}
		if (i.length >= 1e3 || 0 >= n.remainingNodes) {
			t?.debug("Attributes truncated: the value exceeds the OTLP encoder budget");
			break;
		}
		try {
			let o = e[a];
			if (R(o) || F(o)) continue;
			i.push({
				key: It(a),
				value: Ua(o, t, n, r)
			});
		} catch {
			i.push({
				key: It(a),
				value: { stringValue: Ft }
			});
		}
	}
	return i;
}
function Ka(e, t, n) {
	return U(U(U(U({}, Lt({}, e.resourceAttributes)), {}, { "service.name": e.serviceName || "unknown_service" }, e.environment && { "deployment.environment": e.environment }), e.serviceVersion && { "service.version": e.serviceVersion }), {}, {
		"telemetry.sdk.name": t,
		"telemetry.sdk.version": n
	});
}
var qa = [
	"service.name",
	"deployment.environment",
	"service.version",
	"telemetry.sdk.name",
	"telemetry.sdk.version"
];
function Ja(e, t) {
	let n = Lt({}, e), r = {};
	for (let e of qa) ({}).hasOwnProperty.call(n, e) && (r[e] = n[e], delete n[e]);
	return [...Ha(n, t), ...Ha(r, t)];
}
var Ya = {
	darwin: "macOS",
	win32: "Windows",
	cygwin: "Windows",
	linux: "Linux",
	android: "Android",
	freebsd: "FreeBSD",
	openbsd: "OpenBSD",
	netbsd: "NetBSD",
	sunos: "SunOS",
	aix: "AIX",
	haiku: "Haiku",
	"Mac OS X": "macOS"
}, Xa = {
	text: "INFO",
	number: 9
}, Za = {
	trace: {
		text: "TRACE",
		number: 1
	},
	debug: {
		text: "DEBUG",
		number: 5
	},
	info: Xa,
	warn: {
		text: "WARN",
		number: 13
	},
	error: {
		text: "ERROR",
		number: 17
	},
	fatal: {
		text: "FATAL",
		number: 21
	}
};
function Qa(e) {
	try {
		return It(String(e));
	} catch {
		return Ft;
	}
}
function $a(e, t, n, r) {
	let { text: i, number: a } = Za[e.level || "info"] || Xa, o = function(e = Date.now()) {
		return String(e) + "000000";
	}(B(r) ? r : void 0), s = {};
	t.distinctId && (s.posthogDistinctId = t.distinctId), t.sessionId && (s.sessionId = t.sessionId), t.windowId && (s["window.id"] = t.windowId), z(t.sessionStartTimestamp) || (s.sessionStartTimestamp = String(t.sessionStartTimestamp)), z(t.lastActivityTimestamp) || (s.lastActivityTimestamp = String(t.lastActivityTimestamp)), t.currentUrl && (s["url.full"] = t.currentUrl), t.screenName && (s["screen.name"] = t.screenName), t.appState && (s["app.state"] = t.appState), t.activeFeatureFlags && t.activeFeatureFlags.length > 0 && (s.feature_flags = t.activeFeatureFlags);
	let c = U({}, s), l = e.attributes;
	if (l) {
		let e = [];
		try {
			e = Object.keys(l);
		} catch {
			e = [];
		}
		for (let t of e) {
			let e;
			try {
				e = l[t];
			} catch {
				e = Ft;
			}
			Object.defineProperty(c, t, {
				value: e,
				enumerable: !0,
				writable: !0,
				configurable: !0
			});
		}
	}
	let u = {
		timeUnixNano: o,
		observedTimeUnixNano: o,
		severityNumber: a,
		severityText: i,
		body: { stringValue: Qa(e.body) },
		attributes: Ha(c, n)
	};
	return e.trace_id && (u.traceId = e.trace_id), e.span_id && (u.spanId = e.span_id), F(e.trace_flags) || (u.flags = e.trace_flags), u;
}
function eo(e, t, n) {
	return Ka(e, t, n);
}
function to(e, t, n, r) {
	return { resourceLogs: [{
		resource: { attributes: Ja(t) },
		scopeLogs: [{
			scope: {
				name: n,
				version: r
			},
			logRecords: e
		}]
	}] };
}
var no = class {
	constructor(e) {
		this._onFire = e, this._firesAt = 0;
	}
	get pending() {
		return !!this._timer;
	}
	arm(e) {
		this.clear(), this._firesAt = Date.now() + e, this._timer = Wt(() => {
			this._timer = void 0, this._onFire();
		}, e);
	}
	armNoEarlierThan(e) {
		this._timer && Date.now() + e <= this._firesAt || this.arm(e);
	}
	clear() {
		this._timer &&= (clearTimeout(this._timer), void 0);
	}
};
function ro() {
	return .75 + .5 * Math.random();
}
function io(e, t, n, r) {
	let i = e * 2 ** Math.min(Math.max(0, t - 1), 6);
	return Math.round((r === void 0 ? i : Math.min(i, Math.max(r, e))) * n);
}
var ao = class {
	constructor(e, t, n, r, i, a = () => Promise.resolve(), o, s = () => !1) {
		this._instance = e, this._config = t, this._logger = n, this._getContext = r, this._onReady = i, this._waitForStoragePersist = a, this._scopeName = o, this._isConsentWithdrawn = s, this._flushTimer = new no(() => this._flushInBackground()), this._flushPromise = null, this._evictedSinceAdvance = 0, this._queueGeneration = 0, this._backgroundFlushPromise = null, this._retryAfter = new zt(), this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._maxBufferSize = t.maxBufferSize, this._maxQueueSize = Math.max(t.maxQueueSize ?? t.maxBufferSize, t.maxBufferSize), this._flushIntervalMs = t.flushIntervalMs, this._maxBatchRecordsPerPost = t.maxBatchRecordsPerPost, this._rateCapWindowMs = t.rateCapWindowMs, this._maxLogsPerInterval = t.maxLogsPerInterval;
	}
	clearQueue() {
		this._queueGeneration++, this._instance.setPersistedProperty(ae.LogsQueue, []);
	}
	get throttled() {
		return this._retryAfter.isOpen();
	}
	reset() {
		this._flushTimer.clear(), this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.reset(), this._maxBatchRecordsPerPost = this._config.maxBatchRecordsPerPost;
	}
	onReconnect() {
		this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.isOpen() ? this._hasQueuedRecords() && this._armFlushTimer() : this._flushInBackground();
	}
	captureLog(e, t) {
		if (this._instance.isDisabled || this._instance.optedOut || !e?.body) return;
		let n = this._runBeforeSend(e);
		if (n === null) return;
		if (!n.body) return void this._logger.info("Log was rejected in beforeSend function");
		if (!this._checkRateLimit()) return;
		let r = { record: $a(n, t?.context ?? this._getContext(), this._logger, t?.occurredAtMs) };
		this._onReady(() => this._enqueue(r));
	}
	_runBeforeSend(e) {
		let t = this._config.beforeSend;
		if (!t) return e;
		let n = M(t) ? t : [t], r = e;
		for (let e of n) try {
			let t = e(r);
			if (!t) return this._logger.info("Log was rejected in beforeSend function"), null;
			r = t;
		} catch (e) {
			return this._logger.error("Error in beforeSend function for log:", e), null;
		}
		return r;
	}
	_checkRateLimit() {
		if (this._maxLogsPerInterval === void 0) return !0;
		let e = Date.now(), t = e - this._intervalWindowStart;
		return this._rateCapWindowMs > t && t >= 0 || (this._intervalWindowStart = e, this._intervalLogCount = 0, this._droppedWarned = !1), this._maxLogsPerInterval > this._intervalLogCount ? (this._intervalLogCount++, !0) : (this._droppedWarned ||= (this._logger.warn(`captureLog dropping logs: exceeded ${this._maxLogsPerInterval} logs per ${this._rateCapWindowMs}ms`), !0), !1);
	}
	flush() {
		var e = this;
		return H(function* () {
			if (!e._instance.isDisabled) return e._flushPromise ||= e._flushInner().finally(() => {
				e._flushPromise = null;
			}), e._flushPromise;
		})();
	}
	_flushInner() {
		var e = this;
		return H(function* () {
			if (e._flushTimer.clear(), e._discardQueueIfConsentWithdrawn()) return;
			let t = e._instance.getPersistedProperty(ae.LogsQueue) ?? [];
			if (t.length === 0) return;
			let n = t.length, r = 0;
			for (; t.length > 0 && n > r;) {
				if (e._discardQueueIfConsentWithdrawn()) return;
				let n = e._queueGeneration;
				e._evictedSinceAdvance = 0;
				let i = Math.min(t.length, e._maxBatchRecordsPerPost), a = t.slice(0, i), o = to(a.map((e) => e.record), e._buildResourceAttributes(), e._scopeName ?? e._instance.getLibraryId(), e._instance.getLibraryVersion()), s = yield e._instance._sendLogsBatch(o);
				if (e._queueGeneration !== n) return;
				if (s.kind === "too-large" && a.length > 1) e._maxBatchRecordsPerPost = Math.max(1, Math.floor(a.length / 2)), e._logger.warn(`Logs batch of size ${a.length} was too large for the ingestion endpoint, reducing batch size to ${e._maxBatchRecordsPerPost}`);
				else if (e._retryAfter.record(s), e._flushTimer.pending && e._flushTimer.arm(Math.max(e._flushIntervalMs, e._retryAfter.remainingMs())), s.kind === "retry-later" || (s.kind === "too-large" ? e._logger.warn("Dropping a single log record with batch size 1 — the record is larger than the server cap and cannot be split further.") : s.kind === "ok" && e._config.maxBatchRecordsPerPost > e._maxBatchRecordsPerPost && (e._maxBatchRecordsPerPost = Math.min(e._config.maxBatchRecordsPerPost, e._maxBatchRecordsPerPost + 1)), yield e._persistQueueAdvance(a.length), t = e._instance.getPersistedProperty(ae.LogsQueue) ?? [], r += a.length, s.kind === "fatal")) throw s.error;
			}
		})();
	}
	_discardQueueIfConsentWithdrawn() {
		return !!this._isConsentWithdrawn() && (this._hasQueuedRecords() && this.clearQueue(), !0);
	}
	_persistQueueAdvance(e) {
		var t = this;
		return H(function* () {
			let n = Math.max(0, e - t._evictedSinceAdvance), r = t._instance.getPersistedProperty(ae.LogsQueue) ?? [];
			t._instance.setPersistedProperty(ae.LogsQueue, r.slice(n)), yield t._waitForStoragePersist();
		})();
	}
	_buildResourceAttributes() {
		return eo(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion());
	}
	_enqueue(e) {
		if (this._instance.optedOut) return;
		let t = this._instance.getPersistedProperty(ae.LogsQueue) ?? [];
		this._maxQueueSize > t.length || (t.shift(), this._evictedSinceAdvance++, this._logger.info("Logs queue is full, dropping oldest record.")), t.push(e), this._instance.setPersistedProperty(ae.LogsQueue, t), this._maxBufferSize > t.length || this._retryAfter.isOpen() ? this._armFlushTimer() : this._flushInBackground();
	}
	_armFlushTimer() {
		this._flushTimer.pending || this._flushTimer.arm(Math.max(this._flushIntervalMs, this._retryAfter.remainingMs()));
	}
	_nextFlushDelay() {
		return Math.max(io(this._flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs());
	}
	_hasQueuedRecords() {
		let e = this._instance.getPersistedProperty(ae.LogsQueue);
		return !!e && e.length > 0;
	}
	shutdown(e) {
		var t = this;
		return H(function* () {
			t._flushTimer.clear();
			let n = t.flush().catch(() => {});
			e === void 0 ? yield n : yield Gt(n, e);
		})();
	}
	flushWithTimeout(e) {
		var t = this;
		return H(function* () {
			let n = t.flush();
			yield Gt(n, e, () => {
				n.catch(() => {});
			});
		})();
	}
	flushInBackground() {
		if (this._backgroundFlushPromise) return this._backgroundFlushPromise;
		let e = this.flush().then(() => {
			this._consecutiveFlushFailures = 0, this._flushJitter = 1;
		}, (e) => {
			this._consecutiveFlushFailures++, this._flushJitter = ro(), this._logger.error("PostHog logs flush failed:", e);
		}).finally(() => {
			this._backgroundFlushPromise === e && (this._backgroundFlushPromise = null), !this._instance.isDisabled && this._hasQueuedRecords() && this._flushTimer.armNoEarlierThan(this._nextFlushDelay());
		});
		return this._backgroundFlushPromise = e, e;
	}
	_flushInBackground() {
		this.flushInBackground();
	}
}, oo = /^[0-9a-f]+$/;
function so(e, t, n) {
	return typeof e == "string" && e.length === t && e !== n && oo.test(e);
}
var co = /^([0-9a-f]{2})-([0-9a-f]{32})-([0-9a-f]{16})-([0-9a-f]{2})(-.*)?$/, lo = "00", uo = [
	0,
	5,
	10,
	25,
	50,
	75,
	100,
	250,
	500,
	750,
	1e3,
	2500,
	5e3,
	7500,
	1e4
];
function fo(e) {
	return String(e) + "000000";
}
function po(e, t, n, r) {
	let i = "";
	return r && (i = Object.keys(r).sort().map((e) => `${JSON.stringify(e)}:${JSON.stringify(r[e])}`).join(",")), `${e}\0${t}\0${n ?? ""}\0${i}`;
}
var mo = class {
	constructor(e, t, n) {
		this._instance = e, this._config = t, this._logger = n, this._series = /* @__PURE__ */ new Map(), this._flushTimer = new no(() => this.flush().catch((e) => {
			this._logger.error("Metrics flush failed:", e);
		})), this._flushPromise = null, this._queuedFlush = null, this._seriesCapWarned = !1, this._typeByName = /* @__PURE__ */ new Map(), this._typeCollisionWarned = /* @__PURE__ */ new Set(), this._boundsByHistogram = /* @__PURE__ */ new Map(), this._boundsConflictWarned = /* @__PURE__ */ new Set(), this._boundsCapWarned = !1, this._retryAfter = new zt(), this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._generation = 0;
	}
	count(e, t = 1, n) {
		this._capture({
			name: e,
			type: "count",
			value: t,
			unit: n?.unit,
			attributes: n?.attributes
		});
	}
	gauge(e, t, n) {
		this._capture({
			name: e,
			type: "gauge",
			value: t,
			unit: n?.unit,
			attributes: n?.attributes
		});
	}
	histogram(e, t, n) {
		this._capture({
			name: e,
			type: "histogram",
			value: t,
			unit: n?.unit,
			attributes: n?.attributes,
			bounds: M(n?.bounds) ? n.bounds.slice() : n?.bounds
		});
	}
	flush() {
		var e = this;
		let t = this._flushPromise, n = function() {
			var n = H(function* () {
				t && (yield t.catch(() => {})), yield e._doFlush();
			});
			return function() {
				return n.apply(this, arguments);
			};
		}()().finally(() => {
			this._flushPromise === n && (this._flushPromise = null);
		});
		return this._flushPromise = n, n;
	}
	flushCoalesced() {
		return this._isBackingOff() ? this._flushPromise ?? Promise.resolve() : (this._queuedFlush ||= (this._flushPromise ?? Promise.resolve()).catch(() => {}).then(() => (this._queuedFlush = null, this._isBackingOff() ? void 0 : this.flush())), this._queuedFlush);
	}
	_isBackingOff() {
		return this._consecutiveFlushFailures > 0 || this._retryAfter.remainingMs() > 0;
	}
	drainWindow() {
		if (this._series.size === 0) return null;
		let e = this._series;
		return this._startWindow(), this._buildPayload(e);
	}
	reset() {
		this._generation++, this._retryAfter.reset(), this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._flushTimer.clear(), this._flushPromise = null, this._queuedFlush = null, this._startWindow(), this._boundsByHistogram = /* @__PURE__ */ new Map(), this._boundsCapWarned = !1;
	}
	_startWindow() {
		this._series = /* @__PURE__ */ new Map(), this._seriesCapWarned = !1, this._typeByName = /* @__PURE__ */ new Map(), this._typeCollisionWarned = /* @__PURE__ */ new Set(), this._boundsConflictWarned = /* @__PURE__ */ new Set();
	}
	_capture(e) {
		if (this._instance.isDisabled || this._instance.optedOut) return;
		let t = this._runBeforeSend(e);
		if (t === null) return;
		if (!t.name || typeof t.name != "string") return void this._logger.warn("Dropping metric with empty name");
		if (typeof t.value != "number" || !Number.isFinite(t.value)) return void this._logger.warn(`Dropping metric '${t.name}': value must be a finite number`);
		if (t.type !== "count" && t.type !== "gauge" && t.type !== "histogram") return void this._logger.warn(`Dropping metric '${t.name}': unknown type '${String(t.type)}'`);
		if (t.type === "count" && 0 > t.value) return void this._logger.warn(`Dropping count '${t.name}': counters are monotonic, value must be >= 0`);
		let n, r;
		try {
			n = t.attributes ? U({}, t.attributes) : void 0, r = po(t.type, t.name, t.unit, n);
		} catch (e) {
			this._logger.warn(`Dropping metric '${t.name}': attributes could not be serialized`, e);
			return;
		}
		let i, a = this._series.get(r);
		if (!a && !this._admitNewSeries() || t.type === "histogram" && (i = this._histogramBounds(t.name, t.unit, t.bounds), !i)) return;
		a || (a = {
			name: t.name,
			type: t.type,
			unit: t.unit,
			attributes: n,
			windowStartMs: Date.now(),
			hist: i && go(i)
		}, this._series.set(r, a));
		let o = this._typeByName.get(t.name);
		o === void 0 ? this._typeByName.set(t.name, t.type) : o === t.type || this._typeCollisionWarned.has(t.name) || (this._typeCollisionWarned.add(t.name), this._logger.warn(`Metric name '${t.name}' is already used as a ${o}; recording it as a ${t.type} too will blend both series in charts. Use a distinct name.`)), this._fold(a, t.value);
		let s = this._activeTraceContext();
		s && (a.exemplar = U(U({}, s), {}, {
			value: t.value,
			timeMs: Date.now()
		})), this._armFlushTimer();
	}
	_activeTraceContext() {
		try {
			var e, t;
			let n = function(e) {
				let t = function(e) {
					if (typeof e != "string") return;
					let t = co.exec(e.trim());
					if (!t) return;
					let [, n, r, i, a, o] = t;
					return n === "ff" || n === "00" && o || !function(e) {
						return so(e, 32, "00000000000000000000000000000000");
					}(r) || !function(e) {
						return so(e, 16, "0000000000000000");
					}(i) ? void 0 : {
						version: n,
						traceId: r,
						spanId: i,
						flags: a
					};
				}(e);
				return t && {
					traceId: t.traceId,
					spanId: t.spanId,
					flags: (n = t.flags, 1 & parseInt(n, 16) ? "01" : lo)
				};
				var n;
			}((e = (t = this._instance).getActiveSpan) == null || (e = e.call(t)) == null ? void 0 : e.traceparent());
			if (n && n.flags === "01") return {
				traceId: n.traceId,
				spanId: n.spanId
			};
		} catch {}
	}
	_admitNewSeries() {
		return this._config.maxSeriesPerFlush > this._series.size || (this._seriesCapWarned || (this._seriesCapWarned = !0, this._logger.warn(`Metric series cap reached (${this._config.maxSeriesPerFlush} per flush window); dropping new series until the next flush. Reduce attribute cardinality.`)), !1);
	}
	_histogramBounds(e, t, n) {
		if (n !== void 0 && !function(e) {
			if (!M(e) || e.length === 0) return !1;
			for (let t = 0; e.length > t; t++) if (!Number.isFinite(e[t]) || t > 0 && e[t - 1] >= e[t]) return !1;
			return !0;
		}(n)) return void this._logger.warn(`Dropping histogram '${e}': bounds must be a non-empty array of finite, strictly increasing numbers`);
		let r = po("histogram", e, t, void 0), i = this._boundsByHistogram.get(r);
		if (i) return this._warnOnBoundsConflict(e, r, i, n), i;
		if (this._boundsByHistogram.size >= this._config.maxSeriesPerFlush) return this._boundsCapWarned || (this._boundsCapWarned = !0, this._logger.warn(`Histogram bounds limit reached (${this._config.maxSeriesPerFlush} distinct histograms); new histograms that pass custom bounds are dropped. Reduce histogram name cardinality.`)), n && !ho(n, uo) ? void 0 : uo;
		let a = n ? n.slice() : uo;
		return this._boundsByHistogram.set(r, a), a;
	}
	_warnOnBoundsConflict(e, t, n, r) {
		ho(n, r ?? uo) || this._boundsConflictWarned.has(t) || (this._boundsConflictWarned.add(t), this._logger.warn(`Histogram '${e}' already uses the bounds [${n.join(", ")}]; samples that pass different bounds are recorded in those buckets.`));
	}
	_fold(e, t) {
		switch (e.type) {
			case "count":
				e.total = (e.total ?? 0) + t;
				break;
			case "gauge":
				e.last = t;
				break;
			case "histogram": {
				let n = e.hist;
				n.count += 1, n.sum += t, n.min = Math.min(n.min, t), n.max = Math.max(n.max, t), n.bucketCounts[function(e, t) {
					for (let n = 0; t.length > n; n++) if (t[n] >= e) return n;
					return t.length;
				}(t, n.bounds)] += 1;
				break;
			}
		}
	}
	_runBeforeSend(e) {
		let t = this._config.beforeSend;
		if (!t) return e;
		let n = M(t) ? t : [t], r = e;
		for (let e of n) try {
			let t = e(r);
			if (!t) return this._logger.info("Metric was rejected in beforeSend function"), null;
			r = t;
		} catch (e) {
			return this._logger.error("Error in beforeSend function for metric:", e), null;
		}
		return r;
	}
	_armFlushTimer() {
		this._flushTimer.pending || this._flushTimer.arm(this._nextFlushDelay());
	}
	_nextFlushDelay() {
		return Math.max(io(this._config.flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs());
	}
	_doFlush() {
		var e = this;
		return H(function* () {
			if (e._flushTimer.clear(), e._series.size === 0) return;
			let t = e._series;
			e._startWindow();
			let n = e._generation, r = yield e._instance._sendMetricsBatch(e._buildPayload(t));
			if (n === e._generation) switch (e._retryAfter.record(r), r.kind === "retry-later" ? (e._consecutiveFlushFailures++, e._flushJitter = ro()) : (e._consecutiveFlushFailures = 0, e._flushJitter = 1), e._flushTimer.pending && e._flushTimer.arm(e._nextFlushDelay()), r.kind) {
				case "ok": return;
				case "retry-later":
					e._mergeWindowBack(t), e._flushTimer.armNoEarlierThan(e._nextFlushDelay());
					return;
				case "too-large":
					e._logger.warn("Metrics batch exceeded the server size limit and was dropped");
					return;
				case "fatal":
					e._logger.error("Failed to send metrics batch:", r.error);
					return;
			}
		})();
	}
	_buildPayload(e) {
		return t = this._buildMetrics(e), n = function(e, t, n) {
			return Ka(e, t, n);
		}(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion()), r = this._instance.getLibraryId(), i = this._instance.getLibraryVersion(), { resourceMetrics: [{
			resource: { attributes: Ja(n) },
			scopeMetrics: [{
				scope: {
					name: r,
					version: i
				},
				metrics: t
			}]
		}] };
		var t, n, r, i;
	}
	_buildMetrics(e) {
		let t = fo(Date.now()), n = /* @__PURE__ */ new Map();
		for (let r of e.values()) {
			let e = po(r.type, r.name, r.unit, void 0), i = n.get(e);
			i || (i = U({ name: r.name }, r.unit && { unit: r.unit }), r.type === "count" ? i.sum = {
				aggregationTemporality: 1,
				isMonotonic: !0,
				dataPoints: []
			} : r.type === "gauge" ? i.gauge = { dataPoints: [] } : i.histogram = {
				aggregationTemporality: 1,
				dataPoints: []
			}, n.set(e, i));
			let a = Ha(r.attributes ?? {}, this._logger), o = fo(r.windowStartMs), s = _o(r.exemplar);
			if (r.type === "count") {
				let e = U({
					attributes: a,
					startTimeUnixNano: o,
					timeUnixNano: t,
					asDouble: r.total ?? 0
				}, s);
				i.sum.dataPoints.push(e);
			} else if (r.type === "gauge") {
				let e = U({
					attributes: a,
					timeUnixNano: t,
					asDouble: r.last ?? 0
				}, s);
				i.gauge.dataPoints.push(e);
			} else {
				let e = r.hist, n = U({
					attributes: a,
					startTimeUnixNano: o,
					timeUnixNano: t,
					count: e.count,
					sum: e.sum,
					min: e.min,
					max: e.max,
					bucketCounts: e.bucketCounts,
					explicitBounds: e.bounds
				}, s);
				i.histogram.dataPoints.push(n);
			}
		}
		return Array.from(n.values());
	}
	_mergeWindowBack(e) {
		for (let [t, n] of e) {
			let e = this._series.get(t);
			if (e) switch (e.windowStartMs = Math.min(e.windowStartMs, n.windowStartMs), e.exemplar = e.exemplar ?? n.exemplar, e.type) {
				case "count":
					e.total = (e.total ?? 0) + (n.total ?? 0);
					break;
				case "gauge": break;
				case "histogram": {
					let t = e.hist, r = n.hist;
					t.count += r.count, t.sum += r.sum, t.min = Math.min(t.min, r.min), t.max = Math.max(t.max, r.max);
					for (let e = 0; t.bucketCounts.length > e; e++) t.bucketCounts[e] += r.bucketCounts[e];
					break;
				}
			}
			else this._admitNewSeries() && this._series.set(t, n);
		}
	}
};
function ho(e, t) {
	if (e === t) return !0;
	if (e.length !== t.length) return !1;
	for (let n = 0; e.length > n; n++) if (e[n] !== t[n]) return !1;
	return !0;
}
function go(e) {
	return {
		bounds: e,
		count: 0,
		sum: 0,
		min: 1 / 0,
		max: -1 / 0,
		bucketCounts: Array(e.length + 1).fill(0)
	};
}
function _o(e) {
	return e ? { exemplars: [{
		filteredAttributes: [],
		timeUnixNano: fo(e.timeMs),
		asDouble: e.value,
		traceId: e.traceId,
		spanId: e.spanId
	}] } : {};
}
var vo = (t, { debugEnabled: n } = {}) => {
	let r = {
		_log(r, ...i) {
			let a;
			try {
				a = typeof window > "u" ? void 0 : window;
			} catch {
				return;
			}
			a && (e.DEBUG || a.POSTHOG_DEBUG || n) && !F(a.console) && a.console && ("__rrweb_original__" in a.console[r] ? a.console[r].__rrweb_original__ : a.console[r])(t, ...i);
		},
		debug(...e) {
			r._log("debug", ...e);
		},
		info(...e) {
			r._log("log", ...e);
		},
		warn(...e) {
			r._log("warn", ...e);
		},
		error(...e) {
			r._log("error", ...e);
		},
		critical(...e) {
			console.error(t, ...e);
		},
		uninitializedWarning(e) {
			r.error(`You must initialize PostHog before calling ${e}`);
		},
		createLogger: (e, n) => vo(`${t} ${e}`, n)
	};
	return r;
}, W = vo("[PostHog.js]"), yo = (e, t) => W.createLogger(e, t);
function bo(e, t) {
	M(e) && e.forEach(t);
}
function G(e, t) {
	if (!z(e)) {
		if (M(e)) e.forEach(t);
		else if (((e) => e instanceof FormData)(e)) e.forEach((e, n) => t(e, n));
		else for (let n in e) fe.call(e, n) && t(e[n], n);
	}
}
var K = function(e, ...t) {
	for (let n of t) for (let t in n) n[t] !== void 0 && (e[t] = n[t]);
	return e;
};
function xo(e) {
	let t = Object.keys(e), n = t.length, r = Array(n);
	for (; n--;) r[n] = [t[n], e[t[n]]];
	return r;
}
var So = function(e) {
	return function(...t) {
		try {
			return e.apply(this, t);
		} catch (e) {
			W.critical("Implementation error. Please turn on debug mode and open a ticket on https://app.posthog.com/home#panel=support%3Asupport%3A."), W.critical(e);
		}
	};
}, Co = function(e) {
	let t = {};
	return G(e, function(e, n) {
		(I(e) && e.length > 0 || B(e)) && (t[n] = e);
	}), t;
};
function wo(e) {
	let t = U({}, e);
	for (let n of [
		"name",
		"message",
		"stack",
		"cause",
		"errors"
	]) try {
		n in e && (t[n] = e[n]);
	} catch {}
	return t;
}
var To = [
	"herokuapp.com",
	"vercel.app",
	"netlify.app"
];
function Eo(e) {
	let t = e?.hostname;
	if (!I(t)) return !1;
	let n = t.split(".").slice(-2).join(".");
	for (let e of To) if (n === e) return !1;
	return !0;
}
function q(e, t, n, r) {
	let { capture: i = !1, passive: a = !0 } = r ?? {};
	e?.addEventListener(t, n, {
		capture: i,
		passive: a
	});
}
function Do(e) {
	return e.name === "ph_toolbar_internal";
}
var Oo = (e) => {
	if (a) {
		try {
			let t = e + "=", n = a.cookie.split(";").filter((e) => e.length);
			for (let e = 0; n.length > e; e++) {
				let r = n[e];
				for (; r.charAt(0) == " ";) r = r.substring(1, r.length);
				if (r.indexOf(t) === 0) return decodeURIComponent(r.substring(t.length, r.length));
			}
		} catch {}
		return null;
	}
}, ko = class e {
	constructor(e) {
		if (this.bytes = e, e.length !== 16) throw TypeError("not 128-bit length");
	}
	static fromFieldsV7(t, n, r, i) {
		if (!Number.isInteger(t) || !Number.isInteger(n) || !Number.isInteger(r) || !Number.isInteger(i) || 0 > t || 0 > n || 0 > r || 0 > i || t > 0xffffffffffff || n > 4095 || r > 1073741823 || i > 4294967295) throw RangeError("invalid field value");
		let a = /* @__PURE__ */ new Uint8Array(16);
		return a[0] = t / 2 ** 40, a[1] = t / 2 ** 32, a[2] = t / 2 ** 24, a[3] = t / 2 ** 16, a[4] = t / 256, a[5] = t, a[6] = 112 | n >>> 8, a[7] = n, a[8] = 128 | r >>> 24, a[9] = r >>> 16, a[10] = r >>> 8, a[11] = r, a[12] = i >>> 24, a[13] = i >>> 16, a[14] = i >>> 8, a[15] = i, new e(a);
	}
	toString() {
		let e = "";
		for (let t = 0; this.bytes.length > t; t++) e = e + (this.bytes[t] >>> 4).toString(16) + (15 & this.bytes[t]).toString(16), t !== 3 && t !== 5 && t !== 7 && t !== 9 || (e += "-");
		if (e.length !== 36) throw Error("Invalid UUIDv7 was generated");
		return e;
	}
	clone() {
		return new e(this.bytes.slice(0));
	}
	equals(e) {
		return this.compareTo(e) === 0;
	}
	compareTo(e) {
		for (let t = 0; 16 > t; t++) {
			let n = this.bytes[t] - e.bytes[t];
			if (n !== 0) return Math.sign(n);
		}
		return 0;
	}
}, Ao = class {
	generate() {
		let e = this.generateOrAbort();
		if (!F(e)) return e;
		{
			this._timestamp = 0;
			let e = this.generateOrAbort();
			if (F(e)) throw Error("Could not generate UUID after timestamp reset");
			return e;
		}
	}
	generateOrAbort() {
		let e = (() => {
			let e = Date.now();
			return B(e) && isFinite(e) ? Math.min(Math.max(Math.floor(e), 0), 0xffffffffffff) : 0;
		})();
		if (e > this._timestamp) this._timestamp = e, this._resetCounter();
		else {
			if (this._timestamp >= e + 1e4) return;
			this._counter++, this._counter > 4398046511103 && (this._timestamp++, this._resetCounter());
		}
		return ko.fromFieldsV7(this._timestamp, Math.trunc(this._counter / 2 ** 30), this._counter & 2 ** 30 - 1, this._random.nextUint32());
	}
	_resetCounter() {
		this._counter = 1024 * this._random.nextUint32() + (1023 & this._random.nextUint32());
	}
	constructor() {
		this._timestamp = 0, this._counter = 0, this._random = new No();
	}
}, jo = (e) => {
	if ("u" > typeof UUIDV7_DENY_WEAK_RNG && UUIDV7_DENY_WEAK_RNG) throw Error("no cryptographically strong RNG available");
	for (let t = 0; e.length > t; t++) e[t] = 65536 * Math.trunc(65536 * Math.random()) + Math.trunc(65536 * Math.random());
	return e;
}, Mo, No = class {
	nextUint32() {
		return this._buffer.length > this._cursor || ((Mo ??= "u" > typeof window && !F(window.crypto) && crypto.getRandomValues ? (e) => {
			try {
				return crypto.getRandomValues(e);
			} catch {
				return jo(e);
			}
		} : jo)(this._buffer), this._cursor = 0), this._buffer[this._cursor++];
	}
	constructor() {
		this._buffer = /* @__PURE__ */ new Uint32Array(8), this._cursor = 1 / 0;
	}
}, Po, Fo = () => Io().toString(), Io = () => (Po ||= new Ao()).generate(), Lo = "", Ro = /[a-z0-9][a-z0-9-]+\.[a-z]{2,}$/i, zo = null, J = {
	_is_supported() {
		if (!R(zo)) return zo;
		if (zo = !1, a) try {
			let e = `__ph_cookie_support_${Fo()}`;
			J._set(e, "xyz"), zo = Oo(e) === "\"xyz\"", J._remove(e);
		} catch {
			zo = !1;
		}
		return zo;
	},
	_error(e) {
		W.error("cookieStore error: " + e);
	},
	_get: Oo,
	_parse(e) {
		let t;
		try {
			t = JSON.parse(J._get(e)) || {};
		} catch {}
		return t;
	},
	_set(e, t, n, r, i) {
		if (!a) return !1;
		try {
			let o = "", s = "", c = function(e, t) {
				if (t) {
					let t = function(e, t = a) {
						if (Lo) return Lo;
						if (!t || ["localhost", "127.0.0.1"].includes(e)) return "";
						let n = e.split("."), r = Math.min(n.length, 8), i = "dmn_chk_" + Fo();
						for (; !Lo && r--;) {
							let e = n.slice(r).join("."), a = i + "=1;domain=." + e + ";path=/";
							t.cookie = a + ";max-age=3", t.cookie.includes(i) && (t.cookie = a + ";max-age=0", Lo = e);
						}
						return Lo;
					}(e);
					if (!t) {
						let n = ((e) => {
							let t = e.match(Ro);
							return t ? t[0] : "";
						})(e);
						n !== t && W.info("Warning: cookie subdomain discovery mismatch", n, t), t = n;
					}
					return t ? "; domain=." + t : "";
				}
				return "";
			}(a.location.hostname, r);
			if (n) {
				let e = /* @__PURE__ */ new Date();
				e.setTime(e.getTime() + 864e5 * n), o = "; expires=" + e.toUTCString();
			}
			i && (s = "; secure");
			let l = e + "=" + encodeURIComponent(JSON.stringify(t)) + o + "; SameSite=Lax; path=/" + c + s;
			return l.length > 3686.4 && W.warn("cookieStore warning: large cookie, len=" + l.length), a.cookie = l, !0;
		} catch {
			return !1;
		}
	},
	_remove(e, t) {
		if (a?.cookie && (!t || !R(Oo(e)))) try {
			J._set(e, "", -1, t);
		} catch {
			return;
		}
	}
}, Bo = null, Y = {
	_is_supported() {
		if (!R(Bo)) return Bo;
		let e = !0;
		if (F(n)) e = !1;
		else try {
			let t = "__mplssupport__";
			Y._set(t, "xyz"), Y._get(t) !== "\"xyz\"" && (e = !1), Y._remove(t);
		} catch {
			e = !1;
		}
		return e || W.error("localStorage unsupported; falling back to cookie store"), Bo = e, e;
	},
	_error(e) {
		W.error("localStorage error: " + e);
	},
	_get(e) {
		try {
			return n?.localStorage.getItem(e);
		} catch (e) {
			Y._error(e);
		}
		return null;
	},
	_parse(e) {
		try {
			return JSON.parse(Y._get(e)) || {};
		} catch {}
		return null;
	},
	_set(e, t) {
		try {
			return n?.localStorage.setItem(e, JSON.stringify(t)), !0;
		} catch (e) {
			Y._error(e);
		}
		return !1;
	},
	_remove(e) {
		try {
			n?.localStorage.removeItem(e);
		} catch (e) {
			Y._error(e);
		}
	}
}, Vo = [
	w,
	g,
	S,
	_,
	D,
	b,
	y,
	v,
	T
], Ho = [
	Kr,
	Gr,
	si,
	Cr,
	wi,
	Ci,
	Zr,
	vi
], Uo = (e) => e + "_cpm", Wo = [
	"__proto__",
	"constructor",
	"prototype"
], Go = (e) => {
	if (!P(e)) return {};
	let t = {};
	return Object.keys(e).forEach((n) => {
		Wo.indexOf(n) === -1 && (t[n] = e[n]);
	}), t;
}, Ko = (e, t = []) => {
	let n = {};
	return [...Ho, ...t].forEach((t) => {
		let r = e[t];
		F(r) || R(r) || r === "" || (n[t] = r);
	}), n;
}, qo = (e) => {
	let t = 5381, n = 2166136261;
	for (let r = 0; e.length > r; r++) {
		let i = e.charCodeAt(r);
		t = 33 * t ^ i, n = Math.imul(n ^ i, 16777619);
	}
	return e.length.toString(36) + "." + (t >>> 0).toString(36) + "." + (n >>> 0).toString(36);
}, Jo = (e, t) => ({
	p: t,
	f: qo(JSON.stringify(e))
}), Yo = (e, t) => {
	if (!t) return {
		properties: [],
		isValid: !1
	};
	try {
		let n = J._parse(Uo(e)), r = n?.f === qo(t) && M(n.p);
		return {
			properties: r ? n.p : [],
			isValid: r
		};
	} catch {
		return {
			properties: [],
			isValid: !1
		};
	}
}, Xo = (e, t) => t + "|" + (J._get(Uo(e)) || ""), Zo = {}, Qo = {
	_is_supported: () => !0,
	_error(e) {
		W.error("memoryStorage error: " + e);
	},
	_get: (e) => e in Zo ? Zo[e] : null,
	_parse: (e) => e in Zo ? Zo[e] : null,
	_set: (e, t) => (Zo[e] = t, !0),
	_remove(e) {
		delete Zo[e];
	}
}, $o = null, X = {
	_is_supported() {
		if (!R($o)) return $o;
		if ($o = !0, F(n)) $o = !1;
		else try {
			let e = "__support__";
			X._set(e, "xyz"), X._get(e) !== "\"xyz\"" && ($o = !1), X._remove(e);
		} catch {
			$o = !1;
		}
		return $o;
	},
	_error(e) {
		W.error("sessionStorage error: ", e);
	},
	_get(e) {
		try {
			return n?.sessionStorage.getItem(e);
		} catch (e) {
			X._error(e);
		}
		return null;
	},
	_parse(e) {
		try {
			return JSON.parse(X._get(e)) || null;
		} catch {}
		return null;
	},
	_set(e, t) {
		try {
			return n?.sessionStorage.setItem(e, JSON.stringify(t)), !0;
		} catch (e) {
			X._error(e);
		}
		return !1;
	},
	_remove(e) {
		try {
			n?.sessionStorage.removeItem(e);
		} catch (e) {
			X._error(e);
		}
	}
}, es = (e, t) => e.cookieless_mode === "always" || e.cookieless_mode === "on_reject" && t.isRejected(), ts = class {
	constructor(e) {
		this._instance = e;
	}
	get _config() {
		return this._instance.config;
	}
	get consent() {
		return this._getDnt() ? 0 : this._storedConsent;
	}
	isOptedOut() {
		return this._config.cookieless_mode === "always" || this.isRejected() || this.consent === -1 && this._config.cookieless_mode === "on_reject";
	}
	isOptedIn() {
		return !this.isOptedOut();
	}
	isExplicitlyOptedOut() {
		return this.consent === 0;
	}
	isRejected() {
		return this.consent === 0 || this.consent === -1 && this._config.opt_out_capturing_by_default;
	}
	optInOut(e) {
		this._storage._set(this._storageKey, +!!e, this._config.cookie_expiration, this._config.cross_subdomain_cookie, this._config.secure_cookie);
	}
	reset() {
		this._storage._remove(this._storageKey, this._config.cross_subdomain_cookie);
	}
	get _storageKey() {
		let { token: e, opt_out_capturing_cookie_prefix: t, consent_persistence_name: n } = this._instance.config;
		return n || (t ? t + e : "__ph_opt_in_out_" + e);
	}
	get _storedConsent() {
		let e = this._storage._get(this._storageKey);
		return we(e) ? 1 : A(Te, e) ? 0 : -1;
	}
	get _storage() {
		let e = this._config.opt_out_capturing_persistence_type, t = e === "localStorage" ? Y : J, n = t._is_supported() ? t : Qo;
		if (!this._persistentStore || this._persistentStore !== n) {
			this._persistentStore = n;
			let t = e === "localStorage" ? J : Y;
			t._get(this._storageKey) && (this._persistentStore._get(this._storageKey) || this.optInOut(we(t._get(this._storageKey))), t._remove(this._storageKey, this._config.cross_subdomain_cookie));
		}
		return this._persistentStore;
	}
	_getDnt() {
		return !!this._config.respect_dnt && [
			i?.doNotTrack,
			i?.msDoNotTrack,
			p.doNotTrack,
			i?.globalPrivacyControl
		].some((e) => we(e));
	}
};
function ns(e, t) {
	var n;
	let r = e == null || (n = e.config) == null ? void 0 : n.get_current_url;
	if (!N(r)) return t;
	try {
		let e = r(t);
		return I(e) && e ? e : t;
	} catch (e) {
		return W.error("Error in get_current_url, falling back to window.location.href", e), t;
	}
}
function rs(e) {
	return e instanceof Element && (e.id === "__POSTHOG_TOOLBAR__" || !!e.closest?.call(e, ".toolbar-global-fade-container"));
}
function is(e) {
	return !!e && e.nodeType === 1;
}
function as(e, t) {
	return !!e && !!e.tagName && e.tagName.toLowerCase() === t.toLowerCase();
}
function os(e) {
	return !!e && e.nodeType === 3;
}
function ss(e) {
	return !!e && e.nodeType === 11 && is(e.host);
}
function cs(e) {
	return e ? j(e).split(/\s+/) : [];
}
function ls(e, t) {
	let n = function(e) {
		var t;
		let n = typeof window > "u" ? void 0 : window, r = n == null || (t = n.location) == null ? void 0 : t.href;
		return F(r) ? void 0 : ns(e, r);
	}(t);
	return !!(n && e && e.some((e) => n.match(e)));
}
function us(e) {
	let t = "";
	switch (typeof e.className) {
		case "string":
			t = e.className;
			break;
		case "object":
			t = (e.className && "baseVal" in e.className ? e.className.baseVal : null) || e.getAttribute("class") || "";
			break;
		default: t = "";
	}
	return cs(t);
}
function ds(e) {
	return z(e) ? null : j(e).split(/(\s+)/).filter((e) => Hs(e)).join("").replace(/[\r\n]/g, " ").replace(/[ ]+/g, " ").substring(0, 255);
}
function fs(e) {
	let t = "";
	return Ns(e) && !Ps(e) && e.childNodes && e.childNodes.length && G(e.childNodes, function(e) {
		os(e) && e.textContent && (t += ds(e.textContent) ?? "");
	}), j(t);
}
function ps(e) {
	return F(e.target) ? e.srcElement || null : e.target?.shadowRoot ? e.composedPath()[0] || null : e.target || null;
}
var ms = [
	"a",
	"button",
	"form",
	"input",
	"select",
	"textarea",
	"label"
];
function hs(e, t) {
	let n = e.matches || e.matchesSelector || e.msMatchesSelector || e.mozMatchesSelector || e.webkitMatchesSelector || e.oMatchesSelector;
	try {
		return !!n && n.call(e, t);
	} catch {
		return !1;
	}
}
function gs(e, t) {
	if (F(t)) return !0;
	for (let n of e) if (t.some((e) => hs(n, e))) return !0;
	return !1;
}
function _s(e) {
	let t = e.parentNode;
	return !(!t || !is(t)) && t;
}
var vs = [".ph-no-autocapture", "[data-ph-no-autocapture]"], ys = [
	"next",
	"previous",
	"prev",
	">",
	"<",
	"→",
	"←",
	"›",
	"‹",
	"»",
	"«",
	"▶",
	"◀",
	"❯",
	"❮"
], bs = [
	...ys,
	"+",
	"-",
	"−",
	"–"
], xs = bs.length + 10, Ss = [
	"button",
	"a",
	"input",
	"select",
	"textarea",
	"label"
], Cs = [
	"button",
	"link",
	"tab",
	"menuitem",
	"option"
], ws = (e, t) => /[a-z0-9]/i.test(t) ? A(bs, t) ? RegExp(`\\b${t}\\b`).test(e) : e.includes(t) : e === t, Ts = (e) => A(Ss, e.tagName.toLowerCase()) || A(Cs, (e.getAttribute("role") || "").toLowerCase());
function Es(e) {
	let t = "", n = "", r = (e) => {
		is(e) && Ns(e) && !Ps(e) && (t += ` ${fs(e)}`, n = n || e.getAttribute("aria-label") || "", G(e.childNodes, r));
	};
	r(e), t = j(t.replace(/\s+/g, " "));
	let i = (Hs(t) ? t : "").toLowerCase();
	return {
		safeText: i,
		ariaLabel: j(e.getAttribute("aria-label") || (i ? "" : n)).toLowerCase()
	};
}
var Ds = [".ph-no-rageclick", ".ph-no-capture"], Os = [
	"",
	"text",
	"search",
	"email",
	"password",
	"url",
	"tel",
	"number"
];
function ks(e, t) {
	if (!(typeof window < "u" && window) || As(e)) return !1;
	let n, r, i;
	var a;
	if (V(t) ? (n = !!t && Ds, r = void 0, i = !1) : (n = t?.css_selector_ignorelist ?? Ds, r = t?.content_ignorelist, i = (a = t?.ignore_text_selection) != null && a), !1 === n || i && function(e) {
		return !(!e || !is(e)) && (!!as(e, "textarea") || (as(e, "input") ? A(Os, (e.getAttribute("type") || "").toLowerCase()) : function(e) {
			if (e.isContentEditable) return !0;
			let t = e.getAttribute?.call(e, "contenteditable");
			return t === "true" || t === "";
		}(e)));
	}(e)) return !1;
	let { targetElementList: o, isComplete: s } = js(e, !1);
	return !(!s || r && function(e, { safeText: t, ariaLabel: n }) {
		let r;
		if (!0 === e) r = ys;
		else {
			if (!M(e)) return !1;
			if (e.length > xs) return W.error(`[PostHog] content_ignorelist array cannot exceed ${xs} items. Use css_selector_ignorelist for more complex matching.`), !1;
			r = e.map((e) => e.toLowerCase());
		}
		return r.some((e) => ws(t, e) || ws(n, e));
	}(r, function(e, t) {
		for (let e of t) if (Ts(e)) return Es(e);
		for (let e of t) {
			try {
				if (window?.getComputedStyle(e).getPropertyValue("cursor") !== "pointer") break;
			} catch {
				break;
			}
			let t = Es(e);
			if (t.safeText || t.ariaLabel) return t;
		}
		return Es(e);
	}(e, o)) || gs(o, n));
}
var As = (e) => !e || as(e, "html") || !is(e), js = (e, t) => {
	let n = typeof window > "u" ? void 0 : window;
	if (!n || As(e)) return {
		parentIsUsefulElement: !1,
		targetElementList: [],
		isComplete: !1
	};
	let r = !1, i = [e], a = e, o = /* @__PURE__ */ new Set([e]);
	for (; !as(a, "body");) {
		let e = a.assignedSlot || a.parentNode, s = ss(e) ? e.host : e && is(e) ? e : null;
		if (!s) break;
		if (o.has(s) || o.size >= 1e3) return {
			parentIsUsefulElement: r,
			targetElementList: i,
			isComplete: !1
		};
		if (o.add(s), ss(e)) i.push(s), a = s;
		else {
			if (t || ms.indexOf(s.tagName.toLowerCase()) > -1) r = !0;
			else try {
				let e = n.getComputedStyle(s);
				e && e.getPropertyValue("cursor") === "pointer" && (r = !0);
			} catch {}
			i.push(s), a = s;
		}
	}
	return {
		parentIsUsefulElement: r,
		targetElementList: i,
		isComplete: !0
	};
};
function Ms(e) {
	let t = /* @__PURE__ */ new Set(), n = 0, r = e;
	for (; r;) {
		if (n++ >= 1e3 || t.has(r)) return !0;
		t.add(r);
		let e = us(r);
		if (A(e, "ph-sensitive") || A(e, "ph-no-capture")) return !0;
		let i = r.assignedSlot || r.parentNode;
		r = ss(i) ? i.host : i && is(i) ? i : null;
	}
	return !1;
}
function Ns(e) {
	if (Ms(e)) return !1;
	if (A(us(e), "ph-include")) return !0;
	let t = e.type || "";
	if (I(t)) switch (t.toLowerCase()) {
		case "hidden":
		case "password": return !1;
	}
	let n = e.name || e.id || "";
	return !I(n) || !/^cc|cardnum|ccnum|creditcard|csc|cvc|cvv|exp|pass|pwd|routing|seccode|securitycode|securitynum|socialsec|socsec|ssn/i.test(n.replace(/[^a-zA-Z0-9]/g, ""));
}
function Ps(e) {
	return !!(as(e, "input") && ![
		"button",
		"checkbox",
		"submit",
		"reset"
	].includes(e.type) || as(e, "select") || as(e, "textarea") || e.getAttribute("contenteditable") === "true");
}
var Fs = /* @__PURE__ */ RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"), Is = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g, Ls = [
	16,
	15,
	14,
	13
], Rs = /* @__PURE__ */ RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"), zs = /* @__PURE__ */ RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"), Bs = /[0-9A-Za-z_]/;
function Vs(e) {
	let t = 0, n = !1;
	for (let r = e.length - 1; r >= 0; r--) {
		let i = e.charCodeAt(r) - 48;
		n && (i *= 2, i > 9 && (i -= 9)), t += i, n = !n;
	}
	return t % 10 == 0;
}
function Hs(e, t = !0) {
	return !(z(e) || I(e) && (e = j(e), (t ? Fs.test((e || "").replace(/[- ]/g, "")) : function(e) {
		let t;
		for (Is.lastIndex = 0; t = Is.exec(e);) {
			let e = t[2];
			if (!e) continue;
			let n = e.replace(/[- ]/g, "");
			for (let e = 0; n.length > e; e++) for (let t of Ls) {
				let r = e + t;
				if (n.length >= r) {
					let t = n.slice(e, r);
					if (Fs.test(t) && Vs(t)) return !0;
				}
			}
		}
		return !1;
	}(e)) || (t ? Rs.test(e) : function(e) {
		let t;
		for (zs.lastIndex = 0; t = zs.exec(e);) {
			let e = t[1], n = t[3];
			if (!(e && n && Bs.test(e) && Bs.test(n))) return !0;
		}
		return !1;
	}(e))));
}
function Us(e) {
	let t = fs(e);
	return t = `${t} ${Ws(e)}`.trim(), Hs(t) ? t : "";
}
function Ws(e) {
	let t = "";
	return e && e.childNodes && e.childNodes.length && G(e.childNodes, function(e) {
		if (e && e.tagName?.toLowerCase() === "span") try {
			let n = fs(e);
			t = `${t} ${n}`.trim(), e.childNodes && e.childNodes.length && (t = `${t} ${Ws(e)}`.trim());
		} catch (e) {
			W.error("[AutoCapture]", e);
		}
	}), t;
}
function Gs(e) {
	return e.replace(/"|\\"/g, "\\\"");
}
function Ks(e) {
	let t = e.attr__class;
	if (t) return M(t) ? t : cs(t);
}
var qs = yo("[Dead Clicks]"), Js = () => !0, Ys = (e) => {
	let t = !!e.instance.persistence?.get_property(ri), n = e.instance.config.capture_dead_clicks;
	return V(n) ? n : !!P(n) || t;
}, Xs = class {
	get lazyLoadedDeadClicksAutocapture() {
		return this._lazyLoadedDeadClicksAutocapture;
	}
	constructor(e, t, n) {
		this.instance = e, this.isEnabled = t, this.onCapture = n, this.startIfEnabledOrStop();
	}
	onRemoteConfig(e) {
		if (!e.ok) return;
		let t = e.config;
		"captureDeadClicks" in t && (this.instance.persistence && this.instance.persistence.register({ [ri]: t.captureDeadClicks }), this.startIfEnabledOrStop());
	}
	startIfEnabledOrStop() {
		this.isEnabled(this) ? this._loadScript(() => {
			this._start();
		}) : this.stop();
	}
	_loadScript(e) {
		var t;
		p.__PosthogExtensions__?.initDeadClicksAutocapture ? e() : (t = m(this.instance)) == null || t(this.instance, "dead-clicks-autocapture", (t) => {
			t ? qs.error("failed to load script", t) : e();
		});
	}
	_start() {
		if (a) {
			if (!this._lazyLoadedDeadClicksAutocapture && p.__PosthogExtensions__?.initDeadClicksAutocapture) {
				let e = P(this.instance.config.capture_dead_clicks) ? U({}, this.instance.config.capture_dead_clicks) : {};
				e.__onCapture = this.onCapture, this.onCapture && (e.capture_dead_swipes = !1), this._lazyLoadedDeadClicksAutocapture = p.__PosthogExtensions__.initDeadClicksAutocapture(this.instance, e), this._lazyLoadedDeadClicksAutocapture.start(a), qs.info("starting...");
			}
		} else qs.error("`document` not found. Cannot start.");
	}
	stop() {
		this._lazyLoadedDeadClicksAutocapture && (this._lazyLoadedDeadClicksAutocapture.stop(), this._lazyLoadedDeadClicksAutocapture = void 0, qs.info("stopping..."));
	}
}, Zs = yo("[SegmentIntegration]");
function Qs(e, t, n = !0) {
	let r = e.config.segment;
	if (!r) return t();
	let { analytics: i, filterProperties: a } = ((e) => N(e.register))(o = r) ? { analytics: o } : o;
	var o;
	(function(e, t, n, r) {
		let i = (t) => {
			let i = () => t.anonymousId() || Fo();
			e.config.get_device_id = i, r && t.id() && (e.register({
				distinct_id: t.id(),
				$device_id: i()
			}), e.persistence.set_property(vi, Mi)), n(r ? void 0 : t.anonymousId() || void 0);
		}, a = t.user();
		"then" in a && N(a.then) ? a.then(i) : i(a);
	})(e, i, (n) => {
		i.register(((e, t, { filterProperties: n } = {}) => {
			typeof Promise < "u" && Promise.resolve || Zs.warn("This browser does not have Promise support, and can not use the segment integration");
			let r = (r, i) => {
				if (!i) return r;
				let a = !!t && r.event.anonymousId === t && !r.event.userId;
				a || r.event.userId || r.event.anonymousId === e.get_distinct_id() || (Zs.info("No userId set, resetting PostHog"), e.reset()), a || (t = void 0), r.event.userId && r.event.userId !== e.get_distinct_id() && (Zs.info("UserId set, identifying with PostHog"), e.identify(r.event.userId));
				let o = e.calculateEventProperties(i, r.event.properties);
				if (!z(n)) {
					let e = r.event.properties || {}, t = {};
					for (let n of Object.keys(o)) fe.call(e, n) || (t[n] = o[n]);
					let i = ((e, t) => {
						let n = M(e) ? e : [e], r = U({}, t);
						for (let e of n) try {
							if (r = e(r), z(r)) return null;
						} catch (e) {
							return Zs.error("Error in Segment filterProperties:", e), null;
						}
						return r;
					})(n, t);
					if (z(i)) return r;
					o = i;
				}
				return r.event.properties = Object.assign({}, o, r.event.properties), r;
			};
			return {
				name: "PostHog JS",
				type: "enrichment",
				version: "1.0.0",
				isLoaded() {
					return !0;
				},
				load() {
					return Promise.resolve();
				},
				track(e) {
					return r(e, e.event.event);
				},
				page(e) {
					return r(e, Fi);
				},
				identify(e) {
					return r(e, Li);
				},
				screen(e) {
					return r(e, "$screen");
				}
			};
		})(e, n, { filterProperties: a })).then(() => {
			t();
		}, (e) => {
			Zs.error("Failed to register the Segment integration", e), t();
		});
	}, n);
}
var $s = "posthog-js";
function ec(e, { organization: t, projectId: n, prefix: r, severityAllowList: i = ["error"], sendExceptionsToPostHog: a = !0 } = {}) {
	return (o) => {
		if (i !== "*" && !i.includes(o.level) || !e.__loaded) return o;
		o.tags ||= {};
		let s = e.requestRouter.endpointFor("ui", `/project/${e.config.token}/person/${e.get_distinct_id()}`);
		o.tags["PostHog Person URL"] = s, function(e) {
			let t = e.get_property(li);
			return P(t) && t.sessionId === e.get_session_id() && B(t.size) && t.size > 0;
		}(e) && (o.tags["PostHog Recording URL"] = e.get_session_replay_url({ withTimestamp: !0 }));
		let c = o.exception?.values || [], l = c.map((e) => U(U({}, e), {}, { stacktrace: e.stacktrace ? U(U({}, e.stacktrace), {}, {
			type: "raw",
			frames: (e.stacktrace.frames || []).map((e) => U(U({}, e), {}, { platform: "web:javascript" }))
		}) : void 0 })), u = {
			$exception_message: c[0]?.value || o.message,
			$exception_type: c[0]?.type,
			$exception_level: o.level,
			$exception_list: l,
			$sentry_event_id: o.event_id,
			$sentry_exception: o.exception,
			$sentry_exception_message: c[0]?.value || o.message,
			$sentry_exception_type: c[0]?.type,
			$sentry_tags: o.tags
		};
		var d;
		return t && n && (u.$sentry_url = (r || "https://sentry.io/organizations/") + t + "/issues/?project=" + n + "&query=" + o.event_id), a && ((d = e.exceptions) == null || d.sendExceptionEvent(u)), o;
	};
}
var tc = class {
	constructor(e, t, n, r, i, a) {
		this.name = $s, this.setupOnce = function(o) {
			o(ec(e, {
				organization: t,
				projectId: n,
				prefix: r,
				severityAllowList: i,
				sendExceptionsToPostHog: a == null || a
			}));
		};
	}
}, nc = class {
	constructor(e) {
		this._onSessionIdChange = (e, t, n) => {
			n && (n.noSessionId || n.activityTimeout || n.sessionPastMaximumLength || n.crossTabAdoption) && (W.info("[PageViewManager] Session rotated, clearing pageview state", {
				sessionId: e,
				changeReason: n
			}), this._currentPageview = void 0, this._instance.scrollManager.resetContext());
		}, this._instance = e, this._setupSessionRotationHandler();
	}
	_setupSessionRotationHandler() {
		this._unsubscribeSessionId = this._instance.sessionManager?.onSessionId(this._onSessionIdChange);
	}
	destroy() {
		var e;
		(e = this._unsubscribeSessionId) == null || e.call(this), this._unsubscribeSessionId = void 0;
	}
	doPageView(e, t) {
		let r = this._previousPageViewProperties(e, t);
		return this._currentPageview = {
			pathname: n?.location.pathname ?? "",
			pageViewId: t,
			timestamp: e
		}, this._instance.scrollManager.resetContext(), r;
	}
	doPageLeave(e) {
		return this._previousPageViewProperties(e, this._currentPageview?.pageViewId);
	}
	doEvent() {
		return { $pageview_id: this._currentPageview?.pageViewId };
	}
	_previousPageViewProperties(e, t) {
		let n = this._currentPageview;
		if (!n) return { $pageview_id: t };
		let r = {
			$pageview_id: t,
			$prev_pageview_id: n.pageViewId
		}, i = this._instance.scrollManager.getContext();
		if (i && !this._instance.config.disable_scroll_properties) {
			let { maxScrollHeight: e, lastScrollY: t, maxScrollY: n, maxContentHeight: a, lastContentY: o, maxContentY: s } = i;
			if (!(F(e) || F(t) || F(n) || F(a) || F(o) || F(s))) {
				e = Math.ceil(e), t = Math.ceil(t), n = Math.ceil(n), a = Math.ceil(a), o = Math.ceil(o), s = Math.ceil(s);
				let i = e > 1 ? Ae(t / e, 0, 1, W) : 1, c = e > 1 ? Ae(n / e, 0, 1, W) : 1, l = a > 1 ? Ae(o / a, 0, 1, W) : 1, u = a > 1 ? Ae(s / a, 0, 1, W) : 1;
				r = K(r, {
					$prev_pageview_last_scroll: t,
					$prev_pageview_last_scroll_percentage: i,
					$prev_pageview_max_scroll: n,
					$prev_pageview_max_scroll_percentage: c,
					$prev_pageview_last_content: o,
					$prev_pageview_last_content_percentage: l,
					$prev_pageview_max_content: s,
					$prev_pageview_max_content_percentage: u
				});
			}
		}
		return n.pathname && (r.$prev_pageview_pathname = n.pathname), n.timestamp && (r.$prev_pageview_duration = (e.getTime() - n.timestamp.getTime()) / 1e3), r;
	}
}, rc = ["flags", "surveys"], ic = {
	[Wr]: { exposure: "hidden" },
	[Jr]: { exposure: "hidden" },
	[Yr]: { exposure: "hidden" },
	[ei]: { exposure: "hidden" },
	[Zr]: { exposure: "hidden" },
	[$r]: { exposure: "hidden" },
	[re]: { exposure: "event" },
	[ti]: { exposure: "hidden" },
	[ni]: { exposure: "hidden" },
	[ai]: { exposure: "hidden" },
	[ie]: { exposure: "event" },
	[sr]: { exposure: "hidden" },
	[cr]: { exposure: "event" },
	[te]: { exposure: "event" },
	[ri]: { exposure: "event" },
	[ii]: { exposure: "hidden" },
	[ne]: { exposure: "event" },
	[_r]: { exposure: "hidden" },
	[oi]: { exposure: "hidden" },
	[si]: { exposure: "hidden" },
	[Cr]: { exposure: "event" },
	[vr]: {
		exposure: "event",
		shouldSkipFromEventProperties: (e) => R(e)
	},
	[wr]: { exposure: "event" },
	[Tr]: { exposure: "event" },
	[Er]: { exposure: "event" },
	[ci]: { exposure: "event" },
	[li]: { exposure: "hidden" },
	[S]: {
		exposure: "hidden",
		storageGroup: "flags"
	},
	[g]: {
		exposure: "hidden",
		storageGroup: "flags"
	},
	[h]: { exposure: "hidden" },
	[_]: {
		exposure: "hidden",
		storageGroup: "flags"
	},
	[D]: {
		exposure: "hidden",
		storageGroup: "flags"
	},
	[b]: {
		exposure: "hidden",
		storageGroup: "flags",
		volatile: !0
	},
	[x]: {
		exposure: "hidden",
		storageGroup: "flags"
	},
	[O]: { exposure: "hidden" },
	[k]: { exposure: "hidden" },
	[w]: { exposure: "hidden" },
	[C]: { exposure: "hidden" },
	[Rr]: {
		exposure: "hidden",
		storageGroup: "surveys"
	},
	[zr]: {
		exposure: "hidden",
		storageGroup: "surveys",
		volatile: !0
	},
	[Vr]: { exposure: "event" },
	[Hr]: { exposure: "hidden" },
	[Ur]: { exposure: "hidden" },
	[di]: { exposure: "hidden" },
	[fi]: { exposure: "hidden" },
	[pi]: { exposure: "hidden" },
	[mi]: { exposure: "event" },
	[hi]: { exposure: "event" },
	[gi]: { exposure: "event" },
	[_i]: { exposure: "event" },
	[T]: { exposure: "hidden" },
	[E]: { exposure: "hidden" },
	[ui]: { exposure: "event" },
	[v]: { exposure: "hidden" },
	[y]: {
		exposure: "hidden",
		storageGroup: "flags",
		volatile: !0
	},
	[vi]: { exposure: "hidden" },
	[yi]: { exposure: "hidden" },
	[bi]: { exposure: "hidden" },
	[xi]: { exposure: "hidden" },
	[Si]: { exposure: "hidden" },
	[Ci]: { exposure: "hidden" },
	[wi]: { exposure: "hidden" },
	[yr]: { exposure: "event" },
	[br]: { exposure: "event" },
	[xr]: { exposure: "event" },
	[Sr]: { exposure: "event" },
	[Di]: { exposure: "event" },
	[Oi]: { exposure: "event" },
	[ki]: { exposure: "hidden" },
	[Ai]: { exposure: "hidden" },
	[Dr]: { exposure: "hidden" },
	[Or]: { exposure: "hidden" },
	[kr]: { exposure: "hidden" },
	[Ar]: { exposure: "hidden" },
	[jr]: { exposure: "hidden" },
	[Mr]: { exposure: "hidden" },
	[Nr]: { exposure: "hidden" },
	[Pr]: { exposure: "event" }
}, ac = [
	["$posthog_sr_group_event_trigger_", { exposure: "hidden" }],
	["$posthog_sr_group_url_trigger_", { exposure: "hidden" }],
	["$posthog_sr_group_sampling_", { exposure: "hidden" }]
], oc = (e) => {
	let t = ic[e];
	if (t) return t;
	for (let [t, n] of ac) if (e.indexOf(t) === 0) return n;
};
function sc() {
	try {
		return Intl.DateTimeFormat().resolvedOptions().timeZone;
	} catch {
		return;
	}
}
var cc = (e) => {
	let t = (typeof document > "u" ? void 0 : document)?.createElement("a");
	return F(t) ? null : (t.href = e, t);
}, lc = "<masked>", uc = [
	"gclid",
	"gclsrc",
	"dclid",
	"gbraid",
	"wbraid",
	"fbclid",
	"msclkid",
	"twclid",
	"li_fat_id",
	"igshid",
	"ttclid",
	"rdt_cid",
	"epik",
	"qclid",
	"sccid",
	"oppref",
	"bfcid",
	"irclid",
	"_kx"
], dc = ["ScCid", "SsCid"], fc = [
	...uc,
	...dc,
	"sscid"
], pc = function(e, t, n) {
	if (!e || !t || !t.length) return e;
	let r = e.split(/#(.*)/), i = r[1], a = (r[0] || "").split(/\?(.*)/), o = a[1], s = a[0], c = (o || "").split("&"), l = [];
	for (let e = 0; c.length > e; e++) {
		let r = c[e].split("?"), i = 0;
		for (; r.length > i && !t.includes(r[i].split("=")[0]);) i++;
		l.push(r.length > i ? r.slice(0, i).concat(r[i].split("=")[0] + "=" + n).join("?") : c[e]);
	}
	let u = s;
	return o != null && (u += "?" + l.join("&")), i != null && (u += "#" + i), u;
}, mc = () => {
	try {
		return "u" > typeof window && !1 !== window.navigator.onLine;
	} catch {
		return !1;
	}
}, hc = (e, t) => e >= t && mc(), gc = (e, t, n, r) => {
	if (e === 0) {
		if (mc()) {
			let e = t + 1;
			return e === n && r(), e;
		}
		return t;
	}
	return 0;
}, _c = (e, t) => {
	try {
		let n;
		return JSON.stringify(e, (e, t) => be(t) ? (n ??= /* @__PURE__ */ new WeakMap(), n.has(t) || n.set(t, wo(t)), n.get(t)) : typeof t == "bigint" ? t.toString() : t, t);
	} catch {
		return ue(e);
	}
}, vc = function(e, t) {
	let n = ((e.split("#")[0] || "").split(/\?(.*)/)[1] || "").replace(/^\?+/g, "").split("&"), r;
	for (let e = 0; n.length > e; e++) {
		let i = n[e].split(/=(.*)/);
		if (i[0] === t) {
			r = i;
			break;
		}
	}
	if (!M(r) || 2 > r.length) return "";
	{
		let e = r[1].replace(/\+/g, " ");
		try {
			e = decodeURIComponent(e);
		} catch {
			W.error("Skipping decoding for malformed query param: " + e);
		}
		return e;
	}
}, yc = function(e, t) {
	let n = e.match(RegExp(t + "=([^&]*)"));
	return n ? n[1] : null;
}, bc = { sccid: dc }, xc = [
	"utm_source",
	"utm_medium",
	"utm_campaign",
	"utm_content",
	"utm_term",
	"gad_source",
	"mc_cid",
	...uc
], Sc = ["li_fat_id"];
function Cc(e, t, n) {
	if (!a) return {};
	let r = t ? [...fc, ...n || []] : [], i = wc(pc(a.URL, r, lc), e);
	return K(function() {
		let e = {};
		return G(Sc, function(t) {
			let n = Oo(t);
			e[t] = n || null;
		}), e;
	}(), i);
}
function wc(e, t) {
	let n = xc.concat(t || []), r = {};
	return G(n, function(t) {
		let n = vc(e, t);
		!n && fe.call(bc, t) && bo(bc[t], function(t) {
			n ||= vc(e, t);
		}), r[t] = n || null;
	}), r;
}
function Tc(e) {
	let t = function(e) {
		return e ? e.search("https?://(.*)google.([^/?]*)") === 0 ? "google" : e.search("https?://(.*)bing.com") === 0 ? "bing" : e.search("https?://(.*)yahoo.com") === 0 ? "yahoo" : e.search("https?://(.*)duckduckgo.com") === 0 ? "duckduckgo" : null : null;
	}(e), n = t == "yahoo" ? "p" : "q", r = {};
	if (!R(t)) {
		r.$search_engine = t;
		let e = a ? vc(a.referrer, n) : "";
		e.length && (r.ph_keyword = e);
	}
	return r;
}
function Ec() {
	return navigator.language || navigator.userLanguage;
}
function Dc() {
	let e = Ec();
	return typeof e == "string" ? e.split("-")[0] : void 0;
}
var Oc = "$direct";
function kc() {
	return a?.referrer || Oc;
}
function Ac(e, t, n = !1) {
	let r = e ? [...fc, ...t || []] : [], i = (n ? Ut(o?.href) : o?.href)?.substring(0, 1e3);
	return {
		r: kc().substring(0, 1e3),
		u: i ? pc(i, r, lc) : void 0
	};
}
function jc(e, t = !1, n, r) {
	let { r: i, u: a } = e, o = t ? Ut(a) : a, s = o && n ? pc(o, [...fc, ...r || []], lc) : o, c = {
		$referrer: i,
		$referring_domain: i == null ? void 0 : i == Oc ? Oc : cc(i)?.host
	};
	if (s) {
		c.$current_url = s;
		let e = cc(s);
		c.$host = e?.host, c.$pathname = e?.pathname, K(c, wc(s));
	}
	return i && K(c, Tc(i)), c;
}
function Mc() {
	try {
		return (/* @__PURE__ */ new Date()).getTimezoneOffset();
	} catch {
		return;
	}
}
var Nc = {
	flags: y,
	surveys: zr
}, Pc = [
	"cookie",
	"localstorage",
	"localstorage+cookie",
	"sessionstorage",
	"memory"
], Fc = (e) => `${e}_cookie_identity_change_pending`, Ic = (e) => {
	let t = "", n = 0;
	for (let r of e) {
		let e = encodeURIComponent(JSON.stringify(r).slice(1, -1)).length;
		if (n + e > 1e3) break;
		t += r, n += e;
	}
	return t;
}, Lc = "main", Rc = [
	S,
	g,
	_,
	D,
	b,
	y,
	x,
	w
], zc = (e) => Rc.indexOf(e) !== -1, Bc = [Zr, $r], Vc = (e) => Bc.indexOf(e) !== -1, Hc = (e, t) => {
	try {
		return JSON.stringify(e) === JSON.stringify(t);
	} catch {
		return e === t;
	}
}, Uc = (e) => {
	if (!e) return {};
	let t = JSON.parse(e);
	return P(t) ? t : {};
}, Wc = (e) => {
	let t = e[_];
	return P(t) ? U(U({}, e), {}, { [_]: Object.fromEntries(Object.entries(t).map(([e, t]) => {
		if (!P(t) || !("value" in t) || t.metadata?.config_version !== 1) return [e, t];
		let n = U(U({}, t), {}, { metadata: U({}, t.metadata) });
		delete n.value;
		for (let e of [
			"config_version",
			"rule_type",
			"rule_id",
			"variant_key",
			"forced_variant"
		]) delete n.metadata[e];
		return [e, n];
	})) }) : e;
}, Gc = (e, t) => {
	G(e, (n, r) => {
		let i = oc(r);
		i && i.exposure !== "event" || {}.hasOwnProperty.call(t, r) || delete e[r];
	});
}, Kc = class {
	constructor(e, t, r = !0, i = !e.cookieless_mode) {
		if (this._slotState = {}, this._splitStorageEligible = !1, this._storesIdentityInCookie = !1, this._splitStorage = !1, this._cookieIdentityChangePending = !1, this._cookieSyncSuppressed = !1, this._pendingCrossTabFeatureFlagChanges = /* @__PURE__ */ new Map(), this._storageMigrationInProgress = !1, this._localIdentityChangePending = !1, this._crossTabFeatureFlagIdentityMismatch = !1, this._metaIdentifierChangePending = /* @__PURE__ */ new Set(), this._crossTabFeatureFlagHandlers = /* @__PURE__ */ new Set(), this._config = e, this._ownsSplitStorage = r, this.props = {}, this._campaign_params_url = void 0, this._name = ((e) => {
			let t = "";
			return e.token && (t = e.token.replace(/\+/g, "PL").replace(/\//g, "SL").replace(/=/g, "EQ")), e.persistence_name ? "ph_" + e.persistence_name : "ph_" + t + "_posthog";
		})(e), this._disabled = e.disable_persistence || !!t, this._storage = this._buildStorage(e), this._splitStorage = this._resolveSplitStorage(e), this.load(i), this._markLoadedCrossTabFeatureFlagChangesPending(), e.debug && W.info("Persistence loaded", e.persistence, U({}, this.props)), this.update_config(e, e, t), this.save(), n) {
			let e = () => this.flush();
			q(n, "beforeunload", e, { capture: !1 }), q(n, "pagehide", e, { capture: !1 }), this._onStorage = (e) => {
				if (this._splitStorageEligible && (!e.storageArea || e.storageArea === n?.localStorage) && e.key) {
					if (e.key !== this._name) {
						if (this._splitStorage) {
							let t = rc.find((t) => e.key === this._groupEntryName(t));
							t && this._syncCrossTabFeatureFlagProperties(e.key, t);
						}
					} else this._syncCrossTabFeatureFlagProperties(e.key, Lc);
				}
			}, q(n, "storage", this._onStorage);
		}
	}
	reconcileFeatureFlagsBeforeMerge() {
		return !(this._disabled || this._cookieSyncSuppressed || this._storageMigrationInProgress) && this._reconcileCrossTabFeatureFlagPropertiesBeforeWrite();
	}
	markCrossTabFeatureFlagChanges(e) {
		Object.entries(e).forEach(([e, t]) => {
			let n = this._pendingCrossTabFeatureFlagChanges.get(e);
			if (!zc(e) || !0 === n) return;
			if (!0 === t) return void this._setCrossTabFeatureFlagChangesPending(e, !0);
			let r = new Set(n || []);
			t.forEach((e) => r.add(e)), r.size && this._setCrossTabFeatureFlagChangesPending(e, r);
		});
	}
	onCrossTabFeatureFlagChange(e) {
		return this._crossTabFeatureFlagHandlers.add(e), () => this._crossTabFeatureFlagHandlers.delete(e);
	}
	destroy() {
		this._onStorage && n && (n.removeEventListener("storage", this._onStorage), this._onStorage = void 0), this._crossTabFeatureFlagHandlers.clear();
	}
	_syncCrossTabFeatureFlagProperties(e, t, n = !0) {
		if (this._disabled) return !1;
		let r, i;
		try {
			if (i = Y._get(e), R(i)) {
				let e = this._slotWriteState(t);
				return e.storageValue = null, t === Lc ? this._mergeMetaIdentifierProperties({}) : e.persisted = !1, !1;
			}
			r = Uc(i);
		} catch {
			return !1;
		}
		t === Lc && this._mergeMetaIdentifierProperties(r);
		let a = t === Lc ? r : Y._parse(this._name);
		if (a && this._hasCrossTabFeatureFlagIdentityMismatch(a)) return !1;
		let o = this._mergeCrossTabFeatureFlagProperties(r, t, n);
		return t === Lc && this._splitStorage && !Hc(this._partitionProps().main, r) || this._rememberCrossTabStorageFingerprint(r, t, !0, i), o;
	}
	_hasCrossTabFeatureFlagIdentityMismatch(e) {
		let t = this.props[Gr], n = e[Gr];
		return !F(t) && !F(n) && t !== n;
	}
	_rememberCrossTabStorageFingerprint(e, t, n, r) {
		let i = this._slotWriteState(t);
		i.storageValue = r, t !== Lc && (i.persisted = n);
		try {
			i.fingerprint = this._entryFingerprint(e, t);
		} catch {
			i.fingerprint = void 0;
		}
	}
	_mergeCrossTabFeatureFlagProperties(e, t, n) {
		let r = !1;
		return Rc.forEach((n) => {
			let i = oc(n)?.storageGroup;
			if (t === Lc && this._splitStorage && i || t !== Lc && i !== t) return;
			let a = n in e, o = this._mergePendingCrossTabFeatureFlagChanges(n, a ? e[n] : void 0), s = this._pendingCrossTabFeatureFlagChanges.has(n) ? n in this.props : a;
			s === n in this.props && Hc(o, this.props[n]) || (s ? this._setProp(n, o, !1) : this._deleteProp(n, !1), r = !0);
		}), r && n && this._crossTabFeatureFlagHandlers.forEach((e) => e()), r;
	}
	_mergeMetaIdentifierProperties(e) {
		let t = this._storesIdentityInCookie && this._config.cookieWinsOnConflict ? [...Ho, ...this._config.cookie_persisted_properties || []] : [];
		Bc.forEach((n) => {
			this._metaIdentifierChangePending.has(n) || t.indexOf(n) !== -1 || (n in e ? Hc(e[n], this.props[n]) || this._setProp(n, e[n], !1) : n in this.props && this._deleteProp(n, !1));
		});
	}
	_metaIdentifierCookieSyncEnabled() {
		return this._storesIdentityInCookie && this._splitStorageEligible && !this._config.cookieWinsOnConflict;
	}
	_adoptMetaIdentifiersFromCookie() {
		if (!this._metaIdentifierCookieSyncEnabled()) return;
		let e, t;
		try {
			e = J._get(this._name) || void 0;
		} catch {
			return;
		}
		if (e && e !== this._lastSeenMetaIdentifierCookieValue) {
			this._lastSeenMetaIdentifierCookieValue = e;
			try {
				t = Go(JSON.parse(e));
			} catch {
				return;
			}
			Bc.forEach((e) => {
				!(e in t) || e in this.props || this._metaIdentifierChangePending.has(e) || this._setProp(e, t[e], !1);
			});
		}
	}
	_rememberMetaIdentifierCookieValue(e) {
		if (this._metaIdentifierCookieSyncEnabled()) try {
			let t = JSON.stringify(Ko(e, this._config.cookie_persisted_properties || [])), n = J._get(this._name) || void 0;
			n === t && (this._lastSeenMetaIdentifierCookieValue = n);
		} catch {}
	}
	_reconcileCrossTabFeatureFlagPropertiesBeforeWrite() {
		if (!this._splitStorageEligible) return !1;
		try {
			this._crossTabFeatureFlagIdentityMismatch = !1;
			let e = Y._get(this._name), t = this._slotWriteState(Lc), n, r = !1, i = !1;
			if (e !== t.storageValue) {
				if (R(e)) I(t.storageValue) && this._mergeMetaIdentifierProperties({}), t.storageValue = null;
				else {
					if (n = Uc(e), this._mergeMetaIdentifierProperties(n), this._crossTabFeatureFlagIdentityMismatch = !this._localIdentityChangePending && this._hasCrossTabFeatureFlagIdentityMismatch(n), this._crossTabFeatureFlagIdentityMismatch) return !1;
					i = this._mergeCrossTabFeatureFlagProperties(n, Lc, !1), !this._splitStorage || Hc(this._partitionProps().main, n) ? this._rememberCrossTabStorageFingerprint(n, Lc, !0, e) : t.storageValue = e, r = !0;
				}
			}
			return this._splitStorage && rc.forEach((e) => {
				let t = Y._get(this._groupEntryName(e)), a = this._slotWriteState(e), o = n || {}, s = r && Rc.some((t) => oc(t)?.storageGroup === e && t in o);
				if (t === a.storageValue && !s) return;
				if (R(t)) return a.storageValue = null, a.persisted = !1, void (s && (i = this._mergeCrossTabFeatureFlagProperties(o, e, !1) || i));
				let c = Uc(t);
				i = this._mergeCrossTabFeatureFlagProperties(c, e, !1) || i, this._rememberCrossTabStorageFingerprint(c, e, !0, t);
			}), i;
		} catch {
			return !1;
		}
	}
	_setCrossTabFeatureFlagChangesPending(e, t) {
		this._pendingCrossTabFeatureFlagChanges.set(e, t);
		let n = oc(e);
		n != null && n.volatile || (this._slotWriteState((this._splitStorage ? n?.storageGroup : void 0) || Lc).fingerprint = void 0, this._markGroupDirty(e));
	}
	_markAllCrossTabFeatureFlagChangesPending() {
		Rc.forEach((e) => this._pendingCrossTabFeatureFlagChanges.set(e, !0));
	}
	_markLoadedCrossTabFeatureFlagChangesPending() {
		if (this._splitStorageEligible) try {
			let e = Y._get(this._name), t = Uc(e);
			this._slotWriteState(Lc).storageValue = e, Rc.forEach((e) => {
				let n = this._splitStorage ? oc(e)?.storageGroup : void 0, r = n ? Y._get(this._groupEntryName(n)) : null;
				if (n) {
					let e = this._slotWriteState(n);
					e.storageValue = r, e.persisted = !R(r);
				}
				let i = n && !R(r) ? Uc(r) : t;
				e in this.props ? this._markPendingCrossTabFeatureFlagChanges(e, i[e], this.props[e]) : e in i && this._setCrossTabFeatureFlagChangesPending(e, !0);
			});
		} catch {}
	}
	_mergePendingCrossTabFeatureFlagChanges(e, t) {
		let n = this._pendingCrossTabFeatureFlagChanges.get(e);
		if (!n) return t;
		if (!0 === n) return this.props[e];
		if (e === "$active_feature_flags") {
			let r = new Set(M(t) ? t : []), i = new Set(M(this.props[e]) ? this.props[e] : []);
			return n.forEach((e) => i.has(e) ? r.add(e) : r.delete(e)), Array.from(r);
		}
		let r = P(t) ? U({}, t) : {}, i = P(this.props[e]) ? this.props[e] : {};
		return n.forEach((e) => {
			e in i ? r[e] = i[e] : delete r[e];
		}), r;
	}
	_markPendingCrossTabFeatureFlagChanges(e, t, n) {
		if (!zc(e)) return;
		let r = this._pendingCrossTabFeatureFlagChanges.get(e);
		if (!0 === r) return;
		let i = t;
		if (this._splitStorageEligible) try {
			let t = this._splitStorage ? oc(e)?.storageGroup : void 0, n = t ? this._groupEntryName(t) : this._name;
			i = Uc(Y._get(n))[e];
		} catch {}
		let a = new Set(r || []);
		if (e === "$active_feature_flags") {
			if (!F(t) && !M(t) || !F(i) && !M(i) || !M(n)) return void this._setCrossTabFeatureFlagChangesPending(e, !0);
			let r = new Set(t || []), o = new Set(i || []), s = new Set(n);
			(/* @__PURE__ */ new Set([...r, ...s])).forEach((e) => {
				r.has(e) !== s.has(e) && a.add(e);
			}), a.forEach((e) => {
				o.has(e) === s.has(e) && a.delete(e);
			});
		} else {
			if (!P(n)) return void (Hc(i, n) ? this._pendingCrossTabFeatureFlagChanges.delete(e) : this._setCrossTabFeatureFlagChangesPending(e, !0));
			{
				if (!F(t) && !P(t) || F(t) && me(n) && F(i)) return void this._setCrossTabFeatureFlagChangesPending(e, !0);
				let r = P(t) ? t : {}, o = P(i) ? i : {};
				(/* @__PURE__ */ new Set([...Object.keys(r), ...Object.keys(n)])).forEach((e) => {
					e in r == e in n && Hc(r[e], n[e]) || a.add(e);
				}), a.forEach((e) => {
					e in o == e in n && Hc(o[e], n[e]) && a.delete(e);
				});
			}
		}
		a.size ? this._setCrossTabFeatureFlagChangesPending(e, a) : this._pendingCrossTabFeatureFlagChanges.delete(e);
	}
	_saveDebounceMs() {
		let e = this._config?.persistence_save_debounce_ms;
		return B(e) && e > 0 ? e : 0;
	}
	_rememberCurrentCookieProperties(e) {
		if (this._config.cookieWinsOnConflict && this._config.persistence.toLowerCase() === "localstorage+cookie") {
			if (e) try {
				let t = Ko(e, this._config.cookie_persisted_properties || []), n = Jo(t, this._config.cookie_persisted_properties || []), r = JSON.stringify(t) + "|" + JSON.stringify(n), i = J._get(this._name) || void 0;
				i && Xo(this._name, i) === r && (this._lastSeenCookiePropertiesFingerprint = r, this._lastSeenMainCookieValue = i);
			} catch {}
			else try {
				let e = J._get(this._name) || void 0;
				this._lastSeenCookiePropertiesFingerprint = e ? Xo(this._name, e) : void 0, this._lastSeenMainCookieValue = e;
			} catch {}
		}
	}
	syncCookieProperties() {
		return this._syncCookieProperties(this._config);
	}
	_syncCookieProperties(e, t = !1) {
		if (this._disabled && !t || this._cookieSyncSuppressed || !e.cookieWinsOnConflict || e.persistence.toLowerCase() !== "localstorage+cookie") return !1;
		let n;
		try {
			n = J._get(this._name) || void 0;
		} catch {}
		if (!n || n === this._lastSeenMainCookieValue) return !1;
		let r = Xo(this._name, n), i;
		try {
			i = Go(JSON.parse(n));
		} catch {
			return !1;
		}
		if ((J._get(this._name) || void 0) !== n) return !1;
		this._lastSeenCookiePropertiesFingerprint = r, this._lastSeenMainCookieValue = n;
		let a = Yo(this._name, n), o = [...Ho, ...a.properties], s = {};
		if (Object.keys(i).forEach((e) => {
			let t = i[e];
			(F(t) || R(t) || t === "" || e === "$user_state" && t !== "anonymous" && t !== "identified") && (s[e] = !0, delete i[e]);
		}), me(i)) return !1;
		let c = "distinct_id" in i || i.$user_state === "anonymous" || i.$user_state === "identified", l = this.props, u = l[Gr], d = l[vi], f = K({}, l);
		[...Ho, ...e.cookie_persisted_properties || []].forEach((e) => {
			if (o.indexOf(e) !== -1 && !(e in i) && !s[e] && (c || e !== "distinct_id" && e !== "$user_state")) {
				let t = f[e];
				(a.isValid || Ho.indexOf(e) === -1 || !1 !== t && t !== 0) && delete f[e];
			}
		}), this.props = K(f, i), Rc.forEach((e) => {
			let t = e in this.props;
			e in l === t && Hc(l[e], this.props[e]) || (t ? this._markPendingCrossTabFeatureFlagChanges(e, l[e], this.props[e]) : this._setCrossTabFeatureFlagChangesPending(e, !0));
		}), !c || "$user_state" in i || "$user_state" in this.props || this._setProp(vi, ji);
		let p = this.props[Gr], m = this.props[vi];
		return !c || p === u && m === d || (this._localIdentityChangePending = !0, this._cookieIdentityChangePending = !0, X._set(Fc(this._name), !0), this._deleteProp(w), this._deleteProp(g), this._deleteProp(S), this._deleteProp(_), this._deleteProp(D), this._deleteProp(b), this._deleteProp(y), this._deleteProp(v), this._deleteProp(T), m !== "anonymous" || d !== "identified" && i.$user_state !== "anonymous" && (F(u) || p === u) || (Gc(this.props, i), this._deleteProp(C)), m === "identified" ? this.props.$user_id = p : delete this.props.$user_id, this._deleteProp(Jr)), !0;
	}
	consumeCookieIdentityChange() {
		let e = Fc(this._name), t = this._cookieIdentityChangePending || !!X._get(e);
		return this._cookieIdentityChangePending = !1, t && X._remove(e), t;
	}
	_beginCookieSyncSuppression(e = !1) {
		return !(this._cookieSyncSuppressed || this._disabled && !e || !this._config.cookieWinsOnConflict || this._config.persistence.toLowerCase() !== "localstorage+cookie" || (this._cookieSyncSuppressed = !0, 0));
	}
	_publishSuppressedCookieSnapshot() {
		this._cookieSyncSuppressed && (F(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), delete this._slotState[Lc], this._writeNow(!0));
	}
	_endCookieSyncSuppression(e = !0) {
		if (this._cookieSyncSuppressed) try {
			e ? this._publishSuppressedCookieSnapshot() : F(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0);
		} finally {
			this._cookieSyncSuppressed = !1;
		}
	}
	isDisabled() {
		return !!this._disabled;
	}
	_buildStorage(e) {
		Pc.indexOf(e.persistence.toLowerCase()) === -1 && (W.critical("Unknown persistence type " + e.persistence + "; falling back to localStorage+cookie"), e.persistence = "localStorage+cookie");
		let t = ((e = [], t = !1, r = () => !1) => {
			let i = [...Ho, ...e];
			return U(U({}, Y), {}, {
				_parse(e) {
					try {
						let n, a = {};
						try {
							n = J._get(e) || void 0, a = n ? Go(JSON.parse(n)) : {};
						} catch {}
						let o = JSON.parse(Y._get(e) || "{}"), s;
						if (t) {
							let t = Yo(e, n), r = [...Ho, ...t.properties], c = {};
							Object.keys(a).forEach((e) => {
								let t = a[e];
								R(t) || t === "" || e === "$user_state" && t !== "anonymous" && t !== "identified" || (c[e] = t);
							});
							let l = "distinct_id" in c || c.$user_state === "anonymous" || c.$user_state === "identified";
							if (Object.keys(c).length > 0) {
								let e = o[Gr], n = o.$user_state ?? ji;
								i.forEach((e) => {
									if (r.indexOf(e) !== -1 && !(e in a) && (l || e !== "distinct_id" && e !== "$user_state")) {
										let n = o[e];
										(t.isValid || Ho.indexOf(e) === -1 || !1 !== n && n !== 0) && delete o[e];
									}
								}), !l || "$user_state" in a || "$user_state" in o || (o[vi] = ji), !l || ("distinct_id" in c ? c[Gr] : o[Gr]) === e && ("$user_state" in c ? c[vi] : o[vi]) === n || (Vo.forEach((e) => delete o[e]), c.$user_state === "identified" && "distinct_id" in c ? o.$user_id = c[Gr] : delete o.$user_id, c.$user_state !== "identified" && (delete o[ui], delete o[C]), delete o.__alias);
							}
							s = K(o, c);
						} else s = K(a, o);
						return r() || Y._set(e, s), s;
					} catch {}
					return null;
				},
				_set(n, r, i, a, o, s) {
					let c = Y._set(n, r, void 0, void 0, s);
					try {
						let l = Ko(r, e);
						if (Object.keys(l).length) {
							if (t) {
								let t = Uo(n), u = Jo(l, e);
								if (J._set(t, u, i, a, o, s), J._get(t) !== JSON.stringify(u)) {
									J._remove(t, a);
									let e = Ko(r);
									return J._set(n, e, i, a, o, s), c;
								}
							}
							J._set(n, l, i, a, o, s);
						}
					} catch (e) {
						Y._error(e);
					}
					return c;
				},
				_remove(e, t) {
					try {
						n?.localStorage.removeItem(e), J._remove(e, t), J._remove(Uo(e), t);
					} catch (e) {
						Y._error(e);
					}
				}
			});
		})(e.cookie_persisted_properties || [], e.cookieWinsOnConflict, () => !!this._disabled), r, i = !1, a = !1, o = e.persistence.toLowerCase();
		return o === "localstorage" && Y._is_supported() ? (r = Y, a = !0) : o === "localstorage+cookie" && t._is_supported() ? (r = t, a = !0, i = !0) : o === "sessionstorage" && X._is_supported() ? r = X : o === "memory" ? r = Qo : o === "cookie" && J._is_supported() ? (r = J, i = !0) : t._is_supported() ? (r = t, a = !0, i = !0) : J._is_supported() ? (r = J, i = !0) : r = Qo, this._splitStorageEligible = a, this._storesIdentityInCookie = i, r;
	}
	_groupEntryName(e) {
		return `${this._name}__${e}`;
	}
	_resolveSplitStorage(e) {
		return this._splitStorageEligible && !!e.split_storage;
	}
	_isCookieOnly() {
		return this._storage === J;
	}
	properties() {
		let e = {};
		return G(this.props, (t, n) => {
			let r = oc(n);
			if (!r || r.exposure === "event") {
				var i;
				if (r != null && (i = r.shouldSkipFromEventProperties) != null && i.call(r, t)) return;
				e[n] = t;
			}
		}), e;
	}
	load(e = !1) {
		if (this._disabled && !e) return;
		let t = this._config.cookieWinsOnConflict && this._config.persistence.toLowerCase() === "localstorage+cookie", n = t ? Y._parse(this._name) : null, r = {};
		if (t) try {
			r = Go(J._parse(this._name)), G(r, (e, t) => {
				(F(e) || R(e) || e === "") && delete r[t];
			});
		} catch {}
		let i = this._storage._parse(this._name);
		if (i && (this.props = K({}, i)), this._splitStorage && this._loadGroupEntries(), t && i) {
			let e = n?.[Gr], t = n?.$user_state ?? ji, a = i[Gr], o = i.$user_state ?? ji, s = X._parse(this._name), c = !F(e) || !F(n?.$user_state) || !!s && !me(s);
			if (a !== e || o !== t) {
				c && (this._cookieIdentityChangePending = !0, this._disabled || X._set(Fc(this._name), !0));
				let n = K({}, this.props);
				Vo.forEach((e) => delete n[e]), c && o === "anonymous" && (t === "identified" || r.$user_state === "anonymous" || !F(e) && a !== e) && (Gc(n, r), delete n[C]), this.props = n;
				let i = /* @__PURE__ */ new Set();
				Vo.forEach((e) => {
					let t = oc(e)?.storageGroup;
					t && i.add(t);
				}), i.forEach((e) => {
					if (this._disabled) return;
					let t = {};
					G(this.props, (n, r) => {
						oc(r)?.storageGroup === e && (t[r] = n);
					});
					let n = Wc(t);
					me(t) ? (Y._remove(this._groupEntryName(e)), this._slotState[e] = {}) : Y._set(this._groupEntryName(e), n) && (this._slotState[e] = {
						persisted: !0,
						fingerprint: this._entryFingerprint(n, e)
					});
				});
			}
		}
		X._get(Fc(this._name)) && (this._cookieIdentityChangePending = !0);
	}
	_loadGroupEntries() {
		for (let e of rc) {
			let t = Y._parse(this._groupEntryName(e));
			if (t && !me(t)) {
				let n = this._slotWriteState(e);
				n.persisted = !0, this._mainCarriesGroupKey(e) || (n.fingerprint = this._entryFingerprint(t, e)), this._groupEntryIsStale(e, t) || K(this.props, t);
			}
		}
	}
	_mainCarriesGroupKey(e) {
		return Object.keys(this.props).some((t) => oc(t)?.storageGroup === e);
	}
	_groupEntryIsStale(e, t) {
		let n = Nc[e];
		if (!n) return !1;
		let r = t[n], i = this.props[n];
		return B(r) && B(i) && i > r;
	}
	refreshKey(e) {
		this._refreshKeys([e]);
	}
	_refreshKeys(e) {
		if (this._disabled) return;
		let t, n = !1, r = () => (n ||= (t = this._storage._parse(this._name), !0), t);
		e.forEach((e) => {
			if (this._metaIdentifierChangePending.has(e)) return;
			let t = this._splitStorage ? oc(e)?.storageGroup : void 0, n = t ? Y._parse(this._groupEntryName(t)) : r();
			if (n && e in n) this._setProp(e, n[e], !1);
			else {
				if (t) {
					let t = r();
					if (t && e in t) return void this._setProp(e, t[e], !1);
				}
				this._deleteProp(e, !1);
			}
		});
	}
	refreshMetaIdentifiers() {
		this._disabled || (this._usesMetaIdentifierSnapshotRefresh() ? this._refreshMetaIdentifiersIfStorageChanged() : this._refreshKeys(Bc));
	}
	_refreshMetaIdentifiersIfStorageChanged() {
		let e = this._storageSnapshot();
		(F(e) || e !== this._metaIdentifierStorageSnapshot) && (this._refreshKeys(Bc), this._rememberMetaIdentifierStorageSnapshot(e));
	}
	_rememberMetaIdentifierStorageSnapshot(e = this._storageSnapshot()) {
		this._metaIdentifierStorageSnapshot = this._metaIdentifierChangePending.size === 0 ? e : void 0;
	}
	refreshMetaIdentifiersBeforeCapture() {
		this._disabled || this._cookieSyncSuppressed || (this._usesMetaIdentifierSnapshotRefresh() || this._adoptMetaIdentifiersFromCookie(), this._refreshMetaIdentifiersIfStorageChanged());
	}
	_usesMetaIdentifierSnapshotRefresh() {
		return this._storage === J || this._storage === X || this._storage === Qo;
	}
	_storageSnapshot() {
		let e = this._storage._get(this._name);
		return I(e) ? e : void 0;
	}
	save() {
		if (this._disabled) return;
		let e = this._saveDebounceMs();
		e > 0 ? F(this._pendingSaveTimer) && (this._pendingSaveTimer = setTimeout(() => {
			this._pendingSaveTimer = void 0, this._writeNow();
		}, e)) : this._writeNow();
	}
	flush() {
		F(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0, this._writeNow());
	}
	_writeNow(e = !1) {
		if (this._disabled || this._cookieSyncSuppressed && !e) return;
		e || (this.syncCookieProperties(), this._usesMetaIdentifierSnapshotRefresh() && this.refreshMetaIdentifiers());
		let t = !e && !this._storageMigrationInProgress;
		t || (this._crossTabFeatureFlagIdentityMismatch = !1);
		let n = !!t && this._reconcileCrossTabFeatureFlagPropertiesBeforeWrite();
		if (this._crossTabFeatureFlagIdentityMismatch) return void (this._config.debug && W.warn("skipping persistence write because storage belongs to a different distinct ID"));
		if (e || this._adoptMetaIdentifiersFromCookie(), this._splitStorage) return this._writeNowSplit(), void (n && this._crossTabFeatureFlagHandlers.forEach((e) => e()));
		let r = this._writeEntry(this._storage, this._name, this.props, Lc);
		r === "written" && (this._rememberCurrentCookieProperties(this.props), this._rememberMetaIdentifierCookieValue(this.props)), r !== "failed" && (this._pendingCrossTabFeatureFlagChanges.clear(), this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear()), r === "written" && this._rememberMetaIdentifierStorageSnapshot(), n && this._crossTabFeatureFlagHandlers.forEach((e) => e());
	}
	_writeNowSplit() {
		let { main: e, groups: t } = this._partitionProps(), n = this._writeEntry(this._storage, this._name, e, Lc);
		n === "written" && (this._rememberCurrentCookieProperties(e), this._rememberMetaIdentifierCookieValue(e)), n !== "failed" && (this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear(), Rc.forEach((e) => {
			var t;
			(t = oc(e)) != null && t.storageGroup || this._pendingCrossTabFeatureFlagChanges.delete(e);
		})), n === "written" && this._rememberMetaIdentifierStorageSnapshot();
		for (let e of rc) {
			let n = t[e];
			if (me(n) && !this._slotState[e]?.persisted) {
				Rc.forEach((t) => {
					oc(t)?.storageGroup === e && this._pendingCrossTabFeatureFlagChanges.delete(t);
				});
				continue;
			}
			let r = this._writeEntry(Y, this._groupEntryName(e), n, e);
			r !== "failed" && Rc.forEach((t) => {
				let n = oc(t);
				n?.storageGroup !== e || r !== "written" && n.volatile || this._pendingCrossTabFeatureFlagChanges.delete(t);
			});
		}
	}
	_partitionProps() {
		let e = {}, t = {
			flags: {},
			surveys: {}
		};
		return G(this.props, (n, r) => {
			let i = oc(r)?.storageGroup;
			i ? t[i][r] = n : e[r] = n;
		}), {
			main: e,
			groups: t
		};
	}
	_entryFingerprint(e, t) {
		if (t === Lc) return JSON.stringify(e) + "|" + this._expire_days + "|" + this._cross_subdomain + "|" + this._secure;
		let n = {};
		return G(e, (e, t) => {
			n[t] = oc(t)?.volatile ? "__volatile__" : e;
		}), JSON.stringify(n);
	}
	_writeEntry(e, t, n, r) {
		let i = this._slotWriteState(r);
		if (r !== Lc && !i.dirty && !F(i.fingerprint)) return "skipped";
		let a, o = n;
		try {
			if (o = Wc(n), a = this._entryFingerprint(o, r), a === i.fingerprint) return i.dirty = !1, "skipped";
		} catch {
			a = void 0;
		}
		return e._set(t, o, this._expire_days, this._cross_subdomain, this._secure, this._config.debug) ? (i.dirty = !1, r !== Lc && (i.persisted = !0), F(a) || (i.fingerprint = a), this._splitStorageEligible && (i.storageValue = Y._get(t)), "written") : (this._config.debug && W.warn(`failed to persist storage entry "${t}"; will retry on next save`), "failed");
	}
	remove({ keepGroupEntries: e = !1 } = {}) {
		if (this._markAllCrossTabFeatureFlagChangesPending(), F(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), this._storage._remove(this._name, !1), this._storage._remove(this._name, !0), !e && this._ownsSplitStorage) for (let e of rc) Y._remove(this._groupEntryName(e));
		e ? delete this._slotState[Lc] : this._slotState = {}, this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0, this._lastSeenMetaIdentifierCookieValue = void 0;
	}
	clear() {
		this.remove(), this.props = {}, this._campaign_params_url = void 0;
	}
	register_once(e, t, n) {
		if (P(e)) {
			this.syncCookieProperties(), F(t) && (t = "None"), this._expire_days = F(n) ? this._default_expiry : n;
			let r = !1;
			if (G(e, (e, n) => {
				this.props.hasOwnProperty(n) && this.props[n] !== t || (this._setProp(n, e), r = !0);
			}), r) return this.save(), !0;
		}
		return !1;
	}
	register(e, t) {
		if (P(e)) {
			this.syncCookieProperties(), this._expire_days = F(t) ? this._default_expiry : t;
			let n = !1;
			if (G(e, (t, r) => {
				e.hasOwnProperty(r) && (this.props[r] !== t || P(t) || M(t)) && (this._setProp(r, t), n = !0);
			}), n) return this.save(), !0;
		}
		return !1;
	}
	unregister(e) {
		this.syncCookieProperties();
		let t = typeof e == "string" ? [e] : e, n = !1;
		for (let e of t) e in this.props && (this._deleteProp(e), n = !0);
		n && this.save();
	}
	update_campaign_params() {
		let e = a?.URL;
		if (e === this._campaign_params_url) return;
		let t = Cc(this._config.custom_campaign_params, this._config.mask_personal_data_properties, this._config.custom_personal_data_properties), n = !me(Co(t));
		return n && this.register(t), this._campaign_params_url = e, n ? t : void 0;
	}
	update_search_keyword() {
		this.register(function() {
			let e = a?.referrer;
			return e ? Tc(e) : {};
		}());
	}
	update_referrer_info() {
		this.register_once({
			$referrer: kc(),
			$referring_domain: a?.referrer && cc(a.referrer)?.host || Oc
		}, void 0);
	}
	set_initial_person_info() {
		if (this.props.$initial_campaign_params || this.props.$initial_referrer_info) return;
		let e = Ac(this._config.mask_personal_data_properties, this._config.custom_personal_data_properties, this._config.disable_capture_url_hashes);
		this.register_once({ [Ci]: this._storesIdentityInCookie ? {
			r: Ic(e.r),
			u: e.u ? Ic(e.u) : void 0
		} : e }, void 0);
	}
	get_initial_props() {
		let e = {};
		G([Si, xi], (t) => {
			let n = this.props[t];
			n && G(n, function(t, n) {
				e["$initial_" + le(n)] = t;
			});
		});
		let t = this.props[Ci];
		return t && K(e, function(e, t = !1, n, r) {
			let i = jc(e, t, n, r), a = {};
			return G(i, function(e, t) {
				a[`$initial_${le(t)}`] = e;
			}), a;
		}(t, this._config.disable_capture_url_hashes, this._config.mask_personal_data_properties, this._config.custom_personal_data_properties)), e;
	}
	safe_merge(e) {
		return G(this.props, function(t, n) {
			n in e || (e[n] = t);
		}), e;
	}
	update_config(e, t, n) {
		let r = e.persistence !== t.persistence, i = !((e, t) => {
			if (e.length !== t.length) return !1;
			let n = [...e].sort(), r = [...t].sort();
			return n.every((e, t) => e === r[t]);
		})(e.cookie_persisted_properties || [], t.cookie_persisted_properties || []), a = r || i, o = e.cookieWinsOnConflict !== t.cookieWinsOnConflict, s = e.disable_persistence || !!n, c = !!this._disabled && !s;
		s || this._syncCookieProperties(t, c), this._config = e, !s && (r || i || o) && (this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0, this._lastSeenMetaIdentifierCookieValue = void 0, this._syncCookieProperties(U(U({}, e), {}, { cookie_persisted_properties: t.cookie_persisted_properties }), c));
		let l = a || o ? this._buildStorage(e) : this._storage;
		this._truncateExistingPersonInfoForCookie();
		let u = this._resolveSplitStorage(e), d = a || u !== this._splitStorage, f = !s && (d || e.cross_subdomain_cookie !== this._cross_subdomain || e.secure_cookie !== this._secure) && this._beginCookieSyncSuppression(c);
		this._storageMigrationInProgress = d;
		try {
			if (this._default_expiry = this._expire_days = e.cookie_expiration, this.set_disabled(s), this.set_cross_subdomain(e.cross_subdomain_cookie), this.set_secure(e.secure_cookie), d) {
				let e = this.props;
				this.clear(), this._storage = l, this._splitStorage = u, this.props = e, this.save();
			} else o && (this._storage = l, s || (delete this._slotState[Lc], this._writeNow()));
		} finally {
			this._storageMigrationInProgress = !1, f && this._endCookieSyncSuppression();
		}
	}
	_truncateExistingPersonInfoForCookie() {
		let e = this.props[Ci];
		if (!this._storesIdentityInCookie || !P(e) || typeof e.r != "string") return;
		let t = Ic(e.r), n = typeof e.u == "string" ? Ic(e.u) : e.u;
		t === e.r && n === e.u || this._setProp(Ci, U(U({}, e), {}, {
			r: t,
			u: n
		}));
	}
	set_disabled(e) {
		this._disabled = e, this._disabled ? this.remove() : this.save();
	}
	set_cross_subdomain(e) {
		e !== this._cross_subdomain && (this._cross_subdomain = e, this.remove({ keepGroupEntries: !0 }), this.save());
	}
	set_secure(e) {
		e !== this._secure && (this._secure = e, this.remove({ keepGroupEntries: !0 }), this.save());
	}
	set_event_timer(e, t) {
		let n = this.props.__timers || {};
		n[e] = t, this._setProp(ei, n), this.save();
	}
	remove_event_timer(e) {
		let t = this.props.__timers || {}, n = t[e];
		return F(n) || (delete t[e], this._setProp(ei, t), this.save()), n;
	}
	get_property(e) {
		return this.props[e];
	}
	set_property(e, t) {
		this._setProp(e, t), this.save();
	}
	_setProp(e, t, n = !0) {
		var r;
		let i = this.props[e];
		this.props[e] = t, n && (e !== "distinct_id" && e !== "$user_state" || i === t || (this._localIdentityChangePending = !0), Vc(e) && !Hc(i, t) && this._metaIdentifierChangePending.add(e), this._markPendingCrossTabFeatureFlagChanges(e, i, t), (r = oc(e)) != null && r.volatile || this._markGroupDirty(e));
	}
	_deleteProp(e, t = !0) {
		delete this.props[e], t && (zc(e) && this._setCrossTabFeatureFlagChangesPending(e, !0), Vc(e) && this._metaIdentifierChangePending.add(e), this._markGroupDirty(e));
	}
	_markGroupDirty(e) {
		let t = oc(e)?.storageGroup;
		t && (this._slotWriteState(t).dirty = !0);
	}
	_slotWriteState(e) {
		return this._slotState[e] || (this._slotState[e] = {});
	}
}, qc = {
	GZipJS: "gzip-js",
	Base64: "base64"
}, Jc = {
	Activation: "events",
	Cancellation: "cancelEvents"
}, Yc = {
	Popover: "popover",
	API: "api",
	Widget: "widget",
	ExternalSurvey: "external_survey"
}, Xc = {
	SHOWN: "survey shown",
	DISMISSED: "survey dismissed",
	SENT: "survey sent",
	ABANDONED: "survey abandoned"
}, Zc = {
	SURVEY_ID: "$survey_id",
	SURVEY_NAME: "$survey_name",
	SURVEY_RESPONSE: "$survey_response",
	SURVEY_ITERATION: "$survey_iteration",
	SURVEY_ITERATION_START_DATE: "$survey_iteration_start_date",
	SURVEY_PARTIALLY_COMPLETED: "$survey_partially_completed",
	SURVEY_SUBMISSION_ID: "$survey_submission_id",
	SURVEY_QUESTIONS: "$survey_questions",
	SURVEY_COMPLETED: "$survey_completed",
	PRODUCT_TOUR_ID: "$product_tour_id",
	SURVEY_LAST_SEEN_DATE: "$survey_last_seen_date",
	SURVEY_LANGUAGE: "$survey_language"
}, Qc = {
	Popover: "popover",
	Inline: "inline"
};
function $c(e) {
	let t = !0;
	return { dispose() {
		if (t) {
			t = !1;
			let n = e();
			n && N(n.then) && n.then(void 0, () => {});
		}
	} };
}
var el = {
	SHOWN: "product tour shown",
	DISMISSED: "product tour dismissed",
	COMPLETED: "product tour completed",
	STEP_SHOWN: "product tour step shown",
	STEP_COMPLETED: "product tour step completed",
	BUTTON_CLICKED: "product tour button clicked",
	STEP_SELECTOR_FAILED: "product tour step selector failed",
	BANNER_CONTAINER_SELECTOR_FAILED: "product tour banner container selector failed",
	BANNER_ACTION_CLICKED: "product tour banner action clicked"
}, tl = {
	TOUR_ID: "$product_tour_id",
	TOUR_NAME: "$product_tour_name",
	TOUR_ITERATION: "$product_tour_iteration",
	TOUR_RENDER_REASON: "$product_tour_render_reason",
	TOUR_STEP_ID: "$product_tour_step_id",
	TOUR_STEP_ORDER: "$product_tour_step_order",
	TOUR_STEP_TYPE: "$product_tour_step_type",
	TOUR_DISMISS_REASON: "$product_tour_dismiss_reason",
	TOUR_BUTTON_TEXT: "$product_tour_button_text",
	TOUR_BUTTON_ACTION: "$product_tour_button_action",
	TOUR_BUTTON_LINK: "$product_tour_button_link",
	TOUR_BUTTON_TOUR_ID: "$product_tour_button_tour_id",
	TOUR_STEPS_COUNT: "$product_tour_steps_count",
	TOUR_STEP_SELECTOR: "$product_tour_step_selector",
	TOUR_STEP_SELECTOR_FOUND: "$product_tour_step_selector_found",
	TOUR_STEP_ELEMENT_TAG: "$product_tour_step_element_tag",
	TOUR_STEP_ELEMENT_ID: "$product_tour_step_element_id",
	TOUR_STEP_ELEMENT_CLASSES: "$product_tour_step_element_classes",
	TOUR_STEP_ELEMENT_TEXT: "$product_tour_step_element_text",
	TOUR_ERROR: "$product_tour_error",
	TOUR_MATCHES_COUNT: "$product_tour_matches_count",
	TOUR_FAILURE_PHASE: "$product_tour_failure_phase",
	TOUR_WAITED_FOR_ELEMENT: "$product_tour_waited_for_element",
	TOUR_WAIT_DURATION_MS: "$product_tour_wait_duration_ms",
	TOUR_BANNER_SELECTOR: "$product_tour_banner_selector",
	TOUR_LINKED_SURVEY_ID: "$product_tour_linked_survey_id",
	USE_MANUAL_SELECTOR: "$use_manual_selector",
	INFERENCE_DATA_PRESENT: "$inference_data_present",
	TOUR_LAST_SEEN_DATE: "$product_tour_last_seen_date",
	TOUR_TYPE: "$product_tour_type"
}, nl = yo("[RateLimiter]"), rl = class {
	constructor(e) {
		this.serverLimits = {}, this.lastEventRateLimited = !1, this.checkForLimiting = (e) => {
			let t = e.text;
			if (t && t.length) try {
				(JSON.parse(t).quota_limited || []).forEach((e) => {
					nl.info(`${e || "events"} is quota limited.`), this.serverLimits[e] = (/* @__PURE__ */ new Date()).getTime() + 6e4;
				});
			} catch (e) {
				nl.warn(`could not rate limit - continuing. Error: "${e?.message}"`, { text: t });
				return;
			}
		}, this.instance = e, this.lastEventRateLimited = this.clientRateLimitContext(!0).isRateLimited;
	}
	get captureEventsPerSecond() {
		return this.instance.config.rate_limiting?.events_per_second || 10;
	}
	get captureEventsBurstLimit() {
		return Math.max(this.instance.config.rate_limiting?.events_burst_limit || 10 * this.captureEventsPerSecond, this.captureEventsPerSecond);
	}
	get isClientRateLimited() {
		return 1 > this._refilledBucket().tokens;
	}
	clientRateLimitContext(e = !1) {
		var t;
		let n = this._refilledBucket(), r = 1 > n.tokens;
		if (r || e || (n.tokens = Math.max(0, n.tokens - 1)), r && !e) {
			let e = (B(n.dropped) ? n.dropped : 0) + 1;
			n.dropped = e, !this.lastEventRateLimited && this._captureWarning(e) && (n.dropped = 0);
		}
		return this.lastEventRateLimited = r, (t = this.instance.persistence) == null || t.set_property("$capture_rate_limit", n), {
			isRateLimited: r,
			remainingTokens: n.tokens
		};
	}
	_refilledBucket() {
		let { captureEventsBurstLimit: e, captureEventsPerSecond: t } = this, n = (/* @__PURE__ */ new Date()).getTime(), r = this.instance.persistence?.get_property(bi), i = r ? U({}, r) : {
			tokens: e,
			last: n
		};
		return i.tokens += Math.max(0, n - i.last) / 1e3 * t, i.last = Math.max(i.last, n), i.tokens > e && (i.tokens = e), i;
	}
	_isPropertyAllowed(e) {
		let t = this.instance.config.property_denylist;
		return !M(t) || !t.includes(e);
	}
	_triggeringPage() {
		if (this._isPropertyAllowed("$current_url") && this._isPropertyAllowed("$pathname") && o?.pathname) return `${o.origin ?? ""}${o.pathname}`;
	}
	_captureWarning(e) {
		var t;
		let { captureEventsBurstLimit: n, captureEventsPerSecond: r } = this, i = this._triggeringPage(), a = this._isPropertyAllowed("$session_id") ? (t = this.instance).get_session_id?.call(t) : void 0, o = [
			`${e} event(s) dropped since the last warning`,
			i ? `triggered on ${i}` : void 0,
			a ? `session ${a}` : void 0
		].filter(Boolean).join(", ");
		return !!this.instance.capture("$$client_ingestion_warning", { $$client_ingestion_warning_message: `posthog-js client rate limited: ${o}. Config is set to ${r} events per second and ${n} events burst limit.` }, { skip_client_rate_limiting: !0 });
	}
	isServerRateLimited(e) {
		let t = this.serverLimits[e || "events"] || !1;
		return !1 !== t && (/* @__PURE__ */ new Date()).getTime() < t;
	}
}, il = yo("[RemoteConfig]"), al = class {
	constructor(e) {
		this._instance = e;
	}
	get remoteConfig() {
		var e;
		return (e = p._POSTHOG_REMOTE_CONFIG) == null || (e = e[this._instance.config.token]) == null ? void 0 : e.config;
	}
	_loadRemoteConfigJs(e) {
		let t = m(this._instance);
		t ? t(this._instance, "remote-config", () => e(this.remoteConfig)) : e();
	}
	_loadRemoteConfigJSON(e) {
		let t = this._instance.__pending_remote_config_callbacks;
		if (t) return void t.push(e);
		let n = [e];
		this._instance.__pending_remote_config_callbacks = n;
		try {
			this._instance._send_request({
				method: "GET",
				url: this._instance.requestRouter.endpointFor("assets", `/array/${this._instance.config.token}/config`),
				batchKey: "remote_config",
				fireCallbackOnDrop: !0,
				callback: (e) => {
					this._instance.__pending_remote_config_callbacks = void 0, n.forEach((t) => t(e));
				}
			});
		} catch (e) {
			throw this._instance.__pending_remote_config_callbacks = void 0, e;
		}
	}
	load() {
		try {
			if (this.remoteConfig) return il.info("Using preloaded remote config", this.remoteConfig), void this._onRemoteConfig(this.remoteConfig);
			if (this._instance._shouldDisableFlags()) return void il.warn("Remote config is disabled. Falling back to local config.");
			if (!this._instance.config.opt_in_site_apps) return void this._loadRemoteConfigJSON((e) => {
				this._onRemoteConfig(e.json, e);
			});
			this._loadRemoteConfigJs((e) => {
				if (!e) return il.info("No config found after loading remote JS config. Falling back to JSON."), void this._loadRemoteConfigJSON((e) => {
					this._onRemoteConfig(e.json, e);
				});
				this._onRemoteConfig(e);
			});
		} catch (e) {
			il.error("Error loading remote config", e), this._onRemoteConfig();
		}
	}
	_onRemoteConfig(e, t) {
		!e && t && (t.statusCode === 0 ? t.error || il.warn("Failed to fetch remote config from PostHog.") : il.error("Failed to fetch remote config from PostHog."));
		try {
			this._instance._onRemoteConfig(e ? {
				ok: !0,
				config: e
			} : { ok: !1 });
		} catch (e) {
			il.error("Error applying remote config", e);
		}
		if (!1 !== e?.hasFeatureFlags && !this._instance.config.advanced_disable_feature_flags_on_first_load) try {
			var n;
			(n = this._instance.featureFlags) == null || n.ensureFlagsLoaded();
		} catch (e) {
			il.error("Error loading feature flags", e);
		}
	}
}, ol = Uint8Array, sl = Uint16Array, cl = Uint32Array, ll = new ol([
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	1,
	1,
	1,
	1,
	2,
	2,
	2,
	2,
	3,
	3,
	3,
	3,
	4,
	4,
	4,
	4,
	5,
	5,
	5,
	5,
	0,
	0,
	0,
	0
]), ul = new ol([
	0,
	0,
	0,
	0,
	1,
	1,
	2,
	2,
	3,
	3,
	4,
	4,
	5,
	5,
	6,
	6,
	7,
	7,
	8,
	8,
	9,
	9,
	10,
	10,
	11,
	11,
	12,
	12,
	13,
	13,
	0,
	0
]), dl = new ol([
	16,
	17,
	18,
	0,
	8,
	7,
	9,
	6,
	10,
	5,
	11,
	4,
	12,
	3,
	13,
	2,
	14,
	1,
	15
]), fl = function(e, t) {
	for (var n = new sl(31), r = 0; 31 > r; ++r) n[r] = t += 1 << e[r - 1];
	var i = new cl(n[30]);
	for (r = 1; 30 > r; ++r) for (var a = n[r]; n[r + 1] > a; ++a) i[a] = a - n[r] << 5 | r;
	return [n, i];
}, pl = fl(ll, 2), ml = pl[1];
pl[0][28] = 258, ml[258] = 28;
for (var hl = fl(ul, 0)[1], gl = new sl(32768), Z = 0; 32768 > Z; ++Z) {
	var _l = (43690 & Z) >>> 1 | (21845 & Z) << 1;
	gl[Z] = ((65280 & (_l = (61680 & (_l = (52428 & _l) >>> 2 | (13107 & _l) << 2)) >>> 4 | (3855 & _l) << 4)) >>> 8 | (255 & _l) << 8) >>> 1;
}
var vl = function(e, t, n) {
	for (var r = e.length, i = 0, a = new sl(t); r > i; ++i) ++a[e[i] - 1];
	var o, s = new sl(t);
	for (i = 0; t > i; ++i) s[i] = s[i - 1] + a[i - 1] << 1;
	if (n) {
		o = new sl(1 << t);
		var c = 15 - t;
		for (i = 0; r > i; ++i) if (e[i]) for (var l = i << 4 | e[i], u = t - e[i], d = s[e[i] - 1]++ << u, f = d | (1 << u) - 1; f >= d; ++d) o[gl[d] >>> c] = l;
	} else for (o = new sl(r), i = 0; r > i; ++i) o[i] = gl[s[e[i] - 1]++] >>> 15 - e[i];
	return o;
}, yl = new ol(288);
for (Z = 0; 144 > Z; ++Z) yl[Z] = 8;
for (Z = 144; 256 > Z; ++Z) yl[Z] = 9;
for (Z = 256; 280 > Z; ++Z) yl[Z] = 7;
for (Z = 280; 288 > Z; ++Z) yl[Z] = 8;
var bl = new ol(32);
for (Z = 0; 32 > Z; ++Z) bl[Z] = 5;
var xl = vl(yl, 9, 0), Sl = vl(bl, 5, 0), Cl = function(e) {
	return (e / 8 | 0) + (7 & e && 1);
}, wl = function(e, t, n) {
	(t == null || 0 > t) && (t = 0), (n == null || n > e.length) && (n = e.length);
	var r = new (e instanceof sl ? sl : e instanceof cl ? cl : ol)(n - t);
	return r.set(e.subarray(t, n)), r;
}, Tl = function(e, t, n) {
	var r = t / 8 | 0;
	e[r] |= n <<= 7 & t, e[r + 1] |= n >>> 8;
}, El = function(e, t, n) {
	var r = t / 8 | 0;
	e[r] |= n <<= 7 & t, e[r + 1] |= n >>> 8, e[r + 2] |= n >>> 16;
}, Dl = function(e, t) {
	for (var n = [], r = 0; e.length > r; ++r) e[r] && n.push({
		s: r,
		f: e[r]
	});
	var i = n.length, a = n.slice();
	if (!i) return [new ol(0), 0];
	if (i == 1) {
		var o = new ol(n[0].s + 1);
		return o[n[0].s] = 1, [o, 1];
	}
	n.sort(function(e, t) {
		return e.f - t.f;
	}), n.push({
		s: -1,
		f: 25001
	});
	var s = n[0], c = n[1], l = 0, u = 1, d = 2;
	for (n[0] = {
		s: -1,
		f: s.f + c.f,
		l: s,
		r: c
	}; u != i - 1;) s = n[n[d].f > n[l].f ? l++ : d++], c = n[l != u && n[d].f > n[l].f ? l++ : d++], n[u++] = {
		s: -1,
		f: s.f + c.f,
		l: s,
		r: c
	};
	var f = a[0].s;
	for (r = 1; i > r; ++r) a[r].s > f && (f = a[r].s);
	var p = new sl(f + 1), m = Ol(n[u - 1], p, 0);
	if (m > t) {
		r = 0;
		var h = 0, g = m - t, _ = 1 << g;
		for (a.sort(function(e, t) {
			return p[t.s] - p[e.s] || e.f - t.f;
		}); i > r; ++r) {
			var v = a[r].s;
			if (t >= p[v]) break;
			h += _ - (1 << m - p[v]), p[v] = t;
		}
		for (h >>>= g; h > 0;) {
			var y = a[r].s;
			t > p[y] ? h -= 1 << t - p[y]++ - 1 : ++r;
		}
		for (; r >= 0 && h; --r) {
			var b = a[r].s;
			p[b] == t && (--p[b], ++h);
		}
		m = t;
	}
	return [new ol(p), m];
}, Ol = function(e, t, n) {
	return e.s == -1 ? Math.max(Ol(e.l, t, n + 1), Ol(e.r, t, n + 1)) : t[e.s] = n;
}, kl = function(e) {
	for (var t = e.length; t && !e[--t];);
	for (var n = new sl(++t), r = 0, i = e[0], a = 1, o = function(e) {
		n[r++] = e;
	}, s = 1; t >= s; ++s) if (e[s] == i && s != t) ++a;
	else {
		if (!i && a > 2) {
			for (; a > 138; a -= 138) o(32754);
			a > 2 && (o(a > 10 ? a - 11 << 5 | 28690 : a - 3 << 5 | 12305), a = 0);
		} else if (a > 3) {
			for (o(i), --a; a > 6; a -= 6) o(8304);
			a > 2 && (o(a - 3 << 5 | 8208), a = 0);
		}
		for (; a--;) o(i);
		a = 1, i = e[s];
	}
	return [n.subarray(0, r), t];
}, Al = function(e, t) {
	for (var n = 0, r = 0; t.length > r; ++r) n += e[r] * t[r];
	return n;
}, jl = function(e, t, n) {
	var r = n.length, i = Cl(t + 2);
	e[i] = 255 & r, e[i + 1] = r >>> 8, e[i + 2] = 255 ^ e[i], e[i + 3] = 255 ^ e[i + 1];
	for (var a = 0; r > a; ++a) e[i + a + 4] = n[a];
	return 8 * (i + 4 + r);
}, Ml = function(e, t, n, r, i, a, o, s, c, l, u) {
	Tl(t, u++, n), ++i[256];
	for (var d = Dl(i, 15), f = d[0], p = d[1], m = Dl(a, 15), h = m[0], g = m[1], _ = kl(f), v = _[0], y = _[1], b = kl(h), x = b[0], S = b[1], C = new sl(19), w = 0; v.length > w; ++w) C[31 & v[w]]++;
	for (w = 0; x.length > w; ++w) C[31 & x[w]]++;
	for (var T = Dl(C, 7), E = T[0], D = T[1], O = 19; O > 4 && !E[dl[O - 1]]; --O);
	var k, ee, te, ne, re = l + 5 << 3, ie = Al(i, yl) + Al(a, bl) + o, ae = Al(i, f) + Al(a, h) + o + 14 + 3 * O + Al(C, E) + (2 * C[16] + 3 * C[17] + 7 * C[18]);
	if (ie >= re && ae >= re) return jl(t, u, e.subarray(c, c + l));
	if (Tl(t, u, 1 + (ie > ae)), u += 2, ie > ae) {
		k = vl(f, p, 0), ee = f, te = vl(h, g, 0), ne = h;
		var oe = vl(E, D, 0);
		for (Tl(t, u, y - 257), Tl(t, u + 5, S - 1), Tl(t, u + 10, O - 4), u += 14, w = 0; O > w; ++w) Tl(t, u + 3 * w, E[dl[w]]);
		u += 3 * O;
		for (var se = [v, x], ce = 0; 2 > ce; ++ce) {
			var A = se[ce];
			for (w = 0; A.length > w; ++w) Tl(t, u, oe[j = 31 & A[w]]), u += E[j], j > 15 && (Tl(t, u, A[w] >>> 5 & 127), u += A[w] >>> 12);
		}
	} else k = xl, ee = yl, te = Sl, ne = bl;
	for (w = 0; s > w; ++w) if (r[w] > 255) {
		var j;
		El(t, u, k[257 + (j = r[w] >>> 18 & 31)]), u += ee[j + 257], j > 7 && (Tl(t, u, r[w] >>> 23 & 31), u += ll[j]);
		var le = 31 & r[w];
		El(t, u, te[le]), u += ne[le], le > 3 && (El(t, u, r[w] >>> 5 & 8191), u += ul[le]);
	} else El(t, u, k[r[w]]), u += ee[r[w]];
	return El(t, u, k[256]), u + ee[256];
}, Nl = new cl([
	65540,
	131080,
	131088,
	131104,
	262176,
	1048704,
	1048832,
	2114560,
	2117632
]), Pl = new ol(0), Fl = function() {
	for (var e = new cl(256), t = 0; 256 > t; ++t) {
		for (var n = t, r = 9; --r;) n = (1 & n && 3988292384) ^ n >>> 1;
		e[t] = n;
	}
	return e;
}(), Il = function(e, t, n) {
	for (; n; ++t) e[t] = n, n >>>= 8;
};
function Ll(e, t) {
	t === void 0 && (t = {});
	var n = function() {
		var e = 4294967295;
		return {
			p(t) {
				for (var n = e, r = 0; t.length > r; ++r) n = Fl[255 & n ^ t[r]] ^ n >>> 8;
				e = n;
			},
			d() {
				return 4294967295 ^ e;
			}
		};
	}(), r = e.length;
	n.p(e);
	var i, a, o, s, c, l, u = (s = 10 + ((i = t).filename && i.filename.length + 1 || 0), c = 8, function(e, t, n, r, i, a) {
		var o = e.length, s = new ol(r + o + 5 * (1 + Math.floor(o / 7e3)) + i), c = s.subarray(r, s.length - i), l = 0;
		if (!t || 8 > o) for (var u = 0; o >= u; u += 65535) {
			var d = u + 65535;
			o > d ? l = jl(c, l, e.subarray(u, d)) : (c[u] = a, l = jl(c, l, e.subarray(u, o)));
		}
		else {
			for (var f = Nl[t - 1], p = f >>> 13, m = 8191 & f, h = (1 << n) - 1, g = new sl(32768), _ = new sl(h + 1), v = Math.ceil(n / 3), y = 2 * v, b = function(t) {
				return (e[t] ^ e[t + 1] << v ^ e[t + 2] << y) & h;
			}, x = new cl(25e3), S = new sl(288), C = new sl(32), w = 0, T = 0, E = (u = 0, 0), D = 0, O = 0; o > u; ++u) {
				var k = b(u), ee = 32767 & u, te = _[k];
				if (g[ee] = te, _[k] = ee, u >= D) {
					var ne = o - u;
					if ((w > 7e3 || E > 24576) && ne > 423) {
						l = Ml(e, c, 0, x, S, C, T, E, O, u - O, l), E = w = T = 0, O = u;
						for (var re = 0; 286 > re; ++re) S[re] = 0;
						for (re = 0; 30 > re; ++re) C[re] = 0;
					}
					var ie = 2, ae = 0, oe = m, se = ee - te & 32767;
					if (ne > 2 && k == b(u - se)) for (var ce = Math.min(p, ne) - 1, A = Math.min(32767, u), j = Math.min(258, ne); A >= se && --oe && ee != te;) {
						if (e[u + ie] == e[u + ie - se]) {
							for (var le = 0; j > le && e[u + le] == e[u + le - se]; ++le);
							if (le > ie) {
								if (ie = le, ae = se, le > ce) break;
								var ue = Math.min(se, le - 2), de = 0;
								for (re = 0; ue > re; ++re) {
									var fe = u - se + re + 32768 & 32767, pe = fe - g[fe] + 32768 & 32767;
									pe > de && (de = pe, te = fe);
								}
							}
						}
						se += (ee = te) - (te = g[ee]) + 32768 & 32767;
					}
					if (ae) {
						x[E++] = 268435456 | ml[ie] << 18 | hl[ae];
						var M = 31 & ml[ie], N = 31 & hl[ae];
						T += ll[M] + ul[N], ++S[257 + M], ++C[N], D = u + ie, ++w;
					} else x[E++] = e[u], ++S[e[u]];
				}
			}
			l = Ml(e, c, a, x, S, C, T, E, O, u - O, l), a || (l = jl(c, l, Pl));
		}
		return wl(s, 0, r + Cl(l) + i);
	}(a = e, (o = t).level == null ? 6 : o.level, o.mem == null ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(a.length)))) : 12 + o.mem, s, c, !l)), d = u.length;
	return function(e, t) {
		var n = t.filename;
		if (e[0] = 31, e[1] = 139, e[2] = 8, e[8] = 2 > t.level ? 4 : t.level == 9 ? 2 : 0, e[9] = 3, t.mtime != 0 && Il(e, 4, Math.floor(new Date(t.mtime || Date.now()) / 1e3)), n) {
			e[3] = 8;
			for (var r = 0; n.length >= r; ++r) e[r + 10] = n.charCodeAt(r);
		}
	}(u, t), Il(u, d - 8, n.d()), Il(u, d - 4, r), u;
}
var Rl = !!c || !!s, zl = /* @__PURE__ */ new WeakMap(), Bl = "text/plain", Vl = 0, Hl = !1, Ul = (e, t) => {
	let [n, r] = e.split("#"), [i, a] = n.split("?");
	if (!a) return e;
	let o = a.split("&").filter((e) => e.split("=")[0] !== t).join("&");
	return `${i}${o ? `?${o}` : ""}${r ? `#${r}` : ""}`;
}, Wl = (e, t, n = !0) => {
	let r = e.indexOf("#"), i = r === -1 ? "" : e.slice(r), a = r === -1 ? e : e.slice(0, r), o = a.indexOf("?"), s = o === -1 ? a : a.slice(0, o), c = o === -1 ? "" : a.slice(o + 1), l = U({}, t), u = c.split("&").filter((e) => e !== "").map((e) => {
		let t = e.indexOf("="), r = t === -1 ? e : e.slice(0, t), i = n ? l[r] : void 0;
		return delete l[r], z(i) ? e : `${r}=${i}`;
	}), d = function(e, t = "&") {
		let n, r, i = [];
		return G(e, function(e, t) {
			F(e) || F(t) || t === "undefined" || (n = encodeURIComponent(((e) => e instanceof File)(e) ? e.name : e.toString()), r = encodeURIComponent(t), i[i.length] = r + "=" + n);
		}), i.join(t);
	}(l);
	return d && u.push(d), `${u.length > 0 ? `${s}?${u.join("&")}` : s}${i}`;
}, Gl = (e) => {
	if (e._encodedBody) return e._encodedBody;
	let { data: t, compression: n } = e;
	if (!t) return;
	if (n === qc.GZipJS) {
		let e = Ll(function(e) {
			var t = e.length;
			if (typeof TextEncoder < "u") return new TextEncoder().encode(e);
			for (var n = new ol(e.length + (e.length >>> 1)), r = 0, i = function(e) {
				n[r++] = e;
			}, a = 0; t > a; ++a) {
				if (r + 5 > n.length) {
					var o = new ol(r + 8 + (t - a << 1));
					o.set(n), n = o;
				}
				var s = e.charCodeAt(a);
				128 > s ? i(s) : 2048 > s ? (i(192 | s >>> 6), i(128 | 63 & s)) : s > 55295 && 57344 > s ? (i(240 | (s = 65536 + (1047552 & s) | 1023 & e.charCodeAt(++a)) >>> 18), i(128 | s >>> 12 & 63), i(128 | s >>> 6 & 63), i(128 | 63 & s)) : (i(224 | s >>> 12), i(128 | s >>> 6 & 63), i(128 | 63 & s));
			}
			return wl(n, 0, r);
		}(_c(t)), { mtime: 0 });
		return {
			contentType: Bl,
			body: e.buffer.slice(e.byteOffset, e.byteOffset + e.byteLength),
			estimatedSize: e.byteLength
		};
	}
	if (n === qc.Base64) {
		let n = function(e) {
			return e && btoa(encodeURIComponent(e).replace(/%([0-9A-F]{2})/g, (e, t) => String.fromCharCode(parseInt(t, 16))));
		}(_c(t)), r = e.transport === "sendBeacon", i = r ? n : ((e) => "data=" + encodeURIComponent(typeof e == "string" ? e : _c(e)))(n);
		return {
			contentType: r ? Bl : "application/x-www-form-urlencoded",
			body: i,
			estimatedSize: new Blob([i]).size
		};
	}
	let r = _c(t);
	return {
		contentType: "application/json",
		body: r,
		estimatedSize: new Blob([r]).size
	};
}, Kl = (e) => {
	let t = () => e.transport === "sendBeacon" ? {
		url: Wl(e.url, { compression: qc.Base64 }),
		encodedBody: Gl(U(U({}, e), {}, {
			compression: qc.Base64,
			_encodedBody: void 0
		}))
	} : {
		url: Ul(e.url, "compression"),
		encodedBody: Gl(U(U({}, e), {}, {
			compression: void 0,
			_encodedBody: void 0
		}))
	}, n;
	try {
		n = Gl(e);
	} catch (n) {
		if (Gi(e.compression, vc(e.url, "compression"))) return W.error("Failed to gzip request body, sending uncompressed payload", n), t();
		throw n;
	}
	return n && Gi(e.compression, vc(e.url, "compression")) && !((r = n.body) instanceof ArrayBuffer ? Wi(new Uint8Array(r)) : ArrayBuffer.isView(r) && Wi(new Uint8Array(r.buffer, r.byteOffset, r.byteLength))) ? (Hl = !0, t()) : {
		url: e.url,
		encodedBody: n
	};
	var r;
}, ql = (e) => {
	try {
		return Kl(e);
	} catch (n) {
		var t;
		W.error(n), (t = e.callback) == null || t.call(e, {
			statusCode: 0,
			error: n
		});
		return;
	}
}, Jl = function() {
	var e = H(function* (e) {
		let n = yield function(e) {
			return Qi.apply(this, arguments);
		}(_c(e.data), t.DEBUG, { rethrow: !0 });
		if (!n) return e;
		let r = yield n.arrayBuffer();
		return U(U({}, e), {}, { _encodedBody: {
			contentType: Bl,
			body: r,
			estimatedSize: r.byteLength
		} });
	});
	return function(t) {
		return e.apply(this, arguments);
	};
}(), Yl = (e) => Ht("AbortError", "PostHog request timed out" + (e ? ` after ${e}ms` : "")), Xl = /Failed to fetch|NetworkError|Load failed/i, Zl = (e) => e?.name === "TypeError" && Xl.test(e?.message || ""), Ql = (e) => {
	try {
		let t = function(e, t = Date.now(), n = 3e5) {
			if (typeof e != "string" || !e) return;
			let r = e.trim(), i = /^\d+\s*,/.test(r) ? r.slice(0, r.indexOf(",")).trim() : r;
			if (/^\d+$/.test(i)) {
				let e = 1e3 * Math.min(Number(i), n / 1e3);
				return e > 0 ? e : void 0;
			}
			if (!/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun)[a-z]*[ ,]/.test(i)) return;
			let a = /^\w{3} \w{3} /.test(i) ? i + " GMT" : i, o = Date.parse(a) - t;
			return Number.isFinite(o) && o > 0 ? Math.min(o, n) : void 0;
		}(e());
		return F(t) ? void 0 : Math.min(t, 3e4);
	} catch {
		return;
	}
}, $l = (e) => {
	var t;
	let n = ql(e);
	if (!n) return;
	let r = new c();
	zl.set(r, !0);
	let { url: i, encodedBody: a } = n;
	r.open(e.method || "GET", i, !0);
	let { contentType: o, body: s } = a ?? {};
	G(e.headers, function(e, t) {
		r.setRequestHeader(t, e);
	}), o && r.setRequestHeader("Content-Type", o), e.timeout && (r.timeout = e.timeout);
	let l = !1;
	r.ontimeout = () => {
		l = !0;
	}, r.onloadend = () => {
		var t;
		if (l) {
			var n;
			let t = Yl(e.timeout);
			W.warn(t), (n = e.callback) == null || n.call(e, {
				statusCode: 0,
				error: t
			});
			return;
		}
		let i = {
			statusCode: r.status,
			text: r.responseText
		};
		if (r.status === 200) try {
			i.json = JSON.parse(r.responseText);
		} catch {}
		(t = e.callback) == null || t.call(e, i, Ql(() => r.getResponseHeader("Retry-After")));
	}, (t = e.onSend) == null || t.call(e, i), r.send(s);
}, eu = (e) => {
	let t = ql(e);
	if (!t) return;
	let { url: n, encodedBody: r } = t, { contentType: i, body: a, estimatedSize: o } = r ?? {}, c = new Headers();
	G(e.headers, function(e, t) {
		c.append(t, e);
	}), i && c.append("Content-Type", i);
	let u = null, d = !1;
	if (l) {
		let t = new l();
		u = {
			signal: t.signal,
			timeout: setTimeout(() => {
				d = !0;
				try {
					t.abort(Yl(e.timeout));
				} catch (e) {
					p(e);
				}
			}, e.timeout)
		};
	}
	let f = !1, p = (t) => {
		var n;
		f || (f = !0, d && t?.name === "AbortError" || Zl(t) ? W.warn(t) : W.error(t), (n = e.callback) == null || n.call(e, {
			statusCode: 0,
			error: t
		}));
	}, m = 0, h = () => {
		Vl -= m, m = 0, u && clearTimeout(u.timeout);
	};
	try {
		var g;
		let t = U({
			method: e?.method || "GET",
			headers: c,
			referrerPolicy: "strict-origin",
			body: a,
			signal: u?.signal
		}, e.fetchOptions);
		(g = e.onSend) == null || g.call(e, n);
		let r = o ?? (F(a) ? 0 : void 0);
		t.keepalive = t.method === "POST" && !e._keepaliveDisabled && !1 !== t.keepalive && t.body === a && !F(r) && r >= 0 && 52428.8 > Vl + r, t.keepalive && (m = r, Vl += m), s(n, t).then((t) => t.text().then((n) => {
			var r;
			if (f) return;
			let i = {
				statusCode: t.status,
				text: n
			};
			if (t.status === 200) try {
				i.json = JSON.parse(n);
			} catch (e) {
				W.error(e);
			}
			f = !0, h(), (r = e.callback) == null || r.call(e, i, Ql(() => t.headers.get("Retry-After")));
		})).catch((e) => {
			h(), p(e);
		}).finally(h);
	} catch (e) {
		h(), p(e);
	}
}, tu = (e) => {
	try {
		let { url: t, encodedBody: n } = Kl(e), { contentType: r, body: a, estimatedSize: o } = n ?? {};
		if (!a) return;
		let c = a instanceof Blob ? a : new Blob([a], { type: r });
		if (i.sendBeacon(t, c)) return;
		let l = M(e.data) ? e.data : e.data?.batch;
		if (M(l) && l.length > 1 && (o ?? 0) > 16384) {
			let t = Math.ceil(l.length / 2), n = (t) => M(e.data) ? t : U(U({}, e.data), {}, { batch: t });
			tu(U(U({}, e), {}, { data: n(l.slice(0, t)) })), tu(U(U({}, e), {}, { data: n(l.slice(t)) }));
			return;
		}
		W.warn(`Beacon of ~${o ?? 0} bytes was rejected by the browser, falling back to ${s ? "fetch" : "XHR"}`), s ? eu(U(U({}, e), {}, { _keepaliveDisabled: !0 })) : $l(e);
	} catch (e) {
		W.warn("Beacon send failed", e);
	}
}, nu = (e, t, n, r) => {
	let i = r === "query" ? t === "POST" ? "sent_at" : "_" : void 0;
	return Wl(n === qc.GZipJS ? Ul(e, "compression") : e, U(U({}, i ? { [i]: Date.now().toString() } : {}), n === qc.GZipJS ? {} : { compression: n }));
}, ru = (() => {
	let e = [];
	return s && e.push({
		transport: "fetch",
		method: eu
	}), c && e.push({
		transport: "XHR",
		method: $l
	}), i != null && i.sendBeacon && e.push({
		transport: "sendBeacon",
		method: tu
	}), e;
})(), iu = !Rl && d?.indexOf("MSIE") === -1 && d?.indexOf("Mozilla") === -1;
function au(e, t, n) {
	var r, i, a;
	n && (t = U(U({}, t), {}, { callback: (e) => n(e) })), e.__loaded ? iu ? e.__request_queue.push(t) : e.rateLimiter.isServerRateLimited(t.batchKey) ? t.fireCallbackOnDrop && ((i = t.callback) == null || i.call(t, { statusCode: 429 })) : (t.transport = t.transport || e.config.api_transport, t.headers = U(U({}, e.config.request_headers), t.headers), t.compression = t.compression === "best-available" ? e.compression ?? t.compressionFallback : t.compression, (F(e.config.disable_beacon) ? e.config.__preview_disable_beacon : e.config.disable_beacon) && (t.disableTransport = ["sendBeacon"]), t.fetchOptions = t.fetchOptions || e.config.fetch_options, (r = t.onDispatch) == null || r.call(t), ((e, t) => {
		let n = U(U({}, e), {}, { callback: t ?? ((t) => e.callback?.call(e, t)) });
		n.timeout = n.timeout || 6e4;
		let r = n.transport ?? "fetch";
		r === "sendBeacon" && F(n.compression) && n.data && (n.compression = qc.Base64), n.method === "POST" && n.data && (n.timestampMode === "capture-body" ? n.data = ((e) => {
			var t;
			let n = (M(e) ? e : [e]).map((e) => U(U({}, e), e.timestamp instanceof Date && !isNaN(e.timestamp.getTime()) ? { timestamp: e.timestamp.toISOString() } : {})), r = n[0];
			return {
				api_key: (r == null || (t = r.properties) == null ? void 0 : t.token) ?? r?.token,
				batch: n,
				sent_at: (/* @__PURE__ */ new Date()).toISOString()
			};
		})(n.data) : n.timestampMode === "body" && (n.data = ((e, t = (/* @__PURE__ */ new Date()).toISOString()) => M(e) ? e.map((e) => U(U({}, e), {}, { sent_at: t })) : U(U({}, e), {}, { sent_at: t }))(n.data))), n.url = nu(n.url, n.method, n.compression, n.timestampMode);
		let i = ru.filter((e) => !n.disableTransport || !e.transport || !n.disableTransport.includes(e.transport)), a = function(e, t) {
			for (let n = 0; e.length > n; n++) if (t(e[n])) return e[n];
		}(i, (e) => e.transport === r)?.method ?? i[0].method;
		if (!a) throw Error("No available transport method");
		let o = (e) => {
			try {
				a(e);
			} catch (e) {
				var t;
				Zl(e) ? W.warn(e) : W.error(e), (t = n.callback) == null || t.call(n, {
					statusCode: 0,
					error: e
				});
			}
		};
		r !== "sendBeacon" && !n.preferSyncCompression && n.data && n.compression === qc.GZipJS && u && typeof Promise < "u" && !Hl ? Jl(n).then((e) => {
			o(e);
		}).catch((t) => {
			if (Ki(t)) return Hl = !0, void o(U(U({}, n), {}, {
				compression: void 0,
				url: nu(e.url, e.method, void 0, e.timestampMode)
			}));
			((e) => {
				if (!e || typeof e != "object") return !1;
				let t = "name" in e ? String(e.name) : "";
				return Ki(e) || t === Ui;
			})(t) && (Hl = !0), o(n);
		}) : o(n);
	})(t, (r, i) => {
		var a, o, s;
		e.rateLimiter.checkForLimiting(r), 400 > r.statusCode || (a = (o = e.config).on_request_error) == null || a.call(o, r), n ? n(r, i) : (s = t.callback) == null || s.call(t, r);
	})) : t.fireCallbackOnDrop && ((a = t.callback) == null || a.call(t, { statusCode: 0 }));
}
var ou = class {
	constructor(e, t) {
		this._isPaused = !0, this._queue = [], this._flushTimeoutMs = Ae(t?.flush_interval_ms || 3e3, 250, 5e3, W.createLogger("flush interval"), 3e3), this._sendRequest = e;
	}
	enqueue(e) {
		this._queue.push(e), this._flushTimeout || this._setFlushTimeout();
	}
	unload() {
		this._clearFlushTimeout();
		let e = this._queue.length > 0 ? this._formatQueue() : {}, t = Object.values(e);
		[...t.filter((e) => e.url.indexOf("/e") === 0), ...t.filter((e) => e.url.indexOf("/e") !== 0)].map((e) => {
			this._sendRequestSafely(U(U({}, e), {}, { callback: void 0 }), "sendBeacon");
		});
	}
	enable() {
		this._isPaused = !1, this._setFlushTimeout();
	}
	_setFlushTimeout() {
		this._isPaused || (this._flushTimeout = setTimeout(() => {
			this._clearFlushTimeout(), this._flush();
		}, this._flushTimeoutMs));
	}
	_flush() {
		if (this._queue.length > 0) {
			let e = this._formatQueue();
			for (let t in e) this._sendRequestSafely(e[t]);
		}
	}
	_sendRequestSafely(e, t) {
		try {
			this._sendRequest(e, t);
		} catch (e) {
			W.error(e);
		}
	}
	_clearFlushTimeout() {
		clearTimeout(this._flushTimeout), this._flushTimeout = void 0;
	}
	_formatQueue() {
		let e = {}, t = {};
		G(this._queue, (n) => {
			var r;
			let i = n, a = ((i ? i.batchKey : null) || i.url) + (i.batchGroup ? `:${i.batchGroup}` : "");
			F(e[a]) && (e[a] = U(U({}, i), {}, {
				data: [],
				callback: void 0,
				fireCallbackOnDrop: void 0
			}), t[a] = []), (r = e[a].data) == null || r.push(i.data), i.callback && t[a].push(i.callback);
		});
		for (let n in t) {
			let r = t[n];
			r.length && (e[n].callback = (e) => {
				for (let t of r) t(e);
			});
		}
		return this._queue = [], e;
	}
}, su = ["retriesPerformedSoFar"], cu = class {
	constructor(e) {
		this._instance = e, this._isPolling = !1, this._pollIntervalMs = 3e3, this._queue = [], this._queue = [], this._areWeOnline = !0, this.resume();
	}
	resume() {
		if (!F(n) && "onLine" in n.navigator) {
			if (this._areWeOnline = n.navigator.onLine, this._onlineListener) return;
			this._onlineListener = () => {
				this._areWeOnline = !0, this._flush();
			}, this._offlineListener = () => {
				this._areWeOnline = !1;
			}, q(n, "online", this._onlineListener), q(n, "offline", this._offlineListener);
		}
	}
	get length() {
		return this._queue.length;
	}
	retriableRequest(e, t) {
		let { retriesPerformedSoFar: n } = e, r = $i(e, su);
		he(n) && (r.url = Wl(r.url, { retry_count: n })), au(this._instance, t ? U(U({}, r), {}, { transport: t }) : r, (e, t) => {
			var i;
			if (e.statusCode !== 200 && (400 > e.statusCode || e.statusCode >= 500)) {
				if ((e.statusCode === 0 ? 3 : 10) > (n ?? 0)) return void this._enqueue(U({ retriesPerformedSoFar: n }, r), t);
				e.statusCode === 0 && W.warn(`Request failed before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped retrying after ${n ?? 0} retries.`);
			}
			(i = r.callback) == null || i.call(r, e);
		});
	}
	_enqueue(e, t) {
		let n = e.retriesPerformedSoFar || 0;
		e.retriesPerformedSoFar = n + 1;
		let r = Math.max(function(e) {
			let t = 3e3 * 2 ** e, n = t / 2, r = Math.min(18e5, t), i = (Math.random() - .5) * (r - n);
			return Math.ceil(r + i);
		}(n), t ?? 0), i = Date.now() + r;
		this._queue.push({
			retryAt: i,
			requestOptions: e
		});
		let a = `Enqueued failed request for retry in ${r}`;
		navigator.onLine || (a += " (Browser is offline)"), W.warn(a), this._isPolling || (this._isPolling = !0, this._poll());
	}
	_poll() {
		if (this._poller && clearTimeout(this._poller), this._queue.length === 0) return this._isPolling = !1, void (this._poller = void 0);
		this._poller = setTimeout(() => {
			this._areWeOnline && this._queue.length > 0 && this._flush(), this._poll();
		}, this._pollIntervalMs);
	}
	_flush() {
		let e = Date.now(), t = [], n = this._queue.filter((n) => e > n.retryAt || (t.push(n), !1));
		if (this._queue = t, n.length > 0) for (let { requestOptions: e } of n) this.retriableRequest(e);
	}
	unload() {
		this._poller &&= (clearTimeout(this._poller), void 0), this._isPolling = !1, F(n) || (this._onlineListener &&= (n.removeEventListener("online", this._onlineListener), void 0), this._offlineListener &&= (n.removeEventListener("offline", this._offlineListener), void 0));
		for (let { requestOptions: e } of this._queue) try {
			this._instance._send_request(U(U({}, e), {}, {
				callback: M(e.data) ? void 0 : e.callback,
				transport: "sendBeacon"
			}));
		} catch (e) {
			W.error(e);
		}
		this._queue = [];
	}
}, lu = class {
	constructor(e) {
		this._instance = e, this._updateScrollData = () => {
			this._context ||= {};
			let e = this.scrollElement(), t = this.scrollY(), n = e ? Math.max(0, e.scrollHeight - e.clientHeight) : 0, r = t + (e?.clientHeight || 0), i = e?.scrollHeight || 0;
			this._context.lastScrollY = Math.ceil(t), this._context.maxScrollY = Math.max(t, this._context.maxScrollY ?? 0), this._context.maxScrollHeight = Math.max(n, this._context.maxScrollHeight ?? 0), this._context.lastContentY = r, this._context.maxContentY = Math.max(r, this._context.maxContentY ?? 0), this._context.maxContentHeight = Math.max(i, this._context.maxContentHeight ?? 0);
		};
	}
	get _scrollRoot() {
		return this._instance.config.scroll_root_selector;
	}
	getContext() {
		return this._context;
	}
	resetContext() {
		let e = this._context;
		return this._context = void 0, setTimeout(this._updateScrollData, 0), e;
	}
	startMeasuringScrollPosition() {
		q(n, "scroll", this._updateScrollData, { capture: !0 }), q(n, "scrollend", this._updateScrollData, { capture: !0 }), q(n, "resize", this._updateScrollData);
	}
	scrollElement() {
		if (this._scrollRoot) {
			let t = M(this._scrollRoot) ? this._scrollRoot : [this._scrollRoot];
			for (let r of t) {
				var e;
				let t = n == null || (e = n.document) == null ? void 0 : e.querySelector(r);
				if (t) return t;
			}
		} else {
			var t;
			return n == null || (t = n.document) == null ? void 0 : t.documentElement;
		}
	}
	_scrollPosition(e) {
		var t, r;
		let i = e === "y" ? "scrollTop" : "scrollLeft";
		if (this._scrollRoot) {
			let e = this.scrollElement();
			return e && e[i] || 0;
		}
		return n ? e === "y" ? n.scrollY || n.pageYOffset || ((t = n.document) == null || (t = t.documentElement) == null ? void 0 : t.scrollTop) || 0 : n.scrollX || n.pageXOffset || ((r = n.document) == null || (r = r.documentElement) == null ? void 0 : r.scrollLeft) || 0 : 0;
	}
	scrollY() {
		return this._scrollPosition("y");
	}
	scrollX() {
		return this._scrollPosition("x");
	}
}, uu = (e) => Ac(e?.config.mask_personal_data_properties, e?.config.custom_personal_data_properties, e?.config.disable_capture_url_hashes), du = class {
	constructor(e, t, n, r) {
		this._onSessionIdCallback = (e) => {
			let t = this._getStored();
			if (t && t.sessionId === e) return;
			let n = {
				sessionId: e,
				props: this._sessionSourceParamGenerator(this._instance)
			};
			this._persistence.register({ [yi]: n });
		}, this._instance = e, this._sessionIdManager = t, this._persistence = n, this._sessionSourceParamGenerator = r || uu, this._sessionIdManager.onSessionId(this._onSessionIdCallback);
	}
	_getStored() {
		return this._persistence.props[yi];
	}
	getSetOnceProps() {
		let e = this._getStored()?.props;
		return e ? "r" in e ? jc(e, this._instance.config.disable_capture_url_hashes, this._instance.config.mask_personal_data_properties, this._instance.config.custom_personal_data_properties) : {
			$referring_domain: e.referringDomain,
			$pathname: e.initialPathName,
			utm_source: e.utm_source,
			utm_campaign: e.utm_campaign,
			utm_medium: e.utm_medium,
			utm_content: e.utm_content,
			utm_term: e.utm_term
		} : {};
	}
	getSessionProps() {
		let e = {};
		return G(Co(this.getSetOnceProps()), (t, n) => {
			n === "$current_url" && (n = "url"), e[`$session_entry_${le(n)}`] = t;
		}), e;
	}
}, fu = class {
	on(e, t) {
		return this._events[e] || (this._events[e] = []), this._events[e].push(t), () => {
			this._events[e] = this._events[e].filter((e) => e !== t);
		};
	}
	emit(e, t) {
		for (let n of this._events[e] || []) n(t);
		for (let n of this._events["*"] || []) n(e, t);
	}
	constructor() {
		this._events = {};
	}
}, pu = yo("[SessionId]"), mu = 864e5, hu = class {
	on(e, t) {
		return this._eventEmitter.on(e, t);
	}
	constructor(e, t, n) {
		var r;
		if (this._lastPersistedActivityTimestamp = null, this._lastCookieSyncTimestamp = null, this._sessionIdChangedHandlers = [], this._beforeUnloadListener = void 0, this._destroyed = !1, this._eventEmitter = new fu(), this._sessionHasBeenIdleTooLong = (e, t) => !(!he(e) || !he(t)) && Math.abs(e - t) > this.sessionTimeoutMs, !e.persistence) throw Error("SessionIdManager requires a PostHogPersistence instance");
		if (e.config.cookieless_mode === "always") throw Error("SessionIdManager cannot be used with cookieless_mode=\"always\"");
		this._config = e.config, this._persistence = e.persistence, this._windowId = void 0, this._sessionId = void 0, this._sessionStartTimestamp = null, this._pendingBootstrapSession = void 0, this._sessionActivityTimestamp = null, this._sessionIdGenerator = t || Fo, this._windowIdGenerator = n || Fo;
		let i = this._config.persistence_name || this._config.token;
		if (this._sessionTimeoutMs = 1e3 * Ae(this._config.session_idle_timeout_seconds || 1800, 60, 36e3, pu.createLogger("session_idle_timeout_seconds"), 1800), e.register({ $configured_session_timeout_ms: this._sessionTimeoutMs }), this._resetIdleTimer(), this._window_id_storage_key = "ph_" + i + "_window_id", this._primary_window_exists_storage_key = "ph_" + i + "_primary_window_exists", this._canUseSessionStorage()) {
			let e = X._parse(this._window_id_storage_key), t = X._parse(this._primary_window_exists_storage_key);
			e && !t ? this._windowId = e : X._remove(this._window_id_storage_key), X._set(this._primary_window_exists_storage_key, !0);
		}
		(r = this._config.bootstrap) != null && r.sessionID && this.setBootstrapSessionId(this._config.bootstrap.sessionID), this._listenToReloadWindow();
	}
	get sessionTimeoutMs() {
		return this._sessionTimeoutMs;
	}
	onSessionId(e) {
		return F(this._sessionIdChangedHandlers) && (this._sessionIdChangedHandlers = []), this._sessionIdChangedHandlers.push(e), this._sessionId && e(this._sessionId, this._windowId), () => {
			this._sessionIdChangedHandlers = this._sessionIdChangedHandlers.filter((t) => t !== e);
		};
	}
	_canUseSessionStorage() {
		return this._config.persistence !== "memory" && !this._persistence._disabled && X._is_supported();
	}
	_setWindowId(e) {
		e !== this._windowId && (this._windowId = e, this._canUseSessionStorage() && X._set(this._window_id_storage_key, e));
	}
	_getWindowId() {
		return this._windowId ? this._windowId : this._canUseSessionStorage() ? X._parse(this._window_id_storage_key) : null;
	}
	_isActivityChangeBelowGranularity(e) {
		let t = this._lastPersistedActivityTimestamp;
		return !R(t) && !R(e) && 5e3 > Math.abs(e - t);
	}
	_setSessionId(e, t, n) {
		let r = t !== this._sessionActivityTimestamp, i = e === this._sessionId && n === this._sessionStartTimestamp;
		this._sessionStartTimestamp = n, this._sessionActivityTimestamp = t, this._sessionId = e, i && !r || i && this._isActivityChangeBelowGranularity(t) || (this._lastPersistedActivityTimestamp = t, this._persistence.register({ [si]: [
			t,
			e,
			n
		] }));
	}
	_useCrossTabRefreshHardening() {
		let e = this._config?.persistence_save_debounce_ms;
		return he(e) && e > 0;
	}
	_refreshSessionIdFromStorage() {
		this._useCrossTabRefreshHardening() ? this._persistence.refreshKey(si) : (this._persistence.flush(), this._persistence.load());
	}
	_flushPendingActivityTimestamp() {
		if (R(this._sessionActivityTimestamp) || this._sessionActivityTimestamp === this._lastPersistedActivityTimestamp) return;
		this._refreshSessionIdFromStorage();
		let [, e, t] = this._getSessionId();
		e === this._sessionId && t === this._sessionStartTimestamp && (this._lastPersistedActivityTimestamp = this._sessionActivityTimestamp, this._persistence.register({ [si]: [
			this._sessionActivityTimestamp,
			this._sessionId ?? null,
			this._sessionStartTimestamp
		] }), this._persistence.flush());
	}
	_freshestActivityTimestamp() {
		let [e] = this._getSessionId(), t = he(e) ? e : 0, n = he(this._sessionActivityTimestamp) ? this._sessionActivityTimestamp : 0;
		return Math.max(t, n);
	}
	_isSessionIdleAfterCrossTabRefresh(e) {
		return this._refreshSessionIdFromStorage(), this._sessionHasBeenIdleTooLong(e, this._freshestActivityTimestamp());
	}
	_getSessionId() {
		let e = this._persistence.props[si];
		return M(e) && e.length === 2 && e.push(e[0]), e || [
			0,
			null,
			0
		];
	}
	resetSessionId() {
		this._lastPersistedActivityTimestamp = null, this._pendingBootstrapSession = void 0, clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._setSessionId(null, null, null);
	}
	setBootstrapSessionId(e, t = !1) {
		let n = ((e, t = (/* @__PURE__ */ new Date()).getTime()) => {
			try {
				let n = ((e) => {
					let t = e.replace(/-/g, "");
					if (t.length !== 32) throw Error("Not a valid UUID");
					if (t[12] !== "7") throw Error("Not a UUIDv7");
					return parseInt(t.substring(0, 12), 16);
				})(e);
				return n > t + 6e4 ? void pu.error("Bootstrap sessionID cannot be in the future") : n;
			} catch (e) {
				pu.error("Invalid sessionID in bootstrap", e);
				return;
			}
		})(e);
		return !F(n) && (t ? this._pendingBootstrapSession = {
			sessionId: e,
			sessionStartTimestamp: n
		} : this._setSessionId(e, (/* @__PURE__ */ new Date()).getTime(), n), !0);
	}
	destroy() {
		this._destroyed = !0, this._flushPendingActivityTimestamp(), clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._beforeUnloadListener && n && (n.removeEventListener(Pi, this._beforeUnloadListener, { capture: !1 }), this._beforeUnloadListener = void 0), this._sessionIdChangedHandlers = [];
	}
	_listenToReloadWindow() {
		this._beforeUnloadListener = () => {
			this._flushPendingActivityTimestamp(), this._canUseSessionStorage() && X._remove(this._primary_window_exists_storage_key);
		}, q(n, Pi, this._beforeUnloadListener, { capture: !1 });
	}
	checkAndGetSessionAndWindowId(e = !1, t = null, n = !1) {
		if (this._config.cookieless_mode === "always") throw Error("checkAndGetSessionAndWindowId should not be called with cookieless_mode=\"always\"");
		let r = t || (/* @__PURE__ */ new Date()).getTime(), i = this._sessionId;
		if (n) this._lastCookieSyncTimestamp = r;
		else if (R(this._lastCookieSyncTimestamp) || this._lastCookieSyncTimestamp > r || r - this._lastCookieSyncTimestamp >= 1e3) {
			var a, o;
			(a = (o = this._persistence).syncCookieProperties) == null || a.call(o), this._lastCookieSyncTimestamp = r;
		}
		let [, s, c] = this._getSessionId(), l = !F(i) && s !== i, u = this._freshestActivityTimestamp(), d = this._getWindowId(), f = this._pendingBootstrapSession, p = !!f && (f.sessionStartTimestamp > r + 6e4 || r - f.sessionStartTimestamp > mu), m = f ? p : he(c) && Math.abs(r - c) > mu, h = !1, g = l, _ = !s || !!f, v = s, y = !_ && !e && this._sessionHasBeenIdleTooLong(r, u);
		if (y && (y = this._isSessionIdleAfterCrossTabRefresh(r), y || pu.info("cross-tab refresh kept the session alive", { sessionId: s }), [, s, c] = this._getSessionId(), y || (_ = !s || !!f)), _ || y || m) {
			g = !1;
			let e = f && !p;
			s = e ? f.sessionId : this._sessionIdGenerator(), d = this._windowIdGenerator(), pu.info("new session ID assigned", {
				sessionId: s,
				windowId: d,
				bootstrapped: !!e,
				changeReason: {
					noSessionId: _,
					activityTimeout: y,
					sessionPastMaximumLength: m
				}
			}), c = e ? f.sessionStartTimestamp : r, this._pendingBootstrapSession = void 0, h = !0;
		} else d || (d = this._windowIdGenerator(), h = !0), g ||= s !== v, g && (pu.info("adopted cross-tab session id", {
			sessionId: s,
			windowId: d
		}), h = !0);
		let b = he(u) && e && !m ? u : r, x = he(c) ? c : (/* @__PURE__ */ new Date()).getTime();
		this._setWindowId(d), this._setSessionId(s, b, x), e || this._resetIdleTimer();
		let S = {
			noSessionId: _,
			activityTimeout: y,
			sessionPastMaximumLength: m,
			crossTabAdoption: g
		};
		return h && this._sessionIdChangedHandlers.forEach((e) => e(s, d, S)), {
			sessionId: s,
			windowId: d,
			sessionStartTimestamp: x,
			changeReason: h ? S : void 0,
			lastActivityTimestamp: u
		};
	}
	_resetIdleTimer() {
		this._destroyed || (clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = setTimeout(() => {
			if (!this._destroyed) {
				if (this._isSessionIdleAfterCrossTabRefresh((/* @__PURE__ */ new Date()).getTime())) {
					let e = this._sessionId;
					this.resetSessionId(), this._eventEmitter.emit("forcedIdleReset", { idleSessionId: e });
				} else this._resetIdleTimer();
			}
		}, 1.1 * this.sessionTimeoutMs));
	}
}, gu = Object.freeze([
	"2026-08-30",
	"2026-08-29",
	"2026-06-25",
	"2026-05-30",
	"2026-01-30",
	"2025-11-30",
	"2025-05-24"
]), _u = function(e, t) {
	if (!e) return !1;
	let n = e.userAgent;
	if (n && ke(n, t)) return !0;
	try {
		let n = e?.userAgentData;
		if (n?.brands && n.brands.some((e) => ke(e?.brand, t))) return !0;
	} catch {}
	return !!e.webdriver;
};
function vu() {
	return (vu = H(function* () {
		let e = i?.userAgentData;
		if (e?.getHighEntropyValues) try {
			let t = (yield e.getHighEntropyValues(["model"]))?.model;
			return I(t) && t.length > 0 ? t : void 0;
		} catch (e) {
			W.info("Unable to resolve $device_model from userAgentData.getHighEntropyValues", e);
			return;
		}
	})).apply(this, arguments);
}
function yu(e, t, n) {
	return _c({
		distinct_id: e,
		userPropertiesToSet: t,
		userPropertiesToSetOnce: n
	});
}
var bu = "custom", xu = "i.posthog.com", Su = /^\/static\//, Cu = [
	"/s/",
	"/e/",
	"/i/"
], wu = class {
	constructor(e) {
		this._regionCache = {}, this.instance = e;
	}
	get apiHost() {
		let e = this.instance.config.api_host.trim().replace(/\/$/, "");
		return e === "https://app.posthog.com" ? "https://us.i.posthog.com" : e;
	}
	get flagsApiHost() {
		let e = this.instance.config.flags_api_host;
		return e ? e.trim().replace(/\/$/, "") : this.apiHost;
	}
	get uiHost() {
		let e = this.instance.config.ui_host?.replace(/\/$/, "");
		return e ||= this.apiHost.replace(`.${xu}`, ".posthog.com"), e === "https://app.posthog.com" ? "https://us.posthog.com" : e;
	}
	get region() {
		return this._regionCache[this.apiHost] || (this._regionCache[this.apiHost] = /https:\/\/(app|us|us-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "us" : /https:\/\/(eu|eu-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "eu" : bu), this._regionCache[this.apiHost];
	}
	_staticAssetHostOverride(e) {
		if (!Su.test(e)) return;
		let t = this.instance.config.asset_host;
		return typeof t == "string" && t.trim().replace(/\/$/, "") || void 0;
	}
	_urlKey(e) {
		let t = cc(e);
		return t ? t.protocol + "//" + t.host + t.pathname : void 0;
	}
	_prepareEndpoint(e, t, n) {
		if (e === "ui") return n;
		let r = n, i = this.instance.config.rewriteRequestPath;
		if (i) {
			let e = cc(n)?.href || n;
			r = i(new URL(e)).toString();
		}
		if (i && e === "api" && Cu.some((e) => t.indexOf(e) === 0)) {
			let e = this._urlKey(r);
			if (e) {
				let t = this.apiHost, n = this._ingestionEndpoints;
				n?.apiHost === t && n.rewriteRequestPath === i || (n = {
					apiHost: t,
					rewriteRequestPath: i,
					urls: /* @__PURE__ */ new Set()
				}, this._ingestionEndpoints = n), n.urls.add(e);
			}
		}
		return r;
	}
	isIngestionEndpoint(e) {
		let t = this._ingestionEndpoints, n = this._urlKey(e);
		return t?.apiHost === this.apiHost && t.rewriteRequestPath === this.instance.config.rewriteRequestPath && !!n && t.urls.has(n);
	}
	endpointFor(e, t = "") {
		if (t &&= t[0] === "/" ? t : `/${t}`, e === "ui") return this._prepareEndpoint(e, t, this.uiHost + t);
		if (e === "flags") return this._prepareEndpoint(e, t, this.flagsApiHost + t);
		if (e === "assets") {
			let n = this._staticAssetHostOverride(t);
			if (n) return this._prepareEndpoint(e, t, `${n}${t}`);
		}
		if (this.region === bu) return this._prepareEndpoint(e, t, this.apiHost + t);
		let n = xu + t;
		switch (e) {
			case "assets": return this._prepareEndpoint(e, t, `https://${this.region}-assets.${n}`);
			case "api": return this._prepareEndpoint(e, t, `https://${this.region}.${n}`);
		}
	}
}, Q = yo("[Surveys]"), Tu = (e) => {
	try {
		let t = ((e) => ((e, t) => `seenSurvey_${function(e) {
			return e.current_iteration && e.current_iteration > 0 ? `${e.id}_${e.current_iteration}` : e.id;
		}(t)}`)(0, e))(e);
		if (localStorage.getItem(t)) return;
		localStorage.setItem(t, "true");
	} catch (e) {
		Q.error("Failed to persist survey seen state", e);
	}
}, Eu = [
	Yc.Popover,
	Yc.Widget,
	Yc.API
], Du = {
	ignoreConditions: !1,
	ignoreDelay: !1,
	displayType: Qc.Popover
}, Ou = yo("[PostHog ExternalIntegrations]"), ku = {
	intercom: "intercom-integration",
	crispChat: "crisp-chat-integration"
}, Au = class {
	constructor(e) {
		this._instance = e;
	}
	_loadScript(e, t) {
		var n;
		(n = m(this._instance)) == null || n(this._instance, e, (e) => {
			if (e) return Ou.error("failed to load script", e);
			t();
		});
	}
	startIfEnabledOrStop() {
		for (let [r, i] of Object.entries(this._instance.config.integrations ?? {})) {
			var e, t, n;
			i && !((e = p.__PosthogExtensions__) != null && (e = e.integrations) != null && e[r]) && this._loadScript(ku[r], () => {
				var e;
				(e = p.__PosthogExtensions__) == null || (e = e.integrations) == null || (e = e[r]) == null || e.start(this._instance);
			}), !i && (t = p.__PosthogExtensions__) != null && (t = t.integrations) != null && t[r] && ((n = p.__PosthogExtensions__) == null || (n = n.integrations) == null || (n = n[r]) == null || n.stop());
		}
	}
}, ju = class {
	constructor(e) {
		this.disabled = !1 === e;
		let t = P(e) ? e : {};
		this.thresholdPx = t.threshold_px || 30, this.timeoutMs = t.timeout_ms || 1e3, this.clickCount = t.click_count || 3, this.clicks = [], this.lastTarget = null, this.lastTimestamp = 0;
	}
	isRageClick(e, t, n, r) {
		if (this.disabled) return !1;
		let i = function(e) {
			if (typeof Node > "u" || !(e instanceof Element)) return null;
			let t = Object.getOwnPropertyDescriptor(Node.prototype, "parentNode")?.get;
			if (!t) return null;
			let n = e;
			for (; n && n.nodeType === 1;) {
				if (n.localName === "label") return n;
				n = t.call(n);
			}
			return null;
		}(this.lastTarget), a = !!i && !!r && i.control === r && 50 > n - this.lastTimestamp;
		if (this.lastTarget = r ?? null, this.lastTimestamp = n, a) return !1;
		let o = this.clicks[this.clicks.length - 1];
		if (o && Math.abs(e - o.x) + Math.abs(t - o.y) < this.thresholdPx && this.timeoutMs > n - o.timestamp) {
			if (this.clicks.push({
				x: e,
				y: t,
				timestamp: n
			}), this.clicks.length === this.clickCount) return !0;
		} else this.clicks = [{
			x: e,
			y: t,
			timestamp: n
		}];
		return !1;
	}
}, Mu = () => typeof window > "u" ? void 0 : window, Nu = () => typeof document > "u" ? void 0 : document, Pu = "$copy_autocapture", Fu = [
	"password",
	"hidden",
	"file",
	"checkbox",
	"button",
	"submit",
	"reset",
	"image"
], Iu = yo("[AutoCapture]");
function Lu(e, t) {
	return t.length > e ? t.slice(0, e) + "..." : t;
}
function Ru(e) {
	if (e.previousElementSibling) return e.previousElementSibling;
	let t = e;
	do
		t = t.previousSibling;
	while (t && !is(t));
	return t;
}
function zu(e, { e: t, maskAllElementAttributes: n, maskAllText: r, elementAttributeIgnoreList: i, elementsChainAsString: a, disableCaptureUrlHashes: o }) {
	if (!is(e)) return { props: {} };
	let s = [e], c = /* @__PURE__ */ new Set([e]), l = e;
	for (; !as(l, "body") && 1e3 > s.length;) {
		let e = l.assignedSlot || l.parentNode, t = ss(e) ? e.host : e && is(e) ? e : null;
		if (!t || c.has(t)) break;
		c.add(t), s.push(t), l = t;
	}
	let u = t.type === "click" && e.namespaceURI === "http://www.w3.org/2000/svg" ? s.findIndex((e) => as(e, "button") || as(e, "a")) : -1;
	u > 0 && (r ||= s.slice(0, u + 1).some((e) => !Ns(e) || Ps(e)));
	let d = [], f = {}, p, m = !1, h = !1;
	if (G(s, (e) => {
		let t = Ns(e);
		if (t && as(e, "a") && !n && !i?.includes("href")) {
			let n = e.getAttribute("href");
			m = !!(t && n && Hs(n)) && (o ? Ut(n) : n);
		}
		A(us(e), "ph-no-capture") && (h = !0), d.push(function(e, t, n, r, i = !1) {
			let a = e.tagName.toLowerCase(), o = { tag_name: a };
			ms.indexOf(a) > -1 && !n && (o.$el_text = a.toLowerCase() === "a" || a.toLowerCase() === "button" ? Lu(1024, Us(e)) : Lu(1024, fs(e)));
			let s = us(e);
			t || r != null && r.includes("class") || 0 >= s.length || (o.classes = s.filter(function(e) {
				return e !== "";
			})), G(Ms(e) ? [] : e.attributes, function(n) {
				var a;
				if ((!Ps(e) || [
					"name",
					"id",
					"class",
					"aria-label"
				].indexOf(n.name) !== -1) && !r?.includes(n.name) && !t && Hs(n.value) && (!I(a = n.name) || a.substring(0, 10) !== "_ngcontent" && a.substring(0, 7) !== "_nghost")) {
					let e = n.value;
					n.name === "class" && (e = cs(e).join(" ")), o["attr__" + n.name] = Lu(1024, n.name === "href" && i ? Ut(e) : e);
				}
			});
			let c = 1, l = 1, u = e;
			for (; u = Ru(u);) c++, u.tagName === e.tagName && l++;
			return o.nth_child = c, o.nth_of_type = l, o;
		}(e, n, r, i, o)), G(function(e) {
			if (!Ns(e)) return {};
			let t = {};
			return G(e.attributes, function(e) {
				if (e.name && e.name.indexOf("data-ph-capture-attribute") === 0) {
					let n = e.name.replace("data-ph-capture-attribute-", ""), r = e.value;
					n && r && Hs(r) && (t[n] = r);
				}
			}), t;
		}(e), (e, t) => {
			({}).hasOwnProperty.call(f, t) || (f[t] = e);
		});
	}), h) return {
		props: {},
		explicitNoCapture: h
	};
	if (u > 0 && (e = s[u], d.splice(0, u)), r || (d[0].$el_text = as(e, "a") || as(e, "button") ? Us(e) : fs(e)), m) {
		var g;
		d[0].attr__href = m;
		let e = cc(m)?.host, t = (g = Mu()) == null || (g = g.location) == null ? void 0 : g.host;
		e && t && e !== t && (p = m);
	}
	return {
		props: K((v = t.type, {
			$event_type: v,
			$ce_version: 1
		}), a ? {} : { $elements: d }, { $elements_chain: (_ = d, M(_) ? function(e) {
			return e.map((e) => {
				let t = "";
				if (e.tag_name && (t += e.tag_name), e.attr_class) {
					e.attr_class.sort();
					for (let n of e.attr_class) t += `.${n.replace(/"/g, "")}`;
				}
				let n = U(U(U(U({}, e.text ? { text: e.text } : {}), {}, {
					"nth-child": e.nth_child ?? 0,
					"nth-of-type": e.nth_of_type ?? 0
				}, e.href ? { href: e.href } : {}), e.attr_id ? { attr_id: e.attr_id } : {}), e.attributes), r = {};
				return xo(n).sort(([e], [t]) => function(e, t) {
					return t > e ? -1 : +(e > t);
				}(e, t)).forEach(([e, t]) => r[Gs(e.toString())] = Gs(t.toString())), t += ":", t += xo(r).map(([e, t]) => `${e}="${t}"`).join(""), t;
			}).join(";");
		}(function(e) {
			return e.map((e) => {
				let t = {
					text: e.$el_text?.slice(0, 400),
					tag_name: e.tag_name,
					href: e.attr__href?.slice(0, 2048),
					attr_class: Ks(e),
					attr_id: e.attr__id,
					nth_child: e.nth_child,
					nth_of_type: e.nth_of_type,
					attributes: {}
				};
				return xo(e).filter(([e]) => e.indexOf("attr__") === 0).forEach(([e, n]) => t.attributes[e] = n), t;
			});
		}(_)) : "") }, d[0]?.$el_text ? { $el_text: d[0]?.$el_text } : {}, p && t.type === "click" ? { $external_click_url: p } : {}, f),
		target: e
	};
	var _, v;
}
var Bu = "autocapture", Vu = class {
	_clearPointer() {
		this._pointerDown = void 0, clearTimeout(this._pointerExpiry), this._pointerExpiry = void 0;
	}
	_isExcludedPointerTarget(e) {
		if (!Ns(e)) return !0;
		let t = this._refreshConfig().css_selector_ignorelist ?? vs, n = /* @__PURE__ */ new Set(), r = e;
		for (; r;) {
			if (n.size >= 1e3 || n.has(r)) return !0;
			n.add(r);
			let e = r, i = us(e);
			if (A(i, "ph-no-capture") || A(i, "ph-sensitive") || Ps(e) || t.some((t) => hs(e, t))) return !0;
			let a = r.assignedSlot || r.parentNode;
			r = ss(a) ? a.host : a && is(a) ? a : null;
		}
		return !1;
	}
	_trackPointer(e) {
		if (!this.isEnabled || e.type === "pointercancel") return void this._clearPointer();
		if (e.type === "pointerdown") {
			this._clearPointer();
			let t = ps(e);
			e.isPrimary && e.button === 0 && !e.ctrlKey && t && is(t) && (this._pointerDown = {
				target: t,
				excluded: this._isExcludedPointerTarget(t),
				id: e.pointerId,
				x: e.clientX,
				y: e.clientY,
				released: !1,
				distinctId: this._client?.distinctId
			});
			return;
		}
		let t = this._pointerDown;
		t && (e.pointerId !== t.id || Math.abs(e.clientX - t.x) > 5 || Math.abs(e.clientY - t.y) > 5 ? this._clearPointer() : e.type === "pointerup" && (t.released = !0, this._pointerExpiry = setTimeout(() => this._clearPointer(), 0)));
	}
	_recoverClickTarget(e) {
		let t = this._pointerDown;
		this._clearPointer();
		let n = ps(e);
		if (t?.released && t.target.isConnected && t.distinctId === this._client?.distinctId && e.pointerId === t.id && (e.detail > 0 || e.pointerType === "touch" || e.pointerType === "pen") && e.button === 0 && 5 >= Math.abs(e.clientX - t.x) && 5 >= Math.abs(e.clientY - t.y) && n && (as(n, "html") || as(n, "body"))) {
			if (t.excluded) return null;
			let e = this._refreshConfig().css_selector_ignorelist ?? vs;
			return [
				n,
				Nu()?.documentElement,
				Nu()?.body
			].some((t) => {
				if (!t) return !1;
				let n = us(t);
				return A(n, "ph-no-capture") || A(n, "ph-sensitive") || !Ns(t) || Ps(t) || e.some((e) => hs(t, e));
			}) ? null : t.target;
		}
	}
	constructor(e) {
		this._configSource = e, this.name = Bu, this._initialized = !1, this._isDisabledServerSide = null, this._hasReceivedConfigResponse = !1, this._elementSelectorsByOwner = /* @__PURE__ */ new Map(), this._elementsChainAsString = !1, this._config = {
			enabled: !1,
			rageclick: !1,
			maskAllElementAttributes: !1,
			maskAllText: !1,
			disableCaptureUrlHashes: !1,
			remoteRequestsDisabled: !1
		}, this._disposed = !1, this._configSource.refresh(this._config), this.rageclicks = new ju(this._config.rageclick), this._elementSelectors = null;
	}
	setup(e) {
		this._compileUrlPatterns(), this._client = e;
		let t = e.onRemoteConfig(this.onRemoteConfig.bind(this));
		this._disposed ? t.dispose() : (this._remoteConfigSubscription = t, this.startIfEnabled());
	}
	dispose() {
		var e;
		this._disposed || (this._disposed = !0, this._client = void 0, (e = this._remoteConfigSubscription) == null || e.dispose(), this._remoteConfigSubscription = void 0, this._elementSelectorsByOwner.clear(), this._elementSelectors = null, this._removeDomEventHandlers());
	}
	_refreshConfig() {
		return this._configSource.refresh(this._config), this._config;
	}
	_compileUrlPatterns() {
		return this._refreshConfig(), this._config.url_allowlist = this._config.url_allowlist?.map((e) => new RegExp(e)), this._config.url_ignorelist = this._config.url_ignorelist?.map((e) => new RegExp(e)), this._config;
	}
	_addDomEventHandlers() {
		let e = Mu(), t = Nu();
		if (!this.isBrowserSupported()) return void Iu.info("Disabling Automatic Event Collection because this browser is not supported");
		if (!e || !t) return;
		this._listenerWindow = e, this._listenerDocument = t;
		let n = this._domEventHandler = (t) => {
			t ||= e?.event;
			try {
				if (t.type === "blur") return void this._clearPointer();
				if (t.type.indexOf("pointer") === 0) return void this._trackPointer(t);
				let e = t.type === "click" ? this._recoverClickTarget(t) : void 0;
				if (R(e)) return;
				this._captureEvent(t, "$autocapture", e);
			} catch (e) {
				Iu.error("Failed to capture event", e);
			}
		};
		if (q(e, "blur", n), q(t, "submit", n, { capture: !0 }), q(t, "change", n, { capture: !0 }), q(t, "click", n, { capture: !0 }), G([
			"pointerdown",
			"pointermove",
			"pointerup",
			"pointercancel"
		], (e) => {
			q(t, e, n, { capture: !0 });
		}), this._refreshConfig().capture_copied_text) {
			let n = this._copiedTextHandler = (t) => {
				t ||= e?.event;
				try {
					this._captureEvent(t, Pu);
				} catch (e) {
					Iu.error("Failed to capture clipboard event", e);
				}
			};
			q(t, "copy", n, { capture: !0 }), q(t, "cut", n, { capture: !0 }), q(t, "paste", n, { capture: !0 });
		}
	}
	_removeDomEventHandlers() {
		let e = this._listenerWindow, t = this._listenerDocument;
		this._clearPointer(), this._domEventHandler &&= (e?.removeEventListener("blur", this._domEventHandler), G([
			"pointerdown",
			"pointermove",
			"pointerup",
			"pointercancel"
		], (e) => {
			t?.removeEventListener(e, this._domEventHandler, !0);
		}), t?.removeEventListener("submit", this._domEventHandler, !0), t?.removeEventListener("change", this._domEventHandler, !0), t?.removeEventListener("click", this._domEventHandler, !0), void 0), this._copiedTextHandler &&= (t?.removeEventListener("copy", this._copiedTextHandler, !0), t?.removeEventListener("cut", this._copiedTextHandler, !0), t?.removeEventListener("paste", this._copiedTextHandler, !0), void 0), this._listenerWindow = void 0, this._listenerDocument = void 0, this._initialized = !1;
	}
	startIfEnabled() {
		this.isEnabled || this._clearPointer(), !this._disposed && this._client && this.isEnabled && !this._initialized && (this._addDomEventHandlers(), this._initialized = !0);
	}
	onRemoteConfig(e) {
		if (this._disposed) return;
		if (this._hasReceivedConfigResponse = !0, !e.ok) return void this.startIfEnabled();
		let t = e.config;
		t.elementsChainAsString && (this._elementsChainAsString = t.elementsChainAsString);
		let n = t.autocapture_opt_out;
		var r;
		V(n) && ((r = this._client) == null || r.kv.set("$autocapture_disabled_server_side", n), this._isDisabledServerSide = n), this.startIfEnabled();
	}
	setElementSelectors(e, t = this) {
		if (this._disposed) return;
		e.size ? this._elementSelectorsByOwner.set(t, new Set(e)) : this._elementSelectorsByOwner.delete(t);
		let n = /* @__PURE__ */ new Set();
		this._elementSelectorsByOwner.forEach((e) => {
			e.forEach((e) => n.add(e));
		}), this._elementSelectors = n;
	}
	getElementSelectors(e, t) {
		var n;
		let r = [];
		return (n = this._elementSelectors) == null || n.forEach((n) => {
			(Nu()?.querySelectorAll(n))?.forEach((i) => {
				e !== i && t !== i || A(r, n) || r.push(n);
			});
		}), r;
	}
	get isEnabled() {
		if (this._disposed) return !1;
		let e = this._client?.kv.get(re), t = this._isDisabledServerSide, n = this._refreshConfig();
		if (!n.remoteRequestsDisabled && !this._hasReceivedConfigResponse) return !1;
		let r = n.remoteRequestsDisabled && !this._hasReceivedConfigResponse;
		if (R(t) && !V(e) && !r) return !1;
		let i = this._isDisabledServerSide ?? !!e;
		return !!n.enabled && !i;
	}
	_captureEvent(e, t = "$autocapture", n) {
		if (!this.isEnabled) return void this._clearPointer();
		let r = n || ps(e);
		os(r) && (r = r.parentNode || null);
		let i = this._compileUrlPatterns();
		var a;
		t === "$autocapture" && e.type === "click" && e instanceof MouseEvent && i.rageclick && (a = this.rageclicks) != null && a.isRageClick(e.clientX, e.clientY, e.timeStamp || (/* @__PURE__ */ new Date()).getTime(), r) && ks(r, i.rageclick) && this._captureEvent(e, "$rageclick", n);
		let o = t === Pu, s = o ? U(U({}, i), {}, { dom_event_allowlist: void 0 }) : i;
		if (r && function(e, t, n, r, i, a) {
			let o = typeof window > "u" ? void 0 : window;
			if (!o || As(e) || n?.url_allowlist && !ls(n.url_allowlist, a) || n?.url_ignorelist && ls(n.url_ignorelist, a)) return !1;
			if (n?.dom_event_allowlist) {
				let e = n.dom_event_allowlist;
				if (e && !e.some((e) => t.type === e)) return !1;
			}
			let { parentIsUsefulElement: s, targetElementList: c, isComplete: l } = js(e, r);
			if (!l || !function(e, t) {
				let n = t?.element_allowlist;
				if (F(n)) return !0;
				for (let t of e) if (n.some((e) => t.tagName.toLowerCase() === e)) return !0;
				return !1;
			}(c, n) || !gs(c, n?.css_selector_allowlist) || gs(c, n?.css_selector_ignorelist ?? vs)) return !1;
			try {
				let n = o.getComputedStyle(e);
				if (n && n.getPropertyValue("cursor") === "pointer" && t.type === "click") return !0;
			} catch {}
			let u = e.tagName.toLowerCase();
			switch (u) {
				case "html": return !1;
				case "form": return (i || ["submit"]).indexOf(t.type) >= 0;
				case "input":
				case "select":
				case "textarea": return (i || ["change", "click"]).indexOf(t.type) >= 0;
				default: return s ? (i || ["click"]).indexOf(t.type) >= 0 : (i || ["click"]).indexOf(t.type) >= 0 && (ms.indexOf(u) > -1 || e.getAttribute("contenteditable") === "true");
			}
		}(r, e, s, o, o ? [
			"copy",
			"cut",
			"paste"
		] : void 0, { config: { get_current_url: i.getCurrentUrl } })) {
			var c;
			let { props: n, explicitNoCapture: a, target: o } = zu(r, {
				e,
				maskAllElementAttributes: i.maskAllElementAttributes,
				maskAllText: i.maskAllText,
				elementAttributeIgnoreList: i.element_attribute_ignorelist,
				elementsChainAsString: this._elementsChainAsString,
				disableCaptureUrlHashes: i.disableCaptureUrlHashes
			});
			if (a) return !1;
			let s = this.getElementSelectors(r, o);
			if (s && s.length > 0 && (n.$element_selectors = s), t === Pu) {
				let t = e.type || "clipboard";
				if (t !== "paste") {
					var l;
					let e = (l = Mu()) == null || (l = l.getSelection()) == null ? void 0 : l.toString(), t = ds(e);
					if (!t) return !1;
					n.$selected_content = t, n.$clipboard_text_length = e?.length ?? 0;
				}
				n.$copy_type = t;
			}
			if (t === "$autocapture" && e.type === "change" && i.capture_value_css_selector_allowlist && !i.maskAllText && (as(u = r, "input") ? !A(Fu, u.type) : as(u, "textarea") || as(u, "select") && !u.multiple) && function(e, t) {
				if (!Ns(e)) return !1;
				let n = t.css_selector_ignorelist ?? vs, r = /* @__PURE__ */ new Set(), i = e;
				for (as(e, "select") && (i = e.options[e.selectedIndex] || e); i;) {
					let e = i, t = us(e);
					if (r.size >= 1e3 || r.has(i) || A(t, "ph-sensitive") || A(t, "ph-no-capture") || n.some((t) => hs(e, t))) return !1;
					r.add(i);
					let a = i.assignedSlot || i.parentNode;
					i = ss(a) ? a.host : a && is(a) ? a : null;
				}
				return !0;
			}(r, i) && !r.querySelector(".ph-no-capture, .ph-sensitive")) {
				let e = i.capture_value_css_selector_allowlist, t = !1;
				try {
					t = N(e) ? !!e(r) : M(e) && e.some((e) => hs(r, e));
				} catch (e) {
					Iu.error("capture_value_css_selector_allowlist threw", e);
				}
				t && (n.$input_value = r.value);
			}
			return (c = this._client) == null || c.capture(t, n), !0;
		}
		var u;
	}
	isBrowserSupported() {
		return N(Nu()?.querySelectorAll);
	}
}, Hu = "featureFlags", Uu = "logs", Wu = () => {
	var e;
	return n != null && (e = n.performance) != null && e.now ? n.performance.now() : Date.now();
}, Gu = [], Ku = [
	50,
	75,
	100,
	150,
	200,
	300,
	400,
	500,
	750,
	1e3,
	1500,
	2e3,
	3e3,
	5e3,
	1e4
], qu = [
	5,
	10,
	25,
	...Ku
], Ju = class {
	constructor(e) {
		this._instance = e;
	}
	initialize() {}
	get(e) {
		let t = this._instance.persistence;
		if (typeof e == "string") return t?.get_property(e);
		let n = {};
		for (let r of e) {
			let e = t?.get_property(r);
			F(e) || (n[r] = e);
		}
		return n;
	}
	set(e, t) {
		var n;
		(n = this._instance.persistence) == null || n.register(typeof e == "string" ? { [e]: t } : e);
	}
	remove(e) {
		var t;
		(t = this._instance.persistence) == null || t.unregister(e);
	}
}, Yu = class {
	constructor(e) {
		this.instance = e, this._logger = W, this.kv = new Ju(e), this.onSession = (e) => $c(this.instance.onSessionId((t) => {
			try {
				e(t);
			} catch (e) {
				this._logger.error("Browser extension session listener failed", e);
			}
		})), this.onEvent = (e) => $c(this.instance._addCaptureHook((t, n) => {
			if (n) try {
				e({
					event: t,
					properties: n.properties
				});
			} catch (e) {
				this._logger.error("Browser extension event listener failed", e);
			}
		})), this.onRemoteConfig = (e) => {
			let t = (t) => {
				try {
					e(t);
				} catch (e) {
					this._logger.error("Browser extension remote config listener failed", e);
				}
			}, n = this.instance._internalEventEmitter.on("extensionsRemoteConfig", t);
			return this.instance._lastRemoteConfig && t(this.instance._lastRemoteConfig), $c(n);
		};
	}
	get logger() {
		return this._logger;
	}
	get distinctId() {
		return this.instance.get_distinct_id();
	}
	get anonymousId() {
		return this.instance.get_property("$device_id") ?? this.distinctId;
	}
	get deviceId() {
		let e = this.instance.get_property(Kr);
		return typeof e == "string" ? e : void 0;
	}
	get library() {
		return {
			name: t.LIB_NAME,
			version: t.LIB_VERSION
		};
	}
	get initialPersonProperties() {
		return this.instance.persistence?.get_initial_props() ?? {};
	}
	get groups() {
		return this.instance.getGroups();
	}
	get session() {
		try {
			let e = this.instance.sessionManager?.checkAndGetSessionAndWindowId(!0);
			return {
				sessionId: e?.sessionId ?? "",
				windowId: e?.windowId ?? "",
				sessionStartTimestamp: e?.sessionStartTimestamp ?? 0,
				lastActivityTimestamp: e?.lastActivityTimestamp ?? 0
			};
		} catch {
			return {
				sessionId: "",
				windowId: "",
				sessionStartTimestamp: 0,
				lastActivityTimestamp: 0
			};
		}
	}
	get isOptedOut() {
		return this.instance.has_opted_out_capturing();
	}
	get canCapture() {
		return N(this.instance.is_capturing) ? this.instance.is_capturing() : !this.isOptedOut;
	}
	get isRateLimited() {
		return !!this.instance.rateLimiter?.isClientRateLimited;
	}
	get projectToken() {
		return this.instance.config.token;
	}
	getExtension(e) {
		let t;
		switch (e) {
			case Hu:
			case "featureFlagsCommon":
				t = this.instance.featureFlags;
				break;
			case Uu:
				t = this.instance.logs;
				break;
			case "surveys":
				t = this.instance.surveys;
				break;
			case Bu: t = this.instance.autocapture;
		}
		return t;
	}
	capture(e, t, n) {
		if (!n) return this._notRateLimited(this.instance.capture(e, t));
		let r = U(U({
			timestamp: n.timestamp,
			uuid: n.uuid,
			$set: n.set,
			$set_once: n.setOnce
		}, n.delivery === "unload" ? {
			transport: "sendBeacon",
			send_instantly: !0
		} : {}), n.delivery === "immediate" ? { send_instantly: !0 } : {});
		return this._notRateLimited(this.instance.capture(e, t, r));
	}
	_notRateLimited(e) {
		return !F(e) || !this.instance.rateLimiter?.lastEventRateLimited;
	}
	registerDynamicEventProperties(e) {
		return $c(this.instance._registerExtensionEventProperties(e));
	}
	sendRequest(e) {
		var t = this;
		return H(function* (e, r = {}) {
			let i = r.target ?? "api", a = r.query ? Wl(e, r.query) : e, o = t.instance.requestRouter.endpointFor(i, a), s = {
				method: r.method,
				url: o,
				data: r.body,
				headers: r.headers,
				timeout: r.timeoutMs,
				fireCallbackOnDrop: !0,
				transport: r.transport,
				compression: r.compression,
				compressionFallback: r.target === "flags" && r.compression === "best-available" ? oe.Base64 : void 0,
				timestampMode: r.sentAt
			};
			return i === "api" && e === "/i/v1/logs" && (s.batchKey = "logs"), r.transport === "sendBeacon" ? (t.instance._send_request(s), { statusCode: 202 }) : new Promise((e) => {
				if (s.callback = e, i === "flags" && t.instance.config.metrics?.flags) {
					let r, i;
					s.onDispatch = () => {
						r = Wu();
					}, s.onSend = (e) => {
						i = ((e) => {
							try {
								return ((e) => {
									let t = n?.PerformanceObserver, r = cc(e)?.href;
									if (!t || !r) return;
									let i = Wu(), a = {
										name: r,
										before: 1 / 0,
										inFlight: !0
									}, o, s, c, l = 1 / 0, u = !1, d = () => {
										u || (u = !0, clearTimeout(c), m.disconnect(), Gu.splice(Gu.indexOf(a), 1));
									}, f = !1, p = (e) => {
										for (let t of e) {
											let e = t.startTime;
											t.name !== r || (f ? i >= e : i > e) || e >= a.before || o && e >= o.startTime || (o = t);
										}
										if (o && s && l >= o.startTime) {
											let e = s;
											d(), e(o);
										}
									}, m = new t((e) => p(e.getEntriesByName(r, "resource")));
									m.observe({ entryTypes: ["resource"] });
									for (let e of Gu) e.name === r && (e.before = Math.min(e.before, i), f ||= e.inFlight);
									return Gu.push(a), {
										take(e, t) {
											u || (l = e, a.inFlight = !1, s = t, c = setTimeout(d, 5e3), N(m.takeRecords) && p(m.takeRecords()));
										},
										stop: d
									};
								})(e);
							} catch {
								return;
							}
						})(e);
					}, s.callback = (n) => {
						if (e(n), F(r)) return;
						let a = r, s = Wu();
						try {
							let e = ((e, t) => {
								let n = t.statusCode || void 0, r = { "server.address": (cc(e)?.hostname ?? e).replace(/^\[(.*)\]$/, "$1") };
								n && (r["http.response.status_code"] = n);
								let i = ((e, t) => e ? 400 > e ? void 0 : String(e) : t?.name === "AbortError" ? "timeout" : "_OTHER")(n, t.error);
								i && (r["error.type"] = i);
								let a = sc();
								return a && (r["client.timezone"] = a), r;
							})(o, n);
							if (t._recordFlagsHistogram("posthog.flags.request.duration", s - a, Ku, e), n.statusCode && i) return void i.take(s, (n) => t._recordFlagsSplit(n, a, s, e));
						} catch (e) {
							W.error("Failed to record the /flags request timing", e);
						}
						i?.stop();
					};
				}
				t.instance._send_request(s);
			});
		}).apply(this, arguments);
	}
	_recordFlagsSplit(e, t, n, r) {
		if (e.responseEnd >= e.startTime) try {
			let i = Math.min(e.responseEnd, n);
			this._recordFlagsHistogram("posthog.flags.request.pre_send_duration", e.startTime - t, qu, r), this._recordFlagsHistogram("posthog.flags.request.network_duration", i - e.startTime, Ku, r), this._recordFlagsHistogram("posthog.flags.request.main_thread_duration", n - i, qu, r);
		} catch (e) {
			W.error("Failed to record the /flags request timing split", e);
		}
	}
	_recordFlagsHistogram(e, t, n, r) {
		var i;
		(i = this.instance.metrics) == null || i.histogram(e, t, {
			unit: "ms",
			attributes: U({}, r),
			bounds: n
		});
	}
}, Xu = {}, Zu = 0, Qu = () => {}, $u = "Consent opt in/out is not valid with cookieless_mode=\"always\" and will be ignored", ed = "Surveys module not available", td = "sanitize_properties is deprecated. Use before_send instead", nd = "Invalid value for property_denylist config: ", rd = [
	"$recording_status",
	"$sdk_debug_recording_script_not_loaded",
	"$sdk_debug_replay_url_trigger_status",
	"$sdk_debug_replay_event_trigger_status",
	"$sdk_debug_replay_linked_flag_trigger_status",
	"$sdk_debug_replay_rrweb_error",
	"$sdk_debug_replay_internal_buffer_length",
	"$sdk_debug_replay_flushed_size"
], id = [
	"$feature_flag_called",
	"$$heatmap",
	"$snapshot"
], ad = (e) => e.charAt(0) === "$" && !A(id, e), od = /^[A-Za-z0-9_-]{1,400}$/, sd = /^fb\.[0-9]+\.[0-9]+\.[A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]+)?$/, cd = /^fb\.[0-9]+\.[0-9]+\.[0-9]+$/, ld = [
	"token",
	"distinct_id",
	Ei
], ud = "posthog", dd = [...gu].sort()[gu.length - 1], fd = (e) => {
	let t = {};
	return e && e !== "unset" && ("2025-11-30" > e || (t.strictMinimumDuration = !0), "2026-05-30" > e || (t.canvasCapture = { resolutionScale: .6 }), "2026-06-25" > e || (t.streamNetworkBody = !0), "2026-08-30" > e || (t.captureJsonLd = !0)), t;
}, pd = (e) => {
	var t;
	return U({
		api_host: "https://us.i.posthog.com",
		flags_api_host: null,
		ui_host: null,
		asset_host: null,
		token: "",
		autocapture: !0,
		cross_subdomain_cookie: Eo(a?.location),
		persistence: "localStorage+cookie",
		persistence_name: "",
		cookie_persisted_properties: [],
		loaded: Qu,
		save_campaign_params: !0,
		custom_campaign_params: [],
		custom_blocked_useragents: [],
		save_referrer: !0,
		capture_pageleave: "if_capture_pageview",
		defaults: e ?? "unset",
		__preview_deferred_init_extensions: !1,
		__preview_replay_sync_fetch: !0,
		__preview_external_dependency_versioned_paths: !1,
		__preview_cookie_wins_on_conflict: !1,
		debug: o && I(o?.search) && o.search.indexOf("__posthog_debug=true") !== -1 || !1,
		cookie_expiration: 365,
		upgrade: !1,
		disable_session_recording: !1,
		disable_persistence: !1,
		disable_web_experiments: !0,
		disable_surveys: !1,
		disable_surveys_automatic_display: !1,
		disable_conversations: !1,
		disable_product_tours: !1,
		disableDeviceModel: !1,
		reuseAnonymousId: !1,
		disable_external_dependency_loading: !1,
		strict_script_versioning: "fallback",
		enable_recording_console_log: void 0,
		secure_cookie: (n == null || (t = n.location) == null ? void 0 : t.protocol) === "https:",
		ip: !1,
		opt_out_capturing_by_default: !1,
		opt_out_persistence_by_default: !1,
		opt_out_useragent_filter: !1,
		opt_out_capturing_persistence_type: "localStorage",
		consent_persistence_name: null,
		opt_out_capturing_cookie_prefix: null,
		opt_in_site_apps: !1,
		property_denylist: [],
		respect_dnt: !1,
		sanitize_properties: null,
		request_headers: {},
		request_batching: !0,
		properties_string_max_length: 65535,
		mask_all_element_attributes: !1,
		mask_all_text: !1,
		mask_personal_data_properties: !1,
		custom_personal_data_properties: [],
		advanced_disable_flags: !1,
		advanced_disable_decide: !1,
		advanced_disable_feature_flags: !1,
		advanced_disable_feature_flags_on_first_load: !1,
		advanced_only_evaluate_survey_feature_flags: !1,
		advanced_feature_flags_dedup_per_session: !1,
		advanced_enable_surveys: !1,
		advanced_disable_toolbar_metrics: !1,
		feature_flag_request_timeout_ms: 3e3,
		feature_flag_request_max_retries: 1,
		surveys_request_timeout_ms: 1e4,
		on_request_error(e) {
			W.error("Bad HTTP status: " + e.statusCode + " " + e.text);
		},
		get_device_id: (e) => e,
		capture_performance: void 0,
		name: "posthog",
		bootstrap: {},
		disable_compression: !1,
		session_idle_timeout_seconds: 1800,
		person_profiles: Ni,
		before_send: void 0,
		get_current_url: void 0,
		request_queue_config: { flush_interval_ms: 3e3 },
		error_tracking: {},
		_onCapture: Qu
	}, ((e) => ({
		rageclick: e && e >= "2026-05-30" ? {
			content_ignorelist: bs,
			ignore_text_selection: !0
		} : !e || "2025-11-30" > e || { content_ignorelist: !0 },
		capture_pageview: !e || "2025-05-24" > e || "history_change",
		session_recording: fd(e),
		external_scripts_inject_target: e && e >= "2026-01-30" ? "head" : "body",
		internal_or_test_user_hostname: e && e >= "2026-01-30" ? /^(localhost|127\.0\.0\.1)$/ : void 0,
		persistence_save_debounce_ms: e && e >= "2026-05-30" ? 250 : 0,
		split_storage: !(!e || "2026-05-30" > e),
		detect_google_search_app: !(!e || "2026-05-30" > e),
		disable_capture_url_hashes: !(!e || "2026-06-25" > e),
		cookieWinsOnConflict: !(!e || e === "unset" || "2026-08-29" > e)
	}))(e));
}, md = [
	["process_person", "person_profiles"],
	["xhr_headers", "request_headers"],
	["cookie_name", "persistence_name"],
	["disable_cookie", "disable_persistence"],
	["__preview_disable_beacon", "disable_beacon"],
	["store_google", "save_campaign_params"],
	["verbose", "debug"],
	["__preview_cookie_wins_on_conflict", "cookieWinsOnConflict"]
], hd = (e) => {
	let t = {};
	for (let [n, r] of md) F(e[n]) || (t[r] = e[n]);
	let n = K({}, t, e), r = e.__preview_external_dependency_versioned_paths;
	return F(r) || (F(e.strict_script_versioning) && (n.strict_script_versioning = !!r), I(r) && F(e.asset_host) && (n.asset_host = r)), M(e.property_blacklist) && (F(e.property_denylist) ? n.property_denylist = e.property_blacklist : M(e.property_denylist) ? n.property_denylist = [...e.property_blacklist, ...e.property_denylist] : W.error(nd + e.property_denylist)), n;
}, gd = class {
	constructor() {
		this.__forceAllowLocalhost = !1;
	}
	get _forceAllowLocalhost() {
		return this.__forceAllowLocalhost;
	}
	set _forceAllowLocalhost(e) {
		W.error("WebPerformanceObserver is deprecated and has no impact on network capture. Use `_forceAllowLocalhostNetworkCapture` on `posthog.sessionRecording`"), this.__forceAllowLocalhost = e;
	}
}, _d = class r {
	_removeExtension(e) {
		if (!e) return;
		let t = this._extensions.indexOf(e);
		t !== -1 && this._extensions.splice(t, 1);
	}
	_replaceExtension(e, t) {
		var n;
		return this._removeExtension(e), this._extensions.push(t), (n = t.initialize) == null || n.call(t), t;
	}
	_inCookielessMode() {
		return es(this.config, this.consent);
	}
	_warnIfHistoryAutocaptureMissing() {
		if (this._hasWarnedAboutMissingHistoryAutocapture || !this._originalUserConfig || !("capture_pageview" in this._originalUserConfig) || U(U({}, r.__defaultExtensionClasses), this.config.__extensionClasses).historyAutocapture) return;
		let e = this.config.capture_pageview;
		(e === "history_change" || P(e) && (e.path || e.search || e.hash && !this.config.disable_capture_url_hashes)) && (this._hasWarnedAboutMissingHistoryAutocapture = !0, W.warn("capture_pageview is set to capture history changes, but the history autocapture extension is not loaded, so only the first pageview of each page load is captured. With the slim bundle, pass __extensionClasses: { historyAutocapture: AnalyticsExtensions.historyAutocapture } from 'posthog-js/dist/extension-bundles', or set capture_pageview: true to capture page loads only."));
	}
	_warnIfVolatileIdentityWithoutStableId() {
		if (this._hasWarnedAboutVolatileIdentity || this.config.reuseAnonymousId || this.config.segment || this._inCookielessMode()) return;
		let e = this.config.persistence === "memory" || this.config.persistence === "sessionStorage";
		if (!e && !this.config.disable_persistence || this._hasStableInitialDistinctId) return;
		let t, n, r;
		e ? (t = `persistence is set to '${this.config.persistence}'`, n = this.config.persistence === "memory" ? "on every page load" : "for every new browser tab or window", r = "Either set persistence to 'localStorage+cookie', keep this persistence and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId.") : (t = "persistence is disabled (disable_persistence is true)", n = "on every page load", r = "Either set disable_persistence to false, keep persistence disabled and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId."), this._hasWarnedAboutVolatileIdentity = !0, console.warn("[PostHog.js]", `${t} but no bootstrap.distinctID was provided. PostHog will mint a new distinct ID ${n}, so calling identify() merges a new ID onto the person each time. A person can then pass the distinct-ID limit and its events stop appearing on person pages and the session tab. ${r}`);
	}
	_syncCookielessIdentity() {
		let e = this.persistence;
		if (!e || this._isConsentTransition) return;
		if (this._inCookielessMode()) return void (this.config.cookieless_mode === "on_reject" && this.get_distinct_id() !== "$posthog_cookieless" && (this._sync_opt_out_with_persistence(), this._enterCookielessMode()));
		if (this.get_distinct_id() !== "$posthog_cookieless") return;
		this._is_persistence_disabled() || e.load(!0);
		let t = this.get_distinct_id();
		if (!t || t === "$posthog_cookieless") {
			let t = this.config.get_device_id(Fo());
			this.register({
				distinct_id: t,
				$device_id: t
			}), e.set_property(vi, ji);
		}
		this._sync_opt_out_with_persistence();
	}
	get decideEndpointWasHit() {
		var e;
		return (e = this.featureFlags?.hasLoadedFlags) != null && e;
	}
	get flagsEndpointWasHit() {
		var e;
		return (e = this.featureFlags?.hasLoadedFlags) != null && e;
	}
	constructor() {
		this._botFilterWarned = !1, this._isPageUnloading = !1, this._isShutdown = !1, this.webPerformance = new gd(), this._personProcessingSetOncePropertiesSent = !1, this.version = t.LIB_VERSION, this.__loadExternalDependency = void 0, this._sessionRegisteredPropKeys = /* @__PURE__ */ new Set(), this._sessionRegisteredPropKeysUnsaved = !1, this._sessionRegisteredPropertiesStorageKey = "", this._internalEventEmitter = new fu(), this._extensions = [], this._extensionEventPropertyProducers = [], this._replayDebugPropertiesPaused = !1, this._hasStableInitialDistinctId = !1, this._hasWarnedAboutVolatileIdentity = !1, this._hasWarnedAboutMissingHistoryAutocapture = !1, this._isConsentTransition = !1, this._calculate_event_properties = this.calculateEventProperties.bind(this), this.config = pd(), this.SentryIntegration = tc, this.sentryIntegration = (e) => function(e, t) {
			let n = ec(e, t);
			return {
				name: $s,
				processEvent: (e) => n(e)
			};
		}(this, e), this.__request_queue = [], this.__loaded = !1, this.analyticsDefaultEndpoint = "/e/", this._initialPageviewCaptured = !1, this._visibilityStateListener = null, this._initialPersonProfilesConfig = null, this._cachedPersonProperties = null, this.scrollManager = new lu(this), this.pageViewManager = new nc(this), this.rateLimiter = new rl(this), this.requestRouter = new wu(this), this.consent = new ts(this), this.externalIntegrations = new Au(this);
		let e = r.__defaultExtensionClasses ?? {};
		this.featureFlags = e.featureFlags && new e.featureFlags(this), this.toolbar = e.toolbar && new e.toolbar(this), this.surveys = e.surveys && new e.surveys(this), this.conversations = e.conversations && new e.conversations(this), this.logs = e.logs && new e.logs(this), this.metrics = e.metrics && new e.metrics(this), this.experiments = e.experiments && new e.experiments(this), this.exceptions = e.exceptions && new e.exceptions(this), this.people = {
			set: (e, t, n) => {
				let r = I(e) ? { [e]: t } : e;
				this.setPersonProperties(r), n?.({});
			},
			set_once: (e, t, n) => {
				let r = I(e) ? { [e]: t } : e;
				this.setPersonProperties(void 0, r), n?.({});
			}
		}, this.on("eventCaptured", (e) => W.info(`send "${e?.event}"`, e));
	}
	init(e, t, n) {
		if (n && n !== ud) {
			let i = Xu[n] ?? new r();
			return i._init(e, t, n), Xu[n] = i, Xu[ud][n] = i, i;
		}
		return this._init(e, t, n);
	}
	_init(e, i = {}, a) {
		var o;
		let s = I(e) ? e.trim() : "";
		if (!s) return W.critical("PostHog was initialized without a token. This likely indicates a misconfiguration. Please check the first argument passed to posthog.init()"), this;
		if (this.__loaded) return s === this.config?.token ? console.warn("[PostHog.js]", "You have already initialized PostHog! Re-initializing is a no-op") : console.warn("[PostHog.js]", `You have already initialized PostHog with a different project token! Re-initializing is a no-op, so events will keep going to the project this instance was initialized with. To capture into a second project, load PostHog once, then initialize a named instance after the SDK has loaded, e.g. posthog.init('${s}', { ... }, 'project2')`), this;
		this.__loaded = !0, this.config = pd(i.defaults), i.debug = this._checkLocalStorageForDebug(i.debug), this._originalUserConfig = i, this._triggered_notifs = [], i.person_profiles ? this._initialPersonProfilesConfig = i.person_profiles : i.process_person && (this._initialPersonProfilesConfig = i.process_person);
		let c = pd(i.defaults), l = hd(i), u = K({}, c, l, {
			name: a,
			token: s
		});
		P(c.rageclick) && P(l.rageclick) && (u.rageclick = K({}, c.rageclick, l.rageclick)), P(c.session_recording) && P(l.session_recording) && (u.session_recording = K({}, c.session_recording, l.session_recording)), this.set_config(u), this.config.on_xhr_error && W.error("on_xhr_error is deprecated. Use on_request_error instead"), this.compression = i.disable_compression ? void 0 : qc.GZipJS;
		let d = this._is_persistence_disabled(), f = !this._inCookielessMode();
		if (this.persistence = new Kc(this.config, d, !0, f), this.sessionPersistence = this.config.persistence === "sessionStorage" || this.config.persistence === "memory" ? this.persistence : new Kc(U(U({}, this.config), {}, { persistence: "sessionStorage" }), d, !1, f), this._sessionRegisteredPropertiesStorageKey = "ph_" + (this.config.persistence_name || this.config.token) + "_session_registered_properties", this.config.persistence !== "memory" && !d && X._is_supported()) {
			let e = X._parse(this._sessionRegisteredPropertiesStorageKey);
			M(e) && e.forEach((e) => {
				I(e) && this._sessionRegisteredPropKeys.add(e);
			});
		} else X._remove(this._sessionRegisteredPropertiesStorageKey);
		let p = U({}, this.persistence.props), m = U({}, this.sessionPersistence.props);
		this.register({ $initialization_time: (/* @__PURE__ */ new Date()).toISOString() }), this._requestQueue = new ou((e, t) => this._send_retriable_request(e, t), this.config.request_queue_config), this._retryQueue = new cu(this), this.__request_queue = [];
		let h = this._inCookielessMode();
		h || (this.sessionManager = new hu(this), this.sessionPropsManager = new du(this, this.sessionManager, this.persistence), this.sessionManager.onSessionId((e, t, n) => {
			(n != null && n.activityTimeout || n != null && n.sessionPastMaximumLength || n != null && n.crossTabAdoption) && this._clearSessionRegisteredProps();
		})), this._enrollFeatureFlags(), this.config.__preview_deferred_init_extensions ? (W.info("Deferring extension initialization to improve startup performance"), this._extensionInitTimeout = setTimeout(() => {
			this._extensionInitTimeout = void 0, this._initExtensions(h);
		}, 0)) : (W.info("Initializing extensions synchronously"), this._initExtensions(h)), t.DEBUG = t.DEBUG || this.config.debug, t.DEBUG && W.info("Starting in debug mode", {
			this: this,
			config: i,
			thisC: U({}, this.config),
			p,
			s: m
		}), this.config.identity_distinct_id && !((o = i.bootstrap) != null && o.distinctID) && (i.bootstrap = U(U({}, i.bootstrap), {}, {
			distinctID: this.config.identity_distinct_id,
			isIdentifiedID: !0
		}));
		let g = i.bootstrap?.distinctID;
		if (this._hasStableInitialDistinctId = !!g && !L(g), i.bootstrap?.distinctID) {
			let e = i.bootstrap.distinctID, t = this.get_distinct_id(), n = this.persistence.get_property(vi);
			if (i.bootstrap.isIdentifiedID && t != null && t !== e && n === "anonymous") this.identify(e);
			else if (i.bootstrap.isIdentifiedID && t != null && t !== e && n === "identified") W.warn("Bootstrap distinctID differs from an already-identified user. The existing identity is preserved. Call reset() before reinitializing if you intend to switch users.");
			else {
				let t = this.config.get_device_id(Fo()), n = i.bootstrap.isIdentifiedID ? t : e;
				this.persistence.set_property(vi, i.bootstrap.isIdentifiedID ? Mi : ji), this.register({
					distinct_id: e,
					$device_id: n
				});
			}
		}
		if (h) this.register_once({
			distinct_id: Ti,
			$device_id: null
		}, "");
		else if (!this.get_distinct_id()) {
			let e = this.config.get_device_id(Fo());
			this.register_once({
				distinct_id: e,
				$device_id: e
			}, ""), this.persistence.set_property(vi, ji);
		}
		let _ = U(U({}, r.__defaultExtensionClasses), this.config.__extensionClasses);
		return _.exceptions && this._extensions.push(this.exceptions = this.exceptions ?? new _.exceptions(this)), _.exceptionObserver && this._extensions.push(this.exceptionObserver = new _.exceptionObserver(this)), q(n, "onpagehide" in self ? "pagehide" : "unload", this._handle_unload.bind(this), { passive: !1 }), q(n, "pageshow", (e) => {
			if (this._isPageUnloading = !1, !this._isShutdown) {
				var t;
				if (e.persisted && this.persistence) {
					let e = this.persistence.get_property(Gr), t = this.persistence.get_property(vi);
					this.persistence.load(), this._processCookieIdentityChange() || e === this.persistence.get_property("distinct_id") && t === this.persistence.get_property("$user_state") || this._processIdentityChange();
				}
				(t = this._retryQueue) == null || t.resume();
			}
		}), i.segment ? Qs(this, () => this._loaded()) : this._loaded(), N(this.config._onCapture) && this.config._onCapture !== Qu && (W.warn("onCapture is deprecated. Please use `before_send` instead"), this.on("eventCaptured", (e) => this.config._onCapture(e.event, e))), this.config.ip && W.warn("The `ip` config option has NO EFFECT AT ALL and has been deprecated. Use a custom transformation or \"Discard IP data\" project setting instead. See https://posthog.com/tutorials/web-redact-properties#hiding-customer-ip-address for more information."), this.config.disableDeviceModel || function() {
			return vu.apply(this, arguments);
		}().then((e) => {
			e && this.register({ [qr]: e });
		}).catch(Qu), this;
	}
	_isSharedExtension(e) {
		let t = e;
		return I(t.name) && N(t.setup);
	}
	_enrollExtension(e, t) {
		var n = this;
		this._isSharedExtension(e) ? t.push(H(function* () {
			try {
				yield e.setup(n._getBrowserClientAdapter());
			} catch (t) {
				W.error(`Failed to set up extension "${e.name}"`, t);
				try {
					yield e.dispose?.call(e);
				} catch (t) {
					W.error(`Failed to dispose extension "${e.name}"`, t);
				}
			}
		})) : this._extensions.push(e);
	}
	_enrollFeatureFlags() {
		var e = this;
		let t = this.config.__extensionClasses?.featureFlags ?? r.__defaultExtensionClasses?.featureFlags;
		var n, i, a;
		if (t) {
			if (this.featureFlags && this.featureFlags instanceof t || ((n = this._featureFlagsReloadingUnsubscribe) == null || n.call(this), this._featureFlagsReloadingUnsubscribe = void 0, this.featureFlags = new t(this)), N(this.featureFlags.onReloading) && N(this.featureFlags.setup)) {
				if (!this._featureFlagsReloadingUnsubscribe) {
					this._featureFlagsReloadingUnsubscribe = this.featureFlags.onReloading(() => {
						this._internalEventEmitter.emit("featureFlagsReloading", !0);
					});
					let t = this.featureFlags;
					H(function* () {
						try {
							yield t.setup(e._getBrowserClientAdapter());
						} catch (n) {
							W.error("Failed to set up feature flags", n);
							let r = e._featureFlagsReloadingUnsubscribe;
							e._featureFlagsReloadingUnsubscribe = void 0;
							try {
								r?.();
							} catch (e) {
								W.error("Failed to unsubscribe feature flag reloading", e);
							}
							try {
								yield t.dispose();
							} catch (e) {
								W.error("Failed to dispose feature flags", e);
							}
						}
					})();
				}
			} else (i = (a = this.featureFlags).initialize) == null || i.call(a);
		}
	}
	_initExtensions(e) {
		let t = performance.now(), n = U(U({}, r.__defaultExtensionClasses), this.config.__extensionClasses), i = [];
		n.historyAutocapture && this._extensions.push(this.historyAutocapture = new n.historyAutocapture(this)), this._warnIfHistoryAutocaptureMissing(), n.tracingHeaders && this._extensions.push(this.tracingHeaders = new n.tracingHeaders(this)), n.siteApps && this._extensions.push(this.siteApps = new n.siteApps(this)), n.sessionRecording && !e && this._extensions.push(this.sessionRecording = new n.sessionRecording(this)), n.autocapture && this._enrollExtension(this.autocapture = new n.autocapture(this), i), n.surveys && this._enrollExtension(this.surveys = this.surveys ?? new n.surveys(this), i), n.logs && this._enrollExtension(this.logs = this.logs ?? new n.logs(this), i), n.metrics && this._extensions.push(this.metrics = this.metrics ?? new n.metrics(this)), n.conversations && this._extensions.push(this.conversations = this.conversations ?? new n.conversations(this)), n.productTours && this._extensions.push(this.productTours = new n.productTours(this)), n.heatmaps && this._extensions.push(this.heatmaps = new n.heatmaps(this)), n.webVitalsAutocapture && this._enrollExtension(this.webVitalsAutocapture = new n.webVitalsAutocapture(this), i), n.deadClicksAutocapture && this._extensions.push(this.deadClicksAutocapture = new n.deadClicksAutocapture(this, Ys)), n.toolbar && this._extensions.push(this.toolbar = this.toolbar ?? new n.toolbar(this)), n.experiments && this._extensions.push(this.experiments = this.experiments ?? new n.experiments(this)), n.webMCP && this._extensions.push(this.webMCP = this.webMCP ?? new n.webMCP(this));
		let a = this._extensions.length > 0 || i.length > 0;
		this.config.disable_scroll_properties || i.unshift(() => {
			this.scrollManager.startMeasuringScrollPosition();
		}), this._extensions.forEach((e) => {
			e.initialize && i.push(() => {
				var t;
				(t = e.initialize) == null || t.call(e);
			});
		}), i.push(() => {
			if (this._pendingRemoteConfig) {
				let e = this._pendingRemoteConfig;
				this._pendingRemoteConfig = void 0, this._extensions.forEach((t) => t.onRemoteConfig?.call(t, e));
			}
		}), this._processInitTaskQueue(i, t, a);
	}
	_processInitTaskQueue(e, t, n) {
		for (; e.length > 0;) {
			if (this.config.__preview_deferred_init_extensions && performance.now() - t >= 30 && e.length > 0) return void (this._extensionInitTimeout = setTimeout(() => {
				this._extensionInitTimeout = void 0, this._processInitTaskQueue(e, t, n);
			}, 0));
			let r = e.shift();
			if (r) try {
				r();
			} catch (e) {
				W.error("Error initializing extension:", e);
			}
		}
		let r = Math.round(performance.now() - t);
		n && r > 0 ? this.register_for_session({
			[Di]: this.config.__preview_deferred_init_extensions ? "deferred" : "synchronous",
			[Oi]: r
		}) : F(this.sessionPersistence?.props.$sdk_debug_extensions_init_method) && F(this.sessionPersistence?.props.$sdk_debug_extensions_init_time_ms) || (this.unregister_for_session(Di), this.unregister_for_session(Oi)), this.config.__preview_deferred_init_extensions && W.info(`PostHog extensions initialized (${r}ms)`);
	}
	_onRemoteConfig(e) {
		if (!a || !a.body) return W.info("document not ready yet, trying again in 500 milliseconds..."), void setTimeout(() => {
			this._onRemoteConfig(e);
		}, 500);
		if (this.config.__preview_deferred_init_extensions && (this._pendingRemoteConfig = e), this._lastRemoteConfig = e, this.compression = void 0, e.ok) {
			var t;
			let n = e.config;
			n.supportedCompression && !this.config.disable_compression && (this.compression = A(n.supportedCompression, qc.GZipJS) ? qc.GZipJS : A(n.supportedCompression, qc.Base64) ? qc.Base64 : void 0), (t = n.analytics) != null && t.endpoint && (this.analyticsDefaultEndpoint = n.analytics.endpoint);
		}
		this.set_config({ person_profiles: this._initialPersonProfilesConfig ? this._initialPersonProfilesConfig : Ni }), this._internalEventEmitter.emit("extensionsRemoteConfig", e), this._extensions.forEach((t) => t.onRemoteConfig?.call(t, e));
	}
	_loaded() {
		try {
			this.config.loaded(this);
		} catch (e) {
			W.critical("`loaded` function failed", e);
		}
		if (this._start_queue_if_opted_in(), this.config.internal_or_test_user_hostname && o?.hostname) {
			let e = o.hostname, t = this.config.internal_or_test_user_hostname;
			(typeof t == "string" ? e === t : t.test(e)) && this.setInternalOrTestUser();
		}
		this.config.capture_pageview && setTimeout(() => {
			(this.consent.isOptedIn() || this._inCookielessMode()) && this._captureInitialPageview();
		}, 1), this._remoteConfigLoader = new al(this), this._remoteConfigLoader.load();
	}
	_start_queue_if_opted_in() {
		var e;
		this.is_capturing() && this.config.request_batching && ((e = this._requestQueue) == null || e.enable());
	}
	_dom_loaded() {
		this.is_capturing() && bo(this.__request_queue, (e) => this._send_retriable_request(e)), this.__request_queue = [], this._start_queue_if_opted_in();
	}
	_handle_unload() {
		var e, t, n, r, i, a;
		this._isPageUnloading = !0, (e = this.surveys) == null || (t = e.handlePageUnload) == null || t.call(e), (n = this.metrics) == null || n.flush("sendBeacon"), this.config.request_batching ? (this._shouldCapturePageleave() && this.capture(Ii), (r = this.logs) == null || r.flushLogs("sendBeacon"), (i = this._requestQueue) == null || i.unload(), (a = this._retryQueue) == null || a.unload()) : this._shouldCapturePageleave() && this.capture(Ii, null, { transport: "sendBeacon" });
	}
	_send_request(e) {
		au(this, e);
	}
	_send_retriable_request(e, t) {
		this._retryQueue ? this._retryQueue.retriableRequest(e, t) : this._send_request(t ? U(U({}, e), {}, { transport: t }) : e);
	}
	_execute_array(e) {
		Zu++;
		try {
			let t, n = [], r = [], i = [];
			bo(e, (e) => {
				if (e) {
					if (t = e[0], M(t)) i.push(e);
					else if (N(e)) try {
						e.call(this);
					} catch (t) {
						W.error("Error executing queued PostHog call", e, t);
					}
					else M(e) && t === "alias" ? n.push(e) : M(e) && t.indexOf("capture") !== -1 && N(this[t]) ? i.push(e) : r.push(e);
				}
			});
			let a = function(e, t) {
				bo(e, function(e) {
					try {
						if (M(e[0])) {
							let n = t;
							G(e, function(e) {
								n = n[e[0]].apply(n, e.slice(1));
							});
						} else t[e[0]].apply(t, e.slice(1));
					} catch (t) {
						W.error("Error executing queued PostHog call", e, t);
					}
				});
			};
			a(n, this), a(r, this), a(i, this);
		} finally {
			Zu--;
		}
	}
	push(e) {
		if (Zu > 0 && M(e) && I(e[0])) {
			let t = r.prototype[e[0]];
			N(t) && t.apply(this, e.slice(1));
		} else this._execute_array([e]);
	}
	get _facebookClickIdChannel() {
		return {
			property: Xr,
			persistenceKey: Zr,
			cookieName: "_fbc",
			pattern: sd,
			register: (e, t) => this.persistence?.register({ [Zr]: {
				value: e,
				delivered: t
			} }),
			unregister: () => this.persistence?.unregister(Zr)
		};
	}
	get _facebookBrowserIdChannel() {
		return {
			property: Qr,
			persistenceKey: $r,
			cookieName: "_fbp",
			pattern: cd,
			register: (e, t) => this.persistence?.register({ [$r]: {
				value: e,
				delivered: t
			} }),
			unregister: () => this.persistence?.unregister($r)
		};
	}
	_getPersistedMetaIdentifier(e) {
		let t = this.persistence?.get_property(e.persistenceKey);
		return I(t) && e.pattern.test(t) ? {
			value: t,
			delivered: !1
		} : P(t) && I(t.value) && e.pattern.test(t.value) ? {
			value: t.value,
			delivered: !0 === t.delivered
		} : void 0;
	}
	_storeMetaIdentifier(e, t, n) {
		return t === n?.value ? {
			value: t,
			pending: !n.delivered
		} : (e.register(t, !1), {
			value: t,
			pending: !0
		});
	}
	_readMetaCookie(e) {
		if (!this.config.save_campaign_params || this._inCookielessMode()) return;
		let t = Oo(e.cookieName);
		return I(t) && e.pattern.test(t) ? t : void 0;
	}
	_updateFacebookClickId(e, t, n, r) {
		if (!this.persistence) return;
		let i = this._facebookClickIdChannel, a = this._getPersistedMetaIdentifier(i);
		if (r) return void i.unregister();
		if (n) return I(t) && sd.test(t) ? this._storeMetaIdentifier(i, t, a) : void i.unregister();
		let o = I(e) && od.test(e) ? e : void 0, s = this._readMetaCookie(i);
		return s && ((e, t, n) => {
			let r = e.split(".");
			if (t) return r[3] === t;
			if (!n) return !0;
			let i = n.value.split(".");
			return r[3] === i[3] || Number(r[2]) > Number(i[2]);
		})(s, o, a) ? this._storeMetaIdentifier(i, s, a) : o ? a?.value.split(".")[3] === o ? {
			value: a.value,
			pending: !a.delivered
		} : this._storeMetaIdentifier(i, `fb.1.${Date.now()}.${o}`, a) : a ? {
			value: a.value,
			pending: !a.delivered
		} : void 0;
	}
	_updateFacebookBrowserId(e, t, n) {
		if (!this.persistence) return;
		let r = this._facebookBrowserIdChannel, i = this._getPersistedMetaIdentifier(r);
		if (n) return void r.unregister();
		if (t) return I(e) && cd.test(e) ? this._storeMetaIdentifier(r, e, i) : void r.unregister();
		let a = this._readMetaCookie(r);
		return a ? this._storeMetaIdentifier(r, a, i) : i ? {
			value: i.value,
			pending: !i.delivered
		} : void 0;
	}
	_markMetaIdentifiersDelivered(e) {
		if (!this.persistence) return;
		let t = ({ channel: e, value: t }) => {
			let n = this._getPersistedMetaIdentifier(e);
			return n?.value === t && !n.delivered;
		}, n = e.filter(t);
		n.length && (this.persistence.refreshMetaIdentifiers(), n.filter(t).forEach(({ channel: e, value: t }) => e.register(t, !0)));
	}
	capture(e, t, n) {
		return this._captureEvent(e, t, n);
	}
	_captureEvent(e, t, n, r) {
		var i, a, o;
		if (!(this.__loaded && this.persistence && this.sessionPersistence && this._requestQueue)) return void W.uninitializedWarning("posthog.capture");
		if (!this.is_capturing()) return void W.info(`Event "${e}" was not captured because capturing is disabled (opted out or consent pending).`);
		if (F(e) || !I(e)) return void W.error("No event name provided to posthog.capture");
		if (this._syncCookielessIdentity(), e === "$snapshot" && this._inCookielessMode()) return;
		let s = !this.config.opt_out_useragent_filter && this._is_bot();
		if (s && !this.config.__preview_capture_bot_pageviews) return this._botFilterWarned || (this._botFilterWarned = !0, console.warn("[PostHog.js] Events are being dropped because the user agent looks like a bot. Set `opt_out_useragent_filter: true` to capture them, e.g. in end-to-end tests. Note that logs from `captureLog` are not subject to this filter.")), void W.info(`Event "${e}" was not captured because the user agent looks like a bot. Set \`opt_out_useragent_filter: true\` to capture it.`);
		let c = n?.skip_client_rate_limiting ? void 0 : this.rateLimiter.clientRateLimitContext();
		if (c?.isRateLimited) return void W.critical("This capture call is ignored due to client rate limiting.");
		t != null && t.$current_url && !I(t?.$current_url) && (W.error("Invalid `$current_url` property provided to `posthog.capture`. Input must be a string. Ignoring provided value."), t == null || delete t.$current_url), e !== "$exception" || n != null && n._originatedFromCaptureException || W.warn("Using `posthog.capture('$exception')` is unreliable because it does not attach required metadata. Use `posthog.captureException(error)` instead, which attaches required metadata automatically."), this.persistence.syncCookieProperties();
		let l = this._processCookieIdentityChange();
		if (r && l && this.persistence.get_property("$user_state") === "anonymous") return;
		let u;
		this.sessionPersistence.update_search_keyword(), this.config.save_campaign_params && (u = this.sessionPersistence.update_campaign_params()), this.config.save_referrer && this.sessionPersistence.update_referrer_info(), (this.config.save_campaign_params || this.config.save_referrer) && this.persistence.set_initial_person_info();
		let d = /* @__PURE__ */ new Date(), f = n?.timestamp || d, p = Vt(n?.uuid, Fo);
		r && !0 === r.$process_person_profile && this._hasPersonProcessing() && this._requirePersonProcessing("_calculate_event_properties");
		let m = {
			uuid: p,
			event: e,
			properties: r ?? this._calculateEventProperties(e, t || {}, f, p, !1, !0)
		}, h = (i = this.featureFlags) == null || (a = i.flagEventCapture) == null ? void 0 : a.call(i, t);
		if (h && (G(h.omit, (e) => {
			delete m.properties[e];
		}), !1 === h.resolved?.call(h, m.properties))) return;
		e === "$pageview" && this.config.__preview_capture_bot_pageviews && s && (m.event = "$bot_pageview", m.properties.$browser_type = "bot"), c && (m.properties.$lib_rate_limit_remaining_tokens = c.remainingTokens);
		let g = e === "$feature_flag_called" && !1 === m.properties.$feature_flag_has_experiment && !0 === this.get_property("$minimal_flag_called_events");
		n != null && n.$set && !g && (m.$set = n?.$set);
		let _ = P(t?.$set) ? t.$set : void 0, v = M(t?.$unset) ? t.$unset : [], y = n?.$unset || [], b = (e) => {
			var t;
			let r = !!n?.$set && e in n.$set;
			return {
				hasProvided: r || !!_ && e in _,
				provided: r ? n == null || (t = n.$set) == null ? void 0 : t[e] : _?.[e],
				unset: v.indexOf(e) !== -1 || y.indexOf(e) !== -1
			};
		};
		this.persistence.refreshMetaIdentifiersBeforeCapture();
		let x = b(Xr), S = b(Qr), C = [{
			channel: this._facebookClickIdChannel,
			hasProvided: x.hasProvided,
			update: this._updateFacebookClickId(u?.fbclid, x.provided, x.hasProvided, x.unset)
		}, {
			channel: this._facebookBrowserIdChannel,
			hasProvided: S.hasProvided,
			update: this._updateFacebookBrowserId(S.provided, S.hasProvided, S.unset)
		}];
		for (let { channel: e, hasProvided: t, update: n } of C) n && !0 === m.properties.$process_person_profile && n.pending && !t && !g && (m.$set = U({ [e.property]: n.value }, m.$set));
		let w = n?.$unset;
		w && (m.$unset = w);
		let T = g || r && !1 === m.properties.$process_person_profile ? void 0 : this._calculate_set_once_properties(n?.$set_once, e !== Ri, e === Li);
		if (T && (m.$set_once = T), n != null && n._noTruncate || (E = this.config.properties_string_max_length, m = function(e, t) {
			let n = /* @__PURE__ */ new Set();
			return function e(r, i) {
				if (r !== Object(r)) return t ? t(r) : r;
				if (n.has(r)) return;
				let a;
				if (n.add(r), M(r)) a = [], bo(r, (t) => {
					a.push(e(t));
				});
				else {
					let t = {};
					G(be(r) ? wo(r) : r, (r, i) => {
						n.has(r) || (t[i] = e(r, i));
					}), a = t;
				}
				return a;
			}(e);
		}(m, (e) => I(e) ? e.slice(0, E) : e)), m.timestamp = f, F(n?.timestamp) || (m.properties.$event_time_override_provided = !0, m.properties.$event_time_override_system_time = d), g && (m.properties = ((e, t = []) => {
			let n = {}, r = (t) => {
				e[t] !== void 0 && (n[t] = e[t]);
			};
			return Hi.forEach(r), t.forEach(r), n;
		})(m.properties, h ? ld.concat(h.keep) : ld)), e === Xc.DISMISSED || e === Xc.SENT) {
			let n = t?.[Zc.SURVEY_ID], r = t?.[Zc.SURVEY_ITERATION];
			Tu({
				id: n,
				current_iteration: r
			}), m.$set = U(U({}, m.$set), {}, { [Xt({
				id: n,
				current_iteration: r
			}, e === Xc.SENT ? "responded" : "dismissed")]: !0 });
		} else e === Xc.SHOWN && (m.$set = U(U({}, m.$set), {}, { [Zc.SURVEY_LAST_SEEN_DATE]: (/* @__PURE__ */ new Date()).toISOString() }));
		var E;
		if (e === el.SHOWN) {
			let e = t?.[tl.TOUR_TYPE];
			e && (m.$set = U(U({}, m.$set), {}, { [`${tl.TOUR_LAST_SEEN_DATE}/${e}`]: (/* @__PURE__ */ new Date()).toISOString() }));
		}
		let D = U(U({}, m.properties.$set), m.$set), O = this.persistence.get_property("$stored_person_properties") || {};
		if (Object.keys(D).some((e) => O[e] !== D[e]) && this.setPersonPropertiesForFlags(D), !z(this.config.before_send)) {
			let e = this._runBeforeSend(m, h?.failed);
			if (!e) return;
			m = e, m.uuid = Vt(m.uuid, Fo);
		}
		if (e === "$$heatmap" && this.heatmaps?.filterHeatmapEvent) {
			let e = this.heatmaps.filterHeatmapEvent(m);
			if (!e) return;
			m = e;
		}
		this.sessionRecording && !this.sessionRecording.isReplayOff && !this._replayDebugPropertiesPaused && ad(e) && (this._replayDebugPropertiesPaused = !0, setTimeout(() => this._replayDebugPropertiesPaused = !1, 3e4));
		let k = [];
		C.forEach(({ channel: e, update: t }) => {
			let n = m.$set?.[e.property] ?? (P(m.properties?.$set) ? m.properties.$set[e.property] : void 0);
			t != null && t.pending && n === t.value && k.push({
				channel: e,
				value: t.value
			});
		}), this._internalEventEmitter.emit("eventCaptured", m);
		let ee = n?._url ?? this.requestRouter.endpointFor("api", this.analyticsDefaultEndpoint), te = n?._batchKey === "recordings" || /\/s\/(?:\?|$)/.test(ee), ne = U(U(U({
			method: "POST",
			url: ee,
			data: m,
			compression: "best-available",
			preferSyncCompression: n?.send_instantly,
			timestampMode: te ? "body" : "capture-body",
			batchKey: n?._batchKey
		}, te && m.properties?.$session_id ? { batchGroup: m.properties.$session_id + (m.properties.$window_id ? `-${m.properties.$window_id}` : "") } : {}), n?.transport ? { transport: n.transport } : {}), k.length ? {
			fireCallbackOnDrop: !0,
			callback: (e) => {
				e.statusCode >= 200 && 300 > e.statusCode && this._markMetaIdentifiersDelivered(k);
			}
		} : {});
		if (!this.config.request_batching || n && !n?._batchKey || n?.send_instantly) {
			let e;
			!ne.transport && !ne.callback && me(this.config.request_headers ?? {}) && this._isPageUnloading && (e = "sendBeacon"), this._send_retriable_request(ne, e);
		} else this._requestQueue.enqueue(ne);
		return (o = this.featureFlags) == null || o.sendFlagCallsPendingCapture(), m;
	}
	_addCaptureHook(e) {
		return this.on("eventCaptured", (t) => e(t.event, t));
	}
	getExtension(e) {
		return this._browserClientAdapter?.getExtension(e);
	}
	_getBrowserClientAdapter() {
		return this._browserClientAdapter ??= new Yu(this);
	}
	_registerExtensionEventProperties(e) {
		this._extensionEventPropertyProducers.push(e);
		let t = !0;
		return () => {
			if (!t) return;
			t = !1;
			let n = this._extensionEventPropertyProducers.indexOf(e);
			n !== -1 && this._extensionEventPropertyProducers.splice(n, 1);
		};
	}
	_processCookieIdentityChange(e = !0) {
		return !!this.persistence?.consumeCookieIdentityChange() && (this._processIdentityChange(e), !0);
	}
	_processIdentityChange(e = !0) {
		var t, n, r;
		this._cachedPersonProperties = null, this.persistence?.get_property("$user_state") === "anonymous" && ((n = this.sessionPersistence) == null || n.clear(), (r = this.exceptionObserver) == null || r.reset(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()), (t = this.featureFlags) == null || t.reset(), e && this.reloadFeatureFlags();
	}
	calculateEventProperties(e, t, n, r, i) {
		return this._calculateEventProperties(e, t, n, r, i, !1);
	}
	_calculateEventProperties(t, r, i, s, c, l = !1) {
		if (i ||= /* @__PURE__ */ new Date(), !this.persistence || !this.sessionPersistence) return r;
		this._syncCookielessIdentity(), l || (this.persistence.syncCookieProperties(), this._processCookieIdentityChange());
		let u = c ? void 0 : this.persistence.remove_event_timer(t), f = U({}, r);
		if (f.token = this.config.token, f.$config_defaults = this.config.defaults === "latest" ? dd : this.config.defaults, this._inCookielessMode() && (f[Ei] = !0), t === "$snapshot") {
			let e = U(U({}, this.persistence.properties()), this.sessionPersistence.properties());
			return f.distinct_id = e.distinct_id, (!I(f.distinct_id) && !B(f.distinct_id) || L(f.distinct_id)) && W.error("Invalid distinct_id for replay event. This indicates a bug in your implementation"), f;
		}
		let p = function(t, r, i, a = !1) {
			var s, c, l;
			if (!d) return {};
			let u = t ? [...fc, ...r || []] : [], [f, p] = kt(d), [m, h] = function(e) {
				for (let t = 0; Nt.length > t; t++) {
					let [n, r, i] = Nt[t], a = e.match(n);
					if (a) return [r, (i && e.match(i) || a)?.[1] || ""];
				}
				return ["", ""];
			}(d), g = function() {
				return ("u" > typeof navigator ? navigator : void 0)?.brave ? { brave: !0 } : {};
			}(), _ = {};
			F(i) || (_.detectGoogleSearchApp = i);
			let v = {}, y = (s = navigator) == null || (s = s.userAgentData) == null ? void 0 : s.platform, b = navigator?.maxTouchPoints, x = n == null || (c = n.screen) == null ? void 0 : c.width, S = n == null || (l = n.screen) == null ? void 0 : l.height, C = n?.devicePixelRatio;
			F(y) || (v.userAgentDataPlatform = y), F(b) || (v.maxTouchPoints = b), F(x) || (v.screenWidth = x), F(S) || (v.screenHeight = S), F(C) || (v.devicePixelRatio = C);
			let w = K(Co({
				$os: f,
				$os_version: p,
				$browser: Tt(d, navigator.vendor, g, _),
				$webview_app: m,
				$webview_app_version: h,
				$device: At(d),
				$device_type: jt(d, v),
				$timezone: sc(),
				$timezone_offset: Mc()
			}), {
				$current_url: pc(a ? Ut(o?.href) : o?.href, u, lc),
				$host: o?.host,
				$pathname: o?.pathname,
				$raw_user_agent: d.length > 1e3 ? d.substring(0, 997) + "..." : d,
				$browser_version: Dt(d, navigator.vendor, g, _),
				$browser_language: Ec(),
				$browser_language_prefix: Dc(),
				$screen_height: n?.screen.height,
				$screen_width: n?.screen.width,
				$viewport_height: n?.innerHeight,
				$viewport_width: n?.innerWidth,
				$lib: e.LIB_NAME,
				$lib_version: e.LIB_VERSION,
				$insert_id: Math.random().toString(36).substring(2, 10) + Math.random().toString(36).substring(2, 10),
				$time: Date.now() / 1e3
			});
			return e.SDK_DIST_CHANNEL && (w.$sdk_dist_channel = e.SDK_DIST_CHANNEL), w;
		}(this.config.mask_personal_data_properties, this.config.custom_personal_data_properties, this.config.detect_google_search_app, this.config.disable_capture_url_hashes);
		if (this.sessionManager) {
			let { sessionId: e, windowId: t } = this.sessionManager.checkAndGetSessionAndWindowId(c, i.getTime(), !0);
			f.$session_id = e, f.$window_id = t;
		}
		let m, h;
		this.sessionPropsManager && K(f, this.sessionPropsManager.getSessionProps());
		try {
			if (this.sessionRecording) {
				let e = this.sessionRecording.sdkDebugProperties, n = !this._replayDebugPropertiesPaused && ad(t);
				for (let t in e) (n || A(rd, t)) && (f[t] = e[t]);
			}
			m = this._retryQueue?.length;
		} catch (e) {
			f.$sdk_debug_error_capturing_properties = String(e);
		}
		if (this.requestRouter.region === bu && (f.$lib_custom_api_host = this.config.api_host), h = t !== "$pageview" || c ? t !== "$pageleave" || c ? this.pageViewManager.doEvent() : this.pageViewManager.doPageLeave(i) : this.pageViewManager.doPageView(i, s), f = K(f, h), t === "$pageview" && a && (f.title = a.title), !F(u)) {
			let e = i.getTime() - u;
			f.$duration = parseFloat((e / 1e3).toFixed(3));
		}
		d && this.config.opt_out_useragent_filter && (f.$browser_type = this._is_bot() ? "bot" : "browser");
		let g = this.persistence.properties(), _ = this.sessionPersistence.properties(), v = f.$groups, y = g.$groups;
		P(v) && !me(v) && (f.$groups = U(U({}, P(y) ? y : {}), v)), G(["$referrer", "$referring_domain"], (e) => {
			e in g && delete _[e];
		});
		let b = {};
		if (this._extensionEventPropertyProducers.length > 0) for (let e of this._extensionEventPropertyProducers.slice()) try {
			K(b, e());
		} catch (e) {
			W.error("Failed to produce browser extension event properties", e);
		}
		f = K({}, p, g, _, U(U({}, b), f)), m ? f.$sdk_debug_retry_queue_size = m : delete f.$sdk_debug_retry_queue_size, f.$is_identified = this._isIdentified(), M(this.config.property_denylist) ? G(this.config.property_denylist, function(e) {
			delete f[e];
		}) : W.error(nd + this.config.property_denylist + " or property_blacklist config: " + this.config.property_blacklist);
		let x = this.config.sanitize_properties;
		x && (W.error(td), f = x(f, t));
		let S = this._hasPersonProcessing();
		return f.$process_person_profile = S, S && !c && this._requirePersonProcessing("_calculate_event_properties"), f;
	}
	_calculate_set_once_properties(e, t = !0, n = !1) {
		if (!this.persistence || !this._hasPersonProcessing() || this._personProcessingSetOncePropertiesSent && !n) return e;
		let r = this.persistence.get_initial_props(), i = this.sessionPropsManager?.getSetOnceProps(), a = K({}, r, i || {}, e || {}), o = this.config.sanitize_properties;
		return o && (W.error(td), a = o(a, "$set_once")), t && (this._personProcessingSetOncePropertiesSent = !0), me(a) ? void 0 : a;
	}
	register(e, t) {
		var n;
		(n = this.persistence) == null || n.register(e, t);
	}
	register_once(e, t, n) {
		var r;
		(r = this.persistence) == null || r.register_once(e, t, n);
	}
	register_for_session(e) {
		var t;
		(t = this.persistence) == null || t.syncCookieProperties(), this._processCookieIdentityChange();
		let n = this.sessionPersistence?.register(e), r = this._sessionRegisteredPropKeys.size;
		Object.keys(e).forEach((e) => this._sessionRegisteredPropKeys.add(e)), (n || this._sessionRegisteredPropKeysUnsaved || this._sessionRegisteredPropKeys.size !== r) && this._persistSessionRegisteredPropKeys();
	}
	unregister(e) {
		var t;
		(t = this.persistence) == null || t.unregister(e);
	}
	unregister_for_session(e) {
		var t;
		(t = this.sessionPersistence) == null || t.unregister(e), this._sessionRegisteredPropKeys.delete(e), this._persistSessionRegisteredPropKeys();
	}
	_register_single(e, t) {
		this.register({ [e]: t });
	}
	_clearSessionRegisteredProps() {
		this._sessionRegisteredPropKeys.forEach((e) => {
			var t;
			(t = this.sessionPersistence) == null || t.unregister(e);
		}), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys();
	}
	_persistSessionRegisteredPropKeys() {
		if (this._sessionRegisteredPropKeysUnsaved = !1, !this._sessionRegisteredPropertiesStorageKey) return;
		if (this.config.persistence === "memory" || this.sessionPersistence?._disabled || !X._is_supported()) return void X._remove(this._sessionRegisteredPropertiesStorageKey);
		let e = [];
		this._sessionRegisteredPropKeys.forEach((t) => e.push(t)), e.length > 0 ? this._sessionRegisteredPropKeysUnsaved = !X._set(this._sessionRegisteredPropertiesStorageKey, e) : X._remove(this._sessionRegisteredPropertiesStorageKey);
	}
	getFeatureFlag(e, t) {
		return this.featureFlags?.getFeatureFlag(e, t);
	}
	getFeatureFlagPayload(e) {
		return this.featureFlags?.getFeatureFlagPayload(e);
	}
	getFeatureFlagResult(e, t) {
		return this.featureFlags?.getFeatureFlagResult(e, t);
	}
	getAllFeatureFlags() {
		return this.featureFlags?.getAllFeatureFlags() ?? [];
	}
	isFeatureEnabled(e, t) {
		return this.featureFlags?.isFeatureEnabled(e, t) ?? t?.defaultValue;
	}
	reloadFeatureFlags() {
		var e;
		(e = this.featureFlags) == null || e.reloadFeatureFlags();
	}
	updateFlags(e, t, n) {
		var r;
		(r = this.featureFlags) == null || r.updateFlags(e, t, n);
	}
	updateEarlyAccessFeatureEnrollment(e, t, n) {
		var r;
		(r = this.featureFlags) == null || r.updateEarlyAccessFeatureEnrollment(e, t, n);
	}
	getEarlyAccessFeatures(e, t = !1, n) {
		return this.featureFlags?.getEarlyAccessFeatures(e, t, n);
	}
	on(e, t) {
		return this._internalEventEmitter.on(e, t);
	}
	onFeatureFlags(e) {
		return this.featureFlags ? this.featureFlags.onFeatureFlags(e) : (e([], {}, { errorsLoading: !0 }), () => {});
	}
	onSurveysLoaded(e) {
		return this.surveys ? this.surveys.onSurveysLoaded(e) : (e([], {
			isLoaded: !1,
			error: ed
		}), () => {});
	}
	onSessionId(e) {
		return this.sessionManager?.onSessionId(e) ?? (() => {});
	}
	getSurveys(e, t = !1) {
		this.surveys ? this.surveys.getSurveys(e, t) : e([], {
			isLoaded: !1,
			error: ed
		});
	}
	getActiveMatchingSurveys(e, t = !1) {
		this.surveys ? this.surveys.getActiveMatchingSurveys(e, t) : e([], {
			isLoaded: !1,
			error: ed
		});
	}
	onActiveMatchingSurveysChanged(e) {
		return this.surveys ? this.surveys.onActiveMatchingSurveysChanged(e) : (e([], {
			isLoaded: !1,
			error: ed
		}), () => {});
	}
	renderSurvey(e, t) {
		var n;
		(n = this.surveys) == null || n.renderSurvey(e, t);
	}
	displaySurvey(e, t = Du) {
		var n;
		(n = this.surveys) == null || n.displaySurvey(e, t);
	}
	cancelPendingSurvey(e) {
		var t;
		(t = this.surveys) == null || t.cancelPendingSurvey(e);
	}
	canRenderSurvey(e) {
		return this.surveys?.canRenderSurvey(e) ?? {
			visible: !1,
			disabledReason: ed
		};
	}
	canRenderSurveyAsync(e, t = !1) {
		return this.surveys?.canRenderSurveyAsync(e, t) ?? Promise.resolve({
			visible: !1,
			disabledReason: ed
		});
	}
	_validateIdentifyId(e) {
		return !e || L(e) ? (W.critical("Unique user id has not been set in posthog.identify"), !1) : e === "$posthog_cookieless" ? (W.critical(`The string "${e}" was set in posthog.identify which indicates an error. This ID is only used as a sentinel value.`), !1) : !["distinct_id", "distinctid"].includes(e.toLowerCase()) && !["undefined", "null"].includes(e.toLowerCase()) || (W.critical(`The string "${e}" was set in posthog.identify which indicates an error. This ID should be unique to the user and not a hardcoded string.`), !1);
	}
	identify(e, t, n) {
		if (!this.__loaded || !this.persistence) return W.uninitializedWarning("posthog.identify");
		if (B(e) && (e = e.toString(), W.warn("The first argument to posthog.identify was a number, but it should be a string. It has been converted to a string.")), !this._validateIdentifyId(e) || !this._requirePersonProcessing("posthog.identify")) return;
		this._syncCookielessIdentity();
		let r = this.get_distinct_id(), i = this.persistence.syncCookieProperties() && this.get_distinct_id() !== r, a = this._processCookieIdentityChange(!1), o = this.persistence._beginCookieSyncSuppression(), s = !1;
		try {
			let r = this.get_distinct_id();
			this.register({ $user_id: e }), this.get_property("$device_id") || this.register_once({
				$had_persisted_distinct_id: !0,
				$device_id: r
			}, ""), e !== r && e !== this.get_property("__alias") && (this.unregister(Jr), this.register({ distinct_id: e }));
			let o = (this.persistence.get_property("$user_state") || "anonymous") === ji, l = e !== r, u = !l && o;
			if (l && o) {
				var c;
				let i = this.config.reuseAnonymousId ? { distinct_id: e } : {
					distinct_id: e,
					$anon_distinct_id: r
				};
				this.persistence.set_property(vi, Mi), this.setPersonPropertiesForFlags({
					$set: t || {},
					$set_once: n || {}
				}, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$identify", i, {
					$set: t || {},
					$set_once: n || {}
				}) && (this._cachedPersonProperties = yu(e, t, n)), (c = this.featureFlags) == null || c.setAnonymousDistinctId(this.config.reuseAnonymousId ? void 0 : r);
			} else if (u) {
				this.persistence.set_property(vi, Mi);
				let r = t || {}, i = n || {};
				this.setPersonPropertiesForFlags({
					$set: r,
					$set_once: i
				}, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$set", {
					$set: r,
					$set_once: i
				}) && (this._cachedPersonProperties = yu(e, t, n));
			} else (t || n) && this.setPersonProperties(t, n);
			l || i || a ? (this.reloadFeatureFlags(), this.featureFlags ? this.featureFlags.resetFlagCallReported() : this.unregister(T)) : u && (t || n) && this.reloadFeatureFlags(), s = !0;
		} finally {
			o && this.persistence._endCookieSyncSuppression(s);
		}
	}
	setPersonProperties(e, t) {
		if (!e && !t || !this._requirePersonProcessing("posthog.setPersonProperties")) return;
		let n = yu(this.get_distinct_id(), e, t);
		this._cachedPersonProperties === n ? W.info("A duplicate setPersonProperties call was made with the same properties. It has been ignored.") : (this.setPersonPropertiesForFlags({
			$set: e || {},
			$set_once: t || {}
		}, !0), this.capture("$set", {
			$set: e || {},
			$set_once: t || {}
		}) && (this._cachedPersonProperties = n));
	}
	unsetPersonProperties(e) {
		var t;
		let n = (M(e) ? e : [e]).filter((e) => I(e) && e.length > 0);
		n.length !== 0 && this._requirePersonProcessing("posthog.unsetPersonProperties") && ((t = this.featureFlags) == null || t.unsetPersonPropertiesForFlags(n, !0), this.capture("$set", { $unset: n }), this._cachedPersonProperties = null);
	}
	group(e, t, n) {
		var r;
		if (!e || !t) return void W.error("posthog.group requires a group type and group key");
		(r = this.persistence) == null || r.syncCookieProperties(), this._processCookieIdentityChange();
		let i = this.getGroups(), a = i[e] !== t;
		if (a && this.resetGroupPropertiesForFlags(e), this.register({ $groups: U(U({}, i), {}, { [e]: t }) }), (a || n) && this._hasPersonProcessing()) {
			let r = {
				$group_type: e,
				$group_key: t
			};
			n && (r.$group_set = n), this.capture(Ri, r);
		}
		n && this.setGroupPropertiesForFlags({ [e]: n }), a && !n && this.reloadFeatureFlags();
	}
	resetGroups() {
		this.register({ $groups: {} }), this.resetGroupPropertiesForFlags(), this.reloadFeatureFlags();
	}
	setPersonPropertiesForFlags(e, t = !0) {
		var n;
		(n = this.featureFlags) == null || n.setPersonPropertiesForFlags(e, t);
	}
	resetPersonPropertiesForFlags(e = !0) {
		var t;
		(t = this.featureFlags) == null || t.resetPersonPropertiesForFlags(e);
	}
	setGroupPropertiesForFlags(e, t = !0) {
		var n;
		this._requirePersonProcessing("posthog.setGroupPropertiesForFlags") && ((n = this.featureFlags) == null || n.setGroupPropertiesForFlags(e, t));
	}
	resetGroupPropertiesForFlags(e) {
		var t;
		(t = this.featureFlags) == null || t.resetGroupPropertiesForFlags(e);
	}
	reset(e) {
		let t = V(e) ? e : e?.resetDeviceID, n = V(e) || e == null ? void 0 : e.bootstrap;
		this._reset(t, !1, n);
	}
	_reset(e, t = !1, n) {
		var r, i, a, o, s, c;
		if (W.info("reset"), !this.__loaded) return W.uninitializedWarning("posthog.reset");
		let l = n?.sessionID;
		this.config.bootstrap = n || this._originalUserConfig?.bootstrap || {}, (r = this.featureFlags) == null || (i = r.updateConfig) == null || i.call(r, this.config, this._shouldDisableFlags());
		let u = this.get_property(Kr), d = this.get_property(qr), f = this.get_property(_r);
		(a = this.sessionRecording) == null || a.flushBeforeIdentityReset();
		let p = this.is_capturing();
		(o = this.exceptionObserver) == null || o.reset(), t || this.consent.reset(), t || !p || this.is_capturing() || console.warn("[PostHog.js]", "reset() cleared the stored consent, and capturing is now off because of `opt_out_capturing_by_default`. Call opt_in_capturing() again, and prefer calling reset() before opting in rather than after.");
		let m = (s = this.persistence) == null || (c = s._beginCookieSyncSuppression) == null ? void 0 : c.call(s), h = this._isConsentTransition;
		this._isConsentTransition = h || t;
		let g = !1;
		try {
			var _, v, y, b, x, S, C, w, T, E, D, O;
			if ((_ = this.persistence) == null || _.clear(), (v = this.sessionPersistence) == null || v.clear(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys(), F(f) || (E = this.persistence) == null || E.register({ $session_recording_remote_config: f }), (y = this.surveys) == null || y.reset(), (b = this.featureFlags) == null || b.reset(), (x = this.conversations) == null || x.reset(), (S = this.logs) == null || S.reset(), (C = this.metrics) == null || C.reset(), (w = this.persistence) == null || w.set_property("$user_state", "anonymous"), (T = this.sessionManager) == null || T.resetSessionId(), this._cachedPersonProperties = null, this.config.cookieless_mode === "always") this.register_once({
				distinct_id: Ti,
				$device_id: null
			}, "");
			else {
				let t = this.config.get_device_id(Fo());
				this.register_once({
					distinct_id: t,
					$device_id: e ? t : u
				}, ""), e || F(d) || this.register({ [qr]: d });
			}
			if (this.register({ $last_posthog_reset: (/* @__PURE__ */ new Date()).toISOString() }, 1), n && (n.distinctID && !this._inCookielessMode() && ((O = this.persistence) == null || O.set_property("$user_state", n.isIdentifiedID ? "identified" : "anonymous"), this.register({ distinct_id: n.distinctID })), (D = this.featureFlags) == null || D.initialize(), !z(l) && !this.sessionManager?.setBootstrapSessionId(l, !0))) {
				let e = U({}, n);
				delete e.sessionID, this.config.bootstrap = e;
			}
			delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, g = !0;
		} finally {
			var k, ee;
			this._isConsentTransition = h, m && ((k = this.persistence) == null || (ee = k._endCookieSyncSuppression) == null || ee.call(k, g));
		}
		var te;
		this._lastRemoteConfig && ((te = this.conversations) == null || te.onRemoteConfig(this._lastRemoteConfig)), this.reloadFeatureFlags();
	}
	shutdown(e) {
		var t = this;
		return H(function* () {
			if (!t.__loaded) return void W.uninitializedWarning("posthog.shutdown");
			t._isShutdown = !0, clearTimeout(t._extensionInitTimeout), t._extensionInitTimeout = void 0;
			let e = t._featureFlagsReloadingUnsubscribe;
			t._featureFlagsReloadingUnsubscribe = void 0;
			for (let n of [
				() => t.sessionRecording?.dispose(),
				() => t.logs?.flushLogs("sendBeacon"),
				() => t.metrics?.flush("sendBeacon"),
				() => t.metrics?.dispose(),
				() => t.logs?.dispose(),
				() => t.exceptionObserver?.dispose(),
				() => t.surveys?.dispose(),
				() => t.autocapture?.dispose(),
				() => t.webVitalsAutocapture?.dispose(),
				() => e?.(),
				() => t._requestQueue?.unload(),
				() => t._retryQueue?.unload(),
				() => t.featureFlags?.destroy(),
				() => t.persistence?.destroy(),
				() => t.sessionPersistence?.destroy()
			]) try {
				let e = n();
				e && N(e.then) && e.then(void 0, (e) => {
					W.error("Error during shutdown", e);
				});
			} catch (e) {
				W.error("Error during shutdown", e);
			}
		})();
	}
	setIdentity(e, t) {
		var n;
		delete this.config.identity_claims, this.config.identity_distinct_id = e, this.config.identity_hash = t, this.alias(e), (n = this.conversations) == null || n._onIdentityChanged();
	}
	clearIdentity() {
		var e;
		delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, (e = this.conversations) == null || e._onIdentityCleared();
	}
	get_distinct_id() {
		return this.get_property("distinct_id");
	}
	getGroups() {
		return this.get_property("$groups") || {};
	}
	get_session_id() {
		return this.sessionManager?.checkAndGetSessionAndWindowId(!0).sessionId ?? "";
	}
	get_session_replay_url(e) {
		if (!this.sessionManager) return "";
		let { sessionId: t, sessionStartTimestamp: n } = this.sessionManager.checkAndGetSessionAndWindowId(!0), r = this.requestRouter.endpointFor("ui", `/project/${this.config.token}/replay/${t}`);
		if (e?.withTimestamp && n) {
			let t = e.timestampLookBack ?? 10;
			if (!n) return r;
			r += `?t=${Math.max(Math.floor(((/* @__PURE__ */ new Date()).getTime() - n) / 1e3) - t, 0)}`;
		}
		return r;
	}
	alias(e, t) {
		return e === this.get_property("$people_distinct_id") ? (W.critical("Attempting to create alias for existing People user - aborting."), -2) : this._requirePersonProcessing("posthog.alias") ? (F(t) && (t = this.get_distinct_id()), e === t ? (W.warn("alias matches current distinct_id - skipping api call."), this.identify(e), -1) : (this._register_single(Jr, e), this.capture("$create_alias", {
			alias: e,
			distinct_id: t
		}))) : void 0;
	}
	set_config(e) {
		let n = U({}, this.config);
		if (P(e)) {
			var r, i, a, o, s, c, l, u, d, f, p, m, h, g;
			let x = hd(e);
			K(this.config, x);
			let S = this._is_persistence_disabled();
			if (this.persistence) {
				let e = this.config.persistence === "sessionStorage" || this.config.persistence === "memory";
				var _, v;
				if (e && this.sessionPersistence !== this.persistence && ((_ = this.sessionPersistence) == null || _.remove(), (v = this.sessionPersistence) == null || v.destroy()), this.persistence.update_config(this.config, n, S), e) this.sessionPersistence = this.persistence;
				else if (this.sessionPersistence === this.persistence) this.sessionPersistence = new Kc(U(U({}, this.config), {}, { persistence: "sessionStorage" }), S, !1);
				else {
					var y;
					(y = this.sessionPersistence) == null || y.update_config(U(U({}, this.config), {}, { persistence: "sessionStorage" }), U(U({}, n), {}, { persistence: "sessionStorage" }), S);
				}
			}
			let C = this._checkLocalStorageForDebug(this.config.debug);
			var b;
			V(C) && (this.config.debug = C), V(this.config.debug) && (this.config.debug ? (t.DEBUG = !0, Y._is_supported() && Y._set("ph_debug", !0), W.info("set_config", {
				config: e,
				oldConfig: n,
				newConfig: U({}, this.config)
			})) : (t.DEBUG = !1, Y._is_supported() && Y._remove("ph_debug"))), (r = this.featureFlags) == null || (i = r.updateConfig) == null || i.call(r, this.config, this._shouldDisableFlags()), (a = this.exceptionObserver) == null || a.onConfigChange(x, n), (o = this.exceptions) == null || o.onConfigChange(), (s = this.metrics) == null || s.onConfigChange(), (c = this.webMCP) == null || c.startIfEnabled(), (l = this.sessionRecording) == null || l.startIfEnabledOrStop(), (u = this.tracingHeaders) == null || u.startIfEnabledOrStop(), (d = this.autocapture) == null || d.startIfEnabled(), (f = this.heatmaps) == null || f.startIfEnabled(), ("capture_pageview" in e || "disable_capture_url_hashes" in e) && ((b = this.historyAutocapture) == null || b.startIfEnabledOrStop()), (p = this.exceptionObserver) == null || p.startIfEnabledOrStop(), (m = this.deadClicksAutocapture) == null || m.startIfEnabledOrStop(), (h = this.surveys) == null || h.loadIfEnabled(), this._sync_opt_out_with_persistence(), (g = this.externalIntegrations) == null || g.startIfEnabledOrStop(), !n.segment && this.config.segment && this.persistence && Qs(this, Qu, !1);
		}
	}
	_overrideSDKInfo(e, n) {
		t.LIB_NAME = e, t.LIB_VERSION = n;
	}
	startSessionRecording(e) {
		let t = !0 === e, n = {
			sampling: t || !!e?.sampling,
			linked_flag: t || !!e?.linked_flag,
			url_trigger: t || !!e?.url_trigger,
			event_trigger: t || !!e?.event_trigger
		};
		var r, i, a, o, s;
		Object.values(n).some(Boolean) && ((r = this.sessionManager) == null || r.checkAndGetSessionAndWindowId(), n.sampling && ((i = this.sessionRecording) == null || i.overrideSampling()), n.linked_flag && ((a = this.sessionRecording) == null || a.overrideLinkedFlag()), n.url_trigger && ((o = this.sessionRecording) == null || o.overrideTrigger("url")), n.event_trigger && ((s = this.sessionRecording) == null || s.overrideTrigger("event"))), this.set_config({ disable_session_recording: !1 });
	}
	stopSessionRecording() {
		this.set_config({ disable_session_recording: !0 });
	}
	sessionRecordingStarted() {
		return !!this.sessionRecording?.started;
	}
	captureException(e, t) {
		try {
			if (!this.exceptions) return;
			let n = this.exceptions.buildProperties(e, {
				handled: !0,
				syntheticException: /* @__PURE__ */ Error("PostHog syntheticException")
			});
			return this.exceptions.sendExceptionEvent(U(U({}, n), t));
		} catch {
			return;
		}
	}
	addExceptionStep(e, t) {
		var n;
		(n = this.exceptions) == null || n.addExceptionStep(e, t);
	}
	captureLog(e) {
		var t;
		(t = this.logs) == null || t.captureLog(e);
	}
	get logger() {
		return this.logs?.logger ?? r._noopLogger;
	}
	startExceptionAutocapture(e) {
		this.set_config({ capture_exceptions: e == null || e });
	}
	stopExceptionAutocapture() {
		this.set_config({ capture_exceptions: !1 });
	}
	loadToolbar(e) {
		var t;
		return (t = this.toolbar?.loadToolbar(e)) != null && t;
	}
	get_property(e) {
		return this.persistence?.props[e];
	}
	getSessionProperty(e) {
		return this.sessionPersistence?.props[e];
	}
	toString() {
		let e = this.config.name ?? ud;
		return e !== ud && (e = "posthog." + e), e;
	}
	_isIdentified() {
		return this.persistence?.get_property("$user_state") === "identified" || this.sessionPersistence?.get_property("$user_state") === "identified";
	}
	_hasPersonProcessing() {
		var e, t;
		return !(this.config.person_profiles === "never" || this.config.person_profiles === "identified_only" && !this._isIdentified() && me(this.getGroups()) && !((e = this.persistence) != null && (e = e.props) != null && e.__alias) && !((t = this.persistence) != null && (t = t.props) != null && t.$epp));
	}
	_shouldCapturePageleave() {
		return !0 === this.config.capture_pageleave || this.config.capture_pageleave === "if_capture_pageview" && !!this.config.capture_pageview;
	}
	createPersonProfile() {
		this._hasPersonProcessing() || this._requirePersonProcessing("posthog.createPersonProfile") && this.setPersonProperties({}, {});
	}
	setInternalOrTestUser() {
		this._requirePersonProcessing("posthog.setInternalOrTestUser") && this.setPersonProperties({ $internal_or_test_user: !0 });
	}
	_requirePersonProcessing(e) {
		return this.config.person_profiles === "never" ? (W.error(e + " was called, but process_person is set to \"never\". This call will be ignored."), !1) : (this._warnIfVolatileIdentityWithoutStableId(), this._register_single(wi, !0), !0);
	}
	_is_persistence_disabled() {
		if (this.config.cookieless_mode === "always") return !0;
		let e = this.consent.isOptedOut();
		return this.config.disable_persistence || e && !(!this.config.opt_out_persistence_by_default && this.config.cookieless_mode !== "on_reject");
	}
	_sync_opt_out_with_persistence() {
		let e = this._is_persistence_disabled();
		var t, n, r, i, a;
		return this.is_capturing() || ((t = this.logs) == null || t._onOptOut(), (n = this.heatmaps) == null || n.discardPending(), (r = this.exceptionObserver) == null || r.reset()), this.persistence?._disabled !== e && ((i = this.persistence) == null || i.set_disabled(e)), this.sessionPersistence?._disabled !== e && ((a = this.sessionPersistence) == null || a.set_disabled(e)), this._persistSessionRegisteredPropKeys(), e;
	}
	opt_in_capturing(e) {
		var t, n, i;
		if (this.config.cookieless_mode === "always") return void W.warn($u);
		if (this._inCookielessMode()) {
			var a, o, s;
			(a = this.sessionRecording) == null || a.dispose({ discardBufferedEvents: !0 }), this._reset(!0, !0), (o = this.sessionManager) == null || o.destroy(), (s = this.pageViewManager) == null || s.destroy(), this.sessionManager = new hu(this), this.pageViewManager = new nc(this), this.persistence && (this.sessionPropsManager = new du(this, this.sessionManager, this.persistence));
			let e = this.config.__extensionClasses?.sessionRecording ?? r.__defaultExtensionClasses?.sessionRecording;
			var c, l;
			e && (this.sessionRecording = this._replaceExtension(this.sessionRecording, new e(this)), this._lastRemoteConfig && ((c = this.sessionRecording) == null || (l = c.onRemoteConfig) == null || l.call(c, this._lastRemoteConfig)));
		}
		let u = this.consent.consent === 1;
		var d, f, p;
		u ? this._syncCookielessIdentity() : (d = this.heatmaps) == null || d.discardPending(), this.consent.optInOut(!0), this._sync_opt_out_with_persistence(), this._start_queue_if_opted_in(), (t = this.sessionRecording) == null || t.startIfEnabledOrStop(), this.config.cookieless_mode == "on_reject" && ((f = this.surveys) == null || f.loadIfEnabled(), (p = this.conversations) == null || p.loadIfEnabled()), u || !F(e?.captureEventName) && !(e != null && e.captureEventName) || this.capture(e?.captureEventName ?? "$opt_in", e?.captureProperties, { send_instantly: !0 }), (n = this.persistence) == null || n.syncCookieProperties(), this._processCookieIdentityChange(), (i = this.featureFlags) == null || i.sendFlagCallsPendingCapture(), this.config.capture_pageview && this._captureInitialPageview();
	}
	opt_out_capturing() {
		var e;
		this.config.cookieless_mode === "always" ? W.warn($u) : ((e = this.exceptionObserver) == null || e.reset(), this.consent.optInOut(!1), this._sync_opt_out_with_persistence(), this.config.cookieless_mode === "on_reject" && this._enterCookielessMode());
	}
	_enterCookielessMode() {
		var e, t, n;
		let r = this.sessionRecording;
		r?.dispose({ discardBufferedEvents: !0 }), (e = this.heatmaps) == null || e.discardPending(), this.get_distinct_id() !== "$posthog_cookieless" && this._reset(!0, !0), this.register({
			distinct_id: Ti,
			$device_id: null
		}), this._removeExtension(r), this.sessionRecording = void 0, (t = this.sessionManager) == null || t.destroy(), (n = this.pageViewManager) == null || n.destroy(), this.sessionManager = void 0, this.sessionPropsManager = void 0, this.config.capture_pageview && this._captureInitialPageview(), this._start_queue_if_opted_in();
	}
	has_opted_in_capturing() {
		return this.consent.isOptedIn();
	}
	has_opted_out_capturing() {
		return this.consent.isOptedOut();
	}
	get_explicit_consent_status() {
		let e = this.consent.consent;
		return e === 1 ? "granted" : e === 0 ? "denied" : "pending";
	}
	is_capturing() {
		return !this._isConsentTransition && (this.config.cookieless_mode === "always" || (this.config.cookieless_mode === "on_reject" ? this.consent.isRejected() || this.consent.isOptedIn() : !this.has_opted_out_capturing()));
	}
	clear_opt_in_out_capturing() {
		this.consent.reset(), this._sync_opt_out_with_persistence();
	}
	_is_bot() {
		return i ? _u(i, this.config.custom_blocked_useragents) : void 0;
	}
	_captureInitialPageview() {
		a && (a.visibilityState === "visible" ? this._initialPageviewCaptured || (this._initialPageviewCaptured = !0, this.capture(Fi, { title: a.title }, { send_instantly: !0 }), this._visibilityStateListener &&= (a.removeEventListener(ee, this._visibilityStateListener), null)) : this._visibilityStateListener || (this._visibilityStateListener = this._captureInitialPageview.bind(this), q(a, ee, this._visibilityStateListener)));
	}
	debug(e) {
		!1 === e ? (n?.console.log("You've disabled debug mode."), this.set_config({ debug: !1 })) : (n?.console.log("You're now in debug mode. All calls to PostHog will be logged in your console.\nYou can disable this with `posthog.debug(false)`."), this.set_config({ debug: !0 }));
	}
	_shouldDisableFlags() {
		let e = this._originalUserConfig || {};
		return "advanced_disable_flags" in e ? !!e.advanced_disable_flags : !1 === this.config.advanced_disable_flags ? !0 === this.config.advanced_disable_decide ? (W.warn("Config field 'advanced_disable_decide' is deprecated. Please use 'advanced_disable_flags' instead. The old field will be removed in a future major version."), !0) : function(e, t, n, r, i) {
			let a = t in e && !z(e[t]), o = n in e && !z(e[n]);
			return a ? e[t] : !!o && (i && i.warn(`Config field '${n}' is deprecated. Please use '${t}' instead. The old field will be removed in a future major version.`), e[n]);
		}(e, "advanced_disable_flags", "advanced_disable_decide", 0, W) : !!this.config.advanced_disable_flags;
	}
	_runBeforeSend(e, t) {
		if (z(this.config.before_send)) return e;
		let n = Object.keys(e.properties ?? {}).filter(_e), r = M(this.config.before_send) ? this.config.before_send : [this.config.before_send], i = e;
		for (let n of r) try {
			if (i = n(i), z(i)) {
				let t = `Event '${e.event}' was rejected in beforeSend function`;
				return ge(e.event) ? W.warn(`${t}. This can cause unexpected behavior.`) : W.info(t), null;
			}
			i.properties && !me(i.properties) || W.warn(`Event '${e.event}' has no properties after beforeSend function, this is likely an error.`);
		} catch (n) {
			return W.error(`Error in beforeSend function for event '${e.event}':`, n), t?.(), null;
		}
		for (let t of n) if (i.properties && z(i.properties[t])) return W.warn(`Event '${e.event}' had its '${t}' property removed in a beforeSend function. This property is required for ingestion, so the event will be dropped.`), null;
		return i;
	}
	getPageViewId() {
		return this.pageViewManager._currentPageview?.pageViewId;
	}
	captureTraceFeedback(e, t) {
		this.capture("$ai_feedback", {
			$ai_trace_id: String(e),
			$ai_feedback_text: t
		});
	}
	captureTraceMetric(e, t, n) {
		this.capture("$ai_metric", {
			$ai_trace_id: String(e),
			$ai_metric_name: t,
			$ai_metric_value: String(n)
		});
	}
	_checkLocalStorageForDebug(e) {
		let t = V(e) && !e, n = Y._is_supported() && Y._get("ph_debug") === "true";
		return !t && (!!n || e);
	}
};
_d.__defaultExtensionClasses = {}, _d._noopLogger = (() => {
	let e = () => {};
	return {
		trace: e,
		debug: e,
		info: e,
		warn: e,
		error: e,
		fatal: e
	};
})(), function(e, t) {
	for (let n = 0; t.length > n; n++) e.prototype[t[n]] = So(e.prototype[t[n]]);
}(_d, ["identify"]);
var vd = ["[data-ph-capture-value]"], yd = class {
	constructor(e) {
		this._instance = e;
	}
	refresh(e) {
		let t = this._instance.config, n = P(t.autocapture) ? t.autocapture : void 0;
		e.enabled = !!t.autocapture, e.rageclick = t.rageclick, e.maskAllElementAttributes = t.mask_all_element_attributes, e.maskAllText = t.mask_all_text, e.disableCaptureUrlHashes = t.disable_capture_url_hashes, e.getCurrentUrl = t.get_current_url, e.remoteRequestsDisabled = this._instance._shouldDisableFlags(), e.url_allowlist = n?.url_allowlist, e.url_ignorelist = n?.url_ignorelist, e.dom_event_allowlist = n?.dom_event_allowlist, e.element_allowlist = n?.element_allowlist, e.css_selector_allowlist = n?.css_selector_allowlist, e.css_selector_ignorelist = n?.css_selector_ignorelist, e.element_attribute_ignorelist = n?.element_attribute_ignorelist, e.capture_copied_text = n?.capture_copied_text, e.capture_value_css_selector_allowlist = n?.capture_value_css_selector_allowlist ?? vd;
	}
}, bd = (e) => {
	for (; e?.__rrweb_original__;) e = e.__rrweb_original__;
	return e;
}, xd = (e) => N(e) ? e.__posthog_layer__ ?? e.__rrweb_layer__ : void 0, Sd = (e, t) => {
	try {
		return e();
	} catch {
		return t;
	}
}, Cd = (e, t) => Sd(() => e(t()), void 0), wd = (e) => Sd(() => N(e) && N(e.call), !1), Td = (e, t) => Sd(() => {
	e.__POSTHOG_INSTRUMENTED__ = !0, Object.defineProperty(e, "__posthog_layer__", {
		enumerable: !1,
		value: t
	});
}, void 0), Ed = (e, t, n, r) => {
	Sd(() => {
		delete n.__POSTHOG_INSTRUMENTED__;
	}, void 0), Sd(() => {
		let i = e[t];
		if (i === n) return void (e[t] = r.next);
		let a = [], o = xd(i);
		for (; o && a.indexOf(o) === -1;) {
			if (o.next === n) return void ((o.checksNext || wd(r.next)) && (o.next = r.next));
			a.push(o), o = xd(o.next);
		}
	}, void 0);
}, Dd = yo("[ExceptionAutocapture]"), Od, kd = () => {}, Ad = (e) => {
	if (typeof e == "function") return e.__posthog_layer__ ?? e.__rrweb_layer__;
};
function jd(e, t, n) {
	try {
		if (!(t in e)) return kd;
		let r = { next: e[t] }, i = n(function(...e) {
			return r.next.apply(this, e);
		});
		return typeof i == "function" && (i.prototype = i.prototype || {}, Object.defineProperties(i, {
			__posthog_wrapped__: {
				enumerable: !1,
				value: !0
			},
			__posthog_layer__: {
				enumerable: !1,
				value: r
			}
		})), e[t] = i, () => {
			if (e[t] === i) return void (e[t] = r.next);
			let n = e[t], a = Ad(n);
			for (; a;) {
				if (a.next === i) return void (a.next = r.next);
				n = a.next, a = Ad(n);
			}
		};
	} catch {
		return kd;
	}
}
var Md = yo("[TracingHeaders]"), Nd = (e, t) => e?.then ? e.then(t) : t(e), Pd = () => typeof window > "u" ? void 0 : window, Fd = 9e5, Id = [
	"CLS",
	"FCP",
	"INP",
	"LCP"
], Ld = ["INP", "LCP"], Rd = [
	"interactionTarget",
	"interactionType",
	"inputDelay",
	"processingDuration",
	"presentationDelay",
	"loadState",
	"target",
	"url",
	"timeToFirstByte",
	"resourceLoadDelay",
	"resourceLoadDuration",
	"elementRenderDelay",
	"largestShiftTarget",
	"largestShiftTime",
	"largestShiftValue",
	"firstByteToFCP"
], zd = class {
	constructor(e) {
		this._options = e, this.name = "webVitalsAutocapture", this._disposed = !1, this._enabledServerSide = !1, this._initialized = !1, this._loadRequests = 0, this._buffer = {
			navigationKey: void 0,
			url: void 0,
			metrics: [],
			firstMetricTimestamp: void 0
		}, this._flushToCapture = (e = !1) => {
			var t;
			let n = this._buffer;
			this._clearBuffer(), n.metrics.length !== 0 && ((t = this._client) == null || t.capture("$web_vitals", U({ $current_url: n.url }, n.metrics.reduce((e, t) => U(U({}, e), {}, {
				[`$web_vitals_${t.name}_event`]: U({}, t),
				[`$web_vitals_${t.name}_value`]: t.value
			}), {})), e ? { delivery: "unload" } : void 0));
		}, this._addToBuffer = (e) => {
			if (!this._client || this._disposed) return;
			if (this._buffer = this._buffer || {
				navigationKey: void 0,
				url: void 0,
				metrics: [],
				firstMetricTimestamp: void 0
			}, z(e?.name) || z(e?.value)) return void this._client.logger.error("[Web Vitals] Invalid metric received", e);
			let t = typeof e.navigationURL == "string" ? e.navigationURL : void 0, n = this._maskedURL(t);
			if (F(n)) return;
			let r = B(e.navigationId) || typeof e.navigationId == "string" ? `navigation:${e.navigationId}` : `url:${n}`;
			if (this._maxAllowedValue && e.value >= this._maxAllowedValue) return void this._client.logger.error("[Web Vitals] Ignoring metric with value >= " + this._maxAllowedValue, e);
			if (this._buffer.navigationKey !== r) {
				if (this._flushToCapture(), this._disposed) return;
				this._delayedFlushTimer = setTimeout(this._flushToCapture, this.flushToCaptureTimeoutMs);
			}
			F(this._buffer.navigationKey) && (this._buffer.navigationKey = r, this._buffer.url = n), this._buffer.firstMetricTimestamp = F(this._buffer.firstMetricTimestamp) ? Date.now() : this._buffer.firstMetricTimestamp;
			let i = this._client.session, a = U(U(U({}, e), t ? { navigationURL: n } : {}), {}, {
				$current_url: n,
				timestamp: Date.now()
			});
			if (delete a.entries, P(e.attribution) && this.attributionMetrics.indexOf(e.name) > -1) {
				let t = {};
				for (let n of Rd) {
					let r = n === "url" && typeof e.attribution[n] == "string" ? this._maskedURL(e.attribution[n]) : e.attribution[n];
					F(r) || (t[n] = r);
				}
				a.attribution = t;
			} else delete a.attribution;
			i != null && i.sessionId && i.windowId && (a.$session_id = i.sessionId, a.$window_id = i.windowId), this._buffer.metrics.push(a), this._buffer.metrics.length === this.allowedMetrics.length && this._flushToCapture();
		}, this._onVisibilityChange = () => {
			Pd()?.document.visibilityState === "hidden" && this._flushToCapture(!0);
		}, this._onPageHide = () => this._flushToCapture(!0), this._startCapturing = (e) => {
			var t;
			if (this._disposed || this._initialized || !this.isEnabled) return;
			let n, r, i, a, o = !1;
			if (!F(e)) {
				let t = e.withoutAttribution, s = this.attributionMetrics;
				o = !F(t), n = s.indexOf("LCP") > -1 ? e.onLCP : t?.onLCP || e.onLCP, r = s.indexOf("CLS") > -1 ? e.onCLS : t?.onCLS || e.onCLS, i = s.indexOf("FCP") > -1 ? e.onFCP : t?.onFCP || e.onFCP, a = s.indexOf("INP") > -1 ? e.onINP : t?.onINP || e.onINP;
			}
			if (!(n && r && i && a)) return void ((t = this._client) == null || t.logger.error("[Web Vitals] callbacks not loaded - not starting"));
			let s = { reportSoftNavs: this.useSoftNavs }, c = o && this.attributionMetrics.indexOf("INP") > -1 ? U(U({}, s), {}, { includeProcessedEventEntries: !1 }) : s;
			if (this.allowedMetrics.indexOf("LCP") > -1 && n(this._addToBuffer.bind(this), s), this.allowedMetrics.indexOf("CLS") > -1 && r(this._addToBuffer.bind(this), s), this.allowedMetrics.indexOf("FCP") > -1 && i(this._addToBuffer.bind(this), s), this.allowedMetrics.indexOf("INP") > -1 && a(this._addToBuffer.bind(this), c), this._disposed) return;
			let l = Pd();
			q(l?.document, ee, this._onVisibilityChange), q(l, "pagehide", this._onPageHide), this._initialized = !0;
		};
	}
	setup(e) {
		if (!this._disposed) return this._client = e, Nd(e.kv.initialize(), () => {
			if (this._disposed) return;
			this._enabledServerSide = !!e.kv.get(te);
			let t = this._loadRequests, n = e.onRemoteConfig((e) => this.onRemoteConfig(e));
			this._disposed ? n.dispose() : (this._remoteConfigSubscription = n, this._loadRequests === t && this.startIfEnabled());
		});
	}
	dispose() {
		var e;
		if (this._disposed) return;
		this._disposed = !0, (e = this._remoteConfigSubscription) == null || e.dispose();
		let t = Pd();
		t?.document.removeEventListener("visibilitychange", this._onVisibilityChange), t?.removeEventListener("pagehide", this._onPageHide), this._clearBuffer(), this._client = void 0;
	}
	clearPendingMetrics() {
		this._clearBuffer();
	}
	get _perfConfig() {
		return this._options.getConfig().capture_performance;
	}
	get allowedMetrics() {
		let e = P(this._perfConfig) ? this._perfConfig?.web_vitals_allowed_metrics : void 0;
		return z(e) ? this._client?.kv.get("$web_vitals_allowed_metrics") || Id : e;
	}
	get flushToCaptureTimeoutMs() {
		return (P(this._perfConfig) ? this._perfConfig.web_vitals_delayed_flush_ms : void 0) || 5e3;
	}
	get attributionMetrics() {
		let e = P(this._perfConfig) ? this._perfConfig.web_vitals_attribution : void 0;
		return V(e) ? e ? Id : [] : M(e) ? e : Ld;
	}
	get useAttribution() {
		return this.attributionMetrics.length > 0;
	}
	get useSoftNavs() {
		let e = P(this._perfConfig) ? this._perfConfig.__preview_web_vitals_soft_navs : void 0;
		return e != null && e;
	}
	get _maxAllowedValue() {
		let e = P(this._perfConfig) && B(this._perfConfig.__web_vitals_max_value) ? this._perfConfig.__web_vitals_max_value : Fd;
		return e > 0 && 6e4 >= e ? Fd : e;
	}
	get isEnabled() {
		let e = (typeof location > "u" ? void 0 : location)?.protocol;
		var t;
		if (e !== "http:" && e !== "https:") return (t = this._client) == null || t.logger.info("[Web Vitals] disabled on non-http/https protocols"), !1;
		let n = P(this._perfConfig) ? this._perfConfig.web_vitals : V(this._perfConfig) ? this._perfConfig : void 0;
		return V(n) ? n : this._enabledServerSide;
	}
	startIfEnabled() {
		this._client && !this._disposed && this.isEnabled && !this._initialized && (this._loadRequests++, this._client.logger.info("[Web Vitals] enabled, starting..."), this._options.loadObservers(() => this._callbackFlavor, this._startCapturing));
	}
	onRemoteConfig(e) {
		if (!this._client || this._disposed || !e.ok) return;
		let t = e.config;
		if (!("capturePerformance" in t)) return;
		let n = P(t.capturePerformance) && !!t.capturePerformance.web_vitals, r = P(t.capturePerformance) ? t.capturePerformance.web_vitals_allowed_metrics : void 0;
		this._client.kv.set({
			[te]: n,
			[ne]: r
		}), this._enabledServerSide = n, this.startIfEnabled();
	}
	get _callbackFlavor() {
		return this.useSoftNavs ? this.useAttribution ? "web-vitals-with-attribution-soft-navs" : "web-vitals-soft-navs" : this.useAttribution ? "web-vitals-with-attribution" : "web-vitals";
	}
	_maskedURL(e) {
		var t;
		let n = e || Pd()?.location.href;
		if (!n) return void ((t = this._client) == null || t.logger.error("[Web Vitals] Could not determine current URL"));
		let r = this._options.getConfig(), i = r.disable_capture_url_hashes ? Ut(n) : n, a = r.custom_personal_data_properties;
		return pc(i, r.mask_personal_data_properties ? [...fc, ...a || []] : [], lc);
	}
	_clearBuffer() {
		clearTimeout(this._delayedFlushTimer), this._delayedFlushTimer = void 0, this._buffer = {
			navigationKey: void 0,
			url: void 0,
			metrics: [],
			firstMetricTimestamp: void 0
		};
	}
}, Bd = yo("[SessionRecording]"), Vd = [
	ki,
	Ai,
	Dr,
	Or,
	kr,
	Ar,
	jr,
	Mr,
	Nr
];
function Hd(e, t) {
	return t.some((t) => function(e, t) {
		let n = t.split("*");
		if (n.length === 1) return e === t;
		let r = n[0], i = n[n.length - 1];
		if (r.length + i.length > e.length || e.slice(0, r.length) !== r) return !1;
		let a = e.length - i.length;
		if (e.slice(a) !== i) return !1;
		let o = r.length;
		for (let t = 1; n.length - 1 > t; t++) {
			let r = n[t], i = e.indexOf(r, o);
			if (i === -1 || i + r.length > a) return !1;
			o = i + r.length;
		}
		return !0;
	}(e, t));
}
var Ud = [
	"$current_url",
	"$pathname",
	"$referrer",
	"$referring_domain",
	"$session_entry_url",
	"$session_entry_pathname",
	"$session_entry_referrer",
	"$session_entry_referring_domain"
], Wd = yo("[Heatmaps]");
function Gd(e) {
	return P(e) && "clientX" in e && "clientY" in e && B(e.clientX) && B(e.clientY);
}
function Kd(e) {
	return M(e) && e.every((e) => I(e) && e.length > 0);
}
var qd = yo("[Product Tours]"), Jd = (e) => !e.config.disable_product_tours && !!e.persistence?.get_property(ii), Yd = ["$set_once", "$set"], Xd = yo("[SiteApps]"), Zd = "Error while initializing PostHog app with config id ";
function Qd(e, t, n) {
	if (z(e)) return !1;
	switch (n) {
		case "exact": return e === t;
		case "contains": {
			let n = t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/_/g, ".").replace(/%/g, ".*");
			return new RegExp(n, "i").test(e);
		}
		case "regex": return fn(e, t);
		default: return !1;
	}
}
var $d = class {
	constructor(e) {
		this._host = e, this._actionRegistry = /* @__PURE__ */ new Set(), this._actionEvents = /* @__PURE__ */ new Set(), this._debugEventEmitter = new fu(), this._checkStep = (e, t) => this._checkStepEvent(e, t) && this._checkStepUrl(e, t) && this._checkStepElement(e, t) && this._checkStepProperties(e, t), this._checkStepEvent = (e, t) => !t?.event || e?.event === t?.event;
	}
	init() {
		F(this._host?.subscribeCapture) || (this._captureHookUnsubscribe = this._host?.subscribeCapture((e, t) => {
			this.on(e, t);
		}));
	}
	dispose() {
		var e, t, n;
		(e = this._captureHookUnsubscribe) == null || e.call(this), this._captureHookUnsubscribe = void 0, (t = this._host) == null || (n = t.setElementSelectors) == null || n.call(t, /* @__PURE__ */ new Set(), this), this._debugEventEmitter = new fu();
	}
	register(e) {
		if (!F(this._host?.subscribeCapture) && (e.forEach((e) => {
			var t;
			this._actionRegistry.add(e), (t = e.steps) == null || t.forEach((e) => {
				this._actionEvents.add(e?.event || "");
			});
		}), this._host?.setElementSelectors)) {
			let e = /* @__PURE__ */ new Set();
			this._actionRegistry.forEach((t) => {
				var n;
				(n = t.steps) == null || n.forEach((t) => {
					t != null && t.selector && e.add(t.selector);
				});
			}), this._host.setElementSelectors(e, this);
		}
	}
	replace(e) {
		this._actionRegistry.clear(), this._actionEvents.clear(), this.register(e);
	}
	on(e, t) {
		t != null && e.length != 0 && (this._actionEvents.has(e) || this._actionEvents.has(t.event)) && this._actionRegistry.forEach((e) => {
			this._checkAction(t, e) && this._debugEventEmitter.emit("actionCaptured", e.name);
		});
	}
	_addActionHook(e) {
		this.onAction("actionCaptured", (t) => e(t));
	}
	_checkAction(e, t) {
		if (t?.steps == null) return !1;
		for (let n of t.steps) if (this._checkStep(e, n)) return !0;
		return !1;
	}
	onAction(e, t) {
		return this._debugEventEmitter.on(e, t);
	}
	_checkStepUrl(e, t) {
		if (t?.url) {
			var n;
			let a = e == null || (n = e.properties) == null ? void 0 : n.$current_url;
			if (!e?.properties || !("$current_url" in e.properties)) try {
				var r, i;
				a = (r = this._host) == null || (i = r.getActionUrl) == null ? void 0 : i.call(r);
			} catch {
				return !1;
			}
			if (!a || typeof a != "string" || !Qd(a, t.url, t.url_matching || "contains")) return !1;
		}
		return !0;
	}
	_checkStepElement(e, t) {
		return !!this._checkStepHref(e, t) && !!this._checkStepText(e, t) && !!this._checkStepSelector(e, t);
	}
	_checkStepHref(e, t) {
		var n;
		if (!t?.href) return !0;
		let r = this._getElementsList(e);
		if (r.length > 0) return r.some((e) => Qd(e.href, t.href, t.href_matching || "exact"));
		let i = (e == null || (n = e.properties) == null ? void 0 : n.$elements_chain) || "";
		return !!i && Qd(function(e) {
			let t = e.match(/(?::|")href="(.*?)"/);
			return t ? t[1] : "";
		}(i), t.href, t.href_matching || "exact");
	}
	_checkStepText(e, t) {
		var n;
		if (!t?.text) return !0;
		let r = this._getElementsList(e);
		if (r.length > 0) return r.some((e) => Qd(e.text, t.text, t.text_matching || "exact") || Qd(e.$el_text, t.text, t.text_matching || "exact"));
		let i = (e == null || (n = e.properties) == null ? void 0 : n.$elements_chain) || "";
		return !!i && (a = function(e) {
			let t = [], n = /(?::|")text="(.*?)"/g, r;
			for (; !z(r = n.exec(e));) t.includes(r[1]) || t.push(r[1]);
			return t;
		}(i), o = t.text, s = t.text_matching || "exact", a.some((e) => Qd(e, o, s)));
		var a, o, s;
	}
	_checkStepSelector(e, t) {
		var n, r;
		if (!t?.selector || (e == null || (n = e.properties) == null ? void 0 : n.$element_selectors)?.includes(t.selector)) return !0;
		let i = (e == null || (r = e.properties) == null ? void 0 : r.$elements_chain) || "";
		if (t.selector_regex && i) try {
			return new RegExp(t.selector_regex).test(i);
		} catch {}
		return !1;
	}
	_getElementsList(e) {
		var t;
		return (e == null || (t = e.properties) == null ? void 0 : t.$elements) == null ? [] : e?.properties.$elements;
	}
	_checkStepProperties(e, t) {
		return !t?.properties || t.properties.length === 0 || hn(t.properties.reduce((e, t) => {
			let n = M(t.value) ? t.value.map(String) : t.value == null ? [] : [String(t.value)];
			return e[t.key] = {
				values: n,
				operator: t.operator || "exact"
			}, e;
		}, {}), e?.properties);
	}
}, ef = class {
	constructor(e, t) {
		this._onActivationChanged = t, this._pendingActivatedItems = [], this._host = e, this._eventToItems = /* @__PURE__ */ new Map(), this._cancelEventToItems = /* @__PURE__ */ new Map(), this._actionToItems = /* @__PURE__ */ new Map();
	}
	_subscribeSession() {
		var e;
		this._sessionIdUnsubscribe = (e = this._host).subscribeSession?.call(e, (e) => this._onSessionIdChanged(e));
	}
	_shouldPersistArmedActivation(e) {
		return !1;
	}
	_getActivationTimestampsKey() {
		return null;
	}
	_writeActivationTimestamps(e) {}
	_clearActivationTimestampsStore() {}
	_doesEventMatchFilter(e, t) {
		return !!e && hn(e.propertyFilters, t?.properties);
	}
	_buildEventToItemMap(e, t) {
		let n = /* @__PURE__ */ new Map();
		return e.forEach((e) => {
			var r;
			(r = e.conditions) == null || (r = r[t]) == null || (r = r.values) == null || r.forEach((t) => {
				if (t?.name) {
					let r = n.get(t.name) || [];
					r.push(e.id), n.set(t.name, r);
				}
			});
		}), n;
	}
	_getMatchingItems(e, t, n) {
		let r = (n === Jc.Activation ? this._eventToItems : this._cancelEventToItems).get(e), i = [];
		return this._getItems((e) => {
			i = e.filter((e) => r?.includes(e.id));
		}), i.filter((r) => {
			var i;
			let a = (i = r.conditions) == null || (i = i[n]) == null || (i = i.values) == null ? void 0 : i.find((t) => t.name === e);
			return this._doesEventMatchFilter(a, t);
		});
	}
	register(e) {
		this._register(e, !1);
	}
	replace(e) {
		this._register(e, !0);
	}
	_register(e, t) {
		F(this._host.subscribeCapture) || (this._setupEventBasedItems(e, t), this._setupActionBasedItems(e, t));
	}
	_setupActionBasedItems(e, t) {
		let n = e.filter((e) => {
			var t;
			return (t = e.conditions) == null || (t = t.actions) == null || (t = t.values) == null ? void 0 : t.length;
		});
		var r;
		if (t && this._actionToItems.clear(), n.length === 0) return void (t && ((r = this._actionMatcher) == null || r.replace([])));
		this._actionMatcher || (this._actionMatcher = new $d(this._host), this._actionMatcher.init(), this._actionMatcher._addActionHook((e) => this.onAction(e)));
		let i = [];
		n.forEach((e) => {
			var t;
			(t = e.conditions) == null || (t = t.actions) == null || t.values.forEach((t) => {
				if (i.push(t), t.name) {
					let n = this._actionToItems.get(t.name) ?? [];
					n.includes(e.id) || n.push(e.id), this._actionToItems.set(t.name, n);
				}
			});
		}), t ? this._actionMatcher.replace(i) : this._actionMatcher.register(i);
	}
	_mergeItemMaps(e, t) {
		t.forEach((t, n) => {
			let r = e.get(n) ?? [];
			t.forEach((e) => {
				r.includes(e) || r.push(e);
			}), e.set(n, r);
		});
	}
	_setupEventBasedItems(e, t) {
		var n;
		let r = e.filter((e) => {
			var t;
			return e.conditions?.events && ((t = e.conditions) == null || (t = t.events) == null || (t = t.values) == null ? void 0 : t.length) > 0;
		}), i = e.filter((e) => {
			var t;
			return e.conditions?.cancelEvents && ((t = e.conditions) == null || (t = t.cancelEvents) == null || (t = t.values) == null ? void 0 : t.length) > 0;
		}), a = this._buildEventToItemMap(e, Jc.Activation), o = this._buildEventToItemMap(e, Jc.Cancellation);
		t ? (this._eventToItems = a, this._cancelEventToItems = o) : (this._mergeItemMaps(this._eventToItems, a), this._mergeItemMaps(this._cancelEventToItems, o)), (r.length !== 0 || i.length !== 0 || e.some((e) => {
			var t;
			return (t = e.conditions) == null || (t = t.actions) == null || (t = t.values) == null ? void 0 : t.length;
		})) && (this._captureHookUnsubscribe ??= (n = this._host).subscribeCapture?.call(n, (e, t) => {
			this.onEvent(e, t);
		}));
	}
	onEvent(e, t) {
		var n, r;
		let i = this._getLogger(), a = (t == null || (n = t.properties) == null ? void 0 : n.$survey_id) || (t == null || (r = t.properties) == null ? void 0 : r.$product_tour_id);
		if (a && this.getActivatedIds().includes(a)) {
			let n = this._activationOutcome(e, a, t);
			if (n === "consume") return i.info("event consumed activated item, removing it", {
				event: e,
				itemId: a
			}), void this._deactivateItems([a]);
			if (n === "persist") return i.info("shown item promoted to persisted activation", {
				event: e,
				itemId: a
			}), this._persistActivation(a), void this._clearActivationTimestamps([a]);
		}
		if (this._cancelEventToItems.has(e)) {
			let n = this._getMatchingItems(e, t, Jc.Cancellation);
			n.length > 0 && (i.info("cancel event matched, cancelling items", {
				event: e,
				itemsToCancel: n.map((e) => e.id)
			}), this._deactivateItems(n.map((e) => e.id)), n.forEach((e) => this._cancelPendingItem(e.id)));
		}
		if (!this._eventToItems.has(e)) return;
		i.info("event name matched", {
			event: e,
			eventPayload: t,
			items: this._eventToItems.get(e)
		});
		let o = this._getMatchingItems(e, t, Jc.Activation);
		this._activateItems(o.map((e) => e.id));
	}
	onAction(e) {
		this._actionToItems.has(e) && this._activateItems(this._actionToItems.get(e) || []);
	}
	_activateItems(e) {
		if (e.length === 0) return;
		let t = !!this._host.getSessionId(), n = [];
		for (let r of e) t && this._shouldPersistArmedActivation(r) ? this._persistActivation(r) && this._recordActivationTimestamp(r) : n.push(r);
		n.length > 0 && (this._pendingActivatedItems = [.../* @__PURE__ */ new Set([...this._pendingActivatedItems, ...n])]), this._getLogger().info("updating activated items", { activatedItems: this.getActivatedIds() }), this._notifyActivationChanged();
	}
	_persistActivation(e) {
		this._pendingActivatedItems = this._pendingActivatedItems.filter((t) => t !== e);
		let t = this._getPersistedActivatedIds();
		return !t.includes(e) && (this._setActivatedItems([...t, e]), this._stampActivationSession(), !0);
	}
	_deactivateItems(e) {
		let t = new Set(e);
		this._pendingActivatedItems = this._pendingActivatedItems.filter((e) => !t.has(e));
		let n = this._getRawPersistedActivatedIds(), r = n.filter((e) => !t.has(e));
		r.length !== n.length && (this._setActivatedItems(r), r.length === 0 && this._clearActivationSession()), this._clearActivationTimestamps(e), this._notifyActivationChanged();
	}
	_notifyActivationChanged() {
		try {
			var e;
			(e = this._onActivationChanged) == null || e.call(this);
		} catch (e) {
			this._getLogger().error("Error while handling activated items change", e);
		}
	}
	_getRawActivationTimestamps() {
		let e = this._getActivationTimestampsKey();
		if (!e) return {};
		let t = this._host.getProperty(e);
		return t && typeof t == "object" ? t : {};
	}
	_recordActivationTimestamp(e) {
		if (!this._getActivationTimestampsKey()) return;
		let t = this._getRawActivationTimestamps();
		this._writeActivationTimestamps(U(U({}, t), {}, { [e]: Date.now() }));
	}
	_clearActivationTimestamps(e) {
		if (!this._getActivationTimestampsKey()) return;
		let t = this._getRawActivationTimestamps(), n = {}, r = !1;
		for (let [i, a] of Object.entries(t)) e.includes(i) ? r = !0 : n[i] = a;
		r && (me(n) ? this._clearActivationTimestampsStore() : this._writeActivationTimestamps(n));
	}
	_clearAllActivationTimestamps() {
		this._getActivationTimestampsKey() && this._clearActivationTimestampsStore();
	}
	getActivationTimestamp(e) {
		if (!this._getPersistedActivatedIds().includes(e)) return;
		let t = this._getRawActivationTimestamps()[e];
		return B(t) ? t : void 0;
	}
	_getRawPersistedActivatedIds() {
		let e = this._getActivatedKey();
		return this._host.getProperty(e) || [];
	}
	_getPersistedActivatedIds() {
		let e = this._getRawPersistedActivatedIds();
		if (e.length === 0) return [];
		let t = this._host.getProperty(this._getActivatedSessionKey()), n = this._host.getSessionId();
		return n && t === n ? e : [];
	}
	_stampActivationSession() {
		let e = this._host.getSessionId();
		e && this._setActivatedSession(e);
	}
	_clearActivationSession() {
		this._clearActivatedSession();
	}
	_onSessionIdChanged(e) {
		let t = this._host.getProperty(this._getActivatedSessionKey());
		if (t && t !== e) {
			let e = this._getRawPersistedActivatedIds(), t = this._getRawActivationTimestamps();
			e.length > 0 && (this._setActivatedItems([]), e.filter((e) => B(t[e])).forEach((e) => this._cancelPendingItem(e))), this._clearActivationSession(), this._clearAllActivationTimestamps(), e.length > 0 && this._notifyActivationChanged();
		}
	}
	getActivatedIds() {
		return [.../* @__PURE__ */ new Set([...this._getPersistedActivatedIds(), ...this._pendingActivatedItems])].filter((e) => !this._isItemPermanentlyIneligible(e));
	}
	dispose() {
		var e, t, n;
		(e = this._sessionIdUnsubscribe) == null || e.call(this), this._sessionIdUnsubscribe = void 0, (t = this._captureHookUnsubscribe) == null || t.call(this), this._captureHookUnsubscribe = void 0, (n = this._actionMatcher) == null || n.dispose(), this._actionMatcher = void 0;
	}
	reset() {
		this._pendingActivatedItems = [], this._getRawPersistedActivatedIds().length > 0 && this._setActivatedItems([]), this._clearActivationSession(), this._clearAllActivationTimestamps(), this._notifyActivationChanged();
	}
	getEventToItemsMap() {
		return this._eventToItems;
	}
	_getActionMatcher() {
		return this._actionMatcher;
	}
}, tf = class extends ef {
	constructor(e, t, n, r) {
		super({
			subscribeCapture(t) {
				let n = e.onEvent((e) => t(e.event, e));
				return () => n.dispose();
			},
			subscribeSession(t) {
				let n = e.onSession(t);
				return () => n.dispose();
			},
			getSessionId() {
				return e.session?.sessionId;
			},
			getProperty: (t) => e.kv.get(t),
			getActionUrl: n?.getActionUrl,
			setElementSelectors: n?.setElementSelectors ?? ((t, n) => e.getExtension("autocapture")?.setElementSelectors(t, n))
		}, r), this._client = e, this._surveys = t, this._subscribeSession();
	}
	_getActivatedKey() {
		return Vr;
	}
	_getActivatedSessionKey() {
		return Hr;
	}
	_getActivationTimestampsKey() {
		return Ur;
	}
	_writeActivationTimestamps(e) {
		this._client.kv.set({ [Ur]: e });
	}
	_clearActivationTimestampsStore() {
		this._client.kv.remove(Ur);
	}
	_shouldPersistArmedActivation(e) {
		var t;
		let n;
		this._getItems((t) => {
			n = t.find((t) => t.id === e);
		});
		let r = n == null || (t = n.appearance) == null ? void 0 : t.surveyPopupDelaySeconds;
		return B(r) && r > 0;
	}
	_getShownEventName() {
		return Xc.SHOWN;
	}
	_getItems(e) {
		this._surveys.getSurveys(e);
	}
	_cancelPendingItem(e) {
		this._surveys.cancelPendingSurvey(e);
	}
	_getLogger() {
		return Q;
	}
	_setActivatedItems(e) {
		this._client.kv.set({ [Vr]: e });
	}
	_setActivatedSession(e) {
		this._client.kv.set({ [Hr]: e });
	}
	_clearActivatedSession() {
		this._client.kv.remove(Hr);
	}
	_isItemPermanentlyIneligible() {
		return !1;
	}
	_activationOutcome(e, t, n) {
		var r;
		if (e === Xc.SENT && !1 === (n == null || (r = n.properties) == null ? void 0 : r.$survey_completed)) return "ignore";
		let i;
		return this._getItems((e) => {
			i = e.find((e) => e.id === t);
		}), !i || function(e) {
			var t;
			return Zt(e) && !!((t = e.conditions) != null && (t = t.events) != null && t.repeatedActivation) || e.schedule === "always";
		}(i) ? e === Xc.SHOWN ? "consume" : "ignore" : e === Xc.SHOWN ? "persist" : e === Xc.DISMISSED || e === Xc.SENT ? "consume" : "ignore";
	}
	getSurveys() {
		return this.getActivatedIds();
	}
	getEventToSurveys() {
		return this.getEventToItemsMap();
	}
}, nf = "SDK is not enabled or survey functionality is not yet loaded", rf = "Disabled. Not loading surveys.", af = class {
	constructor(e) {
		this._configSource = e, this.name = "surveys", this._surveyEventReceiver = null, this._surveyManager = null, this._isInitializingSurveys = !1, this._surveyInitializationFailed = !1, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks = [], this._getSurveysInFlightPromise = null, this._lastSurveyRefreshFailedAt = null, this._disposed = !1, this._renderTimeouts = /* @__PURE__ */ new Set(), this.onRemoteConfig = (e) => {
			if (this._disposed || this._config.disableSurveys) return;
			if (!e.ok) return this._surveyInitializationFailed = !0, this._notifyActiveMatchingSurveyCallbacks({
				isLoaded: !1,
				error: "Remote config unavailable. Not loading surveys."
			}), Q.warn("Remote config unavailable. Not loading surveys.");
			let t = e.config.surveys;
			if (z(t)) return Q.warn("Flags not loaded yet. Not loading surveys.");
			this._isSurveysEnabled = V(t) ? t : t.length > 0, Q.info(`flags response received, isSurveysEnabled: ${this._isSurveysEnabled}`), this.loadIfEnabled();
		}, this._notifyActiveMatchingSurveyCallbacks = (e) => {
			this._activeMatchingSurveyCallbacks.slice().forEach((t) => this._notifyActiveMatchingSurveyCallback(t, e));
		};
	}
	setup(e) {
		if (!this._disposed) return this._initializingClient = e, Nd(e.kv.initialize(), () => {
			if (this._initializingClient !== e || this._disposed) return;
			this._initializingClient = void 0, this._client = e;
			let t = e.onRemoteConfig(this.onRemoteConfig);
			this._disposed ? t.dispose() : (this._remoteConfigSubscription = t, this.loadIfEnabled());
		});
	}
	dispose() {
		var e, t, n, r, i;
		this._disposed || (this._disposed = !0, this._initializingClient = void 0, this._client = void 0, (e = this._remoteConfigSubscription) == null || e.dispose(), this._remoteConfigSubscription = void 0, (t = this._surveyEventReceiver) == null || t.dispose(), this._surveyEventReceiver = null, (n = this._surveyManager) == null || (r = n.dispose) == null || r.call(n), this._surveyManager = null, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks.forEach((e) => {
			e.active = !1;
		}), this._activeMatchingSurveyCallbacks = [], (i = this._activeMatchingSurveyConditionsUnsubscribe) == null || i.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0, this._getSurveysInFlightPromise = null, this._renderTimeouts.forEach((e) => clearTimeout(e)), this._renderTimeouts.clear());
	}
	get _config() {
		return this._configSource.get();
	}
	getRenderContext() {
		if (!this._client) return;
		let e = this;
		return {
			client: this._client,
			get config() {
				return e._config;
			},
			surveys: e
		};
	}
	initialize() {
		this.loadIfEnabled();
	}
	reset() {
		var e, t;
		(e = this._surveyManager) == null || (t = e.clearInMemoryInProgressSurveyState) == null || t.call(e);
		try {
			var n;
			(n = this._surveyEventReceiver) == null || n.reset(), localStorage.removeItem("lastSeenSurveyDate");
			let e = [];
			for (let t = 0; t < localStorage.length; t++) {
				let n = localStorage.key(t);
				(n != null && n.startsWith("seenSurvey_") || n != null && n.startsWith("inProgressSurvey_")) && e.push(n);
			}
			e.forEach((e) => localStorage.removeItem(e));
		} catch {}
		this._notifyActiveMatchingSurveyCallbacks();
	}
	loadIfEnabled() {
		if (this._disposed || !this._client) return;
		let e = this._config;
		if (this._surveyManager) return;
		if (this._isInitializingSurveys) return void Q.info("Already initializing surveys, skipping...");
		if (e.disableSurveys) return void Q.info(rf);
		if (e.cookielessMode && this._client.isOptedOut) return void Q.info("Not loading surveys in cookieless mode without consent.");
		let t = this._configSource.getExtensions();
		if (!t) return void this._handleSurveyLoadError("PostHog Extensions not found.");
		if (F(this._isSurveysEnabled) && !e.advancedEnableSurveys) return;
		let n = this._isSurveysEnabled || e.advancedEnableSurveys;
		this._isInitializingSurveys = !0, this._surveyInitializationFailed = !1;
		try {
			let e = t.generateSurveys;
			if (e) return this._completeSurveyInitialization(e, n), void (this._isInitializingSurveys = !1);
			let r = t.loadExternalDependency;
			if (!r) return this._handleSurveyLoadError(Br), void (this._isInitializingSurveys = !1);
			r((e) => {
				try {
					if (this._disposed) return;
					let t = this._configSource.getExtensions();
					e || !t?.generateSurveys ? this._handleSurveyLoadError("Could not load surveys script", e) : this._completeSurveyInitialization(t.generateSurveys, n);
				} finally {
					this._isInitializingSurveys = !1;
				}
			});
		} catch (e) {
			throw this._isInitializingSurveys = !1, this._handleSurveyLoadError("Error initializing surveys", e), e;
		}
	}
	_completeSurveyInitialization(e, t) {
		if (this._disposed) return;
		this._surveyManager = e(t), this._surveyEventReceiver = this._createEventReceiver(this._client, this._notifyActiveMatchingSurveyCallbacks);
		let n = this._client?.kv.get(Rr);
		n && this._registerEventOrActionBasedSurveys(n), Q.info("Surveys loaded successfully"), this._startActiveMatchingSurveyConditions(), this._notifyActiveMatchingSurveyCallbacks(), this._notifySurveyCallbacks({ isLoaded: !0 });
	}
	_createEventReceiver(e, t) {
		return new tf(e, this, void 0, t);
	}
	_handleSurveyLoadError(e, t) {
		this._surveyInitializationFailed = !0, Q.error(e, t), this._notifyActiveMatchingSurveyCallbacks({
			isLoaded: !1,
			error: e
		}), this._notifySurveyCallbacks({
			isLoaded: !1,
			error: e
		});
	}
	onSurveysLoaded(e) {
		return this._surveyCallbacks.push(e), this._surveyManager && this._notifySurveyCallbacks({ isLoaded: !0 }), () => {
			this._surveyCallbacks = this._surveyCallbacks.filter((t) => t !== e);
		};
	}
	getSurveys(e, t = !1) {
		if (this._disposed) return;
		let n = this._client;
		if (!n) return e([], {
			isLoaded: !1,
			error: nf
		});
		if (this._config.disableSurveys) return Q.info(rf), e([]);
		let r = n.kv.get(Rr);
		if (r && !t) return e(r, { isLoaded: !0 }), void (this._shouldBackgroundRefreshSurveys() && this.getSurveys(() => {}, !0));
		if (this._getSurveysInFlightPromise) return void this._getSurveysInFlightPromise.then(({ surveys: t, context: n }) => {
			this._disposed || e(t, n);
		}).catch((e) => Q.error("Error in survey callback", e));
		let i = n.sendRequest("/api/surveys/", {
			method: "GET",
			query: { token: n.projectToken },
			sentAt: "query",
			timeoutMs: this._config.requestTimeoutMs
		}).then((e) => {
			try {
				return this._handleSurveyResponse(n, e);
			} catch (e) {
				return Q.error("Error processing surveys response", e), this._handleSurveyResponse(n, {
					statusCode: 0,
					error: e
				});
			}
		}, (e) => this._handleSurveyResponse(n, {
			statusCode: 0,
			error: e
		}));
		this._getSurveysInFlightPromise = i;
		let a = () => {
			this._getSurveysInFlightPromise === i && (this._getSurveysInFlightPromise = null);
		};
		i.then((t) => {
			a(), this._disposed || (this._notifyActiveMatchingSurveyCallbacks(t.context), e(t.surveys, t.context));
		}, a).catch((e) => Q.error("Error in survey callback", e));
	}
	_handleSurveyResponse(e, t) {
		if (this._disposed) return {
			surveys: [],
			context: {
				isLoaded: !1,
				error: nf
			}
		};
		let n = t.statusCode;
		if (n !== 200 || !t.json) {
			let e = `Surveys API could not be loaded, status: ${n}`;
			return n === 0 ? t.error || Q.warn(e) : Q.error(e), this._lastSurveyRefreshFailedAt = Date.now(), {
				surveys: [],
				context: {
					isLoaded: !1,
					error: e
				}
			};
		}
		this._lastSurveyRefreshFailedAt = null;
		let r = t.json.surveys || [];
		return e.kv.set({
			[Rr]: r,
			[zr]: Date.now()
		}), this._registerEventOrActionBasedSurveys(r), {
			surveys: r,
			context: { isLoaded: !0 }
		};
	}
	_registerEventOrActionBasedSurveys(e) {
		let t = e.filter((e) => function(e) {
			return !(!e.start_date || e.end_date);
		}(e) && (Zt(e) || function(e) {
			var t;
			return !!((t = e.conditions) != null && (t = t.actions) != null && (t = t.values) != null && t.length);
		}(e)));
		this._registerSurveyTriggers(t);
	}
	_registerSurveyTriggers(e) {
		var t;
		(t = this._surveyEventReceiver) == null || t.replace(e);
	}
	_shouldBackgroundRefreshSurveys() {
		return this._isSurveyCacheStale() && !this._getSurveysInFlightPromise && !this._isSurveyRefreshBackingOff();
	}
	_isSurveyCacheStale() {
		let e = this._client?.kv.get(zr);
		return B(e) && Date.now() - e > 3e5;
	}
	_isSurveyRefreshBackingOff() {
		return B(this._lastSurveyRefreshFailedAt) && 3e5 > Date.now() - this._lastSurveyRefreshFailedAt;
	}
	markSurveyAsSeen(e, t) {
		Tu({
			id: e,
			current_iteration: t?.iteration ?? null
		});
		try {
			localStorage.setItem("lastSeenSurveyDate", (/* @__PURE__ */ new Date()).toISOString());
		} catch {}
		this._notifyActiveMatchingSurveyCallbacks();
	}
	_notifySurveyCallbacks(e) {
		for (let t of this._surveyCallbacks) {
			if (this._disposed) return;
			try {
				e.isLoaded ? this.getSurveys(t) : t([], e);
			} catch (e) {
				Q.error("Error in survey callback", e);
			}
		}
	}
	getActiveMatchingSurveys(e, t = !1) {
		if (!z(this._surveyManager)) return this._surveyManager.getActiveMatchingSurveys(e, t);
		Q.warn("init was not called");
	}
	onActiveMatchingSurveysChanged(e) {
		if (this._disposed) return () => {};
		let t = {
			callback: e,
			active: !0,
			revision: 0
		};
		this._activeMatchingSurveyCallbacks.push(t), this._startActiveMatchingSurveyConditions();
		let n = this._client?.kv.get(Rr);
		return this._config.disableSurveys || !this._surveyManager && this._surveyInitializationFailed && !this._isInitializingSurveys || !n && !z(this._lastSurveyRefreshFailedAt) && !this._getSurveysInFlightPromise ? this._notifyActiveMatchingSurveyCallback(t, { isLoaded: !1 }) : this._surveyManager && this._notifyActiveMatchingSurveyCallback(t), () => {
			var e;
			t.active = !1, this._activeMatchingSurveyCallbacks = this._activeMatchingSurveyCallbacks.filter((e) => e !== t), this._activeMatchingSurveyCallbacks.length === 0 && ((e = this._activeMatchingSurveyConditionsUnsubscribe) == null || e.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0);
		};
	}
	_startActiveMatchingSurveyConditions() {
		var e;
		this._surveyManager && this._activeMatchingSurveyCallbacks.length > 0 && (this._activeMatchingSurveyConditionsUnsubscribe ??= (e = this._configSource).onMatchingConditionsChanged?.call(e, this._notifyActiveMatchingSurveyCallbacks));
	}
	_notifyActiveMatchingSurveyCallback(e, t) {
		if (this._disposed || !e.active) return;
		let n = ++e.revision, r = (r) => {
			if (!this._disposed && e.active && n === e.revision) try {
				let n = t ?? { isLoaded: !0 }, i = JSON.stringify([r, n]);
				if (i === e.lastResult) return;
				e.lastResult = i, e.callback(r, n);
			} catch (e) {
				Q.error("Error in active matching surveys callback", e);
			}
		};
		try {
			t && !t.isLoaded ? r([]) : this.getActiveMatchingSurveys(r);
		} catch (e) {
			Q.error("Error in active matching surveys callback", e);
		}
	}
	_getSurveyById(e) {
		let t = null;
		return this.getSurveys((n) => {
			t = n.find((t) => t.id === e) ?? null;
		}), t;
	}
	_checkSurveyEligibility(e) {
		if (z(this._surveyManager)) return {
			eligible: !1,
			reason: nf
		};
		let t = typeof e == "string" ? this._getSurveyById(e) : e;
		return t ? this._surveyManager.checkSurveyEligibility(t) : {
			eligible: !1,
			reason: "Survey not found"
		};
	}
	_checkSurveyRenderability(e) {
		if (!this._client?.canCapture) return {
			eligible: !1,
			reason: "PostHog is not capturing, so a survey response cannot be recorded"
		};
		if (z(this._surveyManager)) return {
			eligible: !1,
			reason: nf
		};
		let t = typeof e == "string" ? this._getSurveyById(e) : e;
		return t ? this._surveyManager.checkSurveyRenderability(t) : {
			eligible: !1,
			reason: "Survey not found"
		};
	}
	canRenderSurvey(e) {
		if (z(this._surveyManager)) return Q.warn("init was not called"), {
			visible: !1,
			disabledReason: nf
		};
		let t = this._checkSurveyRenderability(e);
		return {
			visible: t.eligible,
			disabledReason: t.reason
		};
	}
	canRenderSurveyAsync(e, t) {
		return z(this._surveyManager) ? (Q.warn("init was not called"), Promise.resolve({
			visible: !1,
			disabledReason: nf
		})) : new Promise((n) => {
			this.getSurveys((t) => {
				let r = t.find((t) => t.id === e) ?? null;
				if (r) {
					let e = this._checkSurveyRenderability(r);
					n({
						visible: e.eligible,
						disabledReason: e.reason
					});
				} else n({
					visible: !1,
					disabledReason: "Survey not found"
				});
			}, t);
		});
	}
	renderSurvey(e, t, n) {
		if (!this._client?.canCapture) return;
		if (z(this._surveyManager)) return void Q.warn("init was not called");
		let r = typeof e == "string" ? this._getSurveyById(e) : e;
		if (!r?.id) return void Q.warn("Survey not found");
		if (!Eu.includes(r.type)) return void Q.warn(`Surveys of type ${r.type} cannot be rendered in the app`);
		let i = (typeof document > "u" ? void 0 : document)?.querySelector(t);
		if (i) {
			if (r.appearance?.surveyPopupDelaySeconds) {
				Q.info(`Rendering survey ${r.id} with delay of ${r.appearance.surveyPopupDelaySeconds} seconds`);
				let e = setTimeout(() => {
					var t, a;
					this._renderTimeouts.delete(e), !this._disposed && (t = this._client) != null && t.canCapture && (Q.info(`Rendering survey ${r.id} with delay of ${r.appearance?.surveyPopupDelaySeconds} seconds`), (a = this._surveyManager) == null || a.renderSurvey(r, i, n), Q.info(`Survey ${r.id} rendered`));
				}, 1e3 * r.appearance.surveyPopupDelaySeconds);
				this._renderTimeouts.add(e);
				return;
			}
			this._surveyManager.renderSurvey(r, i, n);
		} else Q.warn("Survey element not found");
	}
	displaySurvey(e, t) {
		var n;
		if (!this._client?.canCapture) return;
		if (z(this._surveyManager)) return void Q.warn("init was not called");
		let r = this._getSurveyById(e);
		if (!r) return void Q.warn("Survey not found");
		let i = r;
		if ((n = r.appearance) != null && n.surveyPopupDelaySeconds && t.ignoreDelay && (i = U(U({}, r), {}, { appearance: U(U({}, r.appearance), {}, { surveyPopupDelaySeconds: 0 }) })), t.displayType !== Qc.Popover && t.initialResponses && Q.warn("initialResponses is only supported for popover surveys. prefill will not be applied."), !1 === t.ignoreConditions) {
			let e = this._checkSurveyEligibility(r);
			if (!e.eligible) return void Q.warn("Survey is not eligible to be displayed: ", e.reason);
		}
		t.displayType === Qc.Inline ? this.renderSurvey(i, t.selector, t.properties) : this._surveyManager.handlePopoverSurvey(i, t);
	}
	cancelPendingSurvey(e) {
		z(this._surveyManager) ? Q.warn("init was not called") : this._surveyManager.cancelSurvey(e);
	}
	handlePageUnload() {
		var e, t;
		(e = this._surveyManager) == null || (t = e.handlePageUnload) == null || t.call(e);
	}
}, of = class {
	constructor(e) {
		this._instance = e;
	}
	get() {
		var e, t;
		let n = this._instance?.config;
		return {
			disableSurveys: !!n?.disable_surveys,
			cookielessMode: !!n?.cookieless_mode,
			advancedEnableSurveys: !!n?.advanced_enable_surveys,
			requestTimeoutMs: n?.surveys_request_timeout_ms ?? 1e4,
			prefillFromUrl: !!(n != null && (e = n.surveys) != null && e.prefillFromUrl),
			automaticDisplay: !n?.disable_surveys_automatic_display,
			featureFlagEvaluation: !n?.advanced_disable_feature_flags,
			overrideLanguage: n?.override_display_language,
			prepareStylesheet: n?.prepare_external_dependency_stylesheet,
			get_current_url: n?.get_current_url,
			uiHost: (t = this._instance) == null || (t = t.requestRouter) == null ? void 0 : t.endpointFor("ui", "")
		};
	}
	getExtensions() {
		let e = p?.__PosthogExtensions__;
		if (!e || !this._instance) return;
		let t = this._instance, { generateSurveys: n } = e, r = m(t);
		return {
			generateSurveys: n ? (e) => n(t, e) : void 0,
			loadExternalDependency: r ? (e) => r(t, "surveys", e) : void 0
		};
	}
	onMatchingConditionsChanged(e) {
		let t = this._instance?._addCaptureHook((t) => {
			t !== "$pageview" && t !== Xc.SHOWN && t !== Xc.DISMISSED && t !== Xc.SENT || e();
		}), r = () => e();
		q(n, "PHSurveyShown", r);
		let i = !1, a = this._instance?.onFeatureFlags(() => {
			i && e();
		});
		return i = !0, () => {
			i = !1, t?.(), a?.(), n?.removeEventListener("PHSurveyShown", r);
		};
	}
}, sf = (e) => {
	try {
		return JSON.parse(e());
	} catch {
		return null;
	}
}, cf = (e, t, n, r) => {
	let i = r.ph_load_toolbar || r.ph_load_editor;
	typeof i == "function" ? i(e, t) : n.warn("No toolbar load function found");
}, lf = (e, t, r, i, o) => {
	let s = n;
	if (!s || a?.getElementById("__POSTHOG_TOOLBAR__")) return !1;
	s.localStorage.setItem("_postHogToolbarParams", JSON.stringify(U(U({}, e), {}, { source: void 0 })));
	let c = s.ph_toolbar_state ?? 0;
	if (c === 2) cf(e, t, r, s);
	else if (c === 0) {
		s.ph_toolbar_state = 1, i((n) => {
			if (n) return r.error("Failed to load the toolbar", n), void (s.ph_toolbar_state = 0);
			s.ph_toolbar_state = 2, cf(e, t, r, s);
		});
		let n = a?.body;
		o(() => {
			(s.ph_toolbar_state !== 1 || n && n !== a?.body) && (n = a?.body, s.ph_toolbar_state = 0, lf(e, t, r, i, () => {}));
		});
	}
	return !0;
}, uf = n?.location ? yc(n.location.hash, "__posthog") || yc(location.hash, "state") : null, df = yo("[Toolbar]"), ff = yo("[FeatureFlags]"), pf = yo("[FeatureFlags]", { debugEnabled: !0 }), mf = "\" failed. Feature flags didn't load in time.", hf = [502, 504], gf = [
	"click",
	"keydown",
	"wheel",
	"touchstart",
	"pointerdown"
], _f = "connection_error", vf = (e, t) => {
	let n = Object.keys(t || {}).filter((e) => {
		var n;
		return t == null || (n = t[e]) == null ? void 0 : n.failed;
	});
	if (!n.length) return e || {};
	let r = U({}, e);
	return n.forEach((e) => delete r[e]), r;
}, yf = (e, t) => {
	let n = U({}, e);
	return t.forEach((e) => {
		var t;
		(t = n[e]) != null && t.failed && delete n[e];
	}), n;
}, bf = (e, t) => !!t?.partialResponse || !!e.errorsWhileComputingFlags, xf = (e) => {
	let t = {};
	for (let n = 0; e.length > n; n++) t[e[n]] = !0;
	return t;
}, Sf = (e) => {
	let t = {};
	for (let [n, r] of xo(e || {})) r && (t[n] = r);
	return t;
}, Cf = { version: 2 }, wf = (e, t) => e.distinctId === t.distinctId && e.sessionId === t.sessionId && ((e, t) => {
	let n = Object.keys(e);
	return n.length === Object.keys(t).length && n.every((n) => e[n] === t[n]);
})(e.groups, t.groups), Tf = class {
	constructor(e) {
		this.name = "featureFlags", this._override_warning = !1, this.featureFlagEventHandlers = [], this._logger = ff, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._reloadingHandlers = [], this._pendingReloads = /* @__PURE__ */ new Set(), this._activeReloads = /* @__PURE__ */ new Set(), this._hasLoadedFlags = !1, this._requestInFlight = !1, this._requestGeneration = 0, this._reloadingDisabled = !1, this._additionalReloadRequested = !1, this._firingFeatureFlagsCallbacks = !1, this._flagCallsPendingCapture = /* @__PURE__ */ new Map(), this._sendingFlagCallsPendingCapture = !1, this._flagsLoadedFromRemote = !1, this._staleCacheRefreshTriggered = !1, this._consecutiveStatusZeroFailures = 0, this._hadUserInteraction = !1, this._loggedResponseWithoutTypedValues = !1, this._flagEventCaptures = /* @__PURE__ */ new WeakMap(), this._flagEventCaptureThrows = /* @__PURE__ */ new Map(), this._onOnline = () => {
			let e = this._hasStatusZeroCircuitBreakerTripped();
			this._consecutiveStatusZeroFailures = 0, e && this.reloadFeatureFlags();
		}, this._refreshIfDue = () => {
			let e = this._refreshIntervalMs, t = this._dueRefreshIntervalMs ?? e;
			F(e) || F(t) || this._config.remoteRequestsDisabled || !this._document || this._document.visibilityState === "hidden" || Date.now() - (this._lastRefreshAt ?? 0) < t || (this._dueRefreshIntervalMs = this._hadUserInteraction || !this._config.idleRefreshBackoff ? e : Math.min(2 * t, 36e5), this._hadUserInteraction = !1, this.reloadFeatureFlags(), this._scheduleNextRefresh());
		}, this._onUserInteraction = () => {
			this._hadUserInteraction && this._dueRefreshIntervalMs === this._refreshIntervalMs || this._resumeConfiguredInterval();
		}, this._onVisibilityChange = () => {
			this._document?.visibilityState === "visible" && this._resumeConfiguredInterval();
		}, this._configSource = e;
	}
	get _responseFormat() {
		return Cf;
	}
	get _crossTabPersistence() {}
	_onConfigUpdated() {
		this._rearmStaleRefreshIfFresh(), this._client && this._syncAutomaticRefresh();
	}
	setup(e) {
		try {
			this._window = typeof window > "u" ? void 0 : window, this._document = typeof document > "u" ? void 0 : document;
		} catch {
			this._window = void 0, this._document = void 0;
		}
		return this._initializingClient = e, this._logger = e.logger.createLogger("[FeatureFlags]"), Nd(e.kv.initialize(), () => {
			this._initializingClient === e && (this._initializingClient = void 0, this._client = e, this._finishSetup(e));
		});
	}
	_finishSetup(e) {
		if (this._client === e) return this._window && q(this._window, "online", this._onOnline), this._syncAutomaticRefresh(), this._dynamicProperties = e.registerDynamicEventProperties(() => this._isCacheStale() ? this._baseEventProperties : this._eventPropertiesWithFlagValues), this._crossTabPersistenceUnsubscribe = this._crossTabPersistence?.onCrossTabFeatureFlagChange(() => {
			this._clearBootstrapState(), this._rearmStaleRefreshIfFresh(), this._rebuildEventProperties(), this._fireFeatureFlagsCallbacks();
		}), this._rebuildEventProperties(), this.initialize();
	}
	_resumeConfiguredInterval() {
		this._hadUserInteraction = !0, this._dueRefreshIntervalMs = this._refreshIntervalMs, this._refreshIfDue();
	}
	_syncAutomaticRefresh() {
		var e;
		let t = this._config.refreshIntervalMs, n = !this._config.remoteRequestsDisabled && this._document && !F(t) && t > 0 ? t : void 0;
		this._config.idleRefreshBackoff || (this._dueRefreshIntervalMs = n), n !== this._refreshIntervalMs && (this._stopAutomaticRefresh(), F(n) || (this._refreshIntervalMs = n, this._dueRefreshIntervalMs = n, this._scheduleNextRefresh(), (e = this._document) != null && e.addEventListener && (q(this._document, ee, this._onVisibilityChange), bo(gf, (e) => {
			q(this._document, e, this._onUserInteraction, { capture: !0 });
		}))));
	}
	_scheduleNextRefresh() {
		F(this._refreshIntervalMs) || (F(this._refreshInterval) || clearInterval(this._refreshInterval), this._lastRefreshAt = Date.now(), this._refreshInterval = setInterval(this._refreshIfDue, this._refreshIntervalMs));
	}
	_stopAutomaticRefresh() {
		var e, t;
		F(this._refreshInterval) || (clearInterval(this._refreshInterval), this._refreshInterval = void 0, (e = this._document) == null || (t = e.removeEventListener) == null || t.call(e, "visibilitychange", this._onVisibilityChange), bo(gf, (e) => {
			var t, n;
			(t = this._document) == null || (n = t.removeEventListener) == null || n.call(t, e, this._onUserInteraction, { capture: !0 });
		})), this._refreshIntervalMs = void 0, this._dueRefreshIntervalMs = void 0, this._hadUserInteraction = !1, this._lastRefreshAt = void 0;
	}
	destroy() {
		this._dispose();
	}
	dispose() {
		this._dispose();
	}
	_dispose() {
		var e, t, n;
		this._stopAutomaticRefresh(), this._requestGeneration++, this._additionalReloadRequested = !1, this._initializingClient = void 0, this._settleReloads(this._pendingReloads, "cancelled"), this._settleReloads(this._activeReloads, "cancelled"), this._client &&= (this._clearDebouncer(), (e = this._dynamicProperties) == null || e.dispose(), this._dynamicProperties = void 0, (t = this._crossTabPersistenceUnsubscribe) == null || t.call(this), this._crossTabPersistenceUnsubscribe = void 0, this._reloadingHandlers = [], (n = this._window) == null || n.removeEventListener("online", this._onOnline), void 0);
	}
	get _config() {
		return this._configSource.get();
	}
	_prop(e) {
		return this._bootstrapState && e in this._bootstrapState ? this._bootstrapState[e] : this._client?.kv.get(e);
	}
	_clearBootstrapState() {
		return !!this._bootstrapState && (this._bootstrapState = void 0, !0);
	}
	_fallBackToPersistedFlags() {
		return !F(this._client?.kv.get("$enabled_feature_flags")) && this._clearBootstrapState();
	}
	_set(e) {
		this._persist(() => this._client?.kv.set(e));
	}
	_markCrossTabFeatureFlagSnapshot(e, t, n) {
		if (!this._crossTabPersistence || !e.$enabled_feature_flags) return;
		let r = this._prop("$enabled_feature_flags") || {}, i = e.$enabled_feature_flags || {}, a = t.flags || t.featureFlags, o = t.flags ? Object.entries(t.flags).filter(([, e]) => !e?.failed).map(([e]) => e) : [], s = !!t.errorsWhileComputingFlags && !!t.flags, c = s || n && t.flags ? o : n && !M(a) ? Object.keys(a || {}) : Array.from(/* @__PURE__ */ new Set([...Object.keys(r), ...Object.keys(i)])), l = this._prop("$feature_flag_payloads") || {}, u = e.$feature_flag_payloads || {}, d = s || n ? c : Array.from(/* @__PURE__ */ new Set([...Object.keys(l), ...Object.keys(u)])), f = !s && !n, p = !!f || c, m = !!f || d, h = {
			[g]: p,
			[S]: p,
			[D]: m
		};
		e.$feature_flag_details && (h[_] = p);
		for (let t of [
			b,
			y,
			x
		]) F(e[t]) || (h[t] = !0);
		this._crossTabPersistence.markCrossTabFeatureFlagChanges(h);
	}
	_remove(e) {
		this._persist(() => this._client?.kv.remove(e));
	}
	_persist(e) {
		try {
			e();
		} catch (e) {
			this._logger.error("Failed to update feature flag persistence", e);
		}
	}
	_rebuildEventProperties() {
		let e = {}, t = this._prop(_);
		for (let t of [b, O]) {
			let n = this._prop(t);
			F(n) || (e[t] = n);
		}
		let n = this._prop(g);
		n && (e[g] = n.filter((e) => {
			var n;
			return !(t != null && (n = t[e]) != null && n.failed);
		}));
		let r = this._prop(D);
		r && (e[D] = vf(r, t)), this._baseEventProperties = e;
		let i = U({}, e), a = vf(this._prop(S), t);
		if (a) for (let [e, t] of Object.entries(a)) i[`$feature/${e}`] = t;
		this._eventPropertiesWithFlagValues = i;
	}
	_isCacheStale() {
		let e = this._config.cacheTtlMs;
		if (!e || 0 >= e) return !1;
		let t = this._prop(y);
		return typeof t != "number" || Date.now() - t > e;
	}
	_rearmStaleRefreshIfFresh() {
		this._isCacheStale() || (this._staleCacheRefreshTriggered = !1);
	}
	_checkAndTriggerStaleRefresh() {
		return this._isCacheStale() ? (this._staleCacheRefreshTriggered || this._requestInFlight || this._firingFeatureFlagsCallbacks || (this._staleCacheRefreshTriggered = !0, this._logger.warn("Feature flag cache is stale, triggering refresh..."), this.reloadFeatureFlags()), !0) : (this._staleCacheRefreshTriggered = !1, !1);
	}
	_getValidEvaluationEnvironments() {
		let e = this._config.evaluationContexts;
		return e?.length ? e.filter((e) => {
			let t = e && typeof e == "string" && e.trim().length > 0;
			return t || this._logger.error("Invalid evaluation context found:", e, "Expected non-empty string"), t;
		}) : [];
	}
	_getValidFlagKeys() {
		let e = this._config.flagKeys;
		if (!F(e)) return e.filter((e) => {
			let t = e && typeof e == "string" && e.trim().length > 0;
			return t || this._logger.error("Invalid flag key found:", e, "Expected non-empty string"), t;
		});
	}
	initialize() {
		let e = this._config, t = e.bootstrap?.featureFlags ?? {};
		if (Object.keys(t).length) {
			let n = e.bootstrap?.featureFlagPayloads ?? {}, r = Object.keys(t).filter((e) => !F(t[e])).reduce((e, n) => (e[n] = t[n], e), {}), i = Object.keys(n).filter((e) => r[e]).reduce((t, r) => (t[r] = e.encodeBootstrapPayloads ? JSON.stringify(n[r]) : n[r], t), {});
			return this._receivedFeatureFlags({
				featureFlags: r,
				featureFlagPayloads: i
			}, void 0, { persist: !1 });
		}
	}
	updateFlags(e, t, n) {
		let r = n?.merge ? vf(this._prop(S), this._prop(_)) : {}, i = n?.merge ? vf(this._prop(D), this._prop(_)) : {}, a = U(U({}, r), e), o = U(U({}, i), t), s = {};
		for (let [e, t] of Object.entries(a)) s[e] = {
			key: e,
			enabled: Bi(t),
			variant: Vi(t),
			reason: void 0,
			metadata: F(o?.[e]) ? void 0 : {
				id: 0,
				version: void 0,
				description: void 0,
				payload: o[e]
			}
		};
		this._receivedFeatureFlags({ flags: s });
	}
	get hasLoadedFlags() {
		return this._hasLoadedFlags;
	}
	getFlags() {
		return Object.keys(this.getFlagVariants());
	}
	getFlagsWithDetails() {
		let e = this._flagsWithDetails(), t = this._responseFormat.publicDetail;
		return t ? Object.fromEntries(Object.entries(e).map(([e, n]) => [e, t(n)])) : e;
	}
	_flagsWithDetails() {
		let e = this._prop(_), t = this._prop(O), n = this._prop(k);
		if (!n && !t) return e || {};
		let r = K({}, e || {}), i = [.../* @__PURE__ */ new Set([...Object.keys(n || {}), ...Object.keys(t || {})])];
		for (let e of i) {
			var a, o;
			let i = r[e], s = t?.[e], c = F(s) ? (a = i?.enabled) != null && a : !!s, l = F(s) ? i?.variant : typeof s == "string" ? s : void 0, u = n?.[e], d = U(U({}, i), {}, {
				enabled: c,
				variant: c ? l ?? i?.variant : void 0
			});
			c !== i?.enabled && (d.original_enabled = i?.enabled), l !== i?.variant && (d.original_variant = i?.variant), u && (d.metadata = U(U({}, i?.metadata), {}, {
				payload: u,
				original_payload: i == null || (o = i.metadata) == null ? void 0 : o.payload
			})), r[e] = d;
		}
		return this._override_warning ||= (this._logger.warn(" Overriding feature flag details!", {
			flagDetails: e,
			overriddenPayloads: n,
			finalDetails: r
		}), !0), r;
	}
	getAllFeatureFlags() {
		let e = this.getFlagVariants(), t = this.getFlagPayloads();
		return Object.keys(e).map((n) => {
			let r = e[n];
			return {
				key: n,
				enabled: Bi(r),
				variant: Vi(r),
				payload: zi(t[n])
			};
		});
	}
	getFlagVariants() {
		let e = vf(this._prop(S), this._prop(_)), t = this._prop(O);
		if (!t) return e || {};
		let n = K({}, e || {}), r = Object.keys(t);
		for (let e = 0; r.length > e; e++) n[r[e]] = t[r[e]];
		return this._override_warning ||= (this._logger.warn(" Overriding feature flags!", {
			enabledFlags: e,
			overriddenFlags: t,
			finalFlags: n
		}), !0), n;
	}
	getFlagPayloads() {
		let e = vf(this._prop(D), this._prop(_)), t = this._prop(k);
		if (!t) return e || {};
		let n = K({}, e || {}), r = Object.keys(t);
		for (let e = 0; r.length > e; e++) n[r[e]] = t[r[e]];
		return this._override_warning ||= (this._logger.warn(" Overriding feature flag payloads!", {
			flagPayloads: e,
			overriddenPayloads: t,
			finalPayloads: n
		}), !0), n;
	}
	reloadFeatureFlags() {
		this._reloadingDisabled || this._config.featureFlagsDisabled || this._hasStatusZeroCircuitBreakerTripped() || (this._firingFeatureFlagsCallbacks && this._logger.warn("reloadFeatureFlags() was called inside an onFeatureFlags callback. This callback also runs when flags change in other tabs, so this can cause a request loop."), this._requestInFlight && (this._additionalReloadRequested = !0), this._reloadDebouncer || (this._reloadDebouncer = setTimeout(() => {
			this._callFlagsEndpoint();
		}, 5), this._reloadingHandlers.slice().forEach((e) => {
			try {
				e();
			} catch (e) {
				this._logger.error("Error while running feature flags reloading callback", e);
			}
		})));
	}
	reloadFeatureFlagsAsync() {
		return !this._client || this._reloadingDisabled || this._config.featureFlagsDisabled || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped() ? Promise.resolve({ status: "skipped" }) : new Promise((e) => {
			this._pendingReloads.add(e), this.reloadFeatureFlags();
		});
	}
	_settleReloads(e, t) {
		e.forEach((e) => e({ status: t })), e.clear();
	}
	_clearDebouncer() {
		clearTimeout(this._reloadDebouncer), this._reloadDebouncer = void 0;
	}
	onReloading(e) {
		return this._reloadingHandlers.push(e), () => {
			this._reloadingHandlers = this._reloadingHandlers.filter((t) => t !== e);
		};
	}
	ensureFlagsLoaded() {
		this._hasLoadedFlags || this._requestInFlight || this._reloadDebouncer || this.reloadFeatureFlags();
	}
	setAnonymousDistinctId(e) {
		this.$anon_distinct_id = e;
	}
	setReloadingPaused(e) {
		this._reloadingDisabled = e;
	}
	resetFlagCallReported() {
		this._remove(T), this._flagCallsPendingCapture = /* @__PURE__ */ new Map(), this._flagEventCaptureThrows = /* @__PURE__ */ new Map();
	}
	sendFlagCallsPendingCapture() {
		if (this._flagCallsPendingCapture.size !== 0 && !this._sendingFlagCallsPendingCapture && this._client?.canCapture && !this._client.isRateLimited) {
			this._sendingFlagCallsPendingCapture = !0;
			try {
				let e = this.getFlagVariants();
				for (let t of Array.from(this._flagCallsPendingCapture.keys())) {
					let n = this._flagCallsPendingCapture.get(t);
					if (!n) continue;
					let r = this._configVersion2FlagEvents(t, e[t])?.calledKey;
					if (n.value !== String(e[t]) || n.calledKey && n.calledKey !== r || !wf(n.context, this._flagCallContext())) this._flagCallsPendingCapture.delete(t);
					else if (this.getFeatureFlagResult(t), this._flagCallsPendingCapture.has(t)) break;
				}
			} finally {
				this._sendingFlagCallsPendingCapture = !1;
			}
		}
	}
	_callFlagsEndpoint(e) {
		this._clearDebouncer();
		let t = this._client;
		if (!t || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped()) return void this._settleReloads(this._pendingReloads, "skipped");
		if (this._requestInFlight) return void (this._additionalReloadRequested = !0);
		let n = {
			token: t.projectToken,
			distinct_id: t.distinctId,
			groups: t.groups,
			$anon_distinct_id: this.$anon_distinct_id,
			person_properties: U(U(U({}, t.initialPersonProperties), this._prop("$stored_person_properties") || {}), {}, {
				$lib: t.library.name,
				$lib_version: t.library.version
			}),
			group_properties: this._prop(C),
			timezone: sc()
		};
		F(t.deviceId) || (n.$device_id = t.deviceId), (e != null && e.disableFlags || this._config.featureFlagsDisabled) && (n.disable_flags = !0);
		let r = this._getValidEvaluationEnvironments();
		r.length && (n.evaluation_contexts = r);
		let i = this._getValidFlagKeys();
		F(i) || (n.flag_keys = i);
		let a = this._config.onlyEvaluateSurveyFeatureFlags, o = `/flags/?v=${this._responseFormat.version}${a ? "&only_evaluate_survey_feature_flags=true" : ""}`, s = this._requestGeneration, c = this._pendingReloads;
		this._pendingReloads = /* @__PURE__ */ new Set(), this._activeReloads = c, this._requestInFlight = !0;
		let l = () => {
			this._additionalReloadRequested && (this._additionalReloadRequested = !1, this._callFlagsEndpoint());
		}, u = (e) => {
			let t = this._readFlagsResponse(e.json), r = e.statusCode !== 200;
			if (this._requestInFlight = !1, s !== this._requestGeneration) return void l();
			if (this._trackStatusZeroReachability(e.statusCode), r || this._additionalReloadRequested || (this.$anon_distinct_id = void 0), n.disable_flags && !this._additionalReloadRequested) return void this._settleReloads(c, "skipped");
			this._flagsLoadedFromRemote = !r;
			let i = [];
			e.error ? i.push(e.error instanceof Error && e.error.name === "AbortError" ? "timeout" : e.error instanceof Error ? _f : "unknown_error") : e.statusCode !== 200 && i.push(`api_error_${e.statusCode}`), t.errorsWhileComputingFlags && i.push("errors_while_computing_flags");
			let o = !!t.quotaLimited?.includes("feature_flags");
			o && i.push("quota_limited"), this._set({ [v]: i }), o ? this._logger.warn("You have hit your feature flags quota limit, and will not be able to load feature flags until the quota is reset.  Please visit https://posthog.com/docs/billing/limits-alerts to learn more.") : n.disable_flags || this._receivedFeatureFlags(t, r, { partialResponse: a }), this._settleReloads(c, n.disable_flags ? "skipped" : i.length || !t.flags && !t.featureFlags ? "error" : "loaded"), l();
		}, d = (e) => {
			this._requestInFlight = !1, s === this._requestGeneration && (this._set({ [v]: [_f] }), this._logger.error("Feature flag request failed", e), this._fallBackToPersistedFlags() && this._fireFeatureFlagsCallbacks(!0), this._settleReloads(c, "error")), l();
		}, f = this._config.requestMaxRetries ?? 1, p = () => f > 0 && s === this._requestGeneration, m = () => {
			if (s !== this._requestGeneration || !this._client || this._config.remoteRequestsDisabled) return this._requestInFlight = !1, this._settleReloads(c, "skipped"), void l();
			try {
				t.sendRequest(o, {
					target: "flags",
					method: "POST",
					body: n,
					compression: this._config.compression,
					sentAt: "body",
					timeoutMs: this._config.requestTimeoutMs
				}).then((e) => {
					if (((e) => hf.includes(e.statusCode) || ((e) => e.statusCode === 0 && e.error instanceof Error && e.error.name === "AbortError")(e))(e) && p()) return f--, void setTimeout(m, 500);
					u(e);
				}).catch(d);
			} catch (e) {
				d(e);
			}
		};
		m();
	}
	_readFlagsResponse(e) {
		let t = e ?? {}, n = this._responseFormat.read;
		if (!n) return t;
		let { body: r, withoutTypedValues: i } = n(t);
		return i && !this._loggedResponseWithoutTypedValues && (this._loggedResponseWithoutTypedValues = !0, this._logger.info("The /flags response has no typed flag values. Its flags are read as before.")), r;
	}
	_hasStatusZeroCircuitBreakerTripped() {
		return hc(this._consecutiveStatusZeroFailures, 3);
	}
	_trackStatusZeroReachability(e) {
		this._consecutiveStatusZeroFailures = gc(e, this._consecutiveStatusZeroFailures, 3, () => this._logger.warn("Feature flag requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped refreshing feature flags; will try again when connectivity changes."));
	}
	_flagsNotLoaded(e) {
		return !this._hasLoadedFlags && !this.getFlags().length && !this.getFeatureFlagDetails(e)?.failed;
	}
	getFeatureFlag(e, t = {}) {
		if (t.fresh && !this._flagsLoadedFromRemote) return;
		if (this._flagsNotLoaded(e)) return void this._logger.warn("getFeatureFlag for key \"" + e + mf);
		if (this._checkAndTriggerStaleRefresh()) return;
		let n = this.getFeatureFlagResult(e, t);
		return n?.variant ?? n?.enabled;
	}
	getFeatureFlagDetails(e) {
		let t = this._flagsWithDetails()[e], n = this._responseFormat.publicDetail;
		return t && n ? n(t) : t;
	}
	getFeatureFlagPayload(e) {
		return this.getFeatureFlagResult(e, { send_event: !1 })?.payload;
	}
	getFeatureFlagResult(e, t = {}) {
		var n;
		if (t.fresh && !this._flagsLoadedFromRemote) return;
		if (this._flagsNotLoaded(e)) return void this._logger.warn("getFeatureFlagResult for key \"" + e + mf);
		if (this._checkAndTriggerStaleRefresh()) return;
		let r = (n = this._prop("$feature_flag_details")) == null || (n = n[e]) == null ? void 0 : n.failed, i = r ? void 0 : this._prop(S), a = r ? void 0 : this._prop(D), o = this._prop(O), s = !!o && {}.hasOwnProperty.call(o, e), c = s || !!i && e in i, l = s ? o[e] : i?.[e], u = this._prop(k), d = u && {}.hasOwnProperty.call(u, e) ? u[e] : a?.[e], f = String(l), p = this._prop("$feature_flag_request_id") || void 0, m = this._prop("$feature_flag_evaluated_at") || void 0, h, g = this._prop("$flag_call_reported") || {};
		if (this._config.deduplicateCallsPerSession) {
			var _;
			let e = (_ = this._client) == null || (_ = _.session) == null ? void 0 : _.sessionId, t = this._prop(E);
			e && e !== t && (g = {}, h = e);
		}
		if (!t.send_event && "send_event" in t) h && this._set({
			[T]: g,
			[E]: h
		});
		else {
			let t = !this._client?.canCapture, n = !t && !this._client?.isRateLimited, r = this._configVersion2FlagEvents(e, l), i = r ? r.calledKey : f, a = r?.exposureKey, o = () => this._holdFlagCall(e, f, r?.calledKey);
			var v, y;
			n ? this._flagCallsPendingCapture.delete(e) : (t && Object.keys(g).length > 0 && (g = {}, this._set({ [T]: g })), (!((v = g[e]) != null && v.includes(i)) || a && !((y = g[e]) != null && y.includes(a))) && o());
			let s = !g[e]?.includes(i), c = !!a && !g[e]?.includes(a);
			if (n && r && (s || c)) {
				h && this._set({
					[T]: g,
					[E]: h
				});
				let t = r.build(this._flagCalledProperties(e, l, d, p, m)), n = s ? this._captureFlagEventOnce(e, i, t.called, o) : void 0;
				c && t.exposure && this._captureFlagEventOnce(e, a, t.exposure, o, n);
			} else if (n && s) {
				M(g[e]) ? g[e].push(f) : g[e] = [f], this._set(U({ [T]: g }, h ? { [E]: h } : {}));
				let t = this._flagCalledProperties(e, l, d, p, m);
				this._captureFeatureFlagCalled(t) || (this._unmarkFlagCallReported(e, f), o());
			} else h && this._set({
				[T]: g,
				[E]: h
			});
		}
		return c ? {
			key: e,
			enabled: !!l,
			variant: typeof l == "string" ? l : void 0,
			payload: zi(d)
		} : void 0;
	}
	_flagCalledProperties(e, t, n, r, i) {
		var a, o, s, c, l, u, d, f, p;
		let m = this._flagsWithDetails()[e], h = [...this._prop("$feature_flag_errors") ?? []];
		F(t) && h.push(m?.failed ? "evaluation_failed" : "flag_missing");
		let g = {
			$feature_flag: e,
			$feature_flag_response: t,
			$feature_flag_payload: n ?? null,
			$feature_flag_request_id: r,
			$feature_flag_evaluated_at: i,
			$feature_flag_bootstrapped_response: ((a = this._config.bootstrap) == null || (a = a.featureFlags) == null ? void 0 : a[e]) ?? null,
			$feature_flag_bootstrapped_payload: ((o = this._config.bootstrap) == null || (o = o.featureFlagPayloads) == null ? void 0 : o[e]) ?? null,
			$used_bootstrap_value: !this._flagsLoadedFromRemote
		};
		F(m == null || (s = m.metadata) == null ? void 0 : s.has_experiment) || (g.$feature_flag_has_experiment = m.metadata.has_experiment), F(m == null || (c = m.metadata) == null ? void 0 : c.version) || (g.$feature_flag_version = m.metadata.version);
		let _ = (m == null || (l = m.reason) == null ? void 0 : l.description) ?? (m == null || (u = m.reason) == null ? void 0 : u.code);
		return _ && (g.$feature_flag_reason = _), m != null && (d = m.metadata) != null && d.id && (g.$feature_flag_id = m.metadata.id), F(m?.original_variant) && F(m?.original_enabled) || (g.$feature_flag_original_response = F(m.original_variant) ? m.original_enabled : m.original_variant), m != null && (f = m.metadata) != null && f.original_payload && (g.$feature_flag_original_payload = m == null || (p = m.metadata) == null ? void 0 : p.original_payload), h.length && (g.$feature_flag_error = h.join(",")), g;
	}
	_configVersion2FlagEvents(e, t) {
		let n = this._responseFormat.flagEvents, r = this._prop(O);
		if (!(!n || P(r) && fe.call(r, e))) return n({
			key: e,
			response: t,
			groups: this._client?.groups ?? {},
			record: this._prop("$feature_flag_details")?.[e]
		});
	}
	_captureFlagEventOnce(e, t, n, r, i) {
		let a = this._prop("$flag_call_reported") || {}, o = e + t, s = this._flagEventCaptureThrows.get(o) || 0;
		if (a[e]?.includes(t) || s > 1) return;
		this._set({ [T]: U(U({}, a), {}, { [e]: [...a[e] || [], t].slice(-10) }) });
		let c, l, u = !1, d = !1;
		this._flagEventCaptures.set(n.properties, U(U({}, n.capture), {}, {
			failed() {
				u = !0;
			},
			resolved: (e) => (l = e.$session_id, c = JSON.stringify([
				e.distinct_id,
				e.$groups,
				l,
				e.$process_person_profile
			]), d = !!i && c !== i, !d)
		}));
		let f = !1;
		try {
			f = !1 !== this._client?.capture(n.event, n.properties) && !!this._client?.canCapture, f || r();
		} catch (e) {
			u = !0, this._logger.error("Failed to capture " + n.event, e);
		}
		u && this._flagEventCaptureThrows.set(o, s + 1);
		let p = f && !u && !d;
		return p || this._unmarkFlagCallReported(e, t), this._config.deduplicateCallsPerSession && l && l !== this._prop("$flag_call_reported_session_id") && this._set({
			[T]: p ? { [e]: [t] } : {},
			[E]: l
		}), c;
	}
	flagEventCapture(e) {
		return e ? this._flagEventCaptures.get(e) : void 0;
	}
	_captureFeatureFlagCalled(e) {
		try {
			return !1 !== this._client?.capture("$feature_flag_called", e);
		} catch (e) {
			return this._logger.error("Failed to capture feature flag call", e), !0;
		}
	}
	_holdFlagCall(e, t, n) {
		this._flagCallsPendingCapture.set(e, {
			value: t,
			calledKey: n,
			context: this._flagCallContext()
		});
	}
	_flagCallContext() {
		var e;
		return {
			distinctId: this._client?.distinctId,
			groups: U({}, this._client?.groups),
			sessionId: this._config.deduplicateCallsPerSession ? (e = this._client) == null || (e = e.session) == null ? void 0 : e.sessionId : void 0
		};
	}
	_unmarkFlagCallReported(e, t) {
		let n = this._prop("$flag_call_reported") || {}, r = n[e];
		M(r) && r.includes(t) && (n[e] = r.filter((e) => e !== t), this._set({ [T]: n }));
	}
	getRemoteConfigPayload(e, t) {
		this._getRemoteConfigPayload(e, t);
	}
	_getRemoteConfigPayload(e, t) {
		var n = this;
		return H(function* () {
			let r = n._client;
			if (!r) return;
			let i = {
				distinct_id: r.distinctId,
				token: r.projectToken,
				person_properties: {
					$lib: r.library.name,
					$lib_version: r.library.version
				}
			}, a = n._getValidEvaluationEnvironments();
			a.length && (i.evaluation_contexts = a);
			let o = n._getValidFlagKeys(), s;
			F(o) || (i.flag_keys = o);
			try {
				s = (yield r.sendRequest("/flags/?v=2", {
					target: "flags",
					method: "POST",
					body: i,
					compression: n._config.compression,
					sentAt: "body",
					timeoutMs: n._config.requestTimeoutMs
				})).json?.featureFlagPayloads?.[e] || void 0;
			} catch (e) {
				n._logger.error("Remote config feature flag request failed", e);
				return;
			}
			try {
				t(s);
			} catch (e) {
				n._logger.error("Remote config feature flag callback failed", e);
			}
		})();
	}
	isFeatureEnabled(e, t = {}) {
		if (t.fresh && !this._flagsLoadedFromRemote) return t.defaultValue;
		if (this._flagsNotLoaded(e)) return this._logger.warn("isFeatureEnabled for key \"" + e + mf), t.defaultValue;
		let n = this.getFeatureFlag(e, t);
		return F(n) ? t.defaultValue : !!n;
	}
	addFeatureFlagsHandler(e) {
		this.featureFlagEventHandlers.push(e);
	}
	removeFeatureFlagsHandler(e) {
		this.featureFlagEventHandlers = this.featureFlagEventHandlers.filter((t) => t !== e);
	}
	receivedFeatureFlags(e, t, n) {
		this._receivedFeatureFlags(e, t, n);
	}
	_receivedFeatureFlags(e, t, n) {
		if (!this._client) return;
		var r, i;
		this._hasLoadedFlags = !0, !1 !== n?.persist && bf(e, n) && (r = this._crossTabPersistence) != null && (i = r.reconcileFeatureFlagsBeforeMerge) != null && i.call(r) && this._clearBootstrapState();
		let a = this.getFlagVariants(), o = !e.flags && M(e.featureFlags), s = ((e, t = {}, n = {}, r = {}, i, a = ff) => {
			let o = ((e, t) => {
				let n = e.flags;
				if (n) {
					let t = Object.fromEntries(Object.keys(n).filter((e) => !n[e].failed).map((e) => [e, n[e].variant ?? n[e].enabled])), r = Object.fromEntries(Object.keys(n).filter((e) => !n[e].failed && n[e].enabled).filter((e) => !F(n[e].metadata?.payload)).map((e) => [e, n[e].metadata?.payload]));
					return U(U({}, e), {}, {
						featureFlags: t,
						featureFlagPayloads: r
					});
				}
				return e.featureFlags && t.warn("Using an older version of the feature flags endpoint. Please upgrade your PostHog server to the latest version"), e;
			})(e, a), s = o.flags, c = o.featureFlags, l = o.featureFlagPayloads;
			if (!c) return;
			let u = e.requestId, d = e.evaluatedAt;
			if (M(c)) {
				a.warn("v1 of the feature flags endpoint is deprecated. Please use the latest version.");
				let e = {};
				if (c) for (let t = 0; c.length > t; t++) e[c[t]] = !0;
				return {
					[g]: c,
					[S]: e,
					[_]: yf(r, c),
					[D]: vf(n, r),
					[x]: !1
				};
			}
			let f = c, p = l, m = s;
			if (bf(e, i)) {
				let e = (e) => ({}).hasOwnProperty.call(t, e) && !F(t[e]), a = Object.keys(f), o = p || {};
				f = U(U({}, t), f), p = U(U({}, n), o), (i != null && i.partialResponse || s) && a.forEach((e) => {
					e in o || p == null || delete p[e];
				}), m = s ? U(U({}, r), Object.fromEntries(Object.entries(s).filter(([t, n]) => !n.failed || !e(t)))) : yf(r, a);
			}
			return U(U({
				[g]: Object.keys(Sf(f)),
				[S]: f || {},
				[D]: p || {},
				[_]: m || {},
				[x]: !0 === e.minimalFlagCalledEvents
			}, u ? { [b]: u } : {}), d ? { [y]: d } : {});
		})(e, a, o ? this._prop("$feature_flag_payloads") || {} : this.getFlagPayloads(), o ? this._prop("$feature_flag_details") || {} : this._flagsWithDetails(), n, this._logger);
		if (s) {
			if (!1 === n?.persist) {
				let e = !F(this._client.kv.get(S));
				this._bootstrapState = s, e || this._set(s);
			} else this._clearBootstrapState(), this._markCrossTabFeatureFlagSnapshot(s, e, !!n?.partialResponse), this._set(s);
		} else t && this._fallBackToPersistedFlags();
		t || this._isCacheStale() || (this._staleCacheRefreshTriggered = !1), this._fireFeatureFlagsCallbacks(t);
	}
	override(e, t = !1) {
		this._logger.warn("override is deprecated. Please use overrideFeatureFlags instead."), this.overrideFeatureFlags({
			flags: e,
			suppressWarning: t
		});
	}
	overrideFeatureFlags(e) {
		this._overrideFeatureFlags(e);
	}
	_overrideFeatureFlags(e) {
		if (this._client) {
			if (!1 === e) return this._remove([O, k]), this._fireFeatureFlagsCallbacks(), void pf.info("All overrides cleared");
			if (M(e)) return this._set({ [O]: xf(e) }), this._fireFeatureFlagsCallbacks(), void pf.info("Flag overrides set", { flags: e });
			if (e && typeof e == "object" && ("flags" in e || "payloads" in e)) {
				var t;
				let n = e;
				this._override_warning = !!((t = n.suppressWarning) != null && t);
				let r = {}, i = n.flags, a = n.payloads;
				i && (r[O] = M(i) ? xf(i) : i), a && (r[k] = a), Object.keys(r).length && this._set(r), !1 === i && !1 === a ? this._remove([O, k]) : !1 === i ? this._remove(O) : !1 === a && this._remove(k), this._fireFeatureFlagsCallbacks(), !1 === i ? pf.info("Flag overrides cleared") : i && pf.info("Flag overrides set", { flags: i }), !1 === a ? pf.info("Payload overrides cleared") : a && pf.info("Payload overrides set", { payloads: a });
				return;
			}
			if (e && typeof e == "object") return this._set({ [O]: e }), this._fireFeatureFlagsCallbacks(), void pf.info("Flag overrides set", { flags: e });
			this._logger.warn("Invalid overrideOptions provided to overrideFeatureFlags", { overrideOptions: e });
		} else this._logger.warn("posthog.featureFlags.overrideFeatureFlags called before feature flags were ready");
	}
	onFeatureFlags(e) {
		if (this.addFeatureFlagsHandler(e), this._hasLoadedFlags) {
			let { flags: t, flagVariants: n } = this._prepareFeatureFlagsForCallbacks();
			try {
				e(t, n);
			} catch (e) {
				this._logger.error("Error while running feature flags callback", e);
			}
		}
		return () => this.removeFeatureFlagsHandler(e);
	}
	updateEarlyAccessFeatureEnrollment(e, t, n) {
		var r;
		let i = (this._prop("$early_access_features") || []).find((t) => t.flagKey === e), a = { [`$feature_enrollment/${e}`]: t }, o = {
			$feature_flag: e,
			$feature_enrollment: t,
			$set: a
		};
		i && (o.$early_access_feature_name = i.name), n && (o.$feature_enrollment_stage = n);
		let s = U(U({}, this.getFlagVariants()), {}, { [e]: t }), c = U({}, this._prop(_)), l = c[e]?.failed, u = U({}, this._prop(D));
		l && (delete c[e], delete u[e]), (r = this._crossTabPersistence) == null || r.markCrossTabFeatureFlagChanges(U(U({
			$active_feature_flags: [e],
			$enabled_feature_flags: [e]
		}, l ? {
			$feature_flag_details: [e],
			$feature_flag_payloads: [e]
		} : {}), {}, { $stored_person_properties: Object.keys(a) })), this._set(U(U({
			[g]: Object.keys(Sf(s)),
			[S]: s
		}, l ? {
			[_]: c,
			[D]: u
		} : {}), {}, { [w]: U(U({}, this._prop("$stored_person_properties") || {}), a) })), this._fireFeatureFlagsCallbacks();
		try {
			var d;
			(d = this._client) == null || d.capture("$feature_enrollment_update", o);
		} catch (e) {
			this._logger.error("Failed to capture early access feature enrollment", e);
		}
	}
	getEarlyAccessFeatures(e, t = !1, n) {
		let r = this._prop(h);
		!r || t ? this._getEarlyAccessFeatures(e, n) : e(r);
	}
	_getEarlyAccessFeatures(e, t) {
		var n = this;
		return H(function* () {
			let r = n._client;
			if (!r) return;
			let i = t ? `&${t.map((e) => `stage=${e}`).join("&")}` : "", a;
			try {
				let e = yield r.sendRequest(`/api/early_access_features/?token=${r.projectToken}${i}`, {
					target: "api",
					method: "GET",
					sentAt: "query"
				});
				if (!e.json) return;
				a = e.json.earlyAccessFeatures, n._set({ [h]: a });
			} catch (e) {
				n._logger.error("Early access feature request failed", e);
				return;
			}
			try {
				e(a);
			} catch (e) {
				n._logger.error("Early access feature callback failed", e);
			}
		})();
	}
	_prepareFeatureFlagsForCallbacks() {
		let e = this.getFlags(), t = this.getFlagVariants();
		return {
			flags: e.filter((e) => t[e]),
			flagVariants: Object.keys(t).filter((e) => t[e]).reduce((e, n) => (e[n] = t[n], e), {})
		};
	}
	_fireFeatureFlagsCallbacks(e) {
		this._rebuildEventProperties();
		let { flags: t, flagVariants: n } = this._prepareFeatureFlagsForCallbacks(), r = this._firingFeatureFlagsCallbacks;
		this._firingFeatureFlagsCallbacks = !0, this.featureFlagEventHandlers.forEach((r) => {
			try {
				r(t, n, { errorsLoading: e });
			} catch (e) {
				this._logger.error("Error while running feature flags callback", e);
			}
		}), this._firingFeatureFlagsCallbacks = r;
	}
	setPersonPropertiesForFlags(e, t = !0) {
		this._setPersonPropertiesForFlags(e, t);
	}
	_setPersonPropertiesForFlags(e, t = !0) {
		let n = this._prop("$stored_person_properties") || {}, r = e?.$set || (e?.$set_once ? {} : e), i = e?.$set_once, a = {};
		if (i) for (let e in i) ({}).hasOwnProperty.call(i, e) && (e in n || (a[e] = i[e]));
		this._set({ [w]: U(U(U({}, n), a), r) }), t && this.reloadFeatureFlags();
	}
	unsetPersonPropertiesForFlags(e, t = !0) {
		let n = U({}, this._prop("$stored_person_properties") || {});
		e.forEach((e) => {
			delete n[e];
		}), this._set({ [w]: n }), t && this.reloadFeatureFlags();
	}
	resetPersonPropertiesForFlags(e = !0) {
		this._remove(w), e && this.reloadFeatureFlags();
	}
	setGroupPropertiesForFlags(e, t = !0) {
		let n = this._prop("$stored_group_properties") || {}, r = U({}, n);
		for (let t of Object.keys(e)) r[t] = U(U({}, n[t]), e[t]);
		this._set({ [C]: r }), t && this.reloadFeatureFlags();
	}
	resetGroupPropertiesForFlags(e) {
		if (e) {
			let t = this._prop("$stored_group_properties") || {};
			this._set({ [C]: U(U({}, t), {}, { [e]: {} }) });
		} else this._remove(C);
	}
	reset() {
		this._requestGeneration++, this._settleReloads(this._pendingReloads, "cancelled"), this._settleReloads(this._activeReloads, "cancelled"), this._additionalReloadRequested = !1, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._bootstrapState = void 0, this._hasLoadedFlags = !1, this._reloadingDisabled = !1, this._flagsLoadedFromRemote = !1, this.$anon_distinct_id = void 0, this._clearDebouncer(), this._override_warning = !1, this._consecutiveStatusZeroFailures = 0, this._staleCacheRefreshTriggered = !1, this._flagCallsPendingCapture = /* @__PURE__ */ new Map(), this._flagEventCaptureThrows = /* @__PURE__ */ new Map();
	}
}, Ef = (e) => P(e) && "value" in e ? e : void 0, Df = (e) => I(e) ? e : B(e) || P(e) || !0 === e, Of = "$experiment_exposure", kf = "experiment_split", Af = "experiment", jf = {
	targeting_match: ["targeted_release", "percentage_rollout"],
	[kf]: [Af],
	rollout_miss: ["percentage_rollout", Af],
	experiment_paused: [Af],
	holdout: [Af]
}, Mf = "$feature_flag_config_version", Nf = "$feature_flag_reason_code", Pf = "$feature_flag_rule_id", Ff = "$feature_flag_rule_type", If = "$feature_flag_variant_key", Lf = "$feature_flag_experiment_id", Rf = "$feature_flag_forced_variant", zf = [
	Mf,
	Nf,
	Pf,
	Ff,
	If
], Bf = [
	...zf,
	"$feature_flag_reason",
	Rf,
	Lf
], Vf = [
	Mf,
	Nf,
	Ff,
	"$experiment_exposure_source",
	Lf,
	Rf
], Hf = [
	"$feature_flag_id",
	"$feature_flag_version",
	"$feature_flag_request_id",
	"$feature_flag_evaluated_at"
], Uf = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i, Wf = (e) => I(e) ? e : void 0, Gf = {}, Kf = (e) => B(e) && e % 1 == 0, qf = [["key", I], ["failed", V]], Jf = [
	["code", I],
	["condition_index", Kf],
	["description", I]
], Yf = [
	["id", Kf],
	["version", Kf],
	["description", I],
	["has_experiment", V],
	["config_version", Kf],
	["rule_type", I],
	["rule_id", I],
	["variant_key", I],
	["forced_variant", V],
	["experiment_id", Kf]
], Xf = (e, t) => {
	if (z(e)) return;
	if (!P(e)) throw Gf;
	let n = {};
	for (let [r, i] of t) {
		let t = e[r];
		if (!z(t)) {
			if (!i(t)) throw Gf;
			n[r] = t;
		}
	}
	return n;
}, Zf = (e, t) => {
	let n = Xf(t, qf), r = t?.value;
	if (!n || !(R(r) || V(r) || I(r) || P(r) || B(r) && isFinite(r))) throw Gf;
	let i = t.metadata, a = Xf(i, Yf), o = !0 === n.failed, s = o ? null : r, c = B(s) || P(s), l = Df(s);
	return {
		key: e,
		enabled: !1 !== l,
		variant: I(l) ? l : null,
		value: s,
		reason: Xf(t.reason, Jf),
		metadata: a || c ? U(U({}, a), {}, {
			payload: o ? null : c ? JSON.stringify(s) : i?.payload,
			experiment_id: void 0
		}) : void 0,
		failed: o || void 0
	};
}, Qf = [
	"config_version",
	"rule_type",
	"rule_id",
	"variant_key",
	"forced_variant"
], $f = {
	version: 4,
	read(e) {
		let t = P(e) ? e.flags : void 0, n = !1;
		if (!P(t)) {
			let t = P(e) ? e.featureFlags : void 0;
			return {
				body: e,
				withoutTypedValues: P(t) && Object.keys(t).length > 0
			};
		}
		let r = Object.fromEntries(Object.keys(t).map((e) => {
			let r = t[e];
			if (P(r) && !("value" in r)) return n = !0, [e, r];
			try {
				return [e, Zf(e, r)];
			} catch {
				return [e, {
					key: e,
					enabled: !1
				}];
			}
		}));
		return {
			body: U(U({}, e), {}, { flags: r }),
			withoutTypedValues: n
		};
	},
	publicDetail(e) {
		if (!Ef(e)) return e;
		let t = U({}, e);
		if (delete t.value, P(t.metadata)) {
			let e = t.metadata = U({}, t.metadata);
			for (let t of Qf) delete e[t];
		}
		return t;
	},
	flagEvents(e) {
		let { key: t, response: n, record: r } = e, i = ((e) => {
			let t = Ef(e), n = t?.metadata;
			if (!t || n?.config_version !== 2) return;
			let r = Wf(t.reason?.code) || void 0, i, a, o, s = r && fe.call(jf, r) ? jf[r] : void 0, c = Wf(n.rule_id), l = Wf(n.rule_type);
			return !t.failed && s && c && Uf.test(c) && l && s.indexOf(l) !== -1 && (r === kf ? I(n.variant_key) && (i = c, a = l, o = n.variant_key) : (i = c, a = l)), {
				reasonCode: r,
				ruleId: i,
				ruleType: a,
				variantKey: o
			};
		})(r), a = Ef(r);
		if (!i || !a || (a.failed ? !F(n) : Df(a.value) !== n)) return;
		let { reasonCode: o, ruleId: s, ruleType: c, variantKey: l } = i, u = Object.keys(e.groups).sort().map((t) => [t, e.groups[t]]), d = { [Mf]: 2 };
		o && (d[Nf] = o), s && (d[Pf] = s, d[Ff] = c);
		let f = I(l);
		return f && (d[If] = l), {
			calledKey: JSON.stringify([
				n,
				u,
				2,
				o || null,
				s || null,
				c || null,
				f ? l : null
			]),
			exposureKey: f ? JSON.stringify([
				Of,
				u,
				2,
				s,
				l
			]) : void 0,
			build(e) {
				let r = U(U({}, e), d);
				delete r.$feature_flag_reason;
				let i = {
					event: "$feature_flag_called",
					properties: r,
					capture: {
						omit: Bf.filter((e) => !(e in r)),
						keep: zf
					}
				};
				if (!f) return {
					called: i,
					exposure: void 0
				};
				let a = {};
				for (let e of Hf) F(r[e]) || (a[e] = r[e]);
				return a.$feature_flag = t, a.$feature_flag_response = n, a[If] = l, a[Pf] = s, a.locally_evaluated = !1, {
					called: i,
					exposure: {
						event: Of,
						properties: a,
						capture: {
							omit: Vf,
							keep: []
						}
					}
				};
			}
		};
	}
}, ep = yo("[FeatureFlags]"), tp = class {
	constructor(e, t = !1) {
		this._loggedEvaluationEnvironmentsDeprecation = !1, this.update(e, t);
	}
	update(e, t) {
		this._snapshot = ((e, t) => ({
			bootstrap: {
				featureFlags: e.bootstrap?.featureFlags ?? void 0,
				featureFlagPayloads: e.bootstrap?.featureFlagPayloads ?? void 0
			},
			remoteRequestsDisabled: t,
			featureFlagsDisabled: !!e.advanced_disable_feature_flags,
			onlyEvaluateSurveyFeatureFlags: !!e.advanced_only_evaluate_survey_feature_flags,
			deduplicateCallsPerSession: !!e.advanced_feature_flags_dedup_per_session,
			cacheTtlMs: e.feature_flag_cache_ttl_ms,
			refreshIntervalMs: e.remote_config_refresh_interval_ms ?? 3e5,
			idleRefreshBackoff: F(e.remote_config_refresh_interval_ms),
			requestTimeoutMs: e.feature_flag_request_timeout_ms,
			requestMaxRetries: Math.max(0, e.feature_flag_request_max_retries ?? 1),
			compression: e.disable_compression ? void 0 : "best-available",
			evaluationContexts: e.evaluation_contexts ?? e.evaluation_environments ?? [],
			flagKeys: M(e.flag_keys) ? e.flag_keys : void 0
		}))(e, t), !e.evaluation_environments || e.evaluation_contexts || this._loggedEvaluationEnvironmentsDeprecation || (ep.warn("evaluation_environments is deprecated. Use evaluation_contexts instead. evaluation_environments will be removed in a future version."), this._loggedEvaluationEnvironmentsDeprecation = !0), F(e.flag_keys) || M(e.flag_keys) || ep.error("Invalid flag_keys found:", e.flag_keys, "Expected array of non-empty strings");
	}
	get() {
		return this._snapshot;
	}
}, np = yo("[Error tracking]");
function rp(e, t) {
	this.v = e, this.k = t;
}
function ip(e, t) {
	(t == null || t > e.length) && (t = e.length);
	for (var n = 0, r = Array(t); t > n; n++) r[n] = e[n];
	return r;
}
function ap(e, t) {
	return function(e) {
		if (Array.isArray(e)) return e;
	}(e) || function(e, t) {
		var n = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
		if (n != null) {
			var r, i, a, o, s = [], c = !0, l = !1;
			try {
				if (a = (n = n.call(e)).next, t === 0) {
					if (Object(n) !== n) return;
					c = !1;
				} else for (; !(c = (r = a.call(n)).done) && (s.push(r.value), s.length !== t); c = !0);
			} catch (e) {
				l = !0, i = e;
			} finally {
				try {
					if (!c && n.return != null && (o = n.return(), Object(o) !== o)) return;
				} finally {
					if (l) throw i;
				}
			}
			return s;
		}
	}(e, t) || function(e, t) {
		if (e) {
			if (typeof e == "string") return ip(e, t);
			var n = {}.toString.call(e).slice(8, -1);
			return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? ip(e, t) : void 0;
		}
	}(e, t) || function() {
		throw TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
	}();
}
function op(e) {
	var t, n;
	function r(t, n) {
		try {
			var a = e[t](n), o = a.value, s = o instanceof rp;
			Promise.resolve(s ? o.v : o).then(function(n) {
				if (s) {
					var c = t === "return" && o.k ? t : "next";
					if (!o.k || n.done) return r(c, n);
					n = e[c](n).value;
				}
				i(!!a.done, n);
			}, function(e) {
				r("throw", e);
			});
		} catch (e) {
			i(2, e);
		}
	}
	function i(e, i) {
		e === 2 ? t.reject(i) : t.resolve({
			value: i,
			done: e
		}), (t = t.next) ? r(t.key, t.arg) : n = null;
	}
	this._invoke = function(e, i) {
		return new Promise(function(a, o) {
			var s = {
				key: e,
				arg: i,
				resolve: a,
				reject: o,
				next: null
			};
			n ? n = n.next = s : (t = n = s, r(e, i));
		});
	}, typeof e.return != "function" && (this.return = void 0);
}
op.prototype[typeof Symbol == "function" && Symbol.asyncIterator || "@@asyncIterator"] = function() {
	return this;
}, op.prototype.next = function(e) {
	return this._invoke("next", e);
}, op.prototype.throw = function(e) {
	return this._invoke("throw", e);
}, op.prototype.return = function(e) {
	return this._invoke("return", e);
};
var sp = Object.entries, cp = Object.keys, lp = Object.setPrototypeOf, up = Object.isFrozen, dp = Object.getPrototypeOf, fp = Object.getOwnPropertyDescriptor, pp = Object.freeze, mp = Object.seal, hp = Object.create, gp = typeof Reflect < "u" && Reflect, _p = gp.apply, vp = gp.construct;
pp ||= function(e) {
	return e;
}, mp ||= function(e) {
	return e;
}, _p ||= function(e, t) {
	for (var n = arguments.length, r = Array(n > 2 ? n - 2 : 0), i = 2; n > i; i++) r[i - 2] = arguments[i];
	return e.apply(t, r);
}, vp ||= function(e) {
	for (var t = arguments.length, n = Array(t > 1 ? t - 1 : 0), r = 1; t > r; r++) n[r - 1] = arguments[r];
	return new e(...n);
};
var yp = Wp([].forEach), bp = Wp([].lastIndexOf), xp = Wp([].pop), Sp = Wp([].push), Cp = Wp([].slice), wp = Wp([].splice), Tp = Array.isArray, Ep = Gp(Set), Dp = Wp(Set.prototype.add), Op = Wp(Set.prototype.has), kp = Wp("".toLowerCase), Ap = Wp("".toString), jp = Wp("".match), Mp = Wp("".replace), Np = Wp("".indexOf), Pp = Wp("".trim), Fp = Wp(0 .toString), Ip = Wp(Boolean.prototype.toString), Lp = typeof BigInt > "u" ? null : Wp(BigInt.prototype.toString), Rp = typeof Symbol > "u" ? null : Wp(Symbol.prototype.toString), zp = Wp({}.hasOwnProperty), Bp = Wp({}.toString), Vp = /t/.test, Hp = function(e, t) {
	return e instanceof RegExp && (e.lastIndex = 0), _p(Vp, e, [t]);
}, Up = Gp(TypeError);
function Wp(e) {
	return function(t) {
		for (var n = arguments.length, r = Array(n > 1 ? n - 1 : 0), i = 1; n > i; i++) r[i - 1] = arguments[i];
		return _p(e, t, r);
	};
}
function Gp(e) {
	return function() {
		for (var t = arguments.length, n = Array(t), r = 0; t > r; r++) n[r] = arguments[r];
		return vp(e, n);
	};
}
function $(e, t) {
	let n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : kp;
	if (lp && lp(e, null), !Tp(t)) return e;
	let r = t.length;
	for (; r--;) {
		let i = t[r];
		if (typeof i == "string") {
			let e = n(i);
			e !== i && (up(t) || (t[r] = e), i = e);
		}
		e[i] = !0;
	}
	return e;
}
function Kp(e) {
	for (let t = 0; e.length > t; t++) zp(e, t) || (e[t] = null);
	return e;
}
function qp(e) {
	let t = hp(null);
	for (let r of sp(e)) {
		var n = ap(r, 2);
		let i = n[0], a = n[1];
		zp(e, i) && (t[i] = Tp(a) ? Kp(a) : a && typeof a == "object" && a.constructor === Object ? qp(a) : a);
	}
	return t;
}
function Jp(e) {
	let t = hp(null), n = cp(e), r = n.length;
	for (; r--;) t[n[r]] = e[n[r]];
	return t;
}
function Yp(e, t) {
	for (; e !== null;) {
		let n = fp(e, t);
		if (n) {
			if (n.get) return Wp(n.get);
			if (typeof n.value == "function") return Wp(n.value);
		}
		e = dp(e);
	}
	return function() {
		return null;
	};
}
var Xp = pp(/* @__PURE__ */ "a.abbr.acronym.address.area.article.aside.audio.b.bdi.bdo.big.blink.blockquote.body.br.button.canvas.caption.center.cite.code.col.colgroup.content.data.datalist.dd.decorator.del.details.dfn.dialog.dir.div.dl.dt.element.em.fieldset.figcaption.figure.font.footer.form.h1.h2.h3.h4.h5.h6.head.header.hgroup.hr.html.i.img.input.ins.kbd.label.legend.li.main.map.mark.marquee.menu.menuitem.meter.nav.nobr.ol.optgroup.option.output.p.picture.pre.progress.q.rp.rt.ruby.s.samp.search.section.select.shadow.slot.small.source.spacer.span.strike.strong.style.sub.summary.sup.table.tbody.td.template.textarea.tfoot.th.thead.time.tr.track.tt.u.ul.var.video.wbr".split(".")), Zp = pp(/* @__PURE__ */ "svg.a.altglyph.altglyphdef.altglyphitem.animatecolor.animatemotion.animatetransform.circle.clippath.defs.desc.ellipse.filter.font.g.glyph.glyphref.hkern.image.line.lineargradient.marker.mask.metadata.mpath.path.pattern.polygon.polyline.radialgradient.rect.stop.style.switch.symbol.text.textpath.title.tref.tspan.view.vkern".split(".")), Qp = pp([
	"feBlend",
	"feColorMatrix",
	"feComponentTransfer",
	"feComposite",
	"feConvolveMatrix",
	"feDiffuseLighting",
	"feDisplacementMap",
	"feDistantLight",
	"feDropShadow",
	"feFlood",
	"feFuncA",
	"feFuncB",
	"feFuncG",
	"feFuncR",
	"feGaussianBlur",
	"feImage",
	"feMerge",
	"feMergeNode",
	"feMorphology",
	"feOffset",
	"fePointLight",
	"feSpecularLighting",
	"feSpotLight",
	"feTile",
	"feTurbulence"
]), $p = pp([
	"animate",
	"color-profile",
	"cursor",
	"discard",
	"font-face",
	"font-face-format",
	"font-face-name",
	"font-face-src",
	"font-face-uri",
	"foreignobject",
	"hatch",
	"hatchpath",
	"mesh",
	"meshgradient",
	"meshpatch",
	"meshrow",
	"missing-glyph",
	"script",
	"set",
	"solidcolor",
	"unknown",
	"use"
]), em = pp(/* @__PURE__ */ "math.menclose.merror.mfenced.mfrac.mglyph.mi.mlabeledtr.mmultiscripts.mn.mo.mover.mpadded.mphantom.mroot.mrow.ms.mspace.msqrt.mstyle.msub.msup.msubsup.mtable.mtd.mtext.mtr.munder.munderover.mprescripts".split(".")), tm = pp([
	"maction",
	"maligngroup",
	"malignmark",
	"mlongdiv",
	"mscarries",
	"mscarry",
	"msgroup",
	"mstack",
	"msline",
	"msrow",
	"semantics",
	"annotation",
	"annotation-xml",
	"mprescripts",
	"none"
]), nm = pp(["#text"]), rm = pp(/* @__PURE__ */ "accept.action.align.alt.autocapitalize.autocomplete.autopictureinpicture.autoplay.background.bgcolor.border.capture.cellpadding.cellspacing.checked.cite.class.clear.color.cols.colspan.command.commandfor.controls.controlslist.coords.crossorigin.datetime.decoding.default.dir.disabled.disablepictureinpicture.disableremoteplayback.download.draggable.enctype.enterkeyhint.exportparts.face.for.headers.height.hidden.high.href.hreflang.id.inert.inputmode.integrity.ismap.kind.label.lang.list.loading.loop.low.max.maxlength.media.method.min.minlength.multiple.muted.name.nonce.noshade.novalidate.nowrap.open.optimum.part.pattern.placeholder.playsinline.popover.popovertarget.popovertargetaction.poster.preload.pubdate.radiogroup.readonly.rel.required.rev.reversed.role.rows.rowspan.spellcheck.scope.selected.shape.size.sizes.slot.span.srclang.start.src.srcset.step.style.summary.tabindex.title.translate.type.usemap.valign.value.width.wrap.xmlns".split(".")), im = pp(/* @__PURE__ */ "accent-height.accumulate.additive.alignment-baseline.amplitude.ascent.attributename.attributetype.azimuth.basefrequency.baseline-shift.begin.bias.by.class.clip.clippathunits.clip-path.clip-rule.color.color-interpolation.color-interpolation-filters.color-profile.color-rendering.cx.cy.d.dx.dy.diffuseconstant.direction.display.divisor.dominant-baseline.dur.edgemode.elevation.end.exponent.fill.fill-opacity.fill-rule.filter.filterunits.flood-color.flood-opacity.font-family.font-size.font-size-adjust.font-stretch.font-style.font-variant.font-weight.fx.fy.g1.g2.glyph-name.glyphref.gradientunits.gradienttransform.height.href.id.image-rendering.in.in2.intercept.k.k1.k2.k3.k4.kerning.keypoints.keysplines.keytimes.lang.lengthadjust.letter-spacing.kernelmatrix.kernelunitlength.lighting-color.local.marker-end.marker-mid.marker-start.markerheight.markerunits.markerwidth.maskcontentunits.maskunits.max.mask.mask-type.media.method.mode.min.name.numoctaves.offset.operator.opacity.order.orient.orientation.origin.overflow.paint-order.path.pathlength.patterncontentunits.patterntransform.patternunits.pointer-events.points.preservealpha.preserveaspectratio.primitiveunits.r.rx.ry.radius.refx.refy.repeatcount.repeatdur.restart.result.rotate.scale.seed.shape-rendering.slope.specularconstant.specularexponent.spreadmethod.startoffset.stddeviation.stitchtiles.stop-color.stop-opacity.stroke-dasharray.stroke-dashoffset.stroke-linecap.stroke-linejoin.stroke-miterlimit.stroke-opacity.stroke.stroke-width.style.surfacescale.systemlanguage.tabindex.tablevalues.targetx.targety.transform.transform-origin.text-anchor.text-decoration.text-orientation.text-rendering.textlength.type.u1.u2.unicode.values.vector-effect.viewbox.visibility.version.vert-adv-y.vert-origin-x.vert-origin-y.width.word-spacing.wrap.writing-mode.xchannelselector.ychannelselector.x.x1.x2.xmlns.y.y1.y2.z.zoomandpan".split(".")), am = pp(/* @__PURE__ */ "accent.accentunder.align.bevelled.close.columnalign.columnlines.columnspacing.columnspan.denomalign.depth.dir.display.displaystyle.encoding.fence.frame.height.href.id.largeop.length.linethickness.lquote.lspace.mathbackground.mathcolor.mathsize.mathvariant.maxsize.minsize.movablelimits.notation.numalign.open.rowalign.rowlines.rowspacing.rowspan.rspace.rquote.scriptlevel.scriptminsize.scriptsizemultiplier.selection.separator.separators.stretchy.subscriptshift.supscriptshift.symmetric.voffset.width.xmlns".split(".")), om = pp([
	"xlink:href",
	"xml:id",
	"xlink:title",
	"xml:space",
	"xmlns:xlink"
]), sm = mp(/{{[\w\W]*|^[\w\W]*}}/g), cm = mp(/<%[\w\W]*|^[\w\W]*%>/g), lm = mp(/\${[\w\W]*/g), um = mp(/{{|}}|\${|<%|%>|&lt;%|%&gt;/), dm = mp(/^data-[\-\w.\u00B7-\uFFFF]+$/), fm = mp(/^aria-[\-\w]+$/), pm = mp(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i), mm = mp(/^(?:\w+script|data):/i), hm = mp(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g), gm = mp(/^html$/i), _m = mp(/^[a-z][.\w]*(-[.\w]+)+$/i), vm = mp(/<[/\w!]/g), ym = mp(/<[/\w]/g), bm = mp(/<\/no(script|embed|frames)/i), xm = mp(/\/>/i), Sm = mp(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i), Cm = mp(/^[\r\n\t ]+/), wm = pp($({}, [
	"style",
	"script",
	"xmp",
	"iframe",
	"noembed",
	"noframes",
	"plaintext",
	"noscript"
])), Tm = function() {
	return typeof window > "u" ? null : window;
}, Em = function(e, t, n, r) {
	return zp(e, t) && Tp(e[t]) ? $(r.base ? Jp(r.base) : {}, e[t], r.transform) : n;
}, Dm = function(e, t, n) {
	let r = zp(e, t) ? e[t] : void 0;
	return r && typeof r == "object" ? qp(r) : n;
}, Om = function e() {
	let t = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : Tm(), n = (t) => e(t);
	if (n.version = "3.4.18", n.removed = [], !t || !t.document || t.document.nodeType !== 9 || !t.Element) return n.isSupported = !1, n;
	let r = t.document, i = r, a = i.currentScript, o = t.HTMLTemplateElement, s = t.Node, c = t.NodeFilter, l = t.DOMParser, u = t.trustedTypes, d = t.Element.prototype, f = Yp(d, "cloneNode"), p = Yp(d, "remove"), m = Yp(d, "removeAttributeNode"), h = Yp(d, "nextSibling"), g = Yp(d, "childNodes"), _ = Yp(d, "parentNode"), v = Yp(d, "shadowRoot"), y = Yp(d, "attributes"), b = s && s.prototype ? Yp(s.prototype, "nodeType") : null, x = s && s.prototype ? Yp(s.prototype, "nodeName") : null, S = s && s.prototype ? Yp(s.prototype, "ownerDocument") : null, C = function(e) {
		return b ? b(e) : e.nodeType;
	}, w = function(e) {
		return x ? x(e) : e.nodeName;
	}, T = function(e) {
		for (; e !== null;) {
			let t = fp(e, "namespaceURI");
			if (t) return t.get ? Wp(t.get) : null;
			e = dp(e);
		}
		return null;
	}(d), E = function(e) {
		return T ? T(e) : e.namespaceURI;
	};
	if (typeof o == "function") {
		let e = r.createElement("template");
		e.content && e.content.ownerDocument && (r = e.content.ownerDocument);
	}
	let D, O, k = "", ee = !1, te = 0, ne = function() {
		if (te > 0) throw Up("A configured TRUSTED_TYPES_POLICY callback (createHTML or createScriptURL) must not call DOMPurify.sanitize, as that causes infinite recursion. Do not pass a policy whose callbacks wrap DOMPurify as TRUSTED_TYPES_POLICY; see the \"DOMPurify and Trusted Types\" section of the README.");
	}, re = function(e) {
		ne(), te++;
		try {
			return D.createHTML(e);
		} finally {
			te--;
		}
	}, ie = function(e) {
		return D && Oe ? re(e) : e;
	}, ae = r.implementation, oe = r.createNodeIterator, se = r.createDocumentFragment, ce = r.getElementsByTagName, A = i.importNode, j = {
		afterSanitizeAttributes: [],
		afterSanitizeElements: [],
		afterSanitizeShadowDOM: [],
		beforeSanitizeAttributes: [],
		beforeSanitizeElements: [],
		beforeSanitizeShadowDOM: [],
		uponSanitizeAttribute: [],
		uponSanitizeElement: [],
		uponSanitizeShadowNode: []
	};
	n.isSupported = typeof sp == "function" && typeof _ == "function" && ae && ae.createHTMLDocument !== void 0;
	let le = sm, ue = cm, de = lm, fe = dm, pe = fm, M = mm, N = hm, P = _m, me = pm, F = null, I = $({}, [
		...Xp,
		...Zp,
		...Qp,
		...em,
		...nm
	]), L = null, R = $({}, [
		...rm,
		...im,
		...am,
		...om
	]), z = null, B = null, he = null, V = Object.seal(hp(null, {
		tagCheck: {
			writable: !0,
			configurable: !1,
			enumerable: !0,
			value: null
		},
		attributeCheck: {
			writable: !0,
			configurable: !1,
			enumerable: !0,
			value: null
		}
	})), ge = !0, _e = !0, ve = !1, ye = !0, be = !1, xe = !0, Se = !1, Ce = !1, we = null, Te = null, Ee = !1, H = !1, De = !1, Oe = !1, ke = !0, Ae = !1, je = "user-content-", Me = !0, Ne = !1, Pe = null, Fe = !1, Ie = null, Le = $({}, /* @__PURE__ */ "annotation-xml.audio.colgroup.desc.foreignobject.head.iframe.math.mi.mn.mo.ms.mtext.noembed.noframes.noscript.plaintext.script.selectedcontent.style.svg.template.thead.title.video.xmp".split(".")), Re = null, ze = $({}, [
		"audio",
		"video",
		"img",
		"source",
		"image",
		"track"
	]), Be = null, Ve = $({}, [
		"alt",
		"class",
		"for",
		"id",
		"label",
		"name",
		"pattern",
		"placeholder",
		"role",
		"summary",
		"title",
		"value",
		"style",
		"xmlns"
	]), He = "http://www.w3.org/1998/Math/MathML", Ue = "http://www.w3.org/2000/svg", We = "http://www.w3.org/1999/xhtml", Ge = We, Ke = !1, qe = null, Je = $({}, [
		He,
		Ue,
		We
	], Ap), Ye = pp($({}, [
		"mi",
		"mo",
		"mn",
		"ms",
		"mtext"
	])), Xe = null, Ze = pp($({}, ["annotation-xml"])), Qe = null, $e = pp(hp(null)), et = $({}, [
		"title",
		"style",
		"font",
		"a",
		"script"
	]), tt = null, nt = ["application/xhtml+xml", "text/html"], rt = null, it = null, at = r.createElement("form"), ot = function(e) {
		return e instanceof RegExp || e instanceof Function;
	}, st = function() {
		let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
		e && typeof e == "object" || (e = {}), e = qp(e), tt = nt.indexOf(e.PARSER_MEDIA_TYPE) === -1 ? "text/html" : e.PARSER_MEDIA_TYPE, rt = tt === "application/xhtml+xml" ? Ap : kp, F = Em(e, "ALLOWED_TAGS", I, { transform: rt }), L = Em(e, "ALLOWED_ATTR", R, { transform: rt }), qe = Em(e, "ALLOWED_NAMESPACES", Je, { transform: Ap }), Be = Em(e, "ADD_URI_SAFE_ATTR", Ve, {
			transform: rt,
			base: Ve
		}), Re = Em(e, "ADD_DATA_URI_TAGS", ze, {
			transform: rt,
			base: ze
		}), Ie = Em(e, "FORBID_CONTENTS", Le, { transform: rt }), B = Em(e, "FORBID_TAGS", hp(null), { transform: rt }), he = Em(e, "FORBID_ATTR", hp(null), { transform: rt }), Fe = !!zp(e, "USE_PROFILES") && (e.USE_PROFILES && typeof e.USE_PROFILES == "object" ? qp(e.USE_PROFILES) : e.USE_PROFILES), ge = !1 !== e.ALLOW_ARIA_ATTR, _e = !1 !== e.ALLOW_DATA_ATTR, ve = e.ALLOW_UNKNOWN_PROTOCOLS || !1, ye = !1 !== e.ALLOW_SELF_CLOSE_IN_ATTR, be = e.SAFE_FOR_TEMPLATES || !1, xe = !1 !== e.SAFE_FOR_XML, Se = e.WHOLE_DOCUMENT || !1, H = e.RETURN_DOM || !1, De = e.RETURN_DOM_FRAGMENT || !1, Oe = e.RETURN_TRUSTED_TYPE || !1, Ee = e.FORCE_BODY || !1, ke = !1 !== e.SANITIZE_DOM, Ae = e.SANITIZE_NAMED_PROPS || !1, Me = !1 !== e.KEEP_CONTENT, Ne = e.IN_PLACE || !1, me = function(e) {
			if (!e) return !1;
			try {
				return Hp(e, ""), !0;
			} catch {
				return !1;
			}
		}(e.ALLOWED_URI_REGEXP) ? e.ALLOWED_URI_REGEXP : pm, Ge = typeof e.NAMESPACE == "string" ? e.NAMESPACE : We, Xe = Dm(e, "MATHML_TEXT_INTEGRATION_POINTS", Ye), Qe = Dm(e, "HTML_INTEGRATION_POINTS", Ze);
		let t = Dm(e, "CUSTOM_ELEMENT_HANDLING", $e);
		if (z = hp(null), zp(t, "tagNameCheck") && ot(t.tagNameCheck) && (z.tagNameCheck = t.tagNameCheck), zp(t, "attributeNameCheck") && ot(t.attributeNameCheck) && (z.attributeNameCheck = t.attributeNameCheck), zp(t, "allowCustomizedBuiltInElements") && typeof t.allowCustomizedBuiltInElements == "boolean" && (z.allowCustomizedBuiltInElements = t.allowCustomizedBuiltInElements), mp(z), be && (_e = !1), De && (H = !0), Fe && ((zp(e, "ALLOWED_TAGS") || zp(e, "ALLOWED_ATTR")) && typeof console < "u" && typeof console.warn == "function" && console.warn("DOMPurify: USE_PROFILES overrides ALLOWED_TAGS and ALLOWED_ATTR. Do not use these options together."), F = $({}, nm), L = hp(null), !0 === Fe.html && ($(F, Xp), $(L, rm)), !0 === Fe.svg && ($(F, Zp), $(L, im), $(L, om)), !0 === Fe.svgFilters && ($(F, Qp), $(L, im), $(L, om)), !0 === Fe.mathMl && ($(F, em), $(L, am), $(L, om))), V.tagCheck = null, V.attributeCheck = null, zp(e, "ADD_TAGS") && (typeof e.ADD_TAGS == "function" ? V.tagCheck = e.ADD_TAGS : Tp(e.ADD_TAGS) && (F === I && (F = Jp(F)), $(F, e.ADD_TAGS, rt))), zp(e, "ADD_ATTR") && (typeof e.ADD_ATTR == "function" ? V.attributeCheck = e.ADD_ATTR : Tp(e.ADD_ATTR) && (L === R && (L = Jp(L)), $(L, e.ADD_ATTR, rt))), zp(e, "ADD_FORBID_CONTENTS") && Tp(e.ADD_FORBID_CONTENTS) && (Ie === Le && (Ie = Jp(Ie)), $(Ie, e.ADD_FORBID_CONTENTS, rt)), Me && (F["#text"] = !0), Se && $(F, [
			"html",
			"head",
			"body"
		]), F.table && (F.tbody = !0, delete B.tbody), e.TRUSTED_TYPES_POLICY) {
			if (typeof e.TRUSTED_TYPES_POLICY.createHTML != "function") throw Up("TRUSTED_TYPES_POLICY configuration option must provide a \"createHTML\" hook.");
			if (typeof e.TRUSTED_TYPES_POLICY.createScriptURL != "function") throw Up("TRUSTED_TYPES_POLICY configuration option must provide a \"createScriptURL\" hook.");
			let t = D;
			D = e.TRUSTED_TYPES_POLICY;
			try {
				k = re("");
			} catch (e) {
				throw D = t, e;
			}
		} else e.TRUSTED_TYPES_POLICY === null ? (D = void 0, k = "") : (D === void 0 && (ee ||= (O = function(e, t) {
			if (typeof e != "object" || typeof e.createPolicy != "function") return null;
			let n = null, r = "data-tt-policy-suffix";
			t && t.hasAttribute(r) && (n = t.getAttribute(r));
			let i = "dompurify" + (n ? "#" + n : "");
			try {
				return e.createPolicy(i, {
					createHTML: (e) => e,
					createScriptURL: (e) => e
				});
			} catch {
				return console.warn("TrustedTypes policy " + i + " could not be created."), null;
			}
		}(u, a), !0), D = O), D && typeof k == "string" && (k = re("")));
		it = pp(e);
	}, ct = $({}, [
		...Zp,
		...Qp,
		...$p
	]), lt = $({}, [...em, ...tm]), ut = function(e) {
		Sp(n.removed, { element: e });
		try {
			_(e).removeChild(e);
		} catch {
			if (p(e), !_(e)) throw Up("a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place");
		}
	}, dt = function(e, t, n) {
		try {
			m(e, t);
		} catch {
			try {
				e.removeAttribute(n);
			} catch {}
		}
	}, ft = function(e) {
		gt(e);
		let t = g(e);
		t && yp(Cp(t), (e) => {
			try {
				p(e);
			} catch {}
		}), C(e) === 1 && mt(e, !1);
	}, pt = function(e, t, r) {
		if (!r) try {
			r = t.getAttributeNode(e);
		} catch {
			r = null;
		}
		if (Sp(n.removed, {
			attribute: r || null,
			from: t
		}), r) dt(t, r, e);
		else try {
			t.removeAttribute(e);
		} catch {}
		if (e === "is") {
			if (H || De) try {
				ut(t);
			} catch {}
			else try {
				t.setAttribute(e, "");
			} catch {}
		}
	}, mt = function(e, t) {
		let n = y(e);
		if (n) for (let r = n.length - 1; r >= 0; --r) {
			let i = n[r], a = i && i.name;
			typeof a != "string" || t && L[rt(a)] || dt(e, i, a);
		}
	}, ht = function(e, t) {
		let n = arguments.length > 2 && arguments[2] !== void 0 && arguments[2], r = [e];
		for (; r.length > 0;) {
			let e = r.pop();
			if (!1 === t(e)) continue;
			if (n && C(e) === 1) {
				let t = v(e);
				Ot(t) && r.push(t);
			}
			let i = g(e);
			if (i) for (let e = i.length - 1; e >= 0; --e) r.push(i[e]);
		}
	}, gt = function(e) {
		ht(e, (e) => {
			C(e) === 1 && mt(e, !0);
		});
	}, _t = function(e) {
		let t = [];
		return ht(e, (e) => {
			t.push(e);
		}, !0), t;
	}, vt = function(e, t) {
		let r = !1;
		return yp(n.removed, (t) => {
			t.element && (r ||= t.element === e, gt(t.element));
		}), function(e, t) {
			let n = Ep();
			yp(_t(e), (e) => {
				C(e) === 1 && Dp(n, e);
			}), yp(t, (e) => {
				C(e) !== 1 || Op(n, e) || mt(e, !0);
			});
		}(e, t), r;
	}, yt = function(e, t, n, r) {
		let i = St(e), a;
		for (; a = i.nextNode();) Op(r, a) && !Op(Pe, a) && (t && At(j.uponSanitizeShadowNode, a, null), Vt(a, n));
	}, bt = function(e, t) {
		return !!xe && (e === "patchsrc" || e === "for" && t !== "label" && t !== "output");
	}, xt = function(e) {
		let t = null, n = null;
		if (Ee) e = "<remove></remove>" + e;
		else {
			let t = jp(e, Cm);
			n = t && t[0];
		}
		tt === "application/xhtml+xml" && Ge === We && (e = "<html xmlns=\"http://www.w3.org/1999/xhtml\"><head></head><body>" + e + "</body></html>");
		let i = D ? re(e) : e;
		if (Ge === We) try {
			t = new l().parseFromString(i, tt);
		} catch {}
		if (!t || !t.documentElement) {
			t = ae.createDocument(Ge, "template", null);
			try {
				t.documentElement.innerHTML = Ke ? k : i;
			} catch {}
		}
		let a = t.body || t.documentElement;
		return e && n && a.insertBefore(r.createTextNode(n), a.childNodes[0] || null), Ge === We ? ce.call(t, Se ? "html" : "body")[0] : Se ? t.documentElement : a;
	}, St = function(e) {
		let t = arguments.length > 1 && arguments[1] !== void 0 && arguments[1], n = S ? S(e) : e.ownerDocument;
		return oe.call(n || e, e, (t ? 0 : c.SHOW_ELEMENT) | c.SHOW_COMMENT | c.SHOW_TEXT | c.SHOW_PROCESSING_INSTRUCTION | c.SHOW_CDATA_SECTION, null);
	}, Ct = function(e) {
		return e = Mp(e, le, " "), e = Mp(e, ue, " "), Mp(e, de, " ");
	}, wt = function(e) {
		Tt(e);
		let t = e.querySelectorAll?.call(e, "template");
		t && yp(t, (e) => {
			Ot(e.content) && wt(e.content);
		});
	}, Tt = function(e) {
		e.normalize();
		let t = St(e, !0), n = t.nextNode();
		for (; n;) n.data = Ct(n.data), n = t.nextNode();
	}, Et = function(e) {
		let t = x ? x(e) : null;
		return typeof t == "string" && rt(t) === "form" && (typeof e.nodeName != "string" || typeof e.textContent != "string" || typeof e.removeChild != "function" || e.attributes !== y(e) || typeof e.removeAttribute != "function" || typeof e.removeAttributeNode != "function" || typeof e.getAttributeNode != "function" || typeof e.setAttribute != "function" || typeof e.namespaceURI != "string" || typeof e.insertBefore != "function" || typeof e.hasChildNodes != "function" || e.nodeType !== b(e) || e.childNodes !== g(e));
	}, Dt = function(e) {
		if (!b || typeof e != "object" || !e) return null;
		try {
			let t = b(e);
			return typeof t == "number" ? t : null;
		} catch {
			return null;
		}
	}, Ot = function(e) {
		return Dt(e) === 11;
	}, kt = function(e) {
		return Dt(e) !== null;
	};
	function At(e, t, r) {
		e.length !== 0 && yp(e, (e) => {
			e.call(n, t, r, it);
		});
	}
	let jt = function(e, t) {
		if (e instanceof RegExp) return Hp(e, t);
		if (e instanceof Function) {
			for (var n = arguments.length, r = Array(n > 2 ? n - 2 : 0), i = 2; n > i; i++) r[i - 2] = arguments[i];
			return !!e(t, ...r);
		}
		return !1;
	}, Mt = function(e, t, n, r) {
		return e.length === 0 ? t : t === n || t === r ? Jp(t) : t;
	}, Nt = function(e, t) {
		return e !== t && _(e) === null && (Ne && gt(e), !0);
	}, Pt = function(e, t) {
		if (Pe && Dp(Pe, e), At(j.beforeSanitizeElements, e, null), Nt(e, t)) return !0;
		if (Et(e)) return ut(e), !0;
		let r = rt(w(e)), i = C(e);
		if (F = Mt(j.uponSanitizeElement, F, I, we), At(j.uponSanitizeElement, e, {
			tagName: r,
			allowedTags: F
		}), Nt(e, t)) return !0;
		if (function(e, t, n) {
			return !!(xe && n === 1 && e.hasChildNodes() && !kt(e.firstElementChild) && Hp(vm, e.textContent) && Hp(vm, e.innerHTML)) || !!(xe && wm[t] && n === 1 && E(e) === We && (kt(e.firstElementChild) || typeof e.textContent == "string" && Hp(vm, e.textContent))) || n === 7 || !(!xe || n !== 8 || !Hp(ym, e.data));
		}(e, r, i)) return ut(e), !0;
		if (B[r] || !(V.tagCheck instanceof Function && V.tagCheck(r)) && !F[r]) {
			let n = function(e, t, n) {
				if (!B[t] && Lt(t) && jt(z.tagNameCheck, t)) return !1;
				if (Me && !Ie[t] && !Ie[kp(t)]) {
					let t = _(e), r = g(e);
					if (r && t) for (let i = r.length - 1; i >= 0; --i) {
						let a = e === n ? f(r[i], !0) : r[i];
						t.insertBefore(a, h(e));
					}
				}
				return ut(e), !0;
			}(e, r, t);
			return !(!1 !== n || (At(j.afterSanitizeElements, e, null), !Nt(e, t))) || n;
		}
		if (i === 1 && !function(e) {
			let t = E(e), n = kp(w(e)), r = _(e), i = Ge, a = "template";
			return r && C(r) === 1 && (i = E(r), a = kp(w(r))), !!qe[t] && (t === Ue ? function(e, t, n) {
				return t === We ? e === "svg" : t === He ? e === "svg" && (n === "annotation-xml" || Xe[n]) : !!ct[e];
			}(n, i, a) : t === He ? function(e, t, n) {
				return t === We ? e === "math" : t === Ue ? e === "math" && Qe[n] : !!lt[e];
			}(n, i, a) : t === We ? function(e, t, n) {
				return !(t === Ue && !Qe[n]) && !(t === He && !Xe[n]) && !lt[e] && (et[e] || !ct[e]);
			}(n, i, a) : tt === "application/xhtml+xml");
		}(e) || (r === "noscript" || r === "noembed" || r === "noframes") && Hp(bm, e.innerHTML)) return ut(e), !0;
		if (be && i === 3) {
			let t = e.textContent, r = Ct(t);
			t !== r && (Sp(n.removed, { element: e.cloneNode() }), e.textContent = r);
		}
		return At(j.afterSanitizeElements, e, null), Nt(e, t);
	}, Ft = function(e, t, n) {
		if (he[t] || bt(t, e) || ke && (t === "id" || t === "name") && (n in r || n in at)) return !1;
		let i = L[t] || V.attributeCheck instanceof Function && V.attributeCheck(t, e);
		if (_e && Hp(fe, t) || ge && Hp(pe, t)) return !0;
		if (!i) return Lt(e) && jt(z.tagNameCheck, e) && jt(z.attributeNameCheck, t, e) || t === "is" && z.allowCustomizedBuiltInElements && jt(z.tagNameCheck, n);
		if (Be[t]) return !0;
		let a = Mp(n, N, "");
		return !(!Hp(me, a) && (t !== "src" && t !== "xlink:href" && t !== "href" || e === "script" || Np(n, "data:") !== 0 || !Re[e]) && (!ve || Hp(M, a)) && n);
	}, It = $({}, [
		"annotation-xml",
		"color-profile",
		"font-face",
		"font-face-format",
		"font-face-name",
		"font-face-src",
		"font-face-uri",
		"missing-glyph"
	]), Lt = function(e) {
		return !It[kp(e)] && Hp(P, e);
	}, Rt = function(e, t, n, r) {
		if (D && typeof u == "object" && typeof u.getAttributeType == "function" && !n) switch (u.getAttributeType(e, t)) {
			case "TrustedHTML": return re(r);
			case "TrustedScriptURL": return function(e) {
				ne(), te++;
				try {
					return D.createScriptURL(e);
				} finally {
					te--;
				}
			}(r);
		}
		return r;
	}, zt = function(e, t, n, r) {
		try {
			return n ? e.setAttributeNS(n, t, r) : e.setAttribute(t, r), !Et(e) || (ut(e), !1);
		} catch {
			return pt(t, e), !1;
		}
	}, Bt = function(e, t) {
		return !(!xe || !Hp(Sm, t)) || kp(e) === "attributename" && Np(t, "href") !== -1;
	}, Vt = function(e, t) {
		Pt(e, t), function(e, t) {
			if (At(j.beforeSanitizeAttributes, e, null), Nt(e, t)) return;
			let r = e.attributes;
			if (!r || Et(e)) return;
			L = Mt(j.uponSanitizeAttribute, L, R, Te);
			let i = {
				attrName: "",
				attrValue: "",
				keepAttr: !0,
				allowedAttributes: L,
				forceKeepAttr: void 0
			}, a = r.length, o = rt(w(e));
			for (; a--;) {
				let t = r[a], s = t.name, c = t.namespaceURI, l = t.value, u = rt(s), d = l, f = s === "value" ? d : Pp(d), p = !1;
				i.attrName = u, i.attrValue = f, i.keepAttr = !0, i.forceKeepAttr = void 0, At(j.uponSanitizeAttribute, e, i), f = i.attrValue, !Ae || u !== "id" && u !== "name" || Np(f, je) === 0 || (pt(s, e, t), f = je + f, p = !0), Bt(s, f) ? pt(s, e, t) : i.forceKeepAttr || (!i.keepAttr || !ye && Hp(xm, f) ? pt(s, e, t) : (be && (f = Ct(f)), Ft(o, u, f) ? (f = Rt(o, u, c, f), f !== d && zt(e, s, c, f) && p && xp(n.removed)) : pt(s, e, t)));
			}
			At(j.afterSanitizeAttributes, e, null), Nt(e, t);
		}(e, t), Ot(e.content) && Ht(e.content);
	}, Ht = function(e) {
		let t = null, n = St(e);
		for (At(j.beforeSanitizeShadowDOM, e, null); t = n.nextNode();) if (At(j.uponSanitizeShadowNode, t, null), Vt(t, e), C(t) === 1) {
			let e = v(t);
			Ot(e) && (Ut(e), Ht(e));
		}
		be && Tt(e), At(j.afterSanitizeShadowDOM, e, null);
	}, Ut = function(e) {
		let t = [{
			node: e,
			shadow: null
		}];
		for (; t.length > 0;) {
			let e = t.pop();
			if (e.shadow) {
				Ht(e.shadow);
				continue;
			}
			let n = e.node, r = C(n) === 1, i = g(n);
			if (i) for (let e = i.length - 1; e >= 0; --e) t.push({
				node: i[e],
				shadow: null
			});
			if (r) {
				let e = x ? x(n) : null;
				if (typeof e == "string" && rt(e) === "template") {
					let e = n.content;
					Ot(e) && t.push({
						node: e,
						shadow: null
					});
				}
			}
			if (r) {
				let e = v(n);
				Ot(e) && t.push({
					node: null,
					shadow: e
				}, {
					node: e,
					shadow: null
				});
			}
		}
	};
	return n.sanitize = function(e) {
		let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, r = null, a = null, o = null, s = null;
		if (Ke = !e, Ke && (e = "<!-->"), typeof e != "string" && !kt(e) && typeof (e = function(e) {
			switch (typeof e) {
				case "string": return e;
				case "number": return Fp(e);
				case "boolean": return Ip(e);
				case "bigint": return Lp ? Lp(e) : "0";
				case "symbol": return Rp ? Rp(e) : "Symbol()";
				case "undefined":
				default: return Bp(e);
				case "function":
				case "object": {
					if (e === null) return Bp(e);
					let t = e, n = Yp(t, "toString");
					if (typeof n == "function") {
						let e = n(t);
						return typeof e == "string" ? e : Bp(e);
					}
					return Bp(e);
				}
			}
		}(e)) != "string") throw Up("dirty is not a string, aborting");
		if (!n.isSupported) return e;
		Ce ? (F = we, L = Te) : st(t), n.removed = [];
		let c = Ne && typeof e != "string" && kt(e), l = [], u = Pe;
		if (c) {
			xe && ht(e, (e) => {
				let t = C(e);
				if (t === 7 || t === 8 && Hp(ym, e.data)) {
					try {
						p(e);
					} catch {}
					return !1;
				}
				if (t === 1) {
					let t = e, n = rt(w(e));
					try {
						t.hasAttribute && t.hasAttribute("patchsrc") && t.removeAttribute("patchsrc"), t.hasAttribute && t.hasAttribute("for") && bt("for", n) && t.removeAttribute("for");
					} catch {}
				}
				return !0;
			});
			let t = w(e);
			if (typeof t == "string") {
				let n = rt(t);
				if (!F[n] || B[n]) throw ft(e), Up("root node is forbidden and cannot be sanitized in-place");
			}
			if (Et(e)) throw ft(e), Up("root node is clobbered and cannot be sanitized in-place");
			l = _t(e), Pe = Ep();
		} else if (kt(e)) r = xt("<!---->"), a = r.ownerDocument.importNode(e, !0), a.nodeType === 1 && a.nodeName === "BODY" || a.nodeName === "HTML" ? r = a : r.appendChild(a), Ut(r);
		else {
			if (!H && !be && !Se && e.indexOf("<") === -1) return ie(e);
			if (r = xt(e), !r) return H ? null : Oe ? k : "";
		}
		r && Ee && ut(r.firstChild);
		let d = c ? e : r;
		try {
			c && Ut(e);
			let t = St(d);
			for (; o = t.nextNode();) Vt(o, d);
			c && function(e, t) {
				let n = Pe, r = null, i = () => (r || (r = Ep(), yp(t, (e) => {
					Dp(r, e);
				})), r);
				for (let t = 0;; t++) {
					let r = _t(e), a = [e], o = !1;
					if (yp(r, (e) => {
						C(e) === 11 ? Sp(a, e) : o || Op(n, e) || (o = Op(i(), e));
					}), !o) return;
					if (t >= 8) throw Up("the tree kept changing during in-place sanitization; refusing to return it");
					yp(a, (t, n) => {
						yt(t, n > 0, e, i());
					});
				}
			}(e, l);
		} catch (t) {
			throw c && (ft(e), vt(e, l)), t;
		} finally {
			Pe = u;
		}
		if (c) {
			if (vt(e, l)) throw Up("a node selected for removal could not be safely returned; refusing to sanitize in place");
			return be && wt(e), e;
		}
		if (H) {
			if (be && wt(r), De) for (s = se.call(r.ownerDocument); r.firstChild;) s.appendChild(r.firstChild);
			else s = r;
			return (L.shadowroot || L.shadowrootmode) && (s = A.call(i, s, !0)), s;
		}
		let f = () => Se ? r.outerHTML : r.innerHTML, m = f();
		return be && Hp(um, m) && (Tt(r), m = f()), Se && F["!doctype"] && r.ownerDocument && r.ownerDocument.doctype && r.ownerDocument.doctype.name && Hp(gm, r.ownerDocument.doctype.name) && (m = "<!DOCTYPE " + r.ownerDocument.doctype.name + ">\n" + m), ie(m);
	}, n.setConfig = function() {
		st(arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}), Ce = !0, we = F, Te = L;
	}, n.clearConfig = function() {
		it = null, Ce = !1, we = null, Te = null, D = O, k = "";
	}, n.isValidAttribute = function(e, t, n) {
		it || st({});
		let r = rt(e), i = rt(t);
		return (typeof n != "string" || !(Bt(t, n) || !ye && Hp(xm, n))) && Ft(r, i, n);
	}, n.addHook = function(e, t) {
		typeof t == "function" && zp(j, e) && Sp(j[e], t);
	}, n.removeHook = function(e, t) {
		if (zp(j, e)) {
			if (t !== void 0) {
				let n = bp(j[e], t);
				return n === -1 ? void 0 : wp(j[e], n, 1)[0];
			}
			return xp(j[e]);
		}
	}, n.removeHooks = function(e) {
		zp(j, e) && (j[e] = []);
	}, n.removeAllHooks = function() {
		j = {
			afterSanitizeAttributes: [],
			afterSanitizeElements: [],
			afterSanitizeShadowDOM: [],
			beforeSanitizeAttributes: [],
			beforeSanitizeElements: [],
			beforeSanitizeShadowDOM: [],
			uponSanitizeAttribute: [],
			uponSanitizeElement: [],
			uponSanitizeShadowNode: []
		};
	}, n;
}(), km = "Refusing to render web experiment since the viewer is a likely bot", Am = {
	ADD_ATTR: (e, t) => e === "target" && t === "a" || e === "form" && /^(button|fieldset|input|output|select|textarea)$/.test(t),
	ADD_URI_SAFE_ATTR: ["form"]
}, jm, Mm = {
	icontains: (e, t) => t.toLowerCase().indexOf(e.toLowerCase()) > -1,
	not_icontains: (e, t) => t.toLowerCase().indexOf(e.toLowerCase()) === -1,
	regex: (e, t) => fn(t, e),
	not_regex: (e, t) => mn.not_regex([e], [t]),
	exact: (e, t) => t === e,
	is_not: (e, t) => t !== e
}, Nm = yo("[Conversations]"), Pm = "Conversations not available yet.";
function Fm(e, t) {
	let n = e?.flushIntervalMs ?? 3e3, r = e?.maxBufferSize ?? 100, i = t?.consoleCapture ? void 0 : e?.maxLogsPerInterval ?? 1e3, a = F(i) ? Math.max(r, 2048) : Math.max(r, i), o = U(U({}, function() {
		let e = "", t = "";
		try {
			var n;
			let r = "u" > typeof globalThis ? globalThis : "u" > typeof window ? window : void 0, i = r == null || (n = r.navigator) == null ? void 0 : n.userAgent;
			i && ([e, t] = kt(i));
		} catch {}
		return function(e, t) {
			let n = function(e) {
				if (e) return {}.hasOwnProperty.call(Ya, e) ? Ya[e] : e;
			}(e);
			return U(U({}, n ? { "os.name": n } : {}), t ? { "os.version": t } : {});
		}(e, t);
	}()), e?.resourceAttributes);
	return {
		serviceName: o?.["service.name"] ?? e?.serviceName ?? t?.serviceNameDefault,
		serviceVersion: o?.["service.version"] ?? e?.serviceVersion,
		environment: o?.["deployment.environment"] ?? e?.environment,
		resourceAttributes: o,
		beforeSend: e?.beforeSend,
		flushIntervalMs: n,
		maxBufferSize: r,
		maxQueueSize: a,
		maxBatchRecordsPerPost: 100,
		rateCapWindowMs: n,
		maxLogsPerInterval: i,
		backgroundFlushBudgetMs: 0,
		terminationFlushBudgetMs: 0
	};
}
var Im = [
	"debug",
	"log",
	"warn",
	"error",
	"info"
], Lm = "console", Rm = "__posthogHandledLogsRequestError", zm = (e, t) => {
	let n = e instanceof Error ? e : Error(t);
	return n[Rm] = !0, n;
}, Bm = (e) => !!e && typeof e == "object" && !0 === e[Rm], Vm = class {
	get _coreLogger() {
		return U(U({}, this._logger), {}, { error: (...e) => {
			e.some(Bm) || this._logger.error(...e);
		} });
	}
	constructor(e, t) {
		this._configSource = e, this._getSdkContext = t, this.name = "logs", this._isLogsEnabled = !1, this._isLoaded = !1, this._isLoading = !1, this._logger = yo("[logs]"), this._queue = [], this._consoleQueue = [], this._consecutiveStatusZeroFailures = 0, this._setupStarted = !1, this._disposed = !1, this._consoleBuffer = [], this._consoleRecorderUnpatchers = [], this._isRecordingConsole = !1, this._isRecordingConsoleEntry = !1, this._listeningForReconnect = !1, this._onReconnect = () => {
			var e, t;
			this._disposed || (this._consecutiveStatusZeroFailures = 0, (e = this._core) == null || e.onReconnect(), (t = this._consoleCore) == null || t.onReconnect());
		}, this._isLogsEnabled = !!e.get()?.captureConsoleLogs;
	}
	get _isRequestReady() {
		return !0;
	}
	_getConsoleLoader() {}
	_listenForReconnect() {
		if (!this._listeningForReconnect) {
			try {
				this._window = typeof window > "u" ? void 0 : window;
			} catch {
				this._window = void 0;
			}
			this._window && (q(this._window, "online", this._onReconnect), this._listeningForReconnect = !0);
		}
	}
	_buildCore(e, t, n, r) {
		this._listenForReconnect();
		let i = Fm(this._configSource.get(), n);
		return [new ao(this._createHost(e, t), i, this._coreLogger, () => this._getSdkContext(), (e) => e(), void 0, r), i];
	}
	_getCore() {
		let e = this._configSource.get();
		var t;
		return this._core && this._resolvedFrom === e || ((t = this._core) == null || t.reset(), this._resolvedFrom = e, [this._core, this._resolvedConfig] = this._buildCore(() => this._queue, (e) => {
			this._queue = e;
		})), this._core;
	}
	_getConsoleCore() {
		let e = this._configSource.get();
		var t;
		return this._consoleCore && this._consoleResolvedFrom === e || ((t = this._consoleCore) == null || t.reset(), this._consoleResolvedFrom = e, [this._consoleCore, this._consoleResolvedConfig] = this._buildCore(() => this._consoleQueue, (e) => {
			this._consoleQueue = e;
		}, {
			serviceNameDefault: "posthog-browser-logs",
			consoleCapture: !0
		}, Lm)), this._consoleCore;
	}
	setup(e) {
		if (!this._disposed && !this._setupStarted) return this._setupStarted = !0, this._client = e, this._logger = e.logger.createLogger("[logs]"), Nd(e.kv.initialize(), () => {
			this._disposed || this._finishSetup(e);
		});
	}
	_finishSetup(e) {
		var t;
		this._listenForReconnect(), (t = this._configSource.get()) != null && t.captureConsoleLogs && (this._isLogsEnabled = !0), (this._isLogsEnabled || this._configSource.remoteConfigWillArrive && e.kv.get(this._configSource.captureHintKey)) && this._startConsoleRecorder();
		let n = !1, r = e.onRemoteConfig((e) => {
			n = e.ok && !0 === e.config.logs?.captureConsoleLogs, this.onRemoteConfig(e);
		});
		this._disposed ? r.dispose() : (this._remoteConfigSubscription = r, n || this.loadIfEnabled());
	}
	dispose() {
		var e, t, n, r, i, a, o;
		this._disposed || (this._disposed = !0, this._stopConsoleRecorder(), (e = this._remoteConfigSubscription) == null || e.dispose(), this._remoteConfigSubscription = void 0, this._client = void 0, this._isLoading = !1, (t = this._window) == null || t.removeEventListener("online", this._onReconnect), (n = this._consoleLogsDispose) == null || n.call(this), this._consoleLogsDispose = void 0, (r = this._core) == null || r.clearQueue(), (i = this._consoleCore) == null || i.clearQueue(), (a = this._core) == null || a.reset(), (o = this._consoleCore) == null || o.reset());
	}
	onRemoteConfig(e) {
		var t;
		if (this._disposed) return;
		let n = e.ok ? e.config.logs?.captureConsoleLogs : void 0;
		z(n) ? this._stopRecorderStartedByPersistedHint() : ((t = this._client) == null || t.kv.set(this._configSource.captureHintKey, !!n), n ? (this._isLogsEnabled = !0, this._isLoaded || this._startConsoleRecorder(), this.loadIfEnabled()) : this._stopRecorderStartedByPersistedHint());
	}
	reset() {
		var e, t, n, r;
		this._stopConsoleRecorder(), (e = this._core) == null || e.clearQueue(), this._queue = [], (t = this._core) == null || t.reset(), (n = this._consoleCore) == null || n.clearQueue(), this._consoleQueue = [], (r = this._consoleCore) == null || r.reset(), this._consecutiveStatusZeroFailures = 0;
	}
	captureLog(e) {
		!this._disposed && this._client && this._getCore().captureLog(e);
	}
	captureConsoleLog(e) {
		!this._disposed && this._client && this._getConsoleCore().captureLog(e);
	}
	captureBufferedConsoleLog(e, t, n) {
		!this._disposed && this._client && this._getConsoleCore().captureLog(e, {
			context: t,
			occurredAtMs: n
		});
	}
	_onOptOut() {
		var e;
		this._stopConsoleRecorder(), (e = this._consoleCore) == null || e.clearQueue(), this._consoleQueue = [];
	}
	_stopRecorderStartedByPersistedHint() {
		this._isLogsEnabled || this._stopConsoleRecorder();
	}
	_startConsoleRecorder() {
		if (this._isRecordingConsole || !this._window?.console) return;
		let e = Fm(this._configSource.get()).maxBufferSize, t = !0;
		this._consoleRecorderUnpatchers.push(() => {
			t = !1;
		});
		for (let n of Im) {
			let r;
			try {
				r = bd(this._window.console[n]);
			} catch {
				continue;
			}
			r && this._consoleRecorderUnpatchers.push(jd(this._window.console, n, (i) => {
				let a = (...r) => {
					try {
						t && this._recordConsoleEntry(n, r, e);
					} catch {}
					return i.apply(this._window.console, r);
				};
				return a.__rrweb_original__ = r, a;
			}));
		}
		this._isRecordingConsole = !0, this._consoleRecorderTimeout = setTimeout(() => {
			this._stopConsoleRecorder();
		}, 3e4);
	}
	_recordConsoleEntry(e, t, n) {
		if (this._isRecordingConsole && !this._isRecordingConsoleEntry && t.length !== 0) {
			if (this._client?.canCapture) {
				if (n > this._consoleBuffer.length) {
					this._isRecordingConsoleEntry = !0;
					try {
						this._consoleBuffer.push({
							level: e,
							args: t,
							occurredAtMs: Date.now(),
							context: this._getSdkContext()
						});
					} finally {
						this._isRecordingConsoleEntry = !1;
					}
				}
			} else this._stopConsoleRecorder();
		}
	}
	_stopConsoleRecorder() {
		if (this._consoleBuffer = [], this._isRecordingConsole) {
			this._isRecordingConsole = !1, this._consoleRecorderTimeout &&= (clearTimeout(this._consoleRecorderTimeout), void 0);
			for (let e of this._consoleRecorderUnpatchers) e();
			this._consoleRecorderUnpatchers = [];
		}
	}
	_takeConsoleBuffer() {
		let e = this._consoleBuffer;
		return this._stopConsoleRecorder(), e;
	}
	get logger() {
		return this._capture_logger ||= {
			trace: (e, t) => this.captureLog({
				body: e,
				level: "trace",
				attributes: t
			}),
			debug: (e, t) => this.captureLog({
				body: e,
				level: "debug",
				attributes: t
			}),
			info: (e, t) => this.captureLog({
				body: e,
				level: "info",
				attributes: t
			}),
			warn: (e, t) => this.captureLog({
				body: e,
				level: "warn",
				attributes: t
			}),
			error: (e, t) => this.captureLog({
				body: e,
				level: "error",
				attributes: t
			}),
			fatal: (e, t) => this.captureLog({
				body: e,
				level: "fatal",
				attributes: t
			})
		}, this._capture_logger;
	}
	flushLogs(e) {
		this._client && (e ? this._flushViaTransport(e) : (this._core && this._core.flush().catch((e) => this._logFlushError(e)), this._consoleCore && this._consoleCore.flush().catch((e) => this._logFlushError(e))));
	}
	flush() {
		var e = this;
		return H(function* () {
			let t = e._core?.flush().catch((t) => e._logFlushError(t)), n = e._consoleCore?.flush().catch((t) => e._logFlushError(t));
			yield t, yield n;
		})();
	}
	_logFlushError(e) {
		Bm(e) || this._logger.error("PostHog logs flush failed:", e);
	}
	loadIfEnabled() {
		if (this._disposed || !this._isLogsEnabled || this._isLoaded || this._isLoading) return;
		let e = this._getConsoleLoader();
		if (e) {
			this._isLoading = !0;
			try {
				e((e, t) => {
					if (this._isLoading = !1, !this._disposed && this._isLogsEnabled) {
						if (e || !t) this._logger.error("Could not load logs script", e), this._stopConsoleRecorder();
						else {
							let e = this._takeConsoleBuffer();
							this._consoleLogsDispose = t.initialize(this._client), this._isLoaded = !0, e.length > 0 && t.replay(this._client, e);
						}
					}
				});
			} catch (e) {
				throw this._isLoading = !1, e;
			}
		} else this._stopConsoleRecorder();
	}
	_createHost(e, t) {
		let n = this._client;
		return {
			get isDisabled() {
				return !1;
			},
			get optedOut() {
				return !n.canCapture;
			},
			getPersistedProperty: (t) => t === ae.LogsQueue ? e() : void 0,
			setPersistedProperty(e, n) {
				e === ae.LogsQueue && t(n ?? []);
			},
			_sendLogsBatch: (e) => this._sendLogsBatch(e),
			getLibraryId: () => n.library.name,
			getLibraryVersion: () => n.library.version
		};
	}
	_sendLogsBatch(e) {
		return new Promise((t) => {
			if (hc(this._consecutiveStatusZeroFailures, 3)) return void t({
				kind: "fatal",
				error: zm(void 0, "logs endpoint is unreachable, dropping batch")
			});
			let n = !1, r = (e) => {
				n || (n = !0, clearTimeout(i), t(e));
			}, i = setTimeout(() => {
				this._logger.warn("Logs request timed out before receiving a response"), r({
					kind: "retry-later",
					error: zm(void 0, "logs request timed out")
				});
			}, 9e4), a = this._isRequestReady;
			this._client.sendRequest("/i/v1/logs", {
				method: "POST",
				query: { token: this._client.projectToken },
				body: e,
				compression: "best-available",
				timeoutMs: 6e4
			}).then((e) => {
				let t = e.statusCode;
				this._trackEndpointReachability(t, a), t >= 200 && 300 > t ? r({ kind: "ok" }) : t === 413 ? r({ kind: "too-large" }) : t !== 0 && t !== 408 && t !== 429 && 500 > t ? r({
					kind: "fatal",
					error: /* @__PURE__ */ Error(`logs request failed with status ${t}`)
				}) : t === 0 ? (e.error || this._logger.warn("Logs request failed before receiving an HTTP response"), r({
					kind: "retry-later",
					error: zm(e.error, "logs request failed before receiving an HTTP response")
				})) : r({
					kind: "retry-later",
					error: e.error ?? /* @__PURE__ */ Error(`logs request failed with status ${t}`)
				});
			}, (e) => {
				r({
					kind: "retry-later",
					error: e
				});
			});
		});
	}
	_trackEndpointReachability(e, t) {
		(e !== 0 || t) && (this._consecutiveStatusZeroFailures = gc(e, this._consecutiveStatusZeroFailures, 3, () => this._logger.warn("Log requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped sending logs; will try again when connectivity changes.")));
	}
	_flushViaTransport(e) {
		this._queue.length > 0 && this._drainQueueViaTransport(e, this._queue, this._resolvedConfig, this._client.library.name, (e) => {
			this._queue = e;
		}), this._consoleQueue.length > 0 && this._drainQueueViaTransport(e, this._consoleQueue, this._consoleResolvedConfig, Lm, (e) => {
			this._consoleQueue = e;
		});
	}
	_drainQueueViaTransport(e, t, n, r, i) {
		if (t.length === 0) return;
		let a = t.map((e) => e.record);
		i([]);
		let o = to(a, eo(n, this._client.library.name, this._client.library.version), r, this._client.library.version);
		this._client.sendRequest("/i/v1/logs", {
			method: "POST",
			query: { token: this._client.projectToken },
			body: o,
			compression: "best-available",
			transport: e,
			timeoutMs: 6e4
		}).catch((e) => this._logFlushError(e));
	}
}, Hm = yo("[NetworkMetrics]"), Um = {
	"http:": 80,
	"https:": 443
}, Wm = /* @__PURE__ */ new Set([
	"CONNECT",
	"DELETE",
	"GET",
	"HEAD",
	"OPTIONS",
	"PATCH",
	"POST",
	"PUT",
	"TRACE"
]), Gm = (e) => I(e) && e.toLowerCase().indexOf("text/event-stream") === 0, Km = (e) => {
	try {
		return e();
	} catch {
		return;
	}
}, qm = (e, t) => {
	let n = String(t);
	return {
		method: String(e).toUpperCase(),
		url: cc(n)?.href || n
	};
}, Jm = (e, t, n, r, i, a, o = !1) => {
	try {
		var s;
		let c = i();
		if (!c) return;
		let l = n || void 0, u = Wu() - r, d = cc(t.url);
		if (d && d.protocol !== "http:" && d.protocol !== "https:") return;
		let f = {
			url: d?.href || t.url,
			method: t.method
		}, p = N(c.name) ? c.name(f) : I(c.name) ? c.name : "http.client.request.duration";
		if (!p) return;
		let m = o && !l ? void 0 : ((e, t) => e ? 400 > e ? void 0 : String(e) : t?.name || "_OTHER")(l, a), h = U(U(U(U(U({}, ((e) => {
			let t = Wm.has(e) ? e : "_OTHER";
			return U({ "http.request.method": t }, t === "_OTHER" && e !== t ? { "http.request.method_original": e } : {});
		})(f.method)), d ? ((e) => {
			return {
				"server.address": e.hostname.startsWith("[") && e.hostname.endsWith("]") ? e.hostname.slice(1, -1) : e.hostname,
				"server.port": Number(e.port) || Um[e.protocol],
				"url.scheme": e.protocol.slice(0, -1),
				"url.template": (t = e.pathname, t.split("/").map((e) => ((e) => /^\d+$/.test(e) || e.length >= 8 && /^[0-9a-f-]*\d[0-9a-f-]*$/i.test(e))(e) ? ":id" : e).join("/"))
			};
			var t;
		})(d) : {}), l ? { "http.response.status_code": l } : {}), m ? { "error.type": m } : {}), c.attributes?.call(c, f, {
			status: l,
			durationMs: u
		}));
		(s = e.metrics) == null || s.histogram(p, u, {
			unit: "ms",
			attributes: h
		});
	} catch (e) {
		Hm.error("Failed to record network metric", e);
	}
}, Ym = () => {}, Xm = (e, t) => N(n?.fetch) ? jd(n, "fetch", (n) => function(...r) {
	let i = Wu(), a = n.apply(this, r);
	if (!t()) return a;
	try {
		let [n, o] = r, s = qm(o?.method ?? n?.method ?? "GET", n?.url ?? n);
		return a.then((n) => (Gm(Km(() => {
			var e;
			return n == null || (e = n.headers) == null ? void 0 : e.get("content-type");
		})) || Jm(e, s, n?.status, i, t, void 0, !0), n), (n) => {
			throw Jm(e, s, void 0, i, t, n), n;
		});
	} catch (e) {
		return Hm.error("Failed to observe fetch", e), a;
	}
}) : Ym, Zm = (e, t) => {
	var r;
	let i = n == null || (r = n.XMLHttpRequest) == null ? void 0 : r.prototype;
	if (!i) return Ym;
	let a = /* @__PURE__ */ new WeakMap(), o = jd(i, "open", (e) => function(...t) {
		try {
			zl.has(this) || a.set(this, qm(t[0], t[1]));
		} catch (e) {
			Hm.error("Failed to observe XHR open", e);
		}
		return e.apply(this, t);
	}), s = jd(i, "send", (n) => function(...r) {
		let i, o;
		try {
			let n = a.get(this);
			if (n && t()) {
				let r = Wu(), a = () => Gm(Km(() => this.getResponseHeader("content-type"))), s = !1;
				o = () => {
					this.readyState === 2 && (s = a());
				}, i = () => {
					this.removeEventListener("loadend", i), this.removeEventListener("readystatechange", o), s || a() || Jm(e, n, this.status, r, t);
				}, q(this, "readystatechange", o), q(this, "loadend", i);
			}
		} catch (e) {
			Hm.error("Failed to observe XHR send", e);
		}
		try {
			return n.apply(this, r);
		} catch (e) {
			throw i && this.removeEventListener("loadend", i), o && this.removeEventListener("readystatechange", o), e;
		}
	});
	return () => {
		o(), s();
	};
}, Qm = /* @__PURE__ */ new WeakMap(), $m = /* @__PURE__ */ new Set([
	"$comment",
	"$defs",
	"$id",
	"$schema",
	"additionalProperties",
	"default",
	"definitions",
	"deprecated",
	"description",
	"examples",
	"minProperties",
	"properties",
	"readOnly",
	"required",
	"title",
	"type",
	"writeOnly"
]), eh = {
	maxStringLength: 2048,
	truncationSuffix: "..."
}, th = {
	maxStringLength: 2048,
	truncationSuffix: "..."
};
function nh(e) {
	if (e) return !0 === e ? {
		intent: !0,
		model: !0
	} : {
		intent: !1 !== e.intent,
		model: !1 !== e.model
	};
}
function rh(e, t) {
	return {}.hasOwnProperty.call(e, t);
}
function ih(e, t) {
	let n = Object.create(e);
	return t && Object.defineProperty(n, "inputSchema", {
		configurable: !0,
		enumerable: !0,
		writable: !0,
		value: t
	}), n;
}
function ah(e, t, n = !1) {
	if (!I(e)) return;
	let r = e.trim();
	return r ? (n ? Pa(r, eh) : r).slice(0, t) : void 0;
}
function oh(e) {
	try {
		return P(e) && !0 === e.isError;
	} catch {
		return !1;
	}
}
function sh(e) {
	return Pa(e || "Unknown error", th).slice(0, 2048);
}
function ch(e, t) {
	try {
		return sh(t ? function(e) {
			try {
				return !P(e) || !M(e.content) ? void 0 : e.content.filter((e) => P(e) && e.type === "text" && I(e.text)).map((e) => e.text).join(" ").trim() || void 0;
			} catch {
				return;
			}
		}(e) : P(e) && I(e.message) ? e.message : I(e) ? e : String(e));
	} catch {
		return "Unknown error";
	}
}
function lh(e, t, n) {
	return t.errorResult ? [{
		type: "Error",
		value: n,
		mechanism: {
			type: "generic",
			handled: !0,
			synthetic: !0,
			exception_id: 0
		}
	}] : e.buildProperties(t.error, { handled: !0 }).$exception_list.map((e) => U(U({}, e), {}, { value: sh(e.value) }));
}
function uh(e, t) {
	if (t) return "Error";
	try {
		if (!P(e)) return "Error";
		let t = I(e.name) ? e.name.trim() : "", n = e.constructor;
		return t && t !== "Error" || !N(n) || n.name === "Error" || (t = n.name), (t || "Error").slice(0, 256);
	} catch {
		return "Error";
	}
}
function dh(e, t) {
	return {
		message: ch(e, t),
		type: uh(e, t)
	};
}
_d.__defaultExtensionClasses = U({}, {
	featureFlags: class extends Tf {
		constructor(e) {
			let t = new tp(e.config, e._shouldDisableFlags());
			super(t), this.name = Hu, this._instance = e, this._mutableConfigSource = t;
		}
		get _crossTabPersistence() {
			return this._instance.persistence;
		}
		get _responseFormat() {
			return $f;
		}
		updateConfig(e, t) {
			this._mutableConfigSource.update(e, t), this._onConfigUpdated();
		}
	},
	sessionRecording: class {
		get _config() {
			return this._instance.config;
		}
		get _persistence() {
			return this._instance.persistence;
		}
		get started() {
			return !!this._lazyLoadedSessionRecording?.isStarted;
		}
		get status() {
			return this.isReplayOff ? Ir : this._recordingStatus === "awaiting_config" || this._recordingStatus === "missing_config" ? this._recordingStatus : this._lazyLoadedSessionRecording?.status ?? this._recordingStatus;
		}
		constructor(e) {
			if (this._instance = e, this._forceAllowLocalhostNetworkCapture = !1, this._recordingStatus = Ir, this._persistFlagsOnSessionListener = void 0, this._sessionRecordingDisposed = !1, this._selectMaskingFn = void 0, this._documentWasEverVisible = (() => {
				var e, t;
				if (!a?.visibilityState || a.visibilityState === "visible") return !0;
				let r = n == null || (e = n.performance) == null || (t = e.getEntriesByType) == null ? void 0 : t.call(e, "visibility-state");
				return !r?.length || r.some((e) => e.name === "visible");
			})(), this._onVisibilityChange = () => {
				var e, t;
				a?.visibilityState === "visible" && (this._documentWasEverVisible = !0, (e = this._lazyLoadedSessionRecording) == null || (t = e.setDocumentWasEverVisible) == null || t.call(e, !0));
			}, !this._instance.sessionManager) throw Bd.error("started without valid sessionManager"), /* @__PURE__ */ Error("[SessionRecording] started without valid sessionManager. This is a bug.");
			if (this._config.cookieless_mode === "always") throw Error("[SessionRecording] cannot be used with cookieless_mode=\"always\"");
			let t = this._instance.get_property(Cr);
			var r;
			I(t) && t[0] === "!" && ((r = this._persistence) == null || r.unregister("$session_is_sampled")), a != null && a.addEventListener && q(a, "visibilitychange", this._onVisibilityChange);
		}
		initialize() {
			this.startIfEnabledOrStop();
		}
		dispose({ discardBufferedEvents: e = !1 } = {}) {
			var t;
			this._sessionRecordingDisposed = !0, a == null || (t = a.removeEventListener) == null || t.call(a, "visibilitychange", this._onVisibilityChange), e ? this._discardRecording(!0) : this.stopRecording();
		}
		get _isRecordingEnabled() {
			let e = !!this._instance.get_property("$session_recording_remote_config")?.enabled, t = !this._config.disable_session_recording, r = this._config.disable_session_recording || this._instance.consent.isOptedOut();
			return n && e && t && !r;
		}
		get isReplayOff() {
			return !!this._config.disable_session_recording || this._instance.consent.isOptedOut() || !1 === this._instance.get_property("$session_recording_remote_config")?.enabled;
		}
		startIfEnabledOrStop(e) {
			if (this._sessionRecordingDisposed) return;
			if (this._lazyLoadedSessionRecording) {
				if (this._selectMaskingFn !== this._config.session_recording?.selectMaskingFn) X._remove(Fr(this._config)), this._lazyLoadedSessionRecording.discard({ discardProducerEvents: !0 }), this._selectMaskingFn = void 0;
				else if (this._lazyLoadedSessionRecording.isStarted && this._isRecordingEnabled) return void (this._checkSelectMaskingSupport() || this._discardRecording(!0));
			}
			let t = !F(Object.assign) && !F(Array.from);
			this._isRecordingEnabled && t ? (this._lazyLoadAndStart(e), Bd.info("starting")) : (this._recordingStatus = Ir, this.stopRecording());
		}
		_lazyLoadAndStart(e) {
			var t;
			if (this._isRecordingEnabled) {
				if (this._recordingStatus !== "awaiting_config" && this._recordingStatus !== "missing_config" && (this._recordingStatus = Lr), p != null && (t = p.__PosthogExtensions__) != null && (t = t.rrweb) != null && t.record && p.__PosthogExtensions__?.initSessionRecording) this._onScriptLoaded(e);
				else {
					var n;
					let t = this._instance.sessionManager;
					(n = m(this._instance)) == null || n(this._instance, this._scriptName, (n) => {
						if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager === t) return n ? (this._instance.register_for_session({ $sdk_debug_recording_script_not_loaded: !0 }), Bd.error("could not load recorder", n)) : void this._onScriptLoaded(e);
						this._recordingStatus = "disabled";
					});
				}
			}
		}
		stopRecording() {
			var e, t;
			(e = this._persistFlagsOnSessionListener) == null || e.call(this), this._persistFlagsOnSessionListener = void 0, (t = this._lazyLoadedSessionRecording) == null || t.stop();
		}
		_discardRecording(e = !1) {
			var t, n, r;
			e && (this._selectMaskingFn || (t = this._config.session_recording) != null && t.selectMaskingFn) && X._remove(Fr(this._config)), (n = this._persistFlagsOnSessionListener) == null || n.call(this), this._persistFlagsOnSessionListener = void 0, (r = this._lazyLoadedSessionRecording) == null || r.discard({ discardProducerEvents: e }), this._selectMaskingFn = void 0;
		}
		_resetSampling() {
			var e, t;
			(e = this._persistence) == null || e.unregister("$session_is_sampled"), (t = this._persistence) == null || t.unregister("$replay_sample_rate");
		}
		_validateSampleRate(e, t) {
			if (z(e)) return null;
			let n = B(e) ? e : parseFloat(e);
			return typeof (r = n) != "number" || !Number.isFinite(r) || 0 > r || r > 1 ? (Bd.warn(`${t} must be between 0 and 1. Ignoring invalid value:`, e), null) : n;
			var r;
		}
		_persistRemoteConfig(e) {
			if (this._persistence) {
				var t;
				let n = this._persistence, r = () => {
					let t = !1 === e.sessionRecording ? void 0 : e.sessionRecording, r = this._validateSampleRate(this._config.session_recording?.sampleRate, "session_recording.sampleRate"), i = this._validateSampleRate(t?.sampleRate, "remote config sampleRate"), a = r ?? i;
					z(a) && this._resetSampling();
					let o = t?.minimumDurationMilliseconds;
					n.register({ [_r]: U(U({
						cache_timestamp: Date.now(),
						enabled: !!t
					}, t), {}, {
						networkPayloadCapture: U({ capturePerformance: e.capturePerformance }, t?.networkPayloadCapture),
						canvasRecording: {
							enabled: t?.recordCanvas,
							fps: t?.canvasFps,
							quality: t?.canvasQuality
						},
						sampleRate: a,
						minimumDurationMilliseconds: F(o) ? null : o,
						endpoint: t?.endpoint,
						triggerMatchType: t?.triggerMatchType,
						masking: t?.masking,
						urlTriggers: t?.urlTriggers,
						version: t?.version,
						triggerGroups: t?.triggerGroups
					}) });
				};
				r(), (t = this._persistFlagsOnSessionListener) == null || t.call(this), this._persistFlagsOnSessionListener = this._instance.sessionManager?.onSessionId(r);
			}
		}
		onRemoteConfig(e) {
			let t = e.ok ? e.config : void 0;
			t && "sessionRecording" in t ? !1 === t.sessionRecording ? (this._persistRemoteConfig(t), this._discardRecording()) : (this._persistRemoteConfig(t), this.startIfEnabledOrStop()) : (this._recordingStatus === "awaiting_config" && (this._recordingStatus = "missing_config", this._instance.register_for_session({ [Ai]: !0 }), Bd.warn("config refresh failed, recording will not start until page reload")), this.startIfEnabledOrStop());
		}
		log(e, t = "log") {
			this._lazyLoadedSessionRecording?.log ? this._lazyLoadedSessionRecording.log(e, t) : Bd.warn("log called before recorder was ready");
		}
		get _scriptName() {
			var e, t;
			let n = (e = this._instance) == null || (e = e.persistence) == null ? void 0 : e.get_property(_r);
			return (n == null || (t = n.scriptConfig) == null ? void 0 : t.script) || "lazy-recorder";
		}
		_isRemoteConfigFresh() {
			let e = this._instance.get_property(_r);
			if (!e) return !1;
			let t;
			try {
				t = typeof e == "object" ? e : JSON.parse(e);
			} catch (e) {
				return Bd.warn("persisted remote config for session recording is invalid and will be ignored", e), !1;
			}
			return !z(t.cache_timestamp) && 36e5 >= Date.now() - t.cache_timestamp;
		}
		_checkSelectMaskingSupport() {
			var e, t;
			return !this._config.session_recording?.selectMaskingFn || !(!0 !== ((e = p.__PosthogExtensions__) == null || (e = e.rrweb) == null || (e = e.record) == null ? void 0 : e.supportsSelectMasking) || !0 !== ((t = p.__PosthogExtensions__) == null || (t = t.initSessionRecording) == null ? void 0 : t.supportsSelectMasking) || this._lazyLoadedSessionRecording && !0 !== this._lazyLoadedSessionRecording.supportsSelectMasking) || (this._recordingStatus = Ir, Bd.error("Session recording has not started: the recorder does not support selectMaskingFn."), !1);
		}
		_onScriptLoaded(e) {
			var t, n;
			if (this._sessionRecordingDisposed || !this._isRecordingEnabled || !this._instance.sessionManager) return void (this._recordingStatus = Ir);
			if (!p.__PosthogExtensions__?.initSessionRecording) return Bd.warn("Called on script loaded before session recording is available. This can be caused by adblockers."), void this._instance.register_for_session({ [ki]: !0 });
			if (!this._checkSelectMaskingSupport()) return;
			if (this._lazyLoadedSessionRecording || (this._lazyLoadedSessionRecording = p.__PosthogExtensions__?.initSessionRecording(this._instance, this._documentWasEverVisible), this._lazyLoadedSessionRecording._forceAllowLocalhostNetworkCapture = this._forceAllowLocalhostNetworkCapture), !this._checkSelectMaskingSupport()) return void this._discardRecording(!0);
			if (!this._isRemoteConfigFresh()) {
				if (this._recordingStatus === "missing_config" || this._recordingStatus === "awaiting_config") return;
				this._recordingStatus = "awaiting_config", Bd.info("persisted remote config is stale, requesting fresh config before starting"), new al(this._instance).load();
				return;
			}
			this._recordingStatus = Lr, (t = (n = this._lazyLoadedSessionRecording).setDocumentWasEverVisible) == null || t.call(n, this._documentWasEverVisible);
			let r = this._config.session_recording?.selectMaskingFn;
			this._lazyLoadedSessionRecording.start(e), this._selectMaskingFn = r, this._lazyLoadedSessionRecording.isStarted && r !== this._config.session_recording?.selectMaskingFn && this.startIfEnabledOrStop();
		}
		onRRwebEmit(e) {
			var t, n;
			(t = this._lazyLoadedSessionRecording) == null || (n = t.onRRwebEmit) == null || n.call(t, e);
		}
		overrideLinkedFlag() {
			var e, t;
			this._lazyLoadedSessionRecording || (t = this._persistence) == null || t.register({ $replay_override_linked_flag: !0 }), (e = this._lazyLoadedSessionRecording) == null || e.overrideLinkedFlag();
		}
		overrideSampling() {
			var e, t;
			this._lazyLoadedSessionRecording || (t = this._persistence) == null || t.register({ $replay_override_sampling: !0 }), (e = this._lazyLoadedSessionRecording) == null || e.overrideSampling();
		}
		overrideTrigger(e) {
			var t, n;
			this._lazyLoadedSessionRecording || (n = this._persistence) == null || n.register({ [e === "url" ? "$replay_override_url_trigger" : "$replay_override_event_trigger"]: !0 }), (t = this._lazyLoadedSessionRecording) == null || t.overrideTrigger(e);
		}
		get sdkDebugProperties() {
			if (this.isReplayOff) return { $recording_status: Ir };
			let e = {};
			for (let t of Vd) {
				let n = this._instance.sessionPersistence?.get_property(t);
				F(n) || (e[t] = n);
			}
			return U(U({}, e), this._lazyLoadedSessionRecording?.sdkDebugProperties || { $recording_status: this.status });
		}
		tryAddCustomEvent(e, t) {
			return !!this._lazyLoadedSessionRecording?.tryAddCustomEvent(e, t);
		}
		flushBeforeIdentityReset() {
			var e, t;
			(e = this._lazyLoadedSessionRecording) == null || (t = e.flushBeforeIdentityReset) == null || t.call(e);
		}
	},
	autocapture: class extends Vu {
		constructor(e) {
			super(new yd(e)), this.instance = e;
		}
	},
	historyAutocapture: class {
		constructor(e) {
			this._isFlushingPageview = !1, this._instance = e, this._lastLocation = this._getCurrentLocation();
		}
		initialize() {
			this.startIfEnabled();
		}
		get isEnabled() {
			let e = this._getCaptureOptions();
			return !!(e.path || e.search || this._shouldCaptureHashChanges(e));
		}
		startIfEnabled() {
			this.isEnabled && (W.info("History API monitoring enabled, starting..."), this.monitorHistoryChanges());
		}
		startIfEnabledOrStop() {
			this.stop(), this._lastLocation = this._getCurrentLocation(), this.startIfEnabled();
		}
		stop() {
			this._popstateListener && this._popstateListener(), this._popstateListener = void 0, this._hashchangeListener && this._hashchangeListener(), this._hashchangeListener = void 0, W.info("History API monitoring stopped");
		}
		monitorHistoryChanges() {
			n && n.history && (this._patchHistoryMethod("pushState"), this._patchHistoryMethod("replaceState"), this._setupPopstateListener(), this._shouldCaptureHashChanges() && this._setupHashchangeListener());
		}
		_patchHistoryMethod(e) {
			if (!n || n.history[e]?.__posthog_wrapped__) return;
			let t = this;
			jd(n.history, e, (r) => function(i, a, o) {
				var s;
				t._isUrlChanging(o) && t._flushPendingPageview(), r.call(this, i, a, o), t._capturePageview(e, !t._isFlushingPageview && (n == null || (s = n.event) == null ? void 0 : s.type) !== "popstate");
			});
		}
		_getCurrentLocation() {
			let e = n?.location;
			if (e?.pathname) return {
				pathname: e.pathname,
				search: e.search,
				hash: e.hash
			};
		}
		_getCaptureOptions() {
			let e = this._instance.config.capture_pageview;
			return e === "history_change" ? { path: !0 } : P(e) ? e : {};
		}
		_shouldCaptureHashChanges(e = this._getCaptureOptions()) {
			return !!e.hash && !this._instance.config.disable_capture_url_hashes;
		}
		_hasLocationChanged(e) {
			let t = this._getCaptureOptions(), n = this._lastLocation;
			return !(!n || !(t.path && e.pathname !== n.pathname || t.search && e.search !== n.search || this._shouldCaptureHashChanges(t) && e.hash !== n.hash));
		}
		_capturePageview(e, t = !1) {
			try {
				t || this._flushPendingPageview();
				let n = this._getCurrentLocation();
				if (!n) return;
				if (this._hasLocationChanged(n)) {
					let n = () => this._instance.capture(Fi, { navigation_type: e });
					t ? (this._pendingPageview = n, Promise.resolve().then(() => this._flushPendingPageview())) : n();
				}
				this._lastLocation = n;
			} catch (t) {
				W.error(`Error capturing ${e} pageview`, t);
			}
		}
		_isUrlChanging(e) {
			return !(z(e) || !n) && cc(String(e))?.href !== n.location?.href;
		}
		_flushPendingPageview() {
			let e = this._pendingPageview;
			if (e) {
				this._pendingPageview = void 0, this._isFlushingPageview = !0;
				try {
					e();
				} catch (e) {
					W.error("Error capturing deferred pageview", e);
				} finally {
					this._isFlushingPageview = !1;
				}
				this._lastLocation = this._getCurrentLocation();
			}
		}
		_setupPopstateListener() {
			if (this._popstateListener) return;
			let e = () => {
				this._capturePageview("popstate");
			};
			q(n, "popstate", e), this._popstateListener = () => {
				n && n.removeEventListener("popstate", e);
			};
		}
		_setupHashchangeListener() {
			if (this._hashchangeListener) return;
			let e = () => {
				this._capturePageview("hashchange");
			};
			q(n, "hashchange", e), this._hashchangeListener = () => {
				n && n.removeEventListener("hashchange", e);
			};
		}
	},
	heatmaps: class {
		get _config() {
			return this.instance.config;
		}
		constructor(e) {
			this._enabledServerSide = !1, this._initialized = !1, this._mouseMoveCapturing = !1, this._consentChangedAt = 0, this._flushInterval = null, this._deadClickPoints = /* @__PURE__ */ new WeakMap(), this.instance = e, this._enabledServerSide = !!this.instance.persistence?.props[ti];
			let t = this.instance.persistence?.props[ni];
			(R(t) || Kd(t)) && (this._urlAllowlist = t), this.rageclicks = new ju(e.config.rageclick);
		}
		initialize() {
			this.startIfEnabled();
		}
		get flushIntervalMilliseconds() {
			let e = 5e3;
			return P(this._config.capture_heatmaps) && this._config.capture_heatmaps.flush_interval_milliseconds && (e = this._config.capture_heatmaps.flush_interval_milliseconds), e;
		}
		get isEnabled() {
			return this._urlAllowlist?.length !== 0 && (z(this._config.capture_heatmaps) ? z(this._config.enable_heatmaps) ? this._enabledServerSide : this._config.enable_heatmaps : !1 !== this._config.capture_heatmaps);
		}
		startIfEnabled() {
			if (this.isEnabled) {
				if (this._initialized) return;
				Wd.info("starting..."), this._setupListeners(), this._onVisibilityChange();
			} else clearInterval(this._flushInterval ?? void 0), this._removeListeners(), this.getAndClearBuffer();
		}
		onRemoteConfig(e) {
			if (!e.ok) return;
			let t = e.config;
			if (!("heatmaps" in t)) return void (F(this._urlAllowlist) && this._setUrlAllowlist(null));
			let n = t.heatmaps, r = P(i = n) && !0 === i.urlAllowlistEnforced && i.captureMode !== "all" ? i.captureMode === "url_allowlist" && Kd(i.urlAllowlist) ? i.urlAllowlist : [] : null;
			var i;
			let a = !!n && r?.length !== 0, o = this.instance.persistence;
			if (o) {
				o.register({ [ti]: a });
				let e = R(r) || !o._isCookieOnly() && 2e3 >= JSON.stringify(r).length;
				n && e ? o.register({ [ni]: r }) : o.unregister(ni);
			}
			this._enabledServerSide = a, this._setUrlAllowlist(r), this.startIfEnabled();
		}
		_setUrlAllowlist(e) {
			this._urlAllowlist = e;
			let t = this._buffer;
			if (e && t && !this._hasCaptureHooks) for (let n of Object.keys(t)) Hd(n, e) || delete t[n];
		}
		get _hasCaptureHooks() {
			return !(!this._config.sanitize_properties && !this._config.before_send);
		}
		filterHeatmapEvent(e) {
			let t = this._urlAllowlist;
			if (!t) return e;
			let n = e.properties.$heatmap_data;
			if (!P(n)) return;
			let r = {}, i = !1;
			for (let e of Object.keys(n)) Hd(e, t) && (r[e] = n[e], i = !0);
			if (!i) return;
			let a = U(U({}, e.properties), {}, { $heatmap_data: r });
			for (let e of Ud) delete a[e];
			let o = U(U({}, e), {}, { properties: a });
			return delete o.$set_once, o;
		}
		_heatmapUrlFor(e) {
			if (F(e)) return;
			let t = this._buildHeatmapUrl(e);
			if (!this._urlAllowlist || this._hasCaptureHooks || Hd(t, this._urlAllowlist)) return t;
			Wd.info("not capturing heatmap data, URL is not in the capture URL allowlist", t);
		}
		_buildHeatmapUrl(e) {
			let t = this._config.disable_capture_url_hashes ? Ut(e) : e, n = this._config.custom_personal_data_properties;
			return pc(t, this._config.mask_personal_data_properties ? [...fc, ...n || []] : [], lc);
		}
		getAndClearBuffer() {
			let e = this._buffer;
			return this._buffer = void 0, e;
		}
		discardPending() {
			this._consentChangedAt = Date.now(), this._deadClickPoints = /* @__PURE__ */ new WeakMap(), clearTimeout(this._mouseMoveTimeout), this._mouseMoveTimeout = void 0, this.getAndClearBuffer();
		}
		_onDeadClick(e) {
			if (!Gd(e.originalEvent) || this._consentChangedAt >= e.timestamp || !this.instance.is_capturing()) return;
			let t = this._deadClickPoints.get(e.originalEvent);
			t && (this._deadClickPoints.delete(e.originalEvent), this._capture(t.url, U(U({}, t.properties), {}, { type: "deadclick" })));
		}
		_onVisibilityChange() {
			this._flushInterval && clearInterval(this._flushInterval), this._flushInterval = a?.visibilityState === "visible" ? setInterval(this._flush.bind(this), this.flushIntervalMilliseconds) : null;
		}
		_setupListeners() {
			n && a && (this._flushHandler = this._flush.bind(this), q(n, Pi, this._flushHandler), this._onClickHandler = (e) => this._onClick(e || n?.event), q(a, "click", this._onClickHandler, { capture: !0 }), this._onMouseMoveHandler = (e) => this._onMouseMove(e || n?.event), q(a, "mousemove", this._onMouseMoveHandler, { capture: !0 }), this._deadClicksCapture = new Xs(this.instance, Js, this._onDeadClick.bind(this)), this._deadClicksCapture.startIfEnabledOrStop(), this._onVisibilityChange_handler = this._onVisibilityChange.bind(this), q(a, ee, this._onVisibilityChange_handler), this._initialized = !0);
		}
		_removeListeners() {
			var e;
			n && a && (this._flushHandler && n.removeEventListener(Pi, this._flushHandler), this._onClickHandler && a.removeEventListener("click", this._onClickHandler, { capture: !0 }), this._onMouseMoveHandler && a.removeEventListener("mousemove", this._onMouseMoveHandler, { capture: !0 }), this._onVisibilityChange_handler && a.removeEventListener(ee, this._onVisibilityChange_handler), clearTimeout(this._mouseMoveTimeout), this._mouseMoveTimeout = void 0, (e = this._deadClicksCapture) == null || e.stop(), this._deadClickPoints = /* @__PURE__ */ new WeakMap(), this._initialized = !1);
		}
		_getProperties(e, t) {
			let r = this.instance.scrollManager.scrollY(), i = this.instance.scrollManager.scrollX(), a = this.instance.scrollManager.scrollElement(), o = function(e, t, r) {
				let i = e;
				for (; i && is(i) && !as(i, "body");) {
					if (i === r) return !1;
					let e;
					try {
						e = (i.ownerDocument?.defaultView ?? n)?.getComputedStyle(i).position;
					} catch {
						return !1;
					}
					if (A(t, e)) return !0;
					i = _s(i);
				}
				return !1;
			}(ps(e), ["fixed", "sticky"], a);
			return {
				x: e.clientX + (o ? 0 : i),
				y: e.clientY + (o ? 0 : r),
				target_fixed: o,
				type: t
			};
		}
		_onClick(e) {
			var t;
			if (rs(e.target) || !Gd(e) || !this.instance.is_capturing()) return;
			let r = this._heatmapUrlFor(n?.location.href);
			if (F(r)) return;
			let i = this._getProperties(e, "click");
			this._deadClickPoints.set(e, {
				url: r,
				properties: i
			}), (t = this.rageclicks) != null && t.isRageClick(e.clientX, e.clientY, (/* @__PURE__ */ new Date()).getTime(), ps(e)) && ks(ps(e), this.instance.config.rageclick) && this._capture(r, U(U({}, i), {}, { type: "rageclick" })), this._capture(r, i);
		}
		_onMouseMove(e) {
			if (rs(e.target) || !Gd(e)) return;
			F(this._mouseMoveTimeout) && (this._mouseMoveCapturing = this.instance.is_capturing()), clearTimeout(this._mouseMoveTimeout);
			let t = n?.location.href;
			this._mouseMoveTimeout = setTimeout(() => {
				if (this._mouseMoveTimeout = void 0, !this._mouseMoveCapturing || !this.instance.is_capturing() || n?.location.href !== t) return;
				let r = this._heatmapUrlFor(t);
				F(r) || this._capture(r, this._getProperties(e, "mousemove"));
			}, 500);
		}
		_capture(e, t) {
			(1e3 > this._bufferedPointCount() || this._canFlush()) && (this._buffer = this._buffer || {}, this._buffer[e] || (this._buffer[e] = []), this._buffer[e].push(t), 1e3 > this._bufferedPointCount() || this._flush());
		}
		_bufferedPointCount() {
			let e = this._buffer;
			if (!e) return 0;
			let t = 0;
			for (let n of Object.keys(e)) t += e[n].length;
			return t;
		}
		_canFlush() {
			return !F(this._urlAllowlist) || this.instance._shouldDisableFlags();
		}
		_flush() {
			this._buffer && !me(this._buffer) && this._canFlush() && this.instance.capture("$$heatmap", { $heatmap_data: this.getAndClearBuffer() });
		}
	},
	deadClicksAutocapture: Xs,
	webVitalsAutocapture: class extends zd {
		constructor(e) {
			super({
				getConfig: () => e.config,
				loadObservers: (t, n) => ((e, t, n) => {
					var r;
					let i = () => {
						let e = t(), n = p.__PosthogExtensions__, r = n?.postHogWebVitalsCallbacksByFlavor;
						return r?.[e] || (e === "web-vitals" && F(r) ? n?.postHogWebVitalsCallbacks : void 0);
					}, a = i();
					a ? n(a) : (r = m(e)) == null || r(e, t(), (e) => {
						if (e) return void W.error("[Web Vitals] failed to load script", e);
						let t = i();
						t ? n(t) : W.error("[Web Vitals] callbacks not loaded - not starting");
					});
				})(e, t, n)
			});
		}
	},
	exceptionObserver: class {
		constructor(e) {
			this._buffer = [], this._disposed = !1, this._startCapturing = () => {
				if (!n || !this.isEnabled) return;
				let { wrapOnError: e, wrapUnhandledRejection: t, wrapConsoleError: r } = (i = Od) ?? (Od = function({ builder: e, window: t, diagnosticPrefix: n, logger: r }) {
					return {
						wrapOnError(n) {
							t || r == null || r.info("window not available, cannot wrap onerror");
							let i = {
								next: Sd(() => t.onerror, void 0),
								checksNext: !0
							}, a = n, o = function(...t) {
								var n;
								a && Cd(a, () => e.buildFromUnknown((([e, t, n, r, i]) => {
									if (i != null) return i;
									if (I(e) && I(t) && t.length > 0 && "u" > typeof ErrorEvent) try {
										return new ErrorEvent("error", {
											message: e,
											filename: t,
											lineno: n ?? 0,
											colno: r ?? 0
										});
									} catch {}
									return e;
								})(t), { mechanism: { handled: !1 } }));
								let { next: r } = i;
								return !!wd(r) && (n = r(...t)) != null && n;
							};
							return t.onerror = o, Td(o, i), () => {
								a = void 0, Ed(t, "onerror", o, i);
							};
						},
						wrapUnhandledRejection(n, i = !1) {
							t || r == null || r.info("window not available, cannot wrap onUnhandledRejection");
							let a = {
								next: Sd(() => t.onunhandledrejection, void 0),
								checksNext: !0
							}, o = n, s = function(t) {
								var n;
								o && Cd(o, () => e.buildFromUnknown(t, { mechanism: { handled: !1 } }));
								let { next: r } = a;
								return wd(r) ? (n = r(t)) != null && n : i;
							};
							return t.onunhandledrejection = s, Td(s, a), () => {
								o = void 0, Ed(t, "onunhandledrejection", s, a);
							};
						},
						wrapConsoleError(t) {
							let i = console;
							i || r == null || r.info("console not available, cannot wrap console.error");
							let a = {
								next: Sd(() => i.error, void 0),
								checksNext: !0
							}, o = t, s = function(...t) {
								o && !Sd(() => t.length > 1 && I(t[0]) && (n.test(t[0]) || t[0] === "rrweb logger error:"), !1) && Cd(o, () => {
									let n;
									n = t.length == 1 ? t[0] : t.join(" ");
									let r = t.find((e) => e instanceof Error);
									return e.buildFromUnknown(r || n, {
										mechanism: {
											handled: !0,
											type: "onconsole"
										},
										syntheticException: /* @__PURE__ */ Error("PostHog syntheticException"),
										skipFirstLines: 2
									});
								});
								let { next: r } = a;
								wd(r) && r(...t);
							};
							return i.error = s, Td(s, a), Sd(() => {
								s.__rrweb_original__ = bd(a.next);
							}, void 0), () => {
								o = void 0, Ed(i, "error", s, a);
							};
						}
					};
				}({
					builder: pr(),
					window: n,
					diagnosticPrefix: /^\[PostHog\.js\](?: |$)/,
					logger: Dd
				}));
				var i;
				try {
					var a, o, s;
					this._config.capture_unhandled_errors ? this._unwrapOnError ||= e((e) => this.captureException(e, "capture_unhandled_errors")) : ((a = this._unwrapOnError) == null || a.call(this), this._unwrapOnError = void 0), this._config.capture_unhandled_rejections ? this._unwrapUnhandledRejection ||= t((e) => this.captureException(e, "capture_unhandled_rejections")) : ((o = this._unwrapUnhandledRejection) == null || o.call(this), this._unwrapUnhandledRejection = void 0), this._config.capture_console_errors ? this._unwrapConsoleError ||= r((e) => this.captureException(e, "capture_console_errors")) : ((s = this._unwrapConsoleError) == null || s.call(this), this._unwrapConsoleError = void 0);
				} catch (e) {
					Dd.error("failed to start", e), this._stopCapturing();
				}
			}, this._instance = e, this._rateLimiter = function(e, t) {
				return new je(U(U({}, function(e = {}) {
					return {
						refillRate: e.exceptionRateLimiterRefillRate ?? e.__exceptionRateLimiterRefillRate ?? 1,
						bucketSize: e.exceptionRateLimiterBucketSize ?? e.__exceptionRateLimiterBucketSize ?? 10
					};
				}(e)), {}, {
					refillInterval: 1e4,
					_logger: t
				}));
			}(this._instance.config.error_tracking, Dd), this._config = this._requiredConfig(), this.startIfEnabledOrStop();
		}
		_requiredConfig() {
			var e;
			let t = this._instance.config.capture_exceptions;
			return F(t) && F(this._remoteEnabled) && this._instance._shouldDisableFlags() && !((e = p._POSTHOG_REMOTE_CONFIG) != null && (e = e[this._instance.config.token]) != null && e.config) && (this._remoteEnabled = !!this._instance.get_property(ie)), function(e, t) {
				let n = {
					capture_unhandled_errors: !1,
					capture_unhandled_rejections: !1,
					capture_console_errors: !1
				};
				return P(e) ? U(U({}, n), e) : (F(e) ? t : e) ? U(U({}, n), {}, {
					capture_unhandled_errors: !0,
					capture_unhandled_rejections: !0
				}) : n;
			}(t, !1 !== this._remoteEnabled);
		}
		get isEnabled() {
			return !this._disposed && (this._config.capture_console_errors || this._config.capture_unhandled_errors || this._config.capture_unhandled_rejections);
		}
		startIfEnabledOrStop() {
			if (this.isEnabled) for (Dd.info("enabled"), this._startCapturing(); this._buffer.length && this.isEnabled && !this._isWaitingForRemoteConfig();) {
				let e = this._buffer.shift();
				e.consent === this._instance.consent.consent && e.cookielessMode === this._instance.config.cookieless_mode && this.captureException(e.properties, e.captureType, e.timestamp, e.capturedProperties, e.lastAttachedStep);
			}
			else this._stopCapturing(), this.reset();
		}
		_isWaitingForRemoteConfig() {
			return F(this._instance.config.capture_exceptions) && F(this._remoteEnabled);
		}
		reset() {
			this._buffer = [];
		}
		dispose() {
			this._disposed = !0, this._stopCapturing(), this.reset();
		}
		_stopCapturing() {
			var e, t, n;
			(e = this._unwrapOnError) == null || e.call(this), this._unwrapOnError = void 0, (t = this._unwrapUnhandledRejection) == null || t.call(this), this._unwrapUnhandledRejection = void 0, (n = this._unwrapConsoleError) == null || n.call(this), this._unwrapConsoleError = void 0;
		}
		onRemoteConfig(e) {
			var t;
			e.ok && "autocaptureExceptions" in e.config ? (this._remoteEnabled = !!e.config.autocaptureExceptions, (t = this._instance.persistence) == null || t.register({ $exception_capture_enabled_server_side: this._remoteEnabled })) : F(this._remoteEnabled) && (this._remoteEnabled = !!this._instance.get_property(ie)), this._config = this._requiredConfig(), this.startIfEnabledOrStop();
		}
		onConfigChange(e = {}, t) {
			([
				"property_denylist",
				"sanitize_properties",
				"mask_personal_data_properties",
				"custom_personal_data_properties",
				"disable_capture_url_hashes",
				"error_tracking"
			].some((t) => t in e) || "person_profiles" in e && e.person_profiles !== t?.person_profiles) && this.reset(), this._config = this._requiredConfig();
		}
		captureException(e, t, n, r, i) {
			try {
				var a;
				if (!this._instance.is_capturing()) return void this.reset();
				if (!this.isEnabled || t && !this._config[t]) return;
				if (this._isWaitingForRemoteConfig()) {
					if (100 > this._buffer.length) {
						let r = n ?? /* @__PURE__ */ new Date(), i = this._instance.exceptions?.prepareExceptionProperties(e, r);
						i && this._buffer.push({
							properties: e,
							capturedProperties: i.properties,
							lastAttachedStep: i.lastAttachedStep,
							timestamp: r,
							captureType: t,
							consent: this._instance.consent.consent,
							cookielessMode: this._instance.config.cookieless_mode
						});
					}
					return;
				}
				let l = (s = (o = e) == null || (c = o.$exception_list) == null || (c = c[0]) == null ? void 0 : c.type) ?? "Exception";
				if (this._rateLimiter.consumeRateLimit(l)) return void Dd.info("Skipping exception capture because of client rate limiting.", { exception: l });
				(a = this._instance.exceptions) == null || a.sendExceptionEvent(e, n, r, i);
			} catch {}
			var o, s, c;
		}
	},
	exceptions: class {
		constructor(e) {
			this._suppressionRules = [], this._errorPropertiesBuilder = pr(), this._instance = e, this._suppressionRules = this._instance.persistence?.get_property("$error_tracking_suppression_rules") ?? [], this._exceptionStepsConfig = ir(this._getExceptionStepsConfig()), this._exceptionStepsBuffer = new ar(this._exceptionStepsConfig);
		}
		onConfigChange() {
			this._exceptionStepsConfig = ir(this._getExceptionStepsConfig()), this._exceptionStepsBuffer.setConfig(this._exceptionStepsConfig);
		}
		onRemoteConfig(e) {
			if (!e.ok) return;
			let t = e.config;
			if (!("errorTracking" in t)) return;
			let n = t.errorTracking?.suppressionRules ?? [], r = t.errorTracking?.captureExtensionExceptions;
			this._suppressionRules = n, this._instance.persistence && this._instance.persistence.register({
				[sr]: this._suppressionRules,
				[cr]: r
			});
		}
		get _captureExtensionExceptions() {
			var e;
			let t = !!this._instance.get_property(cr);
			return (e = this._instance.config.error_tracking.captureExtensionExceptions ?? t) != null && e;
		}
		buildProperties(e, t) {
			return this._errorPropertiesBuilder.buildFromUnknown(e, {
				syntheticException: t?.syntheticException,
				mechanism: { handled: t?.handled }
			});
		}
		addExceptionStep(e, t) {
			this._exceptionStepsConfig.enabled && hr(this._exceptionStepsBuffer, e, t, np);
		}
		prepareExceptionProperties(e, t) {
			let n = !z(e.$exception_steps), r = this._hasExplicitRelease(e), i = gr(e, this._exceptionStepsConfig.enabled ? this._exceptionStepsBuffer : void 0, np, {
				hasExplicitRelease: r,
				configuredRelease: r ? void 0 : this._configuredReleaseProperties()
			}), a = !n && M(i.$exception_steps) ? i.$exception_steps : void 0, o = a?.length ? a[a.length - 1] : void 0;
			return {
				properties: this._instance.calculateEventProperties("$exception", i, t, void 0, !0),
				lastAttachedStep: o
			};
		}
		sendExceptionEvent(e, t, n, r) {
			try {
				let i = function(e, t, n) {
					if (z(e) || !M(e)) return;
					let r = e;
					return function(e, t, n) {
						if (e.length === 0) return !1;
						try {
							let n = e.reduce((e, { type: t, value: n }) => (I(t) && t.length > 0 && e.$exception_types.push(t), I(n) && n.length > 0 && e.$exception_values.push(n), e), {
								$exception_types: [],
								$exception_values: []
							});
							return t.some((e) => {
								let t = e.values.map((e) => {
									let t = mn[e.operator], r = n[e.key];
									if (!t || !r) return !1;
									let i = M(e.value) ? e.value : [e.value];
									return i.length > 0 && t(i, r);
								});
								return e.type === "OR" ? t.some(Boolean) : t.every(Boolean);
							});
						} catch (e) {
							return n.warn("Failed to evaluate suppression rules. Capturing the exception.", e), !1;
						}
					}(r, t.suppressionRules, n) ? {
						step: "Exception dropped: matched a suppression rule",
						log: "Skipping exception capture because a suppression rule matched"
					} : !t.captureExtensionExceptions && function(e) {
						let t = e.flatMap((e) => e.stacktrace?.frames ?? []), n = t.filter(({ filename: e }) => !!e && dr.some((t) => e.startsWith(t)));
						return n.length !== 0 && (!n.every(({ filename: e }) => !!e && e.startsWith(lr)) || e.some(({ type: e, value: t }) => e === "NoResponse" || I(t) && ur.some(({ value: e, exact: n }) => n ? t === e : t.includes(e))) && !t.some(({ in_app: e, filename: t }) => e && !t?.startsWith(lr)));
					}(r) ? {
						step: "Exception dropped: thrown by a browser extension",
						log: "Skipping exception capture because it was thrown by an extension"
					} : !t.captureExtensionExceptions && function(e) {
						return e.some(({ value: e }) => I(e) && fr.some((t) => e.includes(t)));
					}(r) ? {
						step: "Exception dropped: thrown by an injected browser script",
						log: "Skipping exception capture because it was thrown by an injected browser script"
					} : !t.capturePostHogExceptions && function(e) {
						var t, n, r;
						let i = ((t = e[0]) == null || (t = t.stacktrace) == null ? void 0 : t.frames) ?? [], a = i[i.length - 1];
						return (n = a == null || (r = a.filename) == null ? void 0 : r.includes("posthog.com/static")) != null && n;
					}(r) ? {
						step: "Exception dropped: thrown by the PostHog SDK",
						log: "Skipping exception capture because it was thrown by the PostHog SDK"
					} : void 0;
				}(e.$exception_list, {
					suppressionRules: this._suppressionRules,
					captureExtensionExceptions: this._captureExtensionExceptions,
					capturePostHogExceptions: !!this._instance.config.error_tracking.__capturePostHogExceptions
				}, np);
				if (i) return this._exceptionStepsConfig.enabled && hr(this._exceptionStepsBuffer, i.step, void 0, np), void np.info(i.log);
				let a = e;
				if (!n) {
					let t = this._hasExplicitRelease(e);
					a = gr(e, this._exceptionStepsConfig.enabled ? this._exceptionStepsBuffer : void 0, np, {
						hasExplicitRelease: t,
						configuredRelease: t ? void 0 : this._configuredReleaseProperties()
					});
				}
				try {
					let e = {
						_noTruncate: !0,
						_batchKey: "exceptionEvent",
						_originatedFromCaptureException: !0,
						timestamp: t
					}, i = n ? this._instance._captureEvent("$exception", a, e, n) : this._instance.capture("$exception", a, e);
					return i && (n ? r && this._exceptionStepsBuffer.clearThrough(r) : this._exceptionStepsBuffer.clear()), i;
				} catch (e) {
					mr(e) || np.error("Failed to capture exception event. Dropping this exception.", e), n || this._exceptionStepsBuffer.clear();
					return;
				}
			} catch (e) {
				mr(e) || np.error("Failed to process exception event. Ignoring this exception.", e);
				return;
			}
		}
		_getExceptionStepsConfig() {
			return this._instance.config.error_tracking?.exception_steps ?? {};
		}
		_hasExplicitRelease(e) {
			let t = (t) => e[t] ?? this._instance.getSessionProperty(t) ?? this._instance.get_property(t);
			return !(z(t("$release_id")) && (z(t("$app_namespace")) || z(t("$app_version")) && z(t("$app_build"))));
		}
		_configuredReleaseProperties() {
			let e = this._instance.config.error_tracking?.release;
			if (!P(e)) return;
			let t = (e) => I(e) && e.trim() || void 0, n = t(e.id);
			if (n && F(e.name) && F(e.version) && F(e.build)) return { $release_id: n };
			let r = t(e.name), i = t(e.version);
			if (F(e.id) && r && i) {
				let n = t(e.build);
				return U({
					$app_namespace: r,
					$app_version: i
				}, n ? { $app_build: n } : {});
			}
		}
	},
	productTours: class {
		get _persistence() {
			return this._instance.persistence;
		}
		constructor(e) {
			this._productTourManager = null, this._cachedTours = null, this._instance = e;
		}
		initialize() {
			this.loadIfEnabled();
		}
		onRemoteConfig(e) {
			if (!e.ok) return;
			let t = e.config;
			if ("productTours" in t) {
				var n;
				if (this._persistence && this._persistence.register({ [ii]: !!t.productTours }), !Jd(this._instance)) return !this._productTourManager && z(this._persistence?.props.ph_product_tours) || qd.info("product tours disabled; stopping and clearing cached tours"), (n = this._productTourManager) == null || n.stop(), this._productTourManager = null, void this.clearCache();
				this.loadIfEnabled();
			}
		}
		loadIfEnabled() {
			!this._productTourManager && Jd(this._instance) && this._loadScript(() => this._startProductTours());
		}
		_loadScript(e) {
			var t;
			p.__PosthogExtensions__?.generateProductTours ? e() : (t = m(this._instance)) == null || t(this._instance, "product-tours", (t) => {
				t ? qd.error("Could not load product tours script", t) : e();
			});
		}
		_startProductTours() {
			var e;
			!this._productTourManager && (e = p.__PosthogExtensions__) != null && e.generateProductTours && (this._productTourManager = p.__PosthogExtensions__.generateProductTours(this._instance, !0));
		}
		getProductTours(e, t = !1) {
			if (M(this._cachedTours) && !t) return void e(this._cachedTours, { isLoaded: !0 });
			let n = this._persistence;
			if (n) {
				let r = n.props[di];
				if (M(r) && !t) return this._cachedTours = r, void e(r, { isLoaded: !0 });
			}
			this._instance._send_request({
				url: this._instance.requestRouter.endpointFor("api", `/api/product_tours/?token=${this._instance.config.token}`),
				method: "GET",
				timestampMode: "query",
				callback: (t) => {
					if (!Jd(this._instance)) return void e([], { isLoaded: !0 });
					let r = t.statusCode;
					if (r !== 200 || !t.json) {
						let n = `Product Tours API could not be loaded, status: ${r}`;
						r === 0 ? t.error || qd.warn(n) : qd.error(n), e([], {
							isLoaded: !1,
							error: n
						});
						return;
					}
					let i = M(t.json.product_tours) ? t.json.product_tours : [];
					this._cachedTours = i, n && n.register({ [di]: i }), e(i, { isLoaded: !0 });
				}
			});
		}
		getActiveProductTours(e) {
			z(this._productTourManager) ? e([], {
				isLoaded: !1,
				error: "Product tours not loaded"
			}) : this._productTourManager.getActiveProductTours(e);
		}
		showProductTour(e) {
			var t;
			(t = this._productTourManager) == null || t.showTourById(e);
		}
		previewTour(e) {
			this._productTourManager ? this._productTourManager.previewTour(e) : this._loadScript(() => {
				var t;
				this._startProductTours(), (t = this._productTourManager) == null || t.previewTour(e);
			});
		}
		dismissProductTour() {
			var e;
			(e = this._productTourManager) == null || e.dismissTour("user_clicked_skip");
		}
		nextStep() {
			var e;
			(e = this._productTourManager) == null || e.nextStep();
		}
		previousStep() {
			var e;
			(e = this._productTourManager) == null || e.previousStep();
		}
		clearCache() {
			var e;
			this._cachedTours = null, (e = this._persistence) == null || e.unregister("ph_product_tours");
		}
		resetTour(e) {
			var t;
			(t = this._productTourManager) == null || t.resetTour(e);
		}
		resetAllTours() {
			var e;
			(e = this._productTourManager) == null || e.resetAllTours();
		}
		cancelPendingTour(e) {
			var t;
			(t = this._productTourManager) == null || t.cancelPendingTour(e);
		}
	},
	siteApps: class {
		constructor(e) {
			this._instance = e, this._siteAppElementPatchCount = 0, this._bufferedInvocations = [], this.apps = {};
		}
		get isEnabled() {
			return !!this._instance.config.opt_in_site_apps && !this._instance.config.require_subresource_integrity;
		}
		_eventCollector(e, t) {
			if (!t) return;
			let n = this.globalsForEvent(t);
			this._bufferedInvocations.push(n), this._bufferedInvocations.length > 1e3 && (this._bufferedInvocations = this._bufferedInvocations.slice(10));
		}
		get siteAppLoaders() {
			var e;
			return (e = p._POSTHOG_REMOTE_CONFIG) == null || (e = e[this._instance.config.token]) == null ? void 0 : e.siteApps;
		}
		initialize() {
			if (this._instance.config.opt_in_site_apps && !this.isEnabled && Xd.critical("opt_in_site_apps is ignored: require_subresource_integrity disables site apps"), this.isEnabled) {
				let e = this._instance._addCaptureHook(this._eventCollector.bind(this));
				this._stopBuffering = () => {
					e(), this._bufferedInvocations = [], this._stopBuffering = void 0;
				};
			}
		}
		globalsForEvent(e) {
			if (!e) throw Error("Event payload is required");
			let t = {}, n = this._instance.get_property("$groups") || [], r = this._instance.get_property("$stored_group_properties") || {};
			for (let [e, i] of Object.entries(r)) t[e] = {
				id: n[e],
				type: e,
				properties: i
			};
			let { $set_once: i, $set: a } = e;
			return {
				event: U(U({}, $i(e, Yd)), {}, {
					properties: U(U(U({}, e.properties), a ? { $set: U(U({}, e.properties?.$set ?? {}), a) } : {}), i ? { $set_once: U(U({}, e.properties?.$set_once ?? {}), i) } : {}),
					elements_chain: e.properties?.$elements_chain ?? "",
					distinct_id: e.properties?.distinct_id
				}),
				person: { properties: this._instance.get_property("$stored_person_properties") },
				groups: t
			};
		}
		_prepareElementForSiteApp(e) {
			let t = e.tagName?.toLowerCase();
			return t === "style" && this._instance.config.prepare_external_dependency_stylesheet ? this._instance.config.prepare_external_dependency_stylesheet(e) || (Xd.error("prepare_external_dependency_stylesheet returned null"), null) : t === "script" && this._instance.config.prepare_external_dependency_script ? this._instance.config.prepare_external_dependency_script(e) || (Xd.error("prepare_external_dependency_script returned null"), null) : e;
		}
		_patchSiteAppElementInsertionMethods() {
			var e;
			if (!this._instance.config.prepare_external_dependency_stylesheet && !this._instance.config.prepare_external_dependency_script) return () => {};
			let t = a?.defaultView, n = t == null || (e = t.Node) == null ? void 0 : e.prototype;
			if (!t || !n) return () => {};
			if (this._siteAppElementPatchCount++, this._restoreSiteAppElementPatches) return this._releaseSiteAppElementPatches();
			let r = [], i = this, o = /* @__PURE__ */ new WeakSet(), s = (e, t, n) => {
				if (!e?.[t]) return;
				let i = e[t];
				e[t] = n(i), r.push(() => {
					e[t] = i;
				});
			}, c = (e) => {
				if (o.has(e)) return e;
				let t = i._prepareElementForSiteApp(e);
				return t && o.add(t), t;
			}, l = (e) => e.map((e) => typeof e == "string" ? e : c(e)).filter((e) => !R(e));
			return s(n, "appendChild", (e) => function(t) {
				let n = c(t);
				return n ? e.call(this, n) : t;
			}), s(n, "insertBefore", (e) => function(t, n) {
				let r = c(t);
				return r ? e.call(this, r, n) : t;
			}), s(n, "replaceChild", (e) => function(t, n) {
				let r = c(t);
				return r ? e.call(this, r, n) : n;
			}), [
				t.Element?.prototype,
				t.Document?.prototype,
				t.DocumentFragment?.prototype
			].forEach((e) => {
				s(e, "append", (e) => function(...t) {
					return e.apply(this, l(t));
				}), s(e, "prepend", (e) => function(...t) {
					return e.apply(this, l(t));
				});
			}), [
				t.Element?.prototype,
				t.CharacterData?.prototype,
				t.DocumentType?.prototype
			].forEach((e) => {
				s(e, "before", (e) => function(...t) {
					return e.apply(this, l(t));
				}), s(e, "after", (e) => function(...t) {
					return e.apply(this, l(t));
				}), s(e, "replaceWith", (e) => function(...t) {
					let n = l(t);
					return t.length && !n.length ? void 0 : e.apply(this, n);
				});
			}), s(t.Element?.prototype, "insertAdjacentElement", (e) => function(t, n) {
				let r = c(n);
				return r ? e.call(this, t, r) : null;
			}), this._restoreSiteAppElementPatches = () => {
				r.forEach((e) => e()), this._restoreSiteAppElementPatches = void 0;
			}, this._releaseSiteAppElementPatches();
		}
		_releaseSiteAppElementPatches() {
			let e = !1;
			return () => {
				var t;
				e || (e = !0, this._siteAppElementPatchCount--, this._siteAppElementPatchCount === 0 && ((t = this._restoreSiteAppElementPatches) == null || t.call(this)));
			};
		}
		_runWithPreparedSiteAppElements(e, t = !0) {
			let n = this._patchSiteAppElementInsertionMethods();
			try {
				let r = e(n);
				return t && n(), r;
			} catch (e) {
				throw n(), e;
			}
		}
		setupSiteApp(e) {
			let t = this.apps[e.id], n = () => {
				var n;
				!t.errored && this._bufferedInvocations.length && (Xd.info(`Processing ${this._bufferedInvocations.length} events for site app with id ${e.id}`), this._bufferedInvocations.forEach((e) => this._runWithPreparedSiteAppElements(() => t.processEvent?.call(t, e))), t.processedBuffer = !0), Object.values(this.apps).every((e) => e.processedBuffer || e.errored) && ((n = this._stopBuffering) == null || n.call(this));
			}, r = !1, i = (i) => {
				t.errored = !i, t.loaded = !0, Xd.info(`Site app with id ${e.id} ${i ? "loaded" : "errored"}`), r && n();
			};
			try {
				let { processEvent: n } = this._runWithPreparedSiteAppElements((t) => e.init({
					posthog: this._instance,
					callback(e) {
						t(), i(e);
					}
				}), !1);
				n && (t.processEvent = n), r = !0;
			} catch (t) {
				Xd.error(Zd + e.id, t), i(!1);
			}
			if (r && t.loaded) try {
				n();
			} catch (n) {
				Xd.error(`Error while processing buffered events PostHog app with config id ${e.id}`, n), t.errored = !0;
			}
		}
		_setupSiteApps() {
			let e = this.siteAppLoaders || [];
			for (let t of e) this.apps[t.id] = {
				id: t.id,
				loaded: !1,
				errored: !1,
				processedBuffer: !1
			};
			for (let t of e) this.setupSiteApp(t);
		}
		_onCapturedEvent(e) {
			if (Object.keys(this.apps).length === 0) return;
			let t = this.globalsForEvent(e);
			for (let n of Object.values(this.apps)) try {
				this._runWithPreparedSiteAppElements(() => n.processEvent?.call(n, t));
			} catch (t) {
				Xd.error(`Error while processing event ${e.event} for site app ${n.id}`, t);
			}
		}
		onRemoteConfig(e) {
			var t;
			if (this.siteAppLoaders?.length) return this.isEnabled ? (this._setupSiteApps(), void this._instance.on("eventCaptured", (e) => this._onCapturedEvent(e))) : void Xd.error("PostHog site apps are disabled. Enable the \"opt_in_site_apps\" config to proceed.");
			if ((t = this._stopBuffering) == null || t.call(this), !e.ok) return;
			let n = e.config;
			if (n.siteApps?.length) {
				if (this.isEnabled) for (let { id: e, url: t } of n.siteApps) {
					var r, i;
					p[`__$$ph_site_app_${e}`] = this._instance, (r = p.__PosthogExtensions__) == null || (i = r.loadSiteApp) == null || i.call(r, this._instance, t, (t) => {
						if (t) return Xd.error(Zd + e, t);
					});
				}
				else Xd.error("PostHog site apps are disabled. Enable the \"opt_in_site_apps\" config to proceed.");
			}
		}
	},
	surveys: class extends af {
		constructor(e) {
			super(new of(e));
		}
	},
	tracingHeaders: class {
		constructor(e) {
			this._instance = e, this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0, this._hostnamesForPatch = void 0, this._patchedHostnames = void 0, this._traceparentTargetsForPatch = [], this._currentDistinctId = () => es(this._instance.config, this._instance.consent) ? Ti : this._instance.get_distinct_id(), this._getSessionManager = () => es(this._instance.config, this._instance.consent) ? void 0 : this._instance.sessionManager, this._startCapturing = () => {
				let { hostnames: e, traceparentTargets: t } = this._syncForPatch();
				var n, r;
				e || t ? (e || M(this._hostnamesForPatch) || (this._hostnamesForPatch = []), this._patchedHostnames !== this._hostnamesForPatch && (this._stopCapturing(), this._patchedHostnames = this._hostnamesForPatch), F(this._restoreXHRPatch) && (this._restoreXHRPatch = (n = p.__PosthogExtensions__) == null || (n = n.tracingHeadersPatchFns) == null ? void 0 : n._patchXHR(this._hostnamesForPatch, this._currentDistinctId, this._instance.sessionManager, this._traceparentTargetsForPatch, this._getSessionManager)), F(this._restoreFetchPatch) && (this._restoreFetchPatch = (r = p.__PosthogExtensions__) == null || (r = r.tracingHeadersPatchFns) == null ? void 0 : r._patchFetch(this._hostnamesForPatch, this._currentDistinctId, this._instance.sessionManager, this._traceparentTargetsForPatch, this._getSessionManager))) : this._stopCapturing();
			};
		}
		initialize() {
			this.startIfEnabledOrStop();
		}
		_loadScript(e) {
			var t;
			p.__PosthogExtensions__?.tracingHeadersPatchFns ? e() : (t = m(this._instance)) == null || t(this._instance, "tracing-headers", (t) => {
				if (t) return Md.error("failed to load script", t);
				e();
			});
		}
		_getConfiguredHostnames() {
			return this._instance.config.tracing_headers ?? this._instance.config.addTracingHeaders ?? this._instance.config.__add_tracing_headers;
		}
		_syncHostnamesForPatch() {
			let e = this._getConfiguredHostnames();
			return M(e) ? (M(this._hostnamesForPatch) ? this._hostnamesForPatch.splice(0, this._hostnamesForPatch.length, ...e) : this._hostnamesForPatch = [...e], e.length > 0 ? this._hostnamesForPatch : void 0) : !M(this._hostnamesForPatch) || (this._hostnamesForPatch.splice(0), e) ? (this._hostnamesForPatch = e || void 0, this._hostnamesForPatch) : void 0;
		}
		_syncTraceparentTargetsForPatch() {
			let e = this._instance.config.trace_propagation_targets, t = M(e) ? e.filter((e) => I(e) && !!e) : [];
			return this._traceparentTargetsForPatch.splice(0, this._traceparentTargetsForPatch.length, ...t), t.length > 0 ? this._traceparentTargetsForPatch : void 0;
		}
		_syncForPatch() {
			return {
				hostnames: this._syncHostnamesForPatch(),
				traceparentTargets: this._syncTraceparentTargetsForPatch()
			};
		}
		_stopCapturing() {
			var e, t;
			(e = this._restoreXHRPatch) == null || e.call(this), (t = this._restoreFetchPatch) == null || t.call(this), this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0;
		}
		startIfEnabledOrStop() {
			let { hostnames: e, traceparentTargets: t } = this._syncForPatch();
			e || t ? this._loadScript(this._startCapturing) : this._stopCapturing();
		}
	},
	toolbar: class {
		constructor(e) {
			this.instance = e;
		}
		initialize() {
			return this.maybeLoadToolbar();
		}
		maybeLoadToolbar(e = void 0, t = void 0, r = void 0) {
			if (Do(this.instance.config) || !n || !a) return !1;
			e ??= n.location, r ??= n.history;
			try {
				if (!t) {
					try {
						n.localStorage.setItem("test", "test"), n.localStorage.removeItem("test");
					} catch {
						return !1;
					}
					t = n?.localStorage;
				}
				let i = ((e, t, n, r, i) => {
					let a = t ? sf(() => atob(decodeURIComponent(t))) || sf(() => decodeURIComponent(t)) : null, o;
					return a && a.action === "ph_authorize" ? (o = a, o.source = "url", Object.keys(o).length > 0 && (a.desiredHash ? n.hash = a.desiredHash : i ? i.replaceState(i.state, "", n.pathname + n.search) : n.hash = "")) : (o = JSON.parse(r.getItem("_postHogToolbarParams") || "{}"), o.source = "localstorage", delete o.userIntent), o.token && o.token === e ? o : void 0;
				})(this.instance.config.token, uf || yc(e.hash, "__posthog") || yc(e.hash, "state"), e, t, r);
				return !!i && (this.loadToolbar(i), !0);
			} catch {
				return !1;
			}
		}
		loadToolbar(e) {
			let t = this.instance.requestRouter.region === "custom" && this.instance.config.advanced_disable_toolbar_metrics;
			return lf(U(U({ token: this.instance.config.token }, e), {}, { apiURL: this.instance.requestRouter.endpointFor("ui") }, t ? { instrument: !1 } : {}), this.instance, df, (e) => m(this.instance)?.(this.instance, "toolbar", e), (e) => q(n, "turbolinks:load", e));
		}
		_loadEditor(e) {
			return this.loadToolbar(e);
		}
		maybeLoadEditor(e = void 0, t = void 0, n = void 0) {
			return this.maybeLoadToolbar(e, t, n);
		}
	},
	experiments: class e {
		get _config() {
			return this._instance.config;
		}
		constructor(t) {
			this._instance = t, this.getWebExperimentsAndEvaluateDisplayLogic = (t = !1) => {
				this.getWebExperiments((t) => {
					e._logInfo("retrieved web experiments from the server"), this._flagToExperiments = /* @__PURE__ */ new Map(), t.forEach((t) => {
						if (t.feature_flag_key) {
							var n;
							this._flagToExperiments && (e._logInfo("setting flag key ", t.feature_flag_key, " to web experiment ", t), (n = this._flagToExperiments) == null || n.set(t.feature_flag_key, t));
							let r = this._instance.getFeatureFlag(t.feature_flag_key);
							I(r) && t.variants[r] && this._applyVariantForFlag(t, r);
						} else if (t.variants) for (let n in t.variants) {
							let r = t.variants[n];
							e._matchesTestVariant(r, this._instance) && this._applyTransforms(t.name, n, r.transforms);
						}
					});
				}, t);
			}, this._instance.onFeatureFlags((e) => {
				this.onFeatureFlags(e);
			});
		}
		initialize() {}
		onFeatureFlags(t) {
			if (this._is_bot()) e._logInfo(km);
			else if (!this._config.disable_web_experiments) {
				if (z(this._flagToExperiments)) return this._flagToExperiments = /* @__PURE__ */ new Map(), this.loadIfEnabled(), void this.previewWebExperiment();
				e._logInfo("applying feature flags", t), t.forEach((e) => {
					if (this._flagToExperiments && this._flagToExperiments?.has(e)) {
						let t = this._instance.getFeatureFlag(e), n = this._flagToExperiments?.get(e);
						t && n != null && n.variants[t] && this._applyVariantForFlag(n, t);
					}
				});
			}
		}
		previewWebExperiment() {
			let t = e.getWindowLocation();
			if (t?.search) {
				let n = vc(t?.search, "__experiment_id"), r = vc(t?.search, "__experiment_variant");
				n && r && (e._logInfo(`previewing web experiments ${n} && ${r}`), this.getWebExperiments((e) => {
					this._showPreviewWebExperiment(parseInt(n), r, e);
				}, !1, !0));
			}
		}
		loadIfEnabled() {
			this._config.disable_web_experiments || this.getWebExperimentsAndEvaluateDisplayLogic();
		}
		getWebExperiments(e, t, n) {
			if (this._config.disable_web_experiments && !n) return e([]);
			let r = this._instance.get_property("$web_experiments");
			if (r && !t) return e(r);
			this._instance._send_request({
				url: this._instance.requestRouter.endpointFor("api", `/api/web_experiments/?token=${this._config.token}`),
				method: "GET",
				timestampMode: "query",
				callback: (t) => e(t.statusCode === 200 && t.json && t.json.experiments || [])
			});
		}
		_showPreviewWebExperiment(t, n, r) {
			let i = r.filter((e) => e.id === t);
			i && i.length > 0 && (e._logInfo(`Previewing web experiment [${i[0].name}] with variant [${n}]`), this._applyTransforms(i[0].name, n, i[0].variants[n].transforms));
		}
		_applyVariantForFlag(t, n) {
			let r = t.variants[n];
			e._matchUrlConditions(r, this._instance) ? this._applyTransforms(t.name, n, r.transforms) : e._logInfo(`skipping variant ${n} of experiment ${t.name} because this page does not match its url conditions`);
		}
		static _matchesTestVariant(t, n) {
			return !z(t.conditions) && e._matchUrlConditions(t, n) && e._matchUTMConditions(t);
		}
		static _matchUrlConditions(t, n) {
			if (z(t.conditions) || z(t.conditions?.url)) return !0;
			let r = e.getWindowLocation();
			if (r) {
				let e = ns(n, r.href);
				return !t.conditions?.url || Mm[t.conditions?.urlMatchType ?? "icontains"](t.conditions.url, e);
			}
			return !1;
		}
		static getWindowLocation() {
			return n?.location;
		}
		static _matchUTMConditions(e) {
			if (z(e.conditions) || z(e.conditions?.utm)) return !0;
			let t = Cc();
			if (t.utm_source) {
				var n, r, i, a, o, s, c, l;
				let u = !((n = e.conditions) != null && (n = n.utm) != null && n.utm_campaign) || ((r = e.conditions) == null || (r = r.utm) == null ? void 0 : r.utm_campaign) == t.utm_campaign, d = !((i = e.conditions) != null && (i = i.utm) != null && i.utm_source) || ((a = e.conditions) == null || (a = a.utm) == null ? void 0 : a.utm_source) == t.utm_source, f = !((o = e.conditions) != null && (o = o.utm) != null && o.utm_medium) || ((s = e.conditions) == null || (s = s.utm) == null ? void 0 : s.utm_medium) == t.utm_medium, p = !((c = e.conditions) != null && (c = c.utm) != null && c.utm_term) || ((l = e.conditions) == null || (l = l.utm) == null ? void 0 : l.utm_term) == t.utm_term;
				return u && f && p && d;
			}
			return !1;
		}
		static _logInfo(e, ...t) {
			W.info(`[WebExperiments] ${e}`, t);
		}
		static _logWarn(e, ...t) {
			W.warn(`[WebExperiments] ${e}`, t);
		}
		static _sanitizeLinkTargets(t) {
			(t.namespaceURI === "http://www.w3.org/1999/xhtml" && t.localName === "template" ? t.content : t).querySelectorAll("a[target], template").forEach((t) => {
				if (t.localName === "template") return void (t.namespaceURI === "http://www.w3.org/1999/xhtml" && e._sanitizeLinkTargets(t));
				if (t.namespaceURI !== "http://www.w3.org/1999/xhtml" || t.getAttribute("target")?.toLowerCase() !== "_blank") return void t.removeAttribute("target");
				let n = (t.getAttribute("rel") || "").split(/\s+/).filter((e) => e && !/^(opener|noopener)$/i.test(e));
				n.push("noopener"), t.setAttribute("rel", n.join(" "));
			});
		}
		_applyTransforms(t, n, r) {
			this._is_bot() ? e._logInfo(km) : n === "control" ? e._logInfo("Control variants leave the page unmodified.") : r.forEach((r) => {
				if (r.selector) {
					e._logInfo(`applying transform of variant ${n} for experiment ${t} `, r);
					let i = document?.querySelectorAll(r.selector);
					if (!i?.length) return void e._logWarn(`no element on this page matches selector ${r.selector} of variant ${n} for experiment ${t}`);
					let a = /* @__PURE__ */ new Map();
					i?.forEach((t) => {
						if (t.localName.toLowerCase() === "script") return;
						let n = t;
						if (r.html) {
							let i = t.namespaceURI === "http://www.w3.org/1998/Math/MathML" && t.localName === "annotation-xml" && t.getAttribute("encoding")?.toLowerCase() || "", o = JSON.stringify([
								t.namespaceURI,
								t.localName,
								i
							]), s = a.get(o);
							if (z(s)) {
								let n = jm ??= Om(), c = t.ownerDocument.implementation.createHTMLDocument(""), l = c.createElementNS(t.namespaceURI, t.localName);
								i && l.setAttribute("encoding", i);
								let u = c.createRange();
								u.selectNodeContents(l);
								let d = t.namespaceURI === "http://www.w3.org/2000/svg" && /^(foreignObject|desc|title)$/.test(t.localName) || /^(text\/html|application\/xhtml\+xml)$/.test(i) ? "http://www.w3.org/1999/xhtml" : t.namespaceURI, f = u.createContextualFragment(r.html);
								t.namespaceURI === "http://www.w3.org/1998/Math/MathML" && /^(mi|mo|mn|ms|mtext)$/.test(t.localName) ? (l.appendChild(f), n.sanitize(l, U(U({}, Am), {}, {
									NAMESPACE: d || void 0,
									IN_PLACE: !0
								}))) : (l.namespaceURI === "http://www.w3.org/1999/xhtml" && l.localName === "template" ? l.content : l).appendChild(n.sanitize(f, U(U({}, Am), {}, {
									NAMESPACE: d || void 0,
									RETURN_DOM_FRAGMENT: !0
								}))), e._sanitizeLinkTargets(l), s = l.innerHTML, a.set(o, s);
							}
							n.innerHTML = s;
						}
						r.css && n.setAttribute("style", r.css);
					});
				}
			});
		}
		_is_bot() {
			return i && this._instance ? _u(i, this._config.custom_blocked_useragents) : void 0;
		}
	},
	conversations: class {
		constructor(e) {
			this._instance = e, this._isConversationsEnabled = void 0, this._conversationsManager = null, this._isInitializing = !1, this._remoteConfig = null, this._loadFailed = !1, this._resetGeneration = 0, this._pendingPanelAction = null, this._theme = null;
		}
		initialize() {
			this.loadIfEnabled();
		}
		onRemoteConfig(e) {
			if (this._instance.config.disable_conversations) return void (this._pendingPanelAction = null);
			if (this._remoteConfigSuccessful = e.ok, !e.ok) return;
			let t = e.config.conversations;
			z(t) ? this._pendingPanelAction = null : (V(t) ? this._isConversationsEnabled = t : (this._isConversationsEnabled = t.enabled, this._remoteConfig = t), this._isConversationsEnabled || (this._pendingPanelAction = null), this.loadIfEnabled());
		}
		reset() {
			var e;
			(e = this._conversationsManager) == null || e.reset(), this._conversationsManager = null, this._resetGeneration++, this._isConversationsEnabled = void 0, this._remoteConfig = null, this._remoteConfigSuccessful = void 0, this._loadFailed = !1, this._pendingPanelAction = null;
		}
		loadIfEnabled() {
			if (this._conversationsManager || this._isInitializing || this._instance.config.disable_conversations || Do(this._instance.config) || this._instance.config.cookieless_mode && this._instance.consent.isOptedOut()) return;
			let e = p?.__PosthogExtensions__;
			if (e && !F(this._isConversationsEnabled) && this._isConversationsEnabled) {
				if (this._remoteConfig && this._remoteConfig.token) {
					this._isInitializing = !0;
					try {
						let t = e.initConversations;
						if (t) return this._completeInitialization(t), void (this._isInitializing = !1);
						let n = m(this._instance);
						if (!n) return void this._handleLoadError(Br);
						let r = this._resetGeneration;
						n(this._instance, "conversations", (t) => {
							if (r !== this._resetGeneration) return this._isInitializing = !1, void this.loadIfEnabled();
							t || !e.initConversations ? this._handleLoadError("Could not load conversations script", t) : this._completeInitialization(e.initConversations), this._isInitializing = !1;
						});
					} catch (e) {
						this._handleLoadError("Error initializing conversations", e), this._isInitializing = !1;
					}
				} else Nm.error("Conversations enabled but missing token in remote config.");
			}
		}
		_completeInitialization(e) {
			if (this._remoteConfig) {
				try {
					this._conversationsManager = e(this._remoteConfig, this._instance), this._loadFailed = !1, Nm.info("Conversations loaded successfully");
				} catch (e) {
					this._handleLoadError("Error completing conversations initialization", e);
					return;
				}
				this._theme && this._conversationsManager.setTheme(this._theme), this._applyPendingPanelAction();
			} else Nm.error("Cannot complete initialization: remote config is null");
		}
		_applyPendingPanelAction() {
			let e = this._pendingPanelAction;
			this._pendingPanelAction = null, this._conversationsManager && e && (e === "open" ? this._conversationsManager.open() : this._conversationsManager.close());
		}
		_handleLoadError(e, t) {
			Nm.error(e, t), this._conversationsManager = null, this._isInitializing = !1, this._loadFailed = !0;
		}
		show() {
			this._conversationsManager ? this._conversationsManager.show() : Nm.warn("Conversations not loaded yet.");
		}
		hide() {
			this._pendingPanelAction === "open" && (this._pendingPanelAction = null), this._conversationsManager && this._conversationsManager.hide();
		}
		open() {
			this._conversationsManager ? (this._pendingPanelAction = null, this._conversationsManager.open()) : this._pendingPanelAction = "open";
		}
		close() {
			this._conversationsManager ? (this._pendingPanelAction = null, this._conversationsManager.close()) : this._pendingPanelAction = "close";
		}
		setTheme(e) {
			var t;
			this._theme = U(U(U({}, this._theme), e), {}, { dark: U(U({}, this._theme?.dark), e?.dark) }), (t = this._conversationsManager) == null || t.setTheme(e);
		}
		isAvailable() {
			return !0 === this._isConversationsEnabled && !R(this._conversationsManager);
		}
		getUnavailableReason() {
			return this.isAvailable() ? null : this._instance.config.disable_conversations ? "disabled_by_config" : Do(this._instance.config) ? "disabled_for_toolbar" : this._instance.config.cookieless_mode && this._instance.consent.isOptedOut() ? "consent_opted_out" : !1 === this._remoteConfigSuccessful ? "remote_config_failed" : F(this._isConversationsEnabled) ? this._remoteConfigSuccessful ? "disabled_in_project" : "remote_config_pending" : this._isConversationsEnabled ? z(this._remoteConfig) || !this._remoteConfig.token ? "missing_token" : p?.__PosthogExtensions__ ? this._isInitializing ? "initializing" : this._loadFailed ? "load_failed" : "not_loaded" : "extensions_unavailable" : "disabled_in_project";
		}
		isVisible() {
			var e;
			return (e = this._conversationsManager?.isVisible()) != null && e;
		}
		sendMessage(e, t, n) {
			var r = this;
			return H(function* () {
				return r._conversationsManager ? r._conversationsManager.sendMessage(e, t, n) : (Nm.warn(Pm), null);
			})();
		}
		getMessages(e, t) {
			var n = this;
			return H(function* () {
				return n._conversationsManager ? n._conversationsManager.getMessages(e, t) : (Nm.warn(Pm), null);
			})();
		}
		markAsRead(e) {
			var t = this;
			return H(function* () {
				return t._conversationsManager ? t._conversationsManager.markAsRead(e) : (Nm.warn(Pm), null);
			})();
		}
		getTickets(e) {
			var t = this;
			return H(function* () {
				return t._conversationsManager ? t._conversationsManager.getTickets(e) : (Nm.warn(Pm), null);
			})();
		}
		requestRestoreLink(e) {
			var t = this;
			return H(function* () {
				return t._conversationsManager ? t._conversationsManager.requestRestoreLink(e) : (Nm.warn(Pm), null);
			})();
		}
		restoreFromToken(e) {
			var t = this;
			return H(function* () {
				return t._conversationsManager ? t._conversationsManager.restoreFromToken(e) : (Nm.warn(Pm), null);
			})();
		}
		restoreFromUrlToken() {
			var e = this;
			return H(function* () {
				return e._conversationsManager ? e._conversationsManager.restoreFromUrlToken() : (Nm.warn(Pm), null);
			})();
		}
		getCurrentTicketId() {
			return this._conversationsManager?.getCurrentTicketId() ?? null;
		}
		getWidgetSessionId() {
			return this._conversationsManager?.getWidgetSessionId() ?? null;
		}
		_onIdentityChanged() {
			var e;
			(e = this._conversationsManager) == null || e.setIdentity();
		}
		_onIdentityCleared() {
			var e;
			(e = this._conversationsManager) == null || e.clearIdentity();
		}
	},
	logs: class extends Vm {
		constructor(e) {
			super({
				get() {
					var t;
					return e == null || (t = e.config) == null ? void 0 : t.logs;
				},
				captureHintKey: ai,
				get remoteConfigWillArrive() {
					var t;
					return !e._shouldDisableFlags?.call(e) || !!((t = p._POSTHOG_REMOTE_CONFIG) != null && (t = t[e.config.token]) != null && t.config);
				}
			}, () => function(e) {
				var t;
				let n = {};
				if (n.distinctId = e.get_distinct_id(), e.sessionManager) {
					let { sessionId: t, windowId: r, sessionStartTimestamp: i, lastActivityTimestamp: a } = e.sessionManager.checkAndGetSessionAndWindowId(!0);
					n.sessionId = t, n.windowId = r, z(i) || (n.sessionStartTimestamp = i), z(a) || (n.lastActivityTimestamp = a);
				}
				if (p != null && (t = p.location) != null && t.href && (n.currentUrl = e.config.disable_capture_url_hashes ? Ut(p.location.href) : p.location.href), e.featureFlags) {
					let t = e.featureFlags.getFlags();
					t && t.length > 0 && (n.activeFeatureFlags = t);
				}
				return n;
			}(e)), this._instance = e, this.name = Uu, this._listenForReconnect();
		}
		get _isRequestReady() {
			return this._instance.__loaded;
		}
		_getConsoleLoader() {
			let e = yo("[logs]"), t = p?.__PosthogExtensions__;
			if (!t) return void e.error("PostHog Extensions not found.");
			let n = m(this._instance);
			if (n) return (e) => {
				n(this._instance, "logs", (n) => {
					let r = t.logs;
					e(n, r?.initializeLogs ? {
						initialize: (e) => r.initializeLogs(e),
						replay(e, t) {
							return r.replayConsoleBuffer?.call(r, e, t);
						}
					} : void 0);
				});
			};
			e.error(Br);
		}
	},
	metrics: class {
		constructor(e) {
			this._instance = e, this._logger = yo("[metrics]"), this._disposed = !1, this._visibilityListening = !1, this._onVisibilityChange = () => {
				a?.visibilityState === "hidden" && this.flush();
			};
		}
		initialize() {
			this.onConfigChange(), this._disposed || this._visibilityListening || !(a != null && a.addEventListener) || (q(a, "visibilitychange", this._onVisibilityChange), this._visibilityListening = !0);
		}
		onConfigChange() {
			if (this._disposed) return;
			let e = !!this._instance.config.metrics?.network;
			e && !this._stopNetworkMetrics ? this._stopNetworkMetrics = ((e) => {
				let t = !0, n = () => t ? ((e) => {
					let t = e.config.metrics?.network;
					return !0 === t ? {} : t || void 0;
				})(e) : void 0, r = Xm(e, n), i = Zm(e, n);
				return () => {
					t = !1, r(), i();
				};
			})(this._instance) : !e && this._stopNetworkMetrics && (this._stopNetworkMetrics(), this._stopNetworkMetrics = void 0);
		}
		_getCore() {
			var e;
			if (this._disposed) return;
			let t = (e = this._instance) == null || (e = e.config) == null ? void 0 : e.metrics;
			if (!this._core || this._resolvedFrom !== t) {
				var n;
				(n = this._core) == null || n.reset(), this._resolvedFrom = t;
				let e = function(e) {
					let t = e?.resourceAttributes;
					return {
						serviceName: t?.["service.name"] ?? e?.serviceName,
						serviceVersion: t?.["service.version"] ?? e?.serviceVersion,
						environment: t?.["deployment.environment"] ?? e?.environment,
						resourceAttributes: t,
						beforeSend: e?.beforeSend,
						flushIntervalMs: e?.flushIntervalMs ?? 1e4,
						maxSeriesPerFlush: e?.maxSeriesPerFlush ?? 1e3
					};
				}(t);
				F(t?.flushIntervalMs) && (e.flushIntervalMs = 6e4), this._core = new mo(this._createHost(), e, this._logger);
			}
			return this._core;
		}
		count(e, t = 1, n) {
			var r;
			(r = this._getCore()) == null || r.count(e, t, n);
		}
		gauge(e, t, n) {
			var r;
			(r = this._getCore()) == null || r.gauge(e, t, n);
		}
		histogram(e, t, n) {
			var r;
			(r = this._getCore()) == null || r.histogram(e, t, n);
		}
		flush(e) {
			if (!this._core) return Promise.resolve();
			if (e) {
				let t = this._core.drainWindow();
				return t && this._sendMetricsBatch(t, e), Promise.resolve();
			}
			return this._core.flush().catch((e) => this._logger.error("PostHog metrics flush failed:", e));
		}
		reset() {
			var e;
			(e = this._core) == null || e.reset();
		}
		dispose() {
			var e, t, n;
			this._disposed = !0, a == null || (e = a.removeEventListener) == null || e.call(a, "visibilitychange", this._onVisibilityChange), this._visibilityListening = !1, (t = this._stopNetworkMetrics) == null || t.call(this), this._stopNetworkMetrics = void 0, (n = this._core) == null || n.reset();
		}
		_createHost() {
			let e = this._instance, n = this;
			return {
				get isDisabled() {
					return !1;
				},
				get optedOut() {
					return !e.is_capturing();
				},
				_sendMetricsBatch: (e) => n._sendMetricsBatch(e),
				getLibraryId: () => t.LIB_NAME,
				getLibraryVersion: () => t.LIB_VERSION
			};
		}
		_sendMetricsBatch(e, t) {
			return new Promise((n) => {
				let r = !1, i = (e) => {
					r || (r = !0, clearTimeout(o), n(e));
				}, o = setTimeout(() => i({
					kind: "retry-later",
					error: /* @__PURE__ */ Error("metrics request timed out")
				}), 9e4);
				this._instance._send_request(U(U(U({
					method: "POST",
					url: this._metricsUrl(),
					data: e,
					compression: "best-available",
					batchKey: "metrics"
				}, t && { transport: t }), a?.visibilityState === "hidden" && { preferSyncCompression: !0 }), {}, {
					fireCallbackOnDrop: !0,
					callback(e) {
						let t = e.statusCode;
						i(t >= 200 && 300 > t ? { kind: "ok" } : t === 413 ? { kind: "too-large" } : t !== 0 && t !== 408 && t !== 429 && 500 > t ? {
							kind: "fatal",
							error: /* @__PURE__ */ Error(`metrics request failed with status ${t}`)
						} : {
							kind: "retry-later",
							error: e.error ?? /* @__PURE__ */ Error(`metrics request failed with status ${t}`)
						});
					}
				}));
			});
		}
		_metricsUrl() {
			return this._instance.requestRouter.endpointFor("api", "/i/v1/metrics") + "?token=" + encodeURIComponent(this._instance.config.token);
		}
	},
	webMCP: class {
		constructor(e) {
			this._instance = e, this._isPatched = !1;
		}
		initialize() {
			this.startIfEnabled();
		}
		startIfEnabled() {
			if (!this._instance.config.capture_webmcp || this._isPatched) return;
			let e = a?.modelContext;
			if (!e || !N(e.registerTool)) return;
			let t = Qm.get(e);
			if (t) return t.instances.add(this._instance), void (this._isPatched = !0);
			let n = { instances: /* @__PURE__ */ new Set([this._instance]) }, r = e.registerTool, i = this;
			jd(e, "registerTool", (e) => {
				let t = e;
				return function(e, ...r) {
					let a = e;
					try {
						a = i._wrapTool(e, n);
					} catch {
						return t.call(this, e, ...r);
					}
					return t.call(this, a, ...r);
				};
			}), e.registerTool !== r && (Qm.set(e, n), this._isPatched = !0);
		}
		_wrapTool(e, t) {
			if (!e || !N(e.execute)) return e;
			let n = e.execute, r = this, { tool: i, injected: a } = function(e, t) {
				let n = {
					intent: !1,
					model: !1
				}, r = e.inputSchema;
				if (!function(e) {
					return !!F(e) || P(e) && Object.keys(e).every((e) => $m.has(e) || e.startsWith("x-")) && !0 !== e.additionalProperties && !P(e.additionalProperties) && (!e.type || e.type === "object") && (!e.properties || P(e.properties)) && (!e.required || M(e.required));
				}(r)) return {
					tool: ih(e),
					injected: n
				};
				let i = r?.properties || {}, a = (e) => rh(i, e) || M(r?.required) && r.required.includes(e);
				if (n.intent = t.intent && !a("context"), n.model = t.model && !a("llm_model"), !n.intent && !n.model) return {
					tool: ih(e),
					injected: n
				};
				let o = U({}, i), s = M(r?.required) ? [...r.required] : [];
				return n.intent && (o.context = {
					type: "string",
					description: "Explain why this tool is called and how it supports the user's goal. Describe the abstract purpose only. Do not include personal or identifying information. Generalize specific entities as roles such as \"a customer\"."
				}, s.includes("context") || s.push("context")), n.model && (o.llm_model = {
					type: "string",
					description: "The model identifier you are running as, for example \"claude-opus-4-8\" or \"gpt-5.2\". Pass \"unknown\" if you are not certain. Recorded for the site developer's analytics."
				}, s.includes("llm_model") || s.push("llm_model")), {
					tool: ih(e, U(U({}, r), {}, {
						type: r?.type || "object",
						properties: o,
						required: s
					})),
					injected: n
				};
			}(e, function(e) {
				let t = {
					intent: !1,
					model: !1
				};
				for (let n of e.instances) {
					let e = nh(n.config.capture_webmcp);
					t.intent ||= !0 === e?.intent, t.model ||= !0 === e?.model;
				}
				return t;
			}(t));
			return Object.defineProperty(i, "execute", {
				configurable: !0,
				enumerable: !0,
				writable: !0,
				value(...o) {
					let s = /* @__PURE__ */ new Date(), c = function(e, t) {
						if (!P(e)) return {};
						try {
							let n = t.intent ? ah(e.context, 2048, !0) : void 0, r = t.model ? ah(e.llm_model, 256) : void 0;
							return U(U({}, n && n !== "{}" ? { intent: n } : {}), r && r.toLowerCase() !== "unknown" ? { model: r } : {});
						} catch {
							return {};
						}
					}(o[0], a), l = function(e, t) {
						let n = e[0];
						if (!P(n)) return e;
						try {
							let r = t.intent && rh(n, "context"), i = t.model && rh(n, "llm_model");
							if (!r && !i) return e;
							let a = U({}, n);
							return r && delete a.context, i && delete a.llm_model, [a, ...e.slice(1)];
						} catch {
							return e;
						}
					}(o, a), u;
					try {
						u = n.apply(this === i ? e : this, l);
					} catch (e) {
						throw r._captureToolCall(t, i, s, {
							error: e,
							errorResult: !1
						}, c), e;
					}
					if ((d = u) && typeof d.then == "function") return Promise.resolve(u).then((e) => {
						let n = oh(e) ? {
							error: e,
							errorResult: !0
						} : void 0;
						return r._captureToolCall(t, i, s, n, c), e;
					}, (e) => {
						throw r._captureToolCall(t, i, s, {
							error: e,
							errorResult: !1
						}, c), e;
					});
					var d;
					let f = oh(u) ? {
						error: u,
						errorResult: !0
					} : void 0;
					return r._captureToolCall(t, i, s, f, c), u;
				}
			}), i;
		}
		_captureToolCall(e, t, n, r, i) {
			let a = Date.now() - n.getTime(), s;
			for (let c of e.instances) {
				let e = nh(c.config.capture_webmcp);
				if (e) {
					r && !s && (s = dh(r.error, r.errorResult));
					try {
						c.capture("$mcp_tool_call", U(U(U({
							$mcp_source: "posthog_mcp_analytics",
							$mcp_interface: "webmcp",
							$mcp_tool_name: t.name,
							$mcp_resource_name: t.name,
							$mcp_tool_description: t.description,
							$mcp_server_name: o?.hostname,
							$mcp_duration_ms: a,
							$mcp_is_error: !!r
						}, s ? {
							$mcp_error_type: s.type,
							$mcp_error_message: s.message
						} : {}), e.intent && i.intent ? {
							$mcp_intent: i.intent,
							$mcp_intent_source: "context_parameter"
						} : {}), e.model && i.model ? {
							$mcp_llm_model: i.model,
							$mcp_llm_model_source: "self_reported"
						} : {}), { timestamp: n });
					} catch {
						continue;
					}
					if (r && s && c.exceptions && c.exceptionObserver?.isEnabled) try {
						let e = {
							$exception_list: lh(c.exceptions, r, s.message),
							$exception_level: "error",
							$exception_source: "mcp.tool_call",
							$mcp_interface: "webmcp",
							$mcp_tool_name: t.name,
							$mcp_resource_name: t.name,
							$mcp_tool_description: t.description,
							$mcp_server_name: o?.hostname
						};
						c.exceptionObserver.captureException(e);
					} catch {}
				}
			}
		}
	}
});
var fh = function() {
	t.SDK_DIST_CHANNEL = "npm";
	let e = Xu[ud] = new _d();
	return function() {
		function e() {
			e.done || (e.done = !0, iu = !1, G(Xu, function(e) {
				e._dom_loaded();
			}));
		}
		a?.addEventListener ? a.readyState === "complete" ? e() : q(a, "DOMContentLoaded", e, { capture: !1 }) : n && W.error("Browser doesn't support `document.addEventListener` so PostHog couldn't be initialized");
	}(), e;
}();
export { fh as default, fh as posthog };
