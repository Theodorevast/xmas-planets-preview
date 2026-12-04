// public/mock/assets/challenge-policy.mjs
function e(e) {
	let t = e.split("?")[0];
	return t !== "/imports" && ![
		"/fable/social-intent",
		"/fable/beacon",
		"/fable/visit",
		"/fable/restart"
	].includes(t);
}
// public/mock/assets/challenge.mjs
var t, n, r = Promise.resolve(), i, a, o = 0;
function s(e) {
	t = e;
}
window.addEventListener("pagehide", () => {
	o++, f(), i?.cancel();
});
function c() {
	return window.turnstile?.render ? Promise.resolve(window.turnstile) : (n ||= new Promise((e, t) => {
		let r = document.createElement("script"), i = () => {
			clearTimeout(a), n = null, r.remove(), t(Error("The security check could not load. Check your connection, then try again."));
		}, a = setTimeout(i, 15e3);
		r.onload = () => {
			if (!window.turnstile?.render) return i();
			clearTimeout(a), e(window.turnstile);
		}, r.onerror = i, r.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit", document.head.append(r);
	}), n);
}
function l() {
	t && c().catch(() => {});
}
function u(e, n, r) {
	let a = document.createElement("section"), o = document.createElement("p"), s = document.createElement("div"), l = document.createElement("button");
	a.className = "activity-verification", a.setAttribute("aria-label", "Security verification"), o.role = "status", o.textContent = "Connecting to Cloudflare…", l.type = "button", l.textContent = "Cancel check", a.append(o, s, l), n.append(a);
	let u, d, f, p, m = {
		path: e,
		parent: n,
		readyAt: 0,
		cancel: () => p(Error("Security check cancelled. You can try again."))
	};
	return i = m, l.onclick = m.cancel, r?.addEventListener("close", m.cancel, { once: !0 }), m.result = new Promise((n, l) => {
		p = l;
		let h = () => l(Error("Security check did not finish. Check your connection and try again."));
		f = setTimeout(h, 65e3), c().then((c) => {
			i === m && a.isConnected && (u = c, o.textContent = "Verifying your browser…", d = c.render(s, {
				sitekey: t,
				action: e.split("/").filter(Boolean).at(-1).replaceAll("-", "_"),
				theme: r?.classList.contains("fb-panel") ? "dark" : "auto",
				appearance: "interaction-only",
				size: a.clientWidth >= 330 ? "normal" : "compact",
				retry: "auto",
				"retry-interval": 1800,
				callback: (e) => {
					m.readyAt = Date.now(), n({ "x-winter-challenge": e });
				},
				"before-interactive-callback": () => {
					o.textContent = "Complete the check to continue.";
				},
				"error-callback": () => (o.textContent = "Reconnecting to verification…", !0),
				"expired-callback": h,
				"timeout-callback": h
			}));
		}).catch(h);
	}).finally(() => {
		clearTimeout(f), r?.removeEventListener("close", m.cancel), i === m && (i = null);
		try {
			d !== void 0 && u.remove(d);
		} finally {
			a.remove();
		}
	}), m;
}
function d(e) {
	return !e.readyAt || Date.now() - e.readyAt < 24e4;
}
function f() {
	let e = a;
	a = null, e?.detach?.(), e?.cancel();
}
function p(n, r) {
	if (!t || !e(n) || !r.isConnected || r.closest("[data-busy]") || a?.parent === r && a.path === n && d(a) || i && i !== a) return;
	f();
	let o = u(n, r, r.closest("dialog"));
	a = o;
	let s = r.closest("dialog"), c = () => {
		a === o && f();
	};
	s?.addEventListener("close", c, { once: !0 });
	let l = setTimeout(c, 24e4);
	o.detach = () => {
		clearTimeout(l), s?.removeEventListener("close", c);
	}, o.result.catch(c);
}
function m(n, i, s) {
	if (!t || !e(n)) return Promise.resolve({});
	n = n.split("?")[0];
	let c = o, l = s?.closest("dialog") || [...document.querySelectorAll("dialog[open]")].at(-1), p = s || l || document.body, m = r.then(() => {
		if (c !== o || !p.isConnected || l && !l.open) throw Error("The page changed. Try again.");
		let e;
		return a?.parent === p && a.path === n && d(a) ? (e = a, e.detach(), a = null) : (f(), e = u(n, p, l)), e.readyAt || i?.(), e.result;
	});
	return r = m.catch(() => {}), m;
}
export { s as configure, p as prepareWrite, l as warmLibrary, m as writeHeaders };
