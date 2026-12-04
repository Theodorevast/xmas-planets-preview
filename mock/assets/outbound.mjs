// public/mock/assets/outbound.mjs
var e = /* @__PURE__ */ new Set([
	"tripo3d.ai",
	"www.tripo3d.ai",
	"studio.tripo3d.ai"
]);
function t(t, n = globalThis.location?.search || "") {
	let r;
	try {
		r = new URL(t);
	} catch {
		return t;
	}
	if (r.protocol !== "https:" || r.username || r.password || r.port || !e.has(r.hostname)) return t;
	let i = new URLSearchParams(n);
	for (let e of [
		"invite_code",
		"utm_source",
		"utm_medium",
		"utm_campaign",
		"utm_content",
		"utm_term"
	]) {
		let t = i.getAll(e);
		t.length === 1 && t[0] && t[0].length <= 2048 && r.searchParams.set(e, t[0]);
	}
	for (let [e, t] of Object.entries({
		utm_source: "satellite_invite",
		utm_medium: "makerworld_tripo_planet"
	})) r.searchParams.has(e) || r.searchParams.set(e, t);
	return r.href;
}
export { t as outboundUrl };
