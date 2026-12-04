// public/mock/assets/device-contacts.mjs
var e = "winter:remembered-brand-emails";
function t() {
	try {
		let t = JSON.parse(localStorage.getItem(e));
		return t && typeof t == "object" && !Array.isArray(t) ? t : {};
	} catch {
		return {};
	}
}
function n(n) {
	let r = t();
	for (let [e, t] of Object.entries(n)) t.setAttribute("autocomplete", "section-" + e + " email"), !t.value && typeof r[e] == "string" && (t.value = r[e]);
	return { save() {
		let r = t();
		for (let [e, t] of Object.entries(n)) t.value.trim() ? r[e] = t.value.trim() : delete r[e];
		try {
			localStorage.setItem(e, JSON.stringify(r));
		} catch {}
	} };
}
export { n as deviceContacts };
