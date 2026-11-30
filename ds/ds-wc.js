const ja = "xvia-ds", Y = { hotModuleReplacement: !1, hydratedSelectorName: "hydrated", lazyLoad: !1, shadowDom: !1, slotRelocation: !0, state: !0, updatable: !0 };
var Fa = "http://www.w3.org/2000/svg", Oa = "http://www.w3.org/1999/xhtml", It = ((s) => (s.Undefined = "undefined", s.Null = "null", s.String = "string", s.Number = "number", s.SpecialNumber = "number", s.Boolean = "boolean", s.BigInt = "bigint", s))(It || {}), At = ((s) => (s.Array = "array", s.Date = "date", s.Map = "map", s.Object = "object", s.RegularExpression = "regexp", s.Set = "set", s.Channel = "channel", s.Symbol = "symbol", s))(At || {}), Ye = "type", Ge = "value", cs = "serialized:";
function Dt(s, e, t) {
  const r = typeof HTMLElement < "u" ? HTMLElement.prototype : null;
  for (; s && s !== r; ) {
    const i = Object.getOwnPropertyDescriptor(s, e);
    if (i && (!t || i.get)) return i;
    s = Object.getPrototypeOf(s);
  }
}
var Za = (s, e) => {
  var t;
  const r = e.t;
  Object.entries((t = r.i) != null ? t : {}).map((([o, [n]]) => {
    if (n & 31 || n & 32) {
      const d = s[o], l = Dt(Object.getPrototypeOf(s), o, !0) || Object.getOwnPropertyDescriptor(s, o);
      l && Object.defineProperty(s, o, { get() {
        return l.get.call(this);
      }, set(c) {
        l.set.call(this, c);
      }, configurable: !0, enumerable: !0 }), e.l.has(o) ? s[o] = e.l.get(o) : d !== void 0 && (s[o] = d);
    }
  }));
}, q = (s) => {
  if (s.__stencil__getHostRef)
    return s.__stencil__getHostRef();
}, qa = (s, e) => {
  const t = { o: 0, $hostElement$: s, t: e, l: /* @__PURE__ */ new Map(), u: /* @__PURE__ */ new Map() };
  t.v = new Promise(((i) => t.h = i)), s["s-p"] = [], s["s-rc"] = [];
  const r = t;
  return s.__stencil__getHostRef = () => r, e.o & 512 && Y.state && Za(s, t), r;
}, Os = (s, e) => e in s, X = (s, e) => (0, console.error)(s, e), Ve = /* @__PURE__ */ new Map(), Pa = "r", Wa = "o", ls = "s", Ba = "t", Ra = "c", he = "s-id", Zs = "sty-id", qs = "c-id", Ua = "slot-fb{display:contents}slot-fb[hidden]{display:none}", Ps = "http://www.w3.org/1999/xlink", Ka = 1e3, x = typeof window < "u" ? window : {}, m = x.HTMLElement || class {
}, z = { o: 0, p: "", jmp: (s) => s(), raf: (s) => requestAnimationFrame(s), ael: (s, e, t, r) => s.addEventListener(e, t, r), rel: (s, e, t, r) => s.removeEventListener(e, t, r), ce: (s, e) => new CustomEvent(s, e) }, Ya = Y.shadowDom, Ga = (() => {
  var s;
  let e = !1;
  try {
    (s = x.document) == null || s.addEventListener("e", null, Object.defineProperty({}, "passive", { get() {
      e = !0;
    } }));
  } catch {
  }
  return e;
})(), Xa = (s) => Promise.resolve(s), zs = (() => {
  try {
    return x.document.adoptedStyleSheets ? (new CSSStyleSheet(), typeof new CSSStyleSheet().replaceSync == "function") : !1;
  } catch {
  }
  return !1;
})(), Ws = zs ? !!x.document && Object.getOwnPropertyDescriptor(x.document.adoptedStyleSheets, "length").writable : !1, us = !1, Bs = [], jt = [], Ft = () => {
  var s;
  return (s = x.document) != null && s.hidden ? je(fs) : z.raf(fs);
}, Ja = (s, e) => (t) => {
  s.push(t), us || (us = !0, z.o & 4 ? je(fs) : Ft());
}, Rs = (s) => {
  for (let e = 0; e < s.length; e++)
    try {
      s[e](performance.now());
    } catch (t) {
      X(t);
    }
  s.length = 0;
}, fs = () => {
  Rs(Bs), Rs(jt), (us = Bs.length > 0) && Ft();
}, je = (s) => Xa().then(s), Ot = Ja(jt), Fe = (s) => {
  const e = T(s, "childNodes");
  s.tagName && s.tagName.includes("-") && s["s-cr"] && s.tagName !== "SLOT-FB" && ve(e, s.tagName).forEach(((r) => {
    r.nodeType === 1 && r.tagName === "SLOT-FB" && (Cs(r, te(r), !1).length ? r.hidden = !0 : r.hidden = !1);
  }));
  let t = 0;
  for (t = 0; t < e.length; t++) {
    const r = e[t];
    r.nodeType === 1 && T(r, "childNodes").length && Fe(r);
  }
}, be = (s) => {
  const e = [];
  for (let t = 0; t < s.length; t++) {
    const r = s[t]["s-nr"] || void 0;
    r && r.isConnected && e.push(r);
  }
  return e;
};
function ve(s, e, t) {
  let r = 0, i = [], o;
  for (; r < s.length; r++) {
    if (o = s[r], o["s-sr"] && (!e || o["s-hn"] === e) && (t === void 0 || te(o) === t) && (i.push(o), typeof t < "u"))
      return i;
    i = [...i, ...ve(T(o, "childNodes"), e, t)];
  }
  return i;
}
var Cs = (s, e, t = !0) => {
  const r = [];
  (t && s["s-sr"] || !s["s-sr"]) && r.push(s);
  let i = s;
  for (; i = i.nextSibling; )
    te(i) === e && (t || !i["s-sr"]) && r.push(i);
  return r;
}, Us = (s, e) => s.nodeType === 1 ? s.getAttribute("slot") === null && e === "" || s.getAttribute("slot") === e : s["s-sn"] === e ? !0 : e === "", Oe = (s, e, t, r) => {
  if (s["s-ol"] && s["s-ol"].isConnected)
    return;
  const i = document.createTextNode("");
  if (i["s-nr"] = s, !e["s-cr"] || !e["s-cr"].parentNode) return;
  const o = e["s-cr"].parentNode, n = t ? T(o, "prepend") : T(o, "appendChild");
  if (typeof r < "u") {
    i["s-oo"] = r;
    const d = T(o, "childNodes"), l = [i];
    d.forEach(((c) => {
      c["s-nr"] && l.push(c);
    })), l.sort(((c, u) => !c["s-oo"] || c["s-oo"] < (u["s-oo"] || 0) ? -1 : !u["s-oo"] || u["s-oo"] < c["s-oo"] ? 1 : 0)), l.forEach(((c) => n.call(o, c)));
  } else
    n.call(o, i);
  s["s-ol"] = i, s["s-sh"] = e["s-hn"];
}, te = (s) => typeof s["s-sn"] == "string" ? s["s-sn"] : s.nodeType === 1 && s.getAttribute("slot") || void 0;
function Zt(s) {
  if (s.assignedElements || s.assignedNodes || !s["s-sr"]) return;
  const e = (t) => (function(r) {
    const i = [], o = this["s-sn"];
    r?.flatten && console.error(`
          Flattening is not supported for Stencil non-shadow slots.
          You can use \`.childNodes\` to nested slot fallback content.
          If you have a particular use case, please open an issue on the Stencil repo.
        `);
    const n = this["s-cr"].parentElement;
    return (n.__childNodes ? n.childNodes : be(n.childNodes)).forEach(((l) => {
      o === te(l) && i.push(l);
    })), t ? i.filter(((l) => l.nodeType === 1)) : i;
  }).bind(s);
  s.assignedElements = e(!0), s.assignedNodes = e(!1);
}
function Ze(s) {
  s.dispatchEvent(new CustomEvent("slotchange", { bubbles: !1, cancelable: !1, composed: !1 }));
}
function $s(s, e) {
  var t;
  if (e = e || ((t = s["s-ol"]) == null ? void 0 : t.parentElement), !e) return { slotNode: null, slotName: "" };
  const r = s["s-sn"] = te(s) || "", i = T(e, "childNodes");
  return { slotNode: ve(i, e.tagName, r)[0], slotName: r };
}
var Qa = (s) => {
  qt(s), er(s), ar(s), tr(s), nr(s), rr(s), ir(s), or(s), dr(s), cr(s), sr(s);
}, qt = (s) => {
  if (s.__cloneNode) return;
  const e = s.__cloneNode = s.cloneNode;
  s.cloneNode = function(t) {
    const r = this, i = e.call(r, !1);
    if (t) {
      let o = 0, n, d;
      const l = ["s-id", "s-cr", "s-lr", "s-rc", "s-sc", "s-p", "s-cn", "s-sr", "s-sn", "s-hn", "s-ol", "s-nr", "s-si", "s-rf", "s-scs"], c = this.__childNodes || this.childNodes;
      for (; o < c.length; o++)
        n = c[o]["s-nr"], d = l.every(((u) => !c[o][u])), n && (i.__appendChild ? i.__appendChild(n.cloneNode(!0)) : i.appendChild(n.cloneNode(!0))), d && i.appendChild(c[o].cloneNode(!0));
    }
    return i;
  };
}, er = (s) => {
  s.__appendChild || (s.__appendChild = s.appendChild, s.appendChild = function(e) {
    const { slotName: t, slotNode: r } = $s(e, this);
    if (r) {
      Oe(e, r);
      const i = Cs(r, t), o = i[i.length - 1], n = T(o, "parentNode"), d = T(n, "insertBefore")(e, o.nextSibling);
      return Ze(r), Fe(this), d;
    }
    return this.__appendChild(e);
  });
}, sr = (s) => {
  s.__removeChild || (s.__removeChild = s.removeChild, s.removeChild = function(e) {
    if (e && typeof e["s-sn"] < "u") {
      const t = this.__childNodes || this.childNodes;
      if (ve(t, this.tagName, e["s-sn"]) && e.isConnected) {
        e.remove(), Fe(this);
        return;
      }
    }
    return this.__removeChild(e);
  });
}, tr = (s) => {
  s.__prepend || (s.__prepend = s.prepend, s.prepend = function(...e) {
    e.forEach(((t) => {
      typeof t == "string" && (t = this.ownerDocument.createTextNode(t));
      const r = (t["s-sn"] = te(t)) || "", i = T(this, "childNodes"), o = ve(i, this.tagName, r)[0];
      if (o) {
        Oe(t, o, !0);
        const d = Cs(o, r)[0], l = T(d, "parentNode"), c = T(l, "insertBefore")(t, T(d, "nextSibling"));
        return Ze(o), c;
      }
      return t.nodeType === 1 && t.getAttribute("slot") && (t.hidden = !0), s.__prepend(t);
    }));
  });
}, ar = (s) => {
  s.__append || (s.__append = s.append, s.append = function(...e) {
    e.forEach(((t) => {
      typeof t == "string" && (t = this.ownerDocument.createTextNode(t)), this.appendChild(t);
    }));
  });
}, rr = (s) => {
  if (s.__insertAdjacentHTML) return;
  const e = s.insertAdjacentHTML;
  s.insertAdjacentHTML = function(t, r) {
    if (t !== "afterbegin" && t !== "beforeend")
      return e.call(this, t, r);
    const i = this.ownerDocument.createElement("_");
    let o;
    if (i.innerHTML = r, t === "afterbegin")
      for (; o = i.firstChild; )
        this.prepend(o);
    else if (t === "beforeend")
      for (; o = i.firstChild; )
        this.append(o);
  };
}, ir = (s) => {
  s.insertAdjacentText = function(e, t) {
    this.insertAdjacentHTML(e, t);
  };
}, or = (s) => {
  if (s.__insertBefore) return;
  const e = s;
  e.__insertBefore || (e.__insertBefore = s.insertBefore, s.insertBefore = function(t, r) {
    const { slotName: i, slotNode: o } = $s(t, this), n = this.__childNodes ? this.childNodes : be(this.childNodes);
    if (o) {
      let l = !1;
      if (n.forEach(((c) => {
        if (c === r || r === null) {
          if (l = !0, r === null || i !== r["s-sn"]) {
            this.appendChild(t);
            return;
          }
          if (i === r["s-sn"]) {
            Oe(t, o);
            const u = T(r, "parentNode");
            T(u, "insertBefore")(t, r), Ze(o);
          }
          return;
        }
      })), l) return t;
    }
    const d = r?.__parentNode;
    return d && !this.isSameNode(d) ? this.appendChild(t) : this.__insertBefore(t, r);
  });
}, nr = (s) => {
  if (s.__insertAdjacentElement) return;
  const e = s.insertAdjacentElement;
  s.insertAdjacentElement = function(t, r) {
    return t !== "afterbegin" && t !== "beforeend" ? e.call(this, t, r) : t === "afterbegin" ? (this.prepend(r), r) : (t === "beforeend" && this.append(r), r);
  };
}, dr = (s) => {
  Z("textContent", s), Object.defineProperty(s, "textContent", { get: function() {
    let e = "";
    return (this.__childNodes ? this.childNodes : be(this.childNodes)).forEach(((r) => e += r.textContent || "")), e;
  }, set: function(e) {
    (this.__childNodes ? this.childNodes : be(this.childNodes)).forEach(((r) => {
      r["s-ol"] && r["s-ol"].remove(), r.remove();
    })), this.insertAdjacentHTML("beforeend", e);
  } });
}, cr = (s) => {
  class e extends Array {
    item(r) {
      return this[r];
    }
  }
  Z("children", s), Object.defineProperty(s, "children", { get() {
    return this.childNodes.filter(((t) => t.nodeType === 1));
  } }), Object.defineProperty(s, "childElementCount", { get() {
    return this.children.length;
  } }), Z("firstChild", s), Object.defineProperty(s, "firstChild", { get() {
    return this.childNodes[0] || null;
  } }), Z("lastChild", s), Object.defineProperty(s, "lastChild", { get() {
    return this.childNodes[this.childNodes.length - 1] || null;
  } }), Z("childNodes", s), Object.defineProperty(s, "childNodes", { get() {
    const t = new e();
    return t.push(...be(this.__childNodes)), t;
  } });
}, lr = (s) => {
  !s || s.__nextSibling !== void 0 || !globalThis.Node || (ur(s), hr(s), Pt(s), s.nodeType === Node.ELEMENT_NODE && (fr(s), br(s)));
}, ur = (s) => {
  !s || s.__nextSibling || (Z("nextSibling", s), Object.defineProperty(s, "nextSibling", { get: function() {
    var e;
    const t = (e = this["s-ol"]) == null ? void 0 : e.parentNode.childNodes, r = t?.indexOf(this);
    return t && r > -1 ? t[r + 1] || null : this.__nextSibling;
  } }));
}, fr = (s) => {
  !s || s.__nextElementSibling || (Z("nextElementSibling", s), Object.defineProperty(s, "nextElementSibling", { get: function() {
    var e;
    const t = (e = this["s-ol"]) == null ? void 0 : e.parentNode.children, r = t?.indexOf(this);
    return t && r > -1 ? t[r + 1] || null : this.__nextElementSibling;
  } }));
}, hr = (s) => {
  !s || s.__previousSibling || (Z("previousSibling", s), Object.defineProperty(s, "previousSibling", { get: function() {
    var e;
    const t = (e = this["s-ol"]) == null ? void 0 : e.parentNode.childNodes, r = t?.indexOf(this);
    return t && r > -1 ? t[r - 1] || null : this.__previousSibling;
  } }));
}, br = (s) => {
  !s || s.__previousElementSibling || (Z("previousElementSibling", s), Object.defineProperty(s, "previousElementSibling", { get: function() {
    var e;
    const t = (e = this["s-ol"]) == null ? void 0 : e.parentNode.children, r = t?.indexOf(this);
    return t && r > -1 ? t[r - 1] || null : this.__previousElementSibling;
  } }));
}, Pt = (s) => {
  !s || s.__parentNode || (Z("parentNode", s), Object.defineProperty(s, "parentNode", { get: function() {
    var e;
    return ((e = this["s-ol"]) == null ? void 0 : e.parentNode) || this.__parentNode;
  }, set: function(e) {
    this.__parentNode = e;
  } }));
}, pr = ["children", "nextElementSibling", "previousElementSibling"], mr = ["childNodes", "firstChild", "lastChild", "nextSibling", "previousSibling", "textContent", "parentNode"];
function Z(s, e) {
  if (!globalThis.Node || !globalThis.Element)
    return;
  let t;
  pr.includes(s) ? t = Object.getOwnPropertyDescriptor(Element.prototype, s) : mr.includes(s) && (t = Object.getOwnPropertyDescriptor(Node.prototype, s)), t || (t = Object.getOwnPropertyDescriptor(e, s)), t && Object.defineProperty(e, "__" + s, t);
}
function T(s, e) {
  if ("__" + e in s) {
    const t = s["__" + e];
    return typeof t != "function" ? t : t.bind(s);
  } else
    return typeof s[e] != "function" ? s[e] : s[e].bind(s);
}
var G = (s, e = "") => () => {
};
function gr(s) {
  var e, t, r;
  return (r = (t = (e = s.head) == null ? void 0 : e.querySelector('meta[name="csp-nonce"]')) == null ? void 0 : t.getAttribute("content")) != null ? r : void 0;
}
var U = /* @__PURE__ */ new WeakMap(), vr = (s, e, t) => {
  let r = Ve.get(s);
  zs && t ? (r = r || new CSSStyleSheet(), typeof r == "string" ? r = e : r.replaceSync(e)) : r = e, Ve.set(s, r);
}, _r = (s, e, t) => {
  var r, i, o;
  const n = qe(e), d = Ve.get(n);
  if (!x.document)
    return n;
  if (s = s.nodeType === 11 ? s : x.document, d)
    if (typeof d == "string") {
      s = s.head || s;
      let l = U.get(s), c;
      l || U.set(s, l = /* @__PURE__ */ new Set());
      const u = s.querySelector(`[${Zs}="${n}"]`);
      if (u)
        u.textContent = d;
      else if (!l.has(n)) {
        c = x.document.createElement("style"), c.textContent = d;
        const h = (r = z.$) != null ? r : gr(x.document);
        if (h != null && c.setAttribute("nonce", h), !(e.o & 1))
          if (s.nodeName === "HEAD") {
            const b = s.querySelectorAll("link[rel=preconnect]"), _ = b.length > 0 ? b[b.length - 1].nextSibling : s.querySelector("style");
            s.insertBefore(c, _?.parentNode === s ? _ : null);
          } else if ("host" in s)
            if (zs) {
              const b = (i = s.defaultView) != null ? i : s.ownerDocument.defaultView, _ = new b.CSSStyleSheet();
              _.replaceSync(d), Ws ? s.adoptedStyleSheets.unshift(_) : s.adoptedStyleSheets = [_, ...s.adoptedStyleSheets];
            } else {
              const b = s.querySelector("style");
              b ? b.textContent = d + b.textContent : s.prepend(c);
            }
          else
            s.append(c);
        e.o & 1 && s.insertBefore(c, null), e.o & 4 && (c.textContent += Ua), l && l.add(n);
      }
    } else {
      let l = U.get(s);
      if (l || U.set(s, l = /* @__PURE__ */ new Set()), !l.has(n)) {
        const c = (o = s.defaultView) != null ? o : s.ownerDocument.defaultView;
        let u;
        if (d.constructor === c.CSSStyleSheet)
          u = d;
        else {
          u = new c.CSSStyleSheet();
          for (let h = 0; h < d.cssRules.length; h++)
            u.insertRule(d.cssRules[h].cssText, h);
        }
        if (Ws ? s.adoptedStyleSheets.push(u) : s.adoptedStyleSheets = [...s.adoptedStyleSheets, u], l.add(n), "host" in s) {
          const h = s.querySelector(`[${Zs}="${n}"]`);
          h && Ot((() => h.remove()));
        }
      }
    }
  return n;
}, yr = (s) => {
  const e = s.t, t = s.$hostElement$, r = e.o, i = G("attachStyles", e.m), o = _r(t.getRootNode(), e);
  r & 10 && (t["s-sc"] = o, t.classList.add(o + "-h")), i();
}, qe = (s, e) => "sc-" + s.m, kr = (s) => s != null && s !== void 0, Pe = (s) => (s = typeof s, s === "object" || s === "function"), a = (s, e, ...t) => {
  typeof s == "string" && (s = s);
  let r = null, i = null, o = null, n = !1, d = !1;
  const l = [], c = (h) => {
    for (let b = 0; b < h.length; b++)
      if (r = h[b], Array.isArray(r))
        c(r);
      else if (r != null && typeof r != "boolean") {
        if (n = typeof s != "function" && !Pe(r))
          r = String(r);
        else if (typeof s != "function" && r.o === void 0) {
          X("Invalid vNode child");
          continue;
        }
        n && d ? l[l.length - 1].j += r : l.push(n ? ne(null, r) : r), d = n;
      }
  };
  if (c(t), e) {
    e.key && (i = e.key), e.name && (o = e.name);
    {
      const h = e.className || e.class;
      h && (e.class = typeof h != "object" ? h : Object.keys(h).filter(((b) => h[b])).join(" "));
    }
  }
  if (typeof s == "function")
    return s(e === null ? {} : e, l, wr);
  const u = ne(s, null);
  return u.O = e, l.length > 0 && (u.S = l), u.N = i, u.k = o, u;
}, ne = (s, e) => {
  const t = { o: 0, C: s, j: e ?? null, M: null, S: null };
  return t.O = null, t.N = null, t.k = null, t;
}, p = {}, xr = (s) => s && s.C === p, wr = { forEach: (s, e) => s.map(Ks).forEach(e), map: (s, e) => s.map(Ks).map(e).map(zr) }, Ks = (s) => ({ vattrs: s.O, vchildren: s.S, vkey: s.N, vname: s.k, vtag: s.C, vtext: s.j }), zr = (s) => {
  if (typeof s.vtag == "function") {
    const t = { ...s.vattrs };
    return s.vkey && (t.key = s.vkey), s.vname && (t.name = s.vname), a(s.vtag, t, ...s.vchildren || []);
  }
  const e = ne(s.vtag, s.vtext);
  return e.O = s.vattrs, e.S = s.vchildren, e.N = s.vkey, e.k = s.vname, e;
}, Cr = (s, e, t, r) => {
  var i, o, n, d;
  const l = G("hydrateClient", e), c = s.shadowRoot, u = [], h = [], b = [], _ = null, v = ne(e, null);
  v.M = s;
  let k;
  {
    const M = r.t;
    M && M.o & 10 && s["s-sc"] ? (k = s["s-sc"], s.classList.add(k + "-h")) : s["s-sc"] && delete s["s-sc"];
  }
  x.document && (!z.I || !z.I.size) && bs(x.document.body, z.I = /* @__PURE__ */ new Map()), s[he] = t, s.removeAttribute(he), r.L = hs(v, u, h, _, s, s, t, b);
  let E = 0;
  const I = u.length;
  let w;
  for (E; E < I; E++) {
    w = u[E];
    const M = w._ + "." + w.A, O = z.I.get(M), ke = w.M;
    if (!c)
      ke["s-hn"] = e.toUpperCase(), w.C === "slot" && (ke["s-cr"] = s["s-cr"]);
    else if ((i = w.C) != null && i.toString().includes("-") && w.C !== "slot-fb" && !w.M.shadowRoot) {
      const xe = q(w.M);
      if (xe) {
        const Da = qe(xe.t), Fs = x.document.querySelector(`style[sty-id="${Da}"]`);
        Fs && _.unshift(Fs.cloneNode(!0));
      }
    }
    w.C === "slot" && (w.k = w.M["s-sn"] || w.M.name || null, w.S ? (w.o |= 2, w.M.childNodes.length || w.S.forEach(((xe) => {
      w.M.appendChild(xe.M);
    }))) : w.o |= 1), O && O.isConnected && (O.parentElement.shadowRoot && O["s-en"] === "" && O.parentNode.insertBefore(ke, O.nextSibling), O.parentNode.removeChild(O), c || (ke["s-oo"] = parseInt(w.A))), O && !O["s-id"] && z.I.delete(M);
  }
  const D = [], V = b.length;
  let $ = 0, P, R, le, L, Ke = 0;
  for ($; $ < V; $++)
    if (P = b[$], !(!P || !P.length))
      for (le = P.length, R = 0, R; R < le; R++) {
        if (L = P[R], D[L.hostId] || (D[L.hostId] = z.I.get(L.hostId)), !D[L.hostId]) continue;
        const M = D[L.hostId];
        M.shadowRoot && L.node.parentElement !== M && M.insertBefore(L.node, (n = (o = P[R - 1]) == null ? void 0 : o.node) == null ? void 0 : n.nextSibling), (!M.shadowRoot || !c) && (L.slot["s-cr"] || (L.slot["s-cr"] = M["s-cr"], !L.slot["s-cr"] && M.shadowRoot ? L.slot["s-cr"] = M : L.slot["s-cr"] = (M.__childNodes || M.childNodes)[0]), Oe(L.node, L.slot, !1, L.node["s-oo"] || Ke), (d = L.node.parentElement) != null && d.shadowRoot && L.node.getAttribute && L.node.getAttribute("slot") && L.node.removeAttribute("slot"), lr(L.node)), Ke = (L.node["s-oo"] || Ke) + 1;
      }
  k && h.length && h.forEach(((M) => {
    M.M.parentElement.classList.add(k + "-s");
  })), r.$hostElement$ = s, l();
}, hs = (s, e, t, r, i, o, n, d = []) => {
  let l, c, u, h;
  const b = i["s-sc"];
  if (o.nodeType === 1) {
    if (l = o.getAttribute(qs), l && (c = l.split("."), c[0] === n || c[0] === "0")) {
      u = Ys({ o: 0, _: c[0], A: c[1], T: c[2], R: c[3], C: o.tagName.toLowerCase(), M: o, O: { class: o.className || "" } }), e.push(u), o.removeAttribute(qs), s.S || (s.S = []), b && c[0] === n && (o["s-si"] = b, u.O.class += " " + b);
      const v = u.M.getAttribute("s-sn");
      typeof v == "string" && (u.C === "slot-fb" && (Gs(v, c[2], u, o, s, e, t, r, d), b && o.classList.add(b)), u.M["s-sn"] = v, u.M.removeAttribute("s-sn")), u.R !== void 0 && (s.S[u.R] = u), s = u;
    }
    if (o.shadowRoot)
      for (h = o.shadowRoot.childNodes.length - 1; h >= 0; h--)
        hs(s, e, t, r, i, o.shadowRoot.childNodes[h], n, d);
    const _ = o.__childNodes || o.childNodes;
    for (h = _.length - 1; h >= 0; h--)
      hs(s, e, t, r, i, _[h], n, d);
  } else if (o.nodeType === 8) {
    if (c = o.nodeValue.split("."), c[1] === n || c[1] === "0") {
      if (l = c[0], u = Ys({ _: c[1], A: c[2], T: c[3], R: c[4] || "0", M: o, O: null, S: null, N: null, k: null, C: null, j: null }), l === Ba)
        u.M = Xs(o, 3), u.M && u.M.nodeType === 3 && (u.j = u.M.textContent, e.push(u), o.remove(), n === u._ && (s.S || (s.S = []), s.S[u.R] = u));
      else if (l === Ra)
        u.M = Xs(o, 8), u.M && u.M.nodeType === 8 && (e.push(u), o.remove());
      else if (u._ === n)
        if (l === ls) {
          const _ = o["s-sn"] = c[5] || "";
          Gs(_, c[2], u, o, s, e, t, r, d);
        } else l === Pa && (i["s-cr"] = o, o["s-cn"] = !0);
    }
  } else if (s && s.C === "style") {
    const _ = ne(null, o.textContent);
    _.M = o, _.R = "0", s.S = [_];
  }
  return s;
}, bs = (s, e) => {
  if (s.nodeType === 1) {
    const t = s[he] || s.getAttribute(he);
    t && e.set(t, s);
    let r = 0;
    if (s.shadowRoot)
      for (; r < s.shadowRoot.childNodes.length; r++)
        bs(s.shadowRoot.childNodes[r], e);
    const i = s.__childNodes || s.childNodes;
    for (r = 0; r < i.length; r++)
      bs(i[r], e);
  } else if (s.nodeType === 8) {
    const t = s.nodeValue.split(".");
    t[0] === Wa && (e.set(t[1] + "." + t[2], s), s.nodeValue = "", s["s-en"] = t[3]);
  }
}, Ys = (s) => ({ ...{ o: 0, _: null, A: null, T: null, R: "0", M: null, O: null, S: null, N: null, k: null, C: null, j: null }, ...s });
function Gs(s, e, t, r, i, o, n, d, l) {
  r["s-sr"] = !0, t.k = s || null, t.C = "slot";
  const c = i?.M ? i.M["s-id"] || i.M.getAttribute("s-id") : "";
  {
    const u = t.M, h = c && c !== t._ && i.M.shadowRoot;
    $r(l, e, s, r, h ? c : t._), Zt(r), h && i.M.insertBefore(u, i.M.children[0]);
  }
  o.push(t), n.push(t), i.S || (i.S = []), i.S[t.R] = t;
}
var $r = (s, e, t, r, i) => {
  var o, n;
  let d = r.nextSibling;
  if (s[e] = s[e] || [], !(!d || (o = d.nodeValue) != null && o.startsWith(ls + ".")))
    do
      d && ((d.getAttribute && d.getAttribute("slot") || d["s-sn"]) === t || t === "" && !d["s-sn"] && (!d.getAttribute || !d.getAttribute("slot")) && (d.nodeType === 8 || d.nodeType === 3)) && (d["s-sn"] = t, s[e].push({ slot: r, node: d, hostId: i })), d = d?.nextSibling;
    while (d && !((n = d.nodeValue) != null && n.startsWith(ls + ".")));
}, Xs = (s, e) => {
  let t = s;
  do
    t = t.nextSibling;
  while (t && (t.nodeType !== e || !t.nodeValue));
  return t;
}, Wt = (s) => {
  if (!s) return;
  const e = Object.keys(s);
  if (e.length === 0) return;
  let t = !1;
  for (const i of e) {
    if (t) break;
    for (const o of s[i])
      if (typeof o == "string") {
        t = !0;
        break;
      }
  }
  if (!t) return s;
  const r = {};
  for (const i of e)
    r[i] = s[i].map(((o) => typeof o == "string" ? { [o]: 0 } : o));
  return r;
}, Lr = class J {
  static fromLocalValue(e) {
    const t = e[Ye], r = Ge in e ? e[Ge] : void 0;
    switch (t) {
      case "string":
        return r;
      case "boolean":
        return r;
      case "bigint":
        return BigInt(r);
      case "undefined":
        return;
      case "null":
        return null;
      case "number":
        return r === "NaN" ? NaN : r === "-0" ? -0 : r === "Infinity" ? 1 / 0 : r === "-Infinity" ? -1 / 0 : r;
      case "array":
        return r.map(((c) => J.fromLocalValue(c)));
      case "date":
        return new Date(r);
      case "map":
        const i = /* @__PURE__ */ new Map();
        for (const [c, u] of r) {
          const h = typeof c == "object" && c !== null ? J.fromLocalValue(c) : c, b = J.fromLocalValue(u);
          i.set(h, b);
        }
        return i;
      case "object":
        const o = {};
        for (const [c, u] of r)
          o[c] = J.fromLocalValue(u);
        return o;
      case "regexp":
        const { pattern: n, flags: d } = r;
        return new RegExp(n, d);
      case "set":
        const l = /* @__PURE__ */ new Set();
        for (const c of r)
          l.add(J.fromLocalValue(c));
        return l;
      case "symbol":
        return Symbol(r);
      default:
        throw new Error(`Unsupported type: ${t}`);
    }
  }
  static fromLocalValueArray(e) {
    return e.map(((t) => J.fromLocalValue(t)));
  }
  static isLocalValueObject(e) {
    if (typeof e != "object" || e === null || !e.hasOwnProperty(Ye))
      return !1;
    const t = e[Ye];
    return Object.values({ ...It, ...At }).includes(t) ? t !== "null" && t !== "undefined" ? e.hasOwnProperty(Ge) : !0 : !1;
  }
};
function Mr(s) {
  const e = atob(s), t = new Uint8Array(e.length);
  for (let r = 0; r < e.length; r++)
    t[r] = e.charCodeAt(r);
  return new TextDecoder().decode(t);
}
function Hr(s) {
  return typeof s != "string" || !s.startsWith(cs) ? s : Lr.fromLocalValue(JSON.parse(Mr(s.slice(cs.length))));
}
var Bt = (s, e, t) => typeof s == "string" && s.startsWith(cs) ? (s = Hr(s), s) : s != null && !Pe(s) ? e & 4 ? s === "false" ? !1 : s === "" || !!s : e & 2 ? typeof s == "string" ? parseFloat(s) : typeof s == "number" ? s : NaN : e & 1 ? String(s) : s : s, Er = (s) => s, y = (s, e, t) => {
  const r = Er(s);
  return { emit: (i) => Rt(r, e, { bubbles: !0, composed: !0, cancelable: !0, detail: i }) };
}, Rt = (s, e, t) => {
  const r = z.ce(e, t);
  return s.dispatchEvent(r), r;
}, Js = (s, e, t, r, i, o, n) => {
  if (t === r)
    return;
  let d = Os(s, e), l = e.toLowerCase();
  if (e === "class") {
    const c = s.classList, u = Qs(t);
    let h = Qs(r);
    if ((s["s-si"] || s["s-sc"]) && n) {
      const b = s["s-sc"] || s["s-si"];
      h.push(b), u.forEach(((_) => {
        _.startsWith(b) && h.push(_);
      })), h = [...new Set(h)].filter(((_) => _)), c.add(...h);
    } else
      c.remove(...u.filter(((b) => b && !h.includes(b)))), c.add(...h.filter(((b) => b && !u.includes(b))));
  } else if (e === "style") {
    for (const c in t)
      (!r || r[c] == null) && (c.includes("-") ? s.style.removeProperty(c) : s.style[c] = "");
    for (const c in r)
      (!t || r[c] !== t[c]) && (c.includes("-") ? s.style.setProperty(c, r[c]) : s.style[c] = r[c]);
  } else if (e !== "key") if (e === "ref")
    r && Ar(r, s);
  else if (!s.__lookupSetter__(e) && e[0] === "o" && e[1] === "n") {
    if (e[2] === "-" ? e = e.slice(3) : Os(x, l) ? e = l.slice(2) : e = l[2] + e.slice(3), t || r) {
      const c = e.endsWith(Ut);
      e = e.replace(Nr, ""), t && z.rel(s, e, t, c), r && z.ael(s, e, r, c);
    }
  } else if (e[0] === "a" && e.startsWith("attr:")) {
    const c = e.slice(5);
    let u;
    {
      const h = q(s);
      if (h && h.t && h.t.i) {
        const b = h.t.i[c];
        b && b[1] && (u = b[1]);
      }
    }
    u || (u = c.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase()), r == null || r === !1 ? (r !== !1 || s.getAttribute(u) === "") && s.removeAttribute(u) : s.setAttribute(u, r === !0 ? "" : r);
    return;
  } else if (e[0] === "p" && e.startsWith("prop:")) {
    const c = e.slice(5);
    try {
      s[c] = r;
    } catch {
    }
    return;
  } else {
    const c = Pe(r);
    if ((d || c && r !== null) && !i)
      try {
        if (s.tagName.includes("-"))
          s[e] !== r && (s[e] = r);
        else {
          const h = r ?? "";
          e === "list" ? d = !1 : (t == null || s[e] !== h) && (typeof s.__lookupSetter__(e) == "function" ? s[e] = h : s.setAttribute(e, h));
        }
      } catch {
      }
    let u = !1;
    l !== (l = l.replace(/^xlink\:?/, "")) && (e = l, u = !0), r == null || r === !1 ? (r !== !1 || s.getAttribute(e) === "" || o & 4 && !Sr(e)) && (u ? s.removeAttributeNS(Ps, e) : s.removeAttribute(e)) : (!d || o & 4 || i) && !c && s.nodeType === 1 && (r = r === !0 ? "" : r, u ? s.setAttributeNS(Ps, e, r) : s.setAttribute(e, r));
  }
}, Vr = /* @__PURE__ */ new Set(["draggable", "contenteditable", "spellcheck"]), Sr = (s) => Vr.has(s) || s.startsWith("aria-"), Tr = /\s/, Qs = (s) => (typeof s == "object" && s && "baseVal" in s && (s = s.baseVal), !s || typeof s != "string" ? [] : s.split(Tr)), Ut = "Capture", Nr = new RegExp(Ut + "$"), ps = (s, e, t, r) => {
  const i = e.M.nodeType === 11 && e.M.host ? e.M.host : e.M, o = s && s.O || {}, n = e.O || {};
  for (const d of et(Object.keys(o)))
    d in n || Js(i, d, o[d], void 0, t, e.o, r);
  for (const d of et(Object.keys(n)))
    Js(i, d, o[d], n[d], t, e.o, r);
};
function et(s) {
  return s.includes("ref") ? [...s.filter(((e) => e !== "ref")), "ref"] : s;
}
var He, Se, de, pe = !1, Te = !1, We = !1, A = !1, ms = [], gs = [], Ne = (s, e, t) => {
  var r;
  const i = e.S[t];
  let o = 0, n, d, l;
  if (pe || (We = !0, i.C === "slot" && (i.o |= i.S ? 2 : 1)), i.j != null)
    n = i.M = x.document.createTextNode(i.j);
  else if (i.o & 1)
    n = i.M = x.document.createTextNode(""), ps(null, i, A);
  else {
    if (A || (A = i.C === "svg"), !x.document)
      throw new Error("You are trying to render a Stencil component in an environment that doesn't support the DOM.");
    if (n = i.M = x.document.createElementNS(A ? Fa : Oa, !pe && Y.slotRelocation && i.o & 2 ? "slot-fb" : i.C), A && i.C === "foreignObject" && (A = !1), ps(null, i, A), kr(He) && n["s-si"] !== He && n.classList.add(n["s-si"] = He), i.S) {
      const c = i.C === "template" ? n.content : n;
      for (o = 0; o < i.S.length; ++o)
        d = Ne(s, i, o), d && c.appendChild(d);
    }
    i.C === "svg" ? A = !1 : n.tagName === "foreignObject" && (A = !0);
  }
  return n["s-hn"] = de, i.o & 3 && (n["s-sr"] = !0, n["s-cr"] = Se, n["s-sn"] = i.k || "", n["s-rf"] = (r = i.O) == null ? void 0 : r.ref, Zt(n), l = s && s.S && s.S[t], l && l.C === i.C && s.M && Kt(s.M), Qt(Se, n, e.M, s?.M)), n;
}, Kt = (s) => {
  z.o |= 1;
  const e = s.closest(de.toLowerCase());
  if (e != null) {
    const t = Array.from(e.__childNodes || e.childNodes).find(((i) => i["s-cr"])), r = Array.from(s.__childNodes || s.childNodes);
    for (const i of t ? r.reverse() : r)
      i["s-sh"] != null && (j(e, i, t ?? null), i["s-sh"] = void 0, We = !0);
  }
  z.o &= -2;
}, Ie = (s, e) => {
  z.o |= 1;
  const t = Array.from(s.__childNodes || s.childNodes);
  if (s["s-sr"]) {
    let r = s;
    for (; r = r.nextSibling; )
      r && r["s-sn"] === s["s-sn"] && r["s-sh"] === de && t.push(r);
  }
  for (let r = t.length - 1; r >= 0; r--) {
    const i = t[r];
    i["s-hn"] !== de && i["s-ol"] && (j(me(i).parentNode, i, me(i)), i["s-ol"].remove(), i["s-ol"] = void 0, i["s-sh"] = void 0, We = !0), e && Ie(i, e);
  }
  z.o &= -2;
}, Yt = (s, e, t, r, i, o) => {
  let n = s["s-cr"] && s["s-cr"].parentNode || s, d;
  for (t.C === "template" && (n = n.content); i <= o; ++i)
    r[i] && (d = Ne(null, t, i), d && (r[i].M = d, j(n, d, me(e))));
}, Gt = (s, e, t) => {
  for (let r = e; r <= t; ++r) {
    const i = s[r];
    if (i) {
      const o = i.M;
      Jt(i), o && (Te = !0, o["s-ol"] ? o["s-ol"].remove() : Ie(o, !0), o.remove());
    }
  }
}, Ir = (s, e, t, r, i = !1) => {
  let o = 0, n = 0, d = 0, l = 0, c = e.length - 1, u = e[0], h = e[c], b = r.length - 1, _ = r[0], v = r[b], k, E;
  const I = t.C === "template" ? s.content : s;
  for (; o <= c && n <= b; )
    if (u == null)
      u = e[++o];
    else if (h == null)
      h = e[--c];
    else if (_ == null)
      _ = r[++n];
    else if (v == null)
      v = r[--b];
    else if (we(u, _, i))
      ae(u, _, i), u = e[++o], _ = r[++n];
    else if (we(h, v, i))
      ae(h, v, i), h = e[--c], v = r[--b];
    else if (we(u, v, i))
      (u.C === "slot" || v.C === "slot") && Ie(u.M.parentNode, !1), ae(u, v, i), j(I, u.M, h.M.nextSibling), u = e[++o], v = r[--b];
    else if (we(h, _, i))
      (u.C === "slot" || v.C === "slot") && Ie(h.M.parentNode, !1), ae(h, _, i), j(I, h.M, u.M), h = e[--c], _ = r[++n];
    else {
      for (d = -1, l = o; l <= c; ++l)
        if (e[l] && e[l].N !== null && e[l].N === _.N) {
          d = l;
          break;
        }
      d >= 0 ? (E = e[d], E.C !== _.C ? k = Ne(e && e[n], t, d) : (ae(E, _, i), e[d] = void 0, k = E.M), _ = r[++n]) : (k = Ne(e && e[n], t, n), _ = r[++n]), k && j(me(u.M).parentNode, k, me(u.M));
    }
  o > c ? Yt(s, r[b + 1] == null ? null : r[b + 1].M, t, r, n, b) : n > b && Gt(e, o, c);
}, we = (s, e, t = !1) => s.C === e.C ? s.C === "slot" ? s.k === e.k : t ? (t && !s.N && e.N && (s.N = e.N), !0) : s.N === e.N : !1, me = (s) => s && s["s-ol"] || s, ae = (s, e, t = !1) => {
  const r = e.M = s.M, i = s.S, o = e.S, n = e.C, d = e.j;
  let l;
  d == null ? (A = n === "svg" ? !0 : n === "foreignObject" ? !1 : A, n === "slot" && !pe && s.k !== e.k && (e.M["s-sn"] = e.k || "", Kt(e.M.parentElement)), ps(s, e, A, t), i !== null && o !== null ? Ir(r, i, e, o, t) : o !== null ? (s.j !== null && (r.textContent = ""), Yt(r, null, e, o, 0, o.length - 1)) : !t && Y.updatable && i !== null ? Gt(i, 0, i.length - 1) : t && Y.updatable && i !== null && o === null && (e.S = i), A && n === "svg" && (A = !1)) : (l = r["s-cr"]) ? l.parentNode.textContent = d : s.j !== d && (r.data = d);
}, W = [], Xt = (s) => {
  let e, t, r;
  const i = s.__childNodes || s.childNodes;
  for (const o of i) {
    if (o["s-sr"] && (e = o["s-cr"]) && e.parentNode) {
      t = e.parentNode.__childNodes || e.parentNode.childNodes;
      const n = o["s-sn"];
      for (r = t.length - 1; r >= 0; r--)
        if (e = t[r], !e["s-cn"] && !e["s-nr"] && e["s-hn"] !== o["s-hn"] && (!e["s-sh"] || e["s-sh"] !== o["s-hn"] || n !== "" && te(e) === n))
          if (Us(e, n)) {
            let d = W.find(((l) => l.D === e));
            Te = !0, e["s-sn"] = e["s-sn"] || n, d ? (d.D["s-sh"] = o["s-hn"], d.U = o) : (e["s-sh"] = o["s-hn"], W.push({ U: o, D: e })), e["s-sr"] && W.map(((l) => {
              Us(l.D, e["s-sn"]) && (d = W.find(((c) => c.D === e)), d && !l.U && (l.U = d.U));
            }));
          } else W.some(((d) => d.D === e)) || W.push({ D: e });
    }
    o.nodeType === 1 && Xt(o);
  }
}, Jt = (s) => {
  s.O && s.O.ref && ms.push((() => s.O.ref(null))), s.S && s.S.map(Jt);
}, Ar = (s, e) => {
  gs.push((() => s(e)));
}, Dr = () => {
  ms.forEach(((s) => s())), ms.length = 0, gs.forEach(((s) => s())), gs.length = 0;
}, j = (s, e, t, r) => {
  if (typeof e["s-sn"] == "string" && e["s-sr"] && e["s-cr"])
    Qt(e["s-cr"], e, s, e.parentElement);
  else if (typeof e["s-sn"] == "string") {
    s.getRootNode().nodeType !== 11 && Pt(e), s.insertBefore(e, t);
    const { slotNode: i } = $s(e);
    return i && !r && Ze(i), e;
  }
  return s?.__insertBefore ? s.__insertBefore(e, t) : s?.insertBefore(e, t);
};
function Qt(s, e, t, r) {
  var i, o;
  let n;
  if (s && typeof e["s-sn"] == "string" && e["s-sr"] && s.parentNode && s.parentNode["s-sc"] && (n = e["s-si"] || s.parentNode["s-sc"])) {
    const d = e["s-sn"], l = e["s-hn"];
    if ((i = t.classList) == null || i.add(n + "-s"), r && ((o = r.classList) != null && o.contains(n + "-s"))) {
      let c = (r.__childNodes || r.childNodes)[0], u = !1;
      for (; c; ) {
        if (c["s-sn"] !== d && c["s-hn"] === l && c["s-sr"]) {
          u = !0;
          break;
        }
        c = c.nextSibling;
      }
      u || r.classList.remove(n + "-s");
    }
  }
}
var jr = (s, e, t = !1) => {
  var r, i, o, n, d;
  const l = s.$hostElement$, c = s.t, u = s.L || ne(null, null), b = xr(e) ? e : a(null, null, e);
  if (de = l.tagName, c.B && (b.O = b.O || {}, c.B.forEach((([_, v]) => {
    b.O[v] = l[_];
  }))), t && b.O)
    for (const _ of Object.keys(b.O))
      l.hasAttribute(_) && !["key", "ref", "style", "class"].includes(_) && (b.O[_] = l[_]);
  b.C = null, b.o |= 4, s.L = b, b.M = u.M = l, He = l["s-sc"], pe = Ya, Se = l["s-cr"], Te = !1, ae(u, b, t);
  {
    if (z.o |= 1, We) {
      Xt(b.M);
      for (const _ of W) {
        const v = _.D;
        if (!v["s-ol"] && x.document) {
          const k = x.document.createTextNode("");
          k["s-nr"] = v, j(v.parentNode, v["s-ol"] = k, v, t);
        }
      }
      for (const _ of W) {
        const v = _.D, k = _.U;
        if (v.nodeType === 1 && t && (v["s-ih"] = (r = v.hidden) != null ? r : !1), k) {
          const E = k.parentNode;
          let I = k.nextSibling;
          if (I && I.nodeType === 1) {
            let V = (i = v["s-ol"]) == null ? void 0 : i.previousSibling;
            for (; V; ) {
              let $ = (o = V["s-nr"]) != null ? o : null;
              if ($ && $["s-sn"] === v["s-sn"] && E === ($.__parentNode || $.parentNode)) {
                for ($ = $.nextSibling; $ === v || $?.["s-sr"]; )
                  $ = $?.nextSibling;
                if (!$ || !$["s-nr"]) {
                  I = $;
                  break;
                }
              }
              V = V.previousSibling;
            }
          }
          const w = v.__parentNode || v.parentNode, D = v.__nextSibling || v.nextSibling;
          if ((!I && E !== w || D !== I) && v !== I) {
            if (j(E, v, I, t), v.nodeType === 8 && v.nodeValue.startsWith("s-nt-")) {
              const V = x.document.createTextNode(v.nodeValue.replace(/^s-nt-/, ""));
              V["s-hn"] = v["s-hn"], V["s-sn"] = v["s-sn"], V["s-sh"] = v["s-sh"], V["s-sr"] = v["s-sr"], V["s-ol"] = v["s-ol"], V["s-ol"]["s-nr"] = V, j(v.parentNode, V, v, t), v.parentNode.removeChild(v);
            }
            v.nodeType === 1 && v.tagName !== "SLOT-FB" && (v.hidden = (n = v["s-ih"]) != null ? n : !1);
          }
          v && typeof k["s-rf"] == "function" && k["s-rf"](k);
        } else v.nodeType === 1 && (v.hidden = !0);
      }
    }
    Te && Fe(b.M), z.o &= -2, W.length = 0;
  }
  if (!pe && !(c.o & 1) && l["s-cr"]) {
    const _ = b.M.__childNodes || b.M.childNodes;
    for (const v of _)
      if (v["s-hn"] !== de && !v["s-sh"]) {
        if (t && v["s-ih"] == null && (v["s-ih"] = (d = v.hidden) != null ? d : !1), v.nodeType === 1)
          v.hidden = !0;
        else if (v.nodeType === 3 && v.nodeValue.trim()) {
          const k = x.document.createComment("s-nt-" + v.nodeValue);
          k["s-sn"] = v["s-sn"], j(v.parentNode, k, v, t), v.parentNode.removeChild(v);
        }
      }
  }
  Se = void 0, Dr();
}, ea = (s, e) => {
  if (e && !s.F && e["s-p"]) {
    const t = e["s-p"].push(new Promise(((r) => s.F = () => {
      e["s-p"].splice(t - 1, 1), r();
    })));
  }
}, Be = (s, e) => {
  if (s.o |= 16, s.o & 4) {
    s.o |= 512;
    return;
  }
  ea(s, s.V);
  const t = () => Fr(s, e);
  if (e) {
    queueMicrotask((() => {
      t();
    }));
    return;
  }
  return Ot(t);
}, Fr = (s, e) => {
  const t = s.$hostElement$, r = G("scheduleUpdate", s.t.m), i = t;
  if (!i)
    throw new Error(`Can't render component <${t.tagName.toLowerCase()} /> with invalid Stencil runtime! Make sure this imported component is compiled with a \`externalRuntime: true\` flag. For more information, please refer to https://stenciljs.com/docs/custom-elements#externalruntime`);
  let o;
  return e ? o = ie(i, "componentWillLoad", void 0, t) : o = ie(i, "componentWillUpdate", void 0, t), o = st(o, (() => ie(i, "componentWillRender", void 0, t))), r(), st(o, (() => Zr(s, i, e)));
}, st = (s, e) => Or(s) ? s.then(e).catch(((t) => {
  console.error(t), e();
})) : e(), Or = (s) => s instanceof Promise || s && s.then && typeof s.then == "function", Zr = async (s, e, t) => {
  var r;
  const i = s.$hostElement$, o = G("update", s.t.m), n = i["s-rc"];
  t && yr(s);
  const d = G("render", s.t.m);
  qr(s, e, i, t), n && (n.map(((l) => l())), i["s-rc"] = void 0), d(), o();
  {
    const l = (r = i["s-p"]) != null ? r : [], c = () => Pr(s);
    l.length === 0 ? c() : (Promise.all(l).then(c).catch(c), s.o |= 4, l.length = 0);
  }
}, qr = (s, e, t, r) => {
  try {
    e = e.render(), s.o &= -17, s.o |= 2, jr(s, e, r);
  } catch (i) {
    X(i, s.$hostElement$);
  }
  return null;
}, Pr = (s) => {
  const e = s.t.m, t = s.$hostElement$, r = G("postUpdate", e), i = t, o = s.V;
  ie(i, "componentDidRender", void 0, t), s.o & 64 ? (ie(i, "componentDidUpdate", void 0, t), r()) : (s.o |= 64, Rr(t), ie(i, "componentDidLoad", void 0, t), r(), s.h(t), o || Br()), s.F && (s.F(), s.F = void 0), s.o & 512 && je((() => Be(s, !1))), s.o &= -517;
}, Wr = (s) => {
  var e;
  {
    const t = q(s), r = (e = t?.$hostElement$) == null ? void 0 : e.isConnected;
    return r && (t.o & 18) === 2 && Be(t, !1), r;
  }
}, Br = (s) => {
  var e;
  je((() => Rt(x, "appload", { detail: { namespace: ja } }))), (e = z.I) != null && e.size && z.I.clear();
}, ie = (s, e, t, r) => {
  if (s && s[e])
    try {
      return s[e](t);
    } catch (i) {
      X(i, r);
    }
}, Rr = (s) => {
  var e;
  return s.classList.add((e = Y.hydratedSelectorName) != null ? e : "hydrated");
}, Ur = (s, e) => q(s).l.get(e), tt = (s, e, t, r) => {
  const i = q(s);
  if (!i)
    return;
  const o = s, n = i.l.get(e), d = i.o, l = o;
  t = Bt(t, r.i[e][0]);
  const c = Number.isNaN(n) && Number.isNaN(t);
  if (t !== n && !c) {
    if (i.l.set(e, t), r.H) {
      const h = r.H[e];
      h && h.map(((b) => {
        try {
          const [[_, v]] = Object.entries(b);
          (d & 128 || v & 1) && (l ? l[_](t, n, e) : i.P.push((() => {
            i.W[_](t, n, e);
          })));
        } catch (_) {
          X(_, o);
        }
      }));
    }
    if (d & 2) {
      if (l.componentShouldUpdate && l.componentShouldUpdate(t, n, e) === !1 && !(d & 16))
        return;
      d & 16 || Be(i, !1);
    }
  }
}, Kr = (s) => s == null || s === !1 ? null : s === !0 ? "" : String(s), Yr = (s, e, t) => {
  var r, i;
  const o = s.prototype;
  {
    s.watchers && !e.H && (e.H = Wt(s.watchers)), s.deserializers && !e.q && (e.q = s.deserializers), s.serializers && !e.Y && (e.Y = s.serializers);
    const n = Object.entries((r = e.i) != null ? r : {});
    n.map((([d, [l]]) => {
      if (l & 31 || l & 32) {
        const { get: c, set: u } = Dt(o, d) || {};
        c && (e.i[d][0] |= 2048), u && (e.i[d][0] |= 4096), Object.defineProperty(o, d, { get() {
          return c ? c.apply(this) : Ur(this, d);
        }, configurable: !0, enumerable: !0 }), Object.defineProperty(o, d, { set(h) {
          const b = q(this);
          if (b) {
            if (u) {
              typeof (l & 32 ? this[d] : b.$hostElement$[d]) > "u" && b.l.get(d) && (h = b.l.get(d)), u.apply(this, [Bt(h, l)]), h = l & 32 ? this[d] : b.$hostElement$[d], tt(this, d, h, e);
              return;
            }
            {
              tt(this, d, h, e);
              return;
            }
          }
        } });
      }
    }));
    {
      const d = /* @__PURE__ */ new Map();
      o.attributeChangedCallback = function(l, c, u) {
        z.jmp((() => {
          var h;
          const b = d.get(l), _ = q(this);
          if (this.hasOwnProperty(b) && Y.lazyLoad, o.hasOwnProperty(b) && typeof this[b] == "number" && this[b] == u)
            return;
          if (b == null) {
            const D = _?.o;
            if (_ && D && !(D & 8) && u !== c) {
              const $ = this, P = (h = e.H) == null ? void 0 : h[l];
              P?.forEach(((R) => {
                const [[le, L]] = Object.entries(R);
                $[le] != null && (D & 128 || L & 1) && $[le].call($, u, c, l);
              }));
            }
            return;
          }
          const v = n.find((([D]) => D === b)), k = v ? v[1][0] : 0, E = k & 4;
          if (k & 512 && k & 8 && !Pe(this[b]) && Kr(this[b]) === u)
            return;
          const I = E && u === null && this[b] === void 0;
          E && (u = !(u === null || u === "false"));
          const w = Object.getOwnPropertyDescriptor(o, b);
          !I && u != this[b] && (!w.get || w.set) && (this[b] = u);
        }));
      }, s.observedAttributes = Array.from(/* @__PURE__ */ new Set([...Object.keys((i = e.H) != null ? i : {}), ...n.filter((([l, c]) => c[0] & 31)).map((([l, c]) => {
        var u;
        const h = c[1] || l;
        return d.set(h, l), c[0] & 512 && ((u = e.B) == null || u.push([l, h])), h;
      }))]));
    }
  }
  return s;
}, at = async (s, e, t, r) => {
  let i;
  try {
    if ((e.o & 32) === 0) {
      e.o |= 32, e.o &= -1025;
      {
        i = s.constructor;
        const d = s.localName;
        customElements.whenDefined(d).then((() => e.o |= 128));
      }
      if (i && i.style) {
        let d;
        typeof i.style == "string" && (d = i.style);
        const l = qe(t);
        if (!Ve.has(l) || Y.hotModuleReplacement) {
          const c = G("registerStyles", t.m);
          vr(l, d, !!(t.o & 1)), c();
        }
      }
    }
    const o = e.V, n = () => Be(e, !0);
    o && o["s-rc"] ? o["s-rc"].push(n) : n();
  } catch (o) {
    X(o, s), e.F && (e.F(), e.F = void 0), e.h && !(e.o & 1024) && e.h(s);
  }
}, Gr = (s, e) => {
}, Xr = (s) => {
  if ((z.o & 1) === 0) {
    const e = q(s);
    if (!e)
      return;
    const t = e.t, r = G("connectedCallback", t.m);
    if (e.o & 1)
      sa(s, e, t.J), e?.W || (e.o & 1024 ? setTimeout((() => at(s, e, t)), Ka) : e?.v && e.v.then((() => Gr())));
    else {
      e.o |= 1;
      let i;
      if (i = s.getAttribute(he), i) {
        if (t.o & 2) {
          const o = qe(t);
          s["s-sc"] = o;
        }
        Cr(s, t.m, i, e);
      }
      i || t.o & 12 && Jr(s);
      {
        let o = s;
        for (; o = o.parentNode || o.host; )
          if (o.nodeType === 1 && o.hasAttribute("s-id") && o["s-p"] || o["s-p"]) {
            ea(e, e.V = o);
            break;
          }
      }
      t.i && Object.entries(t.i).map((([o, [n]]) => {
        if (n & 31 && Object.prototype.hasOwnProperty.call(s, o)) {
          const d = s[o];
          delete s[o], s[o] = d;
        }
      })), at(s, e, t);
    }
    r();
  }
}, Jr = (s) => {
  if (!x.document)
    return;
  const e = s["s-cr"] = x.document.createComment("");
  e["s-cn"] = !0, j(s, e, s.firstChild);
}, Qr = async (s) => {
  if ((z.o & 1) === 0) {
    const e = q(s);
    e?.Z && (e.Z.map(((t) => t())), e.Z = void 0);
  }
  U.has(s) && U.delete(s), s.shadowRoot && U.has(s.shadowRoot) && U.delete(s.shadowRoot);
}, g = (s, e) => {
  const t = { o: e[0], m: e[1] };
  try {
    t.i = e[2], t.J = e[3], t.H = Wt(s.H), t.q = s.q, t.Y = s.Y, t.B = [], !(t.o & 1) && t.o & 256 ? Qa(s.prototype) : qt(s.prototype);
    const r = s.prototype.connectedCallback, i = s.prototype.disconnectedCallback;
    return Object.assign(s.prototype, { __hasHostListenerAttached: !1, __registerHost() {
      qa(this, t);
    }, connectedCallback() {
      if (!this.__hasHostListenerAttached) {
        const o = q(this);
        if (!o)
          return;
        sa(this, o, t.J), this.__hasHostListenerAttached = !0;
      }
      Xr(this), r && r.call(this);
    }, disconnectedCallback() {
      Qr(this), i && i.call(this);
    }, __attachShadow() {
      this.shadowRoot = this;
    } }), Object.defineProperty(s, "is", { value: t.m, configurable: !0 }), Yr(s, t);
  } catch (r) {
    return X(r), s;
  }
}, sa = (s, e, t, r) => {
  t && x.document && t.map((([i, o, n]) => {
    const d = s, l = ei(e, n), c = si(i);
    z.ael(d, o, l, c), (e.Z = e.Z || []).push((() => z.rel(d, o, l, c)));
  }));
}, ei = (s, e) => (t) => {
  try {
    s.$hostElement$[e](t);
  } catch (r) {
    X(r, s.$hostElement$);
  }
}, si = (s) => Ga ? { passive: (s & 1) !== 0, capture: (s & 2) !== 0 } : (s & 2) !== 0;
const _e = ["neutral", "primary", "success", "warning", "danger", "info", "tertiary", "orange", "strong"];
function ti(s, e) {
  return `badge badge--${_e.includes(s) ? s : "neutral"} badge--${e === "sm" ? "sm" : "md"}`;
}
function C(s) {
  if (!s) return [];
  let e;
  try {
    e = JSON.parse(s);
  } catch {
    return [];
  }
  return Array.isArray(e) ? e.filter(((t) => typeof t == "object" && t !== null)) : [];
}
function F(s) {
  return typeof s == "string" && s.trim() !== "" ? s : void 0;
}
function Re(s) {
  const e = F(s.label), t = F(s.href);
  if (e === void 0 || t === void 0) return;
  const r = F(s.icon);
  return { label: e, href: t, ...r === void 0 ? {} : { icon: r }, ...s.external === !0 ? { external: !0 } : {} };
}
function ye(s) {
  return C(s).map(Re).filter(((e) => e !== void 0));
}
function Ls(s) {
  const e = [];
  for (const t of C(s)) {
    const r = F(t.label);
    if (r === void 0) continue;
    const i = Array.isArray(t.children) ? t.children.filter(((d) => typeof d == "object" && d !== null)).map(Re).filter(((d) => d !== void 0)) : [], o = F(t.href);
    if (o === void 0 && i.length === 0) continue;
    const n = F(t.icon);
    e.push({ label: r, ...o === void 0 ? {} : { href: o }, ...n === void 0 ? {} : { icon: n }, ...t.iconOnly === !0 && n !== void 0 ? { iconOnly: !0 } : {}, ...t.current === !0 ? { current: !0 } : {}, ...i.length > 0 ? { children: i } : {} });
  }
  return e;
}
function ai(s) {
  if (typeof s != "object" || s === null || Array.isArray(s)) return;
  const e = s, t = F(e.label);
  if (t === void 0) return;
  const r = F(e.tone), i = r !== void 0 && _e.includes(r);
  return { label: t, ...i ? { tone: r } : {} };
}
function ri(s) {
  const e = [];
  for (const t of C(s)) {
    const r = F(t.title);
    if (r === void 0) continue;
    const i = F(t.description), o = ai(t.badge), n = Array.isArray(t.links) ? t.links.filter(((d) => typeof d == "object" && d !== null)).map(Re).filter(((d) => d !== void 0)) : [];
    e.push({ title: r, ...i === void 0 ? {} : { description: i }, ...o === void 0 ? {} : { badge: o }, ...n.length > 0 ? { links: n } : {} });
  }
  return e;
}
function ii(s) {
  const e = [];
  for (const t of C(s)) {
    const r = F(t.heading);
    if (r === void 0) continue;
    const i = Array.isArray(t.links) ? t.links.filter(((o) => typeof o == "object" && o !== null)).map(Re).filter(((o) => o !== void 0)) : [];
    i.length !== 0 && e.push({ heading: r, links: i, split: t.split === !0 });
  }
  return e;
}
function Ms(s, e) {
  if (s === "/") return e === "/";
  const t = s.replace(/[?#].*$/, "");
  return t === "" || t === "/" ? !1 : e === t || e.startsWith(`${t}/`);
}
const Hs = "0 0 24 24", ge = { "chevron-down": "M6 9l6 6 6-6", "chevron-right": "M9 6l6 6-6 6", "arrow-right": "M5 12h14M13 6l6 6-6 6", "arrow-left": "M19 12H5M11 6l-6 6 6 6", "external-link": "M14 4h6v6M20 4l-9 9M18 13v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h6", calendar: "M4 6h16v14H4zM4 10h16M8 3v4M16 3v4", tag: "M20 12l-8 8-9-9V4h7l10 8zM8 8h.01", search: "M11 4a7 7 0 1 1 0 14 7 7 0 0 1 0-14zM20 20l-4-4", plus: "M12 5v14M5 12h14", minus: "M5 12h14", user: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0", phone: "M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1-9.4 0-17-7.6-17-17 0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.2 2.2z", mail: "M3 6h18v12H3zM3 7l9 6 9-6", bell: "M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 21h4", chat: "M4 5h16v11H8l-4 4z", check: "M5 12l5 5L20 7", close: "M6 6l12 12M18 6L6 18", info: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 11v5M12 8h.01", logout: "M15 17l5-5-5-5M20 12H8M12 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7", shield: "M12 3l8 3v6c0 5-3.5 8.5-8 9-4.5-.5-8-4-8-9V6z", "check-circle": "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM8 12l3 3 5-6", share: "M4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7M12 3v12M8 7l4-4 4 4", home: "M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10", "map-pin": "M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11zM12 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4z", "alert-triangle": "M12 3l10 17H2zM12 10v4M12 17h.01", briefcase: "M3 8h18v12H3zM9 8V5h6v3M3 13h18", car: "M5 11l2-5h10l2 5M4 11h16v6H4zM7 17v2M17 17v2M8 14h.01M16 14h.01", sparkles: "M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z", star: "M12 3l2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3 6.4 20.2l1.1-6.2L3 9.6l6.2-.9z", flame: "M12 3c1 3 4 4.5 4 9a4 4 0 0 1-8 0c0-1.5.5-2.5 1.2-3.3.3 1.3 1 2 1.8 2.3C11 8.5 10.5 5.5 12 3z", "thumbs-up": "M7 11v10H3V11zM7 11l4-8a2 2 0 0 1 2 2v4h5a2 2 0 0 1 2 2.3l-1.4 7A2 2 0 0 1 16.6 20H7", "thumbs-down": "M17 13V3h4v10zM17 13l-4 8a2 2 0 0 1-2-2v-4H6a2 2 0 0 1-2-2.3l1.4-7A2 2 0 0 1 7.4 4H17", "alert-circle": "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 8v5M12 16h.01", "file-text": "M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6", bookmark: "M6 3h12v18l-6-4-6 4z", heart: "M12 20.5l-1.3-1.2C6.2 15.2 3 12.3 3 8.7 3 5.9 5.2 3.7 8 3.7c1.6 0 3.1.7 4 1.9.9-1.2 2.4-1.9 4-1.9 2.8 0 5 2.2 5 5 0 3.6-3.2 6.5-7.7 10.6z", clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2", cash: "M3 7h18v10H3zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 10h.01M18 14h.01", bank: "M3 10l9-6 9 6H3zM5 10v7M9 10v7M15 10v7M19 10v7M3 21h18", tractor: "M4 15a3 3 0 1 0 6 0 3 3 0 0 0-6 0zM15 17a2 2 0 1 0 4 0 2 2 0 0 0-4 0zM10 15h5M7 12V7h6l2 5M13 7V4h4M17 17v-5h-4", users: "M9 12a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2 21a7 7 0 0 1 14 0M16 5a3.5 3.5 0 0 1 0 7M22 21a7 7 0 0 0-5-6.7", flask: "M9 3h6M10 3v6l-6 9a2 2 0 0 0 1.7 3h12.6a2 2 0 0 0 1.7-3l-6-9V3M7 15h10", megaphone: "M3 10v4h3l7 4V6l-7 4zM17 9a4 4 0 0 1 0 6M6 14v5", masks: "M3 5c3 0 5 1 5 4v3a4 4 0 0 1-8 0V9c0-3 1-4 3-4zM5 12h1M21 8c-3 0-5 1-5 4v3a4 4 0 0 0 8 0v-3c0-3-1-4-3-4zM18 15h1M8 10c1 0 2 1 2 2", book: "M4 4h6a2 2 0 0 1 2 2v14a2 2 0 0 0-2-2H4zM20 4h-6a2 2 0 0 0-2 2v14a2 2 0 0 1 2-2h6z", building: "M4 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16M16 9h3a1 1 0 0 1 1 1v11M2 21h20M8 7h2M8 11h2M8 15h2M12 7h.01M12 11h.01M12 15h.01", coins: "M9 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10zM15 12.3A5 5 0 1 1 11.7 22M9 7h.01M6 16l-2 2 2 2M18 8l2-2-2-2", scale: "M12 3v18M5 21h14M12 6l6 2-3 7a3 3 0 0 1-6 0zM12 6L6 8l3 7", droplet: "M12 3c3 4.5 6 7.5 6 11a6 6 0 0 1-12 0c0-3.5 3-6.5 6-11z", medkit: "M3 8h18v12H3zM9 8V5h6v3M12 11v6M9 14h6", "id-card": "M3 5h18v14H3zM7 10a2 2 0 1 0 4 0 2 2 0 0 0-4 0zM5 16a4 4 0 0 1 8 0M14 10h4M14 13h4", contrast: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 3v18a9 9 0 0 0 0-18z", hand: "M8 11V5a1.5 1.5 0 0 1 3 0v5M11 10V4a1.5 1.5 0 0 1 3 0v6M14 10V6a1.5 1.5 0 0 1 3 0v8a6 6 0 0 1-6 6h-1a6 6 0 0 1-5-2.7L3 13a1.5 1.5 0 0 1 2.5-1.6L8 13V7a1.5 1.5 0 0 1 0 0", menu: "M4 7h16M4 12h16M4 17h16", sort: "M4 7h16M4 12h10M4 17h5", smartphone: "M7 3h10v18H7zM11 18h2", sun: "M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10zM12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4", moon: "M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z", facebook: "M14 21v-8h3l.5-3.5H14V7.5c0-1 .3-1.7 1.8-1.7H18V2.7A25 25 0 0 0 15.3 2.5c-2.8 0-4.6 1.7-4.6 4.8v2.2H7.5V13h3.2v8", "x-social": "M4 4l16 16M20 4L4 20", instagram: "M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM17.5 6.5h.01", tiktok: "M13 3v11a3 3 0 1 1-3-3M13 3a5 5 0 0 0 5 5", youtube: "M3 8a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3zM10 9l5 3-5 3z", whatsapp: "M4 20l1.3-3.8A8 8 0 1 1 8 19.3zM9 8.5c0 3 2.5 5.5 5.5 6.5l1.5-1.5-2-1-1 1a5 5 0 0 1-2.5-2.5l1-1-1-2z", telegram: "M21 4L3 11l6 2 2 6 3-4 5 4zM9 13l9-7", globe: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18", refresh: "M20 12a8 8 0 1 1-2.3-5.7M20 4v5h-5", filter: "M4 5h16l-6 8v6l-4-2v-4z", "filter-lines": "M4 7h16M7 12h10M10 17h4", "filter-clear": "M8 7h12M6 12h12M4 17h12", map: "M3 6.5l6-2.5 6 2.5 6-2.5v13.5l-6 2.5-6-2.5-6 2.5zM9 4v13.5M15 6.5V20", "more-horizontal": "M6 12h.01M12 12h.01M18 12h.01", "arrow-up-right": "M7 17L17 7M8 7h9v9", "home-solid": "M9.375 21.4302H3.5294V12H0L11.7463 1.4118L23.4926 12H19.9632V21.4302H14.1176V14.3713H9.375V21.4302Z", "home-health-solid": "M10.3125 17.5556H13.6875V14.7778H16.5V11.4444H13.6875V8.6667H10.3125V11.4444H7.5V14.7778H10.3125V17.5556ZM3 22V8.6667L12 2L21 8.6667V22H3ZM5.25 19.7778H18.75V9.7778L12 4.7778L5.25 9.7778V19.7778Z", "home-filled-solid": "M4 21V9L12 3L20 9V21H14V14H10V21H4Z", "grid-view-solid": "M3 11V3H11V11H3ZM3 21V13H11V21H3ZM13 11V3H21V11H13ZM13 21V13H21V21H13Z", "wallet-solid": "M4.5 21C3.95 21 3.4792 20.8042 3.0875 20.4125C2.6958 20.0208 2.5 19.55 2.5 19V5C2.5 4.45 2.6958 3.9792 3.0875 3.5875C3.4792 3.1958 3.95 3 4.5 3H18.5C19.05 3 19.5208 3.1958 19.9125 3.5875C20.3042 3.9792 20.5 4.45 20.5 5H12.5C11.3167 5 10.3542 5.3708 9.6125 6.1125C8.8708 6.8542 8.5 7.8167 8.5 9V15C8.5 16.1833 8.8708 17.1458 9.6125 17.8875C10.3542 18.6292 11.3167 19 12.5 19H20.5C20.5 19.55 20.3042 20.0208 19.9125 20.4125C19.5208 20.8042 19.05 21 18.5 21H4.5ZM12.5 17C11.95 17 11.4792 16.8042 11.0875 16.4125C10.6958 16.0208 10.5 15.55 10.5 15V9C10.5 8.45 10.6958 7.9792 11.0875 7.5875C11.4792 7.1958 11.95 7 12.5 7H19.5C20.05 7 20.5208 7.1958 20.9125 7.5875C21.3042 7.9792 21.5 8.45 21.5 9V15C21.5 15.55 21.3042 16.0208 20.9125 16.4125C20.5208 16.8042 20.05 17 19.5 17H12.5ZM16.575 13.075C16.8583 12.7917 17 12.4333 17 12C17 11.5667 16.8583 11.2083 16.575 10.925C16.2917 10.6417 15.9333 10.5 15.5 10.5C15.0667 10.5 14.7083 10.6417 14.425 10.925C14.1417 11.2083 14 11.5667 14 12C14 12.4333 14.1417 12.7917 14.425 13.075C14.7083 13.3583 15.0667 13.5 15.5 13.5C15.9333 13.5 16.2917 13.3583 16.575 13.075Z", "person-outlined-solid": "M9.175 10.825C8.3917 10.0417 8 9.1 8 8C8 6.9 8.3917 5.9583 9.175 5.175C9.9583 4.3917 10.9 4 12 4C13.1 4 14.0417 4.3917 14.825 5.175C15.6083 5.9583 16 6.9 16 8C16 9.1 15.6083 10.0417 14.825 10.825C14.0417 11.6083 13.1 12 12 12C10.9 12 9.9583 11.6083 9.175 10.825ZM4 20V17.2C4 16.6333 4.1458 16.1125 4.4375 15.6375C4.7292 15.1625 5.1167 14.8 5.6 14.55C6.6333 14.0333 7.6833 13.6458 8.75 13.3875C9.8167 13.1292 10.9 13 12 13C13.1 13 14.1833 13.1292 15.25 13.3875C16.3167 13.6458 17.3667 14.0333 18.4 14.55C18.8833 14.8 19.2708 15.1625 19.5625 15.6375C19.8542 16.1125 20 16.6333 20 17.2V20H4ZM6 18H18V17.2C18 17.0167 17.9542 16.85 17.8625 16.7C17.7708 16.55 17.65 16.4333 17.5 16.35C16.6 15.9 15.6917 15.5625 14.775 15.3375C13.8583 15.1125 12.9333 15 12 15C11.0667 15 10.1417 15.1125 9.225 15.3375C8.3083 15.5625 7.4 15.9 6.5 16.35C6.35 16.4333 6.2292 16.55 6.1375 16.7C6.0458 16.85 6 17.0167 6 17.2V18ZM13.4125 9.4125C13.8042 9.0208 14 8.55 14 8C14 7.45 13.8042 6.9792 13.4125 6.5875C13.0208 6.1958 12.55 6 12 6C11.45 6 10.9792 6.1958 10.5875 6.5875C10.1958 6.9792 10 7.45 10 8C10 8.55 10.1958 9.0208 10.5875 9.4125C10.9792 9.8042 11.45 10 12 10C12.55 10 13.0208 9.8042 13.4125 9.4125Z", "verified-user-outlined-solid": "M10.95 15.55L16.6 9.9L15.175 8.475L10.95 12.7L8.85 10.6L7.425 12.025L10.95 15.55ZM12 22C9.6833 21.4167 7.7708 20.0875 6.2625 18.0125C4.7542 15.9375 4 13.6333 4 11.1V5L12 2L20 5V11.1C20 13.6333 19.2458 15.9375 17.7375 18.0125C16.2292 20.0875 14.3167 21.4167 12 22ZM12 19.9C13.7333 19.35 15.1667 18.25 16.3 16.6C17.4333 14.95 18 13.1167 18 11.1V6.375L12 4.125L6 6.375V11.1C6 13.1167 6.5667 14.95 7.7 16.6C8.8333 18.25 10.2667 19.35 12 19.9Z", "settings-outlined-solid": "M8.8 22L8.4 18.8C8.1833 18.7167 7.9792 18.6167 7.7875 18.5C7.5958 18.3833 7.4083 18.2583 7.225 18.125L4.25 19.375L1.5 14.625L4.075 12.675C4.0583 12.5583 4.05 12.4458 4.05 12.3375V11.6625C4.05 11.5542 4.0583 11.4417 4.075 11.325L1.5 9.375L4.25 4.625L7.225 5.875C7.4083 5.7417 7.6 5.6167 7.8 5.5C8 5.3833 8.2 5.2833 8.4 5.2L8.8 2H14.3L14.7 5.2C14.9167 5.2833 15.1208 5.3833 15.3125 5.5C15.5042 5.6167 15.6917 5.7417 15.875 5.875L18.85 4.625L21.6 9.375L19.025 11.325C19.0417 11.4417 19.05 11.5542 19.05 11.6625V12.3375C19.05 12.4458 19.0333 12.5583 19 12.675L21.575 14.625L18.825 19.375L15.875 18.125C15.6917 18.2583 15.5 18.3833 15.3 18.5C15.1 18.6167 14.9 18.7167 14.7 18.8L14.3 22H8.8ZM10.55 20H12.525L12.875 17.35C13.3917 17.2167 13.8708 17.0208 14.3125 16.7625C14.7542 16.5042 15.1583 16.1917 15.525 15.825L18 16.85L18.975 15.15L16.825 13.525C16.9083 13.2917 16.9667 13.0458 17 12.7875C17.0333 12.5292 17.05 12.2667 17.05 12C17.05 11.7333 17.0333 11.4708 17 11.2125C16.9667 10.9542 16.9083 10.7083 16.825 10.475L18.975 8.85L18 7.15L15.525 8.2C15.1583 7.8167 14.7542 7.4958 14.3125 7.2375C13.8708 6.9792 13.3917 6.7833 12.875 6.65L12.55 4H10.575L10.225 6.65C9.7083 6.7833 9.2292 6.9792 8.7875 7.2375C8.3458 7.4958 7.9417 7.8083 7.575 8.175L5.1 7.15L4.125 8.85L6.275 10.45C6.1917 10.7 6.1333 10.95 6.1 11.2C6.0667 11.45 6.05 11.7167 6.05 12C6.05 12.2667 6.0667 12.525 6.1 12.775C6.1333 13.025 6.1917 13.275 6.275 13.525L4.125 15.15L5.1 16.85L7.575 15.8C7.9417 16.1833 8.3458 16.5042 8.7875 16.7625C9.2292 17.0208 9.7083 17.2167 10.225 17.35L10.55 20ZM11.6 15.5C12.5667 15.5 13.3917 15.1583 14.075 14.475C14.7583 13.7917 15.1 12.9667 15.1 12C15.1 11.0333 14.7583 10.2083 14.075 9.525C13.3917 8.8417 12.5667 8.5 11.6 8.5C10.6167 8.5 9.7875 8.8417 9.1125 9.525C8.4375 10.2083 8.1 11.0333 8.1 12C8.1 12.9667 8.4375 13.7917 9.1125 14.475C9.7875 15.1583 10.6167 15.5 11.6 15.5Z", "logout-outlined-solid": "M5 21C4.45 21 3.9792 20.8042 3.5875 20.4125C3.1958 20.0208 3 19.55 3 19V15H5V19H19V5H5V9H3V5C3 4.45 3.1958 3.9792 3.5875 3.5875C3.9792 3.1958 4.45 3 5 3H19C19.55 3 20.0208 3.1958 20.4125 3.5875C20.8042 3.9792 21 4.45 21 5V19C21 19.55 20.8042 20.0208 20.4125 20.4125C20.0208 20.8042 19.55 21 19 21H5ZM10.5 17L9.1 15.55L11.65 13H3V11H11.65L9.1 8.45L10.5 7L15.5 12L10.5 17Z", "download-solid": "M12 15.3333L7.8333 11.1667L9 9.9583L11.1667 12.125V5.3333H12.8333V12.125L15 9.9583L16.1666 11.1667L12 15.3333ZM7 18.6666C6.5417 18.6666 6.1493 18.5034 5.8229 18.177C5.4965 17.8507 5.3333 17.4583 5.3333 17V14.5H7V17H17V14.5H18.6666V17C18.6666 17.4583 18.5034 17.8507 18.177 18.177C17.8507 18.5034 17.4583 18.6666 17 18.6666H7Z", "administracao-publica-solid": "M11.7 0.8L21.85 6.15V8.3H1.6V6.15L11.7 0.8ZM16.5 10.4H19.7V17.9H16.5V10.4ZM1.6 23.2V20H21.85V23.2H1.6ZM10.1 10.4H13.3V17.9H10.1V10.4ZM3.7 10.4H6.9V17.9H3.7V10.4Z", "agronegocio-e-meio-ambiente-solid": "M19.75 12.6C18.9166 12.6 18.15 12.8 17.45 13.2C16.7834 13.5666 16.2334 14.0666 15.8 14.7C15.3666 15.3334 15.1 16.05 15 16.85H11.65C11.6834 16.6834 11.7 16.5166 11.7 16.35C11.7334 16.15 11.75 15.9666 11.75 15.8C11.75 14.9666 11.6 14.2 11.3 13.5C11 12.7666 10.6 12.1166 10.1 11.55H10.7C11.2666 11.55 11.75 11.35 12.15 10.95C12.5834 10.5167 12.8 10 12.8 9.4V6.95L11.7 5.85L10.2 7.35L9.4 6.55L13.2 2.8L13.95 3.55L12.45 5.05L13.55 6.2H20.3C20.8666 6.2 21.35 6.4167 21.75 6.85C22.1834 7.25 22.4 7.75 22.4 8.35V13.4C22.0334 13.1666 21.6166 12.9834 21.15 12.85C20.7166 12.6834 20.25 12.6 19.75 12.6ZM19.75 13.65C20.45 13.65 21.0666 13.8334 21.6 14.2C22.1666 14.5334 22.6166 14.9834 22.95 15.55C23.3166 16.0834 23.5 16.7 23.5 17.4C23.5 18.1 23.3166 18.7334 22.95 19.3C22.6166 19.8334 22.1666 20.2834 21.6 20.65C21.0666 20.9834 20.45 21.15 19.75 21.15C19.05 21.15 18.4166 20.9834 17.85 20.65C17.3166 20.2834 16.8666 19.8334 16.5 19.3C16.1666 18.7334 16 18.1 16 17.4C16 16.7 16.1666 16.0834 16.5 15.55C16.8666 14.9834 17.3166 14.5334 17.85 14.2C18.4166 13.8334 19.05 13.65 19.75 13.65ZM19.75 19C20.1834 19 20.55 18.85 20.85 18.55C21.1834 18.2166 21.35 17.8334 21.35 17.4C21.35 16.9666 21.1834 16.6 20.85 16.3C20.55 15.9666 20.1834 15.8 19.75 15.8C19.3166 15.8 18.9334 15.9666 18.6 16.3C18.3 16.6 18.15 16.9666 18.15 17.4C18.15 17.8334 18.3 18.2166 18.6 18.55C18.9334 18.85 19.3166 19 19.75 19ZM3.2 9.4C2.9333 9.4 2.6833 9.3 2.45 9.1C2.25 8.8667 2.15 8.6167 2.15 8.35C2.15 8.05 2.25 7.8 2.45 7.6C2.6833 7.3667 2.9333 7.25 3.2 7.25H6.4C7 7.25 7.5 7.4667 7.9 7.9C8.3334 8.3 8.55 8.8 8.55 9.4H3.2ZM9.45 14.55L10.4 14.2C10.5 14.4334 10.5666 14.7 10.6 15C10.6666 15.2666 10.7 15.5334 10.7 15.8C10.7 16.4666 10.5666 17.1166 10.3 17.75L9.35 17.3L9.15 17.8L10.1 18.2C9.5 19.3666 8.6334 20.2 7.5 20.7L7.1 19.7L6.6 19.9L6.95 20.85C6.7167 20.95 6.45 21.0334 6.15 21.1C5.8833 21.1334 5.6167 21.15 5.35 21.15C4.6833 21.15 4.0333 21.0166 3.4 20.75L3.85 19.8L3.35 19.6L2.95 20.55C1.7833 19.95 0.95 19.0834 0.45 17.95L1.45 17.55L1.25 17.05L0.3 17.4C0.2 17.1666 0.1167 16.9166 0.05 16.65C0.0167 16.35 0 16.0666 0 15.8C0 15.1334 0.1333 14.4834 0.4 13.85L1.35 14.3L1.55 13.8L0.6 13.4C1.2 12.2334 2.0667 11.4 3.2 10.9L3.6 11.9L4.1 11.7L3.75 10.75C3.9833 10.65 4.2333 10.5833 4.5 10.55C4.8 10.4833 5.0833 10.45 5.35 10.45C6.0167 10.45 6.6667 10.5833 7.3 10.85L6.85 11.8L7.35 12L7.75 11.05C8.9166 11.65 9.75 12.5166 10.25 13.65L9.25 14.05L9.45 14.55ZM6.6 18.75C7.1333 18.5166 7.5667 18.1834 7.9 17.75C8.2334 17.2834 8.4334 16.7834 8.5 16.25C8.6 15.6834 8.5334 15.1166 8.3 14.55C8.0666 14.0166 7.7167 13.5834 7.25 13.25C6.8167 12.9166 6.3167 12.7166 5.75 12.65C5.2167 12.55 4.6667 12.6166 4.1 12.85C3.5667 13.0834 3.1333 13.4334 2.8 13.9C2.4667 14.3334 2.25 14.8334 2.15 15.4C2.0833 15.9334 2.1667 16.4834 2.4 17.05C2.6333 17.5834 2.9667 18.0166 3.4 18.35C3.8667 18.6834 4.3667 18.9 4.9 19C5.4667 19.0666 6.0333 18.9834 6.6 18.75Z", "assistencia-social-cidadania-e-habitacao-solid": "M5.7 12.85C5.9667 12.3834 6.4333 12 7.1 11.7C7.7667 11.3666 8.5166 11.1167 9.35 10.95C10.2166 10.7833 11.0166 10.7 11.75 10.7C12.4834 10.7 13.2666 10.7833 14.1 10.95C14.9666 11.1167 15.7334 11.3666 16.4 11.7C17.0666 12 17.5334 12.3666 17.8 12.8C16.7334 12.8334 15.8666 13.3166 15.2 14.25C14.8 14.8166 14.3 15.25 13.7 15.55C13.1 15.85 12.45 16 11.75 16C11.05 16 10.4 15.85 9.8 15.55C9.2 15.25 8.7 14.8166 8.3 14.25C7.6333 13.3166 6.7667 12.85 5.7 12.85ZM3.2 12.8C2.6333 12.8 2.1 12.6666 1.6 12.4C1.1333 12.1 0.75 11.7166 0.45 11.25C0.15 10.75 0 10.2 0 9.6C0 9.0333 0.15 8.5167 0.45 8.05C0.75 7.55 1.1333 7.15 1.6 6.85C2.1 6.55 2.6333 6.4 3.2 6.4C3.8 6.4 4.3333 6.55 4.8 6.85C5.3 7.15 5.6833 7.55 5.95 8.05C6.25 8.5167 6.4 9.0333 6.4 9.6C6.4 10.2 6.25 10.75 5.95 11.25C5.6833 11.7166 5.3 12.1 4.8 12.4C4.3333 12.6666 3.8 12.8 3.2 12.8ZM20.3 12.8C19.7 12.8 19.15 12.6666 18.65 12.4C18.1834 12.1 17.8 11.7166 17.5 11.25C17.2334 10.75 17.1 10.2 17.1 9.6C17.1 9.0333 17.2334 8.5167 17.5 8.05C17.8 7.55 18.1834 7.15 18.65 6.85C19.15 6.55 19.7 6.4 20.3 6.4C20.8666 6.4 21.3834 6.55 21.85 6.85C22.35 7.15 22.75 7.55 23.05 8.05C23.35 8.5167 23.5 9.0333 23.5 9.6C23.5 10.2 23.35 10.75 23.05 11.25C22.75 11.7166 22.35 12.1 21.85 12.4C21.3834 12.6666 20.8666 12.8 20.3 12.8ZM11.75 9.6C11.15 9.6 10.6 9.4667 10.1 9.2C9.6334 8.9 9.25 8.5167 8.95 8.05C8.6834 7.55 8.55 7 8.55 6.4C8.55 5.8333 8.6834 5.3167 8.95 4.85C9.25 4.35 9.6334 3.95 10.1 3.65C10.6 3.35 11.15 3.2 11.75 3.2C12.35 3.2 12.8834 3.35 13.35 3.65C13.85 3.95 14.2334 4.35 14.5 4.85C14.8 5.3167 14.95 5.8333 14.95 6.4C14.95 7 14.8 7.55 14.5 8.05C14.2334 8.5167 13.85 8.9 13.35 9.2C12.8834 9.4667 12.35 9.6 11.75 9.6ZM21.35 13.9C21.95 13.9 22.45 14.1166 22.85 14.55C23.2834 14.95 23.5 15.4334 23.5 16V20.3H16V17.85C15.4 18.2834 14.7334 18.6166 14 18.85C13.2666 19.0834 12.5166 19.2 11.75 19.2C10.9834 19.2 10.2334 19.0834 9.5 18.85C8.7666 18.6166 8.1 18.2834 7.5 17.85V20.3H0V16C0 15.4334 0.2 14.95 0.6 14.55C1.0333 14.1166 1.55 13.9 2.15 13.9H5.65C6.0167 13.9 6.35 13.9834 6.65 14.15C6.95 14.3166 7.2167 14.55 7.45 14.85C7.9833 15.6166 8.6334 16.1834 9.4 16.55C10.2 16.9166 10.9834 17.1 11.75 17.1C12.4834 17.1 13.1166 17 13.65 16.8C14.1834 16.5666 14.6166 16.3 14.95 16C15.3166 15.7 15.5834 15.45 15.75 15.25C15.95 15.0166 16.05 14.8834 16.05 14.85C16.25 14.6166 16.5 14.4 16.8 14.2C17.1 14 17.45 13.9 17.85 13.9H21.35Z", "ciencia-e-tecnologia-solid": "M20.1 18.6C20.3 18.8334 20.3834 19.0834 20.35 19.35C20.3166 19.5834 20.2 19.8 20 20C19.8 20.2 19.55 20.3 19.25 20.3H4.35C4.05 20.3 3.8 20.2 3.6 20C3.4 19.8 3.2833 19.5834 3.25 19.35C3.2167 19.0834 3.3 18.8334 3.5 18.6L9.65 10.35V5.9L8.25 4.1C8.0833 3.9 8.05 3.7 8.15 3.5C8.25 3.3 8.4167 3.2 8.65 3.2H14.95C15.1834 3.2 15.35 3.3 15.45 3.5C15.55 3.7 15.5166 3.9 15.35 4.1L13.95 5.9V10.35L20.1 18.6Z", "comunicacao-e-transparencia-solid": "M18.25 10.7H22.5V12.8H18.25V10.7ZM16.1 17.75C16.3334 17.45 16.55 17.1666 16.75 16.9C16.9834 16.6 17.2 16.3 17.4 16C17.9 16.4 18.45 16.8334 19.05 17.3C19.6834 17.7666 20.2666 18.2 20.8 18.6C20.6 18.8666 20.3834 19.15 20.15 19.45C19.95 19.7166 19.75 20 19.55 20.3C19.0166 19.9 18.4334 19.4666 17.8 19C17.2 18.5334 16.6334 18.1166 16.1 17.75ZM20.8 4.9C20.2666 5.3 19.6834 5.7333 19.05 6.2C18.45 6.6667 17.9 7.1 17.4 7.5C17.2 7.2 16.9834 6.9167 16.75 6.65C16.55 6.35 16.3334 6.0667 16.1 5.8C16.6334 5.4 17.2 4.9667 17.8 4.5C18.4334 4.0333 19.0166 3.6 19.55 3.2C19.75 3.5 19.95 3.8 20.15 4.1C20.3834 4.3667 20.6 4.6333 20.8 4.9ZM3.3 8.55H7.6L12.9 5.35V18.15L7.6 14.95H6.5V19.2H4.4V14.95H3.3C2.7333 14.95 2.2333 14.75 1.8 14.35C1.4 13.9166 1.2 13.4 1.2 12.8V10.7C1.2 10.1 1.4 9.6 1.8 9.2C2.2333 8.7667 2.7333 8.55 3.3 8.55ZM15.6 11.75C15.6 12.45 15.45 13.1166 15.15 13.75C14.85 14.35 14.4666 14.8666 14 15.3V8.2C14.4666 8.6333 14.85 9.1667 15.15 9.8C15.45 10.4 15.6 11.05 15.6 11.75Z", "cultura-esporte-e-turismo-solid": "M18.55 6.7C18.75 6.9 19 7 19.3 7C19.6 7 19.85 6.9 20.05 6.7C20.2834 6.5 20.4 6.25 20.4 5.95C20.4 5.65 20.2834 5.4 20.05 5.2C19.85 5 19.6 4.9 19.3 4.9C19 4.9 18.75 5 18.55 5.2C18.35 5.4 18.25 5.65 18.25 5.95C18.25 6.25 18.35 6.5 18.55 6.7ZM13.2 6.7C13.4334 6.9 13.7 7 14 7C14.3 7 14.55 6.9 14.75 6.7C14.95 6.5 15.05 6.25 15.05 5.95C15.05 5.65 14.95 5.4 14.75 5.2C14.55 5 14.3 4.9 14 4.9C13.7 4.9 13.4334 5 13.2 5.2C13 5.4 12.9 5.65 12.9 5.95C12.9 6.25 13 6.5 13.2 6.7ZM10.8 1.6H22.5V8.55C22.5 10.1834 21.9334 11.5666 20.8 12.7C19.6666 13.8334 18.2834 14.4 16.65 14.4C15.75 14.4 14.8666 14.1834 14 13.75V10.65H19.3C19.3 10.2166 19.0334 9.85 18.5 9.55C18 9.2167 17.3834 9.05 16.65 9.05C15.9166 9.05 15.2834 9.2167 14.75 9.55C14.25 9.85 14 10.2166 14 10.65V8H10.8V1.6ZM5.15 12.6C4.95 12.3666 4.7 12.25 4.4 12.25C4.1 12.25 3.8333 12.3666 3.6 12.6C3.4 12.8 3.3 13.05 3.3 13.35C3.3 13.65 3.4 13.9 3.6 14.1C3.8333 14.3 4.1 14.4 4.4 14.4C4.7 14.4 4.95 14.3 5.15 14.1C5.35 13.9 5.45 13.65 5.45 13.35C5.45 13.05 5.35 12.8 5.15 12.6ZM10.45 12.6C10.25 12.3666 10 12.25 9.7 12.25C9.4 12.25 9.15 12.3666 8.95 12.6C8.75 12.8 8.65 13.05 8.65 13.35C8.65 13.65 8.75 13.9 8.95 14.1C9.15 14.3 9.4 14.4 9.7 14.4C10 14.4 10.25 14.3 10.45 14.1C10.6834 13.9 10.8 13.65 10.8 13.35C10.8 13.05 10.6834 12.8 10.45 12.6ZM5.15 17.7C5.6833 18 6.3167 18.15 7.05 18.15C7.7833 18.15 8.4 18 8.9 17.7C9.4334 17.3666 9.7 16.9834 9.7 16.55H4.4C4.4 16.9834 4.65 17.3666 5.15 17.7ZM1.2 16V9.05H12.9V16C12.9 17.6334 12.3334 19.0166 11.2 20.15C10.0666 21.2834 8.6833 21.85 7.05 21.85C5.4167 21.85 4.0333 21.2834 2.9 20.15C1.7667 19.0166 1.2 17.6334 1.2 16Z", "educacao-solid": "M19.2 0.8V13.1L13.9 17.9V6.15L19.2 0.8ZM0 6.15C0.8 5.55 1.7167 5.1333 2.75 4.9C3.7833 4.6667 4.8333 4.55 5.9 4.55C6.9333 4.55 7.9667 4.6667 9 4.9C10.0666 5.1333 10.9834 5.55 11.75 6.15V22.7C10.9834 22.1 10.0666 21.6834 9 21.45C7.9667 21.2166 6.9333 21.1 5.9 21.1C5.1 21.1 4.2333 21.2166 3.3 21.45C2.3667 21.65 1.5333 21.9166 0.8 22.25C0.7667 22.25 0.7333 22.2666 0.7 22.3C0.6667 22.3 0.6167 22.3 0.55 22.3C0.4167 22.3 0.2833 22.25 0.15 22.15C0.05 22.05 0 21.9334 0 21.8V6.15ZM23.5 20.55V21.7C23.5 21.8334 23.4334 21.9666 23.3 22.1C23.2 22.2 23.0834 22.25 22.95 22.25C22.85 22.25 22.7666 22.2334 22.7 22.2C21.9334 21.8 21.1166 21.5166 20.25 21.35C19.3834 21.1834 18.5 21.1 17.6 21.1C17 21.1 16.3334 21.1666 15.6 21.3C14.9 21.4334 14.2 21.6334 13.5 21.9C12.8 22.1334 12.2166 22.4 11.75 22.7V20.55C12.2166 20.25 12.8 19.9834 13.5 19.75C14.2 19.4834 14.9 19.2834 15.6 19.15C16.3334 19.0166 17 18.95 17.6 18.95C18.2666 18.95 18.9 19 19.5 19.1C20.1334 19.1666 20.75 19.3 21.35 19.5V5.1C21.75 5.2333 22.1166 5.3833 22.45 5.55C22.8166 5.7167 23.1666 5.9167 23.5 6.15V20.55Z", "empresa-industria-e-comercio-solid": "M19.45 15.2V13.05H17.35V15.2H19.45ZM19.45 19.45V17.35H17.35V19.45H19.45ZM15.2 6.65V4.55H13.05V6.65H15.2ZM15.2 10.95V8.8H13.05V10.95H15.2ZM15.2 15.2V13.05H13.05V15.2H15.2ZM10.95 6.65V4.55H8.8V6.65H10.95ZM10.95 10.95V8.8H8.8V10.95H10.95ZM10.95 15.2V13.05H8.8V15.2H10.95ZM6.65 10.95V8.8H4.55V10.95H6.65ZM6.65 15.2V13.05H4.55V15.2H6.65ZM6.65 19.45V17.35H4.55V19.45H6.65ZM17.35 10.95H21.6V21.6H13.05V17.35H10.95V21.6H2.4V6.65H6.65V2.4H17.35V10.95Z", "financas-e-impostos-solid": "M12.7 10.8C11.7666 10.4666 11.0666 10.1666 10.6 9.9C10.1334 9.6334 9.9 9.25 9.9 8.75C9.9 8.3834 10 8.1 10.2 7.9C10.4334 7.6667 10.7 7.5167 11 7.45C11.3 7.35 11.5666 7.3 11.8 7.3C12.2666 7.3 12.6334 7.4 12.9 7.6C13.2 7.7667 13.4166 7.9667 13.55 8.2C13.7166 8.4 13.8166 8.5666 13.85 8.7L15.55 8C15.4834 7.8333 15.35 7.5833 15.15 7.25C14.95 6.9167 14.6666 6.6 14.3 6.3C13.9334 5.9667 13.4334 5.7333 12.8 5.6V4.3H10.7V5.65C10.0334 5.7833 9.5166 6.0167 9.15 6.35C8.7834 6.6833 8.5166 7.0333 8.35 7.4C8.2166 7.7667 8.1334 8.0834 8.1 8.35C8.0666 8.6166 8.05 8.7666 8.05 8.8C8.05 9.4 8.1666 9.9 8.4 10.3C8.6666 10.7 8.9834 11.0334 9.35 11.3C9.75 11.5666 10.15 11.7834 10.55 11.95C10.95 12.0834 11.3 12.2 11.6 12.3C12.4334 12.6 13.05 12.9166 13.45 13.25C13.85 13.55 14.05 13.9666 14.05 14.5C14.05 15.1 13.8166 15.5334 13.35 15.8C12.8834 16.0666 12.4 16.2 11.9 16.2C11.4334 16.2 11.0334 16.1 10.7 15.9C10.3666 15.7 10.1 15.4666 9.9 15.2C9.7334 14.9 9.6 14.6334 9.5 14.4C9.4334 14.1666 9.3834 14.0166 9.35 13.95L7.6 14.7C7.8333 15.4666 8.15 16.0666 8.55 16.5C8.95 16.9334 9.35 17.25 9.75 17.45C10.15 17.65 10.4666 17.7834 10.7 17.85V19.2H12.8V17.9C12.9334 17.8666 13.15 17.8 13.45 17.7C13.7834 17.6 14.1334 17.4334 14.5 17.2C14.9 16.9666 15.2334 16.6334 15.5 16.2C15.7666 15.7334 15.9 15.15 15.9 14.45C15.9 13.7166 15.6834 13.0334 15.25 12.4C14.8166 11.7666 13.9666 11.2334 12.7 10.8ZM2.15 21.35H0V14.95H6.4V17.1H3.75C4.6167 18.3666 5.75 19.4 7.15 20.2C8.55 20.9666 10.0834 21.35 11.75 21.35C13.0834 21.35 14.3166 21.1 15.45 20.6C16.6166 20.1 17.6334 19.4166 18.5 18.55C19.4 17.65 20.1 16.6334 20.6 15.5C21.1 14.3334 21.35 13.0834 21.35 11.75H23.5C23.5 13.3834 23.1834 14.9166 22.55 16.35C21.95 17.75 21.1166 18.9834 20.05 20.05C18.9834 21.1166 17.7334 21.9666 16.3 22.6C14.9 23.2 13.3834 23.5 11.75 23.5C9.75 23.5 7.9167 23.05 6.25 22.15C4.5833 21.2166 3.2167 20 2.15 18.5V21.35ZM0 11.75C0 10.1166 0.3 8.6 0.9 7.2C1.5333 5.7667 2.3833 4.5167 3.45 3.45C4.5167 2.3833 5.75 1.55 7.15 0.95C8.5834 0.3167 10.1166 0 11.75 0C13.75 0 15.5834 0.4667 17.25 1.4C18.9166 2.3 20.2834 3.5 21.35 5V2.15H23.5V8.55H17.1V6.4H19.75C18.8834 5.1333 17.75 4.1167 16.35 3.35C14.95 2.55 13.4166 2.15 11.75 2.15C10.4166 2.15 9.1666 2.4 8 2.9C6.8667 3.4 5.85 4.1 4.95 5C4.0833 5.8667 3.4 6.8833 2.9 8.05C2.4 9.1834 2.15 10.4166 2.15 11.75H0Z", "justica-e-seguranca-solid": "M12.9 7.8V19.7H22.5V21.85H1.2V19.7H10.8V7.8C9.8334 7.4667 9.1833 6.8167 8.85 5.85H5.45L8.65 13.3C8.65 13.9 8.4833 14.45 8.15 14.95C7.8167 15.4166 7.3667 15.8 6.8 16.1C6.2333 16.3666 5.6 16.5 4.9 16.5C4.2333 16.5 3.6167 16.3666 3.05 16.1C2.4833 15.8 2.0333 15.4166 1.7 14.95C1.3667 14.45 1.2 13.9 1.2 13.3L4.4 5.85H2.25V3.7H8.85C9.05 3.1 9.4166 2.6 9.95 2.2C10.5166 1.8 11.15 1.6 11.85 1.6C12.55 1.6 13.1666 1.8 13.7 2.2C14.2666 2.6 14.65 3.1 14.85 3.7H21.45V5.85H19.3L22.5 13.3C22.5 13.9 22.3334 14.45 22 14.95C21.6666 15.4166 21.2166 15.8 20.65 16.1C20.0834 16.3666 19.4666 16.5 18.8 16.5C18.1 16.5 17.4666 16.3666 16.9 16.1C16.3334 15.8 15.8834 15.4166 15.55 14.95C15.2166 14.45 15.05 13.9 15.05 13.3L18.25 5.85H14.85C14.5166 6.8167 13.8666 7.4667 12.9 7.8ZM20.8 13.3L18.8 8.65L16.8 13.3H20.8ZM6.9 13.3L4.9 8.65L2.9 13.3H6.9ZM11.85 5.85C12.15 5.85 12.4 5.75 12.6 5.55C12.8 5.3167 12.9 5.0667 12.9 4.8C12.9 4.5 12.8 4.25 12.6 4.05C12.4 3.8167 12.15 3.7 11.85 3.7C11.55 3.7 11.3 3.8167 11.1 4.05C10.9 4.25 10.8 4.5 10.8 4.8C10.8 5.0667 10.9 5.3167 11.1 5.55C11.3 5.75 11.55 5.85 11.85 5.85Z", "saneamento-agua-e-energia-solid": "M11.75 1.2C17.45 6.0333 20.3 10.2166 20.3 13.75C20.3 15.0834 20.0666 16.3 19.6 17.4C19.1334 18.4666 18.5 19.3834 17.7 20.15C16.9 20.9166 15.9834 21.5 14.95 21.9C13.95 22.3 12.8834 22.5 11.75 22.5C10.6167 22.5 9.5333 22.3 8.5 21.9C7.5 21.5 6.6 20.9166 5.8 20.15C5 19.3834 4.3667 18.4666 3.9 17.4C3.4333 16.3 3.2 15.0834 3.2 13.75C3.2 10.2166 6.05 6.0333 11.75 1.2ZM7.3 14C7.0667 14 6.8667 14.1 6.7 14.3C6.5333 14.4666 6.4667 14.6666 6.5 14.9C6.7 16 7.1 16.8834 7.7 17.55C8.3 18.1834 8.9833 18.65 9.75 18.95C10.5167 19.25 11.2834 19.3666 12.05 19.3C12.25 19.3 12.4166 19.2334 12.55 19.1C12.7166 18.9334 12.8 18.7334 12.8 18.5C12.8 18.2666 12.7166 18.0834 12.55 17.95C12.3834 17.7834 12.1834 17.7 11.95 17.7C11.4834 17.7334 10.9667 17.6666 10.4 17.5C9.8667 17.3 9.3833 16.9834 8.95 16.55C8.5167 16.0834 8.2333 15.45 8.1 14.65C8.0667 14.45 7.9667 14.3 7.8 14.2C7.6667 14.0666 7.5 14 7.3 14Z", "saude-e-cuidado-solid": "M20.4 5.45C20.9666 5.45 21.45 5.6667 21.85 6.1C22.2834 6.5 22.5 7 22.5 7.6V20.4C22.5 20.9666 22.2834 21.4666 21.85 21.9C21.45 22.3 20.9666 22.5 20.4 22.5H3.3C2.7333 22.5 2.2333 22.3 1.8 21.9C1.4 21.4666 1.2 20.9666 1.2 20.4V7.6C1.2 7 1.4 6.5 1.8 6.1C2.2333 5.6667 2.7333 5.45 3.3 5.45H7.6V3.3C7.6 2.7333 7.8 2.25 8.2 1.85C8.6333 1.4167 9.1333 1.2 9.7 1.2H14C14.5666 1.2 15.05 1.4167 15.45 1.85C15.8834 2.25 16.1 2.7333 16.1 3.3V5.45H20.4ZM9.7 3.3V5.45H14V3.3H9.7ZM16.1 15.05V12.9H12.9V9.7H10.8V12.9H7.6V15.05H10.8V18.25H12.9V15.05H16.1Z", "trabalho-emprego-e-previdencia-solid": "M14 5.85V3.7H9.7V5.85H14ZM20.4 5.85C21 5.85 21.5 6.0667 21.9 6.5C22.3 6.9 22.5 7.4 22.5 8V19.7C22.5 20.3 22.3 20.8166 21.9 21.25C21.5 21.65 21 21.85 20.4 21.85H3.3C2.7 21.85 2.2 21.65 1.8 21.25C1.4 20.8166 1.2 20.3 1.2 19.7V8C1.2 7.4 1.4 6.9 1.8 6.5C2.2 6.0667 2.7 5.85 3.3 5.85H7.6V3.7C7.6 3.1 7.8 2.6 8.2 2.2C8.6 1.8 9.1 1.6 9.7 1.6H14C14.6 1.6 15.1 1.8 15.5 2.2C15.9 2.6 16.1 3.1 16.1 3.7V5.85H20.4Z", "transito-transportes-e-infraestrutura-solid": "M4.55 9.6H19.45L17.85 4.8H6.15L4.55 9.6ZM16.7 14.45C17.0334 14.75 17.4166 14.9 17.85 14.9C18.2834 14.9 18.65 14.75 18.95 14.45C19.2834 14.1166 19.45 13.7334 19.45 13.3C19.45 12.8666 19.2834 12.5 18.95 12.2C18.65 11.8666 18.2834 11.7 17.85 11.7C17.4166 11.7 17.0334 11.8666 16.7 12.2C16.4 12.5 16.25 12.8666 16.25 13.3C16.25 13.7334 16.4 14.1166 16.7 14.45ZM5 14.45C5.3333 14.75 5.7167 14.9 6.15 14.9C6.5833 14.9 6.95 14.75 7.25 14.45C7.5833 14.1166 7.75 13.7334 7.75 13.3C7.75 12.8666 7.5833 12.5 7.25 12.2C6.95 11.8666 6.5833 11.7 6.15 11.7C5.7167 11.7 5.3333 11.8666 5 12.2C4.7 12.5 4.55 12.8666 4.55 13.3C4.55 13.7334 4.7 14.1166 5 14.45ZM19.4 4.25L21.6 10.65V19.2C21.6 19.5 21.5 19.75 21.3 19.95C21.1 20.15 20.85 20.25 20.55 20.25H19.45C19.15 20.25 18.9 20.15 18.7 19.95C18.5 19.75 18.4 19.5 18.4 19.2V18.1H5.6V19.2C5.6 19.5 5.5 19.75 5.3 19.95C5.1 20.15 4.85 20.25 4.55 20.25H3.45C3.15 20.25 2.9 20.15 2.7 19.95C2.5 19.75 2.4 19.5 2.4 19.2V10.65L4.6 4.25C4.8 3.55 5.3167 3.2 6.15 3.2H17.85C18.6834 3.2 19.2 3.55 19.4 4.25Z", "badge-solid": "M20 7h-5V4c0-1.1-.9-2-2-2h-2c-1.1 0-2 .9-2 2v3H4c-1.1 0-2 .9-2 2v11c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V9c0-1.1-.9-2-2-2zM9 12c.83 0 1.5.67 1.5 1.5S9.83 15 9 15s-1.5-.67-1.5-1.5S8.17 12 9 12zm3 6H6v-.75c0-1 2-1.5 3-1.5s3 .5 3 1.5V18zm1-9h-2V4h2v5zm5 7.5h-4V15h4v1.5zm0-3h-4V12h4v1.5z", "privacy-tip-solid": "M11 17H13V11H11V17ZM12.712 8.713C12.904 8.521 13 8.283 13 8C13 7.717 12.904 7.479 12.712 7.288C12.521 7.096 12.283 7 12 7C11.717 7 11.479 7.096 11.287 7.288C11.096 7.479 11 7.717 11 8C11 8.283 11.096 8.521 11.287 8.713C11.479 8.904 11.717 9 12 9C12.283 9 12.521 8.904 12.712 8.713ZM12 22C9.683 21.417 7.771 20.088 6.263 18.012C4.754 15.937 4 13.633 4 11.1V5L12 2L20 5V11.1C20 13.633 19.246 15.937 17.737 18.012C16.229 20.088 14.317 21.417 12 22ZM12 19.9C13.733 19.35 15.167 18.25 16.3 16.6C17.433 14.95 18 13.117 18 11.1V6.375L12 4.125L6 6.375V11.1C6 13.117 6.567 14.95 7.7 16.6C8.833 18.25 10.267 19.35 12 19.9Z", "call-to-action-solid": "M6 17H18V14H6V17ZM4 20C3.45 20 2.979 19.804 2.587 19.413C2.196 19.021 2 18.55 2 18V6C2 5.45 2.196 4.979 2.587 4.588C2.979 4.196 3.45 4 4 4H20C20.55 4 21.021 4.196 21.412 4.588C21.804 4.979 22 5.45 22 6V18C22 18.55 21.804 19.021 21.412 19.413C21.021 19.804 20.55 20 20 20H4ZM4 18H20V6H4V18Z", "notifications-solid": "M12 22c1.1 0 2-.9 2-2h-4c0 1.1.89 2 2 2zm6-6v-5c0-3.07-1.64-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.63 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z", "account-circle-solid": "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z", "logout-solid": "M17 7l-1.41 1.41L18.17 11H8v2h10.17l-2.58 2.58L17 17l5-5zM4 5h8V3H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h8v-2H4V5z", "apps-solid": "M4 8h4V4H4v4zm6 12h4v-4h-4v4zm-6 0h4v-4H4v4zm0-6h4v-4H4v4zm6 0h4v-4h-4v4zm6-10v4h4V4h-4zm-6 4h4V4h-4v4zm6 6h4v-4h-4v4zm0 6h4v-4h-4v4z", "subdirectory-arrow-left-solid": "M11 9l1.42 1.42L8.83 14H18V4h2v12H8.83l3.59 3.58L11 21l-6-6 6-6z", "directions-car-solid": "M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.21.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.5 16c-.83 0-1.5-.67-1.5-1.5S5.67 13 6.5 13s1.5.67 1.5 1.5S7.33 16 6.5 16zm11 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zM5 11l1.5-4.5h11L19 11H5z", "plus-solid": "M9 3h6v6h6v6h-6v6H9v-6H3V9h6z", "bank-solid": "M11.4844 0.984375L21 6V8.01562H2.01562V6L11.4844 0.984375ZM15.9844 9.98438H18.9844V17.0156H15.9844V9.98438ZM2.01562 21.9844V18.9844H21V21.9844H2.01562ZM9.98438 9.98438H12.9844V17.0156H9.98438V9.98438ZM3.98438 9.98438H6.98438V17.0156H3.98438V9.98438Z", "clock-solid": "M12.5156 6.98438V12.2344L17.0156 14.9062L16.2656 16.1719L11.0156 12.9844V6.98438H12.5156ZM6.32812 17.6719C7.92188 19.2344 9.8125 20.0156 12 20.0156C14.1875 20.0156 16.0625 19.2344 17.625 17.6719C19.2188 16.0781 20.0156 14.1875 20.0156 12C20.0156 9.8125 19.2188 7.9375 17.625 6.375C16.0625 4.78125 14.1875 3.98438 12 3.98438C9.8125 3.98438 7.92188 4.78125 6.32812 6.375C4.76562 7.9375 3.98438 9.8125 3.98438 12C3.98438 14.1875 4.76562 16.0781 6.32812 17.6719ZM4.92188 4.96875C6.89062 3 9.25 2.01562 12 2.01562C14.75 2.01562 17.0938 3 19.0312 4.96875C21 6.90625 21.9844 9.25 21.9844 12C21.9844 14.75 21 17.1094 19.0312 19.0781C17.0938 21.0156 14.75 21.9844 12 21.9844C9.25 21.9844 6.89062 21.0156 4.92188 19.0781C2.98438 17.1094 2.01562 14.75 2.01562 12C2.01562 9.25 2.98438 6.90625 4.92188 4.96875Z", "cash-solid": "M18.9844 14.0156C18.9844 14.5469 18.7812 15.0156 18.375 15.4219C18 15.7969 17.5469 15.9844 17.0156 15.9844H3C2.4375 15.9844 1.95312 15.7969 1.54688 15.4219C1.17188 15.0156 0.984375 14.5469 0.984375 14.0156V6C0.984375 5.4375 1.17188 4.96875 1.54688 4.59375C1.95312 4.1875 2.4375 3.98438 3 3.98438H17.0156C17.5469 3.98438 18 4.1875 18.375 4.59375C18.7812 4.96875 18.9844 5.4375 18.9844 6V14.0156ZM9.98438 12.9844C10.5469 12.9844 11.0469 12.8594 11.4844 12.6094C11.9531 12.3281 12.3125 11.9688 12.5625 11.5312C12.8438 11.0625 12.9844 10.5469 12.9844 9.98438C12.9844 9.45312 12.8438 8.96875 12.5625 8.53125C12.3125 8.0625 11.9531 7.6875 11.4844 7.40625C11.0469 7.125 10.5469 6.98438 9.98438 6.98438C9.45312 6.98438 8.95312 7.125 8.48438 7.40625C8.04688 7.6875 7.6875 8.0625 7.40625 8.53125C7.125 8.96875 6.98438 9.45312 6.98438 9.98438C6.98438 10.5469 7.125 11.0625 7.40625 11.5312C7.6875 11.9688 8.04688 12.3281 8.48438 12.6094C8.95312 12.8594 9.45312 12.9844 9.98438 12.9844ZM23.0156 6.98438H21V18H3.98438V20.0156H21C21.5625 20.0156 22.0312 19.8281 22.4062 19.4531C22.8125 19.0469 23.0156 18.5625 23.0156 18V6.98438Z", "map-pin-solid": "M10.2188 10.7812C10.7188 11.25 11.3125 11.4844 12 11.4844C12.6875 11.4844 13.2656 11.25 13.7344 10.7812C14.2344 10.2812 14.4844 9.6875 14.4844 9C14.4844 8.3125 14.2344 7.73438 13.7344 7.26562C13.2656 6.76562 12.6875 6.51562 12 6.51562C11.3125 6.51562 10.7188 6.76562 10.2188 7.26562C9.75 7.73438 9.51562 8.3125 9.51562 9C9.51562 9.6875 9.75 10.2812 10.2188 10.7812ZM7.03125 4.07812C8.40625 2.70313 10.0625 2.01562 12 2.01562C13.9375 2.01562 15.5781 2.70313 16.9219 4.07812C18.2969 5.42188 18.9844 7.0625 18.9844 9C18.9844 9.96875 18.7344 11.0781 18.2344 12.3281C17.7656 13.5781 17.1875 14.75 16.5 15.8438C15.8125 16.9375 15.125 17.9688 14.4375 18.9375C13.7812 19.875 13.2188 20.625 12.75 21.1875L12 21.9844C11.8125 21.7656 11.5625 21.4844 11.25 21.1406C10.9375 20.7656 10.375 20.0469 9.5625 18.9844C8.75 17.8906 8.03125 16.8438 7.40625 15.8438C6.8125 14.8125 6.26562 13.6562 5.76562 12.375C5.26562 11.0938 5.01562 9.96875 5.01562 9C5.01562 7.0625 5.6875 5.42188 7.03125 4.07812Z", "filter-solid": "M0.4018 2.3438C0.1339 2.0313 0.0223 1.6964 0.067 1.3393C0.1116 0.9821 0.2679 0.6696 0.5357 0.4018C0.8036 0.1339 1.1384 0 1.5402 0H21.3615C21.7634 0 22.0982 0.1339 22.3661 0.4018C22.6339 0.6696 22.7902 0.9821 22.8348 1.3393C22.8795 1.6964 22.7678 2.0313 22.5 2.3438C21.9197 3.058 21.2724 3.8839 20.5581 4.8214C19.8437 5.7589 19.1071 6.6964 18.3482 7.6339C17.634 8.5714 16.9643 9.442 16.3393 10.2455C15.7589 11.0491 15.2679 11.6964 14.8661 12.1875C14.5089 12.6339 14.3304 12.8571 14.3304 12.8571V21.4286C14.3304 21.8304 14.1741 22.1875 13.8616 22.5C13.5938 22.7678 13.2589 22.9018 12.8571 22.9018H10.0447C9.6429 22.9018 9.2857 22.7678 8.9732 22.5C8.7053 22.1875 8.5714 21.8304 8.5714 21.4286V12.8571C8.5714 12.8571 8.3705 12.6339 7.9688 12.1875C7.6116 11.6964 7.1205 11.0491 6.4955 10.2455C5.9152 9.442 5.2455 8.5714 4.4866 7.6339C3.7723 6.6964 3.058 5.7589 2.3438 4.8214C1.6295 3.8839 0.9821 3.058 0.4018 2.3438Z", "apple-solid": "M17.0626 20.2969C16.5625 20.7656 16.0469 21 15.5156 21C15.0156 20.9688 14.5 20.8438 13.9687 20.625C13.4375 20.4062 12.9062 20.2969 12.375 20.2969C11.8437 20.2656 11.2969 20.375 10.7344 20.625C10.0156 20.9375 9.4219 21.0625 8.9531 21C8.5156 20.9063 8.0937 20.6719 7.6875 20.2969C6.6875 19.2656 5.9219 18.1874 5.3906 17.0626C4.8594 15.9062 4.5469 14.7656 4.4531 13.6406C4.3594 12.5156 4.4688 11.4844 4.7813 10.5469C5.0937 9.6094 5.6094 8.8594 6.3281 8.2969C7.0469 7.7031 7.9531 7.375 9.0469 7.3125C9.7344 7.3437 10.3125 7.4844 10.7813 7.7344C11.2812 7.9531 11.7344 8.0781 12.1406 8.1094C12.7344 7.9844 13.3126 7.8125 13.875 7.5937C14.4688 7.3437 15.0781 7.2344 15.7031 7.2656C17.2031 7.3906 18.3281 7.9844 19.0781 9.0469C18.3281 9.5156 17.7812 10.0938 17.4374 10.7813C17.125 11.4687 17 12.1718 17.0626 12.8906C17.1563 13.6093 17.4218 14.2656 17.8594 14.8594C18.2969 15.4531 18.875 15.9062 19.5937 16.2187C19.3126 16.9687 18.9688 17.7031 18.5626 18.4219C18.1562 19.1094 17.6562 19.7344 17.0626 20.2969ZM12.0469 7.2656C11.9844 6.5156 12.125 5.8281 12.4687 5.2031C12.8125 4.5781 13.2656 4.0781 13.8281 3.7031C14.4218 3.2969 15.0625 3.0625 15.75 3C15.8437 3.6563 15.7656 4.25 15.5156 4.7813C15.2657 5.3125 14.9375 5.7813 14.5313 6.1875C14.125 6.5625 13.6874 6.8594 13.2187 7.0781C12.7812 7.2656 12.3906 7.3281 12.0469 7.2656Z", "play-store-solid": "M7.2962 5.1965L16.0297 10.1014L14.1577 11.9298L7.2962 5.1965ZM5.4868 4.8L13.5036 12.6L5.4874 20.4C5.0795 20.2238 4.8 19.8319 4.8 19.3763C4.8 19.3613 4.8 19.3464 4.8007 19.332V19.334V5.8667C4.8 5.8543 4.8 5.8394 4.8 5.8244C4.8 5.3688 5.0795 4.9768 5.4801 4.8033L5.4874 4.8006L5.4868 4.8ZM18.7441 11.6861C19.0196 11.8857 19.196 12.2028 19.196 12.5597C19.196 12.574 19.196 12.5876 19.1953 12.6019V12.6C19.198 12.628 19.2 12.6611 19.2 12.6942C19.2 13.0296 19.0337 13.3273 18.7768 13.512L18.7741 13.5139L16.9021 14.5494L14.8752 12.6L16.9028 10.6194L18.7441 11.6861ZM7.2962 20.0035L14.1584 13.2702L16.0304 15.0986L7.2962 20.0035Z", "heart-solid": "M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z", "file-present-solid": "M15.9906 9.9812V15.0047C15.9906 16.1002 15.5994 17.0391 14.8169 17.8217C14.0344 18.6041 13.0955 18.9953 12 18.9953C10.9045 18.9953 9.9656 18.6041 9.1831 17.8217C8.4006 17.0391 8.0094 16.1002 8.0094 15.0047V8.4789C8.0094 7.7903 8.2441 7.2113 8.7136 6.7418C9.2144 6.241 9.8091 5.9906 10.4976 5.9906H10.7793C11.4366 6.0532 11.9687 6.3506 12.3756 6.8826C12.7825 7.3834 12.9859 7.9625 12.9859 8.6197V15.0047H11.0141V8.4789C11.0141 8.1659 10.8419 8.0094 10.4976 8.0094C10.1533 8.0094 9.9812 8.1659 9.9812 8.4789V15.0047C9.9812 15.5368 10.1846 16.0062 10.5915 16.4132C10.9984 16.82 11.4679 17.0235 12 17.0235C12.5321 17.0235 13.0016 16.82 13.4084 16.4132C13.8153 16.0062 14.0188 15.5368 14.0188 15.0047V9.9812H15.9906ZM5.9906 20.0282H18.0094V8.0094H14.0188V3.9718H5.9906V20.0282ZM15.0047 2L20.0282 6.9765V20.0282C20.0282 20.5603 19.8247 21.0297 19.4179 21.4367C19.0109 21.8123 18.5415 22 18.0094 22H5.9906C5.4585 22 4.989 21.8123 4.5821 21.4367C4.1752 21.0297 3.9718 20.5603 3.9718 20.0282V3.9718C3.9718 3.4398 4.1752 2.9859 4.5821 2.6103C4.989 2.2034 5.4585 2 5.9906 2H15.0047Z", "star-solid": "M8.5781 9.9844L11.0156 2.0156L13.4063 9.9844H21L14.8125 14.3906L17.2031 21.9844L11.0156 17.2969L4.8281 21.9844L7.1719 14.3906L0.9844 9.9844H8.5781ZM21.375 21.9844L18.6094 19.9219L17.1563 15.1875L20.25 12.9844H23.6719L19.5 15.9844L21.375 21.9844ZM17.0156 8.0156H14.9063L14.1563 5.4375L15.1875 2.0156L17.0156 8.0156Z", "flame-solid": "M14.7188 17.625C15.0625 17.3438 15.3281 16.9688 15.5156 16.5C15.7031 16.0313 15.7813 15.5625 15.75 15.0938C15.75 14.9375 15.7344 14.7656 15.7031 14.5781C15.6406 14.1406 15.4688 13.7656 15.1875 13.4531C14.9375 13.1094 14.6406 12.7969 14.2969 12.5156C13.9844 12.2344 13.6719 11.9375 13.3594 11.625C13.0781 11.3125 12.8438 10.9532 12.6563 10.5469C12.625 10.5156 12.5781 10.5 12.5156 10.5C12.4531 10.5 12.4219 10.5313 12.4219 10.5938C12.2969 10.9063 12.2188 11.2344 12.1875 11.5781C12.1875 11.8907 12.2188 12.2188 12.2813 12.5625C12.3437 13 12.4375 13.4219 12.5625 13.8281C12.6875 14.2344 12.7031 14.6563 12.6094 15.0938C12.4844 15.5625 12.25 16 11.9063 16.4063C11.5625 16.8125 11.0938 17.1094 10.5 17.2969C10.4375 17.3282 10.3907 17.375 10.3594 17.4375C10.3594 17.5 10.3907 17.5625 10.4531 17.625C10.8281 17.9375 11.2813 18.1875 11.8125 18.375C12.375 18.5312 12.9375 18.5156 13.5 18.3281C13.6875 18.2657 13.8906 18.1719 14.1094 18.0469C14.3594 17.9218 14.5625 17.7812 14.7188 17.625ZM17.5313 9.6094C17.7188 9.7656 17.875 9.9219 18 10.0781C18.1562 10.2343 18.2968 10.4063 18.4219 10.5938C18.7656 11.0312 19.0781 11.5157 19.3594 12.0469C19.3907 12.1094 19.4063 12.1719 19.4063 12.2344C19.4375 12.2656 19.4687 12.3125 19.5 12.375C19.875 13.25 20.0469 14.1563 20.0156 15.0938C19.9843 16.0313 19.7657 16.9375 19.3594 17.8125C18.9844 18.6563 18.4532 19.4063 17.7656 20.0625C16.8281 20.9063 15.7344 21.4688 14.4844 21.75C13.2656 22.0313 12.0469 22.0937 10.8281 21.9375C9.6718 21.7813 8.5937 21.375 7.5938 20.7188C6.5938 20.0312 5.7969 19.1875 5.2031 18.1875C4.8281 17.5625 4.5313 16.875 4.3125 16.125C4.2188 15.8438 4.1406 15.5625 4.0781 15.2813C4.0469 14.9687 4.0313 14.6719 4.0313 14.3906C3.9688 13.3906 4.0781 12.4063 4.3594 11.4375C4.6406 10.4375 5.0938 9.5312 5.7188 8.7188C5.8438 8.5625 5.9844 8.5313 6.1406 8.625C6.3281 8.7188 6.4063 8.8594 6.375 9.0469C6.25 9.8282 6.2656 10.625 6.4219 11.4375C6.6094 12.2188 6.9531 12.9219 7.4531 13.5469C7.4844 13.6094 7.5313 13.6875 7.5938 13.7813C7.8437 14 8.0938 14.0469 8.3438 13.9219C8.5937 13.7969 8.7188 13.5938 8.7188 13.3125C8.7188 13.25 8.7032 13.1875 8.6719 13.125C8.6719 13.0625 8.6719 13 8.6719 12.9375C8.2031 11.7188 8 10.4844 8.0625 9.2344C8.1563 7.9532 8.4844 6.7656 9.0469 5.6719C9.6094 4.5469 10.375 3.5781 11.3438 2.7656C11.6563 2.5469 11.9687 2.3281 12.2813 2.1094C12.625 1.8906 12.9844 1.7031 13.3594 1.5469C13.5156 1.4844 13.6406 1.5156 13.7344 1.6406C13.8594 1.7344 13.8906 1.8594 13.8281 2.0156C13.5156 3.0469 13.4687 4.0625 13.6875 5.0625C13.9375 6.0625 14.4375 6.9375 15.1875 7.6875C15.5625 8.0625 15.9531 8.3906 16.3594 8.6719C16.7657 8.9531 17.1563 9.2657 17.5313 9.6094Z", "chevron-left": "M15 6l-6 6 6 6", "chevrons-left": "M11 6l-6 6 6 6M18 6l-6 6 6 6", "chevrons-right": "M6 6l6 6-6 6M13 6l6 6-6 6", trash: "M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6", copy: "M9 9h11v11H9zM15 9V4H4v11h5", "user-solid": "M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2Zm0 3a3 3 0 1 1 0 6 3 3 0 0 1 0-6Zm0 14.2a7.2 7.2 0 0 1-6-3.22c.03-1.99 4-3.08 6-3.08s5.97 1.09 6 3.08a7.2 7.2 0 0 1-6 3.22Z", "mail-solid": "M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2Zm0 4-8 5-8-5V6l8 5 8-5v2Z", "menu-solid": "M4 17.5H20V15.6667H4V17.5ZM4 12.9167H20V11.0833H4V12.9167ZM4 6.5V8.3333H20V6.5H4Z", "search-solid": "M21.8438 20.3203C22.039 20.5156 22.039 20.8281 21.8438 20.9844L20.9453 21.8828C20.789 22.0781 20.4765 22.0781 20.2812 21.8828L15.5548 17.1562C15.4765 17.039 15.4375 16.9219 15.4375 16.8047V16.2969C13.9922 17.5078 12.1562 18.25 10.125 18.25C5.6328 18.25 2 14.6173 2 10.125C2 5.6719 5.6328 2 10.125 2C14.5781 2 18.25 5.6719 18.25 10.125C18.25 12.1562 17.4688 14.0312 16.2578 15.4375H16.7656C16.8828 15.4375 17 15.5156 17.1172 15.5938L21.8438 20.3203ZM10.125 16.375C13.5625 16.375 16.375 13.6016 16.375 10.125C16.375 6.6875 13.5625 3.875 10.125 3.875C6.6484 3.875 3.875 6.6875 3.875 10.125C3.875 13.6016 6.6484 16.375 10.125 16.375Z", "alert-circle-solid": "M12.9859 12.9859V6.9765H11.0141V12.9859H12.9859ZM12.9859 17.0235V15.0047H11.0141V17.0235H12.9859ZM4.9108 4.9578C6.8826 2.9859 9.2457 2 12 2C14.7543 2 17.1017 2.9859 19.0423 4.9578C21.0141 6.8983 22 9.2457 22 12C22 14.7543 21.0141 17.1174 19.0423 19.0892C17.1017 21.0298 14.7543 22 12 22C9.2457 22 6.8826 21.0298 4.9108 19.0892C2.9703 17.1174 2 14.7543 2 12C2 9.2457 2.9703 6.8983 4.9108 4.9578Z", "info-solid": "M12.99 9V6.98H11.01V9H12.99ZM12.99 17.02V11.01H11.01V17.02H12.99ZM4.91 4.96C6.88 2.99 9.25 2 12 2C14.75 2 17.1 2.99 19.04 4.96C21.01 6.9 22 9.25 22 12C22 14.75 21.01 17.12 19.04 19.09C17.1 21.03 14.75 22 12 22C9.25 22 6.88 21.03 4.91 19.09C2.97 17.12 2 14.75 2 12C2 9.25 2.97 6.9 4.91 4.96Z", "close-circle-solid": "M8.4 17L12 13.4L15.6 17L17 15.6L13.4 12L17 8.4L15.6 7L12 10.6L8.4 7L7 8.4L10.6 12L7 15.6L8.4 17ZM12 22C10.62 22 9.32 21.74 8.1 21.21C6.88 20.69 5.82 19.98 4.92 19.08C4.02 18.18 3.31 17.12 2.79 15.9C2.26 14.68 2 13.38 2 12C2 10.62 2.26 9.32 2.79 8.1C3.31 6.88 4.02 5.82 4.92 4.92C5.82 4.02 6.88 3.31 8.1 2.79C9.32 2.26 10.62 2 12 2C13.38 2 14.68 2.26 15.9 2.79C17.12 3.31 18.18 4.02 19.08 4.92C19.98 5.82 20.69 6.88 21.21 8.1C21.74 9.32 22 10.62 22 12C22 13.38 21.74 14.68 21.21 15.9C20.69 17.12 19.98 18.18 19.08 19.08C18.18 19.98 17.12 20.69 15.9 21.21C14.68 21.74 13.38 22 12 22Z", "caret-down-solid": "M6.98 9.98H17.02L12 15L6.98 9.98Z", "external-link-solid": "M14.24 2H22V9.76H19.76V5.8L8.88 16.69L7.31 15.13L18.2 4.24H14.24V2ZM19.76 19.76V12H22V19.76C22 20.35 21.77 20.87 21.32 21.32C20.87 21.77 20.35 22 19.76 22H4.24C3.61 22 3.08 21.79 2.63 21.38C2.21 20.92 2 20.39 2 19.76V4.24C2 3.61 2.21 3.09 2.63 2.68C3.08 2.23 3.61 2 4.24 2H12V4.24H4.24V19.76H19.76Z", "refresh-solid": "M12 17.45V14.72L15.62 18.34L12 22V19.28C10.01 19.28 8.3 18.57 6.85 17.15C5.43 15.7 4.72 13.99 4.72 12C4.72 10.58 5.11 9.29 5.87 8.13L7.19 9.45C6.77 10.21 6.55 11.06 6.55 12C6.55 13.5 7.08 14.79 8.13 15.87C9.21 16.92 10.5 17.45 12 17.45ZM12 4.72C13.99 4.72 15.69 5.45 17.11 6.89C18.55 8.31 19.28 10.01 19.28 12C19.28 13.42 18.89 14.71 18.13 15.87L16.81 14.55C17.23 13.79 17.45 12.94 17.45 12C17.45 10.5 16.91 9.22 15.83 8.17C14.78 7.09 13.5 6.55 12 6.55V9.28L8.38 5.66L12 2V4.72Z", "alert-triangle-solid": "M12 2.5L22.5 20.5H1.5ZM11 9V14H13V9ZM11 15.5V17.5H13V15.5Z", "check-circle-solid": "M12 2a10 10 0 1 1 0 20 10 10 0 0 1 0-20ZM5.3 12.9L10 17.6L18.7 8.9L17.3 7.5L10 14.8L6.7 11.5Z", "chevron-up": "M6 15l6-6 6 6", "upload-cloud": "M7 18a4 4 0 0 1-.6-7.96A6 6 0 0 1 17.9 9.5 4 4 0 0 1 17 17.9M12 21v-9M8.5 15.5 12 12l3.5 3.5", image: "M4 5h16v14H4zM8.5 10.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zM4 17l5-5 4 4 3-3 4 4", link: "M10 14l4-4M8.5 17l-1.5 1.5a3.5 3.5 0 0 1-5-5L5.5 10a3.5 3.5 0 0 1 5 0M15.5 7l1.5-1.5a3.5 3.5 0 0 1 5 5L18.5 14a3.5 3.5 0 0 1-5 0", eye: "M2 12c2.5-4.5 5.8-7 10-7s7.5 2.5 10 7c-2.5 4.5-5.8 7-10 7S4.5 16.5 2 12zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z", pencil: "M4 20h4L18.5 9.5a2.1 2.1 0 0 0-4-4L4 16v4zM13 7l4 4", download: "M12 4v12M7 11l5 5 5-5M4 20h16", "help-circle": "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .8-1 1.5M12 17h.01", "chart-line": "M3 3v18h18M7 14l4-4 3 3 6-6", "check-double": "M2 12.5l5 5L17 7.5M9 17.5l.5.5L22 7.5", inbox: "M5 4h14l2.5 9v7h-19v-7zM2.5 13h5.5l1.5 2.5h5l1.5-2.5h5.5", cookie: "M12 3a9 9 0 1 0 9 9 4 4 0 0 1-4-4 4 4 0 0 1-5-5zM8.5 10.5h.01M14 15h.01M9.5 15.5h.01M12.5 11h.01", "megaphone-solid": "M4 9h6l8-4v14l-8-4H9l2.5 5H8l-2.5-5H4a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1zM19.5 9.5a2.8 2.8 0 0 1 0 5v-1.4a1.4 1.4 0 0 0 0-2.2z", settings: "M12 18.5a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13zM12 14.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM12 2v3.5M12 18.5V22M2 12h3.5M18.5 12H22M4.9 4.9l2.5 2.5M16.6 16.6l2.5 2.5M4.9 19.1l2.5-2.5M16.6 7.4l2.5-2.5", grid: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z", "arrow-left-right": "M4 8h14M14 4l4 4-4 4M20 16H6M10 12l-4 4 4 4", "more-vertical": "M12 6h.01M12 12h.01M12 18h.01", cloud: "M7 18a4 4 0 0 1-.6-7.95A6 6 0 0 1 17.9 9.2 4.4 4.4 0 0 1 17.5 18z", "play-solid": "M7 4l13 8-13 8z", "pause-solid": "M6 4h4v16H6zM14 4h4v16h-4z", "volume-solid": "M3 9h4l5-4v14l-5-4H3zM15.5 8.5a5 5 0 0 1 0 7l-1.4-1.4a3 3 0 0 0 0-4.2zM18.3 5.7a9 9 0 0 1 0 12.6l-1.4-1.4a7 7 0 0 0 0-9.8z", "volume-x": "M3 9h4l5-4v14l-5-4H3zM16 9l5 6M21 9l-5 6", "newspaper-solid": "m22 3-1.67 1.67L18.67 3 17 4.67 15.33 3l-1.66 1.67L12 3l-1.67 1.67L8.67 3 7 4.67 5.33 3 3.67 4.67 2 3v16c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V3zM11 19H4v-6h7v6zm9 0h-7v-2h7v2zm0-4h-7v-2h7v2zm0-4H4V8h16v3z", "book-solid": "m19 1-5 5v11l5-4.5V1zM1 6v14.65c0 .25.25.5.5.5.1 0 .15-.05.25-.05C3.1 20.45 5.05 20 6.5 20c1.95 0 4.05.4 5.5 1.5V6c-1.45-1.1-3.55-1.5-5.5-1.5S2.45 4.9 1 6zm22 13.5V6c-.6-.45-1.25-.75-2-1v13.5c-1.1-.35-2.3-.5-3.5-.5-1.7 0-4.15.65-5.5 1.5v2c1.35-.85 3.8-1.5 5.5-1.5 1.65 0 3.35.3 4.75 1.05.1.05.15.05.25.05.25 0 .5-.25.5-.5v-1.1z", "contrast-solid": "M12 22c5.52 0 10-4.48 10-10S17.52 2 12 2 2 6.48 2 12s4.48 10 10 10zm1-17.93c3.94.49 7 3.85 7 7.93s-3.05 7.44-7 7.93V4.07z", "globe-solid": "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z", "add-shopping-cart-solid": "M11 9h2V6h3V4h-3V1h-2v3H8v2h3v3zm-4 9c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zm10 0c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2zm-9.83-3.25.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.86-7.01L19.42 4h-.01l-1.1 2-2.76 5H8.53l-.13-.27L6.16 6l-.95-2-.94-2H1v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.13 0-.25-.11-.25-.25z", "verified-solid": "m23 12-2.44-2.79.34-3.69-3.61-.82-1.89-3.2L12 2.96 8.6 1.5 6.71 4.69 3.1 5.5l.34 3.7L1 12l2.44 2.79-.34 3.7 3.61.82L8.6 22.5l3.4-1.47 3.4 1.46 1.89-3.19 3.61-.82-.34-3.69L23 12zm-12.91 4.72-3.8-3.81 1.48-1.48 2.32 2.33 5.85-5.87 1.48 1.48-7.33 7.35z", "content-paste-search-solid": "M5 5h2v3h10V5h2v5h2V5c0-1.1-.9-2-2-2h-4.18C14.4 1.84 13.3 1 12 1s-2.4.84-2.82 2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h5v-2H5V5zm7-2c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zM20.3 18.9c.4-.7.7-1.5.7-2.4 0-2.5-2-4.5-4.5-4.5S12 14 12 16.5s2 4.5 4.5 4.5c.9 0 1.7-.3 2.4-.7l2.7 2.7 1.4-1.4-2.7-2.7zm-3.8.1c-1.4 0-2.5-1.1-2.5-2.5s1.1-2.5 2.5-2.5 2.5 1.1 2.5 2.5-1.1 2.5-2.5 2.5z", "eco-solid": "M6.05,8.05c-2.73,2.73-2.73,7.15-0.02,9.88c1.47-3.4,4.09-6.24,7.36-7.93c-2.77,2.34-4.71,5.61-5.39,9.32 c2.6,1.23,5.8,0.78,7.95-1.37C19.43,14.47,20,4,20,4S9.53,4.57,6.05,8.05z", "flag-solid": "M14.4 6 14 4H5v17h2v-7h5.6l.4 2h7V6z", "gavel-solid": "m5.25 8.069 2.83-2.827 14.134 14.15-2.83 2.827zm4.236-4.242L12.314.998l5.657 5.656-2.828 2.83zM.999 12.315l2.828-2.829 5.657 5.657-2.828 2.828zM1 21h12v2H1z", "file-text-solid": "M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z", "bar-chart-solid": "M4 9h4v11H4zm12 4h4v7h-4zm-6-9h4v16h-4z", "phone-solid": "M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z", "domain-solid": "M12 7V3H2v18h20V7H12zM6 19H4v-2h2v2zm0-4H4v-2h2v2zm0-4H4V9h2v2zm0-4H4V5h2v2zm4 12H8v-2h2v2zm0-4H8v-2h2v2zm0-4H8V9h2v2zm0-4H8V5h2v2zm10 12h-8v-2h2v-2h-2v-2h2v-2h-2V9h8v10zm-2-8h-2v2h2v-2zm0 4h-2v2h2v-2z", "support-agent-solid": "M21 12.22C21 6.73 16.74 3 12 3c-4.69 0-9 3.65-9 9.28-.6.34-1 .98-1 1.72v2c0 1.1.9 2 2 2h1v-6.1c0-3.87 3.13-7 7-7s7 3.13 7 7V19h-8v2h8c1.1 0 2-.9 2-2v-1.22c.59-.31 1-.92 1-1.64v-2.3c0-.7-.41-1.31-1-1.62zM18 11.03A6.04 6.04 0 0 0 12.05 6c-3.03 0-6.29 2.51-6.03 6.45a8.075 8.075 0 0 0 4.86-5.89c1.31 2.63 4 4.44 7.12 4.47zM8 13a1 1 0 1 0 2 0a1 1 0 1 0-2 0zM14 13a1 1 0 1 0 2 0a1 1 0 1 0-2 0z", "maps-ugc-solid": "M12 2C6.48 2 2 6.48 2 12c0 1.54.36 2.98.97 4.29L1 23l6.71-1.97c1.31.61 2.75.97 4.29.97 5.52 0 10-4.48 10-10S17.52 2 12 2zm4 11h-3v3h-2v-3H8v-2h3V8h2v3h3v2z", "feedback-solid": "M20 2H4c-1.1 0-1.99.9-1.99 2L2 22l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-7 12h-2v-2h2v2zm0-4h-2V6h2v4z", "tractor-solid": "M19.5 12c.93 0 1.78.28 2.5.76V8c0-1.1-.9-2-2-2h-6.29l-1.06-1.06 1.41-1.41-.71-.71-3.53 3.53.71.71 1.41-1.41L13 6.71V9c0 1.1-.9 2-2 2h-.54A5.98 5.98 0 0 1 12 15c0 .34-.04.67-.09 1h3.14c.25-2.25 2.14-4 4.45-4zM19.5 13c-1.93 0-3.5 1.57-3.5 3.5s1.57 3.5 3.5 3.5 3.5-1.57 3.5-3.5-1.57-3.5-3.5-3.5zm0 5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zM4 9h5c0-1.1-.9-2-2-2H4c-.55 0-1 .45-1 1s.45 1 1 1zm5.83 4.82-.18-.47.93-.35a4.92 4.92 0 0 0-2.31-2.43l-.4.89-.46-.21.4-.9C7.26 10.13 6.64 10 6 10c-.53 0-1.04.11-1.52.26l.34.91-.47.18-.35-.93a4.92 4.92 0 0 0-2.43 2.31l.89.4-.21.46-.9-.4C1.13 13.74 1 14.36 1 15c0 .53.11 1.04.26 1.52l.91-.34.18.47-.93.35a4.92 4.92 0 0 0 2.31 2.43l.4-.89.46.21-.4.9c.55.22 1.17.35 1.81.35.53 0 1.04-.11 1.52-.26l-.34-.91.47-.18.35.93a4.92 4.92 0 0 0 2.43-2.31l-.89-.4.21-.46.9.4c.22-.55.35-1.17.35-1.81 0-.53-.11-1.04-.26-1.52l-.91.34zm-2.68 3.95c-1.53.63-3.29-.09-3.92-1.62-.63-1.53.09-3.29 1.62-3.92 1.53-.63 3.29.09 3.92 1.62.64 1.53-.09 3.29-1.62 3.92z", "users-solid": "M6.32 13.01c.96.02 1.85.5 2.45 1.34A3.961 3.961 0 0 0 12 16c1.29 0 2.5-.62 3.23-1.66.6-.84 1.49-1.32 2.45-1.34-.72-1.22-3.6-2-5.68-2-2.07 0-4.96.78-5.68 2.01zM4 13c1.66 0 3-1.34 3-3S5.66 7 4 7s-3 1.34-3 3 1.34 3 3 3zm16 0c1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3 1.34 3 3 3zm-8-3c1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3 1.34 3 3 3zM21 14h-3.27c-.77 0-1.35.45-1.68.92-.04.06-1.36 2.08-4.05 2.08-1.43 0-3.03-.64-4.05-2.08-.39-.55-1-.92-1.68-.92H3c-1.1 0-2 .9-2 2v4h7v-2.26c1.15.8 2.54 1.26 4 1.26s2.85-.46 4-1.26V20h7v-4c0-1.1-.9-2-2-2z", "flask-solid": "M19.8 18.4 14 10.67V6.5l1.35-1.69c.26-.33.03-.81-.39-.81H9.04c-.42 0-.65.48-.39.81L10 6.5v4.17L4.2 18.4c-.49.66-.02 1.6.8 1.6h14c.82 0 1.29-.94.8-1.6z", "masks-solid": "M2 16.5C2 19.54 4.46 22 7.5 22s5.5-2.46 5.5-5.5V10H2v6.5zm5.5 2C6.12 18.5 5 17.83 5 17h5c0 .83-1.12 1.5-2.5 1.5zM10 13c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm-5 0c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zM11 3v6h3v2.5c0-.83 1.12-1.5 2.5-1.5s2.5.67 2.5 1.5h-5v2.89c.75.38 1.6.61 2.5.61 3.04 0 5.5-2.46 5.5-5.5V3H11zm3 5.08c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1c0 .56-.45 1-1 1zm5 0c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1c0 .56-.45 1-1 1z", "apartment-solid": "M17 11V3H7v4H3v14h8v-4h2v4h8V11h-4zM7 19H5v-2h2v2zm0-4H5v-2h2v2zm0-4H5V9h2v2zm4 4H9v-2h2v2zm0-4H9V9h2v2zm0-4H9V5h2v2zm4 8h-2v-2h2v2zm0-4h-2V9h2v2zm0-4h-2V5h2v2zm4 12h-2v-2h2v2zm0-4h-2v-2h2v2z", "currency-exchange-solid": "M12.89 11.1c-1.78-.59-2.64-.96-2.64-1.9 0-1.02 1.11-1.39 1.81-1.39 1.31 0 1.79.99 1.9 1.34l1.58-.67c-.15-.45-.82-1.92-2.54-2.24V5h-2v1.26c-2.48.56-2.49 2.86-2.49 2.96 0 2.27 2.25 2.91 3.35 3.31 1.58.56 2.28 1.07 2.28 2.03 0 1.13-1.05 1.61-1.98 1.61-1.82 0-2.34-1.87-2.4-2.09l-1.66.67c.63 2.19 2.28 2.78 2.9 2.96V19h2v-1.24c.4-.09 2.9-.59 2.9-3.22 0-1.39-.61-2.61-3.01-3.44zM3 21H1v-6h6v2H4.52c1.61 2.41 4.36 4 7.48 4a9 9 0 0 0 9-9h2c0 6.08-4.92 11-11 11-3.72 0-7.01-1.85-9-4.67V21zm-2-9C1 5.92 5.92 1 12 1c3.72 0 7.01 1.85 9 4.67V3h2v6h-6V7h2.48C17.87 4.59 15.12 3 12 3a9 9 0 0 0-9 9H1z", "scale-solid": "M13 7.83c.85-.3 1.53-.98 1.83-1.83H18l-3 7c0 1.66 1.57 3 3.5 3s3.5-1.34 3.5-3l-3-7h2V4h-6.17c-.41-1.17-1.52-2-2.83-2s-2.42.83-2.83 2H3v2h2l-3 7c0 1.66 1.57 3 3.5 3S9 14.66 9 13L6 6h3.17c.3.85.98 1.53 1.83 1.83V19H2v2h20v-2h-9V7.83zM20.37 13h-3.74l1.87-4.36L20.37 13zm-13 0H3.63L5.5 8.64 7.37 13zM12 6c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1z", "droplet-solid": "M12 2c-5.33 4.55-8 8.48-8 11.8 0 4.98 3.8 8.2 8 8.2s8-3.22 8-8.2c0-3.32-2.67-7.25-8-11.8zM7.83 14c.37 0 .67.26.74.62.41 2.22 2.28 2.98 3.64 2.87.43-.02.79.32.79.75 0 .4-.32.73-.72.75-2.13.13-4.62-1.09-5.19-4.12a.75.75 0 0 1 .74-.87z", "medkit-solid": "M20 6h-4V4c0-1.1-.9-2-2-2h-4c-1.1 0-2 .9-2 2v2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zM10 4h4v2h-4V4zm6 11h-3v3h-2v-3H8v-2h3v-3h2v3h3v2z", "briefcase-solid": "M20 6h-4V4c0-1.11-.89-2-2-2h-4c-1.11 0-2 .89-2 2v2H4c-1.11 0-1.99.89-1.99 2L2 19c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2zm-6 0h-4V4h4v2z", "hotel-class-solid": "M8.58 10H1l6.17 4.41L4.83 22 11 17.31 17.18 22l-2.35-7.59L21 10h-7.58L11 2l-2.42 8zm12.78 12-1.86-6.01L23.68 13h-3.44l-3.08 2.2 1.46 4.72L21.36 22zM17 8l-1.82-6-1.04 3.45.77 2.55H17z", "looks-one-solid": "M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14h-2V9h-2V7h4v10z", "looks-two-solid": "M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-4 8a2 2 0 0 1-2 2h-2v2h4v2H9v-4a2 2 0 0 1 2-2h2V9H9V7h4a2 2 0 0 1 2 2v2z", "looks-3-solid": "M19.01 3h-14c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-4 7.5c0 .83-.67 1.5-1.5 1.5.83 0 1.5.67 1.5 1.5V15a2 2 0 0 1-2 2h-4v-2h4v-2h-2v-2h2V9h-4V7h4a2 2 0 0 1 2 2v1.5z", "looks-4-solid": "M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-4 14h-2v-4H9V7h2v4h2V7h2v10z", "looks-5-solid": "M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-4 6h-4v2h2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H9v-2h4v-2H9V7h6v2z", "thumbs-up-solid": "M1 21h4V9H1v12zm22-11c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L14.17 1 7.59 7.59C7.22 7.95 7 8.45 7 9v10c0 1.1.9 2 2 2h9c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-2z", "thumbs-down-solid": "M15 3H6c-.83 0-1.54.5-1.84 1.22l-3.02 7.05c-.09.23-.14.47-.14.73v2c0 1.1.9 2 2 2h6.31l-.95 4.57-.03.32c0 .41.17.79.44 1.06L9.83 23l6.59-6.59c.36-.36.58-.86.58-1.41V5c0-1.1-.9-2-2-2zm4 0v12h4V3h-4z", "pencil-solid": "M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a.996.996 0 0 0 0-1.41l-2.34-2.34a.996.996 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z", "share-location-solid": "M13.02 19.93v2.02c2.01-.2 3.84-1 5.32-2.21l-1.42-1.43a7.941 7.941 0 0 1-3.9 1.62zM4.03 12c0-4.05 3.03-7.41 6.95-7.93V2.05C5.95 2.58 2.03 6.84 2.03 12c0 5.16 3.92 9.42 8.95 9.95v-2.02c-3.92-.52-6.95-3.88-6.95-7.93zm15.92-1h2.02c-.2-2.01-1-3.84-2.21-5.32l-1.43 1.43c.86 1.1 1.44 2.43 1.62 3.89zm-1.61-6.74a9.981 9.981 0 0 0-5.32-2.21v2.02c1.46.18 2.79.76 3.9 1.62l1.42-1.43zm-.01 12.64 1.43 1.42A9.949 9.949 0 0 0 21.97 13h-2.02a7.941 7.941 0 0 1-1.62 3.9zM16 11.1C16 8.61 14.1 7 12 7s-4 1.61-4 4.1c0 1.66 1.33 3.63 4 5.9 2.67-2.27 4-4.24 4-5.9zm-4 .9a1.071 1.071 0 0 1 0-2.14A1.071 1.071 0 0 1 12 12z", "caret-up-solid": "m7 14 5-5 5 5z", "arrow-up-solid": "m4 12 1.41 1.41L11 7.83V20h2V7.83l5.58 5.59L20 12l-8-8-8 8z", "circle-solid": "M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2z" };
function N(s) {
  return Object.prototype.hasOwnProperty.call(ge, s);
}
function ta(s) {
  return s.endsWith("-solid");
}
function f(s) {
  if (s.name === void 0 || !N(s.name)) return null;
  const e = ta(s.name);
  return a("svg", { class: s.class, viewBox: Hs, fill: e ? "currentColor" : "none", stroke: e ? "none" : "currentColor", "stroke-width": "2", "stroke-linecap": "round", "stroke-linejoin": "round", "aria-hidden": "true", focusable: "false" }, a("path", { d: ge[s.name] }));
}
function Es(s) {
  return a("svg", { class: s.class, viewBox: "0 0 24 24", "aria-hidden": "true", focusable: "false" }, a("circle", { cx: "12", cy: "12", r: "9", fill: "none", stroke: "currentColor", "stroke-width": "3", "stroke-linecap": "round", "stroke-dasharray": "42 15" }));
}
const oi = () => ".sc-ds-accessibility-bar-h{display:block;font-family:var(--ds-font-family-sans)}.bar.sc-ds-accessibility-bar{font-size:var(--ds-font-size-sm);font-weight:var(--ds-font-weight-regular);color:var(--ds-color-link);text-transform:uppercase;letter-spacing:var(--ds-font-letter-spacing-caps);background:var(--ds-color-surface);border-bottom:var(--ds-size-border-width) solid var(--ds-color-border)}.bar__inner.sc-ds-accessibility-bar{display:flex;flex-wrap:wrap;gap:var(--ds-space-1) var(--ds-space-5);align-items:center;justify-content:space-between;max-width:var(--ds-size-container-max);min-height:calc(var(--ds-size-bar-height) - var(--ds-size-border-width));padding:0 var(--ds-size-container-padding);margin:0 auto}.bar__nav.sc-ds-accessibility-bar,.bar__list.sc-ds-accessibility-bar,.bar__tools.sc-ds-accessibility-bar,.bar__end.sc-ds-accessibility-bar{display:flex;flex-wrap:wrap;gap:var(--ds-space-1) var(--ds-space-5);align-items:center}.bar__list.sc-ds-accessibility-bar{padding:0;margin:0;list-style:none}.bar__link.sc-ds-accessibility-bar{display:inline-flex;gap:var(--ds-space-1);align-items:center;min-height:calc(var(--ds-size-bar-height) - var(--ds-size-border-width));color:inherit;text-decoration:none;border-radius:var(--ds-radius-xsm)}.bar__link.sc-ds-accessibility-bar:hover{text-decoration:underline}.bar__link.sc-ds-accessibility-bar:focus-visible{outline:var(--ds-size-focus-ring-width) solid var(--ds-color-focus);outline-offset:2px}.bar__tools.sc-ds-accessibility-bar-s>a,.bar__tools .sc-ds-accessibility-bar-s>a,.bar__end.sc-ds-accessibility-bar-s>a,.bar__end .sc-ds-accessibility-bar-s>a{color:inherit}.bar__icon.sc-ds-accessibility-bar{width:var(--ds-size-icon-sm);height:var(--ds-size-icon-sm)}.bar__tools.sc-ds-accessibility-bar:empty,.bar__end.sc-ds-accessibility-bar:empty{display:none}@media (width < 48rem){.bar__nav.sc-ds-accessibility-bar{flex:1 1 auto;gap:var(--ds-space-2)}.bar__list.sc-ds-accessibility-bar{gap:0}.bar__link.sc-ds-accessibility-bar:not(:focus-visible){position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap;border:0}}", ni = g(class extends m {
  constructor(e) {
    super(), e !== !1 && this.__registerHost();
  }
  links = "[]";
  label = "Atalhos de acessibilidade";
  render() {
    const e = ye(this.links);
    return a(p, { key: "225e273a6e2d23cf1eb7afbd6efd32e209e07c9d" }, a("div", { key: "ca3e91fce4f86d38ffafe5a2755d5b8e56233120", class: "bar" }, a("div", { key: "cf8ec7a3710a5a10a9a7483fff1b6f72cf483265", class: "bar__inner" }, a("nav", { key: "781ff6bee1e9e84735400553baaa6705ccd24ea6", class: "bar__nav", "aria-label": this.label }, a("ul", { key: "2f0f53ff1bb1e0b7ec4cf273ea545accbc3e78c1", class: "bar__list" }, e.map(((t) => a("li", null, a("a", { class: "bar__link", href: t.href }, a(f, { name: t.icon, class: "bar__icon" }), t.label))))), a("div", { key: "5c9aced5eb9a2bcf9079bfc40927d733098f6535", class: "bar__tools" }, a("slot", { key: "83cfa67d7cc0b1d9b5841b7610b06e4ae14e59bc", name: "tools" }))), a("div", { key: "e58cab1b78818549a344428e23ba1c9d615a3827", class: "bar__end" }, a("slot", { key: "660ad683f231ff5eb73cacf79fbe27f281eee29a", name: "end" })))));
  }
  static get style() {
    return oi();
  }
}, [774, "ds-accessibility-bar", { links: [1], label: [1] }]);
function di() {
  if (typeof customElements > "u")
    return;
  ["ds-accessibility-bar"].forEach(((e) => {
    e === "ds-accessibility-bar" && (customElements.get(e) || customElements.define(e, ni));
  }));
}
const ci = di;
function Ue(s, e, t) {
  if (t <= 0 || e < 0 || e >= t) return null;
  switch (s) {
    case "ArrowDown":
      return (e + 1) % t;
    case "ArrowUp":
      return (e - 1 + t) % t;
    case "Home":
      return 0;
    case "End":
      return t - 1;
    default:
      return null;
  }
}
const li = () => ".sc-ds-accordion-h{display:block}.accordion.sc-ds-accordion{display:flex;flex-direction:column}.accordion--cards.sc-ds-accordion{gap:var(--ds-space-3)}.accordion--flat.sc-ds-accordion{border-bottom:var(--ds-size-border-width) solid var(--ds-color-border)}";
let ui = 0;
const fi = g(class extends m {
  constructor(e) {
    super(), e !== !1 && this.__registerHost();
  }
  get host() {
    return this;
  }
  exclusive = !1;
  groupName = `ds-accordion-${++ui}`;
  variant = "cards";
  separated = !1;
  effectiveVariant() {
    return this.separated ? "cards" : ["cards", "joined", "flat"].includes(this.variant) ? this.variant : "cards";
  }
  componentDidLoad() {
    this.propagateGroup();
  }
  propagateGroup() {
    for (const e of this.items())
      e.groupName = this.exclusive ? this.groupName : void 0;
  }
  hasVariantChanged = !1;
  markVariantChanged() {
    this.hasVariantChanged = !0;
  }
  componentDidRender() {
    if (this.hasVariantChanged) {
      this.hasVariantChanged = !1;
      for (const e of this.items()) Wr(e);
    }
  }
  onItemToggle(e) {
    if (!this.exclusive || !e.detail.open) return;
    const t = e.target;
    for (const r of this.items())
      r !== t && r.open && r.toggle(!1);
  }
  onKeyDown(e) {
    const t = this.summaries(), r = t.findIndex(((o) => o === e.target));
    if (r === -1) return;
    const i = Ue(e.key, r, t.length);
    i !== null && (e.preventDefault(), t[i]?.focus());
  }
  items() {
    return Array.from(this.host.querySelectorAll(":scope ds-accordion-item")).filter(((e) => e.closest("ds-accordion") === this.host));
  }
  summaries() {
    return this.items().map(((e) => e.querySelector("summary"))).filter(((e) => e !== null && e.getAttribute("aria-disabled") !== "true"));
  }
  render() {
    return a(p, { key: "97653a9c7905d2b503af8a1a9688517e80fb9d81" }, a("div", { key: "837c9772e655c52230273499ac17b6158675ab00", class: { accordion: !0, [`accordion--${this.effectiveVariant()}`]: !0 } }, a("slot", { key: "1bb6041197e2c8e27ead4cc1851bf0c907567a36" })));
  }
  static get watchers() {
    return { exclusive: [{ propagateGroup: 0 }], separated: [{ markVariantChanged: 0 }], variant: [{ markVariantChanged: 0 }] };
  }
  static get style() {
    return li();
  }
}, [774, "ds-accordion", { exclusive: [4], variant: [513], separated: [516] }, [[0, "dsToggle", "onItemToggle"], [0, "keydown", "onKeyDown"]], { exclusive: [{ propagateGroup: 0 }], separated: [{ markVariantChanged: 0 }], variant: [{ markVariantChanged: 0 }] }]);
function hi() {
  if (typeof customElements > "u")
    return;
  ["ds-accordion"].forEach(((e) => {
    e === "ds-accordion" && (customElements.get(e) || customElements.define(e, fi));
  }));
}
const bi = hi, pi = () => '.sc-ds-accordion-item-h{display:block;font-family:var(--ds-font-family-sans)}.item.sc-ds-accordion-item{color:var(--ds-color-text-default);background:var(--ds-color-surface);border:var(--ds-size-border-width) solid var(--ds-color-border);border-radius:var(--ds-radius-sm)}.item[open].sc-ds-accordion-item{position:relative;z-index:1;border-color:var(--ds-color-border-accent-subtle)}.sc-ds-accordion-item-h:not(:first-of-type) .item.sc-ds-accordion-item{margin-top:calc(-1 * var(--ds-size-border-width));border-top-left-radius:0;border-top-right-radius:0}.sc-ds-accordion-item-h:not(:last-of-type) .item.sc-ds-accordion-item{border-bottom-right-radius:0;border-bottom-left-radius:0}[standalone].sc-ds-accordion-item-h .item.sc-ds-accordion-item{margin-top:0;border-radius:var(--ds-radius-sm)}[data-variant="cards"].sc-ds-accordion-item-h .item.sc-ds-accordion-item{margin-top:0;border-radius:var(--ds-radius-sm)}[data-variant="flat"].sc-ds-accordion-item-h .item.sc-ds-accordion-item{margin-top:0;background:transparent;border:0;border-top:var(--ds-size-border-width) solid var(--ds-color-border);border-radius:0;box-shadow:none}[data-variant="flat"].sc-ds-accordion-item-h .item__summary.sc-ds-accordion-item{min-height:var(--ds-size-control-md);padding:var(--ds-space-3) var(--ds-space-2);border-radius:0}[data-variant="flat"].sc-ds-accordion-item-h .item__summary.sc-ds-accordion-item:hover{background:var(--ds-color-surface-muted)}[data-variant="flat"].sc-ds-accordion-item-h .item__panel.sc-ds-accordion-item{padding:0 var(--ds-space-2) var(--ds-space-3)}.item__summary.sc-ds-accordion-item{display:flex;gap:var(--ds-space-2);align-items:center;justify-content:space-between;min-height:var(--ds-size-control-lg);padding:var(--ds-space-4);color:var(--ds-color-text-default);cursor:pointer;list-style:none;border-radius:var(--ds-radius-sm);transition:background-color var(--ds-motion-duration-fast) ease,     color var(--ds-motion-duration-fast) ease}.sc-ds-accordion-item-h:not(:first-of-type) .item__summary.sc-ds-accordion-item{border-top-left-radius:0;border-top-right-radius:0}.sc-ds-accordion-item-h:not(:last-of-type) .item__summary.sc-ds-accordion-item{border-bottom-right-radius:0;border-bottom-left-radius:0}[standalone].sc-ds-accordion-item-h .item__summary.sc-ds-accordion-item{border-radius:var(--ds-radius-sm)}[data-variant="cards"].sc-ds-accordion-item-h .item__summary.sc-ds-accordion-item{border-radius:var(--ds-radius-sm)}[nested].sc-ds-accordion-item-h .item__summary.sc-ds-accordion-item{border-radius:0}.item__summary.sc-ds-accordion-item::-webkit-details-marker{display:none}.item__summary.sc-ds-accordion-item:hover{background:var(--ds-color-surface-muted)}.item[open].sc-ds-accordion-item>.item__summary.sc-ds-accordion-item{color:var(--ds-color-link);border-bottom-right-radius:0;border-bottom-left-radius:0}.item--heading-link.sc-ds-accordion-item>.item__summary.sc-ds-accordion-item{color:var(--ds-color-link)}.item__summary.sc-ds-accordion-item:focus-visible{outline:var(--ds-size-focus-ring-width) solid var(--ds-color-focus);outline-offset:calc(-1 * var(--ds-size-focus-ring-width))}.item__summary[aria-disabled="true"].sc-ds-accordion-item{color:var(--ds-color-text-muted);pointer-events:none;cursor:not-allowed}.item__heading.sc-ds-accordion-item{margin:0;font-family:var(--ds-font-family-heading);font-size:var(--ds-font-size-xl);font-weight:var(--ds-font-weight-bold);line-height:var(--ds-font-line-height-28);color:inherit}.item__chevron.sc-ds-accordion-item{flex-shrink:0;width:var(--ds-size-icon-md);height:var(--ds-size-icon-md);transition:transform var(--ds-motion-duration-fast) ease}.item[open].sc-ds-accordion-item>.item__summary.sc-ds-accordion-item .item__chevron.sc-ds-accordion-item{transform:rotate(180deg)}[nested].sc-ds-accordion-item-h .item[open].sc-ds-accordion-item>.item__summary.sc-ds-accordion-item .item__chevron.sc-ds-accordion-item{transform:none}[nested].sc-ds-accordion-item-h .item__summary.sc-ds-accordion-item,[nested].sc-ds-accordion-item-h .item__panel.sc-ds-accordion-item{padding-inline:0}.item__panel.sc-ds-accordion-item{padding:0 var(--ds-space-4) var(--ds-space-4);font-size:var(--ds-font-size-md);line-height:var(--ds-font-line-height-24);color:var(--ds-color-text-muted)}[nested].sc-ds-accordion-item-h .item.sc-ds-accordion-item{margin-top:0;background:transparent;border:0;border-top:var(--ds-size-border-width) solid var(--ds-color-border);border-radius:0}[nested].sc-ds-accordion-item-h .item__heading.sc-ds-accordion-item{font-family:var(--ds-font-family-sans);font-weight:var(--ds-font-weight-semibold);color:var(--ds-color-text-default)}[nested].sc-ds-accordion-item-h .item__summary.sc-ds-accordion-item:hover{background:transparent;color:var(--ds-color-link)}.item[open].sc-ds-accordion-item>.item__panel.sc-ds-accordion-item{animation:ds-panel-in var(--ds-motion-duration-base) var(--ds-motion-easing-standard)}@keyframes ds-panel-in{from{opacity:0;transform:translateY(-4px)}to{opacity:1;transform:none}}.item__panel.sc-ds-accordion-item-s>:first-child,.item__panel .sc-ds-accordion-item-s>:first-child{margin-top:0}.item__panel.sc-ds-accordion-item-s>:last-child,.item__panel .sc-ds-accordion-item-s>:last-child{margin-bottom:0}@media (prefers-reduced-motion: reduce){.item__summary.sc-ds-accordion-item,.item__chevron.sc-ds-accordion-item{transition:none}.item[open].sc-ds-accordion-item>.item__panel.sc-ds-accordion-item{animation:none}}', mi = g(class extends m {
  constructor(e) {
    super(), e !== !1 && this.__registerHost(), this.dsToggle = y(this, "dsToggle");
  }
  get host() {
    return this;
  }
  heading = "";
  headingLevel = "3";
  open = !1;
  disabled = !1;
  groupName;
  standalone = !1;
  nested = !1;
  headingTone = "default";
  dsToggle;
  detailsEl;
  componentWillLoad() {
    const e = this.host.querySelector("details");
    e !== null && e.open !== this.open && (this.open = e.open);
  }
  syncDetails(e) {
    this.detailsEl !== void 0 && this.detailsEl.open !== e && (this.detailsEl.open = e);
  }
  async toggle(e) {
    if (this.disabled) return;
    const t = e ?? !this.open;
    t !== this.open && (this.open = t, this.dsToggle.emit({ open: t }));
  }
  onNativeToggle = (e) => {
    const t = e.currentTarget;
    t.open !== this.open && (this.open = t.open, this.dsToggle.emit({ open: t.open }));
  };
  onSummaryClick = (e) => {
    this.disabled && e.preventDefault();
  };
  accordionVariant() {
    const e = this.host.parentElement?.closest("ds-accordion");
    if (e == null) return;
    if (e.hasAttribute("separated")) return "cards";
    const t = e.getAttribute("variant");
    return t === "joined" || t === "flat" ? t : "cards";
  }
  render() {
    const t = `h${["2", "3", "4"].includes(this.headingLevel) ? this.headingLevel : "3"}`;
    return a(p, { key: "505ca1f4d0b261af6e045c826c5fba3a7da705bc", "data-variant": this.accordionVariant() }, a("details", { key: "8ed77adcb8cb57f8953c045b66de05b4d6ccd50d", class: { item: !0, "item--heading-link": this.headingTone === "link" }, open: this.detailsEl?.open ?? this.open, name: this.groupName, onToggle: this.onNativeToggle, ref: (r) => this.detailsEl = r }, a("summary", { key: "feeeead518b56be7a99d09194f99867f7ae610fe", class: "item__summary", "aria-disabled": this.disabled ? "true" : void 0, tabIndex: this.disabled ? -1 : void 0, onClick: this.onSummaryClick }, a(t, { key: "cf81d290da2f6823408a542077df12e7ad496903", class: "item__heading" }, this.heading, a("slot", { key: "01a147a87dcc1e382bd46319f5b2b6ba9ac61674", name: "heading" })), a(f, { key: "6b334a32d8bb57f7bb8a8003a1f963a5d9b9e3a5", name: this.nested ? this.open ? "minus" : "plus" : "chevron-down", class: "item__chevron" })), a("div", { key: "bef732f57fa2054f14c7d8329a82b6cd60319034", class: "item__panel" }, a("slot", { key: "034d03a964c3011296f4754b65ea8919ccf5d31f" }))));
  }
  static get watchers() {
    return { open: [{ syncDetails: 0 }] };
  }
  static get style() {
    return pi();
  }
}, [774, "ds-accordion-item", { heading: [1], headingLevel: [1, "heading-level"], open: [1540], disabled: [4], groupName: [1, "group-name"], standalone: [516], nested: [516], headingTone: [1, "heading-tone"], toggle: [64] }, void 0, { open: [{ syncDetails: 0 }] }]);
function gi() {
  if (typeof customElements > "u")
    return;
  ["ds-accordion-item"].forEach(((e) => {
    e === "ds-accordion-item" && (customElements.get(e) || customElements.define(e, mi));
  }));
}
const vi = gi, _i = () => ".sc-ds-badge-h{display:inline-flex;max-width:100%;vertical-align:middle;font-family:var(--ds-font-family-sans)}.badge.sc-ds-badge{display:inline-flex;gap:var(--ds-space-1);align-items:center;padding:0 var(--ds-space-2);font-size:var(--ds-font-size-xs);font-weight:var(--ds-font-weight-bold);line-height:1.6;color:var(--ds-color-text-default);max-width:100%;overflow-wrap:break-word;background:var(--ds-color-surface-muted);border:var(--ds-size-border-width) solid var(--ds-color-border-strong);border-radius:var(--ds-radius-xsm)}.badge--sm.sc-ds-badge{font-size:var(--ds-font-size-xs);line-height:1.4}.badge--md.sc-ds-badge{font-size:var(--ds-font-size-sm);line-height:1.6}.badge--primary.sc-ds-badge,.badge--success.sc-ds-badge,.badge--warning.sc-ds-badge,.badge--danger.sc-ds-badge,.badge--info.sc-ds-badge,.badge--tertiary.sc-ds-badge,.badge--orange.sc-ds-badge,.badge--strong.sc-ds-badge{border-radius:var(--ds-radius-huge)}.badge--primary.sc-ds-badge{color:var(--ds-color-accent);background:var(--ds-color-accent-soft);border-color:var(--ds-color-accent)}.badge--success.sc-ds-badge{color:var(--ds-color-status-success-fg);background:var(--ds-color-status-success-bg);border-color:var(--ds-color-status-success-fg)}.badge--warning.sc-ds-badge{color:var(--ds-color-status-warning-fg);background:var(--ds-color-status-warning-bg);border-color:var(--ds-color-status-warning-fg)}.badge--danger.sc-ds-badge{color:var(--ds-color-status-danger-fg);background:var(--ds-color-status-danger-bg);border-color:var(--ds-color-status-danger-fg)}.badge--info.sc-ds-badge{color:var(--ds-color-status-info-fg);background:var(--ds-color-status-info-bg);border-color:var(--ds-color-status-info-fg)}.badge--tertiary.sc-ds-badge{color:var(--ds-color-accent-tertiary-soft-fg);background:var(--ds-color-accent-tertiary-soft);border-color:var(--ds-color-action-tertiary-bg)}.badge--orange.sc-ds-badge{color:var(--ds-color-accent-orange-soft-fg);background:var(--ds-color-accent-orange-soft);border-color:var(--ds-color-accent-orange)}.badge--strong.sc-ds-badge{color:var(--ds-color-surface);background:var(--ds-color-text-default);border-color:var(--ds-color-text-default)}.badge__icon.sc-ds-badge{flex-shrink:0;width:var(--ds-size-icon-sm);height:var(--ds-size-icon-sm)}", yi = g(class extends m {
  constructor(e) {
    super(), e !== !1 && this.__registerHost();
  }
  tone = "neutral";
  size = "md";
  icon;
  render() {
    const e = this.icon !== void 0 && N(this.icon) ? this.icon : void 0;
    return a(p, { key: "4c7fc03288942ef8e10c3e6ce6aa4520d53f400e" }, a("span", { key: "83f3394ffccc77af99c7908d7f6d988444dfa286", class: ti(this.tone, this.size) }, e !== void 0 && a(f, { key: "c4a06ccd7dfa6ec0ae2ac1d106d0cece8f192cc4", name: e, class: "badge__icon" }), a("slot", { key: "d9b78229dc592b135d6ae2b64642b44b64da5702" })));
  }
  static get style() {
    return _i();
  }
}, [774, "ds-badge", { tone: [1], size: [1], icon: [1] }]);
function ce() {
  if (typeof customElements > "u")
    return;
  ["ds-badge"].forEach(((e) => {
    e === "ds-badge" && (customElements.get(e) || customElements.define(e, yi));
  }));
}
const ki = ce;
function xi(s) {
  if (!s) return [];
  let e;
  try {
    e = JSON.parse(s);
  } catch {
    return [];
  }
  if (!Array.isArray(e)) return [];
  const t = [];
  for (const r of e) {
    if (typeof r != "object" || r === null) continue;
    const { label: i, href: o } = r;
    typeof i != "string" || i.trim() === "" || t.push(typeof o == "string" && o !== "" ? { label: i, href: o } : { label: i });
  }
  return t;
}
const wi = () => ".sc-ds-breadcrumb-h{display:block;font-family:var(--ds-font-family-sans)}.breadcrumb.sc-ds-breadcrumb{display:flex;gap:var(--ds-space-3);align-items:center;min-width:0}.breadcrumb__back.sc-ds-breadcrumb{display:inline-flex;flex-shrink:0;align-items:center;justify-content:center;width:var(--ds-size-control-sm);height:var(--ds-size-control-sm);color:var(--ds-color-text-default);background:var(--ds-color-surface);border:var(--ds-size-border-width) solid var(--ds-color-border-strong);border-radius:var(--ds-radius-huge);transition:border-color var(--ds-motion-duration-fast) ease,     background-color var(--ds-motion-duration-fast) ease}.breadcrumb__back.sc-ds-breadcrumb:hover{background:var(--ds-color-surface-muted);border-color:var(--ds-color-border-accent)}.breadcrumb__back.sc-ds-breadcrumb:focus-visible{outline:var(--ds-size-focus-ring-width) solid var(--ds-color-focus);outline-offset:2px}.breadcrumb__back-icon.sc-ds-breadcrumb{width:var(--ds-size-icon-md);height:var(--ds-size-icon-md)}.breadcrumb__list.sc-ds-breadcrumb{display:flex;flex-wrap:nowrap;gap:var(--ds-space-2);align-items:center;min-width:0;padding:0;margin:0;font-size:var(--ds-font-size-sm);color:var(--ds-color-text-default);list-style:none}.breadcrumb__item.sc-ds-breadcrumb{display:inline-flex;gap:var(--ds-space-2);align-items:center;min-width:0}.breadcrumb__link.sc-ds-breadcrumb{display:inline-flex;align-items:center;min-width:0;color:var(--ds-color-link);text-decoration:none;border-radius:var(--ds-radius-xsm);transition:color var(--ds-motion-duration-fast) ease}.breadcrumb__link.sc-ds-breadcrumb:hover{color:var(--ds-color-link-hover);text-decoration:underline}.breadcrumb__link.sc-ds-breadcrumb:focus-visible{outline:var(--ds-size-focus-ring-width) solid var(--ds-color-focus);outline-offset:2px}.breadcrumb__home.sc-ds-breadcrumb{width:var(--ds-size-icon-md);height:var(--ds-size-icon-md)}.breadcrumb__label.sc-ds-breadcrumb,.breadcrumb__current.sc-ds-breadcrumb{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.breadcrumb__current.sc-ds-breadcrumb{color:var(--ds-color-text-default)}.breadcrumb__separator.sc-ds-breadcrumb{flex-shrink:0;width:var(--ds-size-icon-sm);height:var(--ds-size-icon-sm);color:var(--ds-color-border-strong)}.breadcrumb__sr-only.sc-ds-breadcrumb{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap;border:0}.breadcrumb__item.sc-ds-breadcrumb:not(:last-child){flex:0 1 auto;min-width:2.75rem;max-width:min(20rem, 45%)}.breadcrumb__item.sc-ds-breadcrumb:last-child{flex:0 100 auto;min-width:min(5rem, 35%)}@media (prefers-reduced-motion: reduce){.breadcrumb__link.sc-ds-breadcrumb,.breadcrumb__back.sc-ds-breadcrumb{transition:none}}", zi = g(class extends m {
  constructor(e) {
    super(), e !== !1 && this.__registerHost();
  }
  items = "[]";
  label = "Trilha de navegação";
  homeIcon = !1;
  backHref;
  backLabel = "Voltar";
  render() {
    const e = xi(this.items), t = e.length - 1;
    return a(p, { key: "219e4ca52a0e5434977af6a886958d574c9dcb4f" }, a("nav", { key: "5421a972e616860fbc15583b2389b7dac2ff51ed", class: "breadcrumb", "aria-label": this.label }, this.backHref !== void 0 && this.backHref !== "" && a("a", { key: "514ed6ae06458b51a9de43a434706f41193ddd1d", class: "breadcrumb__back", href: this.backHref, "aria-label": this.backLabel }, a(f, { key: "66c0163692d4e47502925b0068ee4038f6827dda", name: "arrow-left", class: "breadcrumb__back-icon" })), a("ol", { key: "d31fd910a0de4203ffe60911d28d7f7a79278bcf", class: "breadcrumb__list" }, e.map(((r, i) => {
      const o = i === t;
      return a("li", { class: "breadcrumb__item" }, r.href !== void 0 && !o ? a("a", { class: "breadcrumb__link", href: r.href }, this.homeIcon && i === 0 ? a(f, { name: "home-solid", class: "breadcrumb__home" }) : null, a("span", { class: { breadcrumb__label: !0, "breadcrumb__sr-only": this.homeIcon && i === 0 }, title: r.label }, r.label)) : a("span", { class: "breadcrumb__current", "aria-current": o ? "page" : void 0, title: r.label }, r.label), !o && a(f, { name: "chevron-right", class: "breadcrumb__separator" }));
    })))));
  }
  static get style() {
    return wi();
  }
}, [514, "ds-breadcrumb", { items: [1], label: [1], homeIcon: [4, "home-icon"], backHref: [1, "back-href"], backLabel: [1, "back-label"] }]);
function Ci() {
  if (typeof customElements > "u")
    return;
  ["ds-breadcrumb"].forEach(((e) => {
    e === "ds-breadcrumb" && (customElements.get(e) || customElements.define(e, zi));
  }));
}
const $i = Ci;
function aa(s) {
  const e = s.__childNodes ?? s.childNodes;
  for (const t of Array.from(e))
    if (t.nodeType !== Node.COMMENT_NODE && (t.textContent ?? "").trim() !== "")
      return !0;
  return !1;
}
const Li = ["sm", "md", "lg"], ra = ["primary", "secondary", "tertiary", "neutral", "danger"], Mi = ["filled", "outline", "subtle", "text"], Xe = { primary: ["primary", "filled"], secondary: ["primary", "outline"], ghost: ["neutral", "filled"], danger: ["danger", "outline"], success: ["secondary", "filled"], "success-outline": ["secondary", "outline"] };
function Hi(s) {
  const e = s.variant !== void 0 && s.variant in Xe ? Xe[s.variant] : Xe.primary, t = ra.includes(s.tone ?? "") ? s.tone : e[0], r = Mi.includes(s.appearance ?? "") ? s.appearance : e[1];
  return { tone: t, appearance: r };
}
function ia(s) {
  const e = s.href?.trim();
  if (e !== void 0 && e !== "") {
    const t = s.target === "_blank", r = s.rel ?? (t ? "noopener noreferrer" : void 0);
    return { tag: "a", attributes: { href: s.disabled ? void 0 : e, target: s.target, rel: r, download: s.download, "aria-disabled": s.disabled ? "true" : void 0, role: s.disabled ? "link" : void 0 } };
  }
  return { tag: "button", attributes: { type: s.type, disabled: s.disabled, "aria-disabled": s.disabled ? "true" : void 0 } };
}
function vs(s) {
  const { tone: e, appearance: t } = Hi(s), r = Li.includes(s.size) ? s.size : "md", i = ["btn", `btn--${e}`, `btn--${t}`, `btn--${r}`];
  return s.shape === "rounded" && i.push("btn--rounded"), s.fullWidth && i.push("btn--full"), s.hasIcon && i.push(`btn--icon-${s.iconPosition === "end" ? "end" : "start"}`), s.hasIcon && s.iconOnly === !0 && i.push("btn--icon-only"), s.loading === !0 && i.push("btn--loading"), i.join(" ");
}
const Ei = () => '.sc-ds-button-h{display:inline-flex;vertical-align:middle;max-width:100%}.ds-button--full.sc-ds-button-h{display:flex;width:100%}.btn.sc-ds-button{--ds-btn-bg:var(--ds-color-action-bg);--ds-btn-bg-hover:var(--ds-color-action-bg-hover);--ds-btn-bg-active:var(--ds-color-action-bg-active);--ds-btn-fg:var(--ds-color-action-fg);--ds-btn-color:var(--ds-color-action-outline);--ds-btn-soft:var(--ds-color-action-soft);display:inline-flex;flex:1 1 auto;gap:var(--ds-space-2);align-items:center;justify-content:center;min-height:var(--ds-size-control-md);padding:0 var(--ds-space-5);margin:0;font-family:var(--ds-font-family-sans);font-size:var(--ds-font-size-sm);font-weight:var(--ds-font-weight-semibold);line-height:1;color:var(--ds-btn-fg);text-align:center;text-decoration:none;white-space:nowrap;cursor:pointer;background:var(--ds-btn-bg);border:var(--ds-size-border-width) solid var(--ds-btn-bg);border-radius:var(--ds-radius-huge);transition:background-color var(--ds-motion-duration-fast) var(--ds-motion-easing-standard),     color var(--ds-motion-duration-fast) var(--ds-motion-easing-standard),     border-color var(--ds-motion-duration-fast) var(--ds-motion-easing-standard),     box-shadow var(--ds-motion-duration-fast) var(--ds-motion-easing-standard),     transform var(--ds-motion-duration-fast) var(--ds-motion-easing-standard)}.btn.sc-ds-button:active:not(:disabled,[aria-disabled="true"]).sc-ds-button{transform:translateY(1px)}.btn--secondary.sc-ds-button{--ds-btn-bg:var(--ds-color-action-positive-bg);--ds-btn-bg-hover:var(--ds-color-action-positive-bg-hover);--ds-btn-bg-active:var(--ds-color-action-positive-bg-hover);--ds-btn-fg:var(--ds-color-action-positive-fg);--ds-btn-color:var(--ds-color-action-positive-bg);--ds-btn-soft:var(--ds-color-status-success-bg)}.btn--tertiary.sc-ds-button{--ds-btn-bg:var(--ds-color-action-tertiary-bg);--ds-btn-bg-hover:var(--ds-color-action-tertiary-bg-hover);--ds-btn-bg-active:var(--ds-color-action-tertiary-bg-hover);--ds-btn-fg:var(--ds-color-action-tertiary-fg);--ds-btn-color:var(--ds-color-action-tertiary-fg);--ds-btn-soft:var(--ds-color-action-tertiary-bg)}.btn--neutral.sc-ds-button{--ds-btn-bg:var(--ds-color-action-neutral-bg);--ds-btn-bg-hover:var(--ds-color-action-neutral-bg-hover);--ds-btn-bg-active:var(--ds-color-action-neutral-bg-hover);--ds-btn-fg:var(--ds-color-action-neutral-fg);--ds-btn-color:var(--ds-color-text-default);--ds-btn-soft:var(--ds-color-action-neutral-bg)}.btn--danger.sc-ds-button{--ds-btn-bg:var(--ds-color-status-danger-fg);--ds-btn-bg-hover:var(--ds-color-status-danger-fg);--ds-btn-bg-active:var(--ds-color-status-danger-fg);--ds-btn-fg:var(--ds-color-action-fg);--ds-btn-color:var(--ds-color-status-danger-fg);--ds-btn-soft:var(--ds-color-status-danger-bg)}.btn--filled.sc-ds-button:hover{background:var(--ds-btn-bg-hover);border-color:var(--ds-btn-bg-hover)}.btn--filled.sc-ds-button:active{background:var(--ds-btn-bg-active);border-color:var(--ds-btn-bg-active)}.btn--outline.sc-ds-button{color:var(--ds-btn-color);background:var(--ds-color-surface);border-color:var(--ds-btn-color)}.btn--outline.sc-ds-button:hover,.btn--outline.sc-ds-button:active{background:var(--ds-btn-soft)}.btn--subtle.sc-ds-button{color:var(--ds-color-text-default);background:var(--ds-color-surface);border-color:var(--ds-color-border-strong)}.btn--subtle.sc-ds-button:hover,.btn--subtle.sc-ds-button:active{color:var(--ds-btn-color)}.btn--text.sc-ds-button{padding:0 var(--ds-space-2);color:var(--ds-btn-color);background:transparent;border-color:transparent}.btn--text.sc-ds-button:hover,.btn--text.sc-ds-button:active{background:var(--ds-btn-soft)}.btn.sc-ds-button:focus-visible{outline:var(--ds-size-focus-ring-width) solid var(--ds-color-focus);outline-offset:2px}.btn--sm.sc-ds-button{min-height:var(--ds-size-control-sm);padding:0 var(--ds-space-4);font-size:var(--ds-font-size-xs)}.btn--text.btn--sm.sc-ds-button{padding:0 var(--ds-space-1)}.btn--lg.sc-ds-button{min-height:var(--ds-size-control-lg);padding:0 var(--ds-space-5);font-size:var(--ds-font-size-md)}@media (width < 48rem){.btn--lg.sc-ds-button{min-height:var(--ds-size-control-md)}}.btn--full.sc-ds-button{width:100%}.btn--rounded.sc-ds-button{border-radius:var(--ds-radius-sm)}.btn--icon-only.sc-ds-button{flex:0 0 auto;width:var(--ds-size-control-md);padding:0}.btn--icon-only.btn--sm.sc-ds-button{width:var(--ds-size-control-sm)}.btn--icon-only.btn--lg.sc-ds-button{width:var(--ds-size-control-lg)}@media (width < 48rem){.btn--icon-only.btn--lg.sc-ds-button{width:var(--ds-size-control-md)}}.btn.sc-ds-button:disabled,.btn[aria-disabled="true"].sc-ds-button{cursor:not-allowed;opacity:var(--ds-opacity-50)}.btn__icon.sc-ds-button{flex-shrink:0;width:var(--ds-size-icon-md);height:var(--ds-size-icon-md)}.btn--sm.sc-ds-button .btn__icon.sc-ds-button{width:var(--ds-size-icon-sm);height:var(--ds-size-icon-sm)}.btn__label.sc-ds-button:empty{display:none}.btn--loading.sc-ds-button,.btn--loading[aria-disabled="true"].sc-ds-button{position:relative;cursor:progress;opacity:var(--ds-opacity-100)}.btn--loading.sc-ds-button .btn__label.sc-ds-button,.btn--loading.sc-ds-button .btn__icon.sc-ds-button{opacity:var(--ds-opacity-0)}.btn__spinner.sc-ds-button{position:absolute;inset:0;width:var(--ds-size-icon-md);height:var(--ds-size-icon-md);margin:auto;animation:ds-btn-spin var(--ds-motion-duration-slow) linear infinite}.btn--sm.sc-ds-button .btn__spinner.sc-ds-button{width:var(--ds-size-icon-sm);height:var(--ds-size-icon-sm)}@keyframes ds-btn-spin{to{transform:rotate(360deg)}}@media (prefers-reduced-motion: reduce){.btn.sc-ds-button{transition:none}.btn.sc-ds-button:active:not(:disabled,[aria-disabled="true"]).sc-ds-button{transform:none}.btn__spinner.sc-ds-button{opacity:var(--ds-opacity-60);animation:none}}@media (forced-colors: active){.btn--filled.sc-ds-button{color:ButtonFace;background:ButtonText;border-color:ButtonText}}', Vi = g(class extends m {
  constructor(e) {
    super(), e !== !1 && this.__registerHost();
  }
  get host() {
    return this;
  }
  variant = "primary";
  tone;
  appearance;
  size = "md";
  shape = "pill";
  type = "button";
  href;
  target;
  rel;
  download;
  disabled = !1;
  fullWidth = !1;
  icon;
  iconPosition = "start";
  label;
  loading = !1;
  hasText = !0;
  componentWillLoad() {
    this.hasText = aa(this.host);
  }
  onClick = (e) => {
    this.loading && (e.preventDefault(), e.stopImmediatePropagation());
  };
  render() {
    const e = ia({ href: this.href, target: this.target, rel: this.rel, download: this.download, type: this.type, disabled: this.disabled }), t = this.icon !== void 0 && N(this.icon) ? this.icon : void 0, r = e.tag, i = t !== void 0 && !this.hasText, o = vs({ variant: this.variant, tone: this.tone, appearance: this.appearance, size: this.size, shape: this.shape, fullWidth: this.fullWidth, hasIcon: t !== void 0, iconPosition: this.iconPosition, iconOnly: i, loading: this.loading }), n = t === void 0 ? null : a(f, { name: t, class: "btn__icon" });
    return a(p, { key: "a41d0673e409c4b5a70482161e4fb44147d7a995", class: { "ds-button--full": this.fullWidth } }, a(r, { key: "4d03b803604211e5c3f622ae28d71bbd897bf82b", class: o, ...e.attributes, "aria-label": this.label, "aria-busy": this.loading ? "true" : void 0, "aria-disabled": this.loading || this.disabled ? "true" : void 0, "aria-describedby": this.host.getAttribute("aria-describedby") ?? void 0, onClick: this.onClick }, this.iconPosition !== "end" && n, a("span", { key: "7b04db952983432721afb4d01dcd5525e28bb390", class: "btn__label" }, a("slot", { key: "b144c75feded07523436392bff3a5dea954e0a14" })), this.iconPosition === "end" && n, this.loading && a(Es, { key: "d44c06a4363c870b11f675490040053b45862306", class: "btn__spinner" })));
  }
  static get style() {
    return Ei();
  }
}, [774, "ds-button", { variant: [1], tone: [1], appearance: [1], size: [1], shape: [1], type: [1], href: [1], target: [1], rel: [1], download: [1], disabled: [4], fullWidth: [4, "full-width"], icon: [1], iconPosition: [1, "icon-position"], label: [1], loading: [4] }]);
function oa() {
  if (typeof customElements > "u")
    return;
  ["ds-button"].forEach(((e) => {
    e === "ds-button" && (customElements.get(e) || customElements.define(e, Vi));
  }));
}
const Si = oa, Ti = () => ".sc-ds-card-h{display:block;height:100%;font-family:var(--ds-font-family-sans)}.card.sc-ds-card{display:flex;flex-direction:column;gap:var(--ds-space-4);box-sizing:border-box;height:100%;padding:var(--ds-space-5);color:var(--ds-color-text-default);background:var(--ds-color-surface);border:var(--ds-size-border-width) solid var(--ds-color-border);border-radius:var(--ds-radius-sm);box-shadow:var(--ds-shadow-sm);transition:border-color var(--ds-motion-duration-fast) var(--ds-motion-easing-standard),     box-shadow var(--ds-motion-duration-base) var(--ds-motion-easing-standard),     transform var(--ds-motion-duration-base) var(--ds-motion-easing-standard)}.card--flush.sc-ds-card{padding:0}.card--muted.sc-ds-card{background:var(--ds-color-surface-muted);border-color:var(--ds-color-surface-muted);box-shadow:none}.card--brand-header.sc-ds-card{padding-top:0;overflow:hidden}.card--brand-header.sc-ds-card .card__header.sc-ds-card{gap:var(--ds-space-2);align-items:center;margin:0 calc(-1 * var(--ds-space-5));padding:var(--ds-space-3) var(--ds-space-5);color:var(--ds-color-brand-fg);background:var(--ds-color-brand-bg)}.card--brand-header.sc-ds-card .card__header.sc-ds-card .card__icon.sc-ds-card,.card--brand-header.sc-ds-card .card__header.sc-ds-card .card__description.sc-ds-card{color:inherit}.card--brand-header.sc-ds-card .card__header.sc-ds-card .card__title.sc-ds-card{font-size:var(--ds-font-size-lg)}.card--interactive.sc-ds-card:hover{border-color:var(--ds-color-border-accent);box-shadow:var(--ds-shadow-md);transform:translateY(-2px)}.card__header.sc-ds-card{display:flex;gap:var(--ds-space-3);align-items:flex-start}.card__icon.sc-ds-card{display:inline-flex;flex-shrink:0;align-items:center;justify-content:center;width:var(--ds-size-icon-lg);height:var(--ds-size-icon-lg);margin-top:0.125rem;color:var(--ds-color-accent)}.card__icon.sc-ds-card svg.sc-ds-card{width:100%;height:100%}.card__icon--success.sc-ds-card{color:var(--ds-color-status-success-fg)}.card__icon--warning.sc-ds-card{color:var(--ds-color-status-warning-fg)}.card__icon--danger.sc-ds-card{color:var(--ds-color-status-danger-fg)}.card__icon--info.sc-ds-card{color:var(--ds-color-status-info-fg)}.card__icon--neutral.sc-ds-card{color:var(--ds-color-text-muted)}.card__heading.sc-ds-card{display:flex;flex:1 1 auto;flex-direction:column;gap:var(--ds-space-1);min-width:0}.card__title.sc-ds-card{margin:0;font-family:var(--ds-font-family-heading);font-size:var(--ds-font-size-xl);font-weight:var(--ds-font-weight-bold);line-height:var(--ds-font-line-height-tight)}.card__description.sc-ds-card{margin:0;font-size:var(--ds-font-size-sm);line-height:var(--ds-font-line-height-normal);color:var(--ds-color-text-muted)}.card__actions.sc-ds-card:empty,.card__footer.sc-ds-card:empty{display:none}.card__body.sc-ds-card{flex:1 1 auto;min-width:0}.card__footer.sc-ds-card{display:flex;flex-wrap:wrap;gap:var(--ds-space-3)}@media (prefers-reduced-motion: reduce){.card.sc-ds-card{transition:none}.card--interactive.sc-ds-card:hover{transform:none}}", Ni = g(class extends m {
  constructor(e) {
    super(), e !== !1 && this.__registerHost();
  }
  heading;
  headingLevel = "2";
  description;
  icon;
  tone = "primary";
  flush = !1;
  interactive = !1;
  muted = !1;
  brandHeader = !1;
  headingId;
  render() {
    const e = this.heading !== void 0 && this.heading !== "", r = `h${["2", "3", "4"].includes(this.headingLevel) ? this.headingLevel : "2"}`, i = e ? "section" : "div", o = this.icon !== void 0 && N(this.icon) ? this.icon : void 0;
    return a(p, { key: "d97acb6f1dc961f1ad797f7e588b5d47710c88cb" }, a(i, { key: "04769ec68439576a4f5aa3586a41acd3f8ec9e73", class: { card: !0, "card--flush": this.flush, "card--interactive": this.interactive, "card--muted": this.muted, "card--brand-header": this.brandHeader }, "aria-labelledby": e ? this.headingId : void 0 }, a("slot", { key: "9ba3f6a39480e92737856071a79299fcf775487e", name: "header" }, e && a("div", { key: "08b878fc185ac49bcd03964bfa19a385aade8733", class: "card__header" }, o !== void 0 && a("span", { key: "f7b5402bee78a29a03758b9c778749b9e9a1303e", class: `card__icon card__icon--${this.tone}`, "aria-hidden": "true" }, a(f, { key: "b457c3613207697afba7085ab413e56ea04f838a", name: o })), a("div", { key: "33868bc0f39e8c37cdb80d98777030bce9caf978", class: "card__heading" }, a(r, { key: "3c854e82b4c37b03c03152b96d68dc511a98af62", class: "card__title", id: this.headingId }, this.heading), this.description && a("p", { key: "0ed5460fcbe4c5bb5c07f1e4e8e637938861ecd8", class: "card__description" }, this.description)), a("div", { key: "f5d4c4c564960ed133bd9f9c13e336ad7e3e868c", class: "card__actions" }, a("slot", { key: "0ce904fcb9bf51a2ae46b44d77c21948971c12e0", name: "actions" })))), a("div", { key: "5d45d82c3bfab25e725991a6601b5a29f28a92f0", class: "card__body" }, a("slot", { key: "c1493bcb19c78655b9b81f1e25ba5729aeece3f5" })), a("div", { key: "92275d8ce633d66fcf38104ef8caa797a1941d8c", class: "card__footer" }, a("slot", { key: "a76696eeef04ec69bd6a276a7e8b3fd025d249cd", name: "footer" }))));
  }
  static get style() {
    return Ti();
  }
}, [774, "ds-card", { heading: [1], headingLevel: [1, "heading-level"], description: [1], icon: [1], tone: [1], flush: [4], interactive: [4], muted: [4], brandHeader: [4, "brand-header"], headingId: [1, "heading-id"] }]);
function Ii() {
  if (typeof customElements > "u")
    return;
  ["ds-card"].forEach(((e) => {
    e === "ds-card" && (customElements.get(e) || customElements.define(e, Ni));
  }));
}
const Ai = Ii, rt = 1;
function Di(s) {
  const e = Math.max(s.scrollWidth - s.viewportWidth, 0);
  return { prev: s.scrollLeft > rt, next: s.scrollLeft < e - rt };
}
function ji(s, e) {
  let t = 0, r = Number.POSITIVE_INFINITY;
  return e.forEach(((i, o) => {
    const n = Math.abs(i - s);
    n < r && (r = n, t = o);
  })), t;
}
function Fi(s, e) {
  const t = Math.max(Math.floor(s.viewportWidth * 0.9), 1), r = Math.max(s.scrollWidth - s.viewportWidth, 0), i = e === "next" ? s.scrollLeft + t : s.scrollLeft - t;
  return Math.min(Math.max(i, 0), r);
}
const Oi = () => ".sc-ds-carousel-h{display:block;font-family:var(--ds-font-family-sans)}.carousel.sc-ds-carousel{position:relative;display:flex;flex-direction:column;gap:var(--ds-space-1)}.carousel__row.sc-ds-carousel{position:relative;display:flex;gap:var(--ds-space-3);align-items:center}.carousel__track.sc-ds-carousel{display:flex;flex:1 1 auto;gap:var(--ds-space-4);min-width:0;margin-inline-end:var(--ds-carousel-bleed-end, 0);padding:var(--ds-space-1);overflow-x:auto;scroll-snap-type:x mandatory;scroll-padding-inline:var(--ds-space-1);scrollbar-width:none;border-radius:var(--ds-radius-sm)}.carousel__track.sc-ds-carousel::-webkit-scrollbar{display:none}.carousel__track.sc-ds-carousel:focus-visible{outline:var(--ds-size-focus-ring-width) solid var(--ds-color-focus);outline-offset:2px}.carousel__track.sc-ds-carousel-s>*,.carousel__track .sc-ds-carousel-s>*{flex:0 0 min(var(--ds-carousel-item-width, 18rem), 100%);scroll-snap-align:start}.carousel__button.sc-ds-carousel{display:inline-flex;flex-shrink:0;align-items:center;justify-content:center;width:var(--ds-size-control-lg);height:var(--ds-size-control-lg);color:var(--ds-color-text-default);cursor:pointer;background:var(--ds-color-surface);border:var(--ds-size-border-width) solid var(--ds-color-border);border-radius:var(--ds-radius-huge)}@media (width >= 84rem){.carousel__button.sc-ds-carousel{position:absolute;top:50%;transform:translateY(-50%)}.carousel__button--prev.sc-ds-carousel{right:calc(100% + var(--ds-space-4))}.carousel__button--next.sc-ds-carousel{left:calc(100% + var(--ds-space-4))}}.carousel__button[hidden].sc-ds-carousel{display:none}.carousel__button.sc-ds-carousel:hover:enabled{border-color:var(--ds-color-accent);color:var(--ds-color-link)}.carousel__button.sc-ds-carousel:disabled{cursor:default;opacity:0.4}.carousel__button.sc-ds-carousel:focus-visible{outline:var(--ds-size-focus-ring-width) solid var(--ds-color-focus);outline-offset:2px}.carousel__chevron.sc-ds-carousel{width:var(--ds-size-icon-md);height:var(--ds-size-icon-md)}.carousel__chevron--prev.sc-ds-carousel{transform:rotate(180deg)}.carousel__dots.sc-ds-carousel{display:flex;gap:var(--ds-space-2);align-items:center;justify-content:center;min-height:var(--ds-size-control-sm)}.carousel__dot.sc-ds-carousel{width:var(--ds-space-6);height:var(--ds-space-2);padding:0;cursor:pointer;background:var(--ds-color-surface-muted);border:0;border-radius:var(--ds-radius-huge);transition:background-color var(--ds-motion-duration-fast) var(--ds-motion-easing-standard)}.carousel__dot--active.sc-ds-carousel{background:var(--ds-color-action-bg)}.carousel__dot.sc-ds-carousel:focus-visible{outline:var(--ds-size-focus-ring-width) solid var(--ds-color-focus);outline-offset:2px}@media (width < 48rem){.carousel__row.sc-ds-carousel{gap:0}.carousel__button.sc-ds-carousel{display:none}.sc-ds-carousel-h[narrow-only] .carousel__track.sc-ds-carousel-s>*,.carousel__track .sc-ds-carousel-s>*{flex-basis:100%;height:auto;scroll-snap-align:center}[wide-only].sc-ds-carousel-h .carousel__row.sc-ds-carousel{display:block}[wide-only].sc-ds-carousel-h .carousel__dots.sc-ds-carousel{display:none}[wide-only].sc-ds-carousel-h .carousel__track.sc-ds-carousel{flex-direction:column;gap:var(--ds-carousel-gap, var(--ds-space-4));margin-inline-end:0;padding:0;overflow:visible;scroll-snap-type:none;border-radius:0}.sc-ds-carousel-h[wide-only] .carousel__track.sc-ds-carousel-s>*,.carousel__track .sc-ds-carousel-s>*{flex:0 0 auto;height:auto;scroll-snap-align:none}}@media (width >= 48rem){[narrow-only].sc-ds-carousel-h .carousel__row.sc-ds-carousel{display:block}[narrow-only].sc-ds-carousel-h .carousel__button.sc-ds-carousel,[narrow-only].sc-ds-carousel-h .carousel__dots.sc-ds-carousel{display:none}[narrow-only].sc-ds-carousel-h .carousel__track.sc-ds-carousel{margin-inline-end:0;display:grid;grid-template-columns:repeat(auto-fit, minmax(var(--ds-carousel-item-width, 18rem), 1fr));gap:var(--ds-carousel-gap, var(--ds-space-4));padding:0;overflow:visible;scroll-snap-type:none;border-radius:0}}@media (prefers-reduced-motion: reduce){.carousel__track.sc-ds-carousel{scroll-behavior:auto}.carousel__dot.sc-ds-carousel{transition:none}}", Zi = "(width < 48rem)", qi = g(class extends m {
  constructor(e) {
    super(), e !== !1 && this.__registerHost();
  }
  get host() {
    return this;
  }
  label = "Carrossel";
  prevLabel = "Anterior";
  nextLabel = "Próximo";
  dotLabel = "Ir para o item {n}";
  itemWidth = "18rem";
  dots = !1;
  narrowOnly = !1;
  wideOnly = !1;
  ready = !1;
  canPrev = !1;
  canNext = !1;
  narrow = !1;
  activeIndex = 0;
  slideCount = 0;
  track;
  media;
  componentDidLoad() {
    this.ready = !0, this.media = window.matchMedia(Zi), this.narrow = this.media.matches, this.media.addEventListener("change", this.onMediaChange), this.update();
  }
  disconnectedCallback() {
    this.media?.removeEventListener("change", this.onMediaChange);
  }
  onMediaChange = (e) => {
    this.narrow = e.matches, this.update();
  };
  slides() {
    return this.track === void 0 ? [] : Array.from(this.track.children).filter(((e) => e instanceof m && e.tagName !== "SLOT-FB"));
  }
  update = () => {
    if (this.track === void 0) return;
    const { prev: e, next: t } = Di({ scrollLeft: this.track.scrollLeft, viewportWidth: this.track.clientWidth, scrollWidth: this.track.scrollWidth });
    this.canPrev = e, this.canNext = t;
    const r = this.slides();
    this.slideCount = r.length, this.activeIndex = ji(this.track.scrollLeft, r.map(((i) => i.offsetLeft - (this.track?.offsetLeft ?? 0))));
  };
  scroll(e) {
    if (this.track === void 0) return;
    const t = Fi({ scrollLeft: this.track.scrollLeft, viewportWidth: this.track.clientWidth, scrollWidth: this.track.scrollWidth }, e);
    this.track.scrollTo({ left: t, behavior: "smooth" });
  }
  scrollToSlide(e) {
    const t = this.slides()[e];
    this.track === void 0 || t === void 0 || this.track.scrollTo({ left: t.offsetLeft - this.track.offsetLeft, behavior: "smooth" });
  }
  isScrolling() {
    return this.narrowOnly ? this.narrow : this.wideOnly ? !this.narrow : !0;
  }
  render() {
    const e = this.isScrolling(), t = this.dots && this.ready && e && this.slideCount > 1, r = this.ready && e && (this.canPrev || this.canNext);
    return a(p, { key: "4e89f55e2c10f14b153effa12aab966543c8cd74" }, a("section", { key: "bbe91d80a0bf799c2039b6303d46da3579b63559", class: "carousel", "aria-roledescription": e ? "carrossel" : void 0, "aria-label": this.label }, a("div", { key: "b97a7c71060faba7ca534106794c65533ad3f3db", class: "carousel__row" }, a("button", { key: "1656d31c2dc62c2b0216b91c7c2eff3fabdc81cb", class: "carousel__button carousel__button--prev", type: "button", hidden: !r, disabled: !this.canPrev, "aria-label": this.prevLabel, onClick: () => this.scroll("prev") }, a(f, { key: "3540219678619d55e9c1dfa59f194f41b55b79f8", name: "chevron-right", class: "carousel__chevron carousel__chevron--prev" })), a("div", { key: "9aa1e6c06550ea66bc3cd29825ddd9a081c9668c", class: "carousel__track", style: { "--ds-carousel-item-width": this.itemWidth }, tabIndex: e ? 0 : void 0, onScroll: this.update, ref: (i) => this.track = i }, a("slot", { key: "d4ba70668d71f537c660c97d88c04a2c229411ae" })), a("button", { key: "302a5dff6210c4060aeede0471ce45659d484feb", class: "carousel__button carousel__button--next", type: "button", hidden: !r, disabled: !this.canNext, "aria-label": this.nextLabel, onClick: () => this.scroll("next") }, a(f, { key: "8b0c0cb59b239033640defc7d2ff1ff55aafb4ad", name: "chevron-right", class: "carousel__chevron" }))), t && a("div", { key: "4b41ffe0375d84cf9ed3ae57130357209b548331", class: "carousel__dots" }, Array.from({ length: this.slideCount }, ((i, o) => a("button", { class: { carousel__dot: !0, "carousel__dot--active": o === this.activeIndex }, type: "button", "aria-label": this.dotLabel.replace("{n}", String(o + 1)), "aria-current": o === this.activeIndex ? "true" : void 0, onClick: () => this.scrollToSlide(o) }))))));
  }
  static get style() {
    return Oi();
  }
}, [774, "ds-carousel", { label: [1], prevLabel: [1, "prev-label"], nextLabel: [1, "next-label"], dotLabel: [1, "dot-label"], itemWidth: [1, "item-width"], dots: [516], narrowOnly: [516, "narrow-only"], wideOnly: [516, "wide-only"], ready: [32], canPrev: [32], canNext: [32], narrow: [32], activeIndex: [32], slideCount: [32] }]);
function Pi() {
  if (typeof customElements > "u")
    return;
  ["ds-carousel"].forEach(((e) => {
    e === "ds-carousel" && (customElements.get(e) || customElements.define(e, qi));
  }));
}
const Wi = Pi, Bi = ["default", "list", "card", "image"];
function Vs(s) {
  return s !== void 0 && Bi.includes(s) ? s : "default";
}
function na(s, e) {
  const t = Vs(e.variant);
  return { [s]: !0, [`${s}--disabled`]: e.disabled, [`${s}--${t}`]: t !== "default" };
}
const Ri = () => ".sc-ds-checkbox-h{display:block;font-family:var(--ds-font-family-sans)}.checkbox.sc-ds-checkbox{display:inline-flex;gap:var(--ds-space-2);align-items:center;min-height:var(--ds-size-control-sm);font-size:var(--ds-font-size-sm);color:var(--ds-color-text-default);cursor:pointer}.checkbox--disabled.sc-ds-checkbox{cursor:not-allowed;opacity:var(--ds-opacity-50)}.checkbox__input.sc-ds-checkbox{position:absolute;width:1px;height:1px;margin:-1px;overflow:hidden;clip-path:inset(50%)}.checkbox__box.sc-ds-checkbox{display:inline-flex;flex-shrink:0;align-items:center;justify-content:center;width:var(--ds-size-icon-md);height:var(--ds-size-icon-md);color:var(--ds-color-action-fg);background:var(--ds-color-surface);border:var(--ds-size-border-width) solid var(--ds-color-border-strong);border-radius:var(--ds-radius-xsm);transition:background-color var(--ds-motion-duration-fast) ease,     border-color var(--ds-motion-duration-fast) ease}.checkbox__check.sc-ds-checkbox{width:var(--ds-size-icon-sm);height:var(--ds-size-icon-sm);opacity:var(--ds-opacity-0);transform:scale(0.6);transition:opacity var(--ds-motion-duration-fast) var(--ds-motion-easing-standard),     transform var(--ds-motion-duration-fast) var(--ds-motion-easing-standard)}.checkbox__input.sc-ds-checkbox:checked+.checkbox__box.sc-ds-checkbox{background:var(--ds-color-action-bg);border-color:var(--ds-color-action-bg)}.checkbox__input.sc-ds-checkbox:checked+.checkbox__box.sc-ds-checkbox .checkbox__check.sc-ds-checkbox{opacity:var(--ds-opacity-100);transform:none}.checkbox__input.sc-ds-checkbox:focus-visible+.checkbox__box.sc-ds-checkbox{outline:var(--ds-size-focus-ring-width) solid var(--ds-color-focus);outline-offset:2px}.checkbox.sc-ds-checkbox:hover .checkbox__box.sc-ds-checkbox{border-color:var(--ds-color-accent)}.checkbox__text.sc-ds-checkbox{display:flex;flex-direction:column;gap:var(--ds-space-1);min-width:0}.checkbox__input.sc-ds-checkbox:checked~.checkbox__text.sc-ds-checkbox .checkbox__label.sc-ds-checkbox{font-weight:var(--ds-font-weight-semibold)}.checkbox--list.sc-ds-checkbox{display:flex;justify-content:space-between;padding:var(--ds-space-2) 0;border-bottom:var(--ds-size-border-width) solid var(--ds-color-border)}.checkbox--list.sc-ds-checkbox .checkbox__box.sc-ds-checkbox{order:2}.checkbox--list.sc-ds-checkbox .checkbox__text.sc-ds-checkbox{flex:1 1 auto;order:1}.checkbox--list.sc-ds-checkbox .checkbox__input.sc-ds-checkbox:checked~.checkbox__text.sc-ds-checkbox .checkbox__label.sc-ds-checkbox{color:var(--ds-color-link)}.checkbox--card.sc-ds-checkbox{position:relative;display:flex;gap:var(--ds-space-3);padding:var(--ds-space-3) var(--ds-space-4);background:var(--ds-color-surface);border:var(--ds-size-border-width) solid var(--ds-color-border);border-radius:var(--ds-radius-sm)}.checkbox--card.sc-ds-checkbox .checkbox__box.sc-ds-checkbox{order:3;margin-left:auto}.checkbox--card.sc-ds-checkbox .checkbox__text.sc-ds-checkbox{flex:1 1 auto;order:2}.checkbox--card.sc-ds-checkbox .checkbox__label.sc-ds-checkbox,.checkbox--card.sc-ds-checkbox .checkbox__input.sc-ds-checkbox:checked~.checkbox__text.sc-ds-checkbox .checkbox__label.sc-ds-checkbox{font-weight:var(--ds-font-weight-bold)}.checkbox__description.sc-ds-checkbox{font-size:var(--ds-font-size-xs);font-weight:var(--ds-font-weight-regular);color:var(--ds-color-text-muted)}.checkbox__icon.sc-ds-checkbox{display:inline-flex;flex-shrink:0;align-items:center;justify-content:center;order:1;width:var(--ds-spacing-40);height:var(--ds-spacing-40);color:var(--ds-color-text-default);background:var(--ds-color-surface-muted);border-radius:var(--ds-radius-xsm)}.checkbox__icon-svg.sc-ds-checkbox{width:var(--ds-size-icon-md);height:var(--ds-size-icon-md)}.checkbox__frame.sc-ds-checkbox{position:absolute;inset:calc(-1 * var(--ds-size-border-width));pointer-events:none;border:var(--ds-size-focus-ring-width) solid transparent;border-radius:var(--ds-radius-sm);transition:border-color var(--ds-motion-duration-fast) ease}.checkbox--card.sc-ds-checkbox .checkbox__input.sc-ds-checkbox:checked~.checkbox__frame.sc-ds-checkbox{border-color:var(--ds-color-accent)}.checkbox--image.sc-ds-checkbox{position:relative;flex-direction:column;gap:var(--ds-space-2);align-items:stretch}.checkbox--image.sc-ds-checkbox .checkbox__box.sc-ds-checkbox{position:absolute;top:var(--ds-space-2);right:var(--ds-space-2);z-index:1;border-radius:var(--ds-radius-huge)}.checkbox__image.sc-ds-checkbox{display:block;aspect-ratio:4 / 3;overflow:hidden;background:var(--ds-color-surface-muted);border:var(--ds-size-border-width) solid var(--ds-color-border-strong);border-radius:var(--ds-radius-sm);transition:border-color var(--ds-motion-duration-fast) ease,     box-shadow var(--ds-motion-duration-fast) ease}.checkbox__img.sc-ds-checkbox{display:block;width:100%;height:100%;object-fit:cover}.checkbox--image.sc-ds-checkbox .checkbox__input.sc-ds-checkbox:checked~.checkbox__image.sc-ds-checkbox{border-color:var(--ds-color-accent);box-shadow:0 0 0 var(--ds-size-border-width) var(--ds-color-accent)}.checkbox--image.sc-ds-checkbox .checkbox__text.sc-ds-checkbox{align-items:center;text-align:center}@media (forced-colors: active){.checkbox--card.sc-ds-checkbox .checkbox__input.sc-ds-checkbox:checked~.checkbox__frame.sc-ds-checkbox,.checkbox--image.sc-ds-checkbox .checkbox__input.sc-ds-checkbox:checked~.checkbox__image.sc-ds-checkbox{border-color:Highlight}}@media (prefers-reduced-motion: reduce){.checkbox__box.sc-ds-checkbox,.checkbox__check.sc-ds-checkbox,.checkbox__frame.sc-ds-checkbox,.checkbox__image.sc-ds-checkbox{transition:none}}", Ui = g(class extends m {
  constructor(e) {
    super(), e !== !1 && this.__registerHost(), this.dsChange = y(this, "dsChange");
  }
  name = "";
  value = "on";
  label;
  checked = !1;
  disabled = !1;
  inputId;
  variant = "default";
  icon;
  description;
  image;
  imageAlt = "";
  dsChange;
  onChange = (e) => {
    this.checked = e.target.checked, this.dsChange.emit({ checked: this.checked, value: this.value });
  };
  render() {
    const e = Vs(this.variant);
    return a(p, { key: "ddaab1a431ad92e662d39d70f586ffd1235a9b19" }, a("label", { key: "7abb8088d6a3348f337e1b24a72ef24c50134f55", class: na("checkbox", { variant: e, disabled: this.disabled }) }, a("input", { key: "ad853273dd8e59b3caafeae057d1129fd4c635de", class: "checkbox__input", type: "checkbox", id: this.inputId, name: this.name, value: this.value, checked: this.checked, disabled: this.disabled, onChange: this.onChange }), a("span", { key: "ea9e9a0d14ed2832f83138570d9b806e4d82444f", class: "checkbox__box", "aria-hidden": "true" }, a(f, { key: "b7c4cff46c29f9450c797cda92197e9e08f9d047", name: "check", class: "checkbox__check" })), e === "card" && this.icon !== void 0 && a("span", { key: "961d49b747957e38a66c8fe76200a8a6b77d1aeb", class: "checkbox__icon", "aria-hidden": "true" }, a(f, { key: "003003cf63838f97bc14faa1356fa7d3606daf87", name: this.icon, class: "checkbox__icon-svg" })), e === "image" && a("span", { key: "dbdfdc44570c24e32a9c561db8678a4ce45c9294", class: "checkbox__image" }, this.image !== void 0 && a("img", { key: "d980dc191d04b7390905f5cdfd62a920563a3e1f", class: "checkbox__img", src: this.image, alt: this.imageAlt })), a("span", { key: "0fc916cf8d0e726ec0869b1aa498a1053907b374", class: "checkbox__text" }, a("span", { key: "8f188f4375919b32ed1cd9cb539c68d660bdae08", class: "checkbox__label" }, this.label, a("slot", { key: "f6c194ddccd1b37f5965eff04d5712132d943f56" })), e === "card" && this.description !== void 0 && a("span", { key: "ca8a90577c98622898540ade162cc760f615897c", class: "checkbox__description" }, this.description)), e === "card" && a("span", { key: "03f6fddd6aebafad029c5d2857b3a34ba2a4c4b1", class: "checkbox__frame", "aria-hidden": "true" })));
  }
  static get style() {
    return Ri();
  }
}, [774, "ds-checkbox", { name: [1], value: [1], label: [1], checked: [1028], disabled: [4], inputId: [1, "input-id"], variant: [1], icon: [1], description: [1], image: [1], imageAlt: [1, "image-alt"] }]);
function Ki() {
  if (typeof customElements > "u")
    return;
  ["ds-checkbox"].forEach(((e) => {
    e === "ds-checkbox" && (customElements.get(e) || customElements.define(e, Ui));
  }));
}
const Yi = Ki;
function it(s) {
  if (typeof s.label != "string" || typeof s.value != "string") return;
  const e = typeof s.image == "string" && s.image.trim() !== "" ? s.image : void 0;
  return { label: s.label, value: s.value, ...e === void 0 ? {} : { image: e } };
}
function da(s) {
  const e = [];
  for (const t of C(s)) {
    if (typeof t.group == "string" && t.group.trim() !== "") {
      const o = Array.isArray(t.options) ? t.options.filter(((n) => typeof n == "object" && n !== null)).map(it).filter(((n) => n !== void 0)) : [];
      o.length > 0 && e.push({ label: t.group, options: o });
      continue;
    }
    const r = it(t);
    if (r === void 0) continue;
    const i = e[e.length - 1];
    i !== void 0 && i.label === void 0 ? i.options.push(r) : e.push({ options: [r] });
  }
  return e;
}
function Ae(s) {
  return s.flatMap(((e) => e.options));
}
function Gi(s, e) {
  return _s(e) === "" ? s : s.map(((t) => ({ ...t, options: Xi(t.options, e) }))).filter(((t) => t.options.length > 0));
}
function _s(s) {
  return s.normalize("NFD").replace(new RegExp("\\p{Diacritic}", "gu"), "").toLowerCase().trim();
}
function Xi(s, e) {
  const t = _s(e);
  return t === "" ? s : s.filter(((r) => _s(r.label).includes(t)));
}
function Ji(s, e) {
  return s.find(((t) => t.value === e));
}
function Ss(s, e, t) {
  if (e === 0) return -1;
  switch (t) {
    case "ArrowDown":
      return s < 0 || s >= e - 1 ? 0 : s + 1;
    case "ArrowUp":
      return s <= 0 ? e - 1 : s - 1;
    case "Home":
      return 0;
    case "End":
      return e - 1;
  }
}
function Qi(s, e, t, r) {
  return s && e && t.trim() === "" && r !== "";
}
const eo = () => '.sc-ds-combobox-h{position:relative;display:block;min-width:0;font-family:var(--ds-font-family-sans)}.combobox.sc-ds-combobox{display:flex;flex-direction:column;gap:var(--ds-space-1)}.combobox--full.sc-ds-combobox,.combobox--full.sc-ds-combobox .combobox__field.sc-ds-combobox,.combobox--full.sc-ds-combobox .combobox__input.sc-ds-combobox{width:100%}.combobox__label.sc-ds-combobox{font-size:var(--ds-font-size-md);font-weight:var(--ds-font-weight-semibold);line-height:var(--ds-font-line-height-24);color:var(--ds-color-text-default)}.combobox__label--hidden.sc-ds-combobox{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap;border:0}.combobox__field.sc-ds-combobox{position:relative;display:inline-flex;align-items:center}.combobox__input.sc-ds-combobox{min-width:7rem;min-height:var(--ds-size-control-lg);padding:0 var(--ds-space-7) 0 var(--ds-space-3);font:inherit;font-size:var(--ds-font-size-md);color:var(--ds-color-text-default);background:var(--ds-color-surface);border:var(--ds-size-border-width) solid var(--ds-color-border-strong);border-radius:var(--ds-radius-sm);transition:border-color var(--ds-motion-duration-fast) var(--ds-motion-easing-standard)}.combobox__input.sc-ds-combobox::placeholder{color:var(--ds-color-text-muted)}.combobox__input.sc-ds-combobox:hover{border-color:var(--ds-color-accent)}.combobox__input.sc-ds-combobox:focus-visible{outline:var(--ds-size-focus-ring-width) solid var(--ds-color-focus);outline-offset:2px}.combobox__input.sc-ds-combobox:disabled{cursor:not-allowed;opacity:var(--ds-opacity-50)}.combobox__icon.sc-ds-combobox{position:absolute;right:var(--ds-space-3);width:var(--ds-size-icon-md);height:var(--ds-size-icon-md);color:var(--ds-color-text-default);pointer-events:none}.combobox__spinner.sc-ds-combobox{animation:ds-field-spin var(--ds-motion-duration-slow) linear infinite}@keyframes ds-field-spin{to{transform:rotate(360deg)}}.combobox__status.sc-ds-combobox{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap;border:0}.combobox__popup.sc-ds-combobox{position:absolute;top:100%;right:0;left:0;z-index:10;margin:var(--ds-space-1) 0 0;background:var(--ds-color-surface);border:var(--ds-size-border-width) solid var(--ds-color-border-strong);border-radius:var(--ds-radius-sm);box-shadow:var(--ds-shadow-md)}.combobox__popup[hidden].sc-ds-combobox{display:none}.combobox__list.sc-ds-combobox,.combobox__group-list.sc-ds-combobox{padding:0;margin:0;list-style:none}.combobox__list.sc-ds-combobox{max-height:16rem;padding:var(--ds-space-1) 0;overflow-y:auto;scrollbar-color:var(--ds-color-text-muted) transparent}.combobox__group-label.sc-ds-combobox{display:block;padding:var(--ds-space-1) var(--ds-space-3);font-size:var(--ds-font-size-xs);font-weight:var(--ds-font-weight-semibold);color:var(--ds-color-text-muted);background:var(--ds-color-surface-muted)}.combobox__option.sc-ds-combobox,.combobox__empty.sc-ds-combobox{padding:var(--ds-space-2) var(--ds-space-3);font-size:var(--ds-font-size-md);color:var(--ds-color-text-default)}.combobox__option.sc-ds-combobox{display:flex;gap:var(--ds-space-2);align-items:center;cursor:pointer}.combobox__option-label.sc-ds-combobox{flex:1 1 auto;min-width:0}.combobox__avatar.sc-ds-combobox{flex-shrink:0;width:var(--ds-size-icon-lg);height:var(--ds-size-icon-lg);object-fit:cover;border-radius:var(--ds-radius-huge)}.combobox__check.sc-ds-combobox{flex-shrink:0;width:var(--ds-size-icon-md);height:var(--ds-size-icon-md);color:var(--ds-color-accent)}.combobox__option[aria-selected="true"].sc-ds-combobox .combobox__option-label.sc-ds-combobox{color:var(--ds-color-link)}.combobox__footer.sc-ds-combobox{display:flex;gap:var(--ds-space-2);align-items:center;width:100%;min-height:var(--ds-size-control-sm);padding:var(--ds-space-2) var(--ds-space-3);margin:0;font:inherit;font-size:var(--ds-font-size-sm);font-weight:var(--ds-font-weight-semibold);color:var(--ds-color-link);text-align:left;cursor:pointer;background:transparent;border:0;border-top:var(--ds-size-border-width) solid var(--ds-color-border)}.combobox__footer.sc-ds-combobox:hover{background:var(--ds-color-surface-tint)}.combobox__footer.sc-ds-combobox:focus-visible{outline:var(--ds-size-focus-ring-width) solid var(--ds-color-focus);outline-offset:calc(-1 * var(--ds-size-focus-ring-width))}.combobox__footer-icon.sc-ds-combobox{width:var(--ds-size-icon-sm);height:var(--ds-size-icon-sm)}.combobox__option.sc-ds-combobox:hover,.combobox__option--active.sc-ds-combobox{background:var(--ds-color-surface-tint)}.combobox__option[aria-selected="true"].sc-ds-combobox{font-weight:var(--ds-font-weight-semibold)}.combobox__empty.sc-ds-combobox{color:var(--ds-color-text-muted)}@media (prefers-reduced-motion: reduce){.combobox__input.sc-ds-combobox{transition:none}.combobox__spinner.sc-ds-combobox{opacity:var(--ds-opacity-60);animation:none}}', so = g(class extends m {
  constructor(e) {
    super(), e !== !1 && this.__registerHost(), this.dsComboboxChange = y(this, "dsComboboxChange"), this.dsFooterAction = y(this, "dsFooterAction");
  }
  get host() {
    return this;
  }
  name = "";
  label = "";
  hideLabel = !1;
  placeholder = "";
  options = "[]";
  footerActionLabel;
  value = "";
  inputId = "ds-combobox";
  fullWidth = !1;
  disabled = !1;
  emptyText = "Nenhuma opção encontrada";
  clearable = !1;
  loading = !1;
  loadingText = "Carregando opções";
  dsComboboxChange;
  dsFooterAction;
  query = "";
  open = !1;
  active = -1;
  hydrated = !1;
  typing = !1;
  input;
  componentWillLoad() {
    this.query = this.selectedLabel();
  }
  componentDidLoad() {
    this.hydrated = !0;
  }
  onValueChange() {
    this.restoreQuery();
  }
  restoreQuery() {
    this.query = this.selectedLabel(), this.input !== void 0 && (this.input.value = this.query);
  }
  onFocusOut(e) {
    const t = e.relatedTarget;
    t !== null && this.host.contains(t) || this.commit();
  }
  groups() {
    return da(this.options);
  }
  parsed() {
    return Ae(this.groups());
  }
  selectedLabel() {
    return Ji(this.parsed(), this.value)?.label ?? "";
  }
  visibleGroups() {
    return this.typing ? Gi(this.groups(), this.query) : this.groups();
  }
  visible() {
    return this.loading ? [] : Ae(this.visibleGroups());
  }
  onFooterAction = () => {
    this.close(), this.dsFooterAction.emit(), this.input?.focus();
  };
  option(e, t) {
    const r = e.value === this.value;
    return a("li", { class: { combobox__option: !0, "combobox__option--active": t === this.active }, id: this.optionId(t), role: "option", "aria-selected": r ? "true" : "false", onMouseDown: (i) => i.preventDefault(), onClick: () => {
      this.choose(e), this.input?.focus();
    } }, e.image !== void 0 && a("img", { class: "combobox__avatar", src: e.image, alt: "" }), a("span", { class: "combobox__option-label" }, e.label), r && a(f, { name: "check", class: "combobox__check" }));
  }
  groupedOptions(e) {
    let t = 0;
    return e.map(((r) => {
      const i = r.options.map(((o) => this.option(o, t++)));
      return r.label === void 0 ? i : a("li", { role: "group", "aria-label": r.label, class: "combobox__group" }, a("span", { class: "combobox__group-label", "aria-hidden": "true" }, r.label), a("ul", { class: "combobox__group-list", role: "none" }, i));
    }));
  }
  listId() {
    return `${this.inputId}-listbox`;
  }
  optionId(e) {
    return `${this.inputId}-option-${e}`;
  }
  close() {
    this.open = !1, this.active = -1, this.typing = !1, this.restoreQuery();
  }
  canClear() {
    return Qi(this.clearable, this.typing, this.query, this.value);
  }
  commit() {
    if (!this.canClear()) {
      this.close();
      return;
    }
    this.open = !1, this.active = -1, this.typing = !1, this.value = "", this.dsComboboxChange.emit({ value: "", label: "" });
  }
  choose(e) {
    this.value = e.value, this.query = e.label, this.open = !1, this.active = -1, this.typing = !1, this.dsComboboxChange.emit({ value: e.value, label: e.label });
  }
  onInput = (e) => {
    this.query = e.target.value, this.typing = !0, this.open = !0, this.active = -1;
  };
  onFocus = () => {
    this.disabled || (this.open = !0, this.typing = !1, this.input?.select());
  };
  onClick = () => {
    this.disabled || this.open || (this.open = !0, this.typing = !1);
  };
  onKeyDown = (e) => {
    const t = this.visible();
    switch (e.key) {
      case "ArrowDown":
      case "ArrowUp":
      case "Home":
      case "End":
        e.preventDefault(), this.open = !0, this.active = Ss(this.active, t.length, e.key);
        return;
      case "Enter": {
        if (!this.open) return;
        if (this.canClear()) {
          e.preventDefault(), this.commit();
          return;
        }
        const r = this.active >= 0 ? t[this.active] : t.length === 1 ? t[0] : void 0;
        if (r === void 0) return;
        e.preventDefault(), this.choose(r);
        return;
      }
      case "Escape":
        if (!this.open) return;
        e.preventDefault(), this.close();
        return;
    }
  };
  render() {
    const e = this.visible(), t = this.open && this.hydrated, r = t && this.active >= 0 ? this.optionId(this.active) : void 0;
    return a(p, { key: "a10b804e570a6cede269028dc38daf8c451cd1ce" }, a("div", { key: "b7958843f747b33b72b79f2bd35dbdaa610e0cca", class: { combobox: !0, "combobox--full": this.fullWidth } }, a("label", { key: "f68d75dd4eb4a37182ba6b51d38571e45b3a1efd", class: { combobox__label: !0, "combobox__label--hidden": this.hideLabel }, htmlFor: this.inputId }, this.label), a("span", { key: "1d0629a89595c0c432b9271d57f3922bd2cd9733", class: "combobox__field" }, a("input", { key: "15ae94472c1178b1f6d4aa1526a77e8dfca25fd0", class: "combobox__input", id: this.inputId, type: "text", role: "combobox", autocomplete: "off", "aria-autocomplete": "list", "aria-expanded": t ? "true" : "false", "aria-controls": this.listId(), "aria-activedescendant": r, placeholder: this.placeholder, "aria-busy": this.loading ? "true" : void 0, disabled: this.disabled, value: this.query, ref: (i) => this.input = i, onInput: this.onInput, onFocus: this.onFocus, onClick: this.onClick, onKeyDown: this.onKeyDown }), this.loading ? a(Es, { class: "combobox__icon combobox__spinner" }) : a(f, { name: "search-solid", class: "combobox__icon" })), a("span", { key: "b6b33181f3965ff114c637a66303c7bd96b0e49b", class: "combobox__status", role: "status" }, this.loading ? this.loadingText : ""), this.name !== "" && a("input", { key: "cf77d8836c670d046b64c87ca0b88cf5ffc6d6d2", type: "hidden", name: this.name, value: this.value }), a("div", { key: "fada4a051ad4b17d22792373cdc5ee7030e0e174", class: { combobox__popup: !0, "combobox__popup--open": t }, hidden: !t }, a("ul", { key: "fb38b604eff7772a95884c42847d9cd1adf43f6f", class: "combobox__list", id: this.listId(), role: "listbox", "aria-label": this.label, "aria-busy": this.loading ? "true" : void 0 }, this.loading || e.length === 0 ? a("li", { class: "combobox__empty", role: "presentation" }, this.loading ? this.loadingText : this.emptyText) : this.groupedOptions(this.visibleGroups())), this.footerActionLabel !== void 0 && a("button", { key: "a24894e4a82d10555a0c15c9ce5446922dfe3c5a", class: "combobox__footer", type: "button", onMouseDown: (i) => i.preventDefault(), onClick: this.onFooterAction }, a(f, { key: "6c38b4e53273615cdc03f252d9b398839c34cc63", name: "plus", class: "combobox__footer-icon" }), this.footerActionLabel))));
  }
  static get watchers() {
    return { value: [{ onValueChange: 0 }] };
  }
  static get style() {
    return eo();
  }
}, [514, "ds-combobox", { name: [1], label: [1], hideLabel: [4, "hide-label"], placeholder: [1], options: [1], footerActionLabel: [1, "footer-action-label"], value: [1025], inputId: [1, "input-id"], fullWidth: [4, "full-width"], disabled: [4], emptyText: [1, "empty-text"], clearable: [4], loading: [4], loadingText: [1, "loading-text"], query: [32], open: [32], active: [32], hydrated: [32], typing: [32] }, [[0, "focusout", "onFocusOut"]], { value: [{ onValueChange: 0 }] }]);
function to() {
  if (typeof customElements > "u")
    return;
  ["ds-combobox"].forEach(((e) => {
    e === "ds-combobox" && (customElements.get(e) || customElements.define(e, so));
  }));
}
const ao = to;
function ze(s) {
  return typeof s == "string" && s.trim() !== "" ? s : void 0;
}
function ro(s) {
  const e = [];
  for (const t of C(s)) {
    const r = ze(t.label), i = ze(t.href);
    if (r === void 0 || i === void 0) continue;
    const o = ze(t.eyebrow), n = ze(t.meta);
    e.push({ label: r, href: i, ...o === void 0 ? {} : { eyebrow: o }, ...n === void 0 ? {} : { meta: n } });
  }
  return e;
}
const io = () => ".sc-ds-entry-list-h{display:block;font-family:var(--ds-font-family-sans)}.entry-list.sc-ds-entry-list{padding:0;margin:0;list-style:none;border-top:var(--ds-size-border-width) solid var(--ds-color-border)}.entry-list__item.sc-ds-entry-list{display:flex;flex-wrap:wrap;gap:var(--ds-space-2) var(--ds-space-4);align-items:center;justify-content:space-between;padding:var(--ds-space-3) 0;border-bottom:var(--ds-size-border-width) solid var(--ds-color-border)}.entry-list__text.sc-ds-entry-list{display:flex;flex-direction:column;gap:var(--ds-space-1);min-width:0}.entry-list__eyebrow.sc-ds-entry-list{font-size:var(--ds-font-size-xs);color:var(--ds-color-text-muted)}.entry-list__link.sc-ds-entry-list{font-size:var(--ds-font-size-md);font-weight:var(--ds-font-weight-semibold);color:var(--ds-color-link);text-decoration:none;border-radius:var(--ds-radius-xsm)}.entry-list__link.sc-ds-entry-list:hover{text-decoration:underline}.entry-list__link.sc-ds-entry-list:focus-visible{outline:var(--ds-size-focus-ring-width) solid var(--ds-color-focus);outline-offset:2px}.entry-list__meta.sc-ds-entry-list{font-size:var(--ds-font-size-sm);color:var(--ds-color-text-muted)}.entry-list__empty.sc-ds-entry-list{margin:0;font-size:var(--ds-font-size-sm);color:var(--ds-color-text-muted)}", oo = g(class extends m {
  constructor(e) {
    super(), e !== !1 && this.__registerHost();
  }
  items = "[]";
  label;
  emptyText = "Nenhum resultado.";
  render() {
    const e = ro(this.items);
    return a(p, { key: "ae26732c91b336f39ad0232edb9421a034088def" }, e.length === 0 ? a("p", { class: "entry-list__empty" }, this.emptyText) : a("ul", { class: "entry-list", "aria-label": this.label }, e.map(((t) => a("li", { class: "entry-list__item" }, a("div", { class: "entry-list__text" }, t.eyebrow && a("span", { class: "entry-list__eyebrow" }, t.eyebrow), a("a", { class: "entry-list__link", href: t.href }, t.label)), t.meta && a("span", { class: "entry-list__meta" }, t.meta))))));
  }
  static get style() {
    return io();
  }
}, [514, "ds-entry-list", { items: [1], label: [1], emptyText: [1, "empty-text"] }]);
function no() {
  if (typeof customElements > "u")
    return;
  ["ds-entry-list"].forEach(((e) => {
    e === "ds-entry-list" && (customElements.get(e) || customElements.define(e, oo));
  }));
}
const co = no, lo = () => ".sc-ds-feedback-h{display:block;font-family:var(--ds-font-family-sans)}.feedback.sc-ds-feedback{display:flex;flex-direction:column;gap:var(--ds-space-4);color:var(--ds-color-text-default)}.feedback__question.sc-ds-feedback{margin:0;font-family:var(--ds-font-family-heading);font-size:var(--ds-font-size-xl);font-weight:var(--ds-font-weight-bold)}.feedback__row.sc-ds-feedback{display:flex;flex-wrap:wrap;gap:var(--ds-spacing-20);align-items:stretch}.feedback__form.sc-ds-feedback{display:flex;gap:var(--ds-spacing-20)}.feedback__button.sc-ds-feedback{display:inline-flex;flex-direction:column;gap:var(--ds-space-2);align-items:center;justify-content:center;width:7.5rem;min-height:6rem;padding:var(--ds-space-3);font:inherit;font-size:var(--ds-font-size-xs);font-weight:var(--ds-font-weight-bold);color:var(--ds-color-text-default);text-transform:uppercase;letter-spacing:var(--ds-font-letter-spacing-caps);cursor:pointer;background:var(--ds-color-surface);border:var(--ds-size-border-width) solid var(--ds-color-border-strong);border-radius:var(--ds-radius-sm);transition:background-color var(--ds-motion-duration-fast) var(--ds-motion-easing-standard),     color var(--ds-motion-duration-fast) var(--ds-motion-easing-standard),     border-color var(--ds-motion-duration-fast) var(--ds-motion-easing-standard),     transform var(--ds-motion-duration-fast) var(--ds-motion-easing-standard)}.feedback__button.sc-ds-feedback:hover{border-color:var(--ds-color-accent)}.feedback__button.sc-ds-feedback:active{transform:translateY(1px)}.feedback__button--selected.sc-ds-feedback{color:var(--ds-color-action-fg);background:var(--ds-color-action-bg);border-color:var(--ds-color-action-bg)}.feedback__button.sc-ds-feedback:focus-visible{outline:var(--ds-size-focus-ring-width) solid var(--ds-color-focus);outline-offset:2px}.feedback__icon.sc-ds-feedback{width:var(--ds-size-icon-xl);height:var(--ds-size-icon-xl)}@media (width < 30rem){.feedback__form.sc-ds-feedback{flex:1 1 100%}.feedback__button.sc-ds-feedback{flex:1 1 0;width:auto}}.feedback__error.sc-ds-feedback{display:grid;flex:1 1 auto;grid-template-columns:auto minmax(0, 1fr);gap:var(--ds-space-2) var(--ds-space-5);align-content:center;align-items:center;min-width:0;padding:var(--ds-space-4) var(--ds-space-5);background:var(--ds-color-surface);border:var(--ds-size-border-width) solid var(--ds-color-border-strong);border-radius:var(--ds-radius-sm)}.feedback__error-icon.sc-ds-feedback{grid-row:1;width:var(--ds-size-icon-2xl);height:var(--ds-size-icon-2xl);color:var(--ds-color-text-default)}.feedback__error-copy.sc-ds-feedback,.feedback__error-link.sc-ds-feedback{grid-column:2}.feedback__error-copy.sc-ds-feedback{margin:0;font-size:var(--ds-font-size-sm);font-weight:var(--ds-font-weight-bold);line-height:var(--ds-font-line-height-normal)}.feedback__error-heading.sc-ds-feedback{display:block}.feedback__error-link.sc-ds-feedback{display:inline-flex;gap:var(--ds-space-1);align-items:center;font-size:var(--ds-font-size-sm);color:var(--ds-color-link);text-decoration:underline}.feedback__link-icon.sc-ds-feedback{width:var(--ds-size-icon-sm);height:var(--ds-size-icon-sm)}@media (width < 30rem){.feedback__error.sc-ds-feedback{flex:1 1 100%;gap:var(--ds-space-2) var(--ds-space-3);padding:var(--ds-space-3) var(--ds-space-4)}.feedback__error-icon.sc-ds-feedback{grid-row:1 / span 2}.feedback__error-heading.sc-ds-feedback{display:inline}}.feedback__thanks.sc-ds-feedback{margin:0;font-size:var(--ds-font-size-sm);color:var(--ds-color-status-success-fg)}.feedback__thanks.sc-ds-feedback:empty{display:none}@media (prefers-reduced-motion: reduce){.feedback__button.sc-ds-feedback{transition:none}.feedback__button.sc-ds-feedback:active{transform:none}}", uo = g(class extends m {
  constructor(e) {
    super(), e !== !1 && this.__registerHost(), this.dsFeedback = y(this, "dsFeedback");
  }
  question = "Esta informação foi útil para você?";
  yesLabel = "Sim";
  noLabel = "Não";
  action;
  name = "useful";
  thanksText = "Obrigado pela sua avaliação.";
  errorHeading = "Encontrou algum erro?";
  errorText = "Nos avise por aqui.";
  errorLabel = "Reportar erro";
  errorHref;
  selected;
  submitted = !1;
  dsFeedback;
  answer(e, t) {
    t.preventDefault(), this.selected = e, this.submitted = !0, this.dsFeedback.emit({ value: e });
  }
  render() {
    const e = this.submitted || this.selected !== void 0;
    return a(p, { key: "9d9604f7f5cb3245d2d5cb3fe718299ed8d70ca8" }, a("section", { key: "df868d2fa8555074eb588b02dad6ce1fdbb5a93b", class: "feedback", "aria-labelledby": "ds-feedback-question" }, a("h2", { key: "fc93d07c13b3c0928e1f3528794e31dd08d660e3", class: "feedback__question", id: "ds-feedback-question" }, this.question), a("div", { key: "82f8e2797444e18051733822f727670988bb5e62", class: "feedback__row" }, a("form", { key: "35ed023c727b9a5b93e62a1da2a0f13c171c0f06", class: "feedback__form", method: "post", action: this.action }, a("button", { key: "3fdf02f38f2b940ceef0515fb445da9218221feb", class: { feedback__button: !0, "feedback__button--selected": this.selected === "yes" }, type: "submit", name: this.name, value: "yes", "aria-pressed": this.selected === "yes" ? "true" : "false", onClick: (t) => this.answer("yes", t) }, a(f, { key: "ec1604f6e7adff5caff94f2a0214b01305be9703", name: "thumbs-up", class: "feedback__icon" }), a("span", { key: "b1872f449b4103740a17a4a7bd07e9df15dec427", class: "feedback__label" }, this.yesLabel)), a("button", { key: "80811134dcc89e9a490ab12c11f85b4b2bff169c", class: { feedback__button: !0, "feedback__button--selected": this.selected === "no" }, type: "submit", name: this.name, value: "no", "aria-pressed": this.selected === "no" ? "true" : "false", onClick: (t) => this.answer("no", t) }, a(f, { key: "8cf1d34f07a77b3871d1f3a67fab08ded13c82c6", name: "thumbs-down", class: "feedback__icon" }), a("span", { key: "c2a973c3c682cc911d7cff431d43edf438bdb882", class: "feedback__label" }, this.noLabel))), this.errorHref && a("div", { key: "c921ab67c45c41bfd37171f76171bae6500198ef", class: "feedback__error" }, a(f, { key: "edfaaaffef65255ecf488d7ed3e57e16c17d2b97", name: "alert-circle-solid", class: "feedback__error-icon" }), a("p", { key: "3c32b58095924e42d7e028018832650b52cdc4db", class: "feedback__error-copy" }, a("strong", { key: "7ebb4525e2e89723a3d8ff87e6ade35f80a5dc9b", class: "feedback__error-heading" }, this.errorHeading), " ", a("span", { key: "3b90b6fe34cc7973fe9d61083f7a4e6b2a46cc4a", class: "feedback__error-text" }, this.errorText)), a("a", { key: "44563b034436869e8b0ec47b07a3be2f5ef43c99", class: "feedback__error-link", href: this.errorHref }, this.errorLabel, a(f, { key: "6d0683f156eccb2c3daefa591cff64cd94900681", name: "external-link-solid", class: "feedback__link-icon" })))), a("p", { key: "47c06d0406115266e722154662f8865c6473ff38", class: "feedback__thanks", role: "status", "aria-live": "polite" }, e ? this.thanksText : "")));
  }
  static get style() {
    return lo();
  }
}, [514, "ds-feedback", { question: [1], yesLabel: [1, "yes-label"], noLabel: [1, "no-label"], action: [1], name: [1], thanksText: [1, "thanks-text"], errorHeading: [1, "error-heading"], errorText: [1, "error-text"], errorLabel: [1, "error-label"], errorHref: [1, "error-href"], selected: [1025], submitted: [32] }]);
function fo() {
  if (typeof customElements > "u")
    return;
  ["ds-feedback"].forEach(((e) => {
    e === "ds-feedback" && (customElements.get(e) || customElements.define(e, uo));
  }));
}
const ho = fo, bo = () => ".sc-ds-filter-group-h{display:block;font-family:var(--ds-font-family-sans)}.group.sc-ds-filter-group{padding:var(--ds-space-3) 0;border-bottom:var(--ds-size-border-width) solid var(--ds-color-border)}.group__summary.sc-ds-filter-group{display:flex;gap:var(--ds-space-2);align-items:center;justify-content:space-between;min-height:var(--ds-size-control-sm);font-size:var(--ds-font-size-md);font-weight:var(--ds-font-weight-bold);color:var(--ds-color-text-default);cursor:pointer;list-style:none}.group__summary.sc-ds-filter-group::-webkit-details-marker{display:none}.group__summary.sc-ds-filter-group:focus-visible{outline:var(--ds-size-focus-ring-width) solid var(--ds-color-focus);outline-offset:2px;border-radius:var(--ds-radius-xsm)}.group__heading.sc-ds-filter-group{display:inline-flex;gap:var(--ds-space-1);align-items:center}.group__info.sc-ds-filter-group{display:inline-flex;color:var(--ds-color-text-muted)}.group__info-icon.sc-ds-filter-group{width:var(--ds-size-icon-sm);height:var(--ds-size-icon-sm)}.group__chevron.sc-ds-filter-group{width:var(--ds-size-icon-md);height:var(--ds-size-icon-md);color:var(--ds-color-text-default);transition:transform var(--ds-motion-duration-fast) ease}.group[open].sc-ds-filter-group>.group__summary.sc-ds-filter-group .group__chevron.sc-ds-filter-group{transform:rotate(180deg)}.group__body.sc-ds-filter-group{display:flex;flex-direction:column;gap:var(--ds-space-1);padding-top:var(--ds-space-2)}.group[open].sc-ds-filter-group>.group__body.sc-ds-filter-group{animation:ds-group-in var(--ds-motion-duration-base) var(--ds-motion-easing-standard)}@keyframes ds-group-in{from{opacity:0;transform:translateY(-4px)}to{opacity:1;transform:none}}@media (prefers-reduced-motion: reduce){.group__chevron.sc-ds-filter-group{transition:none}.group[open].sc-ds-filter-group>.group__body.sc-ds-filter-group{animation:none}}", po = g(class extends m {
  constructor(e) {
    super(), e !== !1 && this.__registerHost();
  }
  heading = "";
  open = !0;
  info;
  render() {
    return a(p, { key: "7a18a7256d71cf82e9c701385eb4042e09ff469b" }, a("details", { key: "ee31f286629df066c0619b361521e20a6ea34120", class: "group", open: this.open }, a("summary", { key: "b0b22e5f6a2369a6f90c144d8aaac99bb2b1f22e", class: "group__summary" }, a("span", { key: "8c8f1e7b01a4be72a049309041f801c6ae2df7a5", class: "group__heading" }, this.heading, this.info && a("span", { key: "bd418b08eaa9b48954d2a4ac3abdef0b7d45d7e4", class: "group__info", title: this.info, "aria-label": this.info, role: "img" }, a(f, { key: "6b253fc7b8a34639e3a2ee224786f1e5ab3c45b0", name: "info-solid", class: "group__info-icon" }))), a(f, { key: "4c95edf0cb2d365f90fd7ee446bafbe228ca1d13", name: "caret-down-solid", class: "group__chevron" })), a("div", { key: "3277e1c55006fb317e96e6b56a04571ceb68dceb", class: "group__body" }, a("slot", { key: "c34ab6aa43f85a1a7b34e868ab3f0a1ffd412add" }))));
  }
  static get style() {
    return bo();
  }
}, [774, "ds-filter-group", { heading: [1], open: [4], info: [1] }]);
function mo() {
  if (typeof customElements > "u")
    return;
  ["ds-filter-group"].forEach(((e) => {
    e === "ds-filter-group" && (customElements.get(e) || customElements.define(e, po));
  }));
}
const go = mo, vo = () => '.sc-ds-footer-h{display:block;font-family:var(--ds-font-family-sans)}.footer.sc-ds-footer{color:var(--ds-color-text-default)}.footer__inner.sc-ds-footer{max-width:var(--ds-size-container-max);padding:0 var(--ds-size-container-padding);margin:0 auto}.footer__columns.sc-ds-footer{padding:var(--ds-space-6) 0;background:var(--ds-color-surface-strong)}.footer__grid.sc-ds-footer{display:grid;grid-template-columns:repeat(auto-fill, minmax(min(100%, 9rem), 12rem));gap:var(--ds-space-6) var(--ds-space-4);justify-content:start;padding-inline:calc(var(--ds-size-container-padding) + var(--ds-space-4))}.footer__heading.sc-ds-footer{margin:0 0 var(--ds-space-2);font-size:var(--ds-font-size-lg);font-weight:var(--ds-font-weight-bold);line-height:var(--ds-font-line-height-tight);color:var(--ds-color-text-muted);text-transform:uppercase;letter-spacing:var(--ds-font-letter-spacing-caps)}.footer__list.sc-ds-footer{display:flex;flex-direction:column;padding:0;margin:0;list-style:none}.footer__column--split.sc-ds-footer{grid-column:span 2}.footer__column--split.sc-ds-footer .footer__list.sc-ds-footer{display:block;column-count:2;column-gap:var(--ds-space-4)}.footer__link.sc-ds-footer{display:block;font-size:var(--ds-font-size-md);line-height:var(--ds-font-line-height-normal);color:var(--ds-color-text-muted);text-decoration:none;border-radius:var(--ds-radius-xsm)}.footer__link.sc-ds-footer:hover{color:var(--ds-color-link);text-decoration:underline}.footer__link.sc-ds-footer:focus-visible{outline:var(--ds-size-focus-ring-width) solid var(--ds-color-focus);outline-offset:2px}.footer__info.sc-ds-footer{padding:var(--ds-space-7) 0;background:var(--ds-color-surface)}.footer__info-inner.sc-ds-footer,.footer__bottom-inner.sc-ds-footer{display:flex;flex-wrap:wrap;gap:var(--ds-space-4);align-items:center;justify-content:space-between}.footer__address.sc-ds-footer{font-size:var(--ds-font-size-sm);line-height:var(--ds-font-line-height-normal);color:var(--ds-color-text-muted)}.footer__bottom.sc-ds-footer{font-size:var(--ds-font-size-sm);color:var(--ds-color-brand-fg);background:var(--ds-color-brand-bg)}.footer__bottom-inner.sc-ds-footer{min-height:var(--ds-size-bar-height)}.footer__bottom-end.sc-ds-footer{display:flex;flex-wrap:wrap;gap:var(--ds-space-3);align-items:center}.footer__bottom-list.sc-ds-footer{display:flex;flex-wrap:wrap;gap:var(--ds-space-2);padding:0;margin:0;list-style:none}.footer__bottom-list.sc-ds-footer li.sc-ds-footer+li.sc-ds-footer::before{margin-right:var(--ds-space-2);content:"|"}.footer__bottom-link.sc-ds-footer{color:inherit;text-decoration:none;border-radius:var(--ds-radius-xsm)}.footer__bottom-link.sc-ds-footer:hover{text-decoration:underline}.footer__bottom-link.sc-ds-footer:focus-visible{outline:var(--ds-size-focus-ring-width) solid var(--ds-color-brand-fg);outline-offset:2px}.footer__address.sc-ds-footer,.footer__brand.sc-ds-footer{min-width:0;max-width:100%}.footer__brand.sc-ds-footer-s>img,.footer__brand .sc-ds-footer-s>img,.footer__system-brand.sc-ds-footer-s>img,.footer__system-brand .sc-ds-footer-s>img,.footer__signature.sc-ds-footer-s>img,.footer__signature .sc-ds-footer-s>img{display:block;flex:none;width:auto;max-width:100%;height:5rem;object-fit:contain}.footer__system-brand.sc-ds-footer-s>img,.footer__system-brand .sc-ds-footer-s>img,.footer__signature.sc-ds-footer-s>img,.footer__signature .sc-ds-footer-s>img{height:3rem}.footer__address.sc-ds-footer:empty,.footer__brand.sc-ds-footer:empty,.footer__bottom-start.sc-ds-footer:empty,.footer__bottom-end.sc-ds-footer:empty{display:none}.footer__system.sc-ds-footer{padding:var(--ds-space-4) 0;background:var(--ds-color-surface);border-top:var(--ds-size-border-width) solid var(--ds-color-border)}.footer__system-inner.sc-ds-footer{display:flex;flex-wrap:wrap;gap:var(--ds-space-4);align-items:center;justify-content:space-between}.footer__system-brand.sc-ds-footer,.footer__signature.sc-ds-footer{display:flex;gap:var(--ds-space-3);align-items:center;min-width:0;max-width:100%;font-size:var(--ds-font-size-xs);line-height:var(--ds-font-line-height-tight);color:var(--ds-color-text-muted)}.footer__system-brand.sc-ds-footer:empty,.footer__signature.sc-ds-footer:empty{display:none}.footer__toggle.sc-ds-footer{display:flex;align-items:center;justify-content:center;min-height:var(--ds-size-control-sm);color:var(--ds-color-text-muted);cursor:pointer;list-style:none;background:var(--ds-color-surface);border-top:var(--ds-size-border-width) solid var(--ds-color-border)}.footer__toggle.sc-ds-footer::-webkit-details-marker{display:none}.footer__toggle.sc-ds-footer:hover{color:var(--ds-color-link)}.footer__toggle.sc-ds-footer:focus-visible{outline:var(--ds-size-focus-ring-width) solid var(--ds-color-focus);outline-offset:calc(-1 * var(--ds-size-focus-ring-width))}.footer__toggle-icon.sc-ds-footer{width:var(--ds-size-icon-md);height:var(--ds-size-icon-md);transition:transform var(--ds-motion-duration-fast) var(--ds-motion-easing-standard)}.footer__collapsible.sc-ds-footer:not([open])>.footer__toggle.sc-ds-footer .footer__toggle-icon.sc-ds-footer{transform:rotate(180deg)}.footer__collapsible.sc-ds-footer>.footer__system.sc-ds-footer{border-top:0}.footer__sr-only.sc-ds-footer{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap;border:0}@media (prefers-reduced-motion: reduce){.footer__toggle-icon.sc-ds-footer{transition:none}}@media (width < 48rem){.footer__columns.sc-ds-footer{padding-block:var(--ds-space-6)}.footer__grid.sc-ds-footer{grid-template-columns:repeat(auto-fit, minmax(min(100%, 9rem), 1fr));gap:var(--ds-space-5) var(--ds-space-4);padding-inline:var(--ds-size-container-padding)}.footer__column--split.sc-ds-footer{grid-column:auto}.footer__column--split.sc-ds-footer .footer__list.sc-ds-footer{column-count:1}.footer__info.sc-ds-footer{padding-block:var(--ds-space-6)}.footer__bottom-inner.sc-ds-footer{gap:var(--ds-space-1);justify-content:flex-start;padding-block:var(--ds-space-2)}.footer__system-inner.sc-ds-footer{flex-direction:column;align-items:flex-start}}', _o = g(class extends m {
  constructor(e) {
    super(), e !== !1 && this.__registerHost();
  }
  columns = "[]";
  bottomLinks = "[]";
  variant = "default";
  collapsible = !1;
  collapsibleLabel = "Informações do rodapé";
  systemTop() {
    return a("div", { class: "footer__system" }, a("div", { class: "footer__inner footer__system-inner" }, a("div", { class: "footer__system-brand" }, a("slot", { name: "brand" })), a("div", { class: "footer__signature" }, a("slot", { name: "signature" }))));
  }
  render() {
    const e = ii(this.columns), t = ye(this.bottomLinks);
    return this.variant === "system" ? a(p, null, a("footer", { class: "footer footer--system" }, this.collapsible ? a("details", { class: "footer__collapsible" }, a("summary", { class: "footer__toggle" }, a(f, { name: "chevron-down", class: "footer__toggle-icon" }), a("span", { class: "footer__sr-only" }, this.collapsibleLabel)), this.systemTop()) : this.systemTop(), this.bottom(t))) : a(p, null, a("footer", { class: "footer" }, e.length > 0 && a("div", { class: "footer__columns" }, a("div", { class: "footer__inner footer__grid" }, e.map(((r) => a("nav", { class: { footer__column: !0, "footer__column--split": r.split === !0 }, "aria-label": r.heading }, a("h2", { class: "footer__heading" }, r.heading), a("ul", { class: "footer__list" }, r.links.map(((i) => a("li", null, a("a", { class: "footer__link", href: i.href, target: i.external ? "_blank" : void 0, rel: i.external ? "noopener noreferrer" : void 0 }, i.label)))))))))), a("div", { class: "footer__info" }, a("div", { class: "footer__inner footer__info-inner" }, a("div", { class: "footer__address" }, a("slot", { name: "address" })), a("div", { class: "footer__brand" }, a("slot", { name: "brand" })))), this.bottom(t)));
  }
  bottom(e) {
    return a("div", { class: "footer__bottom" }, a("div", { class: "footer__inner footer__bottom-inner" }, a("div", { class: "footer__bottom-start" }, a("slot", { name: "bottom-start" })), a("div", { class: "footer__bottom-end" }, e.length > 0 && a("ul", { class: "footer__bottom-list" }, e.map(((t) => a("li", null, a("a", { class: "footer__bottom-link", href: t.href, target: t.external ? "_blank" : void 0, rel: t.external ? "noopener noreferrer" : void 0 }, t.label))))), a("slot", { name: "bottom-end" }))));
  }
  static get style() {
    return vo();
  }
}, [774, "ds-footer", { columns: [1], bottomLinks: [1, "bottom-links"], variant: [513], collapsible: [4], collapsibleLabel: [1, "collapsible-label"] }]);
function yo() {
  if (typeof customElements > "u")
    return;
  ["ds-footer"].forEach(((e) => {
    e === "ds-footer" && (customElements.get(e) || customElements.define(e, _o));
  }));
}
const ko = yo, xo = () => '.sc-ds-header-h{display:block;font-family:var(--ds-font-family-heading)}.header.sc-ds-header{color:var(--ds-color-brand-fg);background:var(--ds-color-brand-bg);box-shadow:inset 0 calc(-1 * var(--ds-size-border-width)) 0 var(--ds-color-brand-border)}.header__inner.sc-ds-header{display:flex;flex-wrap:wrap;max-width:var(--ds-size-container-max);margin:0 auto;gap:var(--ds-space-2) var(--ds-space-4);align-items:center;justify-content:space-between;min-height:6.5rem;padding:var(--ds-space-2) var(--ds-size-container-padding)}.header__brand.sc-ds-header{display:inline-flex;min-width:0;max-width:100%;gap:var(--ds-space-3);align-items:center;font-size:var(--ds-font-size-3xl);font-weight:var(--ds-font-weight-bold);color:inherit;text-decoration:none;border-radius:var(--ds-radius-xsm)}.header__brand.sc-ds-header:focus-visible{outline:var(--ds-size-focus-ring-width) solid var(--ds-color-brand-fg);outline-offset:4px}.header__brand.sc-ds-header-s>img,.header__brand .sc-ds-header-s>img{display:block;width:auto;max-width:100%;height:4rem;object-fit:contain}.header__actions.sc-ds-header{display:flex;gap:var(--ds-space-4);align-items:center}.header__actions.sc-ds-header-s>a,.header__actions .sc-ds-header-s>a,.header__narrow-actions.sc-ds-header-s>a,.header__narrow-actions .sc-ds-header-s>a{color:inherit}.header__actions.sc-ds-header:empty{display:none}@media (width < 48rem){.header__inner.sc-ds-header{min-height:3.875rem;padding-block:var(--ds-space-1)}.header__brand.sc-ds-header{font-size:var(--ds-font-size-xl)}.header__brand.sc-ds-header-s>img,.header__brand .sc-ds-header-s>img{height:2.5rem}}.header__menu.sc-ds-header,.header__narrow-actions.sc-ds-header{display:none}.header__sr-only.sc-ds-header{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap;border:0}@media (width < 48rem){.header__narrow-actions.sc-ds-header{display:flex;flex-shrink:0;gap:var(--ds-space-3);align-items:center}.header__narrow-actions.sc-ds-header:empty{display:none}.header__inner.sc-ds-header:has(.header__narrow-actions:not(:empty)) .header__actions.sc-ds-header{display:none}.header__menu.sc-ds-header{display:block;font-family:var(--ds-font-family-sans);background:var(--ds-color-brand-bg-strong)}.header__menu-button.sc-ds-header{display:flex;align-items:center;justify-content:center;min-height:var(--ds-size-bar-height);color:var(--ds-color-brand-fg);cursor:pointer;list-style:none}.header__menu-button.sc-ds-header::-webkit-details-marker{display:none}.header__menu-button.sc-ds-header:focus-visible{outline:var(--ds-size-focus-ring-width) solid var(--ds-color-brand-fg);outline-offset:calc(-1 * var(--ds-size-focus-ring-width))}.header__menu-icon.sc-ds-header{width:var(--ds-size-icon-md);height:var(--ds-size-icon-md)}.header__panel.sc-ds-header{padding:var(--ds-space-4) var(--ds-space-4) var(--ds-space-6);color:var(--ds-color-brand-fg);background:var(--ds-color-brand-bg)}.header--ready.sc-ds-header .header__panel.sc-ds-header{position:fixed;inset:0;z-index:40;overflow-y:auto;scrollbar-color:var(--ds-color-text-muted) transparent}.header__panel-head.sc-ds-header{display:flex;gap:var(--ds-space-3);align-items:center;justify-content:space-between;min-height:var(--ds-size-control-md);margin-bottom:var(--ds-space-5)}.header__panel-title.sc-ds-header{font-size:var(--ds-font-size-sm);font-weight:var(--ds-font-weight-regular)}.header__close.sc-ds-header{display:inline-flex;align-items:center;justify-content:center;width:var(--ds-size-control-sm);height:var(--ds-size-control-sm);padding:0;color:inherit;cursor:pointer;background:transparent;border:0;border-radius:var(--ds-radius-xsm)}.header__close[hidden].sc-ds-header{display:none}.header__close.sc-ds-header:focus-visible{outline:var(--ds-size-focus-ring-width) solid var(--ds-color-brand-fg);outline-offset:2px}.header__close-icon.sc-ds-header{width:var(--ds-size-icon-md);height:var(--ds-size-icon-md)}.header__list.sc-ds-header{display:flex;flex-direction:column;gap:var(--ds-space-2);padding:0;margin:0;list-style:none}.header__list--secondary.sc-ds-header{position:relative;padding-top:var(--ds-space-5);margin-top:var(--ds-space-4)}.header__list--secondary.sc-ds-header::before{position:absolute;top:0;right:0;left:0;height:var(--ds-size-border-width);content:"";background:currentcolor;opacity:0.3}.header__link.sc-ds-header{display:flex;gap:var(--ds-space-2);align-items:center;justify-content:space-between;min-height:var(--ds-size-control-md);padding:0 var(--ds-space-4);font-size:var(--ds-font-size-sm);font-weight:var(--ds-font-weight-semibold);color:var(--ds-color-text-default);text-decoration:none;cursor:pointer;background:var(--ds-color-surface);border:var(--ds-size-border-width) solid var(--ds-color-surface);border-radius:var(--ds-radius-sm);list-style:none}.header__summary.sc-ds-header::-webkit-details-marker{display:none}.header__link.sc-ds-header:hover{color:var(--ds-color-link)}.header__link.sc-ds-header:focus-visible{outline:var(--ds-size-focus-ring-width) solid var(--ds-color-brand-fg);outline-offset:2px}.header__link--secondary.sc-ds-header{color:inherit;background:transparent;border-color:currentcolor}.header__link--secondary.sc-ds-header:hover{color:inherit;text-decoration:underline}.header__label.sc-ds-header{display:inline-flex;gap:var(--ds-space-2);align-items:center;min-width:0}.header__icon.sc-ds-header{width:var(--ds-size-icon-sm);height:var(--ds-size-icon-sm);color:var(--ds-color-accent)}.header__chevron.sc-ds-header{flex-shrink:0;width:var(--ds-size-icon-sm);height:var(--ds-size-icon-sm);transition:transform var(--ds-motion-duration-fast) ease}.header__submenu[open].sc-ds-header>.header__summary.sc-ds-header .header__chevron.sc-ds-header{transform:rotate(180deg)}.header__sublist.sc-ds-header{display:flex;flex-direction:column;gap:var(--ds-space-1);padding:var(--ds-space-2) 0 var(--ds-space-2) var(--ds-space-4);margin:0;list-style:none}.header__sublink.sc-ds-header{display:block;padding:var(--ds-space-2) var(--ds-space-3);font-size:var(--ds-font-size-sm);color:inherit;text-decoration:none;border-radius:var(--ds-radius-xsm)}.header__sublink.sc-ds-header:hover{text-decoration:underline}.header__sublink.sc-ds-header:focus-visible{outline:var(--ds-size-focus-ring-width) solid var(--ds-color-brand-fg);outline-offset:2px}}@media (prefers-reduced-motion: reduce){.header__chevron.sc-ds-header{transition:none}}', wo = g(class extends m {
  constructor(e) {
    super(), e !== !1 && this.__registerHost();
  }
  get host() {
    return this;
  }
  homeHref = "/";
  homeLabel = "Página inicial";
  navItems = "[]";
  secondaryItems = "[]";
  navLabel = "Navegação";
  menuLabel = "Menu";
  closeLabel = "Fechar menu";
  ready = !1;
  isOpen = !1;
  menu;
  closeButton;
  componentDidLoad() {
    this.ready = !0;
  }
  close() {
    this.menu === void 0 || !this.menu.open || (this.menu.open = !1, this.menu.querySelector("summary")?.focus());
  }
  onMenuToggle = () => {
    this.menu !== void 0 && (this.isOpen = this.menu.open, this.isOpen && this.ready && this.closeButton?.focus());
  };
  onKeydown(e) {
    e.key !== "Escape" || this.menu === void 0 || !this.menu.open || (this.close(), e.preventDefault());
  }
  render() {
    const e = Ls(this.navItems), t = ye(this.secondaryItems);
    return a(p, { key: "8eafba47c4cf13c575888c7959a5ba346e1d5475" }, a("div", { key: "6deac2ce51e69c420bb7af011e357bbbdf800091", class: { header: !0, "header--ready": this.ready, "header--open": this.isOpen } }, e.length > 0 && a("details", { key: "211f187e41f76f285be8059066058f765ea98175", class: "header__menu", onToggle: this.onMenuToggle, ref: (r) => this.menu = r }, a("summary", { key: "ebd7ae256f91444f33677e9a2a7e2501fa153277", class: "header__menu-button" }, a(f, { key: "db878489927dba4e5cf028b24c3734a6169106d2", name: "menu-solid", class: "header__menu-icon" }), a("span", { key: "8afd42f22e2a74496cfbfaf5d8d837aecf033bc2", class: "header__sr-only" }, this.menuLabel)), a("div", { key: "7b2e54584398a95fbf3b649d2a44a58782e60f06", class: "header__panel" }, a("div", { key: "c13976b9a6e983cf86852eded2b78e96ce276ef3", class: "header__panel-head" }, a("span", { key: "4d6841ad50b687ad79d8e792a8eed598288c0a52", class: "header__panel-title" }, this.navLabel), a("button", { key: "6c8c52c891bd9190b76f7161d39269b95bc0f4ce", class: "header__close", type: "button", hidden: !this.ready, "aria-label": this.closeLabel, onClick: () => this.close(), ref: (r) => this.closeButton = r }, a(f, { key: "ac6c7c9b76c5f10fa2578362dcab1d9a790f10e5", name: "close", class: "header__close-icon" }))), a("nav", { key: "ec525a31a3f45b6383b955c6ad8208f2f17035fb", class: "header__nav", "aria-label": this.navLabel }, a("ul", { key: "c836f9a2a4958c8113d64e4f68cfff75f66c80dd", class: "header__list" }, e.map(((r) => a("li", null, r.children !== void 0 ? a("details", { class: "header__submenu" }, a("summary", { class: "header__link header__summary" }, a("span", { class: "header__label" }, a(f, { name: r.icon, class: "header__icon" }), r.label), a(f, { name: "chevron-down", class: "header__chevron" })), a("ul", { class: "header__sublist" }, r.children.map(((i) => a("li", null, a("a", { class: "header__sublink", href: i.href }, i.label)))))) : a("a", { class: "header__link", href: r.href }, a("span", { class: "header__label" }, a(f, { name: r.icon, class: "header__icon" }), r.label)))))), t.length > 0 && a("ul", { key: "cec1dd246106c5a10f3841d4e1ecdcd9cfe525f0", class: "header__list header__list--secondary" }, t.map(((r) => a("li", null, a("a", { class: "header__link header__link--secondary", href: r.href, target: r.external === !0 ? "_blank" : void 0, rel: r.external === !0 ? "noopener noreferrer" : void 0 }, r.label)))))))), a("div", { key: "ce03ee2f4b824d902e7210d976f064721d3de8bb", class: "header__inner" }, a("a", { key: "d0a86a352c98cec9c01c11b8eace102edca54a54", class: "header__brand", href: this.homeHref, "aria-label": this.homeLabel }, a("slot", { key: "31ce0b8a2a0749a20b7a7299a32eb2aa3147f453", name: "brand" })), a("div", { key: "3313c37c7e29b3abf8ea3b1feaa8a07293b2138a", class: "header__narrow-actions" }, a("slot", { key: "adb259909f1a88dff3913185c2e6c4ee794a09c0", name: "narrow-actions" })), a("div", { key: "3405dc816775c117ccede12e7c47151d7953047e", class: "header__actions" }, a("slot", { key: "0fdb7d2322a6332e601f7700ffb111b1090b924a", name: "actions" })))));
  }
  static get style() {
    return xo();
  }
}, [774, "ds-header", { homeHref: [1, "home-href"], homeLabel: [1, "home-label"], navItems: [1, "nav-items"], secondaryItems: [1, "secondary-items"], navLabel: [1, "nav-label"], menuLabel: [1, "menu-label"], closeLabel: [1, "close-label"], ready: [32], isOpen: [32] }, [[0, "keydown", "onKeydown"]]]);
function zo() {
  if (typeof customElements > "u")
    return;
  ["ds-header"].forEach(((e) => {
    e === "ds-header" && (customElements.get(e) || customElements.define(e, wo));
  }));
}
const Co = zo, $o = () => ".sc-ds-icon-h{display:inline-flex;vertical-align:middle;line-height:0}.icon.sc-ds-icon{flex-shrink:0}.icon--sm.sc-ds-icon{width:var(--ds-size-icon-sm);height:var(--ds-size-icon-sm)}.icon--md.sc-ds-icon{width:var(--ds-size-icon-md);height:var(--ds-size-icon-md)}.icon--lg.sc-ds-icon{width:var(--ds-size-icon-lg);height:var(--ds-size-icon-lg)}.icon--xl.sc-ds-icon{width:var(--ds-space-6);height:var(--ds-space-6)}", Lo = g(class extends m {
  constructor(e) {
    super(), e !== !1 && this.__registerHost();
  }
  name = "";
  size = "md";
  label;
  render() {
    if (!N(this.name)) return a(p, null);
    const e = ["sm", "md", "lg", "xl"].includes(this.size) ? this.size : "md", t = this.label !== void 0 && this.label !== "", r = ta(this.name);
    return a(p, null, a("svg", { class: `icon icon--${e}`, viewBox: Hs, fill: r ? "currentColor" : "none", stroke: r ? "none" : "currentColor", "stroke-width": "2", "stroke-linecap": "round", "stroke-linejoin": "round", role: t ? "img" : void 0, "aria-label": t ? this.label : void 0, "aria-hidden": t ? void 0 : "true", focusable: "false" }, a("path", { d: ge[this.name] })));
  }
  static get style() {
    return $o();
  }
}, [514, "ds-icon", { name: [1], size: [1], label: [1] }]);
function Mo() {
  if (typeof customElements > "u")
    return;
  ["ds-icon"].forEach(((e) => {
    e === "ds-icon" && (customElements.get(e) || customElements.define(e, Lo));
  }));
}
const Ho = Mo, Eo = () => ".sc-ds-link-h{display:inline;font-family:var(--ds-font-family-sans)}.link.sc-ds-link{display:inline-flex;gap:var(--ds-space-1);align-items:center;font-size:var(--ds-font-size-sm);font-weight:var(--ds-font-weight-regular);color:var(--ds-color-link);text-decoration:none;border-radius:var(--ds-radius-xsm);transition:color var(--ds-motion-duration-fast) var(--ds-motion-easing-standard)}.link--md.sc-ds-link{font-size:var(--ds-font-size-md)}.link--tertiary.sc-ds-link{color:var(--ds-color-action-tertiary-fg)}.link--danger.sc-ds-link{color:var(--ds-color-status-danger-fg)}.link--neutral.sc-ds-link{color:var(--ds-color-text-muted)}.link--underline-dotted.sc-ds-link .link__label.sc-ds-link{text-decoration:underline dotted;text-underline-offset:0.2em}.link--underline-solid.sc-ds-link .link__label.sc-ds-link{text-decoration:underline;text-underline-offset:0.2em}.link.sc-ds-link:hover .link__label.sc-ds-link{text-decoration:underline}.link.sc-ds-link:focus-visible{outline:var(--ds-size-focus-ring-width) solid var(--ds-color-focus);outline-offset:2px}.link__icon.sc-ds-link{flex-shrink:0;width:var(--ds-size-icon-sm);height:var(--ds-size-icon-sm)}@media (prefers-reduced-motion: reduce){.link.sc-ds-link{transition:none}}", Vo = g(class extends m {
  constructor(e) {
    super(), e !== !1 && this.__registerHost();
  }
  href = "#";
  tone = "primary";
  underline = "none";
  external = !1;
  icon;
  size = "md";
  render() {
    const e = ["primary", "tertiary", "danger", "neutral"].includes(this.tone) ? this.tone : "primary", t = ["none", "dotted", "solid"].includes(this.underline) ? this.underline : "none";
    return a(p, { key: "912d1dcc367fb1153c4e3119589ba20c3a7c9a2c" }, a("a", { key: "81604e7141296821fde156567a24a1ae12423e27", class: `link link--${e} link--underline-${t} link--${this.size === "sm" ? "sm" : "md"}`, href: this.href, target: this.external ? "_blank" : void 0, rel: this.external ? "noopener noreferrer" : void 0 }, a(f, { key: "ff7b088907444ccf5d1f21e75dec68cf3b195292", name: this.icon, class: "link__icon" }), a("span", { key: "70f24c8836106d28baf4f436dca1e8e4ef44391d", class: "link__label" }, a("slot", { key: "514f28cc6f0e9c8a53a3d118d4e4821eed77e7db" })), this.external && a(f, { key: "d3cad719242848bf4cfad4badd2eaa27e465acd2", name: "external-link-solid", class: "link__icon" })));
  }
  static get style() {
    return Eo();
  }
}, [774, "ds-link", { href: [1], tone: [1], underline: [1], external: [4], icon: [1], size: [1] }]);
function So() {
  if (typeof customElements > "u")
    return;
  ["ds-link"].forEach(((e) => {
    e === "ds-link" && (customElements.get(e) || customElements.define(e, Vo));
  }));
}
const To = So, No = () => ".sc-ds-link-card-h{display:block;height:100%;font-family:var(--ds-font-family-sans)}.link-card.sc-ds-link-card{display:flex;flex-direction:column;gap:var(--ds-space-4);box-sizing:border-box;height:100%;padding:var(--ds-space-5);color:var(--ds-color-text-default);background:var(--ds-color-surface);border:var(--ds-size-border-width) solid var(--ds-color-border);border-radius:var(--ds-radius-sm);box-shadow:var(--ds-shadow-sm)}.link-card__heading.sc-ds-link-card{display:flex;gap:var(--ds-space-4);align-items:center;justify-content:center;margin:0;font-family:var(--ds-font-family-heading);font-size:var(--ds-font-size-2xl);font-weight:var(--ds-font-weight-bold);line-height:var(--ds-font-line-height-tight)}.link-card__heading-icon.sc-ds-link-card{width:var(--ds-size-icon-xl);height:var(--ds-size-icon-xl);color:var(--ds-color-text-default)}.link-card__list.sc-ds-link-card{padding:0;margin:0;list-style:none}.link-card__item.sc-ds-link-card{border-bottom:var(--ds-size-border-width) solid var(--ds-color-border)}.link-card__item.sc-ds-link-card:last-child{border-bottom:0}.link-card__link.sc-ds-link-card{display:flex;gap:var(--ds-space-3);align-items:center;min-height:var(--ds-size-control-lg);padding:var(--ds-space-2) 0;font-size:var(--ds-font-size-md);color:var(--ds-color-link);text-decoration:none;border-radius:var(--ds-radius-xsm);transition:color var(--ds-motion-duration-fast) var(--ds-motion-easing-standard)}.link-card__link.sc-ds-link-card:hover{color:var(--ds-color-link-hover)}.link-card__label.sc-ds-link-card{transition:transform var(--ds-motion-duration-fast) var(--ds-motion-easing-standard)}.link-card__link.sc-ds-link-card:hover .link-card__label.sc-ds-link-card{text-decoration:underline;transform:translateX(2px)}.link-card__link.sc-ds-link-card:focus-visible{outline:var(--ds-size-focus-ring-width) solid var(--ds-color-focus);outline-offset:2px}.link-card__icon.sc-ds-link-card{flex-shrink:0;width:var(--ds-size-icon-lg);height:var(--ds-size-icon-lg);color:var(--ds-color-accent)}.link-card__number.sc-ds-link-card{display:inline-flex;flex-shrink:0;align-items:center;justify-content:center;width:var(--ds-size-icon-lg);height:var(--ds-size-icon-lg);font-size:var(--ds-font-size-xs);font-weight:var(--ds-font-weight-bold);color:var(--ds-color-action-fg);background:var(--ds-color-action-bg);border-radius:var(--ds-radius-xsm)}.link-card__empty.sc-ds-link-card{margin:0;font-size:var(--ds-font-size-sm);color:var(--ds-color-text-muted)}@media (prefers-reduced-motion: reduce){.link-card__link.sc-ds-link-card,.link-card__label.sc-ds-link-card{transition:none}.link-card__link.sc-ds-link-card:hover .link-card__label.sc-ds-link-card{transform:none}}", Io = g(class extends m {
  constructor(e) {
    super(), e !== !1 && this.__registerHost();
  }
  heading = "";
  headingLevel = "3";
  icon;
  items = "[]";
  numbered = !1;
  emptyText = "Nenhum item disponível.";
  render() {
    const t = `h${["2", "3", "4"].includes(this.headingLevel) ? this.headingLevel : "3"}`, r = ye(this.items);
    return a(p, { key: "8af734ab94d9d2f4e57606105920045120a8deaf" }, a("section", { key: "b2a286dee1a3eebb6ad6f3c45b6e05a86eb528d2", class: "link-card" }, a(t, { key: "2ffe46439ad77021e5a24d3d964e1e1796e1c5b0", class: "link-card__heading" }, a(f, { key: "befab0b6afe5fb3818a321effa576fd5850cfe74", name: this.icon, class: "link-card__heading-icon" }), this.heading), r.length === 0 ? a("p", { class: "link-card__empty" }, this.emptyText) : a("ul", { class: "link-card__list" }, r.map(((i, o) => a("li", { class: "link-card__item" }, a("a", { class: "link-card__link", href: i.href, target: i.external ? "_blank" : void 0, rel: i.external ? "noopener noreferrer" : void 0 }, this.numbered ? a("span", { class: "link-card__number", "aria-hidden": "true" }, o + 1) : a(f, { name: i.icon, class: "link-card__icon" }), a("span", { class: "link-card__label" }, i.label))))))));
  }
  static get style() {
    return No();
  }
}, [514, "ds-link-card", { heading: [1], headingLevel: [1, "heading-level"], icon: [1], items: [1], numbered: [4], emptyText: [1, "empty-text"] }]);
function Ao() {
  if (typeof customElements > "u")
    return;
  ["ds-link-card"].forEach(((e) => {
    e === "ds-link-card" && (customElements.get(e) || customElements.define(e, Io));
  }));
}
const Do = Ao;
function Je(s) {
  return typeof s == "string" && s.trim() !== "" ? s : void 0;
}
function ca(s) {
  const e = Je(s.label);
  if (e === void 0) return;
  const t = Array.isArray(s.children) ? s.children.filter(((o) => typeof o == "object" && o !== null)).map(ca).filter(((o) => o !== void 0)) : [], r = Je(s.href);
  if (r === void 0 && t.length === 0) return;
  const i = Je(s.icon);
  return { label: e, ...r === void 0 ? {} : { href: r }, ...i === void 0 ? {} : { icon: i }, ...s.current === !0 ? { current: !0 } : {}, ...t.length > 0 ? { children: t } : {} };
}
function jo(s) {
  return C(s).map(ca).filter(((e) => e !== void 0));
}
function la(s) {
  return s.current === !0 || (s.children ?? []).some(la);
}
const Fo = () => ".sc-ds-menu-h{display:block;font-family:var(--ds-font-family-sans)}.menu.sc-ds-menu{padding:0;margin:0;list-style:none;background:var(--ds-color-surface);border-radius:var(--ds-radius-xsm);box-shadow:var(--ds-shadow-md)}.menu__link.sc-ds-menu{display:flex;gap:var(--ds-space-2);align-items:center;min-height:var(--ds-size-control-md);padding:var(--ds-space-2) var(--ds-space-4);font-size:var(--ds-font-size-md);color:var(--ds-color-text-default);text-decoration:none;transition:background-color var(--ds-motion-duration-fast) var(--ds-motion-easing-standard)}.menu__link.sc-ds-menu:hover{background:var(--ds-color-surface-muted)}.menu__link.sc-ds-menu:hover .menu__chevron.sc-ds-menu{transform:translateX(2px)}.menu__link.sc-ds-menu:focus-visible{outline:var(--ds-size-focus-ring-width) solid var(--ds-color-focus);outline-offset:calc(-1 * var(--ds-size-focus-ring-width))}.menu__label.sc-ds-menu{flex:1 1 auto}.menu__icon.sc-ds-menu,.menu__chevron.sc-ds-menu{flex-shrink:0;width:var(--ds-size-icon-md);height:var(--ds-size-icon-md);color:var(--ds-color-text-muted);transition:transform var(--ds-motion-duration-fast) var(--ds-motion-easing-standard)}.menu__link--current.sc-ds-menu,.menu__link--current.sc-ds-menu .menu__icon.sc-ds-menu,.menu__link--current.sc-ds-menu .menu__chevron.sc-ds-menu{font-weight:var(--ds-font-weight-semibold);color:var(--ds-color-link)}.menu__summary.sc-ds-menu{cursor:pointer;list-style:none}.menu__summary.sc-ds-menu::-webkit-details-marker{display:none}.menu__group[open].sc-ds-menu>.menu__summary.sc-ds-menu{background:var(--ds-color-surface-muted)}.menu__group[open].sc-ds-menu>.menu__summary.sc-ds-menu .menu__chevron--group.sc-ds-menu{transform:rotate(180deg)}.menu__link.sc-ds-menu:hover .menu__chevron--group.sc-ds-menu{transform:none}.menu__group[open].sc-ds-menu>.menu__summary.sc-ds-menu:hover .menu__chevron--group.sc-ds-menu{transform:rotate(180deg)}.menu__sub.sc-ds-menu{padding:0;margin:0 0 0 var(--ds-space-4);list-style:none;border-left:var(--ds-size-border-width) solid var(--ds-color-border)}@media (prefers-reduced-motion: reduce){.menu__link.sc-ds-menu,.menu__icon.sc-ds-menu,.menu__chevron.sc-ds-menu{transition:none}.menu__link.sc-ds-menu:hover .menu__chevron.sc-ds-menu{transform:none}}", Oo = g(class extends m {
  constructor(e) {
    super(), e !== !1 && this.__registerHost();
  }
  items = "[]";
  label;
  link(e) {
    return a("a", { class: { menu__link: !0, "menu__link--current": e.current === !0 }, href: e.href, "aria-current": e.current === !0 ? "page" : void 0 }, a(f, { name: e.icon, class: "menu__icon" }), a("span", { class: "menu__label" }, e.label), a(f, { name: "chevron-right", class: "menu__chevron" }));
  }
  group(e, t) {
    return a("details", { class: "menu__group", open: la(e) }, a("summary", { class: { menu__link: !0, menu__summary: !0 } }, a(f, { name: e.icon ?? "plus", class: "menu__icon" }), a("span", { class: "menu__label" }, e.label), a(f, { name: "chevron-down", class: "menu__chevron menu__chevron--group" })), this.list(t, !0));
  }
  list(e, t) {
    return a("ul", { class: { menu: !t, menu__sub: t }, "aria-label": t ? void 0 : this.label }, e.map(((r) => a("li", { class: "menu__item" }, r.children !== void 0 ? this.group(r, r.children) : this.link(r)))));
  }
  render() {
    return a(p, { key: "63151b21b946543a431c71ce17a8da0fa624ee75" }, this.list(jo(this.items), !1));
  }
  static get style() {
    return Fo();
  }
}, [514, "ds-menu", { items: [1], label: [1] }]);
function Zo() {
  if (typeof customElements > "u")
    return;
  ["ds-menu"].forEach(((e) => {
    e === "ds-menu" && (customElements.get(e) || customElements.define(e, Oo));
  }));
}
const qo = Zo;
function Po(s) {
  return C(s).filter(((e) => typeof e.label == "string" && typeof e.value == "string" && e.value !== "")).map(((e) => ({ label: e.label, value: e.value, ...e.selected === !0 ? { selected: !0 } : {}, ...typeof e.removeHref == "string" && e.removeHref !== "" ? { removeHref: e.removeHref } : {} })));
}
function ot(s) {
  return s.filter(((e) => e.selected === !0)).map(((e) => e.value));
}
function nt(s, e) {
  return s.filter(((t) => !e.includes(t.value)));
}
function Wo(s, e) {
  return e.map(((t) => s.find(((r) => r.value === t)))).filter(((t) => t !== void 0));
}
function dt(s, e) {
  return e === "" || s.includes(e) ? s : [...s, e];
}
function Bo(s, e) {
  return s.filter(((t) => t !== e));
}
const Ro = () => ".sc-ds-multi-select-h{position:relative;display:block;min-width:0;font-family:var(--ds-font-family-sans)}.multi.sc-ds-multi-select{display:flex;flex-direction:column;gap:var(--ds-space-1)}.multi__label.sc-ds-multi-select{font-size:var(--ds-font-size-md);font-weight:var(--ds-font-weight-semibold);line-height:var(--ds-font-line-height-24);color:var(--ds-color-text-default)}.multi--full.sc-ds-multi-select,.multi--full.sc-ds-multi-select .multi__field.sc-ds-multi-select,.multi--full.sc-ds-multi-select .multi__control.sc-ds-multi-select{width:100%}.multi__label--hidden.sc-ds-multi-select,.multi__chip-hint.sc-ds-multi-select{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap;border:0}.multi__field.sc-ds-multi-select{position:relative;display:inline-flex;align-items:center}.multi__control.sc-ds-multi-select{min-width:7rem;min-height:var(--ds-size-control-lg);padding:0 var(--ds-space-7) 0 var(--ds-space-3);font:inherit;font-size:var(--ds-font-size-md);color:var(--ds-color-text-default);appearance:none;cursor:pointer;background:var(--ds-color-surface);border:var(--ds-size-border-width) solid var(--ds-color-border-strong);border-radius:var(--ds-radius-sm);transition:border-color var(--ds-motion-duration-fast) var(--ds-motion-easing-standard)}.multi__control--button.sc-ds-multi-select{text-align:left;color:var(--ds-color-text-muted)}.multi__control.sc-ds-multi-select:hover{border-color:var(--ds-color-accent)}.multi__control.sc-ds-multi-select:focus-visible{outline:var(--ds-size-focus-ring-width) solid var(--ds-color-focus);outline-offset:2px}.multi__control.sc-ds-multi-select:disabled{cursor:not-allowed;opacity:var(--ds-opacity-50)}.multi__chevron.sc-ds-multi-select{position:absolute;right:var(--ds-space-3);width:var(--ds-size-icon-md);height:var(--ds-size-icon-md);color:var(--ds-color-text-muted);pointer-events:none}.multi__list.sc-ds-multi-select{position:absolute;top:100%;right:0;left:0;z-index:10;max-height:16rem;padding:var(--ds-space-1) 0;margin:var(--ds-space-1) 0 0;overflow-y:auto;scrollbar-color:var(--ds-color-text-muted) transparent;list-style:none;background:var(--ds-color-surface);border:var(--ds-size-border-width) solid var(--ds-color-border-strong);border-radius:var(--ds-radius-sm);box-shadow:var(--ds-shadow-md)}.multi__list[hidden].sc-ds-multi-select{display:none}.multi__option.sc-ds-multi-select,.multi__empty.sc-ds-multi-select{padding:var(--ds-space-2) var(--ds-space-3);font-size:var(--ds-font-size-md);color:var(--ds-color-text-default)}.multi__option.sc-ds-multi-select{cursor:pointer}.multi__option.sc-ds-multi-select:hover,.multi__option--active.sc-ds-multi-select{background:var(--ds-color-surface-tint)}.multi__empty.sc-ds-multi-select{color:var(--ds-color-text-muted)}.multi__chips.sc-ds-multi-select{display:flex;flex-wrap:wrap;gap:var(--ds-space-2);padding:0;margin:var(--ds-space-1) 0 0;list-style:none}.multi__chip.sc-ds-multi-select{display:inline-flex;gap:var(--ds-space-1);align-items:center;min-height:var(--ds-size-control-sm);padding:0 var(--ds-space-3) 0 var(--ds-space-2);font:inherit;font-size:var(--ds-font-size-sm);font-weight:var(--ds-font-weight-semibold);color:var(--ds-color-text-default);text-decoration:none;cursor:pointer;background:var(--ds-color-surface-muted);border:0;border-radius:var(--ds-radius-huge);transition:background-color var(--ds-motion-duration-fast) var(--ds-motion-easing-standard)}.multi__chip.sc-ds-multi-select:hover{background:var(--ds-color-surface-tint)}.multi__chip.sc-ds-multi-select:focus-visible{outline:var(--ds-size-focus-ring-width) solid var(--ds-color-focus);outline-offset:2px}.multi__chip--disabled.sc-ds-multi-select{cursor:default}.multi__chip--disabled.sc-ds-multi-select:hover{background:var(--ds-color-surface-muted)}.multi__chip-icon.sc-ds-multi-select{flex-shrink:0;width:var(--ds-size-icon-sm);height:var(--ds-size-icon-sm)}@media (prefers-reduced-motion: reduce){.multi__control.sc-ds-multi-select,.multi__chip.sc-ds-multi-select{transition:none}}", Uo = g(class extends m {
  constructor(e) {
    super(), e !== !1 && this.__registerHost(), this.dsMultiSelectChange = y(this, "dsMultiSelectChange");
  }
  get host() {
    return this;
  }
  name = "";
  label = "";
  hideLabel = !1;
  placeholder = "Selecione";
  options = "[]";
  selectId = "ds-multi-select";
  fullWidth = !1;
  disabled = !1;
  chipsLabel = "Escolhidos";
  removeLabel = "remover";
  emptyText = "Nenhuma opção restante";
  dsMultiSelectChange;
  selected = [];
  hydrated = !1;
  open = !1;
  active = -1;
  componentWillLoad() {
    this.selected = ot(this.parsed());
  }
  componentDidLoad() {
    this.hydrated = !0;
  }
  onOptionsChange() {
    this.selected = ot(this.parsed());
  }
  onFocusOut(e) {
    const t = e.relatedTarget;
    t !== null && this.host.contains(t) || this.close();
  }
  parsed() {
    return Po(this.options);
  }
  available() {
    return nt(this.parsed(), this.selected);
  }
  listId() {
    return `${this.selectId}-listbox`;
  }
  optionId(e) {
    return `${this.selectId}-option-${e}`;
  }
  control() {
    return this.host.querySelector(".multi__control");
  }
  pendingChange = null;
  componentDidRender() {
    const e = this.pendingChange;
    e !== null && (this.pendingChange = null, this.dsMultiSelectChange.emit(e));
  }
  update(e) {
    this.selected = e, this.pendingChange = { values: e };
  }
  close() {
    this.open = !1, this.active = -1;
  }
  choose(e) {
    this.close(), this.update(dt(this.selected, e.value));
  }
  remove(e, t) {
    t.preventDefault(), !this.disabled && (this.update(Bo(this.selected, e)), this.control()?.focus());
  }
  onSelectChange = (e) => {
    const t = e.target, r = t.value;
    t.value = "", r !== "" && this.update(dt(this.selected, r));
  };
  onToggle = () => {
    this.disabled || (this.open ? this.close() : this.open = !0);
  };
  onKeyDown = (e) => {
    const t = this.available();
    switch (e.key) {
      case "ArrowDown":
      case "ArrowUp":
      case "Home":
      case "End":
        e.preventDefault(), this.open = !0, this.active = Ss(this.active, t.length, e.key);
        return;
      case "Enter":
      case " ": {
        e.preventDefault();
        const r = this.open && this.active >= 0 ? t[this.active] : void 0;
        r !== void 0 ? this.choose(r) : this.onToggle();
        return;
      }
      case "Escape":
        if (!this.open) return;
        e.preventDefault(), this.close();
        return;
    }
  };
  chip(e) {
    if (this.disabled)
      return a("span", { class: "multi__chip multi__chip--disabled" }, e.label);
    const t = [a(f, { name: "close-circle-solid", class: "multi__chip-icon" }), e.label], r = a("span", { class: "multi__chip-hint" }, " (", this.removeLabel, ")");
    return e.removeHref !== void 0 ? a("a", { class: "multi__chip", href: e.removeHref, onClick: (i) => this.remove(e.value, i) }, t, r) : a("button", { class: "multi__chip", type: "button", onClick: (i) => this.remove(e.value, i) }, t, r);
  }
  nativeSelect(e) {
    return a("select", { class: "multi__control", id: this.selectId, name: this.name, disabled: this.disabled, onChange: this.onSelectChange }, a("option", { value: "" }, this.placeholder), e.map(((t) => a("option", { value: t.value }, t.label))));
  }
  listbox(e) {
    const t = this.open && this.active >= 0 ? this.optionId(this.active) : void 0;
    return [a("button", { class: "multi__control multi__control--button", id: this.selectId, type: "button", role: "combobox", "aria-haspopup": "listbox", "aria-expanded": this.open ? "true" : "false", "aria-controls": this.listId(), "aria-activedescendant": t, disabled: this.disabled, onClick: this.onToggle, onKeyDown: this.onKeyDown }, this.placeholder), a("ul", { class: { multi__list: !0, "multi__list--open": this.open }, id: this.listId(), role: "listbox", "aria-label": this.label, hidden: !this.open }, e.length === 0 ? a("li", { class: "multi__empty", role: "presentation" }, this.emptyText) : e.map(((r, i) => a("li", { class: { multi__option: !0, "multi__option--active": i === this.active }, id: this.optionId(i), role: "option", "aria-selected": "false", onMouseDown: (o) => o.preventDefault(), onClick: () => {
      this.choose(r), this.control()?.focus();
    } }, r.label))))];
  }
  render() {
    const e = this.parsed(), t = nt(e, this.selected), r = Wo(e, this.selected);
    return a(p, { key: "1c568dcfef8dbfa7807f69a3d0dd89a0259057e8" }, a("div", { key: "6d6ce4c85fb187f0362d52876e1acaa6d79985be", class: { multi: !0, "multi--full": this.fullWidth } }, a("label", { key: "e0293c63fbc27f0cc7dadaf68f475ab27c81ce6b", class: { multi__label: !0, "multi__label--hidden": this.hideLabel }, htmlFor: this.selectId }, this.label), a("span", { key: "75126301fca8eca3113b85d881eaf190c4584272", class: "multi__field" }, this.hydrated ? this.listbox(t) : this.nativeSelect(t), a(f, { key: "f03effabf5bd2b9c41ddfb220019cb0cf6ac9d1e", name: "chevron-down", class: "multi__chevron" })), r.map(((i) => a("input", { type: "hidden", name: this.name, value: i.value }))), r.length > 0 && a("ul", { key: "6ec901e66acf43e510ce1f0dc240fad0b1957c01", class: "multi__chips", "aria-label": this.chipsLabel }, r.map(((i) => a("li", { key: i.value }, this.chip(i)))))));
  }
  static get watchers() {
    return { options: [{ onOptionsChange: 0 }] };
  }
  static get style() {
    return Ro();
  }
}, [514, "ds-multi-select", { name: [1], label: [1], hideLabel: [4, "hide-label"], placeholder: [1], options: [1], selectId: [1, "select-id"], fullWidth: [4, "full-width"], disabled: [4], chipsLabel: [1, "chips-label"], removeLabel: [1, "remove-label"], emptyText: [1, "empty-text"], selected: [32], hydrated: [32], open: [32], active: [32] }, [[0, "focusout", "onFocusOut"]], { options: [{ onOptionsChange: 0 }] }]);
function Ko() {
  if (typeof customElements > "u")
    return;
  ["ds-multi-select"].forEach(((e) => {
    e === "ds-multi-select" && (customElements.get(e) || customElements.define(e, Uo));
  }));
}
const Yo = Ko;
function Ts(s, e) {
  const t = () => e(s.location.pathname), r = s.navigation;
  return r?.addEventListener("navigatesuccess", t), s.addEventListener("popstate", t), () => {
    r?.removeEventListener("navigatesuccess", t), s.removeEventListener("popstate", t);
  };
}
const Go = () => '.sc-ds-navbar-h{display:block;font-family:var(--ds-font-family-sans);scroll-margin-block-start:var(--ds-space-5)}.nav.sc-ds-navbar{background:var(--ds-color-surface);border-bottom:var(--ds-size-border-width) solid var(--ds-color-border)}.nav__inner.sc-ds-navbar{display:flex;gap:var(--ds-space-4);align-items:center;justify-content:space-between;max-width:var(--ds-size-container-max);min-height:calc(4.4375rem - var(--ds-size-border-width));padding:0 var(--ds-size-container-padding);margin:0 auto}.nav__list.sc-ds-navbar{display:flex;flex-wrap:wrap;align-items:stretch;padding:0;margin:0;list-style:none}.nav__item.sc-ds-navbar{position:relative;display:flex}.nav__item.sc-ds-navbar:not(:last-child)::after{position:absolute;top:50%;right:0;width:var(--ds-size-border-width);height:3rem;content:"";background:var(--ds-color-border);transform:translateY(-50%)}.nav__link.sc-ds-navbar{display:inline-flex;gap:var(--ds-space-2);align-items:center;min-height:calc(4.4375rem - var(--ds-size-border-width));padding:0 var(--ds-spacing-20);font-size:var(--ds-font-size-md);font-weight:var(--ds-font-weight-regular);color:var(--ds-color-text-default);text-decoration:none;cursor:pointer;list-style:none;transition:color var(--ds-motion-duration-fast) var(--ds-motion-easing-standard),     background-color var(--ds-motion-duration-fast) var(--ds-motion-easing-standard)}.nav__link--icon-only.sc-ds-navbar{padding-inline:var(--ds-space-4)}.nav__summary.sc-ds-navbar::-webkit-details-marker{display:none}.nav__link.sc-ds-navbar:hover,.nav__menu[open].sc-ds-navbar>.nav__summary.sc-ds-navbar{color:var(--ds-color-link);background:var(--ds-color-surface-muted)}.nav__link--current.sc-ds-navbar{color:var(--ds-color-link);box-shadow:inset 0 calc(-1 * var(--ds-size-focus-ring-width)) 0 var(--ds-color-accent)}.nav__link.sc-ds-navbar:focus-visible{outline:var(--ds-size-focus-ring-width) solid var(--ds-color-focus);outline-offset:calc(-1 * var(--ds-size-focus-ring-width))}.nav__icon.sc-ds-navbar{width:var(--ds-size-icon-md);height:var(--ds-size-icon-md);color:var(--ds-color-accent)}.nav__chevron.sc-ds-navbar{width:var(--ds-size-icon-sm);height:var(--ds-size-icon-sm);transition:transform var(--ds-motion-duration-fast) ease}.nav__menu[open].sc-ds-navbar>.nav__summary.sc-ds-navbar .nav__chevron.sc-ds-navbar{transform:rotate(180deg)}.nav__submenu.sc-ds-navbar{position:absolute;top:100%;left:0;z-index:10;min-width:14rem;padding:var(--ds-space-2) 0;margin:0;list-style:none;background:var(--ds-color-surface);border:var(--ds-size-border-width) solid var(--ds-color-border);border-radius:0 0 var(--ds-radius-sm) var(--ds-radius-sm);box-shadow:var(--ds-shadow-md)}.nav__sublink.sc-ds-navbar{display:block;padding:var(--ds-space-2) var(--ds-space-4);font-size:var(--ds-font-size-sm);color:var(--ds-color-text-default);text-decoration:none}.nav__sublink.sc-ds-navbar:hover{color:var(--ds-color-link);background:var(--ds-color-surface-muted)}.nav__sublink.sc-ds-navbar:focus-visible{outline:var(--ds-size-focus-ring-width) solid var(--ds-color-focus);outline-offset:calc(-1 * var(--ds-size-focus-ring-width))}.nav__end.sc-ds-navbar{display:flex;gap:var(--ds-space-3);align-items:center}.nav__end.sc-ds-navbar:empty{display:none}.nav__sr-only.sc-ds-navbar{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap;border:0}@media (width < 64rem){.nav__link.sc-ds-navbar{padding:0 var(--ds-space-3)}}@media (width < 48rem){[narrow-hidden].sc-ds-navbar-h .nav.sc-ds-navbar{display:none}.nav__inner.sc-ds-navbar{flex-wrap:wrap;gap:var(--ds-space-2) var(--ds-space-3);padding:var(--ds-space-1) var(--ds-space-3)}.nav__list.sc-ds-navbar{flex:1 1 100%;flex-direction:column;order:3;padding-bottom:var(--ds-space-2);border-top:var(--ds-size-border-width) solid var(--ds-color-border)}.nav__item.sc-ds-navbar{border-bottom:var(--ds-size-border-width) solid var(--ds-color-border)}.nav__item.sc-ds-navbar:last-child{border-bottom:0}.nav__item.sc-ds-navbar:not(:last-child)::after{content:none}.nav__menu.sc-ds-navbar,.nav__link.sc-ds-navbar{flex:1 1 auto;min-width:0}.nav__link.sc-ds-navbar{box-sizing:border-box;min-height:var(--ds-size-control-md);padding:0 var(--ds-space-3);font-size:var(--ds-font-size-sm)}.nav__summary.sc-ds-navbar{display:flex;justify-content:space-between}.nav__submenu.sc-ds-navbar{position:static;min-width:0;padding:0 0 var(--ds-space-2);border:0;border-radius:0;box-shadow:none}.nav__sublink.sc-ds-navbar{padding:var(--ds-space-2) var(--ds-space-3) var(--ds-space-2)       calc(var(--ds-space-3) + var(--ds-size-icon-md) + var(--ds-space-2))}.nav__end.sc-ds-navbar{margin-left:auto}}@media (prefers-reduced-motion: reduce){.nav__link.sc-ds-navbar,.nav__chevron.sc-ds-navbar{transition:none}}', Xo = g(class extends m {
  constructor(e) {
    super(), e !== !1 && this.__registerHost();
  }
  get host() {
    return this;
  }
  items = "[]";
  label = "Navegação principal";
  autoCurrent = !0;
  narrowHidden = !0;
  pathname;
  stopWatching;
  componentDidLoad() {
    this.autoCurrent && (this.pathname = window.location.pathname, this.stopWatching = Ts(window, ((e) => this.pathname = e)));
  }
  disconnectedCallback() {
    this.stopWatching?.(), this.stopWatching = void 0;
  }
  menus() {
    return Array.from(this.host.querySelectorAll("details.nav__menu"));
  }
  onToggle(e) {
    const t = e.target;
    if (!(t === null || !t.open))
      for (const r of this.menus()) r !== t && r.open && (r.open = !1);
  }
  onKeydown(e) {
    if (e.key !== "Escape") return;
    const t = this.menus().find(((r) => r.open));
    t !== void 0 && (t.open = !1, t.querySelector("summary")?.focus(), e.preventDefault());
  }
  onFocusOut(e) {
    const t = e.relatedTarget;
    if (!(t !== null && this.host.contains(t)))
      for (const r of this.menus()) r.open && (r.open = !1);
  }
  render() {
    const e = Ls(this.items);
    return a(p, { key: "2a2a31cfdecf0ff517836090e53a770fa118a03e" }, a("nav", { key: "2927b0bb240880dcb3e85eacea9ea79b1b9f461c", class: "nav", "aria-label": this.label }, a("div", { key: "cff016335a728580b06d873779fef3230cfe9b5b", class: "nav__inner" }, a("ul", { key: "f2da241d63f07c11616cd7cc44c60a9c51a29c98", class: "nav__list" }, e.map(((t) => {
      const r = t.current === !0 || this.pathname !== void 0 && t.href !== void 0 && Ms(t.href, this.pathname);
      return a("li", { class: "nav__item" }, t.children !== void 0 ? a("details", { class: "nav__menu" }, a("summary", { class: "nav__link nav__summary" }, a(f, { name: t.icon, class: "nav__icon" }), a("span", { class: { "nav__sr-only": t.iconOnly === !0 } }, t.label), a(f, { name: "chevron-down", class: "nav__chevron" })), a("ul", { class: "nav__submenu" }, t.children.map(((i) => a("li", null, a("a", { class: "nav__sublink", href: i.href }, i.label)))))) : a("a", { class: { nav__link: !0, "nav__link--current": r, "nav__link--icon-only": t.iconOnly === !0 }, href: t.href, "aria-current": r ? "page" : void 0 }, a(f, { name: t.icon, class: "nav__icon" }), a("span", { class: { "nav__sr-only": t.iconOnly === !0 } }, t.label)));
    }))), a("div", { key: "41d4f82a0e59e658d296d190b91faf4210b09162", class: "nav__end" }, a("slot", { key: "bb5733cab59d09c9655269e2b63f862ea0613a16", name: "end" })))));
  }
  static get style() {
    return Go();
  }
}, [774, "ds-navbar", { items: [1], label: [1], autoCurrent: [4, "auto-current"], narrowHidden: [516, "narrow-hidden"], pathname: [32] }, [[2, "toggle", "onToggle"], [0, "keydown", "onKeydown"], [0, "focusout", "onFocusOut"]]]);
function Jo() {
  if (typeof customElements > "u")
    return;
  ["ds-navbar"].forEach(((e) => {
    e === "ds-navbar" && (customElements.get(e) || customElements.define(e, Xo));
  }));
}
const Qo = Jo, en = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"], sn = /^(\d{4})-(\d{2})-(\d{2})(?:[T ].*)?$/;
function B(s) {
  const e = sn.exec(s.trim());
  if (e === null) return null;
  const t = Number(e[1]), r = Number(e[2]), i = Number(e[3]);
  return r < 1 || r > 12 || i < 1 || i > tn(t, r) ? null : { year: t, month: r, day: i };
}
function tn(s, e) {
  return [31, an(s) ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][e - 1] ?? 31;
}
function an(s) {
  return s % 4 === 0 && s % 100 !== 0 || s % 400 === 0;
}
function ua(s) {
  const e = B(s);
  if (e === null) return null;
  const t = en[e.month - 1];
  return `${e.day} de ${t} de ${e.year}`;
}
function ct(s) {
  return typeof s == "string" && s.trim() !== "" ? s : void 0;
}
function rn(s) {
  const e = [];
  for (const t of C(s)) {
    const r = ct(t.label);
    if (r === void 0) continue;
    const i = _e.includes(t.tone) ? t.tone : "neutral", o = ct(t.icon);
    e.push({ label: r, tone: i, ...o === void 0 ? {} : { icon: o } });
  }
  return e;
}
const on = () => '.sc-ds-news-card-h{display:block;height:100%;font-family:var(--ds-font-family-sans)}.card.sc-ds-news-card{position:relative;display:flex;flex-direction:column;box-sizing:border-box;height:100%;overflow:hidden;color:var(--ds-color-text-default);background:var(--ds-color-surface);border:var(--ds-size-border-width) solid var(--ds-color-border);border-top:var(--ds-space-1) solid var(--ds-color-accent);border-radius:var(--ds-radius-sm);box-shadow:var(--ds-shadow-sm);transition:box-shadow var(--ds-motion-duration-base) var(--ds-motion-easing-standard),     transform var(--ds-motion-duration-base) var(--ds-motion-easing-standard)}.card--linked.sc-ds-news-card:hover{box-shadow:var(--ds-shadow-md);transform:translateY(-2px)}.card.sc-ds-news-card:has(.card__link:focus-visible){outline:var(--ds-size-focus-ring-width) solid var(--ds-color-focus);outline-offset:2px}.card__media.sc-ds-news-card{aspect-ratio:var(--ds-size-card-media-ratio);overflow:hidden;background:var(--ds-color-surface-muted)}.card__media.sc-ds-news-card img.sc-ds-news-card{display:block;width:100%;height:100%;object-fit:cover}.card__body.sc-ds-news-card{display:flex;flex:1 1 auto;flex-direction:column;gap:var(--ds-space-2);padding:var(--ds-space-5)}.card__meta.sc-ds-news-card{display:flex;flex-wrap:wrap;gap:var(--ds-space-2);align-items:center;margin:0;font-size:var(--ds-font-size-sm);color:var(--ds-color-text-muted)}.card__category.sc-ds-news-card{display:inline-block;padding:0 var(--ds-space-2);font-size:var(--ds-font-size-xs);font-weight:var(--ds-font-weight-bold);line-height:1.6;color:var(--ds-color-accent);text-transform:uppercase;letter-spacing:var(--ds-font-letter-spacing-caps);background:var(--ds-color-accent-soft);border:var(--ds-size-border-width) solid var(--ds-color-accent);border-radius:var(--ds-radius-huge)}.card__category.sc-ds-news-card+.card__date.sc-ds-news-card::before{margin-right:var(--ds-space-2);content:"•"}.card__title.sc-ds-news-card{margin:0;font-size:var(--ds-font-size-md);font-weight:var(--ds-font-weight-bold);line-height:var(--ds-font-line-height-normal)}.card__link.sc-ds-news-card{color:inherit;text-decoration:none;outline:none}.card__link.sc-ds-news-card::after{position:absolute;inset:0;content:""}.card__link.sc-ds-news-card:hover{text-decoration:underline}.card__excerpt.sc-ds-news-card{flex:1 1 auto;margin:0;font-size:var(--ds-font-size-sm);line-height:var(--ds-font-line-height-normal);color:var(--ds-color-text-muted)}.card__tags.sc-ds-news-card{position:relative;z-index:1;display:flex;flex-wrap:wrap;gap:var(--ds-space-1);padding:0;margin:0;list-style:none}.card__footer.sc-ds-news-card{display:flex;gap:var(--ds-space-3);align-items:center;justify-content:space-between;margin-top:var(--ds-space-5)}.card__footer.sc-ds-news-card:not(:has(*:not(:empty))){display:none}.card__actions.sc-ds-news-card{position:relative;z-index:1;display:flex;gap:var(--ds-space-1);align-items:center}.card__actions.sc-ds-news-card:empty{display:none}.card__cta.sc-ds-news-card{display:inline-flex;gap:var(--ds-space-2);align-items:center;font-size:var(--ds-font-size-sm);font-weight:var(--ds-font-weight-semibold);color:var(--ds-color-link)}.card__cta-icon.sc-ds-news-card{width:var(--ds-size-icon-sm);height:var(--ds-size-icon-sm)}@media (width >= 48rem){.card--horizontal.sc-ds-news-card{flex-direction:row;border-top:var(--ds-size-border-width) solid var(--ds-color-border);border-left:var(--ds-space-1) solid var(--ds-color-accent)}.card--horizontal.sc-ds-news-card .card__media.sc-ds-news-card{flex:0 0 40%;aspect-ratio:4 / 3}.card--horizontal.sc-ds-news-card .card__body.sc-ds-news-card{min-width:0}}@media (prefers-reduced-motion: reduce){.card.sc-ds-news-card{transition:none}.card--linked.sc-ds-news-card:hover{transform:none}}', nn = g(class extends m {
  constructor(e) {
    super(), e !== !1 && this.__registerHost();
  }
  headline = "";
  href;
  excerpt;
  category;
  date;
  image;
  imageAlt = "";
  headingLevel = "3";
  ctaLabel = "Continue lendo";
  external = !1;
  orientation = "vertical";
  tags = "[]";
  render() {
    const t = `h${["2", "3", "4"].includes(this.headingLevel) ? this.headingLevel : "3"}`, r = this.date === void 0 ? null : ua(this.date) ?? this.date, i = !!this.category || r !== null, o = this.href !== void 0 && this.href !== "", n = this.orientation === "horizontal", d = rn(this.tags);
    return a(p, { key: "86a57e47ac0b77898a793793bf0306eb07ea7a36" }, a("article", { key: "8329c917a28564cd8f9f8b3479ec71b1cefc4c57", class: { card: !0, "card--linked": o, "card--horizontal": n } }, this.image !== void 0 && this.image !== "" && a("div", { key: "68b56744a9803dbaeedbea4dd065f7591fcd2eaf", class: "card__media" }, a("img", { key: "5d880b424b1d031edf392c1b6ecd05a5ce8b6a69", src: this.image, alt: this.imageAlt, loading: "lazy", decoding: "async" })), a("div", { key: "7c544f34b63f861eb2d664f469819f29ae43d2da", class: "card__body" }, i && a("p", { key: "ae67fa1805a4a1b1ac59d7c719693ed9b2065ac6", class: "card__meta" }, this.category && a("span", { key: "1df09fbba50820a4dc1bb2b35cd2c901c09d3c83", class: "card__category" }, this.category), r !== null && a("time", { key: "c3ce5d73b94da49a41b42c4e006bae08c45bc26a", class: "card__date", dateTime: this.date }, r)), a(t, { key: "4134d19108d148f5c44dd1c76e540a1cbedb0740", class: "card__title" }, o ? a("a", { class: "card__link", href: this.href, target: this.external ? "_blank" : void 0, rel: this.external ? "noopener noreferrer" : void 0 }, this.headline) : this.headline), this.excerpt && a("p", { key: "0e30c75cd8c2ed0ce6caf51e4ce47087bddd1caf", class: "card__excerpt" }, this.excerpt), a("slot", { key: "85199ae1e4d8cd2dbf2ef26826fc274a1735a152" }), d.length > 0 && a("ul", { key: "38ccd3a4f61af7e1ab0f95f89509ef021459404c", class: "card__tags", "aria-label": "Etiquetas" }, d.map(((l) => a("li", null, a("ds-badge", { tone: l.tone, size: "sm", icon: l.icon }, l.label))))), a("div", { key: "5295629447ee5c317c1d4513f4f9699ae959704a", class: "card__footer" }, o && this.ctaLabel !== "" && a("span", { key: "88b0f1c7f3ba97617c126e3519087881b716a61b", class: "card__cta", "aria-hidden": "true" }, this.ctaLabel, a(f, { key: "7133e94078609037e0a073407413429ab07fe2e8", name: "external-link-solid", class: "card__cta-icon" })), a("div", { key: "c0da7d64f049ca040d48e7ab3d5f920a0dfcad4e", class: "card__actions" }, a("slot", { key: "ae9e169bd8163808d0693771776eeaa4196a080a", name: "actions" }))))));
  }
  static get style() {
    return on();
  }
}, [774, "ds-news-card", { headline: [1], href: [1], excerpt: [1], category: [1], date: [1], image: [1], imageAlt: [1, "image-alt"], headingLevel: [1, "heading-level"], ctaLabel: [1, "cta-label"], external: [4], orientation: [1], tags: [1] }]);
function dn() {
  if (typeof customElements > "u")
    return;
  ["ds-news-card", "ds-badge"].forEach(((e) => {
    switch (e) {
      case "ds-news-card":
        customElements.get(e) || customElements.define(e, nn);
        break;
      case "ds-badge":
        customElements.get(e) || ce();
        break;
    }
  }));
}
const cn = dn, ln = () => ".sc-ds-page-header-h{display:block;font-family:var(--ds-font-family-sans)}.page-header.sc-ds-page-header{display:flex;flex-direction:column;gap:var(--ds-space-4);padding:var(--ds-space-5) 0;color:var(--ds-color-text-default)}.page-header--muted.sc-ds-page-header{padding:var(--ds-space-6) var(--ds-space-5);background:var(--ds-color-surface-muted);border-radius:var(--ds-radius-sm)}.page-header__breadcrumb.sc-ds-page-header:empty{display:none}.page-header__main.sc-ds-page-header{display:flex;flex-wrap:wrap;gap:var(--ds-space-4);align-items:flex-start;justify-content:space-between}.page-header__text.sc-ds-page-header{display:flex;flex:1 1 30rem;flex-direction:column;gap:var(--ds-space-3);min-width:0}.page-header__eyebrow.sc-ds-page-header{margin:0;font-size:var(--ds-font-size-xs);font-weight:var(--ds-font-weight-bold);color:var(--ds-color-accent);text-transform:uppercase;letter-spacing:var(--ds-font-letter-spacing-caps)}.page-header__title.sc-ds-page-header{display:flex;max-width:50rem;gap:var(--ds-space-4);align-items:center;margin:0;font-family:var(--ds-font-family-heading);font-size:var(--ds-font-size-4xl);font-weight:var(--ds-font-weight-black);line-height:var(--ds-font-line-height-tight);overflow-wrap:anywhere}.page-header--md.sc-ds-page-header .page-header__title.sc-ds-page-header{font-size:var(--ds-font-size-24);line-height:var(--ds-font-line-height-32)}@media (width < 48rem){.page-header__title.sc-ds-page-header{font-size:var(--ds-font-size-3xl)}.page-header__icon.sc-ds-page-header{width:1em;height:1em}}.page-header__icon.sc-ds-page-header{flex-shrink:0;width:var(--ds-text-heading-1-size);height:var(--ds-text-heading-1-size);color:inherit}.page-header__description.sc-ds-page-header{max-width:43.5rem;margin:0;font-size:var(--ds-font-size-md);line-height:var(--ds-font-line-height-normal);color:var(--ds-color-text-muted)}.page-header__tags.sc-ds-page-header{display:flex;flex-wrap:wrap;gap:var(--ds-space-2);align-items:center;font-size:var(--ds-font-size-sm);color:var(--ds-color-text-muted)}.page-header__tags.sc-ds-page-header:empty,.page-header__actions.sc-ds-page-header:empty{display:none}.page-header__actions.sc-ds-page-header{display:flex;gap:var(--ds-space-2);align-items:center}", un = g(class extends m {
  constructor(e) {
    super(), e !== !1 && this.__registerHost();
  }
  heading = "";
  headingLevel = "1";
  eyebrow;
  description;
  muted = !1;
  icon;
  size = "lg";
  render() {
    const e = this.headingLevel === "2" ? "h2" : "h1";
    return a(p, { key: "de29f0ea93cd215d794948ccd5537db03f387008" }, a("div", { key: "07172ffe84ba36bdd2702cb327e65389f4f09e07", class: { "page-header": !0, "page-header--muted": this.muted, "page-header--md": this.size === "md" } }, a("div", { key: "8c2ab1b459b7c9921a3a77ce894d6f84f380eeba", class: "page-header__breadcrumb" }, a("slot", { key: "2c176a1ee0317de60386f3339a06f03a4a6211b5", name: "breadcrumb" })), a("div", { key: "bb1c60ae2235ea69209070d57f1e5ab2d26ee5c1", class: "page-header__main" }, a("div", { key: "860fc3efd068a4754a04b33837e40969f8c4467a", class: "page-header__text" }, this.eyebrow && a("p", { key: "9918cc721ccf4e0113fa1b624e04ec095281fbc8", class: "page-header__eyebrow" }, this.eyebrow), a(e, { key: "64abc09b3ca3790be61bba9104974d40d36116c2", class: "page-header__title" }, a(f, { key: "e7f016f9481795a0fe984ad3d17b3145a51b60de", name: this.icon, class: "page-header__icon" }), this.heading), this.description && a("p", { key: "5b5b179f5b09bba3877d8224ffb8d160945cba29", class: "page-header__description" }, this.description), a("div", { key: "3203d29069e52cc24192540c47b52326acab2478", class: "page-header__tags" }, a("slot", { key: "ed2e479e67fd3c1a1b25f21ccc2a78020320487d", name: "tags" }))), a("div", { key: "8af41f5d970c8c800bfbf2f7d9358f6afd5911c0", class: "page-header__actions" }, a("slot", { key: "e26caa8a69ce2dad1b8580356ec1df8ea6560a76", name: "actions" })))));
  }
  static get style() {
    return ln();
  }
}, [774, "ds-page-header", { heading: [1], headingLevel: [1, "heading-level"], eyebrow: [1], description: [1], muted: [4], icon: [1], size: [1] }]);
function fn() {
  if (typeof customElements > "u")
    return;
  ["ds-page-header"].forEach(((e) => {
    e === "ds-page-header" && (customElements.get(e) || customElements.define(e, un));
  }));
}
const hn = fn;
function Ns(s, e) {
  return !Number.isFinite(e) || e < 1 || !Number.isFinite(s) || s < 1 ? 1 : Math.min(Math.floor(s), Math.floor(e));
}
function lt(s, e, t = 1) {
  if (!Number.isFinite(e) || e < 1) return [];
  const r = Math.floor(e), i = Ns(s, r), o = Math.max(0, Math.floor(t));
  if (r <= 2 * o + 5) return Array.from({ length: r }, ((c, u) => u + 1));
  const n = Math.max(2, i - o), d = Math.min(r - 1, i + o), l = [1];
  n > 2 && l.push("ellipsis");
  for (let c = n; c <= d; c += 1) l.push(c);
  return d < r - 1 && l.push("ellipsis"), l.push(r), l;
}
function ys(s, e, t) {
  if (!Number.isFinite(e) || e < 1) return [];
  const r = Math.floor(e), i = Ns(s, r), o = Math.max(1, Math.floor(t)), n = Math.max(1, Math.min(i, r - o + 1)), d = Math.min(r, n + o - 1), l = [];
  n > 1 && l.push(1), n === 3 ? l.push(2) : n > 3 && l.push("ellipsis");
  for (let c = n; c <= d; c += 1)
    l.push(c);
  return d === r - 2 ? l.push(r - 1) : d < r - 2 && l.push("ellipsis"), d < r && l.push(r), l;
}
function bn(s, e, t = 1, r = t) {
  return fa(lt(s, e, t), lt(s, e, Math.min(r, t)));
}
function pn(s, e, t, r = t) {
  return fa(ys(s, e, t), mn(s, e, Math.min(r, t)));
}
function mn(s, e, t) {
  const r = Math.max(1, Math.floor(t)) + 2;
  for (let i = Math.floor(t); i > 1; i -= 1) {
    const o = ys(s, e, i);
    if (o.length <= r) return o;
  }
  return ys(s, e, 1);
}
function fa(s, e) {
  const t = new Set(e.filter(((n) => n !== "ellipsis"))), r = [];
  let i = [];
  const o = () => {
    if (i.length === 0) return;
    const n = i.indexOf("ellipsis");
    i.forEach(((d, l) => r.push({ item: d, visibility: l === n ? "all" : "wide" }))), n === -1 && r.push({ item: "ellipsis", visibility: "compact" }), i = [];
  };
  for (const n of s)
    n !== "ellipsis" && t.has(n) ? (o(), r.push({ item: n, visibility: "all" })) : i.push(n);
  return o(), r;
}
function gn(s, e) {
  return s.replaceAll("{page}", String(e));
}
const vn = () => ".sc-ds-pagination-h{display:block;font-family:var(--ds-font-family-sans)}.pagination__list.sc-ds-pagination{display:flex;flex-wrap:wrap;gap:var(--ds-space-1);align-items:center;justify-content:center;padding:0;margin:0;list-style:none}.pagination__link.sc-ds-pagination{display:inline-flex;box-sizing:border-box;align-items:center;justify-content:center;min-width:var(--ds-size-control-md);min-height:var(--ds-size-control-md);padding:0 var(--ds-space-2);font:inherit;font-size:var(--ds-font-size-sm);font-weight:var(--ds-font-weight-semibold);color:var(--ds-color-link);text-decoration:none;cursor:pointer;background:transparent;border:var(--ds-size-border-width) solid transparent;border-radius:var(--ds-radius-xsm);transition:background-color var(--ds-motion-duration-fast) var(--ds-motion-easing-standard),     color var(--ds-motion-duration-fast) var(--ds-motion-easing-standard),     border-color var(--ds-motion-duration-fast) var(--ds-motion-easing-standard)}.pagination__link.sc-ds-pagination:hover{background:var(--ds-color-action-soft)}.pagination__link--current.sc-ds-pagination{color:var(--ds-color-link);background:var(--ds-color-action-soft);border-color:var(--ds-color-action-soft)}.pagination__link--current.sc-ds-pagination:hover{border-color:var(--ds-color-border-accent)}.pagination__link--disabled.sc-ds-pagination{color:var(--ds-color-text-muted);cursor:default;opacity:var(--ds-opacity-50)}.pagination__link--disabled.sc-ds-pagination:hover{background:transparent}.pagination__link.sc-ds-pagination:focus-visible{outline:var(--ds-size-focus-ring-width) solid var(--ds-color-focus);outline-offset:2px}.pagination__icon.sc-ds-pagination{width:var(--ds-size-icon-md);height:var(--ds-size-icon-md)}.pagination__ellipsis.sc-ds-pagination{display:inline-flex;align-items:center;justify-content:center;min-width:var(--ds-size-control-md);color:var(--ds-color-text-muted)}.pagination__item--compact.sc-ds-pagination{display:none}@media (width < 48rem){.pagination__item--wide.sc-ds-pagination{display:none}.pagination__item--compact.sc-ds-pagination{display:list-item}.sc-ds-pagination-h{width:100%}.pagination__list.sc-ds-pagination{gap:0;justify-content:space-between}.pagination__link.sc-ds-pagination{min-width:calc(var(--ds-space-5) + var(--ds-space-1));min-height:calc(var(--ds-space-5) + var(--ds-space-1));padding:0 var(--ds-space-1)}.pagination__link.sc-ds-pagination:has(.pagination__icon){padding:0}.pagination__ellipsis.sc-ds-pagination{min-width:var(--ds-space-3)}}@media (prefers-reduced-motion: reduce){.pagination__link.sc-ds-pagination{transition:none}}", _n = g(class extends m {
  constructor(e) {
    super(), e !== !1 && this.__registerHost(), this.dsPageChange = y(this, "dsPageChange");
  }
  page = 1;
  totalPages = 1;
  hrefTemplate;
  siblings = 1;
  edges = !1;
  compactSiblings;
  pageWindow;
  compactPageWindow;
  compactEdges;
  label = "Paginação";
  prevLabel = "Página anterior";
  nextLabel = "Próxima página";
  firstLabel = "Primeira página";
  lastLabel = "Última página";
  dsPageChange;
  select(e) {
    return () => this.dsPageChange.emit({ page: e });
  }
  item(e, t, r, i) {
    const o = e === t;
    return this.hrefTemplate !== void 0 && this.hrefTemplate !== "" ? a("a", { class: { pagination__link: !0, "pagination__link--current": o }, href: gn(this.hrefTemplate, e), "aria-current": o ? "page" : void 0, "aria-label": i }, r) : a("button", { class: { pagination__link: !0, "pagination__link--current": o }, type: "button", "aria-current": o ? "page" : void 0, "aria-label": i, onClick: this.select(e) }, r);
  }
  arrow(e, t, r, i, o) {
    const n = a(f, { name: o, class: "pagination__icon" });
    return r ? a("span", { class: "pagination__link pagination__link--disabled", "aria-hidden": "true" }, n) : this.item(e, t, n, i);
  }
  items(e, t) {
    if (this.pageWindow !== void 0) {
      const o = Number(this.pageWindow), n = this.compactPageWindow === void 0 ? o : Number(this.compactPageWindow);
      return pn(e, t, o, n);
    }
    const r = Number(this.siblings), i = this.compactSiblings === void 0 ? r : Number(this.compactSiblings);
    return bn(e, t, r, i);
  }
  edgesVisibility() {
    const e = this.compactEdges ?? this.edges;
    if (this.edges && e) return "all";
    if (this.edges) return "wide";
    if (e) return "compact";
  }
  render() {
    const e = Math.floor(Number(this.totalPages));
    if (!Number.isFinite(e) || e < 2) return a(p, null);
    const t = Ns(Number(this.page), e), r = this.items(t, e), i = this.edgesVisibility(), o = (n) => ({ "pagination__item--wide": n === "wide", "pagination__item--compact": n === "compact" });
    return a(p, null, a("nav", { class: "pagination", "aria-label": this.label }, a("ul", { class: "pagination__list" }, i !== void 0 && a("li", { class: o(i) }, this.arrow(1, t, t === 1, this.firstLabel, "chevrons-left")), a("li", null, this.arrow(t - 1, t, t === 1, this.prevLabel, "chevron-left")), r.map((({ item: n, visibility: d }) => n === "ellipsis" ? a("li", { class: o(d) }, a("span", { class: "pagination__ellipsis", "aria-hidden": "true" }, "…")) : a("li", { class: o(d) }, this.item(n, t, n, `Página ${n}`)))), a("li", null, this.arrow(t + 1, t, t === e, this.nextLabel, "chevron-right")), i !== void 0 && a("li", { class: o(i) }, this.arrow(e, t, t === e, this.lastLabel, "chevrons-right")))));
  }
  static get style() {
    return vn();
  }
}, [514, "ds-pagination", { page: [2], totalPages: [2, "total-pages"], hrefTemplate: [1, "href-template"], siblings: [2], edges: [4], compactSiblings: [2, "compact-siblings"], pageWindow: [2, "page-window"], compactPageWindow: [2, "compact-page-window"], compactEdges: [4, "compact-edges"], label: [1], prevLabel: [1, "prev-label"], nextLabel: [1, "next-label"], firstLabel: [1, "first-label"], lastLabel: [1, "last-label"] }]);
function yn() {
  if (typeof customElements > "u")
    return;
  ["ds-pagination"].forEach(((e) => {
    e === "ds-pagination" && (customElements.get(e) || customElements.define(e, _n));
  }));
}
const kn = yn, xn = ["info", "warning", "error", "success"], wn = ["md", "lg"], zn = ["text", "email", "tel", "number", "password", "url", "date", "time", "search"], Cn = { info: "info-solid", warning: "alert-triangle-solid", error: "alert-circle-solid", success: "check-circle-solid" };
function Is(s) {
  return xn.includes(s ?? "") ? s : void 0;
}
function $n(s) {
  return zn.includes(s ?? "") ? s : "text";
}
function ha(s) {
  return s === void 0 ? void 0 : Cn[s];
}
function ba(s) {
  const e = wn.includes(s.size ?? "") ? s.size : "md", t = s.labelPosition === "inline" ? "inline" : "top", r = ["field", `field--${e}`, `field--${t}`], i = Is(s.status);
  return i !== void 0 && r.push(`field--${i}`), s.disabled === !0 && r.push("field--disabled"), s.readonly === !0 && r.push("field--readonly"), s.hasPrefix === !0 && r.push("field--with-prefix"), s.hasSuffix === !0 && r.push("field--with-suffix"), s.hasAction === !0 && r.push("field--with-action"), s.multiline === !0 && r.push("field--multiline"), s.resizeNone === !0 && r.push("field--resize-none"), r.join(" ");
}
function pa(s, e) {
  const t = `${s}-help`, r = `${s}-counter`, i = [];
  return e.help && i.push(t), e.counter && i.push(r), { helpId: t, counterId: r, describedBy: i.length === 0 ? void 0 : i.join(" ") };
}
function ma(s, e, t) {
  if (e !== void 0 && e.trim() !== "") return e.trim();
  const r = (t ?? "").trim();
  return r === "" ? s : `${s}-${r}`;
}
function Ln(s, e) {
  return `${Math.max(0, s)}/${e}`;
}
function Mn(s, e) {
  return e !== void 0 && e > 0 && s >= e;
}
function Hn(s) {
  if (s === void 0 || s === "") return;
  const e = typeof s == "number" ? s : Number(s);
  return Number.isInteger(e) && e > 0 ? e : void 0;
}
function Qe(s, e) {
  const t = s.__childNodes ?? s.childNodes;
  for (const r of Array.from(t))
    if (r.nodeType === Node.ELEMENT_NODE && r.getAttribute("slot") === e)
      return !0;
  return !1;
}
const En = () => ".field.sc-ds-input{display:flex;flex-direction:column;gap:var(--ds-space-1);min-width:0;font-family:var(--ds-font-family-sans)}.field--inline.sc-ds-input{flex-direction:row;gap:var(--ds-space-3);align-items:flex-start}.field--inline.sc-ds-input .field__label.sc-ds-input{flex-shrink:0;min-height:var(--ds-size-control-md)}.field--inline.field--lg.sc-ds-input .field__label.sc-ds-input{min-height:var(--ds-size-control-lg)}.field--inline.sc-ds-input .field__body.sc-ds-input{flex:1 1 auto}@media (width < 48rem){.field--inline.sc-ds-input{flex-direction:column;gap:var(--ds-space-1);align-items:stretch}.field--inline.sc-ds-input .field__label.sc-ds-input{min-height:0}}.field__label.sc-ds-input{display:inline-flex;gap:var(--ds-space-1);align-items:center;font-size:var(--ds-font-size-md);font-weight:var(--ds-font-weight-semibold);line-height:var(--ds-font-line-height-24);color:var(--ds-color-text-default)}.field__label--hidden.sc-ds-input{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap;border:0}.field__required.sc-ds-input{color:var(--ds-color-status-danger-fg)}.field__body.sc-ds-input{display:flex;flex-direction:column;gap:var(--ds-space-1);min-width:0}.field__control.sc-ds-input{display:flex;align-items:stretch;min-width:0}.field__affix.sc-ds-input{display:inline-flex;flex-shrink:0;align-items:center;padding:0 var(--ds-space-3);font-size:var(--ds-font-size-md);color:var(--ds-color-text-muted);white-space:nowrap;background:var(--ds-color-surface-muted);border:var(--ds-size-border-width) solid var(--ds-color-border-strong)}.field__affix--prefix.sc-ds-input{border-right:0;border-radius:var(--ds-radius-sm) 0 0 var(--ds-radius-sm)}.field__affix--suffix.sc-ds-input{border-left:0;border-radius:0 var(--ds-radius-sm) var(--ds-radius-sm) 0}.field__box.sc-ds-input{position:relative;display:flex;flex:1 1 auto;gap:var(--ds-space-2);align-items:center;min-width:0;min-height:var(--ds-size-control-md);padding:0 var(--ds-space-3);background:var(--ds-color-surface);border:var(--ds-size-border-width) solid var(--ds-color-border-strong);border-radius:var(--ds-radius-sm);transition:border-color var(--ds-motion-duration-fast) var(--ds-motion-easing-standard)}.field--lg.sc-ds-input .field__box.sc-ds-input{min-height:var(--ds-size-control-lg)}.field--with-prefix.sc-ds-input .field__box.sc-ds-input{border-top-left-radius:0;border-bottom-left-radius:0}.field--with-suffix.sc-ds-input .field__box.sc-ds-input{border-top-right-radius:0;border-bottom-right-radius:0}.field__box.sc-ds-input:hover{border-color:var(--ds-color-accent)}.field__box.sc-ds-input:focus-within{border-color:var(--ds-color-accent);outline:var(--ds-size-focus-ring-width) solid var(--ds-color-focus);outline-offset:2px}.field__input.sc-ds-input,.field__textarea.sc-ds-input{flex:1 1 auto;min-width:0;padding:0;font:inherit;font-size:var(--ds-font-size-md);color:var(--ds-color-text-default);background:transparent;border:0;outline:none}.field__input.sc-ds-input{align-self:stretch}.field__input.sc-ds-input::placeholder,.field__textarea.sc-ds-input::placeholder{color:var(--ds-color-text-muted);opacity:var(--ds-opacity-100)}.field__input.sc-ds-input:disabled,.field__textarea.sc-ds-input:disabled{cursor:not-allowed}.field__icon.sc-ds-input{flex-shrink:0;width:var(--ds-size-icon-md);height:var(--ds-size-icon-md);color:var(--ds-color-text-muted);pointer-events:none}.field__icon--success.sc-ds-input{color:var(--ds-color-status-success-fg)}.field__action.sc-ds-input{display:inline-flex;flex-shrink:0;align-items:center;margin-right:calc(-1 * var(--ds-space-2))}.field--info.sc-ds-input .field__box.sc-ds-input{border-color:var(--ds-color-status-info-fg)}.field--warning.sc-ds-input .field__box.sc-ds-input{border-color:var(--ds-color-status-warning-fg)}.field--error.sc-ds-input .field__box.sc-ds-input{border-color:var(--ds-color-status-danger-fg)}.field--success.sc-ds-input .field__box.sc-ds-input{border-color:var(--ds-color-status-success-fg)}.field__help.sc-ds-input{display:flex;gap:var(--ds-space-1);align-items:flex-start;margin:0;font-size:var(--ds-font-size-sm);line-height:var(--ds-font-line-height-20);color:var(--ds-color-text-muted)}.field__help-icon.sc-ds-input{flex-shrink:0;width:var(--ds-size-icon-sm);height:var(--ds-size-icon-sm);margin-top:calc((var(--ds-font-line-height-20) - var(--ds-size-icon-sm)) / 2)}.field--info.sc-ds-input .field__help-icon.sc-ds-input{color:var(--ds-color-status-info-fg)}.field--warning.sc-ds-input .field__help-icon.sc-ds-input{color:var(--ds-color-status-warning-fg)}.field--error.sc-ds-input .field__help-icon.sc-ds-input{color:var(--ds-color-status-danger-fg)}.field--success.sc-ds-input .field__help-icon.sc-ds-input{color:var(--ds-color-status-success-fg)}.field--error.sc-ds-input .field__help.sc-ds-input{color:var(--ds-color-status-danger-fg)}.field--readonly.sc-ds-input .field__box.sc-ds-input{background:var(--ds-color-surface-muted)}.field--disabled.sc-ds-input .field__control.sc-ds-input{opacity:var(--ds-opacity-50)}.field--disabled.sc-ds-input .field__box.sc-ds-input,.field--disabled.sc-ds-input .field__box.sc-ds-input:hover{border-color:var(--ds-color-border-strong);cursor:not-allowed}@media (prefers-reduced-motion: reduce){.field__box.sc-ds-input{transition:none}}@media (forced-colors: active){.field--disabled.sc-ds-input .field__control.sc-ds-input{opacity:var(--ds-opacity-100)}.field__input.sc-ds-input:disabled,.field__textarea.sc-ds-input:disabled,.field--disabled.sc-ds-input .field__affix.sc-ds-input{color:GrayText}.field--disabled.sc-ds-input .field__box.sc-ds-input{border-color:GrayText}}", Vn = () => '.sc-ds-input-h{display:block;min-width:0}.field__input[type="search"].sc-ds-input::-webkit-search-decoration,.field__input[type="search"].sc-ds-input::-webkit-search-cancel-button{appearance:none}', Sn = g(class extends m {
  constructor(e) {
    super(), e !== !1 && this.__registerHost(), this.dsInput = y(this, "dsInput"), this.dsChange = y(this, "dsChange");
  }
  get host() {
    return this;
  }
  name = "";
  value = "";
  type = "text";
  label = "";
  labelPosition = "top";
  hideLabel = !1;
  placeholder;
  required = !1;
  disabled = !1;
  readonly = !1;
  size = "lg";
  icon;
  iconEnd;
  help;
  status;
  inputId;
  autocomplete;
  maxlength;
  pattern;
  inputmode;
  min;
  max;
  step;
  dsInput;
  dsChange;
  hasPrefix = !1;
  hasSuffix = !1;
  hasAction = !1;
  componentWillLoad() {
    this.hasPrefix = Qe(this.host, "prefix"), this.hasSuffix = Qe(this.host, "suffix"), this.hasAction = Qe(this.host, "action");
  }
  onInput = (e) => {
    this.value = e.target.value, this.dsInput.emit({ value: this.value });
  };
  onChange = (e) => {
    this.value = e.target.value, this.dsChange.emit({ value: this.value });
  };
  render() {
    const e = ma("ds-input", this.inputId, this.name), t = Is(this.status), r = this.help !== void 0 && this.help.trim() !== "", i = pa(e, { help: r, counter: !1 }), o = this.icon !== void 0 && N(this.icon) ? this.icon : void 0, n = this.iconEnd !== void 0 && N(this.iconEnd) ? this.iconEnd : void 0, d = ha(t);
    return a(p, { key: "94dc06d1fcd61431b6b050ca2a31c7390d1dd053" }, a("div", { key: "d71fbc93f33e3f22924fb7cbb0807103494b7468", class: ba({ size: this.size, status: t, labelPosition: this.labelPosition, disabled: this.disabled, readonly: this.readonly, hasPrefix: this.hasPrefix, hasSuffix: this.hasSuffix, hasAction: this.hasAction }) }, a("label", { key: "ae8462c68687d3a7303f5844647393bd565adb88", class: { field__label: !0, "field__label--hidden": this.hideLabel }, htmlFor: e }, this.label, this.required && a("span", { key: "309ddfd6c671cf2f85478636d1c0a975804210ce", class: "field__required", "aria-hidden": "true" }, "*")), a("div", { key: "d5fa6b102fa6dcafe7d955bbf863976bdf6cebf4", class: "field__body" }, a("div", { key: "a0458ab2fe2f051fbc435445a9fb946a4518a8d5", class: "field__control" }, this.hasPrefix && a("span", { key: "117da4d9cc707f185555555243cbfe26c38b786b", class: "field__affix field__affix--prefix" }, a("slot", { key: "08d8d28358abab36c286f3f53fc1b8006a220a9f", name: "prefix" })), a("span", { key: "e4b5da2b4e09b367705060b9cfe0893c79bfe09a", class: "field__box" }, o !== void 0 && a(f, { key: "e82cd7fb24b2523ef89b5c71990d359907dc02eb", name: o, class: "field__icon" }), a("input", { key: "104ef2771212cc086e37bed2109247c1b87494d0", class: "field__input", id: e, type: $n(this.type), name: this.name, value: this.value, placeholder: this.placeholder, required: this.required, "aria-required": this.required ? "true" : void 0, disabled: this.disabled, readonly: this.readonly, autocomplete: this.autocomplete, maxlength: this.maxlength, pattern: this.pattern, inputmode: this.inputmode, min: this.min, max: this.max, step: this.step, "aria-invalid": t === "error" ? "true" : void 0, "aria-describedby": i.describedBy, onInput: this.onInput, onChange: this.onChange }), t === "success" && a(f, { key: "48d000cf4aa1d666b629baa975e3cd78fdb9f9f1", name: "check-circle-solid", class: "field__icon field__icon--success" }), n !== void 0 && a(f, { key: "827e386041c690c54cbf8ce101df6723fc734812", name: n, class: "field__icon" }), this.hasAction && a("span", { key: "2a93217692376fbb5eecc3c58de2e24bb271a843", class: "field__action" }, a("slot", { key: "4673e33c80a7a3f12dfc755c3f7a9f80bb222315", name: "action" }))), this.hasSuffix && a("span", { key: "7282f429f8fc1d9c816396d3ac36e61df82ca817", class: "field__affix field__affix--suffix" }, a("slot", { key: "df77f6027aaa5277e4bcfabcc5db52834484f1ec", name: "suffix" }))), r && a("p", { key: "141e8a0ed9ae9ba1313a7125d50ab6970758f296", class: "field__help", id: i.helpId }, d !== void 0 && a(f, { key: "1e801af8d861610aece78afeaeab95e556ad8a8f", name: d, class: "field__help-icon" }), a("span", { key: "18b1adaf4cdc19f18a3d03700de86fda51911755" }, this.help)))));
  }
  static get style() {
    return En() + Vn();
  }
}, [774, "ds-input", { name: [1], value: [1025], type: [1], label: [1], labelPosition: [1, "label-position"], hideLabel: [4, "hide-label"], placeholder: [1], required: [4], disabled: [4], readonly: [4], size: [1], icon: [1], iconEnd: [1, "icon-end"], help: [1], status: [1], inputId: [1, "input-id"], autocomplete: [1], maxlength: [2], pattern: [1], inputmode: [1], min: [1], max: [1], step: [1] }]);
function Tn() {
  if (typeof customElements > "u")
    return;
  ["ds-input"].forEach(((e) => {
    e === "ds-input" && (customElements.get(e) || customElements.define(e, Sn));
  }));
}
const Nn = Tn, In = () => ".field.sc-ds-textarea{display:flex;flex-direction:column;gap:var(--ds-space-1);min-width:0;font-family:var(--ds-font-family-sans)}.field--inline.sc-ds-textarea{flex-direction:row;gap:var(--ds-space-3);align-items:flex-start}.field--inline.sc-ds-textarea .field__label.sc-ds-textarea{flex-shrink:0;min-height:var(--ds-size-control-md)}.field--inline.field--lg.sc-ds-textarea .field__label.sc-ds-textarea{min-height:var(--ds-size-control-lg)}.field--inline.sc-ds-textarea .field__body.sc-ds-textarea{flex:1 1 auto}@media (width < 48rem){.field--inline.sc-ds-textarea{flex-direction:column;gap:var(--ds-space-1);align-items:stretch}.field--inline.sc-ds-textarea .field__label.sc-ds-textarea{min-height:0}}.field__label.sc-ds-textarea{display:inline-flex;gap:var(--ds-space-1);align-items:center;font-size:var(--ds-font-size-md);font-weight:var(--ds-font-weight-semibold);line-height:var(--ds-font-line-height-24);color:var(--ds-color-text-default)}.field__label--hidden.sc-ds-textarea{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap;border:0}.field__required.sc-ds-textarea{color:var(--ds-color-status-danger-fg)}.field__body.sc-ds-textarea{display:flex;flex-direction:column;gap:var(--ds-space-1);min-width:0}.field__control.sc-ds-textarea{display:flex;align-items:stretch;min-width:0}.field__affix.sc-ds-textarea{display:inline-flex;flex-shrink:0;align-items:center;padding:0 var(--ds-space-3);font-size:var(--ds-font-size-md);color:var(--ds-color-text-muted);white-space:nowrap;background:var(--ds-color-surface-muted);border:var(--ds-size-border-width) solid var(--ds-color-border-strong)}.field__affix--prefix.sc-ds-textarea{border-right:0;border-radius:var(--ds-radius-sm) 0 0 var(--ds-radius-sm)}.field__affix--suffix.sc-ds-textarea{border-left:0;border-radius:0 var(--ds-radius-sm) var(--ds-radius-sm) 0}.field__box.sc-ds-textarea{position:relative;display:flex;flex:1 1 auto;gap:var(--ds-space-2);align-items:center;min-width:0;min-height:var(--ds-size-control-md);padding:0 var(--ds-space-3);background:var(--ds-color-surface);border:var(--ds-size-border-width) solid var(--ds-color-border-strong);border-radius:var(--ds-radius-sm);transition:border-color var(--ds-motion-duration-fast) var(--ds-motion-easing-standard)}.field--lg.sc-ds-textarea .field__box.sc-ds-textarea{min-height:var(--ds-size-control-lg)}.field--with-prefix.sc-ds-textarea .field__box.sc-ds-textarea{border-top-left-radius:0;border-bottom-left-radius:0}.field--with-suffix.sc-ds-textarea .field__box.sc-ds-textarea{border-top-right-radius:0;border-bottom-right-radius:0}.field__box.sc-ds-textarea:hover{border-color:var(--ds-color-accent)}.field__box.sc-ds-textarea:focus-within{border-color:var(--ds-color-accent);outline:var(--ds-size-focus-ring-width) solid var(--ds-color-focus);outline-offset:2px}.field__input.sc-ds-textarea,.field__textarea.sc-ds-textarea{flex:1 1 auto;min-width:0;padding:0;font:inherit;font-size:var(--ds-font-size-md);color:var(--ds-color-text-default);background:transparent;border:0;outline:none}.field__input.sc-ds-textarea{align-self:stretch}.field__input.sc-ds-textarea::placeholder,.field__textarea.sc-ds-textarea::placeholder{color:var(--ds-color-text-muted);opacity:var(--ds-opacity-100)}.field__input.sc-ds-textarea:disabled,.field__textarea.sc-ds-textarea:disabled{cursor:not-allowed}.field__icon.sc-ds-textarea{flex-shrink:0;width:var(--ds-size-icon-md);height:var(--ds-size-icon-md);color:var(--ds-color-text-muted);pointer-events:none}.field__icon--success.sc-ds-textarea{color:var(--ds-color-status-success-fg)}.field__action.sc-ds-textarea{display:inline-flex;flex-shrink:0;align-items:center;margin-right:calc(-1 * var(--ds-space-2))}.field--info.sc-ds-textarea .field__box.sc-ds-textarea{border-color:var(--ds-color-status-info-fg)}.field--warning.sc-ds-textarea .field__box.sc-ds-textarea{border-color:var(--ds-color-status-warning-fg)}.field--error.sc-ds-textarea .field__box.sc-ds-textarea{border-color:var(--ds-color-status-danger-fg)}.field--success.sc-ds-textarea .field__box.sc-ds-textarea{border-color:var(--ds-color-status-success-fg)}.field__help.sc-ds-textarea{display:flex;gap:var(--ds-space-1);align-items:flex-start;margin:0;font-size:var(--ds-font-size-sm);line-height:var(--ds-font-line-height-20);color:var(--ds-color-text-muted)}.field__help-icon.sc-ds-textarea{flex-shrink:0;width:var(--ds-size-icon-sm);height:var(--ds-size-icon-sm);margin-top:calc((var(--ds-font-line-height-20) - var(--ds-size-icon-sm)) / 2)}.field--info.sc-ds-textarea .field__help-icon.sc-ds-textarea{color:var(--ds-color-status-info-fg)}.field--warning.sc-ds-textarea .field__help-icon.sc-ds-textarea{color:var(--ds-color-status-warning-fg)}.field--error.sc-ds-textarea .field__help-icon.sc-ds-textarea{color:var(--ds-color-status-danger-fg)}.field--success.sc-ds-textarea .field__help-icon.sc-ds-textarea{color:var(--ds-color-status-success-fg)}.field--error.sc-ds-textarea .field__help.sc-ds-textarea{color:var(--ds-color-status-danger-fg)}.field--readonly.sc-ds-textarea .field__box.sc-ds-textarea{background:var(--ds-color-surface-muted)}.field--disabled.sc-ds-textarea .field__control.sc-ds-textarea{opacity:var(--ds-opacity-50)}.field--disabled.sc-ds-textarea .field__box.sc-ds-textarea,.field--disabled.sc-ds-textarea .field__box.sc-ds-textarea:hover{border-color:var(--ds-color-border-strong);cursor:not-allowed}@media (prefers-reduced-motion: reduce){.field__box.sc-ds-textarea{transition:none}}@media (forced-colors: active){.field--disabled.sc-ds-textarea .field__control.sc-ds-textarea{opacity:var(--ds-opacity-100)}.field__input.sc-ds-textarea:disabled,.field__textarea.sc-ds-textarea:disabled,.field--disabled.sc-ds-textarea .field__affix.sc-ds-textarea{color:GrayText}.field--disabled.sc-ds-textarea .field__box.sc-ds-textarea{border-color:GrayText}}", An = () => ".sc-ds-textarea-h{display:block;min-width:0}.field--multiline.sc-ds-textarea .field__box.sc-ds-textarea{align-items:stretch;padding:0}.field__textarea.sc-ds-textarea{display:block;width:100%;padding:var(--ds-space-2) var(--ds-space-3);line-height:var(--ds-font-line-height-24);resize:vertical}.field--resize-none.sc-ds-textarea .field__textarea.sc-ds-textarea{resize:none}.field__meta.sc-ds-textarea{display:flex;gap:var(--ds-space-3);align-items:flex-start;justify-content:space-between}.field__counter.sc-ds-textarea{flex-shrink:0;margin-left:auto;font-size:var(--ds-font-size-sm);font-variant-numeric:tabular-nums;line-height:var(--ds-font-line-height-20);color:var(--ds-color-text-muted)}.field__counter--limit.sc-ds-textarea{font-weight:var(--ds-font-weight-semibold);color:var(--ds-color-status-danger-fg)}.field__live.sc-ds-textarea{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap;border:0}";
function Dn(s) {
  return { textContent: s };
}
const jn = g(class extends m {
  constructor(e) {
    super(), e !== !1 && this.__registerHost(), this.dsInput = y(this, "dsInput"), this.dsChange = y(this, "dsChange");
  }
  name = "";
  value = "";
  label = "";
  hideLabel = !1;
  placeholder;
  rows = 3;
  required = !1;
  disabled = !1;
  readonly = !1;
  maxlength;
  help;
  status;
  inputId;
  resize = "vertical";
  dsInput;
  dsChange;
  initialValue = "";
  componentWillLoad() {
    this.initialValue = this.value;
  }
  onInput = (e) => {
    this.value = e.target.value, this.dsInput.emit({ value: this.value });
  };
  onChange = (e) => {
    this.value = e.target.value, this.dsChange.emit({ value: this.value });
  };
  render() {
    const e = ma("ds-textarea", this.inputId, this.name), t = Is(this.status), r = this.help !== void 0 && this.help.trim() !== "", i = Hn(this.maxlength), o = i !== void 0, n = Mn(this.value.length, i), d = pa(e, { help: r, counter: o }), l = ha(t);
    return a(p, { key: "50c6fc924fca3629f4978d98724e04d1bcff6616" }, a("div", { key: "d49a163d21cb916b2c4c3c95950bfd319143ef35", class: ba({ status: t, disabled: this.disabled, readonly: this.readonly, multiline: !0, resizeNone: this.resize === "none" }) }, a("label", { key: "6a9c54de5ff22ebcdc3dfba9030a55ca6ae45816", class: { field__label: !0, "field__label--hidden": this.hideLabel }, htmlFor: e }, this.label, this.required && a("span", { key: "ef6c57ca2b4902f7a08fd250a67d46d942ec7d21", class: "field__required", "aria-hidden": "true" }, "*")), a("div", { key: "dcb9aef73dcb7a5b4323ceafddc93a6c17296a31", class: "field__body" }, a("span", { key: "095bc07dde97c6e89228a21a41ed76aaf2aa0f1c", class: "field__box" }, a("textarea", { key: "396d3181223fd80b79deb91c924d5ccedc609f9f", class: "field__textarea", id: e, name: this.name, rows: this.rows, value: this.value, ...Dn(this.initialValue), placeholder: this.placeholder, required: this.required, "aria-required": this.required ? "true" : void 0, disabled: this.disabled, readonly: this.readonly, maxlength: i, "aria-invalid": t === "error" ? "true" : void 0, "aria-describedby": d.describedBy, onInput: this.onInput, onChange: this.onChange })), (r || o) && a("div", { key: "ebd98543a0564675ffbc64df56c3892077b093bc", class: "field__meta" }, r && a("p", { key: "026e9853d1abfc46a9329f1727fc658e786df301", class: "field__help", id: d.helpId }, l !== void 0 && a(f, { key: "31d5d5d9a4174fa29e212d55421825401ed88170", name: l, class: "field__help-icon" }), a("span", { key: "f3bd694de2c1badff68f27f87f1b8b5b097de240" }, this.help)), o && a("span", { key: "7ee12c991a38ab1b64be65e5bf027a635dc402b4", class: { field__counter: !0, "field__counter--limit": n }, id: d.counterId }, Ln(this.value.length, i))), o && a("span", { key: "6808b20e94b76018e06d9340bb2b3daa40c97eb4", class: "field__live", role: "status" }, n ? `Limite de ${i} caracteres atingido.` : ""))));
  }
  static get style() {
    return In() + An();
  }
}, [514, "ds-textarea", { name: [1], value: [1025], label: [1], hideLabel: [4, "hide-label"], placeholder: [1], rows: [2], required: [4], disabled: [4], readonly: [4], maxlength: [2], help: [1], status: [1], inputId: [1, "input-id"], resize: [1] }]);
function Fn() {
  if (typeof customElements > "u")
    return;
  ["ds-textarea"].forEach(((e) => {
    e === "ds-textarea" && (customElements.get(e) || customElements.define(e, jn));
  }));
}
const On = Fn, Zn = () => '.sc-ds-radio-h{display:block;font-family:var(--ds-font-family-sans)}.radio.sc-ds-radio{display:inline-flex;gap:var(--ds-space-2);align-items:center;min-height:var(--ds-size-control-sm);font-size:var(--ds-font-size-md);color:var(--ds-color-text-default);cursor:pointer}.radio--disabled.sc-ds-radio{cursor:not-allowed;opacity:var(--ds-opacity-50)}.radio__input.sc-ds-radio{position:absolute;width:1px;height:1px;margin:-1px;overflow:hidden;clip-path:inset(50%)}.radio__mark.sc-ds-radio{position:relative;display:inline-flex;flex-shrink:0;width:var(--ds-size-icon-lg);height:var(--ds-size-icon-lg);background:var(--ds-color-surface);border:var(--ds-size-border-width) solid var(--ds-color-border-strong);border-radius:var(--ds-radius-huge);transition:border-color var(--ds-motion-duration-fast) ease}.radio__mark.sc-ds-radio::after{position:absolute;inset:var(--ds-space-1);content:"";background:var(--ds-color-action-bg);border-radius:var(--ds-radius-huge);opacity:var(--ds-opacity-0);transform:scale(0.4);transition:opacity var(--ds-motion-duration-fast) var(--ds-motion-easing-standard),     transform var(--ds-motion-duration-fast) var(--ds-motion-easing-standard)}.radio__input.sc-ds-radio:checked+.radio__mark.sc-ds-radio{border-color:var(--ds-color-action-bg)}.radio__input.sc-ds-radio:checked+.radio__mark.sc-ds-radio::after{opacity:var(--ds-opacity-100);transform:none}.radio__input.sc-ds-radio:focus-visible+.radio__mark.sc-ds-radio{outline:var(--ds-size-focus-ring-width) solid var(--ds-color-focus);outline-offset:2px}.radio.sc-ds-radio:hover .radio__mark.sc-ds-radio{border-color:var(--ds-color-accent)}.radio__text.sc-ds-radio{display:flex;flex-direction:column;gap:var(--ds-space-1);min-width:0}.radio--list.sc-ds-radio{display:flex;justify-content:space-between;padding:var(--ds-space-2) 0;font-size:var(--ds-font-size-sm);border-bottom:var(--ds-size-border-width) solid var(--ds-color-border)}.radio--list.sc-ds-radio .radio__mark.sc-ds-radio{order:2}.radio--list.sc-ds-radio .radio__text.sc-ds-radio{flex:1 1 auto;order:1}.radio--list.sc-ds-radio .radio__input.sc-ds-radio:checked~.radio__text.sc-ds-radio .radio__label.sc-ds-radio{font-weight:var(--ds-font-weight-semibold);color:var(--ds-color-link)}.radio--card.sc-ds-radio{position:relative;display:flex;gap:var(--ds-space-3);padding:var(--ds-space-3) var(--ds-space-4);font-size:var(--ds-font-size-sm);background:var(--ds-color-surface);border:var(--ds-size-border-width) solid var(--ds-color-border);border-radius:var(--ds-radius-sm)}.radio--card.sc-ds-radio .radio__mark.sc-ds-radio{order:3;margin-left:auto}.radio--card.sc-ds-radio .radio__text.sc-ds-radio{flex:1 1 auto;order:2}.radio--card.sc-ds-radio .radio__label.sc-ds-radio{font-weight:var(--ds-font-weight-bold)}.radio__description.sc-ds-radio{font-size:var(--ds-font-size-xs);color:var(--ds-color-text-muted)}.radio__icon.sc-ds-radio{display:inline-flex;flex-shrink:0;align-items:center;justify-content:center;order:1;width:var(--ds-spacing-40);height:var(--ds-spacing-40);color:var(--ds-color-text-default);background:var(--ds-color-surface-muted);border-radius:var(--ds-radius-xsm)}.radio__icon-svg.sc-ds-radio{width:var(--ds-size-icon-md);height:var(--ds-size-icon-md)}.radio__frame.sc-ds-radio{position:absolute;inset:calc(-1 * var(--ds-size-border-width));pointer-events:none;border:var(--ds-size-focus-ring-width) solid transparent;border-radius:var(--ds-radius-sm);transition:border-color var(--ds-motion-duration-fast) ease}.radio--card.sc-ds-radio .radio__input.sc-ds-radio:checked~.radio__frame.sc-ds-radio{border-color:var(--ds-color-accent)}.radio--image.sc-ds-radio{position:relative;flex-direction:column;gap:var(--ds-space-2);align-items:stretch;font-size:var(--ds-font-size-sm)}.radio--image.sc-ds-radio .radio__mark.sc-ds-radio{position:absolute;top:var(--ds-space-2);right:var(--ds-space-2);z-index:1}.radio__image.sc-ds-radio{display:block;aspect-ratio:4 / 3;overflow:hidden;background:var(--ds-color-surface-muted);border:var(--ds-size-border-width) solid var(--ds-color-border-strong);border-radius:var(--ds-radius-sm);transition:border-color var(--ds-motion-duration-fast) ease,     box-shadow var(--ds-motion-duration-fast) ease}.radio__img.sc-ds-radio{display:block;width:100%;height:100%;object-fit:cover}.radio--image.sc-ds-radio .radio__input.sc-ds-radio:checked~.radio__image.sc-ds-radio{border-color:var(--ds-color-accent);box-shadow:0 0 0 var(--ds-size-border-width) var(--ds-color-accent)}.radio--image.sc-ds-radio .radio__text.sc-ds-radio{align-items:center;text-align:center}@media (forced-colors: active){.radio--card.sc-ds-radio .radio__input.sc-ds-radio:checked~.radio__frame.sc-ds-radio,.radio--image.sc-ds-radio .radio__input.sc-ds-radio:checked~.radio__image.sc-ds-radio{border-color:Highlight}}@media (prefers-reduced-motion: reduce){.radio__mark.sc-ds-radio,.radio__mark.sc-ds-radio::after,.radio__frame.sc-ds-radio,.radio__image.sc-ds-radio{transition:none}}', qn = g(class extends m {
  constructor(e) {
    super(), e !== !1 && this.__registerHost(), this.dsChange = y(this, "dsChange");
  }
  name = "";
  value = "";
  label;
  checked = !1;
  disabled = !1;
  inputId;
  variant = "default";
  icon;
  description;
  image;
  imageAlt = "";
  dsChange;
  onChange = () => {
    this.dsChange.emit({ value: this.value });
  };
  render() {
    const e = Vs(this.variant);
    return a(p, { key: "2241211e7506a9356266e7674397e38ee88b8b12" }, a("label", { key: "772a1aaac07710e55b8a53254a1fc7a5c5281d36", class: na("radio", { variant: e, disabled: this.disabled }) }, a("input", { key: "086109096ad452661895262b6eb4adda048cadec", class: "radio__input", type: "radio", id: this.inputId, name: this.name, value: this.value, checked: this.checked, disabled: this.disabled, onChange: this.onChange }), a("span", { key: "f5faa1346a1cb3a7171be5754ef39439c185f740", class: "radio__mark", "aria-hidden": "true" }), e === "card" && this.icon !== void 0 && a("span", { key: "5889fbe90c7b73aace9be6a729cf378d82a5a41c", class: "radio__icon", "aria-hidden": "true" }, a(f, { key: "58be5c0e61443d2c89a104ca7dda376ef0793a42", name: this.icon, class: "radio__icon-svg" })), e === "image" && a("span", { key: "5e34719e839c95beda4d5e4b505652abe4a97977", class: "radio__image" }, this.image !== void 0 && a("img", { key: "9ba2c8d28cc7eb794b85af0036857341afee8c2e", class: "radio__img", src: this.image, alt: this.imageAlt })), a("span", { key: "8e4e04e1e87ef33ddd18ba94dd83c45fa6de5673", class: "radio__text" }, a("span", { key: "b6d5aca12314b034a5dfbf211436385aad82d7f6", class: "radio__label" }, this.label, a("slot", { key: "ba9c249cc571f9f38bbf8d9e8a4ef00b3a3cc6af" })), e === "card" && this.description !== void 0 && a("span", { key: "b65ef0b27cad7a186ad6372c46d389547da7748f", class: "radio__description" }, this.description)), e === "card" && a("span", { key: "847cf26c8d653cc13dce739b02627257f4899004", class: "radio__frame", "aria-hidden": "true" })));
  }
  static get style() {
    return Zn();
  }
}, [774, "ds-radio", { name: [1], value: [1], label: [1], checked: [4], disabled: [4], inputId: [1, "input-id"], variant: [1], icon: [1], description: [1], image: [1], imageAlt: [1, "image-alt"] }]);
function Pn() {
  if (typeof customElements > "u")
    return;
  ["ds-radio"].forEach(((e) => {
    e === "ds-radio" && (customElements.get(e) || customElements.define(e, qn));
  }));
}
const Wn = Pn;
function Bn(s, e = 5) {
  const t = Number.isFinite(e) && e >= 1 ? Math.floor(e) : 5, r = Number.isFinite(s) ? Math.min(Math.max(s, 0), t) : 0, i = [];
  for (let o = 0; o < t; o += 1) {
    const n = r - o;
    n >= 0.75 ? i.push("full") : n >= 0.25 ? i.push("half") : i.push("empty");
  }
  return i;
}
function ga(s) {
  if (!Number.isFinite(s)) return "0";
  const e = Math.round(s * 10) / 10;
  return String(e).replace(".", ",");
}
function Rn(s, e, t) {
  const r = `Avaliação ${ga(s)} de ${Number.isFinite(e) && e >= 1 ? Math.floor(e) : 5}`;
  return t === void 0 || !Number.isFinite(t) || t < 0 ? r : `${r} (${t} ${t === 1 ? "avaliação" : "avaliações"})`;
}
const Un = () => ".sc-ds-rating-h{display:inline-flex;font-family:var(--ds-font-family-sans)}.rating.sc-ds-rating{display:inline-flex;gap:var(--ds-space-2);align-items:center;font-size:var(--ds-font-size-sm);color:var(--ds-color-text-default)}.rating__value.sc-ds-rating{font-weight:var(--ds-font-weight-bold)}.rating__stars.sc-ds-rating{display:inline-flex;gap:2px;color:var(--ds-color-accent)}.rating__star.sc-ds-rating{width:var(--ds-size-icon-md);height:var(--ds-size-icon-md)}.rating__fill.sc-ds-rating{fill:currentcolor}.rating__count.sc-ds-rating{color:var(--ds-color-text-muted)}", Kn = g(class extends m {
  constructor(e) {
    super(), e !== !1 && this.__registerHost();
  }
  value = 0;
  max = 5;
  count;
  render() {
    const e = Bn(this.value, this.max);
    return a(p, { key: "3f5130f4576e8638394c5a23fbef499130631754" }, a("div", { key: "28aaae89cb4bf4f77cd204dbcb2e652e7e7a3192", class: "rating", role: "img", "aria-label": Rn(this.value, this.max, this.count) }, a("span", { key: "1a590d00ceb4d789d387e3f7b1921c5e27c77d70", class: "rating__value" }, ga(this.value)), a("span", { key: "863718821b7787dacef3a1ad2adb5edf81012977", class: "rating__stars" }, e.map(((t) => a("svg", { class: `rating__star rating__star--${t}`, viewBox: Hs, stroke: "currentColor", "stroke-width": "2", "stroke-linejoin": "round", focusable: "false" }, t === "half" && a("defs", null, a("clipPath", { id: "ds-rating-half" }, a("rect", { x: "0", y: "0", width: "12", height: "24" }))), a("path", { class: "rating__outline", d: ge.star, fill: "none" }), t !== "empty" && a("path", { class: "rating__fill", d: ge.star, "clip-path": t === "half" ? "url(#ds-rating-half)" : void 0 }))))), this.count !== void 0 && a("span", { key: "64ed568b18302903e45e37271791f2cb87cfc0b7", class: "rating__count" }, "(", this.count, ")")));
  }
  static get style() {
    return Un();
  }
}, [514, "ds-rating", { value: [2], max: [2], count: [2] }]);
function Yn() {
  if (typeof customElements > "u")
    return;
  ["ds-rating"].forEach(((e) => {
    e === "ds-rating" && (customElements.get(e) || customElements.define(e, Kn));
  }));
}
const Gn = Yn, Xn = () => ".sc-ds-search-h{display:block;min-width:0;font-family:var(--ds-font-family-sans)}.search.sc-ds-search{position:relative;display:flex;align-items:center;width:100%;background:var(--ds-color-surface);border:var(--ds-size-border-width) solid var(--ds-color-border-strong);border-radius:var(--ds-radius-huge);transition:box-shadow var(--ds-motion-duration-fast) ease}.search--highlight.sc-ds-search{max-width:51.75rem;margin-inline:auto;margin-block:var(--ds-space-3);outline:var(--ds-space-2) solid var(--ds-color-border-accent);outline-offset:var(--ds-space-1)}.search.sc-ds-search:focus-within{border-color:var(--ds-color-accent);box-shadow:0 0 0 var(--ds-space-1) var(--ds-color-surface),     0 0 0 calc(var(--ds-space-1) * 2) var(--ds-color-focus)}.search--highlight.sc-ds-search:focus-within{box-shadow:none;outline-color:var(--ds-color-focus)}.search__label.sc-ds-search{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap;border:0}.search__icon.sc-ds-search{flex-shrink:0;width:var(--ds-size-icon-md);height:var(--ds-size-icon-md);margin-left:var(--ds-space-4);color:var(--ds-color-text-default)}.search--highlight.sc-ds-search .search__icon.sc-ds-search{width:var(--ds-size-icon-lg);height:var(--ds-size-icon-lg);margin-left:var(--ds-space-5)}.search--icon-end.sc-ds-search .search__icon.sc-ds-search{margin-right:var(--ds-space-4);margin-left:0}.search__input.sc-ds-search{flex:1 1 auto;min-width:0;min-height:calc(var(--ds-size-control-md) - 2 * var(--ds-size-border-width));padding:0 var(--ds-space-4);scroll-margin-block:var(--ds-space-7);font:inherit;font-size:var(--ds-font-size-sm);color:var(--ds-color-text-default);background:transparent;border:0;border-radius:0;outline:none;box-shadow:none}.search--lg.sc-ds-search .search__input.sc-ds-search{min-height:calc(var(--ds-size-control-lg) - 2 * var(--ds-size-border-width));font-size:var(--ds-font-size-md)}.search--ready.sc-ds-search .search__input.sc-ds-search::-webkit-search-cancel-button{display:none}.search__input.sc-ds-search::placeholder{color:var(--ds-color-text-muted)}.search__clear.sc-ds-search{display:inline-flex;flex-shrink:0;align-items:center;justify-content:center;width:var(--ds-size-control-sm);height:var(--ds-size-control-sm);color:var(--ds-color-text-muted);cursor:pointer;background:transparent;border:0;border-radius:var(--ds-radius-huge)}.search__clear.sc-ds-search:hover{color:var(--ds-color-text-default);background:var(--ds-color-surface-muted)}.search__clear.sc-ds-search:focus-visible{outline:var(--ds-size-focus-ring-width) solid var(--ds-color-focus);outline-offset:-2px}.search__clear-icon.sc-ds-search{width:var(--ds-size-icon-sm);height:var(--ds-size-icon-sm)}.search__button.sc-ds-search{position:absolute;width:1px;height:1px;overflow:hidden;white-space:nowrap;clip-path:inset(50%)}.search__button.sc-ds-search:focus-visible{position:static;display:inline-flex;flex-shrink:0;align-items:center;justify-content:center;width:var(--ds-size-control-sm);height:var(--ds-size-control-sm);margin-right:var(--ds-space-1);overflow:visible;color:var(--ds-color-action-fg);clip-path:none;cursor:pointer;background:var(--ds-color-action-bg);border:0;border-radius:var(--ds-radius-huge);outline:var(--ds-size-focus-ring-width) solid var(--ds-color-focus);outline-offset:2px}.search__button-icon.sc-ds-search{width:var(--ds-size-icon-md);height:var(--ds-size-icon-md)}@media (prefers-reduced-motion: reduce){.search.sc-ds-search{transition:none}}", Jn = g(class extends m {
  constructor(e) {
    super(), e !== !1 && this.__registerHost();
  }
  action = "/busca";
  name = "q";
  label = "Buscar no portal";
  placeholder = "Buscar";
  value = "";
  size = "md";
  highlight = !1;
  iconPosition = "start";
  buttonLabel = "Buscar";
  inputId = "ds-search-input";
  clearable = !0;
  clearLabel = "Limpar busca";
  current = "";
  hydrated = !1;
  input;
  componentWillLoad() {
    this.current = this.value;
  }
  componentDidLoad() {
    this.hydrated = !0;
  }
  onInput = (e) => {
    this.current = e.target.value;
  };
  clear = () => {
    this.current = "", this.input !== void 0 && (this.input.value = "", this.input.focus());
  };
  render() {
    const e = this.size === "lg" ? "lg" : "md", t = this.iconPosition === "end";
    return a(p, { key: "67fb918f980ce26b8113fbf2239d96119340b0ff" }, a("form", { key: "129bf2f5ce3a1d2990e7e13c1ace54c2f6b83ed8", class: { search: !0, [`search--${e}`]: !0, "search--highlight": this.highlight, "search--icon-end": t, "search--ready": this.hydrated }, role: "search", action: this.action, method: "get" }, a("label", { key: "198fd9fd35079ea34ed1eda20bdbf2507b56a005", class: "search__label", htmlFor: this.inputId }, this.label), !t && a(f, { key: "647c6c3faf1dd9243184f134aaf7950c5c28df62", name: "search", class: "search__icon" }), a("input", { key: "2ca1cf753f263a6b2884b087e73ba68c8890a794", class: "search__input", id: this.inputId, type: "search", name: this.name, placeholder: this.placeholder, value: this.value, autocomplete: "off", onInput: this.onInput, ref: (r) => this.input = r }), this.clearable && this.hydrated && this.current !== "" && a("button", { key: "2b8686d66a9446bf4c8ec412375907cce739fe26", class: "search__clear", type: "button", "aria-label": this.clearLabel, onClick: this.clear }, a(f, { key: "e2179bc3a1a366286b1b55689a80290db8978dac", name: "close", class: "search__clear-icon" })), t && a(f, { key: "e97425d3c823860cc2754c1c82514c5b89da75f4", name: "search", class: "search__icon" }), a("button", { key: "5ec1b54130dc15aa6024b9889bce8634f4395baa", class: "search__button", type: "submit", "aria-label": this.buttonLabel }, a(f, { key: "e659c9e371661aad17582c128466158f4e0ab75e", name: "arrow-right", class: "search__button-icon" }))));
  }
  static get style() {
    return Xn();
  }
}, [514, "ds-search", { action: [1], name: [1], label: [1], placeholder: [1], value: [1], size: [1], highlight: [4], iconPosition: [1, "icon-position"], buttonLabel: [1, "button-label"], inputId: [1, "input-id"], clearable: [4], clearLabel: [1, "clear-label"], current: [32], hydrated: [32] }]);
function va() {
  if (typeof customElements > "u")
    return;
  ["ds-search"].forEach(((e) => {
    e === "ds-search" && (customElements.get(e) || customElements.define(e, Jn));
  }));
}
const Qn = va, ed = () => ".sc-ds-section-heading-h{display:block;margin-bottom:var(--ds-space-6);font-family:var(--ds-font-family-sans)}@media (width < 48rem){.sc-ds-section-heading-h{margin-bottom:var(--ds-space-4)}}.heading.sc-ds-section-heading{display:flex;flex-wrap:wrap;gap:var(--ds-space-3) var(--ds-space-4);align-items:flex-end;justify-content:space-between}.heading--center.sc-ds-section-heading{justify-content:center;text-align:center}.heading__text.sc-ds-section-heading{display:flex;flex-direction:column;gap:var(--ds-space-2)}.heading__title.sc-ds-section-heading{margin:0;font-family:var(--ds-font-family-heading);font-size:var(--ds-text-heading-2-size);font-weight:var(--ds-font-weight-black);line-height:var(--ds-font-line-height-tight);color:var(--ds-color-text-default)}.heading--level-1.sc-ds-section-heading .heading__title.sc-ds-section-heading{font-size:var(--ds-text-heading-1-size)}.heading--level-3.sc-ds-section-heading .heading__title.sc-ds-section-heading,.heading--level-4.sc-ds-section-heading .heading__title.sc-ds-section-heading{font-size:var(--ds-text-heading-3-size)}.heading--inverse.sc-ds-section-heading .heading__title.sc-ds-section-heading,.heading--inverse.sc-ds-section-heading .heading__description.sc-ds-section-heading{color:var(--ds-color-brand-fg)}.heading__description.sc-ds-section-heading{max-width:44rem;margin:0;font-size:var(--ds-font-size-md);line-height:var(--ds-font-line-height-normal);color:var(--ds-color-text-muted)}.heading__actions.sc-ds-section-heading{display:flex;gap:var(--ds-space-2);align-items:center}.heading__actions.sc-ds-section-heading:empty{display:none}", sd = g(class extends m {
  constructor(e) {
    super(), e !== !1 && this.__registerHost();
  }
  heading = "";
  headingLevel = "2";
  headingId;
  description;
  align = "start";
  inverse = !1;
  render() {
    const e = ["1", "2", "3", "4"].includes(this.headingLevel) ? this.headingLevel : "2", t = `h${e}`;
    return a(p, { key: "b73febe950d0ce77485d23fafc6cb545391df0ed" }, a("div", { key: "e9c7dc054b9cec819c643178fc2514e8a499baa5", class: { heading: !0, [`heading--level-${e}`]: !0, "heading--center": this.align === "center", "heading--inverse": this.inverse } }, a("div", { key: "29f2a68ade316c91ab4f1708fdd940b96ad6a15b", class: "heading__text" }, a(t, { key: "b25ff87672a47247bc66635f6df1e66b7a6712bd", class: "heading__title", id: this.headingId }, this.heading), this.description && a("p", { key: "f057d0b10a9f2ab3ac0f57e5ed38c0972e3631dd", class: "heading__description" }, this.description)), a("div", { key: "c119cac19d17e6d29e9f7371f3e80ce801f900ec", class: "heading__actions" }, a("slot", { key: "c87463da4bb8f669876b9a0c1d70d5d133af8626", name: "actions" }))));
  }
  static get style() {
    return ed();
  }
}, [774, "ds-section-heading", { heading: [1], headingLevel: [1, "heading-level"], headingId: [1, "heading-id"], description: [1], align: [1], inverse: [4] }]);
function td() {
  if (typeof customElements > "u")
    return;
  ["ds-section-heading"].forEach(((e) => {
    e === "ds-section-heading" && (customElements.get(e) || customElements.define(e, sd));
  }));
}
const ad = td, rd = () => '.sc-ds-select-h{position:relative;display:block;min-width:0;font-family:var(--ds-font-family-sans)}.select.sc-ds-select{display:flex;flex-direction:column;gap:var(--ds-space-1);align-items:flex-start}.select--inline.sc-ds-select{flex-direction:row;gap:var(--ds-space-2);align-items:center}@media (width < 48rem){.select--inline.sc-ds-select{flex-direction:column;gap:var(--ds-space-1);align-items:stretch}.select--inline.sc-ds-select .select__field.sc-ds-select,.select--inline.sc-ds-select .select__control.sc-ds-select{width:100%}}.select__label.sc-ds-select{font-size:var(--ds-font-size-md);font-weight:var(--ds-font-weight-semibold);line-height:var(--ds-font-line-height-24);color:var(--ds-color-text-default)}.select--full.sc-ds-select,.select--full.sc-ds-select .select__field.sc-ds-select,.select--full.sc-ds-select .select__control.sc-ds-select{width:100%}.select__label--hidden.sc-ds-select{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap;border:0}.select__field.sc-ds-select{position:relative;display:inline-flex;align-items:center;max-width:100%}.select__control.sc-ds-select{min-width:7rem;min-height:var(--ds-size-control-lg);padding:0 var(--ds-space-7) 0 var(--ds-space-3);font:inherit;font-size:var(--ds-font-size-md);color:var(--ds-color-text-default);appearance:none;cursor:pointer;background:var(--ds-color-surface);border:var(--ds-size-border-width) solid var(--ds-color-border-strong);border-radius:var(--ds-radius-sm);transition:border-color var(--ds-motion-duration-fast) var(--ds-motion-easing-standard)}.select__control--button.sc-ds-select{max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;text-align:left}.select__placeholder.sc-ds-select{color:var(--ds-color-text-muted)}.select__control.sc-ds-select:hover{border-color:var(--ds-color-accent)}.select__control.sc-ds-select:focus-visible{outline:var(--ds-size-focus-ring-width) solid var(--ds-color-focus);outline-offset:2px}.select__control.sc-ds-select:disabled{cursor:not-allowed;opacity:var(--ds-opacity-50)}.select__chevron.sc-ds-select{position:absolute;right:var(--ds-space-3);width:var(--ds-size-icon-md);height:var(--ds-size-icon-md);color:var(--ds-color-text-muted);pointer-events:none}.select__spinner.sc-ds-select{animation:ds-field-spin var(--ds-motion-duration-slow) linear infinite}@keyframes ds-field-spin{to{transform:rotate(360deg)}}.select__status.sc-ds-select{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap;border:0}.select__loading.sc-ds-select{padding:var(--ds-space-2) var(--ds-space-3);font-size:var(--ds-font-size-md);color:var(--ds-color-text-muted)}.select__popup.sc-ds-select{position:absolute;top:100%;left:0;z-index:10;box-sizing:border-box;width:max-content;min-width:100%;max-width:max(100%, min(20rem, 100vw - 2 * var(--ds-space-4)));margin:var(--ds-space-1) 0 0;background:var(--ds-color-surface);border:var(--ds-size-border-width) solid var(--ds-color-border-strong);border-radius:var(--ds-radius-sm);box-shadow:var(--ds-shadow-md)}.select__popup[hidden].sc-ds-select{display:none}.select__list.sc-ds-select,.select__group-list.sc-ds-select{padding:0;margin:0;list-style:none}.select__list.sc-ds-select{max-height:16rem;padding:var(--ds-space-1) 0;overflow-y:auto;scrollbar-color:var(--ds-color-text-muted) transparent}.select__group-label.sc-ds-select{display:block;padding:var(--ds-space-1) var(--ds-space-3);font-size:var(--ds-font-size-xs);font-weight:var(--ds-font-weight-semibold);color:var(--ds-color-text-muted);background:var(--ds-color-surface-muted)}.select__option.sc-ds-select{display:flex;gap:var(--ds-space-2);align-items:center;padding:var(--ds-space-2) var(--ds-space-3);font-size:var(--ds-font-size-md);color:var(--ds-color-text-default);cursor:pointer}.select__option-label.sc-ds-select{flex:1 1 auto;min-width:0;overflow-wrap:anywhere}.select__avatar.sc-ds-select{flex-shrink:0;width:var(--ds-size-icon-lg);height:var(--ds-size-icon-lg);object-fit:cover;border-radius:var(--ds-radius-huge)}.select__check.sc-ds-select{flex-shrink:0;width:var(--ds-size-icon-md);height:var(--ds-size-icon-md);color:var(--ds-color-accent)}.select__option[aria-selected="true"].sc-ds-select .select__option-label.sc-ds-select{color:var(--ds-color-link)}.select__footer.sc-ds-select{display:flex;gap:var(--ds-space-2);align-items:center;width:100%;min-height:var(--ds-size-control-sm);padding:var(--ds-space-2) var(--ds-space-3);margin:0;font:inherit;font-size:var(--ds-font-size-sm);font-weight:var(--ds-font-weight-semibold);color:var(--ds-color-link);text-align:left;cursor:pointer;background:transparent;border:0;border-top:var(--ds-size-border-width) solid var(--ds-color-border)}.select__footer.sc-ds-select:hover{background:var(--ds-color-surface-tint)}.select__footer.sc-ds-select:focus-visible{outline:var(--ds-size-focus-ring-width) solid var(--ds-color-focus);outline-offset:calc(-1 * var(--ds-size-focus-ring-width))}.select__footer-icon.sc-ds-select{width:var(--ds-size-icon-sm);height:var(--ds-size-icon-sm)}.select__option.sc-ds-select:hover,.select__option--active.sc-ds-select{background:var(--ds-color-surface-tint)}.select__option[aria-selected="true"].sc-ds-select{font-weight:var(--ds-font-weight-semibold)}.select--text.sc-ds-select .select__control.sc-ds-select{min-width:0;padding-left:0;font-weight:var(--ds-font-weight-semibold);background:transparent;border-color:transparent}.select--text.sc-ds-select .select__control.sc-ds-select:hover{border-color:transparent}.select--text.sc-ds-select .select__chevron.sc-ds-select{color:var(--ds-color-link)}@media (prefers-reduced-motion: reduce){.select__control.sc-ds-select{transition:none}.select__spinner.sc-ds-select{opacity:var(--ds-opacity-60);animation:none}}', id = g(class extends m {
  constructor(e) {
    super(), e !== !1 && this.__registerHost(), this.dsSelectChange = y(this, "dsSelectChange"), this.dsFooterAction = y(this, "dsFooterAction");
  }
  get host() {
    return this;
  }
  name = "";
  label = "";
  options = "[]";
  footerActionLabel;
  value = "";
  placeholder;
  inline = !1;
  hideLabel = !1;
  selectId = "ds-select";
  fullWidth = !1;
  disabled = !1;
  appearance = "outline";
  loading = !1;
  loadingText = "Carregando opções";
  dsSelectChange;
  dsFooterAction;
  hydrated = !1;
  open = !1;
  active = -1;
  pendingChange = null;
  componentDidLoad() {
    this.hydrated = !0;
  }
  componentDidRender() {
    const e = this.pendingChange;
    e !== null && (this.pendingChange = null, this.dsSelectChange.emit(e));
  }
  onFocusOut(e) {
    const t = e.relatedTarget;
    t !== null && this.host.contains(t) || this.close();
  }
  groups() {
    return da(this.options);
  }
  parsed() {
    return Ae(this.groups());
  }
  selectedIndex() {
    return this.parsed().findIndex(((e) => e.value === this.value));
  }
  listId() {
    return `${this.selectId}-listbox`;
  }
  optionId(e) {
    return `${this.selectId}-option-${e}`;
  }
  control() {
    return this.host.querySelector(".select__control");
  }
  close() {
    this.open = !1, this.active = -1;
  }
  openList() {
    this.open = !0, this.active = this.selectedIndex();
  }
  choose(e) {
    this.close(), e.value !== this.value && (this.value = e.value, this.pendingChange = { value: e.value, label: e.label });
  }
  onToggle = () => {
    this.disabled || (this.open ? this.close() : this.openList());
  };
  onKeyDown = (e) => {
    const t = this.loading ? [] : this.parsed();
    switch (e.key) {
      case "ArrowDown":
      case "ArrowUp":
      case "Home":
      case "End":
        if (e.preventDefault(), !this.open && (this.openList(), this.active >= 0))
          return;
        this.active = Ss(this.active, t.length, e.key);
        return;
      case "Enter":
      case " ": {
        e.preventDefault();
        const r = this.open && this.active >= 0 ? t[this.active] : void 0;
        r !== void 0 ? this.choose(r) : this.onToggle();
        return;
      }
      case "Escape":
        if (!this.open) return;
        e.preventDefault(), this.close();
        return;
    }
  };
  nativeOption(e) {
    return a("option", { value: e.value, selected: e.value === this.value }, e.label);
  }
  nativeSelect(e) {
    return a("select", { class: "select__control", id: this.selectId, name: this.name, "aria-busy": this.loading ? "true" : void 0, disabled: this.disabled }, this.placeholder !== void 0 && a("option", { value: "", selected: this.selectedIndex() < 0 }, this.placeholder), e.map(((t) => t.label === void 0 ? t.options.map(((r) => this.nativeOption(r))) : a("optgroup", { label: t.label }, t.options.map(((r) => this.nativeOption(r)))))));
  }
  option(e, t) {
    const r = e.value === this.value;
    return a("li", { class: { select__option: !0, "select__option--active": t === this.active }, id: this.optionId(t), role: "option", "aria-selected": r ? "true" : "false", onMouseDown: (i) => i.preventDefault(), onClick: () => {
      this.choose(e), this.control()?.focus();
    } }, e.image !== void 0 && a("img", { class: "select__avatar", src: e.image, alt: "" }), a("span", { class: "select__option-label" }, e.label), r && a(f, { name: "check", class: "select__check" }));
  }
  groupedOptions(e) {
    let t = 0;
    return e.map(((r) => {
      const i = r.options.map(((o) => this.option(o, t++)));
      return r.label === void 0 ? i : a("li", { role: "group", "aria-label": r.label, class: "select__group" }, a("span", { class: "select__group-label", "aria-hidden": "true" }, r.label), a("ul", { class: "select__group-list", role: "none" }, i));
    }));
  }
  onFooterAction = () => {
    this.close(), this.dsFooterAction.emit(), this.control()?.focus();
  };
  listbox(e) {
    const t = Ae(e), r = this.open && !this.loading && this.active >= 0 ? this.optionId(this.active) : void 0, i = t[this.selectedIndex()];
    return [a("button", { class: "select__control select__control--button", id: this.selectId, type: "button", role: "combobox", "aria-haspopup": "listbox", "aria-expanded": this.open ? "true" : "false", "aria-controls": this.listId(), "aria-activedescendant": r, "aria-busy": this.loading ? "true" : void 0, disabled: this.disabled, onClick: this.onToggle, onKeyDown: this.onKeyDown }, i === void 0 && this.placeholder !== void 0 ? a("span", { class: "select__placeholder" }, this.placeholder) : i?.label ?? ""), this.name !== "" && a("input", { type: "hidden", name: this.name, value: this.value }), a("div", { class: { select__popup: !0, "select__popup--open": this.open }, hidden: !this.open }, a("ul", { class: "select__list", id: this.listId(), role: "listbox", "aria-label": this.label, "aria-busy": this.loading ? "true" : void 0 }, this.loading ? a("li", { class: "select__loading", role: "presentation" }, this.loadingText) : this.groupedOptions(e)), this.footerActionLabel !== void 0 && a("button", { class: "select__footer", type: "button", onMouseDown: (o) => o.preventDefault(), onClick: this.onFooterAction }, a(f, { name: "plus", class: "select__footer-icon" }), this.footerActionLabel))];
  }
  render() {
    const e = this.groups();
    return a(p, { key: "4456a83e89b4800870a15799286611fb950d8496" }, a("div", { key: "ac5bedc762ab73506db5353a897f5d0ddd16c805", class: { select: !0, "select--inline": this.inline, "select--full": this.fullWidth, "select--text": this.appearance === "text" } }, a("label", { key: "1add466d40c4380454668d6be8716ec5a08d149b", class: { select__label: !0, "select__label--hidden": this.hideLabel }, htmlFor: this.selectId }, this.label), a("span", { key: "72feddde11c116b8ac36ce10794f75209f51a040", class: "select__field" }, this.hydrated ? this.listbox(e) : this.nativeSelect(e), this.loading ? a(Es, { class: "select__chevron select__spinner" }) : a(f, { name: "chevron-down", class: "select__chevron" })), a("span", { key: "4ca4a04f32a3161e591af3acc3dfbe7679323133", class: "select__status", role: "status" }, this.loading ? this.loadingText : "")));
  }
  static get style() {
    return rd();
  }
}, [514, "ds-select", { name: [1], label: [1], options: [1], footerActionLabel: [1, "footer-action-label"], value: [1025], placeholder: [1], inline: [4], hideLabel: [4, "hide-label"], selectId: [1, "select-id"], fullWidth: [4, "full-width"], disabled: [4], appearance: [1], loading: [4], loadingText: [1, "loading-text"], hydrated: [32], open: [32], active: [32] }, [[0, "focusout", "onFocusOut"]]]);
function od() {
  if (typeof customElements > "u")
    return;
  ["ds-select"].forEach(((e) => {
    e === "ds-select" && (customElements.get(e) || customElements.define(e, id));
  }));
}
const nd = od, dd = () => '.sc-ds-service-card-h{display:block;min-width:0;height:100%;font-family:var(--ds-font-family-sans)}.service-card.sc-ds-service-card{position:relative;display:flex;flex-direction:column;gap:var(--ds-space-4);box-sizing:border-box;height:100%;padding:var(--ds-space-3) var(--ds-space-4);color:var(--ds-color-text-default);background:var(--ds-color-surface);border:var(--ds-size-border-width) solid var(--ds-color-border);border-radius:var(--ds-radius-sm);box-shadow:var(--ds-shadow-sm);transition:box-shadow var(--ds-motion-duration-base) var(--ds-motion-easing-standard),     transform var(--ds-motion-duration-base) var(--ds-motion-easing-standard)}.service-card.sc-ds-service-card:has(.service-card__link:hover){box-shadow:var(--ds-shadow-md);transform:translateY(-2px)}.service-card.sc-ds-service-card:has(.service-card__link:focus-visible){outline:var(--ds-size-focus-ring-width) solid var(--ds-color-focus);outline-offset:2px}.service-card--accent.sc-ds-service-card{padding-left:calc(var(--ds-space-4) - var(--ds-space-2));border-left:var(--ds-space-2) solid var(--ds-color-action-positive-bg)}.service-card__head.sc-ds-service-card{display:flex;gap:var(--ds-space-3);align-items:center;justify-content:space-between}.service-card__text.sc-ds-service-card{display:flex;flex-direction:column;gap:var(--ds-space-1);min-width:0}.service-card__eyebrow.sc-ds-service-card{font-size:var(--ds-font-size-sm);line-height:var(--ds-font-line-height-normal);color:var(--ds-color-text-muted)}.service-card__title.sc-ds-service-card{margin:0;font-family:var(--ds-font-family-sans);font-size:var(--ds-font-size-md);font-weight:var(--ds-font-weight-bold);line-height:var(--ds-font-line-height-24);color:var(--ds-color-link)}.service-card__link.sc-ds-service-card{color:inherit;text-decoration:none;outline:none}.service-card__link.sc-ds-service-card::after{position:absolute;inset:0;content:""}.service-card__link.sc-ds-service-card:hover{text-decoration:underline}.service-card__arrow.sc-ds-service-card{flex-shrink:0;width:var(--ds-size-icon-md);height:var(--ds-size-icon-md);margin-right:var(--ds-space-2);color:var(--ds-color-link);transition:color var(--ds-motion-duration-fast) var(--ds-motion-easing-standard),     transform var(--ds-motion-duration-fast) var(--ds-motion-easing-standard)}.service-card.sc-ds-service-card:has(.service-card__link:hover) .service-card__arrow.sc-ds-service-card{color:var(--ds-color-link-hover);transform:translate(2px, -2px)}.service-card--accent.sc-ds-service-card .service-card__title.sc-ds-service-card{font-size:var(--ds-font-size-lg);line-height:var(--ds-font-line-height-24)}.service-card--neutral.sc-ds-service-card .service-card__title.sc-ds-service-card,.service-card--neutral.sc-ds-service-card .service-card__arrow.sc-ds-service-card,.service-card--neutral.sc-ds-service-card:has(.service-card__link:hover) .service-card__arrow.sc-ds-service-card{color:var(--ds-color-text-default)}.service-card--clamp.sc-ds-service-card .service-card__title.sc-ds-service-card{display:-webkit-box;min-height:calc(var(--ds-service-card-heading-lines) * var(--ds-font-line-height-24));overflow:hidden;-webkit-box-orient:vertical;-webkit-line-clamp:var(--ds-service-card-heading-lines);line-clamp:var(--ds-service-card-heading-lines)}.service-card--clamp.sc-ds-service-card .service-card__eyebrow.sc-ds-service-card{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.service-card__tags.sc-ds-service-card{display:flex;flex-wrap:wrap;gap:var(--ds-space-1);padding:0;margin:0;list-style:none}.service-card__footer.sc-ds-service-card{display:flex;gap:var(--ds-space-3);align-items:center;justify-content:space-between;margin-top:auto}.service-card__cta.sc-ds-service-card{font-size:var(--ds-font-size-sm);color:var(--ds-color-text-default)}.service-card__actions.sc-ds-service-card{position:relative;z-index:1;display:flex;margin-left:auto;gap:var(--ds-space-1);align-items:center}.service-card__actions.sc-ds-service-card:empty{display:none}.service-card__footer.sc-ds-service-card:not(:has(*:not(:empty))){display:none}@media (prefers-reduced-motion: reduce){.service-card.sc-ds-service-card,.service-card__arrow.sc-ds-service-card{transition:none}.service-card.sc-ds-service-card:has(.service-card__link:hover),.service-card.sc-ds-service-card:has(.service-card__link:hover) .service-card__arrow.sc-ds-service-card{transform:none}}';
function cd(s) {
  return C(s).filter(((e) => typeof e.label == "string" && e.label.trim() !== "")).map(((e) => ({ label: e.label, tone: _e.includes(e.tone) ? e.tone : "neutral" })));
}
const ld = g(class extends m {
  constructor(e) {
    super(), e !== !1 && this.__registerHost();
  }
  heading = "";
  headingLevel = "3";
  href;
  external = !1;
  eyebrow;
  tags = "[]";
  ctaLabel = "Acessar serviço";
  accent = !1;
  tone = "link";
  headingLines;
  render() {
    const t = `h${["2", "3", "4"].includes(this.headingLevel) ? this.headingLevel : "3"}`, r = cd(this.tags), i = this.href !== void 0 && this.href !== "", o = Number(this.headingLines), n = Number.isInteger(o) && o >= 1 && o <= 4;
    return a(p, { key: "c3f10ca61edd46d23988f179229a4de8d9809435" }, a("article", { key: "8106365913969751b11a63995e350ce59d1c6ac3", class: { "service-card": !0, "service-card--accent": this.accent, "service-card--neutral": this.tone === "neutral", "service-card--clamp": n }, style: n ? { "--ds-service-card-heading-lines": String(o) } : void 0 }, a("div", { key: "a45a1550dbbe38490174a50ffc821e2ef343dd24", class: "service-card__head" }, a("div", { key: "98b4e5b95ac29ce3e2b0a49d5069d1f3bdba9926", class: "service-card__text" }, this.eyebrow && a("span", { key: "f45a5174b107784b9ea0ea9e58b148bfc02d5c6e", class: "service-card__eyebrow" }, this.eyebrow), a(t, { key: "b841b965700b3c06f509e34a2513a8aa46919b7f", class: "service-card__title" }, i ? a("a", { class: "service-card__link", href: this.href, target: this.external ? "_blank" : void 0, rel: this.external ? "noopener noreferrer" : void 0, title: n ? this.heading : void 0 }, this.heading) : this.heading)), i && this.external && a(f, { key: "960d168582a60a6b6159302912922bc19a1824fe", name: "external-link-solid", class: "service-card__arrow" })), r.length > 0 && a("ul", { key: "7a28a7a3c1b2c7d04bba9c5288ea1ec0d57dd7fb", class: "service-card__tags", "aria-label": "Etiquetas" }, r.map(((d) => a("li", null, a("ds-badge", { tone: d.tone }, d.label))))), a("div", { key: "2844d69ec0a71c1cb95c121f4ecfe1f3b4a5bc93", class: "service-card__footer" }, i && this.ctaLabel !== "" && a("span", { key: "e6552f9ad3d29df73a98eeadcf1fa7c8f1425ed6", class: "service-card__cta", "aria-hidden": "true" }, this.ctaLabel), a("div", { key: "7e9b3e9f87cf4415c790df9100e4d0a64c4d9a2f", class: "service-card__actions" }, a("slot", { key: "0cee3e67744821e02f3d1768533a05ab588b3115", name: "actions" })))));
  }
  static get style() {
    return dd();
  }
}, [774, "ds-service-card", { heading: [1], headingLevel: [1, "heading-level"], href: [1], external: [4], eyebrow: [1], tags: [1], ctaLabel: [1, "cta-label"], accent: [4], tone: [1], headingLines: [2, "heading-lines"] }]);
function ud() {
  if (typeof customElements > "u")
    return;
  ["ds-service-card", "ds-badge"].forEach(((e) => {
    switch (e) {
      case "ds-service-card":
        customElements.get(e) || customElements.define(e, ld);
        break;
      case "ds-badge":
        customElements.get(e) || ce();
        break;
    }
  }));
}
const fd = ud, hd = () => ".sc-ds-shortcut-card-h{display:block;height:100%;font-family:var(--ds-font-family-sans)}.shortcut.sc-ds-shortcut-card{display:flex;gap:var(--ds-spacing-20);align-items:flex-start;box-sizing:border-box;height:100%;padding:var(--ds-spacing-20);color:var(--ds-color-text-default);background:var(--ds-color-surface);border:var(--ds-size-border-width) solid transparent;border-radius:var(--ds-radius-sm);transition:border-color var(--ds-motion-duration-fast) var(--ds-motion-easing-standard),     box-shadow var(--ds-motion-duration-base) var(--ds-motion-easing-standard)}.shortcut.sc-ds-shortcut-card:hover{border-color:var(--ds-color-border-accent);box-shadow:var(--ds-shadow-md)}.shortcut__logo.sc-ds-shortcut-card{flex-shrink:0;width:4.5rem;height:4.5rem;object-fit:contain;border-radius:var(--ds-radius-xsm)}.shortcut__body.sc-ds-shortcut-card{display:flex;flex-direction:column;gap:var(--ds-space-1);min-width:0}.shortcut__title.sc-ds-shortcut-card{margin:0;font-size:var(--ds-font-size-md);font-weight:var(--ds-font-weight-bold);line-height:var(--ds-font-line-height-tight);color:var(--ds-color-link)}.shortcut__description.sc-ds-shortcut-card{display:-webkit-box;margin:0;overflow:hidden;font-size:var(--ds-font-size-sm);line-height:var(--ds-font-line-height-normal);color:var(--ds-color-text-muted);-webkit-line-clamp:2;-webkit-box-orient:vertical}.shortcut__links.sc-ds-shortcut-card{display:flex;flex-wrap:wrap;gap:var(--ds-space-1) var(--ds-space-5);margin-top:var(--ds-space-2);font-size:var(--ds-font-size-md);font-weight:var(--ds-font-weight-regular)}.shortcut__links.sc-ds-shortcut-card-s>a,.shortcut__links .sc-ds-shortcut-card-s>a{color:var(--ds-color-link)}.shortcut__links.sc-ds-shortcut-card-s>a:hover,.shortcut__links .sc-ds-shortcut-card-s>a:hover{color:var(--ds-color-link-hover)}.shortcut__links.sc-ds-shortcut-card:empty{display:none}@media (prefers-reduced-motion: reduce){.shortcut.sc-ds-shortcut-card{transition:none}}", bd = g(class extends m {
  constructor(e) {
    super(), e !== !1 && this.__registerHost();
  }
  heading = "";
  headingLevel = "3";
  description;
  image;
  imageAlt = "";
  render() {
    const t = `h${["2", "3", "4"].includes(this.headingLevel) ? this.headingLevel : "3"}`;
    return a(p, { key: "0ac2fd8eb00aece75d64f471785fca15b9c7f067" }, a("article", { key: "b11e8dc31b17b6193d249c7c9915c86723283dc9", class: "shortcut" }, this.image && a("img", { key: "ae56d35b08e0b37e8d65f277e8eabccf54b82664", class: "shortcut__logo", src: this.image, alt: this.imageAlt, loading: "lazy", decoding: "async" }), a("div", { key: "105b365f2cb10caba1a7de7d562f6a28be1dfc24", class: "shortcut__body" }, a(t, { key: "0b78901de1bf40d948c39cbe19241a247312a90f", class: "shortcut__title" }, this.heading), this.description && a("p", { key: "7751ed60f58b5364a2c49c4e8001310fc907e1af", class: "shortcut__description" }, this.description), a("div", { key: "ad0532177886bd22c71f7db143e7a33e52debf76", class: "shortcut__links" }, a("slot", { key: "7dec69374bc563f9ec92a885620df52d4515521c", name: "links" })))));
  }
  static get style() {
    return hd();
  }
}, [774, "ds-shortcut-card", { heading: [1], headingLevel: [1, "heading-level"], description: [1], image: [1], imageAlt: [1, "image-alt"] }]);
function pd() {
  if (typeof customElements > "u")
    return;
  ["ds-shortcut-card"].forEach(((e) => {
    e === "ds-shortcut-card" && (customElements.get(e) || customElements.define(e, bd));
  }));
}
const md = pd, gd = () => ".sc-ds-stat-h{display:block;font-family:var(--ds-font-family-sans)}.stat.sc-ds-stat{display:flex;flex-direction:column;gap:var(--ds-space-4);align-items:center;justify-content:center;box-sizing:border-box;height:100%;min-width:11rem;min-height:13.6875rem;padding:var(--ds-space-6) var(--ds-space-5);text-align:center;background:var(--ds-color-surface);border-radius:var(--ds-radius-sm)}@media (width < 48rem){.stat.sc-ds-stat{min-width:8rem;min-height:10rem;padding:var(--ds-space-5) var(--ds-space-4)}}.stat__value.sc-ds-stat{font-family:var(--ds-font-family-heading);font-size:var(--ds-font-size-5xl);font-weight:var(--ds-font-weight-black);line-height:var(--ds-font-line-height-tight);color:var(--ds-color-accent)}@media (width < 48rem){.stat__value.sc-ds-stat{font-size:var(--ds-font-size-4xl)}}.stat__label.sc-ds-stat{font-size:var(--ds-font-size-sm);font-weight:var(--ds-font-weight-regular);color:var(--ds-color-text-default);text-transform:uppercase;letter-spacing:var(--ds-font-letter-spacing-caps)}", vd = g(class extends m {
  constructor(e) {
    super(), e !== !1 && this.__registerHost();
  }
  value = "";
  label = "";
  render() {
    return a(p, { key: "ad2e59e2c7908418dd2cabc97c1cb427dfe6d6b8" }, a("div", { key: "344c800c6c6dc1e1795e3147ee1e7d5d3e882246", class: "stat" }, a("span", { key: "2b01a5198a9e71a8ad586ac060d5f6170b45a86a", class: "stat__value" }, this.value), a("span", { key: "ce55233f7e705c4ebbaf4c59a55aa131fa319c29", class: "stat__label" }, this.label)));
  }
  static get style() {
    return gd();
  }
}, [514, "ds-stat", { value: [1], label: [1] }]);
function _d() {
  if (typeof customElements > "u")
    return;
  ["ds-stat"].forEach(((e) => {
    e === "ds-stat" && (customElements.get(e) || customElements.define(e, vd));
  }));
}
const yd = _d, kd = () => '.sc-ds-steps-h{display:block;font-family:var(--ds-font-family-sans)}.steps.sc-ds-steps{display:flex;flex-direction:column;gap:0;padding:0;margin:0;list-style:none}.steps__item.sc-ds-steps{position:relative;display:flex;gap:var(--ds-space-3);padding-bottom:var(--ds-space-4)}.steps__item.sc-ds-steps:not(:last-child)::before{position:absolute;top:var(--ds-space-6);bottom:0;left:calc(var(--ds-space-6) / 2);width:var(--ds-size-border-width);content:"";background:var(--ds-color-border-strong)}.steps__marker.sc-ds-steps{display:inline-flex;flex-shrink:0;align-items:center;justify-content:center;width:var(--ds-space-6);height:var(--ds-space-6);font-size:var(--ds-font-size-sm);font-weight:var(--ds-font-weight-bold);color:var(--ds-color-link);background:var(--ds-color-surface);border:var(--ds-size-border-width) solid var(--ds-color-border-accent);border-radius:var(--ds-radius-huge)}.steps__body.sc-ds-steps{display:flex;flex-direction:column;min-width:0;gap:var(--ds-space-1);padding-top:var(--ds-space-1)}.steps__title.sc-ds-steps{margin:0;overflow-wrap:anywhere;font-size:var(--ds-font-size-md);font-weight:var(--ds-font-weight-bold);line-height:var(--ds-font-line-height-normal);color:var(--ds-color-text-default)}.steps__badge.sc-ds-steps{margin-inline-end:var(--ds-space-2);vertical-align:middle}.steps__description.sc-ds-steps{margin:0;overflow-wrap:anywhere;font-size:var(--ds-font-size-sm);line-height:var(--ds-font-line-height-normal);color:var(--ds-color-text-muted)}.steps__links.sc-ds-steps{display:flex;flex-direction:column;gap:var(--ds-space-1);align-items:flex-start;padding:0;margin:var(--ds-space-1) 0 0;list-style:none}.steps__sr-only.sc-ds-steps{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap;border:0}.steps__link.sc-ds-steps{display:inline-flex;gap:var(--ds-space-2);align-items:center;font-size:var(--ds-font-size-sm);font-weight:var(--ds-font-weight-semibold);color:var(--ds-color-link);text-decoration:underline}.steps__link.sc-ds-steps:focus-visible{outline:var(--ds-size-focus-ring-width) solid var(--ds-color-focus);outline-offset:2px;border-radius:var(--ds-radius-xsm)}.steps__link-icon.sc-ds-steps{width:var(--ds-size-icon-sm);height:var(--ds-size-icon-sm)}', xd = g(class extends m {
  constructor(e) {
    super(), e !== !1 && this.__registerHost();
  }
  items = "[]";
  headingLevel = "3";
  render() {
    const e = ri(this.items), r = `h${["2", "3", "4"].includes(this.headingLevel) ? this.headingLevel : "3"}`;
    return a(p, { key: "9fc9584968f76dffb8d76786a879131acadfafe5" }, a("ol", { key: "6873d61c07089fcfa47ac569fb5e6069a25171a0", class: "steps" }, e.map(((i, o) => {
      const n = i.links ?? [];
      return a("li", { class: "steps__item" }, a("span", { class: "steps__marker", "aria-hidden": "true" }, o + 1), a("div", { class: "steps__body" }, a(r, { class: "steps__title" }, i.badge && a("ds-badge", { class: "steps__badge", tone: i.badge.tone ?? "neutral", size: "sm" }, i.badge.label), i.title), i.description && a("p", { class: "steps__description" }, i.description), a("slot", { name: `description-${o + 1}` }), n.length > 0 && a("ul", { class: "steps__links" }, n.map(((d) => a("li", null, a("a", { class: "steps__link", href: d.href, ...d.external ? { target: "_blank", rel: "noopener noreferrer" } : {} }, a(f, { name: "external-link-solid", class: "steps__link-icon" }), d.label, d.external && a("span", { class: "steps__sr-only" }, " (abre em nova aba)"))))))));
    }))));
  }
  static get style() {
    return kd();
  }
}, [774, "ds-steps", { items: [1], headingLevel: [1, "heading-level"] }]);
function wd() {
  if (typeof customElements > "u")
    return;
  ["ds-steps", "ds-badge"].forEach(((e) => {
    switch (e) {
      case "ds-steps":
        customElements.get(e) || customElements.define(e, xd);
        break;
      case "ds-badge":
        customElements.get(e) || ce();
        break;
    }
  }));
}
const zd = wd, Cd = () => ".sc-ds-switch-h{display:block;font-family:var(--ds-font-family-sans)}.switch.sc-ds-switch{display:inline-flex;gap:var(--ds-space-3);align-items:center;min-height:var(--ds-size-control-sm);font-size:var(--ds-font-size-sm);font-weight:var(--ds-font-weight-semibold);color:var(--ds-color-text-default);cursor:pointer}.switch--label-start.sc-ds-switch{flex-direction:row-reverse;justify-content:flex-end}.switch--disabled.sc-ds-switch{cursor:not-allowed;opacity:var(--ds-opacity-50)}.switch__input.sc-ds-switch{position:absolute;width:1px;height:1px;margin:-1px;overflow:hidden;clip-path:inset(50%)}.switch__track.sc-ds-switch{position:relative;flex-shrink:0;width:var(--ds-spacing-40);height:var(--ds-spacing-24);background:var(--ds-color-surface-strong);border-radius:var(--ds-radius-huge);transition:background-color var(--ds-motion-duration-fast) ease}.switch__thumb.sc-ds-switch{position:absolute;top:2px;left:2px;display:inline-flex;align-items:center;justify-content:center;width:var(--ds-spacing-20);height:var(--ds-spacing-20);color:var(--ds-color-surface);background:var(--ds-color-text-default);border-radius:var(--ds-radius-huge);box-shadow:var(--ds-shadow-sm);transition:transform var(--ds-motion-duration-fast) ease,     background-color var(--ds-motion-duration-fast) ease,     color var(--ds-motion-duration-fast) ease}.switch__icon.sc-ds-switch{width:var(--ds-spacing-12);height:var(--ds-spacing-12)}.switch__icon--on.sc-ds-switch{display:none}.switch__input.sc-ds-switch:checked+.switch__track.sc-ds-switch{background:var(--ds-color-action-bg)}.switch__input.sc-ds-switch:checked+.switch__track.sc-ds-switch .switch__thumb.sc-ds-switch{color:var(--ds-color-action-bg);background:var(--ds-color-surface);transform:translateX(var(--ds-spacing-16))}.switch__input.sc-ds-switch:checked+.switch__track.sc-ds-switch .switch__icon--on.sc-ds-switch{display:block}.switch__input.sc-ds-switch:checked+.switch__track.sc-ds-switch .switch__icon--off.sc-ds-switch{display:none}.switch--sm.sc-ds-switch{font-size:var(--ds-font-size-xs)}.switch--sm.sc-ds-switch .switch__track.sc-ds-switch{width:var(--ds-spacing-32);height:calc(var(--ds-spacing-16) + var(--ds-spacing-2))}.switch--sm.sc-ds-switch .switch__thumb.sc-ds-switch{width:calc(var(--ds-spacing-12) + var(--ds-spacing-2));height:calc(var(--ds-spacing-12) + var(--ds-spacing-2))}.switch--sm.sc-ds-switch .switch__icon.sc-ds-switch{width:var(--ds-spacing-8);height:var(--ds-spacing-8)}.switch--sm.sc-ds-switch .switch__input.sc-ds-switch:checked+.switch__track.sc-ds-switch .switch__thumb.sc-ds-switch{transform:translateX(calc(var(--ds-spacing-12) + var(--ds-spacing-2)))}.switch__input.sc-ds-switch:focus-visible+.switch__track.sc-ds-switch{outline:var(--ds-size-focus-ring-width) solid var(--ds-color-focus);outline-offset:2px}@media (forced-colors: active){.switch__track.sc-ds-switch{border:var(--ds-size-border-width) solid ButtonText}.switch__thumb.sc-ds-switch{color:ButtonFace;background:ButtonText}.switch__input.sc-ds-switch:checked+.switch__track.sc-ds-switch{background:Highlight}.switch__input.sc-ds-switch:checked+.switch__track.sc-ds-switch .switch__thumb.sc-ds-switch{color:Highlight;background:HighlightText}}@media (prefers-reduced-motion: reduce){.switch__track.sc-ds-switch,.switch__thumb.sc-ds-switch{transition:none}}", $d = g(class extends m {
  constructor(e) {
    super(), e !== !1 && this.__registerHost(), this.dsChange = y(this, "dsChange");
  }
  name = "";
  value = "1";
  label;
  labelPosition = "end";
  size = "md";
  checked = !1;
  disabled = !1;
  inputId;
  dsChange;
  onChange = (e) => {
    this.checked = e.target.checked, this.dsChange.emit({ checked: this.checked, value: this.value });
  };
  render() {
    return a(p, { key: "b99de474fbafd3bcf864b19cd4b3f3d38918d057" }, a("label", { key: "731fabe94c7ae4db6eb035e42ac42cc04ba0bfbc", class: { switch: !0, "switch--disabled": this.disabled, "switch--label-start": this.labelPosition === "start", "switch--sm": this.size === "sm" } }, a("input", { key: "fe8e794283397f6e43178af66f1723f38ce0f39a", class: "switch__input", type: "checkbox", role: "switch", id: this.inputId, name: this.name, value: this.value, checked: this.checked, disabled: this.disabled, onChange: this.onChange }), a("span", { key: "de94cddecfacb9a70c3197d56086823c749e84c4", class: "switch__track", "aria-hidden": "true" }, a("span", { key: "0b552e3d6802979fa8076c0387ed71a573a4c4c9", class: "switch__thumb" }, a(f, { key: "d92802c2996e20cd947de6467ede41fb3dbb00de", name: "check", class: "switch__icon switch__icon--on" }), a(f, { key: "f43af24f0d210abadb0bd59a099198e6e4a59032", name: "close", class: "switch__icon switch__icon--off" }))), a("span", { key: "6b62b5582756b96a2b67cddd2a7a15d4492c1c77", class: "switch__label" }, this.label, a("slot", { key: "e93eea81d31ede7e41740e52621271977070ba81" }))));
  }
  static get style() {
    return Cd();
  }
}, [774, "ds-switch", { name: [1], value: [1], label: [1], labelPosition: [1, "label-position"], size: [1], checked: [1028], disabled: [4], inputId: [1, "input-id"] }]);
function Ld() {
  if (typeof customElements > "u")
    return;
  ["ds-switch"].forEach(((e) => {
    e === "ds-switch" && (customElements.get(e) || customElements.define(e, $d));
  }));
}
const Md = Ld, Hd = ["default", "muted", "filled", "soft", "accent"];
function Ed(s) {
  return s.tone !== void 0 && Hd.includes(s.tone) ? s.tone : s.filled === !0 ? "filled" : "default";
}
const Vd = () => ".sc-ds-tile-h{display:block;height:100%;font-family:var(--ds-font-family-sans)}.tile.sc-ds-tile{display:flex;gap:var(--ds-space-5);align-items:center;box-sizing:border-box;height:100%;min-height:4.4375rem;padding:var(--ds-space-4) var(--ds-space-5);font-size:var(--ds-font-size-sm);font-weight:var(--ds-font-weight-bold);color:var(--ds-color-text-default);text-decoration:none;background:var(--ds-color-surface);border:var(--ds-size-border-width) solid var(--ds-color-border);border-radius:var(--ds-radius-sm);transition:border-color var(--ds-motion-duration-fast) var(--ds-motion-easing-standard),     box-shadow var(--ds-motion-duration-base) var(--ds-motion-easing-standard),     transform var(--ds-motion-duration-base) var(--ds-motion-easing-standard)}.tile.sc-ds-tile:hover{border-color:var(--ds-color-border-accent);box-shadow:var(--ds-shadow-md);transform:translateY(-2px)}.tile.sc-ds-tile:focus-visible{outline:var(--ds-size-focus-ring-width) solid var(--ds-color-focus);outline-offset:2px}.tile__icon.sc-ds-tile{display:inline-flex;flex-shrink:0;color:var(--ds-color-text-default)}.tile__svg.sc-ds-tile{width:var(--ds-size-icon-xl);height:var(--ds-size-icon-xl)}.tile__text.sc-ds-tile{display:flex;flex-direction:column;gap:var(--ds-space-1);min-width:0}.tile__label.sc-ds-tile{line-height:var(--ds-font-line-height-tight)}.tile__description.sc-ds-tile{font-weight:var(--ds-font-weight-regular);color:var(--ds-color-text-muted)}.tile__link.sc-ds-tile{font-weight:var(--ds-font-weight-semibold);color:var(--ds-color-link);text-decoration:underline}.tile--vertical.sc-ds-tile{flex-direction:column;align-items:center;text-align:center}.tile--vertical.sc-ds-tile .tile__text.sc-ds-tile{align-items:center}.tile--muted.sc-ds-tile{background:var(--ds-color-surface-muted);border-color:var(--ds-color-surface-strong)}.tile--filled.sc-ds-tile{color:var(--ds-color-brand-fg);background:var(--ds-color-brand-bg);border-color:var(--ds-color-brand-border)}.tile--soft.sc-ds-tile{color:var(--ds-color-accent-soft-fg);background:var(--ds-color-accent-soft);border-color:var(--ds-color-accent-soft)}.tile--accent.sc-ds-tile{color:var(--ds-color-link)}.tile--accent.sc-ds-tile .tile__icon.sc-ds-tile{color:var(--ds-color-accent)}.tile--filled.sc-ds-tile .tile__icon.sc-ds-tile,.tile--filled.sc-ds-tile .tile__description.sc-ds-tile,.tile--filled.sc-ds-tile .tile__link.sc-ds-tile,.tile--soft.sc-ds-tile .tile__icon.sc-ds-tile,.tile--soft.sc-ds-tile .tile__description.sc-ds-tile,.tile--soft.sc-ds-tile .tile__link.sc-ds-tile{color:inherit}@media (width < 48rem){[narrow-vertical].sc-ds-tile-h .tile.sc-ds-tile{flex-direction:column;gap:var(--ds-space-2);justify-content:center;align-items:center;padding:var(--ds-space-4) var(--ds-space-3);text-align:center}[narrow-vertical].sc-ds-tile-h .tile__text.sc-ds-tile{align-items:center}}@media (prefers-reduced-motion: reduce){.tile.sc-ds-tile{transition:none}.tile.sc-ds-tile:hover{transform:none}}", Sd = g(class extends m {
  constructor(e) {
    super(), e !== !1 && this.__registerHost();
  }
  href = "#";
  icon;
  description;
  linkLabel;
  orientation = "horizontal";
  tone;
  filled = !1;
  narrowVertical = !1;
  render() {
    const e = Ed({ tone: this.tone, filled: this.filled });
    return a(p, { key: "fd25877071534e8d6e5fe043299faf0c6a8cfdaf" }, a("a", { key: "f37812f1ffb21d540919a568cbe3ba955bd94b3a", class: { tile: !0, "tile--vertical": this.orientation === "vertical", [`tile--${e}`]: e !== "default" }, href: this.href }, a("span", { key: "b04fbd7c7dd9af40bfa2e514dca4f112685c2b76", class: "tile__icon", "aria-hidden": "true" }, a(f, { key: "2e35aba6ab0cec48acfaab37c482c493dd77e44e", name: this.icon ?? "tag", class: "tile__svg" })), a("span", { key: "1b76ead7c74efa6725eeb3c5e99a8411270c86cf", class: "tile__text" }, a("span", { key: "b67534413f0476e9fd4e6bb1c5dd592c8adcf3c8", class: "tile__label" }, a("slot", { key: "fc179b89ab76aa2aa1fb130c3e5f2443bafdcab8" })), this.description && a("span", { key: "7a34c30a83d1b0ea95c4e00bdf7c6d1da6d86b1c", class: "tile__description" }, this.description), this.linkLabel && a("span", { key: "ff3e93a7dabe09d7804e8504eb00ad00ccd12c3e", class: "tile__link" }, this.linkLabel))));
  }
  static get style() {
    return Vd();
  }
}, [774, "ds-tile", { href: [1], icon: [1], description: [1], linkLabel: [1, "link-label"], orientation: [1], tone: [1], filled: [4], narrowVertical: [516, "narrow-vertical"] }]);
function Td() {
  if (typeof customElements > "u")
    return;
  ["ds-tile"].forEach(((e) => {
    e === "ds-tile" && (customElements.get(e) || customElements.define(e, Sd));
  }));
}
const Nd = Td;
function S(s, e) {
  const t = typeof s == "number" ? s : Number.parseFloat(String(s ?? ""));
  return Number.isFinite(t) ? t : e;
}
function se(s, e, t) {
  const r = Math.min(e, t), i = Math.max(e, t);
  return Math.min(i, Math.max(r, s));
}
function ut(s, e, t) {
  return t > e ? (se(s, e, t) - e) / (t - e) * 100 : 0;
}
function Ce(s, e) {
  const t = new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 2 }).format(s);
  return e === void 0 || e === "" ? t : e.includes("{value}") ? e.replace("{value}", t) : `${t}${e}`;
}
function Id(s, e, t, r) {
  const i = se(s, t, r), o = se(e, t, r);
  return i <= o ? { start: i, end: o } : { start: o, end: i };
}
function Ad(s, e, t, r, i) {
  return e === "start" ? { start: se(t, r, s.end), end: s.end } : { start: s.start, end: se(t, s.start, i) };
}
const Dd = () => '.sc-ds-range-h{--ds-range-thumb:1.25rem;--ds-range-track:0.25rem;display:block;min-width:0;font-family:var(--ds-font-family-sans)}.range.sc-ds-range{display:flex;flex-direction:column;gap:var(--ds-space-1)}.range__label.sc-ds-range{font-size:var(--ds-font-size-sm);font-weight:var(--ds-font-weight-semibold);color:var(--ds-color-text-default)}.range__label--hidden.sc-ds-range{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap;border:0}.range__slider.sc-ds-range{position:relative;height:var(--ds-range-thumb)}.range--with-value.sc-ds-range .range__slider.sc-ds-range{margin-top:var(--ds-space-6)}.range__track.sc-ds-range{position:absolute;top:50%;right:calc(var(--ds-range-thumb) / 2);left:calc(var(--ds-range-thumb) / 2);height:var(--ds-range-track);overflow:hidden;background:var(--ds-color-border);border-radius:var(--ds-radius-huge);transform:translateY(-50%)}.range__fill.sc-ds-range{position:absolute;top:0;bottom:0;left:calc(var(--ds-range-start) * 1%);width:calc((var(--ds-range-end) - var(--ds-range-start)) * 1%);background:var(--ds-color-action-bg);border-radius:inherit}.range__input.sc-ds-range{position:relative;z-index:1;display:block;width:100%;height:var(--ds-range-thumb);margin:0;appearance:none;cursor:pointer;background:transparent;border-radius:var(--ds-radius-huge)}.range__input.sc-ds-range:focus-visible{outline:var(--ds-size-focus-ring-width) solid var(--ds-color-focus);outline-offset:2px}.range__input.sc-ds-range::-webkit-slider-runnable-track{height:var(--ds-range-thumb);background:transparent}.range__input.sc-ds-range::-webkit-slider-thumb{box-sizing:border-box;width:var(--ds-range-thumb);height:var(--ds-range-thumb);appearance:none;cursor:grab;background:var(--ds-color-surface);border:calc(2 * var(--ds-size-border-width)) solid var(--ds-color-action-bg);border-radius:50%;box-shadow:var(--ds-shadow-sm);transition:border-color var(--ds-motion-duration-fast) var(--ds-motion-easing-standard)}.range__input.sc-ds-range::-moz-range-track{height:var(--ds-range-thumb);background:transparent}.range__input.sc-ds-range::-moz-range-thumb{box-sizing:border-box;width:var(--ds-range-thumb);height:var(--ds-range-thumb);cursor:grab;background:var(--ds-color-surface);border:calc(2 * var(--ds-size-border-width)) solid var(--ds-color-action-bg);border-radius:50%;box-shadow:var(--ds-shadow-sm);transition:border-color var(--ds-motion-duration-fast) var(--ds-motion-easing-standard)}.range__input.sc-ds-range:hover::-webkit-slider-thumb,.range__input.sc-ds-range:active::-webkit-slider-thumb{border-color:var(--ds-color-action-bg-hover)}.range__input.sc-ds-range:hover::-moz-range-thumb,.range__input.sc-ds-range:active::-moz-range-thumb{border-color:var(--ds-color-action-bg-hover)}.range--dual.sc-ds-range .range__input.sc-ds-range{position:absolute;top:0;left:0;pointer-events:none}.range--dual.sc-ds-range .range__input.sc-ds-range::-webkit-slider-thumb{pointer-events:auto}.range--dual.sc-ds-range .range__input.sc-ds-range::-moz-range-thumb{pointer-events:auto}.range__input--end.sc-ds-range{z-index:2}.range--start-top.sc-ds-range .range__input--start.sc-ds-range{z-index:3}.range__bubble.sc-ds-range{position:absolute;bottom:calc(100% + var(--ds-space-1));z-index:4;min-width:var(--ds-space-6);padding:0 var(--ds-space-2);font-size:var(--ds-font-size-xs);font-weight:var(--ds-font-weight-semibold);line-height:var(--ds-space-5);color:var(--ds-color-action-fg);text-align:center;white-space:nowrap;pointer-events:none;background:var(--ds-color-action-bg);border-radius:var(--ds-radius-xsm);transform:translateX(-50%)}.range__bubble.sc-ds-range::after{position:absolute;top:100%;left:50%;width:0;height:0;content:"";border:var(--ds-space-1) solid transparent;border-top-color:var(--ds-color-action-bg);transform:translateX(-50%)}.range__bubble--start.sc-ds-range{left:calc(     var(--ds-range-start) * 1% + (50 - var(--ds-range-start)) / 100 * var(--ds-range-thumb)   )}.range__bubble--end.sc-ds-range{left:calc(var(--ds-range-end) * 1% + (50 - var(--ds-range-end)) / 100 * var(--ds-range-thumb))}.range__scale.sc-ds-range{display:flex;justify-content:space-between;font-size:var(--ds-font-size-xs);color:var(--ds-color-text-muted)}.range--disabled.sc-ds-range .range__fill.sc-ds-range{background:var(--ds-color-border-strong)}.range--disabled.sc-ds-range .range__bubble.sc-ds-range{background:var(--ds-color-text-muted)}.range--disabled.sc-ds-range .range__bubble.sc-ds-range::after{border-top-color:var(--ds-color-text-muted)}.range--disabled.sc-ds-range .range__input.sc-ds-range,.range--disabled.sc-ds-range .range__input.sc-ds-range::-webkit-slider-thumb{cursor:not-allowed;border-color:var(--ds-color-border-strong)}.range--disabled.sc-ds-range .range__input.sc-ds-range::-moz-range-thumb{cursor:not-allowed;border-color:var(--ds-color-border-strong)}@media (forced-colors: active){.range__track.sc-ds-range{forced-color-adjust:none;background:GrayText}.range__fill.sc-ds-range{background:Highlight}.range__bubble.sc-ds-range{forced-color-adjust:none;color:HighlightText;background:Highlight}.range__bubble.sc-ds-range::after{border-top-color:Highlight}}@media (prefers-reduced-motion: reduce){.range__input.sc-ds-range::-webkit-slider-thumb{transition:none}.range__input.sc-ds-range::-moz-range-thumb{transition:none}}', jd = g(class extends m {
  constructor(e) {
    super(), e !== !1 && this.__registerHost(), this.dsInput = y(this, "dsInput"), this.dsChange = y(this, "dsChange");
  }
  name = "";
  label = "";
  hideLabel = !1;
  min = 0;
  max = 100;
  step = 1;
  value;
  dual = !1;
  valueStart;
  valueEnd;
  nameStart = "";
  nameEnd = "";
  startLabel = "Início";
  endLabel = "Fim";
  disabled = !1;
  showValue = !0;
  hideScale = !1;
  format;
  inputId = "ds-range";
  dsInput;
  dsChange;
  limits() {
    const e = S(this.min, 0), t = S(this.max, 100);
    return { min: Math.min(e, t), max: Math.max(e, t) };
  }
  single() {
    const { min: e, max: t } = this.limits();
    return se(S(this.value, e), e, t);
  }
  pair() {
    const { min: e, max: t } = this.limits();
    return Id(S(this.valueStart, e), S(this.valueEnd, t), e, t);
  }
  detail() {
    if (!this.dual) return { value: this.single() };
    const { start: e, end: t } = this.pair();
    return { value: t, start: e, end: t };
  }
  onSingleInput = (e) => {
    const { min: t } = this.limits();
    this.value = S(e.target.value, t), this.dsInput.emit(this.detail());
  };
  onDualInput = (e, t) => {
    const r = t.target, { min: i, max: o } = this.limits(), n = Ad(this.pair(), e, S(r.value, i), i, o), d = e === "start" ? n.start : n.end;
    String(d) !== r.value && (r.value = String(d)), this.valueStart = n.start, this.valueEnd = n.end, this.dsInput.emit(this.detail());
  };
  onChange = () => {
    this.dsChange.emit(this.detail());
  };
  bubble(e, t) {
    return this.showValue ? a("span", { class: { range__bubble: !0, [`range__bubble--${e}`]: !0 }, "aria-hidden": "true" }, Ce(t, this.format)) : null;
  }
  input(e, t, r, i, o) {
    const { min: n, max: d } = this.limits(), l = e === "single" ? this.onSingleInput : (c) => this.onDualInput(e === "start" ? "start" : "end", c);
    return a("input", { class: { range__input: !0, [`range__input--${e}`]: !0 }, type: "range", id: t, name: r === "" ? void 0 : r, min: n, max: d, step: S(this.step, 1), value: i, disabled: this.disabled, "aria-label": o, "aria-valuetext": Ce(i, this.format), onInput: l, onChange: this.onChange });
  }
  render() {
    const { min: e, max: t } = this.limits(), r = `${this.inputId}-label`, i = { range__label: !0, "range__label--hidden": this.hideLabel }, o = this.dual ? this.pair() : { start: e, end: this.single() }, n = ut(o.start, e, t), d = ut(o.end, e, t), l = this.dual && o.start === o.end && n > 50;
    return a(p, { key: "9794a540349236b5489d5a97bef7d3f124c65a77" }, a("div", { key: "3bdfe4cf238e261dab2f71140a058932fb2ee79b", class: { range: !0, "range--dual": this.dual, "range--disabled": this.disabled, "range--with-value": this.showValue, "range--start-top": l }, role: this.dual ? "group" : void 0, "aria-labelledby": this.dual ? r : void 0 }, this.dual ? a("span", { class: i, id: r }, this.label) : a("label", { class: i, id: r, htmlFor: this.inputId }, this.label), a("div", { key: "ae0766ba43c3f4541e5e1628f1693917ddd68aad", class: "range__slider", style: { "--ds-range-start": String(n), "--ds-range-end": String(d) } }, a("span", { key: "916dd3de227c58b7899b8dd356d50131859f7a0f", class: "range__track", "aria-hidden": "true" }, a("span", { key: "58625d70f3cd43fdb9e8643edded97b012a0c62f", class: "range__fill" })), this.dual ? [this.input("start", `${this.inputId}-start`, this.nameStart, o.start, `${this.label}: ${this.startLabel}`), this.input("end", `${this.inputId}-end`, this.nameEnd, o.end, `${this.label}: ${this.endLabel}`), this.bubble("start", o.start), this.bubble("end", o.end)] : [this.input("single", this.inputId, this.name, o.end, void 0), this.bubble("end", o.end)]), !this.hideScale && a("span", { key: "6e61ff4c497f397c903163ed6fadbedcb345978a", class: "range__scale", "aria-hidden": "true" }, a("span", { key: "7a2c2fa09e5fafb0ee2ecb7fb7c25d95460cdf4a" }, Ce(e, this.format)), a("span", { key: "392fa3eba6f56cded024b5af410d0750650d17c5" }, Ce(t, this.format)))));
  }
  static get style() {
    return Dd();
  }
}, [514, "ds-range", { name: [1], label: [1], hideLabel: [4, "hide-label"], min: [2], max: [2], step: [2], value: [1026], dual: [4], valueStart: [1026, "value-start"], valueEnd: [1026, "value-end"], nameStart: [1, "name-start"], nameEnd: [1, "name-end"], startLabel: [1, "start-label"], endLabel: [1, "end-label"], disabled: [4], showValue: [4, "show-value"], hideScale: [4, "hide-scale"], format: [1], inputId: [1, "input-id"] }]);
function Fd() {
  if (typeof customElements > "u")
    return;
  ["ds-range"].forEach(((e) => {
    e === "ds-range" && (customElements.get(e) || customElements.define(e, jd));
  }));
}
const Od = Fd, Zd = ["info", "warning", "error", "success"];
function As(s) {
  return typeof s == "string" && Zd.includes(s) ? s : void 0;
}
const qd = { info: "info-solid", warning: "alert-triangle", error: "alert-circle-solid", success: "check-circle" };
function Pd(s) {
  return s === void 0 ? void 0 : qd[s];
}
function ks(...s) {
  const e = s.filter(((t) => typeof t == "string" && t !== ""));
  return e.length === 0 ? void 0 : e.join(" ");
}
function ft(s) {
  if (!Number.isFinite(s)) return 0;
  const e = String(s), t = /e-(\d+)$/.exec(e);
  if (t !== null) return Number.parseInt(t[1] ?? "0", 10);
  const r = e.indexOf(".");
  return r === -1 ? 0 : e.length - r - 1;
}
function Wd(s) {
  const e = Math.abs(S(s.step, 1)) || 1, t = s.min === void 0 ? void 0 : S(s.min, 0), r = s.max === void 0 ? void 0 : S(s.max, 0), i = s.value === void 0 || String(s.value).trim() === "", o = i ? t ?? 0 : S(s.value, t ?? 0), n = i && s.direction > 0 && t !== void 0 ? o : o + s.direction * e, d = Math.max(ft(e), ft(o)), l = Number(n.toFixed(Math.min(d, 20)));
  return se(l, t ?? Number.NEGATIVE_INFINITY, r ?? Number.POSITIVE_INFINITY);
}
function Bd(s, e, t) {
  if (e === void 0) return !1;
  const r = S(e, Number.NaN);
  if (!Number.isFinite(r) || s === void 0 || String(s).trim() === "") return !1;
  const i = S(s, Number.NaN);
  return Number.isFinite(i) ? t > 0 ? i >= r : i <= r : !1;
}
const Rd = () => ".sc-ds-number-input-h{display:block;min-width:0;font-family:var(--ds-font-family-sans)}.number.sc-ds-number-input{display:flex;flex-direction:column;gap:var(--ds-space-1)}.number__label.sc-ds-number-input{font-size:var(--ds-font-size-md);font-weight:var(--ds-font-weight-semibold);line-height:var(--ds-font-line-height-24);color:var(--ds-color-text-default)}.number__label--hidden.sc-ds-number-input{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap;border:0}.number__field.sc-ds-number-input{display:inline-flex;align-items:stretch;min-height:var(--ds-size-control-md);overflow:hidden;background:var(--ds-color-surface);border:var(--ds-size-border-width) solid var(--ds-color-border-strong);border-radius:var(--ds-radius-sm);transition:border-color var(--ds-motion-duration-fast) var(--ds-motion-easing-standard)}.number--lg.sc-ds-number-input .number__field.sc-ds-number-input{min-height:var(--ds-size-control-lg)}.number__field.sc-ds-number-input:hover{border-color:var(--ds-color-accent)}.number__field.sc-ds-number-input:focus-within{border-color:var(--ds-color-accent);outline:var(--ds-size-focus-ring-width) solid var(--ds-color-focus);outline-offset:2px}.number--filled.sc-ds-number-input .number__field.sc-ds-number-input{background:var(--ds-color-surface-muted);border-color:transparent}.number__input.sc-ds-number-input{flex:1 1 auto;min-width:0;padding:0 var(--ds-space-3);font:inherit;font-size:var(--ds-font-size-md);color:var(--ds-color-text-default);background:transparent;border:0;border-radius:0;outline:none;box-shadow:none}.number__input.sc-ds-number-input::placeholder{color:var(--ds-color-text-muted)}.number--hydrated.sc-ds-number-input .number__input.sc-ds-number-input{appearance:textfield}.number--hydrated.sc-ds-number-input .number__input.sc-ds-number-input::-webkit-inner-spin-button,.number--hydrated.sc-ds-number-input .number__input.sc-ds-number-input::-webkit-outer-spin-button{margin:0;appearance:none}.number__controls.sc-ds-number-input{display:flex;flex:0 0 auto;flex-direction:column;border-left:var(--ds-size-border-width) solid var(--ds-color-border)}.number__step.sc-ds-number-input{display:inline-flex;flex:1 1 50%;align-items:center;justify-content:center;width:var(--ds-size-control-sm);padding:0;color:var(--ds-color-text-default);cursor:pointer;background:transparent;border:0;transition:background-color var(--ds-motion-duration-fast) var(--ds-motion-easing-standard)}.number__step.sc-ds-number-input+.number__step.sc-ds-number-input{border-top:var(--ds-size-border-width) solid var(--ds-color-border)}.number__step.sc-ds-number-input:hover:not(:disabled){color:var(--ds-color-action-bg);background:var(--ds-color-surface-muted)}.number__step.sc-ds-number-input:focus-visible{outline:var(--ds-size-focus-ring-width) solid var(--ds-color-focus);outline-offset:-3px}.number__step.sc-ds-number-input:disabled{color:var(--ds-color-text-muted);cursor:not-allowed}.number__step-icon.sc-ds-number-input{width:var(--ds-size-icon-sm);height:var(--ds-size-icon-sm)}.number__help.sc-ds-number-input{display:inline-flex;gap:var(--ds-space-1);align-items:center;font-size:var(--ds-font-size-xs);color:var(--ds-color-text-muted)}.number__help-icon.sc-ds-number-input{flex-shrink:0;width:var(--ds-size-icon-sm);height:var(--ds-size-icon-sm)}.number--info.sc-ds-number-input .number__field.sc-ds-number-input{border-color:var(--ds-color-status-info-fg)}.number--info.sc-ds-number-input .number__help.sc-ds-number-input{color:var(--ds-color-status-info-fg)}.number--warning.sc-ds-number-input .number__field.sc-ds-number-input{border-color:var(--ds-color-status-warning-fg)}.number--warning.sc-ds-number-input .number__help.sc-ds-number-input{color:var(--ds-color-status-warning-fg)}.number--error.sc-ds-number-input .number__field.sc-ds-number-input{border-color:var(--ds-color-status-danger-fg)}.number--error.sc-ds-number-input .number__help.sc-ds-number-input{color:var(--ds-color-status-danger-fg)}.number--success.sc-ds-number-input .number__field.sc-ds-number-input{border-color:var(--ds-color-status-success-fg)}.number--success.sc-ds-number-input .number__help.sc-ds-number-input{color:var(--ds-color-status-success-fg)}.number--disabled.sc-ds-number-input .number__field.sc-ds-number-input{color:var(--ds-color-text-muted);cursor:not-allowed;background:var(--ds-color-surface-muted);border-color:var(--ds-color-border)}.number--disabled.sc-ds-number-input .number__input.sc-ds-number-input{color:var(--ds-color-text-muted);cursor:not-allowed}@media (prefers-reduced-motion: reduce){.number__field.sc-ds-number-input,.number__step.sc-ds-number-input{transition:none}}", Ud = g(class extends m {
  constructor(e) {
    super(), e !== !1 && this.__registerHost(), this.dsInput = y(this, "dsInput"), this.dsChange = y(this, "dsChange");
  }
  name = "";
  label = "";
  hideLabel = !1;
  value = "";
  min;
  max;
  step = 1;
  placeholder;
  required = !1;
  disabled = !1;
  size = "lg";
  appearance = "outline";
  incrementLabel = "Aumentar";
  decrementLabel = "Diminuir";
  help;
  status;
  inputId = "ds-number-input";
  dsInput;
  dsChange;
  hydrated = !1;
  input;
  componentDidLoad() {
    this.hydrated = !0;
  }
  detail() {
    const e = S(this.value, Number.NaN);
    return { value: this.value, number: Number.isFinite(e) ? e : null };
  }
  onInput = (e) => {
    this.value = e.target.value, this.dsInput.emit(this.detail());
  };
  onChange = () => {
    this.dsChange.emit(this.detail());
  };
  stepBy(e) {
    const t = Wd({ value: this.value, step: this.step, min: this.min, max: this.max, direction: e });
    this.value = String(t), this.input !== void 0 && (this.input.value = this.value), this.dsInput.emit(this.detail()), this.dsChange.emit(this.detail());
  }
  stepButton(e) {
    const t = e > 0 ? this.max : this.min;
    return a("button", { class: { number__step: !0, [`number__step--${e > 0 ? "up" : "down"}`]: !0 }, type: "button", tabIndex: -1, "aria-label": e > 0 ? this.incrementLabel : this.decrementLabel, disabled: this.disabled || Bd(this.value, t, e), onClick: () => this.stepBy(e) }, a(f, { name: e > 0 ? "chevron-up" : "chevron-down", class: "number__step-icon" }));
  }
  render() {
    const e = As(this.status), t = `${this.inputId}-help`, r = this.help !== void 0 && this.help !== "", i = Pd(e);
    return a(p, { key: "c202e2c9cb430f3472123746976e1dd05b3a98df" }, a("div", { key: "ab6ec397a233355e9d502e4cd9aae48dbddd233f", class: { number: !0, [`number--${this.size === "lg" ? "lg" : "md"}`]: !0, "number--filled": this.appearance === "filled", "number--hydrated": this.hydrated, "number--disabled": this.disabled, [`number--${e}`]: e !== void 0 } }, a("label", { key: "e5fd59a6b5c54e883cd4fbbae54043f902724742", class: { number__label: !0, "number__label--hidden": this.hideLabel }, htmlFor: this.inputId }, this.label), a("span", { key: "ab35ff54eee585a4c0aae7b4d11c743a62ea0d3f", class: "number__field" }, a("input", { key: "ed26ab0cbd8cfe7b4ca830104885c8f6ad90afa8", class: "number__input", type: "number", inputmode: "decimal", id: this.inputId, name: this.name === "" ? void 0 : this.name, value: this.value, min: this.min, max: this.max, step: this.step, placeholder: this.placeholder, required: this.required, disabled: this.disabled, "aria-invalid": e === "error" ? "true" : void 0, "aria-describedby": ks(r && t), onInput: this.onInput, onChange: this.onChange, ref: (o) => this.input = o }), this.hydrated && a("span", { key: "e5942c8d8a17f67a4ba506f611828a9eab691bbb", class: "number__controls" }, this.stepButton(1), this.stepButton(-1))), r && a("span", { key: "68c57d37177bb729ce4d5b21578aba4d4f58f96a", class: "number__help", id: t }, i !== void 0 && a(f, { key: "f673d86dd28610c05f02bcf595cd12d67e0eb761", name: i, class: "number__help-icon" }), this.help)));
  }
  static get style() {
    return Rd();
  }
}, [514, "ds-number-input", { name: [1], label: [1], hideLabel: [4, "hide-label"], value: [1025], min: [2], max: [2], step: [2], placeholder: [1], required: [4], disabled: [4], size: [1], appearance: [1], incrementLabel: [1, "increment-label"], decrementLabel: [1, "decrement-label"], help: [1], status: [1], inputId: [1, "input-id"], hydrated: [32] }]);
function Kd() {
  if (typeof customElements > "u")
    return;
  ["ds-number-input"].forEach(((e) => {
    e === "ds-number-input" && (customElements.get(e) || customElements.define(e, Ud));
  }));
}
const Yd = Kd;
function Gd(s) {
  const e = typeof s == "number" ? s : Number.parseInt(String(s ?? ""), 10);
  return Number.isInteger(e) && e >= 1 && e <= 12 ? e : 6;
}
function _a(s, e) {
  const t = e ? /[^a-z0-9]/gi : /\D/g, r = s.replace(t, "");
  return e ? r.toUpperCase() : r;
}
function Ee(s, e) {
  const t = _a(s ?? "", e.alphanumeric).slice(0, e.length);
  return Array.from({ length: e.length }, ((r, i) => t[i] ?? ""));
}
function ht(s, e, t, r) {
  const i = r.length, o = Math.min(Math.max(e, 0), i - 1), n = [...Ee(s.join(""), r)];
  for (let c = 0; c < i; c += 1) n[c] = s[c] ?? "";
  const d = _a(t, r.alphanumeric);
  if (d === "")
    return n[o] = "", { chars: n, next: o };
  let l = o;
  for (const c of d) {
    if (l >= i) break;
    n[l] = c, l += 1;
  }
  return { chars: n, next: Math.min(l, i - 1) };
}
function $e(s) {
  return s.join("");
}
function Xd(s, e) {
  return s.length === e && s.every(((t) => t !== ""));
}
function Jd(s, e, t) {
  const r = e - 1;
  switch (t) {
    case "ArrowLeft":
      return Math.max(0, s - 1);
    case "ArrowRight":
      return Math.min(r, s + 1);
    case "Home":
      return 0;
    case "End":
      return r;
    default:
      return s;
  }
}
const Qd = () => ".sc-ds-code-input-h{display:block;min-width:0;font-family:var(--ds-font-family-sans)}.code.sc-ds-code-input{display:flex;flex-direction:column;gap:var(--ds-space-1)}.code__label.sc-ds-code-input{font-size:var(--ds-font-size-sm);font-weight:var(--ds-font-weight-semibold);color:var(--ds-color-text-default)}.code__label--hidden.sc-ds-code-input{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap;border:0}.code__boxes.sc-ds-code-input{display:flex;gap:var(--ds-space-2)}.code__box.sc-ds-code-input{flex:1 1 0;min-width:0;max-width:var(--ds-size-control-lg);aspect-ratio:1;padding:0;font:inherit;font-size:var(--ds-font-size-lg);font-weight:var(--ds-font-weight-semibold);color:var(--ds-color-text-default);text-align:center;background:var(--ds-color-surface);border:var(--ds-size-border-width) solid var(--ds-color-border-strong);border-radius:var(--ds-radius-sm);transition:border-color var(--ds-motion-duration-fast) var(--ds-motion-easing-standard)}.code__box.sc-ds-code-input::placeholder{color:var(--ds-color-text-muted)}.code__box.sc-ds-code-input:hover{border-color:var(--ds-color-accent)}.code__box.sc-ds-code-input:focus-visible{border-color:var(--ds-color-accent);outline:var(--ds-size-focus-ring-width) solid var(--ds-color-focus);outline-offset:2px}.code--info.sc-ds-code-input .code__box.sc-ds-code-input{border-color:var(--ds-color-status-info-fg)}.code--warning.sc-ds-code-input .code__box.sc-ds-code-input{border-color:var(--ds-color-status-warning-fg)}.code--error.sc-ds-code-input .code__box.sc-ds-code-input{border-color:var(--ds-color-status-danger-fg)}.code--success.sc-ds-code-input .code__box.sc-ds-code-input{border-color:var(--ds-color-status-success-fg)}.code--disabled.sc-ds-code-input .code__box.sc-ds-code-input{color:var(--ds-color-text-muted);cursor:not-allowed;background:var(--ds-color-surface-muted);border-color:var(--ds-color-border)}@media (prefers-reduced-motion: reduce){.code__box.sc-ds-code-input{transition:none}}", ec = g(class extends m {
  constructor(e) {
    super(), e !== !1 && this.__registerHost(), this.dsChange = y(this, "dsChange");
  }
  name = "";
  label = "Código de verificação";
  hideLabel = !1;
  length = 6;
  value = "";
  disabled = !1;
  status;
  alphanumeric = !1;
  inputId = "ds-code-input";
  dsChange;
  chars = [];
  hydrated = !1;
  boxes = [];
  componentWillLoad() {
    this.chars = Ee(this.value, this.options());
  }
  componentDidLoad() {
    this.hydrated = !0;
  }
  onValueChange(e) {
    $e(this.chars) !== e && (this.chars = Ee(e, this.options()));
  }
  onOptionsChange() {
    this.chars = Ee($e(this.chars), this.options());
  }
  options() {
    return { length: Gd(this.length), alphanumeric: this.alphanumeric };
  }
  commit(e, t) {
    this.chars = e, this.value = $e(e), e.forEach(((r, i) => {
      const o = this.boxes[i];
      o !== void 0 && o.value !== r && (o.value = r);
    })), this.focusBox(t), this.dsChange.emit({ value: this.value, complete: Xd(e, this.options().length) });
  }
  focusBox(e) {
    const t = this.boxes[e];
    t !== void 0 && (t.focus(), t.select());
  }
  onInput = (e, t) => {
    const r = t.target, i = ht(this.chars, e, r.value, this.options());
    this.commit(i.chars, i.next);
  };
  onPaste = (e, t) => {
    const r = t.clipboardData?.getData("text") ?? "";
    if (r === "") return;
    t.preventDefault();
    const i = ht(this.chars, e, r, this.options());
    this.commit(i.chars, i.next);
  };
  onKeyDown = (e, t) => {
    const { length: r } = this.options();
    if (t.key === "Backspace" && (this.chars[e] ?? "") === "" && e > 0) {
      t.preventDefault();
      const o = [...this.chars];
      o[e - 1] = "", this.commit(o, e - 1);
      return;
    }
    const i = Jd(e, r, t.key);
    i !== e && (t.preventDefault(), this.focusBox(i));
  };
  onFocus = (e) => {
    e.target.select();
  };
  render() {
    const { length: e, alphanumeric: t } = this.options(), r = As(this.status), i = `${this.inputId}-label`, o = t ? "caractere" : "dígito", n = this.name !== "";
    return a(p, { key: "8c50fe8cf6aabe2dd3c4a0e501b2af7ff820f3d8" }, a("div", { key: "22c1d5e6483142a43d8746b5800c08ddfe7248f0", class: { code: !0, "code--disabled": this.disabled, [`code--${r}`]: r !== void 0 }, role: "group", "aria-labelledby": i }, a("span", { key: "631208fad894ebe6163071732fc123b9b71455a1", class: { code__label: !0, "code__label--hidden": this.hideLabel }, id: i }, this.label), a("span", { key: "cdf92d2c0523e62dce10f5a7cd6aaa0f651e6d62", class: "code__boxes" }, Array.from({ length: e }, ((d, l) => a("input", { class: "code__box", type: "text", inputmode: t ? "text" : "numeric", pattern: t ? "[A-Za-z0-9]*" : "[0-9]*", autocomplete: l === 0 ? "one-time-code" : "off", autocapitalize: t ? "characters" : "off", maxLength: this.hydrated ? void 0 : 1, id: l === 0 ? this.inputId : `${this.inputId}-${l + 1}`, name: n && !this.hydrated ? `${this.name}[]` : void 0, value: this.chars[l] ?? "", placeholder: "-", disabled: this.disabled, "aria-label": `${this.label}: ${o} ${l + 1} de ${e}`, "aria-invalid": r === "error" ? "true" : void 0, onInput: (c) => this.onInput(l, c), onPaste: (c) => this.onPaste(l, c), onKeyDown: (c) => this.onKeyDown(l, c), onFocus: this.onFocus, ref: (c) => this.boxes[l] = c })))), n && this.hydrated && a("input", { key: "b9127f57e07e6b9ad2f837f8d184028f58aedbde", type: "hidden", name: this.name, value: $e(this.chars) })));
  }
  static get watchers() {
    return { value: [{ onValueChange: 0 }], length: [{ onOptionsChange: 0 }], alphanumeric: [{ onOptionsChange: 0 }] };
  }
  static get style() {
    return Qd();
  }
}, [514, "ds-code-input", { name: [1], label: [1], hideLabel: [4, "hide-label"], length: [2], value: [1025], disabled: [4], status: [1], alphanumeric: [4], inputId: [1, "input-id"], chars: [32], hydrated: [32] }, void 0, { value: [{ onValueChange: 0 }], length: [{ onOptionsChange: 0 }], alphanumeric: [{ onOptionsChange: 0 }] }]);
function sc() {
  if (typeof customElements > "u")
    return;
  ["ds-code-input"].forEach(((e) => {
    e === "ds-code-input" && (customElements.get(e) || customElements.define(e, ec));
  }));
}
const tc = sc, bt = ["B", "KB", "MB", "GB", "TB"];
function De(s) {
  if (!Number.isFinite(s) || s < 0) return "";
  let e = s, t = 0;
  for (; e >= 1024 && t < bt.length - 1; )
    e /= 1024, t += 1;
  const r = t === 0 || e >= 10 ? 0 : 1;
  return `${new Intl.NumberFormat("pt-BR", { maximumFractionDigits: r }).format(e)} ${bt[t]}`;
}
const pt = { "image/jpeg": "jpg", "application/pdf": "pdf", "text/plain": "txt", "application/msword": "doc", "application/vnd.openxmlformats-officedocument.wordprocessingml.document": "docx", "application/vnd.ms-excel": "xls", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": "xlsx", "application/vnd.ms-powerpoint": "ppt", "application/vnd.openxmlformats-officedocument.presentationml.presentation": "pptx", "image/*": "imagens", "video/*": "vídeos", "audio/*": "áudios" };
function ac(s) {
  const e = [];
  for (const t of (s ?? "").split(",")) {
    const r = t.trim().toLowerCase();
    if (r === "") continue;
    let i;
    r.startsWith(".") ? i = r.slice(1) : r in pt ? i = pt[r] : r.includes("/") && !r.endsWith("*") && (i = r.split("/")[1]), i !== void 0 && i !== "" && !e.includes(i) && e.push(i);
  }
  return e;
}
function rc(s) {
  const e = [], t = ac(s.accept);
  return t.length > 0 && e.push(`Formatos aceitos: ${t.join(", ")}`), s.maxSize !== void 0 && Number.isFinite(s.maxSize) && s.maxSize > 0 && e.push(`tamanho máximo ${De(s.maxSize)}`), e.length === 0 ? void 0 : e.join("; ");
}
function ic(s, e) {
  const t = (e ?? "").split(",").map(((o) => o.trim().toLowerCase())).filter(((o) => o !== ""));
  if (t.length === 0) return !0;
  const r = s.name.toLowerCase(), i = s.type.toLowerCase();
  return t.some(((o) => o.startsWith(".") ? r.endsWith(o) : o.endsWith("/*") ? i.startsWith(o.slice(0, -1)) : i === o));
}
function oc(s, e) {
  if (!ic(s, e.accept)) return "type";
  if (e.maxSize !== void 0 && e.maxSize > 0 && s.size > e.maxSize) return "size";
}
function mt(s, e) {
  return s === "size" && e.maxSize !== void 0 ? `Arquivo maior que ${De(e.maxSize)}` : s === "size" ? "Arquivo grande demais" : "Formato não aceito";
}
function nc(s) {
  const e = [];
  for (const t of C(s)) {
    if (typeof t.name != "string" || t.name.trim() === "") continue;
    const r = typeof t.size == "number" && Number.isFinite(t.size) ? t.size : void 0, i = typeof t.progress == "number" && Number.isFinite(t.progress) ? Math.min(100, Math.max(0, t.progress)) : void 0, o = t.status === "uploading" || t.status === "done" || t.status === "error" ? t.status : void 0, n = typeof t.message == "string" && t.message !== "" ? t.message : void 0;
    e.push({ name: t.name, ...r === void 0 ? {} : { size: r }, ...i === void 0 ? {} : { progress: i }, ...o === void 0 ? {} : { status: o }, ...n === void 0 ? {} : { message: n } });
  }
  return e;
}
function dc(s) {
  const e = /^(.*?)\[([^\]]+)\](.*)$/.exec(s);
  return e === null ? { before: s, action: "", after: "" } : { before: e[1] ?? "", action: e[2] ?? "", after: e[3] ?? "" };
}
const cc = () => ".sc-ds-file-drop-h{display:block;min-width:0;font-family:var(--ds-font-family-sans)}.file.sc-ds-file-drop{display:flex;flex-direction:column;gap:var(--ds-space-2)}.file__label.sc-ds-file-drop{font-size:var(--ds-font-size-sm);font-weight:var(--ds-font-weight-semibold);color:var(--ds-color-text-default)}.file__zone.sc-ds-file-drop{position:relative;display:flex;flex-direction:column;gap:var(--ds-space-2);align-items:center;padding:var(--ds-space-6) var(--ds-space-4);text-align:center;cursor:pointer;background:var(--ds-color-surface);border:calc(2 * var(--ds-size-border-width)) dashed var(--ds-color-border-strong);border-radius:var(--ds-radius-sm);transition:border-color var(--ds-motion-duration-fast) var(--ds-motion-easing-standard),     background-color var(--ds-motion-duration-fast) var(--ds-motion-easing-standard)}.file__zone.sc-ds-file-drop:hover,.file--dragging.sc-ds-file-drop .file__zone.sc-ds-file-drop{background:var(--ds-color-surface-tint);border-color:var(--ds-color-accent)}.file__zone.sc-ds-file-drop:focus-within{border-color:var(--ds-color-accent);outline:var(--ds-size-focus-ring-width) solid var(--ds-color-focus);outline-offset:2px}.file__input.sc-ds-file-drop{position:absolute;width:1px;height:1px;overflow:hidden;white-space:nowrap;clip-path:inset(50%)}.file__icon.sc-ds-file-drop{width:var(--ds-size-icon-2xl);height:var(--ds-size-icon-2xl);color:var(--ds-color-action-bg)}.file__prompt.sc-ds-file-drop{font-size:var(--ds-font-size-md);color:var(--ds-color-text-default)}.file__action.sc-ds-file-drop{color:var(--ds-color-link);text-decoration:underline;text-underline-offset:0.15em}.file__hint.sc-ds-file-drop{font-size:var(--ds-font-size-xs);color:var(--ds-color-text-muted)}.file__list.sc-ds-file-drop{display:flex;flex-direction:column;gap:var(--ds-space-2);padding:0;margin:0;list-style:none}.file__item.sc-ds-file-drop{display:flex;gap:var(--ds-space-3);align-items:center;min-width:0;padding:var(--ds-space-3);background:var(--ds-color-surface);border:var(--ds-size-border-width) solid var(--ds-color-border);border-radius:var(--ds-radius-sm)}.file__item-icon.sc-ds-file-drop{flex-shrink:0;width:var(--ds-size-icon-md);height:var(--ds-size-icon-md);color:var(--ds-color-action-bg)}.file__item-body.sc-ds-file-drop{display:flex;flex:1 1 auto;flex-direction:column;gap:var(--ds-space-1);min-width:0}.file__item-name.sc-ds-file-drop{overflow:hidden;font-size:var(--ds-font-size-sm);font-weight:var(--ds-font-weight-semibold);color:var(--ds-color-text-default);text-overflow:ellipsis;white-space:nowrap}.file__item-meta.sc-ds-file-drop{font-size:var(--ds-font-size-xs);color:var(--ds-color-text-muted)}.file__progress.sc-ds-file-drop{width:100%;height:var(--ds-space-1);appearance:none;accent-color:var(--ds-color-action-bg);background:var(--ds-color-border);border:0;border-radius:var(--ds-radius-huge)}.file__progress.sc-ds-file-drop::-webkit-progress-bar{background:var(--ds-color-border);border-radius:var(--ds-radius-huge)}.file__progress.sc-ds-file-drop::-webkit-progress-value{background:var(--ds-color-action-bg);border-radius:var(--ds-radius-huge)}.file__progress.sc-ds-file-drop::-moz-progress-bar{background:var(--ds-color-action-bg);border-radius:var(--ds-radius-huge)}.file__item--error.sc-ds-file-drop{border-color:var(--ds-color-status-danger-fg)}.file__item--error.sc-ds-file-drop .file__item-icon.sc-ds-file-drop,.file__item--error.sc-ds-file-drop .file__item-meta.sc-ds-file-drop{color:var(--ds-color-status-danger-fg)}.file__remove.sc-ds-file-drop{display:inline-flex;flex-shrink:0;align-items:center;justify-content:center;width:var(--ds-size-control-sm);height:var(--ds-size-control-sm);padding:0;color:var(--ds-color-text-muted);cursor:pointer;background:transparent;border:0;border-radius:var(--ds-radius-huge)}.file__remove.sc-ds-file-drop:hover{color:var(--ds-color-text-default);background:var(--ds-color-surface-muted)}.file__remove.sc-ds-file-drop:focus-visible{outline:var(--ds-size-focus-ring-width) solid var(--ds-color-focus);outline-offset:-2px}.file__remove-icon.sc-ds-file-drop{width:var(--ds-size-icon-sm);height:var(--ds-size-icon-sm)}.file--info.sc-ds-file-drop .file__zone.sc-ds-file-drop{border-color:var(--ds-color-status-info-fg)}.file--info.sc-ds-file-drop .file__hint.sc-ds-file-drop{color:var(--ds-color-status-info-fg)}.file--warning.sc-ds-file-drop .file__zone.sc-ds-file-drop{border-color:var(--ds-color-status-warning-fg)}.file--warning.sc-ds-file-drop .file__hint.sc-ds-file-drop{color:var(--ds-color-status-warning-fg)}.file--error.sc-ds-file-drop .file__zone.sc-ds-file-drop{border-color:var(--ds-color-status-danger-fg)}.file--error.sc-ds-file-drop .file__hint.sc-ds-file-drop{color:var(--ds-color-status-danger-fg)}.file--success.sc-ds-file-drop .file__zone.sc-ds-file-drop{border-color:var(--ds-color-status-success-fg)}.file--success.sc-ds-file-drop .file__hint.sc-ds-file-drop{color:var(--ds-color-status-success-fg)}.file--disabled.sc-ds-file-drop .file__zone.sc-ds-file-drop{cursor:not-allowed;background:var(--ds-color-surface-muted);border-color:var(--ds-color-border)}.file--disabled.sc-ds-file-drop .file__icon.sc-ds-file-drop,.file--disabled.sc-ds-file-drop .file__action.sc-ds-file-drop{color:var(--ds-color-text-muted)}@media (prefers-reduced-motion: reduce){.file__zone.sc-ds-file-drop{transition:none}}", lc = g(class extends m {
  constructor(e) {
    super(), e !== !1 && this.__registerHost(), this.dsChange = y(this, "dsChange"), this.dsRemove = y(this, "dsRemove");
  }
  name = "";
  label;
  accept;
  multiple = !1;
  maxSize;
  prompt = "Arraste ou [selecione] um arquivo";
  hint;
  required = !1;
  disabled = !1;
  status;
  inputId = "ds-file-drop";
  files = "[]";
  removeLabel = "Remover {name}";
  uploadingText = "Carregando… {progress}%";
  dsChange;
  dsRemove;
  hydrated = !1;
  dragging = !1;
  selected = [];
  input;
  componentDidLoad() {
    this.hydrated = !0;
  }
  rules() {
    return { accept: this.accept, maxSize: this.maxSize };
  }
  validFiles(e) {
    return e.filter(((t) => t.reason === void 0)).map(((t) => t.file));
  }
  syncInput(e) {
    if (this.input !== void 0)
      try {
        const t = new DataTransfer();
        for (const r of e) t.items.add(r);
        this.input.files = t.files;
      } catch {
      }
  }
  emitChange() {
    const e = this.rules();
    this.dsChange.emit({ files: this.validFiles(this.selected), rejected: this.selected.filter(((t) => t.reason !== void 0)).map(((t) => ({ name: t.file.name, reason: t.reason, message: mt(t.reason, e) }))) });
  }
  takeFiles(e) {
    if (this.disabled || e === null || e === void 0) return;
    const t = this.rules(), i = Array.from(e).slice(0, this.multiple ? void 0 : 1).map(((n) => {
      const d = oc(n, t);
      return d === void 0 ? { file: n } : { file: n, reason: d };
    })), o = this.multiple ? this.selected.filter(((n) => !i.some(((d) => d.file.name === n.file.name && d.file.size === n.file.size)))) : [];
    this.selected = [...o, ...i], this.syncInput(this.validFiles(this.selected)), this.emitChange();
  }
  onInputChange = (e) => {
    this.takeFiles(e.target.files);
  };
  onDragOver = (e) => {
    this.disabled || (e.preventDefault(), this.dragging = !0);
  };
  onDragLeave = (e) => {
    const t = e.currentTarget, r = e.relatedTarget;
    r !== null && t.contains(r) || (this.dragging = !1);
  };
  onDrop = (e) => {
    e.preventDefault(), this.dragging = !1, this.takeFiles(e.dataTransfer?.files);
  };
  removeSelected(e) {
    const t = this.selected[e];
    t !== void 0 && (this.selected = this.selected.filter(((r, i) => i !== e)), this.syncInput(this.validFiles(this.selected)), this.dsRemove.emit({ name: t.file.name, index: e, source: "selected" }), this.emitChange());
  }
  removeButton(e, t) {
    return !this.hydrated || this.disabled ? null : a("button", { class: "file__remove", type: "button", "aria-label": this.removeLabel.replace("{name}", e), onClick: t }, a(f, { name: "close", class: "file__remove-icon" }));
  }
  item(e, t, r, i, o, n) {
    return a("li", { class: { file__item: !0, [`file__item--${i}`]: i !== "default" }, key: e }, a(f, { name: i === "error" ? "alert-circle" : "file-text", class: "file__item-icon" }), a("span", { class: "file__item-body" }, a("span", { class: "file__item-name" }, t), a("span", { class: "file__item-meta" }, r), i === "uploading" && a("progress", { class: "file__progress", value: o, max: "100", "aria-label": `Envio de ${t}` })), this.removeButton(t, n));
  }
  serverItem(e, t) {
    const r = e.status === "uploading", i = e.progress ?? 0, o = r ? this.uploadingText.replace("{progress}", String(Math.round(i))) : e.message ?? (e.size === void 0 ? "" : De(e.size));
    return this.item(`files-${t}`, e.name, o, r ? "uploading" : e.status === "error" ? "error" : "default", i, (() => this.dsRemove.emit({ name: e.name, index: t, source: "files" })));
  }
  selectedItem(e, t) {
    const r = e.reason === void 0 ? De(e.file.size) : mt(e.reason, this.rules());
    return this.item(`selected-${t}`, e.file.name, r, e.reason === void 0 ? "default" : "error", void 0, (() => this.removeSelected(t)));
  }
  render() {
    const e = As(this.status), t = `${this.inputId}-label`, r = `${this.inputId}-prompt`, i = `${this.inputId}-hint`, o = this.label !== void 0 && this.label !== "", n = this.hint ?? rc(this.rules()), d = dc(this.prompt), l = nc(this.files);
    return a(p, { key: "3b8962d99614db974dcd5da39ebae0a2c7cafc03" }, a("div", { key: "a3b2b1cde268425bee09aadd91cf8da5b76044db", class: { file: !0, "file--dragging": this.dragging, "file--disabled": this.disabled, [`file--${e}`]: e !== void 0 } }, o && a("span", { key: "848ee5db96f906289332e25294d72974f55c97c8", class: "file__label", id: t }, this.label), a("label", { key: "4a083158b4fa6f183217fbb201ba9f58b057e685", class: "file__zone", htmlFor: this.inputId, onDragEnter: this.onDragOver, onDragOver: this.onDragOver, onDragLeave: this.onDragLeave, onDrop: this.onDrop }, a(f, { key: "8abb1f444ffa62c422395a1cb8ed08eebf605baa", name: "upload-cloud", class: "file__icon" }), a("span", { key: "0d0d2996327009d62a9714502bdc9023ed030c74", class: "file__prompt", id: r }, d.before, d.action !== "" && a("span", { key: "36e6e3899f3f9af46c8a70f9cb14909d95bac1ac", class: "file__action" }, d.action), d.after), n !== void 0 && a("span", { key: "7e5fd1d668c29586f611e8b8f7c4c9d571d50d6c", class: "file__hint", id: i }, n), a("input", { key: "e11995157ec4eb41ec9e80c1d456f7427bf6fb8d", class: "file__input", type: "file", id: this.inputId, name: this.name === "" ? void 0 : this.name, accept: this.accept, multiple: this.multiple, required: this.required, disabled: this.disabled, "aria-labelledby": ks(o && t, r), "aria-describedby": ks(n !== void 0 && i), "aria-invalid": e === "error" ? "true" : void 0, onChange: this.onInputChange, ref: (c) => this.input = c })), (l.length > 0 || this.selected.length > 0) && a("ul", { key: "33797b68552a95d144a17045258f01e626cea0ad", class: "file__list", "aria-label": "Arquivos" }, l.map(((c, u) => this.serverItem(c, u))), this.selected.map(((c, u) => this.selectedItem(c, u))))));
  }
  static get style() {
    return cc();
  }
}, [514, "ds-file-drop", { name: [1], label: [1], accept: [1], multiple: [4], maxSize: [2, "max-size"], prompt: [1], hint: [1], required: [4], disabled: [4], status: [1], inputId: [1, "input-id"], files: [1], removeLabel: [1, "remove-label"], uploadingText: [1, "uploading-text"], hydrated: [32], dragging: [32], selected: [32] }]);
function uc() {
  if (typeof customElements > "u")
    return;
  ["ds-file-drop"].forEach(((e) => {
    e === "ds-file-drop" && (customElements.get(e) || customElements.define(e, lc));
  }));
}
const fc = uc, hc = () => '.sc-ds-divider-h{display:block;font-family:var(--ds-font-family-sans)}[orientation="vertical"].sc-ds-divider-h{display:inline-flex;align-self:stretch;min-height:var(--ds-size-control-md)}.divider.sc-ds-divider{display:flex;gap:var(--ds-space-3);align-items:center;width:100%;margin:0;font-size:var(--ds-font-size-xs);font-weight:var(--ds-font-weight-semibold);color:var(--ds-color-text-muted);text-transform:uppercase;letter-spacing:var(--ds-font-letter-spacing-caps);border:0}hr.divider.sc-ds-divider{height:0;border-top:var(--ds-size-border-width) solid var(--ds-color-border)}.divider--labelled.sc-ds-divider::before,.divider--labelled.sc-ds-divider::after{flex:1 1 0;min-width:var(--ds-space-4);content:"";border-top:var(--ds-size-border-width) solid var(--ds-color-border)}.divider--dashed.sc-ds-divider,.divider--dashed.sc-ds-divider::before,.divider--dashed.sc-ds-divider::after{border-top-style:dashed}.divider__label.sc-ds-divider{flex:0 0 auto}.divider--vertical.sc-ds-divider{flex-direction:column;width:auto;height:100%;min-height:inherit}hr.divider--vertical.sc-ds-divider{width:0;height:100%;border-top:0;border-left:var(--ds-size-border-width) solid var(--ds-color-border)}.divider--vertical.divider--labelled.sc-ds-divider::before,.divider--vertical.divider--labelled.sc-ds-divider::after{min-width:0;min-height:var(--ds-space-4);border-top:0;border-left:var(--ds-size-border-width) solid var(--ds-color-border)}.divider--vertical.divider--dashed.sc-ds-divider,.divider--vertical.divider--dashed.sc-ds-divider::before,.divider--vertical.divider--dashed.sc-ds-divider::after{border-left-style:dashed}', bc = g(class extends m {
  constructor(e) {
    super(), e !== !1 && this.__registerHost();
  }
  label;
  orientation = "horizontal";
  dashed = !1;
  render() {
    const e = this.orientation === "vertical", t = (this.label ?? "").trim(), r = { divider: !0, "divider--vertical": e, "divider--dashed": this.dashed, "divider--labelled": t !== "" };
    return a(p, { key: "65a763e6ca09830a804278545ac9c1f3ca72b7d8" }, t === "" ? a("hr", { class: r, "aria-orientation": e ? "vertical" : void 0 }) : a("div", { class: r, role: "separator", "aria-orientation": e ? "vertical" : void 0, "aria-label": t }, a("span", { class: "divider__label", "aria-hidden": "true" }, t)));
  }
  static get style() {
    return hc();
  }
}, [514, "ds-divider", { label: [1], orientation: [513], dashed: [4] }]);
function pc() {
  if (typeof customElements > "u")
    return;
  ["ds-divider"].forEach(((e) => {
    e === "ds-divider" && (customElements.get(e) || customElements.define(e, bc));
  }));
}
const mc = pc;
function gc(s) {
  if (!s) return [];
  const e = s.split("+"), t = [];
  return e.forEach(((r, i) => {
    const o = r.trim();
    if (o !== "") {
      t.push(o);
      return;
    }
    i < e.length - 1 && t.push("+");
  })), t;
}
const vc = () => ".sc-ds-kbd-h{display:inline-block;font-family:var(--ds-font-family-sans)}.kbd.sc-ds-kbd{display:inline-flex;gap:var(--ds-space-1);align-items:center;font-family:var(--ds-font-family-mono);font-size:var(--ds-font-size-xs);line-height:var(--ds-font-line-height-normal);color:var(--ds-color-text-default)}.kbd__key.sc-ds-kbd{display:inline-flex;align-items:center;min-width:var(--ds-space-5);padding:0 var(--ds-space-2);font-family:inherit;font-size:inherit;font-weight:var(--ds-font-weight-semibold);white-space:nowrap;background:var(--ds-color-surface-muted);border:var(--ds-size-border-width) solid var(--ds-color-border-strong);border-bottom-width:calc(2 * var(--ds-size-border-width));border-radius:var(--ds-radius-xsm)}.kbd__plus.sc-ds-kbd{color:var(--ds-color-text-muted)}", _c = g(class extends m {
  constructor(e) {
    super(), e !== !1 && this.__registerHost();
  }
  keys = "";
  render() {
    const e = gc(this.keys);
    return e.length === 0 ? a(p, null) : a(p, null, a("kbd", { class: "kbd" }, e.map(((t, r) => [r > 0 && a("span", { class: "kbd__plus" }, "+"), a("kbd", { class: "kbd__key" }, t)]))));
  }
  static get style() {
    return vc();
  }
}, [514, "ds-kbd", { keys: [1] }]);
function yc() {
  if (typeof customElements > "u")
    return;
  ["ds-kbd"].forEach(((e) => {
    e === "ds-kbd" && (customElements.get(e) || customElements.define(e, _c));
  }));
}
const kc = yc, xc = () => '.sc-ds-quote-h{display:block;font-family:var(--ds-font-family-sans)}.quote.sc-ds-quote{display:flex;flex-direction:column;gap:var(--ds-space-1);margin:0;padding:var(--ds-space-3) var(--ds-space-4);color:var(--ds-color-text-default);background:var(--ds-color-surface-tint);border-left:var(--ds-space-1) solid var(--ds-color-accent)}.quote__text.sc-ds-quote{font-size:var(--ds-font-size-md);font-style:italic;line-height:var(--ds-font-line-height-normal);overflow-wrap:anywhere}.quote__text.sc-ds-quote::before{content:"\\201C"}.quote__text.sc-ds-quote::after{content:"\\201D"}.quote__text.sc-ds-quote>*.sc-ds-quote{display:inline;margin:0}.quote__text.sc-ds-quote>*.sc-ds-quote+*.sc-ds-quote{display:block;margin-top:var(--ds-space-2)}.quote__footer.sc-ds-quote{font-size:var(--ds-font-size-sm);line-height:var(--ds-font-line-height-normal)}.quote__author.sc-ds-quote{font-style:normal;font-weight:var(--ds-font-weight-bold)}.quote__author.sc-ds-quote a.sc-ds-quote{color:var(--ds-color-link);text-decoration:none;border-radius:var(--ds-radius-xsm)}.quote__author.sc-ds-quote a.sc-ds-quote:hover{color:var(--ds-color-link-hover);text-decoration:underline}.quote__author.sc-ds-quote a.sc-ds-quote:focus-visible{outline:var(--ds-size-focus-ring-width) solid var(--ds-color-focus);outline-offset:2px}@media (forced-colors: active){.quote.sc-ds-quote{border-left-color:CanvasText}}', wc = g(class extends m {
  constructor(e) {
    super(), e !== !1 && this.__registerHost();
  }
  author;
  sourceHref;
  render() {
    const e = (this.author ?? "").trim(), t = (this.sourceHref ?? "").trim();
    return a(p, { key: "f79aa30d3ec81c4082f894c91ce3a72b893e02e3" }, a("blockquote", { key: "6f44b2d9a9c56a6a693ac8a20d1507675dec032c", class: "quote", cite: t === "" ? void 0 : t }, a("div", { key: "314d6c34b1ad6f39864317b9c639cf9f95d68adc", class: "quote__text" }, a("slot", { key: "26e311b8beb1fae0ddb4c2eea1695a516bc79bea" })), e !== "" && a("footer", { key: "ba553c85bd235cb6f7adc81f6cb3b2e0b424b6e8", class: "quote__footer" }, a("cite", { key: "450219a997bfc5fc070b8d554af561adb066ef21", class: "quote__author" }, t === "" ? e : a("a", { href: t }, e)))));
  }
  static get style() {
    return xc();
  }
}, [774, "ds-quote", { author: [1], sourceHref: [1, "source-href"] }]);
function zc() {
  if (typeof customElements > "u")
    return;
  ["ds-quote"].forEach(((e) => {
    e === "ds-quote" && (customElements.get(e) || customElements.define(e, wc));
  }));
}
const Cc = zc, $c = ["1:1", "3:2", "3:4", "4:3", "16:9", "21:9"];
function Lc(s) {
  const e = (s ?? "").trim();
  return $c.includes(e) ? e : "auto";
}
function Mc(s) {
  return s === "auto" ? void 0 : s.replace(":", "-");
}
function Hc(s) {
  return s === "contain" ? "contain" : "cover";
}
function Ec(s) {
  return (s ?? "").trim() === "";
}
const Vc = () => ".sc-ds-image-h{display:block;font-family:var(--ds-font-family-sans)}.image.sc-ds-image{display:flex;flex-direction:column;gap:var(--ds-space-2);margin:0}.image__media.sc-ds-image{position:relative;width:100%;overflow:hidden;background:var(--ds-color-surface-muted)}.image--rounded.sc-ds-image .image__media.sc-ds-image{border-radius:var(--ds-radius-sm)}.image--ratio-1-1.sc-ds-image .image__media.sc-ds-image{aspect-ratio:1 / 1}.image--ratio-3-2.sc-ds-image .image__media.sc-ds-image{aspect-ratio:3 / 2}.image--ratio-3-4.sc-ds-image .image__media.sc-ds-image{aspect-ratio:3 / 4}.image--ratio-4-3.sc-ds-image .image__media.sc-ds-image{aspect-ratio:4 / 3}.image--ratio-16-9.sc-ds-image .image__media.sc-ds-image{aspect-ratio:16 / 9}.image--ratio-21-9.sc-ds-image .image__media.sc-ds-image{aspect-ratio:21 / 9}.image--ratio-auto .image__media.sc-ds-image:not(:has(.image__img)){aspect-ratio:4 / 3}.image__img.sc-ds-image{position:relative;display:block;width:100%;height:auto;object-fit:cover}.image.sc-ds-image:not(.image--ratio-auto) .image__img.sc-ds-image{height:100%}.image--contain.sc-ds-image .image__img.sc-ds-image{object-fit:contain}.image__placeholder.sc-ds-image{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:var(--ds-color-text-muted)}.image__placeholder-icon.sc-ds-image{width:var(--ds-size-icon-2xl);height:var(--ds-size-icon-2xl)}.image__caption.sc-ds-image{font-size:var(--ds-font-size-sm);line-height:var(--ds-font-line-height-normal);color:var(--ds-color-text-muted);overflow-wrap:anywhere}@media (forced-colors: active){.image__media.sc-ds-image{border:var(--ds-size-border-width) solid CanvasText}}", Sc = g(class extends m {
  constructor(e) {
    super(), e !== !1 && this.__registerHost();
  }
  get host() {
    return this;
  }
  src;
  alt = "";
  ratio = "auto";
  fit = "cover";
  rounded = !1;
  caption;
  width;
  height;
  srcset;
  sizes;
  loading = "lazy";
  loaded = !1;
  failed = !1;
  componentDidLoad() {
    const e = this.host.querySelector("img");
    e !== null && e.complete && e.naturalWidth > 0 && (this.loaded = !0);
  }
  onLoad = () => {
    this.loaded = !0, this.failed = !1;
  };
  onError = () => {
    this.failed = !0;
  };
  render() {
    const e = (this.src ?? "").trim(), t = Lc(this.ratio), r = Mc(t), i = Hc(this.fit), o = Ec(this.alt), n = (this.caption ?? "").trim(), d = e !== "" && !this.failed, l = !d || i === "cover" && !this.loaded;
    return a(p, { key: "5c8b3f291fe4c25dcf141bd3a09cc873635bc6d0" }, a(n === "" ? "div" : "figure", { key: "f25c9f71cd2c20cbdd64751af43e7b96d1a7ba56", class: { image: !0, "image--rounded": this.rounded, "image--contain": i === "contain", [`image--ratio-${r ?? "auto"}`]: !0 } }, a("div", { key: "a485713445724c150a4528d866dd60efb05c6551", class: "image__media" }, l && a("div", { key: "651efc4f5e6c0a719d0eea28d854877e08b06718", class: "image__placeholder", role: !d && !o ? "img" : void 0, "aria-label": !d && !o ? this.alt : void 0, "aria-hidden": d || o ? "true" : void 0 }, a(f, { key: "59a2748de5506d08daf1d3a51b69ff0dfcdc4219", name: "image", class: "image__placeholder-icon" })), d && a("img", { key: "a3f302e6457211a2b013493a92e429c6f37d40a7", class: "image__img", src: e, alt: o ? "" : this.alt, width: this.width, height: this.height, srcset: this.srcset, sizes: this.sizes, loading: this.loading === "eager" ? "eager" : "lazy", decoding: "async", onLoad: this.onLoad, onError: this.onError })), n !== "" && a("figcaption", { key: "5a24bfa36694726756ce3ecd7a4240355ffa0b74", class: "image__caption" }, n)));
  }
  static get style() {
    return Vc();
  }
}, [514, "ds-image", { src: [1], alt: [1], ratio: [1], fit: [1], rounded: [4], caption: [1], width: [1], height: [1], srcset: [1], sizes: [1], loading: [1], loaded: [32], failed: [32] }]);
function Tc() {
  if (typeof customElements > "u")
    return;
  ["ds-image"].forEach(((e) => {
    e === "ds-image" && (customElements.get(e) || customElements.define(e, Sc));
  }));
}
const Nc = Tc, Ic = ["icon", "bulleted", "numbered", "link"];
function es(s) {
  return typeof s == "string" && s.trim() !== "" ? s : void 0;
}
function Ac(s) {
  const e = [];
  for (const t of C(s)) {
    const r = es(t.label);
    if (r === void 0) continue;
    const i = es(t.href), o = es(t.icon);
    e.push({ label: r, ...i === void 0 ? {} : { href: i }, ...o === void 0 ? {} : { icon: o }, ...t.external === !0 ? { external: !0 } : {} });
  }
  return e;
}
function Dc(s) {
  return Ic.includes(s ?? "") ? s : "bulleted";
}
function jc(s, e, t) {
  if (s === "icon") return t.icon ?? e ?? "arrow-right";
  if (s === "link") return t.icon ?? "globe";
}
const Fc = () => ".sc-ds-list-h{display:block;font-family:var(--ds-font-family-sans)}.list.sc-ds-list{display:flex;flex-direction:column;gap:var(--ds-space-2);padding:0;margin:0;font-size:var(--ds-font-size-md);line-height:var(--ds-font-line-height-normal);color:var(--ds-color-text-default);list-style:none}.list--lg.sc-ds-list{font-size:var(--ds-font-size-lg)}.list--bulleted.sc-ds-list,.list--numbered.sc-ds-list{padding-left:var(--ds-space-5)}.list--bulleted.sc-ds-list{list-style:disc}.list--numbered.sc-ds-list{list-style:decimal}.list__item.sc-ds-list{min-width:0}.list--bulleted.sc-ds-list .list__item.sc-ds-list::marker,.list--numbered.sc-ds-list .list__item.sc-ds-list::marker{color:var(--ds-color-text-default)}.list__content.sc-ds-list{display:inline-flex;gap:var(--ds-space-2);align-items:flex-start;overflow-wrap:anywhere}.list__label.sc-ds-list{min-width:0}.list__icon.sc-ds-list,.list__end-icon.sc-ds-list{flex-shrink:0;width:var(--ds-size-icon-md);height:var(--ds-size-icon-md);margin-top:calc((1em * var(--ds-font-line-height-normal) - var(--ds-size-icon-md)) / 2);color:var(--ds-color-link)}.list--lg.sc-ds-list .list__icon.sc-ds-list,.list--lg.sc-ds-list .list__end-icon.sc-ds-list{width:var(--ds-size-icon-lg);height:var(--ds-size-icon-lg);margin-top:calc((1em * var(--ds-font-line-height-normal) - var(--ds-size-icon-lg)) / 2)}.list__link.sc-ds-list{color:var(--ds-color-link);text-decoration:none;border-radius:var(--ds-radius-xsm);transition:color var(--ds-motion-duration-fast) var(--ds-motion-easing-standard)}.list__link.sc-ds-list:hover{color:var(--ds-color-link-hover)}.list__link.sc-ds-list:hover .list__label.sc-ds-list{text-decoration:underline}.list__link.sc-ds-list:focus-visible{outline:var(--ds-size-focus-ring-width) solid var(--ds-color-focus);outline-offset:2px}.list__sr-only.sc-ds-list{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap;border:0}@media (prefers-reduced-motion: reduce){.list__link.sc-ds-list{transition:none}}", Oc = g(class extends m {
  constructor(e) {
    super(), e !== !1 && this.__registerHost();
  }
  items = "[]";
  variant = "bulleted";
  icon;
  label;
  size = "md";
  render() {
    const e = Ac(this.items), t = Dc(this.variant);
    return a(p, { key: "f9a3c1b7bd7436c50fc658ef4c26a948d8be4b36" }, a(t === "numbered" ? "ol" : "ul", { key: "07bdae6da72514bb895e3f1ed9b14b181f920ea0", class: { list: !0, [`list--${t}`]: !0, "list--lg": this.size === "lg" }, "aria-label": this.label }, e.map(((i) => {
      const o = jc(t, this.icon, i), n = [a(f, { name: o, class: "list__icon" }), a("span", { class: "list__label" }, i.label), t === "link" && a(f, { name: "external-link-solid", class: "list__end-icon" }), i.external === !0 && a("span", { class: "list__sr-only" }, " (abre em nova aba)")];
      return a("li", { class: "list__item" }, i.href === void 0 ? a("span", { class: "list__content" }, n) : a("a", { class: "list__content list__link", href: i.href, ...i.external === !0 ? { target: "_blank", rel: "noopener noreferrer" } : {} }, n));
    }))));
  }
  static get style() {
    return Fc();
  }
}, [514, "ds-list", { items: [1], variant: [1], icon: [1], label: [1], size: [1] }]);
function Zc() {
  if (typeof customElements > "u")
    return;
  ["ds-list"].forEach(((e) => {
    e === "ds-list" && (customElements.get(e) || customElements.define(e, Oc));
  }));
}
const qc = Zc, Pc = ["pending", "current", "done", "error", "warning", "success"];
function ss(s) {
  return typeof s == "string" && s.trim() !== "" ? s : void 0;
}
function Wc(s) {
  return typeof s == "string" && Pc.includes(s);
}
function Bc(s) {
  const e = [];
  for (const t of C(s)) {
    const r = ss(t.label);
    if (r === void 0) continue;
    const i = ss(t.description), o = ss(t.href);
    e.push({ label: r, ...i === void 0 ? {} : { description: i }, ...Wc(t.status) ? { status: t.status } : {}, ...o === void 0 ? {} : { href: o } });
  }
  return e;
}
function Rc(s, e, t) {
  if (s.status !== void 0) return s.status;
  const r = typeof t == "string" ? Number.parseInt(t, 10) : t ?? 0;
  return !Number.isFinite(r) || r < 1 ? "pending" : e + 1 < r ? "done" : e + 1 === r ? "current" : "pending";
}
function Uc(s) {
  switch (s) {
    case "done":
    case "success":
      return "check";
    case "error":
      return "close";
    case "warning":
      return "alert-triangle";
    default:
      return null;
  }
}
function Kc(s) {
  switch (s) {
    case "current":
      return "passo atual";
    case "done":
      return "concluído";
    case "error":
      return "com erro";
    case "warning":
      return "com atenção";
    case "success":
      return "com sucesso";
    default:
      return "pendente";
  }
}
const Yc = () => '.sc-ds-stepper-h{--ds-stepper-marker:var(--ds-space-6);display:block;font-family:var(--ds-font-family-sans)}.stepper.sc-ds-stepper{display:flex;padding:0;margin:0;font-size:var(--ds-font-size-sm);line-height:var(--ds-font-line-height-normal);color:var(--ds-color-text-default);list-style:none}.stepper__item.sc-ds-stepper{position:relative;display:flex;min-width:0}.stepper__marker.sc-ds-stepper{display:inline-flex;flex-shrink:0;gap:var(--ds-space-1);align-items:center;justify-content:center;box-sizing:border-box;width:var(--ds-stepper-marker);height:var(--ds-stepper-marker);font-size:var(--ds-font-size-sm);font-weight:var(--ds-font-weight-bold);color:var(--ds-color-text-muted);background:var(--ds-color-surface);border:calc(2 * var(--ds-size-border-width)) solid var(--ds-color-border-strong);border-radius:var(--ds-radius-huge);transition:background-color var(--ds-motion-duration-fast) var(--ds-motion-easing-standard),     border-color var(--ds-motion-duration-fast) var(--ds-motion-easing-standard)}.stepper__marker-icon.sc-ds-stepper{width:var(--ds-size-icon-sm);height:var(--ds-size-icon-sm)}.stepper__item--current.sc-ds-stepper .stepper__marker.sc-ds-stepper{color:var(--ds-color-action-fg);background:var(--ds-color-action-bg);border-color:var(--ds-color-action-bg)}.stepper__item--done.sc-ds-stepper .stepper__marker.sc-ds-stepper{color:var(--ds-color-status-success-fg);border-color:var(--ds-color-status-success-fg)}.stepper__item--success.sc-ds-stepper .stepper__marker.sc-ds-stepper{color:var(--ds-color-surface);background:var(--ds-color-status-success-fg);border-color:var(--ds-color-status-success-fg)}.stepper__item--error.sc-ds-stepper .stepper__marker.sc-ds-stepper{color:var(--ds-color-surface);background:var(--ds-color-status-danger-fg);border-color:var(--ds-color-status-danger-fg)}.stepper__item--warning.sc-ds-stepper .stepper__marker.sc-ds-stepper{color:var(--ds-color-surface);background:var(--ds-color-status-warning-fg);border-color:var(--ds-color-status-warning-fg)}.stepper__marker--chip.sc-ds-stepper{width:auto;height:auto;min-height:var(--ds-stepper-marker);padding:0 var(--ds-space-2);font-size:var(--ds-font-size-xs);text-transform:uppercase;letter-spacing:var(--ds-font-letter-spacing-caps);white-space:nowrap;background:var(--ds-color-status-success-bg)}.stepper__body.sc-ds-stepper{display:flex;flex-direction:column;min-width:0;gap:var(--ds-space-1)}.stepper__label.sc-ds-stepper{font-weight:var(--ds-font-weight-semibold);overflow-wrap:anywhere}.stepper__item--pending.sc-ds-stepper .stepper__label.sc-ds-stepper{color:var(--ds-color-text-muted)}.stepper__item--current.sc-ds-stepper .stepper__label.sc-ds-stepper{color:var(--ds-color-link)}.stepper__link.sc-ds-stepper{color:var(--ds-color-link);text-decoration:none;border-radius:var(--ds-radius-xsm)}.stepper__link.sc-ds-stepper:hover{text-decoration:underline}.stepper__link.sc-ds-stepper:focus-visible{outline:var(--ds-size-focus-ring-width) solid var(--ds-color-focus);outline-offset:2px}.stepper__description.sc-ds-stepper{font-size:var(--ds-font-size-xs);color:var(--ds-color-text-muted);overflow-wrap:anywhere}.stepper__sr-only.sc-ds-stepper{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap;border:0}.stepper--horizontal.sc-ds-stepper .stepper__item.sc-ds-stepper{flex:1 1 0;flex-direction:column;gap:var(--ds-space-2);align-items:center;text-align:center}.stepper--horizontal.sc-ds-stepper .stepper__item.sc-ds-stepper::before,.stepper--horizontal.sc-ds-stepper .stepper__item.sc-ds-stepper::after{position:absolute;top:calc(var(--ds-stepper-marker) / 2 - var(--ds-size-border-width));width:calc(50% - var(--ds-stepper-marker) / 2 - var(--ds-space-1));height:calc(2 * var(--ds-size-border-width));content:"";background:var(--ds-color-border-strong)}.stepper--horizontal.sc-ds-stepper .stepper__item.sc-ds-stepper::before{left:0}.stepper--horizontal.sc-ds-stepper .stepper__item.sc-ds-stepper::after{right:0}.stepper--horizontal.sc-ds-stepper .stepper__item.sc-ds-stepper:first-child::before,.stepper--horizontal.sc-ds-stepper .stepper__item.sc-ds-stepper:last-child::after{content:none}.stepper--horizontal.sc-ds-stepper .stepper__item--done.sc-ds-stepper::before,.stepper--horizontal.sc-ds-stepper .stepper__item--done.sc-ds-stepper::after,.stepper--horizontal.sc-ds-stepper .stepper__item--success.sc-ds-stepper::before,.stepper--horizontal.sc-ds-stepper .stepper__item--success.sc-ds-stepper::after,.stepper--horizontal.sc-ds-stepper .stepper__item--current.sc-ds-stepper::before{background:var(--ds-color-action-bg)}.stepper--horizontal.sc-ds-stepper .stepper__body.sc-ds-stepper{align-items:center}.stepper--vertical.sc-ds-stepper{flex-direction:column}.stepper--vertical.sc-ds-stepper .stepper__item.sc-ds-stepper{gap:var(--ds-space-3);padding-bottom:var(--ds-space-4)}.stepper--vertical.sc-ds-stepper .stepper__item.sc-ds-stepper:last-child{padding-bottom:0}.stepper--vertical.sc-ds-stepper .stepper__item.sc-ds-stepper:not(:last-child)::before{position:absolute;top:calc(var(--ds-stepper-marker) + var(--ds-space-1));bottom:var(--ds-space-1);left:calc(var(--ds-stepper-marker) / 2 - var(--ds-size-border-width));width:calc(2 * var(--ds-size-border-width));content:"";background:var(--ds-color-border-strong)}.stepper--vertical.sc-ds-stepper .stepper__item--done.sc-ds-stepper:not(:last-child)::before,.stepper--vertical.sc-ds-stepper .stepper__item--success.sc-ds-stepper:not(:last-child)::before{background:var(--ds-color-action-bg)}.stepper--vertical.sc-ds-stepper .stepper__body.sc-ds-stepper{padding-top:calc((var(--ds-stepper-marker) - 1em * var(--ds-font-line-height-normal)) / 2)}@media (width < 48rem){.stepper--horizontal.sc-ds-stepper .stepper__item.sc-ds-stepper:not(.stepper__item--current) .stepper__body.sc-ds-stepper{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}}@media (forced-colors: active){.stepper__item--current.sc-ds-stepper .stepper__marker.sc-ds-stepper{color:HighlightText;background:Highlight;border-color:Highlight}.stepper__marker--chip.sc-ds-stepper{border:var(--ds-size-border-width) solid CanvasText}}@media (prefers-reduced-motion: reduce){.stepper__marker.sc-ds-stepper{transition:none}}', Gc = g(class extends m {
  constructor(e) {
    super(), e !== !1 && this.__registerHost();
  }
  items = "[]";
  current = 0;
  orientation = "horizontal";
  label = "Etapas";
  labelsAsChips = !1;
  render() {
    const e = Bc(this.items), t = this.orientation === "vertical";
    return a(p, { key: "bc94b3897d7c3db296e733370235e23532632ae3" }, a("ol", { key: "c24c4dc06f6fb4b1d7ca56fd1d5afb0f69e9a8ec", class: { stepper: !0, "stepper--vertical": t, "stepper--horizontal": !t }, "aria-label": this.label }, e.map(((r, i) => {
      const o = Rc(r, i, this.current), n = Uc(o), d = this.labelsAsChips && o === "done", l = Kc(o);
      return a("li", { class: { stepper__item: !0, [`stepper__item--${o}`]: !0 }, "aria-current": o === "current" ? "step" : void 0 }, a("span", { class: { stepper__marker: !0, "stepper__marker--chip": d }, "aria-hidden": "true" }, n === null ? i + 1 : a(f, { name: n, class: "stepper__marker-icon" }), d && a("span", { class: "stepper__chip-text" }, "Completo")), a("span", { class: "stepper__body" }, r.href === void 0 ? a("span", { class: "stepper__label" }, r.label) : a("a", { class: "stepper__label stepper__link", href: r.href }, r.label), a("span", { class: "stepper__sr-only" }, ", ", l), r.description !== void 0 && a("span", { class: "stepper__description" }, r.description)));
    }))));
  }
  static get style() {
    return Yc();
  }
}, [514, "ds-stepper", { items: [1], current: [2], orientation: [513], label: [1], labelsAsChips: [4, "labels-as-chips"] }]);
function Xc() {
  if (typeof customElements > "u")
    return;
  ["ds-stepper"].forEach(((e) => {
    e === "ds-stepper" && (customElements.get(e) || customElements.define(e, Gc));
  }));
}
const Jc = Xc;
function gt(s) {
  return typeof s == "string" && s.trim() !== "" ? s : void 0;
}
function vt(s) {
  const e = [];
  for (const t of C(s)) {
    const r = gt(t.label), i = gt(t.href);
    if (r === void 0 || i === void 0) continue;
    const o = t.level === 4 || t.level === "4" ? 4 : 3;
    e.push({ label: r, href: i, level: o, ...t.current === !0 ? { current: !0 } : {} });
  }
  return e;
}
function Qc(s) {
  if (!(!s.startsWith("#") || s.length < 2))
    try {
      return decodeURIComponent(s.slice(1));
    } catch {
      return s.slice(1);
    }
}
function el(s, e) {
  if (s.length === 0) return;
  let t = s[0];
  for (const r of s)
    r.top <= e && (t = r);
  return t?.id;
}
const sl = () => ".sc-ds-summary-h{display:block;font-family:var(--ds-font-family-sans)}.summary.sc-ds-summary{display:flex;flex-direction:column;gap:var(--ds-space-2);font-size:var(--ds-font-size-sm);line-height:var(--ds-font-line-height-normal);color:var(--ds-color-text-default)}.summary__heading.sc-ds-summary{margin:0;font-size:var(--ds-font-size-xs);font-weight:var(--ds-font-weight-bold);text-transform:uppercase;letter-spacing:var(--ds-font-letter-spacing-caps);color:var(--ds-color-text-muted)}.summary__list.sc-ds-summary{padding:0;margin:0;list-style:none;border-left:calc(2 * var(--ds-size-border-width)) solid var(--ds-color-border)}.summary__link.sc-ds-summary{display:flex;gap:var(--ds-space-2);align-items:center;min-height:var(--ds-size-control-sm);padding:var(--ds-space-1) var(--ds-space-3);margin-left:calc(-2 * var(--ds-size-border-width));color:inherit;text-decoration:none;border-left:calc(2 * var(--ds-size-border-width)) solid transparent;transition:background-color var(--ds-motion-duration-fast) var(--ds-motion-easing-standard),     border-color var(--ds-motion-duration-fast) var(--ds-motion-easing-standard),     color var(--ds-motion-duration-fast) var(--ds-motion-easing-standard)}.summary__item--h4.sc-ds-summary .summary__link.sc-ds-summary{padding-left:var(--ds-space-6)}.summary__link.sc-ds-summary:hover{color:var(--ds-color-link);background:var(--ds-color-surface-muted)}.summary__link.sc-ds-summary:focus-visible{outline:var(--ds-size-focus-ring-width) solid var(--ds-color-focus);outline-offset:calc(-1 * var(--ds-size-focus-ring-width))}.summary__item--current.sc-ds-summary .summary__link.sc-ds-summary{font-weight:var(--ds-font-weight-bold);color:var(--ds-color-link);border-left-color:var(--ds-color-accent)}.summary__label.sc-ds-summary{flex:1 1 auto;min-width:0;overflow-wrap:anywhere}.summary__icon.sc-ds-summary{flex-shrink:0;width:var(--ds-size-icon-sm);height:var(--ds-size-icon-sm);color:var(--ds-color-link);opacity:0;transition:opacity var(--ds-motion-duration-fast) var(--ds-motion-easing-standard)}.summary__link.sc-ds-summary:hover .summary__icon.sc-ds-summary,.summary__link.sc-ds-summary:focus-visible .summary__icon.sc-ds-summary,.summary__item--current.sc-ds-summary .summary__icon.sc-ds-summary{opacity:1}@media (forced-colors: active){.summary__item--current.sc-ds-summary .summary__link.sc-ds-summary{border-left-color:Highlight}}@media (prefers-reduced-motion: reduce){.summary__link.sc-ds-summary,.summary__icon.sc-ds-summary{transition:none}}", tl = g(class extends m {
  constructor(e) {
    super(), e !== !1 && this.__registerHost();
  }
  get host() {
    return this;
  }
  items = "[]";
  heading;
  label = "Sumário";
  track = !1;
  tracked;
  tracking = !1;
  frame;
  componentDidLoad() {
    this.startTracking();
  }
  disconnectedCallback() {
    this.stopTracking();
  }
  view() {
    return this.host.ownerDocument.defaultView;
  }
  targets() {
    const e = this.host.ownerDocument;
    return vt(this.items).map(((t) => Qc(t.href))).filter(((t) => t !== void 0)).map(((t) => e.getElementById(t))).filter(((t) => t !== null));
  }
  startTracking() {
    const e = this.view();
    !this.track || e === null || this.targets().length === 0 || (this.tracking = !0, e.addEventListener("scroll", this.onScroll, { passive: !0 }), e.addEventListener("resize", this.onScroll, { passive: !0 }), this.updateTracked());
  }
  stopTracking() {
    const e = this.view();
    !this.tracking || e === null || (this.tracking = !1, e.removeEventListener("scroll", this.onScroll), e.removeEventListener("resize", this.onScroll), this.frame !== void 0 && e.cancelAnimationFrame(this.frame), this.frame = void 0);
  }
  onScroll = () => {
    const e = this.view();
    e === null || this.frame !== void 0 || (this.frame = e.requestAnimationFrame((() => {
      this.frame = void 0, this.updateTracked();
    })));
  };
  updateTracked() {
    const t = (this.view()?.innerHeight ?? 0) * 0.25, r = this.targets().map(((o) => ({ id: o.id, top: o.getBoundingClientRect().top }))), i = el(r, t);
    i !== void 0 && (this.tracked = `#${i}`);
  }
  render() {
    const e = vt(this.items), t = (this.heading ?? "").trim();
    return a(p, { key: "29a0d188ee0120ac43df056ce45d662a73820541" }, a("nav", { key: "ee3c8647b4b9e1135dd5050ad20380a84a963acb", class: "summary", "aria-label": this.label }, t !== "" && a("p", { key: "eababd1b8eec6def85992521455200dcd227568b", class: "summary__heading" }, t), a("ul", { key: "0649ec76c466c190170a080db5b7eb1c1b7d9d10", class: "summary__list" }, e.map(((r) => {
      const i = this.tracked === void 0 ? r.current === !0 : this.tracked === r.href;
      return a("li", { class: { summary__item: !0, "summary__item--h4": r.level === 4, "summary__item--current": i } }, a("a", { class: "summary__link", href: r.href, "aria-current": i ? "location" : void 0 }, a("span", { class: "summary__label" }, r.label), a(f, { name: "link", class: "summary__icon" })));
    })))));
  }
  static get style() {
    return sl();
  }
}, [514, "ds-summary", { items: [1], heading: [1], label: [1], track: [4], tracked: [32] }]);
function al() {
  if (typeof customElements > "u")
    return;
  ["ds-summary"].forEach(((e) => {
    e === "ds-summary" && (customElements.get(e) || customElements.define(e, tl));
  }));
}
const rl = al;
function il(s, e, t, r) {
  let i = null;
  return s === "Home" || s === "End" ? i = s : r === "vertical" ? (s === "ArrowDown" || s === "ArrowUp") && (i = s) : s === "ArrowRight" ? i = "ArrowDown" : s === "ArrowLeft" && (i = "ArrowUp"), i === null ? null : Ue(i, e, t);
}
function ol(s) {
  const e = s.findIndex(((t) => t.selected && !t.disabled));
  return e !== -1 ? e : s.findIndex(((t) => !t.disabled));
}
function ya(s) {
  return `${s}-tab`;
}
const nl = () => ".sc-ds-tab-h{display:inline-flex;flex:0 0 auto;font-family:var(--ds-font-family-sans)}[vertical].sc-ds-tab-h{display:flex}.tab.sc-ds-tab{display:inline-flex;gap:var(--ds-space-2);align-items:center;min-height:var(--ds-size-control-md);padding:var(--ds-space-2) var(--ds-space-4);font-size:var(--ds-font-size-md);font-weight:var(--ds-font-weight-regular);color:var(--ds-color-text-default);text-decoration:none;white-space:nowrap;border-bottom:calc(2 * var(--ds-size-border-width)) solid transparent;transition:background-color var(--ds-motion-duration-fast) var(--ds-motion-easing-standard),     border-color var(--ds-motion-duration-fast) var(--ds-motion-easing-standard),     color var(--ds-motion-duration-fast) var(--ds-motion-easing-standard)}.tab.sc-ds-tab:hover{color:var(--ds-color-link);background:var(--ds-color-surface-muted)}.tab.sc-ds-tab:focus-visible{outline:var(--ds-size-focus-ring-width) solid var(--ds-color-focus);outline-offset:calc(-1 * var(--ds-size-focus-ring-width))}.tab--selected.sc-ds-tab{font-weight:var(--ds-font-weight-bold);color:var(--ds-color-link);border-bottom-color:var(--ds-color-accent)}.tab--disabled.sc-ds-tab{color:var(--ds-color-text-muted);cursor:not-allowed;background:transparent}.tab--vertical.sc-ds-tab{flex:1 1 auto;white-space:normal;border-bottom:var(--ds-size-border-width) solid var(--ds-color-border);border-right:calc(2 * var(--ds-size-border-width)) solid transparent}.tab--vertical.tab--selected.sc-ds-tab{background:var(--ds-color-surface-tint);border-right-color:var(--ds-color-accent)}.tab__icon.sc-ds-tab,.tab__chevron.sc-ds-tab{flex-shrink:0;width:var(--ds-size-icon-sm);height:var(--ds-size-icon-sm);color:var(--ds-color-link)}.tab--disabled.sc-ds-tab .tab__icon.sc-ds-tab,.tab--disabled.sc-ds-tab .tab__chevron.sc-ds-tab{color:inherit}.tab__label.sc-ds-tab{min-width:0}.tab--vertical.sc-ds-tab .tab__label.sc-ds-tab{flex:1 1 auto}@media (forced-colors: active){.tab--selected.sc-ds-tab{border-color:Highlight}}@media (prefers-reduced-motion: reduce){.tab.sc-ds-tab{transition:none}}", dl = g(class extends m {
  constructor(e) {
    super(), e !== !1 && this.__registerHost();
  }
  get host() {
    return this;
  }
  href;
  panel;
  selected = !1;
  icon;
  chevron = !1;
  disabled = !1;
  vertical = !1;
  widget = !1;
  componentWillLoad() {
    const e = this.host.closest("ds-tabs");
    e !== null && (this.vertical = e.getAttribute("orientation") === "vertical");
  }
  render() {
    const e = (this.panel ?? "").trim(), t = (this.href ?? "").trim() || (e === "" ? void 0 : `#${e}`), r = this.widget && e !== "";
    return a(p, { key: "bb794d01a4dbe7cc86979c5da08a746dca08db60" }, a("a", { key: "9e76aa26b8664cee6bbb8dcb50a29c0ae47d770e", class: { tab: !0, "tab--selected": this.selected, "tab--disabled": this.disabled, "tab--vertical": this.vertical }, id: e === "" ? void 0 : ya(e), href: this.disabled ? void 0 : t, role: r ? "tab" : void 0, "aria-selected": r ? this.selected ? "true" : "false" : void 0, "aria-controls": r ? e : void 0, "aria-current": !r && this.selected ? "page" : void 0, "aria-disabled": this.disabled ? "true" : void 0, tabIndex: r ? this.selected && !this.disabled ? 0 : -1 : void 0 }, a(f, { key: "c289699a6d2f04dd0e4996ef625e70f1264d0475", name: this.icon, class: "tab__icon" }), a("span", { key: "d22814df11daeccf67aa54105bb1161adf47e5e5", class: "tab__label" }, a("slot", { key: "94e6f0531118585bb6301dc956c838631d188d71" })), this.chevron && a(f, { key: "f0c1dde0c04d8cf01fdecbbc20e06f7bf69ea7f6", name: "chevron-right", class: "tab__chevron" })));
  }
  static get style() {
    return nl();
  }
}, [774, "ds-tab", { href: [1], panel: [1], selected: [1540], icon: [1], chevron: [4], disabled: [4], vertical: [1540], widget: [4] }]);
function cl() {
  if (typeof customElements > "u")
    return;
  ["ds-tab"].forEach(((e) => {
    e === "ds-tab" && (customElements.get(e) || customElements.define(e, dl));
  }));
}
const ll = cl, ul = () => ".sc-ds-tabs-h{display:block;font-family:var(--ds-font-family-sans)}.tabs.sc-ds-tabs{display:flex;flex-wrap:nowrap;gap:0;align-items:stretch;overflow-x:auto;scrollbar-color:var(--ds-color-text-muted) transparent;box-shadow:inset 0 calc(-1 * var(--ds-size-border-width)) 0 var(--ds-color-border);scrollbar-width:thin}.tabs--vertical.sc-ds-tabs{flex-direction:column;overflow-x:visible;box-shadow:none}@media (forced-colors: active){.tabs.sc-ds-tabs:not(.tabs--vertical){border-bottom:var(--ds-size-border-width) solid CanvasText}}", fl = g(class extends m {
  constructor(e) {
    super(), e !== !1 && this.__registerHost(), this.dsTabChange = y(this, "dsTabChange");
  }
  get host() {
    return this;
  }
  orientation = "horizontal";
  label;
  dsTabChange;
  widget = !1;
  componentDidLoad() {
    this.activateWidget();
  }
  async activateWidget() {
    const e = this.host.ownerDocument.defaultView?.customElements;
    if (e !== void 0 && e.get("ds-tab") === void 0 && await e.whenDefined("ds-tab"), !this.host.isConnected) return;
    const t = this.tabs();
    if (!t.some(((i) => (i.panel ?? "").trim() !== ""))) return;
    this.widget = !0;
    for (const i of t) i.widget = !0;
    this.wirePanels(t);
    const r = ol(t.map(((i) => ({ selected: i.selected, disabled: i.disabled }))));
    this.applySelection(t, r);
  }
  syncOrientation() {
    const e = this.orientation === "vertical";
    for (const t of this.tabs()) t.vertical = e;
  }
  onClick(e) {
    if (!this.widget) return;
    const t = this.tabOf(e.target);
    t === void 0 || t.disabled || (t.panel ?? "").trim() === "" || (e.preventDefault(), this.select(t, !1));
  }
  onKeyDown(e) {
    if (!this.widget) return;
    const t = this.tabOf(e.target);
    if (t === void 0) return;
    const r = this.enabledTabs(), i = r.indexOf(t);
    if (i === -1) return;
    const o = il(e.key, i, r.length, this.orientation === "vertical" ? "vertical" : "horizontal");
    if (o === null) return;
    e.preventDefault();
    const n = r[o];
    n !== void 0 && this.select(n, !0);
  }
  tabs() {
    return Array.from(this.host.querySelectorAll("ds-tab")).filter(((e) => e.closest("ds-tabs") === this.host));
  }
  enabledTabs() {
    return this.tabs().filter(((e) => !e.disabled));
  }
  tabOf(e) {
    const t = e?.closest?.("ds-tab") ?? null;
    return t !== null && t.closest("ds-tabs") === this.host ? t : void 0;
  }
  panelOf(e) {
    const t = (e.panel ?? "").trim();
    return t === "" ? null : this.host.ownerDocument.getElementById(t);
  }
  wirePanels(e) {
    for (const t of e) {
      const r = this.panelOf(t);
      r !== null && (r.setAttribute("role", "tabpanel"), r.setAttribute("aria-labelledby", ya((t.panel ?? "").trim())), r.hasAttribute("tabindex") || r.setAttribute("tabindex", "0"));
    }
  }
  applySelection(e, t) {
    e.forEach(((r, i) => {
      const o = i === t;
      r.selected !== o && (r.selected = o);
      const n = this.panelOf(r);
      n !== null && (n.hidden = !o);
    }));
  }
  select(e, t) {
    const r = this.tabs(), i = r.indexOf(e), o = !e.selected;
    if (this.applySelection(r, i), t && e.querySelector(".tab")?.focus(), !o) return;
    const n = (e.panel ?? "").trim(), d = (e.href ?? "").trim();
    this.dsTabChange.emit({ index: this.enabledTabs().indexOf(e), ...n === "" ? {} : { panel: n }, ...d === "" ? {} : { href: d } });
  }
  render() {
    const e = this.orientation === "vertical", t = { tabs: !0, "tabs--vertical": e };
    return a(p, { key: "1cfad590e4f7d2a796490de8caa6644bea741acd" }, this.widget ? a("div", { class: t, role: "tablist", "aria-label": this.label, "aria-orientation": e ? "vertical" : void 0 }, a("slot", null)) : a("nav", { class: t, "aria-label": this.label }, a("slot", null)));
  }
  static get watchers() {
    return { orientation: [{ syncOrientation: 0 }] };
  }
  static get style() {
    return ul();
  }
}, [774, "ds-tabs", { orientation: [513], label: [1], widget: [32] }, [[0, "click", "onClick"], [0, "keydown", "onKeyDown"]], { orientation: [{ syncOrientation: 0 }] }]);
function hl() {
  if (typeof customElements > "u")
    return;
  ["ds-tabs"].forEach(((e) => {
    e === "ds-tabs" && (customElements.get(e) || customElements.define(e, fl));
  }));
}
const bl = hl, ka = ["success", "neutral", "warning", "danger", "info"];
function pl(s, e) {
  const r = ["status", `status--${ka.includes(s) ? s : "neutral"}`];
  return e && r.push("status--boxed"), r.join(" ");
}
const ml = () => ".sc-ds-status-h{display:inline-flex;vertical-align:middle;font-family:var(--ds-font-family-sans)}.status.sc-ds-status{--ds-status-color:var(--ds-color-text-default);--ds-status-dot:var(--ds-color-text-muted);display:inline-flex;gap:var(--ds-space-2);align-items:center;font-size:var(--ds-font-size-sm);font-weight:var(--ds-font-weight-medium);line-height:var(--ds-font-line-height-normal);color:var(--ds-status-color);white-space:nowrap}.status--success.sc-ds-status{--ds-status-color:var(--ds-color-status-success-fg);--ds-status-dot:var(--ds-color-status-success-fg)}.status--warning.sc-ds-status{--ds-status-color:var(--ds-color-status-warning-fg);--ds-status-dot:var(--ds-color-status-warning-fg)}.status--danger.sc-ds-status{--ds-status-color:var(--ds-color-status-danger-fg);--ds-status-dot:var(--ds-color-status-danger-fg)}.status--info.sc-ds-status{--ds-status-color:var(--ds-color-status-info-fg);--ds-status-dot:var(--ds-color-status-info-fg)}.status--boxed.sc-ds-status{padding:var(--ds-space-1) var(--ds-space-2);background:var(--ds-color-surface);border:var(--ds-size-border-width) solid var(--ds-color-border-strong);border-radius:var(--ds-radius-xsm)}.status__dot.sc-ds-status{flex-shrink:0;box-sizing:border-box;width:var(--ds-space-2);height:var(--ds-space-2);background:var(--ds-status-dot);border-radius:var(--ds-radius-huge)}@media (forced-colors: active){.status__dot.sc-ds-status{border:var(--ds-space-1) solid currentcolor}}", gl = g(class extends m {
  constructor(e) {
    super(), e !== !1 && this.__registerHost();
  }
  tone = "neutral";
  boxed = !1;
  render() {
    return a(p, { key: "401b4864347390c4aa0da26dbb7679404fca14d9" }, a("span", { key: "7245e03a788ac5e1764904007c4f597ed1f9c89c", class: pl(this.tone, this.boxed) }, a("span", { key: "c4d0c7b3372dd52b7bdbb49b6a999c85e2b0800f", class: "status__dot", "aria-hidden": "true" }), a("span", { key: "c87b8768843c4899880fddb92e36efefdf5fd464", class: "status__text" }, a("slot", { key: "3e422f43fdf481020499c150631c849567a1707f" }))));
  }
  static get style() {
    return ml();
  }
}, [774, "ds-status", { tone: [1], boxed: [4] }]);
function xa() {
  if (typeof customElements > "u")
    return;
  ["ds-status"].forEach(((e) => {
    e === "ds-status" && (customElements.get(e) || customElements.define(e, gl));
  }));
}
const vl = xa;
function _l(s) {
  const t = ["tag", `tag--${s.size === "sm" ? "sm" : "md"}`];
  return s.shape === "rounded" && t.push("tag--rounded"), s.selected && t.push("tag--selected"), s.disabled ? t.push("tag--disabled") : s.interactive && t.push("tag--interactive"), t.join(" ");
}
function _t(s, e) {
  const t = e?.trim() ?? "";
  return t === "" ? s : `${s} ${t}`;
}
const yl = () => ".sc-ds-tag-h{display:inline-flex;max-width:100%;vertical-align:middle;font-family:var(--ds-font-family-sans)}.tag.sc-ds-tag{display:inline-flex;gap:var(--ds-space-1);align-items:center;box-sizing:border-box;max-width:100%;min-height:var(--ds-space-6);padding:max(0px, (var(--ds-space-6) - 1lh - 2 * var(--ds-size-border-width)) / 2)     var(--ds-space-2);font-size:var(--ds-font-size-sm);font-weight:var(--ds-font-weight-medium);line-height:var(--ds-font-line-height-normal);color:var(--ds-color-text-default);text-align:start;overflow-wrap:anywhere;background:var(--ds-color-surface);border:var(--ds-size-border-width) solid var(--ds-color-border-strong);border-radius:var(--ds-radius-huge);transition:background-color var(--ds-motion-duration-fast) var(--ds-motion-easing-standard),     border-color var(--ds-motion-duration-fast) var(--ds-motion-easing-standard)}.tag--sm.sc-ds-tag{min-height:var(--ds-space-5);padding-block:max(0px, (var(--ds-space-5) - 1lh - 2 * var(--ds-size-border-width)) / 2);padding-inline:var(--ds-space-1) var(--ds-space-2);font-size:var(--ds-font-size-xs)}.tag--rounded.sc-ds-tag{border-radius:var(--ds-radius-xsm)}.tag--interactive.sc-ds-tag:hover{background:var(--ds-color-surface-muted)}.tag--selected.sc-ds-tag{color:var(--ds-color-action-fg);background:var(--ds-color-action-bg);border-color:var(--ds-color-action-bg)}.tag--selected.tag--interactive.sc-ds-tag:hover{background:var(--ds-color-action-bg-hover);border-color:var(--ds-color-action-bg-hover)}.tag--disabled.sc-ds-tag{opacity:var(--ds-opacity-50)}.tag__icon.sc-ds-tag,.tag__action-icon.sc-ds-tag{flex-shrink:0;width:var(--ds-size-icon-sm);height:var(--ds-size-icon-sm)}.tag--sm.sc-ds-tag .tag__icon.sc-ds-tag,.tag--sm.sc-ds-tag .tag__action-icon.sc-ds-tag{width:var(--ds-space-3);height:var(--ds-space-3)}.tag__label.sc-ds-tag{min-width:0}.tag__action.sc-ds-tag{display:inline-flex;align-items:center;justify-content:center;padding:0;margin:0 calc(-1 * var(--ds-space-1)) 0 0;color:inherit;cursor:pointer;background:transparent;border:0;border-radius:var(--ds-radius-huge)}.tag__action.sc-ds-tag:disabled{cursor:not-allowed}.tag__action.sc-ds-tag:focus-visible{outline:var(--ds-size-focus-ring-width) solid var(--ds-color-focus);outline-offset:2px}.tag__action-icon.sc-ds-tag{transition:transform var(--ds-motion-duration-fast) var(--ds-motion-easing-standard)}.tag__action-icon--open.sc-ds-tag{transform:rotate(180deg)}@media (forced-colors: active){.tag--selected.sc-ds-tag{color:ButtonFace;background:ButtonText;border-color:ButtonText}}@media (prefers-reduced-motion: reduce){.tag.sc-ds-tag,.tag__action-icon.sc-ds-tag{transition:none}}", kl = g(class extends m {
  constructor(e) {
    super(), e !== !1 && this.__registerHost(), this.dsRemove = y(this, "dsRemove"), this.dsToggle = y(this, "dsToggle");
  }
  label;
  icon = "check";
  selected = !1;
  removable = !1;
  expandable = !1;
  expanded = !1;
  disabled = !1;
  size = "md";
  shape = "pill";
  removeLabel = "Remover";
  expandLabel = "Expandir";
  collapseLabel = "Recolher";
  dsRemove;
  dsToggle;
  onRemove = () => {
    this.disabled || this.dsRemove.emit({ label: this.label ?? "" });
  };
  onToggle = () => {
    this.disabled || (this.expanded = !this.expanded, this.dsToggle.emit({ expanded: this.expanded }));
  };
  render() {
    const e = N(this.icon) ? this.icon : void 0, t = _l({ size: this.size, shape: this.shape, selected: this.selected, disabled: this.disabled, interactive: this.removable || this.expandable });
    return a(p, { key: "e44eefb2ae7fb1c0c5fb696653af8efa48ff0223" }, a("span", { key: "7e0cc8d161a7197be6941be2d7f9ea0f6f43587e", class: t }, e !== void 0 && a(f, { key: "01ba6a531580a99aa5a7def86b8434e5c891a3d5", name: e, class: "tag__icon" }), a("span", { key: "b446c28c26e7c5c933f7677ba30aa18d5f65d018", class: "tag__label" }, this.label, a("slot", { key: "1361ce1912de156cb77d45fa052bbd4aa759b22e" })), this.expandable && a("button", { key: "42a19b8a505cad6bcc5069006d7a0f2c8e8c3c9b", type: "button", class: "tag__action", "aria-expanded": this.expanded ? "true" : "false", "aria-label": _t(this.expanded ? this.collapseLabel : this.expandLabel, this.label), disabled: this.disabled, onClick: this.onToggle }, a(f, { key: "b5009d4eb6ae5806a0b19965d591e2173a003110", name: "chevron-down", class: `tag__action-icon${this.expanded ? " tag__action-icon--open" : ""}` })), this.removable && a("button", { key: "d3bf1f8bce3a797a97dca8c1f551f5e4a5d799eb", type: "button", class: "tag__action", "aria-label": _t(this.removeLabel, this.label), disabled: this.disabled, onClick: this.onRemove }, a(f, { key: "5fe71b3cf5f75a25a47dc8149add9ce7ab285ff6", name: "close", class: "tag__action-icon" }))));
  }
  static get style() {
    return yl();
  }
}, [774, "ds-tag", { label: [1], icon: [1], selected: [4], removable: [4], expandable: [4], expanded: [1540], disabled: [4], size: [1], shape: [1], removeLabel: [1, "remove-label"], expandLabel: [1, "expand-label"], collapseLabel: [1, "collapse-label"] }]);
function xl() {
  if (typeof customElements > "u")
    return;
  ["ds-tag"].forEach(((e) => {
    e === "ds-tag" && (customElements.get(e) || customElements.define(e, kl));
  }));
}
const wl = xl, zl = ["xs", "sm", "md", "lg"], Cl = ["online", "offline", "busy"], $l = { online: "Online", offline: "Offline", busy: "Ocupado" }, Ll = /* @__PURE__ */ new Set(["de", "da", "do", "das", "dos", "e", "di", "du", "del", "della", "van", "von", "la", "le"]);
function ts(s) {
  return (Array.from(s)[0] ?? "").toLocaleUpperCase("pt-BR");
}
function Ds(s) {
  const e = (s ?? "").trim().split(/\s+/).filter(((o) => o !== ""));
  if (e.length === 0) return "";
  const t = e.filter(((o, n) => n === 0 || !Ll.has(o.toLocaleLowerCase("pt-BR")))), r = t[0] ?? e[0] ?? "", i = t.length > 1 ? t[t.length - 1] : void 0;
  return i === void 0 ? ts(r) : ts(r) + ts(i);
}
function Ml(s) {
  return Array.from((s ?? "").trim()).slice(0, 2).join("").toLocaleUpperCase("pt-BR");
}
function Hl(s) {
  return zl.includes(s) ? s : "md";
}
function wa(s) {
  return s !== void 0 && Cl.includes(s) ? s : void 0;
}
function El(s, e) {
  const t = e?.trim() ?? "";
  return t === "" ? $l[s] : t;
}
function Vl(s, e) {
  const t = ["avatar", `avatar--${Hl(s)}`], r = wa(e);
  return r !== void 0 && t.push(`avatar--${r}`), t.join(" ");
}
const Sl = () => ".sc-ds-avatar-h{display:inline-flex;vertical-align:middle;font-family:var(--ds-font-family-sans)}.avatar.sc-ds-avatar{--ds-avatar-size:calc(var(--ds-space-6) + var(--ds-space-2));--ds-avatar-font:var(--ds-font-size-sm);--ds-avatar-status:var(--ds-color-text-muted);position:relative;display:inline-flex;flex-shrink:0;width:var(--ds-avatar-size);height:var(--ds-avatar-size)}.avatar--xs.sc-ds-avatar{--ds-avatar-size:var(--ds-space-5);--ds-avatar-font:var(--ds-font-size-10)}.avatar--sm.sc-ds-avatar{--ds-avatar-size:var(--ds-space-6);--ds-avatar-font:var(--ds-font-size-xs)}.avatar--lg.sc-ds-avatar{--ds-avatar-size:var(--ds-space-7);--ds-avatar-font:var(--ds-font-size-md)}.avatar__image.sc-ds-avatar,.avatar__initials.sc-ds-avatar,.avatar__fallback.sc-ds-avatar{box-sizing:border-box;width:100%;height:100%;overflow:hidden;border-radius:var(--ds-radius-huge)}.avatar__image.sc-ds-avatar{object-fit:cover}.avatar__initials.sc-ds-avatar,.avatar__fallback.sc-ds-avatar{display:inline-flex;align-items:center;justify-content:center;color:var(--ds-color-text-default);background:var(--ds-color-surface-strong);box-shadow:inset 0 0 0 var(--ds-size-border-width) var(--ds-color-border-strong)}.avatar__initials.sc-ds-avatar{font-size:var(--ds-avatar-font);font-weight:var(--ds-font-weight-bold);line-height:1;letter-spacing:var(--ds-font-letter-spacing-caps);user-select:none}.avatar__icon.sc-ds-avatar{width:70%;height:70%;color:var(--ds-color-text-muted)}.avatar__status.sc-ds-avatar{position:absolute;right:0;bottom:0;box-sizing:border-box;width:30%;height:30%;background:var(--ds-avatar-status);border:var(--ds-size-border-width) solid var(--ds-color-surface);border-radius:var(--ds-radius-huge)}.avatar--lg.sc-ds-avatar .avatar__status.sc-ds-avatar,.avatar--md.sc-ds-avatar .avatar__status.sc-ds-avatar{border-width:calc(2 * var(--ds-size-border-width))}.avatar--online.sc-ds-avatar{--ds-avatar-status:var(--ds-color-action-positive-bg)}.avatar--busy.sc-ds-avatar{--ds-avatar-status:var(--ds-color-status-danger-fg)}.avatar__sr.sc-ds-avatar{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap;border:0}@media (forced-colors: active){.avatar__status.sc-ds-avatar{border-color:currentcolor}.avatar__initials.sc-ds-avatar,.avatar__fallback.sc-ds-avatar{border:var(--ds-size-border-width) solid currentcolor}}", Tl = g(class extends m {
  constructor(e) {
    super(), e !== !1 && this.__registerHost();
  }
  src;
  alt;
  name;
  initials;
  size = "md";
  status;
  statusLabel;
  body() {
    const e = this.name?.trim() ?? "";
    if (this.src !== void 0 && this.src.trim() !== "")
      return a("img", { class: "avatar__image", src: this.src, alt: this.alt ?? e });
    const r = e !== "", i = Ml(this.initials) || Ds(e), o = r ? { role: "img", "aria-label": e } : { "aria-hidden": "true" };
    return i !== "" ? a("span", { class: "avatar__initials", ...o }, i) : a("span", { class: "avatar__fallback", ...o }, a(f, { name: "user-solid", class: "avatar__icon" }));
  }
  render() {
    const e = wa(this.status);
    return a(p, { key: "45fad3c2db144635a9b9c2fd18b67081b9d9361b" }, a("span", { key: "3eed4bf8b45a84df8334975890972c8d0cde2cb6", class: Vl(this.size, e) }, this.body(), e !== void 0 && a("span", { key: "8d7635a6957a1d41cade963f3e245d8ca473f89c", class: "avatar__status" }, a("span", { key: "9336f997c6f58db03acd507bcabd8733a0140b2c", class: "avatar__sr" }, El(e, this.statusLabel)))));
  }
  static get style() {
    return Sl();
  }
}, [514, "ds-avatar", { src: [1], alt: [1], name: [1], initials: [1], size: [1], status: [1], statusLabel: [1, "status-label"] }]);
function Nl() {
  if (typeof customElements > "u")
    return;
  ["ds-avatar"].forEach(((e) => {
    e === "ds-avatar" && (customElements.get(e) || customElements.define(e, Tl));
  }));
}
const Il = Nl;
function H(s) {
  return typeof s == "string" && s.trim() !== "" ? s : void 0;
}
function xs(s) {
  return typeof s == "object" && s !== null && !Array.isArray(s);
}
const Al = ["start", "center", "end"];
function Dl(s) {
  const e = [];
  for (const t of C(s)) {
    const r = H(t.key);
    if (r === void 0) continue;
    const i = Al.includes(t.align) ? t.align : "start", o = H(t.width);
    e.push({ key: r, label: H(t.label) ?? r, align: i, sortable: t.sortable === !0, ...o === void 0 ? {} : { width: o } });
  }
  return e;
}
function as(s) {
  const e = [];
  return C(s).forEach(((t, r) => {
    const i = xs(t.cells) ? t.cells : void 0;
    if (i === void 0) return;
    const o = typeof t.id == "number" && Number.isFinite(t.id) ? String(t.id) : H(t.id) ?? String(r);
    e.push({ id: o, cells: i, selected: t.selected === !0 });
  })), e;
}
function jl(s) {
  const e = H(s.icon), t = H(s.label);
  if (e === void 0 || t === void 0) return;
  const r = H(s.href), i = H(s.tone), o = ra.includes(i ?? "") ? i : void 0;
  return { icon: e, label: t, name: H(s.name) ?? t, ...r === void 0 ? {} : { href: r }, ...o === void 0 ? {} : { tone: o } };
}
function Fl(s) {
  if (s == null) return { kind: "empty" };
  if (typeof s == "number")
    return Number.isFinite(s) ? { kind: "number", text: String(s) } : { kind: "empty" };
  if (typeof s == "boolean") return { kind: "text", text: s ? "Sim" : "Não" };
  if (typeof s == "string")
    return s.trim() === "" ? { kind: "empty" } : { kind: "text", text: s };
  if (!xs(s)) return { kind: "empty" };
  if (Array.isArray(s.actions)) {
    const n = s.actions.filter(xs).map(jl).filter(((d) => d !== void 0));
    return n.length === 0 ? { kind: "empty" } : { kind: "actions", actions: n };
  }
  const e = H(s.text) ?? H(s.label), t = H(s.href);
  if (t !== void 0 && e !== void 0) return { kind: "link", text: e, href: t };
  if ("avatar" in s && e !== void 0) {
    const n = H(s.avatar), d = H(s.initials) ?? Ds(e);
    return { kind: "avatar", text: e, initials: d, ...n === void 0 ? {} : { src: n } };
  }
  const r = H(s.status);
  if (r !== void 0 && e !== void 0) {
    const n = ka.includes(r) ? r : "neutral";
    return { kind: "status", text: e, tone: n };
  }
  const i = H(s.badge);
  if (i !== void 0 && e !== void 0) {
    const n = _e.includes(i) ? i : "neutral";
    return { kind: "badge", text: e, tone: n };
  }
  if (typeof s.number == "number" && Number.isFinite(s.number))
    return { kind: "number", text: String(s.number) };
  const o = H(s.number);
  return o !== void 0 ? { kind: "number", text: o } : e === void 0 ? { kind: "empty" } : { kind: "text", text: e };
}
function Ol(s) {
  return "text" in s ? s.text : "";
}
function js(s) {
  return s === "desc" ? "desc" : "asc";
}
function Zl(s, e, t) {
  return s !== t ? "asc" : js(e) === "asc" ? "desc" : "asc";
}
function ql(s, e, t) {
  if (s === t)
    return js(e) === "asc" ? "ascending" : "descending";
}
function Pl(s, e, t) {
  return s.replaceAll("{key}", encodeURIComponent(e)).replaceAll("{dir}", encodeURIComponent(t));
}
function yt(s) {
  return s.filter(((e) => e.selected)).map(((e) => e.id));
}
function Wl(s, e) {
  if (s.length === 0) return "none";
  const t = s.filter(((r) => e.includes(r))).length;
  return t === 0 ? "none" : t === s.length ? "all" : "some";
}
function Bl(s, e, t, r) {
  const i = new Set(e);
  return r ? i.add(t) : i.delete(t), s.filter(((o) => i.has(o)));
}
const Rl = () => '.sc-ds-table-h{display:block;min-width:0;font-family:var(--ds-font-family-sans)}.table.sc-ds-table{display:flex;flex-direction:column;gap:var(--ds-space-3);color:var(--ds-color-text-default)}.table__wrap.sc-ds-table{position:relative;timeline-scope:--ds-table-x}.table__scroll.sc-ds-table{overflow-x:auto;scrollbar-color:var(--ds-color-text-muted) transparent;scroll-timeline:--ds-table-x inline}.table__wrap.sc-ds-table::before,.table__wrap.sc-ds-table::after{position:absolute;top:0;bottom:0;z-index:1;width:var(--ds-space-5);pointer-events:none;content:"";opacity:var(--ds-opacity-0)}.table__wrap.sc-ds-table::before{left:0;background:linear-gradient(to right, var(--ds-color-surface-strong), transparent);animation:ds-table-shade-start linear both;animation-timeline:--ds-table-x}.table__wrap.sc-ds-table::after{right:0;background:linear-gradient(to left, var(--ds-color-surface-strong), transparent);animation:ds-table-shade-end linear both;animation-timeline:--ds-table-x}@keyframes ds-table-shade-start{0%{opacity:var(--ds-opacity-0)}15%,100%{opacity:var(--ds-opacity-70)}}@keyframes ds-table-shade-end{0%,85%{opacity:var(--ds-opacity-70)}100%{opacity:var(--ds-opacity-0)}}.table__table.sc-ds-table,.table__scroll.sc-ds-table-s>table,.table__scroll .sc-ds-table-s>table{width:100%;min-width:100%;font-size:var(--ds-font-size-sm);line-height:var(--ds-font-line-height-normal);border-spacing:0;border-collapse:separate;background:var(--ds-color-surface);border:var(--ds-size-border-width) solid var(--ds-color-border);border-radius:var(--ds-radius-xsm)}@media (width < 48rem){.table__table.sc-ds-table,.table__scroll.sc-ds-table-s>table,.table__scroll .sc-ds-table-s>table{min-width:36rem}}@media (width < 48rem){.table--fit.sc-ds-table .table__table.sc-ds-table,.table--fit .table__scroll.sc-ds-table-s>table,.table__scroll.sc-ds-table-s>table,.table__scroll .sc-ds-table-s>table{min-width:100%}}.table__caption.sc-ds-table{padding:var(--ds-space-2) var(--ds-space-3);font-size:var(--ds-font-size-md);font-weight:var(--ds-font-weight-semibold);text-align:start;caption-side:top}.table__caption--hidden.sc-ds-table,.table__sr.sc-ds-table{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap;border:0}.table__th.sc-ds-table,.table__td.sc-ds-table,.table__scroll.sc-ds-table-s>table th,.table__scroll .sc-ds-table-s>table th,.table__scroll.sc-ds-table-s>table td,.table__scroll .sc-ds-table-s>table td{padding:var(--ds-space-2) var(--ds-space-3);text-align:start;vertical-align:middle;border-bottom:var(--ds-size-border-width) solid var(--ds-color-border)}.table__th.sc-ds-table,.table__scroll.sc-ds-table-s>table thead th,.table__scroll .sc-ds-table-s>table thead th{font-weight:var(--ds-font-weight-semibold);color:var(--ds-color-text-default);white-space:nowrap;background:var(--ds-color-surface-muted)}.table__body.sc-ds-table .table__td.sc-ds-table,.table__body.sc-ds-table th.table__td.sc-ds-table{font-weight:var(--ds-font-weight-regular)}.table__body.sc-ds-table tr.sc-ds-table:last-child>.table__td.sc-ds-table,.table__scroll.sc-ds-table-s>table tbody tr:last-child>td,.table__scroll .sc-ds-table-s>table tbody tr:last-child>td,.table__scroll.sc-ds-table-s>table tbody tr:last-child>th,.table__scroll .sc-ds-table-s>table tbody tr:last-child>th{border-bottom:0}.table--zebra.sc-ds-table .table__body.sc-ds-table tr.sc-ds-table:nth-child(even)>.table__td.sc-ds-table,.table--zebra.sc-ds-table-s>table tbody tr:nth-child(even)>td,.table--zebra .sc-ds-table-s>table tbody tr:nth-child(even)>td,.table--zebra.sc-ds-table-s>table tbody tr:nth-child(even)>th,.table--zebra .sc-ds-table-s>table tbody tr:nth-child(even)>th{background:var(--ds-color-surface-muted)}.table__row.sc-ds-table:hover>.table__td.sc-ds-table{background:var(--ds-color-surface-tint)}.table__row--selected.sc-ds-table>.table__td.sc-ds-table{background:var(--ds-color-action-soft)}.table__cell--center.sc-ds-table{text-align:center}.table__cell--end.sc-ds-table,.table__cell--number.sc-ds-table{text-align:end}.table__cell--number.sc-ds-table{font-variant-numeric:tabular-nums}.table__th--select.sc-ds-table,.table__td--select.sc-ds-table{width:var(--ds-space-7);text-align:center}.table__check.sc-ds-table{width:var(--ds-size-icon-md);height:var(--ds-size-icon-md);margin:0;vertical-align:middle;cursor:pointer;accent-color:var(--ds-color-action-bg)}.table__check.sc-ds-table:focus-visible{outline:var(--ds-size-focus-ring-width) solid var(--ds-color-focus);outline-offset:2px}.table__sort.sc-ds-table{display:inline-flex;gap:var(--ds-space-1);align-items:center;padding:0;margin:0;font:inherit;color:inherit;text-decoration:none;cursor:pointer;background:transparent;border:0;border-radius:var(--ds-radius-xsm)}.table__sort.sc-ds-table:hover .table__sort-label.sc-ds-table{text-decoration:underline}.table__sort.sc-ds-table:focus-visible{outline:var(--ds-size-focus-ring-width) solid var(--ds-color-focus);outline-offset:2px}.table__sort-icon.sc-ds-table{flex-shrink:0;width:var(--ds-size-icon-sm);height:var(--ds-size-icon-sm);color:var(--ds-color-text-muted)}[aria-sort].sc-ds-table .table__sort-icon.sc-ds-table{color:var(--ds-color-accent)}.table__link.sc-ds-table{color:var(--ds-color-link);text-decoration:underline;text-underline-offset:0.15em}.table__link.sc-ds-table:hover{color:var(--ds-color-link-hover)}.table__link.sc-ds-table:focus-visible{outline:var(--ds-size-focus-ring-width) solid var(--ds-color-focus);outline-offset:2px}.table__person.sc-ds-table{display:inline-flex;gap:var(--ds-space-2);align-items:center;min-width:0}.table__avatar.sc-ds-table{display:inline-flex;flex-shrink:0;align-items:center;justify-content:center;width:var(--ds-space-5);height:var(--ds-space-5);overflow:hidden;font-size:var(--ds-font-size-10);font-weight:var(--ds-font-weight-bold);line-height:1;color:var(--ds-color-text-default);background:var(--ds-color-surface-strong);border-radius:var(--ds-radius-huge)}.table__avatar-image.sc-ds-table{width:100%;height:100%;object-fit:cover}.table__actions.sc-ds-table{display:inline-flex;gap:var(--ds-space-1);align-items:center;margin:calc(-1 * var(--ds-space-1)) 0}.table__placeholder.sc-ds-table{color:var(--ds-color-text-muted)}.table__empty.sc-ds-table{padding:var(--ds-space-5) var(--ds-space-3);color:var(--ds-color-text-muted);text-align:center}.table__footer.sc-ds-table{display:flex;flex-wrap:wrap;gap:var(--ds-space-3);align-items:center;justify-content:space-between}.table__footer.sc-ds-table:not(:has(*)){display:none}@media (forced-colors: active){.table__th.sc-ds-table,.table__td.sc-ds-table,.table__scroll.sc-ds-table-s>table th,.table__scroll .sc-ds-table-s>table th,.table__scroll.sc-ds-table-s>table td,.table__scroll .sc-ds-table-s>table td{border-bottom-color:CanvasText}}@media (prefers-reduced-motion: reduce){.table__wrap.sc-ds-table::before,.table__wrap.sc-ds-table::after{animation-timing-function:steps(1, end)}}', Ul = g(class extends m {
  constructor(e) {
    super(), e !== !1 && this.__registerHost(), this.dsSort = y(this, "dsSort"), this.dsSelectionChange = y(this, "dsSelectionChange"), this.dsAction = y(this, "dsAction");
  }
  caption;
  hideCaption = !1;
  columns = "[]";
  rows = "[]";
  zebra = !1;
  fit = !1;
  sort;
  sortDir = "asc";
  sortHrefTemplate;
  selectable = !1;
  name = "selected";
  selectLabel = "Selecionar";
  selectAllLabel = "Selecionar todos";
  emptyText = "Nenhum registro encontrado";
  dsSort;
  dsSelectionChange;
  dsAction;
  hydrated = !1;
  selected = [];
  componentWillLoad() {
    this.selected = yt(as(this.rows));
  }
  componentDidLoad() {
    this.hydrated = !0;
  }
  onRowsChange() {
    this.selected = yt(as(this.rows));
  }
  setSelection(e) {
    this.selected = e, this.dsSelectionChange.emit({ ids: e });
  }
  header(e) {
    if (!e.sortable) return e.label;
    const t = this.sort === e.key, r = Zl(this.sort, this.sortDir, e.key), i = t ? js(this.sortDir) === "desc" ? "chevron-down" : "chevron-up" : "sort", o = [a("span", { class: "table__sort-label" }, e.label), a(f, { name: i, class: "table__sort-icon" })], n = this.sortHrefTemplate?.trim() ?? "";
    return n !== "" ? a("a", { class: "table__sort", href: Pl(n, e.key, r) }, o) : a("button", { type: "button", class: "table__sort", onClick: () => this.dsSort.emit({ key: e.key, dir: r }) }, o);
  }
  cell(e, t) {
    switch (e.kind) {
      case "empty":
        return a("span", { class: "table__placeholder" }, "—");
      case "text":
      case "number":
        return e.text;
      case "link":
        return a("a", { class: "table__link", href: e.href }, e.text);
      case "avatar":
        return a("span", { class: "table__person" }, a("span", { class: "table__avatar", "aria-hidden": "true" }, e.src !== void 0 ? a("img", { class: "table__avatar-image", src: e.src, alt: "" }) : e.initials), a("span", { class: "table__person-name" }, e.text));
      case "status":
        return a("ds-status", { tone: e.tone }, e.text);
      case "badge":
        return a("ds-badge", { tone: e.tone, size: "sm" }, e.text);
      case "actions":
        return a("span", { class: "table__actions" }, e.actions.map(((r) => a("ds-button", { appearance: "text", tone: r.tone ?? "neutral", size: "sm", icon: N(r.icon) ? r.icon : "more-horizontal", label: r.label, href: r.href, onClick: r.href === void 0 ? () => this.dsAction.emit({ rowId: t.id, action: r.name }) : void 0 }))));
    }
  }
  selectAll(e) {
    const t = Wl(e, this.selected);
    return a("input", { class: "table__check", type: "checkbox", "aria-label": this.selectAllLabel, checked: t === "all", indeterminate: t === "some", onChange: (r) => this.setSelection(r.target.checked ? e : []) });
  }
  rowCheck(e, t, r) {
    return a("input", { class: "table__check", type: "checkbox", name: `${this.name}[]`, value: e.id, checked: this.selected.includes(e.id), "aria-label": `${this.selectLabel} ${r || e.id}`, onChange: (i) => this.setSelection(Bl(t, this.selected, e.id, i.target.checked)) });
  }
  table(e, t) {
    const r = t.map(((o) => o.id)), i = e.length + (this.selectable ? 1 : 0);
    return a("table", { class: "table__table" }, this.caption !== void 0 && this.caption !== "" && a("caption", { class: { table__caption: !0, "table__caption--hidden": this.hideCaption } }, this.caption), a("thead", { class: "table__head" }, a("tr", null, this.selectable && a("th", { scope: "col", class: "table__th table__th--select" }, this.hydrated ? this.selectAll(r) : a("span", { class: "table__sr" }, this.selectLabel)), e.map(((o) => a("th", { scope: "col", class: `table__th table__cell--${o.align}`, style: o.width === void 0 ? void 0 : { width: o.width }, "aria-sort": ql(this.sort, this.sortDir, o.key) }, this.header(o)))))), a("tbody", { class: "table__body" }, t.length === 0 ? a("tr", null, a("td", { class: "table__td table__empty", colSpan: i }, this.emptyText)) : t.map(((o) => {
      const n = e.map(((c) => Fl(o.cells[c.key]))), d = Ol(n[0] ?? { kind: "empty" }), l = this.selected.includes(o.id);
      return a("tr", { class: { table__row: !0, "table__row--selected": l } }, this.selectable && a("td", { class: "table__td table__td--select" }, this.rowCheck(o, r, d)), e.map(((c, u) => {
        const h = n[u] ?? { kind: "empty" }, b = `table__td table__cell--${c.align} table__cell--${h.kind}`;
        return u === 0 ? a("th", { scope: "row", class: b }, this.cell(h, o)) : a("td", { class: b }, this.cell(h, o));
      })));
    }))));
  }
  render() {
    const e = Dl(this.columns), t = as(this.rows), r = e.length === 0;
    return a(p, { key: "a2356888ba2646336e9f637567979acad53b3804" }, a("div", { key: "cccf91b12ce8b6026ef96ecbf6942e09598a1dc8", class: { table: !0, "table--zebra": this.zebra, "table--fit": this.fit, "table--composed": r } }, a("div", { key: "93c136f9b6257870b5c6d6ddcc82e5658d908773", class: "table__wrap" }, a("div", { key: "740b9045eac078d49eee36232852adce94dfc1ad", class: "table__scroll" }, r ? a("slot", null) : this.table(e, t))), a("div", { key: "8166f801a875d279f81699f72b3f09a0a9b8bf3d", class: "table__footer" }, a("slot", { key: "b756594e510649dc34fe775373fa344ea488fa4a", name: "footer" }))));
  }
  static get watchers() {
    return { rows: [{ onRowsChange: 0 }] };
  }
  static get style() {
    return Rl();
  }
}, [774, "ds-table", { caption: [1], hideCaption: [4, "hide-caption"], columns: [1], rows: [1], zebra: [4], fit: [4], sort: [1], sortDir: [1, "sort-dir"], sortHrefTemplate: [1, "sort-href-template"], selectable: [4], name: [1], selectLabel: [1, "select-label"], selectAllLabel: [1, "select-all-label"], emptyText: [1, "empty-text"], hydrated: [32], selected: [32] }, void 0, { rows: [{ onRowsChange: 0 }] }]);
function Kl() {
  if (typeof customElements > "u")
    return;
  ["ds-table", "ds-badge", "ds-button", "ds-status"].forEach(((e) => {
    switch (e) {
      case "ds-table":
        customElements.get(e) || customElements.define(e, Ul);
        break;
      case "ds-badge":
        customElements.get(e) || ce();
        break;
      case "ds-button":
        customElements.get(e) || oa();
        break;
      case "ds-status":
        customElements.get(e) || xa();
        break;
    }
  }));
}
const Yl = Kl, Gl = ["primary", "success", "warning", "danger", "neutral"];
function Xl(s) {
  const e = s.size === "sm" ? "sm" : "md", t = s.appearance === "outline" ? "outline" : "muted", r = Gl.includes(s.tone ?? "") ? s.tone : "primary";
  return `kpi kpi--${e} kpi--${t} kpi--${r}`;
}
function za(s) {
  if (s == null || s === "") return;
  const e = typeof s == "number" ? s : Number(s);
  if (Number.isFinite(e))
    return Math.round(Math.min(100, Math.max(0, e)));
}
function Jl(s, e = 10) {
  const t = Math.max(1, Math.floor(e)), r = Math.round((za(s) ?? 0) / (100 / t));
  return Array.from({ length: t }, ((i, o) => {
    const n = (o + 1) / t;
    return { tone: n <= 0.4 ? "success" : n <= 0.7 ? "tertiary" : n <= 0.9 ? "warning" : "danger", filled: o < r };
  }));
}
const Ql = () => ".sc-ds-kpi-h{display:block;min-width:0;font-family:var(--ds-font-family-sans)}.kpi.sc-ds-kpi{--ds-kpi-icon:var(--ds-color-accent);display:flex;flex-direction:column;gap:var(--ds-space-2);box-sizing:border-box;height:100%;padding:var(--ds-space-3) var(--ds-space-4);color:var(--ds-color-text-default);background:var(--ds-color-surface-muted);border:var(--ds-size-border-width) solid var(--ds-color-surface-muted);border-radius:var(--ds-radius-xsm)}.kpi--outline.sc-ds-kpi{background:var(--ds-color-surface);border-color:var(--ds-color-border)}.kpi--sm.sc-ds-kpi{gap:var(--ds-space-1);padding:var(--ds-space-2) var(--ds-space-3)}.kpi--success.sc-ds-kpi{--ds-kpi-icon:var(--ds-color-status-success-fg)}.kpi--warning.sc-ds-kpi{--ds-kpi-icon:var(--ds-color-status-warning-fg)}.kpi--danger.sc-ds-kpi{--ds-kpi-icon:var(--ds-color-status-danger-fg)}.kpi--neutral.sc-ds-kpi{--ds-kpi-icon:var(--ds-color-text-muted)}.kpi__head.sc-ds-kpi{display:flex;gap:var(--ds-space-1);align-items:center;min-width:0;font-size:var(--ds-font-size-xs);line-height:var(--ds-font-line-height-normal);color:var(--ds-color-text-muted)}.kpi__icon.sc-ds-kpi{flex-shrink:0;width:var(--ds-size-icon-sm);height:var(--ds-size-icon-sm);color:var(--ds-kpi-icon)}.kpi__label.sc-ds-kpi{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.kpi__help.sc-ds-kpi{display:inline-flex;flex-shrink:0;align-items:center;cursor:help}.kpi__help-icon.sc-ds-kpi{width:var(--ds-space-3);height:var(--ds-space-3)}.kpi__sr.sc-ds-kpi{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap;border:0}.kpi__actions.sc-ds-kpi{display:inline-flex;gap:var(--ds-space-1);align-items:center;margin-left:auto}.kpi__actions.sc-ds-kpi:empty{display:none}.kpi__value.sc-ds-kpi{font-size:var(--ds-font-size-2xl);font-weight:var(--ds-font-weight-bold);line-height:var(--ds-font-line-height-tight);overflow-wrap:anywhere}.kpi--sm.sc-ds-kpi .kpi__value.sc-ds-kpi{font-size:var(--ds-font-size-xl)}.kpi__progress.sc-ds-kpi{display:flex;flex-direction:column;gap:var(--ds-space-1)}.kpi__progress-text.sc-ds-kpi{display:flex;gap:var(--ds-space-2);align-items:baseline;margin:0;font-size:var(--ds-font-size-xs);color:var(--ds-color-text-muted)}.kpi__progress-label.sc-ds-kpi{font-size:var(--ds-font-size-sm);color:var(--ds-color-text-default)}.kpi__meter.sc-ds-kpi{display:flex;gap:var(--ds-space-1);height:var(--ds-space-2)}.kpi__segment.sc-ds-kpi{--ds-kpi-segment:var(--ds-color-surface-strong);flex:1 1 0;min-width:0;background:var(--ds-color-surface-strong);border-radius:var(--ds-radius-1xsm);transition:background-color var(--ds-motion-duration-base) var(--ds-motion-easing-standard)}.kpi__segment--success.sc-ds-kpi{--ds-kpi-segment:var(--ds-color-action-positive-bg)}.kpi__segment--tertiary.sc-ds-kpi{--ds-kpi-segment:var(--ds-color-action-tertiary-bg)}.kpi__segment--warning.sc-ds-kpi{--ds-kpi-segment:var(--ds-color-status-warning-fg)}.kpi__segment--danger.sc-ds-kpi{--ds-kpi-segment:var(--ds-color-status-danger-fg)}.kpi__segment--filled.sc-ds-kpi{background:var(--ds-kpi-segment)}@media (forced-colors: active){.kpi.sc-ds-kpi{border-color:CanvasText}.kpi__segment.sc-ds-kpi{border:var(--ds-size-border-width) solid CanvasText}.kpi__segment--filled.sc-ds-kpi{background:CanvasText}}@media (prefers-reduced-motion: reduce){.kpi__segment.sc-ds-kpi{transition:none}}", eu = g(class extends m {
  constructor(e) {
    super(), e !== !1 && this.__registerHost();
  }
  label = "";
  value = "";
  icon = "chart-line";
  help;
  size = "md";
  tone = "primary";
  appearance = "muted";
  progress;
  progressLabel;
  progressText;
  meter(e) {
    const t = this.progressLabel !== void 0 && this.progressLabel !== "" || this.progressText !== void 0 && this.progressText !== "";
    return a("div", { class: "kpi__progress" }, t && a("p", { class: "kpi__progress-text" }, this.progressLabel && a("strong", { class: "kpi__progress-label" }, this.progressLabel), this.progressText && a("span", null, this.progressText)), a("div", { class: "kpi__meter", role: "meter", "aria-valuemin": "0", "aria-valuemax": "100", "aria-valuenow": String(e), "aria-valuetext": this.progressText || `${e}%`, "aria-label": this.progressLabel || this.label }, Jl(e).map(((r) => a("span", { class: { kpi__segment: !0, [`kpi__segment--${r.tone}`]: !0, "kpi__segment--filled": r.filled } })))));
  }
  render() {
    const e = N(this.icon) ? this.icon : void 0, t = za(this.progress);
    return a(p, { key: "5a1fd45684b14903a29f862b3415553b3c8660c4" }, a("div", { key: "581cb4f48fde3881072510af0b2fa9fb0ef20361", class: Xl({ size: this.size, appearance: this.appearance, tone: this.tone }) }, a("div", { key: "d032b9c46fe02424db882c58de082ef83b3c1c92", class: "kpi__head" }, e !== void 0 && a(f, { key: "0bdae3b2f4cf30cef841387300ea96e5cae428a8", name: e, class: "kpi__icon" }), a("span", { key: "28e92f35e9f62c2c5d439d300b4f91eca47a35ca", class: "kpi__label" }, this.label), this.help !== void 0 && this.help !== "" && a("span", { key: "d60675b8a5e117dff75beaf80920904913aab46f", class: "kpi__help", title: this.help }, a(f, { key: "e0b4417d5167d95f8c37a57a6867829e9ac32f8a", name: "help-circle", class: "kpi__help-icon" }), a("span", { key: "4c7db123e91abd49c24673c4b5c7007de59975b2", class: "kpi__sr" }, this.help)), a("span", { key: "48f745f66cf96d7c5a60a31456a7ed08cf731d05", class: "kpi__actions" }, a("slot", { key: "1cadb3a9e58ef0fcc33b2c0dc99ceab59b102251", name: "actions" }))), a("span", { key: "e832aa79586085a7276404f7f5419b5034e08333", class: "kpi__value" }, this.value), t !== void 0 && this.meter(t)));
  }
  static get style() {
    return Ql();
  }
}, [774, "ds-kpi", { label: [1], value: [1], icon: [1], help: [1], size: [1], tone: [1], appearance: [1], progress: [8], progressLabel: [1, "progress-label"], progressText: [1, "progress-text"] }]);
function su() {
  if (typeof customElements > "u")
    return;
  ["ds-kpi"].forEach(((e) => {
    e === "ds-kpi" && (customElements.get(e) || customElements.define(e, eu));
  }));
}
const tu = su, rs = ["primary", "secondary", "warning", "danger"], kt = ["circle", "square", "triangle", "diamond"], xt = [void 0, "6 4", "2 4", "8 4 2 4"];
function au(s) {
  if (typeof s == "number") return Number.isFinite(s) ? s : null;
  if (typeof s == "string" && s.trim() !== "") {
    const e = Number(s);
    return Number.isFinite(e) ? e : null;
  }
  return null;
}
function ru(s, e) {
  return typeof e == "string" && rs.includes(e) ? e : rs[Math.abs(s) % rs.length] ?? "primary";
}
function iu(s) {
  const e = [];
  for (const t of C(s)) {
    if (!Array.isArray(t.values)) continue;
    const r = typeof t.name == "string" && t.name.trim() !== "" ? t.name : `Série ${e.length + 1}`;
    e.push({ name: r, values: t.values.map(au), tone: ru(e.length, t.color) });
  }
  return e;
}
function ou(s) {
  if (!s) return [];
  let e;
  try {
    e = JSON.parse(s);
  } catch {
    return [];
  }
  return Array.isArray(e) ? e.filter(((t) => typeof t == "string" || typeof t == "number")).map(String) : [];
}
const nu = [1, 1.5, 2, 2.5, 5, 10];
function Ca(s) {
  if (Number.isInteger(s)) return 0;
  const e = Math.floor(Math.log10(s)), t = s / 10 ** e, r = Math.max(0, -e);
  return Number.isInteger(t) ? r : r + 1;
}
function du(s, e, t = 5) {
  const r = Math.min(0, Number.isFinite(s) ? s : 0);
  let i = Math.max(0, Number.isFinite(e) ? e : 0);
  i === r && (i = r + 1);
  const o = (i - r) / Math.max(1, t - 1), n = Math.floor(Math.log10(o)), d = o / 10 ** n, c = (nu.find(((v) => v >= d)) ?? 10) * 10 ** n, u = Ca(c), h = Math.floor(r / c) * c, b = Math.ceil(i / c) * c, _ = [];
  for (let v = h; v <= b + c / 2; v += c)
    _.push(Number(v.toFixed(u)));
  return { min: h, max: b, step: c, values: _ };
}
function cu(s, e) {
  const [t, r] = s, [i, o] = e;
  return r === t ? () => i : (n) => i + (n - t) / (r - t) * (o - i);
}
function ws(s, e = 0) {
  const t = Math.abs(s).toFixed(e), [r = "0", i] = t.split("."), o = r.replace(/\B(?=(\d{3})+(?!\d))/g, "."), n = s < 0 && Number(t) !== 0 ? "-" : "";
  return i === void 0 ? `${n}${o}` : `${n}${o},${i}`;
}
function lu(s, e) {
  return ws(s, Ca(e));
}
function uu(s) {
  const e = Number.isFinite(s) && s >= 120 ? Math.round(s) : 240, t = 56, r = 16, i = 12, o = 32;
  return { width: 640, height: e, left: t, right: r, top: i, bottom: o, plotWidth: 640 - t - r, plotHeight: e - i - o };
}
function fu(s) {
  let e = Number.POSITIVE_INFINITY, t = Number.NEGATIVE_INFINITY;
  for (const r of s)
    for (const i of r.values)
      i !== null && (i < e && (e = i), i > t && (t = i));
  return Number.isFinite(e) ? [e, t] : [0, 0];
}
function wt(s, e, t) {
  return t <= 1 ? s.left + s.plotWidth / 2 : s.left + e / (t - 1) * s.plotWidth;
}
function hu(s, e, t) {
  const r = s.plotWidth / Math.max(1, t);
  return s.left + (e + 0.5) * r;
}
function re(s) {
  return Math.round(s * 10) / 10;
}
function bu(s) {
  const e = [];
  let t = !1;
  for (const r of s) {
    if (r === null) {
      t = !1;
      continue;
    }
    e.push(`${t ? "L" : "M"}${re(r.x)} ${re(r.y)}`), t = !0;
  }
  return e.join(" ");
}
function zt(s) {
  return kt[Math.abs(s) % kt.length] ?? "circle";
}
function Ct(s) {
  return xt[Math.abs(s) % xt.length];
}
function $t(s, e, t, r) {
  switch (s) {
    case "square":
      return `M${e - r} ${t - r}h${2 * r}v${2 * r}h${-2 * r}z`;
    case "triangle":
      return `M${e} ${t - r}L${e + r} ${t + r}L${e - r} ${t + r}z`;
    case "diamond":
      return `M${e} ${t - r}L${e + r} ${t}L${e} ${t + r}L${e - r} ${t}z`;
    default:
      return `M${e - r} ${t}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0z`;
  }
}
function pu(s) {
  const e = s.gap ?? 2, t = s.layout.plotWidth / Math.max(1, s.labelCount), r = t * 0.7, i = r / Math.max(1, s.seriesCount), o = Math.max(1, i - e), n = s.layout.left + s.labelIndex * t + (t - r) / 2 + s.seriesIndex * i + e / 2, d = s.y(0), l = s.y(s.value);
  return { x: re(n), y: re(Math.min(d, l)), width: re(o), height: re(Math.max(1, Math.abs(d - l))) };
}
const mu = () => ".sc-ds-chart-h{display:block;min-width:0;font-family:var(--ds-font-family-sans)}.chart.sc-ds-chart{display:flex;flex-direction:column;gap:var(--ds-space-3);margin:0;color:var(--ds-color-text-default)}.chart__scroll.sc-ds-chart{overflow-x:auto;scrollbar-color:var(--ds-color-text-muted) transparent}.chart__svg.sc-ds-chart{display:block;width:100%;min-width:32rem;height:auto;overflow:visible}.chart__grid.sc-ds-chart{stroke:var(--ds-color-border);stroke-dasharray:2 4}.chart__axis.sc-ds-chart{stroke:var(--ds-color-border-strong)}.chart__tick.sc-ds-chart{font-size:var(--ds-font-size-xs);fill:var(--ds-color-text-muted)}.chart__series--primary.sc-ds-chart{color:var(--ds-color-accent)}.chart__series--secondary.sc-ds-chart{color:var(--ds-color-action-positive-bg)}.chart__series--warning.sc-ds-chart{color:var(--ds-color-status-warning-fg)}.chart__series--danger.sc-ds-chart{color:var(--ds-color-status-danger-fg)}.chart__line.sc-ds-chart{fill:none;stroke:currentcolor;stroke-width:2;stroke-linejoin:round;stroke-linecap:round}.chart__marker.sc-ds-chart{fill:var(--ds-color-surface);stroke:currentcolor;stroke-width:2;animation:ds-chart-fade var(--ds-motion-duration-slow) var(--ds-motion-easing-standard) both}.chart__marker.sc-ds-chart:hover{fill:currentcolor}.chart__bar.sc-ds-chart{fill:currentcolor}.chart__hatch-bg.sc-ds-chart{fill:var(--ds-color-surface)}.chart__hatch-line.sc-ds-chart{stroke:currentcolor;stroke-width:3}.chart__legend.sc-ds-chart{display:flex;flex-wrap:wrap;gap:var(--ds-space-2) var(--ds-space-4);padding:0;margin:0;font-size:var(--ds-font-size-sm);list-style:none}.chart__legend-item.sc-ds-chart{display:inline-flex;gap:var(--ds-space-2);align-items:center}.chart__swatch.sc-ds-chart{flex-shrink:0;width:var(--ds-space-5);height:var(--ds-space-4)}.chart__table.sc-ds-chart{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap;border:0}.chart__empty.sc-ds-chart{padding:var(--ds-space-5);margin:0;color:var(--ds-color-text-muted);text-align:center;background:var(--ds-color-surface-muted);border-radius:var(--ds-radius-xsm)}@keyframes ds-chart-fade{0%{opacity:var(--ds-opacity-0)}100%{opacity:var(--ds-opacity-100)}}@media (prefers-reduced-motion: reduce){.chart__marker.sc-ds-chart{animation:none}}@media (forced-colors: active){.chart__series--primary.sc-ds-chart,.chart__series--secondary.sc-ds-chart,.chart__series--warning.sc-ds-chart,.chart__series--danger.sc-ds-chart{color:CanvasText}.chart__marker.sc-ds-chart,.chart__hatch-bg.sc-ds-chart{fill:Canvas}.chart__grid.sc-ds-chart,.chart__axis.sc-ds-chart{stroke:GrayText}}", gu = g(class extends m {
  constructor(e) {
    super(), e !== !1 && this.__registerHost();
  }
  type = "line";
  series = "[]";
  labels = "[]";
  heading = "Gráfico";
  height = 240;
  markers = !0;
  decimals = 0;
  chartId = "ds-chart";
  emptyText = "Sem dados para exibir";
  hatchId(e) {
    return `${this.chartId}-hatch-${e}`;
  }
  grid(e, t, r, i) {
    const o = e.top + e.plotHeight;
    return [t.values.map(((n) => a("g", null, a("line", { class: "chart__grid", x1: e.left, x2: e.left + e.plotWidth, y1: r(n), y2: r(n) }), a("text", { class: "chart__tick", x: e.left - 8, y: r(n), "text-anchor": "end", "dominant-baseline": "middle" }, lu(n, t.step))))), i.map(((n, d) => {
      const l = this.type === "bar" ? hu(e, d, i.length) : wt(e, d, i.length);
      return a("g", null, a("line", { class: "chart__grid", x1: l, x2: l, y1: e.top, y2: o }), a("text", { class: "chart__tick", x: l, y: o + 20, "text-anchor": "middle" }, n));
    })), a("line", { class: "chart__axis", x1: e.left, x2: e.left + e.plotWidth, y1: r(0), y2: r(0) })];
  }
  tip(e, t, r) {
    return `${e.name} · ${t ?? ""}: ${ws(r, this.decimals)}`;
  }
  lines(e, t, r, i) {
    return e.map(((o, n) => {
      const d = t.map(((c, u) => {
        const h = o.values[u] ?? null;
        return h === null ? null : { x: wt(r, u, t.length), y: i(h) };
      })), l = zt(n);
      return a("g", { class: `chart__series chart__series--${o.tone}` }, a("path", { class: "chart__line", d: bu(d), "stroke-dasharray": Ct(n) }), this.markers && d.map(((c, u) => {
        const h = o.values[u];
        return c === null || h === null || h === void 0 ? null : a("path", { class: "chart__marker", d: $t(l, c.x, c.y, 4) }, a("title", null, this.tip(o, t[u], h)));
      })));
    }));
  }
  bars(e, t, r, i) {
    return e.map(((o, n) => a("g", { class: `chart__series chart__series--${o.tone}` }, t.map(((d, l) => {
      const c = o.values[l];
      if (c == null) return null;
      const u = pu({ layout: r, labelIndex: l, labelCount: t.length, seriesIndex: n, seriesCount: e.length, value: c, y: i });
      return a("rect", { class: "chart__bar", x: u.x, y: u.y, width: u.width, height: u.height, rx: "2", fill: n >= 2 ? `url(#${this.hatchId(n)})` : void 0 }, a("title", null, this.tip(o, d, c)));
    })))));
  }
  hatches(e) {
    return this.type !== "bar" || e.length < 3 ? null : a("defs", null, e.slice(2).map(((t, r) => a("pattern", { id: this.hatchId(r + 2), class: `chart__series--${t.tone}`, patternUnits: "userSpaceOnUse", width: "6", height: "6", patternTransform: r % 2 === 0 ? "rotate(45)" : "rotate(135)" }, a("rect", { class: "chart__hatch-bg", width: "6", height: "6" }), a("line", { class: "chart__hatch-line", x1: "0", y1: "0", x2: "0", y2: "6" })))));
  }
  legend(e) {
    return e.length < 2 ? null : a("ul", { class: "chart__legend" }, e.map(((t, r) => a("li", { class: `chart__legend-item chart__series--${t.tone}` }, a("svg", { class: "chart__swatch", viewBox: "0 0 24 16", "aria-hidden": "true", focusable: "false" }, this.type === "bar" ? a("rect", { class: "chart__bar", x: "4", y: "2", width: "16", height: "12", rx: "2", fill: r >= 2 ? `url(#${this.hatchId(r)})` : void 0 }) : [a("path", { class: "chart__line", d: "M2 8H22", "stroke-dasharray": Ct(r) }), a("path", { class: "chart__marker", d: $t(zt(r), 12, 8, 4) })]), t.name))));
  }
  table(e, t) {
    return a("div", { class: "chart__table" }, a("table", null, a("caption", null, this.heading), a("thead", null, a("tr", null, a("th", { scope: "col" }, "Série"), t.map(((r) => a("th", { scope: "col" }, r))))), a("tbody", null, e.map(((r) => a("tr", null, a("th", { scope: "row" }, r.name), t.map(((i, o) => {
      const n = r.values[o];
      return a("td", null, n == null ? "—" : ws(n, this.decimals));
    }))))))));
  }
  render() {
    const e = iu(this.series), t = ou(this.labels);
    if (e.length === 0 || t.length === 0)
      return a(p, null, a("p", { class: "chart__empty" }, this.emptyText));
    const r = uu(Number(this.height)), [i, o] = fu(e), n = du(i, o), d = cu([n.min, n.max], [r.top + r.plotHeight, r.top]);
    return a(p, null, a("figure", { class: `chart chart--${this.type === "bar" ? "bar" : "line"}` }, a("div", { class: "chart__scroll" }, a("svg", { class: "chart__svg", viewBox: `0 0 ${r.width} ${r.height}`, role: "img", "aria-label": this.heading, focusable: "false" }, a("title", null, this.heading), this.hatches(e), this.grid(r, n, d, t), this.type === "bar" ? this.bars(e, t, r, d) : this.lines(e, t, r, d))), this.legend(e), this.table(e, t)));
  }
  static get style() {
    return mu();
  }
}, [514, "ds-chart", { type: [1], series: [1], labels: [1], heading: [1], height: [2], markers: [4], decimals: [2], chartId: [1, "chart-id"], emptyText: [1, "empty-text"] }]);
function vu() {
  if (typeof customElements > "u")
    return;
  ["ds-chart"].forEach(((e) => {
    e === "ds-chart" && (customElements.get(e) || customElements.define(e, gu));
  }));
}
const _u = vu, yu = ["pdf", "doc", "xls", "img", "other"];
function ku(s) {
  const e = (s ?? "").trim().toLowerCase();
  return yu.includes(e) ? e : "other";
}
function xu(s) {
  return s === "other" ? "" : s.toUpperCase();
}
const wu = () => '.sc-ds-file-card-h{display:block;font-family:var(--ds-font-family-sans)}.file-card.sc-ds-file-card{position:relative;display:flex;gap:var(--ds-space-4);align-items:flex-start;box-sizing:border-box;padding:var(--ds-space-4);color:var(--ds-color-text-default);background:var(--ds-color-surface);border:var(--ds-size-border-width) solid var(--ds-color-border);border-radius:var(--ds-radius-sm);box-shadow:var(--ds-shadow-sm);transition:box-shadow var(--ds-motion-duration-base) var(--ds-motion-easing-standard),     transform var(--ds-motion-duration-base) var(--ds-motion-easing-standard)}.file-card--linked.sc-ds-file-card:hover{box-shadow:var(--ds-shadow-md);transform:translateY(-2px)}.file-card.sc-ds-file-card:has(.file-card__link:focus-visible){outline:var(--ds-size-focus-ring-width) solid var(--ds-color-focus);outline-offset:2px}.file-card__kind.sc-ds-file-card{display:inline-flex;flex-direction:column;flex-shrink:0;gap:var(--ds-space-1);align-items:center;justify-content:center;width:var(--ds-size-control-lg);height:var(--ds-size-control-lg);color:var(--ds-color-text-muted);background:var(--ds-color-surface-muted);border-radius:var(--ds-radius-xsm)}.file-card__kind-icon.sc-ds-file-card{width:var(--ds-size-icon-md);height:var(--ds-size-icon-md)}.file-card__kind-label.sc-ds-file-card{font-size:var(--ds-font-size-10);font-weight:var(--ds-font-weight-bold);line-height:1;letter-spacing:var(--ds-font-letter-spacing-caps)}.file-card__body.sc-ds-file-card{display:flex;flex:1 1 auto;flex-direction:column;gap:var(--ds-space-2);min-width:0}.file-card__title.sc-ds-file-card{margin:0;font-size:var(--ds-font-size-md);font-weight:var(--ds-font-weight-semibold);line-height:var(--ds-font-line-height-normal)}.file-card__link.sc-ds-file-card{color:inherit;text-decoration:none;outline:none}.file-card__link.sc-ds-file-card::after{position:absolute;inset:0;content:""}.file-card__link.sc-ds-file-card:hover{text-decoration:underline}.file-card__meta.sc-ds-file-card{display:flex;flex-wrap:wrap;gap:var(--ds-space-2) var(--ds-space-3);align-items:center;margin:0;font-size:var(--ds-font-size-sm);color:var(--ds-color-text-muted)}.file-card__size.sc-ds-file-card{display:inline-flex;gap:var(--ds-space-1);align-items:center;padding:0 var(--ds-space-2);font-size:var(--ds-font-size-xs);font-weight:var(--ds-font-weight-semibold);line-height:1.6;color:var(--ds-color-text-default);background:var(--ds-color-surface-muted);border:var(--ds-size-border-width) solid var(--ds-color-border-strong);border-radius:var(--ds-radius-huge)}.file-card__size-icon.sc-ds-file-card{width:var(--ds-size-icon-sm);height:var(--ds-size-icon-sm)}.file-card__actions.sc-ds-file-card{position:relative;z-index:1;display:flex;flex-wrap:wrap;gap:var(--ds-space-2) var(--ds-space-4);align-items:center}.file-card__action.sc-ds-file-card{display:inline-flex;gap:var(--ds-space-1);align-items:center;font-size:var(--ds-font-size-sm);font-weight:var(--ds-font-weight-semibold);color:var(--ds-color-link);text-decoration:none;border-radius:var(--ds-radius-xsm);transition:color var(--ds-motion-duration-fast) var(--ds-motion-easing-standard)}.file-card__action.sc-ds-file-card:hover{color:var(--ds-color-link-hover);text-decoration:underline}.file-card__action.sc-ds-file-card:focus-visible{outline:var(--ds-size-focus-ring-width) solid var(--ds-color-focus);outline-offset:2px}.file-card__action-icon.sc-ds-file-card{width:var(--ds-size-icon-sm);height:var(--ds-size-icon-sm)}@media (prefers-reduced-motion: reduce){.file-card.sc-ds-file-card,.file-card__action.sc-ds-file-card{transition:none}.file-card--linked.sc-ds-file-card:hover{transform:none}}', zu = g(class extends m {
  constructor(e) {
    super(), e !== !1 && this.__registerHost();
  }
  heading = "";
  headingLevel = "3";
  href;
  kind = "other";
  date;
  size;
  previewHref;
  previewLabel = "Visualizar";
  downloadHref;
  downloadLabel = "Baixar";
  render() {
    const t = `h${["2", "3", "4"].includes(this.headingLevel) ? this.headingLevel : "3"}`, r = ku(this.kind), i = xu(r), o = this.date === void 0 ? null : ua(this.date) ?? this.date, n = this.href !== void 0 && this.href !== "", d = this.previewHref !== void 0 && this.previewHref !== "", l = this.downloadHref !== void 0 && this.downloadHref !== "", c = o !== null || !!this.size;
    return a(p, { key: "1f94d35d836ff168ae7b4a53b930b05df6cbcdff" }, a("article", { key: "ebf03f12e4a0ac4df7a9ebe50d1a452f92c8f586", class: { "file-card": !0, "file-card--linked": n } }, a("span", { key: "1401a33510e86a711b26c0bc4cfdfe30b425b1b3", class: `file-card__kind file-card__kind--${r}` }, a(f, { key: "7a13a96fd77de89ac521c2aa5e28482fb1d6edc9", name: "file-text", class: "file-card__kind-icon" }), i !== "" && a("span", { key: "56ea77b82bf8b8904312fc099164b080554ff585", class: "file-card__kind-label" }, i)), a("div", { key: "1eac4c49769688dc1b8e2e7a053bab01bb436071", class: "file-card__body" }, a(t, { key: "45bbb337c3ea13e5fd6442b91d924b91566380b5", class: "file-card__title" }, n ? a("a", { class: "file-card__link", href: this.href }, this.heading) : this.heading), c && a("p", { key: "890721f9b40c62b624ae3302d44dfd633a24e45a", class: "file-card__meta" }, o !== null && a("time", { key: "70e351a4e7958770e6b280ebe792ba569af92326", class: "file-card__date", dateTime: this.date }, o), this.size && a("span", { key: "8eac16e765ddc60670d6bee16ff33fc046df8ebd", class: "file-card__size" }, a(f, { key: "bd5d55794856941aa424784599afb5598433c92e", name: "download", class: "file-card__size-icon" }), this.size)), (d || l) && a("div", { key: "9c750f50f4be3e8db557e7d48fb5bb016ddbc7e8", class: "file-card__actions" }, d && a("a", { key: "6ada213ca7e40fc913fa2011509b658d31dbb762", class: "file-card__action", href: this.previewHref }, a(f, { key: "e72663824fc15ca6ba2df83f94e19c35f751c3fa", name: "eye", class: "file-card__action-icon" }), this.previewLabel), l && a("a", { key: "81c6dd836c767d4377dde368fee39d93a94934d5", class: "file-card__action", href: this.downloadHref, download: "" }, a(f, { key: "99a26a3a849d2bf238e94eeb34807b89f8dabfae", name: "download", class: "file-card__action-icon" }), this.downloadLabel)))));
  }
  static get style() {
    return wu();
  }
}, [514, "ds-file-card", { heading: [1], headingLevel: [1, "heading-level"], href: [1], kind: [1], date: [1], size: [1], previewHref: [1, "preview-href"], previewLabel: [1, "preview-label"], downloadHref: [1, "download-href"], downloadLabel: [1, "download-label"] }]);
function Cu() {
  if (typeof customElements > "u")
    return;
  ["ds-file-card"].forEach(((e) => {
    e === "ds-file-card" && (customElements.get(e) || customElements.define(e, zu));
  }));
}
const $u = Cu, Lu = () => '.sc-ds-block-card-h{display:block;font-family:var(--ds-font-family-sans)}.block-card.sc-ds-block-card{position:relative;display:flex;gap:var(--ds-spacing-20);align-items:flex-start;box-sizing:border-box;padding:var(--ds-spacing-16) var(--ds-spacing-20);color:var(--ds-color-text-default);background:var(--ds-color-surface);border:var(--ds-size-border-width) solid var(--ds-color-border);border-radius:var(--ds-radius-sm);transition:box-shadow var(--ds-motion-duration-base) var(--ds-motion-easing-standard),     transform var(--ds-motion-duration-base) var(--ds-motion-easing-standard)}.block-card--linked.sc-ds-block-card:hover{box-shadow:var(--ds-shadow-md);transform:translateY(-2px)}.block-card.sc-ds-block-card:has(.block-card__link:focus-visible){outline:var(--ds-size-focus-ring-width) solid var(--ds-color-focus);outline-offset:2px}.block-card__logo.sc-ds-block-card{flex-shrink:0;width:var(--ds-size-control-lg);height:var(--ds-size-control-lg);object-fit:cover;background:var(--ds-color-surface-muted);border-radius:var(--ds-radius-huge)}.block-card__icon.sc-ds-block-card{display:inline-flex;flex-shrink:0;align-items:center;justify-content:center;width:var(--ds-spacing-56);height:var(--ds-spacing-56);color:var(--ds-color-link)}.block-card__svg.sc-ds-block-card{width:var(--ds-spacing-40);height:var(--ds-spacing-40)}.block-card__body.sc-ds-block-card{display:flex;flex:1 1 auto;flex-direction:column;gap:var(--ds-space-1);min-width:0}.block-card__title.sc-ds-block-card{margin:0;font-size:var(--ds-font-size-md);font-weight:var(--ds-font-weight-semibold);line-height:var(--ds-font-line-height-24);color:var(--ds-color-link)}.block-card__link.sc-ds-block-card{color:inherit;text-decoration:none;outline:none}.block-card__link.sc-ds-block-card::after{position:absolute;inset:0;content:""}.block-card__link.sc-ds-block-card:hover{text-decoration:underline}.block-card__description.sc-ds-block-card{display:-webkit-box;margin:0;overflow:hidden;font-size:var(--ds-font-size-sm);line-height:var(--ds-font-line-height-20);color:var(--ds-color-text-muted);-webkit-line-clamp:2;-webkit-box-orient:vertical}.block-card__cta.sc-ds-block-card{display:inline-flex;gap:var(--ds-space-1);align-items:center;font-size:var(--ds-font-size-md);font-weight:var(--ds-font-weight-regular);line-height:var(--ds-font-line-height-24);color:var(--ds-color-link)}.block-card__cta-icon.sc-ds-block-card{width:var(--ds-size-icon-sm);height:var(--ds-size-icon-sm)}@media (prefers-reduced-motion: reduce){.block-card.sc-ds-block-card{transition:none}.block-card--linked.sc-ds-block-card:hover{transform:none}}', Mu = g(class extends m {
  constructor(e) {
    super(), e !== !1 && this.__registerHost();
  }
  heading = "";
  headingLevel = "3";
  description;
  href;
  ctaLabel = "Acessar";
  external = !1;
  image;
  imageAlt = "";
  icon;
  render() {
    const t = `h${["2", "3", "4"].includes(this.headingLevel) ? this.headingLevel : "3"}`, r = this.href !== void 0 && this.href !== "", i = this.image !== void 0 && this.image !== "", o = this.icon !== void 0 && N(this.icon);
    return a(p, { key: "13ae722330015ee1e5971cbb6911c0982e48efaa" }, a("article", { key: "5c0541a6dbf88880ce3f62a12fc8d0ff8a752c5e", class: { "block-card": !0, "block-card--linked": r } }, i ? a("img", { class: "block-card__logo", src: this.image, alt: this.imageAlt, loading: "lazy", decoding: "async" }) : o && a("span", { class: "block-card__icon", "aria-hidden": "true" }, a(f, { name: this.icon, class: "block-card__svg" })), a("div", { key: "5f33b332313fee57d963f54b932bdd64aab64c8d", class: "block-card__body" }, a(t, { key: "5d8c7d0f053e067c47498fd4294081b37c1c8e79", class: "block-card__title" }, r ? a("a", { class: "block-card__link", href: this.href, target: this.external ? "_blank" : void 0, rel: this.external ? "noopener noreferrer" : void 0 }, this.heading) : this.heading), this.description && a("p", { key: "e258e2f678f91d7d0564819e5db716e69813f4e6", class: "block-card__description" }, this.description), r && this.ctaLabel !== "" && a("span", { key: "d7eda74d055f9264a79e632a2e774193718041d8", class: "block-card__cta", "aria-hidden": "true" }, this.ctaLabel, this.external && a(f, { key: "ce6c36df7c88fa706bf0705811760a302f8a1172", name: "external-link-solid", class: "block-card__cta-icon" })))));
  }
  static get style() {
    return Lu();
  }
}, [514, "ds-block-card", { heading: [1], headingLevel: [1, "heading-level"], description: [1], href: [1], ctaLabel: [1, "cta-label"], external: [4], image: [1], imageAlt: [1, "image-alt"], icon: [1] }]);
function Hu() {
  if (typeof customElements > "u")
    return;
  ["ds-block-card"].forEach(((e) => {
    e === "ds-block-card" && (customElements.get(e) || customElements.define(e, Mu));
  }));
}
const Eu = Hu, Vu = () => ".sc-ds-summary-card-h{display:block;font-family:var(--ds-font-family-sans)}.summary-card.sc-ds-summary-card{overflow:hidden;color:var(--ds-color-text-default);background:var(--ds-color-surface);border:var(--ds-size-border-width) solid var(--ds-color-border);border-radius:var(--ds-radius-sm);box-shadow:var(--ds-shadow-sm)}.summary-card__header.sc-ds-summary-card{display:flex;flex-direction:column;gap:var(--ds-space-1);padding:var(--ds-space-3) var(--ds-space-4);color:var(--ds-color-brand-fg);background:var(--ds-color-brand-bg);border-bottom:var(--ds-space-1) solid var(--ds-color-action-positive-bg)}.summary-card__title.sc-ds-summary-card{margin:0;font-size:var(--ds-font-size-md);font-weight:var(--ds-font-weight-bold);line-height:var(--ds-font-line-height-normal);color:inherit}.summary-card__subheading.sc-ds-summary-card{margin:0;font-size:var(--ds-font-size-sm);line-height:var(--ds-font-line-height-normal);color:inherit}.summary-card__details.sc-ds-summary-card{position:relative;padding-bottom:var(--ds-size-control-md)}.summary-card__toggle.sc-ds-summary-card{position:absolute;inset:auto 0 0;display:flex;gap:var(--ds-space-1);align-items:center;justify-content:center;height:var(--ds-size-control-md);font-size:var(--ds-font-size-sm);font-weight:var(--ds-font-weight-semibold);color:var(--ds-color-link);cursor:pointer;list-style:none;transition:background-color var(--ds-motion-duration-fast) var(--ds-motion-easing-standard)}.summary-card__toggle.sc-ds-summary-card::-webkit-details-marker{display:none}.summary-card__toggle.sc-ds-summary-card:hover{background:var(--ds-color-surface-muted)}.summary-card__toggle.sc-ds-summary-card:focus-visible{outline:var(--ds-size-focus-ring-width) solid var(--ds-color-focus);outline-offset:calc(-1 * var(--ds-size-focus-ring-width))}.summary-card__less.sc-ds-summary-card,.summary-card__details[open].sc-ds-summary-card .summary-card__more.sc-ds-summary-card{display:none}.summary-card__details[open].sc-ds-summary-card .summary-card__less.sc-ds-summary-card{display:inline}.summary-card__chevron.sc-ds-summary-card{width:var(--ds-size-icon-sm);height:var(--ds-size-icon-sm);transition:transform var(--ds-motion-duration-fast) var(--ds-motion-easing-standard)}.summary-card__details[open].sc-ds-summary-card .summary-card__chevron.sc-ds-summary-card{transform:rotate(180deg)}.summary-card__body.sc-ds-summary-card{padding:var(--ds-space-4) var(--ds-space-4) var(--ds-space-2);font-size:var(--ds-font-size-sm);line-height:var(--ds-font-line-height-normal);color:var(--ds-color-text-muted)}.summary-card__body.sc-ds-summary-card>.sc-ds-summary-card:first-child,.summary-card__body.sc-ds-summary-card-s>:first-child,.summary-card__body .sc-ds-summary-card-s>:first-child{margin-top:0}.summary-card__body.sc-ds-summary-card>.sc-ds-summary-card:last-child,.summary-card__body.sc-ds-summary-card-s>:last-child,.summary-card__body .sc-ds-summary-card-s>:last-child{margin-bottom:0}@media (prefers-reduced-motion: reduce){.summary-card__toggle.sc-ds-summary-card,.summary-card__chevron.sc-ds-summary-card{transition:none}}", Su = g(class extends m {
  constructor(e) {
    super(), e !== !1 && this.__registerHost();
  }
  get host() {
    return this;
  }
  heading = "Resumo por IA";
  headingLevel = "3";
  subheading;
  open = !1;
  moreLabel = "Leia mais";
  lessLabel = "Leia menos";
  detailsEl;
  componentWillLoad() {
    const e = this.host.querySelector("details");
    e !== null && e.open !== this.open && (this.open = e.open);
  }
  onNativeToggle = (e) => {
    const t = e.currentTarget;
    t.open !== this.open && (this.open = t.open);
  };
  render() {
    const t = `h${["2", "3", "4"].includes(this.headingLevel) ? this.headingLevel : "3"}`;
    return a(p, { key: "7ddb55d239c0199653f026480ee2dd01de90d6d9" }, a("section", { key: "1c346f1edc186e075530925d9b079a548523c78a", class: "summary-card" }, a("div", { key: "003b8cc4137e316dd44ec349487cf4b9885e8871", class: "summary-card__header" }, a(t, { key: "7c28d9754f54f808688c286eb80bebf32ece3d55", class: "summary-card__title" }, this.heading), this.subheading && a("p", { key: "7d76c2c332b933a08568d089348a8f51169aac6a", class: "summary-card__subheading" }, this.subheading)), a("details", { key: "2d47e03c3f973e5b2e494dea33d04e4e56e8ff19", class: "summary-card__details", open: this.detailsEl?.open ?? this.open, onToggle: this.onNativeToggle, ref: (r) => this.detailsEl = r }, a("summary", { key: "0594d73a7015cd19e7f5ff663a2033af3c3032a0", class: "summary-card__toggle" }, a("span", { key: "2aa30f14c7e6495aa6c62449fad9e9b8a634574a", class: "summary-card__more" }, this.moreLabel), a("span", { key: "3f6dfa954ed94e5a7674ae2f03ed1d01dbc2cd81", class: "summary-card__less" }, this.lessLabel), a(f, { key: "bd92235bb5bbf4a1b35454c4718bbd86e55e9a44", name: "chevron-down", class: "summary-card__chevron" })), a("div", { key: "90cce89381832e32dcbfa51424fae098d609d059", class: "summary-card__body" }, a("slot", { key: "fbaffed1681a5e77d6b3a70cecf801b13b019da0" })))));
  }
  static get style() {
    return Vu();
  }
}, [774, "ds-summary-card", { heading: [1], headingLevel: [1, "heading-level"], subheading: [1], open: [1540], moreLabel: [1, "more-label"], lessLabel: [1, "less-label"] }]);
function Tu() {
  if (typeof customElements > "u")
    return;
  ["ds-summary-card"].forEach(((e) => {
    e === "ds-summary-card" && (customElements.get(e) || customElements.define(e, Su));
  }));
}
const Nu = Tu;
function Q(s) {
  return typeof s == "string" && s.trim() !== "" ? s : void 0;
}
function Lt(s) {
  return Array.isArray(s) ? s.map(Q).filter(((e) => e !== void 0)) : [];
}
function Iu(s) {
  const e = [];
  for (const t of C(s)) {
    const r = Q(t.name);
    if (r === void 0) continue;
    const i = Q(t.role), o = Q(t.unit), n = Q(t.address), d = Q(t.href), l = Q(t.image);
    e.push({ name: r, phones: Lt(t.phones), emails: Lt(t.emails), ...i === void 0 ? {} : { role: i }, ...o === void 0 ? {} : { unit: o }, ...n === void 0 ? {} : { address: n }, ...d === void 0 ? {} : { href: d }, ...l === void 0 ? {} : { image: l } });
  }
  return e;
}
function Au(s) {
  const e = s.trim().split(/\s+/).filter(Boolean);
  if (e.length === 0) return "";
  const t = e[0]?.charAt(0) ?? "", r = e.length > 1 ? e[e.length - 1]?.charAt(0) ?? "" : "";
  return `${t}${r}`.toUpperCase();
}
function Du(s) {
  const e = s.trim();
  return `tel:${e.startsWith("+") ? "+" : ""}${e.replace(/\D/g, "")}`;
}
const ju = () => '.sc-ds-contact-list-h{display:block;font-family:var(--ds-font-family-sans)}.contact-list.sc-ds-contact-list{padding:0;margin:0;color:var(--ds-color-text-default);list-style:none}.contact-list__item.sc-ds-contact-list{display:flex;gap:var(--ds-space-3);align-items:flex-start;padding:var(--ds-space-3) 0;border-bottom:var(--ds-size-border-width) solid var(--ds-color-border)}.contact-list__item.sc-ds-contact-list:last-child{border-bottom:0}.contact-list__avatar.sc-ds-contact-list{display:inline-flex;flex-shrink:0;align-items:center;justify-content:center;width:var(--ds-size-control-md);height:var(--ds-size-control-md);overflow:hidden;font-size:var(--ds-font-size-xs);font-weight:var(--ds-font-weight-bold);color:var(--ds-color-text-default);background:var(--ds-color-surface-strong);border-radius:var(--ds-radius-huge)}.contact-list__avatar.sc-ds-contact-list img.sc-ds-contact-list{display:block;width:100%;height:100%;object-fit:cover}.contact-list__body.sc-ds-contact-list{display:flex;flex:1 1 auto;flex-direction:column;gap:var(--ds-space-1);min-width:0}.contact-list__head.sc-ds-contact-list{display:flex;flex-wrap:wrap;gap:0 var(--ds-space-2);align-items:baseline;margin:0;font-size:var(--ds-font-size-sm);line-height:var(--ds-font-line-height-normal)}.contact-list__name.sc-ds-contact-list{font-weight:var(--ds-font-weight-bold)}.contact-list__role.sc-ds-contact-list{color:var(--ds-color-text-muted)}.contact-list__role.sc-ds-contact-list::before{margin-right:var(--ds-space-2);content:"–"}.contact-list__line.sc-ds-contact-list{display:flex;gap:var(--ds-space-2);align-items:flex-start;margin:0;font-size:var(--ds-font-size-xs);line-height:var(--ds-font-line-height-normal);color:var(--ds-color-text-muted)}.contact-list__icon.sc-ds-contact-list{flex-shrink:0;width:var(--ds-size-icon-sm);height:var(--ds-size-icon-sm);margin-top:0.0625rem}.contact-list__links.sc-ds-contact-list{display:flex;flex-wrap:wrap;gap:0 var(--ds-space-2);min-width:0}.contact-list__links.sc-ds-contact-list>.sc-ds-contact-list:not(:first-child)::before{margin-right:var(--ds-space-2);color:var(--ds-color-text-muted);content:"|"}.contact-list__link.sc-ds-contact-list{color:var(--ds-color-link);text-decoration:none;overflow-wrap:anywhere;border-radius:var(--ds-radius-xsm)}.contact-list__link.sc-ds-contact-list:hover{text-decoration:underline}.contact-list__link.sc-ds-contact-list:focus-visible,.contact-list__more.sc-ds-contact-list:focus-visible{outline:var(--ds-size-focus-ring-width) solid var(--ds-color-focus);outline-offset:2px}.contact-list__more.sc-ds-contact-list{display:inline-flex;flex-shrink:0;gap:var(--ds-space-1);align-items:center;font-size:var(--ds-font-size-sm);font-weight:var(--ds-font-weight-semibold);color:var(--ds-color-link);text-decoration:none;border-radius:var(--ds-radius-xsm);transition:color var(--ds-motion-duration-fast) var(--ds-motion-easing-standard)}.contact-list__more.sc-ds-contact-list:hover{color:var(--ds-color-link-hover);text-decoration:underline}.contact-list__more-icon.sc-ds-contact-list{width:var(--ds-size-icon-sm);height:var(--ds-size-icon-sm)}.contact-list__empty.sc-ds-contact-list{margin:0;font-size:var(--ds-font-size-sm);color:var(--ds-color-text-muted)}@media (prefers-reduced-motion: reduce){.contact-list__more.sc-ds-contact-list{transition:none}}', Fu = g(class extends m {
  constructor(e) {
    super(), e !== !1 && this.__registerHost();
  }
  items = "[]";
  label;
  moreLabel = "Ver mais";
  emptyText = "Nenhum contato disponível.";
  render() {
    const e = Iu(this.items);
    return a(p, { key: "a01d2e906760cbda27da2bede3d2dcb47e0c2351" }, e.length === 0 ? a("p", { class: "contact-list__empty" }, this.emptyText) : a("ul", { class: "contact-list", "aria-label": this.label }, e.map(((t) => a("li", { class: "contact-list__item" }, a("span", { class: "contact-list__avatar", "aria-hidden": "true" }, t.image !== void 0 ? a("img", { src: t.image, alt: "", loading: "lazy", decoding: "async" }) : Au(t.name)), a("div", { class: "contact-list__body" }, a("p", { class: "contact-list__head" }, a("span", { class: "contact-list__name" }, t.name), t.role !== void 0 && a("span", { class: "contact-list__role" }, t.role)), t.phones.length > 0 && a("p", { class: "contact-list__line" }, a(f, { name: "phone", class: "contact-list__icon" }), a("span", { class: "contact-list__links" }, t.phones.map(((r) => a("a", { class: "contact-list__link", href: Du(r) }, r))))), t.emails.length > 0 && a("p", { class: "contact-list__line" }, a(f, { name: "mail", class: "contact-list__icon" }), a("span", { class: "contact-list__links" }, t.emails.map(((r) => a("a", { class: "contact-list__link", href: `mailto:${r}` }, r))))), t.unit !== void 0 && a("p", { class: "contact-list__line" }, a(f, { name: "building", class: "contact-list__icon" }), a("span", null, t.unit)), t.address !== void 0 && a("p", { class: "contact-list__line" }, a(f, { name: "map-pin", class: "contact-list__icon" }), a("span", null, t.address))), t.href !== void 0 && a("a", { class: "contact-list__more", href: t.href, "aria-label": `${this.moreLabel}: ${t.name}` }, this.moreLabel, a(f, { name: "external-link", class: "contact-list__more-icon" })))))));
  }
  static get style() {
    return ju();
  }
}, [514, "ds-contact-list", { items: [1], label: [1], moreLabel: [1, "more-label"], emptyText: [1, "empty-text"] }]);
function Ou() {
  if (typeof customElements > "u")
    return;
  ["ds-contact-list"].forEach(((e) => {
    e === "ds-contact-list" && (customElements.get(e) || customElements.define(e, Fu));
  }));
}
const Zu = Ou, qu = () => '.sc-ds-link-item-h{display:block;font-family:var(--ds-font-family-sans)}.link-item.sc-ds-link-item{position:relative;display:flex;gap:var(--ds-space-3);align-items:center;box-sizing:border-box;padding:var(--ds-space-4);color:var(--ds-color-text-default);background:var(--ds-color-surface);border:var(--ds-size-border-width) solid var(--ds-color-border);border-radius:var(--ds-radius-sm);transition:border-color var(--ds-motion-duration-fast) var(--ds-motion-easing-standard),     box-shadow var(--ds-motion-duration-base) var(--ds-motion-easing-standard),     transform var(--ds-motion-duration-base) var(--ds-motion-easing-standard)}.link-item--tinted.sc-ds-link-item{background:var(--ds-color-surface-tint);border-color:var(--ds-color-border-accent)}.link-item.sc-ds-link-item:hover{border-color:var(--ds-color-border-accent);box-shadow:var(--ds-shadow-md);transform:translateY(-2px)}.link-item.sc-ds-link-item:has(.link-item__link:focus-visible){outline:var(--ds-size-focus-ring-width) solid var(--ds-color-focus);outline-offset:2px}.link-item__icon.sc-ds-link-item{display:inline-flex;flex-shrink:0;align-items:center;justify-content:center;width:var(--ds-size-control-md);height:var(--ds-size-control-md);color:var(--ds-color-text-muted);background:var(--ds-color-surface-muted);border-radius:var(--ds-radius-xsm)}.link-item--tinted.sc-ds-link-item .link-item__icon.sc-ds-link-item{color:var(--ds-color-accent);background:var(--ds-color-surface)}.link-item__icon.sc-ds-link-item svg.sc-ds-link-item{width:var(--ds-size-icon-md);height:var(--ds-size-icon-md)}.link-item__text.sc-ds-link-item{display:flex;flex:1 1 auto;flex-direction:column;gap:var(--ds-space-1);min-width:0}.link-item__eyebrow.sc-ds-link-item{font-size:var(--ds-font-size-xs);line-height:var(--ds-font-line-height-normal);color:var(--ds-color-text-muted)}.link-item__title.sc-ds-link-item{margin:0;font-size:var(--ds-font-size-md);font-weight:var(--ds-font-weight-bold);line-height:var(--ds-font-line-height-normal);color:var(--ds-color-link)}.link-item__link.sc-ds-link-item{color:inherit;text-decoration:none;outline:none}.link-item--underline.sc-ds-link-item .link-item__link.sc-ds-link-item{text-decoration:underline;text-underline-offset:0.2em}.link-item__link.sc-ds-link-item::after{position:absolute;inset:0;content:""}.link-item__link.sc-ds-link-item:hover{text-decoration:underline}.link-item__arrow.sc-ds-link-item{flex-shrink:0;width:var(--ds-size-icon-md);height:var(--ds-size-icon-md);color:var(--ds-color-link);transition:transform var(--ds-motion-duration-fast) var(--ds-motion-easing-standard)}.link-item.sc-ds-link-item:hover .link-item__arrow.sc-ds-link-item{transform:translateX(2px)}@media (prefers-reduced-motion: reduce){.link-item.sc-ds-link-item,.link-item__arrow.sc-ds-link-item{transition:none}.link-item.sc-ds-link-item:hover,.link-item.sc-ds-link-item:hover .link-item__arrow.sc-ds-link-item{transform:none}}', Pu = g(class extends m {
  constructor(e) {
    super(), e !== !1 && this.__registerHost();
  }
  href = "#";
  heading = "";
  headingLevel = "3";
  eyebrow;
  eyebrowPosition = "start";
  icon = "file-text";
  tinted = !1;
  underline = !1;
  external = !1;
  render() {
    const t = `h${["2", "3", "4"].includes(this.headingLevel) ? this.headingLevel : "3"}`, r = N(this.icon) ? this.icon : "file-text", i = this.eyebrow !== void 0 && this.eyebrow !== "" ? a("span", { class: "link-item__eyebrow" }, this.eyebrow) : null, o = this.eyebrowPosition === "end";
    return a(p, { key: "42efb4b95c13c149998b496bd3e22728d65faf5d" }, a("article", { key: "668768e9c420428b679adc761d53f62ee823da74", class: { "link-item": !0, "link-item--tinted": this.tinted, "link-item--underline": this.underline } }, a("span", { key: "338a4794b192120ee911f5aecd041a101e86f218", class: "link-item__icon", "aria-hidden": "true" }, a(f, { key: "fac26e1061f547241f04684f8a7405f7929a8313", name: r })), a("div", { key: "2b17794d94e1defb9a3a212c25f53f0092a6581d", class: "link-item__text" }, !o && i, a(t, { key: "01a742e99be1b2443f803c8363dd371b10f8602c", class: "link-item__title" }, a("a", { key: "f6ca4683910bf9e74c6b164459f072e8e9b9509a", class: "link-item__link", href: this.href, target: this.external ? "_blank" : void 0, rel: this.external ? "noopener noreferrer" : void 0 }, this.heading)), o && i), a(f, { key: "bb97fc9f8d2ec1ac68115b064f460b128a182091", name: "arrow-right", class: "link-item__arrow" })));
  }
  static get style() {
    return qu();
  }
}, [514, "ds-link-item", { href: [1], heading: [1], headingLevel: [1, "heading-level"], eyebrow: [1], eyebrowPosition: [1, "eyebrow-position"], icon: [1], tinted: [4], underline: [4], external: [4] }]);
function Wu() {
  if (typeof customElements > "u")
    return;
  ["ds-link-item"].forEach(((e) => {
    e === "ds-link-item" && (customElements.get(e) || customElements.define(e, Pu));
  }));
}
const Bu = Wu, Ru = ["1:1", "4:3", "16:9"];
function Uu(s) {
  const e = (s ?? "").trim();
  return Ru.includes(e) ? e : "4:3";
}
function Ku(s) {
  return `media-card--${s.replace(":", "-")}`;
}
const Yu = () => '.sc-ds-media-card-h{display:block;font-family:var(--ds-font-family-sans)}.media-card.sc-ds-media-card{position:relative;display:flex;flex-direction:column;justify-content:flex-end;aspect-ratio:4 / 3;overflow:hidden;color:var(--ds-color-surface);background:var(--ds-color-text-default);border-radius:var(--ds-radius-sm);box-shadow:var(--ds-shadow-sm);transition:box-shadow var(--ds-motion-duration-base) var(--ds-motion-easing-standard),     transform var(--ds-motion-duration-base) var(--ds-motion-easing-standard)}.media-card--1-1.sc-ds-media-card{aspect-ratio:1 / 1}.media-card--16-9.sc-ds-media-card{aspect-ratio:16 / 9}.media-card--linked.sc-ds-media-card:hover{box-shadow:var(--ds-shadow-md);transform:translateY(-2px)}.media-card.sc-ds-media-card:has(.media-card__link:focus-visible){outline:var(--ds-size-focus-ring-width) solid var(--ds-color-focus);outline-offset:2px}.media-card__image.sc-ds-media-card{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:transform var(--ds-motion-duration-slow) var(--ds-motion-easing-standard)}.media-card--linked.sc-ds-media-card:hover .media-card__image.sc-ds-media-card{transform:scale(1.03)}.media-card__body.sc-ds-media-card{position:relative;display:flex;flex-direction:column;gap:var(--ds-space-2);align-items:flex-start;padding:var(--ds-space-8) var(--ds-space-4) var(--ds-space-4);background:linear-gradient(to top, var(--ds-color-text-default) 0%, transparent 100%)}.media-card__category.sc-ds-media-card{position:relative;z-index:1}.media-card__title.sc-ds-media-card{margin:0;font-size:var(--ds-font-size-md);font-weight:var(--ds-font-weight-bold);line-height:var(--ds-font-line-height-normal);color:inherit}.media-card__link.sc-ds-media-card{color:inherit;text-decoration:none;outline:none}.media-card__link.sc-ds-media-card::after{position:absolute;inset:0;content:""}.media-card__link.sc-ds-media-card:hover{text-decoration:underline}.media-card__description.sc-ds-media-card{margin:0;font-size:var(--ds-font-size-sm);line-height:var(--ds-font-line-height-normal);color:inherit}@media (forced-colors: active){.media-card.sc-ds-media-card{border:var(--ds-size-border-width) solid currentcolor}.media-card__body.sc-ds-media-card{background:Canvas}}@media (prefers-reduced-motion: reduce){.media-card.sc-ds-media-card,.media-card__image.sc-ds-media-card{transition:none}.media-card--linked.sc-ds-media-card:hover,.media-card--linked.sc-ds-media-card:hover .media-card__image.sc-ds-media-card{transform:none}}', Gu = g(class extends m {
  constructor(e) {
    super(), e !== !1 && this.__registerHost();
  }
  heading = "";
  headingLevel = "3";
  href;
  external = !1;
  image;
  imageAlt = "";
  category;
  description;
  ratio = "4:3";
  render() {
    const t = `h${["2", "3", "4"].includes(this.headingLevel) ? this.headingLevel : "3"}`, r = this.href !== void 0 && this.href !== "", i = Uu(this.ratio);
    return a(p, { key: "ec594cdd06939dc591558160210b36d67588eef7" }, a("article", { key: "b4785e1a663e2dacaeaf6281f47e283b3015d85e", class: { "media-card": !0, "media-card--linked": r, [Ku(i)]: !0 } }, this.image !== void 0 && this.image !== "" && a("img", { key: "7f5627100145e58822a8aa1dc6307425ae155a58", class: "media-card__image", src: this.image, alt: this.imageAlt, loading: "lazy", decoding: "async" }), a("div", { key: "1c54842d008fd1343a340d8be6ed59582c7b3063", class: "media-card__body" }, this.category && a("ds-badge", { key: "4dac7719f14167cd9af778835f26df19c6ec7af7", class: "media-card__category", tone: "primary", size: "sm" }, this.category), a(t, { key: "c86ecf6ab549f361d74c10e06c03e5d46f79c855", class: "media-card__title" }, r ? a("a", { class: "media-card__link", href: this.href, target: this.external ? "_blank" : void 0, rel: this.external ? "noopener noreferrer" : void 0 }, this.heading) : this.heading), this.description && a("p", { key: "6a22b85c0ac1bceb76eeef93f87b56e56fc95af2", class: "media-card__description" }, this.description))));
  }
  static get style() {
    return Yu();
  }
}, [514, "ds-media-card", { heading: [1], headingLevel: [1, "heading-level"], href: [1], external: [4], image: [1], imageAlt: [1, "image-alt"], category: [1], description: [1], ratio: [1] }]);
function Xu() {
  if (typeof customElements > "u")
    return;
  ["ds-media-card", "ds-badge"].forEach(((e) => {
    switch (e) {
      case "ds-media-card":
        customElements.get(e) || customElements.define(e, Gu);
        break;
      case "ds-badge":
        customElements.get(e) || ce();
        break;
    }
  }));
}
const Ju = Xu, Qu = () => '.sc-ds-social-card-h{display:block;font-family:var(--ds-font-family-sans)}.social-card.sc-ds-social-card{position:relative;display:flex;flex-direction:column;gap:var(--ds-space-4);box-sizing:border-box;padding:var(--ds-space-4);overflow:hidden;border-radius:var(--ds-radius-sm);box-shadow:var(--ds-shadow-sm);transition:box-shadow var(--ds-motion-duration-base) var(--ds-motion-easing-standard),     transform var(--ds-motion-duration-base) var(--ds-motion-easing-standard)}.social-card--positive.sc-ds-social-card{color:var(--ds-color-action-positive-fg);background:var(--ds-color-action-positive-bg)}.social-card--primary.sc-ds-social-card{color:var(--ds-color-brand-fg);background:var(--ds-color-brand-bg)}.social-card--linked.sc-ds-social-card:hover{box-shadow:var(--ds-shadow-md);transform:translateY(-2px)}.social-card.sc-ds-social-card:has(.social-card__link:focus-visible){outline:var(--ds-size-focus-ring-width) solid var(--ds-color-focus);outline-offset:2px}.social-card__photo.sc-ds-social-card{flex-shrink:0;width:100%;aspect-ratio:16 / 9;object-fit:cover;border-radius:var(--ds-radius-lg)}.social-card__body.sc-ds-social-card{display:flex;flex:1 1 auto;flex-direction:column;gap:var(--ds-space-1);min-width:0}.social-card__title.sc-ds-social-card{margin:0;font-size:var(--ds-font-size-lg);font-weight:var(--ds-font-weight-bold);line-height:var(--ds-font-line-height-tight);color:inherit}.social-card__link.sc-ds-social-card{color:inherit;text-decoration:none;outline:none}.social-card__link.sc-ds-social-card::after{position:absolute;inset:0;content:""}.social-card__link.sc-ds-social-card:hover{text-decoration:underline}.social-card__description.sc-ds-social-card{margin:0;font-size:var(--ds-font-size-sm);line-height:var(--ds-font-line-height-normal);color:inherit}.social-card__logo.sc-ds-social-card{flex-shrink:0;align-self:flex-start;max-width:10rem;max-height:var(--ds-size-control-lg);object-fit:contain}@media (width >= 48rem){.social-card.sc-ds-social-card{flex-direction:row;gap:var(--ds-space-5);align-items:center}.social-card__photo.sc-ds-social-card{flex:0 0 30%;width:auto;aspect-ratio:4 / 3}.social-card__logo.sc-ds-social-card{align-self:center}}@media (forced-colors: active){.social-card.sc-ds-social-card{border:var(--ds-size-border-width) solid currentcolor}}@media (prefers-reduced-motion: reduce){.social-card.sc-ds-social-card{transition:none}.social-card--linked.sc-ds-social-card:hover{transform:none}}', ef = g(class extends m {
  constructor(e) {
    super(), e !== !1 && this.__registerHost();
  }
  heading = "";
  headingLevel = "3";
  description;
  href;
  external = !1;
  image;
  imageAlt = "";
  logo;
  logoAlt = "";
  tone = "positive";
  render() {
    const t = `h${["2", "3", "4"].includes(this.headingLevel) ? this.headingLevel : "3"}`, r = this.href !== void 0 && this.href !== "", i = this.tone === "primary" ? "primary" : "positive";
    return a(p, { key: "4d2eee9c0df8874b24d1cf2b4ac5c295769d764b" }, a("article", { key: "0e7305016b80abff253402229a241a6b290dd8c4", class: { "social-card": !0, [`social-card--${i}`]: !0, "social-card--linked": r } }, this.image !== void 0 && this.image !== "" && a("img", { key: "a063ac35e5d9effb26378efd7dd2398af43e6c0b", class: "social-card__photo", src: this.image, alt: this.imageAlt, loading: "lazy", decoding: "async" }), a("div", { key: "1555991b7a462239857f7bb72cd8d15baca27086", class: "social-card__body" }, a(t, { key: "f53cb999cd3d7ee7de358615a0280b04461b09fb", class: "social-card__title" }, r ? a("a", { class: "social-card__link", href: this.href, target: this.external ? "_blank" : void 0, rel: this.external ? "noopener noreferrer" : void 0 }, this.heading) : this.heading), this.description && a("p", { key: "4a0902e2df5be58311b918166b3347d2d684bc01", class: "social-card__description" }, this.description)), this.logo !== void 0 && this.logo !== "" && a("img", { key: "ed32c0ffc588078187e8dcc07acc7b87921fac11", class: "social-card__logo", src: this.logo, alt: this.logoAlt, loading: "lazy", decoding: "async" })));
  }
  static get style() {
    return Qu();
  }
}, [514, "ds-social-card", { heading: [1], headingLevel: [1, "heading-level"], description: [1], href: [1], external: [4], image: [1], imageAlt: [1, "image-alt"], logo: [1], logoAlt: [1, "logo-alt"], tone: [1] }]);
function sf() {
  if (typeof customElements > "u")
    return;
  ["ds-social-card"].forEach(((e) => {
    e === "ds-social-card" && (customElements.get(e) || customElements.define(e, ef));
  }));
}
const tf = sf, af = ["info", "success", "warning", "danger", "neutral"];
function $a(s) {
  return af.includes(s ?? "") ? s : "info";
}
const rf = { warning: "alert-triangle-solid", info: "info-solid", danger: "alert-circle-solid", success: "check-circle-solid", neutral: "check-double" };
function La(s, e) {
  return e !== void 0 && e.trim() !== "" ? e : rf[s];
}
function Ma(s, e = !1) {
  if (!e)
    return s === "warning" || s === "danger" ? "alert" : "status";
}
function Ha(s, e) {
  return `${s} ${s}--${e}`;
}
const of = () => ".sc-ds-alert-h{display:block;font-family:var(--ds-font-family-sans)}[hidden].sc-ds-alert-h{display:none}.alert.sc-ds-alert{--ds-alert-bg:var(--ds-color-status-info-bg);--ds-alert-fg:var(--ds-color-status-info-fg);display:flex;gap:var(--ds-space-3);align-items:flex-start;box-sizing:border-box;padding:var(--ds-space-4);color:var(--ds-color-text-default);background:var(--ds-alert-bg);border:var(--ds-size-border-width) solid var(--ds-alert-fg);border-left-width:var(--ds-space-1);border-radius:var(--ds-radius-xsm)}.alert--success.sc-ds-alert{--ds-alert-bg:var(--ds-color-status-success-bg);--ds-alert-fg:var(--ds-color-status-success-fg)}.alert--warning.sc-ds-alert{--ds-alert-bg:var(--ds-color-status-warning-bg);--ds-alert-fg:var(--ds-color-status-warning-fg)}.alert--danger.sc-ds-alert{--ds-alert-bg:var(--ds-color-status-danger-bg);--ds-alert-fg:var(--ds-color-status-danger-fg)}.alert--neutral.sc-ds-alert{--ds-alert-bg:var(--ds-color-surface);--ds-alert-fg:var(--ds-color-text-default);border-color:var(--ds-color-border-strong);border-left-color:var(--ds-alert-fg)}.alert__icon.sc-ds-alert{flex-shrink:0;width:var(--ds-size-icon-md);height:var(--ds-size-icon-md);margin-top:calc((var(--ds-font-line-height-24) - var(--ds-size-icon-md)) / 2);color:var(--ds-alert-fg)}.alert__body.sc-ds-alert{display:flex;flex:1 1 auto;flex-direction:column;gap:var(--ds-space-1);min-width:0;font-size:var(--ds-font-size-md);line-height:var(--ds-font-line-height-24)}.alert__heading.sc-ds-alert{font-weight:var(--ds-font-weight-bold)}.alert__text.sc-ds-alert:empty{display:none}.alert__text.sc-ds-alert>.sc-ds-alert:first-child,.alert__text.sc-ds-alert-s>:first-child,.alert__text .sc-ds-alert-s>:first-child{margin-top:0}.alert__text.sc-ds-alert>.sc-ds-alert:last-child,.alert__text.sc-ds-alert-s>:last-child,.alert__text .sc-ds-alert-s>:last-child{margin-bottom:0}.alert__close.sc-ds-alert{display:inline-flex;flex-shrink:0;align-items:center;justify-content:center;width:var(--ds-size-control-sm);height:var(--ds-size-control-sm);padding:0;margin:calc(-1 * var(--ds-space-1)) calc(-1 * var(--ds-space-2)) 0 0;color:var(--ds-alert-fg);cursor:pointer;background:transparent;border:0;border-radius:var(--ds-radius-huge);transition:background-color var(--ds-motion-duration-fast) var(--ds-motion-easing-standard)}.alert__close.sc-ds-alert:hover{background:var(--ds-color-surface)}.alert--neutral.sc-ds-alert .alert__close.sc-ds-alert:hover{background:var(--ds-color-surface-muted)}.alert__close.sc-ds-alert:focus-visible{outline:var(--ds-size-focus-ring-width) solid var(--ds-color-focus);outline-offset:-2px}.alert__close-icon.sc-ds-alert{width:var(--ds-size-icon-sm);height:var(--ds-size-icon-sm)}@media (prefers-reduced-motion: reduce){.alert__close.sc-ds-alert{transition:none}}@media (forced-colors: active){.alert.sc-ds-alert{border-color:CanvasText}.alert__icon.sc-ds-alert,.alert__close.sc-ds-alert{color:CanvasText}}", nf = g(class extends m {
  constructor(e) {
    super(), e !== !1 && this.__registerHost(), this.dsDismiss = y(this, "dsDismiss");
  }
  get host() {
    return this;
  }
  tone = "info";
  heading;
  dismissible = !1;
  icon;
  closeLabel = "Fechar aviso";
  hydrated = !1;
  dismissed = !1;
  dsDismiss;
  pendingDismiss = !1;
  componentDidLoad() {
    this.hydrated = !0;
  }
  componentDidRender() {
    this.pendingDismiss && (this.pendingDismiss = !1, this.dsDismiss.emit());
  }
  dismiss = () => {
    this.dismissed = !0, this.pendingDismiss = !0;
  };
  render() {
    const e = $a(this.tone);
    return a(p, { key: "b80702b2373a5e0cbc6c0c730b068fbc1aa7daa5", hidden: this.dismissed }, a("div", { key: "bcef9410f7cb581e233289f52d7abd651ec9d6d0", class: Ha("alert", e), role: Ma(e) }, a(f, { key: "8bb9de618e1437bbab340a135f42bbbbfad183ae", name: La(e, this.icon), class: "alert__icon" }), a("div", { key: "64147b98231eca5c0eb2a1461bb0f70a9459a406", class: "alert__body" }, this.heading && a("strong", { key: "f9ba6315c94826e030d1bb17fb0b8d85afb37794", class: "alert__heading" }, this.heading), a("div", { key: "19e3e6d67890d2e37a256a108029277760c7d8e9", class: "alert__text" }, a("slot", { key: "6ede75486de8d8350d89b48fb0ffbd3d6b6d2cdc" }))), this.dismissible && this.hydrated && a("button", { key: "40135a9257fa85cb4933928391237a875037da2e", class: "alert__close", type: "button", "aria-label": this.closeLabel, onClick: this.dismiss }, a(f, { key: "200536751a4e55b6bfa5234ef4a8a49b7ad18580", name: "close", class: "alert__close-icon" }))));
  }
  static get style() {
    return of();
  }
}, [774, "ds-alert", { tone: [1], heading: [1], dismissible: [4], icon: [1], closeLabel: [1, "close-label"], hydrated: [32], dismissed: [32] }]);
function df() {
  if (typeof customElements > "u")
    return;
  ["ds-alert"].forEach(((e) => {
    e === "ds-alert" && (customElements.get(e) || customElements.define(e, nf));
  }));
}
const cf = df;
function Ea(s) {
  const e = typeof s == "string" ? Number(s) : s;
  return typeof e == "number" && Number.isFinite(e) && e > 0 ? e : 0;
}
const lf = ["top-end", "bottom-end", "top-center"];
function uf(s) {
  return lf.includes(s ?? "") ? s : "top-end";
}
let ff = class {
  remaining;
  startedAt = 0;
  timer = null;
  now;
  schedule;
  cancel;
  onExpire;
  constructor(e) {
    this.remaining = Ea(e.duration), this.onExpire = e.onExpire, this.now = e.now ?? (() => Date.now()), this.schedule = e.schedule ?? ((t, r) => setTimeout(t, r)), this.cancel = e.cancel ?? ((t) => clearTimeout(t));
  }
  get active() {
    return this.remaining > 0;
  }
  get running() {
    return this.timer !== null;
  }
  get remainingMs() {
    return this.running ? Math.max(0, this.remaining - (this.now() - this.startedAt)) : this.remaining;
  }
  start() {
    !this.active || this.running || (this.startedAt = this.now(), this.timer = this.schedule((() => {
      this.timer = null, this.remaining = 0, this.onExpire();
    }), this.remaining));
  }
  pause() {
    this.running && (this.cancel(this.timer), this.timer = null, this.remaining = Math.max(0, this.remaining - (this.now() - this.startedAt)));
  }
  resume() {
    this.start();
  }
  stop() {
    this.running && this.cancel(this.timer), this.timer = null, this.remaining = 0;
  }
};
const hf = () => ".sc-ds-toast-h{display:block;font-family:var(--ds-font-family-sans);pointer-events:auto}[hidden].sc-ds-toast-h{display:none}.toast.sc-ds-toast{--ds-toast-bg:var(--ds-color-status-info-bg);--ds-toast-fg:var(--ds-color-status-info-fg);position:relative;display:flex;gap:var(--ds-space-3);align-items:flex-start;box-sizing:border-box;padding:var(--ds-space-4) var(--ds-space-4) var(--ds-space-5);overflow:hidden;color:var(--ds-color-text-default);background:var(--ds-toast-bg);border:var(--ds-size-border-width) solid var(--ds-toast-fg);border-left-width:var(--ds-space-1);border-radius:var(--ds-radius-xsm);box-shadow:var(--ds-shadow-md)}.toast--success.sc-ds-toast{--ds-toast-bg:var(--ds-color-status-success-bg);--ds-toast-fg:var(--ds-color-status-success-fg)}.toast--warning.sc-ds-toast{--ds-toast-bg:var(--ds-color-status-warning-bg);--ds-toast-fg:var(--ds-color-status-warning-fg)}.toast--danger.sc-ds-toast{--ds-toast-bg:var(--ds-color-status-danger-bg);--ds-toast-fg:var(--ds-color-status-danger-fg)}.toast--neutral.sc-ds-toast{--ds-toast-bg:var(--ds-color-surface);--ds-toast-fg:var(--ds-color-text-default);border-color:var(--ds-color-border-strong);border-left-color:var(--ds-toast-fg)}.toast__icon.sc-ds-toast{flex-shrink:0;width:var(--ds-size-icon-md);height:var(--ds-size-icon-md);margin-top:calc((var(--ds-font-line-height-24) - var(--ds-size-icon-md)) / 2);color:var(--ds-toast-fg)}.toast__body.sc-ds-toast{display:flex;flex:1 1 auto;flex-direction:column;gap:var(--ds-space-1);min-width:0;font-size:var(--ds-font-size-md);line-height:var(--ds-font-line-height-24)}.toast__heading.sc-ds-toast{font-weight:var(--ds-font-weight-bold)}.toast__text.sc-ds-toast:empty{display:none}.toast__close.sc-ds-toast{display:inline-flex;flex-shrink:0;align-items:center;justify-content:center;width:var(--ds-size-control-sm);height:var(--ds-size-control-sm);padding:0;margin:calc(-1 * var(--ds-space-1)) calc(-1 * var(--ds-space-2)) 0 0;color:var(--ds-toast-fg);cursor:pointer;background:transparent;border:0;border-radius:var(--ds-radius-huge);transition:background-color var(--ds-motion-duration-fast) var(--ds-motion-easing-standard)}.toast__close.sc-ds-toast:hover{background:var(--ds-color-surface)}.toast--neutral.sc-ds-toast .toast__close.sc-ds-toast:hover{background:var(--ds-color-surface-muted)}.toast__close.sc-ds-toast:focus-visible{outline:var(--ds-size-focus-ring-width) solid var(--ds-color-focus);outline-offset:-2px}.toast__close-icon.sc-ds-toast{width:var(--ds-size-icon-sm);height:var(--ds-size-icon-sm)}.toast__progress.sc-ds-toast{position:absolute;inset:auto 0 0;height:calc(var(--ds-space-1) - var(--ds-size-border-width));background:var(--ds-toast-fg);transform-origin:left;animation:ds-toast-progress linear forwards}.toast--paused.sc-ds-toast .toast__progress.sc-ds-toast{animation-play-state:paused}@keyframes ds-toast-progress{from{transform:scaleX(1)}to{transform:scaleX(0)}}@media (prefers-reduced-motion: reduce){.toast__close.sc-ds-toast{transition:none}.toast__progress.sc-ds-toast{animation:none}}@media (forced-colors: active){.toast.sc-ds-toast{border-color:CanvasText}.toast__icon.sc-ds-toast,.toast__close.sc-ds-toast{color:CanvasText}.toast__progress.sc-ds-toast{background:CanvasText}}", bf = g(class extends m {
  constructor(e) {
    super(), e !== !1 && this.__registerHost(), this.dsDismiss = y(this, "dsDismiss");
  }
  get host() {
    return this;
  }
  tone = "info";
  heading;
  duration = 5e3;
  dismissible = !0;
  icon;
  closeLabel = "Fechar notificação";
  paused = !1;
  dismissed = !1;
  dsDismiss;
  countdown;
  insideToaster = !1;
  pendingDismiss = !1;
  componentWillLoad() {
    this.insideToaster = this.host.closest("ds-toaster") !== null;
  }
  componentDidLoad() {
    this.countdown = new ff({ duration: this.duration, onExpire: this.dismiss }), this.countdown.start();
  }
  disconnectedCallback() {
    this.countdown?.stop();
  }
  componentDidRender() {
    this.pendingDismiss && (this.pendingDismiss = !1, this.dsDismiss.emit());
  }
  dismiss = () => {
    this.dismissed || (this.countdown?.stop(), this.dismissed = !0, this.pendingDismiss = !0);
  };
  pause = () => {
    this.countdown?.pause(), this.paused = !0;
  };
  resume = (e) => {
    const t = e.relatedTarget;
    e.type === "focusout" && t !== null && this.host.contains(t) || e.type === "mouseleave" && this.host.contains(document.activeElement) || (this.countdown?.resume(), this.paused = !1);
  };
  render() {
    const e = $a(this.tone), t = Ea(this.duration);
    return a(p, { key: "007aa879965c1b9b98b8c37d96042c50a2312c73", hidden: this.dismissed }, a("div", { key: "3b91c5a36e0c4e9eb998065d1c9f01892af2ebb0", class: { [Ha("toast", e)]: !0, "toast--paused": this.paused }, role: Ma(e, this.insideToaster), onMouseEnter: this.pause, onMouseLeave: this.resume, onFocusin: this.pause, onFocusout: this.resume }, a(f, { key: "884c0374e30547e0587ad15bcc556cda307731c9", name: La(e, this.icon), class: "toast__icon" }), a("div", { key: "d4502cd3833c87837dd8e6fde52c57a27ab19092", class: "toast__body" }, this.heading && a("strong", { key: "3b3e182d7278c9120d5edf5a110feba53d4adcff", class: "toast__heading" }, this.heading), a("div", { key: "6be1c721b8cac2afcef76cfc1c390751ad9d76e8", class: "toast__text" }, a("slot", { key: "7d2a4cb66966c54e179871908606a15118ee3761" }))), this.dismissible && a("button", { key: "2b69e37becd49baa19b886070ed0239b74940ba3", class: "toast__close", type: "button", "aria-label": this.closeLabel, onClick: this.dismiss }, a(f, { key: "37a5c58162acb0ba7b5fc3ce4b93179d57cd2cad", name: "close", class: "toast__close-icon" })), t > 0 && a("div", { key: "4309bc50038f4b3dd4779dfeec91794778ba894c", class: "toast__progress", style: { animationDuration: `${t}ms` }, "aria-hidden": "true" })));
  }
  static get style() {
    return hf();
  }
}, [774, "ds-toast", { tone: [1], heading: [1], duration: [2], dismissible: [4], icon: [1], closeLabel: [1, "close-label"], paused: [32], dismissed: [32] }]);
function Va() {
  if (typeof customElements > "u")
    return;
  ["ds-toast"].forEach(((e) => {
    e === "ds-toast" && (customElements.get(e) || customElements.define(e, bf));
  }));
}
const pf = Va, mf = () => ".sc-ds-toaster-h{display:contents}.toaster.sc-ds-toaster{position:fixed;z-index:50;display:flex;flex-direction:column;gap:var(--ds-space-3);width:min(24rem, calc(100vw - 2 * var(--ds-space-4)));pointer-events:none}.toaster--top-end.sc-ds-toaster{top:var(--ds-space-4);right:var(--ds-space-4)}.toaster--bottom-end.sc-ds-toaster{right:var(--ds-space-4);bottom:var(--ds-space-4)}.toaster--top-center.sc-ds-toaster{top:var(--ds-space-4);left:50%;transform:translateX(-50%)}", gf = g(class extends m {
  constructor(e) {
    super(), e !== !1 && this.__registerHost();
  }
  get host() {
    return this;
  }
  position = "top-end";
  label = "Notificações";
  async show(e = {}) {
    const t = document.createElement("ds-toast");
    return e.tone !== void 0 && (t.tone = e.tone), e.heading !== void 0 && (t.heading = e.heading), e.duration !== void 0 && (t.duration = e.duration), e.dismissible !== void 0 && (t.dismissible = e.dismissible), e.icon !== void 0 && (t.icon = e.icon), e.text !== void 0 && (t.textContent = e.text), this.host.appendChild(t), t;
  }
  onDismiss(e) {
    const t = e.target?.closest("ds-toast");
    t != null && this.host.contains(t) && t.remove();
  }
  render() {
    const e = uf(this.position);
    return a(p, { key: "842773ca9d5cd09e86fbb6371be58a4c4049c6b8" }, a("div", { key: "9f0aba44d59275dd705fa2fa15f137af8e3c681d", class: `toaster toaster--${e}`, role: "region", "aria-label": this.label, "aria-live": "polite" }, a("slot", { key: "1426fa3e55107e392c4f9dace64a556be4c34429" })));
  }
  static get style() {
    return mf();
  }
}, [774, "ds-toaster", { position: [1], label: [1], show: [64] }, [[0, "dsDismiss", "onDismiss"]]]);
function vf() {
  if (typeof customElements > "u")
    return;
  ["ds-toaster", "ds-toast"].forEach(((e) => {
    switch (e) {
      case "ds-toaster":
        customElements.get(e) || customElements.define(e, gf);
        break;
      case "ds-toast":
        customElements.get(e) || Va();
        break;
    }
  }));
}
const _f = vf, Sa = ["top", "bottom", "left", "right"], yf = ["start", "center", "end"], kf = Sa.flatMap(((s) => yf.map(((e) => `${s}-${e}`))));
function Mt(s) {
  const e = (s ?? "").trim();
  return kf.includes(e) ? e : Sa.includes(e) ? `${e}-center` : "top-center";
}
function xf(s) {
  return s.split("-")[0];
}
function wf(s) {
  const e = typeof s == "string" ? Number(s) : s;
  return typeof e == "number" && Number.isFinite(e) && e >= 0 ? e : 0;
}
function zf(s, e) {
  const t = (s ?? "").split(/\s+/).filter(((r) => r !== ""));
  return t.includes(e) || t.push(e), t.join(" ");
}
const Ht = 'a[href], button, input, select, textarea, summary, [tabindex]:not([tabindex="-1"])', Cf = { hover: !1, focus: !1, pointerFocus: !1 };
function $f(s, e) {
  switch (e) {
    case "enter":
      return { ...s, hover: !0 };
    case "leave":
      return { ...s, hover: !1 };
    case "pointerdown":
      return { ...s, focus: !1, pointerFocus: !0 };
    case "focusin":
      return { ...s, focus: !s.pointerFocus };
    case "focusout":
      return { ...s, focus: !1, pointerFocus: !1 };
    case "key":
      return { ...s, focus: !0, pointerFocus: !1 };
    case "escape":
      return { ...s, hover: !1, focus: !1 };
  }
}
function Lf(s) {
  return s.hover || s.focus;
}
const Mf = ["Tab", "Shift", "Control", "Alt", "Meta"];
function Et(s) {
  return s === "Escape" ? "escape" : Mf.includes(s) ? null : "key";
}
const Hf = ["start", "center", "end"];
function Ef(s, e) {
  switch (s) {
    case "start":
      return e.triggerLeft;
    case "center":
      return e.triggerLeft + (e.triggerWidth - e.bubbleWidth) / 2;
    case "end":
      return e.triggerLeft + e.triggerWidth - e.bubbleWidth;
  }
}
function is(s, e) {
  const t = Ef(s, e), r = t + e.bubbleWidth;
  return Math.max(0, e.margin - t) + Math.max(0, r - (e.viewportWidth - e.margin));
}
function Vf(s, e) {
  return is(s, e) === 0 ? s : Hf.reduce(((t, r) => is(r, e) < is(t, e) ? r : t), s);
}
const Sf = () => '.sc-ds-tooltip-h{display:inline-block;font-family:var(--ds-font-family-sans)}.tooltip.sc-ds-tooltip{--ds-tooltip-gap:var(--ds-space-2);--ds-tooltip-arrow:6px;position:relative;display:inline-flex}.tooltip__trigger.sc-ds-tooltip{display:inline-flex}.tooltip__bubble.sc-ds-tooltip{position:absolute;z-index:20;box-sizing:border-box;width:max-content;max-width:min(20rem, calc(100vw - 2 * var(--ds-tooltip-gap)));padding:var(--ds-space-2) var(--ds-space-3);font-size:var(--ds-font-size-sm);font-weight:var(--ds-font-weight-semibold);line-height:var(--ds-font-line-height-20);color:var(--ds-color-surface);text-align:left;pointer-events:none;background:var(--ds-color-text-default);border-radius:var(--ds-radius-xsm);box-shadow:var(--ds-shadow-sm);animation:ds-tooltip-in var(--ds-motion-duration-base) var(--ds-motion-easing-standard)}.tooltip__bubble--closing.sc-ds-tooltip{animation:ds-tooltip-out var(--ds-motion-duration-fast) var(--ds-motion-easing-standard) forwards}.tooltip__bubble[hidden].sc-ds-tooltip{display:none}.tooltip__bubble.sc-ds-tooltip::after{position:absolute;content:"";border:var(--ds-tooltip-arrow) solid transparent}.tooltip__bubble--top-start.sc-ds-tooltip,.tooltip__bubble--top-center.sc-ds-tooltip,.tooltip__bubble--top-end.sc-ds-tooltip{bottom:calc(100% + var(--ds-tooltip-gap) + var(--ds-tooltip-arrow));--ds-tooltip-shift:0 var(--ds-space-1)}.tooltip__bubble--top-start.sc-ds-tooltip::after,.tooltip__bubble--top-center.sc-ds-tooltip::after,.tooltip__bubble--top-end.sc-ds-tooltip::after{top:100%;border-top-color:var(--ds-color-text-default)}.tooltip__bubble--bottom-start.sc-ds-tooltip,.tooltip__bubble--bottom-center.sc-ds-tooltip,.tooltip__bubble--bottom-end.sc-ds-tooltip{top:calc(100% + var(--ds-tooltip-gap) + var(--ds-tooltip-arrow));--ds-tooltip-shift:0 calc(-1 * var(--ds-space-1))}.tooltip__bubble--bottom-start.sc-ds-tooltip::after,.tooltip__bubble--bottom-center.sc-ds-tooltip::after,.tooltip__bubble--bottom-end.sc-ds-tooltip::after{bottom:100%;border-bottom-color:var(--ds-color-text-default)}.tooltip__bubble--left-start.sc-ds-tooltip,.tooltip__bubble--left-center.sc-ds-tooltip,.tooltip__bubble--left-end.sc-ds-tooltip{right:calc(100% + var(--ds-tooltip-gap) + var(--ds-tooltip-arrow));--ds-tooltip-shift:var(--ds-space-1) 0}.tooltip__bubble--left-start.sc-ds-tooltip::after,.tooltip__bubble--left-center.sc-ds-tooltip::after,.tooltip__bubble--left-end.sc-ds-tooltip::after{left:100%;border-left-color:var(--ds-color-text-default)}.tooltip__bubble--right-start.sc-ds-tooltip,.tooltip__bubble--right-center.sc-ds-tooltip,.tooltip__bubble--right-end.sc-ds-tooltip{left:calc(100% + var(--ds-tooltip-gap) + var(--ds-tooltip-arrow));--ds-tooltip-shift:calc(-1 * var(--ds-space-1)) 0}.tooltip__bubble--right-start.sc-ds-tooltip::after,.tooltip__bubble--right-center.sc-ds-tooltip::after,.tooltip__bubble--right-end.sc-ds-tooltip::after{right:100%;border-right-color:var(--ds-color-text-default)}.tooltip__bubble--top-start.sc-ds-tooltip,.tooltip__bubble--bottom-start.sc-ds-tooltip{left:0}.tooltip__bubble--top-start.sc-ds-tooltip::after,.tooltip__bubble--bottom-start.sc-ds-tooltip::after{left:var(--ds-space-3)}.tooltip__bubble--top-center.sc-ds-tooltip,.tooltip__bubble--bottom-center.sc-ds-tooltip{left:50%;transform:translateX(-50%)}.tooltip__bubble--top-center.sc-ds-tooltip::after,.tooltip__bubble--bottom-center.sc-ds-tooltip::after{left:calc(50% - var(--ds-tooltip-arrow))}.tooltip__bubble--top-end.sc-ds-tooltip,.tooltip__bubble--bottom-end.sc-ds-tooltip{right:0}.tooltip__bubble--top-end.sc-ds-tooltip::after,.tooltip__bubble--bottom-end.sc-ds-tooltip::after{right:var(--ds-space-3)}.tooltip__bubble--left-start.sc-ds-tooltip,.tooltip__bubble--right-start.sc-ds-tooltip{top:0}.tooltip__bubble--left-start.sc-ds-tooltip::after,.tooltip__bubble--right-start.sc-ds-tooltip::after{top:var(--ds-space-2)}.tooltip__bubble--left-center.sc-ds-tooltip,.tooltip__bubble--right-center.sc-ds-tooltip{top:50%;transform:translateY(-50%)}.tooltip__bubble--left-center.sc-ds-tooltip::after,.tooltip__bubble--right-center.sc-ds-tooltip::after{top:calc(50% - var(--ds-tooltip-arrow))}.tooltip__bubble--left-end.sc-ds-tooltip,.tooltip__bubble--right-end.sc-ds-tooltip{bottom:0}.tooltip__bubble--left-end.sc-ds-tooltip::after,.tooltip__bubble--right-end.sc-ds-tooltip::after{bottom:var(--ds-space-2)}@keyframes ds-tooltip-in{from{opacity:0;translate:var(--ds-tooltip-shift)}to{opacity:1;translate:0 0}}@keyframes ds-tooltip-out{from{opacity:1;translate:0 0}to{opacity:0;translate:var(--ds-tooltip-shift)}}@media (prefers-reduced-motion: reduce){.tooltip__bubble.sc-ds-tooltip,.tooltip__bubble--closing.sc-ds-tooltip{animation:none}}@media (forced-colors: active){.tooltip__bubble.sc-ds-tooltip{border:var(--ds-size-border-width) solid CanvasText}}', Tf = 300;
let Nf = 0;
const If = g(class extends m {
  constructor(e) {
    super(), e !== !1 && this.__registerHost();
  }
  get host() {
    return this;
  }
  text = "";
  placement = "top-center";
  delay = 0;
  tooltipId;
  phase = "closed";
  fitAlign = null;
  state = Cf;
  hoverTimer = null;
  closeTimer = null;
  componentWillLoad() {
    const e = this.host.querySelector('[role="tooltip"]')?.id;
    (this.tooltipId === void 0 || this.tooltipId === "") && (this.tooltipId = e !== void 0 && e !== "" ? e : `ds-tooltip-${++Nf}`);
  }
  componentDidLoad() {
    const e = this.host.querySelector(".tooltip__trigger > *");
    if (e === null) return;
    const t = e.matches(Ht) ? e : e.querySelector(Ht) ?? e;
    t.setAttribute("aria-describedby", zf(t.getAttribute("aria-describedby"), this.tooltipId ?? "")), e.getAttribute("title") === this.text && e.removeAttribute("title");
  }
  disconnectedCallback() {
    this.clearHoverTimer(), this.clearCloseTimer(), this.listenEscape(!1);
  }
  componentDidRender() {
    if (this.phase !== "open" || this.fitAlign !== null) return;
    const [e, t] = Mt(this.placement).split("-");
    if (e !== "top" && e !== "bottom") return;
    const r = this.host.querySelector('[role="tooltip"]'), i = this.host.querySelector(".tooltip__trigger");
    if (r === null || i === null) return;
    const o = i.getBoundingClientRect();
    this.fitAlign = Vf(t, { triggerLeft: o.left, triggerWidth: o.width, bubbleWidth: r.offsetWidth, viewportWidth: document.documentElement.clientWidth, margin: parseFloat(getComputedStyle(r).getPropertyValue("--ds-tooltip-gap")) || 0 });
  }
  listenEscape(e) {
    e ? document.addEventListener("keydown", this.onDocumentKeyDown) : document.removeEventListener("keydown", this.onDocumentKeyDown);
  }
  onDocumentKeyDown = (e) => {
    e.defaultPrevented || this.phase !== "open" || Et(e.key) === "escape" && this.dispatch("escape");
  };
  clearHoverTimer() {
    this.hoverTimer !== null && clearTimeout(this.hoverTimer), this.hoverTimer = null;
  }
  clearCloseTimer() {
    this.closeTimer !== null && clearTimeout(this.closeTimer), this.closeTimer = null;
  }
  dispatch(e) {
    if (this.state = $f(this.state, e), Lf(this.state)) {
      this.clearCloseTimer(), this.phase !== "open" && (this.fitAlign = null, this.listenEscape(!0)), this.phase = "open";
      return;
    }
    if (this.phase === "open") {
      if (this.listenEscape(!1), window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        this.phase = "closed";
        return;
      }
      this.phase = "closing", this.closeTimer = setTimeout(this.finishClose, Tf);
    }
  }
  finishClose = () => {
    this.clearCloseTimer(), this.phase === "closing" && (this.phase = "closed");
  };
  onMouseEnter = () => {
    const e = wf(this.delay);
    if (this.clearHoverTimer(), e === 0) {
      this.dispatch("enter");
      return;
    }
    this.hoverTimer = setTimeout((() => this.dispatch("enter")), e);
  };
  onMouseLeave = () => {
    this.clearHoverTimer(), this.dispatch("leave");
  };
  onPointerDown = (e) => {
    e.pointerType !== "touch" && this.dispatch("pointerdown");
  };
  onFocusIn = () => this.dispatch("focusin");
  onFocusOut = (e) => {
    const t = e.relatedTarget;
    t !== null && this.host.contains(t) || this.dispatch("focusout");
  };
  onKeyDown = (e) => {
    const t = Et(e.key);
    if (t !== null) {
      if (t === "escape") {
        if (this.phase !== "open") return;
        e.preventDefault();
      }
      this.dispatch(t);
    }
  };
  render() {
    const e = Mt(this.placement), t = this.fitAlign === null ? e : `${xf(e)}-${this.fitAlign}`;
    return a(p, { key: "ae99db4884020ce7c5590dc5bcea57579ac97504" }, a("span", { key: "e1de9228dd71ba854e49d3c8293ecb4def6fa568", class: "tooltip", onMouseEnter: this.onMouseEnter, onMouseLeave: this.onMouseLeave, onPointerDown: this.onPointerDown, onFocusin: this.onFocusIn, onFocusout: this.onFocusOut, onKeyDown: this.onKeyDown }, a("span", { key: "896da28302faeba9983e982e8e776faab0cbe419", class: "tooltip__trigger" }, a("slot", { key: "1d47648e9b4b2472cab6471e0da8beb21135c581" })), a("span", { key: "f999132c041fe5623d8e9278f41102f548179041", class: { tooltip__bubble: !0, [`tooltip__bubble--${t}`]: !0, "tooltip__bubble--closing": this.phase === "closing" }, role: "tooltip", id: this.tooltipId, hidden: this.phase === "closed", onAnimationEnd: this.finishClose }, this.text)));
  }
  static get style() {
    return Sf();
  }
}, [774, "ds-tooltip", { text: [1], placement: [1], delay: [2], tooltipId: [1025, "tooltip-id"], phase: [32], fitAlign: [32] }]);
function Af() {
  if (typeof customElements > "u")
    return;
  ["ds-tooltip"].forEach(((e) => {
    e === "ds-tooltip" && (customElements.get(e) || customElements.define(e, If));
  }));
}
const Df = Af, jf = () => ".sc-ds-empty-state-h{display:block;font-family:var(--ds-font-family-sans)}.empty-state.sc-ds-empty-state{display:flex;flex-direction:column;gap:var(--ds-space-3);align-items:center;padding:var(--ds-space-8) var(--ds-space-5);color:var(--ds-color-text-default);text-align:center}.empty-state__icon.sc-ds-empty-state{flex-shrink:0;width:calc(2 * var(--ds-size-icon-lg));height:calc(2 * var(--ds-size-icon-lg));color:var(--ds-color-text-default)}.empty-state__heading.sc-ds-empty-state{margin:0;font-family:var(--ds-font-family-heading);font-size:var(--ds-font-size-xl);font-weight:var(--ds-font-weight-bold);line-height:var(--ds-font-line-height-32)}.empty-state__description.sc-ds-empty-state{margin:0;font-size:var(--ds-font-size-md);line-height:var(--ds-font-line-height-24);color:var(--ds-color-text-muted)}.empty-state__text.sc-ds-empty-state{font-size:var(--ds-font-size-md);line-height:var(--ds-font-line-height-24);color:var(--ds-color-text-muted)}.empty-state__text.sc-ds-empty-state:empty{display:none}.empty-state__text.sc-ds-empty-state>.sc-ds-empty-state:first-child,.empty-state__text.sc-ds-empty-state-s>:first-child,.empty-state__text .sc-ds-empty-state-s>:first-child{margin-top:0}.empty-state__text.sc-ds-empty-state>.sc-ds-empty-state:last-child,.empty-state__text.sc-ds-empty-state-s>:last-child,.empty-state__text .sc-ds-empty-state-s>:last-child{margin-bottom:0}.empty-state__actions.sc-ds-empty-state{display:flex;flex-wrap:wrap;gap:var(--ds-space-3) var(--ds-space-5);align-items:center;justify-content:center;margin-top:var(--ds-space-2)}.empty-state__actions.sc-ds-empty-state:empty{display:none}.empty-state--compact.sc-ds-empty-state{gap:var(--ds-space-2);padding:var(--ds-space-5) var(--ds-space-4)}.empty-state--compact.sc-ds-empty-state .empty-state__icon.sc-ds-empty-state{width:var(--ds-size-icon-2xl);height:var(--ds-size-icon-2xl)}.empty-state--compact.sc-ds-empty-state .empty-state__heading.sc-ds-empty-state{font-size:var(--ds-font-size-lg);line-height:var(--ds-font-line-height-28)}.empty-state--compact.sc-ds-empty-state .empty-state__description.sc-ds-empty-state,.empty-state--compact.sc-ds-empty-state .empty-state__text.sc-ds-empty-state{font-size:var(--ds-font-size-sm);line-height:var(--ds-font-line-height-20)}", Ff = g(class extends m {
  constructor(e) {
    super(), e !== !1 && this.__registerHost();
  }
  icon = "inbox";
  heading = "";
  headingLevel = "2";
  description;
  compact = !1;
  render() {
    const t = `h${["2", "3", "4"].includes(this.headingLevel) ? this.headingLevel : "2"}`;
    return a(p, { key: "8a797863d48fc561673e95220b810ef9090a8daa" }, a("div", { key: "5626b941e0ad03923ea1497714b54c6d76415c02", class: { "empty-state": !0, "empty-state--compact": this.compact } }, a(f, { key: "78430c1caeb919202cc656d13157377be0c3e86b", name: this.icon, class: "empty-state__icon" }), this.heading !== "" && a(t, { key: "48cad7bfe104e81d31189969ac76d3c484845a31", class: "empty-state__heading" }, this.heading), this.description && a("p", { key: "fdacb83d009d0cf1d9710f8ffb534d40ab964466", class: "empty-state__description" }, this.description), a("div", { key: "5f055d2f966a32b8f5a8e7d59588e2bb3391ba88", class: "empty-state__text" }, a("slot", { key: "baed10fa96a3d6ae5352ca89c2ca9fc59c8e0fa7" })), a("div", { key: "29384b08bc45df25a2116a14273b11e7829bc807", class: "empty-state__actions" }, a("slot", { key: "15097f09b497e501b63838d1e952ab7f0cc47e24", name: "actions" }))));
  }
  static get style() {
    return jf();
  }
}, [774, "ds-empty-state", { icon: [1], heading: [1], headingLevel: [1, "heading-level"], description: [1], compact: [4] }]);
function Of() {
  if (typeof customElements > "u")
    return;
  ["ds-empty-state"].forEach(((e) => {
    e === "ds-empty-state" && (customElements.get(e) || customElements.define(e, Ff));
  }));
}
const Zf = Of, qf = () => ".sc-ds-cookie-banner-h{display:block;font-family:var(--ds-font-family-sans)}.cookie-banner.sc-ds-cookie-banner{position:fixed;inset:auto 0 0;z-index:30;color:var(--ds-color-brand-fg);background:var(--ds-color-brand-bg);box-shadow:var(--ds-shadow-md)}.cookie-banner--static.sc-ds-cookie-banner{position:static;box-shadow:none}.cookie-banner__inner.sc-ds-cookie-banner{display:flex;gap:var(--ds-space-4);align-items:center;max-width:var(--ds-size-container-max);padding:var(--ds-space-3) var(--ds-size-container-padding);margin:0 auto}.cookie-banner__icon.sc-ds-cookie-banner{flex-shrink:0;width:var(--ds-size-icon-lg);height:var(--ds-size-icon-lg)}.cookie-banner__text.sc-ds-cookie-banner{flex:1 1 auto;min-width:0;font-size:var(--ds-font-size-sm);line-height:var(--ds-font-line-height-20)}.cookie-banner__text.sc-ds-cookie-banner>.sc-ds-cookie-banner:first-child,.cookie-banner__text.sc-ds-cookie-banner-s>:first-child,.cookie-banner__text .sc-ds-cookie-banner-s>:first-child{margin-top:0}.cookie-banner__text.sc-ds-cookie-banner>.sc-ds-cookie-banner:last-child,.cookie-banner__text.sc-ds-cookie-banner-s>:last-child,.cookie-banner__text .sc-ds-cookie-banner-s>:last-child{margin-bottom:0}.cookie-banner__text.sc-ds-cookie-banner-s>a,.cookie-banner__text .sc-ds-cookie-banner-s>a,.sc-ds-cookie-banner-s a{color:inherit;text-decoration:underline}.cookie-banner__text.sc-ds-cookie-banner-s>a:focus-visible,.cookie-banner__text .sc-ds-cookie-banner-s>a:focus-visible,.sc-ds-cookie-banner-s a:focus-visible{outline:var(--ds-size-focus-ring-width) solid var(--ds-color-focus);outline-offset:2px}.cookie-banner__actions.sc-ds-cookie-banner{display:flex;flex-wrap:wrap;gap:var(--ds-space-2);align-items:center}.cookie-banner__form.sc-ds-cookie-banner{margin:0}.cookie-banner__button.sc-ds-cookie-banner{display:inline-flex;align-items:center;justify-content:center;min-height:var(--ds-size-control-sm);padding:0 var(--ds-space-4);margin:0;font:inherit;font-size:var(--ds-font-size-xs);font-weight:var(--ds-font-weight-semibold);line-height:1;text-decoration:none;white-space:nowrap;cursor:pointer;border:var(--ds-size-border-width) solid transparent;border-radius:var(--ds-radius-huge);transition:background-color var(--ds-motion-duration-fast) var(--ds-motion-easing-standard),     transform var(--ds-motion-duration-fast) var(--ds-motion-easing-standard)}.cookie-banner__button.sc-ds-cookie-banner:active{transform:translateY(1px)}.cookie-banner__button.sc-ds-cookie-banner:focus-visible{outline:var(--ds-size-focus-ring-width) solid var(--ds-color-focus);outline-offset:2px}.cookie-banner__button--outline.sc-ds-cookie-banner{color:var(--ds-color-brand-fg);background:transparent;border-color:var(--ds-color-brand-fg)}.cookie-banner__button--outline.sc-ds-cookie-banner:hover{background:var(--ds-color-brand-bg-strong)}.cookie-banner__button--accent.sc-ds-cookie-banner{color:var(--ds-color-action-tertiary-fg);background:var(--ds-color-action-tertiary-bg);border-color:var(--ds-color-action-tertiary-bg)}.cookie-banner__button--accent.sc-ds-cookie-banner:hover{background:var(--ds-color-action-tertiary-bg-hover);border-color:var(--ds-color-action-tertiary-bg-hover)}@media (width < 48rem){.cookie-banner__inner.sc-ds-cookie-banner{flex-wrap:wrap;gap:var(--ds-space-3)}.cookie-banner__text.sc-ds-cookie-banner{flex-basis:calc(100% - var(--ds-size-icon-lg) - var(--ds-space-3))}.cookie-banner__actions.sc-ds-cookie-banner{flex-basis:100%}}@media (prefers-reduced-motion: reduce){.cookie-banner__button.sc-ds-cookie-banner{transition:none}.cookie-banner__button.sc-ds-cookie-banner:active{transform:none}}@media (forced-colors: active){.cookie-banner.sc-ds-cookie-banner{border-top:var(--ds-size-border-width) solid CanvasText}.cookie-banner__button--accent.sc-ds-cookie-banner{color:ButtonFace;background:ButtonText;border-color:ButtonText}}", Pf = g(class extends m {
  constructor(e) {
    super(), e !== !1 && this.__registerHost(), this.dsAccept = y(this, "dsAccept"), this.dsSettings = y(this, "dsSettings");
  }
  acceptLabel = "Permitir cookies";
  settingsLabel = "Definições de cookies";
  settingsHref;
  acceptHref;
  formAction;
  name = "cookies";
  value = "accept";
  label = "Aviso de cookies";
  static = !1;
  dsAccept;
  dsSettings;
  onAccept = (e) => {
    this.dsAccept.emit().defaultPrevented && e.preventDefault();
  };
  onSettings = (e) => {
    this.dsSettings.emit().defaultPrevented && e.preventDefault();
  };
  render() {
    const e = this.settingsHref !== void 0 && this.settingsHref !== "", t = this.acceptHref !== void 0 && this.acceptHref !== "";
    return a(p, { key: "4d9bc3b504fc5493fa762c19dabf6cc7af0f649d" }, a("div", { key: "200dca6098d209051d6bb663b1130ae4d3683139", class: { "cookie-banner": !0, "cookie-banner--static": this.static }, role: "region", "aria-label": this.label }, a("div", { key: "65d01b3fb04ae8e90bee3f8812526dbd9ef90051", class: "cookie-banner__inner" }, a(f, { key: "e0ea49b1915eedc40c5d4bbbfb2e1fc5ff34a1e3", name: "cookie", class: "cookie-banner__icon" }), a("div", { key: "e3dafdbd793184fea0a470958063ae6664e1ab9f", class: "cookie-banner__text" }, a("slot", { key: "2f6b19018fcd77bc4f900ac88a5aa0baa8ec53ce" })), a("div", { key: "8882dbdefbcd41ec4fc7a99e0539b0240dbe7e93", class: "cookie-banner__actions" }, e ? a("a", { class: "cookie-banner__button cookie-banner__button--outline", href: this.settingsHref, onClick: this.onSettings }, this.settingsLabel) : a("button", { class: "cookie-banner__button cookie-banner__button--outline", type: "button", onClick: this.onSettings }, this.settingsLabel), t ? a("a", { class: "cookie-banner__button cookie-banner__button--accent", href: this.acceptHref, onClick: this.onAccept }, this.acceptLabel) : a("form", { class: "cookie-banner__form", method: "post", action: this.formAction, onSubmit: this.onAccept }, a("input", { type: "hidden", name: this.name, value: this.value }), a("button", { class: "cookie-banner__button cookie-banner__button--accent", type: "submit" }, this.acceptLabel))))));
  }
  static get style() {
    return qf();
  }
}, [774, "ds-cookie-banner", { acceptLabel: [1, "accept-label"], settingsLabel: [1, "settings-label"], settingsHref: [1, "settings-href"], acceptHref: [1, "accept-href"], formAction: [1, "form-action"], name: [1], value: [1], label: [1], static: [4] }]);
function Wf() {
  if (typeof customElements > "u")
    return;
  ["ds-cookie-banner"].forEach(((e) => {
    e === "ds-cookie-banner" && (customElements.get(e) || customElements.define(e, Pf));
  }));
}
const Bf = Wf, Rf = () => ".sc-ds-announcement-bar-h{display:block;font-family:var(--ds-font-family-sans)}[hidden].sc-ds-announcement-bar-h{display:none}.announcement.sc-ds-announcement-bar{color:var(--ds-color-brand-fg);background:var(--ds-color-brand-bg)}.announcement__inner.sc-ds-announcement-bar{display:flex;gap:var(--ds-space-4);align-items:center;max-width:var(--ds-size-container-max);min-height:var(--ds-size-control-md);padding:var(--ds-space-2) var(--ds-size-container-padding);margin:0 auto}.announcement__icon.sc-ds-announcement-bar{flex-shrink:0;width:var(--ds-size-icon-md);height:var(--ds-size-icon-md)}.announcement__text.sc-ds-announcement-bar{flex:1 1 auto;min-width:0;font-size:var(--ds-font-size-sm);font-weight:var(--ds-font-weight-semibold);line-height:var(--ds-font-line-height-20)}.announcement__text.sc-ds-announcement-bar>.sc-ds-announcement-bar:first-child,.announcement__text.sc-ds-announcement-bar-s>:first-child,.announcement__text .sc-ds-announcement-bar-s>:first-child{margin-top:0}.announcement__text.sc-ds-announcement-bar>.sc-ds-announcement-bar:last-child,.announcement__text.sc-ds-announcement-bar-s>:last-child,.announcement__text .sc-ds-announcement-bar-s>:last-child{margin-bottom:0}.announcement__text.sc-ds-announcement-bar-s>a,.announcement__text .sc-ds-announcement-bar-s>a,.sc-ds-announcement-bar-s a{color:inherit;text-decoration:underline}.announcement__text.sc-ds-announcement-bar-s>a:focus-visible,.announcement__text .sc-ds-announcement-bar-s>a:focus-visible,.sc-ds-announcement-bar-s a:focus-visible{outline:var(--ds-size-focus-ring-width) solid var(--ds-color-focus);outline-offset:2px}.announcement__cta.sc-ds-announcement-bar{display:inline-flex;flex-shrink:0;align-items:center;justify-content:center;box-sizing:border-box;min-height:var(--ds-size-control-sm);padding:0 var(--ds-space-4);font-size:var(--ds-font-size-xs);font-weight:var(--ds-font-weight-semibold);line-height:1;color:var(--ds-color-action-tertiary-fg);text-decoration:none;white-space:nowrap;background:var(--ds-color-action-tertiary-bg);border:var(--ds-size-border-width) solid var(--ds-color-action-tertiary-bg);border-radius:var(--ds-radius-huge);transition:background-color var(--ds-motion-duration-fast) var(--ds-motion-easing-standard),     transform var(--ds-motion-duration-fast) var(--ds-motion-easing-standard)}.announcement__cta.sc-ds-announcement-bar:hover{background:var(--ds-color-action-tertiary-bg-hover);border-color:var(--ds-color-action-tertiary-bg-hover)}.announcement__cta.sc-ds-announcement-bar:active{transform:translateY(1px)}.announcement__cta.sc-ds-announcement-bar:focus-visible{outline:var(--ds-size-focus-ring-width) solid var(--ds-color-focus);outline-offset:2px}.announcement__close.sc-ds-announcement-bar{display:inline-flex;flex-shrink:0;align-items:center;justify-content:center;width:var(--ds-size-control-sm);height:var(--ds-size-control-sm);padding:0;margin-right:calc(-1 * var(--ds-space-2));color:inherit;cursor:pointer;background:transparent;border:0;border-radius:var(--ds-radius-huge);transition:background-color var(--ds-motion-duration-fast) var(--ds-motion-easing-standard)}.announcement__close.sc-ds-announcement-bar:hover{background:var(--ds-color-brand-bg-strong)}.announcement__close.sc-ds-announcement-bar:focus-visible{outline:var(--ds-size-focus-ring-width) solid var(--ds-color-focus);outline-offset:-2px}.announcement__close-icon.sc-ds-announcement-bar{width:var(--ds-size-icon-sm);height:var(--ds-size-icon-sm)}@media (width < 48rem){.announcement__inner.sc-ds-announcement-bar{flex-wrap:wrap;gap:var(--ds-space-2) var(--ds-space-3)}.announcement__text.sc-ds-announcement-bar{flex-basis:0}.announcement__cta.sc-ds-announcement-bar{order:1;flex-basis:100%}}@media (prefers-reduced-motion: reduce){.announcement__cta.sc-ds-announcement-bar,.announcement__close.sc-ds-announcement-bar{transition:none}.announcement__cta.sc-ds-announcement-bar:active{transform:none}}@media (forced-colors: active){.announcement.sc-ds-announcement-bar{border-bottom:var(--ds-size-border-width) solid CanvasText}.announcement__cta.sc-ds-announcement-bar{color:ButtonFace;background:ButtonText;border-color:ButtonText}}", Uf = g(class extends m {
  constructor(e) {
    super(), e !== !1 && this.__registerHost(), this.dsDismiss = y(this, "dsDismiss");
  }
  icon = "megaphone-solid";
  href;
  ctaLabel = "Saiba mais";
  dismissible = !1;
  label = "Anúncio";
  closeLabel = "Fechar anúncio";
  hydrated = !1;
  dismissed = !1;
  dsDismiss;
  pendingDismiss = !1;
  componentDidLoad() {
    this.hydrated = !0;
  }
  componentDidRender() {
    this.pendingDismiss && (this.pendingDismiss = !1, this.dsDismiss.emit());
  }
  dismiss = () => {
    this.dismissed = !0, this.pendingDismiss = !0;
  };
  render() {
    const e = this.href !== void 0 && this.href !== "" && this.ctaLabel !== "";
    return a(p, { key: "ac3b2c7f25d6d76b4f09c6a3cac76833100bcdf3", hidden: this.dismissed }, a("div", { key: "399cf022533ad5de1c1fa262535c83bf7b9f6080", class: "announcement", role: "region", "aria-label": this.label }, a("div", { key: "9e0b7b274a78b66b06256397c750b1b6192c7c73", class: "announcement__inner" }, a(f, { key: "effb5d837ae69a75e664aab4b3ba385f05d765ab", name: this.icon, class: "announcement__icon" }), a("div", { key: "b524a18f49c08f87b9360d000416d5fca5583b2b", class: "announcement__text" }, a("slot", { key: "2f61a77be4d3b4383da7aefbc2a3091838d2b5bc" })), e && a("a", { key: "d72c779427330cdcac78d1039f084995c3e52798", class: "announcement__cta", href: this.href }, this.ctaLabel), this.dismissible && this.hydrated && a("button", { key: "489f9503340243e0414c63f928c39495de467f9b", class: "announcement__close", type: "button", "aria-label": this.closeLabel, onClick: this.dismiss }, a(f, { key: "d0785944dcd2dfb29d925aa0cc17b1bcc5cab862", name: "close", class: "announcement__close-icon" })))));
  }
  static get style() {
    return Rf();
  }
}, [774, "ds-announcement-bar", { icon: [1], href: [1], ctaLabel: [1, "cta-label"], dismissible: [4], label: [1], closeLabel: [1, "close-label"], hydrated: [32], dismissed: [32] }]);
function Kf() {
  if (typeof customElements > "u")
    return;
  ["ds-announcement-bar"].forEach(((e) => {
    e === "ds-announcement-bar" && (customElements.get(e) || customElements.define(e, Uf));
  }));
}
const Yf = Kf;
function Gf(s) {
  const e = [];
  let t = !1;
  for (const r of C(s)) {
    if (typeof r.label != "string" || r.label.trim() === "" || typeof r.value != "string") continue;
    const i = r.checked === !0 && !t;
    i && (t = !0), e.push({ label: r.label, value: r.value, ...i ? { checked: !0 } : {}, ...r.disabled === !0 ? { disabled: !0 } : {} });
  }
  return e;
}
function Xf(s, e) {
  if (!(e > 0)) return 0;
  const t = Math.round(e * 0.8);
  return s === "back" ? -t : t;
}
const Jf = () => ".sc-ds-segment-button-h{display:block;min-width:0;font-family:var(--ds-font-family-sans)}.segment.sc-ds-segment-button{min-width:0;padding:0;margin:0;border:0}.segment__legend.sc-ds-segment-button{padding:0;margin-bottom:var(--ds-space-1);font-size:var(--ds-font-size-sm);font-weight:var(--ds-font-weight-semibold);color:var(--ds-color-text-default)}.segment__legend--hidden.sc-ds-segment-button{position:absolute;width:1px;height:1px;margin:-1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}.segment__group.sc-ds-segment-button{display:inline-flex;max-width:100%;overflow:hidden;background:var(--ds-color-surface);border:var(--ds-size-border-width) solid var(--ds-color-border-strong);border-radius:var(--ds-radius-sm)}.segment--scrollable.sc-ds-segment-button .segment__group.sc-ds-segment-button{display:flex}.segment__viewport.sc-ds-segment-button{min-width:0;overflow-x:auto;scrollbar-width:none}.segment__viewport.sc-ds-segment-button::-webkit-scrollbar{display:none}.segment__list.sc-ds-segment-button{display:flex;width:max-content;min-width:100%}.segment__item.sc-ds-segment-button{display:inline-flex;flex:1 0 auto;min-width:0}.segment__item.sc-ds-segment-button+.segment__item.sc-ds-segment-button .segment__label.sc-ds-segment-button,.segment__arrow--back.sc-ds-segment-button+.segment__viewport.sc-ds-segment-button .segment__item.sc-ds-segment-button:first-child .segment__label.sc-ds-segment-button,.segment__arrow--forward.sc-ds-segment-button{border-left:var(--ds-size-border-width) solid var(--ds-color-border-strong)}.segment__input.sc-ds-segment-button{position:absolute;width:1px;height:1px;margin:-1px;overflow:hidden;clip-path:inset(50%)}.segment__label.sc-ds-segment-button{display:inline-flex;flex:1 1 auto;align-items:center;justify-content:center;min-height:var(--ds-size-control-md);padding:0 var(--ds-space-4);font-size:var(--ds-font-size-sm);color:var(--ds-color-text-default);white-space:nowrap;cursor:pointer;transition:background-color var(--ds-motion-duration-fast) var(--ds-motion-easing-standard)}.segment--sm.sc-ds-segment-button .segment__label.sc-ds-segment-button{min-height:var(--ds-size-control-sm);padding:0 var(--ds-space-3);font-size:var(--ds-font-size-xs)}.segment__item.sc-ds-segment-button:hover .segment__label.sc-ds-segment-button{background:var(--ds-color-surface-muted)}.segment__input.sc-ds-segment-button:checked+.segment__label.sc-ds-segment-button{color:var(--ds-color-selected-fg);background:var(--ds-color-selected-bg)}.segment__input.sc-ds-segment-button:focus-visible+.segment__label.sc-ds-segment-button{outline:var(--ds-size-focus-ring-width) solid var(--ds-color-focus);outline-offset:calc(-1 * var(--ds-size-focus-ring-width))}.segment__item--disabled.sc-ds-segment-button .segment__label.sc-ds-segment-button,.segment.sc-ds-segment-button:disabled .segment__label.sc-ds-segment-button{cursor:not-allowed;opacity:var(--ds-opacity-50)}.segment__arrow.sc-ds-segment-button{display:inline-flex;flex-shrink:0;align-items:center;justify-content:center;width:var(--ds-size-control-md);padding:0;margin:0;color:var(--ds-color-text-default);cursor:pointer;background:var(--ds-color-surface);border:0}.segment--sm.sc-ds-segment-button .segment__arrow.sc-ds-segment-button{width:var(--ds-size-control-sm)}.segment__arrow.sc-ds-segment-button:hover{background:var(--ds-color-surface-muted)}.segment__arrow.sc-ds-segment-button:focus-visible{outline:var(--ds-size-focus-ring-width) solid var(--ds-color-focus);outline-offset:calc(-1 * var(--ds-size-focus-ring-width))}.segment__arrow.sc-ds-segment-button:disabled{cursor:not-allowed;opacity:var(--ds-opacity-50)}.segment__arrow-icon.sc-ds-segment-button{width:var(--ds-size-icon-md);height:var(--ds-size-icon-md)}@media (forced-colors: active){.segment__input.sc-ds-segment-button:checked+.segment__label.sc-ds-segment-button{color:HighlightText;background:Highlight}.segment__item.sc-ds-segment-button+.segment__item.sc-ds-segment-button .segment__label.sc-ds-segment-button,.segment__arrow--back.sc-ds-segment-button+.segment__viewport.sc-ds-segment-button .segment__item.sc-ds-segment-button:first-child .segment__label.sc-ds-segment-button,.segment__arrow--forward.sc-ds-segment-button{border-left-color:ButtonText}}@media (prefers-reduced-motion: reduce){.segment__label.sc-ds-segment-button{transition:none}}", Qf = g(class extends m {
  constructor(e) {
    super(), e !== !1 && this.__registerHost(), this.dsChange = y(this, "dsChange");
  }
  get host() {
    return this;
  }
  name = "";
  label;
  hideLabel = !1;
  items = "[]";
  size = "md";
  scrollable = !1;
  disabled = !1;
  backLabel = "Rolar segmentos para trás";
  forwardLabel = "Rolar segmentos para frente";
  dsChange;
  hydrated = !1;
  viewport;
  componentDidLoad() {
    this.hydrated = !0;
  }
  scroll(e) {
    const t = this.viewport;
    if (t === void 0) return;
    const r = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    t.scrollBy({ left: Xf(e, t.clientWidth), behavior: r ? "auto" : "smooth" });
  }
  onChange(e) {
    this.dsChange.emit({ value: e.value, label: e.label });
  }
  arrow(e) {
    return a("button", { type: "button", class: `segment__arrow segment__arrow--${e}`, "aria-label": e === "back" ? this.backLabel : this.forwardLabel, disabled: this.disabled, onClick: () => this.scroll(e) }, a(f, { name: e === "back" ? "chevron-left" : "chevron-right", class: "segment__arrow-icon" }));
  }
  render() {
    const e = Gf(this.items), t = this.scrollable && this.hydrated;
    return a(p, { key: "cc8286df72b0b7abddfc2e6362d527aeec1b4028" }, a("fieldset", { key: "a9b661596cecb3d0879691c4b33623a49fcc9276", class: { segment: !0, "segment--sm": this.size === "sm", "segment--scrollable": this.scrollable }, disabled: this.disabled }, this.label !== void 0 && a("legend", { key: "4ac39ea59a95c884f14eefb4f73bf53cd3b6b364", class: { segment__legend: !0, "segment__legend--hidden": this.hideLabel } }, this.label), a("div", { key: "1db38d76598dcea99f9d4ed04455c534dfac2a3b", class: "segment__group" }, t && this.arrow("back"), a("div", { key: "de05a5412213760144804130b2b391886de7ea84", class: "segment__viewport", ref: (r) => this.viewport = r }, a("div", { key: "b31bbe2f686f5fe2fdc03189ffb98082683fff63", class: "segment__list" }, e.map(((r) => a("label", { class: { segment__item: !0, "segment__item--disabled": r.disabled === !0 } }, a("input", { class: "segment__input", type: "radio", name: this.name, value: r.value, checked: r.checked === !0, disabled: r.disabled === !0, onChange: () => this.onChange(r) }), a("span", { class: "segment__label" }, r.label)))))), t && this.arrow("forward"))));
  }
  static get style() {
    return Jf();
  }
}, [514, "ds-segment-button", { name: [1], label: [1], hideLabel: [4, "hide-label"], items: [1], size: [1], scrollable: [4], disabled: [4], backLabel: [1, "back-label"], forwardLabel: [1, "forward-label"], hydrated: [32] }]);
function e1() {
  if (typeof customElements > "u")
    return;
  ["ds-segment-button"].forEach(((e) => {
    e === "ds-segment-button" && (customElements.get(e) || customElements.define(e, Qf));
  }));
}
const s1 = e1, t1 = ["sm", "md"];
function a1(s) {
  const t = ["toggle", `toggle--${t1.includes(s.size) ? s.size : "md"}`];
  return s.shape === "pill" && t.push("toggle--pill"), s.pressed && t.push("toggle--pressed"), s.hasIcon && t.push("toggle--icon"), s.hasIcon && s.iconOnly && t.push("toggle--icon-only"), s.hasIcon && s.swapsIcon === !0 && t.push("toggle--swap-icon"), t.join(" ");
}
const r1 = () => ".sc-ds-toggle-h{display:inline-flex;vertical-align:middle;max-width:100%}.toggle.sc-ds-toggle{display:inline-flex;gap:var(--ds-space-2);align-items:center;justify-content:center;min-height:var(--ds-size-control-md);padding:0 var(--ds-space-4);margin:0;font-family:var(--ds-font-family-sans);font-size:var(--ds-font-size-sm);font-weight:var(--ds-font-weight-semibold);line-height:1;color:var(--ds-color-action-neutral-fg);white-space:nowrap;cursor:pointer;background:var(--ds-color-surface);border:var(--ds-size-border-width) solid var(--ds-color-border-strong);border-radius:var(--ds-radius-sm);transition:background-color var(--ds-motion-duration-fast) var(--ds-motion-easing-standard),     border-color var(--ds-motion-duration-fast) var(--ds-motion-easing-standard),     box-shadow var(--ds-motion-duration-fast) var(--ds-motion-easing-standard),     transform var(--ds-motion-duration-fast) var(--ds-motion-easing-standard)}.toggle.sc-ds-toggle:hover{background:var(--ds-color-action-neutral-bg)}.toggle.sc-ds-toggle:active:not(:disabled){transform:translateY(1px)}.toggle--pressed.sc-ds-toggle,.toggle--pressed.sc-ds-toggle:hover{color:var(--ds-color-selected-fg);background:var(--ds-color-selected-bg);box-shadow:inset 0 1px 2px var(--ds-color-border-strong)}.toggle.sc-ds-toggle:focus-visible{outline:var(--ds-size-focus-ring-width) solid var(--ds-color-focus);outline-offset:2px}.toggle.sc-ds-toggle:disabled{cursor:not-allowed;opacity:var(--ds-opacity-50)}.toggle--sm.sc-ds-toggle{min-height:var(--ds-size-control-sm);padding:0 var(--ds-space-3);font-size:var(--ds-font-size-xs)}.toggle--icon-only.sc-ds-toggle{width:var(--ds-size-control-md);padding:0}.toggle--icon-only.toggle--sm.sc-ds-toggle{width:var(--ds-size-control-sm)}.toggle--pill.sc-ds-toggle{border-color:var(--ds-color-border);border-radius:var(--ds-radius-huge)}.toggle--pill.toggle--icon-only.sc-ds-toggle{width:auto;padding:0 var(--ds-space-3)}.toggle--pill.toggle--swap-icon.toggle--pressed.sc-ds-toggle,.toggle--pill.toggle--swap-icon.toggle--pressed.sc-ds-toggle:hover{color:var(--ds-color-action-outline);background:var(--ds-color-action-soft);border-color:var(--ds-color-action-soft);box-shadow:none}.toggle__icon.sc-ds-toggle{flex-shrink:0;width:var(--ds-size-icon-md);height:var(--ds-size-icon-md)}.toggle--sm.sc-ds-toggle .toggle__icon.sc-ds-toggle{width:var(--ds-size-icon-sm);height:var(--ds-size-icon-sm)}.toggle__label.sc-ds-toggle:empty{display:none}@media (forced-colors: active){.toggle--pressed.sc-ds-toggle,.toggle--pressed.sc-ds-toggle:hover,.toggle--pill.toggle--swap-icon.toggle--pressed.sc-ds-toggle,.toggle--pill.toggle--swap-icon.toggle--pressed.sc-ds-toggle:hover{color:HighlightText;background:Highlight;border-color:Highlight}}@media (prefers-reduced-motion: reduce){.toggle.sc-ds-toggle{transition:none}.toggle.sc-ds-toggle:active:not(:disabled){transform:none}}", i1 = g(class extends m {
  constructor(e) {
    super(), e !== !1 && this.__registerHost(), this.dsToggle = y(this, "dsToggle");
  }
  get host() {
    return this;
  }
  pressed = !1;
  label;
  size = "md";
  disabled = !1;
  icon;
  pressedIcon;
  shape = "rounded";
  dsToggle;
  hasText = !0;
  componentWillLoad() {
    this.hasText = aa(this.host);
  }
  onClick = () => {
    this.disabled || (this.pressed = !this.pressed, this.dsToggle.emit({ pressed: this.pressed }));
  };
  render() {
    const e = this.pressed && this.pressedIcon !== void 0 ? this.pressedIcon : this.icon, t = e !== void 0 && N(e) ? e : void 0, r = a1({ pressed: this.pressed, size: this.size, shape: this.shape, hasIcon: t !== void 0, iconOnly: t !== void 0 && !this.hasText, swapsIcon: this.pressedIcon !== void 0 && N(this.pressedIcon) });
    return a(p, { key: "e0d85dac4bd68779457be1e5ad725f0b9142f84b" }, a("button", { key: "613a14baa844222355ee4837b8cac6b94064afda", class: r, type: "button", "aria-pressed": this.pressed ? "true" : "false", "aria-label": this.label, disabled: this.disabled, onClick: this.onClick }, t !== void 0 && a(f, { key: "b8430e99d7b7084152fba5dbe86a0bfc51c514ea", name: t, class: "toggle__icon" }), a("span", { key: "e3918adec9798b4127f583c3ed08c023b97193fb", class: "toggle__label" }, a("slot", { key: "236ac2fe6bf804e136154fcf91e416428d6cf470" }))));
  }
  static get style() {
    return r1();
  }
}, [774, "ds-toggle", { pressed: [1540], label: [1], size: [1], disabled: [4], icon: [1], pressedIcon: [1, "pressed-icon"], shape: [1] }]);
function o1() {
  if (typeof customElements > "u")
    return;
  ["ds-toggle"].forEach(((e) => {
    e === "ds-toggle" && (customElements.get(e) || customElements.define(e, i1));
  }));
}
const n1 = o1;
function ue(s) {
  return typeof s == "string" && s.trim() !== "" ? s : void 0;
}
function Ta(s) {
  const e = [];
  for (const t of C(s)) {
    const r = ue(t.label);
    if (r === void 0) continue;
    const i = ue(t.href), o = ue(t.icon), n = ue(t.shortcut), d = ue(t.category);
    e.push({ label: r, value: typeof t.value == "string" ? t.value : r, ...i === void 0 ? {} : { href: i }, ...o === void 0 ? {} : { icon: o }, ...n === void 0 ? {} : { shortcut: n }, ...d === void 0 ? {} : { category: d }, ...t.danger === !0 ? { danger: !0 } : {} });
  }
  return e;
}
function d1(s) {
  const e = [];
  for (const t of s) {
    const r = e[e.length - 1];
    t.category !== void 0 || r === void 0 ? e.push({ ...t.category === void 0 ? {} : { category: t.category }, items: [t] }) : r.items.push(t);
  }
  return e;
}
const c1 = () => '.sc-ds-split-button-h{display:inline-flex;vertical-align:middle;max-width:100%}.ds-button--full.sc-ds-split-button-h{display:flex;width:100%}.btn.sc-ds-split-button{--ds-btn-bg:var(--ds-color-action-bg);--ds-btn-bg-hover:var(--ds-color-action-bg-hover);--ds-btn-bg-active:var(--ds-color-action-bg-active);--ds-btn-fg:var(--ds-color-action-fg);--ds-btn-color:var(--ds-color-action-outline);--ds-btn-soft:var(--ds-color-action-soft);display:inline-flex;flex:1 1 auto;gap:var(--ds-space-2);align-items:center;justify-content:center;min-height:var(--ds-size-control-md);padding:0 var(--ds-space-5);margin:0;font-family:var(--ds-font-family-sans);font-size:var(--ds-font-size-sm);font-weight:var(--ds-font-weight-semibold);line-height:1;color:var(--ds-btn-fg);text-align:center;text-decoration:none;white-space:nowrap;cursor:pointer;background:var(--ds-btn-bg);border:var(--ds-size-border-width) solid var(--ds-btn-bg);border-radius:var(--ds-radius-huge);transition:background-color var(--ds-motion-duration-fast) var(--ds-motion-easing-standard),     color var(--ds-motion-duration-fast) var(--ds-motion-easing-standard),     border-color var(--ds-motion-duration-fast) var(--ds-motion-easing-standard),     box-shadow var(--ds-motion-duration-fast) var(--ds-motion-easing-standard),     transform var(--ds-motion-duration-fast) var(--ds-motion-easing-standard)}.btn.sc-ds-split-button:active:not(:disabled,[aria-disabled="true"]).sc-ds-split-button{transform:translateY(1px)}.btn--secondary.sc-ds-split-button{--ds-btn-bg:var(--ds-color-action-positive-bg);--ds-btn-bg-hover:var(--ds-color-action-positive-bg-hover);--ds-btn-bg-active:var(--ds-color-action-positive-bg-hover);--ds-btn-fg:var(--ds-color-action-positive-fg);--ds-btn-color:var(--ds-color-action-positive-bg);--ds-btn-soft:var(--ds-color-status-success-bg)}.btn--tertiary.sc-ds-split-button{--ds-btn-bg:var(--ds-color-action-tertiary-bg);--ds-btn-bg-hover:var(--ds-color-action-tertiary-bg-hover);--ds-btn-bg-active:var(--ds-color-action-tertiary-bg-hover);--ds-btn-fg:var(--ds-color-action-tertiary-fg);--ds-btn-color:var(--ds-color-action-tertiary-fg);--ds-btn-soft:var(--ds-color-action-tertiary-bg)}.btn--neutral.sc-ds-split-button{--ds-btn-bg:var(--ds-color-action-neutral-bg);--ds-btn-bg-hover:var(--ds-color-action-neutral-bg-hover);--ds-btn-bg-active:var(--ds-color-action-neutral-bg-hover);--ds-btn-fg:var(--ds-color-action-neutral-fg);--ds-btn-color:var(--ds-color-text-default);--ds-btn-soft:var(--ds-color-action-neutral-bg)}.btn--danger.sc-ds-split-button{--ds-btn-bg:var(--ds-color-status-danger-fg);--ds-btn-bg-hover:var(--ds-color-status-danger-fg);--ds-btn-bg-active:var(--ds-color-status-danger-fg);--ds-btn-fg:var(--ds-color-action-fg);--ds-btn-color:var(--ds-color-status-danger-fg);--ds-btn-soft:var(--ds-color-status-danger-bg)}.btn--filled.sc-ds-split-button:hover{background:var(--ds-btn-bg-hover);border-color:var(--ds-btn-bg-hover)}.btn--filled.sc-ds-split-button:active{background:var(--ds-btn-bg-active);border-color:var(--ds-btn-bg-active)}.btn--outline.sc-ds-split-button{color:var(--ds-btn-color);background:var(--ds-color-surface);border-color:var(--ds-btn-color)}.btn--outline.sc-ds-split-button:hover,.btn--outline.sc-ds-split-button:active{background:var(--ds-btn-soft)}.btn--subtle.sc-ds-split-button{color:var(--ds-color-text-default);background:var(--ds-color-surface);border-color:var(--ds-color-border-strong)}.btn--subtle.sc-ds-split-button:hover,.btn--subtle.sc-ds-split-button:active{color:var(--ds-btn-color)}.btn--text.sc-ds-split-button{padding:0 var(--ds-space-2);color:var(--ds-btn-color);background:transparent;border-color:transparent}.btn--text.sc-ds-split-button:hover,.btn--text.sc-ds-split-button:active{background:var(--ds-btn-soft)}.btn.sc-ds-split-button:focus-visible{outline:var(--ds-size-focus-ring-width) solid var(--ds-color-focus);outline-offset:2px}.btn--sm.sc-ds-split-button{min-height:var(--ds-size-control-sm);padding:0 var(--ds-space-4);font-size:var(--ds-font-size-xs)}.btn--text.btn--sm.sc-ds-split-button{padding:0 var(--ds-space-1)}.btn--lg.sc-ds-split-button{min-height:var(--ds-size-control-lg);padding:0 var(--ds-space-5);font-size:var(--ds-font-size-md)}@media (width < 48rem){.btn--lg.sc-ds-split-button{min-height:var(--ds-size-control-md)}}.btn--full.sc-ds-split-button{width:100%}.btn--rounded.sc-ds-split-button{border-radius:var(--ds-radius-sm)}.btn--icon-only.sc-ds-split-button{flex:0 0 auto;width:var(--ds-size-control-md);padding:0}.btn--icon-only.btn--sm.sc-ds-split-button{width:var(--ds-size-control-sm)}.btn--icon-only.btn--lg.sc-ds-split-button{width:var(--ds-size-control-lg)}@media (width < 48rem){.btn--icon-only.btn--lg.sc-ds-split-button{width:var(--ds-size-control-md)}}.btn.sc-ds-split-button:disabled,.btn[aria-disabled="true"].sc-ds-split-button{cursor:not-allowed;opacity:var(--ds-opacity-50)}.btn__icon.sc-ds-split-button{flex-shrink:0;width:var(--ds-size-icon-md);height:var(--ds-size-icon-md)}.btn--sm.sc-ds-split-button .btn__icon.sc-ds-split-button{width:var(--ds-size-icon-sm);height:var(--ds-size-icon-sm)}.btn__label.sc-ds-split-button:empty{display:none}.btn--loading.sc-ds-split-button,.btn--loading[aria-disabled="true"].sc-ds-split-button{position:relative;cursor:progress;opacity:var(--ds-opacity-100)}.btn--loading.sc-ds-split-button .btn__label.sc-ds-split-button,.btn--loading.sc-ds-split-button .btn__icon.sc-ds-split-button{opacity:var(--ds-opacity-0)}.btn__spinner.sc-ds-split-button{position:absolute;inset:0;width:var(--ds-size-icon-md);height:var(--ds-size-icon-md);margin:auto;animation:ds-btn-spin var(--ds-motion-duration-slow) linear infinite}.btn--sm.sc-ds-split-button .btn__spinner.sc-ds-split-button{width:var(--ds-size-icon-sm);height:var(--ds-size-icon-sm)}@keyframes ds-btn-spin{to{transform:rotate(360deg)}}@media (prefers-reduced-motion: reduce){.btn.sc-ds-split-button{transition:none}.btn.sc-ds-split-button:active:not(:disabled,[aria-disabled="true"]).sc-ds-split-button{transform:none}.btn__spinner.sc-ds-split-button{opacity:var(--ds-opacity-60);animation:none}}@media (forced-colors: active){.btn--filled.sc-ds-split-button{color:ButtonFace;background:ButtonText;border-color:ButtonText}}', l1 = () => '.sc-ds-split-button-h{position:relative;display:inline-flex;vertical-align:middle;max-width:100%}.split.sc-ds-split-button{position:relative;display:inline-flex;align-items:stretch;max-width:100%}.split__main--joined.sc-ds-split-button{border-top-right-radius:0;border-bottom-right-radius:0}.btn.split__toggle.sc-ds-split-button{width:auto;min-width:var(--ds-size-control-sm);padding:0 var(--ds-space-2);margin-left:calc(-1 * var(--ds-size-border-width));border-top-left-radius:0;border-bottom-left-radius:0}.split__toggle.btn--filled.sc-ds-split-button{border-left-color:var(--ds-btn-bg-hover)}.split__toggle.btn--outline.sc-ds-split-button,.split__toggle.btn--text.sc-ds-split-button{border-left-color:var(--ds-btn-color)}.split__chevron.sc-ds-split-button{transition:transform var(--ds-motion-duration-fast) var(--ds-motion-easing-standard)}.split__toggle[aria-expanded="true"].sc-ds-split-button .split__chevron.sc-ds-split-button{transform:rotate(180deg)}.split__menu.sc-ds-split-button{position:absolute;top:100%;right:0;z-index:10;min-width:100%;padding:var(--ds-space-1) 0;margin:var(--ds-space-1) 0 0;list-style:none;background:var(--ds-color-surface);border:var(--ds-size-border-width) solid var(--ds-color-border-strong);border-radius:var(--ds-radius-sm);box-shadow:var(--ds-shadow-md)}.split__menu[hidden].sc-ds-split-button{display:none}.split__item.sc-ds-split-button{display:flex;gap:var(--ds-space-2);align-items:center;box-sizing:border-box;width:100%;min-height:var(--ds-size-control-md);padding:var(--ds-space-2) var(--ds-space-4);margin:0;font:inherit;font-family:var(--ds-font-family-sans);font-size:var(--ds-font-size-md);color:var(--ds-color-text-default);text-align:left;text-decoration:none;white-space:nowrap;cursor:pointer;background:transparent;border:0}.split__item.sc-ds-split-button:hover,.split__item.sc-ds-split-button:focus-visible{background:var(--ds-color-surface-tint)}.split__item.sc-ds-split-button:focus-visible{outline:var(--ds-size-focus-ring-width) solid var(--ds-color-focus);outline-offset:calc(-1 * var(--ds-size-focus-ring-width))}.split__item-icon.sc-ds-split-button{flex-shrink:0;width:var(--ds-size-icon-md);height:var(--ds-size-icon-md);color:var(--ds-color-text-muted)}.split__item-label.sc-ds-split-button{flex:1 1 auto}@media (prefers-reduced-motion: reduce){.split__chevron.sc-ds-split-button{transition:none}}';
let u1 = 0;
const f1 = g(class extends m {
  constructor(e) {
    super(), e !== !1 && this.__registerHost(), this.dsSelect = y(this, "dsSelect");
  }
  get host() {
    return this;
  }
  label = "";
  tone = "primary";
  appearance = "filled";
  size = "md";
  shape = "pill";
  type = "button";
  href;
  target;
  rel;
  disabled = !1;
  icon;
  items = "[]";
  menuLabel = "Mais ações";
  dsSelect;
  hydrated = !1;
  open = !1;
  menuId = "";
  pendingFocus = null;
  toggleEl;
  componentWillLoad() {
    this.menuId = `ds-split-menu-${++u1}`;
  }
  componentDidLoad() {
    this.hydrated = !0;
  }
  componentDidRender() {
    if (this.pendingFocus === null) return;
    const e = this.menuItems(), t = this.pendingFocus === "first" ? e[0] : e[e.length - 1];
    this.pendingFocus = null, t?.focus();
  }
  onFocusOut(e) {
    const t = e.relatedTarget;
    t !== null && this.host.contains(t) || (this.open = !1);
  }
  menuItems() {
    return Array.from(this.host.querySelectorAll('[role="menuitem"]'));
  }
  openMenu(e) {
    this.pendingFocus = e, this.open = !0;
  }
  closeMenu(e) {
    this.open = !1, e && this.toggleEl?.focus();
  }
  onToggleClick = () => {
    this.open ? this.closeMenu(!1) : this.openMenu("first");
  };
  onToggleKeyDown = (e) => {
    (e.key === "ArrowDown" || e.key === "ArrowUp") && (e.preventDefault(), this.openMenu(e.key === "ArrowDown" ? "first" : "last"));
  };
  onMenuKeyDown = (e) => {
    if (e.key === "Escape") {
      e.preventDefault(), this.closeMenu(!0);
      return;
    }
    if (e.key === "Tab") {
      this.open = !1;
      return;
    }
    const t = this.menuItems(), r = t.indexOf(e.target), i = Ue(e.key, r, t.length);
    i !== null && (e.preventDefault(), t[i]?.focus());
  };
  choose(e) {
    this.dsSelect.emit({ value: e.value, label: e.label, ...e.href === void 0 ? {} : { href: e.href } }), this.closeMenu(!0);
  }
  menuItem(e) {
    const t = [e.icon !== void 0 && a(f, { name: e.icon, class: "split__item-icon" }), a("span", { class: "split__item-label" }, e.label)];
    return a("li", { role: "none" }, e.href !== void 0 ? a("a", { class: "split__item", role: "menuitem", tabIndex: -1, href: e.href, onClick: () => this.choose(e) }, t) : a("button", { class: "split__item", role: "menuitem", type: "button", tabIndex: -1, onClick: () => this.choose(e) }, t));
  }
  render() {
    const e = ia({ href: this.href, target: this.target, rel: this.rel, type: this.type, disabled: this.disabled }), t = e.tag, r = this.icon !== void 0 && N(this.icon) ? this.icon : void 0, i = { tone: this.tone, appearance: this.appearance, size: this.size, shape: this.shape, fullWidth: !1, iconPosition: "start" }, o = Ta(this.items), n = this.hydrated && o.length > 0;
    return a(p, { key: "151c2be3726667a00841584eb38d5918766ab932" }, a("div", { key: "e788da3a1d6f6bf30c2576e8aee335aa6dd59f03", class: "split" }, a(t, { key: "e8e7acd03fba63830a318f10489f5e1888359307", class: `${vs({ ...i, hasIcon: r !== void 0 })} split__main${n ? " split__main--joined" : ""}`, ...e.attributes }, r !== void 0 && a(f, { key: "b8de82c77073c5ee2071d3857b2a02e45e092469", name: r, class: "btn__icon" }), a("span", { key: "79aa2042d3e9636d4a832df45655eb576b4bf2c8", class: "btn__label" }, this.label)), n && a("button", { key: "682a0af3ed701d15b3e1e28203f932e61f616e75", class: `${vs({ ...i, hasIcon: !0, iconOnly: !0 })} split__toggle`, type: "button", "aria-label": this.menuLabel, "aria-haspopup": "menu", "aria-expanded": this.open ? "true" : "false", "aria-controls": this.menuId, disabled: this.disabled, ref: (d) => this.toggleEl = d, onClick: this.onToggleClick, onKeyDown: this.onToggleKeyDown }, a(f, { key: "aa31acaf6f74bc60876e699ca74bed7795636936", name: "chevron-down", class: "btn__icon split__chevron" })), n && a("ul", { key: "a8d6a731d98678627f25a71487a0c732b8a75406", class: "split__menu", id: this.menuId, role: "menu", "aria-label": this.menuLabel, hidden: !this.open, onKeyDown: this.onMenuKeyDown }, o.map(((d) => this.menuItem(d))))));
  }
  static get style() {
    return c1() + l1();
  }
}, [514, "ds-split-button", { label: [1], tone: [1], appearance: [1], size: [1], shape: [1], type: [1], href: [1], target: [1], rel: [1], disabled: [4], icon: [1], items: [1], menuLabel: [1, "menu-label"], hydrated: [32], open: [32] }, [[0, "focusout", "onFocusOut"]]]);
function h1() {
  if (typeof customElements > "u")
    return;
  ["ds-split-button"].forEach(((e) => {
    e === "ds-split-button" && (customElements.get(e) || customElements.define(e, f1));
  }));
}
const b1 = h1, p1 = () => ".sc-ds-context-menu-h{position:relative;display:inline-block;font-family:var(--ds-font-family-sans)}.context.sc-ds-context-menu{position:relative;display:inline-block}.context__trigger.sc-ds-context-menu{display:inline-flex}.context__menu.sc-ds-context-menu{position:absolute;top:100%;left:0;z-index:10;min-width:14rem;padding:var(--ds-space-1) 0;margin:var(--ds-space-1) 0 0;list-style:none;background:var(--ds-color-surface);border:var(--ds-size-border-width) solid var(--ds-color-border);border-radius:var(--ds-radius-sm);box-shadow:var(--ds-shadow-md)}.context__menu[hidden].sc-ds-context-menu{display:none}.context__category.sc-ds-context-menu{padding:var(--ds-space-2) var(--ds-space-4) var(--ds-space-1);margin-top:var(--ds-space-1);font-size:var(--ds-font-size-xs);font-weight:var(--ds-font-weight-semibold);color:var(--ds-color-text-muted);text-transform:uppercase;letter-spacing:var(--ds-font-letter-spacing-caps);border-top:var(--ds-size-border-width) solid var(--ds-color-border)}.context__category--first.sc-ds-context-menu{margin-top:0;border-top:0}.context__item.sc-ds-context-menu{display:flex;gap:var(--ds-space-2);align-items:center;box-sizing:border-box;width:100%;min-height:var(--ds-size-control-sm);padding:var(--ds-space-2) var(--ds-space-4);margin:0;font:inherit;font-family:var(--ds-font-family-sans);font-size:var(--ds-font-size-sm);color:var(--ds-color-text-default);text-align:left;text-decoration:none;white-space:nowrap;cursor:pointer;background:transparent;border:0}.context__item.sc-ds-context-menu:hover,.context__item.sc-ds-context-menu:focus-visible{background:var(--ds-color-surface-tint)}.context__item.sc-ds-context-menu:focus-visible{outline:var(--ds-size-focus-ring-width) solid var(--ds-color-focus);outline-offset:calc(-1 * var(--ds-size-focus-ring-width))}.context__item--danger.sc-ds-context-menu{color:var(--ds-color-status-danger-fg)}.context__icon.sc-ds-context-menu{flex-shrink:0;width:var(--ds-size-icon-sm);height:var(--ds-size-icon-sm);color:var(--ds-color-text-muted)}.context__item--danger.sc-ds-context-menu .context__icon.sc-ds-context-menu{color:inherit}.context__label.sc-ds-context-menu{flex:1 1 auto}.context__kbd.sc-ds-context-menu{padding:0 var(--ds-space-1);font-family:var(--ds-font-family-mono);font-size:var(--ds-font-size-xs);color:var(--ds-color-text-muted);background:var(--ds-color-surface-muted);border:var(--ds-size-border-width) solid var(--ds-color-border);border-radius:var(--ds-radius-xsm)}";
let m1 = 0;
const g1 = g(class extends m {
  constructor(e) {
    super(), e !== !1 && this.__registerHost(), this.dsSelect = y(this, "dsSelect");
  }
  get host() {
    return this;
  }
  items = "[]";
  label = "Ações";
  open = !1;
  dsSelect;
  menuId = "";
  pendingFocus = null;
  componentWillLoad() {
    this.menuId = `ds-context-menu-${++m1}`;
  }
  componentDidLoad() {
    this.syncTrigger();
  }
  componentDidRender() {
    if (this.syncTrigger(), this.pendingFocus === null) return;
    const e = this.menuItems(), t = this.pendingFocus === "first" ? e[0] : e[e.length - 1];
    this.pendingFocus = null, t?.focus();
  }
  onFocusOut(e) {
    const t = e.relatedTarget;
    t !== null && this.host.contains(t) || (this.open = !1);
  }
  triggerControl() {
    const e = this.host.querySelector('[slot="trigger"]');
    return e === null ? null : e.matches("button, a, [tabindex]") ? e : e.querySelector("button, a, [tabindex]");
  }
  syncTrigger() {
    const e = this.triggerControl();
    e !== null && (e.setAttribute("aria-haspopup", "menu"), e.setAttribute("aria-expanded", this.open ? "true" : "false"), e.setAttribute("aria-controls", this.menuId));
  }
  menuItems() {
    return Array.from(this.host.querySelectorAll('[role="menuitem"]'));
  }
  openMenu(e) {
    this.pendingFocus = e, this.open = !0;
  }
  closeMenu(e) {
    this.open = !1, e && this.triggerControl()?.focus();
  }
  onTriggerClick = () => {
    this.open ? this.closeMenu(!1) : this.openMenu("first");
  };
  onTriggerKeyDown = (e) => {
    (e.key === "ArrowDown" || e.key === "ArrowUp") && (e.preventDefault(), this.openMenu(e.key === "ArrowDown" ? "first" : "last"));
  };
  onMenuKeyDown = (e) => {
    if (e.key === "Escape") {
      e.preventDefault(), this.closeMenu(!0);
      return;
    }
    if (e.key === "Tab") {
      this.open = !1;
      return;
    }
    const t = this.menuItems(), r = t.indexOf(e.target), i = Ue(e.key, r, t.length);
    i !== null && (e.preventDefault(), t[i]?.focus());
  };
  choose(e) {
    this.dsSelect.emit({ value: e.value, label: e.label, ...e.href === void 0 ? {} : { href: e.href } }), this.closeMenu(!0);
  }
  menuItem(e) {
    const t = { context__item: !0, "context__item--danger": e.danger === !0 }, r = [a(f, { name: e.icon, class: "context__icon" }), a("span", { class: "context__label" }, e.label), e.shortcut !== void 0 && a("kbd", { class: "context__kbd" }, e.shortcut)];
    return a("li", { role: "none" }, e.href !== void 0 ? a("a", { class: t, role: "menuitem", tabIndex: -1, href: e.href, onClick: () => this.choose(e) }, r) : a("button", { class: t, role: "menuitem", type: "button", tabIndex: -1, onClick: () => this.choose(e) }, r));
  }
  render() {
    const e = d1(Ta(this.items));
    return a(p, { key: "1a2f6493d4c35a1a3ef695c91fa6b4e15563ed6c" }, a("div", { key: "746cb302a72e21767cbd5ababa0c49a188db3957", class: "context" }, a("div", { key: "e1efdb048d7a84e1aef171cea6d9df763cc199fe", class: "context__trigger", onClick: this.onTriggerClick, onKeyDown: this.onTriggerKeyDown }, a("slot", { key: "f43db64eb4b11001c742a4ae1c2ff97b20f6d11e", name: "trigger" })), a("ul", { key: "5e8b0fcf8a2203f126ed1164a7e8905a2d96c484", class: "context__menu", id: this.menuId, role: "menu", "aria-label": this.label, hidden: !this.open, onKeyDown: this.onMenuKeyDown }, e.map(((t, r) => [t.category !== void 0 && a("li", { class: { context__category: !0, "context__category--first": r === 0 }, role: "presentation" }, t.category), t.items.map(((i) => this.menuItem(i)))])))));
  }
  static get style() {
    return p1();
  }
}, [774, "ds-context-menu", { items: [1], label: [1], open: [1540], menuId: [32] }, [[0, "focusout", "onFocusOut"]]]);
function v1() {
  if (typeof customElements > "u")
    return;
  ["ds-context-menu"].forEach(((e) => {
    e === "ds-context-menu" && (customElements.get(e) || customElements.define(e, g1));
  }));
}
const _1 = v1;
function os(s) {
  return typeof s == "string" && s.trim() !== "" ? s : void 0;
}
function Na(s, e) {
  const t = os(s.label);
  if (t === void 0) return;
  const r = e === 0 && Array.isArray(s.children) ? s.children.filter(((n) => typeof n == "object" && n !== null)).map(((n) => Na(n, e + 1))).filter(((n) => n !== void 0)) : [], i = os(s.href);
  if (i === void 0 && r.length === 0) return;
  const o = os(s.icon);
  return { label: t, ...i === void 0 ? {} : { href: i }, ...o === void 0 ? {} : { icon: o }, ...s.current === !0 ? { current: !0 } : {}, ...s.external === !0 ? { external: !0 } : {}, ...r.length > 0 ? { children: r } : {} };
}
function y1(s) {
  return C(s).map(((e) => Na(e, 0))).filter(((e) => e !== void 0));
}
function k1(s) {
  return s.current === !0 ? !0 : (s.children ?? []).some(((e) => e.current === !0));
}
function x1(s) {
  return s.href !== void 0 ? s.href : (s.children ?? []).find(((e) => e.href !== void 0))?.href;
}
const w1 = () => ".sc-ds-drawer-h{display:block;height:100%;font-family:var(--ds-font-family-sans)}.drawer.sc-ds-drawer{position:sticky;top:0;display:flex;box-sizing:border-box;max-height:100dvh;min-height:100%;overflow-y:auto;scrollbar-color:var(--ds-color-text-muted) transparent;font-size:var(--ds-font-size-sm);color:var(--ds-color-text-default);background:var(--ds-color-surface);border-right:var(--ds-size-border-width) solid var(--ds-color-border)}.drawer__rail.sc-ds-drawer{display:flex;flex:0 0 auto;flex-direction:column;align-items:center;width:3.5rem;padding:var(--ds-space-2) 0;border-right:var(--ds-size-border-width) solid var(--ds-color-border)}.drawer__rail-brand.sc-ds-drawer,.drawer__panel-brand.sc-ds-drawer{display:flex;align-items:center;justify-content:center;min-height:var(--ds-size-control-md);color:var(--ds-color-accent);text-decoration:none;border-radius:var(--ds-radius-xsm)}.drawer__rail-brand.sc-ds-drawer:empty,.drawer__panel-brand.sc-ds-drawer:empty{display:none}.drawer__rail-brand.sc-ds-drawer:focus-visible,.drawer__panel-brand.sc-ds-drawer:focus-visible,.drawer__rail-link.sc-ds-drawer:focus-visible,.drawer__toggle.sc-ds-drawer:focus-visible,.drawer__link.sc-ds-drawer:focus-visible,.drawer__workspace-switch.sc-ds-drawer:focus-visible{outline:var(--ds-size-focus-ring-width) solid var(--ds-color-focus);outline-offset:calc(-1 * var(--ds-size-focus-ring-width))}.drawer__toggle.sc-ds-drawer{display:inline-flex;align-items:center;justify-content:center;width:var(--ds-size-control-sm);height:var(--ds-size-control-sm);padding:0;margin-top:var(--ds-space-2);color:var(--ds-color-text-muted);cursor:pointer;background:transparent;border:0;border-radius:var(--ds-radius-xsm)}.drawer__toggle[hidden].sc-ds-drawer{display:none}.drawer__toggle.sc-ds-drawer:hover{color:var(--ds-color-link);background:var(--ds-color-surface-muted)}.drawer__toggle-icon.sc-ds-drawer,.drawer__rail-icon.sc-ds-drawer{width:var(--ds-size-icon-md);height:var(--ds-size-icon-md)}.drawer__rail-list.sc-ds-drawer{display:flex;flex-direction:column;gap:var(--ds-space-1);width:100%;padding:0;margin:var(--ds-space-3) 0 0;list-style:none}.drawer__rail-list--end.sc-ds-drawer{margin-top:auto;margin-bottom:var(--ds-space-2)}.drawer__rail-link.sc-ds-drawer{display:flex;align-items:center;justify-content:center;min-height:var(--ds-size-control-sm);margin:0 var(--ds-space-2);color:var(--ds-color-text-muted);text-decoration:none;border-radius:var(--ds-radius-xsm);transition:color var(--ds-motion-duration-fast) var(--ds-motion-easing-standard),     background-color var(--ds-motion-duration-fast) var(--ds-motion-easing-standard)}.drawer__rail-link.sc-ds-drawer:hover{color:var(--ds-color-link);background:var(--ds-color-surface-muted)}.drawer__rail-link--current.sc-ds-drawer{color:var(--ds-color-link);background:var(--ds-color-surface-tint)}.drawer__rail-link--logout.sc-ds-drawer,.drawer__link--logout.sc-ds-drawer{color:var(--ds-color-status-danger-fg)}.drawer__avatar.sc-ds-drawer{width:var(--ds-size-icon-lg);height:var(--ds-size-icon-lg);object-fit:cover;border-radius:var(--ds-radius-huge)}.drawer__panel.sc-ds-drawer{display:flex;flex:1 1 auto;flex-direction:column;width:15rem;min-width:0;padding:var(--ds-space-2) 0}.drawer--ready.sc-ds-drawer .drawer__panel.sc-ds-drawer{overflow:clip;transition:width var(--ds-motion-duration-base) var(--ds-motion-easing-standard),     opacity var(--ds-motion-duration-base) var(--ds-motion-easing-standard),     display var(--ds-motion-duration-base) allow-discrete}@starting-style{.drawer--ready .drawer__panel{width:0;opacity:0}}.drawer__panel[hidden].sc-ds-drawer{display:none;width:0;opacity:0}.drawer__workspace.sc-ds-drawer{display:flex;gap:var(--ds-space-2);align-items:center;min-height:var(--ds-size-control-sm);padding:0 var(--ds-space-3);margin-top:var(--ds-space-2);font-weight:var(--ds-font-weight-semibold)}.drawer__workspace-name.sc-ds-drawer{flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.drawer__workspace-switch.sc-ds-drawer{display:inline-flex;align-items:center;justify-content:center;width:var(--ds-size-icon-lg);height:var(--ds-size-icon-lg);color:var(--ds-color-text-muted);border-radius:var(--ds-radius-xsm)}.drawer__workspace-switch.sc-ds-drawer:hover{color:var(--ds-color-link)}.drawer__switch-icon.sc-ds-drawer{width:var(--ds-size-icon-sm);height:var(--ds-size-icon-sm)}.drawer__nav.sc-ds-drawer{flex:1 1 auto}.drawer__list.sc-ds-drawer,.drawer__sublist.sc-ds-drawer{padding:0;margin:0;list-style:none}.drawer__link.sc-ds-drawer{display:flex;gap:var(--ds-space-2);align-items:center;min-height:var(--ds-size-control-sm);padding:0 var(--ds-space-3);color:inherit;text-decoration:none;cursor:pointer;list-style:none;transition:color var(--ds-motion-duration-fast) var(--ds-motion-easing-standard),     background-color var(--ds-motion-duration-fast) var(--ds-motion-easing-standard)}.drawer__summary.sc-ds-drawer::-webkit-details-marker{display:none}.drawer__link.sc-ds-drawer:hover{color:var(--ds-color-link);background:var(--ds-color-surface-muted)}.drawer__link--current.sc-ds-drawer{font-weight:var(--ds-font-weight-semibold);color:var(--ds-color-link);background:var(--ds-color-surface-tint);box-shadow:inset var(--ds-size-focus-ring-width) 0 0 var(--ds-color-accent)}.drawer__link--child.sc-ds-drawer{padding-left:var(--ds-space-6)}.drawer__label.sc-ds-drawer{flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.drawer__icon.sc-ds-drawer{flex-shrink:0;width:var(--ds-size-icon-sm);height:var(--ds-size-icon-sm);color:var(--ds-color-text-muted)}.drawer__link--current.sc-ds-drawer .drawer__icon.sc-ds-drawer,.drawer__link.sc-ds-drawer:hover .drawer__icon.sc-ds-drawer{color:inherit}.drawer__link--logout.sc-ds-drawer .drawer__icon.sc-ds-drawer{color:inherit}.drawer__chevron.sc-ds-drawer,.drawer__external.sc-ds-drawer{flex-shrink:0;width:var(--ds-size-icon-sm);height:var(--ds-size-icon-sm);color:var(--ds-color-text-muted);transition:transform var(--ds-motion-duration-fast) var(--ds-motion-easing-standard)}.drawer__group[open].sc-ds-drawer>.drawer__summary.sc-ds-drawer .drawer__chevron.sc-ds-drawer{transform:rotate(180deg)}.drawer__group.sc-ds-drawer{interpolate-size:allow-keywords}.drawer__group.sc-ds-drawer::details-content{block-size:0;overflow:clip;opacity:0;transition:block-size var(--ds-motion-duration-base) var(--ds-motion-easing-standard),     opacity var(--ds-motion-duration-base) var(--ds-motion-easing-standard),     content-visibility var(--ds-motion-duration-base) allow-discrete}.drawer__group[open].sc-ds-drawer::details-content{block-size:auto;opacity:1}.drawer__footer.sc-ds-drawer{padding-top:var(--ds-space-2);margin-top:var(--ds-space-2);border-top:var(--ds-size-border-width) solid var(--ds-color-border)}.drawer__user.sc-ds-drawer{font-weight:var(--ds-font-weight-semibold)}@media (width < 48rem){.drawer.sc-ds-drawer{position:static;max-height:none;border-right:0;border-bottom:var(--ds-size-border-width) solid var(--ds-color-border)}.drawer__rail.sc-ds-drawer{display:none}.drawer__panel.sc-ds-drawer{width:100%}.drawer__panel[hidden].sc-ds-drawer{display:flex;width:100%;opacity:1}}@media (prefers-reduced-motion: reduce){.drawer__rail-link.sc-ds-drawer,.drawer__link.sc-ds-drawer,.drawer__chevron.sc-ds-drawer,.drawer--ready.sc-ds-drawer .drawer__panel.sc-ds-drawer,.drawer__group.sc-ds-drawer::details-content{transition:none}}@media (forced-colors: active){.drawer__link--current.sc-ds-drawer{box-shadow:none;border-left:var(--ds-size-focus-ring-width) solid CanvasText}}", z1 = g(class extends m {
  constructor(e) {
    super(), e !== !1 && this.__registerHost(), this.dsToggle = y(this, "dsToggle");
  }
  get host() {
    return this;
  }
  items = "[]";
  workspace = "";
  workspaceHref;
  workspaceLabel = "Trocar de área de trabalho";
  userName = "";
  userImage;
  userHref;
  helpHref;
  helpLabel = "Ajuda";
  logoutHref;
  logoutLabel = "Sair";
  collapsed = !1;
  label = "Menu principal";
  homeHref = "/";
  homeLabel = "Página inicial";
  toggleLabel = "Recolher menu";
  autoCurrent = !0;
  dsToggle;
  ready = !1;
  pathname;
  stopWatching;
  componentDidLoad() {
    this.ready = !0, this.autoCurrent && (this.pathname = window.location.pathname, this.stopWatching = Ts(window, ((e) => this.pathname = e)));
  }
  disconnectedCallback() {
    this.stopWatching?.(), this.stopWatching = void 0;
  }
  onToggle = () => {
    this.collapsed = !this.collapsed, this.dsToggle.emit({ collapsed: this.collapsed });
  };
  isCurrent(e) {
    return e.current === !0 ? !0 : this.pathname !== void 0 && e.href !== void 0 && Ms(e.href, this.pathname);
  }
  groupHasCurrent(e) {
    return k1(e) || (e.children ?? []).some(((t) => this.isCurrent(t)));
  }
  avatar(e) {
    return this.userImage !== void 0 && this.userImage !== "" ? a("img", { class: e, src: this.userImage, alt: "" }) : a(f, { name: "user-solid", class: e });
  }
  linkAttrs(e) {
    return { href: e.href, target: e.external === !0 ? "_blank" : void 0, rel: e.external === !0 ? "noopener noreferrer" : void 0 };
  }
  render() {
    const e = y1(this.items), t = !this.collapsed, r = t ? -1 : void 0;
    return a(p, { key: "0ccc2c1e7fd550755b4710ecc87ec04074f01391" }, a("aside", { key: "db3044702206ecf95d1d7791a7239f510829b005", class: { drawer: !0, "drawer--ready": this.ready, "drawer--collapsed": this.collapsed } }, a("div", { key: "ad8c5486696d20c97f1d561ba6566c5274d249f4", class: "drawer__rail" }, a("a", { key: "5b25ffe64fb69b5cafd7eb92204e8807b077a4e6", class: "drawer__rail-brand", href: this.homeHref, "aria-label": this.homeLabel, "aria-hidden": t ? "true" : void 0, tabIndex: r }, a("slot", { key: "70aae739f55d0e168fcd692ab1090df50a7420b2", name: "brand" })), a("button", { key: "d50cfec422c28ea58ca6dcd47552c744bf75c8e3", class: "drawer__toggle", type: "button", hidden: !this.ready, "aria-expanded": this.collapsed ? "false" : "true", "aria-label": this.toggleLabel, onClick: this.onToggle }, a(f, { key: "7539756123ab1947ebcc43d5af770a9955f8a410", name: "menu-solid", class: "drawer__toggle-icon" })), a("ul", { key: "80b1efeedb14fe82896cb040434e6bea00eb9b91", class: "drawer__rail-list", "aria-hidden": t ? "true" : void 0 }, e.map(((i) => {
      const o = x1(i), n = this.groupHasCurrent(i);
      return a("li", null, a("a", { class: { "drawer__rail-link": !0, "drawer__rail-link--current": n }, href: o, "aria-label": i.label, title: i.label, "aria-current": n && i.href !== void 0 ? "page" : void 0, tabIndex: r }, a(f, { name: i.icon, class: "drawer__rail-icon" })));
    }))), a("ul", { key: "ee47e3f8836d3cc7e7edb7cc4fd93d9e0a7bfda8", class: "drawer__rail-list drawer__rail-list--end", "aria-hidden": t ? "true" : void 0 }, this.userName !== "" && a("li", { key: "69fe7ef5f9b1e99b0c97467fcb39fbf1185e14fe" }, a("a", { key: "714d06a4d09ee878240f5a669099ba56e9dfec06", class: "drawer__rail-link drawer__rail-link--user", href: this.userHref, "aria-label": this.userName, title: this.userName, tabIndex: r }, this.avatar("drawer__avatar"))), this.helpHref !== void 0 && a("li", { key: "a322bd1d20467b1cf43a0075e5f6e0d7e5038e75" }, a("a", { key: "2c8629858757682cc7187aa1060c503bb7ccbf17", class: "drawer__rail-link", href: this.helpHref, target: "_blank", rel: "noopener noreferrer", "aria-label": this.helpLabel, title: this.helpLabel, tabIndex: r }, a(f, { key: "5254ea84d48fd7477ac4ac7ebfd7522139a53c05", name: "help-circle", class: "drawer__rail-icon" }))), this.logoutHref !== void 0 && a("li", { key: "54e4234da78166b9cd3ef09c1e30d449fc3b3097" }, a("a", { key: "3a18047661a0ac0c43328b253819f8b963af897b", class: "drawer__rail-link drawer__rail-link--logout", href: this.logoutHref, "aria-label": this.logoutLabel, title: this.logoutLabel, tabIndex: r }, a(f, { key: "3ddbb1d1ddf30be4209d1bafc04ec045dac3334a", name: "logout", class: "drawer__rail-icon" }))))), a("div", { key: "f49b26dbdb3bef53679e3fff2a1daea6d0637557", class: "drawer__panel", hidden: this.collapsed }, a("a", { key: "9d8fa323921804bc925ac4959e2fec18ecc4f0d9", class: "drawer__panel-brand", href: this.homeHref, "aria-label": this.homeLabel }, a("slot", { key: "de30dde98c0f9addfe8c8278336e2e7721822bf2", name: "brand-expanded" })), this.workspace !== "" && a("div", { key: "6203bf45f142db9620dbcd39d7fc666252d155ac", class: "drawer__workspace" }, a(f, { key: "47a477ed502e588a4f50d697fe5ceb342dd11dcc", name: "briefcase", class: "drawer__icon" }), a("span", { key: "ab4ddd7cbf81db3e1d1477f60c77a3ea53ce4004", class: "drawer__workspace-name" }, this.workspace), this.workspaceHref !== void 0 && a("a", { key: "d98f82f40f7e6ba28ad5d1efedb2e8c86f1e5498", class: "drawer__workspace-switch", href: this.workspaceHref, "aria-label": this.workspaceLabel, title: this.workspaceLabel }, a(f, { key: "706faf294dc64b4d97a3ef4856cb2030aef90e41", name: "arrow-left-right", class: "drawer__switch-icon" }))), a("nav", { key: "a431f10156e1a25c1407e9084a6fdcca5363bea3", class: "drawer__nav", "aria-label": this.label }, a("ul", { key: "39cb31d910eb4be68d99e2496d641e1ec109a76c", class: "drawer__list" }, e.map(((i) => i.children !== void 0 ? a("li", null, a("details", { class: "drawer__group", open: this.groupHasCurrent(i) }, a("summary", { class: "drawer__link drawer__summary" }, a(f, { name: i.icon, class: "drawer__icon" }), a("span", { class: "drawer__label" }, i.label), a(f, { name: "chevron-down", class: "drawer__chevron" })), a("ul", { class: "drawer__sublist" }, i.children.map(((o) => {
      const n = this.isCurrent(o);
      return a("li", null, a("a", { class: { drawer__link: !0, "drawer__link--child": !0, "drawer__link--current": n }, ...this.linkAttrs(o), "aria-current": n ? "page" : void 0 }, a(f, { name: o.icon, class: "drawer__icon" }), a("span", { class: "drawer__label" }, o.label)));
    }))))) : a("li", null, a("a", { class: { drawer__link: !0, "drawer__link--current": this.isCurrent(i) }, ...this.linkAttrs(i), "aria-current": this.isCurrent(i) ? "page" : void 0 }, a(f, { name: i.icon, class: "drawer__icon" }), a("span", { class: "drawer__label" }, i.label), i.external === !0 && a(f, { name: "external-link", class: "drawer__external" }))))))), a("div", { key: "35a1972b11a7f6ef53dab1eec55a76c569bf64f1", class: "drawer__footer" }, this.userName !== "" && a("a", { key: "a27b67bda14ef3e0a0b5c2fb045098b80316c027", class: "drawer__link drawer__user", href: this.userHref }, this.avatar("drawer__avatar"), a("span", { key: "3115a9c7c0c73774d245351a077b15f360eec2cc", class: "drawer__label" }, this.userName), this.userHref !== void 0 && a(f, { key: "c0634fb22e5e08a7a1204dc5ed8a79f41b0a5608", name: "chevron-down", class: "drawer__chevron" })), this.helpHref !== void 0 && a("a", { key: "b97fc0ac11d8785af12615be685ecb22cb3b4fc5", class: "drawer__link", href: this.helpHref, target: "_blank", rel: "noopener noreferrer" }, a(f, { key: "f45dd5d4cb7cca37569088fc85506e5175937501", name: "help-circle", class: "drawer__icon" }), a("span", { key: "84aa8db7bd89e07b9d16ea1ae1b596efb95b5492", class: "drawer__label" }, this.helpLabel), a(f, { key: "91db8fa24769990007d7138ad180618f97434bab", name: "external-link", class: "drawer__external" })), this.logoutHref !== void 0 && a("a", { key: "64679a82ee086c6f3aa46135449f6d704d5c1e6e", class: "drawer__link drawer__link--logout", href: this.logoutHref }, a(f, { key: "fddae6275e2af000b56b8d6e91130722b430463d", name: "logout", class: "drawer__icon" }), a("span", { key: "840cd02dfa733d1a97244563863ffd46f6494460", class: "drawer__label" }, this.logoutLabel))))));
  }
  static get style() {
    return w1();
  }
}, [774, "ds-drawer", { items: [1], workspace: [1], workspaceHref: [1, "workspace-href"], workspaceLabel: [1, "workspace-label"], userName: [1, "user-name"], userImage: [1, "user-image"], userHref: [1, "user-href"], helpHref: [1, "help-href"], helpLabel: [1, "help-label"], logoutHref: [1, "logout-href"], logoutLabel: [1, "logout-label"], collapsed: [1540], label: [1], homeHref: [1, "home-href"], homeLabel: [1, "home-label"], toggleLabel: [1, "toggle-label"], autoCurrent: [4, "auto-current"], ready: [32], pathname: [32] }]);
function C1() {
  if (typeof customElements > "u")
    return;
  ["ds-drawer"].forEach(((e) => {
    e === "ds-drawer" && (customElements.get(e) || customElements.define(e, z1));
  }));
}
const $1 = C1;
function Le(s) {
  return typeof s == "string" && s.trim() !== "" ? s : void 0;
}
function L1(s) {
  const e = [];
  for (const t of C(s)) {
    const r = Le(t.label), i = Le(t.href);
    if (r === void 0 || i === void 0) continue;
    const o = Le(t.image), n = Le(t.icon);
    e.push({ label: r, href: i, ...o === void 0 ? {} : { image: o }, ...n === void 0 ? {} : { icon: n }, ...t.external === !0 ? { external: !0 } : {} });
  }
  return e;
}
function M1(s) {
  return s.trim().charAt(0).toLocaleUpperCase("pt-BR");
}
const H1 = () => ".sc-ds-app-grid-h{display:block;font-family:var(--ds-font-family-sans)}.apps.sc-ds-app-grid{display:inline-block;box-sizing:border-box;max-width:100%;padding:var(--ds-space-3);color:var(--ds-color-text-default);background:var(--ds-color-surface);border:var(--ds-size-border-width) solid var(--ds-color-border);border-radius:var(--ds-radius-sm);box-shadow:var(--ds-shadow-md)}.apps__list.sc-ds-app-grid{display:grid;grid-template-columns:repeat(var(--ds-apps-columns, 3), minmax(4.5rem, 1fr));gap:var(--ds-space-2);padding:0;margin:0;list-style:none}.apps__link.sc-ds-app-grid{display:flex;flex-direction:column;gap:var(--ds-space-1);align-items:center;padding:var(--ds-space-2);color:inherit;text-decoration:none;border-radius:var(--ds-radius-xsm);transition:background-color var(--ds-motion-duration-fast) var(--ds-motion-easing-standard)}.apps__link.sc-ds-app-grid:hover{background:var(--ds-color-surface-muted)}.apps__link.sc-ds-app-grid:focus-visible{outline:var(--ds-size-focus-ring-width) solid var(--ds-color-focus);outline-offset:calc(-1 * var(--ds-size-focus-ring-width))}.apps__tile.sc-ds-app-grid{display:inline-flex;align-items:center;justify-content:center;width:var(--ds-size-control-md);height:var(--ds-size-control-md);overflow:hidden;color:var(--ds-color-accent);background:var(--ds-color-surface-muted);border:var(--ds-size-border-width) solid var(--ds-color-border);border-radius:var(--ds-radius-xsm)}.apps__image.sc-ds-app-grid{width:100%;height:100%;object-fit:contain}.apps__icon.sc-ds-app-grid{width:var(--ds-size-icon-md);height:var(--ds-size-icon-md)}.apps__initial.sc-ds-app-grid{font-size:var(--ds-font-size-md);font-weight:var(--ds-font-weight-bold)}.apps__tile--all.sc-ds-app-grid{color:var(--ds-color-accent);background:var(--ds-color-surface)}.apps__label.sc-ds-app-grid{max-width:100%;overflow:hidden;font-size:var(--ds-font-size-xs);line-height:var(--ds-font-line-height-tight);text-align:center;text-overflow:ellipsis;white-space:nowrap}@media (prefers-reduced-motion: reduce){.apps__link.sc-ds-app-grid{transition:none}}", E1 = g(class extends m {
  constructor(e) {
    super(), e !== !1 && this.__registerHost();
  }
  items = "[]";
  allHref;
  allLabel = "Ver todos";
  label = "Aplicativos";
  columns = 3;
  render() {
    const e = L1(this.items), t = Number.isInteger(this.columns) && this.columns > 0 ? this.columns : 3;
    return a(p, { key: "8b7b818dc12be8ff2f62aa725cf4bf808eacfb2a" }, a("nav", { key: "2150472ba24ecb1ac3def0a3c05d911fbff9f5fa", class: "apps", "aria-label": this.label }, a("ul", { key: "9f128118bacd24a36e383f8c913c7c3604df1e40", class: "apps__list", style: { "--ds-apps-columns": String(t) } }, e.map(((r) => a("li", { class: "apps__item" }, a("a", { class: "apps__link", href: r.href, target: r.external === !0 ? "_blank" : void 0, rel: r.external === !0 ? "noopener noreferrer" : void 0 }, a("span", { class: "apps__tile" }, r.image !== void 0 ? a("img", { class: "apps__image", src: r.image, alt: "" }) : r.icon !== void 0 ? a(f, { name: r.icon, class: "apps__icon" }) : a("span", { class: "apps__initial", "aria-hidden": "true" }, M1(r.label))), a("span", { class: "apps__label" }, r.label))))), this.allHref !== void 0 && a("li", { key: "c9d1c62f691078847bd9043868478b79c4fe9a3c", class: "apps__item" }, a("a", { key: "c23e1833f3fc284cc8d071ef26128bcb81ba6502", class: "apps__link apps__link--all", href: this.allHref }, a("span", { key: "a923651263efedfb2183258054989bbc5663a08e", class: "apps__tile apps__tile--all" }, a(f, { key: "39572d4c8fae4509dfc0da93344157252a739a6f", name: "grid", class: "apps__icon" })), a("span", { key: "808cede63660c4b563891e41cdec20b668530a59", class: "apps__label" }, this.allLabel))))));
  }
  static get style() {
    return H1();
  }
}, [514, "ds-app-grid", { items: [1], allHref: [1, "all-href"], allLabel: [1, "all-label"], label: [1], columns: [2] }]);
function V1() {
  if (typeof customElements > "u")
    return;
  ["ds-app-grid"].forEach(((e) => {
    e === "ds-app-grid" && (customElements.get(e) || customElements.define(e, E1));
  }));
}
const S1 = V1;
function Ia(s, e = 99) {
  if (!Number.isFinite(s) || s <= 0) return;
  const t = Math.floor(s);
  return t > e ? `${e}+` : String(t);
}
function T1(s, e) {
  const t = Ia(e);
  if (t === void 0) return s;
  const r = Math.floor(e);
  return `${s} (${t} ${r === 1 ? "nova" : "novas"})`;
}
const N1 = () => ".sc-ds-app-bar-h{display:block;font-family:var(--ds-font-family-sans)}.appbar.sc-ds-app-bar{position:relative;z-index:20;color:var(--ds-color-text-default);background:var(--ds-color-surface);border-bottom:var(--ds-size-border-width) solid var(--ds-color-border);box-shadow:var(--ds-shadow-sm)}.appbar__inner.sc-ds-app-bar{display:flex;flex-wrap:wrap;gap:var(--ds-space-2) var(--ds-space-4);align-items:center;max-width:var(--ds-size-container-max);min-height:3.5rem;padding:var(--ds-space-1) var(--ds-size-container-padding);margin:0 auto}.appbar__brand.sc-ds-app-bar{display:inline-flex;flex-shrink:0;gap:var(--ds-space-2);align-items:center;min-height:var(--ds-size-control-sm);font-size:var(--ds-font-size-md);font-weight:var(--ds-font-weight-bold);color:var(--ds-color-link);text-decoration:none;white-space:nowrap;border-radius:var(--ds-radius-xsm)}.appbar__brand.sc-ds-app-bar:focus-visible,.appbar__icon-link.sc-ds-app-bar:focus-visible,.appbar__menu-button.sc-ds-app-bar:focus-visible,.appbar__close.sc-ds-app-bar:focus-visible,.nav__link.sc-ds-app-bar:focus-visible,.nav__sublink.sc-ds-app-bar:focus-visible,.panel__link.sc-ds-app-bar:focus-visible,.panel__sublink.sc-ds-app-bar:focus-visible{outline:var(--ds-size-focus-ring-width) solid var(--ds-color-focus);outline-offset:calc(-1 * var(--ds-size-focus-ring-width))}.appbar__nav.sc-ds-app-bar{min-width:0}.nav__list.sc-ds-app-bar,.nav__sublist.sc-ds-app-bar,.panel__list.sc-ds-app-bar,.panel__sublist.sc-ds-app-bar{padding:0;margin:0;list-style:none}.nav__list.sc-ds-app-bar{display:flex;flex-wrap:wrap;gap:var(--ds-space-1)}.nav__item.sc-ds-app-bar{position:relative}.nav__link.sc-ds-app-bar{display:inline-flex;gap:var(--ds-space-2);align-items:center;min-height:var(--ds-size-control-sm);padding:0 var(--ds-space-3);font-size:var(--ds-font-size-sm);color:var(--ds-color-text-default);text-decoration:none;cursor:pointer;border-radius:var(--ds-radius-xsm);transition:color var(--ds-motion-duration-fast) var(--ds-motion-easing-standard),     background-color var(--ds-motion-duration-fast) var(--ds-motion-easing-standard)}.nav__summary.sc-ds-app-bar::-webkit-details-marker,.panel__summary.sc-ds-app-bar::-webkit-details-marker,.appbar__menu-button.sc-ds-app-bar::-webkit-details-marker{display:none}.nav__link.sc-ds-app-bar:hover,.nav__submenu[open].sc-ds-app-bar>.nav__summary.sc-ds-app-bar{color:var(--ds-color-link);background:var(--ds-color-surface-muted)}.nav__link--current.sc-ds-app-bar{color:var(--ds-color-link);box-shadow:inset 0 calc(-1 * var(--ds-size-focus-ring-width)) 0 var(--ds-color-accent)}.appbar__icon.sc-ds-app-bar{flex-shrink:0;width:var(--ds-size-icon-sm);height:var(--ds-size-icon-sm);color:var(--ds-color-accent)}.appbar__chevron.sc-ds-app-bar{flex-shrink:0;width:var(--ds-size-icon-sm);height:var(--ds-size-icon-sm);transition:transform var(--ds-motion-duration-fast) var(--ds-motion-easing-standard)}.nav__submenu[open].sc-ds-app-bar>.nav__summary.sc-ds-app-bar .appbar__chevron.sc-ds-app-bar,.panel__submenu[open].sc-ds-app-bar>.panel__summary.sc-ds-app-bar .appbar__chevron.sc-ds-app-bar{transform:rotate(180deg)}.nav__sublist.sc-ds-app-bar{position:absolute;top:100%;left:0;z-index:10;min-width:12rem;padding:var(--ds-space-2) 0;margin-top:var(--ds-space-1);background:var(--ds-color-surface);border:var(--ds-size-border-width) solid var(--ds-color-border);border-radius:var(--ds-radius-xsm);box-shadow:var(--ds-shadow-md)}.nav__sublink.sc-ds-app-bar,.panel__sublink.sc-ds-app-bar{display:block;padding:var(--ds-space-2) var(--ds-space-4);font-size:var(--ds-font-size-sm);color:var(--ds-color-text-default);text-decoration:none}.nav__sublink.sc-ds-app-bar:hover,.panel__sublink.sc-ds-app-bar:hover{color:var(--ds-color-link);background:var(--ds-color-surface-muted)}.appbar__search.sc-ds-app-bar{flex:1 1 12rem;min-width:0;max-width:24rem;margin-left:auto}.appbar__end.sc-ds-app-bar{display:flex;gap:var(--ds-space-1);align-items:center;margin-left:auto}.appbar__search.sc-ds-app-bar+.appbar__end.sc-ds-app-bar{margin-left:0}.appbar__end.sc-ds-app-bar:empty{display:none}.appbar__icon-link.sc-ds-app-bar{position:relative;display:inline-flex;align-items:center;justify-content:center;width:var(--ds-size-control-sm);height:var(--ds-size-control-sm);color:var(--ds-color-text-muted);border-radius:var(--ds-radius-huge);transition:color var(--ds-motion-duration-fast) var(--ds-motion-easing-standard),     background-color var(--ds-motion-duration-fast) var(--ds-motion-easing-standard)}.appbar__icon-link.sc-ds-app-bar:hover{color:var(--ds-color-link);background:var(--ds-color-surface-muted)}.appbar__end-icon.sc-ds-app-bar{width:var(--ds-size-icon-md);height:var(--ds-size-icon-md)}.appbar__count.sc-ds-app-bar{position:absolute;top:0;right:0;min-width:1rem;padding:0 var(--ds-space-1);font-size:var(--ds-font-size-xs);font-weight:var(--ds-font-weight-bold);line-height:1rem;color:var(--ds-color-action-fg);text-align:center;background:var(--ds-color-status-danger-fg);border-radius:var(--ds-radius-huge)}.appbar__avatar.sc-ds-app-bar{width:var(--ds-size-icon-lg);height:var(--ds-size-icon-lg);object-fit:cover;color:var(--ds-color-accent);border-radius:var(--ds-radius-huge)}.appbar__actions.sc-ds-app-bar{display:flex;flex-wrap:wrap;gap:var(--ds-space-2);align-items:center}.appbar__actions.sc-ds-app-bar:empty{display:none}.appbar__menu.sc-ds-app-bar{display:none}.appbar__sr-only.sc-ds-app-bar{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap;border:0}@media (width < 48rem){.appbar__inner.sc-ds-app-bar{gap:var(--ds-space-2) var(--ds-space-3);padding-inline:var(--ds-space-3)}.appbar__nav.sc-ds-app-bar{display:none}.appbar__menu.sc-ds-app-bar{display:block;flex-shrink:0}.appbar__menu-button.sc-ds-app-bar{display:inline-flex;align-items:center;justify-content:center;width:var(--ds-size-control-sm);height:var(--ds-size-control-sm);color:var(--ds-color-text-default);cursor:pointer;list-style:none;border-radius:var(--ds-radius-xsm)}.appbar__menu-icon.sc-ds-app-bar{width:var(--ds-size-icon-md);height:var(--ds-size-icon-md)}.appbar__brand.sc-ds-app-bar{font-size:var(--ds-font-size-sm)}.appbar__search.sc-ds-app-bar{flex-basis:100%;max-width:none;order:10}.appbar__panel.sc-ds-app-bar{box-sizing:border-box;padding:var(--ds-space-3) var(--ds-space-3) var(--ds-space-4);background:var(--ds-color-surface);border-top:var(--ds-size-border-width) solid var(--ds-color-border)}.appbar--ready.sc-ds-app-bar .appbar__panel.sc-ds-app-bar{position:absolute;top:100%;right:0;left:0;z-index:30;max-height:calc(100dvh - 3.5rem);overflow-y:auto;scrollbar-color:var(--ds-color-text-muted) transparent;box-shadow:var(--ds-shadow-md)}.appbar__menu[open].sc-ds-app-bar{flex-basis:100%}.appbar__menu[open].sc-ds-app-bar>.appbar__menu-button.sc-ds-app-bar{margin-bottom:var(--ds-space-2)}.appbar__panel-head.sc-ds-app-bar{display:flex;gap:var(--ds-space-3);align-items:center;justify-content:space-between;margin-bottom:var(--ds-space-2)}.appbar__panel-title.sc-ds-app-bar{font-size:var(--ds-font-size-xs);color:var(--ds-color-text-muted);text-transform:uppercase;letter-spacing:var(--ds-font-letter-spacing-caps)}.appbar__close.sc-ds-app-bar{display:inline-flex;align-items:center;justify-content:center;width:var(--ds-size-control-sm);height:var(--ds-size-control-sm);padding:0;color:inherit;cursor:pointer;background:transparent;border:0;border-radius:var(--ds-radius-xsm)}.appbar__close[hidden].sc-ds-app-bar{display:none}.appbar__close-icon.sc-ds-app-bar{width:var(--ds-size-icon-md);height:var(--ds-size-icon-md)}.panel__list.sc-ds-app-bar{display:flex;flex-direction:column;gap:var(--ds-space-1)}.panel__link.sc-ds-app-bar{display:flex;gap:var(--ds-space-2);align-items:center;min-height:var(--ds-size-control-md);padding:0 var(--ds-space-3);font-size:var(--ds-font-size-sm);color:var(--ds-color-text-default);text-decoration:none;cursor:pointer;list-style:none;border-radius:var(--ds-radius-xsm)}.panel__link.sc-ds-app-bar:hover{color:var(--ds-color-link);background:var(--ds-color-surface-muted)}.panel__link--current.sc-ds-app-bar{font-weight:var(--ds-font-weight-semibold);color:var(--ds-color-link);box-shadow:inset var(--ds-size-focus-ring-width) 0 0 var(--ds-color-accent)}.panel__link.sc-ds-app-bar .appbar__label.sc-ds-app-bar{flex:1 1 auto}.panel__sublist.sc-ds-app-bar{padding:var(--ds-space-1) 0 var(--ds-space-2) var(--ds-space-4)}}@media (prefers-reduced-motion: reduce){.nav__link.sc-ds-app-bar,.appbar__icon-link.sc-ds-app-bar,.appbar__chevron.sc-ds-app-bar{transition:none}}@media (forced-colors: active){.nav__link--current.sc-ds-app-bar{box-shadow:none;border-bottom:var(--ds-size-focus-ring-width) solid CanvasText}.panel__link--current.sc-ds-app-bar{box-shadow:none;border-left:var(--ds-size-focus-ring-width) solid CanvasText}}", I1 = g(class extends m {
  constructor(e) {
    super(), e !== !1 && this.__registerHost();
  }
  get host() {
    return this;
  }
  brand = "";
  homeHref = "/";
  homeLabel;
  items = "[]";
  label = "Navegação do sistema";
  variant = "default";
  searchAction;
  searchName = "q";
  searchPlaceholder = "Digite para buscar";
  searchLabel = "Buscar no sistema";
  searchId = "ds-app-bar-search";
  notificationsHref;
  notificationsCount = 0;
  notificationsLabel = "Notificações";
  appsHref;
  appsLabel = "Aplicativos";
  userName = "";
  userImage;
  userHref;
  menuLabel = "Menu";
  closeLabel = "Fechar menu";
  autoCurrent = !0;
  ready = !1;
  pathname;
  menu;
  closeButton;
  stopWatching;
  componentDidLoad() {
    this.ready = !0, this.autoCurrent && (this.pathname = window.location.pathname, this.stopWatching = Ts(window, ((e) => this.pathname = e)));
  }
  disconnectedCallback() {
    this.stopWatching?.(), this.stopWatching = void 0;
  }
  submenus() {
    return Array.from(this.host.querySelectorAll("details.nav__submenu, details.panel__submenu"));
  }
  closeMenu() {
    this.menu === void 0 || !this.menu.open || (this.menu.open = !1, this.menu.querySelector("summary")?.focus());
  }
  onMenuToggle = () => {
    this.menu?.open === !0 && this.ready && this.closeButton?.focus();
  };
  onToggle(e) {
    const t = e.target;
    if (!(t === null || t === this.menu || !t.open))
      for (const r of this.submenus()) r !== t && r.open && (r.open = !1);
  }
  onKeydown(e) {
    if (e.key !== "Escape") return;
    const t = this.submenus().find(((r) => r.open));
    if (t !== void 0) {
      t.open = !1, t.querySelector("summary")?.focus(), e.preventDefault();
      return;
    }
    this.menu?.open === !0 && (this.closeMenu(), e.preventDefault());
  }
  onFocusOut(e) {
    const t = e.relatedTarget;
    if (!(t !== null && this.host.contains(t)))
      for (const r of this.submenus()) r.open && (r.open = !1);
  }
  isCurrent(e) {
    return e.current === !0 || this.pathname !== void 0 && e.href !== void 0 && Ms(e.href, this.pathname);
  }
  navList(e, t) {
    return a("ul", { class: `${t}__list` }, e.map(((r) => {
      const i = this.isCurrent(r);
      return a("li", { class: `${t}__item` }, r.children !== void 0 ? a("details", { class: `${t}__submenu` }, a("summary", { class: `${t}__link ${t}__summary` }, a(f, { name: r.icon, class: "appbar__icon" }), a("span", { class: "appbar__label" }, r.label), a(f, { name: "chevron-down", class: "appbar__chevron" })), a("ul", { class: `${t}__sublist` }, r.children.map(((o) => a("li", null, a("a", { class: `${t}__sublink`, href: o.href }, o.label)))))) : a("a", { class: { [`${t}__link`]: !0, [`${t}__link--current`]: i }, href: r.href, "aria-current": i ? "page" : void 0 }, a(f, { name: r.icon, class: "appbar__icon" }), a("span", { class: "appbar__label" }, r.label)));
    })));
  }
  render() {
    const e = Ls(this.items), t = this.variant === "cta", r = Ia(this.notificationsCount);
    return a(p, { key: "4b7fd8443e418a6473e4185d8bf464ae3ca64161" }, a("div", { key: "a892397f873225fae15b9cbbfcaf34ed977451d6", class: { appbar: !0, "appbar--ready": this.ready, "appbar--cta": t } }, a("div", { key: "79d1def5c4cee2c0b03fc5c187ee43b5ae91eb1f", class: "appbar__inner" }, e.length > 0 && a("details", { key: "90378e70e57b5c4fc06d38b4c0c5b885851d087f", class: "appbar__menu", onToggle: this.onMenuToggle, ref: (i) => this.menu = i }, a("summary", { key: "b45ab66a89f2a676fd9a3ab39ac33346287296ab", class: "appbar__menu-button" }, a(f, { key: "5b8577320b6fe3b5a73642cb839e4e7f921ed46d", name: "menu-solid", class: "appbar__menu-icon" }), a("span", { key: "e4d451d63c55820b23f8ed187f09c4db6e4221f1", class: "appbar__sr-only" }, this.menuLabel)), a("div", { key: "0445e3a16f039b75e8d397627286413138fc8499", class: "appbar__panel" }, a("div", { key: "efb9af2f92ad4b89e8dbad5bb4824f8000eb94e0", class: "appbar__panel-head" }, a("span", { key: "381f3a30a675b18b8e135b90f033b6e14d34d223", class: "appbar__panel-title" }, this.label), a("button", { key: "70dab1e4f3e4c1004b78f1dcb8ef710f6a62d4c1", class: "appbar__close", type: "button", hidden: !this.ready, "aria-label": this.closeLabel, onClick: () => this.closeMenu(), ref: (i) => this.closeButton = i }, a(f, { key: "9c5c616144d496218aeff4b00d775f1741b4aa3c", name: "close", class: "appbar__close-icon" }))), a("nav", { key: "cd9008124c713a5d8382b52c38a2db54faeb8423", "aria-label": this.label }, this.navList(e, "panel")))), a("a", { key: "80bdb24b809bca50bc84df1c0182a1b7ff2418f3", class: "appbar__brand", href: this.homeHref, "aria-label": this.homeLabel ?? (this.brand !== "" ? this.brand : void 0) }, a("slot", { key: "55aa61ebcfe8ad4638e8cc8d52a640073666c0a1", name: "brand" }), this.brand !== "" && a("span", { key: "db8db5b2441c3598ff5117cc6570e84c4fddf69d", class: "appbar__brand-text" }, this.brand)), e.length > 0 && a("nav", { key: "ed6254bab4450d15ef77bfe0b2a35dc9ade47383", class: "appbar__nav", "aria-label": this.label }, this.navList(e, "nav")), !t && this.searchAction !== void 0 && a("div", { key: "5ea36c2a771b13a5f8334b2883e97d8912f71bb3", class: "appbar__search" }, a("ds-search", { key: "b4ba56a1b43779452d2dae1e4725b33fcebd6e92", size: "md", action: this.searchAction, name: this.searchName, label: this.searchLabel, placeholder: this.searchPlaceholder, inputId: this.searchId })), a("div", { key: "3151320175a65225fb0b4a37eb1f9de714757cf3", class: "appbar__end" }, !t && this.notificationsHref !== void 0 && a("a", { key: "30c9154608f1a43712d739ff94fa639090828f8e", class: "appbar__icon-link", href: this.notificationsHref, "aria-label": T1(this.notificationsLabel, this.notificationsCount), title: this.notificationsLabel }, a(f, { key: "e5d32be18c9d42f93b6fe5d0c83e91a3880ecb86", name: "bell", class: "appbar__end-icon" }), r !== void 0 && a("span", { key: "b82f9479a07b115c18fd522bd3cb77a77ab63edc", class: "appbar__count", "aria-hidden": "true" }, r)), !t && this.appsHref !== void 0 && a("a", { key: "d8e0ef36e8aa68ef89e778dbda145757c7132b41", class: "appbar__icon-link", href: this.appsHref, "aria-label": this.appsLabel, title: this.appsLabel }, a(f, { key: "4867ec1558527f54ec34fe29973d4460ef9c600b", name: "grid", class: "appbar__end-icon" })), !t && this.userName !== "" && a("a", { key: "d4ce1df508d3fe7bf8182c821e2a86471ac144e8", class: "appbar__icon-link appbar__user", href: this.userHref, "aria-label": this.userName, title: this.userName }, this.userImage !== void 0 && this.userImage !== "" ? a("img", { class: "appbar__avatar", src: this.userImage, alt: "" }) : a(f, { name: "user-solid", class: "appbar__avatar" })), t && a("div", { key: "d1c90b64b711e09d8f70cddfbc63f3faf5c7ecc6", class: "appbar__actions" }, a("slot", { key: "dac19e77f5051a9ee3db7a7d1e80403f67dafaa2", name: "actions" }))))));
  }
  static get style() {
    return N1();
  }
}, [774, "ds-app-bar", { brand: [1], homeHref: [1, "home-href"], homeLabel: [1, "home-label"], items: [1], label: [1], variant: [513], searchAction: [1, "search-action"], searchName: [1, "search-name"], searchPlaceholder: [1, "search-placeholder"], searchLabel: [1, "search-label"], searchId: [1, "search-id"], notificationsHref: [1, "notifications-href"], notificationsCount: [2, "notifications-count"], notificationsLabel: [1, "notifications-label"], appsHref: [1, "apps-href"], appsLabel: [1, "apps-label"], userName: [1, "user-name"], userImage: [1, "user-image"], userHref: [1, "user-href"], menuLabel: [1, "menu-label"], closeLabel: [1, "close-label"], autoCurrent: [4, "auto-current"], ready: [32], pathname: [32] }, [[2, "toggle", "onToggle"], [0, "keydown", "onKeydown"], [0, "focusout", "onFocusOut"]]]);
function A1() {
  if (typeof customElements > "u")
    return;
  ["ds-app-bar", "ds-search"].forEach(((e) => {
    switch (e) {
      case "ds-app-bar":
        customElements.get(e) || customElements.define(e, I1);
        break;
      case "ds-search":
        customElements.get(e) || va();
        break;
    }
  }));
}
const D1 = A1, j1 = () => ".sc-ds-topbar-h{display:block;font-family:var(--ds-font-family-sans)}.topbar.sc-ds-topbar{font-size:var(--ds-font-size-xs);color:var(--ds-color-text-default);background:var(--ds-color-surface);border-bottom:var(--ds-size-border-width) solid var(--ds-color-border)}.topbar__inner.sc-ds-topbar{display:flex;gap:var(--ds-space-4);align-items:center;justify-content:space-between;max-width:var(--ds-size-container-max);min-height:var(--ds-size-bar-height);padding:0 var(--ds-size-container-padding);margin:0 auto}.topbar__brand.sc-ds-topbar{display:inline-flex;flex-shrink:0;gap:var(--ds-space-1);align-items:center;min-height:var(--ds-size-icon-lg);padding:0 var(--ds-space-2);font-weight:var(--ds-font-weight-bold);color:var(--ds-color-brand-fg);text-decoration:none;background:var(--ds-color-brand-bg);border-radius:var(--ds-radius-1xsm)}.topbar__brand.sc-ds-topbar:empty{display:none}.topbar__brand-image.sc-ds-topbar{display:block;height:var(--ds-size-icon-sm)}.topbar__brand.sc-ds-topbar:focus-visible,.topbar__link.sc-ds-topbar:focus-visible,.topbar__more-button.sc-ds-topbar:focus-visible{outline:var(--ds-size-focus-ring-width) solid var(--ds-color-focus);outline-offset:2px}.topbar__nav.sc-ds-topbar{position:relative;min-width:0}.topbar__list.sc-ds-topbar,.topbar__menu.sc-ds-topbar{display:flex;flex-wrap:wrap;gap:var(--ds-space-1) var(--ds-space-4);padding:0;margin:0;list-style:none}.topbar__link.sc-ds-topbar{display:inline-flex;gap:var(--ds-space-1);align-items:center;min-height:var(--ds-size-bar-height);color:var(--ds-color-link);text-decoration:none;text-transform:uppercase;letter-spacing:var(--ds-font-letter-spacing-caps);border-radius:var(--ds-radius-xsm)}.topbar__link.sc-ds-topbar:hover{color:var(--ds-color-link-hover);text-decoration:underline}.topbar__external.sc-ds-topbar{flex-shrink:0;width:var(--ds-size-icon-sm);height:var(--ds-size-icon-sm)}.topbar__more.sc-ds-topbar{display:none}.topbar__sr-only.sc-ds-topbar{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap;border:0}@media (width < 48rem){.topbar__inner.sc-ds-topbar{padding-inline:var(--ds-space-3)}.topbar__list.sc-ds-topbar{display:none}.topbar__more.sc-ds-topbar{display:block}.topbar__more-button.sc-ds-topbar{display:inline-flex;align-items:center;justify-content:center;width:var(--ds-size-bar-height);height:var(--ds-size-bar-height);color:var(--ds-color-text-default);cursor:pointer;list-style:none;border-radius:var(--ds-radius-xsm)}.topbar__more-button.sc-ds-topbar::-webkit-details-marker{display:none}.topbar__more-icon.sc-ds-topbar{width:var(--ds-size-icon-md);height:var(--ds-size-icon-md)}.topbar__menu.sc-ds-topbar{position:absolute;top:100%;right:0;z-index:20;flex-direction:column;gap:0;min-width:12rem;padding:var(--ds-space-2) 0;background:var(--ds-color-surface);border:var(--ds-size-border-width) solid var(--ds-color-border);border-radius:var(--ds-radius-xsm);box-shadow:var(--ds-shadow-md)}.topbar__menu.sc-ds-topbar .topbar__link.sc-ds-topbar{display:flex;justify-content:space-between;min-height:var(--ds-size-control-sm);padding:0 var(--ds-space-4)}}", F1 = g(class extends m {
  constructor(e) {
    super(), e !== !1 && this.__registerHost();
  }
  get host() {
    return this;
  }
  links = "[]";
  label = "Links institucionais";
  homeHref = "/";
  homeLabel = "Página inicial";
  brandImage;
  menuLabel = "Mais links";
  menu() {
    return this.host.querySelector("details.topbar__more");
  }
  onKeydown(e) {
    if (e.key !== "Escape") return;
    const t = this.menu();
    t === null || !t.open || (t.open = !1, t.querySelector("summary")?.focus(), e.preventDefault());
  }
  onFocusOut(e) {
    const t = e.relatedTarget;
    if (t !== null && this.host.contains(t)) return;
    const r = this.menu();
    r !== null && r.open && (r.open = !1);
  }
  list(e, t) {
    return a("ul", { class: t }, e.map(((r) => a("li", null, a("a", { class: "topbar__link", href: r.href, target: r.external === !0 ? "_blank" : void 0, rel: r.external === !0 ? "noopener noreferrer" : void 0 }, a("span", null, r.label), r.external === !0 && a(f, { name: "external-link", class: "topbar__external" }))))));
  }
  render() {
    const e = ye(this.links);
    return a(p, { key: "8e76e3aedb56c7cdcb24c8e1639bbcd1b8703e41" }, a("div", { key: "f3fe2566dfdeb74b927a5a8523944054ab03cf8f", class: "topbar" }, a("div", { key: "c59d587394e403617dec0ee55fd813e82ce61810", class: "topbar__inner" }, a("a", { key: "b1183aef0fec56c9bf8ce2b3519f2d88da3954da", class: "topbar__brand", href: this.homeHref, "aria-label": this.homeLabel }, this.brandImage !== void 0 && this.brandImage !== "" && a("img", { key: "8ff4c4e50617f764fc913bcd83276ea696de631c", class: "topbar__brand-image", src: this.brandImage, alt: "" }), a("slot", { key: "f4c21c8f7f58b829e971384b3c5d2dce908adba7", name: "brand" })), e.length > 0 && a("nav", { key: "93c4bb61a30f9730d09b7ce6a92c00333f814b4d", class: "topbar__nav", "aria-label": this.label }, this.list(e, "topbar__list"), a("details", { key: "7c62a85e58204e86f003ab60a84b730d47c55624", class: "topbar__more" }, a("summary", { key: "112915296c6363d17bbcf2e4e66cf4f5b3a76951", class: "topbar__more-button" }, a(f, { key: "f41c56821e10227bb6013455e99266fcb42badd2", name: "more-vertical", class: "topbar__more-icon" }), a("span", { key: "2a7adfda526e63757daca9b36f6bd10aa9efd331", class: "topbar__sr-only" }, this.menuLabel)), this.list(e, "topbar__menu"))))));
  }
  static get style() {
    return j1();
  }
}, [774, "ds-topbar", { links: [1], label: [1], homeHref: [1, "home-href"], homeLabel: [1, "home-label"], brandImage: [1, "brand-image"], menuLabel: [1, "menu-label"] }, [[0, "keydown", "onKeydown"], [0, "focusout", "onFocusOut"]]]);
function O1() {
  if (typeof customElements > "u")
    return;
  ["ds-topbar"].forEach(((e) => {
    e === "ds-topbar" && (customElements.get(e) || customElements.define(e, F1));
  }));
}
const Z1 = O1;
function ee(s) {
  return typeof s == "string" && s.trim() !== "" ? s.trim() : void 0;
}
function q1(s) {
  const e = [];
  for (const t of C(s)) {
    const r = ee(t.value);
    r !== void 0 && e.push({ label: ee(t.label) ?? "", value: r });
  }
  return e;
}
function P1(s) {
  const e = B(s);
  if (e === null) return s.trim();
  const t = String(e.day).padStart(2, "0"), r = String(e.month).padStart(2, "0");
  return `${t}/${r}/${e.year}`;
}
function W1(s) {
  const e = [], t = ee(s.ip);
  t !== void 0 && e.push({ label: "IP:", value: t });
  const r = ee(s.version);
  if (r !== void 0) {
    const n = ee(s.system), d = n === void 0 ? s.versionLabel : `${n} ${s.versionLabel}`;
    e.push({ label: d, value: r });
  }
  const i = ee(s.published);
  i !== void 0 && e.push({ label: s.publishedLabel, value: P1(i) });
  const o = ee(s.environment);
  return o !== void 0 && e.push({ label: "", value: o }), [...e, ...q1(s.items)];
}
const B1 = () => '.sc-ds-info-system-h{display:block;font-family:var(--ds-font-family-sans)}.info.sc-ds-info-system{display:flex;flex-wrap:wrap;justify-content:flex-end;padding:var(--ds-space-1) 0;margin:0;font-size:var(--ds-font-size-xs);line-height:var(--ds-font-line-height-normal);color:var(--ds-color-text-muted);list-style:none}[align="start"].sc-ds-info-system-h .info.sc-ds-info-system{justify-content:flex-start}.info__item.sc-ds-info-system{display:inline-flex;align-items:baseline;white-space:nowrap}.info__separator.sc-ds-info-system{padding:0 var(--ds-space-2)}.info__value.sc-ds-info-system{font-family:var(--ds-font-family-mono)}.info__label.sc-ds-info-system{margin-inline-end:var(--ds-space-1)}', R1 = g(class extends m {
  constructor(e) {
    super(), e !== !1 && this.__registerHost();
  }
  ip;
  system;
  version;
  versionLabel = "Versão:";
  published;
  publishedLabel = "Publicado em";
  environment;
  items = "[]";
  separator = "|";
  label = "Informações do sistema";
  align = "end";
  render() {
    const e = W1({ items: this.items, ip: this.ip, system: this.system, version: this.version, published: this.published, environment: this.environment, versionLabel: this.versionLabel, publishedLabel: this.publishedLabel });
    return e.length === 0 ? a(p, null) : a(p, null, a("ul", { class: "info", "aria-label": this.label }, e.map(((t, r) => a("li", { class: "info__item" }, r > 0 && a("span", { class: "info__separator", "aria-hidden": "true" }, this.separator), t.label !== "" && a("span", { class: "info__label" }, t.label, " "), a("span", { class: "info__value" }, t.value))))));
  }
  static get style() {
    return B1();
  }
}, [514, "ds-info-system", { ip: [1], system: [1], version: [1], versionLabel: [1, "version-label"], published: [1], publishedLabel: [1, "published-label"], environment: [1], items: [1], separator: [1], label: [1], align: [513] }]);
function U1() {
  if (typeof customElements > "u")
    return;
  ["ds-info-system"].forEach(((e) => {
    e === "ds-info-system" && (customElements.get(e) || customElements.define(e, R1));
  }));
}
const K1 = U1, Y1 = ["split", "start", "end"], G1 = ["sticky", "fixed", "static"];
function X1(s) {
  const e = Y1.includes(s.align ?? "") ? s.align : "split", t = G1.includes(s.position ?? "") ? s.position : "sticky";
  return ["foot", `foot--${e}`, `foot--${t}`].join(" ");
}
const J1 = () => ".sc-ds-foot-actions-h{display:block;font-family:var(--ds-font-family-sans)}.foot.sc-ds-foot-actions{box-sizing:border-box;display:flex;flex-wrap:wrap;gap:var(--ds-space-3) var(--ds-space-4);align-items:center;justify-content:space-between;width:100%;padding:var(--ds-space-3) var(--ds-size-container-padding);color:var(--ds-color-text-default);background:var(--ds-color-surface);border-top:var(--ds-size-border-width) solid var(--ds-color-border);box-shadow:var(--ds-shadow-md)}.foot--sticky.sc-ds-foot-actions{position:sticky;bottom:0;z-index:10}.foot--fixed.sc-ds-foot-actions{position:fixed;right:0;bottom:0;left:0;z-index:30}.foot--static.sc-ds-foot-actions{position:static}.foot__start.sc-ds-foot-actions,.foot__center.sc-ds-foot-actions,.foot__end.sc-ds-foot-actions{display:flex;flex-wrap:wrap;gap:var(--ds-space-2);align-items:center;min-width:0}.foot__start.sc-ds-foot-actions:empty,.foot__center.sc-ds-foot-actions:empty,.foot__end.sc-ds-foot-actions:empty{display:none}.foot--start.sc-ds-foot-actions{justify-content:flex-start}.foot--end.sc-ds-foot-actions{flex-direction:row-reverse}.foot__autosave.sc-ds-foot-actions{display:inline-flex;gap:var(--ds-space-2);align-items:center;margin:0;font-size:var(--ds-font-size-xs);color:var(--ds-color-text-muted)}.foot__autosave-icon.sc-ds-foot-actions{flex-shrink:0;width:var(--ds-size-icon-sm);height:var(--ds-size-icon-sm)}@media (width < 48rem){.foot.sc-ds-foot-actions{gap:var(--ds-space-2) var(--ds-space-3);padding-inline:var(--ds-space-3)}.sc-ds-foot-actions-s>ds-button{--ds-size-control-md:var(--ds-size-control-sm);--ds-font-size-sm:var(--ds-font-size-xs)}}@media (forced-colors: active){.foot.sc-ds-foot-actions{border-top-color:CanvasText}}", Q1 = g(class extends m {
  constructor(e) {
    super(), e !== !1 && this.__registerHost();
  }
  align = "split";
  position = "sticky";
  autosaveText;
  label = "Ações do formulário";
  render() {
    return a(p, { key: "2c7061a5e85da1188febb3337c157aecb8a81cb6" }, a("div", { key: "365a0705fff578eeccc5c133acc0c8571040c089", class: X1({ align: this.align, position: this.position }), role: "group", "aria-label": this.label }, a("div", { key: "0eafbf971cd35d1c71a3efa2fbf5121d1c7e4f85", class: "foot__start" }, a("slot", { key: "433f2d8fe9b24b68ebfdf55c12b84e33236887d2", name: "start" })), a("div", { key: "cff7ff51e3c4aadc209e605e5176a9da336b9bf0", class: "foot__center" }, this.autosaveText !== void 0 && this.autosaveText !== "" && a("p", { key: "f8000f9343af35a14404d33350915d8abcd93a24", class: "foot__autosave", role: "status" }, a(f, { key: "fa1f0eda8c984a38db54fdebcaf76b1edae6c8ae", name: "cloud", class: "foot__autosave-icon" }), a("span", { key: "aa66c459a789f7a214dd3a6b21b2e0f2d4d4a72e" }, this.autosaveText)), a("slot", { key: "9accd703fd2feb2d6591303a51db375fb0e608a4", name: "center" })), a("div", { key: "8ada484dd37559fb784de7c3be37aedb9437ab07", class: "foot__end" }, a("slot", { key: "d883185a05cc3781e058e23b4d5bcf6696093bcd", name: "end" }))));
  }
  static get style() {
    return J1();
  }
}, [774, "ds-foot-actions", { align: [513], position: [513], autosaveText: [1, "autosave-text"], label: [1] }]);
function eh() {
  if (typeof customElements > "u")
    return;
  ["ds-foot-actions"].forEach(((e) => {
    e === "ds-foot-actions" && (customElements.get(e) || customElements.define(e, Q1));
  }));
}
const sh = eh, th = ["start", "end", "center", "between"], ah = ["sm", "md", "lg"];
function rh(s) {
  const e = th.includes(s.align ?? "") ? s.align : "start", t = ah.includes(s.gap ?? "") ? s.gap : "md", r = ["group", `group--${e}`, `group--gap-${t}`];
  return s.wrap || r.push("group--nowrap"), s.stack && r.push("group--stack"), r.join(" ");
}
const ih = () => ".sc-ds-button-group-h{display:block}.group.sc-ds-button-group{--ds-group-gap:var(--ds-space-3);display:flex;flex-wrap:wrap;gap:var(--ds-group-gap);align-items:center;justify-content:space-between}.group--gap-sm.sc-ds-button-group{--ds-group-gap:var(--ds-space-2)}.group--gap-lg.sc-ds-button-group{--ds-group-gap:var(--ds-space-4)}.group__main.sc-ds-button-group,.group__secondary.sc-ds-button-group{display:flex;flex-wrap:inherit;gap:var(--ds-group-gap);align-items:center;min-width:0}.group__secondary.sc-ds-button-group:empty{display:none}.group--start.sc-ds-button-group{justify-content:space-between}.group--start.sc-ds-button-group:has(.group__secondary:empty){justify-content:flex-start}.group--end.sc-ds-button-group{flex-direction:row-reverse;justify-content:space-between}.group--end.sc-ds-button-group:has(.group__secondary:empty){justify-content:flex-start}.group--center.sc-ds-button-group{justify-content:center}.group--center.sc-ds-button-group .group__main.sc-ds-button-group,.group--center.sc-ds-button-group .group__secondary.sc-ds-button-group{justify-content:center}.group--between.sc-ds-button-group .group__main.sc-ds-button-group{flex:1 1 auto;justify-content:space-between}.group--nowrap.sc-ds-button-group{flex-wrap:nowrap}@media (width < 48rem){.group--stack.sc-ds-button-group,.group--stack.sc-ds-button-group .group__main.sc-ds-button-group,.group--stack.sc-ds-button-group .group__secondary.sc-ds-button-group{flex-direction:column;align-items:stretch}.group--stack.sc-ds-button-group .group__main.sc-ds-button-group,.group--stack.sc-ds-button-group .group__secondary.sc-ds-button-group{width:100%}.group--stack.sc-ds-button-group-s>ds-button,.group--stack .sc-ds-button-group-s>ds-button{display:flex;width:100%}}", oh = g(class extends m {
  constructor(e) {
    super(), e !== !1 && this.__registerHost();
  }
  align = "start";
  gap = "md";
  wrap = !0;
  stack = !1;
  label;
  render() {
    const e = this.label !== void 0 && this.label !== "";
    return a(p, { key: "d32c8bfce009ca6c565f8e9938299d03234c4801" }, a("div", { key: "f3e0e272e3a3e9f45639ef61e272d7f868b3de47", class: rh({ align: this.align, gap: this.gap, wrap: this.wrap, stack: this.stack }), role: e ? "group" : void 0, "aria-label": e ? this.label : void 0 }, a("div", { key: "a072732a533902a2b4791aa5d5f29a20954ebbce", class: "group__main" }, a("slot", { key: "d4f7ca85e36180ba3735bd1e5545c736ccac9b65" })), a("div", { key: "2539d2c3955049f225caa19cf8ed47c6329cddb2", class: "group__secondary" }, a("slot", { key: "8e6258e2541df6331aee892ef7da8c9016cf0803", name: "secondary" }))));
  }
  static get style() {
    return ih();
  }
}, [774, "ds-button-group", { align: [513], gap: [1], wrap: [4], stack: [516], label: [1] }]);
function nh() {
  if (typeof customElements > "u")
    return;
  ["ds-button-group"].forEach(((e) => {
    e === "ds-button-group" && (customElements.get(e) || customElements.define(e, oh));
  }));
}
const dh = nh, ch = ["primary", "success", "warning", "info", "danger", "neutral"], oe = "pt-BR", lh = /^(\d{4})-(\d{2})$/;
function uh(s) {
  if (!s) return null;
  const e = lh.exec(s.trim());
  if (e === null) return null;
  const t = Number(e[1]), r = Number(e[2]);
  return r < 1 || r > 12 ? null : { year: t, month: r };
}
function Vt(s) {
  const e = B(s);
  return e === null ? null : { year: e.year, month: e.month };
}
function fh(s) {
  return `${s.year}-${String(s.month).padStart(2, "0")}`;
}
function St(s, e) {
  const t = s.year * 12 + (s.month - 1) + e;
  return { year: Math.floor(t / 12), month: (t % 12 + 12) % 12 + 1 };
}
function K(s, e, t) {
  return new Date(Date.UTC(s, e - 1, t));
}
function Aa(s) {
  return `${s.getUTCFullYear()}-${String(s.getUTCMonth() + 1).padStart(2, "0")}-${String(s.getUTCDate()).padStart(2, "0")}`;
}
function hh(s) {
  const t = (K(s.year, s.month, 1).getUTCDay() + 6) % 7, r = K(s.year, s.month, 1 - t), i = K(s.year, s.month + 1, 0).getUTCDate(), o = Math.ceil((t + i) / 7), n = [];
  for (let d = 0; d < o; d += 1) {
    const l = [];
    for (let c = 0; c < 7; c += 1) {
      const u = K(r.getUTCFullYear(), r.getUTCMonth() + 1, r.getUTCDate() + d * 7 + c);
      l.push({ iso: Aa(u), day: u.getUTCDate(), inMonth: u.getUTCMonth() + 1 === s.month && u.getUTCFullYear() === s.year, weekday: u.getUTCDay() });
    }
    n.push(l);
  }
  return n;
}
function bh(s) {
  return s.charAt(0).toLocaleUpperCase(oe) + s.slice(1);
}
function ph(s) {
  const e = new Intl.DateTimeFormat(oe, { month: "long", timeZone: "UTC" }).format(K(s.year, s.month, 1));
  return `${bh(e)} ${s.year}`;
}
function mh() {
  const s = new Intl.DateTimeFormat(oe, { weekday: "short", timeZone: "UTC" }), e = new Intl.DateTimeFormat(oe, { weekday: "long", timeZone: "UTC" });
  return Array.from({ length: 7 }, ((t, r) => {
    const i = K(2024, 1, 1 + r);
    return { short: s.format(i).replace(/\./g, "").toLocaleUpperCase(oe), long: e.format(i) };
  }));
}
function Tt(s) {
  const e = B(s);
  return e === null ? s : new Intl.DateTimeFormat(oe, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(K(e.year, e.month, e.day));
}
function Me(s) {
  return typeof s == "string" && s.trim() !== "" ? s.trim() : void 0;
}
function gh(s) {
  const e = [];
  for (const t of C(s)) {
    const r = Me(t.date), i = Me(t.label);
    if (r === void 0 || i === void 0) continue;
    const o = B(r);
    if (o === null) continue;
    const n = Aa(K(o.year, o.month, o.day)), d = Me(t.tone), l = Me(t.href);
    e.push({ date: n, label: i, ...d !== void 0 && ch.includes(d) ? { tone: d } : {}, ...l === void 0 ? {} : { href: l } });
  }
  return e;
}
function vh(s, e) {
  const t = Number.isInteger(e) && e > 0 ? e : 3, r = /* @__PURE__ */ new Map();
  for (const o of s) {
    const n = r.get(o.date) ?? [];
    n.push(o), r.set(o.date, n);
  }
  const i = /* @__PURE__ */ new Map();
  for (const [o, n] of r)
    i.set(o, { visible: n.slice(0, t), hidden: Math.max(0, n.length - t) });
  return i;
}
function _h(s, e, t) {
  const r = e !== void 0 && B(e) !== null ? e : void 0, i = t !== void 0 && B(t) !== null ? t : void 0;
  if (r === void 0 && i === void 0) return "outside";
  if (r !== void 0 && i !== void 0 && r === i) return s === r ? "single" : "outside";
  const o = r !== void 0 && i !== void 0 && r > i ? i : r, n = r !== void 0 && i !== void 0 && r > i ? r : i;
  return s === o ? "start" : s === n ? "end" : o !== void 0 && n !== void 0 && s > o && s < n ? "inside" : "outside";
}
function yh(s, e) {
  return s.replace(/\{date\}/g, encodeURIComponent(e));
}
const kh = () => ".sc-ds-calendar-h{display:block;font-family:var(--ds-font-family-sans)}.cal.sc-ds-calendar{color:var(--ds-color-text-default)}.cal__toolbar.sc-ds-calendar{display:flex;flex-wrap:wrap;gap:var(--ds-space-2) var(--ds-space-4);align-items:center;justify-content:space-between;margin-bottom:var(--ds-space-3)}.cal__title.sc-ds-calendar{margin:0;font-size:var(--ds-font-size-md);font-weight:var(--ds-font-weight-semibold)}.cal__controls.sc-ds-calendar{display:inline-flex;gap:var(--ds-space-1);align-items:center}.cal__nav.sc-ds-calendar{display:inline-flex;align-items:center;justify-content:center;min-height:var(--ds-size-control-sm);padding:0 var(--ds-space-3);font-family:inherit;font-size:var(--ds-font-size-sm);color:var(--ds-color-text-default);text-decoration:none;cursor:pointer;background:transparent;border:var(--ds-size-border-width) solid var(--ds-color-border);border-radius:var(--ds-radius-xsm);transition:background-color var(--ds-motion-duration-fast) var(--ds-motion-easing-standard)}.cal__nav--icon.sc-ds-calendar{width:var(--ds-size-control-sm);padding:0}.cal__nav.sc-ds-calendar:hover{background:var(--ds-color-surface-muted)}.cal__nav.sc-ds-calendar:focus-visible,.cal__event.sc-ds-calendar:focus-visible,.cal__pick.sc-ds-calendar:focus-visible{outline:var(--ds-size-focus-ring-width) solid var(--ds-color-focus);outline-offset:2px}.cal__nav-icon.sc-ds-calendar{width:var(--ds-size-icon-sm);height:var(--ds-size-icon-sm)}.cal__table.sc-ds-calendar{width:100%;table-layout:fixed;border-collapse:collapse}.cal__caption.sc-ds-calendar,.cal__sr-only.sc-ds-calendar{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap;border:0}.cal__weekday.sc-ds-calendar{padding:var(--ds-space-2) var(--ds-space-1);font-size:var(--ds-font-size-xs);font-weight:var(--ds-font-weight-semibold);color:var(--ds-color-text-muted);text-align:center;letter-spacing:var(--ds-font-letter-spacing-caps)}.cal__abbr.sc-ds-calendar{text-decoration:none}.cal--month.sc-ds-calendar .cal__cell.sc-ds-calendar{height:5.5rem;padding:var(--ds-space-1);text-align:right;vertical-align:top;background:var(--ds-color-surface);border:var(--ds-size-border-width) solid var(--ds-color-border)}.cal--month.sc-ds-calendar .cal__cell--outside.sc-ds-calendar{color:var(--ds-color-text-muted);background:var(--ds-color-surface-muted)}.cal__day.sc-ds-calendar{display:inline-flex;align-items:center;justify-content:center;min-width:var(--ds-size-icon-lg);height:var(--ds-size-icon-lg);padding:0 var(--ds-space-1);margin-left:auto;font-size:var(--ds-font-size-xs);border-radius:var(--ds-radius-huge)}.cal__day--today.sc-ds-calendar{font-weight:var(--ds-font-weight-bold);color:var(--ds-color-surface);background:var(--ds-color-text-default)}.cal__events.sc-ds-calendar{display:flex;flex-direction:column;gap:var(--ds-space-1);padding:0;margin:var(--ds-space-1) 0 0;text-align:left;list-style:none}.cal__event.sc-ds-calendar{--ds-cal-event-bg:var(--ds-color-action-bg);--ds-cal-event-fg:var(--ds-color-action-fg);display:block;padding:0 var(--ds-space-1);overflow:hidden;font-size:var(--ds-font-size-xs);line-height:var(--ds-size-icon-sm);color:var(--ds-cal-event-fg);text-decoration:none;text-overflow:ellipsis;white-space:nowrap;background:var(--ds-cal-event-bg);border-radius:var(--ds-radius-1xsm)}a.cal__event.sc-ds-calendar:hover{text-decoration:underline}.cal__event--success.sc-ds-calendar{--ds-cal-event-bg:var(--ds-color-action-positive-bg);--ds-cal-event-fg:var(--ds-color-action-positive-fg)}.cal__event--warning.sc-ds-calendar{--ds-cal-event-bg:var(--ds-color-action-tertiary-bg);--ds-cal-event-fg:var(--ds-color-action-tertiary-fg)}.cal__event--info.sc-ds-calendar{--ds-cal-event-bg:var(--ds-color-status-info-bg);--ds-cal-event-fg:var(--ds-color-status-info-fg)}.cal__event--danger.sc-ds-calendar{--ds-cal-event-bg:var(--ds-color-status-danger-bg);--ds-cal-event-fg:var(--ds-color-status-danger-fg)}.cal__event--neutral.sc-ds-calendar{--ds-cal-event-bg:var(--ds-color-surface-strong);--ds-cal-event-fg:var(--ds-color-text-default)}.cal__more.sc-ds-calendar{font-size:var(--ds-font-size-xs);color:var(--ds-color-text-muted)}.cal--picker.sc-ds-calendar{max-width:22rem}.cal--picker.sc-ds-calendar .cal__cell.sc-ds-calendar{padding:var(--ds-space-1) 0;text-align:center}.cal__pick.sc-ds-calendar{display:inline-flex;align-items:center;justify-content:center;width:var(--ds-size-control-sm);height:var(--ds-size-control-sm);padding:0;font-family:inherit;font-size:var(--ds-font-size-sm);color:var(--ds-color-text-default);text-decoration:none;cursor:pointer;background:transparent;border:var(--ds-size-border-width) solid transparent;border-radius:var(--ds-radius-huge);transition:background-color var(--ds-motion-duration-fast) var(--ds-motion-easing-standard)}.cal__pick.sc-ds-calendar:hover{background:var(--ds-color-surface-muted)}.cal__pick--outside.sc-ds-calendar{color:var(--ds-color-text-muted);cursor:default}.cal__pick--today.sc-ds-calendar{font-weight:var(--ds-font-weight-bold);text-decoration:underline;text-underline-offset:0.2em}.cal__pick--range-inside.sc-ds-calendar{border-color:var(--ds-color-action-outline)}.cal__pick--range-edge.sc-ds-calendar,.cal__pick--selected.sc-ds-calendar{color:var(--ds-color-action-fg);background:var(--ds-color-action-bg);border-color:var(--ds-color-action-bg)}.cal__pick--selected.sc-ds-calendar:hover,.cal__pick--range-edge.sc-ds-calendar:hover{background:var(--ds-color-action-bg-hover)}@media (width < 48rem){.cal--month.sc-ds-calendar .cal__cell.sc-ds-calendar{height:3.5rem;padding:var(--ds-space-1) 0;text-align:center}.cal__day.sc-ds-calendar{margin-left:0}.cal__events.sc-ds-calendar{flex-flow:row wrap;gap:2px;justify-content:center}.cal__event.sc-ds-calendar{width:var(--ds-space-2);height:var(--ds-space-2);padding:0;font-size:0;line-height:0;border-radius:var(--ds-radius-huge)}.cal__more.sc-ds-calendar{font-size:0}}@media (prefers-reduced-motion: reduce){.cal__nav.sc-ds-calendar,.cal__pick.sc-ds-calendar{transition:none}}@media (forced-colors: active){.cal__day--today.sc-ds-calendar,.cal__pick--selected.sc-ds-calendar,.cal__pick--range-edge.sc-ds-calendar{border:var(--ds-size-focus-ring-width) solid CanvasText}.cal__pick--range-inside.sc-ds-calendar{border-color:CanvasText}.cal__event.sc-ds-calendar{border:var(--ds-size-border-width) solid CanvasText}}", xh = g(class extends m {
  constructor(e) {
    super(), e !== !1 && this.__registerHost(), this.dsNavigate = y(this, "dsNavigate"), this.dsSelect = y(this, "dsSelect");
  }
  get host() {
    return this;
  }
  month;
  today;
  events = "[]";
  maxEvents = 3;
  prevHref;
  nextHref;
  todayHref;
  variant = "month";
  value;
  rangeStart;
  rangeEnd;
  dayHrefTemplate;
  label = "Calendário";
  prevLabel = "Mês anterior";
  nextLabel = "Próximo mês";
  todayLabel = "Hoje";
  dsNavigate;
  dsSelect;
  viewMonth;
  focusDate;
  pendingFocus = !1;
  todayIso() {
    if (this.today !== void 0 && B(this.today) !== null) return this.today.trim();
    const e = /* @__PURE__ */ new Date();
    return `${e.getFullYear()}-${String(e.getMonth() + 1).padStart(2, "0")}-${String(e.getDate()).padStart(2, "0")}`;
  }
  currentMonth() {
    return this.viewMonth ?? uh(this.month) ?? Vt(this.todayIso()) ?? { year: 1970, month: 1 };
  }
  navigate(e) {
    this.viewMonth = e, this.dsNavigate.emit({ month: fh(e) });
  }
  select(e) {
    this.value = e, this.dsSelect.emit({ date: e });
  }
  componentDidRender() {
    this.pendingFocus && (this.pendingFocus = !1, this.host.querySelector(`.cal__pick[data-date="${this.focusDate ?? ""}"]`)?.focus());
  }
  onKeydown(e) {
    if (this.variant !== "picker" || this.dayHrefTemplate !== void 0) return;
    const r = e.target?.dataset.date;
    if (r === void 0) return;
    const i = B(r);
    if (i === null) return;
    const o = new Date(Date.UTC(i.year, i.month - 1, i.day));
    let n = 0;
    switch (e.key) {
      case "ArrowLeft":
        n = -1;
        break;
      case "ArrowRight":
        n = 1;
        break;
      case "ArrowUp":
        n = -7;
        break;
      case "ArrowDown":
        n = 7;
        break;
      case "Home":
        n = -((o.getUTCDay() + 6) % 7);
        break;
      case "End":
        n = 6 - (o.getUTCDay() + 6) % 7;
        break;
      default:
        return;
    }
    e.preventDefault(), o.setUTCDate(o.getUTCDate() + n);
    const d = `${o.getUTCFullYear()}-${String(o.getUTCMonth() + 1).padStart(2, "0")}-${String(o.getUTCDate()).padStart(2, "0")}`, l = this.currentMonth();
    (o.getUTCFullYear() !== l.year || o.getUTCMonth() + 1 !== l.month) && this.navigate({ year: o.getUTCFullYear(), month: o.getUTCMonth() + 1 }), this.focusDate = d, this.pendingFocus = !0;
  }
  navControl(e, t, r, i) {
    const o = i === void 0 ? t : a(f, { name: i, class: "cal__nav-icon" }), n = { cal__nav: !0, "cal__nav--icon": i !== void 0 };
    return e !== void 0 && e !== "" ? a("a", { class: n, href: e, "aria-label": i === void 0 ? void 0 : t }, o) : a("button", { class: n, type: "button", "aria-label": i === void 0 ? void 0 : t, onClick: () => this.navigate(r) }, o);
  }
  monthCell(e, t, r) {
    const i = e.iso === t, o = r.get(e.iso);
    return a("td", { class: { cal__cell: !0, "cal__cell--outside": !e.inMonth, "cal__cell--today": i } }, a("span", { class: { cal__day: !0, "cal__day--today": i }, "aria-current": i ? "date" : void 0 }, e.day, a("span", { class: "cal__sr-only" }, ", ", Tt(e.iso))), o !== void 0 && a("ul", { class: "cal__events" }, o.visible.map(((n) => n.href !== void 0 ? a("li", null, a("a", { class: `cal__event cal__event--${n.tone ?? "primary"}`, href: n.href }, n.label)) : a("li", { class: `cal__event cal__event--${n.tone ?? "primary"}` }, n.label))), o.hidden > 0 && a("li", { class: "cal__more" }, "+", o.hidden, a("span", { class: "cal__sr-only" }, " ", o.hidden === 1 ? "evento a mais" : "eventos a mais"))));
  }
  pickerCell(e, t, r) {
    const i = e.iso === t, o = this.value !== void 0 && this.value.trim() === e.iso, n = _h(e.iso, this.rangeStart, this.rangeEnd), d = { cal__pick: !0, "cal__pick--today": i, "cal__pick--selected": o, "cal__pick--range-edge": n === "start" || n === "end" || n === "single", "cal__pick--range-inside": n === "inside" }, l = Tt(e.iso);
    let c;
    return e.inMonth ? this.dayHrefTemplate !== void 0 ? c = a("a", { class: d, href: yh(this.dayHrefTemplate, e.iso), "aria-label": l, "aria-current": o ? "date" : void 0, "data-date": e.iso }, e.day) : c = a("button", { class: d, type: "button", "aria-label": l, "aria-pressed": o ? "true" : "false", tabIndex: e.iso === r ? 0 : -1, "data-date": e.iso, onClick: () => this.select(e.iso) }, e.day) : c = a("span", { class: "cal__pick cal__pick--outside", "aria-hidden": "true" }, e.day), a("td", { class: { cal__cell: !0, "cal__cell--outside": !e.inMonth, "cal__cell--range-inside": e.inMonth && n === "inside" } }, c);
  }
  render() {
    const e = this.currentMonth(), t = this.variant === "picker", r = this.todayIso(), i = hh(e), o = ph(e), n = t ? void 0 : vh(gh(this.events), this.maxEvents), d = i.flat().filter(((u) => u.inMonth)), l = [this.focusDate, this.value?.trim(), r].find(((u) => u !== void 0 && d.some(((h) => h.iso === u)))) ?? d[0]?.iso, c = Vt(r) ?? e;
    return a(p, { key: "894c74a2ff8bb1e9ef221e1b4713c90c37e54740" }, a("div", { key: "8457941655dda5f79a0d543214366f2dfea96fe9", class: { cal: !0, "cal--picker": t, "cal--month": !t } }, a("div", { key: "a4adb854b77a91a3644c63298413b04cebf43566", class: "cal__toolbar" }, a("p", { key: "5921ec4447e89a00ce6b78b11bb9f278ac5c3010", class: "cal__title", "aria-hidden": "true" }, o), a("div", { key: "51e179da6fac47d2be46b4f7e66e106128000c5c", class: "cal__controls" }, this.navControl(this.prevHref, this.prevLabel, St(e, -1), "chevron-left"), !t && this.navControl(this.todayHref, this.todayLabel, c), this.navControl(this.nextHref, this.nextLabel, St(e, 1), "chevron-right"))), a("table", { key: "493934924c7e84d76e0faf1277b655fbfdddaf8e", class: "cal__table", "aria-label": this.label }, a("caption", { key: "b918b301f06dc4e029144eb0cb33d712a9fccea4", class: "cal__caption" }, o), a("thead", { key: "090697b8f89bf4faf12ab38ac4d30eca0520a484" }, a("tr", { key: "3f20f48daf0100cc8176f725c73293228021bd82" }, mh().map(((u) => a("th", { class: "cal__weekday", scope: "col", "aria-label": u.long }, a("abbr", { class: "cal__abbr", title: u.long }, u.short)))))), a("tbody", { key: "2c66e097c82e62027bbba64ff1b4c5a65bd47333" }, i.map(((u) => a("tr", null, u.map(((h) => t ? this.pickerCell(h, r, l) : this.monthCell(h, r, n))))))))));
  }
  static get style() {
    return kh();
  }
}, [514, "ds-calendar", { month: [1], today: [1], events: [1], maxEvents: [2, "max-events"], prevHref: [1, "prev-href"], nextHref: [1, "next-href"], todayHref: [1, "today-href"], variant: [513], value: [1025], rangeStart: [1, "range-start"], rangeEnd: [1, "range-end"], dayHrefTemplate: [1, "day-href-template"], label: [1], prevLabel: [1, "prev-label"], nextLabel: [1, "next-label"], todayLabel: [1, "today-label"], viewMonth: [32], focusDate: [32] }, [[0, "keydown", "onKeydown"]]]);
function wh() {
  if (typeof customElements > "u")
    return;
  ["ds-calendar"].forEach(((e) => {
    e === "ds-calendar" && (customElements.get(e) || customElements.define(e, xh));
  }));
}
const zh = wh;
function ns(s) {
  if (!Number.isFinite(s) || s < 0) return "0:00";
  const e = Math.floor(s), t = Math.floor(e / 3600), r = Math.floor(e % 3600 / 60), i = e % 60, o = `${t > 0 ? String(r).padStart(2, "0") : r}:${String(i).padStart(2, "0")}`;
  return t > 0 ? `${t}:${o}` : o;
}
function Ch(s, e) {
  return !Number.isFinite(s) || !Number.isFinite(e) || e <= 0 ? 0 : Math.min(100, Math.max(0, s / e * 100));
}
const $h = () => ".sc-ds-player-h{display:block;font-family:var(--ds-font-family-sans)}.player.sc-ds-player{display:flex;flex-wrap:wrap;gap:var(--ds-space-2) var(--ds-space-3);align-items:center;min-height:var(--ds-size-control-lg);padding:var(--ds-space-1) var(--ds-space-4);color:var(--ds-color-text-default);background:var(--ds-color-surface-muted);border-radius:var(--ds-radius-huge)}.player__label.sc-ds-player{font-size:var(--ds-font-size-md);font-weight:var(--ds-font-weight-semibold);white-space:nowrap}.player__audio.sc-ds-player{flex:1 1 12rem;min-width:0;height:var(--ds-size-control-md)}.player__audio.sc-ds-player:not([controls]){position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}.player__controls.sc-ds-player{display:flex;flex:1 1 auto;flex-wrap:wrap;gap:var(--ds-space-2);align-items:center;min-width:0}.player__controls[hidden].sc-ds-player{display:none}.player__button.sc-ds-player{display:inline-flex;flex-shrink:0;align-items:center;justify-content:center;width:var(--ds-size-control-sm);height:var(--ds-size-control-sm);padding:0;color:var(--ds-color-text-default);cursor:pointer;background:transparent;border:0;border-radius:var(--ds-radius-huge);transition:background-color var(--ds-motion-duration-fast) var(--ds-motion-easing-standard)}.player__button.sc-ds-player:hover{background:var(--ds-color-surface-strong)}.player__button.sc-ds-player:focus-visible,.player__range.sc-ds-player:focus-visible{outline:var(--ds-size-focus-ring-width) solid var(--ds-color-focus);outline-offset:2px}.player__icon.sc-ds-player{width:var(--ds-size-icon-md);height:var(--ds-size-icon-md)}.player__time.sc-ds-player{font-size:var(--ds-font-size-sm);font-variant-numeric:tabular-nums;white-space:nowrap}.player__range.sc-ds-player{height:var(--ds-size-control-sm);margin:0;cursor:pointer;background:transparent;accent-color:var(--ds-color-action-bg);appearance:none}.player__seek.sc-ds-player{flex:1 1 8rem;min-width:4rem}.player__volume.sc-ds-player{flex:0 1 5rem;min-width:3rem}.player__range.sc-ds-player::-webkit-slider-runnable-track{height:4px;background:linear-gradient(     to right,     var(--ds-color-action-bg) var(--ds-player-progress, 0%),     var(--ds-color-border-strong) var(--ds-player-progress, 0%)   );border-radius:var(--ds-radius-huge)}.player__range.sc-ds-player::-webkit-slider-thumb{width:var(--ds-space-3);height:var(--ds-space-3);margin-top:-4px;background:var(--ds-color-action-bg);border:0;border-radius:var(--ds-radius-huge);-webkit-appearance:none;appearance:none}.player__range.sc-ds-player::-moz-range-track{height:4px;background:var(--ds-color-border-strong);border-radius:var(--ds-radius-huge)}.player__range.sc-ds-player::-moz-range-progress{height:4px;background:var(--ds-color-action-bg);border-radius:var(--ds-radius-huge)}.player__range.sc-ds-player::-moz-range-thumb{width:var(--ds-space-3);height:var(--ds-space-3);background:var(--ds-color-action-bg);border:0;border-radius:var(--ds-radius-huge)}.player__menu.sc-ds-player{display:flex;align-items:center;margin-left:auto}.player__menu.sc-ds-player:empty{display:none}.player__sr-only.sc-ds-player{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap;border:0}@media (width < 48rem){.player.sc-ds-player{border-radius:var(--ds-radius-lg)}.player__volume.sc-ds-player{display:none}}@media (prefers-reduced-motion: reduce){.player__button.sc-ds-player{transition:none}}@media (forced-colors: active){.player__range.sc-ds-player{appearance:auto}}", Lh = g(class extends m {
  constructor(e) {
    super(), e !== !1 && this.__registerHost(), this.dsPlay = y(this, "dsPlay"), this.dsPause = y(this, "dsPause"), this.dsEnded = y(this, "dsEnded");
  }
  get host() {
    return this;
  }
  src = "";
  label = "Ouvir texto";
  preload = "metadata";
  playLabel = "Reproduzir";
  pauseLabel = "Pausar";
  seekLabel = "Posição";
  volumeLabel = "Volume";
  muteLabel = "Silenciar";
  unmuteLabel = "Ativar som";
  dsPlay;
  dsPause;
  dsEnded;
  hydrated = !1;
  playing = !1;
  current = 0;
  duration = 0;
  volume = 1;
  muted = !1;
  audio;
  componentDidLoad() {
    this.hydrated = !0, this.syncFromAudio();
  }
  async play() {
    await this.audio?.play();
  }
  async pause() {
    this.audio?.pause();
  }
  syncFromAudio() {
    const e = this.audio;
    e !== void 0 && (this.playing = !e.paused, this.current = e.currentTime, this.duration = Number.isFinite(e.duration) ? e.duration : 0, this.volume = e.volume, this.muted = e.muted);
  }
  onPlay = () => {
    this.playing = !0, this.dsPlay.emit();
  };
  onPause = () => {
    this.playing = !1, this.dsPause.emit();
  };
  onEnded = () => {
    this.playing = !1, this.dsEnded.emit();
  };
  onTime = () => {
    this.audio !== void 0 && (this.current = this.audio.currentTime);
  };
  onDuration = () => {
    this.audio !== void 0 && Number.isFinite(this.audio.duration) && (this.duration = this.audio.duration);
  };
  onVolume = () => {
    this.audio !== void 0 && (this.volume = this.audio.volume, this.muted = this.audio.muted);
  };
  toggle = () => {
    const e = this.audio;
    e !== void 0 && (e.paused ? e.play().catch((() => {
    })) : e.pause());
  };
  seek = (e) => {
    const t = this.audio;
    t !== void 0 && (t.currentTime = Number(e.target.value));
  };
  setVolume = (e) => {
    const t = this.audio;
    t !== void 0 && (t.volume = Number(e.target.value), t.volume > 0 && t.muted && (t.muted = !1));
  };
  toggleMute = () => {
    const e = this.audio;
    e !== void 0 && (e.muted = !e.muted);
  };
  render() {
    const e = Ch(this.current, this.duration), t = this.muted || this.volume === 0;
    return a(p, { key: "d7ab0cd5cd2858c64f799b69080794494dd49e36" }, a("div", { key: "ca48286168349bc12add23761ad0ca06d107b6be", class: "player", role: "group", "aria-label": this.label }, a("span", { key: "7eb04652798f047f11f725538274103573eb90ad", class: "player__label" }, this.label), a("audio", { key: "53b30e6642741b1a962ea6b2610e5b848283af81", class: "player__audio", src: this.src, preload: this.preload, controls: !this.hydrated, onPlay: this.onPlay, onPause: this.onPause, onEnded: this.onEnded, onTimeUpdate: this.onTime, onLoadedMetaData: this.onDuration, onDurationChange: this.onDuration, onVolumeChange: this.onVolume, ref: (r) => this.audio = r }), a("div", { key: "cac7d0cccab19a7cae8aa531c116ea5011da7f1e", class: "player__controls", hidden: !this.hydrated }, a("button", { key: "fa790e5fe20e573d533326dd0cc44d68859f7466", class: "player__button player__play", type: "button", "aria-label": this.playing ? this.pauseLabel : this.playLabel, onClick: this.toggle }, a(f, { key: "cb152588029f492d427cfe737055711a1dd1afa8", name: this.playing ? "pause-solid" : "play-solid", class: "player__icon" })), a("span", { key: "1173c7ff242f6dfc43b14082db8467dedbf41f02", class: "player__time" }, a("span", { key: "847cfbe1d204b94aef4918a4d4b4ffb9cdbab5a6" }, ns(this.current)), a("span", { key: "ff3e45a53cc8d039896a7d1a1fea28e6aa6683a5", "aria-hidden": "true" }, " / "), a("span", { key: "c9025f8ea77593a1cb6ad423f9d0a94c760b6cee", class: "player__sr-only" }, "de "), a("span", { key: "76917b7feb3be1a5b62639ddb3ee910dd4e0adba" }, ns(this.duration))), a("input", { key: "5df350a3a4a07e101d1e487ef3c3567e5ad2a66b", class: "player__range player__seek", type: "range", min: "0", max: String(this.duration > 0 ? this.duration : 0), step: "any", value: String(this.current), "aria-label": this.seekLabel, "aria-valuetext": ns(this.current), style: { "--ds-player-progress": `${e}%` }, onInput: this.seek }), a("button", { key: "2c3efc404e91a6a9ca287c592c4f284fe7217ef7", class: "player__button player__mute", type: "button", "aria-label": t ? this.unmuteLabel : this.muteLabel, "aria-pressed": this.muted ? "true" : "false", onClick: this.toggleMute }, a(f, { key: "0c5eb3d73512a6117a3d554de4a315ac8513349d", name: t ? "volume-x" : "volume-solid", class: "player__icon" })), a("input", { key: "d341669756c401c36aa32e2976d46b5b3caeb882", class: "player__range player__volume", type: "range", min: "0", max: "1", step: "0.05", value: String(this.muted ? 0 : this.volume), "aria-label": this.volumeLabel, "aria-valuetext": `${Math.round((this.muted ? 0 : this.volume) * 100)}%`, style: { "--ds-player-progress": `${(this.muted ? 0 : this.volume) * 100}%` }, onInput: this.setVolume }), a("div", { key: "f45afdca8e0149a07072f77ba0db8a9b18d1d05c", class: "player__menu" }, a("slot", { key: "026bb186798bc0eb1369140b1c6474238685d3ae", name: "menu" })))));
  }
  static get style() {
    return $h();
  }
}, [774, "ds-player", { src: [1], label: [1], preload: [1], playLabel: [1, "play-label"], pauseLabel: [1, "pause-label"], seekLabel: [1, "seek-label"], volumeLabel: [1, "volume-label"], muteLabel: [1, "mute-label"], unmuteLabel: [1, "unmute-label"], hydrated: [32], playing: [32], current: [32], duration: [32], volume: [32], muted: [32], play: [64], pause: [64] }]);
function Mh() {
  if (typeof customElements > "u")
    return;
  ["ds-player"].forEach(((e) => {
    e === "ds-player" && (customElements.get(e) || customElements.define(e, Lh));
  }));
}
const Hh = Mh, Eh = () => ".sc-ds-sheet-h{display:contents;font-family:var(--ds-font-family-sans)}.sheet.sc-ds-sheet{box-sizing:border-box;width:min(28rem, 100vw - var(--ds-space-6));max-width:100%;height:100%;max-height:100%;padding:0;margin:0 0 0 auto;color:var(--ds-color-text-default);background:var(--ds-color-surface);border:0;box-shadow:var(--ds-shadow-md)}.sheet.sc-ds-sheet::backdrop{background:var(--ds-color-text-default);opacity:var(--ds-opacity-50)}.sheet__panel.sc-ds-sheet{display:grid;grid-template-rows:auto minmax(0, 1fr) auto;height:100%}.sheet__header.sc-ds-sheet{display:flex;gap:var(--ds-space-3);align-items:center;justify-content:space-between;padding:var(--ds-space-4);border-bottom:var(--ds-size-border-width) solid var(--ds-color-border)}.sheet__heading.sc-ds-sheet{display:flex;gap:var(--ds-space-3);align-items:center;margin:0;font-size:var(--ds-font-size-lg);font-weight:var(--ds-font-weight-regular);line-height:var(--ds-font-line-height-tight)}.sheet__heading-icon.sc-ds-sheet{flex-shrink:0;width:var(--ds-size-icon-md);height:var(--ds-size-icon-md)}.sheet__close.sc-ds-sheet{display:inline-grid;flex-shrink:0;place-items:center;width:var(--ds-size-control-md);height:var(--ds-size-control-md);padding:0;margin:calc(-1 * var(--ds-space-2));color:var(--ds-color-text-default);cursor:pointer;background:transparent;border:0;border-radius:var(--ds-radius-xsm)}.sheet__close.sc-ds-sheet:hover{background:var(--ds-color-surface-muted)}.sheet__close.sc-ds-sheet:focus-visible{outline:var(--ds-size-focus-ring-width) solid var(--ds-color-focus);outline-offset:2px}.sheet__close-icon.sc-ds-sheet{width:var(--ds-size-icon-md);height:var(--ds-size-icon-md)}.sheet__body.sc-ds-sheet{display:grid;grid-template-columns:minmax(0, 1fr);gap:var(--ds-space-4);align-content:start;padding:var(--ds-space-4);overflow-y:auto}.sheet__actions.sc-ds-sheet{display:flex;gap:var(--ds-space-3);align-items:center;justify-content:space-between;padding:var(--ds-space-4);border-top:var(--ds-size-border-width) solid var(--ds-color-border)}.sheet__actions.sc-ds-sheet:empty{display:none}";
let Vh = 0;
const Sh = g(class extends m {
  constructor(e) {
    super(), e !== !1 && this.__registerHost(), this.dsClose = y(this, "dsClose");
  }
  get host() {
    return this;
  }
  open = !1;
  heading = "";
  headingIcon;
  headingLevel = "2";
  closeLabel = "Fechar";
  dsClose;
  dialog;
  headingId = `ds-sheet-${++Vh}-heading`;
  async show() {
    this.open = !0;
  }
  async close() {
    this.open = !1;
  }
  syncDialog(e) {
    const t = this.dialog;
    t !== void 0 && (e && !t.open && t.showModal(), !e && t.open && t.close());
  }
  componentDidLoad() {
    this.syncDialog(this.open);
  }
  onNativeClose = () => {
    this.open = !1, this.dsClose.emit();
  };
  onCloseClick = () => {
    this.dialog?.close();
  };
  render() {
    const e = this.headingLevel === "3" ? "h3" : "h2";
    return a(p, { key: "0111894a6ff82d92be0d82073734353786bfc3e5" }, a("dialog", { key: "b3cfd343da44dd60e89e99a277b93a04df1a4f06", class: "sheet", "aria-labelledby": this.headingId, onClose: this.onNativeClose, ref: (t) => this.dialog = t }, a("div", { key: "49b9af310ce962837e5adae7fd85b95a3e86ab35", class: "sheet__panel" }, a("header", { key: "3063634829719a58d75e575ddd30cefb74932836", class: "sheet__header" }, a(e, { key: "80a096adf32bea2e50694993f54f6b3d94d4189d", class: "sheet__heading", id: this.headingId }, this.headingIcon !== void 0 && a(f, { key: "a84adbc9eb55b168e937cdac4513e592be4087f3", name: this.headingIcon, class: "sheet__heading-icon" }), this.heading), a("button", { key: "0478d2aff6789d7b7395650e2c388df352d29bc6", class: "sheet__close", type: "button", "aria-label": this.closeLabel, onClick: this.onCloseClick }, a(f, { key: "273c62b4de4acfa4afcee8c72ba348ace1f9c45f", name: "close", class: "sheet__close-icon" }))), a("div", { key: "a44476c31d6e5be44754a248107501026481497d", class: "sheet__body" }, a("slot", { key: "11594d34bedb46076665526e3056f0dad51468ea" })), a("footer", { key: "aca533cccffd9af4c87519829e03e7e419c47db2", class: "sheet__actions" }, a("slot", { key: "1212db14044261778d41efa45c5082b4c8071af6", name: "actions" })))));
  }
  static get watchers() {
    return { open: [{ syncDialog: 0 }] };
  }
  static get style() {
    return Eh();
  }
}, [774, "ds-sheet", { open: [1540], heading: [1], headingIcon: [1, "heading-icon"], headingLevel: [1, "heading-level"], closeLabel: [1, "close-label"], show: [64], close: [64] }, void 0, { open: [{ syncDialog: 0 }] }]);
function Th() {
  if (typeof customElements > "u")
    return;
  ["ds-sheet"].forEach(((e) => {
    e === "ds-sheet" && (customElements.get(e) || customElements.define(e, Sh));
  }));
}
const Nh = Th;
function fe(s) {
  return typeof s == "string" && s.trim() !== "" ? s.trim() : void 0;
}
function Ih(s) {
  const e = [];
  for (const t of C(s)) {
    const r = fe(t.label), i = fe(t.href);
    if (r === void 0) continue;
    const o = fe(t.icon);
    e.push({ label: r, ...i === void 0 ? {} : { href: i }, ...o === void 0 ? {} : { icon: o }, ...t.current === !0 ? { current: !0 } : {} });
  }
  return e;
}
function Nt(s, e) {
  const t = fe(e);
  if (t === void 0) return;
  const r = fe(s);
  return r === void 0 ? { label: t } : { label: t, href: r };
}
const Ah = () => ".sc-ds-account-panel-h{display:block;font-family:var(--ds-font-family-sans)}.account-panel.sc-ds-account-panel{box-sizing:border-box;display:flex;flex-direction:column;gap:var(--ds-space-4);height:100%;min-height:var(--ds-account-panel-min-height, 68.5rem);padding:var(--ds-space-7) var(--ds-space-4) var(--ds-space-6);color:var(--ds-color-brand-fg);background:var(--ds-color-brand-bg);border-radius:var(--ds-radius-sm)}.account-panel__profile.sc-ds-account-panel{display:flex;flex-direction:column;gap:var(--ds-space-3);align-items:center;text-align:center}.account-panel__identity.sc-ds-account-panel{display:flex;flex-direction:column;gap:var(--ds-space-2);align-items:center;min-width:0}.account-panel__photo.sc-ds-account-panel{--ds-account-panel-photo:calc(var(--ds-space-8) + var(--ds-space-6));box-sizing:border-box;flex-shrink:0;width:var(--ds-account-panel-photo);height:var(--ds-account-panel-photo);object-fit:cover;border:calc(1.5 * var(--ds-size-border-width)) solid var(--ds-color-brand-accent);border-radius:var(--ds-radius-huge)}.account-panel__initials.sc-ds-account-panel{display:inline-flex;align-items:center;justify-content:center;font-size:var(--ds-font-size-2xl);font-weight:var(--ds-font-weight-bold);line-height:1;color:var(--ds-color-text-default);letter-spacing:var(--ds-font-letter-spacing-caps);user-select:none;background:var(--ds-color-surface-strong)}.account-panel__name.sc-ds-account-panel{margin:0;font-size:var(--ds-font-size-xl);font-weight:var(--ds-font-weight-bold);line-height:var(--ds-font-line-height-tight);overflow-wrap:anywhere}.account-panel__profile-link.sc-ds-account-panel{--ds-account-panel-profile-border:calc(2 * var(--ds-size-border-width));box-sizing:border-box;display:inline-flex;align-items:center;padding:calc(var(--ds-space-2) + var(--ds-space-1) / 2 - var(--ds-account-panel-profile-border))     calc(var(--ds-space-3) - var(--ds-account-panel-profile-border));font-size:var(--ds-font-size-sm);font-weight:var(--ds-font-weight-semibold);line-height:1;color:inherit;text-decoration:none;border:var(--ds-account-panel-profile-border) solid currentcolor;border-radius:var(--ds-radius-xsm);transition:background-color var(--ds-motion-duration-fast) var(--ds-motion-easing-standard)}a.account-panel__profile-link.sc-ds-account-panel:hover{background:var(--ds-color-brand-bg-strong)}.account-panel__divider.sc-ds-account-panel{width:100%;height:var(--ds-size-border-width);margin:0;background:var(--ds-color-brand-fg);border:0;opacity:0.15}.account-panel__nav.sc-ds-account-panel{display:flex;flex-direction:column;gap:var(--ds-space-5)}.account-panel__heading.sc-ds-account-panel{margin:0;font-size:var(--ds-font-size-lg);font-weight:var(--ds-font-weight-bold);line-height:var(--ds-font-line-height-tight)}.account-panel__list.sc-ds-account-panel{display:flex;flex-direction:column;gap:var(--ds-space-5);padding:0;margin:0;list-style:none}.account-panel__link.sc-ds-account-panel{box-sizing:border-box;display:flex;gap:var(--ds-space-2);align-items:center;min-height:var(--ds-size-control-md);padding:var(--ds-space-2) var(--ds-space-4);font-size:var(--ds-font-size-md);font-weight:var(--ds-font-weight-regular);color:var(--ds-color-text-default);text-decoration:none;background:var(--ds-color-surface-muted);border-radius:var(--ds-radius-sm);transition:background-color var(--ds-motion-duration-fast) var(--ds-motion-easing-standard)}a.account-panel__link.sc-ds-account-panel:hover{background:var(--ds-color-surface-strong)}.account-panel__link--current.sc-ds-account-panel{font-weight:var(--ds-font-weight-bold);color:var(--ds-color-link)}.account-panel__icon.sc-ds-account-panel{flex-shrink:0;width:var(--ds-size-icon-sm);height:var(--ds-size-icon-sm);color:var(--ds-color-link)}.account-panel__label.sc-ds-account-panel{flex:1 1 auto;min-width:0}.account-panel__link.sc-ds-account-panel:focus-visible,.account-panel__profile-link.sc-ds-account-panel:focus-visible,.account-panel__summary.sc-ds-account-panel:focus-visible{outline:var(--ds-size-focus-ring-width) solid var(--ds-color-focus);outline-offset:var(--ds-size-focus-ring-width)}.account-panel__toggle.sc-ds-account-panel{display:none}.account-panel__sr-only.sc-ds-account-panel{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap;border:0}@media (width < 48rem){.account-panel.sc-ds-account-panel{gap:0;height:auto;min-height:0;padding:var(--ds-space-5) var(--ds-space-4) 0;border-radius:var(--ds-radius-md)}.account-panel--attached.sc-ds-account-panel{border-top:var(--ds-size-border-width) solid var(--ds-color-brand-bg-strong);border-top-left-radius:0;border-top-right-radius:0}.account-panel__profile.sc-ds-account-panel{flex-direction:row;gap:var(--ds-space-6);align-items:stretch;margin-bottom:var(--ds-space-5);text-align:start}.account-panel__identity.sc-ds-account-panel{justify-content:space-between;align-items:flex-start}.account-panel__name.sc-ds-account-panel{font-size:var(--ds-font-size-lg)}.account-panel__nav--wide.sc-ds-account-panel{display:none}.account-panel__toggle.sc-ds-account-panel{--ds-account-panel-toggle:var(--ds-space-8);position:relative;display:block;padding-bottom:var(--ds-account-panel-toggle)}.account-panel__toggle[open].sc-ds-account-panel>.account-panel__nav.sc-ds-account-panel{padding-top:var(--ds-space-5)}.account-panel__summary.sc-ds-account-panel{position:absolute;inset:auto 0 0;display:flex;align-items:center;justify-content:center;height:var(--ds-account-panel-toggle);cursor:pointer;list-style:none;border-radius:var(--ds-radius-xsm)}.account-panel__summary.sc-ds-account-panel::-webkit-details-marker{display:none}.account-panel__chevron.sc-ds-account-panel{width:calc(var(--ds-space-7) + var(--ds-space-2));height:calc(var(--ds-space-7) + var(--ds-space-2));stroke-linecap:butt;stroke-linejoin:miter;stroke-width:1.5;transition:transform var(--ds-motion-duration-fast) var(--ds-motion-easing-standard)}.account-panel__toggle[open].sc-ds-account-panel .account-panel__chevron.sc-ds-account-panel{transform:rotate(180deg)}}@media (prefers-reduced-motion: reduce){.account-panel__link.sc-ds-account-panel,.account-panel__profile-link.sc-ds-account-panel,.account-panel__chevron.sc-ds-account-panel{transition:none}}@media (forced-colors: active){.account-panel.sc-ds-account-panel,.account-panel__link.sc-ds-account-panel{border:var(--ds-size-border-width) solid CanvasText}.account-panel__link--current.sc-ds-account-panel{border-width:calc(3 * var(--ds-size-border-width))}}", Dh = g(class extends m {
  constructor(e) {
    super(), e !== !1 && this.__registerHost();
  }
  name;
  src;
  profileHref;
  profileLabel;
  backHref;
  backLabel;
  itemsHeading;
  items = "[]";
  label = "Menu da conta";
  attached = !1;
  avatar() {
    return this.src !== void 0 && this.src.trim() !== "" ? a("img", { class: "account-panel__photo", src: this.src, alt: "" }) : a("span", { class: "account-panel__photo account-panel__initials", "aria-hidden": "true" }, Ds(this.name));
  }
  profile() {
    const e = this.name?.trim() ?? "", t = Nt(this.profileHref, this.profileLabel);
    return a("div", { class: "account-panel__profile" }, this.avatar(), a("div", { class: "account-panel__identity" }, e !== "" && a("p", { class: "account-panel__name" }, e), t !== void 0 && ds("account-panel__profile-link", t.href, t.label)));
  }
  back(e) {
    return ds("account-panel__link", e.href, [a(f, { name: "subdirectory-arrow-left-solid", class: "account-panel__icon" }), a("span", { class: "account-panel__label" }, e.label)]);
  }
  item(e) {
    const t = e.current === !0;
    return a("li", null, ds(t ? "account-panel__link account-panel__link--current" : "account-panel__link", e.href, [a(f, { name: e.icon, class: "account-panel__icon" }), a("span", { class: "account-panel__label" }, e.label)], t));
  }
  nav(e) {
    const t = Nt(this.backHref, this.backLabel), r = Ih(this.items), i = this.itemsHeading?.trim() ?? "";
    return a("nav", { class: `account-panel__nav account-panel__nav--${e}`, "aria-label": this.label }, t !== void 0 && this.back(t), i !== "" && a("p", { class: "account-panel__heading", "aria-hidden": "true" }, i), r.length > 0 && a("ul", { class: "account-panel__list", "aria-label": i !== "" ? i : void 0 }, r.map(((o) => this.item(o)))));
  }
  render() {
    return a(p, { key: "f0d3efa985f9dd7651a0c6c5844220dc6073b951" }, a("div", { key: "4d8eb12dc7486ad31cca686a837e231d3f88da4d", class: { "account-panel": !0, "account-panel--attached": this.attached } }, this.profile(), a("hr", { key: "465a5ad56692b1065851cc64e7909b23cd2c1ba0", class: "account-panel__divider" }), this.nav("wide"), a("details", { key: "4489c5d92d73f5dedf32335728ecf14a9d65129d", class: "account-panel__toggle" }, a("summary", { key: "f8b163c16751dfce06a3b9dcdf3db4e0264f395d", class: "account-panel__summary" }, a("span", { key: "46ea6a74c1e7c7006fe6e0fad59ae40a1a6c1b8a", class: "account-panel__sr-only" }, this.label), a(f, { key: "06e9a29d99cd127ef7967cef67aff088b7dcca8d", name: "chevron-down", class: "account-panel__chevron" })), this.nav("compact"))));
  }
  static get style() {
    return Ah();
  }
}, [514, "ds-account-panel", { name: [1], src: [1], profileHref: [1, "profile-href"], profileLabel: [1, "profile-label"], backHref: [1, "back-href"], backLabel: [1, "back-label"], itemsHeading: [1, "items-heading"], items: [1], label: [1], attached: [516] }]);
function ds(s, e, t, r = !1) {
  const i = r ? "page" : void 0;
  return e === void 0 ? a("span", { class: s, "aria-current": i }, t) : a("a", { class: s, href: e, "aria-current": i }, t);
}
function jh() {
  if (typeof customElements > "u")
    return;
  ["ds-account-panel"].forEach(((e) => {
    e === "ds-account-panel" && (customElements.get(e) || customElements.define(e, Dh));
  }));
}
const Fh = jh, _p = [
  "ds-button",
  "ds-news-card",
  "ds-accordion",
  "ds-accordion-item",
  "ds-badge",
  "ds-card",
  "ds-breadcrumb",
  "ds-icon",
  "ds-accessibility-bar",
  "ds-header",
  "ds-navbar",
  "ds-search",
  "ds-section-heading",
  "ds-link-card",
  "ds-tile",
  "ds-carousel",
  "ds-stat",
  "ds-shortcut-card",
  "ds-footer",
  "ds-page-header",
  "ds-rating",
  "ds-steps",
  "ds-feedback",
  "ds-entry-list",
  "ds-link",
  "ds-menu",
  "ds-service-card",
  "ds-checkbox",
  "ds-switch",
  "ds-select",
  "ds-multi-select",
  "ds-combobox",
  "ds-filter-group",
  "ds-pagination",
  // ds-input
  "ds-input",
  // ds-textarea
  "ds-textarea",
  // ds-range
  "ds-range",
  // /ds-range
  // ds-number-input
  "ds-number-input",
  // /ds-number-input
  // ds-code-input
  "ds-code-input",
  // /ds-code-input
  // ds-file-drop
  "ds-file-drop",
  // /ds-file-drop
  // nav-content: navegação e conteúdo do kit
  "ds-divider",
  "ds-kbd",
  "ds-quote",
  "ds-image",
  "ds-list",
  "ds-stepper",
  "ds-summary",
  "ds-tab",
  "ds-tabs",
  // /nav-content
  // ds-status, ds-tag, ds-avatar, ds-table, ds-kpi, ds-chart
  "ds-status",
  "ds-tag",
  "ds-avatar",
  "ds-table",
  "ds-kpi",
  "ds-chart",
  // /ds-status, ds-tag, ds-avatar, ds-table, ds-kpi, ds-chart
  // cards do kit
  "ds-file-card",
  "ds-block-card",
  "ds-summary-card",
  "ds-contact-list",
  "ds-link-item",
  "ds-media-card",
  "ds-social-card",
  // /cards do kit
  // ds-alert
  "ds-alert",
  // /ds-alert
  // ds-toast
  "ds-toast",
  "ds-toaster",
  // /ds-toast
  // ds-tooltip
  "ds-tooltip",
  // /ds-tooltip
  // ds-empty-state
  "ds-empty-state",
  // /ds-empty-state
  // ds-cookie-banner
  "ds-cookie-banner",
  // /ds-cookie-banner
  // ds-announcement-bar
  "ds-announcement-bar",
  // /ds-announcement-bar
  // ds-segment-button
  "ds-segment-button",
  // ds-toggle
  "ds-toggle",
  // ds-split-button
  "ds-split-button",
  // ds-context-menu
  "ds-context-menu",
  // ds-drawer
  "ds-drawer",
  // ds-app-grid
  "ds-app-grid",
  // ds-app-bar
  "ds-app-bar",
  // ds-topbar
  "ds-topbar",
  // ds-info-system
  "ds-info-system",
  // ds-foot-actions
  "ds-foot-actions",
  // ds-button-group
  "ds-button-group",
  // ds-calendar
  "ds-calendar",
  // ds-player
  "ds-player",
  // ds-sheet
  "ds-sheet",
  // ds-account-panel
  "ds-account-panel"
];
function Oh() {
  Si(), cn(), bi(), vi(), ki(), Ai(), $i(), Ho(), ci(), Co(), Qo(), Qn(), ad(), Do(), Nd(), Wi(), yd(), md(), ko(), hn(), Wn(), Gn(), zd(), ho(), co(), To(), qo(), fd(), Yi(), Md(), nd(), Yo(), ao(), go(), kn(), Nn(), On(), Od(), Yd(), tc(), fc(), mc(), kc(), Cc(), Nc(), qc(), Jc(), rl(), ll(), bl(), vl(), wl(), Il(), Yl(), tu(), _u(), $u(), Eu(), Nu(), Zu(), Bu(), Ju(), tf(), cf(), pf(), _f(), Df(), Zf(), Bf(), Yf(), s1(), n1(), b1(), _1(), $1(), S1(), D1(), Z1(), K1(), sh(), dh(), zh(), Hh(), Nh(), Fh();
}
Oh();
export {
  _p as DS_ELEMENTS,
  Oh as defineDsElements
};
//# sourceMappingURL=ds-wc.js.map
