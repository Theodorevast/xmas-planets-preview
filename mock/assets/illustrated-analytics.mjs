// src/campaign/analytics.ts
var e;
function t() {
	if (e) return;
	e = import("./module.no-external-J7Vz_tyW.js").then(({ default: e }) => (e.init("phc_sZBejXs9B7vr2jod32jgwCzXpUuqWNqikTX8aAkUHbnQ", {
		api_host: "https://us.i.posthog.com",
		defaults: "2026-08-30",
		autocapture: !1,
		capture_pageview: !1,
		capture_pageleave: !1,
		disable_session_recording: !0,
		disable_surveys: !0,
		person_profiles: "never",
		disable_external_dependency_loading: !0,
		property_denylist: [
			"$current_url",
			"$pathname",
			"$referrer",
			"$initial_referrer",
			"$initial_current_url"
		]
	}), e)), e.catch(() => {});
	let t = (e) => {
		let t = e.composedPath().find((e) => e instanceof HTMLAnchorElement);
		if (!t || e instanceof MouseEvent && e.type === "auxclick" && e.button !== 1) return;
		let r = new URL(t.href, location.href), i = /(^|\.)tripo3d\.ai$/.test(r.hostname) ? "tripo" : /(^|\.)(makerworld\.com|bambulab\.com)$/.test(r.hostname) ? "makerworld" : "";
		i && n("partner_outbound", {
			brand: i,
			surface: t.closest("dialog") ? "dialog" : "planet",
			action: t.getAttribute("aria-label")?.includes("Made with Tripo") ? "made_with" : t.closest(".fb-code-ticket") ? "redeem" : r.pathname.split("/").filter(Boolean).slice(0, 1).map((e) => [
				"home",
				"creative-lab",
				"en",
				"zh",
				"model",
				"models",
				"makerlab"
			].includes(e) ? e : "detail")[0] || "home"
		});
	};
	document.addEventListener("click", t, !0), document.addEventListener("auxclick", t, !0);
}
function n(t, n = {}) {
	e?.then((e) => e.capture("christmas_planets_" + t, {
		...n,
		environment: ["127.0.0.1", "localhost"].includes(location.hostname) ? "local" : location.hostname.includes("live") ? "production" : "preview"
	})).catch(() => {});
}
t(), window.addEventListener("winter:illustrated-metric", (e) => {
	let { kind: t, action: r, planet: i, status: a } = e.detail;
	n(t, {
		action: r,
		planet: i,
		status: a,
		surface: "illustrated"
	});
});
