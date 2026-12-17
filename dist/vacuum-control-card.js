/*!
* This bundle includes Lit 3.3.3.
* Copyright (c) 2017 Google LLC. All rights reserved.
*
* Redistribution and use in source and binary forms, with or without
* modification, are permitted provided that the following conditions are met:
*
* 1. Redistributions of source code must retain the above copyright notice,
*    this list of conditions and the following disclaimer.
* 2. Redistributions in binary form must reproduce the above copyright notice,
*    this list of conditions and the following disclaimer in the documentation
*    and/or other materials provided with the distribution.
* 3. Neither the name of the copyright holder nor the names of its contributors
*    may be used to endorse or promote products derived from this software
*    without specific prior written permission.
*
* THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
* AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
* IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE
* ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT HOLDER OR CONTRIBUTORS BE
* LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR
* CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF
* SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS
* INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN
* CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE)
* ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF THE
* POSSIBILITY OF SUCH DAMAGE.
*/
//#region node_modules/@lit/reactive-element/css-tag.js
var e = globalThis, t = e.ShadowRoot && (e.ShadyCSS === void 0 || e.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, n = Symbol(), r = /* @__PURE__ */ new WeakMap(), i = class {
	constructor(e, t, r) {
		if (this._$cssResult$ = !0, r !== n) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
		this.cssText = e, this.t = t;
	}
	get styleSheet() {
		let e = this.o, n = this.t;
		if (t && e === void 0) {
			let t = n !== void 0 && n.length === 1;
			t && (e = r.get(n)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), t && r.set(n, e));
		}
		return e;
	}
	toString() {
		return this.cssText;
	}
}, a = (e) => new i(typeof e == "string" ? e : e + "", void 0, n), o = (e, ...t) => new i(e.length === 1 ? e[0] : t.reduce((t, n, r) => t + ((e) => {
	if (!0 === e._$cssResult$) return e.cssText;
	if (typeof e == "number") return e;
	throw Error("Value passed to 'css' function must be a 'css' function result: " + e + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
})(n) + e[r + 1], e[0]), e, n), s = (n, r) => {
	if (t) n.adoptedStyleSheets = r.map((e) => e instanceof CSSStyleSheet ? e : e.styleSheet);
	else for (let t of r) {
		let r = document.createElement("style"), i = e.litNonce;
		i !== void 0 && r.setAttribute("nonce", i), r.textContent = t.cssText, n.appendChild(r);
	}
}, c = t ? (e) => e : (e) => e instanceof CSSStyleSheet ? ((e) => {
	let t = "";
	for (let n of e.cssRules) t += n.cssText;
	return a(t);
})(e) : e, { is: l, defineProperty: u, getOwnPropertyDescriptor: d, getOwnPropertyNames: f, getOwnPropertySymbols: ee, getPrototypeOf: te } = Object, p = globalThis, ne = p.trustedTypes, m = ne ? ne.emptyScript : "", re = p.reactiveElementPolyfillSupport, ie = (e, t) => e, ae = {
	toAttribute(e, t) {
		switch (t) {
			case Boolean:
				e = e ? m : null;
				break;
			case Object:
			case Array: e = e == null ? e : JSON.stringify(e);
		}
		return e;
	},
	fromAttribute(e, t) {
		let n = e;
		switch (t) {
			case Boolean:
				n = e !== null;
				break;
			case Number:
				n = e === null ? null : Number(e);
				break;
			case Object:
			case Array: try {
				n = JSON.parse(e);
			} catch {
				n = null;
			}
		}
		return n;
	}
}, oe = (e, t) => !l(e, t), se = {
	attribute: !0,
	type: String,
	converter: ae,
	reflect: !1,
	useDefault: !1,
	hasChanged: oe
};
Symbol.metadata ??= Symbol("metadata"), p.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
var h = class extends HTMLElement {
	static addInitializer(e) {
		this._$Ei(), (this.l ??= []).push(e);
	}
	static get observedAttributes() {
		return this.finalize(), this._$Eh && [...this._$Eh.keys()];
	}
	static createProperty(e, t = se) {
		if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
			let n = Symbol(), r = this.getPropertyDescriptor(e, n, t);
			r !== void 0 && u(this.prototype, e, r);
		}
	}
	static getPropertyDescriptor(e, t, n) {
		let { get: r, set: i } = d(this.prototype, e) ?? {
			get() {
				return this[t];
			},
			set(e) {
				this[t] = e;
			}
		};
		return {
			get: r,
			set(t) {
				let a = r?.call(this);
				i?.call(this, t), this.requestUpdate(e, a, n);
			},
			configurable: !0,
			enumerable: !0
		};
	}
	static getPropertyOptions(e) {
		return this.elementProperties.get(e) ?? se;
	}
	static _$Ei() {
		if (this.hasOwnProperty(ie("elementProperties"))) return;
		let e = te(this);
		e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
	}
	static finalize() {
		if (this.hasOwnProperty(ie("finalized"))) return;
		if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(ie("properties"))) {
			let e = this.properties, t = [...f(e), ...ee(e)];
			for (let n of t) this.createProperty(n, e[n]);
		}
		let e = this[Symbol.metadata];
		if (e !== null) {
			let t = litPropertyMetadata.get(e);
			if (t !== void 0) for (let [e, n] of t) this.elementProperties.set(e, n);
		}
		this._$Eh = /* @__PURE__ */ new Map();
		for (let [e, t] of this.elementProperties) {
			let n = this._$Eu(e, t);
			n !== void 0 && this._$Eh.set(n, e);
		}
		this.elementStyles = this.finalizeStyles(this.styles);
	}
	static finalizeStyles(e) {
		let t = [];
		if (Array.isArray(e)) {
			let n = new Set(e.flat(1 / 0).reverse());
			for (let e of n) t.unshift(c(e));
		} else e !== void 0 && t.push(c(e));
		return t;
	}
	static _$Eu(e, t) {
		let n = t.attribute;
		return !1 === n ? void 0 : typeof n == "string" ? n : typeof e == "string" ? e.toLowerCase() : void 0;
	}
	constructor() {
		super(), this._$Ep = void 0, this.isUpdatePending = !1, this.hasUpdated = !1, this._$Em = null, this._$Ev();
	}
	_$Ev() {
		this._$ES = new Promise((e) => this.enableUpdating = e), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), this.constructor.l?.forEach((e) => e(this));
	}
	addController(e) {
		(this._$EO ??= /* @__PURE__ */ new Set()).add(e), this.renderRoot !== void 0 && this.isConnected && e.hostConnected?.();
	}
	removeController(e) {
		this._$EO?.delete(e);
	}
	_$E_() {
		let e = /* @__PURE__ */ new Map(), t = this.constructor.elementProperties;
		for (let n of t.keys()) this.hasOwnProperty(n) && (e.set(n, this[n]), delete this[n]);
		e.size > 0 && (this._$Ep = e);
	}
	createRenderRoot() {
		let e = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
		return s(e, this.constructor.elementStyles), e;
	}
	connectedCallback() {
		this.renderRoot ??= this.createRenderRoot(), this.enableUpdating(!0), this._$EO?.forEach((e) => e.hostConnected?.());
	}
	enableUpdating(e) {}
	disconnectedCallback() {
		this._$EO?.forEach((e) => e.hostDisconnected?.());
	}
	attributeChangedCallback(e, t, n) {
		this._$AK(e, n);
	}
	_$ET(e, t) {
		let n = this.constructor.elementProperties.get(e), r = this.constructor._$Eu(e, n);
		if (r !== void 0 && !0 === n.reflect) {
			let i = (n.converter?.toAttribute === void 0 ? ae : n.converter).toAttribute(t, n.type);
			this._$Em = e, i == null ? this.removeAttribute(r) : this.setAttribute(r, i), this._$Em = null;
		}
	}
	_$AK(e, t) {
		let n = this.constructor, r = n._$Eh.get(e);
		if (r !== void 0 && this._$Em !== r) {
			let e = n.getPropertyOptions(r), i = typeof e.converter == "function" ? { fromAttribute: e.converter } : e.converter?.fromAttribute === void 0 ? ae : e.converter;
			this._$Em = r;
			let a = i.fromAttribute(t, e.type);
			this[r] = a ?? this._$Ej?.get(r) ?? a, this._$Em = null;
		}
	}
	requestUpdate(e, t, n, r = !1, i) {
		if (e !== void 0) {
			let a = this.constructor;
			if (!1 === r && (i = this[e]), n ??= a.getPropertyOptions(e), !((n.hasChanged ?? oe)(i, t) || n.useDefault && n.reflect && i === this._$Ej?.get(e) && !this.hasAttribute(a._$Eu(e, n)))) return;
			this.C(e, t, n);
		}
		!1 === this.isUpdatePending && (this._$ES = this._$EP());
	}
	C(e, t, { useDefault: n, reflect: r, wrapped: i }, a) {
		n && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(e) && (this._$Ej.set(e, a ?? t ?? this[e]), !0 !== i || a !== void 0) || (this._$AL.has(e) || (this.hasUpdated || n || (t = void 0), this._$AL.set(e, t)), !0 === r && this._$Em !== e && (this._$Eq ??= /* @__PURE__ */ new Set()).add(e));
	}
	async _$EP() {
		this.isUpdatePending = !0;
		try {
			await this._$ES;
		} catch (e) {
			Promise.reject(e);
		}
		let e = this.scheduleUpdate();
		return e != null && await e, !this.isUpdatePending;
	}
	scheduleUpdate() {
		return this.performUpdate();
	}
	performUpdate() {
		if (!this.isUpdatePending) return;
		if (!this.hasUpdated) {
			if (this.renderRoot ??= this.createRenderRoot(), this._$Ep) {
				for (let [e, t] of this._$Ep) this[e] = t;
				this._$Ep = void 0;
			}
			let e = this.constructor.elementProperties;
			if (e.size > 0) for (let [t, n] of e) {
				let { wrapped: e } = n, r = this[t];
				!0 !== e || this._$AL.has(t) || r === void 0 || this.C(t, void 0, n, r);
			}
		}
		let e = !1, t = this._$AL;
		try {
			e = this.shouldUpdate(t), e ? (this.willUpdate(t), this._$EO?.forEach((e) => e.hostUpdate?.()), this.update(t)) : this._$EM();
		} catch (t) {
			throw e = !1, this._$EM(), t;
		}
		e && this._$AE(t);
	}
	willUpdate(e) {}
	_$AE(e) {
		this._$EO?.forEach((e) => e.hostUpdated?.()), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(e)), this.updated(e);
	}
	_$EM() {
		this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = !1;
	}
	get updateComplete() {
		return this.getUpdateComplete();
	}
	getUpdateComplete() {
		return this._$ES;
	}
	shouldUpdate(e) {
		return !0;
	}
	update(e) {
		this._$Eq &&= this._$Eq.forEach((e) => this._$ET(e, this[e])), this._$EM();
	}
	updated(e) {}
	firstUpdated(e) {}
};
h.elementStyles = [], h.shadowRootOptions = { mode: "open" }, h[ie("elementProperties")] = /* @__PURE__ */ new Map(), h[ie("finalized")] = /* @__PURE__ */ new Map(), re?.({ ReactiveElement: h }), (p.reactiveElementVersions ??= []).push("2.1.2");
//#endregion
//#region node_modules/lit-html/lit-html.js
var ce = globalThis, le = (e) => e, ue = ce.trustedTypes, de = ue ? ue.createPolicy("lit-html", { createHTML: (e) => e }) : void 0, fe = "$lit$", g = `lit$${Math.random().toFixed(9).slice(2)}$`, pe = "?" + g, me = `<${pe}>`, _ = document, he = () => _.createComment(""), ge = (e) => e === null || typeof e != "object" && typeof e != "function", _e = Array.isArray, ve = (e) => _e(e) || typeof e?.[Symbol.iterator] == "function", ye = "[ 	\n\f\r]", be = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, xe = /-->/g, Se = />/g, v = RegExp(`>|${ye}(?:([^\\s"'>=/]+)(${ye}*=${ye}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`, "g"), Ce = /'/g, we = /"/g, Te = /^(?:script|style|textarea|title)$/i, y = ((e) => (t, ...n) => ({
	_$litType$: e,
	strings: t,
	values: n
}))(1), b = Symbol.for("lit-noChange"), x = Symbol.for("lit-nothing"), Ee = /* @__PURE__ */ new WeakMap(), S = _.createTreeWalker(_, 129);
function De(e, t) {
	if (!_e(e) || !e.hasOwnProperty("raw")) throw Error("invalid template strings array");
	return de === void 0 ? t : de.createHTML(t);
}
var Oe = (e, t) => {
	let n = e.length - 1, r = [], i, a = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", o = be;
	for (let t = 0; t < n; t++) {
		let n = e[t], s, c, l = -1, u = 0;
		for (; u < n.length && (o.lastIndex = u, c = o.exec(n), c !== null);) u = o.lastIndex, o === be ? c[1] === "!--" ? o = xe : c[1] === void 0 ? c[2] === void 0 ? c[3] !== void 0 && (o = v) : (Te.test(c[2]) && (i = RegExp("</" + c[2], "g")), o = v) : o = Se : o === v ? c[0] === ">" ? (o = i ?? be, l = -1) : c[1] === void 0 ? l = -2 : (l = o.lastIndex - c[2].length, s = c[1], o = c[3] === void 0 ? v : c[3] === "\"" ? we : Ce) : o === we || o === Ce ? o = v : o === xe || o === Se ? o = be : (o = v, i = void 0);
		let d = o === v && e[t + 1].startsWith("/>") ? " " : "";
		a += o === be ? n + me : l >= 0 ? (r.push(s), n.slice(0, l) + fe + n.slice(l) + g + d) : n + g + (l === -2 ? t : d);
	}
	return [De(e, a + (e[n] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), r];
}, ke = class e {
	constructor({ strings: t, _$litType$: n }, r) {
		let i;
		this.parts = [];
		let a = 0, o = 0, s = t.length - 1, c = this.parts, [l, u] = Oe(t, n);
		if (this.el = e.createElement(l, r), S.currentNode = this.el.content, n === 2 || n === 3) {
			let e = this.el.content.firstChild;
			e.replaceWith(...e.childNodes);
		}
		for (; (i = S.nextNode()) !== null && c.length < s;) {
			if (i.nodeType === 1) {
				if (i.hasAttributes()) for (let e of i.getAttributeNames()) if (e.endsWith(fe)) {
					let t = u[o++], n = i.getAttribute(e).split(g), r = /([.?@])?(.*)/.exec(t);
					c.push({
						type: 1,
						index: a,
						name: r[2],
						strings: n,
						ctor: r[1] === "." ? Ne : r[1] === "?" ? Pe : r[1] === "@" ? Fe : Me
					}), i.removeAttribute(e);
				} else e.startsWith(g) && (c.push({
					type: 6,
					index: a
				}), i.removeAttribute(e));
				if (Te.test(i.tagName)) {
					let e = i.textContent.split(g), t = e.length - 1;
					if (t > 0) {
						i.textContent = ue ? ue.emptyScript : "";
						for (let n = 0; n < t; n++) i.append(e[n], he()), S.nextNode(), c.push({
							type: 2,
							index: ++a
						});
						i.append(e[t], he());
					}
				}
			} else if (i.nodeType === 8) {
				if (i.data === pe) c.push({
					type: 2,
					index: a
				});
				else {
					let e = -1;
					for (; (e = i.data.indexOf(g, e + 1)) !== -1;) c.push({
						type: 7,
						index: a
					}), e += g.length - 1;
				}
			}
			a++;
		}
	}
	static createElement(e, t) {
		let n = _.createElement("template");
		return n.innerHTML = e, n;
	}
};
function C(e, t, n = e, r) {
	if (t === b) return t;
	let i = r === void 0 ? n._$Cl : n._$Co?.[r], a = ge(t) ? void 0 : t._$litDirective$;
	return i?.constructor !== a && (i?._$AO?.(!1), a === void 0 ? i = void 0 : (i = new a(e), i._$AT(e, n, r)), r === void 0 ? n._$Cl = i : (n._$Co ??= [])[r] = i), i !== void 0 && (t = C(e, i._$AS(e, t.values), i, r)), t;
}
var Ae = class {
	constructor(e, t) {
		this._$AV = [], this._$AN = void 0, this._$AD = e, this._$AM = t;
	}
	get parentNode() {
		return this._$AM.parentNode;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	u(e) {
		let { el: { content: t }, parts: n } = this._$AD, r = (e?.creationScope ?? _).importNode(t, !0);
		S.currentNode = r;
		let i = S.nextNode(), a = 0, o = 0, s = n[0];
		for (; s !== void 0;) {
			if (a === s.index) {
				let t;
				s.type === 2 ? t = new je(i, i.nextSibling, this, e) : s.type === 1 ? t = new s.ctor(i, s.name, s.strings, this, e) : s.type === 6 && (t = new Ie(i, this, e)), this._$AV.push(t), s = n[++o];
			}
			a !== s?.index && (i = S.nextNode(), a++);
		}
		return S.currentNode = _, r;
	}
	p(e) {
		let t = 0;
		for (let n of this._$AV) n !== void 0 && (n.strings === void 0 ? n._$AI(e[t]) : (n._$AI(e, n, t), t += n.strings.length - 2)), t++;
	}
}, je = class e {
	get _$AU() {
		return this._$AM?._$AU ?? this._$Cv;
	}
	constructor(e, t, n, r) {
		this.type = 2, this._$AH = x, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = n, this.options = r, this._$Cv = r?.isConnected ?? !0;
	}
	get parentNode() {
		let e = this._$AA.parentNode, t = this._$AM;
		return t !== void 0 && e?.nodeType === 11 && (e = t.parentNode), e;
	}
	get startNode() {
		return this._$AA;
	}
	get endNode() {
		return this._$AB;
	}
	_$AI(e, t = this) {
		e = C(this, e, t), ge(e) ? e === x || e == null || e === "" ? (this._$AH !== x && this._$AR(), this._$AH = x) : e !== this._$AH && e !== b && this._(e) : e._$litType$ === void 0 ? e.nodeType === void 0 ? ve(e) ? this.k(e) : this._(e) : this.T(e) : this.$(e);
	}
	O(e) {
		return this._$AA.parentNode.insertBefore(e, this._$AB);
	}
	T(e) {
		this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
	}
	_(e) {
		this._$AH !== x && ge(this._$AH) ? this._$AA.nextSibling.data = e : this.T(_.createTextNode(e)), this._$AH = e;
	}
	$(e) {
		let { values: t, _$litType$: n } = e, r = typeof n == "number" ? this._$AC(e) : (n.el === void 0 && (n.el = ke.createElement(De(n.h, n.h[0]), this.options)), n);
		if (this._$AH?._$AD === r) this._$AH.p(t);
		else {
			let e = new Ae(r, this), n = e.u(this.options);
			e.p(t), this.T(n), this._$AH = e;
		}
	}
	_$AC(e) {
		let t = Ee.get(e.strings);
		return t === void 0 && Ee.set(e.strings, t = new ke(e)), t;
	}
	k(t) {
		_e(this._$AH) || (this._$AH = [], this._$AR());
		let n = this._$AH, r, i = 0;
		for (let a of t) i === n.length ? n.push(r = new e(this.O(he()), this.O(he()), this, this.options)) : r = n[i], r._$AI(a), i++;
		i < n.length && (this._$AR(r && r._$AB.nextSibling, i), n.length = i);
	}
	_$AR(e = this._$AA.nextSibling, t) {
		for (this._$AP?.(!1, !0, t); e !== this._$AB;) {
			let t = le(e).nextSibling;
			le(e).remove(), e = t;
		}
	}
	setConnected(e) {
		this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
	}
}, Me = class {
	get tagName() {
		return this.element.tagName;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	constructor(e, t, n, r, i) {
		this.type = 1, this._$AH = x, this._$AN = void 0, this.element = e, this.name = t, this._$AM = r, this.options = i, n.length > 2 || n[0] !== "" || n[1] !== "" ? (this._$AH = Array(n.length - 1).fill(/* @__PURE__ */ new String()), this.strings = n) : this._$AH = x;
	}
	_$AI(e, t = this, n, r) {
		let i = this.strings, a = !1;
		if (i === void 0) e = C(this, e, t, 0), a = !ge(e) || e !== this._$AH && e !== b, a && (this._$AH = e);
		else {
			let r = e, o, s;
			for (e = i[0], o = 0; o < i.length - 1; o++) s = C(this, r[n + o], t, o), s === b && (s = this._$AH[o]), a ||= !ge(s) || s !== this._$AH[o], s === x ? e = x : e !== x && (e += (s ?? "") + i[o + 1]), this._$AH[o] = s;
		}
		a && !r && this.j(e);
	}
	j(e) {
		e === x ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
	}
}, Ne = class extends Me {
	constructor() {
		super(...arguments), this.type = 3;
	}
	j(e) {
		this.element[this.name] = e === x ? void 0 : e;
	}
}, Pe = class extends Me {
	constructor() {
		super(...arguments), this.type = 4;
	}
	j(e) {
		this.element.toggleAttribute(this.name, !!e && e !== x);
	}
}, Fe = class extends Me {
	constructor(e, t, n, r, i) {
		super(e, t, n, r, i), this.type = 5;
	}
	_$AI(e, t = this) {
		if ((e = C(this, e, t, 0) ?? x) === b) return;
		let n = this._$AH, r = e === x && n !== x || e.capture !== n.capture || e.once !== n.once || e.passive !== n.passive, i = e !== x && (n === x || r);
		r && this.element.removeEventListener(this.name, this, n), i && this.element.addEventListener(this.name, this, e), this._$AH = e;
	}
	handleEvent(e) {
		typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
	}
}, Ie = class {
	constructor(e, t, n) {
		this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = n;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	_$AI(e) {
		C(this, e);
	}
}, Le = {
	M: fe,
	P: g,
	A: pe,
	C: 1,
	L: Oe,
	R: Ae,
	D: ve,
	V: C,
	I: je,
	H: Me,
	N: Pe,
	U: Fe,
	B: Ne,
	F: Ie
}, Re = ce.litHtmlPolyfillSupport;
Re?.(ke, je), (ce.litHtmlVersions ??= []).push("3.3.3");
var ze = (e, t, n) => {
	let r = n?.renderBefore ?? t, i = r._$litPart$;
	if (i === void 0) {
		let e = n?.renderBefore ?? null;
		r._$litPart$ = i = new je(t.insertBefore(he(), e), e, void 0, n ?? {});
	}
	return i._$AI(e), i;
}, Be = globalThis, w = class extends h {
	constructor() {
		super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
	}
	createRenderRoot() {
		let e = super.createRenderRoot();
		return this.renderOptions.renderBefore ??= e.firstChild, e;
	}
	update(e) {
		let t = this.render();
		this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = ze(t, this.renderRoot, this.renderOptions);
	}
	connectedCallback() {
		super.connectedCallback(), this._$Do?.setConnected(!0);
	}
	disconnectedCallback() {
		super.disconnectedCallback(), this._$Do?.setConnected(!1);
	}
	render() {
		return b;
	}
};
w._$litElement$ = !0, w.finalized = !0, Be.litElementHydrateSupport?.({ LitElement: w });
var Ve = Be.litElementPolyfillSupport;
Ve?.({ LitElement: w }), (Be.litElementVersions ??= []).push("4.2.2");
//#endregion
//#region src/localize.ts
var He = {
	de: {
		"card.default_name": "Saugroboter",
		"card.default_dock_name": "Saugroboter-Station",
		"card.dock_name": "{name} – Station",
		"state.unavailable": "Nicht verfügbar",
		"state.offline": "Offline",
		"state.error": "Fehler",
		"state.idle": "Bereit",
		"state.docked": "An der Station",
		"state.charging": "Lädt",
		"state.charged": "Voll geladen",
		"state.cleaning": "Reinigt",
		"state.paused": "Pausiert",
		"state.returning": "Fährt zur Station",
		"state.unknown": "Status unbekannt",
		"state.unknown_raw": "Status unbekannt ({state})",
		"state.error_detail": "Fehler: {detail}",
		"task.vacuum": "Saugt",
		"task.mop": "Wischt",
		"task.combo": "Saugt und wischt",
		"task.unknown": "Reinigt",
		"action.start": "Starten",
		"action.pause": "Pause",
		"action.resume": "Fortsetzen",
		"action.stop": "Stoppen",
		"action.return": "Zur Station",
		"action.locate": "Orten",
		"action.programs": "Programm wählen",
		"action.programs_close": "Programme schließen",
		"action.confirm": "Starten",
		"action.switch_on": "Einschalten",
		"action.switch_off": "Ausschalten",
		"action.cancel": "Abbrechen",
		"action.close": "Schließen",
		"action.details": "Details",
		"action.more_info": "Mehr Informationen",
		"section.activity": "Aktuelle Reinigung",
		"section.last_cleaning": "Letzte Reinigung",
		"section.controls": "Steuerung",
		"section.programs": "Programme",
		"section.alerts": "Hinweise",
		"section.dock": "Station",
		"section.details": "Robotereinstellungen",
		"section.maintenance": "Wartung",
		"section.map": "Karte",
		"section.diagnostics": "Technische Diagnose",
		"metric.battery": "Batterie",
		"metric.progress": "Fortschritt",
		"metric.area": "Fläche",
		"metric.duration": "Dauer",
		"metric.last_start": "Letzter Beginn",
		"metric.last_end": "Letztes Ende",
		"compact.alert_count": "{count} Hinweise",
		"compact.dock_active": "Station aktiv",
		"program.confirm_title": "Programm starten?",
		"program.confirm_text": "„{name}“ wirklich auf „{robot}“ starten?",
		"program.sent": "Anfrage für „{name}“ gesendet.",
		"program.started": "„{name}“ wurde gestartet.",
		"program.unconfirmed": "Anfrage gesendet, Start von „{name}“ nicht bestätigt.",
		"program.failed": "„{name}“ konnte nicht gestartet werden.",
		"program.pending": "Start wird angefordert …",
		"program.unavailable": "Programm ist nicht verfügbar.",
		"program.busy": "Während der aktuellen Aktivität kann kein anderes Programm gestartet werden.",
		"program.requirement_failed": "Voraussetzung „{name}“ ist nicht erfüllt.",
		"program.no_items": "Keine Programme konfiguriert.",
		"confirm.stop_title": "Reinigung stoppen?",
		"confirm.stop_text": "Die aktuelle Reinigung wird beendet und nicht automatisch fortgesetzt.",
		"confirm.return_title": "Zur Station zurückkehren?",
		"confirm.return_text": "Die aktuelle Reinigung wird für die Rückfahrt unterbrochen.",
		"confirm.switch_title": "Schalter ändern?",
		"command.failed": "Der Befehl konnte nicht ausgeführt werden.",
		"command.sent": "Befehl wurde gesendet.",
		"dock.ready": "Station bereit",
		"dock.status_ready": "Bereit",
		"dock.status_tanks_ok": "Bereit · Tanks in Ordnung",
		"dock.clean_water_tank": "Frischwasser",
		"dock.dirty_water_tank": "Schmutzwasser",
		"dock.cleaning_solution": "Reiniger",
		"dock.drying": "Mopp trocknet",
		"dock.mop_drying": "Mopp-Trocknung",
		"dock.remaining": "noch {value}",
		"dock.error": "Stationsfehler",
		"dock.unknown": "Status prüfen",
		"dock.unavailable": "Station nicht verfügbar",
		"dock.on": "Ein",
		"dock.off": "Aus",
		"binary.ok": "In Ordnung",
		"binary.check": "Prüfen",
		"binary.installed": "Vorhanden",
		"binary.missing": "Fehlt",
		"alert.since": "seit {time}",
		"alert.robot_unavailable": "Roboter nicht verfügbar",
		"alert.robot_offline": "Roboter offline",
		"alert.vacuum_error": "Roboterfehler",
		"alert.dock_error": "Stationsfehler",
		"alert.water_shortage": "Wasserknappheit",
		"alert.dock_clean_water_tank": "Frischwassertank prüfen",
		"alert.dock_dirty_water_tank": "Schmutzwassertank prüfen",
		"alert.dock_cleaning_solution": "Reinigungsflüssigkeit prüfen",
		"setting.vacuum_mode": "Reinigungsmodus",
		"setting.mop_mode": "Wischmodus",
		"setting.mop_intensity": "Wischintensität",
		"setting.volume": "Lautstärke",
		"setting.emptying_mode": "Entleerungsmodus",
		"setting.child_lock": "Kindersicherung",
		"diagnostic.raw_state": "Rohzustand",
		"diagnostic.last_changed": "Geändert",
		"config.warning.duplicate_program": "Das doppelte Programm „{value}“ wurde nur einmal übernommen.",
		"config.warning.duplicate_section": "Der doppelte Abschnitt „{value}“ wurde nur einmal übernommen.",
		"maintenance.remaining": "Verbleibend",
		"maintenance.due_soon": "{name} bald fällig",
		"maintenance.due": "{name} fällig",
		"maintenance.is_overdue": "{name} überfällig",
		"maintenance.alert_summary": "{count} Wartungs­hinweise",
		"maintenance.most_urgent": "Am dringendsten: {name}, {value}",
		"maintenance.overdue": "überfällig",
		"maintenance.hours": "{value} Betriebs­stunden",
		"maintenance.hour": "1 Betriebs­stunde",
		"maintenance.under_one_hour": "weniger als 1 Betriebs­stunde",
		"maintenance.next": "{name}, {value}",
		"common.unknown": "Unbekannt",
		"common.unavailable": "Nicht verfügbar",
		"common.critical": "Kritisch"
	},
	en: {
		"card.default_name": "Vacuum",
		"card.default_dock_name": "Vacuum dock",
		"card.dock_name": "{name} – Dock",
		"state.unavailable": "Unavailable",
		"state.offline": "Offline",
		"state.error": "Error",
		"state.idle": "Ready",
		"state.docked": "Docked",
		"state.charging": "Charging",
		"state.charged": "Fully charged",
		"state.cleaning": "Cleaning",
		"state.paused": "Paused",
		"state.returning": "Returning to dock",
		"state.unknown": "Status unknown",
		"state.unknown_raw": "Status unknown ({state})",
		"state.error_detail": "Error: {detail}",
		"task.vacuum": "Vacuuming",
		"task.mop": "Mopping",
		"task.combo": "Vacuuming and mopping",
		"task.unknown": "Cleaning",
		"action.start": "Start",
		"action.pause": "Pause",
		"action.resume": "Resume",
		"action.stop": "Stop",
		"action.return": "Return to dock",
		"action.locate": "Locate",
		"action.programs": "Choose program",
		"action.programs_close": "Close programs",
		"action.confirm": "Start",
		"action.switch_on": "Turn on",
		"action.switch_off": "Turn off",
		"action.cancel": "Cancel",
		"action.close": "Close",
		"action.details": "Details",
		"action.more_info": "More information",
		"section.activity": "Current cleaning",
		"section.last_cleaning": "Last cleaning",
		"section.controls": "Controls",
		"section.programs": "Programs",
		"section.alerts": "Notices",
		"section.dock": "Dock",
		"section.details": "Robot settings",
		"section.maintenance": "Maintenance",
		"section.map": "Map",
		"section.diagnostics": "Technical diagnostics",
		"metric.battery": "Battery",
		"metric.progress": "Progress",
		"metric.area": "Area",
		"metric.duration": "Duration",
		"metric.last_start": "Last start",
		"metric.last_end": "Last end",
		"compact.alert_count": "{count} notices",
		"compact.dock_active": "Dock active",
		"program.confirm_title": "Start program?",
		"program.confirm_text": "Start “{name}” on “{robot}” now?",
		"program.sent": "Request for “{name}” sent.",
		"program.started": "“{name}” started.",
		"program.unconfirmed": "Request sent, but start of “{name}” was not confirmed.",
		"program.failed": "“{name}” could not be started.",
		"program.pending": "Requesting start …",
		"program.unavailable": "Program is unavailable.",
		"program.busy": "Another program cannot be started during the current activity.",
		"program.requirement_failed": "Requirement “{name}” is not met.",
		"program.no_items": "No programs configured.",
		"confirm.stop_title": "Stop cleaning?",
		"confirm.stop_text": "The current cleaning will end and will not resume automatically.",
		"confirm.return_title": "Return to dock?",
		"confirm.return_text": "The current cleaning will be interrupted for the return trip.",
		"confirm.switch_title": "Change switch?",
		"command.failed": "The command could not be performed.",
		"command.sent": "Command sent.",
		"dock.ready": "Dock ready",
		"dock.status_ready": "Ready",
		"dock.status_tanks_ok": "Ready · Tanks OK",
		"dock.clean_water_tank": "Clean water",
		"dock.dirty_water_tank": "Dirty water",
		"dock.cleaning_solution": "Detergent",
		"dock.drying": "Mop drying",
		"dock.mop_drying": "Mop drying",
		"dock.remaining": "{value} left",
		"dock.error": "Dock error",
		"dock.unknown": "Check status",
		"dock.unavailable": "Dock unavailable",
		"dock.on": "On",
		"dock.off": "Off",
		"binary.ok": "OK",
		"binary.check": "Check",
		"binary.installed": "Installed",
		"binary.missing": "Missing",
		"alert.since": "since {time}",
		"alert.robot_unavailable": "Robot unavailable",
		"alert.robot_offline": "Robot offline",
		"alert.vacuum_error": "Robot error",
		"alert.dock_error": "Dock error",
		"alert.water_shortage": "Water shortage",
		"alert.dock_clean_water_tank": "Check clean-water tank",
		"alert.dock_dirty_water_tank": "Check dirty-water tank",
		"alert.dock_cleaning_solution": "Check cleaning solution",
		"setting.vacuum_mode": "Cleaning mode",
		"setting.mop_mode": "Mop mode",
		"setting.mop_intensity": "Mop intensity",
		"setting.volume": "Volume",
		"setting.emptying_mode": "Emptying mode",
		"setting.child_lock": "Child lock",
		"diagnostic.raw_state": "Raw state",
		"diagnostic.last_changed": "Changed",
		"config.warning.duplicate_program": "The duplicate program “{value}” was included only once.",
		"config.warning.duplicate_section": "The duplicate section “{value}” was included only once.",
		"maintenance.remaining": "Remaining",
		"maintenance.due_soon": "{name} due soon",
		"maintenance.due": "{name} due",
		"maintenance.is_overdue": "{name} overdue",
		"maintenance.alert_summary": "{count} maintenance notices",
		"maintenance.most_urgent": "Most urgent: {name}, {value}",
		"maintenance.overdue": "overdue",
		"maintenance.hours": "{value} operating hours",
		"maintenance.hour": "1 operating hour",
		"maintenance.under_one_hour": "less than 1 operating hour",
		"maintenance.next": "{name}, {value}",
		"common.unknown": "Unknown",
		"common.unavailable": "Unavailable",
		"common.critical": "Critical"
	}
};
function Ue(e) {
	return (e?.locale?.language || e?.language || globalThis.document?.documentElement.lang || globalThis.navigator?.language || "en").toLowerCase().startsWith("de") ? "de" : "en";
}
function T(e, t, n) {
	let r = He[Ue(e)][t] ?? He.en[t] ?? t;
	for (let [e, t] of Object.entries(n ?? {})) r = r.replaceAll(`{${e}}`, String(t));
	return r;
}
function We(e, t) {
	return T(e, `state.${t}`);
}
function Ge(e, t) {
	return T(e, `task.${t}`);
}
//#endregion
//#region src/ha.ts
var Ke = {
	PAUSE: 4,
	STOP: 8,
	RETURN_HOME: 16,
	LOCATE: 512,
	START: 8192
};
function qe(e, t) {
	if (!e) return !1;
	let n = Number(e.attributes.supported_features ?? 0);
	return Number.isFinite(n) && (n & t) !== 0;
}
function Je(e, ...t) {
	return !!(e && t.includes(e.state.toLowerCase()));
}
function E(e, t) {
	if (!t) return "";
	if (e.formatEntityName) try {
		return e.formatEntityName(t, { type: "entity" });
	} catch {}
	return t.attributes.friendly_name ?? t.entity_id;
}
function D(e, t, n) {
	if (!t) return "";
	if (e.formatEntityState) try {
		return n === void 0 ? e.formatEntityState(t) : e.formatEntityState(t, n);
	} catch {}
	let r = t.attributes.unit_of_measurement, i = n ?? t.state;
	return r ? `${i} ${r}` : i;
}
function Ye(e, t, n = /* @__PURE__ */ new Date()) {
	let r = new Date(t ?? "");
	if (Number.isNaN(r.getTime())) return;
	let { language: i, time_format: a, time_zone: o } = e.locale ?? {}, s = { ...o === "server" && e.config?.time_zone ? { timeZone: e.config.time_zone } : {} }, c = {
		...s,
		hour: "numeric",
		minute: "2-digit",
		...a === "12" || a === "24" ? { hourCycle: a === "12" ? "h12" : "h23" } : {}
	}, l = (t, n) => new Intl.DateTimeFormat(a === "system" ? void 0 : i ?? e.language, t).format(n);
	try {
		let e = {
			...s,
			dateStyle: "short"
		};
		return l(e, r) === l(e, n) ? l(c, r) : l({
			...c,
			day: "numeric",
			month: "short"
		}, r);
	} catch {
		return;
	}
}
var O = {
	s: 1 / 60,
	min: 1,
	h: 60,
	d: 1440
};
function Xe(e, t) {
	let n = O[t.attributes.unit_of_measurement ?? ""], r = t.state.trim() === "" ? NaN : Number(t.state);
	if (!n || !Number.isFinite(r) || r <= 0) return;
	let i = e.locale?.language ?? e.language, a = (e, t, n = 0) => new Intl.NumberFormat(i, {
		style: "unit",
		unit: t,
		unitDisplay: "long",
		maximumFractionDigits: n
	}).format(e), o = Math.max(1, Math.round(r * n));
	try {
		if (o >= 2 * O.d) {
			let e = o / O.d;
			return a(e, "day", +(e < 10));
		}
		if (o >= 3 * O.h) return a(o / O.h, "hour");
		let e = Math.floor(o / O.h), t = o % O.h;
		return [e > 0 ? a(e, "hour") : "", t > 0 || e === 0 ? a(t, "minute") : ""].filter(Boolean).join(" ");
	} catch {
		return;
	}
}
function Ze(e, t) {
	let n = Math.round(t * 10) / 10, r = n < 10 ? n : Math.ceil(n);
	if (r < 1) return T(e, "maintenance.under_one_hour");
	if (r === 1) return T(e, "maintenance.hour");
	let i = String(r);
	try {
		i = new Intl.NumberFormat(e.locale?.language ?? e.language).format(r);
	} catch {}
	return T(e, "maintenance.hours", { value: i });
}
function k(e, t) {
	e.dispatchEvent(new CustomEvent("hass-more-info", {
		bubbles: !0,
		composed: !0,
		detail: { entityId: t }
	}));
}
function Qe(e, t, n) {
	e.dispatchEvent(new CustomEvent("hass-action", {
		bubbles: !0,
		composed: !0,
		detail: {
			config: {
				...n ? { entity: n } : {},
				tap_action: t
			},
			action: "tap"
		}
	}));
}
function $e(e, t) {
	let n = t.attributes.entity_picture;
	if (n) {
		if (t.entity_id.startsWith("image.")) {
			let e = n.includes("?") ? "&" : "?";
			n = `${n}${e}state=${encodeURIComponent(t.state)}`;
		}
		return /^https?:\/\//i.test(n) ? n : e.hassUrl ? e.hassUrl(n) : n;
	}
}
function A(e) {
	if (!(!e || Je(e, "unknown", "unavailable"))) {
		if (Je(e, "on", "true", "yes", "1", "active", "connected", "home")) return !0;
		if (Je(e, "off", "false", "no", "0", "inactive", "disconnected", "not_home")) return !1;
	}
}
//#endregion
//#region src/state.ts
var j = [
	"0",
	"none",
	"ok",
	"no_error"
], et = /* @__PURE__ */ new Set(["unavailable"]), tt = /* @__PURE__ */ new Set(["unknown", "unavailable"]), nt = /* @__PURE__ */ new Set([
	"on",
	"true",
	"1"
]), rt = /* @__PURE__ */ new Set([
	"off",
	"false",
	"0"
]), it = [
	"unavailable",
	"offline",
	"error",
	"cleaning",
	"paused",
	"returning",
	"charging",
	"docked",
	"idle",
	"unknown"
], at = [
	"error",
	"offline",
	"unavailable",
	"cleaning",
	"paused",
	"returning",
	"charging",
	"docked",
	"idle",
	"unknown"
], ot = [
	"combo",
	"mop",
	"vacuum",
	"unknown"
], st = {
	unavailable: "unavailable",
	offline: "offline",
	error: "error",
	cleaning: "cleaning",
	vacuuming: "cleaning",
	mopping: "cleaning",
	sweeping: "cleaning",
	paused: "paused",
	pause: "paused",
	returning: "returning",
	returning_home: "returning",
	"returning home": "returning",
	going_home: "returning",
	charging: "charging",
	docked: "docked",
	at_base: "docked",
	"at base": "docked",
	charging_complete: "docked",
	idle: "idle",
	ready: "idle",
	standby: "idle",
	unknown: "unknown"
};
function M(e) {
	if (typeof e != "string" && typeof e != "number") return;
	let t = String(e).trim().toLocaleLowerCase("en-US");
	return t.length > 0 ? t : void 0;
}
function N(e, t) {
	if (t) return e.states[t];
}
function ct(e) {
	if (!e) return !0;
	let t = M(e.state);
	return t === void 0 || et.has(t);
}
function P(e) {
	let t = M(e?.state);
	return t !== void 0 && !tt.has(t);
}
function F(e) {
	let t = M(e?.state);
	return t !== void 0 && nt.has(t);
}
function lt(e) {
	let t = M(e?.state);
	return t !== void 0 && rt.has(t);
}
function ut(e) {
	if (typeof e == "number") return Number.isFinite(e) ? e : void 0;
	if (typeof e != "string") return;
	let t = e.trim();
	if (t.length === 0 || !/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/iu.test(t)) return;
	let n = Number(t);
	return Number.isFinite(n) ? n : void 0;
}
function dt(e) {
	let t = ut(e);
	if (t !== void 0) return Math.min(100, Math.max(0, t));
}
function ft(e) {
	if (P(e)) return dt(e?.state);
}
function pt(e, t = j) {
	let n = M(e);
	return n === void 0 || t.some((e) => {
		let t = M(e);
		return t !== void 0 && t === n;
	});
}
function mt(e, t = j) {
	return P(e) ? !pt(e?.state, t) : !1;
}
function ht(e, t) {
	let n = M(e), r = M(t);
	return n !== void 0 && r !== void 0 && n === r;
}
function gt(e, t) {
	let n = t?.activity;
	if (!(!n || M(e) === void 0)) for (let t of it) {
		let r = n[t];
		if (Array.isArray(r) && r.some((t) => ht(e, t))) return t;
	}
}
function _t(e) {
	let t = M(e);
	return t === void 0 ? void 0 : st[t];
}
function vt(e, t) {
	if (e) return gt(e.state, t) ?? _t(e.state);
}
function yt(e) {
	for (let t of at) if (e.includes(t)) return t;
}
function bt(e, t, n = j) {
	let { primary: r, status: i, cleaning: a, charging: o, vacuumError: s } = e;
	if (ct(r)) return "unavailable";
	if (mt(s, n)) return "error";
	let c = yt([vt(r, t), P(i) ? vt(i, t) : void 0]);
	return c === "error" || c === "offline" || c === "unavailable" || c === "paused" || c === "returning" ? c : c === "cleaning" || F(a) ? "cleaning" : c === "charging" || F(o) ? "charging" : c ?? "unknown";
}
function xt(e, t) {
	let n = t?.task_kind;
	if (!(!n || M(e) === void 0)) for (let t of ot) {
		let r = n[t];
		if (Array.isArray(r) && r.some((t) => ht(e, t))) return t;
	}
}
function St(e) {
	return e === "vacuum" || e === "mop" || e === "combo" || e === "unknown";
}
function Ct(e, t, n, r) {
	if (!t) return "unknown";
	let i = [
		e.status,
		e.primary,
		e.vacuumMode,
		e.mopMode,
		e.mopIntensity
	];
	for (let e of i) {
		if (!P(e)) continue;
		let t = xt(e?.state, n);
		if (t !== void 0) return t;
	}
	return St(r) ? r : "unknown";
}
function wt(e) {
	return typeof e == "string" ? {
		entity: e,
		on_is: "unknown"
	} : e;
}
function I(e, t) {
	let n = e?.attributes.friendly_name;
	return typeof n == "string" && n.trim().length > 0 ? n : t;
}
function L(e, t, n, r) {
	let i = {
		key: e,
		severity: t,
		label: n
	};
	return r && (i.entityId = r.entity_id, i.rawState = r.state), i;
}
function R(e, t, n) {
	return e.alerts?.severities?.[t] ?? n;
}
function Tt(e, t, n, r, i, a) {
	let o = wt(r);
	if (!o || o.on_is === "unknown" || !o.on_is) return;
	let s = N(t, o.entity);
	P(s) && ((o.on_is === "warning" || o.on_is === "missing") && F(s) || (o.on_is === "ok" || o.on_is === "installed") && lt(s)) && e.push(L(n, a, o.name ?? I(s, i), s));
}
var Et = {
	s: 1 / 3600,
	min: 1 / 60,
	h: 1,
	d: 24,
	w: 168
};
function z(e, t) {
	return t?.time_unit !== "sensor" && (e?.attributes.unit_of_measurement ?? "") in Et;
}
function B(e, t) {
	let n = P(e) ? ut(e?.state) : void 0;
	return n !== void 0 && z(e, t) ? n * Et[e.attributes.unit_of_measurement] : n;
}
function Dt(e, t) {
	let n = t?.defaults?.warning_below ?? 20, r = e.warning_below ?? Math.max(n, e.critical_below ?? n);
	return {
		warning: r,
		critical: e.critical_below ?? Math.min(t?.defaults?.critical_below ?? 5, r)
	};
}
function Ot(e, t) {
	let n = t.maintenance?.items ?? [], r = [];
	for (let i of n) {
		let n = N(e, i.entity), a = B(n, t.maintenance);
		if (a === void 0) continue;
		let o = Dt(i, t.maintenance), s = a <= o.critical ? i.critical_severity ?? R(t, "maintenance_critical", "critical") : a <= o.warning ? i.warning_severity ?? R(t, "maintenance_warning", "warning") : void 0;
		s && r.push(L(`maintenance:${i.entity}`, s, i.name ?? I(n, "Maintenance required"), n));
	}
	return r;
}
function kt(e, t, n) {
	let r = t.error_handling?.clear_states ?? j, i = [], a = N(e, t.entity), o = N(e, t.entities?.vacuum_error), s = N(e, t.dock?.entities?.error);
	if (n === "unavailable" ? i.push(L("robot_unavailable", R(t, "robot_unavailable", "critical"), "Vacuum unavailable", a)) : n === "offline" && i.push(L("robot_offline", R(t, "robot_offline", "critical"), "Vacuum offline", a)), mt(o, r)) i.push(L("vacuum_error", R(t, "vacuum_error", "critical"), I(o, "Vacuum error"), o));
	else if (n === "error") {
		let n = N(e, t.entities?.status), r = _t(a?.state) === "error" ? a : n;
		i.push(L("vacuum_error", R(t, "vacuum_error", "critical"), I(r, "Vacuum error"), r));
	}
	mt(s, r) && i.push(L("dock_error", R(t, "dock_error", "critical"), I(s, "Dock error"), s));
	let c = N(e, t.entities?.water_shortage);
	F(c) && i.push(L("water_shortage", R(t, "water_shortage", "warning"), I(c, "Water shortage"), c));
	let l = t.dock?.entities;
	Tt(i, e, "dock_clean_water_tank", l?.clean_water_tank, "Clean-water tank", R(t, "dock_clean_water_tank", "warning")), Tt(i, e, "dock_dirty_water_tank", l?.dirty_water_tank, "Dirty-water tank", R(t, "dock_dirty_water_tank", "warning")), Tt(i, e, "dock_cleaning_solution", l?.cleaning_solution, "Cleaning solution", R(t, "dock_cleaning_solution", "warning")), t.alerts?.maintenance !== !1 && i.push(...Ot(e, t));
	let u = {
		critical: 0,
		warning: 1,
		info: 2
	};
	return i.sort((e, t) => u[e.severity] - u[t.severity]);
}
function At(e) {
	return Object.values(e.dock?.entities ?? {}).some(Boolean);
}
function jt(e, t, n = []) {
	let r = t.dock?.entities;
	if (!r || !At(t)) return [];
	let i = [], a = N(e, r.mop_drying), o = N(e, r.error);
	return mt(o, t.error_handling?.clear_states ?? j) && i.push("error"), F(a) && i.push("mop_drying"), n.some((e) => e.key.startsWith("maintenance:") && t.maintenance?.items?.some((t) => t.entity === e.entityId && t.kind?.startsWith("dock") === !0)) && i.push("maintenance_required"), i.length > 0 ? i : P(a) || P(o) ? ["idle"] : [];
}
function Mt(e) {
	return P(e) ? e : void 0;
}
var Nt = /* @__PURE__ */ new WeakMap();
function Pt(e, t) {
	let n = e?.[t]?.device_id;
	if (!e || !n) return [];
	let r = Nt.get(e);
	r || (r = /* @__PURE__ */ new Map(), Nt.set(e, r));
	let i = r.get(t);
	return i || (i = Object.keys(e).filter((t) => t.startsWith("sensor.") && e[t]?.device_id === n).sort(), r.set(t, i)), i;
}
function Ft(e, t) {
	return Pt(e.entities, t).filter((t) => e.states[t]?.attributes.device_class === "battery");
}
function It(e, t, n) {
	let r = ft(n);
	if (r !== void 0) return r;
	if (t) for (let n of Ft(e, t.entity_id)) {
		let t = ft(e.states[n]);
		if (t !== void 0) return t;
	}
	return dt(t?.attributes.battery_level);
}
function Lt(e, t, n) {
	let r = N(e, t.entity), i = t.entities ?? {}, a = N(e, i.status), o = N(e, i.cleaning), s = N(e, i.charging), c = N(e, i.vacuum_error), l = t.error_handling?.clear_states ?? j, u = bt({
		primary: r,
		status: a,
		cleaning: o,
		charging: s,
		vacuumError: c
	}, t.state_map, l), d = r !== void 0 && u !== "unavailable" && u !== "offline", f = d && F(o), ee = d && u !== "error" && (f || u === "cleaning" || u === "paused"), te = d && (u === "charging" || F(s)), p = Ct({
		primary: r,
		status: a,
		vacuumMode: N(e, i.vacuum_mode),
		mopMode: N(e, i.mop_mode),
		mopIntensity: N(e, i.mop_intensity)
	}, ee, t.state_map, n), ne = kt(e, t, u), m = d;
	return {
		primary: r,
		activity: u,
		taskKind: p,
		sessionActive: ee,
		battery: m ? It(e, r, N(e, i.battery)) : void 0,
		charging: te,
		progress: m ? ft(N(e, i.progress)) : void 0,
		area: m ? Mt(N(e, i.area)) : void 0,
		duration: m ? Mt(N(e, i.duration)) : void 0,
		status: m ? Mt(a) ?? Mt(r) : void 0,
		dockActivities: jt(e, t, ne),
		alerts: ne
	};
}
function Rt(e) {
	let t = /* @__PURE__ */ new Set([e.entity]), n = (e) => {
		e && t.add(e);
	};
	return Object.values(e.entities).forEach(n), e.programs.items.forEach((e) => n(e.entity)), Object.values(e.dock.entities).forEach((e) => n(wt(e)?.entity)), e.maintenance.items.forEach((e) => n(e.entity)), e.diagnostics.items.forEach((e) => n(e.entity)), [...t];
}
function zt(e, t, n, r) {
	if (e.language !== t.language || e.locale !== t.locale || e.entities !== t.entities || e.devices !== t.devices || e.formatEntityState !== t.formatEntityState || e.formatEntityName !== t.formatEntityName) return !0;
	if (e.states === t.states) return !1;
	let i = (n) => e.states[n] !== t.states[n];
	return n.some(i) || Ft(t, r).some(i);
}
//#endregion
//#region src/editor.ts
var Bt = [
	"combined",
	"robot",
	"dock"
], Vt = [
	"auto",
	"compact",
	"comfortable",
	"detailed"
], Ht = ["adaptive", "accent"], Ut = [
	"info",
	"warning",
	"critical"
], Wt = {
	robot_unavailable: "critical",
	robot_offline: "critical",
	vacuum_error: "critical",
	dock_error: "critical",
	water_shortage: "warning",
	dock_clean_water_tank: "warning",
	dock_dirty_water_tank: "warning",
	dock_cleaning_solution: "warning",
	maintenance_warning: "warning",
	maintenance_critical: "critical"
}, Gt = [
	"robot_unavailable",
	"robot_offline",
	"vacuum_error",
	"dock_error",
	"water_shortage",
	"dock_clean_water_tank",
	"dock_dirty_water_tank",
	"dock_cleaning_solution",
	"maintenance_warning",
	"maintenance_critical"
], Kt = [
	"expanded",
	"collapsed",
	"hidden"
], qt = [
	"unknown",
	"ok",
	"warning",
	"active",
	"installed",
	"missing"
], Jt = [
	"vacuum",
	"mop",
	"combo",
	"unknown"
], Yt = [
	"battery",
	"progress",
	"area",
	"duration"
], Xt = [
	"activity",
	"controls",
	"programs",
	"alerts",
	"dock",
	"details",
	"maintenance",
	"map",
	"diagnostics"
], Zt = [
	"activity",
	"controls",
	"programs",
	"alerts",
	"dock"
], Qt = [
	"activity",
	"controls",
	"programs",
	"alerts"
], $t = [
	"alerts",
	"dock",
	"maintenance",
	"diagnostics"
], en = [
	"activity",
	"controls",
	"programs",
	"alerts",
	"dock",
	"details",
	"maintenance",
	"map",
	"diagnostics"
], tn = [
	{
		key: "status",
		domains: ["sensor"]
	},
	{
		key: "battery",
		domains: ["sensor"]
	},
	{
		key: "charging",
		domains: ["binary_sensor"]
	},
	{
		key: "cleaning",
		domains: ["binary_sensor"]
	},
	{
		key: "progress",
		domains: ["sensor"]
	},
	{
		key: "area",
		domains: ["sensor"]
	},
	{
		key: "duration",
		domains: ["sensor"]
	},
	{
		key: "last_start",
		domains: ["sensor"]
	},
	{
		key: "last_end",
		domains: ["sensor"]
	},
	{
		key: "map",
		domains: ["image", "camera"]
	},
	{
		key: "vacuum_mode",
		domains: ["select"]
	},
	{
		key: "mop_mode",
		domains: ["select"]
	},
	{
		key: "mop_intensity",
		domains: ["select"]
	},
	{
		key: "volume",
		domains: ["number"]
	},
	{
		key: "mop_attached",
		domains: ["binary_sensor"]
	},
	{
		key: "water_tank_attached",
		domains: ["binary_sensor"]
	},
	{
		key: "water_shortage",
		domains: ["binary_sensor"]
	},
	{
		key: "vacuum_error",
		domains: ["sensor"]
	}
], V = {
	de: {
		basic: "Basis",
		robot: "Saugroboter",
		name: "Name (optional)",
		view: "Ansicht",
		density: "Dichte",
		appearance: "Design",
		entities: "Entitäten",
		entitiesHint: "Optionale Quellen für Status, Fortschritt, Wischen und Karte.",
		selectedSummary: "{count} von {total} ausgewählt",
		programs: "Programme",
		programsHint: "Reinigungsprogramme und Routinen werden als Button-Entitäten hinzugefügt. Vor jedem Start fragt die Karte immer nach einer Bestätigung.",
		noPrograms: "Noch keine ausgewählt",
		programsSummary: "{count} ausgewählt",
		chooseButton: "Button-Entität auswählen",
		add: "Hinzufügen",
		remove: "Entfernen",
		program: "Programm",
		programName: "Anzeigename (optional)",
		kind: "Reinigungsart",
		duplicateProgram: "Dieses Programm wurde bereits hinzugefügt.",
		missingRobot: "Bitte eine vacuum-Entität auswählen.",
		unknownValue: "Unbekannter Wert",
		viewCombined: "Roboter und Station",
		viewRobot: "Nur Roboter",
		viewDock: "Nur Station",
		densityAuto: "Automatisch",
		densityCompact: "Kompakt",
		densityComfortable: "Komfortabel",
		densityDetailed: "Detailliert",
		appearanceAdaptive: "An Dashboard/Theme angepasst (empfohlen)",
		appearanceAccent: "Dynamisch und farbig",
		quickInfo: "Schnellinformationen",
		quickInfoHint: "Werte unter dem Status. Name und Status bleiben immer sichtbar.",
		content: "Inhalte",
		visibleSections: "Sichtbare Bereiche",
		noSections: "Nur Name und Status",
		alertsOptional: "Hinweise sind optional. Ohne sie meldet die Karte weder Störungen noch fällige Wartung.",
		alertSettings: "Hinweise",
		alertSummary: "{count} Quellen",
		alertSettingsHint: "Lege für jede verwendete Quelle fest, wie wichtig ihr Hinweis dargestellt wird.",
		severityInfo: "Information",
		severityWarning: "Warnung",
		severityCritical: "Kritisch",
		alert_robot_unavailable: "Roboter nicht verfügbar",
		alert_robot_offline: "Roboter offline",
		alert_vacuum_error: "Roboterfehler",
		alert_dock_error: "Stationsfehler",
		alert_water_shortage: "Wassermangel",
		alert_dock_clean_water_tank: "Frischwassertank",
		alert_dock_dirty_water_tank: "Schmutzwassertank",
		alert_dock_cleaning_solution: "Reinigungsflüssigkeit",
		alert_maintenance_warning: "Wartung fällig",
		alert_maintenance_critical: "Wartung dringend",
		maintenanceSettings: "Wartung",
		maintenanceSettingsHint: "Ein Hinweis erscheint, sobald der Rest die eingestellte Grenze erreicht oder unterschreitet.",
		maintenanceSummary: "{count} Punkte",
		maintenanceDue: "{count} fällig",
		maintenanceHoursHint: "Betriebsstunden laufen nur weiter, während das Gerät arbeitet. Im Alltag dauert es also deutlich länger.",
		maintenanceTime: "Zeiten angeben in",
		maintenanceTimeHours: "Betriebsstunden (empfohlen)",
		maintenanceTimeSensor: "Einheit des Sensors",
		maintenanceNoticeOff: "Hinweise auf fällige Wartung sind unter „Inhalte“ ausgeschaltet.",
		remaining: "noch {value}",
		overdue: "überfällig",
		noValue: "kein Messwert",
		warningBelow: "Hinweis unter",
		criticalBelow: "Dringend unter",
		warningSeverity: "Hinweis als",
		criticalSeverity: "Dringend als",
		unit_d: "Tage",
		unit_h: "Stunden",
		unit_min: "Minuten",
		unit_s: "Sekunden",
		sectionActivity: "Aktivität",
		sectionControls: "Steuerung",
		sectionPrograms: "Programme",
		sectionAlerts: "Hinweise",
		sectionDock: "Station",
		sectionDetails: "Robotereinstellungen",
		sectionMaintenance: "Wartungsliste",
		sectionDueMaintenance: "Fällige Wartung",
		sectionMap: "Karte",
		sectionDiagnostics: "Technische Diagnose",
		kindVacuum: "Saugen",
		kindMop: "Wischen",
		kindCombo: "Saugen und Wischen",
		kindUnknown: "Nicht festgelegt",
		status: "Status",
		battery: "Batterie",
		charging: "Ladestatus",
		cleaning: "Reinigt",
		progress: "Reinigungsfortschritt",
		area: "Reinigungsfläche",
		duration: "Reinigungszeit",
		last_start: "Letzter Reinigungsbeginn",
		last_end: "Letztes Reinigungsende",
		map: "Karte",
		vacuum_mode: "Saugmodus",
		mop_mode: "Wischmodus",
		mop_intensity: "Wischintensität",
		volume: "Lautstärke",
		mop_attached: "Mopp angebracht",
		water_tank_attached: "Wassertank angebracht",
		water_shortage: "Wasserknappheit",
		vacuum_error: "Staubsaugerfehler",
		dock: "Station",
		dockHint: "Darstellung, Aktivitäten, Füllstände und Einstellungen der Reinigungsstation festlegen.",
		dockDisplay: "Darstellung",
		displayExpanded: "Ausgeklappt",
		displayCollapsed: "Eingeklappt",
		displayHidden: "Ausgeblendet",
		dockError: "Stationsfehler",
		mopDrying: "Mopp-Trocknung",
		dryingRemaining: "Verbleibende Trocknungszeit",
		emptyingMode: "Entleerungsmodus",
		childLock: "Kindersicherung",
		cleanWaterTank: "Frischwassertank",
		dirtyWaterTank: "Schmutzwassertank",
		cleaningSolution: "Reinigungsflüssigkeit",
		onMeaning: "Bedeutung des Zustands „on“",
		onUnknown: "Wie von Home Assistant gemeldet",
		onOk: "In Ordnung",
		onWarning: "Warnung",
		onActive: "Aktiv",
		onInstalled: "Vorhanden / eingesetzt",
		onMissing: "Fehlt"
	},
	en: {
		basic: "Basics",
		robot: "Vacuum robot",
		name: "Name (optional)",
		view: "View",
		density: "Density",
		appearance: "Design",
		entities: "Entities",
		entitiesHint: "Optional sources for status, progress, mopping, and the map.",
		selectedSummary: "{count} of {total} selected",
		programs: "Programs",
		programsHint: "Cleaning programs and routines are added as button entities. The card always asks for confirmation before starting one.",
		noPrograms: "None selected yet",
		programsSummary: "{count} selected",
		chooseButton: "Choose button entity",
		add: "Add",
		remove: "Remove",
		program: "Program",
		programName: "Display name (optional)",
		kind: "Cleaning type",
		duplicateProgram: "This program has already been added.",
		missingRobot: "Please select a vacuum entity.",
		unknownValue: "Unknown value",
		viewCombined: "Robot and dock",
		viewRobot: "Robot only",
		viewDock: "Dock only",
		densityAuto: "Automatic",
		densityCompact: "Compact",
		densityComfortable: "Comfortable",
		densityDetailed: "Detailed",
		appearanceAdaptive: "Match dashboard/theme (recommended)",
		appearanceAccent: "Dynamic and colorful",
		quickInfo: "Quick information",
		quickInfoHint: "Values below the status. Name and status always remain visible.",
		content: "Content",
		visibleSections: "Visible sections",
		noSections: "Name and status only",
		alertsOptional: "Notices are optional. Without them, the card reports neither problems nor due maintenance.",
		alertSettings: "Notices",
		alertSummary: "{count} sources",
		alertSettingsHint: "Choose how prominently each configured notice source should be displayed.",
		severityInfo: "Information",
		severityWarning: "Warning",
		severityCritical: "Critical",
		alert_robot_unavailable: "Robot unavailable",
		alert_robot_offline: "Robot offline",
		alert_vacuum_error: "Robot error",
		alert_dock_error: "Dock error",
		alert_water_shortage: "Water shortage",
		alert_dock_clean_water_tank: "Clean-water tank",
		alert_dock_dirty_water_tank: "Dirty-water tank",
		alert_dock_cleaning_solution: "Cleaning solution",
		alert_maintenance_warning: "Maintenance due",
		alert_maintenance_critical: "Maintenance urgent",
		maintenanceSettings: "Maintenance",
		maintenanceSettingsHint: "A notice appears as soon as the remaining amount reaches the limit or falls below it.",
		maintenanceSummary: "{count} items",
		maintenanceDue: "{count} due",
		maintenanceHoursHint: "Operating hours only count while the device is working. In everyday life, it takes considerably longer.",
		maintenanceTime: "Show times in",
		maintenanceTimeHours: "Operating hours (recommended)",
		maintenanceTimeSensor: "Unit of the sensor",
		maintenanceNoticeOff: "Notices about due maintenance are turned off under “Content”.",
		remaining: "{value} left",
		overdue: "overdue",
		noValue: "no reading",
		warningBelow: "Notice below",
		criticalBelow: "Urgent below",
		warningSeverity: "Show notice as",
		criticalSeverity: "Show urgent as",
		unit_d: "days",
		unit_h: "hours",
		unit_min: "minutes",
		unit_s: "seconds",
		sectionActivity: "Activity",
		sectionControls: "Controls",
		sectionPrograms: "Programs",
		sectionAlerts: "Notices",
		sectionDock: "Dock",
		sectionDetails: "Robot settings",
		sectionMaintenance: "Maintenance list",
		sectionDueMaintenance: "Due maintenance",
		sectionMap: "Map",
		sectionDiagnostics: "Technical diagnostics",
		kindVacuum: "Vacuum",
		kindMop: "Mop",
		kindCombo: "Vacuum and mop",
		kindUnknown: "Not specified",
		status: "Status",
		battery: "Battery",
		charging: "Charging state",
		cleaning: "Cleaning",
		progress: "Cleaning progress",
		area: "Cleaned area",
		duration: "Cleaning duration",
		last_start: "Last cleaning start",
		last_end: "Last cleaning end",
		map: "Map",
		vacuum_mode: "Vacuum mode",
		mop_mode: "Mop mode",
		mop_intensity: "Mop intensity",
		volume: "Volume",
		mop_attached: "Mop attached",
		water_tank_attached: "Water tank attached",
		water_shortage: "Water shortage",
		vacuum_error: "Vacuum error",
		dock: "Dock",
		dockHint: "Configure the cleaning dock's display, activities, levels, and settings.",
		dockDisplay: "Display",
		displayExpanded: "Expanded",
		displayCollapsed: "Collapsed",
		displayHidden: "Hidden",
		dockError: "Dock error",
		mopDrying: "Mop drying",
		dryingRemaining: "Drying time remaining",
		emptyingMode: "Emptying mode",
		childLock: "Child lock",
		cleanWaterTank: "Clean-water tank",
		dirtyWaterTank: "Dirty-water tank",
		cleaningSolution: "Cleaning solution",
		onMeaning: "Meaning of the “on” state",
		onUnknown: "As reported by Home Assistant",
		onOk: "OK",
		onWarning: "Warning",
		onActive: "Active",
		onInstalled: "Present / installed",
		onMissing: "Missing"
	}
};
function H(e) {
	if (Array.isArray(e)) return e.map((e) => H(e));
	if (typeof e == "object" && e) {
		let t = {};
		for (let [n, r] of Object.entries(e)) t[n] = H(r);
		return t;
	}
	return e;
}
function nn(e) {
	let t = H(e);
	if (!t.programs) return t;
	let n = (t.programs.items ?? []).map((e) => ({
		...e,
		guard: "confirm"
	}));
	return {
		...t,
		programs: {
			...t.programs,
			guard: "confirm",
			items: n
		}
	};
}
function U(e) {
	if (e instanceof CustomEvent) {
		let t = e.detail;
		if (typeof t?.value == "string") return t.value;
	}
	let t = e.currentTarget;
	return typeof t?.value == "string" ? t.value : "";
}
var rn = /* @__PURE__ */ new Map();
function an(e) {
	let t = e.join();
	return rn.get(t) || (rn.set(t, e), e);
}
var on = 300, sn = 2;
function cn() {
	return new Promise((e) => {
		let t = window.setTimeout(e, 100);
		window.requestAnimationFrame(() => {
			window.clearTimeout(t), window.setTimeout(e);
		});
	});
}
var ln = class extends w {
	constructor(...e) {
		super(...e), this._newProgramEntity = "", this._programMessage = "", this._openBlocks = /* @__PURE__ */ new Set(["basic"]), this._previewFirst = !1, this._pickers = /* @__PURE__ */ new Set(), this._nextPickers = /* @__PURE__ */ new Set(), this._newPickers = 0, this._pickersWaiting = !1, this._sharedConfig = "", this._addProgram = () => {
			let e = this._config, t = this._newProgramEntity;
			if (!e || !t) return;
			if ((e.programs?.items ?? []).some((e) => e.entity === t)) {
				this._programMessage = V[this._language].duplicateProgram;
				return;
			}
			let n = {
				entity: t,
				guard: "confirm",
				kind: "unknown"
			}, r = this.hass?.states[t]?.attributes.friendly_name;
			r && (n.name = r);
			let i = H(e);
			i.programs = {
				...i.programs ?? {},
				guard: "confirm",
				items: [...i.programs?.items ?? [], n]
			}, this._newProgramEntity = "", this._programMessage = "", this._commit(i);
		}, this._flushTyping = () => {
			this._typingTimer !== void 0 && (window.clearTimeout(this._typingTimer), this._typingTimer = void 0, this._share());
		};
	}
	static {
		this.properties = {
			hass: { attribute: !1 },
			_config: { state: !0 },
			_newProgramEntity: { state: !0 },
			_programMessage: { state: !0 },
			_openBlocks: { state: !0 }
		};
	}
	static {
		this.styles = o`
    :host {
      display: block;
      color: var(--primary-text-color);
      --editor-accent: var(--primary-color, #4f8f83);
    }
    * { box-sizing: border-box; }
    .editor { display: grid; gap: 8px; }
    h3, p { margin: 0; }
    h3 { font: inherit; }
    .section {
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.24));
      border-radius: 12px;
      background: var(--card-background-color, var(--ha-card-background, transparent));
    }
    button.toggle {
      width: 100%;
      min-height: 60px;
      display: flex;
      align-items: center;
      gap: 14px;
      padding: 8px 14px;
      border-radius: 11px;
      background: transparent;
      color: inherit;
      font-weight: inherit;
      text-align: start;
    }
    button.toggle:hover { background: color-mix(in srgb, var(--primary-text-color) 4%, transparent); }
    .toggle ha-icon { flex: none; color: var(--secondary-text-color); }
    .toggle-copy { flex: 1; min-width: 0; }
    .toggle-title, .toggle-summary { display: block; }
    .toggle-title { font-size: 1rem; font-weight: 500; line-height: 1.4; }
    .toggle-summary {
      overflow: hidden;
      color: var(--secondary-text-color);
      font-size: 0.82rem;
      line-height: 1.4;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .toggle-summary[data-tone="warning"], .toggle-summary[data-tone="critical"] {
      color: var(--primary-text-color);
      font-weight: 500;
    }
    .toggle-summary[data-tone]::before {
      content: "";
      display: inline-block;
      width: 8px;
      height: 8px;
      margin-inline-end: 6px;
      border-radius: 50%;
      background: var(--success-color, #43a047);
    }
    .toggle-summary[data-tone="info"]::before { background: var(--info-color, #039be5); }
    .toggle-summary[data-tone="warning"]::before { background: var(--warning-color, #ffa600); }
    .toggle-summary[data-tone="critical"]::before { background: var(--error-color, #db4437); }
    .toggle .chevron { transition: transform 150ms ease-in-out; }
    .toggle[aria-expanded="true"] .chevron { transform: rotate(180deg); }
    @media (prefers-reduced-motion: reduce) {
      .toggle .chevron { transition: none; }
    }
    .content { display: grid; gap: 14px; padding: 4px 14px 16px; }
    .hint, .empty, .source-note {
      color: var(--secondary-text-color);
      font-size: 0.875rem;
      line-height: 1.4;
    }
    .field { display: grid; gap: 6px; min-width: 0; }
    label {
      color: var(--secondary-text-color);
      font-size: 0.79rem;
      font-weight: 600;
    }
    input:not([type="checkbox"]), select {
      width: 100%;
      min-height: 44px;
      padding: 0 12px;
      border: 1px solid var(--outline-color, var(--divider-color, #9a9a9a));
      border-radius: 10px;
      outline: none;
      background: var(--card-background-color, var(--ha-card-background, transparent));
      color: var(--primary-text-color);
      font: inherit;
    }
    input:not([type="checkbox"]):focus, select:focus {
      border-color: var(--editor-accent);
      box-shadow: 0 0 0 1px var(--editor-accent);
    }
    fieldset {
      min-width: 0;
      margin: 0;
      padding: 0;
      border: 0;
    }
    legend {
      margin-bottom: 8px;
      color: var(--primary-text-color);
      font-size: 0.9rem;
      font-weight: 650;
    }
    .choice-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 8px;
    }
    .checkbox-option {
      display: flex;
      min-height: 44px;
      align-items: center;
      gap: 10px;
      padding: 8px 10px;
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.24));
      border-radius: 10px;
      color: var(--primary-text-color);
      font-size: 0.88rem;
      font-weight: 500;
      cursor: pointer;
    }
    .checkbox-option:hover {
      background: color-mix(in srgb, var(--secondary-background-color, #f1f1f1) 58%, transparent);
    }
    .checkbox-option:focus-within {
      border-color: var(--editor-accent);
      box-shadow: 0 0 0 1px var(--editor-accent);
    }
    .checkbox-option input {
      width: 20px;
      height: 20px;
      flex: 0 0 auto;
      margin: 0;
      accent-color: var(--editor-accent);
      cursor: pointer;
    }
    ha-entity-picker { display: block; width: 100%; }
    .picker-placeholder { min-height: 80px; color: var(--secondary-text-color); font-size: 0.875rem; }
    .program-list { display: grid; gap: 10px; }
    .maintenance-config-list { display: grid; gap: 8px; }
    .maintenance-config {
      border-radius: 12px;
      background: color-mix(in srgb, var(--secondary-background-color, #f1f1f1) 60%, transparent);
    }
    .maintenance-config .toggle { min-height: 52px; padding-inline: 12px; }
    .maintenance-config .toggle-title { font-size: 0.92rem; }
    .maintenance-config .content { gap: 10px; padding-inline: 12px; }
    .pair {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      align-items: end;
      gap: 10px;
    }
    .choice-row {
      display: grid;
      grid-template-columns: minmax(0, 1fr) minmax(0, 150px);
      align-items: center;
      gap: 12px;
    }
    .choice-row label { color: var(--primary-text-color); font-size: 0.88rem; font-weight: 500; }
    .choice-list { display: grid; gap: 8px; }
    .program {
      display: grid;
      gap: 12px;
      padding: 13px;
      border-radius: 12px;
      background: color-mix(in srgb, var(--secondary-background-color, #f1f1f1) 72%, transparent);
    }
    .program-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
    }
    .program-title {
      min-width: 0;
      font-size: 0.9rem;
      font-weight: 650;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .add-row {
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto;
      align-items: end;
      gap: 10px;
    }
    button {
      min-height: 40px;
      padding: 0 14px;
      border: 0;
      border-radius: 10px;
      background: var(--editor-accent);
      color: var(--text-primary-color, white);
      font: inherit;
      font-weight: 650;
      cursor: pointer;
    }
    button.secondary {
      min-height: 34px;
      padding: 0 10px;
      background: transparent;
      color: var(--error-color, #c62828);
    }
    button:not(.toggle):hover:not(:disabled) { filter: brightness(1.05); }
    button:focus-visible { outline: 2px solid var(--editor-accent); outline-offset: 2px; }
    button:disabled { cursor: default; opacity: 0.45; }
    .warning { color: var(--warning-color, #ad6700); font-size: 0.84rem; }
    @media (max-width: 600px) {
      .add-row, .choice-grid { grid-template-columns: 1fr; }
    }
  `;
	}
	setConfig(e) {
		let t = nn(e), n = JSON.stringify(t);
		this._typingTimer === void 0 && n !== this._sharedConfig && (this._sharedConfig = n, this._config = t, this._newProgramEntity = "", this._programMessage = "");
	}
	disconnectedCallback() {
		super.disconnectedCallback(), window.clearTimeout(this._typingTimer), this._typingTimer = void 0;
	}
	shouldUpdate(e) {
		if (e.size !== 1 || !e.has("hass")) return !0;
		let t = e.get("hass"), n = this.hass;
		return !t || !n || !this._config || t.language !== n.language || t.locale !== n.locale || t.entities !== n.entities || t.devices !== n.devices || [...this._config.maintenance?.items ?? [], ...this._config.programs?.items ?? []].some(({ entity: e }) => e && t.states[e] !== n.states[e]);
	}
	async scheduleUpdate() {
		this._previewFirst && (this._previewFirst = !1, await cn()), super.scheduleUpdate();
	}
	updated() {
		this._pickers = this._nextPickers, this._pickersWaiting && cn().then(() => this.requestUpdate());
	}
	render() {
		let e = this._config;
		if (!e) return y``;
		this._nextPickers = /* @__PURE__ */ new Set(), this._newPickers = 0, this._pickersWaiting = !1;
		let t = V[this._language], n = new Set(this._effectiveSectionOrder(e));
		e.alerts?.enabled === !1 && n.delete("alerts"), e.alerts?.enabled === !0 && n.add("alerts");
		let r = e.view ?? "combined", i = this._entityFieldsForContext(r, n), a = e.programs?.items ?? [], o = Gt.filter((t) => this._alertSourceConfigured(e, t)), s = (e.maintenance?.items ?? []).filter((e) => r !== "dock" || e.kind?.startsWith("dock")), c = s.filter((e) => this._maintenanceLevel(e)).length, l = this._sectionLabels(), u = this._sectionsForView(r).filter((e) => n.has(e)).map((e) => l[e]), d = {
			combined: t.viewCombined,
			robot: t.viewRobot,
			dock: t.viewDock
		}, f = Object.values(e.dock?.entities ?? {}).filter(Boolean).length;
		return y`
      <div class="editor">
        ${this._block("basic", "mdi:robot-vacuum", t.basic, d[r] ?? r, () => this._renderBasics(e))}
        ${this._block("visible-sections", "mdi:format-list-checks", t.content, u.join(", ") || t.noSections, () => this._renderContent(e, r, n))}
        ${r !== "dock" && n.has("programs") ? this._block("programs", "mdi:playlist-play", t.programs, a.length > 0 ? t.programsSummary.replace("{count}", String(a.length)) : t.noPrograms, () => this._renderPrograms(a)) : x}
        ${r !== "robot" && n.has("dock") ? this._block("dock", "mdi:home-map-marker", t.dock, this._selectedSummary(f, 8), () => this._renderDock(e, r)) : x}
        ${n.has("alerts") ? this._block("alert-settings", "mdi:bell-outline", t.alertSettings, t.alertSummary.replace("{count}", String(o.length)), () => this._renderAlertSettings(e, o)) : x}
        ${(n.has("alerts") || n.has("maintenance")) && s.length > 0 ? this._block("maintenance-settings", "mdi:wrench-clock", t.maintenanceSettings, [t.maintenanceSummary.replace("{count}", String(s.length)), c > 0 ? t.maintenanceDue.replace("{count}", String(c)) : ""].filter(Boolean).join(" · "), () => y`
                <p class="hint">
                  ${n.has("alerts") && e.alerts?.maintenance === !1 ? t.maintenanceNoticeOff : t.maintenanceSettingsHint}
                  ${s.some((t) => z(this.hass?.states[t.entity], e.maintenance)) ? t.maintenanceHoursHint : x}
                </p>
                ${this._renderMaintenanceTime(e, s)}
                <div class="maintenance-config-list">
                  ${s.map((t) => this._renderMaintenanceConfig(t, (e.maintenance?.items ?? []).indexOf(t)))}
                </div>`) : x}
        ${i.length > 0 ? this._block("entities", "mdi:shape-outline", t.entities, this._selectedSummary(i.filter((t) => e.entities?.[t.key]).length, i.length), () => y`
                <p class="hint">${t.entitiesHint}</p>
                ${i.map((n) => this._entityPicker(e.entities?.[n.key] ?? "", n.domains, t[n.key], (e) => this._updateSemanticEntity(n.key, e)))}`) : x}
      </div>
    `;
	}
	_block(e, t, n, r, i) {
		return y`<section class="section">
      <h3 id="${e}-heading">${this._toggle(e, n, r, t)}</h3>
      ${this._openBlocks.has(e) ? y`<div class="content" id="${e}-content">${i()}</div>` : x}
    </section>`;
	}
	_toggle(e, t, n, r, i) {
		let a = this._openBlocks.has(e);
		return y`<button
      class="toggle"
      type="button"
      data-block=${e}
      aria-expanded=${String(a)}
      aria-controls=${a ? `${e}-content` : x}
      @click=${() => this._toggleBlock(e)}
    >
      ${r ? y`<ha-icon icon=${r} aria-hidden="true"></ha-icon>` : x}
      <span class="toggle-copy">
        <span class="toggle-title">${t}</span>
        <span class="toggle-summary" data-tone=${i ?? x}>${n}</span>
      </span>
      <ha-icon class="chevron" icon="mdi:chevron-down" aria-hidden="true"></ha-icon>
    </button>`;
	}
	_toggleBlock(e) {
		let t = new Set(this._openBlocks);
		t.delete(e) || t.add(e), this._openBlocks = t;
	}
	_selectedSummary(e, t) {
		return V[this._language].selectedSummary.replace("{count}", String(e)).replace("{total}", String(Math.max(e, t)));
	}
	_sectionLabels() {
		let e = V[this._language];
		return {
			activity: e.sectionActivity,
			controls: e.sectionControls,
			programs: e.sectionPrograms,
			alerts: e.sectionAlerts,
			dock: e.sectionDock,
			details: e.sectionDetails,
			maintenance: e.sectionMaintenance,
			map: e.sectionMap,
			diagnostics: e.sectionDiagnostics
		};
	}
	_renderBasics(e) {
		let t = V[this._language];
		return y`
      <div class="field">
        ${this._entityPicker(e.entity ?? "", ["vacuum"], t.robot, (e) => this._updateTopLevel("entity", e))}
        ${e.entity ? x : y`<span class="warning">${t.missingRobot}</span>`}
      </div>
      <div class="field">
        <label for="card-name">${t.name}</label>
        <input id="card-name" type="text" .value=${e.name ?? ""}
          @change=${this._flushTyping}
          @input=${(e) => this._updateTopLevel("name", U(e))} />
      </div>
      <div class="field">
        <label for="card-view">${t.view}</label>
        <select id="card-view" .value=${e.view ?? "combined"}
          @change=${(e) => this._updateTopLevel("view", U(e))}>
          ${this._unknownOption(e.view, Bt)}
          <option value="combined">${t.viewCombined}</option>
          <option value="robot">${t.viewRobot}</option>
          <option value="dock">${t.viewDock}</option>
        </select>
      </div>
      <div class="field">
        <label for="card-density">${t.density}</label>
        <select id="card-density" .value=${e.density ?? "auto"}
          @change=${(e) => this._updateTopLevel("density", U(e))}>
          ${this._unknownOption(e.density, Vt)}
          <option value="auto">${t.densityAuto}</option>
          <option value="compact">${t.densityCompact}</option>
          <option value="comfortable">${t.densityComfortable}</option>
          <option value="detailed">${t.densityDetailed}</option>
        </select>
      </div>
      <div class="field">
        <label for="card-appearance">${t.appearance}</label>
        <select id="card-appearance"
          @change=${(e) => this._updateTopLevel("appearance", U(e))}>
          ${this._unknownOption(e.appearance, Ht)}
          <option value="adaptive" .selected=${e.appearance === void 0 || e.appearance === "adaptive"}>
            ${t.appearanceAdaptive}
          </option>
          <option value="accent" .selected=${e.appearance === "accent"}>
            ${t.appearanceAccent}
          </option>
        </select>
      </div>
    `;
	}
	_renderContent(e, t, n) {
		let r = V[this._language], i = new Set(this._effectiveOverviewItems(e)), a = this._sectionLabels(), o = n.has("alerts") && (e.maintenance?.items?.length ?? 0) > 0;
		return y`
      <fieldset aria-describedby="alerts-optional-note">
        <legend>${r.visibleSections}</legend>
        <div class="choice-grid">
          ${this._sectionsForView(t).map((t) => y`
            ${this._checkbox(`section-${t}`, a[t], n.has(t), (e) => this._updateSection(t, e))}
            ${t === "alerts" && o ? this._checkbox("alerts-maintenance", r.sectionDueMaintenance, e.alerts?.maintenance !== !1, (e) => this._updateMaintenanceNotices(e)) : x}
          `)}
        </div>
      </fieldset>
      <p class="hint" id="alerts-optional-note">${r.alertsOptional}</p>
      ${t === "dock" ? x : y`
        <fieldset aria-describedby="quick-info-hint">
          <legend id="quick-info-heading">${r.quickInfo}</legend>
          <div class="choice-grid">
            ${Yt.map((e) => this._checkbox(`overview-${e}`, r[e], i.has(e), (t) => this._updateOverviewItem(e, t)))}
          </div>
        </fieldset>
        <p class="hint" id="quick-info-hint">${r.quickInfoHint}</p>`}
    `;
	}
	_checkbox(e, t, n, r) {
		return y`<label class="checkbox-option" for=${e}>
      <input
        id=${e}
        type="checkbox"
        .checked=${n}
        @change=${(e) => r(e.currentTarget.checked)}
      />
      <span>${t}</span>
    </label>`;
	}
	_renderPrograms(e) {
		let t = V[this._language];
		return y`
      <p class="hint">${t.programsHint}</p>
      ${e.length === 0 ? x : y`<div class="program-list">
            ${e.map((e, t) => this._renderProgram(e, t))}
          </div>`}
      <div class="add-row">
        <div class="field">
          ${this._entityPicker(this._newProgramEntity, ["button"], t.chooseButton, (e) => {
			this._newProgramEntity = e, this._programMessage = "";
		})}
        </div>
        <button type="button" ?disabled=${!this._newProgramEntity} @click=${this._addProgram}>
          ${t.add}
        </button>
      </div>
      ${this._programMessage ? y`<p class="warning" role="status">${this._programMessage}</p>` : x}
    `;
	}
	_renderAlertSettings(e, t) {
		let n = V[this._language];
		return y`
      <p class="hint">${n.alertSettingsHint}</p>
      <div class="choice-list">
        ${t.map((t) => y`<div class="choice-row">
          <label for="alert-severity-${t}">${n[`alert_${t}`]}</label>
          ${this._severitySelect(`alert-severity-${t}`, this._effectiveAlertSeverity(e, t), (e) => this._updateAlertSeverity(t, e))}
        </div>`)}
      </div>
    `;
	}
	_renderDock(e, t) {
		let n = V[this._language], r = e.dock?.entities, i = [
			[
				"error",
				["sensor"],
				n.dockError
			],
			[
				"mop_drying",
				["binary_sensor"],
				n.mopDrying
			],
			[
				"drying_remaining",
				["sensor"],
				n.dryingRemaining
			],
			[
				"emptying_mode",
				["select"],
				n.emptyingMode
			],
			[
				"child_lock",
				["switch"],
				n.childLock
			]
		];
		return y`
      <p class="hint">${n.dockHint}</p>
      ${t === "dock" ? x : y`<div class="field">
        <label for="dock-display">${n.dockDisplay}</label>
        <select id="dock-display" .value=${e.dock?.display ?? "collapsed"}
          @change=${(e) => this._updateDockDisplay(U(e))}>
          ${this._unknownOption(e.dock?.display, Kt)}
          <option value="expanded">${n.displayExpanded}</option>
          <option value="collapsed">${n.displayCollapsed}</option>
          <option value="hidden">${n.displayHidden}</option>
        </select>
      </div>`}
      ${this._renderBinaryDockField("clean_water_tank", r?.clean_water_tank, n.cleanWaterTank)}
      ${this._renderBinaryDockField("dirty_water_tank", r?.dirty_water_tank, n.dirtyWaterTank)}
      ${this._renderBinaryDockField("cleaning_solution", r?.cleaning_solution, n.cleaningSolution)}
      ${i.map(([e, t, n]) => this._entityPicker(r?.[e] ?? "", t, n, (t) => this._updateSimpleDockEntity(e, t)))}
    `;
	}
	get _language() {
		return (this.hass?.locale?.language ?? this.hass?.language ?? globalThis.navigator?.language ?? "en").toLowerCase().startsWith("de") ? "de" : "en";
	}
	_entityPicker(e, t, n, r, i = n) {
		return !this._pickers.has(i) && ++this._newPickers > sn ? (this._pickersWaiting = !0, y`<div class="picker-placeholder">${n}</div>`) : (this._nextPickers.add(i), y`<ha-entity-picker
      .hass=${this.hass}
      .value=${e}
      .label=${n}
      .includeDomains=${an(t)}
      .allowCustomEntity=${!0}
      @value-changed=${(e) => r(U(e))}
    ></ha-entity-picker>`);
	}
	_unknownOption(e, t) {
		return !e || t.includes(e) ? x : y`<option value=${e} .selected=${!0}>
      ${V[this._language].unknownValue}: ${e}
    </option>`;
	}
	_severitySelect(e, t, n) {
		let r = V[this._language];
		return y`<select id=${e} .value=${t}
      @change=${(e) => n(U(e))}>
      <option value="info">${r.severityInfo}</option>
      <option value="warning">${r.severityWarning}</option>
      <option value="critical">${r.severityCritical}</option>
    </select>`;
	}
	_renderMaintenanceTime(e, t) {
		if (!t.some((e) => z(this.hass?.states[e.entity], {}))) return x;
		let n = V[this._language];
		return y`<div class="field">
      <label for="maintenance-time">${n.maintenanceTime}</label>
      <select id="maintenance-time" .value=${e.maintenance?.time_unit ?? "hours"}
        @change=${(e) => this._updateMaintenanceTime(U(e))}>
        <option value="hours">${n.maintenanceTimeHours}</option>
        <option value="sensor">${n.maintenanceTimeSensor}</option>
      </select>
    </div>`;
	}
	_updateMaintenanceTime(e) {
		if (!this._config || e !== "hours" && e !== "sensor") return;
		let t = H(this._config);
		t.maintenance = {
			...t.maintenance ?? {},
			time_unit: e
		}, this._commit(t);
	}
	_maintenanceLimits(e) {
		return Dt(e, this._config?.maintenance);
	}
	_maintenanceSeverity(e, t) {
		return e[`${t}_severity`] ?? this._effectiveAlertSeverity(this._config, `maintenance_${t}`);
	}
	_maintenanceValue(e) {
		return B(this.hass?.states[e.entity], this._config?.maintenance) ?? NaN;
	}
	_maintenanceLevel(e) {
		let t = this._maintenanceValue(e), { warning: n, critical: r } = this._maintenanceLimits(e);
		return t <= r ? this._maintenanceSeverity(e, "critical") : t <= n ? this._maintenanceSeverity(e, "warning") : void 0;
	}
	_currentReading(e) {
		let t = V[this._language], n = this.hass?.states[e.entity], r = this._maintenanceValue(e);
		return !this.hass || !n || !Number.isFinite(r) ? t.noValue : r <= 0 ? t.overdue : t.remaining.replace("{value}", z(n, this._config?.maintenance) ? Ze(this.hass, r) : Xe(this.hass, n) ?? D(this.hass, n));
	}
	_renderMaintenanceConfig(e, t) {
		let n = V[this._language], r = this.hass?.states[e.entity], i = e.name || r?.attributes.friendly_name || e.entity, a = z(r, this._config?.maintenance) ? "h" : r?.attributes.unit_of_measurement, o = a ? n[`unit_${a}`] ?? a : "", s = this._maintenanceLimits(e), c = `maintenance-item-${t}`, l = Number.isFinite(this._maintenanceValue(e)) ? this._maintenanceLevel(e) ?? "ok" : void 0;
		return y`<article class="maintenance-config">
      ${this._toggle(c, i, this._currentReading(e), void 0, l)}
      ${this._openBlocks.has(c) ? y`<div class="content" id="${c}-content">
            ${["warning", "critical"].map((r) => y`<div class="pair">
              <div class="field">
                <label for="maintenance-${r}-${t}">${n[`${r}Below`]}${o ? ` (${o})` : ""}</label>
                <input id="maintenance-${r}-${t}" type="number" step="any"
                  .value=${String(s[r])}
                  @change=${(e) => this._updateMaintenanceItemNumber(t, `${r}_below`, U(e))} />
              </div>
              <div class="field">
                <label for="maintenance-${r}-severity-${t}">${n[`${r}Severity`]}</label>
                ${this._severitySelect(`maintenance-${r}-severity-${t}`, this._maintenanceSeverity(e, r), (e) => this._updateMaintenanceItemSeverity(t, `${r}_severity`, e))}
              </div>
            </div>`)}
          </div>` : x}
    </article>`;
	}
	_effectiveAlertSeverity(e, t) {
		return e.alerts?.severities?.[t] ?? Wt[t];
	}
	_alertSourceConfigured(e, t) {
		let n = e.view ?? "combined";
		return t === "robot_unavailable" || t === "robot_offline" ? n !== "dock" : t === "vacuum_error" ? n !== "dock" && !!e.entities?.vacuum_error : t === "water_shortage" ? n !== "dock" && !!e.entities?.water_shortage : t === "dock_error" ? n !== "robot" && !!e.dock?.entities?.error : t === "dock_clean_water_tank" ? n !== "robot" && !!e.dock?.entities?.clean_water_tank : t === "dock_dirty_water_tank" ? n !== "robot" && !!e.dock?.entities?.dirty_water_tank : t === "dock_cleaning_solution" ? n !== "robot" && !!e.dock?.entities?.cleaning_solution : e.alerts?.maintenance !== !1 && (e.maintenance?.items?.length ?? 0) > 0;
	}
	_renderProgram(e, t) {
		let n = V[this._language], r = e.name || (e.entity ? this.hass?.states[e.entity]?.attributes.friendly_name : void 0) || e.entity || `${n.program} ${t + 1}`, i = e.kind;
		return y`<article class="program">
      <div class="program-head">
        <span class="program-title" title=${r}>${r}</span>
        <button class="secondary" type="button" aria-label="${n.remove}: ${r}"
          @click=${() => this._removeProgram(t)}>${n.remove}</button>
      </div>
        <div class="field">
          ${e.action && !e.entity ? y`<span class="source-note">Home Assistant action</span>` : this._entityPicker(e.entity ?? "", ["button"], n.chooseButton, (e) => this._updateProgramEntity(t, e), `program-${t}`)}
        </div>
        <div class="field">
          <label for="program-name-${t}">${n.programName}</label>
          <input id="program-name-${t}" type="text" .value=${e.name ?? ""}
            @change=${this._flushTyping}
            @input=${(e) => this._updateProgramName(t, U(e))} />
        </div>
        <div class="field">
          <label for="program-kind-${t}">${n.kind}</label>
          <select id="program-kind-${t}" .value=${i ?? "unknown"}
            @change=${(e) => this._updateProgram(t, { kind: U(e) })}>
            ${this._unknownOption(i, Jt)}
            <option value="vacuum">${n.kindVacuum}</option>
            <option value="mop">${n.kindMop}</option>
            <option value="combo">${n.kindCombo}</option>
            <option value="unknown">${n.kindUnknown}</option>
          </select>
        </div>
    </article>`;
	}
	_renderBinaryDockField(e, t, n) {
		let r = V[this._language], i = typeof t == "string" ? t : t?.entity ?? "", a = typeof t == "object" ? t.on_is : void 0, o = a ?? "unknown";
		return y`<div class="field">
      ${this._entityPicker(i, ["binary_sensor"], n, (t) => this._updateBinaryDockEntity(e, t))}
      <label for="dock-${e}-on-is">${r.onMeaning}</label>
      <select id="dock-${e}-on-is" .value=${o} ?disabled=${!i}
        @change=${(t) => this._updateBinaryDockMeaning(e, U(t))}>
        ${this._unknownOption(a, qt)}
        <option value="unknown">${r.onUnknown}</option>
        <option value="ok">${r.onOk}</option>
        <option value="warning">${r.onWarning}</option>
        <option value="active">${r.onActive}</option>
        <option value="installed">${r.onInstalled}</option>
        <option value="missing">${r.onMissing}</option>
      </select>
    </div>`;
	}
	_effectiveOverviewItems(e) {
		return e.overview?.items === void 0 ? e.density === "compact" ? ["battery"] : ["battery", "progress"] : e.overview.items;
	}
	_defaultSectionOrder(e, t) {
		return e === "dock" ? $t : e === "robot" || t === "compact" ? Qt : Zt;
	}
	_effectiveSectionOrder(e) {
		return e.sections?.order === void 0 ? this._defaultSectionOrder(e.view ?? "combined", e.density) : e.sections.order;
	}
	_sectionsForView(e) {
		return e === "dock" ? [
			"alerts",
			"dock",
			"maintenance",
			"diagnostics"
		] : e === "robot" ? [
			"activity",
			"controls",
			"programs",
			"alerts",
			"details",
			"maintenance",
			"map",
			"diagnostics"
		] : Xt;
	}
	_entityFieldsForContext(e, t) {
		if (e === "dock") return [];
		let n = /* @__PURE__ */ new Set([
			"status",
			"battery",
			"charging",
			"cleaning"
		]);
		if (t.has("activity")) for (let e of [
			"progress",
			"area",
			"duration"
		]) n.add(e);
		if (t.has("details")) for (let e of [
			"last_start",
			"last_end",
			"vacuum_mode",
			"mop_mode",
			"mop_intensity",
			"volume"
		]) n.add(e);
		return t.has("map") && n.add("map"), t.has("alerts") && (n.add("water_shortage"), n.add("vacuum_error")), t.has("programs") && (n.add("mop_attached"), n.add("water_tank_attached")), tn.filter((e) => n.has(e.key));
	}
	_updateOverviewItem(e, t) {
		let n = this._config;
		if (!n) return;
		let r = H(n), i = this._effectiveOverviewItems(n), a = new Set(i);
		t ? a.add(e) : a.delete(e);
		let o = Yt.filter((e) => a.has(e)), s = i.filter((e, t) => !Yt.includes(e) && i.indexOf(e) === t);
		r.overview = {
			...r.overview ?? {},
			items: [...o, ...s]
		}, this._commit(r);
	}
	_updateSection(e, t) {
		let n = this._config;
		if (!n) return;
		let r = H(n), i = this._effectiveSectionOrder(n), a = new Set(i);
		t ? a.add(e) : a.delete(e);
		let o = en.filter((e) => a.has(e)), s = i.filter((e, t) => !en.includes(e) && i.indexOf(e) === t);
		r.sections = {
			...r.sections ?? {},
			order: [...o, ...s]
		}, e === "alerts" && (r.alerts = {
			...r.alerts ?? {},
			enabled: t
		}), this._commit(r);
	}
	_updateMaintenanceNotices(e) {
		if (!this._config) return;
		let t = H(this._config);
		t.alerts = {
			...t.alerts ?? {},
			maintenance: e
		}, this._commit(t);
	}
	_updateAlertSeverity(e, t) {
		let n = this._config;
		if (!n || !Ut.includes(t)) return;
		let r = H(n);
		r.alerts = {
			...r.alerts ?? {},
			severities: {
				...r.alerts?.severities ?? {},
				[e]: t
			}
		}, this._commit(r);
	}
	_updateMaintenanceItemNumber(e, t, n) {
		let r = this._config;
		if (!r?.maintenance?.items?.[e]) return;
		let i = H(r), a = i.maintenance.items[e];
		if (n.trim() === "") delete a[t];
		else {
			let e = Number(n);
			if (!Number.isFinite(e)) return;
			a[t] = e;
			let { warning: r, critical: o } = Dt(a, i.maintenance);
			o > r && (t === "warning_below" ? a.critical_below = e : a.warning_below = e);
		}
		this._commit(i);
	}
	_updateMaintenanceItemSeverity(e, t, n) {
		let r = this._config;
		if (!r?.maintenance?.items?.[e] || !Ut.includes(n)) return;
		let i = H(r);
		i.maintenance.items[e][t] = n, this._commit(i);
	}
	_updateTopLevel(e, t) {
		let n = this._config;
		if (!n) return;
		let r = H(n);
		if (e === "name") t ? r.name = t : delete r.name;
		else if (e === "entity") r.entity = t;
		else if (e === "view") {
			let e = t;
			r.view = e, r.sections = {
				...r.sections ?? {},
				order: [...this._defaultSectionOrder(e, r.density)]
			};
		} else e === "density" ? r.density = t : r.appearance = t;
		this._commit(r, e === "name");
	}
	_updateSemanticEntity(e, t) {
		let n = this._config;
		if (!n) return;
		let r = H(n), i = { ...r.entities ?? {} };
		t ? i[e] = t : delete i[e], Object.keys(i).length > 0 ? r.entities = i : delete r.entities, this._commit(r);
	}
	_updateDockDisplay(e) {
		let t = this._config;
		if (!t) return;
		let n = H(t);
		n.dock = {
			...n.dock ?? {},
			display: e
		}, this._commit(n);
	}
	_updateSimpleDockEntity(e, t) {
		let n = this._config;
		if (!n) return;
		let r = H(n), i = { ...r.dock ?? {} }, a = { ...i.entities ?? {} };
		t ? a[e] = t : delete a[e], this._replaceDockEntities(r, i, a);
	}
	_updateBinaryDockEntity(e, t) {
		let n = this._config;
		if (!n) return;
		let r = H(n), i = { ...r.dock ?? {} }, a = { ...i.entities ?? {} }, o = a[e];
		if (t) {
			let n = typeof o == "object" && o ? o : void 0;
			a[e] = {
				...n ?? {},
				entity: t,
				on_is: n?.on_is ?? "unknown"
			};
		} else delete a[e];
		this._replaceDockEntities(r, i, a);
	}
	_updateBinaryDockMeaning(e, t) {
		let n = this._config;
		if (!n) return;
		let r = H(n), i = { ...r.dock ?? {} }, a = { ...i.entities ?? {} }, o = a[e], s = typeof o == "string" ? o : typeof o == "object" && o ? o.entity : void 0;
		s && (a[e] = {
			...typeof o == "object" && o ? o : {},
			entity: s,
			on_is: t
		}, this._replaceDockEntities(r, i, a));
	}
	_replaceDockEntities(e, t, n) {
		Object.keys(n).length > 0 ? t.entities = n : delete t.entities, e.dock = t, this._commit(e);
	}
	_removeProgram(e) {
		let t = this._config;
		if (!t?.programs) return;
		let n = H(t), r = [...n.programs?.items ?? []];
		r.splice(e, 1), n.programs = {
			...n.programs,
			guard: "confirm",
			items: r
		}, this._commit(n);
	}
	_updateProgram(e, t) {
		let n = this._config, r = n?.programs?.items?.[e];
		if (!n || !r) return;
		let i = H(n), a = [...i.programs?.items ?? []];
		a[e] = {
			...a[e],
			...t,
			guard: "confirm"
		}, i.programs = {
			...i.programs ?? {},
			guard: "confirm",
			items: a
		}, this._commit(i);
	}
	_updateProgramName(e, t) {
		let n = this._config, r = n?.programs?.items?.[e];
		if (!n || !r) return;
		let i = H(r);
		t ? i.name = t : delete i.name, i.guard = "confirm", this._replaceProgram(e, i, !0);
	}
	_updateProgramEntity(e, t) {
		let n = this._config, r = n?.programs?.items?.[e];
		if (!n || !r) return;
		let i = H(r);
		t ? (i.entity = t, delete i.action) : delete i.entity, i.guard = "confirm", this._replaceProgram(e, i);
	}
	_replaceProgram(e, t, n = !1) {
		let r = this._config;
		if (!r) return;
		let i = H(r), a = [...i.programs?.items ?? []];
		a[e] = t, i.programs = {
			...i.programs ?? {},
			guard: "confirm",
			items: a
		}, this._commit(i, n);
	}
	_commit(e, t = !1) {
		window.clearTimeout(this._typingTimer), this._typingTimer = void 0, this._config = nn(e), t ? this._typingTimer = window.setTimeout(this._flushTyping, on) : this._share();
	}
	_share() {
		if (!this._config) return;
		let e = JSON.stringify(this._config);
		e !== this._sharedConfig && (this._sharedConfig = e, this._previewFirst = this.hasUpdated, this.dispatchEvent(new CustomEvent("config-changed", {
			detail: { config: H(this._config) },
			bubbles: !0,
			composed: !0
		})));
	}
};
customElements.get("vacuum-control-card-editor") || customElements.define("vacuum-control-card-editor", ln);
//#endregion
//#region node_modules/lit-html/directive.js
var un = {
	ATTRIBUTE: 1,
	CHILD: 2,
	PROPERTY: 3,
	BOOLEAN_ATTRIBUTE: 4,
	EVENT: 5,
	ELEMENT: 6
}, dn = (e) => (...t) => ({
	_$litDirective$: e,
	values: t
}), fn = class {
	constructor(e) {}
	get _$AU() {
		return this._$AM._$AU;
	}
	_$AT(e, t, n) {
		this._$Ct = e, this._$AM = t, this._$Ci = n;
	}
	_$AS(e, t) {
		return this.update(e, t);
	}
	update(e, t) {
		return this.render(...t);
	}
}, { I: pn } = Le, mn = (e) => e.strings === void 0, hn = {}, gn = (e, t = hn) => e._$AH = t, _n = dn(class extends fn {
	constructor(e) {
		if (super(e), e.type !== un.PROPERTY && e.type !== un.ATTRIBUTE && e.type !== un.BOOLEAN_ATTRIBUTE) throw Error("The `live` directive is not allowed on child or event bindings");
		if (!mn(e)) throw Error("`live` bindings can only contain a single expression");
	}
	render(e) {
		return e;
	}
	update(e, [t]) {
		if (t === b || t === x) return t;
		let n = e.element, r = e.name;
		if (e.type === un.PROPERTY) {
			if (t === n[r]) return b;
		} else if (e.type === un.BOOLEAN_ATTRIBUTE) {
			if (!!t === n.hasAttribute(r)) return b;
		} else if (e.type === un.ATTRIBUTE && n.getAttribute(r) === t + "") return b;
		return gn(e), t;
	}
}), vn = 15e3, yn = [
	"0",
	"none",
	"ok",
	"no_error"
], bn = [
	"activity",
	"controls",
	"programs",
	"alerts",
	"dock"
], xn = [
	"activity",
	"controls",
	"programs",
	"alerts"
], Sn = [
	"alerts",
	"dock",
	"maintenance",
	"diagnostics"
], Cn = ["battery", "progress"], wn = ["battery"], Tn = [
	"combined",
	"robot",
	"dock"
], En = [
	"auto",
	"compact",
	"comfortable",
	"detailed"
], Dn = ["adaptive", "accent"], On = [
	"info",
	"warning",
	"critical"
], kn = [
	"battery",
	"progress",
	"area",
	"duration"
], An = [
	"expanded",
	"collapsed",
	"hidden"
], jn = ["hours", "sensor"], Mn = ["confirm"], Nn = [
	"vacuum",
	"mop",
	"combo",
	"unknown"
], Pn = [
	"ok",
	"warning",
	"active",
	"installed",
	"missing",
	"unknown"
], Fn = [
	"none",
	"subtle",
	"expressive"
], In = {
	robot_unavailable: "critical",
	robot_offline: "critical",
	vacuum_error: "critical",
	dock_error: "critical",
	water_shortage: "warning",
	dock_clean_water_tank: "warning",
	dock_dirty_water_tank: "warning",
	dock_cleaning_solution: "warning",
	maintenance_warning: "warning",
	maintenance_critical: "critical"
}, Ln = [
	"more-info",
	"toggle",
	"perform-action",
	"navigate",
	"url",
	"assist",
	"none"
], Rn = [
	"status",
	"battery",
	"charging",
	"cleaning",
	"progress",
	"area",
	"duration",
	"last_start",
	"last_end",
	"map",
	"vacuum_mode",
	"mop_mode",
	"mop_intensity",
	"volume",
	"mop_attached",
	"water_tank_attached",
	"water_shortage",
	"vacuum_error"
], zn = /^[a-z0-9_]+\.[a-z0-9_]+$/, W = class extends Error {
	constructor(e) {
		super(`Vacuum Control Card: ${e[Ue()]}`), this.name = "VacuumCardConfigError";
	}
};
function G(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function K(e, t) {
	return typeof t == "string" && e.includes(t);
}
function q(e, t) {
	if (e !== void 0 && !G(e)) throw new W({
		de: `"${t}" muss ein Objekt sein.`,
		en: `"${t}" must be an object.`
	});
}
function Bn(e, t) {
	if (e !== void 0 && !Array.isArray(e)) throw new W({
		de: `"${t}" muss eine Liste sein.`,
		en: `"${t}" must be a list.`
	});
}
function Vn(e, t) {
	if (typeof e != "string" || !zn.test(e)) throw new W({
		de: `"${t}" muss eine gültige Home-Assistant-Entitäts-ID sein.`,
		en: `"${t}" must be a valid Home Assistant entity ID.`
	});
}
function J(e, t) {
	if (e !== void 0 && typeof e != "string") throw new W({
		de: `"${t}" muss Text sein.`,
		en: `"${t}" must be text.`
	});
}
function Y(e, t) {
	if (e !== void 0 && typeof e != "boolean") throw new W({
		de: `"${t}" muss true oder false sein.`,
		en: `"${t}" must be true or false.`
	});
}
function Hn(e, t) {
	if (e !== void 0 && (typeof e != "number" || !Number.isFinite(e))) throw new W({
		de: `"${t}" muss eine endliche Zahl sein.`,
		en: `"${t}" must be a finite number.`
	});
}
function Un(e, t) {
	if (!Array.isArray(e) || e.some((e) => typeof e != "string")) throw new W({
		de: `"${t}" muss eine Liste aus Textwerten sein.`,
		en: `"${t}" must be a list of text values.`
	});
}
function X(e, t, n) {
	if (e !== void 0 && !K(t, e)) throw new W({
		de: `"${n}" muss einer der Werte ${t.join(", ")} sein.`,
		en: `"${n}" must be one of: ${t.join(", ")}.`
	});
}
function Wn(e, t, n = "entity") {
	if (typeof e != "string" || !zn.test(e)) throw new W({
		de: `"${n}" muss eine gültige ${t}-Entitäts-ID sein (z. B. "${t}.mein_geraet").`,
		en: `"${n}" must be a valid ${t} entity ID (for example "${t}.my_device").`
	});
	let r = e.slice(0, e.indexOf("."));
	if (r !== t) throw new W({
		de: `"${n}" muss zur Domain "${t}" gehören; erhalten wurde "${r}".`,
		en: `"${n}" must belong to the "${t}" domain; received "${r}".`
	});
}
function Gn(e, t = "entity") {
	Wn(e, "vacuum", t);
}
function Kn(e, t = "programs.items[].entity") {
	Wn(e, "button", t);
}
function qn(e, t = "programs.guard") {
	if (!K(Mn, e)) throw new W({
		de: `"${t}" darf nicht ungesichert sein. Erlaubt ist nur "confirm".`,
		en: `"${t}" must not be unguarded. Only "confirm" is allowed.`
	});
}
function Jn(e, t) {
	if (e !== void 0 && typeof e != "boolean") {
		if (!G(e)) throw new W({
			de: `"${t}" muss true, false oder ein Bestätigungsobjekt sein.`,
			en: `"${t}" must be true, false or a confirmation object.`
		});
		for (let n of [
			"title",
			"text",
			"confirm_text",
			"dismiss_text"
		]) {
			let r = e[n];
			if (r !== void 0 && typeof r != "string") throw new W({
				de: `"${t}.${n}" muss Text sein.`,
				en: `"${t}.${n}" must be text.`
			});
		}
	}
}
function Yn(e, t) {
	if (!G(e)) throw new W({
		de: `"${t}" muss eine Dashboard-Aktion sein.`,
		en: `"${t}" must be a dashboard action.`
	});
	if (!K(Ln, e.action)) throw new W({
		de: `"${t}.action" enthält keinen unterstützten Dashboard-Aktionstyp.`,
		en: `"${t}.action" does not contain a supported dashboard action type.`
	});
	Jn(e.confirmation, `${t}.confirmation`);
	for (let n of [
		"perform_action",
		"navigation_path",
		"url_path"
	]) J(e[n], `${t}.${n}`);
	if (q(e.target, `${t}.target`), q(e.data, `${t}.data`), e.action === "perform-action" && typeof e.perform_action != "string") throw new W({
		de: `"${t}.perform_action" ist für eine perform-action-Aktion erforderlich.`,
		en: `"${t}.perform_action" is required for a perform-action action.`
	});
	if (e.action === "navigate" && typeof e.navigation_path != "string") throw new W({
		de: `"${t}.navigation_path" ist für eine navigate-Aktion erforderlich.`,
		en: `"${t}.navigation_path" is required for a navigate action.`
	});
	if (e.action === "url" && typeof e.url_path != "string") throw new W({
		de: `"${t}.url_path" ist für eine url-Aktion erforderlich.`,
		en: `"${t}.url_path" is required for a url action.`
	});
}
function Xn(e, t) {
	if (!G(e)) throw new W({
		de: `"${t}" muss ein Objekt sein.`,
		en: `"${t}" must be an object.`
	});
	if (!K(Rn, e.condition)) throw new W({
		de: `"${t}.condition" referenziert keine unterstützte semantische Entität.`,
		en: `"${t}.condition" does not reference a supported semantic entity.`
	});
	if (typeof e.expected != "boolean" && typeof e.expected != "string" && typeof e.expected != "number") throw new W({
		de: `"${t}.expected" muss boolean, Text oder eine Zahl sein.`,
		en: `"${t}.expected" must be a boolean, text or a number.`
	});
	if (typeof e.expected == "number" && !Number.isFinite(e.expected)) throw new W({
		de: `"${t}.expected" muss eine endliche Zahl sein.`,
		en: `"${t}.expected" must be a finite number.`
	});
	if (e.severity !== void 0 && !K([
		"block",
		"warn",
		"ignore"
	], e.severity)) throw new W({
		de: `"${t}.severity" muss "block", "warn" oder "ignore" sein.`,
		en: `"${t}.severity" must be "block", "warn" or "ignore".`
	});
	if (e.message !== void 0 && typeof e.message != "string") throw new W({
		de: `"${t}.message" muss Text sein.`,
		en: `"${t}.message" must be text.`
	});
}
function Zn(e, t = 0) {
	let n = `programs.items[${t}]`;
	if (!G(e)) throw new W({
		de: `"${n}" muss ein Objekt sein.`,
		en: `"${n}" must be an object.`
	});
	let r = e.entity !== void 0;
	if (r === (e.action !== void 0)) throw new W({
		de: `"${n}" muss genau eine Quelle aus "entity" oder "action" besitzen.`,
		en: `"${n}" must have exactly one source: "entity" or "action".`
	});
	r ? Kn(e.entity, `${n}.entity`) : Yn(e.action, `${n}.action`);
	for (let t of [
		"name",
		"icon",
		"description",
		"color"
	]) J(e[t], `${n}.${t}`);
	if (Y(e.hidden, `${n}.hidden`), e.confirmation !== void 0 && Jn(e.confirmation, `${n}.confirmation`), e.guard !== void 0 && qn(e.guard, `${n}.guard`), e.kind !== void 0 && !K(Nn, e.kind)) throw new W({
		de: `"${n}.kind" muss vacuum, mop, combo oder unknown sein.`,
		en: `"${n}.kind" must be vacuum, mop, combo or unknown.`
	});
	if (e.requires !== void 0) {
		if (!Array.isArray(e.requires)) throw new W({
			de: `"${n}.requires" muss eine Liste sein.`,
			en: `"${n}.requires" must be a list.`
		});
		e.requires.forEach((e, t) => {
			Xn(e, `${n}.requires[${t}]`);
		});
	}
}
function Qn(e = vn) {
	let t;
	if (typeof e == "number") t = e;
	else if (typeof e == "string") {
		let n = /^([0-9]+(?:\.[0-9]+)?)\s*(ms|s|m|h)?$/i.exec(e.trim());
		if (n === null) throw new W({
			de: "\"programs.acknowledgement_timeout\" muss eine positive Dauer wie \"15s\" oder eine Millisekundenzahl sein.",
			en: "\"programs.acknowledgement_timeout\" must be a positive duration such as \"15s\" or a number of milliseconds."
		});
		t = Number(n[1]) * {
			ms: 1,
			s: 1e3,
			m: 6e4,
			h: 36e5
		}[n[2]?.toLowerCase() ?? "ms"];
	} else throw new W({
		de: "\"programs.acknowledgement_timeout\" muss Text oder eine Zahl sein.",
		en: "\"programs.acknowledgement_timeout\" must be text or a number."
	});
	let n = Math.round(t);
	if (!Number.isSafeInteger(n) || n <= 0) throw new W({
		de: "\"programs.acknowledgement_timeout\" muss größer als 0 sein.",
		en: "\"programs.acknowledgement_timeout\" must be greater than 0."
	});
	return n;
}
function $n(e) {
	if (e !== void 0 && (q(e, "entities"), G(e))) for (let t of Rn) {
		let n = e[t];
		n !== void 0 && Vn(n, `entities.${t}`);
	}
}
function er(e) {
	if (e !== void 0 && (q(e, "controls"), G(e))) {
		for (let t of [
			"start_pause",
			"stop",
			"return_home",
			"locate"
		]) {
			let n = e[t];
			if (n !== void 0 && n !== !0 && n !== !1 && n !== "auto") throw new W({
				de: `"controls.${t}" muss true, false oder "auto" sein.`,
				en: `"controls.${t}" must be true, false or "auto".`
			});
		}
		Y(e.confirm_stop_while_active, "controls.confirm_stop_while_active"), Y(e.confirm_return_while_active, "controls.confirm_return_while_active");
	}
}
function tr(e) {
	if (e !== void 0 && (q(e, "overview"), !(!G(e) || e.items === void 0))) {
		if (!Array.isArray(e.items)) throw new W({
			de: "\"overview.items\" muss eine Liste sein.",
			en: "\"overview.items\" must be a list."
		});
		e.items.forEach((e, t) => {
			if (!K(kn, e)) throw new W({
				de: `"overview.items[${t}]" muss einer der Werte ${kn.join(", ")} sein.`,
				en: `"overview.items[${t}]" must be one of: ${kn.join(", ")}.`
			});
		});
	}
}
function nr(e, t) {
	if (typeof e == "string") {
		Vn(e, t);
		return;
	}
	if (!G(e)) throw new W({
		de: `"${t}" muss eine Entitäts-ID oder ein Objekt sein.`,
		en: `"${t}" must be an entity ID or an object.`
	});
	Vn(e.entity, `${t}.entity`), X(e.on_is, Pn, `${t}.on_is`), J(e.name, `${t}.name`);
}
function rr(e) {
	if (e !== void 0 && (q(e, "dock"), G(e))) {
		X(e.display, An, "dock.display");
		for (let t of [
			"auto_expand_on_activity",
			"auto_expand_on_warning",
			"show_activity_in_header",
			"show_warnings_in_header"
		]) Y(e[t], `dock.${t}`);
		if (q(e.entities, "dock.entities"), G(e.entities)) {
			for (let t of [
				"error",
				"mop_drying",
				"drying_remaining",
				"emptying_mode",
				"child_lock"
			]) {
				let n = e.entities[t];
				n !== void 0 && Vn(n, `dock.entities.${t}`);
			}
			for (let t of [
				"clean_water_tank",
				"dirty_water_tank",
				"cleaning_solution"
			]) {
				let n = e.entities[t];
				n !== void 0 && nr(n, `dock.entities.${t}`);
			}
		}
	}
}
function ir(e) {
	if (e !== void 0 && (q(e, "maintenance"), G(e))) {
		if (X(e.display, An, "maintenance.display"), X(e.time_unit, jn, "maintenance.time_unit"), q(e.defaults, "maintenance.defaults"), G(e.defaults) && (Hn(e.defaults.warning_below, "maintenance.defaults.warning_below"), Hn(e.defaults.critical_below, "maintenance.defaults.critical_below"), typeof e.defaults.warning_below == "number" && typeof e.defaults.critical_below == "number" && e.defaults.critical_below > e.defaults.warning_below)) throw new W({
			de: "\"maintenance.defaults.critical_below\" darf nicht größer als \"warning_below\" sein.",
			en: "\"maintenance.defaults.critical_below\" must not be greater than \"warning_below\"."
		});
		if (e.items !== void 0) {
			if (!Array.isArray(e.items)) throw new W({
				de: "\"maintenance.items\" muss eine Liste sein.",
				en: "\"maintenance.items\" must be a list."
			});
			e.items.forEach((e, t) => {
				let n = `maintenance.items[${t}]`;
				if (!G(e)) throw new W({
					de: `"${n}" muss ein Objekt sein.`,
					en: `"${n}" must be an object.`
				});
				Vn(e.entity, `${n}.entity`);
				for (let t of [
					"name",
					"icon",
					"kind"
				]) J(e[t], `${n}.${t}`);
				if (Hn(e.warning_below, `${n}.warning_below`), Hn(e.critical_below, `${n}.critical_below`), X(e.warning_severity, On, `${n}.warning_severity`), X(e.critical_severity, On, `${n}.critical_severity`), typeof e.warning_below == "number" && typeof e.critical_below == "number" && e.critical_below > e.warning_below) throw new W({
					de: `"${n}.critical_below" darf nicht größer als "warning_below" sein.`,
					en: `"${n}.critical_below" must not be greater than "warning_below".`
				});
			});
		}
	}
}
function ar(e) {
	if (e !== void 0 && (q(e, "alerts"), G(e) && (Y(e.enabled, "alerts.enabled"), Y(e.maintenance, "alerts.maintenance"), q(e.severities, "alerts.severities"), G(e.severities)))) for (let [t, n] of Object.entries(e.severities)) {
		if (!(t in In)) throw new W({
			de: `"alerts.severities.${t}" ist keine bekannte Hinweisquelle.`,
			en: `"alerts.severities.${t}" is not a known notice source.`
		});
		X(n, On, `alerts.severities.${t}`);
	}
}
function or(e) {
	if (e !== void 0 && (q(e, "diagnostics"), G(e) && (X(e.display, An, "diagnostics.display"), e.items !== void 0))) {
		if (!Array.isArray(e.items)) throw new W({
			de: "\"diagnostics.items\" muss eine Liste sein.",
			en: "\"diagnostics.items\" must be a list."
		});
		e.items.forEach((e, t) => {
			let n = `diagnostics.items[${t}]`;
			if (!G(e)) throw new W({
				de: `"${n}" muss ein Objekt sein.`,
				en: `"${n}" must be an object.`
			});
			Vn(e.entity, `${n}.entity`), J(e.name, `${n}.name`), J(e.icon, `${n}.icon`), X(e.confirmation, ["always", "never"], `${n}.confirmation`);
		});
	}
}
function sr(e) {
	e !== void 0 && (q(e, "animations"), G(e) && (Y(e.enabled, "animations.enabled"), X(e.intensity, Fn, "animations.intensity"), Y(e.respect_reduced_motion, "animations.respect_reduced_motion")));
}
function cr(e) {
	e !== void 0 && (q(e, "error_handling"), G(e) && (e.clear_states !== void 0 && Un(e.clear_states, "error_handling.clear_states"), Y(e.show_raw_unknown_states, "error_handling.show_raw_unknown_states")));
}
function lr(e) {
	e !== void 0 && (q(e, "sections"), G(e) && e.order !== void 0 && Un(e.order, "sections.order"));
}
function ur(e) {
	if (e !== void 0 && (q(e, "state_map"), G(e))) for (let t of ["activity", "task_kind"]) {
		let n = e[t];
		if (n !== void 0) {
			if (!G(n)) throw new W({
				de: `"state_map.${t}" muss ein Objekt sein.`,
				en: `"state_map.${t}" must be an object.`
			});
			for (let [e, r] of Object.entries(n)) Un(r, `state_map.${t}.${e}`);
		}
	}
}
function dr(e) {
	if (!G(e)) throw new W({
		de: "Die Kartenkonfiguration muss ein Objekt sein.",
		en: "The card configuration must be an object."
	});
	if (e.type !== "custom:vacuum-control-card") throw new W({
		de: "\"type\" muss exakt \"custom:vacuum-control-card\" sein.",
		en: "\"type\" must be exactly \"custom:vacuum-control-card\"."
	});
	Gn(e.entity), J(e.name, "name"), J(e.icon, "icon"), X(e.view, Tn, "view"), X(e.density, En, "density"), X(e.appearance, Dn, "appearance"), tr(e.overview), ar(e.alerts), $n(e.entities), er(e.controls), q(e.programs, "programs"), G(e.programs) && (e.programs.guard !== void 0 && qn(e.programs.guard), Qn(e.programs.acknowledgement_timeout), Bn(e.programs.items, "programs.items"), Array.isArray(e.programs.items) && e.programs.items.forEach((e, t) => {
		Zn(e, t);
	})), rr(e.dock), ir(e.maintenance), or(e.diagnostics), sr(e.animations), cr(e.error_handling), lr(e.sections), ur(e.state_map);
}
function Z(e, t = /* @__PURE__ */ new WeakMap()) {
	if (Array.isArray(e)) {
		let n = t.get(e);
		if (n !== void 0) return n;
		let r = [];
		t.set(e, r);
		for (let n of e) r.push(Z(n, t));
		return r;
	}
	if (G(e)) {
		let n = t.get(e);
		if (n !== void 0) return n;
		let r = Object.fromEntries([]);
		t.set(e, r);
		for (let [n, i] of Object.entries(e)) r[n] = Z(i, t);
		return r;
	}
	return e;
}
function fr(e) {
	let t = Z(e);
	return t.action !== void 0 && (t.action.confirmation === void 0 || t.action.confirmation === !1) && (t.action.confirmation = !0), t;
}
function pr(e, t) {
	if (e.entity) return `entity:${e.entity}`;
	try {
		return `action:${JSON.stringify(e.action)}`;
	} catch {
		return `action:${t}`;
	}
}
function mr(e, t) {
	let n = /* @__PURE__ */ new Set(), r = [];
	return e.forEach((e, i) => {
		let a = pr(e, i);
		if (n.has(a)) {
			t.push({
				code: "duplicate_program",
				value: e.name ?? e.entity ?? `#${i + 1}`
			});
			return;
		}
		n.add(a), r.push(fr(e));
	}), r;
}
function hr(e, t) {
	let n = /* @__PURE__ */ new Set();
	return e.filter((e) => n.has(e) ? (t.push({
		code: "duplicate_section",
		value: e
	}), !1) : (n.add(e), !0));
}
function gr(e) {
	let t = /* @__PURE__ */ new Set(), n = [];
	for (let r of e) t.has(r) || (t.add(r), n.push(r));
	return n;
}
function _r(e) {
	dr(e);
	let t = e, n = t.programs, r = t.maintenance, i = [], a = t.density ?? "auto", o = a === "compact" ? wn : Cn, s = t.view ?? "combined", c = t.alerts?.enabled ?? (t.sections?.order === void 0 || t.sections.order.includes("alerts")), l = r?.defaults?.warning_below ?? 20, u = r?.defaults?.critical_below ?? 5;
	if (u > l) throw new W({
		de: "\"maintenance.defaults.critical_below\" darf nicht größer als \"warning_below\" sein.",
		en: "\"maintenance.defaults.critical_below\" must not be greater than \"warning_below\"."
	});
	let d = s === "dock" ? Sn : s === "robot" || a === "compact" ? xn : bn, f = {
		type: "custom:vacuum-control-card",
		entity: t.entity,
		view: s,
		density: a,
		appearance: t.appearance ?? "adaptive",
		overview: { items: gr(Z(t.overview?.items ?? [...o])) },
		alerts: {
			enabled: c,
			maintenance: t.alerts?.maintenance ?? !0,
			severities: {
				...In,
				...Z(t.alerts?.severities ?? {})
			}
		},
		entities: Z(t.entities ?? {}),
		controls: {
			start_pause: t.controls?.start_pause ?? "auto",
			stop: t.controls?.stop ?? "auto",
			return_home: t.controls?.return_home ?? "auto",
			locate: t.controls?.locate ?? "auto",
			confirm_stop_while_active: t.controls?.confirm_stop_while_active ?? !0,
			confirm_return_while_active: t.controls?.confirm_return_while_active ?? !0
		},
		programs: {
			guard: n?.guard ?? "confirm",
			acknowledgement_timeout: Qn(n?.acknowledgement_timeout),
			items: mr(n?.items ?? [], i)
		},
		dock: {
			display: t.dock?.display ?? "collapsed",
			auto_expand_on_activity: t.dock?.auto_expand_on_activity ?? !1,
			auto_expand_on_warning: t.dock?.auto_expand_on_warning ?? !1,
			show_activity_in_header: t.dock?.show_activity_in_header ?? !0,
			show_warnings_in_header: t.dock?.show_warnings_in_header ?? !0,
			entities: Z(t.dock?.entities ?? {})
		},
		maintenance: {
			display: r?.display ?? "collapsed",
			time_unit: r?.time_unit ?? "hours",
			defaults: {
				warning_below: l,
				critical_below: u
			},
			items: Z(r?.items ?? [])
		},
		diagnostics: {
			display: t.diagnostics?.display ?? "hidden",
			items: Z(t.diagnostics?.items ?? [])
		},
		animations: {
			enabled: t.animations?.enabled ?? !0,
			intensity: t.animations?.intensity ?? "subtle",
			respect_reduced_motion: t.animations?.respect_reduced_motion ?? !0
		},
		error_handling: {
			clear_states: Z(t.error_handling?.clear_states ?? [...yn]),
			show_raw_unknown_states: t.error_handling?.show_raw_unknown_states ?? !0
		},
		sections: { order: hr(Z(t.sections?.order ?? [...d]), i) },
		state_map: Z(t.state_map ?? {}),
		configurationWarnings: i
	};
	return typeof t.grid_options?.rows == "number" && (f.grid_options = { rows: t.grid_options.rows }), t.name !== void 0 && (f.name = t.name), t.icon !== void 0 && (f.icon = t.icon), f;
}
//#endregion
//#region src/layout.ts
var vr = /* @__PURE__ */ new Set([
	"activity",
	"controls",
	"programs",
	"alerts",
	"details",
	"maintenance",
	"map",
	"diagnostics"
]), yr = /* @__PURE__ */ new Set([
	"alerts",
	"dock",
	"maintenance",
	"diagnostics"
]);
function Q(e, t) {
	return e.sections.order.includes(t) ? e.view === "robot" ? vr.has(t) : e.view !== "dock" || yr.has(t) : !1;
}
function br(e) {
	return Q(e, "activity") ? e.overview.items.filter((t) => t !== "battery" && !!e.entities[t]) : [];
}
function xr(e) {
	return Q(e, "programs") ? e.programs.items.filter((e) => !e.hidden).length : 0;
}
function Sr(e) {
	return Q(e, "controls") && [
		e.controls.start_pause,
		e.controls.stop,
		e.controls.return_home,
		e.controls.locate
	].some((e) => e !== !1);
}
function Cr(e) {
	let t = [], n = (e, n) => {
		e !== 0 && t.push({
			height: kr + (n ? e * Ar : 0),
			expanded: n
		});
	};
	if (Q(e, "dock") && (e.dock.display !== "hidden" || e.view === "dock")) {
		let { clean_water_tank: n, dirty_water_tank: r, cleaning_solution: i, ...a } = e.dock.entities, o = [
			n,
			r,
			i
		].some(Boolean), s = [
			a.error,
			a.mop_drying,
			a.emptying_mode,
			a.child_lock
		].filter(Boolean).length;
		if (o || Object.values(a).some(Boolean)) {
			let n = e.dock.display === "expanded" || e.view === "dock";
			t.push({
				height: (e.view === "dock" ? 0 : jr) + (n ? (o ? Mr : 0) + s * Ar : 0),
				expanded: n
			});
		}
	}
	return Q(e, "details") && n([
		e.entities.last_start,
		e.entities.last_end,
		e.entities.vacuum_mode,
		e.entities.mop_mode,
		e.entities.mop_intensity,
		e.entities.volume
	].filter(Boolean).length, e.density === "detailed"), Q(e, "maintenance") && e.maintenance.display !== "hidden" && n((e.view === "dock" ? e.maintenance.items.filter((e) => e.kind?.startsWith("dock")) : e.maintenance.items).length, e.maintenance.display === "expanded"), Q(e, "map") && n(+!!e.entities.map, !1), Q(e, "diagnostics") && e.diagnostics.display !== "hidden" && n(e.diagnostics.items.length, e.diagnostics.display === "expanded"), t;
}
var wr = 64, Tr = 8, Er = {
	frame: 22,
	header: 44,
	gap: 6,
	controls: 44,
	progress: 58,
	metrics: 58,
	progressAndMetrics: 58,
	programRow: 58,
	programsPerRow: 3,
	programGap: 6,
	programHeading: 0
}, Dr = {
	frame: 34,
	header: 44,
	gap: 16,
	controls: 48,
	progress: 24,
	metrics: 44,
	progressAndMetrics: 80,
	programRow: 48,
	programsPerRow: 2,
	programGap: 8,
	programHeading: 28
}, Or = 9, kr = 44, Ar = 48, jr = 68, Mr = 112;
function Nr(e) {
	return e.density === "compact" && e.view !== "dock" && xr(e) === 0 && br(e).every((e) => e === "progress") && Cr(e).length === 0 && e.configurationWarnings.length === 0;
}
function Pr(e) {
	return e.grid_options?.rows === 1 && Nr(e);
}
function Fr(e) {
	let t = e.density === "compact" ? Er : Dr, n = [t.header], r = br(e);
	if (r.length > 0) {
		let e = r.includes("progress");
		n.push(e ? r.length === 1 ? t.progress : t.progressAndMetrics : t.metrics);
	}
	Sr(e) && n.push(t.controls);
	let i = Math.ceil(xr(e) / t.programsPerRow);
	i > 0 && n.push(t.programHeading + i * t.programRow + (i - 1) * t.programGap);
	let a = Cr(e);
	return a.length > 0 && n.push(a.reduce((e, t) => e + t.height, Or)), t.frame + n.reduce((e, t) => e + t, 0) + (n.length - 1) * t.gap;
}
function Ir(e) {
	let t = e.density === "compact", n = Cr(e), r = Math.max(2, Math.ceil((Fr(e) + Tr) / wr)), i = t && n.length === 0 && e.configurationWarnings.length === 0, a = n.some((e) => e.expanded), o = t ? 6 : e.density === "detailed" ? 12 : e.density === "comfortable" || xr(e) >= 2 || br(e).length >= 2 || n.length >= 2 || a ? 9 : 6;
	return {
		rows: i ? r : "auto",
		columns: t ? 6 : 12,
		min_rows: Nr(e) ? 1 : r,
		min_columns: o
	};
}
//#endregion
//#region src/styles.ts
var Lr = o`
  :host {
    display: block;
    block-size: 100%;
    container-type: inline-size;
    color: var(--vc-text);
    font-size: 0.875rem;
    line-height: 1.25rem;

    --vc-text: var(--primary-text-color, #141414);
    --vc-soft: var(--secondary-text-color, #5e5e5e);
    --vc-line: var(--divider-color, rgb(127 127 127 / 24%));
    /* The state color Home Assistant itself uses for an active vacuum. */
    --vc-accent: var(
      --vacuum-control-card-accent-color,
      var(--state-vacuum-active-color, var(--state-active-color, var(--primary-color, #009688)))
    );
    --vc-success: var(--vacuum-control-card-success-color, var(--success-color, #43a047));
    --vc-warning: var(--vacuum-control-card-warning-color, var(--warning-color, #ffa600));
    --vc-error: var(--vacuum-control-card-error-color, var(--error-color, #db4437));
    --vc-water: var(--vacuum-control-card-water-color, var(--info-color, #039be5));
    --vc-surface: var(
      --vacuum-control-card-surface-color,
      var(--ha-card-background, var(--card-background-color, #fff))
    );
    --vc-fill: var(
      --vacuum-control-card-control-background,
      color-mix(in srgb, var(--vc-text) 6%, transparent)
    );
    --vc-fill-hover: color-mix(in srgb, var(--vc-text) 11%, transparent);

    /* Readable on the surface in light and dark themes. */
    --vc-accent-ink: color-mix(in srgb, var(--vc-accent) 70%, var(--vc-text));
    --vc-warning-ink: color-mix(in srgb, var(--vc-warning) 65%, var(--vc-text));
    --vc-error-ink: color-mix(in srgb, var(--vc-error) 75%, var(--vc-text));
    --vc-success-ink: color-mix(in srgb, var(--vc-success) 70%, var(--vc-text));

    /* Backgrounds for white text. */
    --vc-solid: color-mix(in srgb, var(--vc-accent) 78%, #000);
    --vc-solid-error: color-mix(in srgb, var(--vc-error) 82%, #000);

    --vc-radius: var(
      --vacuum-control-card-border-radius,
      var(--ha-card-border-radius, var(--ha-border-radius-lg, 12px))
    );
    /* Square themes keep square controls. */
    --vc-radius-inner: min(12px, var(--vc-radius));
    --vc-gap: var(--vacuum-control-card-spacing, 16px);
    --vc-medium: var(--ha-font-weight-medium, 500);
    --vc-speed: var(--vacuum-control-card-animation-speed, 2.4s);
  }

  /* Any accent color, even a light one, becomes dark enough for white text. */
  @supports (color: oklch(from red l c h)) {
    :host {
      --vc-solid: oklch(from var(--vc-accent) min(l, 0.52) c h);
      --vc-solid-error: oklch(from var(--vc-error) min(l, 0.52) c h);
    }
  }

  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }

  ha-card {
    display: block;
    /* Fill a fixed grid cell, but never clip content that needs more room. */
    min-block-size: 100%;
    overflow: hidden;
    border-radius: var(--vc-radius);
    background: var(--vc-surface);
  }

  .shell {
    position: relative;
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: var(--vc-gap);
    padding: 16px;
    /* Color of the robot symbol; follows the state below. */
    --vc-state: var(--vc-soft);
  }

  .shell[data-activity="cleaning"],
  .shell[data-activity="returning"],
  .shell[data-activity="paused"] {
    --vc-state: var(--vc-accent-ink);
  }

  .shell[data-activity="error"] {
    --vc-state: var(--vc-error-ink);
  }

  .shell[data-animation-intensity="subtle"] {
    --vc-speed: var(--vacuum-control-card-animation-speed, 2.8s);
  }

  .shell[data-animation-intensity="expressive"] {
    --vc-speed: var(--vacuum-control-card-animation-speed, 1.6s);
  }

  .main {
    min-inline-size: 0;
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: var(--vc-gap);
  }

  h2,
  h3,
  p {
    margin: 0;
  }

  h3 {
    font-size: 0.875rem;
    line-height: 1.25rem;
    font-weight: var(--vc-medium);
  }

  ha-icon {
    flex: none;
    /* Keeps the inline icon inside centered at any text size. */
    display: flex;
    line-height: 0;
    inline-size: var(--mdc-icon-size);
    block-size: var(--mdc-icon-size);
    --mdc-icon-size: 22px;
  }

  /* ---------------------------------------------------------- Controls */

  button,
  select,
  input {
    font: inherit;
    color: inherit;
  }

  button {
    min-block-size: 44px;
    margin: 0;
    padding: 0 16px;
    border: 0;
    border-radius: var(--vc-radius-inner);
    background: var(--vc-fill);
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
    transition: background-color 180ms ease-in-out, opacity 180ms ease-in-out;
  }

  button:hover:not(:disabled):not([aria-disabled="true"]),
  select:hover:not(:disabled) {
    background-color: var(--vc-fill-hover);
  }

  button:focus-visible,
  select:focus-visible,
  input:focus-visible,
  summary:focus-visible,
  .notice:focus-visible,
  h2:focus-visible {
    outline: 2px solid color-mix(in srgb, var(--vc-accent) 60%, var(--vc-text));
    outline-offset: 2px;
  }

  button:disabled,
  button[aria-disabled="true"],
  select:disabled,
  input:disabled {
    cursor: not-allowed;
    opacity: 0.5;
  }

  .primary {
    color: #fff;
    background: var(--vc-solid);
    font-weight: var(--vc-medium);
  }

  .danger {
    color: #fff;
    background: var(--vc-solid-error);
    font-weight: var(--vc-medium);
  }

  .primary:hover:not(:disabled):not([aria-disabled="true"]) {
    background-color: color-mix(in srgb, var(--vc-solid) 88%, #000);
  }

  .danger:hover:not(:disabled):not([aria-disabled="true"]) {
    background-color: color-mix(in srgb, var(--vc-solid-error) 88%, #000);
  }

  progress {
    appearance: none;
    display: block;
    inline-size: 100%;
    block-size: 8px;
    border: 0;
    border-radius: 4px;
    overflow: hidden;
    color: var(--vc-accent);
    background: var(--vc-fill-hover);
  }

  progress::-webkit-progress-bar {
    background: transparent;
  }

  progress::-webkit-progress-value {
    border-radius: 4px;
    background: var(--vc-accent);
    transition: inline-size 400ms ease-out;
  }

  progress::-moz-progress-bar {
    border-radius: 4px;
    background: var(--vc-accent);
  }

  /* ------------------------------------------------------------ Header */

  .header {
    min-inline-size: 0;
    min-block-size: 44px;
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    align-items: center;
    gap: 12px;
  }

  .title-row {
    position: relative;
    min-inline-size: 0;
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .title-copy {
    min-inline-size: 0;
  }

  h2 {
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    overflow: hidden;
    overflow-wrap: anywhere;
    font-size: 1rem;
    line-height: 1.375rem;
    font-weight: var(--vc-medium);
  }

  .status-line {
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    overflow: hidden;
    overflow-wrap: anywhere;
    color: var(--vc-soft);
  }

  .robot-mark {
    flex: none;
    inline-size: 44px;
    block-size: 44px;
    min-block-size: 0;
    padding: 0;
    display: grid;
    place-items: center;
    border-radius: 50%;
    color: var(--vc-state);
    background: color-mix(in srgb, var(--vc-state) 16%, transparent);
  }

  .robot-mark[data-tone="active"] {
    --vc-state: var(--vc-accent-ink);
  }

  .robot-mark[data-tone="warning"] {
    --vc-state: var(--vc-warning-ink);
  }

  button.robot-mark:hover:not(:disabled):not([aria-disabled="true"]) {
    background-color: color-mix(in srgb, var(--vc-state) 26%, transparent);
  }

  /* The whole title opens the details of the robot, like a tile card. */
  button.robot-mark::after {
    content: "";
    position: absolute;
    inset: 0;
  }

  .robot-mark > * {
    grid-area: 1 / 1;
  }

  .robot-mark ha-icon:first-child {
    --mdc-icon-size: 26px;
  }

  .robot-mark .mark-badge {
    place-self: start end;
    margin: -5px -5px 0 0;
    padding: 1px;
    border-radius: 50%;
    color: var(--vc-warning-ink);
    background: var(--card-background-color, #fff);
    --mdc-icon-size: 18px;
  }

  .robot-mark .mark-badge[data-tone="critical"] {
    color: var(--vc-error-ink);
  }

  .mark-trail {
    display: none;
    place-self: end center;
    inline-size: 18px;
    block-size: 3px;
    margin-block-end: 4px;
    border-radius: 2px;
    background: currentColor;
    opacity: 0.5;
  }

  .header-trailing {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .battery {
    display: flex;
    align-items: center;
    gap: 4px;
    color: var(--vc-soft);
    font-weight: var(--vc-medium);
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
  }

  .battery-icon {
    --mdc-icon-size: 20px;
  }

  .battery[data-charging="true"] .battery-icon {
    color: var(--vc-success-ink);
  }

  .battery[data-low="true"] {
    color: var(--vc-error-ink);
  }

  /* ---------------------------------------------------------- Activity */

  .activity {
    min-inline-size: 0;
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 12px;
  }

  .map-live {
    display: block;
    inline-size: 100%;
    min-block-size: 120px;
    padding: 0;
    overflow: hidden;
  }

  .map-image {
    display: block;
    inline-size: 100%;
    max-block-size: 320px;
    object-fit: contain;
    border-radius: var(--vc-radius-inner);
  }

  .map-content .map-image {
    max-block-size: 480px;
    margin-block: 4px 8px;
    background: var(--vc-fill);
  }

  .progress-row {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    align-items: center;
    gap: 12px;
  }

  .progress-value {
    font-size: 1rem;
    line-height: 1.5rem;
    font-weight: var(--vc-medium);
    font-variant-numeric: tabular-nums;
  }

  .metrics {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0 8px;
  }

  .metrics-title {
    flex: 1;
    min-inline-size: min-content;
    display: flex;
    align-items: center;
    gap: 12px;
    font-weight: var(--vc-medium);
  }

  .metric-list {
    min-inline-size: 0;
    display: flex;
    gap: 8px;
  }

  .metric {
    min-inline-size: 64px;
    padding: 2px 8px;
    display: grid;
    align-content: center;
    justify-items: start;
    background: transparent;
  }

  /* Aligns the text, not the invisible button, with the card edge. */
  .activity[data-session-active="true"] .metrics {
    margin-inline-start: -8px;
  }

  .metrics-title + .metric-list .metric {
    justify-items: end;
  }

  .metrics-title + .metric-list .metric:last-child {
    margin-inline-end: -8px;
  }

  .metric-value {
    font-weight: var(--vc-medium);
    font-variant-numeric: tabular-nums;
    overflow-wrap: anywhere;
  }

  .metric-label {
    color: var(--vc-soft);
    font-size: 0.75rem;
    line-height: 1rem;
  }

  /* Values such as "86 %" keep their order in right-to-left languages. */
  .metric-value,
  .progress-value,
  .battery-value,
  .entity-value,
  .detail-text {
    unicode-bidi: plaintext;
  }

  /* ---------------------------------------------------- Robot controls */

  .section {
    min-inline-size: 0;
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 8px;
  }

  .controls {
    display: flex;
    gap: 8px;
  }

  .control-main {
    flex: 1 1 0;
    min-inline-size: 44px;
  }

  .controls button {
    min-block-size: 48px;
    padding: 0 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
  }

  /*
   * The label needs no breakpoints: if it does not fit next to the symbol, it
   * wraps into a second line outside of the visible button.
   */
  .controls .primary {
    inline-size: 100%;
    block-size: 48px;
    align-content: flex-start;
    flex-wrap: wrap;
    overflow: hidden;
    font-size: 0.9375rem;
  }

  .controls .primary .control-icon {
    margin-block: 13px;
  }

  .controls .secondary {
    flex: none;
    min-inline-size: 48px;
    font-weight: var(--vc-medium);
  }

  .control-text {
    min-inline-size: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  /* Icon only, but still the accessible name of the button. */
  .secondary .control-text {
    position: absolute;
    inline-size: 1px;
    block-size: 1px;
    clip-path: inset(50%);
  }

  /* ---------------------------------------------------------- Programs */

  .program-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 8px;
  }

  .program {
    min-inline-size: 0;
    min-block-size: 48px;
    padding: 6px 12px;
    display: flex;
    align-items: center;
    gap: 10px;
    text-align: start;
  }

  /* No hole next to the last one of an odd number. */
  .program:last-child:nth-child(odd) {
    grid-column: 1 / -1;
  }

  .program-icon {
    flex: none;
    color: color-mix(in srgb, var(--program-color, var(--vc-accent)) 70%, var(--vc-text));
  }

  .program-icon ha-icon {
    --mdc-icon-size: 20px;
  }

  .program-copy {
    min-inline-size: 0;
  }

  .program-name {
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    overflow: hidden;
    overflow-wrap: anywhere;
    font-weight: var(--vc-medium);
  }

  .program-description,
  .program-status {
    display: block;
    color: var(--vc-soft);
    font-size: 0.75rem;
    line-height: 1rem;
  }

  /* -------------------------------------------------- Critical notices */

  .critical-alerts {
    display: grid;
    gap: 8px;
  }

  .alert-box {
    inline-size: 100%;
    min-block-size: 56px;
    padding: 12px;
    display: flex;
    align-items: center;
    gap: 12px;
    border-radius: var(--vc-radius-inner);
    text-align: start;
    background: color-mix(in srgb, var(--vc-error) 12%, transparent);
  }

  button.alert-box:hover:not(:disabled):not([aria-disabled="true"]) {
    background-color: color-mix(in srgb, var(--vc-error) 18%, transparent);
  }

  .alert-icon {
    color: var(--vc-error-ink);
    --mdc-icon-size: 24px;
  }

  .alert-copy {
    flex: 1;
    min-inline-size: 0;
    overflow-wrap: anywhere;
  }

  .alert-title {
    display: block;
    font-size: 1rem;
    line-height: 1.375rem;
    font-weight: var(--vc-medium);
  }

  .alert-detail {
    display: block;
    color: color-mix(in srgb, var(--vc-soft) 70%, var(--vc-text));
  }

  /* --------------------------------------------------------- List rows */

  .rows {
    min-inline-size: 0;
    padding-block-start: 8px;
    border-block-start: 1px solid var(--vc-line);
  }

  .row {
    inline-size: calc(100% + 16px);
    min-block-size: 44px;
    margin-inline: -8px;
    padding: 4px 8px;
    display: flex;
    align-items: center;
    gap: 12px;
    border-radius: var(--vc-radius-inner);
    text-align: start;
    background: transparent;
  }

  summary.row {
    cursor: pointer;
    list-style: none;
    transition: background-color 180ms ease-in-out;
  }

  summary.row::-webkit-details-marker {
    display: none;
  }

  button.row:hover:not(:disabled):not([aria-disabled="true"]),
  summary.row:hover,
  button.entity-row:hover:not(:disabled):not([aria-disabled="true"]),
  button.metric:hover:not(:disabled):not([aria-disabled="true"]) {
    background-color: var(--vc-fill);
  }

  .row-icon {
    color: var(--vc-soft);
  }

  .row-icon[data-tone="active"] {
    color: var(--vc-accent-ink);
  }

  .entity-value[data-tone="warning"],
  .entity-value[data-tone="critical"] {
    color: var(--vc-text);
    font-weight: var(--vc-medium);
  }

  .row-icon[data-tone="warning"] {
    color: var(--vc-warning-ink);
  }

  .row-icon[data-tone="critical"] {
    color: var(--vc-error-ink);
  }

  .row-copy {
    flex: 1;
    min-inline-size: 0;
    overflow-wrap: anywhere;
    hyphens: auto;
  }

  .row-title {
    font-weight: var(--vc-medium);
  }

  .separator,
  .detail-text {
    color: var(--vc-soft);
  }

  .row-chevron {
    color: var(--vc-soft);
    --mdc-icon-size: 20px;
    transition: transform 180ms ease-in-out;
  }

  .row-chevron:dir(rtl) {
    transform: scaleX(-1);
  }

  details[open] > summary .row-chevron {
    transform: rotate(90deg);
  }

  .details-content {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 4px;
    padding-block: 0 4px;
    padding-inline-start: 34px;
  }

  /* -------------------------------------------------------------- Dock */

  /* Robot and dock are two devices, so the dock gets an area of its own. */
  .dock-panel {
    margin-block: 8px;
    padding-inline: 12px;
    border-radius: var(--vc-radius-inner);
    background: var(--vc-fill);
  }

  .rows > .dock-panel:first-child {
    margin-block-start: 0;
  }

  .rows > .dock-panel:last-child {
    margin-block-end: 0;
  }

  /* The panel itself separates it from the content above. */
  .rows:has(> .dock-panel:first-child) {
    padding-block-start: 0;
    border-block-start: 0;
  }

  .dock-strip {
    inline-size: calc(100% + 24px);
    min-block-size: 60px;
    margin-inline: -12px;
    padding: 8px 12px;
  }

  .dock-strip .row-title,
  .dock-strip .detail-text {
    display: block;
  }

  .dock-mark {
    flex: none;
    inline-size: 36px;
    block-size: 36px;
    display: grid;
    place-items: center;
    border-radius: 50%;
    --mark: var(--vc-soft);
    background: color-mix(in srgb, var(--mark) 16%, transparent);
  }

  .dock-mark .row-icon {
    color: var(--mark);
    --mdc-icon-size: 20px;
  }

  .dock-mark[data-tone="ok"] {
    --mark: var(--vc-success-ink);
  }

  .dock-mark[data-tone="active"] {
    --mark: var(--vc-accent-ink);
  }

  .dock-mark[data-tone="warning"] {
    --mark: var(--vc-warning-ink);
  }

  .dock-mark[data-tone="critical"] {
    --mark: var(--vc-error-ink);
  }

  .dock-content {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 4px;
    padding-block: 4px 8px;
  }

  .dock-tanks {
    container-type: inline-size;
  }

  .dock-tank-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 8px;
  }

  .dock-tank-grid[data-count="2"] {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .dock-tank-grid[data-count="1"] {
    grid-template-columns: minmax(0, 1fr);
  }

  .dock-tank {
    min-inline-size: 0;
    padding: 12px 6px 10px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
    text-align: center;
  }

  .dock-tank-grid[data-count="1"] .dock-tank {
    padding: 8px 12px;
    flex-direction: row;
    text-align: start;
  }

  /* Too narrow for whole words side by side: one below the other. */
  @container (max-width: 17.5rem) {
    .dock-tank-grid[data-count] {
      grid-template-columns: minmax(0, 1fr);
      gap: 6px;
    }

    .shell .dock-tanks .dock-tank-grid .dock-tank {
      padding: 4px 10px;
      flex-direction: row;
      gap: 10px;
      text-align: start;
    }
  }

  /* On the panel, the tanks stand out like cards. */
  .dock-panel .dock-tank {
    background: var(--card-background-color, #fff);
  }

  .dock-panel .dock-tank:hover:not(:disabled) {
    background: color-mix(in srgb, var(--vc-text) 5%, var(--card-background-color, #fff));
  }

  .dock-tank[data-tone="warning"],
  .dock-panel .dock-tank[data-tone="warning"] {
    background: color-mix(in srgb, var(--vc-warning) 14%, var(--card-background-color, #fff));
  }

  .dock-tank-copy {
    min-inline-size: 0;
    max-inline-size: 100%;
  }

  .dock-tank-label,
  .dock-tank-value {
    display: block;
    overflow-wrap: anywhere;
    hyphens: auto;
  }

  .dock-tank-label {
    color: var(--vc-soft);
    font-size: 0.75rem;
    line-height: 1rem;
  }

  .dock-tank[data-tone="warning"] .dock-tank-label {
    color: var(--vc-text);
  }

  .dock-tank-value {
    font-weight: var(--vc-medium);
    unicode-bidi: plaintext;
  }

  .row-label {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .row-label > :last-child {
    min-inline-size: 0;
    overflow-wrap: anywhere;
  }

  /* Symbols below the title of the panel stay on one line with its symbol. */
  .dock-content .row-label {
    padding-inline-start: 7px;
  }

  .entity-row,
  .setting-row {
    inline-size: 100%;
    min-block-size: 44px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 0;
    text-align: start;
    background: transparent;
  }

  button.entity-row {
    inline-size: calc(100% + 16px);
    margin-inline: -8px;
    padding-inline: 8px;
  }

  .entity-row > :first-child,
  .setting-row > :first-child {
    min-inline-size: 0;
    overflow-wrap: anywhere;
  }

  .entity-value {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    flex-wrap: wrap;
    gap: 4px 10px;
    color: var(--vc-soft);
    text-align: end;
    overflow-wrap: break-word;
  }

  .maintenance-bar {
    inline-size: 64px;
    block-size: 6px;
    overflow: hidden;
    border-radius: 3px;
    background: var(--vc-fill-hover);
  }

  .maintenance-bar > span {
    display: block;
    block-size: 100%;
    inline-size: var(--remaining, 0%);
    border-radius: inherit;
    background: var(--bar-color, var(--vc-success));
  }

  .diagnostic-copy {
    display: grid;
    padding-block: 6px;
  }

  .diagnostic-copy .detail-text {
    font-size: 0.75rem;
    line-height: 1rem;
  }

  .select {
    position: relative;
    flex: 0 1 220px;
    min-inline-size: 40%;
  }

  /* The control gives way first, so that no word of the label is broken. */
  .setting-row > .row-label:first-child {
    flex: 0 0 auto;
    max-inline-size: 60%;
    hyphens: auto;
  }

  select {
    appearance: none;
    inline-size: 100%;
    min-block-size: 44px;
    padding-inline: 12px 36px;
    border: 0;
    border-radius: var(--vc-radius-inner);
    text-overflow: ellipsis;
    background-color: var(--vc-fill);
    cursor: pointer;
  }

  option {
    color: var(--vc-text);
    background: var(--card-background-color, #fff);
  }

  .select ha-icon {
    position: absolute;
    inset-block-start: 12px;
    inset-inline-end: 10px;
    color: var(--vc-soft);
    pointer-events: none;
    transform: rotate(90deg);
    --mdc-icon-size: 20px;
  }

  input[type="range"] {
    flex: 0 1 220px;
    appearance: none;
    min-inline-size: 40%;
    min-block-size: 44px;
    margin: 0;
    background: transparent;
    cursor: pointer;
    --track: linear-gradient(
      to right,
      var(--vc-solid) var(--value, 0%),
      var(--vc-fill-hover) var(--value, 0%)
    );
  }

  input[type="range"]:dir(rtl) {
    --track: linear-gradient(
      to left,
      var(--vc-solid) var(--value, 0%),
      var(--vc-fill-hover) var(--value, 0%)
    );
  }

  input[type="range"]::-webkit-slider-runnable-track {
    block-size: 8px;
    border-radius: 4px;
    background: var(--track);
  }

  input[type="range"]::-moz-range-track {
    block-size: 8px;
    border-radius: 4px;
    background: var(--track);
  }

  input[type="range"]::-webkit-slider-thumb {
    appearance: none;
    inline-size: 20px;
    block-size: 20px;
    margin-block-start: -6px;
    border: 3px solid var(--card-background-color, #fff);
    border-radius: 50%;
    background: var(--vc-solid);
    box-shadow: 0 0 0 1px var(--vc-line);
  }

  input[type="range"]::-moz-range-thumb {
    inline-size: 14px;
    block-size: 14px;
    border: 3px solid var(--card-background-color, #fff);
    border-radius: 50%;
    background: var(--vc-solid);
    box-shadow: 0 0 0 1px var(--vc-line);
  }

  .switch {
    flex: none;
    margin-inline-end: -8px;
    padding: 0 8px;
    display: flex;
    align-items: center;
    gap: 10px;
    color: var(--vc-soft);
    background: transparent;
  }

  .switch-track {
    inline-size: 44px;
    block-size: 24px;
    padding: 3px;
    border-radius: 12px;
    background: color-mix(in srgb, var(--vc-text) 45%, transparent);
    transition: background-color 180ms ease-in-out;
  }

  .switch-track::after {
    content: "";
    display: block;
    inline-size: 18px;
    block-size: 18px;
    border-radius: 50%;
    background: #fff;
    box-shadow: 0 1px 2px rgb(0 0 0 / 30%);
    transition: margin-inline-start 180ms ease-in-out;
  }

  .switch[aria-checked="true"] .switch-track {
    background: var(--vc-solid);
  }

  .switch[aria-checked="true"] .switch-track::after {
    margin-inline-start: 20px;
  }

  /* ----------------------------------------------- Feedback and dialog */

  .notice {
    min-block-size: 44px;
    display: flex;
    align-items: center;
    padding: 8px 12px;
    border-radius: var(--vc-radius-inner);
    background: color-mix(in srgb, var(--notice-color, var(--vc-accent)) 14%, transparent);
  }

  .notice[data-kind="error"] {
    --notice-color: var(--vc-error);
  }

  .notice[data-kind="warning"] {
    --notice-color: var(--vc-warning);
  }

  .dialog-backdrop {
    position: fixed;
    z-index: 999;
    inset: 0;
    display: grid;
    place-items: center;
    padding: 16px;
    background: rgb(0 0 0 / 50%);
  }

  .dialog {
    inline-size: min(440px, 100%);
    max-block-size: min(620px, calc(100dvh - 32px));
    overflow: auto;
    padding: 24px;
    border-radius: var(--ha-dialog-border-radius, 24px);
    color: var(--vc-text);
    /* Dialogs need a solid ground, even if the theme has translucent cards. */
    background: var(--card-background-color, #fff);
    box-shadow: 0 16px 48px rgb(0 0 0 / 32%);
  }

  .dialog h3 {
    font-size: 1.25rem;
    line-height: 1.75rem;
  }

  .dialog p {
    margin-block-start: 8px;
    color: var(--vc-soft);
  }

  .dialog-issues {
    margin: 16px 0 0;
    padding: 0;
    display: grid;
    gap: 8px;
    list-style: none;
  }

  .dialog-issues li {
    display: flex;
    gap: 10px;
    --issue-color: var(--vc-warning-ink);
  }

  .dialog-issues li[data-severity="block"] {
    --issue-color: var(--vc-error-ink);
  }

  .dialog-issues ha-icon {
    color: var(--issue-color);
    --mdc-icon-size: 20px;
  }

  .dialog-actions {
    margin-block-start: 24px;
    display: flex;
    flex-wrap: wrap;
    justify-content: flex-end;
    gap: 8px;
  }

  .dialog-actions button {
    font-weight: var(--vc-medium);
  }

  /* ------------------------------------------------------------- Widths */

  @container (max-width: 300px) {
    .shell:not([data-density="compact"]) .program-grid {
      grid-template-columns: minmax(0, 1fr);
    }
  }

  @container (max-width: 359px) {
    .details-content,
    .dock-content .row-label {
      padding-inline-start: 0;
    }

    /* Labels above their control instead of words broken in the middle. */
    label.setting-row {
      flex-direction: column;
      align-items: stretch;
      gap: 4px;
      padding-block-end: 4px;
    }

    label.setting-row > .row-label:first-child {
      max-inline-size: none;
    }

    label.setting-row > :last-child {
      flex: none;
      inline-size: 100%;
    }
  }

  @container (max-width: 259px) {
    .row-label .row-icon,
    .switch > :first-child {
      display: none;
    }

    .setting-row {
      gap: 4px;
    }

    .setting-row > .row-label:first-child {
      max-inline-size: none;
      flex-shrink: 1;
    }

    .switch {
      padding-inline-start: 0;
    }

    .dock-panel .dock-tank {
      gap: 8px;
      padding-inline: 6px;
    }

    .dock-panel .dock-tank .dock-mark {
      inline-size: 28px;
      block-size: 28px;
    }

    /* The name and the state matter more than the battery. */
    .header-trailing:has(.compact-status-badge) .battery {
      display: none;
    }
  }

  @container (max-width: 419px) {
    .program-description {
      display: none;
    }
  }

  @container (min-width: 600px) {
    .shell:not([data-density="compact"]) .program-grid {
      grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));
    }

    .shell:not([data-density="compact"]) .secondary {
      padding-inline: 16px;
    }

    .shell:not([data-density="compact"]) .secondary .control-text {
      position: static;
      inline-size: auto;
      block-size: auto;
      clip-path: none;
    }
  }

  @container (min-width: 760px) {
    .shell[data-columns="2"] {
      grid-template-columns: minmax(0, 1.6fr) minmax(240px, 1fr);
      align-items: start;
    }

    .shell[data-columns="2"] > :not(.main, .rows) {
      grid-column: 1 / -1;
    }

    .shell[data-columns="2"] > .rows {
      padding-block: 0;
      padding-inline-start: 16px;
      border-block-start: 0;
      border-inline-start: 1px solid var(--vc-line);
    }
  }

  /* ------------------------------------------------------------ Compact */

  .shell[data-density="compact"] {
    /*
     * Header, controls and every further content row including its gap match
     * Home Assistant's 64 px grid step (see layout.ts), so this gap is fixed.
     */
    --vc-gap: 6px;
    padding: 10px 12px;
  }

  .shell[data-density="compact"] .header {
    block-size: 44px;
    gap: 6px;
  }

  .shell[data-density="compact"] .title-row {
    block-size: 44px;
    gap: 10px;
  }

  .shell[data-density="compact"] .robot-mark {
    inline-size: 36px;
    block-size: 36px;
  }

  .shell[data-density="compact"] .robot-mark ha-icon:first-child {
    --mdc-icon-size: 22px;
  }

  .shell[data-density="compact"] .mark-trail {
    inline-size: 14px;
    block-size: 2px;
    margin-block-end: 3px;
  }

  .shell[data-density="compact"] h2 {
    -webkit-line-clamp: 1;
    font-size: 0.875rem;
    line-height: 1.25rem;
  }

  .shell[data-density="compact"] .status-line {
    display: block;
    font-size: 0.75rem;
    line-height: 1rem;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .shell[data-density="compact"] .battery {
    gap: 2px;
    font-size: 0.75rem;
  }

  .shell[data-density="compact"] .battery-icon {
    --mdc-icon-size: 18px;
  }

  .compact-status-badge {
    min-inline-size: 32px;
    min-block-size: 32px;
    padding: 0 6px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 4px;
    border-radius: 999px;
    --badge-color: var(--vc-warning-ink);
    color: var(--vc-text);
    background: color-mix(in srgb, var(--badge-color) 14%, transparent);
    font-size: 0.75rem;
    font-weight: var(--vc-medium);
  }

  .compact-status-badge ha-icon {
    --mdc-icon-size: 18px;
    color: var(--badge-color);
  }

  .compact-status-badge[data-severity="critical"] {
    --badge-color: var(--vc-error-ink);
  }

  .compact-status-badge[data-severity="info"] {
    --badge-color: var(--vc-accent-ink);
  }

  /* Full touch target with a smaller visible circle. */
  button.compact-status-badge {
    min-inline-size: 44px;
    min-block-size: 44px;
    margin-inline: -6px;
    padding: 6px;
    background-clip: content-box;
  }

  .shell[data-density="compact"] .activity {
    block-size: 58px;
    align-content: center;
    gap: 2px;
  }

  .shell[data-density="compact"] .progress-row {
    block-size: 12px;
    gap: 8px;
  }

  .shell[data-density="compact"] progress {
    block-size: 5px;
  }

  .shell[data-density="compact"] .progress-value {
    font-size: 0.75rem;
    line-height: 12px;
  }

  .shell[data-density="compact"] .metrics {
    margin-inline: -8px;
  }

  .shell[data-density="compact"] .metric-list {
    flex: 1;
    gap: 0;
  }

  .shell[data-density="compact"] .metric {
    flex: 1 1 0;
    min-inline-size: 0;
    block-size: 44px;
    padding: 0 8px;
  }

  .shell[data-density="compact"] .metric > * {
    max-inline-size: 100%;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .shell[data-density="compact"] .metric-value {
    line-height: 1.125rem;
  }

  .shell[data-density="compact"] .metric-label {
    line-height: 0.9375rem;
  }

  .shell[data-density="compact"] .controls {
    gap: 6px;
  }

  .shell[data-density="compact"] .controls button {
    min-inline-size: 44px;
    block-size: 44px;
    min-block-size: 44px;
  }

  .shell[data-density="compact"] .controls .primary {
    font-size: 0.875rem;
  }

  .shell[data-density="compact"] .controls .primary .control-icon {
    margin-block: 11px;
  }

  .shell[data-density="compact"] .section-heading,
  .shell[data-density="compact"] .program-description,
  .shell[data-density="compact"] .program-status {
    display: none;
  }

  .shell[data-density="compact"] .program-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 6px;
  }

  .shell[data-density="compact"] .program {
    grid-column: auto;
    block-size: 58px;
    padding: 4px 3px;
    flex-direction: column;
    justify-content: center;
    gap: 2px;
    text-align: center;
  }

  .shell[data-density="compact"] .program-icon ha-icon {
    --mdc-icon-size: 18px;
  }

  .shell[data-density="compact"] .program-name {
    font-size: 0.75rem;
    line-height: 0.875rem;
    /* Room for descenders below the tight last line. */
    margin-block-end: -1px;
    padding-block-end: 1px;
  }

  /* Temporary feedback floats, so the card keeps its height. */
  .shell[data-density="compact"] .feedback {
    position: absolute;
    z-index: 2;
    inset-inline: 6px;
    inset-block-start: 6px;
    font-size: 0.8125rem;
    line-height: 1.0625rem;
    background: color-mix(
      in srgb,
      var(--notice-color, var(--vc-accent)) 16%,
      var(--card-background-color, #fff)
    );
    box-shadow: 0 2px 8px rgb(0 0 0 / 18%);
  }

  .shell[data-density="compact"] .details-content {
    padding-inline-start: 0;
  }

  .shell[data-density="compact"] .dock-panel {
    padding-inline: 8px;
  }

  .shell[data-density="compact"] .dock-strip {
    inline-size: calc(100% + 16px);
    min-block-size: 52px;
    margin-inline: -8px;
    padding: 4px 8px;
  }

  .shell[data-density="compact"] .dock-tank-grid {
    gap: 6px;
  }

  .shell[data-density="compact"] .dock-strip .detail-text {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .shell[data-density="compact"] .dock-tank {
    padding: 8px 4px;
    gap: 4px;
  }

  /* A card that the user resized to one grid row, like a native tile. */
  .shell[data-single-row="true"] {
    padding-block: 5px;
    padding-inline: 10px 5px;
  }

  .shell[data-single-row="true"] .controls .primary {
    inline-size: 44px;
    color: var(--vc-text);
    background-color: var(--vc-fill);
  }

  .shell[data-single-row="true"] .controls .primary:hover:not(:disabled) {
    background-color: var(--vc-fill-hover);
  }

  .shell[data-single-row="true"][data-activity="error"] .status-line {
    color: var(--vc-error-ink);
  }

  .shell[data-single-row="true"] .edge-progress {
    position: absolute;
    inset-inline: 0;
    inset-block-end: 0;
    block-size: 3px;
    border-radius: 0;
  }

  .shell[data-single-row="true"] .feedback {
    inset: 5px;
    min-block-size: 0;
  }

  /* ---------------------------------------- "Dynamic and colorful" look */

  /*
   * The expressive option uses the brand color of the theme and tinted, layered
   * surfaces. Sizes and content are identical to the adaptive look.
   */
  ha-card[data-appearance="accent"] {
    --vc-accent: var(
      --vacuum-control-card-accent-color,
      var(--primary-color, #009ac7)
    );
    --vc-fill: var(
      --vacuum-control-card-control-background,
      color-mix(in srgb, var(--vc-accent) 10%, transparent)
    );
    --vc-fill-hover: color-mix(in srgb, var(--vc-accent) 18%, transparent);
    --vc-line: color-mix(in srgb, var(--vc-accent) 22%, transparent);
    --vc-accent-ink: color-mix(in srgb, var(--vc-accent) 70%, var(--vc-text));
    --vc-solid: color-mix(in srgb, var(--vc-accent) 78%, #000);
    border-color: var(--vc-line);
    background:
      linear-gradient(
        165deg,
        color-mix(in srgb, var(--vc-accent) 16%, transparent),
        color-mix(in srgb, var(--vc-accent) 3%, transparent) 60%
      ),
      var(--vc-surface);
  }

  @supports (color: oklch(from red l c h)) {
    ha-card[data-appearance="accent"] {
      --vc-solid: oklch(from var(--vc-accent) min(l, 0.52) c h);
    }
  }

  .shell[data-appearance="accent"]:not([data-activity="error"], [data-activity="unavailable"], [data-activity="offline"]) {
    --vc-state: var(--vc-accent-ink);
  }

  .shell[data-appearance="accent"] .row-icon[data-tone="neutral"],
  .shell[data-appearance="accent"] .metrics-title .row-icon {
    color: var(--vc-accent-ink);
  }

  .shell[data-appearance="accent"][data-activity="cleaning"] .robot-mark,
  .shell[data-appearance="accent"][data-activity="returning"] .robot-mark {
    color: #fff;
    background: var(--vc-solid);
  }

  /* ---------------------------------------------------------- Animation */

  .robot-mark[data-active="true"] ha-icon:first-child {
    animation: vc-drive var(--vc-speed) ease-in-out infinite;
  }

  .shell[data-activity="cleaning"] .robot-mark[data-active="true"] .mark-trail {
    display: block;
    animation: vc-trail var(--vc-speed) ease-in-out infinite;
  }

  .robot-mark[data-task="mop"] .mark-trail,
  .robot-mark[data-task="combo"] .mark-trail {
    background: var(--vc-water);
    opacity: 0.9;
  }

  .robot-mark[data-active="true"][data-task="mop"] ha-icon:first-child {
    animation-name: vc-mop;
  }

  .shell[data-activity="returning"] .robot-mark[data-active="true"] ha-icon:first-child {
    animation-name: vc-return;
  }

  .shell .robot-mark[data-kind="dock"][data-active="true"] ha-icon:first-child,
  .dock-mark .row-icon[data-active="true"] {
    animation: vc-spin calc(var(--vc-speed) * 2) linear infinite;
  }

  .battery[data-animated="true"] .battery-icon {
    animation: vc-charge calc(var(--vc-speed) * 1.2) ease-in-out infinite;
  }

  .shell[data-animation-intensity="expressive"][data-activity="cleaning"] .robot-mark[data-active="true"] {
    animation: vc-ring var(--vc-speed) ease-out infinite;
  }

  @keyframes vc-drive {
    0%, 100% { transform: translateX(-2px) rotate(-8deg); }
    50% { transform: translateX(2px) rotate(8deg); }
  }

  @keyframes vc-mop {
    0%, 100% { transform: translateX(-3px); }
    50% { transform: translateX(3px); }
  }

  @keyframes vc-return {
    0% { transform: translateX(-5px); opacity: 0.4; }
    40%, 70% { transform: translateX(0); opacity: 1; }
    100% { transform: translateX(5px); opacity: 0.4; }
  }

  @keyframes vc-trail {
    0%, 100% { transform: scaleX(0.5); }
    50% { transform: scaleX(1); }
  }

  @keyframes vc-spin {
    to { transform: rotate(360deg); }
  }

  @keyframes vc-charge {
    50% { opacity: 0.55; }
  }

  @keyframes vc-ring {
    from { box-shadow: 0 0 0 0 color-mix(in srgb, var(--vc-accent) 45%, transparent); }
    to { box-shadow: 0 0 0 9px transparent; }
  }

  @media (prefers-reduced-motion: reduce) {
    .shell:not([data-reduced-motion="ignore"]) *,
    .shell:not([data-reduced-motion="ignore"]) *::before,
    .shell:not([data-reduced-motion="ignore"]) *::after {
      scroll-behavior: auto !important;
      animation-duration: 0.001ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.001ms !important;
    }
  }
`, $ = [
	"cleaning",
	"paused",
	"returning"
], Rr = 400, zr = 5e3, Br = 1e4, Vr = /* @__PURE__ */ new Set([
	"error",
	"on",
	"true",
	"problem"
]), Hr = /* @__PURE__ */ new Set([
	"alerts",
	"dock",
	"details",
	"maintenance",
	"map",
	"diagnostics"
]);
function Ur(e) {
	switch (e) {
		case "vacuum": return "mdi:vacuum";
		case "mop": return "mdi:water";
		case "combo": return "mdi:robot-vacuum";
		default: return "mdi:play";
	}
}
function Wr(e) {
	switch (e) {
		case "critical": return "mdi:alert-circle";
		case "warning": return "mdi:alert";
		default: return "mdi:information-outline";
	}
}
var Gr = [
	{
		key: "clean_water_tank",
		icon: "mdi:water"
	},
	{
		key: "dirty_water_tank",
		icon: "mdi:water-opacity"
	},
	{
		key: "cleaning_solution",
		icon: "mdi:bottle-tonic-outline"
	}
];
function Kr(e) {
	return e.replace(/(\d) /gu, "$1\xA0");
}
function qr(e, t) {
	e.value = String(t), e.dispatchEvent(new Event("input"));
}
function Jr(e, t, n) {
	return A(t) === void 0 ? D(e, t) : T(e, n ? "dock.on" : "dock.off");
}
function Yr(e) {
	if (!e) return;
	let t = e.trim();
	return /^(#[0-9a-f]{3,8}|[a-z]{3,20})$/iu.test(t) ? t : void 0;
}
function Xr(e) {
	return typeof e == "string" ? {
		entity: e,
		on_is: "unknown"
	} : e;
}
var Zr = class extends w {
	constructor(...e) {
		super(...e), this._entityIds = [], this._confirmationArmed = !1, this._commandBusy = !1, this._mapOpen = !1, this._programsOpen = !1, this._confirmationSequence = 0, this._nextProgramToken = 0, this._configRevision = 0, this._serviceRequestToken = 0, this._togglePrograms = async () => {
			this._programsOpen = !this._programsOpen, this._programsOpen && (await this.updateComplete, this.renderRoot.querySelector("#vc-programs button:not(:disabled)")?.focus());
		}, this._closeConfirmation = () => {
			let e = this._dialogReturnFocus;
			this._clearConfirmationArmTimer(), this._confirmationSequence += 1, this._confirmationArmed = !1, this._confirmation = void 0, this._dialogReturnFocus = void 0, this.updateComplete.then(() => {
				if (this.isConnected) {
					if (e?.isConnected && !(e instanceof HTMLButtonElement && e.disabled)) {
						e.focus();
						return;
					}
					(this.renderRoot.querySelector(".notice[tabindex]") ?? this.renderRoot.querySelector(".header h2"))?.focus();
				}
			});
		}, this._onBackdropClick = (e) => {
			e.target === e.currentTarget && this._closeConfirmation();
		}, this._onDialogKeydown = (e) => {
			if (e.key === "Escape") {
				e.preventDefault(), this._closeConfirmation();
				return;
			}
			if (e.key !== "Tab") return;
			let t = Array.from(this.renderRoot.querySelectorAll(".dialog button:not(:disabled)"));
			if (t.length === 0) {
				e.preventDefault(), this.renderRoot.querySelector(".dialog")?.focus();
				return;
			}
			if (t.length === 1) {
				e.preventDefault(), t[0]?.focus();
				return;
			}
			let n = t.indexOf(this.shadowRoot?.activeElement), r = e.shiftKey ? n <= 0 ? t.length - 1 : n - 1 : n >= t.length - 1 ? 0 : n + 1;
			e.preventDefault(), t[r]?.focus();
		}, this._confirmCurrent = () => {
			let e = this._confirmation;
			if (!(!e || !this._confirmationArmed)) {
				if (this._confirmationArmed = !1, this._clearConfirmationArmTimer(), e.kind === "program") {
					this._performProgram(e);
					return;
				}
				this._closeConfirmation(), this._executeService(e.domain, e.service, e.entityId);
			}
		};
	}
	static {
		this.styles = Lr;
	}
	static {
		this.properties = {
			hass: { attribute: !1 },
			_confirmation: { state: !0 },
			_confirmationArmed: { state: !0 },
			_pendingProgram: { state: !0 },
			_programTransport: { state: !0 },
			_commandBusy: { state: !0 },
			_notice: { state: !0 },
			_confirmedProgramKind: { state: !0 },
			_mapOpen: { state: !0 },
			_failedPicture: { state: !0 },
			_programsOpen: { state: !0 }
		};
	}
	static getConfigElement() {
		return document.createElement("vacuum-control-card-editor");
	}
	static getStubConfig(e) {
		return {
			type: "custom:vacuum-control-card",
			entity: Object.keys(e?.states ?? {}).find((e) => e.startsWith("vacuum.")) ?? "vacuum.my_robot"
		};
	}
	setConfig(e) {
		let t = _r(e);
		this._configRevision += 1, this._clearPendingTimer(), this._pendingProgram = void 0, this._confirmedProgramKind = void 0, this._acknowledgedProgramToken = void 0, this._clearNotice(), this._mapOpen = !1, this._failedPicture = void 0, this._programsOpen = !1, this._confirmation && this._closeConfirmation(), this._config = t, this._entityIds = Rt(t), this.requestUpdate();
	}
	getCardSize() {
		return this._config ? Math.max(1, Math.ceil(Fr(this._config) / 50)) : 3;
	}
	getGridOptions() {
		return this._config ? Ir(this._config) : {
			rows: 2,
			columns: 6,
			min_rows: 2,
			min_columns: 6
		};
	}
	disconnectedCallback() {
		super.disconnectedCallback(), this._clearPendingTimer(), this._clearConfirmationArmTimer(), this._clearNotice(), this._confirmationSequence += 1, this._serviceRequestToken += 1, this._confirmation = void 0, this._confirmationArmed = !1, this._pendingProgram = void 0, this._programTransport = void 0, this._commandBusy = !1, this._confirmedProgramKind = void 0, this._acknowledgedProgramToken = void 0, this._dialogReturnFocus = void 0, this._mapOpen = !1, this._failedPicture = void 0, this._programsOpen = !1;
	}
	shouldUpdate(e) {
		if (e.size !== 1 || !e.has("hass")) return !0;
		let t = e.get("hass");
		return !t || !this.hass || !this._config || zt(t, this.hass, this._entityIds, this._config.entity);
	}
	updated(e) {
		if (super.updated(e), this._setBackgroundInert(!!this._confirmation), e.has("_confirmation") && this._confirmation && queueMicrotask(() => {
			this.renderRoot.querySelector("[data-dialog-cancel]")?.focus();
		}), !this.hass || !this._config) return;
		let t = Lt(this.hass, this._config, this._confirmedProgramKind), n = this._pendingProgram ?? this._programTransport;
		if (n && n.configRevision === this._configRevision && this._acknowledgedProgramToken !== n.token && t.activity === "cleaning") {
			let e = n;
			this._clearPendingTimer(), this._pendingProgram?.token === e.token && (this._pendingProgram = void 0), this._acknowledgedProgramToken = e.token, this._confirmedProgramKind = e.kind, this._showNotice("success", T(this.hass, "program.started", { name: e.name }));
		}
		if (this._confirmedProgramKind && !t.sessionActive && !$.includes(t.activity) && (this._confirmedProgramKind = void 0), e.has("hass") && this._confirmation?.kind === "program") {
			let e = this._confirmation, n = this._programPreflight(e.program, t);
			(e.openedActivity !== t.activity || !this._samePreflightIssues(e.issues, n)) && this._openConfirmation({
				...e,
				openedActivity: t.activity,
				issues: n
			}, this._dialogReturnFocus);
		}
	}
	render() {
		if (!this.hass || !this._config) return x;
		let e = Lt(this.hass, this._config, this._confirmedProgramKind), t = this._config.view, n = Pr(this._config), r = n ? [] : this._sectionGroups(e), i = r.length === 2 && !r[0].rows && r[1].rows ? 2 : 1;
		return y`
      <ha-card data-appearance=${this._config.appearance}>
        <div
          class="shell"
          data-view=${t}
          data-density=${this._config.density}
          data-appearance=${this._config.appearance}
          data-activity=${t === "dock" ? this._dockActivity(e) : e.activity}
          data-columns=${i}
          data-single-row=${String(n)}
          data-animation-intensity=${this._config.animations.intensity}
          data-reduced-motion=${this._config.animations.respect_reduced_motion ? "respect" : "ignore"}
        >
          ${this._renderHeader(e, n)}
          ${this._config.configurationWarnings.map((e) => y`<div class="notice" data-kind="warning" role="status">
              ${T(this.hass, `config.warning.${e.code}`, { value: e.value })}
            </div>`)}
          ${this._notice ? y`<div
                class="notice feedback"
                data-kind=${this._notice.kind}
                role="status"
                aria-live="polite"
                tabindex="-1"
              >
                ${this._notice.text}
              </div>` : x}
          ${n ? x : this._renderCriticalAlerts(e)}
          ${r.map((e) => y`<div class=${e.rows ? "rows" : "main"}>${e.content}</div>`)}
          ${this._renderConfirmation()}
        </div>
      </ha-card>
    `;
	}
	_sectionGroups(e) {
		if (!this._config) return [];
		let t = this._visibleSections(this._config.view), n = this._config.sections.order.filter((e) => t.has(e));
		if (this._config.view === "dock" && n.includes("dock") && n.unshift("dock-tanks"), this._config.alerts.enabled && !n.includes("alerts")) {
			let e = n.indexOf("programs");
			n.splice(e >= 0 ? e + 1 : 0, 0, "alerts");
		}
		let r = [];
		for (let t of n) {
			let n = this._renderSection(t, e);
			if (n === x) continue;
			let i = Hr.has(t), a = r.at(-1);
			a?.rows === i ? a.content.push(n) : r.push({
				rows: i,
				content: [n]
			});
		}
		return r;
	}
	_visibleSections(e) {
		let t = e === "dock" ? /* @__PURE__ */ new Set([
			"alerts",
			"dock",
			"maintenance",
			"diagnostics"
		]) : e === "robot" ? /* @__PURE__ */ new Set([
			"activity",
			"controls",
			"programs",
			"alerts",
			"details",
			"maintenance",
			"map",
			"diagnostics"
		]) : new Set(this._config?.sections.order ?? []);
		return this._config?.alerts.enabled || t.delete("alerts"), t;
	}
	_renderHeader(e, t) {
		if (!this.hass || !this._config) return x;
		let n = this._config.view === "dock", r = e.primary ? E(this.hass, e.primary) : void 0, i = this._config.name ?? (n ? r ? T(this.hass, "card.dock_name", { name: r }) : T(this.hass, "card.default_dock_name") : r ?? T(this.hass, "card.default_name")), a = this._compactErrorReason(e), o = a ?? (t ? this._singleRowStatus(e) : n ? this._dockStatus(e).text : this._robotHeaderStatus(e)), s = t ? this._singleRowAlert(e) : void 0, c = a ? this._robotHeaderStatus(e) : o, l = !n && !t && this._config.overview.items.includes("battery"), u = t && this._showProgress(e), d = n && e.dockActivities.includes("mop_drying"), f = n ? this._dockHeaderEntity(e) : e.primary && this._headerEntity(e), ee = n ? this._dockStatus(e).tone : "neutral", te = n ? d : ["cleaning", "returning"].includes(e.activity), p = y`
      <ha-icon icon=${this._markIcon(e, n, d)} aria-hidden="true"></ha-icon>
      <span class="mark-trail" aria-hidden="true"></span>
      ${s ? y`<ha-icon
            class="mark-badge"
            icon=${Wr(s.severity)}
            data-tone=${s.severity}
            aria-hidden="true"
          ></ha-icon>` : x}
    `;
		return y`
      <header class="header">
        <div class="title-row">
          ${f ? y`<button
                class="robot-mark"
                data-kind=${n ? "dock" : "robot"}
                data-task=${e.taskKind}
                data-active=${String(te && this._animationsEnabled())}
                data-tone=${ee}
                title=${c}
                aria-label=${`${i}: ${T(this.hass, "action.more_info")}`}
                @click=${() => k(this, f)}
              >${p}</button>` : y`<div
                class="robot-mark"
                data-kind=${n ? "dock" : "robot"}
                data-task=${e.taskKind}
                data-active=${String(te && this._animationsEnabled())}
                data-tone=${ee}
                aria-hidden="true"
              >${p}</div>`}
          <div class="title-copy">
            <h2 tabindex="-1">${i}</h2>
            <div class="status-line" title=${c}>${o}</div>
          </div>
        </div>
        ${t ? y`<div class="controls">${this._renderSingleRowControl(e)}</div>` : y`<div class="header-trailing">
              ${l && e.battery !== void 0 ? y`<div
                    class="battery"
                    data-charging=${String(e.charging)}
                    data-animated=${String(e.charging && this._animationsEnabled())}
                    data-low=${String(e.battery < 20)}
                    role="img"
                    title=${T(this.hass, "metric.battery")}
                    aria-label=${`${T(this.hass, "metric.battery")}: ${Math.round(e.battery)} %`}
                  >
                    <ha-icon
                      class="battery-icon"
                      icon=${this._batteryIcon(e.battery, e.charging)}
                      aria-hidden="true"
                    ></ha-icon>
                    <span class="battery-value">${Math.round(e.battery)} %</span>
                  </div>` : x}
              ${this._renderCompactStatusBadge(e)}
            </div>`}
        ${u ? y`<progress
              class="edge-progress"
              max="100"
              .value=${e.progress}
              aria-label=${T(this.hass, "metric.progress")}
            ></progress>` : x}
      </header>
    `;
	}
	_headerShowsAlert(e, t) {
		return this._config?.view === "dock" ? !1 : t.activity === "error" && e.key === "vacuum_error" || t.activity === "offline" && e.key === "robot_offline" || t.activity === "unavailable" && ["robot_unavailable", "robot_offline"].includes(e.key);
	}
	_singleRowAlert(e) {
		if (![
			"error",
			"unavailable",
			"offline"
		].includes(e.activity)) return this._visibleAlerts(e).find((e) => e.severity !== "info");
	}
	_compactErrorReason(e) {
		if (this._config?.density !== "compact" || this._config.view === "dock" || e.activity !== "error") return;
		let t = e.alerts.find((e) => e.key === "vacuum_error"), n = t && this._alertDetail(t);
		return n && !/^\d+$/u.test(n) ? n : void 0;
	}
	_headerEntity(e) {
		return (e.activity === "error" ? e.alerts.find((e) => e.key === "vacuum_error")?.entityId : void 0) ?? this._config.entity;
	}
	_animationsEnabled() {
		return !!(this._config?.animations.enabled && this._config.animations.intensity !== "none");
	}
	_showProgress(e) {
		return !!(e.sessionActive && e.progress !== void 0 && this._config?.overview.items.includes("progress"));
	}
	_markIcon(e, t, n) {
		return this._config?.icon ? this._config.icon : t ? n ? "mdi:fan" : "mdi:home-map-marker" : e.activity === "error" ? "mdi:robot-vacuum-alert" : ["unavailable", "offline"].includes(e.activity) ? "mdi:robot-vacuum-off" : "mdi:robot-vacuum";
	}
	_robotHeaderStatus(e) {
		if (!this.hass || !this._config) return "";
		switch (e.activity) {
			case "charging": return e.battery !== void 0 && e.battery >= 99.5 ? T(this.hass, "state.charged") : We(this.hass, e.activity);
			case "cleaning": return Ge(this.hass, e.taskKind);
			case "error": {
				let t = e.alerts.find((e) => e.key === "vacuum_error"), n = this._config.density !== "compact" && this._criticalAlerts(e).some((e) => e === t), r = t && !n ? this._alertDetail(t) : void 0;
				return r ? T(this.hass, "state.error_detail", { detail: r }) : We(this.hass, e.activity);
			}
			case "unknown": {
				let { status: t } = this._config.entities, n = [t ? this.hass.states[t] : void 0, e.primary].find(P);
				return n && this._config.error_handling.show_raw_unknown_states ? T(this.hass, "state.unknown_raw", { state: n.state }) : We(this.hass, e.activity);
			}
			default: return We(this.hass, e.activity);
		}
	}
	_singleRowStatus(e) {
		let t = this._robotHeaderStatus(e), n = this._singleRowAlert(e);
		if (n) return `${t} · ${this._alertSummary(n)}`;
		let r = this._config?.overview.items.includes("battery") && ![
			"error",
			"unavailable",
			"offline"
		].includes(e.activity), i = this._showProgress(e) ? e.progress : r ? e.battery : void 0, a = i === void 0 ? void 0 : `${Math.round(i)} %`;
		return a ? `${t} · ${a}` : t;
	}
	_batteryIcon(e, t) {
		return t ? "mdi:battery-charging" : e <= 10 ? "mdi:battery-alert-variant-outline" : e < 35 ? "mdi:battery-low" : e < 70 ? "mdi:battery-medium" : "mdi:battery-high";
	}
	_renderCompactStatusBadge(e) {
		if (!this.hass || !this._config || this._config.density !== "compact") return x;
		let t = this._visibleAlerts(e).filter((t) => !this._headerShowsAlert(t, e)), n = t[0];
		if (n) {
			let e = this._alertSummary(n), r = t.length > 1 ? T(this.hass, "compact.alert_count", { count: t.length }) : e;
			return n.entityId ? y`<button
            class="compact-status-badge"
            data-severity=${n.severity}
            title=${r}
            aria-label=${r}
            @click=${() => k(this, n.entityId)}
          ><ha-icon icon=${Wr(n.severity)} aria-hidden="true"></ha-icon>${t.length > 1 ? t.length : x}</button>` : y`<span
            class="compact-status-badge"
            data-severity=${n.severity}
            role=${n.severity === "critical" ? "alert" : "status"}
            title=${r}
            aria-label=${r}
          ><ha-icon icon=${Wr(n.severity)} aria-hidden="true"></ha-icon>${t.length > 1 ? t.length : x}</span>`;
		}
		return e.dockActivities.some((e) => ![
			"idle",
			"error",
			"maintenance_required",
			"unknown"
		].includes(e)) && !this._config.sections.order.includes("dock") ? y`<span
          class="compact-status-badge"
          data-severity="info"
          role="status"
          title=${T(this.hass, "compact.dock_active")}
          aria-label=${T(this.hass, "compact.dock_active")}
        ><ha-icon
          icon=${e.dockActivities.includes("mop_drying") ? "mdi:fan" : "mdi:home-map-marker"}
          aria-hidden="true"
        ></ha-icon></span>` : x;
	}
	_dockStatus(e, { showWarnings: t = !0, showActivity: n = !0 } = {}) {
		let r = this._config?.view === "dock", i = t ? this._directDockAlert(e) : void 0;
		if (i) return {
			icon: Wr(i.severity),
			text: i.severity === "critical" && !(r && this._config?.density === "compact") ? this._alertLabel(i.key, i.label) : this._alertSummary(i),
			tone: i.severity
		};
		let a = this._dockTiles(), o = t && this._config?.alerts.enabled ? a.find((e) => e.tone === "warning") : void 0;
		if (o) return {
			icon: "mdi:alert",
			text: `${o.label}: ${o.value}`,
			tone: "warning"
		};
		if (n && e.dockActivities.includes("mop_drying")) return {
			icon: "mdi:fan",
			text: [T(this.hass, "dock.drying"), this._dryingRemaining()].filter(Boolean).join(" · "),
			tone: "active"
		};
		let s = this._dockEntityIds().map((e) => this.hass?.states[e]?.state.toLowerCase());
		if (!s.some((e) => e && !["unknown", "unavailable"].includes(e))) {
			let e = s.includes("unknown");
			return {
				icon: "mdi:help-circle-outline",
				text: T(this.hass, e ? "dock.unknown" : r ? "dock.unavailable" : "common.unavailable"),
				tone: "neutral"
			};
		}
		let c = !r && this._config?.density !== "compact" && a.length > 0 && a.every((e) => e.tone === "ok");
		return {
			icon: "mdi:home-map-marker",
			text: T(this.hass, r ? "dock.ready" : c ? "dock.status_tanks_ok" : "dock.status_ready"),
			tone: "ok"
		};
	}
	_dockActivity(e) {
		return this._dockStatus(e).tone === "critical" ? "error" : "docked";
	}
	_dockHeaderEntity(e) {
		let { error: t, mop_drying: n } = this._config.dock.entities, r = this._directDockAlert(e)?.entityId ?? (e.dockActivities.includes("mop_drying") ? n : t ?? n);
		return r && this.hass?.states[r] ? r : void 0;
	}
	_renderSection(e, t) {
		switch (e) {
			case "activity": return this._renderActivity(t);
			case "controls": return this._renderControls(t);
			case "programs": return this._renderPrograms(t);
			case "alerts": return this._renderAlerts(t);
			case "dock-tanks": return this._renderDockTanks();
			case "dock": return this._renderDock(t);
			case "details": return this._renderDetails(t);
			case "maintenance": return this._renderMaintenance(t);
			case "map": return this._renderMap(t);
			case "diagnostics": return this._renderDiagnostics();
			default: return x;
		}
	}
	_renderActivity(e) {
		if (!this.hass || !this._config) return x;
		let t = this._config.overview.items.map((t) => this._renderOverviewMetric(t, e)).filter((e) => e !== x), n = this._showProgress(e), r = this._liveMapPicture(e);
		if (!n && t.length === 0 && !r) return x;
		let i = T(this.hass, e.sessionActive ? "section.activity" : "section.last_cleaning"), a = n ? y`<div class="progress-row">
          <progress
            max="100"
            .value=${e.progress}
            aria-label=${T(this.hass, "metric.progress")}
          ></progress>
          <span class="progress-value">${Math.round(e.progress)} %</span>
        </div>` : x;
		return y`
      <section
        class="activity"
        data-section="activity"
        data-session-active=${String(e.sessionActive)}
        aria-label=${i}
      >
        ${r ? y`<button
              class="map-live"
              aria-label=${`${T(this.hass, "section.map")}: ${T(this.hass, "action.more_info")}`}
              @click=${() => k(this, this._config.entities.map)}
            >${this._mapImage(r, "")}</button>` : x}
        ${a}
        ${t.length > 0 ? y`<div class="metrics">
              ${e.sessionActive || this._config.density === "compact" ? x : y`<span class="metrics-title">
                    <ha-icon class="row-icon" icon="mdi:history" aria-hidden="true"></ha-icon>
                    <span>${i}</span>
                  </span>`}
              <div class="metric-list">${t}</div>
            </div>` : x}
      </section>
    `;
	}
	_renderOverviewMetric(e, t) {
		if (!this.hass || e !== "area" && e !== "duration") return x;
		let n = t[e];
		if (!n) return x;
		let r = T(this.hass, `metric.${e}`), i = D(this.hass, n);
		return y`<button
      class="metric metric-button"
      aria-label=${`${r}: ${i}. ${T(this.hass, "action.more_info")}`}
      @click=${() => k(this, n.entity_id)}
    >
      <span class="metric-value">${i}</span>
      <span class="metric-label">${r}</span>
    </button>`;
	}
	_supportsControl(e, t, n) {
		return t === !0 || t === "auto" && qe(e.primary, n);
	}
	_controlsDisabled(e) {
		return this._commandBusy || this._programBusy() || e.activity === "unavailable";
	}
	_renderControls(e) {
		if (!this.hass || !this._config || !e.primary) return x;
		let t = this._config.controls, n = this._controlsDisabled(e), r = this._config.sections.order.includes("programs") && this._visibleSections(this._config.view).has("programs"), i = this._config.programs.items.some((e) => !e.hidden) && !r && this._config.density !== "compact" && [
			"idle",
			"docked",
			"charging"
		].includes(e.activity), a = i && this._programsOpen, o = i ? y`<button
          class="primary"
          title=${T(this.hass, a ? "action.programs_close" : "action.programs")}
          aria-expanded=${String(a)}
          ?disabled=${n}
          @click=${this._togglePrograms}
        >
          ${this._controlContent(a ? "mdi:close" : "mdi:playlist-play", T(this.hass, a ? "action.programs_close" : "action.programs"))}
        </button>` : this._renderMainControl(e), s = [...$, "unknown"].includes(e.activity) && this._supportsControl(e, t.stop, Ke.STOP), c = ![
			"docked",
			"charging",
			"returning"
		].includes(e.activity) && this._supportsControl(e, t.return_home, Ke.RETURN_HOME), l = this._supportsControl(e, t.locate, Ke.LOCATE);
		return o === x && !s && !c && !l ? x : y`
      <section
        class="section"
        data-section="controls"
        aria-label=${T(this.hass, "section.controls")}
      >
        <div class="controls">
          ${o === x ? x : y`<div class="control-main">${o}</div>`}
          ${s ? this._renderSecondaryControl("mdi:stop", "action.stop", n, (t) => this._requestStop(e, t)) : x}
          ${c ? this._renderSecondaryControl("mdi:home-map-marker", "action.return", n, (t) => this._requestReturn(e, t)) : x}
          ${l ? this._renderSecondaryControl("mdi:crosshairs-gps", "action.locate", n, () => void this._executeVacuum("locate")) : x}
        </div>
      </section>
      ${a ? this._renderPrograms(e) : x}
    `;
	}
	_renderMainControl(e) {
		if (!this.hass || !this._config) return x;
		let t = this._config.controls.start_pause, n = e.activity === "cleaning" && this._supportsControl(e, t, Ke.PAUSE);
		if (!n && !this._supportsControl(e, t, Ke.START)) return x;
		let r = T(this.hass, n ? "action.pause" : e.activity === "paused" ? "action.resume" : "action.start");
		return y`<button
      class="primary"
      title=${r}
      ?disabled=${this._controlsDisabled(e)}
      @click=${() => this._executeVacuum(n ? "pause" : "start")}
    >${this._controlContent(n ? "mdi:pause" : "mdi:play", r)}</button>`;
	}
	_renderSecondaryControl(e, t, n, r) {
		let i = T(this.hass, t);
		return y`<button
      class="secondary"
      title=${i}
      ?disabled=${n}
      @click=${(e) => r(e.currentTarget)}
    >${this._controlContent(e, i)}</button>`;
	}
	_renderSingleRowControl(e) {
		return !this._config || !e.primary || !this._config.sections.order.includes("controls") ? x : this._renderMainControl(e);
	}
	_controlContent(e, t) {
		return y`<ha-icon class="control-icon" icon=${e} aria-hidden="true"></ha-icon><span class="control-text">${t}</span>`;
	}
	_requestStop(e, t) {
		if (!(!this.hass || !this._config)) {
			if ($.includes(e.activity) && this._config.controls.confirm_stop_while_active) {
				this._openConfirmation({
					kind: "service",
					title: T(this.hass, "confirm.stop_title"),
					text: T(this.hass, "confirm.stop_text"),
					confirmText: T(this.hass, "action.stop"),
					domain: "vacuum",
					service: "stop",
					entityId: this._config.entity
				}, t);
				return;
			}
			this._executeVacuum("stop");
		}
	}
	_requestReturn(e, t) {
		if (!(!this.hass || !this._config)) {
			if ($.includes(e.activity) && this._config.controls.confirm_return_while_active) {
				this._openConfirmation({
					kind: "service",
					title: T(this.hass, "confirm.return_title"),
					text: T(this.hass, "confirm.return_text"),
					confirmText: T(this.hass, "action.return"),
					domain: "vacuum",
					service: "return_to_base",
					entityId: this._config.entity
				}, t);
				return;
			}
			this._executeVacuum("return_to_base");
		}
	}
	async _executeVacuum(e) {
		!this.hass || !this._config || this._commandBusy || await this._executeService("vacuum", e, this._config.entity);
	}
	async _executeService(e, t, n) {
		if (!this.hass || this._writeBusy()) return;
		let r = this.hass, i = ++this._serviceRequestToken;
		this._commandBusy = !0;
		try {
			if (await r.callService(e, t, {}, { entity_id: n }), i !== this._serviceRequestToken) return;
			this._showNotice("info", T(r, "command.sent"));
		} catch {
			if (i !== this._serviceRequestToken) return;
			this._showNotice("error", T(r, "command.failed"));
		} finally {
			i === this._serviceRequestToken && (this._commandBusy = !1);
		}
	}
	_renderPrograms(e) {
		if (!this.hass || !this._config) return x;
		let t = this._config.programs.items.filter((e) => !e.hidden);
		return t.length === 0 || this._config.density !== "compact" && [
			...$,
			"error",
			"unavailable",
			"offline"
		].includes(e.activity) ? x : y`
      <section class="section" data-section="programs" id="vc-programs" aria-labelledby="vc-programs-title">
        <div class="section-heading"><h3 id="vc-programs-title">${T(this.hass, "section.programs")}</h3></div>
        <div class="program-grid">
          ${t.map((e, t) => {
			let n = this._programName(e, t), r = e.entity ? this.hass?.states[e.entity] : void 0, i = !!(e.entity && (!r || r.state === "unavailable")), a = Yr(e.color), o = `vc-program-status-${t}`;
			return y`<button
              class="program"
              style=${a ? `--program-color:${a}` : ""}
              ?disabled=${this._writeBusy()}
              aria-disabled=${i ? "true" : "false"}
              aria-describedby=${i ? o : x}
              aria-label=${n}
              title=${i ? T(this.hass, "program.unavailable") : n}
              @click=${(n) => this._openProgram(e, t, n.currentTarget)}
            >
              <span class="program-icon" aria-hidden="true">
                <ha-icon icon=${e.icon ?? Ur(e.kind)}></ha-icon>
              </span>
              <span class="program-copy">
                <span class="program-name">${n}</span>
                ${e.description ? y`<span class="program-description">${e.description}</span>` : x}
                ${i ? y`<span class="program-status" id=${o}>
                      ${T(this.hass, "program.unavailable")}
                    </span>` : x}
              </span>
            </button>`;
		})}
        </div>
      </section>
    `;
	}
	_programName(e, t) {
		if (e.name) return e.name;
		let n = e.entity && this.hass ? this.hass.states[e.entity] : void 0;
		return n && this.hass ? E(this.hass, n) : `${T(this.hass, "section.programs")} ${t + 1}`;
	}
	_openProgram(e, t, n) {
		if (!this.hass || !this._config || this._writeBusy()) return;
		let r = Lt(this.hass, this._config, this._confirmedProgramKind);
		this._openConfirmation({
			kind: "program",
			program: e,
			index: t,
			openedActivity: r.activity,
			issues: this._programPreflight(e, r)
		}, n);
	}
	_programPreflight(e, t) {
		if (!this.hass || !this._config) return [];
		let n = [];
		if ([
			"cleaning",
			"paused",
			"returning",
			"error",
			"unavailable",
			"offline",
			"unknown"
		].includes(t.activity) && n.push({
			severity: "block",
			label: T(this.hass, "program.busy")
		}), e.entity) {
			let t = this.hass.states[e.entity];
			(!t || t.state.toLowerCase() === "unavailable") && n.push({
				severity: "block",
				label: T(this.hass, "program.unavailable")
			});
		}
		for (let t of e.requires ?? []) {
			let e = t.severity ?? "warn";
			if (e === "ignore") continue;
			let r = this._config.entities[t.condition], i = r ? this.hass.states[r] : void 0;
			if (!this._requirementMatches(i, t.expected)) {
				let r = t.message ?? T(this.hass, "program.requirement_failed", { name: i ? E(this.hass, i) : String(t.condition) });
				n.push({
					severity: e,
					label: r
				});
			}
		}
		return n;
	}
	_requirementMatches(e, t) {
		return !e || ["unknown", "unavailable"].includes(e.state.toLowerCase()) ? !1 : typeof t == "boolean" ? A(e) === t : typeof t == "number" ? Number(e.state) === t : e.state.toLowerCase() === t.toLowerCase();
	}
	_samePreflightIssues(e, t) {
		return e.length === t.length && e.every((e, n) => e.severity === t[n]?.severity && e.label === t[n]?.label);
	}
	async _performProgram(e) {
		if (!this.hass || !this._config || this._writeBusy()) return;
		let t = this.hass, n = this._config, r = Lt(t, n, this._confirmedProgramKind), i = this._programPreflight(e.program, r);
		if (!this._samePreflightIssues(e.issues, i)) {
			this._openConfirmation({
				...e,
				openedActivity: r.activity,
				issues: i
			}, this._dialogReturnFocus);
			return;
		}
		if (i.some((e) => e.severity === "block")) {
			this._openConfirmation({
				...e,
				issues: i
			}, this._dialogReturnFocus);
			return;
		}
		let a = e.program, o = this._programName(a, e.index), s = a.entity ?? `${e.index}:${o}`, c = {
			token: ++this._nextProgramToken,
			configRevision: this._configRevision,
			key: s,
			name: o,
			kind: a.kind ?? "unknown"
		};
		this._closeConfirmation(), this._programsOpen = !1, this._programTransport = c, this._pendingProgram = c, this._showNotice("info", T(t, "program.sent", { name: o }), null), this._startPendingTimer(c.token);
		try {
			if (a.entity) await t.callService("button", "press", {}, { entity_id: a.entity });
			else if (a.action) {
				let e = { ...a.action };
				delete e.confirmation, Qe(this, e, n.entity);
			}
		} catch {
			if (this._programTransport?.token !== c.token || (this._programTransport = void 0, c.configRevision !== this._configRevision) || this._acknowledgedProgramToken === c.token) return;
			this._pendingProgram?.token === c.token && (this._clearPendingTimer(), this._pendingProgram = void 0), this._showNotice("error", T(t, "program.failed", { name: o }));
			return;
		}
		this._programTransport?.token === c.token && (this._programTransport = void 0);
	}
	_startPendingTimer(e) {
		if (!this._config || !this._pendingProgram) return;
		this._clearPendingTimer();
		let t = Qn(this._config.programs.acknowledgement_timeout);
		this._pendingTimer = window.setTimeout(() => {
			if (this._pendingProgram?.token !== e) return;
			let t = this._pendingProgram;
			this._pendingProgram = void 0, this._showNotice("info", T(this.hass, "program.unconfirmed", { name: t.name }), Br), this._pendingTimer = void 0;
		}, t);
	}
	_clearPendingTimer() {
		this._pendingTimer !== void 0 && (window.clearTimeout(this._pendingTimer), this._pendingTimer = void 0);
	}
	_showNotice(e, t, n = e === "error" ? Br : zr) {
		this._clearNotice(), this._notice = {
			kind: e,
			text: t
		}, n !== null && (this._noticeTimer = window.setTimeout(() => {
			let e = this.shadowRoot?.activeElement?.classList.contains("feedback");
			this._clearNotice(), e && this.renderRoot.querySelector(".header h2")?.focus();
		}, n));
	}
	_clearNotice() {
		window.clearTimeout(this._noticeTimer), this._noticeTimer = void 0, this._notice = void 0;
	}
	_programBusy() {
		return !!(this._pendingProgram || this._programTransport);
	}
	_writeBusy() {
		return this._commandBusy || this._programBusy();
	}
	_renderCriticalAlerts(e) {
		if (!this.hass || !this._config || this._config.density === "compact") return x;
		let t = this._criticalAlerts(e);
		return t.length === 0 ? x : y`
      <section
        class="critical-alerts"
        data-section="alerts"
        aria-label=${T(this.hass, "section.alerts")}
      >${t.map((e) => this._renderCriticalAlert(e))}</section>
    `;
	}
	_criticalAlerts(e) {
		return this._listedAlerts(e).filter((e) => e.severity === "critical" && !e.key.startsWith("maintenance:"));
	}
	_renderAlerts(e) {
		if (!this.hass || !this._config || this._config.density === "compact") return x;
		let t = this._listedAlerts(e), n = t.filter((e) => e.key.startsWith("maintenance:")), r = t.filter((e) => e.severity !== "critical" && !n.includes(e));
		return n.length === 0 && r.length === 0 ? x : y`
      <section data-section="alerts" aria-label=${T(this.hass, "section.alerts")}>
        ${r.map((e) => this._renderAlertRow(e, Wr(e.severity), this._alertTexts(e)))}
        ${n.length > 0 ? this._renderAlertRow(this._mostUrgent(n), "mdi:wrench-clock", this._maintenanceSummary(n), "maintenance-alert") : x}
      </section>
    `;
	}
	_listedAlerts(e) {
		let t = this._dockRowAlert(e), n = this._config?.view === "dock" && this._visibleSections("dock").has("dock") ? this._dockTiles().map((e) => e.entityId) : [];
		return this._visibleAlerts(e).filter((e) => !this._shownByMaintenance(e) && (e.severity === "critical" || e !== t && !n.includes(e.entityId ?? "")));
	}
	_alertTexts(e) {
		let t = this._alertLabel(e.key, e.label), n = this._alertDetail(e);
		return n !== void 0 && !/^\d+$/u.test(n) ? {
			title: n,
			detail: t
		} : {
			title: t,
			detail: n
		};
	}
	_renderCriticalAlert(e) {
		if (!this.hass) return x;
		let { title: t, detail: n } = this._alertTexts(e), r = e.entityId ? this.hass.states[e.entityId] : void 0, i = Ye(this.hass, r?.last_changed), a = i && T(this.hass, "alert.since", { time: i }), o = y`
      <ha-icon class="alert-icon" icon=${Wr(e.severity)} aria-hidden="true"></ha-icon>
      <span class="alert-copy">
        <span class="alert-title">${t}</span>
        ${n || a ? y`<span class="alert-detail">${[n, a].filter(Boolean).join(" · ")}</span>` : x}
      </span>
    `;
		return y`<div class="alert" data-severity=${e.severity} role="alert">
      ${e.entityId ? y`<button
            class="alert-box"
            title=${T(this.hass, "action.more_info")}
            @click=${() => k(this, e.entityId)}
          >${o}${this._chevron()}</button>` : y`<div class="alert-box">${o}</div>`}
    </div>`;
	}
	_renderAlertRow(e, t, { title: n, detail: r }, i = "") {
		let a = this._rowContent(t, n, r, e.severity);
		return y`<div
      class=${`alert ${i}`.trim()}
      data-severity=${e.severity}
      role=${e.severity === "critical" ? "alert" : "status"}
    >
      ${e.entityId ? y`<button
            class="row"
            title=${T(this.hass, "action.more_info")}
            @click=${() => k(this, e.entityId)}
          >${a}${this._chevron()}</button>` : y`<div class="row">${a}</div>`}
    </div>`;
	}
	_rowContent(e, t, n, r = "neutral") {
		return y`<ha-icon
        class="row-icon"
        icon=${e}
        data-tone=${r}
        aria-hidden="true"
      ></ha-icon><span class="row-copy"><span class="row-title">${t}</span>${n ? y`<span class="separator">\u00a0· </span><span class="detail-text">${n}</span>` : x}</span>`;
	}
	_chevron() {
		return y`<ha-icon class="row-chevron" icon="mdi:chevron-right" aria-hidden="true"></ha-icon>`;
	}
	_mostUrgent(e) {
		let t = {
			critical: 0,
			warning: 1,
			info: 2
		};
		return [...e].sort((e, n) => {
			let r = t[e.severity] - t[n.severity];
			if (r !== 0) return r;
			let i = (e) => B(e.entityId ? this.hass?.states[e.entityId] : void 0, this._config?.maintenance), a = i(e), o = i(n);
			return a !== void 0 && o !== void 0 ? a - o : 0;
		})[0];
	}
	_maintenanceSummary(e) {
		let t = this._mostUrgent(e), n = t.entityId ? this.hass?.states[t.entityId] : void 0, r = n ? Kr(this._remaining(n)) : t.rawState;
		return e.length === 1 ? {
			title: T(this.hass, Number(t.rawState) <= 0 ? "maintenance.is_overdue" : t.severity === "critical" ? "maintenance.due" : "maintenance.due_soon", { name: t.label }),
			detail: Number(t.rawState) <= 0 ? void 0 : r
		} : {
			title: T(this.hass, "maintenance.alert_summary", { count: e.length }),
			detail: r && T(this.hass, "maintenance.most_urgent", {
				name: t.label,
				value: r
			})
		};
	}
	_remaining(e) {
		let t = this._config?.maintenance, n = B(e, t);
		return n === void 0 ? D(this.hass, e) : n <= 0 ? T(this.hass, "maintenance.overdue") : T(this.hass, "dock.remaining", { value: z(e, t) ? Ze(this.hass, n) : Xe(this.hass, e) ?? D(this.hass, e) });
	}
	_maintenanceItems() {
		if (!this._config) return [];
		let { display: e, items: t } = this._config.maintenance;
		return e === "hidden" || !this._config.sections.order.includes("maintenance") || !this._visibleSections(this._config.view).has("maintenance") ? [] : this._config.view === "dock" ? t.filter((e) => e.kind?.startsWith("dock")) : t;
	}
	_shownByMaintenance(e) {
		return e.key.startsWith("maintenance:") && this._maintenanceItems().some((t) => t.entity === e.entityId);
	}
	_dockRowAlert(e) {
		if (!(!this._config || !this._config.alerts.enabled || this._config.view === "dock" || !this._config.dock.show_warnings_in_header || this._config.dock.display === "hidden" || !this._config.sections.order.includes("dock") || !this._visibleSections(this._config.view).has("dock") || this._dockEntityIds().length === 0)) return this._directDockAlert(e);
	}
	_visibleAlerts(e) {
		return this._config?.alerts.enabled ? this._config.view === "dock" ? this._dockAlerts(e) : e.alerts : [];
	}
	_alertLabel(e, t) {
		let n = T(this.hass, `alert.${e}`);
		return n === `alert.${e}` ? t : n;
	}
	_alertDetail(e) {
		if (!this.hass || !e.entityId || e.key !== "vacuum_error" && e.key !== "dock_error") return;
		let t = this.hass.states[e.entityId], n = M(t?.state);
		if (!(n === void 0 || Vr.has(n))) return D(this.hass, t);
	}
	_alertSummary(e) {
		if (e.key.startsWith("maintenance:")) {
			let { title: t, detail: n } = this._maintenanceSummary([e]);
			return [t, n].filter(Boolean).join(" · ");
		}
		let t = this._alertLabel(e.key, e.label), n = this._alertDetail(e);
		return n === void 0 ? t : `${t}: ${n}`;
	}
	_dockEntityIds() {
		return this._config ? Object.values(this._config.dock.entities).flatMap((e) => typeof e == "string" ? [e] : e?.entity ? [e.entity] : []) : [];
	}
	_dockAlerts(e) {
		if (!this._config) return [];
		let t = new Set(this._dockEntityIds()), n = new Set(this._config.maintenance.items.filter((e) => e.kind?.startsWith("dock")).map((e) => e.entity)), r = {
			critical: 0,
			warning: 1,
			info: 2
		};
		return e.alerts.filter((e) => e.key.startsWith("dock_") || !!(e.entityId && (t.has(e.entityId) || n.has(e.entityId)))).sort((e, t) => r[e.severity] - r[t.severity]);
	}
	_directDockAlert(e) {
		if (this._config?.alerts.enabled) return this._dockAlerts(e).find((e) => !e.key.startsWith("maintenance:"));
	}
	_dryingRemaining() {
		let e = this._config?.dock.entities.drying_remaining, t = e ? this.hass?.states[e] : void 0;
		if (!this.hass || !t || !P(t)) return;
		let n = Xe(this.hass, t) ?? D(this.hass, t);
		return Kr(Number.isFinite(Number(t.state)) ? T(this.hass, "dock.remaining", { value: n }) : n);
	}
	_renderDock(e) {
		if (!this.hass || !this._config) return x;
		let t = this._config.dock, n = this._config.view === "dock";
		if (this._dockEntityIds().length === 0 || t.display === "hidden" && !n) return x;
		if (n) {
			let t = this._dockRows(e, !0);
			return t.length === 0 ? x : y`
        <section data-section="dock" aria-label=${T(this.hass, "section.dock")}>${t}</section>
      `;
		}
		let r = e.dockActivities.some((e) => ![
			"idle",
			"error",
			"maintenance_required"
		].includes(e)), i = this._config.alerts.enabled && this._dockAlerts(e).length > 0, a = t.display === "expanded" || t.auto_expand_on_activity && r || t.auto_expand_on_warning && i, o = this._dockStatus(e, {
			showWarnings: t.show_warnings_in_header,
			showActivity: t.show_activity_in_header
		}), s = this._renderDockTanks(), c = this._dockRows(e, o.tone === "active"), l = y`
      <span class="dock-mark" data-tone=${o.tone} aria-hidden="true">
        <ha-icon
          class="row-icon"
          icon=${o.icon}
          data-active=${String(o.tone === "active" && this._animationsEnabled())}
        ></ha-icon>
      </span>
      <span class="row-copy">
        <span class="row-title">${T(this.hass, "section.dock")}</span>
        <span class="detail-text">${o.text}</span>
      </span>`;
		return y`
      <section class="dock-panel" data-section="dock" aria-label=${T(this.hass, "section.dock")}>
        ${s === x && c.length === 0 ? y`<div class="row dock-strip">${l}</div>` : y`<details ?open=${a}>
              <summary class="row dock-strip">${l}${this._chevron()}</summary>
              <div class="dock-content">${s}${c}</div>
            </details>`}
      </section>
    `;
	}
	_renderDockTanks() {
		let e = this._dockTiles();
		return e.length === 0 ? x : y`<div class="dock-tanks" data-section="dock-tanks"><div class="dock-tank-grid" data-count=${e.length}>
      ${e.map((e) => y`<button
        class="dock-tank"
        data-tone=${e.tone}
        aria-label=${`${e.label}: ${e.value}. ${T(this.hass, "action.more_info")}`}
        @click=${() => k(this, e.entityId)}
      >
        <span class="dock-mark" data-tone=${e.tone}>
          <ha-icon class="row-icon" icon=${e.icon} aria-hidden="true"></ha-icon>
        </span>
        <span class="dock-tank-copy">
          <span class="dock-tank-label">${e.label}</span>
          <span class="dock-tank-value">${e.value}</span>
        </span>
      </button>`)}
    </div></div>`;
	}
	_dockRows(e, t) {
		if (!this.hass || !this._config) return [];
		let n = this._config.dock.entities, r = e.dockActivities.includes("mop_drying");
		return [
			this._renderDockError(n.error, e),
			r && t ? x : this._renderDockDrying(n.mop_drying, e),
			n.emptying_mode ? this._renderSelectSetting(n.emptying_mode, T(this.hass, "setting.emptying_mode"), !1, "mdi:trash-can-outline") : x,
			n.child_lock ? this._renderChildLock(n.child_lock) : x
		].filter((e) => e !== x);
	}
	_renderDockError(e, t) {
		let n = e ? this.hass?.states[e] : void 0;
		if (!this.hass || !n) return x;
		let r = t.alerts.some((e) => e.key === "dock_error");
		return (r ? this._config?.alerts.enabled : P(n)) ? x : this._entityRow(T(this.hass, "dock.error"), D(this.hass, n), n.entity_id, x, {
			icon: "mdi:alert-circle-outline",
			tone: r ? "critical" : "neutral"
		});
	}
	_renderDockDrying(e, t) {
		let n = e ? this.hass?.states[e] : void 0;
		if (!this.hass || !n) return x;
		let r = A(n), i = r === void 0 ? D(this.hass, n) : T(this.hass, r ? "dock.on" : "dock.off"), a = t.dockActivities.includes("mop_drying") ? this._dryingRemaining() : void 0;
		return this._entityRow(T(this.hass, "dock.mop_drying"), [i, a].filter(Boolean).join(" · "), n.entity_id, x, {
			icon: "mdi:fan",
			tone: r ? "active" : "neutral"
		});
	}
	_dockTiles() {
		return !this.hass || !this._config ? [] : Gr.flatMap(({ key: e, icon: t }) => {
			let n = Xr(this._config.dock.entities[e]), r = n && this.hass.states[n.entity];
			return !n || !r ? [] : [{
				entityId: n.entity,
				icon: t,
				label: n.name ?? T(this.hass, `dock.${e}`),
				...this._binaryStatus(n, r)
			}];
		});
	}
	_binaryStatus(e, t) {
		let n = A(t), r = D(this.hass, t);
		if (n === void 0) return {
			value: r,
			tone: "neutral"
		};
		let i = (e) => T(this.hass, e);
		switch (e.on_is) {
			case "ok": return n ? {
				value: i("binary.ok"),
				tone: "ok"
			} : {
				value: i("binary.check"),
				tone: "warning"
			};
			case "warning": return n ? {
				value: i("binary.check"),
				tone: "warning"
			} : {
				value: i("binary.ok"),
				tone: "ok"
			};
			case "active": return n ? {
				value: i("dock.on"),
				tone: "active"
			} : {
				value: i("dock.off"),
				tone: "neutral"
			};
			case "installed": return n ? {
				value: i("binary.installed"),
				tone: "ok"
			} : {
				value: i("binary.missing"),
				tone: "warning"
			};
			case "missing": return n ? {
				value: i("binary.missing"),
				tone: "warning"
			} : {
				value: i("binary.installed"),
				tone: "ok"
			};
			default: return {
				value: r,
				tone: t.attributes.device_class === "problem" ? n ? "warning" : "ok" : "neutral"
			};
		}
	}
	_renderChildLock(e) {
		if (!this.hass) return x;
		let t = this.hass.states[e];
		if (!t) return x;
		let n = A(t) === !0, r = T(this.hass, "setting.child_lock");
		return y`<div class="setting-row">
      <span class="row-label">${this._rowIcon("mdi:lock-outline")}<span>${r}</span></span>
      ${this._renderSwitch(n, t, () => this._requestSwitch(e, !n, n), r)}
    </div>`;
	}
	_renderSwitch(e, t, n, r) {
		return y`<button
      class="switch"
      role="switch"
      aria-checked=${String(e)}
      aria-label=${r}
      ?disabled=${this._writeBusy() || ["unknown", "unavailable"].includes(t.state.toLowerCase())}
      @click=${n}
    ><span>${this.hass ? Jr(this.hass, t, e) : ""}</span><span class="switch-track" aria-hidden="true"></span></button>`;
	}
	_requestSwitch(e, t, n) {
		if (!this.hass || this._writeBusy()) return;
		let r = t ? "turn_on" : "turn_off";
		if (n) {
			this._openSwitchConfirmation(e, t, E(this.hass, this.hass.states[e]) || e);
			return;
		}
		this._executeService("switch", r, e);
	}
	_openSwitchConfirmation(e, t, n) {
		this._openConfirmation({
			kind: "service",
			title: T(this.hass, "confirm.switch_title"),
			text: `${n}: ${T(this.hass, t ? "dock.on" : "dock.off")}`,
			confirmText: T(this.hass, t ? "action.switch_on" : "action.switch_off"),
			domain: "switch",
			service: t ? "turn_on" : "turn_off",
			entityId: e
		});
	}
	_renderDetails(e) {
		if (!this.hass || !this._config) return x;
		let t = this._config.entities;
		if (![
			t.last_start,
			t.last_end,
			t.vacuum_mode,
			t.mop_mode,
			t.mop_intensity,
			t.volume
		].some(Boolean)) return x;
		let n = $.includes(e.activity);
		return y`
      <section data-section="details">
        <details ?open=${this._config.density === "detailed"}>
          <summary class="row">
            ${this._rowContent("mdi:tune-variant", T(this.hass, "section.details"))}${this._chevron()}
          </summary>
          <div class="details-content">
            ${t.last_start ? this._configuredEntityRow(t.last_start, T(this.hass, "metric.last_start")) : x}
            ${t.last_end ? this._configuredEntityRow(t.last_end, T(this.hass, "metric.last_end")) : x}
            ${t.vacuum_mode ? this._renderSelectSetting(t.vacuum_mode, T(this.hass, "setting.vacuum_mode"), n) : x}
            ${t.mop_mode ? this._renderSelectSetting(t.mop_mode, T(this.hass, "setting.mop_mode"), n) : x}
            ${t.mop_intensity ? this._renderSelectSetting(t.mop_intensity, T(this.hass, "setting.mop_intensity"), n) : x}
            ${t.volume ? this._renderVolume(t.volume, n) : x}
          </div>
        </details>
      </section>
    `;
	}
	_configuredEntityRow(e, t) {
		if (!this.hass) return x;
		let n = this.hass.states[e];
		return n ? this._entityRow(t, D(this.hass, n), e) : x;
	}
	_entityRow(e, t, n, r = x, { icon: i, tone: a = "neutral" } = {}) {
		return y`<button
      class="entity-row"
      title=${T(this.hass, "action.more_info")}
      @click=${() => k(this, n)}
    >
      <span class="row-label">${i ? this._rowIcon(i, a) : x}<span>${e}</span></span>
      <span class="entity-value" data-tone=${a}>${t}${r}</span>
    </button>`;
	}
	_rowIcon(e, t = "neutral") {
		return y`<ha-icon class="row-icon" icon=${e} data-tone=${t} aria-hidden="true"></ha-icon>`;
	}
	_renderSelectSetting(e, t, n, r) {
		if (!this.hass) return x;
		let i = this.hass.states[e];
		if (!i) return x;
		let a = Array.isArray(i.attributes.options) ? i.attributes.options : [], o = a.includes(i.state);
		return y`<label class="setting-row">
      <span class="row-label">${r ? this._rowIcon(r) : x}<span>${t}</span></span>
      <span class="select"><select
        ?disabled=${n || this._writeBusy() || ["unknown", "unavailable"].includes(i.state)}
        @change=${(t) => {
			let n = t.currentTarget;
			this._setSelectOption(e, n.value, n);
		}}
      >
        ${o ? x : y`<option .value=${i.state} .selected=${_n(!0)} disabled>
              ${D(this.hass, i)}
            </option>`}
        ${a.map((e) => y`<option
          .value=${e}
          .selected=${_n(e === i.state)}
        >${D(this.hass, i, e)}</option>`)}
      </select><ha-icon icon="mdi:chevron-right" aria-hidden="true"></ha-icon></span>
    </label>`;
	}
	async _setSelectOption(e, t, n) {
		let r = this.hass?.states[e]?.state;
		if (!this.hass || this._writeBusy()) {
			n && r !== void 0 && (n.value = r);
			return;
		}
		let i = this.hass, a = ++this._serviceRequestToken;
		this._commandBusy = !0;
		try {
			await i.callService("select", "select_option", { option: t }, { entity_id: e });
		} catch {
			if (a !== this._serviceRequestToken) return;
			let t = i.states[e]?.state;
			n && t !== void 0 && (n.value = t), this._showNotice("error", T(i, "command.failed"));
		} finally {
			a === this._serviceRequestToken && (this._commandBusy = !1);
		}
	}
	_renderVolume(e, t) {
		if (!this.hass) return x;
		let n = this.hass.states[e];
		if (!n) return x;
		let r = Number(n.state), i = Number(n.attributes.min ?? 0), a = Number(n.attributes.max ?? 100), o = Number(n.attributes.step ?? 1);
		if (![
			r,
			i,
			a,
			o
		].every(Number.isFinite)) return x;
		let s = (e) => `${a > i ? Math.min(100, Math.max(0, (e - i) / (a - i) * 100)) : 0}%`;
		return y`<label class="setting-row">
      <span>${T(this.hass, "setting.volume")} · ${r}</span>
      <input
        type="range"
        .value=${_n(String(r))}
        style=${_n(`--value:${s(r)}`)}
        min=${String(i)}
        max=${String(a)}
        step=${String(o)}
        ?disabled=${t || this._writeBusy()}
        @input=${(e) => {
			let t = e.currentTarget;
			t.style.setProperty("--value", s(Number(t.value)));
		}}
        @change=${(t) => {
			let n = t.currentTarget;
			this._setNumberValue(e, Number(n.value), n);
		}}
      />
    </label>`;
	}
	async _setNumberValue(e, t, n) {
		let r = Number(this.hass?.states[e]?.state);
		if (!this.hass || this._writeBusy() || !Number.isFinite(t)) {
			n && Number.isFinite(r) && qr(n, r);
			return;
		}
		let i = this.hass, a = ++this._serviceRequestToken;
		this._commandBusy = !0;
		try {
			await i.callService("number", "set_value", { value: t }, { entity_id: e });
		} catch {
			if (a !== this._serviceRequestToken) return;
			let t = Number(i.states[e]?.state);
			n && Number.isFinite(t) && qr(n, t), this._showNotice("error", T(i, "command.failed"));
		} finally {
			a === this._serviceRequestToken && (this._commandBusy = !1);
		}
	}
	_renderMaintenance(e) {
		if (!this.hass || !this._config) return x;
		let t = this._maintenanceItems();
		if (t.length === 0) return x;
		let n = this._visibleAlerts(e).filter((e) => this._shownByMaintenance(e)), r = n.length > 0 ? this._maintenanceSummary(n) : void 0;
		return y`
      <section data-section="maintenance">
        <details ?open=${this._config.maintenance.display === "expanded"}>
          <summary class="row">
            ${this._rowContent("mdi:wrench-clock", r?.title ?? T(this.hass, "section.maintenance"), r ? r.detail : this._nextMaintenance(t), n.length > 0 ? this._mostUrgent(n).severity : "neutral")}${this._chevron()}
          </summary>
          <div class="details-content">
            ${t.map((e) => this._renderMaintenanceItem(e))}
          </div>
        </details>
      </section>
    `;
	}
	_nextMaintenance(e) {
		let t = e.flatMap((e) => {
			let t = this.hass?.states[e.entity], n = B(t, this._config?.maintenance);
			return t && n !== void 0 ? [{
				item: e,
				entity: t,
				value: n
			}] : [];
		}), n = new Set(t.map(({ entity: e }) => z(e, this._config?.maintenance) ? "h" : e.attributes.unit_of_measurement));
		if (t.length === 0 || n.size > 1) return;
		let r = t.reduce((e, t) => t.value < e.value ? t : e);
		return T(this.hass, "maintenance.next", {
			name: r.item.name ?? E(this.hass, r.entity),
			value: Kr(this._remaining(r.entity))
		});
	}
	_renderMaintenanceItem(e) {
		if (!this.hass || !this._config) return x;
		let t = this.hass.states[e.entity];
		if (!t) return x;
		let n = B(t, this._config.maintenance), { warning: r, critical: i } = Dt(e, this._config.maintenance), a = n === void 0 || n > r ? "neutral" : n <= i ? "critical" : "warning", o = `var(--vc-${a === "critical" ? "error" : a === "warning" ? "warning" : "success"})`, s = n !== void 0 && t.attributes.unit_of_measurement === "%" ? Math.min(100, Math.max(0, n)) : void 0;
		return this._entityRow(e.name ?? E(this.hass, t), this._remaining(t), e.entity, s === void 0 ? x : y`<span class="maintenance-bar" aria-hidden="true"><span style=${`--remaining:${s}%;--bar-color:${o}`}></span></span>`, { tone: a });
	}
	_mapPicture() {
		let e = this._config?.entities.map, t = e ? this.hass?.states[e] : void 0, n = this.hass && t ? $e(this.hass, t) : void 0;
		return n === this._failedPicture ? void 0 : n;
	}
	_liveMapPicture(e) {
		if (!this._config || this._config.density === "compact" || !$.includes(e.activity)) return;
		let t = this._visibleSections(this._config.view);
		return ["activity", "map"].every((e) => t.has(e) && this._config.sections.order.includes(e)) ? this._mapPicture() : void 0;
	}
	_mapImage(e, t) {
		return y`<img
      class="map-image"
      src=${e}
      loading="lazy"
      decoding="async"
      alt=${t}
      @error=${() => {
			this._failedPicture = e;
		}}
    />`;
	}
	_renderMap(e) {
		if (!this.hass || !this._config?.entities.map || this._liveMapPicture(e)) return x;
		let t = this.hass.states[this._config.entities.map], n = this._mapPicture();
		return !t || !n ? x : y`
      <section data-section="map">
        <details ?open=${this._mapOpen} @toggle=${this._handleMapToggle}>
          <summary class="row">
            ${this._rowContent("mdi:map-outline", T(this.hass, "section.map"))}${this._chevron()}
          </summary>
          ${this._mapOpen ? y`<div class="map-content">${this._mapImage(n, E(this.hass, t))}</div>` : x}
        </details>
      </section>
    `;
	}
	_handleMapToggle(e) {
		this._mapOpen = e.currentTarget.open;
	}
	_renderDiagnostics() {
		if (!this.hass || !this._config) return x;
		let e = this._config.diagnostics;
		return e.display === "hidden" || e.items.length === 0 ? x : y`
      <section data-section="diagnostics">
        <details ?open=${e.display === "expanded"}>
          <summary class="row">
            ${this._rowContent("mdi:stethoscope", T(this.hass, "section.diagnostics"))}${this._chevron()}
          </summary>
          <div class="details-content">
            ${e.items.map((e) => {
			let t = this.hass?.states[e.entity];
			if (!t || !this.hass) return x;
			let n = e.entity.startsWith("switch."), r = e.name ?? E(this.hass, t), i = A(t) !== !0, a = y`<span class="diagnostic-copy">
                <span>${r}</span>
                <span class="detail-text">${e.entity}</span>
                <span class="detail-text">
                  ${T(this.hass, "diagnostic.raw_state")}: ${t.state}
                  · ${T(this.hass, "diagnostic.last_changed")}:
                  <time datetime=${t.last_changed}>${Ye(this.hass, t.last_changed) ?? t.last_changed}</time>
                </span>
              </span>`;
			return n ? y`<div class="entity-row">
                    ${a}
                    ${this._renderSwitch(!i, t, () => this._requestDiagnosticSwitch(e.entity, i, e.confirmation === "always", r), r)}
                  </div>` : y`<button
                    class="entity-row"
                    title=${T(this.hass, "action.more_info")}
                    @click=${() => k(this, e.entity)}
                  >${a}<span class="entity-value">${D(this.hass, t)}</span></button>`;
		})}
          </div>
        </details>
      </section>
    `;
	}
	_requestDiagnosticSwitch(e, t, n, r) {
		!this.hass || this._writeBusy() || (n || !t ? this._openSwitchConfirmation(e, t, r) : this._executeService("switch", "turn_on", e));
	}
	_openConfirmation(e, t) {
		let n = this.shadowRoot?.activeElement;
		this._dialogReturnFocus = t ?? this._dialogReturnFocus ?? (n instanceof HTMLElement ? n : void 0), this._clearConfirmationArmTimer();
		let r = ++this._confirmationSequence;
		this._confirmationArmed = !1, this._confirmation = e, this._confirmationArmTimer = window.setTimeout(() => {
			r !== this._confirmationSequence || !this._confirmation || (this._confirmationArmTimer = void 0, this._confirmationArmed = !0);
		}, Rr);
	}
	_clearConfirmationArmTimer() {
		this._confirmationArmTimer !== void 0 && (window.clearTimeout(this._confirmationArmTimer), this._confirmationArmTimer = void 0);
	}
	_setBackgroundInert(e) {
		for (let t of this.renderRoot.querySelectorAll(".shell > :not(.dialog-backdrop)")) t.toggleAttribute("inert", e);
	}
	_renderConfirmation() {
		if (!this.hass || !this._confirmation) return x;
		let e = this._confirmation, t = e.kind === "program", n = t ? this._programName(e.program, e.index) : "", r = this._config ? E(this.hass, this.hass.states[this._config.entity]) || this._config.name || this._config.entity : "", i = t ? e.program.confirmation?.title ?? T(this.hass, "program.confirm_title") : e.title, a = t ? e.program.confirmation?.text ?? T(this.hass, "program.confirm_text", {
			name: n,
			robot: r
		}) : e.text, o = t && e.issues.some((e) => e.severity === "block"), s = t ? e.program.confirmation?.confirm_text ?? T(this.hass, "action.confirm") : e.confirmText, c = t ? e.program.confirmation?.dismiss_text ?? T(this.hass, "action.cancel") : T(this.hass, "action.cancel");
		return y`<div
      class="dialog-backdrop"
      @click=${this._onBackdropClick}
      @keydown=${this._onDialogKeydown}
    >
      <div
        class="dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="vc-dialog-title"
        aria-describedby="vc-dialog-text"
        tabindex="-1"
      >
        <h3 id="vc-dialog-title">${i}</h3>
        <p id="vc-dialog-text">${a}</p>
        ${t && e.issues.length > 0 ? y`<ul class="dialog-issues">
              ${e.issues.map((e) => y`<li data-severity=${e.severity}>
                  <ha-icon
                    icon=${e.severity === "block" ? "mdi:alert-circle" : "mdi:alert"}
                    aria-hidden="true"
                  ></ha-icon>
                  <span>${e.label}</span>
                </li>`)}
            </ul>` : x}
        <div class="dialog-actions">
          <button data-dialog-cancel @click=${this._closeConfirmation}>${c}</button>
          <button
            class=${t ? "primary" : e.service === "stop" ? "danger" : "primary"}
            data-dialog-primary
            ?disabled=${!this._confirmationArmed || o || this._commandBusy || this._programBusy()}
            @click=${this._confirmCurrent}
          >${s}</button>
        </div>
      </div>
    </div>`;
	}
};
//#endregion
//#region src/index.ts
customElements.get("vacuum-control-card") || customElements.define("vacuum-control-card", Zr);
var Qr = window;
Qr.customCards = Qr.customCards ?? [], Qr.customCards.some((e) => e.type === "vacuum-control-card") || Qr.customCards.push({
	type: "vacuum-control-card",
	name: "Vacuum Control Card",
	description: "Safe and elegant controls for vacuum and mop robots with optional dock status.",
	preview: !0,
	documentationURL: "https://github.com/flrnx23/vacuum-control-card",
	getEntitySuggestion: (e, t) => t.startsWith("vacuum.") ? { config: {
		type: "custom:vacuum-control-card",
		entity: t
	} } : null
});
//#endregion
export { Zr as VacuumCard, ln as VacuumCardEditor, Lt as buildViewModel, Ir as computeLayoutProfile, _r as normalizeConfig };
