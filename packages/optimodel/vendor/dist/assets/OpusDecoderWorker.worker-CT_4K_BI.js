var e = Object.create, r = Object.defineProperty, A = Object.getOwnPropertyDescriptor, i = Object.getOwnPropertyNames, f = Object.getPrototypeOf, t = Object.prototype.hasOwnProperty, n = (e, r) => () => (r || (e((r = { exports: {} }).exports, r), e = null), r.exports), a = (n, a, o) => (o = null != n ? e(f(n)) : {}, ((e, f, n, a) => {
	if (f && "object" == typeof f || "function" == typeof f) for (var o, s = i(f), c = 0, u = s.length; c < u; c++) o = s[c], t.call(e, o) || o === n || r(e, o, {
		get: ((e) => f[e]).bind(null, o),
		enumerable: !(a = A(f, o)) || a.enumerable
	});
	return e;
})(!a && n && n.__esModule ? o : r(o, "default", {
	value: n,
	enumerable: !0
}), n)), o = /* @__PURE__ */ n((e, r) => {
	r.exports = {};
}), s = /* @__PURE__ */ n((e, r) => {
	var A, i = (A = "undefined" != typeof document && document.currentScript ? document.currentScript.src : void 0, "undefined" != typeof __filename && (A = A || __filename), function(e = {}) {
		var r, i, f;
		r || (r = void 0 !== e ? e : {}), r.ready = new Promise(function(e, r) {
			i = e, f = r;
		});
		var t, n, a = Object.assign({}, r), s = "object" == typeof window, c = "function" == typeof importScripts, u = "";
		if ("object" == typeof process && "object" == typeof process.versions && "string" == typeof process.versions.node) {
			var b = o(), l = o();
			u = c ? l.dirname(u) + "/" : __dirname + "/", t = (e, r) => (e = e.startsWith("file://") ? new URL(e) : l.normalize(e), b.readFileSync(e, r ? void 0 : "utf8")), n = (e) => ((e = t(e, !0)).buffer || (e = new Uint8Array(e)), e), process.argv.slice(2), r.inspect = function() {
				return "[Emscripten Module object]";
			};
		} else (s || c) && (c ? u = self.location.href : "undefined" != typeof document && document.currentScript && (u = document.currentScript.src), A && (u = A), u = 0 !== u.indexOf("blob:") ? u.substr(0, u.replace(/[?#].*/, "").lastIndexOf("/") + 1) : "", t = (e) => {
			var r = new XMLHttpRequest();
			return r.open("GET", e, !1), r.send(null), r.responseText;
		}, c && (n = (e) => {
			var r = new XMLHttpRequest();
			return r.open("GET", e, !1), r.responseType = "arraybuffer", r.send(null), new Uint8Array(r.response);
		}));
		var k, g = r.print || console.log.bind(console), v = r.printErr || console.warn.bind(console);
		Object.assign(r, a), a = null, r.wasmBinary && (k = r.wasmBinary), r.noExitRuntime, "object" != typeof WebAssembly && H("no native wasm support detected");
		var d, w, h, P, p, B, C, m, Q, D, y, I = !1;
		function E() {
			var e = d.buffer;
			r.HEAP8 = w = new Int8Array(e), r.HEAP16 = P = new Int16Array(e), r.HEAP32 = B = new Int32Array(e), r.HEAPU8 = h = new Uint8Array(e), r.HEAPU16 = p = new Uint16Array(e), r.HEAPU32 = C = new Uint32Array(e), r.HEAPF32 = m = new Float32Array(e), r.HEAPF64 = y = new Float64Array(e), r.HEAP64 = Q = new BigInt64Array(e), r.HEAPU64 = D = new BigUint64Array(e);
		}
		var z, Z = [], G = [], N = [];
		function W() {
			var e = r.preRun.shift();
			Z.unshift(e);
		}
		var M = 0, T = null, F = null;
		function H(e) {
			throw r.onAbort && r.onAbort(e), v(e = "Aborted(" + e + ")"), I = !0, e = new WebAssembly.RuntimeError(e + ". Build with -sASSERTIONS for more info."), f(e), e;
		}
		var j, L, R = "opusscript_native_wasm.wasm";
		if (!R.startsWith("data:application/octet-stream;base64,")) {
			var V = R;
			R = r.locateFile ? r.locateFile(V, u) : u + V;
		}
		function X(e) {
			for (; 0 < e.length;) e.shift()(r);
		}
		function Y(e) {
			this.F = e - 24, this.Z = function(e) {
				C[this.F + 4 >> 2] = e;
			}, this.W = function(e) {
				C[this.F + 8 >> 2] = e;
			}, this.K = function(e, r) {
				this.V(), this.Z(e), this.W(r);
			}, this.V = function() {
				C[this.F + 16 >> 2] = 0;
			};
		}
		function x(e) {
			if (null === e) return "null";
			var r = typeof e;
			return "object" === r || "array" === r || "function" === r ? e.toString() : "" + e;
		}
		var O = void 0;
		function U(e) {
			for (var r = ""; h[e];) r += O[h[e++]];
			return r;
		}
		var S = {}, J = {}, K = {};
		function q(e) {
			if (void 0 === e) return "_unknown";
			var r = (e = e.replace(/[^a-zA-Z0-9_]/g, "$")).charCodeAt(0);
			return 48 <= r && 57 >= r ? "_" + e : e;
		}
		function _(e, r) {
			return e = q(e), { [e]: function() {
				return r.apply(this, arguments);
			} }[e];
		}
		function $(e) {
			var r = Error, A = _(e, function(r) {
				this.name = e, this.message = r, void 0 !== (r = Error(r).stack) && (this.stack = this.toString() + "\n" + r.replace(/^Error(:[^\n]*)?\n/, ""));
			});
			return A.prototype = Object.create(r.prototype), A.prototype.constructor = A, A.prototype.toString = function() {
				return void 0 === this.message ? this.name : this.name + ": " + this.message;
			}, A;
		}
		var ee = void 0;
		function re(e) {
			throw new ee(e);
		}
		var Ae = void 0;
		function ie(e) {
			throw new Ae(e);
		}
		function fe(e, r, A) {
			function i(r) {
				(r = A(r)).length !== e.length && ie("Mismatched type converter count");
				for (var i = 0; i < e.length; ++i) te(e[i], r[i]);
			}
			e.forEach(function(e) {
				K[e] = r;
			});
			var f = Array(r.length), t = [], n = 0;
			r.forEach((e, r) => {
				J.hasOwnProperty(e) ? f[r] = J[e] : (t.push(e), S.hasOwnProperty(e) || (S[e] = []), S[e].push(() => {
					f[r] = J[e], ++n === t.length && i(f);
				}));
			}), 0 === t.length && i(f);
		}
		function te(e, r, A = {}) {
			if (!("argPackAdvance" in r)) throw new TypeError("registerType registeredInstance requires argPackAdvance");
			var i = r.name;
			if (e || re("type \"" + i + "\" must have a positive integer typeid pointer"), J.hasOwnProperty(e)) {
				if (A.ia) return;
				re("Cannot register type '" + i + "' twice");
			}
			J[e] = r, delete K[e], S.hasOwnProperty(e) && (r = S[e], delete S[e], r.forEach((e) => e()));
		}
		function ne(e, r, A) {
			switch (r) {
				case 0: return A ? function(e) {
					return w[e];
				} : function(e) {
					return h[e];
				};
				case 1: return A ? function(e) {
					return P[e >> 1];
				} : function(e) {
					return p[e >> 1];
				};
				case 2: return A ? function(e) {
					return B[e >> 2];
				} : function(e) {
					return C[e >> 2];
				};
				case 3: return A ? function(e) {
					return Q[e >> 3];
				} : function(e) {
					return D[e >> 3];
				};
				default: throw new TypeError("Unknown integer type: " + e);
			}
		}
		function ae(e) {
			switch (e) {
				case 1: return 0;
				case 2: return 1;
				case 4: return 2;
				case 8: return 3;
				default: throw new TypeError("Unknown type size: " + e);
			}
		}
		function oe(e) {
			re(e.C.G.D.name + " instance already deleted");
		}
		var se = !1;
		function ce() {}
		function ue(e) {
			--e.count.value, 0 === e.count.value && (e.I ? e.J.O(e.I) : e.G.D.O(e.F));
		}
		function be(e, r, A) {
			return r === A ? e : void 0 === A.L || null === (e = be(e, r, A.L)) ? null : A.fa(e);
		}
		var le = {}, ke = [];
		function ge() {
			for (; ke.length;) {
				var e = ke.pop();
				e.C.R = !1, e.delete();
			}
		}
		var ve = void 0, de = {};
		function we(e, r) {
			return r.G && r.F || ie("makeClassHandle requires ptr and ptrType"), !!r.J != !!r.I && ie("Both smartPtrType and smartPtr must be specified"), r.count = { value: 1 }, he(Object.create(e, { C: { value: r } }));
		}
		function he(e) {
			return "undefined" == typeof FinalizationRegistry ? (he = (e) => e, e) : (se = new FinalizationRegistry((e) => {
				ue(e.C);
			}), ce = (e) => {
				se.unregister(e);
			}, (he = (e) => {
				var r = e.C;
				return r.I && se.register(e, { C: r }, e), e;
			})(e));
		}
		function Pe() {}
		function pe(e, r, A) {
			if (void 0 === e[r].H) {
				var i = e[r];
				e[r] = function() {
					return e[r].H.hasOwnProperty(arguments.length) || re("Function '" + A + "' called with an invalid number of arguments (" + arguments.length + ") - expects one of (" + e[r].H + ")!"), e[r].H[arguments.length].apply(this, arguments);
				}, e[r].H = [], e[r].H[i.P] = i;
			}
		}
		function Be(e, r, A, i, f, t, n, a) {
			this.name = e, this.constructor = r, this.S = A, this.O = i, this.L = f, this.ga = t, this.U = n, this.fa = a, this.ka = [];
		}
		function Ce(e, r, A) {
			for (; r !== A;) r.U || re("Expected null or instance of " + A.name + ", got an instance of " + r.name), e = r.U(e), r = r.L;
			return e;
		}
		function me(e, r) {
			return null === r ? (this.$ && re("null is not a valid " + this.name), 0) : (r.C || re("Cannot pass \"" + x(r) + "\" as a " + this.name), r.C.F || re("Cannot pass deleted object as a pointer of type " + this.name), Ce(r.C.F, r.C.G.D, this.D));
		}
		function Qe(e, r) {
			if (null === r) {
				if (this.$ && re("null is not a valid " + this.name), this.Y) {
					var A = this.la();
					return null !== e && e.push(this.O, A), A;
				}
				return 0;
			}
			if (r.C || re("Cannot pass \"" + x(r) + "\" as a " + this.name), r.C.F || re("Cannot pass deleted object as a pointer of type " + this.name), !this.X && r.C.G.X && re("Cannot convert argument of type " + (r.C.J ? r.C.J.name : r.C.G.name) + " to parameter type " + this.name), A = Ce(r.C.F, r.C.G.D, this.D), this.Y) switch (void 0 === r.C.I && re("Passing raw pointer to smart pointer is illegal"), this.oa) {
				case 0:
					r.C.J === this ? A = r.C.I : re("Cannot convert argument of type " + (r.C.J ? r.C.J.name : r.C.G.name) + " to parameter type " + this.name);
					break;
				case 1:
					A = r.C.I;
					break;
				case 2:
					if (r.C.J === this) A = r.C.I;
					else {
						var i = r.clone();
						A = this.ma(A, He(function() {
							i.delete();
						})), null !== e && e.push(this.O, A);
					}
					break;
				default: re("Unsupporting sharing policy");
			}
			return A;
		}
		function De(e, r) {
			return null === r ? (this.$ && re("null is not a valid " + this.name), 0) : (r.C || re("Cannot pass \"" + x(r) + "\" as a " + this.name), r.C.F || re("Cannot pass deleted object as a pointer of type " + this.name), r.C.G.X && re("Cannot convert argument of type " + r.C.G.name + " to parameter type " + this.name), Ce(r.C.F, r.C.G.D, this.D));
		}
		function ye(e) {
			return this.fromWireType(B[e >> 2]);
		}
		function Ie(e, r, A, i) {
			this.name = e, this.D = r, this.$ = A, this.X = i, this.Y = !1, this.O = this.ma = this.la = this.ba = this.oa = this.ja = void 0, void 0 !== r.L ? this.toWireType = Qe : (this.toWireType = i ? me : De, this.M = null);
		}
		var Ee = [];
		function ze(e, r) {
			e = U(e);
			var A = Ee[r];
			return A || (r >= Ee.length && (Ee.length = r + 1), Ee[r] = A = z.get(r)), "function" != typeof A && re("unknown function pointer with signature " + e + ": " + r), A;
		}
		var Ze = void 0;
		function Ge(e) {
			var r = U(e = ir(e));
			return Ar(e), r;
		}
		function Ne(e, r) {
			var A = [], i = {};
			throw r.forEach(function e(r) {
				i[r] || J[r] || (K[r] ? K[r].forEach(e) : (A.push(r), i[r] = !0));
			}), new Ze(e + ": " + A.map(Ge).join([", "]));
		}
		function We(e) {
			for (; e.length;) {
				var r = e.pop();
				e.pop()(r);
			}
		}
		function Me(e, r, A, i, f, t) {
			var n = r.length;
			2 > n && re("argTypes array size mismatch! Must at least get return value and 'this' types!");
			var a = null !== r[1] && null !== A, o = !1;
			for (A = 1; A < r.length; ++A) if (null !== r[A] && void 0 === r[A].M) {
				o = !0;
				break;
			}
			var s = "void" !== r[0].name, c = "", u = "";
			for (A = 0; A < n - 2; ++A) c += (0 !== A ? ", " : "") + "arg" + A, u += (0 !== A ? ", " : "") + "arg" + A + "Wired";
			e = "return function " + q(e) + "(" + c + ") {\nif (arguments.length !== " + (n - 2) + ") {\nthrowBindingError('function " + e + " called with ' + arguments.length + ' arguments, expected " + (n - 2) + " args!');\n}\n", o && (e += "var destructors = [];\n");
			var b = o ? "destructors" : "null";
			for (c = "throwBindingError invoker fn runDestructors retType classParam".split(" "), i = [
				re,
				i,
				f,
				We,
				r[0],
				r[1]
			], a && (e += "var thisWired = classParam.toWireType(" + b + ", this);\n"), A = 0; A < n - 2; ++A) e += "var arg" + A + "Wired = argType" + A + ".toWireType(" + b + ", arg" + A + "); // " + r[A + 2].name + "\n", c.push("argType" + A), i.push(r[A + 2]);
			if (a && (u = "thisWired" + (0 < u.length ? ", " : "") + u), e += (s || t ? "var rv = " : "") + "invoker(fn" + (0 < u.length ? ", " : "") + u + ");\n", o) e += "runDestructors(destructors);\n";
			else for (A = a ? 1 : 2; A < r.length; ++A) t = 1 === A ? "thisWired" : "arg" + (A - 2) + "Wired", null !== r[A].M && (e += t + "_dtor(" + t + "); // " + r[A].name + "\n", c.push(t + "_dtor"), i.push(r[A].M));
			return s && (e += "var ret = retType.fromWireType(rv);\nreturn ret;\n"), c.push(e + "}\n"), function(e) {
				var r = Function;
				if (!(r instanceof Function)) throw new TypeError("new_ called with constructor type " + typeof r + " which is not a function");
				var A = _(r.name || "unknownFunctionName", function() {});
				return A.prototype = r.prototype, A = new A(), (e = r.apply(A, e)) instanceof Object ? e : A;
			}(c).apply(null, i);
		}
		function Te(e, r) {
			for (var A = [], i = 0; i < e; i++) A.push(C[r + 4 * i >> 2]);
			return A;
		}
		var Fe = new function() {
			this.K = [void 0], this.V = [], this.get = function(e) {
				return this.K[e];
			}, this.Z = function(e) {
				let r = this.V.pop() || this.K.length;
				return this.K[r] = e, r;
			}, this.da = function(e) {
				this.K[e] = void 0, this.V.push(e);
			};
		}(), He = (e) => {
			switch (e) {
				case void 0: return 1;
				case null: return 2;
				case !0: return 3;
				case !1: return 4;
				default: return Fe.Z({
					na: 1,
					value: e
				});
			}
		};
		function je(e, r) {
			switch (r) {
				case 2: return function(e) {
					return this.fromWireType(m[e >> 2]);
				};
				case 3: return function(e) {
					return this.fromWireType(y[e >> 3]);
				};
				default: throw new TypeError("Unknown float type: " + e);
			}
		}
		var Le = "undefined" != typeof TextDecoder ? new TextDecoder("utf8") : void 0;
		function Re(e, r, A) {
			var i = r + A;
			for (A = r; e[A] && !(A >= i);) ++A;
			if (16 < A - r && e.buffer && Le) return Le.decode(e.subarray(r, A));
			for (i = ""; r < A;) {
				var f = e[r++];
				if (128 & f) {
					var t = 63 & e[r++];
					if (192 == (224 & f)) i += String.fromCharCode((31 & f) << 6 | t);
					else {
						var n = 63 & e[r++];
						65536 > (f = 224 == (240 & f) ? (15 & f) << 12 | t << 6 | n : (7 & f) << 18 | t << 12 | n << 6 | 63 & e[r++]) ? i += String.fromCharCode(f) : (f -= 65536, i += String.fromCharCode(55296 | f >> 10, 56320 | 1023 & f));
					}
				} else i += String.fromCharCode(f);
			}
			return i;
		}
		var Ve = "undefined" != typeof TextDecoder ? new TextDecoder("utf-16le") : void 0;
		function Xe(e, r) {
			for (var A = e >> 1, i = A + r / 2; !(A >= i) && p[A];) ++A;
			if (32 < (A <<= 1) - e && Ve) return Ve.decode(h.subarray(e, A));
			for (A = "", i = 0; !(i >= r / 2); ++i) {
				var f = P[e + 2 * i >> 1];
				if (0 == f) break;
				A += String.fromCharCode(f);
			}
			return A;
		}
		function Ye(e, r, A) {
			if (void 0 === A && (A = 2147483647), 2 > A) return 0;
			var i = r;
			A = (A -= 2) < 2 * e.length ? A / 2 : e.length;
			for (var f = 0; f < A; ++f) P[r >> 1] = e.charCodeAt(f), r += 2;
			return P[r >> 1] = 0, r - i;
		}
		function xe(e) {
			return 2 * e.length;
		}
		function Oe(e, r) {
			for (var A = 0, i = ""; !(A >= r / 4);) {
				var f = B[e + 4 * A >> 2];
				if (0 == f) break;
				++A, 65536 <= f ? (f -= 65536, i += String.fromCharCode(55296 | f >> 10, 56320 | 1023 & f)) : i += String.fromCharCode(f);
			}
			return i;
		}
		function Ue(e, r, A) {
			if (void 0 === A && (A = 2147483647), 4 > A) return 0;
			var i = r;
			A = i + A - 4;
			for (var f = 0; f < e.length; ++f) {
				var t = e.charCodeAt(f);
				if (55296 <= t && 57343 >= t && (t = 65536 + ((1023 & t) << 10) | 1023 & e.charCodeAt(++f)), B[r >> 2] = t, (r += 4) + 4 > A) break;
			}
			return B[r >> 2] = 0, r - i;
		}
		function Se(e) {
			for (var r = 0, A = 0; A < e.length; ++A) {
				var i = e.charCodeAt(A);
				55296 <= i && 57343 >= i && ++A, r += 4;
			}
			return r;
		}
		for (var Je = [
			null,
			[],
			[]
		], Ke = Array(256), qe = 0; 256 > qe; ++qe) Ke[qe] = String.fromCharCode(qe);
		O = Ke, ee = r.BindingError = $("BindingError"), Ae = r.InternalError = $("InternalError"), Pe.prototype.isAliasOf = function(e) {
			if (!(this instanceof Pe && e instanceof Pe)) return !1;
			var r = this.C.G.D, A = this.C.F, i = e.C.G.D;
			for (e = e.C.F; r.L;) A = r.U(A), r = r.L;
			for (; i.L;) e = i.U(e), i = i.L;
			return r === i && A === e;
		}, Pe.prototype.clone = function() {
			if (this.C.F || oe(this), this.C.T) return this.C.count.value += 1, this;
			var e = he, r = Object, A = r.create, i = Object.getPrototypeOf(this), f = this.C;
			return (e = e(A.call(r, i, { C: { value: {
				count: f.count,
				R: f.R,
				T: f.T,
				F: f.F,
				G: f.G,
				I: f.I,
				J: f.J
			} } }))).C.count.value += 1, e.C.R = !1, e;
		}, Pe.prototype.delete = function() {
			this.C.F || oe(this), this.C.R && !this.C.T && re("Object already scheduled for deletion"), ce(this), ue(this.C), this.C.T || (this.C.I = void 0, this.C.F = void 0);
		}, Pe.prototype.isDeleted = function() {
			return !this.C.F;
		}, Pe.prototype.deleteLater = function() {
			return this.C.F || oe(this), this.C.R && !this.C.T && re("Object already scheduled for deletion"), ke.push(this), 1 === ke.length && ve && ve(ge), this.C.R = !0, this;
		}, r.getInheritedInstanceCount = function() {
			return Object.keys(de).length;
		}, r.getLiveInheritedInstances = function() {
			var e, r = [];
			for (e in de) de.hasOwnProperty(e) && r.push(de[e]);
			return r;
		}, r.flushPendingDeletes = ge, r.setDelayFunction = function(e) {
			ve = e, ke.length && ve && ve(ge);
		}, Ie.prototype.ha = function(e) {
			return this.ba && (e = this.ba(e)), e;
		}, Ie.prototype.aa = function(e) {
			this.O && this.O(e);
		}, Ie.prototype.argPackAdvance = 8, Ie.prototype.readValueFromPointer = ye, Ie.prototype.deleteObject = function(e) {
			null !== e && e.delete();
		}, Ie.prototype.fromWireType = function(e) {
			function r() {
				return this.Y ? we(this.D.S, {
					G: this.ja,
					F: A,
					J: this,
					I: e
				}) : we(this.D.S, {
					G: this,
					F: e
				});
			}
			var A = this.ha(e);
			if (!A) return this.aa(e), null;
			var i = function(e, r) {
				for (void 0 === r && re("ptr should not be undefined"); e.L;) r = e.U(r), e = e.L;
				return de[r];
			}(this.D, A);
			if (void 0 !== i) return 0 === i.C.count.value ? (i.C.F = A, i.C.I = e, i.clone()) : (i = i.clone(), this.aa(e), i);
			if (i = this.D.ga(A), !(i = le[i])) return r.call(this);
			i = this.X ? i.ea : i.pointerType;
			var f = be(A, this.D, i.D);
			return null === f ? r.call(this) : this.Y ? we(i.D.S, {
				G: i,
				F: f,
				J: this,
				I: e
			}) : we(i.D.S, {
				G: i,
				F: f
			});
		}, Ze = r.UnboundTypeError = $("UnboundTypeError"), Fe.K.push({ value: void 0 }, { value: null }, { value: !0 }, { value: !1 }), Fe.W = Fe.K.length, r.count_emval_handles = function() {
			for (var e = 0, r = Fe.W; r < Fe.K.length; ++r) void 0 !== Fe.K[r] && ++e;
			return e;
		};
		var _e = {
			g: function(e, r, A) {
				throw new Y(e).K(r, A), e;
			},
			i: function(e, r, A, i, f) {
				r = U(r), A = ae(A);
				var t = -1 != r.indexOf("u");
				t && (f = (1n << 64n) - 1n), te(e, {
					name: r,
					fromWireType: function(e) {
						return e;
					},
					toWireType: function(e, A) {
						if ("bigint" != typeof A && "number" != typeof A) throw new TypeError("Cannot convert \"" + x(A) + "\" to " + this.name);
						if (A < i || A > f) throw new TypeError("Passing a number \"" + x(A) + "\" from JS side to C/C++ side to an argument of type \"" + r + "\", which is outside the valid range [" + i + ", " + f + "]!");
						return A;
					},
					argPackAdvance: 8,
					readValueFromPointer: ne(r, A, !t),
					M: null
				});
			},
			j: function(e, r, A, i, f) {
				var t = ae(A);
				te(e, {
					name: r = U(r),
					fromWireType: function(e) {
						return !!e;
					},
					toWireType: function(e, r) {
						return r ? i : f;
					},
					argPackAdvance: 8,
					readValueFromPointer: function(e) {
						if (1 === A) var i = w;
						else if (2 === A) i = P;
						else {
							if (4 !== A) throw new TypeError("Unknown boolean type size: " + r);
							i = B;
						}
						return this.fromWireType(i[e >> t]);
					},
					M: null
				});
			},
			t: function(e, A, i, f, t, n, a, o, s, c, u, b, l) {
				u = U(u), n = ze(t, n), o && (o = ze(a, o)), c && (c = ze(s, c)), l = ze(b, l);
				var k = q(u);
				(function(e, A) {
					r.hasOwnProperty(e) ? (re("Cannot register public name '" + e + "' twice"), pe(r, e, e), r.hasOwnProperty(void 0) && re("Cannot register multiple overloads of a function with the same number of arguments (undefined)!"), r[e].H[void 0] = A) : r[e] = A;
				})(k, function() {
					Ne("Cannot construct " + u + " due to unbound types", [f]);
				}), fe([
					e,
					A,
					i
				], f ? [f] : [], function(A) {
					if (A = A[0], f) var i = A.D, t = i.S;
					else t = Pe.prototype;
					A = _(k, function() {
						if (Object.getPrototypeOf(this) !== a) throw new ee("Use 'new' to construct " + u);
						if (void 0 === s.N) throw new ee(u + " has no accessible constructor");
						var e = s.N[arguments.length];
						if (void 0 === e) throw new ee("Tried to invoke ctor of " + u + " with invalid number of parameters (" + arguments.length + ") - expected (" + Object.keys(s.N).toString() + ") parameters instead!");
						return e.apply(this, arguments);
					});
					var a = Object.create(t, { constructor: { value: A } });
					A.prototype = a;
					var s = new Be(u, A, a, l, i, n, o, c);
					i = new Ie(u, s, !0, !1), t = new Ie(u + "*", s, !1, !1);
					var b = new Ie(u + " const*", s, !1, !0);
					return le[e] = {
						pointerType: t,
						ea: b
					}, function(e, A) {
						r.hasOwnProperty(e) || ie("Replacing nonexistant public symbol"), r[e] = A, r[e].P = void 0;
					}(k, A), [
						i,
						t,
						b
					];
				});
			},
			l: function(e, r, A, i, f, t, n, a) {
				var o = Te(A, i);
				r = U(r), t = ze(f, t), fe([], [e], function(e) {
					function i() {
						Ne("Cannot call " + f + " due to unbound types", o);
					}
					var f = (e = e[0]).name + "." + r;
					r.startsWith("@@") && (r = Symbol[r.substring(2)]);
					var s = e.D.constructor;
					return void 0 === s[r] ? (i.P = A - 1, s[r] = i) : (pe(s, r, f), s[r].H[A - 1] = i), fe([], o, function(e) {
						return e = [e[0], null].concat(e.slice(1)), e = Me(f, e, null, t, n, a), void 0 === s[r].H ? (e.P = A - 1, s[r] = e) : s[r].H[A - 1] = e, [];
					}), [];
				});
			},
			s: function(e, r, A, i, f, t) {
				0 < r || H();
				var n = Te(r, A);
				f = ze(i, f), fe([], [e], function(e) {
					var A = "constructor " + (e = e[0]).name;
					if (void 0 === e.D.N && (e.D.N = []), void 0 !== e.D.N[r - 1]) throw new ee("Cannot register multiple constructors with identical number of parameters (" + (r - 1) + ") for class '" + e.name + "'! Overload resolution is currently only performed using the parameter count, not actual type info!");
					return e.D.N[r - 1] = () => {
						Ne("Cannot construct " + e.name + " due to unbound types", n);
					}, fe([], n, function(i) {
						return i.splice(1, 0, null), e.D.N[r - 1] = Me(A, i, null, f, t), [];
					}), [];
				});
			},
			c: function(e, r, A, i, f, t, n, a, o) {
				var s = Te(A, i);
				r = U(r), t = ze(f, t), fe([], [e], function(e) {
					function i() {
						Ne("Cannot call " + f + " due to unbound types", s);
					}
					var f = (e = e[0]).name + "." + r;
					r.startsWith("@@") && (r = Symbol[r.substring(2)]), a && e.D.ka.push(r);
					var c = e.D.S, u = c[r];
					return void 0 === u || void 0 === u.H && u.className !== e.name && u.P === A - 2 ? (i.P = A - 2, i.className = e.name, c[r] = i) : (pe(c, r, f), c[r].H[A - 2] = i), fe([], s, function(i) {
						return i = Me(f, i, e, t, n, o), void 0 === c[r].H ? (i.P = A - 2, c[r] = i) : c[r].H[A - 2] = i, [];
					}), [];
				});
			},
			r: function(e, r) {
				te(e, {
					name: r = U(r),
					fromWireType: function(e) {
						e || re("Cannot use deleted val. handle = " + e);
						var r = Fe.get(e).value;
						return e >= Fe.W && 0 === --Fe.get(e).na && Fe.da(e), r;
					},
					toWireType: function(e, r) {
						return He(r);
					},
					argPackAdvance: 8,
					readValueFromPointer: ye,
					M: null
				});
			},
			h: function(e, r, A) {
				A = ae(A), te(e, {
					name: r = U(r),
					fromWireType: function(e) {
						return e;
					},
					toWireType: function(e, r) {
						return r;
					},
					argPackAdvance: 8,
					readValueFromPointer: je(r, A),
					M: null
				});
			},
			b: function(e, r, A, i, f) {
				r = U(r), -1 === f && (f = 4294967295), f = ae(A);
				var t = (e) => e;
				if (0 === i) {
					var n = 32 - 8 * A;
					t = (e) => e << n >>> n;
				}
				A = r.includes("unsigned") ? function(e, r) {
					return r >>> 0;
				} : function(e, r) {
					return r;
				}, te(e, {
					name: r,
					fromWireType: t,
					toWireType: A,
					argPackAdvance: 8,
					readValueFromPointer: ne(r, f, 0 !== i),
					M: null
				});
			},
			a: function(e, r, A) {
				function i(e) {
					e >>= 2;
					var r = C;
					return new f(r.buffer, r[e + 1], r[e]);
				}
				var f = [
					Int8Array,
					Uint8Array,
					Int16Array,
					Uint16Array,
					Int32Array,
					Uint32Array,
					Float32Array,
					Float64Array,
					BigInt64Array,
					BigUint64Array
				][r];
				te(e, {
					name: A = U(A),
					fromWireType: i,
					argPackAdvance: 8,
					readValueFromPointer: i
				}, { ia: !0 });
			},
			e: function(e, r) {
				var A = "std::string" === (r = U(r));
				te(e, {
					name: r,
					fromWireType: function(e) {
						var r = C[e >> 2], i = e + 4;
						if (A) for (var f = i, t = 0; t <= r; ++t) {
							var n = i + t;
							if (t == r || 0 == h[n]) {
								if (f = f ? Re(h, f, n - f) : "", void 0 === a) var a = f;
								else a += String.fromCharCode(0), a += f;
								f = n + 1;
							}
						}
						else {
							for (a = Array(r), t = 0; t < r; ++t) a[t] = String.fromCharCode(h[i + t]);
							a = a.join("");
						}
						return Ar(e), a;
					},
					toWireType: function(e, r) {
						r instanceof ArrayBuffer && (r = new Uint8Array(r));
						var i, f, t = "string" == typeof r;
						if (t || r instanceof Uint8Array || r instanceof Uint8ClampedArray || r instanceof Int8Array || re("Cannot pass non-string to std::string"), A && t) for (i = f = 0; i < r.length; ++i) {
							var n = r.charCodeAt(i);
							127 >= n ? f++ : 2047 >= n ? f += 2 : 55296 <= n && 57343 >= n ? (f += 4, ++i) : f += 3;
						}
						else f = r.length;
						if (n = (f = rr(4 + (i = f) + 1)) + 4, C[f >> 2] = i, A && t) {
							if (t = n, n = i + 1, i = h, 0 < n) {
								n = t + n - 1;
								for (var a = 0; a < r.length; ++a) {
									var o = r.charCodeAt(a);
									if (55296 <= o && 57343 >= o && (o = 65536 + ((1023 & o) << 10) | 1023 & r.charCodeAt(++a)), 127 >= o) {
										if (t >= n) break;
										i[t++] = o;
									} else {
										if (2047 >= o) {
											if (t + 1 >= n) break;
											i[t++] = 192 | o >> 6;
										} else {
											if (65535 >= o) {
												if (t + 2 >= n) break;
												i[t++] = 224 | o >> 12;
											} else {
												if (t + 3 >= n) break;
												i[t++] = 240 | o >> 18, i[t++] = 128 | o >> 12 & 63;
											}
											i[t++] = 128 | o >> 6 & 63;
										}
										i[t++] = 128 | 63 & o;
									}
								}
								i[t] = 0;
							}
						} else if (t) for (t = 0; t < i; ++t) 255 < (a = r.charCodeAt(t)) && (Ar(n), re("String has UTF-16 code units that do not fit in 8 bits")), h[n + t] = a;
						else for (t = 0; t < i; ++t) h[n + t] = r[t];
						return null !== e && e.push(Ar, f), f;
					},
					argPackAdvance: 8,
					readValueFromPointer: ye,
					M: function(e) {
						Ar(e);
					}
				});
			},
			d: function(e, r, A) {
				if (A = U(A), 2 === r) var i = Xe, f = Ye, t = xe, n = () => p, a = 1;
				else 4 === r && (i = Oe, f = Ue, t = Se, n = () => C, a = 2);
				te(e, {
					name: A,
					fromWireType: function(e) {
						for (var A, f = C[e >> 2], t = n(), o = e + 4, s = 0; s <= f; ++s) {
							var c = e + 4 + s * r;
							s != f && 0 != t[c >> a] || (o = i(o, c - o), void 0 === A ? A = o : (A += String.fromCharCode(0), A += o), o = c + r);
						}
						return Ar(e), A;
					},
					toWireType: function(e, i) {
						"string" != typeof i && re("Cannot pass non-string to C++ string type " + A);
						var n = t(i), o = rr(4 + n + r);
						return C[o >> 2] = n >> a, f(i, o + 4, n + r), null !== e && e.push(Ar, o), o;
					},
					argPackAdvance: 8,
					readValueFromPointer: ye,
					M: function(e) {
						Ar(e);
					}
				});
			},
			k: function(e, r) {
				te(e, {
					pa: !0,
					name: r = U(r),
					argPackAdvance: 0,
					fromWireType: function() {},
					toWireType: function() {}
				});
			},
			f: function() {
				H("");
			},
			q: function(e, r, A) {
				h.copyWithin(e, r, r + A);
			},
			m: function(e) {
				var r = h.length;
				if (2147483648 < (e >>>= 0)) return !1;
				for (var A = 1; 4 >= A; A *= 2) {
					var i = r * (1 + .2 / A);
					i = Math.min(i, e + 100663296);
					var f = Math, t = f.min;
					i = Math.max(e, i), i += (65536 - i % 65536) % 65536;
					e: {
						var n = d.buffer;
						try {
							d.grow(t.call(f, 2147483648, i) - n.byteLength + 65535 >>> 16), E();
							var a = 1;
							break e;
						} catch (o) {}
						a = void 0;
					}
					if (a) return !0;
				}
				return !1;
			},
			p: function() {
				return 52;
			},
			n: function() {
				return 70;
			},
			o: function(e, r, A, i) {
				for (var f = 0, t = 0; t < A; t++) {
					var n = C[r >> 2], a = C[r + 4 >> 2];
					r += 8;
					for (var o = 0; o < a; o++) {
						var s = h[n + o], c = Je[e];
						0 === s || 10 === s ? ((1 === e ? g : v)(Re(c, 0)), c.length = 0) : c.push(s);
					}
					f += a;
				}
				return C[i >> 2] = f, 0;
			}
		}, $e = function() {
			function e(e) {
				if (e = e.exports, r.asm = e, d = r.asm.u, E(), z = r.asm.z, G.unshift(r.asm.v), M--, r.monitorRunDependencies && r.monitorRunDependencies(M), 0 == M && (null !== T && (clearInterval(T), T = null), F)) {
					var A = F;
					F = null, A();
				}
				return e;
			}
			var A = { a: _e };
			if (M++, r.monitorRunDependencies && r.monitorRunDependencies(M), r.instantiateWasm) try {
				return r.instantiateWasm(A, e);
			} catch (i) {
				v("Module.instantiateWasm callback failed with error: " + i), f(i);
			}
			return A = function(e) {
				var r = R;
				try {
					e: {
						try {
							if (r == R && k) {
								var A = new Uint8Array(k);
								break e;
							}
							if (n) {
								A = n(r);
								break e;
							}
							throw "sync fetching of the wasm failed: you can preload it to Module['wasmBinary'] manually, or emcc.py will do that for you when generating HTML (but not JS)";
						} catch (t) {
							H(t);
						}
						A = void 0;
					}
					var i = new WebAssembly.Module(A), f = new WebAssembly.Instance(i, e);
				} catch (t) {
					throw e = t.toString(), v("failed to compile wasm module: " + e), (e.includes("imported Memory") || e.includes("memory import")) && v("Memory size incompatibility issues may be due to changing INITIAL_MEMORY at runtime to something too large. Use ALLOW_MEMORY_GROWTH to allow any size memory (and also make sure not to set INITIAL_MEMORY at runtime to something smaller than it was at compile time)."), t;
				}
				return [f, i];
			}(A), e(A[0]);
		}();
		r._opus_strerror = $e.w;
		var er, rr = r._malloc = $e.x, Ar = r._free = $e.y, ir = r.___getTypeName = $e.A;
		function fr() {
			function e() {
				if (!er && (er = !0, r.calledRun = !0, !I)) {
					if (X(G), i(r), r.onRuntimeInitialized && r.onRuntimeInitialized(), r.postRun) for ("function" == typeof r.postRun && (r.postRun = [r.postRun]); r.postRun.length;) {
						var e = r.postRun.shift();
						N.unshift(e);
					}
					X(N);
				}
			}
			if (!(0 < M)) {
				if (r.preRun) for ("function" == typeof r.preRun && (r.preRun = [r.preRun]); r.preRun.length;) W();
				X(Z), 0 < M || (r.setStatus ? (r.setStatus("Running..."), setTimeout(function() {
					setTimeout(function() {
						r.setStatus("");
					}, 1), e();
				}, 1)) : e());
			}
		}
		if (r.__embind_initialize_bindings = $e.B, r.setValue = function(e, r, A = "i8") {
			switch (A.endsWith("*") && (A = "*"), A) {
				case "i1":
				case "i8":
					w[0 | e] = r;
					break;
				case "i16":
					P[e >> 1] = r;
					break;
				case "i32":
					B[e >> 2] = r;
					break;
				case "i64":
					L = [r >>> 0, (j = r, 1 <= +Math.abs(j) ? 0 < j ? (0 | Math.min(+Math.floor(j / 4294967296), 4294967295)) >>> 0 : ~~+Math.ceil((j - +(~~j >>> 0)) / 4294967296) >>> 0 : 0)], B[e >> 2] = L[0], B[e + 4 >> 2] = L[1];
					break;
				case "float":
					m[e >> 2] = r;
					break;
				case "double":
					y[e >> 3] = r;
					break;
				case "*":
					C[e >> 2] = r;
					break;
				default: H("invalid type for setValue: " + A);
			}
		}, r.getValue = function(e, r = "i8") {
			switch (r.endsWith("*") && (r = "*"), r) {
				case "i1":
				case "i8": return w[0 | e];
				case "i16": return P[e >> 1];
				case "i32": return B[e >> 2];
				case "i64": return Q[e >> 3];
				case "float": return m[e >> 2];
				case "double": return y[e >> 3];
				case "*": return C[e >> 2];
				default: H("invalid type for getValue: " + r);
			}
		}, F = function e() {
			er || fr(), er || (F = e);
		}, r.preInit) for ("function" == typeof r.preInit && (r.preInit = [r.preInit]); 0 < r.preInit.length;) r.preInit.pop()();
		return fr(), e;
	});
	"object" == typeof e && "object" == typeof r ? r.exports = i : "function" == typeof define && define.amd ? define([], function() {
		return i;
	}) : "object" == typeof e && (e.Module = i);
}), c = /* @__PURE__ */ n((e, r) => {
	var A, i = (A = "undefined" != typeof document && document.currentScript ? document.currentScript.src : void 0, "undefined" != typeof __filename && (A = A || __filename), function(e = {}) {
		var r, i, f;
		r || (r = void 0 !== e ? e : {}), r.ready = new Promise(function(e, r) {
			i = e, f = r;
		});
		var t, n, a = Object.assign({}, r), s = "object" == typeof window, c = "function" == typeof importScripts, u = "object" == typeof process && "object" == typeof process.versions && "string" == typeof process.versions.node, b = "";
		if (u) {
			var l = o(), k = o();
			b = c ? k.dirname(b) + "/" : __dirname + "/", t = (e, r) => {
				var A = fr(e);
				return A ? r ? A : A.toString() : (e = e.startsWith("file://") ? new URL(e) : k.normalize(e), l.readFileSync(e, r ? void 0 : "utf8"));
			}, n = (e) => ((e = t(e, !0)).buffer || (e = new Uint8Array(e)), e), process.argv.slice(2), r.inspect = function() {
				return "[Emscripten Module object]";
			};
		} else (s || c) && (c ? b = self.location.href : "undefined" != typeof document && document.currentScript && (b = document.currentScript.src), A && (b = A), b = 0 !== b.indexOf("blob:") ? b.substr(0, b.replace(/[?#].*/, "").lastIndexOf("/") + 1) : "", t = (e) => {
			try {
				var r = new XMLHttpRequest();
				return r.open("GET", e, !1), r.send(null), r.responseText;
			} catch (f) {
				if (e = fr(e)) {
					r = [];
					for (var A = 0; A < e.length; A++) {
						var i = e[A];
						255 < i && (i &= 255), r.push(String.fromCharCode(i));
					}
					return r.join("");
				}
				throw f;
			}
		}, c && (n = (e) => {
			try {
				var r = new XMLHttpRequest();
				return r.open("GET", e, !1), r.responseType = "arraybuffer", r.send(null), new Uint8Array(r.response);
			} catch (A) {
				if (e = fr(e)) return e;
				throw A;
			}
		}));
		var g, v = r.print || console.log.bind(console), d = r.printErr || console.warn.bind(console);
		function w() {}
		function h(e) {
			this.exports = function(e) {
				for (var r, A = /* @__PURE__ */ new Uint8Array(123), i = 25; i >= 0; --i) A[48 + i] = 52 + i, A[65 + i] = i, A[97 + i] = 26 + i;
				function f(e, r, i) {
					for (var f, t, n = 0, a = r, o = i.length, s = r + (3 * o >> 2) - ("=" == i[o - 2]) - ("=" == i[o - 1]); n < o; n += 4) f = A[i.charCodeAt(n + 1)], t = A[i.charCodeAt(n + 2)], e[a++] = A[i.charCodeAt(n)] << 2 | f >> 4, a < s && (e[a++] = f << 4 | t >> 2), a < s && (e[a++] = t << 6 | A[i.charCodeAt(n + 3)]);
				}
				A[43] = 62, A[47] = 63;
				var t = /* @__PURE__ */ new ArrayBuffer(16), n = new Int32Array(t);
				new Float32Array(t);
				var a = new Float64Array(t);
				function o(e) {
					return n[e];
				}
				function s(e, r) {
					n[e] = r;
				}
				function c() {
					return a[0];
				}
				function u(e) {
					a[0] = e;
				}
				function b() {
					throw new Error("abort");
				}
				return function(e) {
					var A = e.a, i = A.a, t = i.buffer;
					i.grow = function(e) {
						e |= 0;
						var A = 0 | qA(), f = A + e | 0;
						if (A < f && f < 65536) {
							var o = new ArrayBuffer(h(f, 65536));
							new Int8Array(o).set(n), n = new Int8Array(o), a = new Int16Array(o), l = new Int32Array(o), k = new Uint8Array(o), g = new Uint16Array(o), v = new Uint32Array(o), d = new Float32Array(o), w = new Float64Array(o), t = o, i.buffer = t, r = k;
						}
						return A;
					};
					var n = new Int8Array(t), a = new Int16Array(t), l = new Int32Array(t), k = new Uint8Array(t), g = new Uint16Array(t), v = new Uint32Array(t), d = new Float32Array(t), w = new Float64Array(t), h = Math.imul, P = Math.fround, p = Math.abs, B = Math.clz32, C = Math.floor, m = Math.ceil, Q = Math.sqrt, D = A.b, y = A.c, I = A.d, E = A.e, z = A.f, Z = A.g, G = A.h, N = A.i, W = A.j, M = A.k, T = A.l, F = A.m, H = A.n, j = A.o, L = A.p, R = A.q, V = A.r, X = A.s, Y = A.t, x = A.u, O = 126e3, U = 0;
					function S(e, r, A, i, f, t) {
						var o, s, c = 0, u = 0, v = 0, C = 0, m = 0, D = 0, y = P(0), I = 0, E = 0, z = 0, Z = 0, G = 0, N = 0, W = 0, M = 0, T = 0, F = 0, H = P(0), j = 0, L = P(0), R = 0, V = 0, X = 0, Y = 0, x = 0, S = 0, J = 0, K = 0, _ = 0, $ = 0, ee = 0, re = P(0), Ae = 0, ie = 0, fe = 0, te = 0, ne = 0, ae = 0, oe = 0, se = P(0), ce = P(0), be = 0, le = 0, ke = 0, de = 0, we = 0, he = 0, Pe = 0, pe = 0, Be = 0, Ce = P(0), me = 0, Qe = P(0), Ie = 0, ze = P(0), Ze = 0, Ge = 0, Ne = 0, We = 0, Me = 0, Te = 0, He = 0, Le = P(0), Re = 0, Ve = 0, Xe = 0, Ye = P(0), xe = 0, Oe = 0, Ue = 0, qe = 0, $e = 0, er = 0, Ar = 0, ir = 0, fr = 0, tr = 0, nr = P(0), ar = 0;
						if (O = o = O - 13584 | 0, l[o + 40 >> 2] = 0, l[o + 44 >> 2] = 0, l[o + 32 >> 2] = 0, l[o + 36 >> 2] = 0, c = l[e + 4620 >> 2], n[e + 4770 | 0] = 3 & c, l[e + 4620 >> 2] = c + 1, W = l[e + 4592 >> 2], z = l[e + 4584 >> 2], O = c = O - 32 | 0, M = l[e + 28 >> 2]) {
							e: if ((0 | (u = 262144 - ((E = l[e + 24 >> 2]) << 10) | 0)) <= 262143) {
								if (D = u >> 16, u &= 64512) {
									if (v = h(I = D + 1 | 0, 12) + 16496 | 0, m = l[v >> 2], u >>> 0 >= 32768) {
										u = u << 16 >> 16, T = l[v + 8 >> 2], Z = h(D, 12) + 16496 | 0, N = T - l[Z + 8 >> 2] | 0, l[c + 24 >> 2] = (h(u, N >> 16) + T | 0) + (h(u, 65535 & N) >> 16), T = (v = l[v + 4 >> 2]) - l[Z + 4 >> 2] | 0, l[c + 20 >> 2] = (h(u, T >> 16) + v | 0) + (h(u, 65535 & T) >> 16), v = m - l[Z >> 2] | 0, l[c + 16 >> 2] = (m + h(u, v >> 16) | 0) + (h(u, 65535 & v) >> 16), I = (m = l[4 + (v = 16560 + (I << 3) | 0) >> 2]) - l[4 + (D = 16560 + (D << 3) | 0) >> 2] | 0, l[c + 12 >> 2] = (h(u, I >> 16) + m | 0) + (h(u, 65535 & I) >> 16), D = (v = l[v >> 2]) - l[D >> 2] | 0, l[c + 8 >> 2] = (h(u, D >> 16) + v | 0) + (h(u, 65535 & D) >> 16);
										break e;
									}
									Z = h(D, 12) + 16496 | 0, T = l[Z + 8 >> 2], N = l[v + 8 >> 2] - T | 0, l[c + 24 >> 2] = h(u, N >> 16) + T + (h(u, 65535 & N) >>> 16), T = (N = l[v + 4 >> 2]) - (v = l[Z + 4 >> 2]) | 0, l[c + 20 >> 2] = h(u, T >> 16) + v + (h(u, 65535 & T) >>> 16), m = m - (v = l[Z >> 2]) | 0, l[c + 16 >> 2] = h(u, m >> 16) + v + (h(u, 65535 & m) >>> 16), v = 16560 + (I << 3) | 0, m = l[4 + (D = 16560 + (D << 3) | 0) >> 2], I = l[v + 4 >> 2] - m | 0, l[c + 12 >> 2] = h(u, I >> 16) + m + (h(u, 65535 & I) >>> 16), D = l[D >> 2], v = l[v >> 2] - D | 0, l[c + 8 >> 2] = h(u, v >> 16) + D + (h(u, 65535 & v) >>> 16);
									break e;
								}
								u = h(D, 12) + 16496 | 0, l[c + 24 >> 2] = l[u + 8 >> 2], v = l[u + 4 >> 2], l[c + 16 >> 2] = l[u >> 2], l[c + 20 >> 2] = v, D = l[4 + (u = 16560 + (D << 3) | 0) >> 2], l[c + 8 >> 2] = l[u >> 2], l[c + 12 >> 2] = D;
							} else l[c + 24 >> 2] = l[4138], u = l[4137], l[c + 16 >> 2] = l[4136], l[c + 20 >> 2] = u, u = l[4149], l[c + 8 >> 2] = l[4148], l[c + 12 >> 2] = u;
							if (u = (0 | (u = E + M | 0)) > 0 ? u : 0, l[e + 24 >> 2] = (0 | u) >= 256 ? 256 : u, D = 0, (0 | z) > 0) for (Z = e + 5098 | 0, M = 16383 & (u = 0 - l[c + 12 >> 2] | 0), T = 16383 & (v = 0 - l[c + 8 >> 2] | 0), N = u << 2 >> 16, x = v << 2 >> 16, m = l[e + 20 >> 2], E = l[e + 16 >> 2]; S = m, u = a[(X = D << 1) + Z >> 1], v = l[c + 16 >> 2], I = 65532 & (v = (h(u, v >> 16) + E | 0) + (h(u, 65535 & v) >> 16) << 2), G = ((S + h(m = v >> 16, x) | 0) + (h(I, x) >> 16) | 0) + (1 + (h(m, T) + (h(I, T) >>> 16 | 0) >> 13) >> 1) | 0, l[e + 16 >> 2] = G, E = l[c + 20 >> 2], m = (h(m, N) + (h(I, N) >> 16) | 0) + (1 + (h(m, M) + (h(I, M) >>> 16 | 0) >> 13) >> 1) | 0, l[e + 20 >> 2] = m, E = G + (h(u, E >> 16) + (h(u, 65535 & E) >> 16) | 0) | 0, l[e + 16 >> 2] = E, I = l[c + 24 >> 2], m = m + ((h(u, 65535 & I) >> 16) + h(u, I >> 16) | 0) | 0, l[e + 20 >> 2] = m, u = v + 16383 >> 14, a[Z + X >> 1] = (0 | v) > 536854528 ? 32767 : (0 | u) <= -32768 ? -32768 : u, (0 | z) != (0 | (D = D + 1 | 0)););
						}
						if (O = c + 32 | 0, z = (s = e + 7180 | 0) + (Ze = W << 2) | 0, I = l[e + 4576 >> 2], D = z + ((m = h(I, 5)) << 2) | 0, !((0 | (u = l[e + 4584 >> 2])) <= 0)) {
							if (Z = 3 & (c = u)) for (v = u; d[D + ((c = v - 1 | 0) << 2) >> 2] = a[5096 + ((v << 1) + e | 0) >> 1], v = c, (0 | Z) != (0 | (C = C + 1 | 0)););
							if (!(u >>> 0 < 4)) for (v = e + 5096 | 0; d[D + ((C = c - 1 | 0) << 2) >> 2] = a[v + (c << 1) >> 1], d[D + ((Z = c - 2 | 0) << 2) >> 2] = a[v + (C << 1) >> 1], d[D + ((C = c - 3 | 0) << 2) >> 2] = a[v + (Z << 1) >> 1], d[D + ((c = c - 4 | 0) << 2) >> 2] = a[v + (C << 1) >> 1], C >>> 0 > 1;);
						}
						d[D >> 2] = d[D >> 2] + P(9.999999974752427e-7), d[(u = z + ((c = u >> 3) + m << 2) | 0) >> 2] = d[u >> 2] + P(9.999999974752427e-7), d[(u = z + (m + (c << 1) << 2) | 0) >> 2] = d[u >> 2] + P(-9.999999974752427e-7), u = z + (m + h(c, 3) << 2) | 0, d[u >> 2] = d[u >> 2] + P(-9.999999974752427e-7), d[(u = z + (m + (c << 2) << 2) | 0) >> 2] = d[u >> 2] + P(9.999999974752427e-7), u = z + h(c + I | 0, 20) | 0, d[u >> 2] = d[u >> 2] + P(9.999999974752427e-7), u = z + (m + h(c, 6) << 2) | 0, d[u >> 2] = d[u >> 2] + P(-9.999999974752427e-7), c = z + (m + h(c, 7) << 2) | 0, d[c >> 2] = d[c >> 2] + P(-9.999999974752427e-7);
						e: if (!l[e + 4680 >> 2]) {
							if (T = o + 8484 | 0, S = o + 5792 | 0, O = X = O - 1744 | 0, (0 | (m = (u = (c = l[e + 4596 >> 2]) + l[e + 4584 >> 2] | 0) + (v = l[e + 4592 >> 2]) | 0)) >= (0 | (D = l[e + 4548 >> 2]))) {
								Xr(X, u = (z + (u << 2) | 0) - (D << 2) | 0, 1, c), u = (C = (c = l[e + 4596 >> 2]) << 2) + u | 0, D = (I = l[e + 4548 >> 2]) - (c << 1) << 2, Xr(Ke(C + X | 0, u, (I << 2) - (c << 3) | 0) + D | 0, u + D | 0, 2, c), IA(c = X + 1664 | 0, X, l[e + 4548 >> 2], l[e + 4648 >> 2] + 1 | 0), y = d[X + 1664 >> 2], d[X + 1664 >> 2] = y + P(P(y * P(.0010000000474974513)) + P(1)), y = rr(u = X + 1536 | 0, c, l[e + 4648 >> 2]), d[T + 704 >> 2] = d[X + 1664 >> 2] / (y > P(1) ? y : P(1)), Qr(c = X + 1600 | 0, u, l[e + 4648 >> 2]), Vr(c, l[e + 4648 >> 2], P(.9900000095367432)), Ee(S, c, z - (v << 2) | 0, m, l[e + 4648 >> 2]);
								r: if (l[e + 4664 >> 2] | !k[e + 4765 | 0]) l[T + 228 >> 2] = 0, l[T + 232 >> 2] = 0, l[T + 236 >> 2] = 0, l[T + 240 >> 2] = 0, l[e + 10060 >> 2] = 0, n[e + 4764 | 0] = 0, a[e + 4762 >> 1] = 0;
								else {
									R = T + 228 | 0, M = e + 4762 | 0, oe = e + 4764 | 0, ie = e + 10060 | 0, m = l[e + 4544 >> 2], L = P(P(l[e + 4652 >> 2]) * P(152587890625e-16)), re = P(P(P(P(l[e + 4712 >> 2]) * P(-.10000000149011612)) * P(30517578125e-15)) + P(P(P(n[e + 4541 | 0] >> 1) * P(-.15000000596046448)) + P(P(P(P(l[e + 4532 >> 2]) * P(-.10000000149011612)) * P(.00390625)) + P(P(P(l[e + 4648 >> 2]) * P(-.004000000189989805)) + P(.6000000238418579))))), G = l[e + 4644 >> 2], N = l[e + 4580 >> 2], O = E = O - 11552 | 0;
									A: {
										i: {
											f: {
												t: {
													n: {
														a: {
															o: {
																s: {
																	c: {
																		if (!((x = l[e + 4576 >> 2]) >>> 0 > 16 | !(1 << x & 69888))) {
																			if ((0 | G) < 0) break c;
																			if (G >>> 0 >= 3) break s;
																			D = (be = h(N, 5) + 20 | 0) << 3, u = h(x, be);
																			u: if (16 != (0 | x)) if (12 != (0 | x)) {
																				if (8 != (0 | x)) break o;
																				if ((0 | N) <= -4) break f;
																				for (c = D; C = (E + 8896 | 0) + ((u = c - 1 | 0) << 1) | 0, y = NA(d[S + (u << 2) >> 2]), v = (0 | (v = P(p(y)) < P(2147483648) ? ~~y : -2147483648)) <= -32768 ? -32768 : v, a[C >> 1] = (0 | v) >= 32767 ? 32767 : v, v = c >>> 0 > 1, c = u, v;);
																			} else {
																				if ((0 | u) > 0) for (c = u; Z = (I = E + 2720 | 0) + ((C = c - 1 | 0) << 1) | 0, y = NA(d[S + (C << 2) >> 2]), v = (0 | (v = P(p(y)) < P(2147483648) ? ~~y : -2147483648)) <= -32768 ? -32768 : v, a[Z >> 1] = (0 | v) >= 32767 ? 32767 : v, I = I + ((c = c - 2 | 0) << 1) | 0, y = NA(d[S + (c << 2) >> 2]), v = (0 | (v = P(p(y)) < P(2147483648) ? ~~y : -2147483648)) <= -32768 ? -32768 : v, a[I >> 1] = (0 | v) >= 32767 ? 32767 : v, C >>> 0 > 1;);
																				for (l[(c = E + 8560 | 0) >> 2] = 0, l[c + 4 >> 2] = 0, l[E + 8552 >> 2] = 0, l[E + 8556 >> 2] = 0, l[E + 8544 >> 2] = 0, l[E + 8548 >> 2] = 0, I = E + 8896 | 0, j = E + 2720 | 0, O = C = O - 1936 | 0, v = l[4 + (c = $ = E + 8544 | 0) >> 2], l[C >> 2] = l[c >> 2], l[C + 4 >> 2] = v, v = l[c + 12 >> 2], l[C + 8 >> 2] = l[c + 8 >> 2], l[C + 12 >> 2] = v, we = c + 16 | 0, fe = a[6256], le = a[6257], Y = a[6255], ee = a[6254], ke = C + 16 | 0;;) {
																					if (sA(we, ke, j, 12504, Z = (0 | u) >= 480 ? 480 : u), (0 | Z) >= 3) for (J = l[(v = C) >> 2], c = Z; W = 32767, Pe = h(ee, J >> 16) + (h(ee, 65535 & J) >> 16) | 0, de = (J = l[v + 4 >> 2]) >> 16, pe = 65535 & J, J = l[v + 8 >> 2], Be = (h(le, 65535 & J) >> 16) + h(le, J >> 16) | 0, he = (J = l[v + 12 >> 2]) >> 16, Ie = 65535 & J, Pe = (0 | (ne = ((((Pe + h(de, Y) | 0) + (h(pe, Y) >> 16) | 0) + Be | 0) + h(he, fe) | 0) + (h(Ie, fe) >> 16) | 0)) <= 2097119 ? (0 | (ne = 1 + (ne >> 5) >> 1)) <= -32768 ? -32768 : ne : 32767, a[I >> 1] = Pe, ne = l[v + 16 >> 2], (0 | (ne = (((Be + ((h(Y, he) + (h(Y, Ie) >> 16) | 0) + h(fe, de) | 0) | 0) + (h(fe, pe) >> 16) | 0) + h(ee, ne >> 16) | 0) + (h(ee, 65535 & ne) >> 16) | 0)) <= 2097119 && (W = (0 | (W = 1 + (ne >> 5) >> 1)) <= -32768 ? -32768 : W), v = v + 12 | 0, a[I + 2 >> 1] = W, I = I + 4 | 0, W = (0 | c) > 5, c = c - 3 | 0, W;);
																					if (!((0 | (u = u - Z | 0)) > 0)) break;
																					v = l[4 + (c = C + (Z << 2) | 0) >> 2], l[C >> 2] = l[c >> 2], l[C + 4 >> 2] = v, v = l[c + 12 >> 2], l[C + 8 >> 2] = l[c + 8 >> 2], l[C + 12 >> 2] = v, j = (Z << 1) + j | 0;
																				}
																				if (u = l[4 + (c = C + (Z << 2) | 0) >> 2], l[$ >> 2] = l[c >> 2], l[$ + 4 >> 2] = u, u = l[c + 12 >> 2], l[$ + 8 >> 2] = l[c + 8 >> 2], l[$ + 12 >> 2] = u, O = C + 1936 | 0, (0 | N) < -3) break u;
																				for (c = D; d[(E + 10176 | 0) + ((u = c - 1 | 0) << 2) >> 2] = a[(E + 8896 | 0) + (u << 1) >> 1], v = c >>> 0 > 1, c = u, v;);
																			}
																			else {
																				if ((0 | u) > 0) for (c = u; Z = (I = E + 2720 | 0) + ((C = c - 1 | 0) << 1) | 0, y = NA(d[S + (C << 2) >> 2]), v = (0 | (v = P(p(y)) < P(2147483648) ? ~~y : -2147483648)) <= -32768 ? -32768 : v, a[Z >> 1] = (0 | v) >= 32767 ? 32767 : v, I = I + ((c = c - 2 | 0) << 1) | 0, y = NA(d[S + (c << 2) >> 2]), v = (0 | (v = P(p(y)) < P(2147483648) ? ~~y : -2147483648)) <= -32768 ? -32768 : v, a[I >> 1] = (0 | v) >= 32767 ? 32767 : v, C >>> 0 > 1;);
																				if (l[E + 8544 >> 2] = 0, l[E + 8548 >> 2] = 0, Ur(E + 8544 | 0, E + 8896 | 0, E + 2720 | 0, u), (0 | N) < -3) break u;
																				for (c = D; d[(E + 10176 | 0) + ((u = c - 1 | 0) << 2) >> 2] = a[(E + 8896 | 0) + (u << 1) >> 1], v = c >>> 0 > 1, c = u, v;);
																			}
																			if (l[E + 8544 >> 2] = 0, l[E + 8548 >> 2] = 0, Ur(E + 8544 | 0, E + 8576 | 0, E + 8896 | 0, D), (0 | N) < -3) break i;
																			for (c = u = be << 2; d[(E + 9536 | 0) + ((D = c - 1 | 0) << 2) >> 2] = a[(E + 8576 | 0) + (D << 1) >> 1], v = c >>> 0 > 1, c = D, v;);
																			if ((0 | N) >= -3) for (c = u; H = d[9528 + (E + (c << 2) | 0) >> 2], y = d[(v = (E + 9536 | 0) + ((D = c - 1 | 0) << 2) | 0) >> 2], C = P(p(y)) < P(2147483648) ? ~~y : -2147483648, H = P(H + P(0 | C)), y = P(32767), H > P(32767) || (y = P(-32768), H < P(-32768) || (y = H)), C = P(p(y)) < P(2147483648) ? ~~y : -2147483648, d[v >> 2] = 0 | C, v = (0 | c) > 2, c = D, v;);
																			if (hr(E + 6160 | 0, 0, h(N, 596)), (0 | N) < 2) break A;
																			for (I = N >>> 1 | 0, C = (E + 9536 | 0) + (u << 2) | 0, c = E + 9856 | 0;;) {
																				if ((u = c + 160 | 0) >>> 0 > C >>> 0) break a;
																				if ((v = c - 32 | 0) >>> 0 < E + 9536 >>> 0) break n;
																				if (C >>> 0 < c + 128 >>> 0) break t;
																				for (Fe(c, c - 288 | 0, E + 5888 | 0, 40, 65), y = d[E + 6144 >> 2], ae = Zr(c, 40) + Zr(v, 40) + 16e4, V = +y, d[E + 6192 >> 2] = d[E + 6192 >> 2] + P((V + V) / ae), c = 9; Z = D = (E + 6160 | 0) + (c << 2) | 0, y = d[D >> 2], me = (V = +d[6176 + (E + (0 - c << 2) | 0) >> 2]) + V, ae += (He = (V = +d[(D = v - 4 | 0) >> 2]) * V) - (V = +d[v + 156 >> 2]) * V, d[Z >> 2] = y + P(me / ae), v = D, 73 != (0 | (c = c + 1 | 0)););
																				if (c = u, (0 | I) == (0 | (F = F + 1 | 0))) break;
																			}
																			break A;
																		}
																		mr(7218, 4269, 112), b();
																	}
																	mr(4570, 4269, 115), b();
																}
																mr(4518, 4269, 116), b();
															}
															mr(7013, 4269, 151), b();
														}
														mr(1239, 4269, 173), b();
													}
													mr(1398, 4269, 178), b();
												}
												mr(1319, 4269, 179), b();
											}
											l[E + 8544 >> 2] = 0, l[E + 8548 >> 2] = 0, Ur(E + 8544 | 0, E + 8576 | 0, E + 8896 | 0, D);
										}
										hr(E + 6160 | 0, 0, h(N, 596));
									}
									for (Z = x << 1, $ = h(x, 5), Y = (fe = h(x, 18)) - 1 | 0, W = N << 2, c = 72; y = d[(u = (E + 6160 | 0) + (c << 2) | 0) >> 2], d[u >> 2] = y + P(P(y * P(0 | c)) * P(-.000244140625)), c >>> 0 >= 9;) y = d[(D = (E + 6160 | 0) + ((u = c - 1 | 0) << 2) | 0) >> 2], d[D >> 2] = y + P(P(y * P(0 | u)) * P(-.000244140625)), c = c - 2 | 0;
									F = E + 6192 | 0, I = E + 5744 | 0, c = 0, D = 0, v = 0;
									A: {
										i: {
											if ((0 | (u = 4 + (G << 1) | 0)) > 0) {
												if (u >>> 0 > 65) break i;
												if (u >>> 0 >= 8) for (C = -8 & u; l[I + (c << 2) >> 2] = c, l[I + ((j = 1 | c) << 2) >> 2] = j, l[I + ((j = 2 | c) << 2) >> 2] = j, l[I + ((j = 3 | c) << 2) >> 2] = j, l[I + ((j = 4 | c) << 2) >> 2] = j, l[I + ((j = 5 | c) << 2) >> 2] = j, l[I + ((j = 6 | c) << 2) >> 2] = j, l[I + ((j = 7 | c) << 2) >> 2] = j, c = c + 8 | 0, (0 | C) != (0 | (D = D + 8 | 0)););
												if (D = 7 & u) for (; l[I + (c << 2) >> 2] = c, c = c + 1 | 0, (0 | D) != (0 | (v = v + 1 | 0)););
												if (D = 1, (0 | u) > 1) for (;;) {
													y = d[F + (D << 2) >> 2], c = D;
													f: {
														for (;;) {
															if (!((H = d[(C = (v = c - 1 | 0) << 2) + F >> 2]) < y)) break f;
															if (d[(j = c << 2) + F >> 2] = H, l[I + j >> 2] = l[C + I >> 2], C = (0 | c) > 1, c = v, !C) break;
														}
														c = 0;
													}
													if (d[(c <<= 2) + F >> 2] = y, l[c + I >> 2] = D, (0 | (D = D + 1 | 0)) == (0 | u)) break;
												}
												if ((0 | u) < 65) for (C = u - 2 | 0, j = (F + (u << 2) | 0) - 4 | 0, v = u;;) {
													if ((y = d[F + (v << 2) >> 2]) > d[j >> 2]) {
														D = c = C;
														f: if (!((0 | u) < 2)) for (;;) {
															if (!((H = d[(D = c << 2) + F >> 2]) < y)) {
																D = c;
																break f;
															}
															if (d[(ee = D + 4 | 0) + F >> 2] = H, l[I + ee >> 2] = l[D + I >> 2], D = -1, ee = (0 | c) > 0, c = c - 1 | 0, !ee) break;
														}
														d[(c = 4 + (D << 2) | 0) + F >> 2] = y, l[c + I >> 2] = v;
													}
													if (65 == (0 | (v = v + 1 | 0))) break;
												}
												break A;
											}
											mr(10250, 4081, 50), b();
										}
										mr(5834, 4081, 52), b();
									}
									A: {
										i: if ((y = d[E + 6192 >> 2]) < P(.20000000298023224)) hr(R, 0, W);
										else {
											f: if (!((0 | G) < -1)) for (y = P(y * L), D = (0 | u) <= 1 ? 1 : u, c = 0;;) {
												if (!(y < d[6192 + ((v = c << 2) + E | 0) >> 2])) {
													u = c;
													break f;
												}
												if (l[(v = v + (E + 5744 | 0) | 0) >> 2] = 16 + (l[v >> 2] << 1), (0 | D) == (0 | (c = c + 1 | 0))) break;
											}
											if (c = 0, (0 | u) > 0) {
												if (hr(E + 5462 | 0, 0, 274), u >>> 0 >= 4) for (I = -4 & u; a[(C = E + 5440 | 0) + (l[(D = c << 2) + (v = E + 5744 | 0) >> 2] << 1) >> 1] = 1, a[C + (l[v + (4 | D) >> 2] << 1) >> 1] = 1, a[C + (l[v + (8 | D) >> 2] << 1) >> 1] = 1, a[C + (l[v + (12 | D) >> 2] << 1) >> 1] = 1, c = c + 4 | 0, (0 | I) != (0 | (K = K + 4 | 0)););
												if (u &= 3) for (v = 0; a[(E + 5440 | 0) + (l[(E + 5744 | 0) + (c << 2) >> 2] << 1) >> 1] = 1, c = c + 1 | 0, (0 | u) != (0 | (v = v + 1 | 0)););
												for (c = 146, K = g[E + 5730 >> 1];;) if (D = g[(u = (v = c << 1) + (E + 5440 | 0) | 0) - 4 >> 1], a[u >> 1] = g[u >> 1] + (D + K | 0), c >>> 0 < 17) {
													for (c = 16; a[(E + 5440 | 0) + ((u = 1 | c) << 1) >> 1] > 0 && (l[(E + 5744 | 0) + (_ << 2) >> 2] = c, _ = _ + 1 | 0), a[(E + 5440 | 0) + ((c = c + 2 | 0) << 1) >> 1] > 0 && (l[(E + 5744 | 0) + (_ << 2) >> 2] = u, _ = _ + 1 | 0), 144 != (0 | c););
													for (c = 146, F = g[E + 5728 >> 1], v = g[E + 5730 >> 1];;) if (D = v + F | 0, v = g[(u = (C = c << 1) + (E + 5440 | 0) | 0) - 6 >> 1], a[u >> 1] = g[u >> 1] + (v + D | 0), c >>> 0 < 17) {
														for (u = 0, c = 16; a[(E + 5440 | 0) + (c << 1) >> 1] > 0 && (a[(E + 5440 | 0) + (u << 1) >> 1] = c - 2, u = u + 1 | 0), 147 != (0 | (D = 1 | c));) a[(E + 5440 | 0) + (D << 1) >> 1] > 0 && (a[(E + 5440 | 0) + (u << 1) >> 1] = D - 2, u = u + 1 | 0), c = c + 2 | 0;
														if (F = 0, hr(E + 6160 | 0, 0, 2384), (0 | N) > 0) for (v = (8 == (0 | x) ? S : E + 10176 | 0) + 640 | 0, D = (0 | u) <= 0;;) {
															if (V = Zr(v, 40), !D) for (me = V + 1, c = 0; y = P(0), (V = jr(I = v - (C = a[(E + 5440 | 0) + (c << 1) >> 1] << 2) | 0, v, 40)) > 0 && (y = P((V + V) / (me + Zr(I, 40)))), d[C + ((E + 6160 | 0) + h(F, 596) | 0) >> 2] = y, (0 | u) != (0 | (c = c + 1 | 0)););
															if (v = v + 160 | 0, (0 | N) == (0 | (F = F + 1 | 0))) break;
														}
														se = P((0 | m) <= 0 ? 0 : 3.32192809488736 * or(+P(0 | (m = 12 == (0 | x) ? (m << 1) / 3 | 0 : m >>> (16 == (0 | x)) | 0))));
														f: {
															if ((0 | _) > 0) {
																for (I = (c = 4 == (0 | N)) ? 18432 : 18394, F = c ? 11 : 3, we = (ne = (le = c & 8 == (0 | x) & (0 | G) > 0) ? 11 : 3) - 7 | 0, ke = -2 & N, de = 1 & N, D = -1, ee = N - 1 | 0, Qe = P(0 | N), ce = P(Qe * re), Ce = P(Qe * P(.20000000298023224)), Ye = P(-Ce), L = P(-1e3), re = P(0), pe = (0 | m) <= 0, m = 0;;) {
																	for (C = l[(E + 5744 | 0) + (te << 2) >> 2], v = 0;;) {
																		if (l[(u = (E + 5840 | 0) + (v << 2) | 0) >> 2] = 0, (0 | N) > 0) {
																			if (c = 0, y = P(0), K = 0, ee) for (; y = P(d[((j = E + 6160 | 0) + h(W = 1 | c, 596) | 0) + (C + n[I + (h(W, F) + v | 0) | 0] << 2) >> 2] + P(d[(j + h(c, 596) | 0) + (C + n[I + (h(c, F) + v | 0) | 0] << 2) >> 2] + y)), c = c + 2 | 0, (0 | ke) != (0 | (K = K + 2 | 0)););
																			de && (y = P(d[((E + 6160 | 0) + h(c, 596) | 0) + (C + n[I + (h(c, F) + v | 0) | 0] << 2) >> 2] + y)), d[u >> 2] = y;
																		}
																		if ((0 | ne) == (0 | (v = v + 1 | 0))) break;
																	}
																	if (y = P(-1e3), K = 0, c = 0, v = 0, u = 0, le) for (; H = d[(W = E + 5840 | 0) + ((Be = 3 | c) << 2) >> 2], j = (ze = d[W + (c << 2) >> 2]) > y, J = (Le = d[W + ((he = 1 | c) << 2) >> 2]) > (y = j ? ze : y), y = (be = (y = (W = (ze = d[W + ((Ie = 2 | c) << 2) >> 2]) > (y = J ? Le : y)) ? ze : y) < H) ? H : y, v = be ? Be : W ? Ie : J ? he : j ? c : v, c = c + 4 | 0, W = (0 | u) != (0 | we), u = u + 4 | 0, W;);
																	for (; y = (u = (H = d[(E + 5840 | 0) + (c << 2) >> 2]) > y) ? H : y, v = u ? c : v, c = c + 1 | 0, 3 != (0 | (K = K + 1 | 0)););
																	if (ze = P(3.32192809488736 * or(+P(0 | C))), H = P(P(Ye * ze) + y), pe || (Le = H, H = P(ze - se), H = P(H * H), H = P(Le - P(P(H * P(Ce * d[ie >> 2])) / P(H + P(.5))))), !(H > L) | !(y > ce) || (m = v, L = H, re = y, D = C), (0 | _) == (0 | (te = te + 1 | 0))) break;
																}
																if (-1 != (0 | D)) break f;
															}
															l[R >> 2] = 0, l[R + 4 >> 2] = 0, l[R + 8 >> 2] = 0, l[R + 12 >> 2] = 0;
															break i;
														}
														d[ie >> 2] = re / Qe;
														f: {
															t: {
																n: {
																	a: {
																		if ((0 | x) <= 8) {
																			if ((0 | N) <= 0) break t;
																			if (C = 1 & N, ee) break a;
																			c = 0;
																			break n;
																		}
																		switch (u = (0 | (c = 12 != (0 | x) ? D << 1 : ((c = h(D << 16 >> 16, 3)) >> 1) + (1 & c) | 0)) > (0 | Z), C = (we = (0 | Z) < (0 | fe)) ? (0 | c) < (0 | fe) ? u ? c : Z : Y : u ? Z : (0 | c) > (0 | Y) ? c : Y, K = 18400, W = 18424, j = 12, te = 12, N - 2 | 0) {
																			default: mr(8716, 4269, 518), b();
																			case 2: W = 18624 + (G << 3) | 0, j = n[G + 18648 | 0], K = 18480, te = 34;
																			case 0:
																		}
																		for (be = (0 | (c = C + 2 | 0)) < (0 | Y) ? c : Y, ke = -2 & j, de = 1 & j, _ = 0, pe = 0 - (D = (0 | (c = C - 2 | 0)) > (0 | Z) ? c : Z) << 2, x = I = S + h(x, 80) | 0;;) {
																			if (Fe(x, (x + pe | 0) - ((Y = n[1 + (c = (_ << 1) + W | 0) | 0]) << 2) | 0, E + 11456 | 0, $, le = 1 + (u = Y - (m = n[0 | c]) | 0) | 0), !((0 | m) > (0 | Y))) {
																				if (F = 0, c = m, v = 0, u >>> 0 >= 3) for (Be = -4 & le, u = 0; ne = (he = E + 11456 | 0) + (Y - c << 2) | 0, d[(J = v << 2) + (ie = E + 2720 | 0) >> 2] = d[ne >> 2], d[ie + (4 | J) >> 2] = d[he + (Y + (-1 ^ c) << 2) >> 2], d[ie + (8 | J) >> 2] = d[ne - 8 >> 2], d[ie + (12 | J) >> 2] = d[ne - 12 >> 2], c = c + 4 | 0, v = v + 4 | 0, (0 | Be) != (0 | (u = u + 4 | 0)););
																				if (u = 3 & le) for (; d[(E + 2720 | 0) + (v << 2) >> 2] = d[(E + 11456 | 0) + (Y - c << 2) >> 2], c = c + 1 | 0, v = v + 1 | 0, (0 | u) != (0 | (F = F + 1 | 0)););
																			}
																			if (!((0 | j) <= 0)) {
																				if (F = h(_, 680), Y = h(_, te), J = (E + 2720 | 0) - (m << 2) | 0, c = 0, u = 0, 1 != (0 | j)) for (; m = J + (n[(c + Y | 0) + K | 0] << 2) | 0, ie = l[m + 4 >> 2], v = E + (F + h(c, 20) | 0) | 0, l[v >> 2] = l[m >> 2], l[v + 4 >> 2] = ie, l[v + 16 >> 2] = l[m + 16 >> 2], ie = l[m + 12 >> 2], l[v + 8 >> 2] = l[m + 8 >> 2], l[v + 12 >> 2] = ie, v = E + (F + h(m = 1 | c, 20) | 0) | 0, m = J + (n[(m + Y | 0) + K | 0] << 2) | 0, l[v + 16 >> 2] = l[m + 16 >> 2], ie = l[m + 12 >> 2], l[v + 8 >> 2] = l[m + 8 >> 2], l[v + 12 >> 2] = ie, ie = l[m + 4 >> 2], l[v >> 2] = l[m >> 2], l[v + 4 >> 2] = ie, c = c + 2 | 0, (0 | ke) != (0 | (u = u + 2 | 0)););
																				de && (u = E + (F + h(c, 20) | 0) | 0, c = J + (n[(c + Y | 0) + K | 0] << 2) | 0, v = l[c + 4 >> 2], l[u >> 2] = l[c >> 2], l[u + 4 >> 2] = v, l[u + 16 >> 2] = l[c + 16 >> 2], v = l[c + 12 >> 2], l[u + 8 >> 2] = l[c + 8 >> 2], l[u + 12 >> 2] = v);
																			}
																			if (x = ($ << 2) + x | 0, (0 | N) == (0 | (_ = _ + 1 | 0))) break;
																		}
																		switch (K = 18400, x = 18424, _ = 12, F = 12, N - 2 | 0) {
																			default: mr(8716, 4269, 584), b();
																			case 2: x = 18624 + (G << 3) | 0, _ = n[G + 18648 | 0], K = 18480, F = 34;
																			case 0:
																		}
																		for (ie = -2 & _, le = 1 & _, W = 0, v = I;;) {
																			if (ae = Zr(m = v - ((u = n[0 | (c = (W << 1) + x | 0)]) + D << 2) | 0, $) + .001, d[E + 11456 >> 2] = ae, (0 | (c = n[c + 1 | 0])) > (0 | u)) for (j = c - u | 0, c = 1; ae = (me = (V = +d[m - (Y = c << 2) >> 2]) * V) + (ae - (V = +d[m + ($ - c << 2) >> 2]) * V), d[Y + (E + 11456 | 0) >> 2] = ae, Y = (0 | c) == (0 | j), c = c + 1 | 0, !Y;);
																			if (!((0 | _) <= 0)) {
																				if (Y = h(W, 680), te = h(W, F), J = (E + 11456 | 0) - (u << 2) | 0, c = 0, u = 0, 1 != (0 | _)) for (; m = J + (n[(c + te | 0) + K | 0] << 2) | 0, ke = l[m + 4 >> 2], j = (ne = E + 2720 | 0) + (Y + h(c, 20) | 0) | 0, l[j >> 2] = l[m >> 2], l[j + 4 >> 2] = ke, l[j + 16 >> 2] = l[m + 16 >> 2], ke = l[m + 12 >> 2], l[j + 8 >> 2] = l[m + 8 >> 2], l[j + 12 >> 2] = ke, m = ne + (Y + h(j = 1 | c, 20) | 0) | 0, j = J + (n[(j + te | 0) + K | 0] << 2) | 0, l[m + 16 >> 2] = l[j + 16 >> 2], ne = l[j + 12 >> 2], l[m + 8 >> 2] = l[j + 8 >> 2], l[m + 12 >> 2] = ne, ne = l[j + 4 >> 2], l[m >> 2] = l[j >> 2], l[m + 4 >> 2] = ne, c = c + 2 | 0, (0 | ie) != (0 | (u = u + 2 | 0)););
																				le && (u = E + 2720 + (Y + h(c, 20)) | 0, c = J + (n[(c + te | 0) + K | 0] << 2) | 0, m = l[c + 4 >> 2], l[u >> 2] = l[c >> 2], l[u + 4 >> 2] = m, l[u + 16 >> 2] = l[c + 16 >> 2], m = l[c + 12 >> 2], l[u + 8 >> 2] = l[c + 8 >> 2], l[u + 12 >> 2] = m);
																			}
																			if (v = ($ << 2) + v | 0, (0 | N) == (0 | (W = W + 1 | 0))) break;
																		}
																		if (4 == (0 | N) ? (W = n[G + 18648 | 0], _ = 18480, v = 34) : (_ = 18400, W = 12, v = 12), V = Zr(I, h(N, $)), m = 0, (0 | D) <= (0 | be)) for (me = V + 1, G = -2 & N, j = 1 & N, L = P(P(-.05000000074505806) / P(0 | C)), $ = 1 + (be - D | 0) | 0, H = P(-1e3), K = 0;;) {
																			if (u = 0, (0 | W) > 0) for (;;) {
																				if (y = P(0), !((0 | N) <= 0)) {
																					if (ae = 0, c = 0, V = me, F = 0, ee) for (; x = K << 2, I = h(u, 20), Y = h(c, 680), V += +d[x + (I + (Y + (te = E + 2720 | 0) | 0) | 0) >> 2], ke = te, te = h(1 | c, 680), V += +d[x + (I + (ke + te | 0) | 0) >> 2], ae = ae + +d[x + (I + (E + Y | 0) | 0) >> 2] + +d[x + (I + (E + te | 0) | 0) >> 2], c = c + 2 | 0, (0 | G) != (0 | (F = F + 2 | 0)););
																					j && (x = K << 2, I = h(u, 20), c = h(c, 680), V += +d[x + (I + (c + (E + 2720 | 0) | 0) | 0) >> 2], ae += +d[x + (I + (c + E | 0) | 0) >> 2]), ae > 0 && (y = P(P(P(L * P(0 | u)) + P(1)) * P((ae + ae) / V)));
																				}
																				if (!(y > H) | (0 | fe) <= (n[u + 18480 | 0] + D | 0) || (H = y, C = D, m = u), (0 | W) == (0 | (u = u + 1 | 0))) break;
																			}
																			if (D = D + 1 | 0, (0 | $) == (0 | (K = K + 1 | 0))) break;
																		}
																		if ((0 | N) > 0) for (u = we ? Z : fe, D = (0 | Z) > (0 | fe) ? Z : fe, c = 0; I = n[(h(c, v) + m | 0) + _ | 0] + C | 0, l[R + (c << 2) >> 2] = (0 | D) < (0 | I) ? D : (0 | u) < (0 | I) ? I : u, (0 | N) != (0 | (c = c + 1 | 0)););
																		c = C - Z | 0;
																		break f;
																	}
																	for (Z = -2 & N, c = 0, v = 0; u = (0 | (u = n[I + (h(c, F) + m | 0) | 0] + D | 0)) <= 16 ? 16 : u, l[R + (c << 2) >> 2] = (0 | u) >= 144 ? 144 : u, u = (0 | (u = n[I + (h(N = 1 | c, F) + m | 0) | 0] + D | 0)) <= 16 ? 16 : u, l[R + (N << 2) >> 2] = (0 | u) >= 144 ? 144 : u, c = c + 2 | 0, (0 | Z) != (0 | (v = v + 2 | 0)););
																}
																C && (u = R + (c << 2) | 0, c = (0 | (c = n[I + (h(c, F) + m | 0) | 0] + D | 0)) <= 16 ? 16 : c, l[u >> 2] = (0 | c) >= 144 ? 144 : c);
															}
															c = D - 16 | 0;
														}
														if (a[M >> 1] = c, n[0 | oe] = m, c = 0, a[M >> 1] >= 0) break A;
														mr(10332, 4269, 474), b();
													} else u = v + F | 0, C = (D = C + (E + 5440 | 0) | 0) - 2 | 0, F = g[D - 8 >> 1], a[C >> 1] = g[C >> 1] + (u + F | 0), c = c - 2 | 0;
												} else v = (u = v + (E + 5440 | 0) | 0) - 2 | 0, K = g[u - 6 >> 1], a[v >> 1] = g[v >> 1] + (D + K | 0), c = c - 2 | 0;
											}
											mr(10129, 4269, 241), b();
										}
										l[ie >> 2] = 0, a[M >> 1] = 0, n[0 | oe] = 0, c = 1;
									}
									if (O = E + 11552 | 0, !c) {
										n[e + 4765 | 0] = 2;
										break r;
									}
									n[e + 4765 | 0] = 1;
								}
								O = X + 1744 | 0;
							} else mr(2195, 4103, 59), b();
							if (v = I = S + Ze | 0, K = 0, O = M = O - 1184 | 0, C = l[e + 4600 >> 2], c = l[e + 4716 >> 2], y = P(P(P(l[e + 4700 >> 2] + l[e + 4696 >> 2] | 0) * P(.5)) * P(30517578125e-15)), d[T + 696 >> 2] = y, H = P(0 | c), re = P(H * P(.0078125)), L = P(1 / (_e(+P(P(re + P(-20)) * P(-.25))) + 1)), d[T + 700 >> 2] = L, l[e + 4676 >> 2] || (se = P(P(P(y * P(.5)) + P(.5)) * P(L * P(-2))), L = P(P(P(l[e + 4532 >> 2]) * P(-.00390625)) + P(1)), re = P(P(P(se * L) * L) + re)), D = z, 2 != k[e + 4765 | 0]) {
								if (se = P(P(P(P(H * P(-.4000000059604645)) * P(.0078125)) + P(6)) * P(P(1) - y)), c = l[e + 4580 >> 2], u = (0 | h(c << 16 >> 16, 5)) / 2 | 0, c << 16 <= 0) L = P(0);
								else for (z = (0 | u) <= 1 ? 1 : u, m = l[e + 4576 >> 2] << 1, Qe = P(0 | m), y = P(0), c = 0, Z = m << 2, L = P(0); H = P(3.32192809488736 * or(+P(Qe + P(Zr(v, m))))), L = P(L + P(c ? p(P(H - y)) : -0)), v = v + Z | 0, y = H, (0 | z) != (0 | (c = c + 1 | 0)););
								Qe = P(se + re), P(P(u - 1 | 0) * P(.6000000238418579)) < L ? n[e + 4766 | 0] = 0 : n[e + 4766 | 0] = 1;
							} else n[e + 4766 | 0] = 0, y = d[e + 10060 >> 2], Qe = P(P(y + y) + re);
							if ((0 | (c = l[e + 4580 >> 2])) <= 0) u = 0;
							else {
								for (N = D - (C << 2) | 0, y = P(d[T + 704 >> 2] * P(.0010000000474974513)), Ye = P(P(.9399999976158142) / P(P(y * y) + P(1))), se = P(P(d[T + 700 >> 2] * P(.009999999776482582)) + P(P(l[e + 4672 >> 2]) * P(152587890625e-16))), ce = P(P(1) - P(se * se)), H = P(-se);;) {
									u = M + 224 | 0, v = l[e + 4576 >> 2], m = h(v, 3), Xr(u, N, 1, c = (l[e + 4604 >> 2] - m | 0) / 2 | 0), Ke((C = c << 2) + u | 0, C + N | 0, h(v, 12)), Xr((v = u) + (u = c + m << 2) | 0, u + N | 0, 2, c), _ = l[e + 4588 >> 2], v = l[e + 4636 >> 2], C = l[e + 4604 >> 2];
									r: {
										if (l[e + 4672 >> 2] > 0) {
											if (m = 0, V = 0, O = c = O - 416 | 0, hr(c + 208 | 0, 0, 200), u = hr(c, 0, 200), !(1 & v)) {
												if ((0 | C) > 0) for (x = M + 224 | 0, z = (c = v << 3) + u | 0, F = c + (u + 208 | 0) | 0, He = +se, W = (0 | v) <= 0;;) {
													if (ae = +d[x + (m << 2) >> 2], c = 0, !W) for (; xe = w[(G = (X = 8 | (Z = c << 3)) + (E = u + 208 | 0) | 0) >> 3], w[E + Z >> 3] = ae, me = w[E + ((c = c + 2 | 0) << 3) >> 3], qe = w[u + 208 >> 3], V = He * (xe - ae) + V, w[G >> 3] = V, w[(Z = u + Z | 0) >> 3] = qe * ae + w[Z >> 3], w[(Z = u + X | 0) >> 3] = w[u + 208 >> 3] * V + w[Z >> 3], ae = xe + He * (me - V), V = me, (0 | c) < (0 | v););
													if (w[F >> 3] = ae, V = w[u + 208 >> 3], w[z >> 3] = V * ae + w[z >> 3], (0 | C) == (0 | (m = m + 1 | 0))) break;
												}
												if (m = M + 112 | 0, c = 0, !((0 | v) < 0)) {
													if (C = 3 & (z = v + 1 | 0), v >>> 0 >= 3) for (z &= -4, v = 0; d[m + (c << 2) >> 2] = w[u + (c << 3) >> 3], d[m + ((Z = 1 | c) << 2) >> 2] = w[u + (Z << 3) >> 3], d[m + ((Z = 2 | c) << 2) >> 2] = w[u + (Z << 3) >> 3], d[m + ((Z = 3 | c) << 2) >> 2] = w[u + (Z << 3) >> 3], c = c + 4 | 0, (0 | z) != (0 | (v = v + 4 | 0)););
													if (C) for (v = 0; d[m + (c << 2) >> 2] = w[u + (c << 3) >> 3], c = c + 1 | 0, (0 | C) != (0 | (v = v + 1 | 0)););
												}
												O = u + 416 | 0;
												break r;
											}
											mr(10981, 4229, 49), b();
										}
										IA(M + 112 | 0, M + 224 | 0, C, v + 1 | 0);
									}
									if (y = d[M + 112 >> 2], d[M + 112 >> 2] = y + P(P(y * P(29999999242136255e-21)) + P(1)), y = rr(M, M + 112 | 0, l[e + 4636 >> 2]), Qr(z = 244 + (T + h(K, 96) | 0) | 0, M, l[e + 4636 >> 2]), m = T + (K << 2) | 0, y = P(Q(y)), d[m >> 2] = y, u = l[e + 4636 >> 2], l[e + 4672 >> 2] > 0) {
										if (L = d[(z + (u << 2) | 0) - 4 >> 2], !((0 | u) < 2)) {
											if (E = 0, c = v = u - 2 | 0, C = u - 1 & 3) for (; L = P(P(H * L) + d[z + (c << 2) >> 2]), c = c - 1 | 0, (0 | C) != (0 | (E = E + 1 | 0)););
											if (!(v >>> 0 < 3)) for (; v = z + (c << 2) | 0, L = P(H * P(P(H * P(P(H * P(P(H * L) + d[v >> 2])) + d[v - 4 >> 2])) + d[v - 8 >> 2])), L = P(L + d[z + ((v = c - 3 | 0) << 2) >> 2]), c = c - 4 | 0, v;);
										}
										d[m >> 2] = y * P(P(1) / P(P(se * L) + P(1)));
									}
									$ = _ << 2, Vr(z, u, Ye), Z = l[e + 4636 >> 2];
									r: if (l[e + 4672 >> 2] > 0) {
										if (u = Z - 1 | 0, !(X = (0 | Z) < 2)) {
											if (L = d[z + (u << 2) >> 2], E = 0, v = 3 & (c = u)) for (; m = z + ((c = c - 1 | 0) << 2) | 0, L = P(P(H * L) + d[m >> 2]), d[m >> 2] = L, (0 | v) != (0 | (E = E + 1 | 0)););
											if (!(Z - 2 >>> 0 < 3)) for (; m = (v = z + (c << 2) | 0) - 4 | 0, y = P(P(H * L) + d[m >> 2]), d[m >> 2] = y, v = v - 8 | 0, y = P(P(H * y) + d[v >> 2]), d[v >> 2] = y, m = z + ((v = c - 3 | 0) << 2) | 0, y = P(P(H * y) + d[m >> 2]), d[m >> 2] = y, m = z + ((c = c - 4 | 0) << 2) | 0, L = P(P(H * y) + d[m >> 2]), d[m >> 2] = L, v >>> 0 > 1;);
										}
										if (m = (0 | Z) <= 0) break r;
										if (y = P(ce / P(P(se * d[z >> 2]) + P(1))), C = 0, c = 0, !(_ = Z >>> 0 < 4)) for (x = -4 & Z, E = 0; d[(F = (v = c << 2) + z | 0) >> 2] = y * d[F >> 2], d[(F = z + (4 | v) | 0) >> 2] = y * d[F >> 2], d[(F = z + (8 | v) | 0) >> 2] = y * d[F >> 2], d[(v = z + (12 | v) | 0) >> 2] = y * d[v >> 2], c = c + 4 | 0, (0 | x) != (0 | (E = E + 4 | 0)););
										if (v = 3 & Z) for (; d[(E = z + (c << 2) | 0) >> 2] = y * d[E >> 2], c = c + 1 | 0, (0 | v) != (0 | (C = C + 1 | 0)););
										if (m) break r;
										for (fe = z + (u << 2) | 0, x = -4 & Z, G = 3 & u, Y = -2 & u, te = 1 & u, S = Z - 2 | 0, F = 0, E = 0;;) {
											if (L = P(-1), c = 0, C = 0, !_) for (; m = (re = P(p(d[z + (c << 2) >> 2]))) > L, W = (Ce = P(p(d[z + ((ee = 1 | c) << 2) >> 2]))) > (L = m ? re : L), R = (re = P(p(d[z + ((J = 2 | c) << 2) >> 2]))) > (L = W ? Ce : L), L = (j = (Ce = P(p(d[z + ((ie = 3 | c) << 2) >> 2]))) > (L = R ? re : L)) ? Ce : L, E = j ? ie : R ? J : W ? ee : m ? c : E, c = c + 4 | 0, (0 | x) != (0 | (C = C + 4 | 0)););
											if (C = 0, v) for (; L = (m = (re = P(p(d[z + (c << 2) >> 2]))) > L) ? re : L, E = m ? c : E, c = c + 1 | 0, (0 | v) != (0 | (C = C + 1 | 0)););
											if (L <= P(3.999000072479248)) break r;
											if (!X) {
												if (re = d[z >> 2], m = 0, C = 1, S) for (; Ce = d[(c = z + (C << 2) | 0) >> 2], d[c - 4 >> 2] = P(se * Ce) + re, re = d[c + 4 >> 2], d[c >> 2] = Ce + P(se * re), C = C + 2 | 0, (0 | Y) != (0 | (m = m + 2 | 0)););
												te && (d[(c = z + (C << 2) | 0) - 4 >> 2] = P(se * d[c >> 2]) + re);
											}
											if (y = P(P(1) / y), m = 0, c = 0, C = 0, !_) for (; d[(R = (W = c << 2) + z | 0) >> 2] = y * d[R >> 2], d[(R = z + (4 | W) | 0) >> 2] = y * d[R >> 2], d[(R = z + (8 | W) | 0) >> 2] = y * d[R >> 2], d[(W = z + (12 | W) | 0) >> 2] = y * d[W >> 2], c = c + 4 | 0, (0 | x) != (0 | (C = C + 4 | 0)););
											if (v) for (; d[(C = z + (c << 2) | 0) >> 2] = y * d[C >> 2], c = c + 1 | 0, (0 | v) != (0 | (m = m + 1 | 0)););
											if (Vr(z, Z, P(P(.9900000095367432) - P(P(P(P(P(0 | F) * P(.10000000149011612)) + P(.800000011920929)) * P(L + P(-3.999000072479248))) / P(L * P(E + 1 | 0))))), !X) {
												if (L = d[fe >> 2], C = 0, c = u, G) for (; m = z + ((c = c - 1 | 0) << 2) | 0, L = P(P(H * L) + d[m >> 2]), d[m >> 2] = L, (0 | G) != (0 | (C = C + 1 | 0)););
												if (!(S >>> 0 < 3)) for (; C = (m = z + (c << 2) | 0) - 4 | 0, y = P(P(H * L) + d[C >> 2]), d[C >> 2] = y, m = m - 8 | 0, y = P(P(H * y) + d[m >> 2]), d[m >> 2] = y, C = z + ((m = c - 3 | 0) << 2) | 0, y = P(P(H * y) + d[C >> 2]), d[C >> 2] = y, C = z + ((c = c - 4 | 0) << 2) | 0, L = P(P(H * y) + d[C >> 2]), d[C >> 2] = L, m >>> 0 > 1;);
											}
											if (y = P(ce / P(P(se * d[z >> 2]) + P(1))), m = 0, c = 0, C = 0, !_) for (; d[(R = (W = c << 2) + z | 0) >> 2] = y * d[R >> 2], d[(R = z + (4 | W) | 0) >> 2] = y * d[R >> 2], d[(R = z + (8 | W) | 0) >> 2] = y * d[R >> 2], d[(W = z + (12 | W) | 0) >> 2] = y * d[W >> 2], c = c + 4 | 0, (0 | x) != (0 | (C = C + 4 | 0)););
											if (v) for (; d[(C = z + (c << 2) | 0) >> 2] = y * d[C >> 2], c = c + 1 | 0, (0 | v) != (0 | (m = m + 1 | 0)););
											if (10 == (0 | (F = F + 1 | 0))) break;
										}
									} else if (!((0 | Z) <= 0)) for (W = -4 & Z, u = 3 & Z, v = 0, E = 0;;) {
										if (L = P(-1), c = 0, m = 0, Z >>> 0 >= 4) for (; C = (y = P(p(d[z + (c << 2) >> 2]))) > L, _ = (re = P(p(d[z + ((X = 1 | c) << 2) >> 2]))) > (y = C ? y : L), x = (L = P(p(d[z + ((G = 2 | c) << 2) >> 2]))) > (y = _ ? re : y), L = (F = (re = P(p(d[z + ((S = 3 | c) << 2) >> 2]))) > (y = x ? L : y)) ? re : y, E = F ? S : x ? G : _ ? X : C ? c : E, c = c + 4 | 0, (0 | W) != (0 | (m = m + 4 | 0)););
										if (m = 0, u) for (; L = (C = (y = P(p(d[z + (c << 2) >> 2]))) > L) ? y : L, E = C ? c : E, c = c + 1 | 0, (0 | u) != (0 | (m = m + 1 | 0)););
										if (L <= P(3.999000072479248)) break r;
										if (Vr(z, Z, P(P(.9900000095367432) - P(P(P(P(P(0 | v) * P(.10000000149011612)) + P(.800000011920929)) * P(L + P(-3.999000072479248))) / P(L * P(E + 1 | 0))))), 10 == (0 | (v = v + 1 | 0))) break;
									}
									if (N = N + $ | 0, !((0 | (c = l[e + 4580 >> 2])) > (0 | (K = K + 1 | 0)))) break;
								}
								if (u = 0, V = Je(+P(Qe * P(-.1599999964237213))), !((0 | c) <= 0)) {
									if (y = P(V), m = 0, v = 0, c >>> 0 >= 4) for (z = -4 & c, C = 0; d[(Z = (u = v << 2) + T | 0) >> 2] = P(d[Z >> 2] * y) + P(1.2483305931091309), d[(Z = T + (4 | u) | 0) >> 2] = P(d[Z >> 2] * y) + P(1.2483305931091309), d[(Z = T + (8 | u) | 0) >> 2] = P(d[Z >> 2] * y) + P(1.2483305931091309), d[(u = T + (12 | u) | 0) >> 2] = P(d[u >> 2] * y) + P(1.2483305931091309), v = v + 4 | 0, (0 | z) != (0 | (C = C + 4 | 0)););
									if (u = (0 | c) > 0, C = 3 & c) for (; d[(z = T + (v << 2) | 0) >> 2] = P(d[z >> 2] * y) + P(1.2483305931091309), v = v + 1 | 0, (0 | C) != (0 | (m = m + 1 | 0)););
								}
							}
							L = P(l[e + 4532 >> 2]), H = P(P(L * P(.00390625)) * P(P(P(P(P(P(l[e + 4696 >> 2]) * P(30517578125e-15)) + P(-1)) * P(.5)) + P(1)) * P(4)));
							r: {
								if (2 != (0 | (N = k[e + 4765 | 0]))) {
									if (L = P(P(1.2999999523162842) / P(l[e + 4576 >> 2])), y = P(L + P(-1)), d[T + 628 >> 2] = y, d[T + 644 >> 2] = P(P(1) - L) + P(P(H * L) * P(-.6000000238418579)), (0 | c) < 2) {
										re = P(-.25), y = P(0);
										break r;
									}
									if (Z = 3 & (m = c - 1 | 0), v = 1, c - 2 >>> 0 >= 3) for (K = -4 & m, E = 0, m = T + 628 | 0, C = T + 644 | 0; d[(z = v << 2) + m >> 2] = y, d[C + z >> 2] = d[T + 644 >> 2], d[(_ = z + 4 | 0) + m >> 2] = y, d[C + _ >> 2] = d[T + 644 >> 2], d[(_ = z + 8 | 0) + m >> 2] = y, d[C + _ >> 2] = d[T + 644 >> 2], d[(z = z + 12 | 0) + m >> 2] = y, d[C + z >> 2] = d[T + 644 >> 2], v = v + 4 | 0, (0 | K) != (0 | (E = E + 4 | 0)););
									if (re = P(-.25), Z) for (E = 0, m = T + 644 | 0; d[628 + ((C = v << 2) + T | 0) >> 2] = y, d[C + m >> 2] = d[T + 644 >> 2], v = v + 1 | 0, (0 | Z) != (0 | (E = E + 1 | 0)););
								} else {
									if (u) for (re = P(P(.20000000298023224) / P(l[e + 4576 >> 2])), v = 0; m = T + (v << 2) | 0, y = P(re + P(P(3) / P(l[m + 228 >> 2]))), d[m + 628 >> 2] = y + P(-1), d[m + 644 >> 2] = P(P(1) - y) - P(y * H), (0 | (v = v + 1 | 0)) != (0 | c););
									re = P(P(P(L * P(-.26249998807907104)) * P(.00390625)) + P(-.25));
								}
								y = P(0), 2 == (0 | N) && (y = P(P(P(P(P(1) - P(P(P(1) - d[T + 700 >> 2]) * d[T + 696 >> 2])) * P(.20000000298023224)) + P(.30000001192092896)) * P(Q(d[e + 10060 >> 2]))));
							}
							if (u) for (v = 0; H = d[e + 7172 >> 2], H = P(P(P(y - H) * P(.4000000059604645)) + H), d[e + 7172 >> 2] = H, d[676 + (u = T + (v << 2) | 0) >> 2] = H, H = d[e + 7176 >> 2], H = P(P(P(re - H) * P(.4000000059604645)) + H), d[e + 7176 >> 2] = H, d[u + 660 >> 2] = H, (0 | (v = v + 1 | 0)) != (0 | c););
							K = e + 4736 | 0, c = I, x = D, _ = i, C = 0, E = 0, m = 0, D = 0, O = Z = (O = M + 1184 | 0) - 2064 | 0, l[(i = Z + 1560 | 0) >> 2] = 0, l[i + 4 >> 2] = 0, l[(i = Z + 1552 | 0) >> 2] = 0, l[i + 4 >> 2] = 0, l[Z + 1544 >> 2] = 0, l[Z + 1548 >> 2] = 0, l[Z + 1536 >> 2] = 0, l[Z + 1540 >> 2] = 0;
							r: {
								A: {
									i: {
										if ((0 | (u = l[e + 4580 >> 2])) > 0) {
											if (1 != (0 | u)) for (v = -2 & u; d[(i = C << 2) + (I = Z + 1568 | 0) >> 2] = P(1) / d[i + T >> 2], d[(i |= 4) + I >> 2] = P(1) / d[i + T >> 2], C = C + 2 | 0, (0 | v) != (0 | (m = m + 2 | 0)););
											if (1 & u && (d[(i = C << 2) + (Z + 1568 | 0) >> 2] = P(1) / d[i + T >> 2]), 2 == k[e + 4765 | 0]) break i;
											if ((0 | u) <= 0) break A;
											for (C = x - ((z = l[e + 4640 >> 2]) << 2) | 0, D = l[e + 4588 >> 2], m = 0, c = Z;;) {
												if (y = d[(Z + 1568 | 0) + (m << 2) >> 2], I = 0, D = 65532 & (i = D + z | 0)) for (; d[(u = I << 2) + c >> 2] = d[u + C >> 2] * y, d[(v = 4 | u) + c >> 2] = d[v + C >> 2] * y, d[(v = 8 | u) + c >> 2] = d[v + C >> 2] * y, d[(u |= 12) + c >> 2] = d[u + C >> 2] * y, D >>> 0 > (I = I + 4 | 0) >>> 0;);
												if (!((0 | i) <= (0 | I))) {
													if (u = i + (-1 ^ I) | 0, D = i - I & 3) for (z = 0; d[(v = I << 2) + c >> 2] = d[v + C >> 2] * y, I = I + 1 | 0, (0 | D) != (0 | (z = z + 1 | 0)););
													if (!(u >>> 0 < 3)) for (; d[(u = I << 2) + c >> 2] = d[u + C >> 2] * y, d[(D = u + 4 | 0) + c >> 2] = d[C + D >> 2] * y, d[(D = u + 8 | 0) + c >> 2] = d[C + D >> 2] * y, d[(u = u + 12 | 0) + c >> 2] = d[u + C >> 2] * y, (0 | i) != (0 | (I = I + 4 | 0)););
												}
												if (C = ((D = l[e + 4588 >> 2]) << 2) + C | 0, c = ((z = l[e + 4640 >> 2]) + D << 2) + c | 0, !((0 | (u = l[e + 4580 >> 2])) > (0 | (m = m + 1 | 0)))) break;
											}
											break A;
										}
										if (2 != k[e + 4765 | 0]) break A;
									}
									if ((l[T + 228 >> 2] + 2 | 0) <= (l[e + 4592 >> 2] - l[e + 4640 >> 2] | 0)) {
										if (M = v = Z + 1664 | 0, N = C = Z + 1584 | 0, X = oe = T + 228 | 0, i = l[e + 4588 >> 2], (0 | u) > 0) for (G = i + 5 | 0;;) {
											for (F = 4, V = Zr(z = 16 + (m = S = (-2 - l[X + (E << 2) >> 2] << 2) + c | 0) | 0, i), d[M >> 2] = V, I = 1; y = d[z - (I << 2) >> 2], H = P(y * y), y = d[z + (i - I << 2) >> 2], V += +P(H - P(y * y)), d[h(I, 24) + M >> 2] = V, 5 != (0 | (I = I + 1 | 0)););
											for (W = m + 12 | 0, m = 1;;) {
												if (V = jr(z, W, i), y = P(V), d[h(m, 20) + M >> 2] = y, d[(m << 2) + M >> 2] = y, I = 1, (5 - m | 0) >= 2) for (; R = m + I | 0, y = P(d[z - (j = I << 2) >> 2] * d[W - j >> 2]), V += +P(y - P(d[(j = i - I << 2) + W >> 2] * d[z + j >> 2])), y = P(V), d[(h(R, 5) + I << 2) + M >> 2] = y, d[(R + h(I, 5) << 2) + M >> 2] = y, (0 | F) != (0 | (I = I + 1 | 0)););
												if (F = F - 1 | 0, W = W - 4 | 0, 5 == (0 | (m = m + 1 | 0))) break;
											}
											for (I = 0, m = S + 16 | 0; tr = (I << 2) + N | 0, nr = P(jr(m, c, i)), d[tr >> 2] = nr, m = m - 4 | 0, 5 != (0 | (I = I + 1 | 0)););
											if (y = P(Zr(c, G)), H = P(P(P(d[M >> 2] + d[M + 96 >> 2]) * P(.014999999664723873)) + P(1)), Nr(M, y = P(P(1) / (y > H ? y : H)), 25), Nr(N, y, 5), N = N + 20 | 0, M = M + 100 | 0, c = (i << 2) + c | 0, (0 | (E = E + 1 | 0)) == (0 | u)) break;
										}
										if (be = l[e + 4588 >> 2], m = 0, O = i = O - 528 | 0, E = l[e + 4580 >> 2], z = 3 & (c = (0 | (c = h(E, 25))) <= 1 ? 1 : c), I = 0, c - 1 >>> 0 >= 3) for (N = 2147483644 & c; X = (c = I << 2) + (u = i + 80 | 0) | 0, y = NA(P(d[c + v >> 2] * P(131072))), M = P(p(y)) < P(2147483648) ? ~~y : -2147483648, l[X >> 2] = M, X = (M = 4 | c) + u | 0, y = NA(P(d[v + M >> 2] * P(131072))), M = P(p(y)) < P(2147483648) ? ~~y : -2147483648, l[X >> 2] = M, X = (M = 8 | c) + u | 0, y = NA(P(d[v + M >> 2] * P(131072))), M = P(p(y)) < P(2147483648) ? ~~y : -2147483648, l[X >> 2] = M, u = (c |= 12) + u | 0, y = NA(P(d[c + v >> 2] * P(131072))), c = P(p(y)) < P(2147483648) ? ~~y : -2147483648, l[u >> 2] = c, I = I + 4 | 0, (0 | N) != (0 | (D = D + 4 | 0)););
										if (z) for (; u = (c = I << 2) + (i + 80 | 0) | 0, y = NA(P(d[c + v >> 2] * P(131072))), c = P(p(y)) < P(2147483648) ? ~~y : -2147483648, l[u >> 2] = c, I = I + 1 | 0, (0 | z) != (0 | (m = m + 1 | 0)););
										if (u = 3 & (G = (0 | (c = h(E, 5))) <= 1 ? 1 : c), D = 0, I = 0, (le = G - 1 | 0) >>> 0 >= 3) for (z = 2147483644 & G, m = 0; N = (c = I << 2) + i | 0, y = NA(P(d[c + C >> 2] * P(131072))), v = P(p(y)) < P(2147483648) ? ~~y : -2147483648, l[N >> 2] = v, N = (v = 4 | c) + i | 0, y = NA(P(d[v + C >> 2] * P(131072))), v = P(p(y)) < P(2147483648) ? ~~y : -2147483648, l[N >> 2] = v, N = (v = 8 | c) + i | 0, y = NA(P(d[v + C >> 2] * P(131072))), v = P(p(y)) < P(2147483648) ? ~~y : -2147483648, l[N >> 2] = v, v = (c |= 12) + i | 0, y = NA(P(d[c + C >> 2] * P(131072))), c = P(p(y)) < P(2147483648) ? ~~y : -2147483648, l[v >> 2] = c, I = I + 4 | 0, (0 | z) != (0 | (m = m + 4 | 0)););
										if (u) for (; v = (c = I << 2) + i | 0, y = NA(P(d[c + C >> 2] * P(131072))), c = P(p(y)) < P(2147483648) ? ~~y : -2147483648, l[v >> 2] = c, I = I + 1 | 0, (0 | u) != (0 | (D = D + 1 | 0)););
										for (fe = e + 4740 | 0, te = e + 4768 | 0, ee = e + 4656 | 0, D = i + 80 | 0, F = 0, v = 0, O = M = O - 16 | 0, ne = (0 | E) <= 0, N = 2147483647;;) {
											if (u = l[ee >> 2], ne) S = 0, m = 0, c = u;
											else for (J = n[F + 17228 | 0], Ze = l[17216 + (c = F << 2) >> 2], z = l[c + 17136 >> 2], we = l[c + 16832 >> 2], j = 0, m = 0, S = 0, I = i, C = D;;) {
												if (c = z, ke = vA(6229 - u | 0) - 51 | 0, W = l[I + 16 >> 2], X = l[I + 12 >> 2], R = l[I + 8 >> 2], $ = l[I + 4 >> 2], Y = l[I >> 2], l[M + 4 >> 2] = 2147483647, l[M + 8 >> 2] = 2147483647, n[0 | (de = (M + 12 | 0) + j | 0)] = 0, (0 | J) > 0) for (pe = R << 7, Be = $ << 7, he = Y << 7, Ie = W << 8, Re = X << 8, Ve = be << 16 >> 16, Y = 0; ie = n[0 | c], $ = n[c + 1 | 0], R = n[c + 2 | 0], X = n[c + 3 | 0], W = n[c + 4 | 0], Xe = h(ie, l[C >> 2]) + ((((h($, l[C + 4 >> 2]) - he | 0) + h(R, l[C + 8 >> 2]) | 0) + h(X, l[C + 12 >> 2]) | 0) + h(W, l[C + 16 >> 2]) << 1) | 0, Pe = h(Xe >> 16, ie) + (h(ie, 65535 & Xe) >> 16) | 0, ie = h($, l[C + 24 >> 2]) + (((h(R, l[C + 28 >> 2]) - Be | 0) + h(X, l[C + 32 >> 2]) | 0) + h(W, l[C + 36 >> 2]) << 1) | 0, Pe = (Pe + h($, ie >> 16) | 0) + (h($, 65535 & ie) >> 16) | 0, $ = h(R, l[C + 48 >> 2]) + ((h(X, l[C + 52 >> 2]) - pe | 0) + h(W, l[C + 56 >> 2]) << 1) | 0, $ = (Pe + h(R, $ >> 16) | 0) + (h(R, 65535 & $) >> 16) | 0, R = ((h(W, l[C + 76 >> 2]) << 1) - Re | 0) + h(X, l[C + 72 >> 2]) | 0, R = ($ + h(X, R >> 16) | 0) + (h(X, 65535 & R) >> 16) | 0, X = h(W, l[C + 96 >> 2]) - Ie | 0, (0 | (W = 32801 + ((R + h(W, X >> 16) | 0) + (h(W, 65535 & X) >> 16) | 0) | 0)) < 0 || (X = k[Y + Ze | 0], (0 | (W = h(Ve, (zA(R = W + (((0 | (R = X - ke | 0)) > 0 ? R : 0) << 11) | 0) << 16) - 125829120 >> 16) + (k[Y + we | 0] << 2) | 0)) > l[M + 4 >> 2] || (l[M + 4 >> 2] = W, l[M + 8 >> 2] = R, n[0 | de] = Y, l[M >> 2] = X)), c = c + 5 | 0, (0 | J) != (0 | (Y = Y + 1 | 0)););
												if (c = 0, m = (0 | (m = l[M + 4 >> 2] + m | 0)) < 0 ? 2147483647 : m, S = (0 | (W = l[M + 8 >> 2] + S | 0)) < 0 ? 2147483647 : W, I = I + 20 | 0, C = C + 100 | 0, (zA(l[M >> 2] + 51 | 0) + u | 0) >= 896 && (c = (zA(l[M >> 2] + 51 | 0) + u | 0) - 896 | 0), u = c, (0 | E) == (0 | (j = j + 1 | 0))) break;
											}
											if ((0 | m) <= (0 | N) && (n[0 | te] = F, Ke(fe, M + 12 | 0, E), N = m, v = c), 3 == (0 | (F = F + 1 | 0))) break;
										}
										if ((0 | E) > 0) for (m = i + 480 | 0, c = l[17136 + (n[0 | te] << 2) >> 2], C = 0; u = m + h(C, 10) | 0, D = C + fe | 0, a[u >> 1] = n[c + h(n[0 | D], 5) | 0] << 7, a[u + 2 >> 1] = n[1 + (c + h(n[0 | D], 5) | 0) | 0] << 7, a[u + 4 >> 1] = n[2 + (c + h(n[0 | D], 5) | 0) | 0] << 7, a[u + 6 >> 1] = n[3 + (c + h(n[0 | D], 5) | 0) | 0] << 7, a[u + 8 >> 1] = n[4 + (c + h(n[0 | D], 5) | 0) | 0] << 7, (0 | E) != (0 | (C = C + 1 | 0)););
										if (z = T + 144 | 0, l[ee >> 2] = v, tr = i, ar = h((zA(S >> (2 == (0 | E) ? 1 : 2)) << 16) - 125829120 >> 16, -3), l[tr + 524 >> 2] = ar, O = M + 16 | 0, !((0 | E) <= 0)) {
											if (C = 0, I = 0, le >>> 0 >= 3) for (u = 2147483644 & G, m = 0; c = i + 480 | 0, d[z + (I << 2) >> 2] = P(a[c + (I << 1) >> 1]) * P(6103515625e-14), d[z + ((D = 1 | I) << 2) >> 2] = P(a[c + (D << 1) >> 1]) * P(6103515625e-14), d[z + ((D = 2 | I) << 2) >> 2] = P(a[c + (D << 1) >> 1]) * P(6103515625e-14), d[z + ((D = 3 | I) << 2) >> 2] = P(a[c + (D << 1) >> 1]) * P(6103515625e-14), I = I + 4 | 0, (0 | u) != (0 | (m = m + 4 | 0)););
											if (c = 3 & G) for (; d[z + (I << 2) >> 2] = P(a[(i + 480 | 0) + (I << 1) >> 1]) * P(6103515625e-14), I = I + 1 | 0, (0 | c) != (0 | (C = C + 1 | 0)););
										}
										if (d[T + 708 >> 2] = P(l[i + 524 >> 2]) * P(.0078125), O = i + 528 | 0, _ ? (n[e + 4769 | 0] = 0, i = 0) : (i = h(l[e + 5744 >> 2], l[e + 4616 >> 2]), k[e + 4723 | 0] && (i = 2 + ((h(i = i << 16 >> 16, i) >>> 0) / 100 | 0) | 0), i = i << 16 >> 16, y = d[T + 708 >> 2], c = P(p(y)) < P(2147483648) ? ~~y : -2147483648, tr = u = e + 4769 | 0, ar = (0 | vA(2900 - l[e + 4716 >> 2] | 0)) < (0 | h(i, c)), n[0 | tr] = ar, y = d[T + 708 >> 2], c = P(p(y)) < P(2147483648) ? ~~y : -2147483648, D = vA(3900 - l[e + 4716 >> 2] | 0), i = k[0 | u] + ((0 | D) < (0 | h(i, c))) | 0, n[0 | u] = i, i = i << 24 >> 24), d[T + 224 >> 2] = P(a[16456 + (i << 1) >> 1]) * P(6103515625e-14), c = Z, C = x - ((i = l[e + 4640 >> 2]) << 2) | 0, v = l[e + 4588 >> 2], I = 0, (0 | (M = l[e + 4580 >> 2])) > 0) for (E = Z + 1568 | 0, N = (0 | (m = i + v | 0)) <= 0;;) {
											if (!N) for (y = d[(i = I << 2) + E >> 2], D = C - (l[i + oe >> 2] << 2) | 0, i = z + h(I, 20) | 0, H = P(-d[i + 16 >> 2]), L = P(-d[i + 12 >> 2]), re = P(-d[i + 8 >> 2]), se = P(-d[i + 4 >> 2]), Qe = P(-d[i >> 2]), u = 0; i = (F = u << 2) + c | 0, ce = d[C + F >> 2], d[i >> 2] = ce, ce = P(ce + P(Qe * d[D + 8 >> 2])), d[i >> 2] = ce, ce = P(P(se * d[D + 4 >> 2]) + ce), d[i >> 2] = ce, ce = P(P(re * d[D >> 2]) + ce), d[i >> 2] = ce, ce = P(P(L * d[D - 4 >> 2]) + ce), d[i >> 2] = ce, d[i >> 2] = y * P(P(H * d[D - 8 >> 2]) + ce), D = D + 4 | 0, (0 | m) != (0 | (u = u + 1 | 0)););
											if (C = (v << 2) + C | 0, c = (m << 2) + c | 0, (0 | M) == (0 | (I = I + 1 | 0))) break;
										}
										break r;
									}
									mr(8520, 4136, 63), b();
								}
								hr(T + 144 | 0, 0, h(u, 20)), l[T + 708 >> 2] = 0, l[e + 4656 >> 2] = 0;
							}
							R = Z + 1536 | 0, l[e + 4664 >> 2] ? y = P(.009999999776482582) : (y = d[T + 700 >> 2], y = P(P(P(Je(+P(d[T + 708 >> 2] / P(3)))) / P(1e4)) / P(P(y * P(.75)) + P(.25)))), O = u = O - 1696 | 0, n[e + 4767 | 0] = 4, H = ve(u + 1632 | 0, Z, y, C = (i = l[e + 4640 >> 2]) + l[e + 4588 >> 2] | 0, l[e + 4580 >> 2], i);
							r: if (!(l[e + 4664 >> 2] | !l[e + 4632 >> 2] | 4 != l[e + 4580 >> 2])) for (c = 3, y = ve(i = u + 1536 | 0, Z + (C << 3) | 0, y, C, 2, l[e + 4640 >> 2]), ye(R, i, l[e + 4640 >> 2]), M = e + 4500 | 0, E = C << 1, L = P(H - y), N = u + (C << 2) | 0, H = P(34028234663852886e22);;) {
								if (i = c, xr(v = u + 1600 | 0, M, R, c, l[e + 4640 >> 2]), I = u + 1536 | 0, O = D = O - 32 | 0, ge(D, v, z = l[e + 4640 >> 2]), !((0 | z) <= 0)) {
									if (m = 0, c = 0, z >>> 0 >= 4) for (F = -4 & z, v = 0; d[I + (c << 2) >> 2] = P(a[D + (c << 1) >> 1]) * P(.000244140625), d[I + ((W = 1 | c) << 2) >> 2] = P(a[D + (W << 1) >> 1]) * P(.000244140625), d[I + ((W = 2 | c) << 2) >> 2] = P(a[D + (W << 1) >> 1]) * P(.000244140625), d[I + ((W = 3 | c) << 2) >> 2] = P(a[D + (W << 1) >> 1]) * P(.000244140625), c = c + 4 | 0, (0 | F) != (0 | (v = v + 4 | 0)););
									if (v = 3 & z) for (; d[I + (c << 2) >> 2] = P(a[D + (c << 1) >> 1]) * P(.000244140625), c = c + 1 | 0, (0 | v) != (0 | (m = m + 1 | 0)););
								}
								if (O = D + 32 | 0, Ee(u, I, Z, E, l[e + 4640 >> 2]), V = Zr(u + ((c = l[e + 4640 >> 2]) << 2) | 0, C - c | 0), c = l[e + 4640 >> 2], (y = P(V + Zr(N + (c << 2) | 0, C - c | 0))) < L) n[e + 4767 | 0] = i, L = y;
								else if (y > H) break r;
								if (c = i - 1 | 0, H = y, !i) break;
							}
							4 == k[e + 4767 | 0] && (ye(R, u + 1632 | 0, l[e + 4640 >> 2]), 4 == k[e + 4767 | 0]) || !(l[e + 4664 >> 2] | !l[e + 4632 >> 2]) & 4 == l[e + 4580 >> 2] || (mr(11383, 4367, 103), b()), te = T + 16 | 0, ne = e + 4500 | 0, I = 0, Y = 0, Ze = 0, O = $ = (O = j = (O = u + 1696 | 0) - 64 | 0) - 96 | 0;
							r: {
								A: {
									i: {
										if (!(1 != l[e + 4632 >> 2] & 4 != k[e + 4767 | 0])) {
											if (i = a[e + 4532 >> 1], i = 3146 + (h(i, -5) + (h(i, 59246) >> 16) | 0) | 0, (0 | (W = (2 == l[e + 4580 >> 2] ? i >> 1 : 0) + i | 0)) <= 0) break i;
											if (Dr($ + 32 | 0, R, l[e + 4640 >> 2]), 1 == l[e + 4632 >> 2] && !((0 | (i = n[e + 4767 | 0])) > 3 || (xr(c = $ - -64 | 0, ne, R, i, l[e + 4640 >> 2]), Dr($, c, l[e + 4640 >> 2]), Ze = 1, (0 | (c = l[e + 4640 >> 2])) <= 0))) {
												if (i = k[e + 4767 | 0], u = h(i, i) << 11 << 16 >> 16, i = 0, 1 != (0 | c)) for (v = -2 & c; a[(C = (D = i << 1) + (m = $ + 32 | 0) | 0) >> 1] = (a[C >> 1] >>> 1) + (h(u, a[D + $ >> 1]) >>> 16), a[(m = (D |= 2) + m | 0) >> 1] = (a[m >> 1] >>> 1) + (h(u, a[D + $ >> 1]) >>> 16), i = i + 2 | 0, (0 | v) != (0 | (I = I + 2 | 0)););
												1 & c && (a[(c = (i <<= 1) + ($ + 32 | 0) | 0) >> 1] = (a[c >> 1] >>> 1) + (h(u, a[i + $ >> 1]) >>> 16));
											}
											if (be = e + 4744 | 0, S = l[e + 4692 >> 2], Be = $ + 32 | 0, J = l[e + 4660 >> 2], I = 0, O = fe = O - 128 | 0, (F = n[e + 4765 | 0]) >>> 0 < 3) {
												if (De(R, l[S + 36 >> 2], a[S + 2 >> 1]), v = fe - (15 + (g[S >> 1] << 2) & 524272) | 0, O = v, u = l[S + 8 >> 2], C = l[S + 12 >> 2], M = a[S >> 1], 1 & (c = a[S + 2 >> 1])) mr(10940, 4020, 49), b();
												else if ((0 | M) > 0) for (X = (0 | c) < 2;;) {
													if (m = 0, z = 0, i = c, !X) for (; z = (((E = (G = (N = h(g[(E = (D = i - 1 | 0) << 1) + R >> 1] - (k[u + D | 0] << 7) << 16 >> 16, a[C + E >> 1])) - (m >> 1) | 0) >> 31) ^ G) - E | 0) + z + (((N = (ee = (m = h(g[(m = (D = i - 2 | 0) << 1) + R >> 1] - (k[u + D | 0] << 7) << 16 >> 16, a[C + m >> 1])) - (N >> 1) | 0) >> 31) ^ ee) - N) | 0, E = i >>> 0 > 3, i = D, E;);
													if (l[v + (I << 2) >> 2] = z, u = c + u | 0, C = (c << 1) + C | 0, (0 | M) == (0 | (I = I + 1 | 0))) break;
												}
												if (O = i = we = v - (c = 15 + (J << 2) & -16) | 0, Se(v, i, a[S >> 1], J), O = i = ke = i - c | 0, O = de = i - (J << 4) | 0, (0 | J) > 0) for (he = F >>> 1 | 0, Ie = W << 14 >> 16;;) {
													if (ie = l[(Re = Y << 2) + we >> 2], (0 | (v = a[S + 2 >> 1])) > 0) for (I = (i = h(v, ie)) + l[S + 8 >> 2] | 0, z = l[S + 12 >> 2] + (i << 1) | 0, D = 0; c = a[(i = D << 1) + z >> 1], a[i + (fe + 80 | 0) >> 1] = h(c, g[i + R >> 1] - (k[D + I | 0] << 7) << 16 >> 16) >>> 14, u = a[i + Be >> 1], E = u <<= (M = B((u ^ (m = u >> 31)) - m | 0)) - 1, c = h(c, c), m = B(c), C = dA(u = (h(c = 536870911 / ((C = c << m - 1) >> 16) << 16 >> 16, 65535 & u) >> 16) + h(c, u >> 16) | 0, u >> 31, C, C >> 31), c = (u + h(c, (C = E - (-8 & ((536870911 & U) << 3 | C >>> 29)) | 0) >> 16) | 0) + (h(c, 65535 & C) >> 16) | 0, u = i + (fe + 48 | 0) | 0, (0 | (i = M - m | 0)) <= -9 ? (C = -2147483648 >> (i = -8 - i | 0), i = ((0 | c) > (0 | (m = 2147483647 >>> i | 0)) ? m : (0 | c) > (0 | C) ? c : C) << i) : i = i + 29 >>> 0 < 53 ? c >> i + 8 : 0, a[u >> 1] = i, (0 | v) != (0 | (D = D + 1 | 0)););
													for (AA(fe, Ve = fe + 32 | 0, S, ie), le = de + (Y << 4) | 0, Xe = fe + 80 | 0, $e = fe + 48 | 0, er = l[S + 32 >> 2], Ar = a[S + 6 >> 1], D = W, F = a[S + 2 >> 1], C = 0, O = G = O - 320 | 0, u = a[S + 4 >> 1] << 16 >> 16, z = -10;;) {
														c = z << 10;
														f: if ((0 | z) > 0) i = 922 | c, c = c - 102 | 0;
														else {
															switch (i = c + 1024 | 0, z + 1 | 0) {
																case 1:
																	i = 922 | c;
																	break f;
																default: i |= 102;
																case 0:
															}
															c |= 102;
														}
														if (l[G + (m = 40 + (z << 2) | 0) >> 2] = h(i << 16 >> 16, u) >> 16, l[(G + 80 | 0) + m >> 2] = h(c << 16 >> 16, u) >> 16, 10 == (0 | (z = z + 1 | 0))) break;
													}
													if (a[G + 224 >> 1] = 0, l[G + 192 >> 2] = 0, (0 | F) <= 0) v = 0;
													else {
														for (pe = D << 16 >> 16, z = F, D = 1;;) {
															X = z, z = z - 1 | 0;
															f: {
																t: {
																	n: {
																		a: {
																			o: if (!(I = (0 | D) <= 0)) {
																				for (u = er + a[(i = z << 1) + fe >> 1] | 0, v = a[i + Xe >> 1], M = k[z + Ve | 0], m = a[i + $e >> 1], c = 0;;) {
																					C = h(M, a[(N = (E = G + 224 | 0) + (c << 1) | 0) >> 1]) >> 8, i = (0 | (i = (0 | (i = h(Ar, v - C << 16 >> 16) >> 16)) <= -10 ? -10 : i)) >= 9 ? 9 : i, n[((G + 240 | 0) + (c << 4) | 0) + z | 0] = i, oe = N, ee = C + l[(N = 40 + (i << 2) | 0) + (G + 80 | 0) >> 2] | 0, a[oe >> 1] = ee, oe = c + D | 0, C = C + l[G + N >> 2] | 0, a[E + (oe << 1) >> 1] = C, ir = N = (E = G + 192 | 0) + (c << 2) | 0, Pe = l[N >> 2];
																					s: if ((0 | i) >= 3) {
																						if (3 == (0 | i)) {
																							N = 280, We = k[u + 7 | 0];
																							break s;
																						}
																						N = (i = h(i, 43)) + 151 | 0, We = i + 108 | 0;
																					} else if ((0 | i) <= -4) {
																						if (-4 == (0 | i)) {
																							N = k[u + 1 | 0], We = 280;
																							break s;
																						}
																						N = (i = h(i, -43)) + 65 | 0, We = i + 108 | 0;
																					} else N = k[5 + (i = i + u | 0) | 0], We = k[i + 4 | 0];
																					if (i = v - ee << 16 >> 16, l[ir >> 2] = (Pe + h(We, pe) | 0) + h(m, h(i, i)), i = v - C << 16 >> 16, l[E + (oe << 2) >> 2] = (Pe + h(N, pe) | 0) + h(m, h(i, i)), (0 | D) == (0 | (c = c + 1 | 0))) break;
																				}
																				s: {
																					c: {
																						if ((0 | D) >= 3) {
																							if (c = 0, (0 | (I = l[G + 208 >> 2])) < (0 | (i = l[G + 192 >> 2]))) break c;
																							m = I, I = i;
																							break s;
																						}
																						if (I) break o;
																						if (n[0 | (c = (i = (G + 240 | 0) + z | 0) + (D << 4) | 0)] = k[0 | i] + 1, 1 != (0 | D) && (n[c + 16 | 0] = k[i + 16 | 0] + 1), c = (0 | D) > 1, D = i = D << 1, c) break f;
																						break t;
																					}
																					l[G + 208 >> 2] = i, l[G + 192 >> 2] = I, c = g[G + 224 >> 1], a[G + 224 >> 1] = g[G + 232 >> 1], a[G + 232 >> 1] = c, c = 4, m = i;
																				}
																				if (l[G + 176 >> 2] = I, l[G + 160 >> 2] = m, l[G + 304 >> 2] = c, i = 1, (0 | (c = l[G + 212 >> 2])) >= (0 | (u = l[G + 196 >> 2])) ? (C = c, c = u) : (l[G + 212 >> 2] = u, l[G + 196 >> 2] = c, i = g[G + 226 >> 1], a[G + 226 >> 1] = g[G + 234 >> 1], a[G + 234 >> 1] = i, i = 5, C = u), l[G + 180 >> 2] = c, l[G + 164 >> 2] = C, l[G + 308 >> 2] = i, u = 2, (0 | (i = l[G + 216 >> 2])) >= (0 | (v = l[G + 200 >> 2])) ? (M = i, i = v) : (l[G + 216 >> 2] = v, l[G + 200 >> 2] = i, u = g[G + 228 >> 1], a[G + 228 >> 1] = g[G + 236 >> 1], a[G + 236 >> 1] = u, u = 6, M = v), l[G + 184 >> 2] = i, l[G + 168 >> 2] = M, l[G + 312 >> 2] = u, ee = 3, (0 | (u = l[G + 220 >> 2])) >= (0 | (E = l[G + 204 >> 2])) ? (v = u, u = E) : (l[G + 220 >> 2] = E, l[G + 204 >> 2] = u, v = g[G + 230 >> 1], a[G + 230 >> 1] = g[G + 238 >> 1], a[G + 238 >> 1] = v, ee = 7, v = E), l[G + 316 >> 2] = ee, l[G + 188 >> 2] = u, l[G + 172 >> 2] = v, (0 | ((0 | v) > (0 | (N = (0 | M) > (0 | (ee = (0 | C) > (0 | m) ? m : C)) ? ee : M)) ? N : v)) < (0 | ((0 | u) < (0 | (E = (0 | i) < (0 | (oe = (0 | c) < (0 | (I = (0 | I) > 0 ? I : 0)) ? I : c)) ? oe : i)) ? E : u))) break a;
																				break n;
																			}
																			i = D << 1;
																			break t;
																		}
																		for (; E = (c = (i = (0 | u) > (0 | E) ? 3 : (0 | i) > (0 | oe) ? 2 : (0 | c) > (0 | I)) << 2) | (u = G + 304 | 0), I = u, v = (u = (0 | v) < (0 | N) ? 3 : (0 | M) < (0 | ee) ? 2 : (0 | C) < (0 | m)) << 2, l[E >> 2] = 4 ^ l[(I | v) >> 2], C = 4 | u, l[((m = G + 192 | 0) | c) >> 2] = l[m + (C << 2) >> 2], l[(c | G + 176) >> 2] = 0, a[((c = G + 224 | 0) | i << 1) >> 1] = g[(c | C << 1) >> 1], l[(v | G + 160) >> 2] = 2147483647, i = (c = G + 240 | 0) + (i << 4) | 0, u = l[4 + (c = c + (u << 4) | 0) >> 2], l[i >> 2] = l[c >> 2], l[i + 4 >> 2] = u, u = l[c + 12 >> 2], l[i + 8 >> 2] = l[c + 8 >> 2], l[i + 12 >> 2] = u, m = l[G + 160 >> 2], ee = (0 | (C = l[G + 164 >> 2])) > (0 | m) ? m : C, N = (0 | (M = l[G + 168 >> 2])) > (0 | ee) ? ee : M, v = l[G + 172 >> 2], I = (0 | (i = l[G + 176 >> 2])) > 0 ? i : 0, oe = (0 | (c = l[G + 180 >> 2])) < (0 | I) ? I : c, E = (0 | (i = l[G + 184 >> 2])) < (0 | oe) ? oe : i, (0 | ((0 | v) > (0 | N) ? N : v)) < (0 | ((0 | (u = l[G + 188 >> 2])) < (0 | E) ? E : u)););
																	}
																	n[0 | (i = (G + 240 | 0) + z | 0)] = k[0 | i] + (l[G + 304 >> 2] >>> 2 | 0), n[i + 16 | 0] = k[i + 16 | 0] + (l[G + 308 >> 2] >>> 2 | 0), n[i + 48 | 0] = k[i + 48 | 0] + (l[G + 316 >> 2] >>> 2 | 0), n[i + 32 | 0] = k[i + 32 | 0] + (l[G + 312 >> 2] >>> 2 | 0);
																	break f;
																}
																if (u = 0, m = 1 + (D = (v = (0 | (c = i)) <= 3 ? 3 : c) - c | 0) & 3) for (; n[((C = G + 240 | 0) + (c << 4) | 0) + z | 0] = k[(C + (c - i << 4) | 0) + z | 0], c = c + 1 | 0, (0 | m) != (0 | (u = u + 1 | 0)););
																if (D >>> 0 < 3) D = i;
																else {
																	for (; n[((u = G + 240 | 0) + (c << 4) | 0) + z | 0] = k[(u + (c - i << 4) | 0) + z | 0], n[(u + ((D = c + 1 | 0) << 4) | 0) + z | 0] = k[(u + (D - i << 4) | 0) + z | 0], n[(u + ((D = c + 2 | 0) << 4) | 0) + z | 0] = k[(u + (D - i << 4) | 0) + z | 0], n[(u + ((D = c + 3 | 0) << 4) | 0) + z | 0] = k[(u + (D - i << 4) | 0) + z | 0], c = c + 4 | 0, (0 | v) != (0 | D););
																	D = i;
																}
															}
															if (!((0 | X) > 1)) break;
														}
														z = l[G + 220 >> 2], c = l[G + 216 >> 2], i = l[G + 212 >> 2], u = l[G + 208 >> 2], m = l[G + 204 >> 2], D = l[G + 200 >> 2], C = l[G + 196 >> 2], v = l[G + 192 >> 2];
													}
													if (i = (0 | (I = (0 | c) > (0 | (ee = (0 | i) > (0 | (X = (0 | u) > (0 | (N = (0 | m) > (0 | (E = (0 | D) > (0 | (M = (0 | v) < (0 | C) ? v : C)) ? M : D)) ? E : m)) ? N : u)) ? X : i)) ? ee : c)) > (0 | z) ? 7 : (0 | c) < (0 | ee) ? 6 : (0 | i) < (0 | X) ? 5 : (0 | u) < (0 | N) ? 4 : (0 | m) < (0 | E) ? 3 : (0 | D) < (0 | M) ? 2 : (0 | v) > (0 | C), (0 | F) > 0 && Ke(le, (G + 240 | 0) + (i << 4 & 48) | 0, F), n[0 | le] = k[0 | le] + (i >>> 2 | 0), O = G + 320 | 0, D = l[S + 16 >> 2] + h(he, a[S >> 1]) | 0, c = ke + Re | 0, i = ie ? k[(D = D + ie | 0) - 1 | 0] : 256, tr = c, ar = h(Ie, 67108864 - (zA(i - k[0 | D] | 0) << 16) >> 16) + ((0 | I) < (0 | z) ? I : z) | 0, l[tr >> 2] = ar, (0 | J) == (0 | (Y = Y + 1 | 0))) break;
												}
												Se(ke, fe + 124 | 0, J, 1), i = l[fe + 124 >> 2], n[0 | be] = l[we + (i << 2) >> 2], Ke(be + 1 | 0, de + (i << 4) | 0, a[S + 2 >> 1]), yr(R, be, S), O = fe + 128 | 0;
											} else mr(8343, 3812, 63), b();
											if (ge(i = j + 32 | 0, R, l[e + 4640 >> 2]), Ze) xr(i = $ - -64 | 0, ne, R, n[e + 4767 | 0], l[e + 4640 >> 2]), ge(j, i, l[e + 4640 >> 2]);
											else {
												if ((0 | (c = l[e + 4640 >> 2])) >= 17) break A;
												Ke(j, i, c << 1);
											}
											O = $ + 96 | 0;
											break r;
										}
										mr(11633, 3556, 51), b();
									}
									mr(10298, 3556, 63), b();
								}
								mr(4776, 3556, 104), b();
							}
							if (!((0 | (u = l[e + 4640 >> 2])) <= 0)) {
								if (i = 0, c = 0, u >>> 0 >= 4) for (v = -4 & u, D = 0; d[te + (c << 2) >> 2] = P(a[j + (c << 1) >> 1]) * P(.000244140625), d[te + ((m = 1 | c) << 2) >> 2] = P(a[j + (m << 1) >> 1]) * P(.000244140625), d[te + ((m = 2 | c) << 2) >> 2] = P(a[j + (m << 1) >> 1]) * P(.000244140625), d[te + ((m = 3 | c) << 2) >> 2] = P(a[j + (m << 1) >> 1]) * P(.000244140625), c = c + 4 | 0, (0 | v) != (0 | (D = D + 4 | 0)););
								if (D = 3 & u) for (; d[te + (c << 2) >> 2] = P(a[j + (c << 1) >> 1]) * P(.000244140625), c = c + 1 | 0, (0 | D) != (0 | (i = i + 1 | 0)););
								if (!((0 | u) <= 0)) {
									if (i = 0, c = 0, u >>> 0 >= 4) for (C = -4 & u, v = te - -64 | 0, m = j + 32 | 0, D = 0; d[v + (c << 2) >> 2] = P(a[m + (c << 1) >> 1]) * P(.000244140625), d[v + ((I = 1 | c) << 2) >> 2] = P(a[m + (I << 1) >> 1]) * P(.000244140625), d[v + ((I = 2 | c) << 2) >> 2] = P(a[m + (I << 1) >> 1]) * P(.000244140625), d[v + ((I = 3 | c) << 2) >> 2] = P(a[m + (I << 1) >> 1]) * P(.000244140625), c = c + 4 | 0, (0 | C) != (0 | (D = D + 4 | 0)););
									if (u &= 3) for (; d[(te + (c << 2) | 0) - -64 >> 2] = P(a[32 + (j + (c << 1) | 0) >> 1]) * P(.000244140625), c = c + 1 | 0, (0 | u) != (0 | (i = i + 1 | 0)););
								}
							}
							if (O = j - -64 | 0, m = l[e + 4580 >> 2], O = i = O - 768 | 0, Ee(i, te, Z, D = (C = (c = l[e + 4588 >> 2]) + (u = l[e + 4640 >> 2]) | 0) << 1, u), y = d[T >> 2], tr = T, nr = P(Zr(v = i + (u << 2) | 0, c) * +P(y * y)), d[tr + 712 >> 2] = nr, y = d[T + 4 >> 2], tr = T, nr = P(Zr(C = v + (C << 2) | 0, c) * +P(y * y)), d[tr + 716 >> 2] = nr, 4 == (0 | m) && (Ee(i, te - -64 | 0, Z + (D << 2) | 0, D, u), y = d[T + 8 >> 2], tr = T, nr = P(Zr(v, c) * +P(y * y)), d[tr + 720 >> 2] = nr, y = d[T + 12 >> 2], tr = T, nr = P(Zr(C, c) * +P(y * y)), d[tr + 724 >> 2] = nr), O = i + 768 | 0, u = l[4 + (c = Z + 1560 | 0) >> 2], l[(i = e + 4524 | 0) >> 2] = l[c >> 2], l[i + 4 >> 2] = u, u = l[4 + (c = Z + 1552 | 0) >> 2], l[(i = e + 4516 | 0) >> 2] = l[c >> 2], l[i + 4 >> 2] = u, c = l[Z + 1548 >> 2], l[(i = e + 4508 | 0) >> 2] = l[Z + 1544 >> 2], l[i + 4 >> 2] = c, i = l[Z + 1540 >> 2], l[e + 4500 >> 2] = l[Z + 1536 >> 2], l[e + 4504 >> 2] = i, C = 0, m = 0, O = i = (O = Z + 2064 | 0) - 16 | 0, 2 == k[e + 4765 | 0]) {
								if (V = _e(+P(P(d[T + 708 >> 2] + P(-12)) * P(-.25))), !((0 | (E = l[e + 4580 >> 2])) <= 0)) {
									if (y = P(P(P(1 / (V + 1)) * P(-.5)) + P(1)), E >>> 0 >= 4) for (u = -4 & E; d[(D = (c = Ae << 2) + T | 0) >> 2] = y * d[D >> 2], d[(D = T + (4 | c) | 0) >> 2] = y * d[D >> 2], d[(D = T + (8 | c) | 0) >> 2] = y * d[D >> 2], d[(c = T + (12 | c) | 0) >> 2] = y * d[c >> 2], Ae = Ae + 4 | 0, (0 | u) != (0 | (C = C + 4 | 0)););
									if (c = 3 & E) for (; d[(u = T + (Ae << 2) | 0) >> 2] = y * d[u >> 2], Ae = Ae + 1 | 0, (0 | c) != (0 | (m = m + 1 | 0)););
								}
							} else E = l[e + 4580 >> 2];
							if (D = e + 4736 | 0, v = e + 7168 | 0, c = l[e + 4588 >> 2], V = Je(+P(P(P(P(l[e + 4716 >> 2]) * P(-.0078125)) + P(21)) * P(.33000001311302185))), !((0 | E) <= 0)) {
								if (y = P(V / +(0 | c)), Ae = 0, 1 != (0 | E)) for (m = -2 & E, c = T + 712 | 0, C = 0; H = d[(I = (u = Ae << 2) + T | 0) >> 2], H = P(Q(P(P(H * H) + P(d[c + u >> 2] * y)))), d[I >> 2] = H < P(32767) ? H : P(32767), H = d[(I = (u |= 4) + T | 0) >> 2], H = P(Q(P(P(H * H) + P(d[c + u >> 2] * y)))), d[I >> 2] = H < P(32767) ? H : P(32767), Ae = Ae + 2 | 0, (0 | m) != (0 | (C = C + 2 | 0)););
								if (1 & E && (H = d[(c = T + (Ae << 2) | 0) >> 2], y = P(Q(P(P(H * H) + P(d[c + 712 >> 2] * y)))), d[c >> 2] = y < P(32767) ? y : P(32767)), !((0 | E) <= 0)) {
									if (m = 0, Ae = 0, E >>> 0 >= 4) for (I = -4 & E, C = 0; z = (c = Ae << 2) + i | 0, y = P(d[c + T >> 2] * P(65536)), u = P(p(y)) < P(2147483648) ? ~~y : -2147483648, l[z >> 2] = u, z = (u = 4 | c) + i | 0, y = P(d[u + T >> 2] * P(65536)), u = P(p(y)) < P(2147483648) ? ~~y : -2147483648, l[z >> 2] = u, z = (u = 8 | c) + i | 0, y = P(d[u + T >> 2] * P(65536)), u = P(p(y)) < P(2147483648) ? ~~y : -2147483648, l[z >> 2] = u, u = (c |= 12) + i | 0, y = P(d[c + T >> 2] * P(65536)), c = P(p(y)) < P(2147483648) ? ~~y : -2147483648, l[u >> 2] = c, Ae = Ae + 4 | 0, (0 | I) != (0 | (C = C + 4 | 0)););
									if (u = 3 & E) for (; C = (c = Ae << 2) + i | 0, y = P(d[c + T >> 2] * P(65536)), c = P(p(y)) < P(2147483648) ? ~~y : -2147483648, l[C >> 2] = c, Ae = Ae + 1 | 0, (0 | u) != (0 | (m = m + 1 | 0)););
								}
							}
							if (Ke(T + 728 | 0, i, E << 2), n[T + 744 | 0] = k[e + 7168 | 0], dr(D, i, v, 2 == (0 | _), l[e + 4580 >> 2]), !((0 | (u = l[e + 4580 >> 2])) <= 0)) {
								if (m = 0, Ae = 0, u >>> 0 >= 4) for (D = -4 & u, C = 0; d[(c = Ae << 2) + T >> 2] = P(l[i + c >> 2]) * P(152587890625e-16), d[(v = 4 | c) + T >> 2] = P(l[i + v >> 2]) * P(152587890625e-16), d[(v = 8 | c) + T >> 2] = P(l[i + v >> 2]) * P(152587890625e-16), d[(c |= 12) + T >> 2] = P(l[i + c >> 2]) * P(152587890625e-16), Ae = Ae + 4 | 0, (0 | D) != (0 | (C = C + 4 | 0)););
								if (c = 3 & u) for (; d[(u = Ae << 2) + T >> 2] = P(l[i + u >> 2]) * P(152587890625e-16), Ae = Ae + 1 | 0, (0 | c) != (0 | (m = m + 1 | 0)););
							}
							if (2 == (0 | (c = k[e + 4765 | 0])) ? (Ae = !(P(P(P(l[e + 4712 >> 2]) * P(30517578125e-15)) + d[T + 708 >> 2]) > P(1)), n[e + 4766 | 0] = Ae) : Ae = n[e + 4766 | 0], d[T + 692 >> 2] = P(P(P(a[(16448 + (c << 24 >> 24 << 1 & -4) | 0) + (Ae << 1) >> 1]) * P(.0009765625)) * P(.800000011920929)) + P(P(d[T + 700 >> 2] * P(-.20000000298023224)) + P(P(d[T + 696 >> 2] * P(-.10000000149011612)) + P(P(P(P(l[e + 4532 >> 2]) * P(-.20000000298023224)) * P(.00390625)) + P(P(P(l[e + 4628 >> 2]) * P(-.05000000074505806)) + P(1.2000000476837158))))), O = i + 16 | 0, !(!l[e + 6092 >> 2] | l[e + 4532 >> 2] < 78)) {
								if (i = l[e + 5748 >> 2], l[4724 + ((i << 2) + e | 0) >> 2] = 1, Ke(o + 9232 | 0, e + 148 | 0, 4352), u = 6100 + (h(i, 36) + e | 0) | 0, i = g[K + 32 >> 1] | g[K + 34 >> 1] << 16, a[u + 32 >> 1] = i, a[u + 34 >> 1] = i >>> 16, c = g[(i = K) + 28 >> 1] | g[i + 30 >> 1] << 16, D = g[i + 24 >> 1] | g[i + 26 >> 1] << 16, a[u + 24 >> 1] = D, a[u + 26 >> 1] = D >>> 16, a[u + 28 >> 1] = c, a[u + 30 >> 1] = c >>> 16, c = g[i + 20 >> 1] | g[i + 22 >> 1] << 16, D = g[i + 16 >> 1] | g[i + 18 >> 1] << 16, a[u + 16 >> 1] = D, a[u + 18 >> 1] = D >>> 16, a[u + 20 >> 1] = c, a[u + 22 >> 1] = c >>> 16, c = g[i + 12 >> 1] | g[i + 14 >> 1] << 16, D = g[i + 8 >> 1] | g[i + 10 >> 1] << 16, a[u + 8 >> 1] = D, a[u + 10 >> 1] = D >>> 16, a[u + 12 >> 1] = c, a[u + 14 >> 1] = c >>> 16, c = g[i + 4 >> 1] | g[i + 6 >> 1] << 16, i = g[i >> 1] | g[i + 2 >> 1] << 16, a[u >> 1] = i, a[u + 2 >> 1] = i >>> 16, a[u + 4 >> 1] = c, a[u + 6 >> 1] = c >>> 16, Ke(o + 48 | 0, o + 8484 | 0, (i = l[e + 4580 >> 2]) << 2), c = l[e + 5748 >> 2], l[4720 + ((c << 2) + e | 0) >> 2] && c || (n[e + 4540 | 0] = k[e + 7168 | 0], c = k[0 | u] + k[e + 6096 | 0] << 24 >> 24, n[0 | u] = (0 | c) >= 63 ? 63 : c), _r(o + 1344 | 0, u, e + 4540 | 0, 2 == (0 | _), i), !((0 | (D = l[e + 4580 >> 2])) <= 0)) {
									if (v = 0, c = 0, D >>> 0 >= 4) for (z = -4 & D, C = 0; I = o + 1344 | 0, d[(i = c << 2) + (m = o + 8484 | 0) >> 2] = P(l[I + i >> 2]) * P(152587890625e-16), d[(Ae = 4 | i) + m >> 2] = P(l[I + Ae >> 2]) * P(152587890625e-16), d[(Ae = 8 | i) + m >> 2] = P(l[I + Ae >> 2]) * P(152587890625e-16), d[(i |= 12) + m >> 2] = P(l[i + I >> 2]) * P(152587890625e-16), c = c + 4 | 0, (0 | z) != (0 | (C = C + 4 | 0)););
									if (i = 3 & D) for (; d[(D = c << 2) + (o + 8484 | 0) >> 2] = P(l[D + (o + 1344 | 0) >> 2]) * P(152587890625e-16), c = c + 1 | 0, (0 | i) != (0 | (v = v + 1 | 0)););
								}
								q(e, i = o + 8484 | 0, u, o + 9232 | 0, 6208 + (h(l[e + 5748 >> 2], 320) + e | 0) | 0, x), Ke(i, o + 48 | 0, l[e + 4580 >> 2] << 2);
							}
							for (D = tA(K, l[e + 4580 >> 2]), c = l[A + 44 >> 2], l[(i = W = o + 5784 | 0) >> 2] = l[A + 40 >> 2], l[i + 4 >> 2] = c, c = l[A + 36 >> 2], l[(i = X = o + 5776 | 0) >> 2] = l[A + 32 >> 2], l[i + 4 >> 2] = c, c = l[A + 28 >> 2], l[(i = G = o + 5768 | 0) >> 2] = l[A + 24 >> 2], l[i + 4 >> 2] = c, c = l[A + 20 >> 2], l[(i = S = o + 5760 | 0) >> 2] = l[A + 16 >> 2], l[i + 4 >> 2] = c, c = l[A + 12 >> 2], l[(i = R = o + 5752 | 0) >> 2] = l[A + 8 >> 2], l[i + 4 >> 2] = c, i = l[A + 4 >> 2], l[o + 5744 >> 2] = l[A >> 2], l[o + 5748 >> 2] = i, Ke(o + 9232 | 0, z = e + 148 | 0, 4352), j = 2 == (0 | _), Y = f - 5 | 0, T = e + 7168 | 0, Z = e + 4772 | 0, $ = l[e + 5768 >> 2], fe = g[e + 5772 >> 1], te = k[e + 4770 | 0], E = 256, Ae = -1, u = 0, i = 0, m = -1;;) {
								if (v = (0 | D) == (0 | Ae)) c = u;
								else if ((0 | m) != (0 | D)) {
									if (Ge && (c = l[o + 5748 >> 2], l[A >> 2] = l[o + 5744 >> 2], l[A + 4 >> 2] = c, c = l[W + 4 >> 2], l[A + 40 >> 2] = l[W >> 2], l[A + 44 >> 2] = c, c = l[X + 4 >> 2], l[A + 32 >> 2] = l[X >> 2], l[A + 36 >> 2] = c, c = l[G + 4 >> 2], l[A + 24 >> 2] = l[G >> 2], l[A + 28 >> 2] = c, c = l[S + 4 >> 2], l[A + 16 >> 2] = l[S >> 2], l[A + 20 >> 2] = c, c = l[R + 4 >> 2], l[A + 8 >> 2] = l[R >> 2], l[A + 12 >> 2] = c, Ke(z, o + 9232 | 0, 4352), a[e + 5772 >> 1] = fe, n[e + 4770 | 0] = te, l[e + 5768 >> 2] = $), q(e, o + 8484 | 0, K, z, Z, x), (C = !Me & 6 == (0 | Ge)) && (I = l[A + 20 >> 2], l[(c = o + 5736 | 0) >> 2] = l[A + 16 >> 2], l[c + 4 >> 2] = I, I = l[A + 12 >> 2], l[(c = o + 5728 | 0) >> 2] = l[A + 8 >> 2], l[c + 4 >> 2] = I, c = l[A + 4 >> 2], l[o + 5720 >> 2] = l[A >> 2], l[o + 5724 >> 2] = c, Ne = l[A + 24 >> 2], I = l[A + 40 >> 2], l[(c = o + 5704 | 0) >> 2] = l[A + 36 >> 2], l[c + 4 >> 2] = I, l[o + 5712 >> 2] = l[A + 44 >> 2], c = l[A + 32 >> 2], l[o + 5696 >> 2] = l[A + 28 >> 2], l[o + 5700 >> 2] = c), je(e, A, l[e + 5748 >> 2], 0, _), ue(A, n[e + 4765 | 0], n[e + 4766 | 0], Z, l[e + 4584 >> 2]), C & (0 | (c = (l[A + 20 >> 2] + B(l[A + 28 >> 2]) | 0) - 32 | 0)) > (0 | f) && (c = l[o + 5724 >> 2], l[A >> 2] = l[o + 5720 >> 2], l[A + 4 >> 2] = c, C = l[4 + (c = o + 5736 | 0) >> 2], l[A + 16 >> 2] = l[c >> 2], l[A + 20 >> 2] = C, C = l[4 + (c = o + 5728 | 0) >> 2], l[A + 8 >> 2] = l[c >> 2], l[A + 12 >> 2] = C, l[A + 24 >> 2] = Ne, l[A + 44 >> 2] = l[o + 5712 >> 2], C = l[4 + (c = o + 5704 | 0) >> 2], l[A + 36 >> 2] = l[c >> 2], l[A + 40 >> 2] = C, c = l[o + 5700 >> 2], l[A + 28 >> 2] = l[o + 5696 >> 2], l[A + 32 >> 2] = c, c = k[o + 9228 | 0], n[e + 7168 | 0] = c, (0 | (C = l[e + 4580 >> 2])) > 0 && hr(K, 4, C), j || (n[0 | K] = c), l[e + 5768 >> 2] = $, a[e + 5772 >> 1] = fe, (0 | (c = l[e + 4584 >> 2])) > 0 && hr(Z, 0, c), je(e, A, l[e + 5748 >> 2], 0, _), ue(A, n[e + 4765 | 0], n[e + 4766 | 0], Z, l[e + 4584 >> 2]), c = (l[A + 20 >> 2] + B(l[A + 28 >> 2]) | 0) - 32 | 0), !(t | Ge) && (0 | f) >= (0 | c)) break e;
								} else c = i;
								r: {
									A: {
										i: {
											f: {
												t: {
													if (6 == (0 | Ge)) {
														if (!Me | !(v | (0 | f) < (0 | c))) break e;
														if (i = l[o + 5724 >> 2], l[A >> 2] = l[o + 5720 >> 2], l[A + 4 >> 2] = i, f = l[4 + (i = o + 5736 | 0) >> 2], l[A + 16 >> 2] = l[i >> 2], l[A + 20 >> 2] = f, f = l[4 + (i = o + 5728 | 0) >> 2], l[A + 8 >> 2] = l[i >> 2], l[A + 12 >> 2] = f, l[A + 24 >> 2] = Ne, l[A + 44 >> 2] = l[o + 5712 >> 2], f = l[4 + (i = o + 5704 | 0) >> 2], l[A + 36 >> 2] = l[i >> 2], l[A + 40 >> 2] = f, i = l[o + 5700 >> 2], l[A + 28 >> 2] = l[o + 5696 >> 2], l[A + 32 >> 2] = i, Ne >>> 0 >= 1276) break t;
														Ke(l[A >> 2], o + 48 | 0, Ne), Ke(z, o + 1344 | 0, 4352), n[0 | T] = fr;
														break e;
													}
													n: {
														a: {
															o: {
																s: {
																	if ((0 | f) < (0 | c)) {
																		if (Ge >>> 0 < 2 | Me) break s;
																		y = P(d[o + 9176 >> 2] * P(1.5)), d[o + 9176 >> 2] = y > P(1.5) ? y : P(1.5), Oe = 0, n[e + 4766 | 0] = 0, D = -1;
																		break o;
																	}
																	if ((0 | c) >= (0 | Y)) break e;
																	if (!v) {
																		if (v = l[A + 20 >> 2], l[(u = o + 5736 | 0) >> 2] = l[A + 16 >> 2], l[u + 4 >> 2] = v, v = l[A + 12 >> 2], l[(u = o + 5728 | 0) >> 2] = l[A + 8 >> 2], l[u + 4 >> 2] = v, u = l[A + 4 >> 2], l[o + 5720 >> 2] = l[A >> 2], l[o + 5724 >> 2] = u, Ne = l[A + 24 >> 2], v = l[A + 40 >> 2], l[(u = o + 5704 | 0) >> 2] = l[A + 36 >> 2], l[u + 4 >> 2] = v, l[o + 5712 >> 2] = l[A + 44 >> 2], u = l[A + 32 >> 2], l[o + 5696 >> 2] = l[A + 28 >> 2], l[o + 5700 >> 2] = u, Ne >>> 0 >= 1276) break f;
																		Ke(o + 48 | 0, l[A >> 2], Ne), Ke(o + 1344 | 0, z, 4352), fr = k[0 | T];
																	}
																	if (Te = E << 16 >> 16, Me = 1, !Oe) break i;
																	u = c, Ae = D;
																	break n;
																}
																if (Ue = E << 16 >> 16, Oe = 1, Me) break a;
																i = c;
															}
															if ((0 | (ee = l[e + 4580 >> 2])) <= 0) break A;
															for (J = -2 & (M = l[e + 4588 >> 2]), ie = 1 & M, C = 0;;) {
																if (I = 0, !((0 | (c = h(C, M))) >= (0 | h(m = C + 1 | 0, M)))) {
																	if (v = 0, 1 != (0 | M)) for (; I = (((N = (oe = n[4772 + (F = e + c | 0) | 0]) >> 31) ^ oe) - N | 0) + I + (((F = (be = n[F + 4773 | 0]) >> 31) ^ be) - F) | 0, c = c + 2 | 0, (0 | J) != (0 | (v = v + 2 | 0)););
																	ie && (I = (((c = (v = n[4772 + (e + c | 0) | 0]) >> 31) ^ v) - c | 0) + I | 0);
																}
																if (Ge && l[(c = C << 2) + o >> 2] <= (0 | I) | l[c + (o + 32 | 0) >> 2] ? l[c + (o + 32 | 0) >> 2] = 1 : (a[(o + 24 | 0) + (C << 1) >> 1] = E, l[(C << 2) + o >> 2] = I), (0 | ee) == (0 | (C = m))) break;
															}
															break A;
														}
														if (i = c, m = D, !Me) break A;
													}
													if ((0 | (c = (v = ((0 | h(D = Ue - Te | 0, f - u | 0)) / (i - u | 0) | 0) + Te | 0) << 16 >> 16)) > (0 | (E = (D >>= 2) + Te | 0))) break r;
													E = (0 | c) < (0 | (D = Ue - D | 0)) ? D : v;
													break r;
												}
												mr(7467, 4306, 251), b();
											}
											mr(7424, 4306, 281), b();
										}
										u = vA(2048 + ((c - f << 7) / l[e + 4584 >> 2] | 0) | 0), E = (h(65535 & u, Te) >>> 16 | 0) + h(u >>> 16 | 0, Te) | 0, u = c, Ae = D;
										break r;
									}
									m = D, E = E << 16 >> 16 >= 16384 ? 32767 : E << 1;
								}
								if (c = 0, (0 | (D = l[e + 4580 >> 2])) > 0) for (; v = E, I = (C = c << 2) + (o + 1328 | 0) | 0, v = (v = l[C + (o + 32 | 0) >> 2] ? g[(o + 24 | 0) + (c << 1) >> 1] : v) << 16 >> 16, C = l[9212 + (C + o | 0) >> 2], v = (0 | (v = (h(v, 65535 & C) >> 16) + h(v, C >> 16) | 0)) <= -8388608 ? -8388608 : v, l[I >> 2] = ((0 | v) >= 8388607 ? 8388607 : v) << 8, (0 | D) != (0 | (c = c + 1 | 0)););
								if (n[e + 7168 | 0] = k[o + 9228 | 0], dr(K, o + 1328 | 0, T, j, D), D = tA(K, l[e + 4580 >> 2]), !((0 | (M = l[e + 4580 >> 2])) <= 0)) {
									if (v = 0, c = 0, M >>> 0 >= 4) for (ee = -4 & M, C = 0; F = o + 1328 | 0, d[(I = c << 2) + (N = o + 8484 | 0) >> 2] = P(l[F + I >> 2]) * P(152587890625e-16), d[(J = 4 | I) + N >> 2] = P(l[F + J >> 2]) * P(152587890625e-16), d[(J = 8 | I) + N >> 2] = P(l[F + J >> 2]) * P(152587890625e-16), d[(I |= 12) + N >> 2] = P(l[I + F >> 2]) * P(152587890625e-16), c = c + 4 | 0, (0 | ee) != (0 | (C = C + 4 | 0)););
									if (C = 3 & M) for (; d[(I = c << 2) + (o + 8484 | 0) >> 2] = P(l[I + (o + 1328 | 0) >> 2]) * P(152587890625e-16), c = c + 1 | 0, (0 | C) != (0 | (v = v + 1 | 0)););
								}
								Ge = Ge + 1 | 0;
							}
						}
						return vr(s, 7180 + ((l[e + 4584 >> 2] << 2) + e | 0) | 0, l[e + 4592 >> 2] + h(l[e + 4576 >> 2], 5) << 2), l[e + 4680 >> 2] ? e = 0 : (i = l[8708 + ((l[e + 4580 >> 2] << 2) + o | 0) >> 2], l[e + 4664 >> 2] = 0, n[e + 4541 | 0] = k[e + 4765 | 0], l[e + 4544 >> 2] = i, e = (l[A + 20 >> 2] + B(l[A + 28 >> 2]) | 0) - 25 >> 3), l[r >> 2] = e, O = o + 13584 | 0, 0;
					}
					function J(e, r, A, i, f, t, o, s, c, u, g, v) {
						var w, m = P(0), D = P(0), y = P(0), I = 0, E = 0, z = 0, Z = P(0), G = 0, N = P(0), W = 0, M = 0, T = 0, F = 0, H = P(0), j = P(0), L = 0, R = 0, V = P(0), X = 0, Y = 0, x = P(0), U = P(0), S = 0, q = 0, _ = 0, ee = 0, re = P(0), Ae = 0, ie = 0, fe = P(0), te = P(0), ne = 0, ae = 0, oe = 0, se = P(0), ce = P(0), ue = P(0), be = P(0), ke = P(0), ge = 0, ve = 0, we = 0, he = 0, Pe = P(0), pe = 0, Be = 0, Ce = 0, me = 0, Qe = 0, De = 0, ye = P(0), Ie = P(0), Ee = 0, Ze = 0, Ne = 0, Me = 0, Te = P(0), Fe = 0, je = 0, Le = P(0), Re = P(0), Ve = P(0), Xe = P(0), Ye = P(0), xe = P(0), Oe = P(0), Ue = 0, Se = 0, Je = 0, qe = P(0), er = P(0), rr = P(0), Ar = 0, ir = P(0), tr = P(0), nr = P(0), ar = P(0), sr = P(0), cr = P(0), ur = P(0), br = P(0), lr = P(0), kr = P(0), gr = P(0), dr = P(0), Pr = 0, pr = 0, Br = P(0), Cr = 0, Qr = P(0), Dr = P(0), yr = P(0), Ir = P(0), Er = P(0), zr = P(0), Zr = P(0), Gr = 0, Nr = P(0), Tr = 0;
						O = w = O - 608 | 0, l[w + 600 >> 2] = 0, l[e + 18140 >> 2] = 0, I = -1;
						e: if (!((0 | A) <= 0 || (0 | (Ae = (0 | f) >= 1276 ? 1276 : f)) <= 0 || 1 == (0 | Ae) && (I = -2, l[e + 144 >> 2] == (0 | h(A, 10))))) {
							Y = l[e >> 2] + e | 0, Ee = 2051 != l[e + 108 >> 2] ? l[e + 116 >> 2] : Ee, Fe = l[e + 4 >> 2], I = l[e + 168 >> 2], l[w + 416 >> 2] = w + 596, de(Y, 10015, w + 416 | 0), l[w + 532 >> 2] = 0, Se = (0 | t) > (0 | I) ? I : t;
							r: {
								A: {
									i: {
										f: {
											t: {
												if (!(l[e + 44 >> 2] < 7 || (0 | (G = l[e + 144 >> 2])) < 16e3)) {
													if (!((0 | (t = h(l[e + 112 >> 2], A))) <= 0)) {
														if (X = 3 & t, t >>> 0 < 4) I = 0;
														else for (t &= -4, I = 0; ce = (m = (m = (m = (N = d[(T = I << 2) + r >> 2]) > ce ? ce : N) < (Z = d[(4 | T) + r >> 2]) ? m : Z) < (y = d[(8 | T) + r >> 2]) ? m : y) < (D = d[(12 | T) + r >> 2]) ? m : D, H = (m = (m = (m = N < H ? H : N) > Z ? m : Z) > y ? m : y) > D ? m : D, I = I + 4 | 0, (0 | t) != (0 | (M = M + 4 | 0)););
														if (X) for (; ce = (m = d[(I << 2) + r >> 2]) > ce ? ce : m, H = m < H ? H : m, I = I + 1 | 0, (0 | X) != (0 | (z = z + 1 | 0)););
													}
													if (_ = l[e + 7644 >> 2], pr = l[e + 7640 >> 2], E = e + 192 | 0, Ze = l[w + 596 >> 2], O = W = O - 11360 | 0, o) {
														if (T = o, M = c, I = u, (0 | (we = (De = (0 | (t = -2 & s)) > (0 | (o = (0 | h(G, 95)) / 50 | 0)) ? o : t) - (X = l[E + 7440 >> 2]) | 0)) > 0) for (ve = E + 7464 | 0, Je = E + 3852 | 0, Ne = E + 4812 | 0, ne = E + 7592 | 0, Me = E + 2892 | 0, je = E + 1932 | 0, pe = E + 972 | 0, Be = E + 12 | 0, ee = (0 | G) / 50 | 0, m = P(P(.0005699999746866524) / P(1 << ((0 | Se) <= 8 ? 8 : Se) - 8)), dr = P(m * m), Qr = P(dr * P(3));;) {
															l[E + 7460 >> 2] || (l[E + 7460 >> 2] = 1, l[E + 5772 >> 2] = 240), t = (0 | ee) > (0 | we) ? we : ee, he = l[E + 7436 >> 2];
															n: if (16e3 == (0 | (z = l[E + 8 >> 2]))) t = (0 | h(t, 3)) / 2 | 0, o = (0 | h(X, 3)) / 2 | 0;
															else {
																if (o = X, 48e3 != (0 | z)) break n;
																t = (0 | t) / 2 | 0, o = (0 | X) / 2 | 0;
															}
															c = l[Ze + 72 >> 2], s = l[E + 5772 >> 2], qe = P(We(g, T, 2892 + (E + (s << 2) | 0) | 0, ne, (0 | t) < (0 | (u = 720 - s | 0)) ? t : u, o, M, I, z) + d[E + 7456 >> 2]), d[E + 7456 >> 2] = qe;
															n: if ((0 | (s = l[E + 5772 >> 2] + t | 0)) <= 719) l[E + 5772 >> 2] = s;
															else {
																for (ie = he + 1 | 0, er = P(P(1) / P(0 | ((0 | he) >= 25 ? 25 : ie))), R = l[E + 7444 >> 2], l[E + 7444 >> 2] = ((0 | R) > 98 ? -99 : 1) + R, D = P(0), m = P(0), s = 0, u = 0; D = (D = (D = (D = D < (j = d[(z = s << 2) + Me >> 2]) ? D : j) < (N = d[Me + (4 | z) >> 2]) ? D : N) < (Z = d[Me + (8 | z) >> 2]) ? D : Z) < (y = d[Me + (12 | z) >> 2]) ? D : y, m = (m = (m = (m = m > j ? m : j) > N ? m : N) > Z ? m : Z) > y ? m : y, s = s + 4 | 0, 720 != (0 | (u = u + 4 | 0)););
																for (D = P(-D), F = P(P(1) / P(1 << Se)) >= (m > D ? m : D), s = 0; z = (G = W + 5760 | 0) + (s << 3) | 0, m = d[40672 + (u = s << 2) >> 2], u = u + Me | 0, d[z >> 2] = m * d[u >> 2], d[z + 4 >> 2] = m * d[u + 960 >> 2], d[(u = G + ((z = 479 - s | 0) << 3) | 0) >> 2] = m * d[Me + (z << 2) >> 2], d[u + 4 >> 2] = m * d[Me + (719 - s << 2) >> 2], 240 != (0 | (s = s + 1 | 0)););
																if (Ke(Me, Ne, 960), m = We(g, T, Je, ne, t = ((s = l[E + 5772 >> 2]) + t | 0) - 720 | 0, 720 + (o - s | 0) | 0, M, I, l[E + 8 >> 2]), l[E + 5772 >> 2] = t + 240, d[E + 7456 >> 2] = m, ae = 7604 + (Ce = E + (R << 6) | 0) | 0, F) t = l[E + 7444 >> 2], t = l[4 + (o = 7660 + (s = E + (((0 | t) < 2 ? 98 : -2) + t << 6) | 0) | 0) >> 2], l[ae + 56 >> 2] = l[o >> 2], l[ae + 60 >> 2] = t, t = l[4 + (o = s + 7652 | 0) >> 2], l[ae + 48 >> 2] = l[o >> 2], l[ae + 52 >> 2] = t, t = l[4 + (o = s + 7644 | 0) >> 2], l[ae + 40 >> 2] = l[o >> 2], l[ae + 44 >> 2] = t, t = l[4 + (o = s + 7636 | 0) >> 2], l[ae + 32 >> 2] = l[o >> 2], l[ae + 36 >> 2] = t, t = l[4 + (o = s + 7628 | 0) >> 2], l[ae + 24 >> 2] = l[o >> 2], l[ae + 28 >> 2] = t, t = l[4 + (o = s + 7620 | 0) >> 2], l[ae + 16 >> 2] = l[o >> 2], l[ae + 20 >> 2] = t, t = l[4 + (o = s + 7612 | 0) >> 2], l[ae + 8 >> 2] = l[o >> 2], l[ae + 12 >> 2] = t, t = l[4 + (o = s + 7604 | 0) >> 2], l[ae >> 2] = l[o >> 2], l[ae + 4 >> 2] = t;
																else {
																	if (o = 0, z = 0, (0 | (S = W + 1920 | 0)) == (0 | (R = W + 5760 | 0))) mr(3250, 3407, 580), b();
																	else {
																		if (!((0 | (F = l[c >> 2])) <= 0)) {
																			if (D = d[c + 4 >> 2], G = l[c + 44 >> 2], 1 != (0 | F)) for (u = -2 & F; m = d[(s = R + (o << 3) | 0) >> 2], t = S + (a[G + (o << 1) >> 1] << 3) | 0, d[t + 4 >> 2] = D * d[s + 4 >> 2], d[t >> 2] = D * m, m = d[(s = R + ((t = 1 | o) << 3) | 0) >> 2], t = S + (a[G + (t << 1) >> 1] << 3) | 0, d[t + 4 >> 2] = D * d[s + 4 >> 2], d[t >> 2] = D * m, o = o + 2 | 0, (0 | u) != (0 | (z = z + 2 | 0)););
																			1 & F && (m = d[(s = R + (o << 3) | 0) >> 2], t = S + (a[G + (o << 1) >> 1] << 3) | 0, d[t + 4 >> 2] = D * d[s + 4 >> 2], d[t >> 2] = D * m);
																		}
																		le(c, S);
																	}
																	if (t = 1, (U = d[W + 1920 >> 2]) == U) {
																		for (; N = d[(s = 5760 + (W + (0 - t << 3) | 0) | 0) >> 2], Z = d[(o = (W + 1920 | 0) + (t << 3) | 0) >> 2], x = P(N - Z), D = d[o + 4 >> 2], m = d[s + 4 >> 2], V = P(D + m), y = P(0), Z = P(Z + N), N = P(Z * Z), m = P(D - m), D = P(m * m), j = P(0), P(N + D) < P(1000000045813705e-33) || (j = P((m < P(0) ? P(-1.5707963705062866) : P(1.5707963705062866)) - P(P(P(m * Z) * P(P(N * P(.43157973885536194)) + D)) / P(P(P(N * P(.6784840226173401)) + D) * P(P(N * P(.0859554186463356)) + D)))), D > N || (j = m < P(0) ? P(-1.5707963705062866) : P(1.5707963705062866), m = P(Z * m), j = P(P(j + P(P(m * P(P(D * P(.43157973885536194)) + N)) / P(P(P(D * P(.6784840226173401)) + N) * P(P(D * P(.0859554186463356)) + N)))) - (m < P(0) ? P(-1.5707963705062866) : P(1.5707963705062866))))), Z = P(j * P(.15915493667125702)), j = P(Z - d[(u = (G = t << 2) + Be | 0) >> 2]), m = P(j - d[(c = G + pe | 0) >> 2]), re = P(x * x), N = P(V * V), P(re + N) < P(1000000045813705e-33) || (N < re ? y = P((x < P(0) ? P(-1.5707963705062866) : P(1.5707963705062866)) - P(P(P(x * V) * P(P(N * P(.43157973885536194)) + re)) / P(P(P(N * P(.6784840226173401)) + re) * P(P(N * P(.0859554186463356)) + re)))) : (D = P(x * V), y = P(P((x < P(0) ? P(-1.5707963705062866) : P(1.5707963705062866)) + P(P(D * P(P(re * P(.43157973885536194)) + N)) / P(P(P(re * P(.6784840226173401)) + N) * P(P(re * P(.0859554186463356)) + N)))) - (D < P(0) ? P(-1.5707963705062866) : P(1.5707963705062866))))), N = P(y * P(.15915493667125702)), Z = P(N - Z), D = NA(y = P(Z - j)), o = P(p(D)) < P(2147483648) ? ~~D : -2147483648, z = G + W | 0, D = NA(m), s = P(p(D)) < P(2147483648) ? ~~D : -2147483648, j = P(m - P(0 | s)), m = P(y - P(0 | o)), d[z >> 2] = P(p(j)) + P(p(m)), D = d[(o = G + je | 0) >> 2], m = P(m * m), y = P(m * m), d[G + (W + 1e4 | 0) >> 2] = P(P(1) / P(P(y * P(62341.81640625)) + P(1))) + P(-.014999999664723873), m = P(j * j), d[G + (W + 960 | 0) >> 2] = P(P(1) / P(P(P(P(P(y + y) + P(D + P(m * m))) * P(.25)) * P(62341.81640625)) + P(1))) + P(-.014999999664723873), d[u >> 2] = N, d[c >> 2] = Z, d[o >> 2] = y, 240 != (0 | (t = t + 1 | 0)););
																		for (s = 2, m = d[W + 10008 >> 2]; Z = d[(t = (o = s << 2) + (W + 960 | 0) | 0) >> 2], y = d[9996 + (o + W | 0) >> 2], D = d[(W + 1e4 | 0) + ((s = s + 1 | 0) << 2) >> 2], m = P((m < (y = D < y ? y : D) ? m : y) + P(-.10000000149011612)), d[t >> 2] = (m < Z ? Z : m) * P(.8999999761581421), m = D, 239 != (0 | s););
																		for (l[(S = Ce + 7620 | 0) >> 2] = 0, (F = l[E + 7436 >> 2]) || (l[E + 7008 >> 2] = 1343554297, l[E + 7012 >> 2] = 1343554297, l[E + 7080 >> 2] = -803929351, l[E + 7084 >> 2] = -803929351, l[E + 7088 >> 2] = -803929351, l[E + 7092 >> 2] = -803929351, l[E + 7016 >> 2] = 1343554297, l[E + 7020 >> 2] = 1343554297, l[E + 7096 >> 2] = -803929351, l[E + 7100 >> 2] = -803929351, l[E + 7024 >> 2] = 1343554297, l[E + 7028 >> 2] = 1343554297, l[E + 7104 >> 2] = -803929351, l[E + 7108 >> 2] = -803929351, l[E + 7032 >> 2] = 1343554297, l[E + 7036 >> 2] = 1343554297, l[E + 7112 >> 2] = -803929351, l[E + 7116 >> 2] = -803929351, l[E + 7040 >> 2] = 1343554297, l[E + 7044 >> 2] = 1343554297, l[E + 7048 >> 2] = 1343554297, l[E + 7052 >> 2] = 1343554297, l[E + 7120 >> 2] = -803929351, l[E + 7124 >> 2] = -803929351, l[E + 7056 >> 2] = 1343554297, l[E + 7060 >> 2] = 1343554297, l[E + 7136 >> 2] = -803929351, l[E + 7140 >> 2] = -803929351, l[E + 7128 >> 2] = -803929351, l[E + 7132 >> 2] = -803929351, l[E + 7064 >> 2] = 1343554297, l[E + 7068 >> 2] = 1343554297, l[E + 7072 >> 2] = 1343554297, l[E + 7144 >> 2] = -803929351, l[E + 7148 >> 2] = -803929351, l[E + 7076 >> 2] = 1343554297), se = P(P(1) / P(0 | ((0 | he) >= 10 ? 10 : ie))), rr = P(P(1) - P(P(1) / P(0 | ((0 | he) >= 100 ? 100 : ie)))), m = P(U + U), D = P(m * m), m = d[W + 1924 >> 2], m = P(m + m), D = P(D + P(m * m)), m = d[W + 5756 >> 2], y = P(m * m), m = d[W + 1932 >> 2], Z = P(m * m), m = d[W + 1928 >> 2], N = P(m * m), m = d[W + 5752 >> 2], D = P(D + P(y + P(Z + P(N + P(m * m))))), m = d[W + 5748 >> 2], y = P(m * m), m = d[W + 1940 >> 2], Z = P(m * m), m = d[W + 1936 >> 2], N = P(m * m), m = d[W + 5744 >> 2], D = P(D + P(y + P(Z + P(N + P(m * m))))), m = d[W + 5740 >> 2], y = P(m * m), m = d[W + 1948 >> 2], Z = P(m * m), m = d[W + 1944 >> 2], N = P(m * m), m = d[W + 5736 >> 2], Gr = W, Nr = P(P(fr(+P(P(D + P(y + P(Z + P(N + P(m * m))))) + P(1000000013351432e-25)))) * P(.7213475108146667)), d[Gr + 9888 >> 2] = Nr, ue = P(0), t = 0, s = 4, fe = P(0), Le = P(0), Re = P(0), Ve = P(0), Te = P(0), Pe = P(0);;) {
																			if (te = P(0), x = P(0), Z = P(0), (0 | (c = l[41632 + (G = (o = t + 1 | 0) << 2) >> 2])) > (0 | s)) for (; m = d[4 + (z = 5760 + (W + (0 - s << 3) | 0) | 0) >> 2], D = P(m * m), m = d[4 + (u = (W + 1920 | 0) + (s << 3) | 0) >> 2], y = P(m * m), m = d[u >> 2], N = P(m * m), m = d[z >> 2], D = P(D + P(y + P(N + P(m * m)))), m = d[(u = s << 2) + (W + 960 | 0) >> 2], x = P(P(D * (m < P(0) ? P(0) : m)) + x), Z = P(Z + D), te = P(P(P(D + D) * P(P(.5) - d[u + W >> 2])) + te), (0 | c) != (0 | (s = s + 1 | 0)););
																			if (!(Z == Z & Z < P(1e9))) {
																				l[ae >> 2] = 0;
																				break n;
																			}
																			if (s = (R = t << 2) + (E + h(l[E + 7432 >> 2], 72) | 0) | 0, d[s + 5856 >> 2] = Z, ye = P(Z + P(1000000013351432e-25)), m = P(fr(+ye)), d[G + (W + 9888 | 0) >> 2] = m * P(.7213475108146667), d[R + (W + 11200 | 0) >> 2] = m, d[s + 6432 >> 2] = m, z = 7008 + (G = E + R | 0) | 0, u = G + 7080 | 0, F ? (D = d[7008 + (s = E + R | 0) >> 2], y = d[s + 7080 >> 2]) : (d[7080 + (s = E + R | 0) >> 2] = m, d[s + 7008 >> 2] = m, D = m, y = m), +y > +D + 7.5 && (P(y - m) > P(m - D) ? (y = P(y + P(-.009999999776482582)), d[u >> 2] = y) : (D = P(D + P(.009999999776482582)), d[z >> 2] = D)), Ie = P(Z + P(10000000036274937e-31)), m > y ? (d[u >> 2] = m, D = D < (y = P(m + P(-15))) ? y : D, d[z >> 2] = D, y = m) : m < D && (d[z >> 2] = m, y = (D = P(m + P(15))) < y ? D : y, d[u >> 2] = y, D = m), be = P(x / Ie), s = G + 5776 | 0, ke = d[G + 5856 >> 2], re = d[G + 5928 >> 2], x = d[G + 6e3 >> 2], V = d[G + 6072 >> 2], U = d[G + 6144 >> 2], j = d[G + 6216 >> 2], N = d[G + 6288 >> 2], Z = d[G + 6360 >> 2], Z = (Z = P(P(P(P(P(P(P(P(P(P(Q(ke)) + P(0)) + P(Q(re))) + P(Q(x))) + P(Q(V))) + P(Q(U))) + P(Q(j))) + P(Q(N))) + P(Q(Z))) / P(Q(+P(P(P(P(P(P(P(P(P(ke + P(0)) + re) + x) + V) + U) + j) + N) + Z) * P(8)) + 1e-15)))) > P(.9900000095367432) ? P(.9900000095367432) : Z, Z = P(Z * Z), N = P(Z * Z), Z = (Z = P(d[s >> 2] * N)) < be ? be : Z, d[R + (W + 11280 | 0) >> 2] = Z, ue = P(ue + Z), ue = t >>> 0 >= 9 ? P(ue - d[11244 + (W + R | 0) >> 2]) : ue, Pe = P(Pe + P(Q(ye))), Le = P(Le + P(te / Ie)), Ve = P(Ve + N), Te = P(Te + P(P(m - D) / P(P(y - D) + P(9999999747378752e-21)))), d[s >> 2] = Z, fe = (m = P(P(P(P(t - 18 | 0) * P(.029999999329447746)) + P(1)) * ue)) < fe ? fe : m, Re = P(P(Z * P(t - 8 | 0)) + Re), s = c, 18 == (0 | (t = o))) break;
																		}
																		for (Z = d[W + 9888 >> 2], d[W + 9808 >> 2] = Z, te = P(Z + P(-2.5)), d[W + 9728 >> 2] = te, t = 1, o = 4; s = l[41632 + (c = t << 2) >> 2], m = P(s - o | 0), m = P(P(m + m) * P(.25)), Z = (D = P(Z + m)) < (y = d[c + (W + 9888 | 0) >> 2]) ? D : y, d[c + (W + 9808 | 0) >> 2] = Z, D = P(te - m), te = (m = P(y + P(-2.5))) < D ? D : m, d[c + (W + 9728 | 0) >> 2] = te, o = s, 19 != (0 | (t = t + 1 | 0)););
																		for (t = 16, o = 192, m = d[W + 9796 >> 2], Z = d[W + 9876 >> 2]; s = (c = t << 2) + (W + 9808 | 0) | 0, u = o, o = l[c + 41632 >> 2], D = P(u - o | 0), N = P(P(D + D) * P(.25)), y = P(Z + N), Z = (D = d[s >> 2]) > y ? y : D, d[s >> 2] = Z, D = P(m - N), m = (m = d[(s = c + (W + 9728 | 0) | 0) >> 2]) < D ? D : m, d[s >> 2] = m, s = t, t = t - 1 | 0, s;);
																		for (s = 0; D = P(0), t = 7648 + (s + Ce | 0) | 0, y = d[(o = s << 2) + (W + 9888 | 0) >> 2], Z = (m = P(d[o + (W + 9728 | 0) >> 2] - y)) < P(0) ? P(0) : m, m = P(y - P(d[o + (W + 9808 | 0) >> 2] + P(2.5))), Ar = C(+P(P(Z + (m < P(0) ? P(0) : m)) * P(64)) + .5), o = p(Ar) < 2147483648 ? ~~Ar : -2147483648, n[0 | t] = (0 | o) >= 255 ? 255 : o, o = 0, 19 != (0 | (s = s + 1 | 0)););
																		for (;;) {
																			for (t = E + h(o, 72) | 0, ir = d[t + 6440 >> 2], tr = d[t + 6436 >> 2], nr = d[t + 6432 >> 2], ar = d[t + 6500 >> 2], Br = d[t + 6496 >> 2], te = d[t + 6492 >> 2], ue = d[t + 6488 >> 2], Ie = d[t + 6484 >> 2], ye = d[t + 6480 >> 2], be = d[t + 6476 >> 2], ke = d[t + 6472 >> 2], re = d[t + 6468 >> 2], x = d[t + 6464 >> 2], V = d[t + 6460 >> 2], U = d[t + 6456 >> 2], j = d[t + 6452 >> 2], N = d[t + 6448 >> 2], Z = d[t + 6444 >> 2], m = P(999999986991104), t = 0; s = E + h(t, 72) | 0, y = P(ar - d[s + 6500 >> 2]), Xe = P(y * y), y = P(Br - d[s + 6496 >> 2]), Ye = P(y * y), y = P(te - d[s + 6492 >> 2]), xe = P(y * y), y = P(ue - d[s + 6488 >> 2]), Oe = P(y * y), y = P(Ie - d[s + 6484 >> 2]), sr = P(y * y), y = P(ye - d[s + 6480 >> 2]), cr = P(y * y), y = P(be - d[s + 6476 >> 2]), ur = P(y * y), y = P(ke - d[s + 6472 >> 2]), br = P(y * y), y = P(re - d[s + 6468 >> 2]), lr = P(y * y), y = P(x - d[s + 6464 >> 2]), kr = P(y * y), y = P(V - d[s + 6460 >> 2]), gr = P(y * y), y = P(U - d[s + 6456 >> 2]), Dr = P(y * y), y = P(j - d[s + 6452 >> 2]), yr = P(y * y), y = P(N - d[s + 6448 >> 2]), Ir = P(y * y), y = P(Z - d[s + 6444 >> 2]), Er = P(y * y), y = P(ir - d[s + 6440 >> 2]), zr = P(y * y), y = P(tr - d[s + 6436 >> 2]), Zr = P(y * y), y = P(nr - d[s + 6432 >> 2]), y = P(Xe + P(Ye + P(xe + P(Oe + P(sr + P(cr + P(ur + P(br + P(lr + P(kr + P(gr + P(Dr + P(yr + P(Ir + P(Er + P(zr + P(Zr + P(P(y * y) + P(0))))))))))))))))))), m = (0 | t) == (0 | o) || m < y ? m : y, 8 != (0 | (t = t + 1 | 0)););
																			if (D = P(D + m), 8 == (0 | (o = o + 1 | 0))) break;
																		}
																		for (te = P(0), U = (0 | he) < 2 ? P(0) : rr, j = P(D * P(.125)), R = l[E + 5852 >> 2], t = 0, o = 4, G = 0, x = P(0), y = P(0), D = P(0);;) {
																			if (m = P(0), s = o, (0 | (c = l[41632 + ((u = t + 1 | 0) << 2) >> 2])) > (0 | o)) for (; Z = m, m = d[4 + (F = 5760 + (W + (0 - s << 3) | 0) | 0) >> 2], N = P(m * m), m = d[4 + (z = (W + 1920 | 0) + (s << 3) | 0) >> 2], V = P(m * m), m = d[z >> 2], re = P(m * m), m = d[F >> 2], m = P(Z + P(N + P(V + P(re + P(m * m))))), (0 | c) != (0 | (s = s + 1 | 0)););
																			if (V = m < (Z = P(U * d[(s = 7152 + ((z = t << 2) + E | 0) | 0) >> 2])) ? Z : m, d[s >> 2] = V, N = (s = t >>> 0 < 11) ? m : P(-0), (x = m < x ? x : m) < P(m * P(1e9)) && (Z = P(c - o | 0), G = P(Qr * Z) < (m > V ? m : V) || P(dr * Z) < m ? u : G), y = P(y + N), D = P(D + (s ? P(-0) : m)), l[z + (W + 10960 | 0) >> 2] = P(te * P((0 | t) < (0 | R) ? .009999999776482582 : .05000000074505806)) > m, te = m < (Z = P(te * P(.05000000074505806))) ? Z : m, o = c, 18 == (0 | (t = u))) break;
																		}
																		for (48e3 == l[E + 8 >> 2] ? (Z = (m = P(U * d[E + 7224 >> 2])) > (N = P(qe * P(.00027777778450399637))) ? m : N, d[E + 7224 >> 2] = Z, m = P((t = 20 == (0 | R)) ? 10 : 30), G = P(P(dr * P(m * P(3))) * P(160)) < (Z < N ? N : Z) | N > P(P(dr * m) * P(160)) ? 20 : G, D = P(N + D), s = N < P(P(t ? .009999999776482582 : .05000000074505806) * te), l[W + 11032 >> 2] = s) : s = l[W + 11032 >> 2], m = P(j / P(18)), d[Ce + 7644 >> 2] = P(D > y ? y / D : 1), 20 == (0 | G) && (t = 18, s) || (o = (t = G) - 1 | 0) >>> 0 > 17 || (t = l[(W + 10960 | 0) + (o << 2) >> 2] ? o : G), o = t, Br = P(Q(m)), m = (m = P(d[E + 7424 >> 2] + P(-.003000000026077032))) > (D = P(P(or(+Pe)) * P(20))) ? m : D, d[E + 7424 >> 2] = m, d[E + 7428 >> 2] = P(P(P(1) - er) * d[E + 7428 >> 2]) + (D < P(m + P(-30)) ? er : P(-0)), G = l[E + 7436 >> 2], u = 0, te = d[W + 11260 >> 2], ue = d[W + 11256 >> 2], Ie = d[W + 11252 >> 2], ye = d[W + 11248 >> 2], be = d[W + 11244 >> 2], ke = d[W + 11240 >> 2], re = d[W + 11236 >> 2], x = d[W + 11232 >> 2], V = d[W + 11228 >> 2], U = d[W + 11224 >> 2], j = d[W + 11220 >> 2], N = d[W + 11216 >> 2], Z = d[W + 11212 >> 2], y = d[W + 11208 >> 2], D = d[W + 11204 >> 2], m = d[W + 11200 >> 2], t = 0; s = t << 6, d[(W + 11168 | 0) + (t << 2) >> 2] = P(d[s + 41772 >> 2] * te) + P(P(d[s + 41768 >> 2] * ue) + P(P(d[s + 41764 >> 2] * Ie) + P(P(d[s + 41760 >> 2] * ye) + P(P(d[s + 41756 >> 2] * be) + P(P(d[s + 41752 >> 2] * ke) + P(P(d[s + 41748 >> 2] * re) + P(P(d[s + 41744 >> 2] * x) + P(P(d[s + 41740 >> 2] * V) + P(P(d[s + 41736 >> 2] * U) + P(P(d[s + 41732 >> 2] * j) + P(P(d[s + 41728 >> 2] * N) + P(P(d[s + 41724 >> 2] * Z) + P(P(d[s + 41720 >> 2] * y) + P(P(d[s + 41716 >> 2] * D) + P(P(d[s + 41712 >> 2] * m) + P(0)))))))))))))))), 8 != (0 | (t = t + 1 | 0)););
																		for (;;) {
																			for (z = u << 4, s = 0, m = P(0); c = (t = 1 | s) << 2, D = P(d[41712 + (t + z << 2) >> 2] * P(.5)), y = d[c + (t = E + 7080 | 0) >> 2], F = t, t = s << 2, m = P(P(D * P(y + d[c + (c = E + 7008 | 0) >> 2])) + P(P(P(d[41712 + (s + z << 2) >> 2] * P(.5)) * P(d[F + t >> 2] + d[t + c >> 2])) + m)), 16 != (0 | (s = s + 2 | 0)););
																			if (d[(W + 9968 | 0) + (u << 2) >> 2] = m, 8 == (0 | (u = u + 1 | 0))) break;
																		}
																		if (sr = P(Le / P(18)), d[S >> 2] = P(P(P(1) - sr) * P((0 | G) < 10 ? .5 : Te / P(18))) + sr, D = P(fe / P(9)), m = (m = P(d[E + 5848 >> 2] * P(.800000011920929))) < D ? D : m, d[E + 5848 >> 2] = m, d[(c = Ce + 7612 | 0) >> 2] = Re * P(.015625), s = (0 | G) >= 9999 ? 1e4 : G + 1 | 0, l[E + 7436 >> 2] = s, l[E + 7432 >> 2] = (l[E + 7432 >> 2] + 1 | 0) % 8, d[(t = Ce + 7608 | 0) >> 2] = m, ue = d[E + 7356 >> 2], cr = d[E + 7260 >> 2], Xe = d[W + 11168 >> 2], Ie = d[E + 7324 >> 2], ye = P(Xe + Ie), ur = d[E + 7228 >> 2], br = d[E + 7292 >> 2], be = P(ur + br), Pe = P(P(ue * P(-1.4349000453948975)) + P(P(cr * P(.6969299912452698)) + P(P(ye * P(-.12298999726772308)) + P(be * P(.49195000529289246))))), d[W + 11056 >> 2] = Pe, ke = d[E + 7360 >> 2], lr = d[E + 7264 >> 2], Ye = d[W + 11172 >> 2], re = d[E + 7328 >> 2], x = P(Ye + re), kr = d[E + 7232 >> 2], gr = d[E + 7296 >> 2], V = P(kr + gr), er = P(P(ke * P(-1.4349000453948975)) + P(P(lr * P(.6969299912452698)) + P(P(x * P(-.12298999726772308)) + P(V * P(.49195000529289246))))), d[W + 11060 >> 2] = er, U = d[E + 7364 >> 2], qe = d[E + 7268 >> 2], xe = d[W + 11176 >> 2], j = d[E + 7332 >> 2], N = P(xe + j), rr = d[E + 7236 >> 2], ir = d[E + 7300 >> 2], Z = P(rr + ir), tr = P(P(U * P(-1.4349000453948975)) + P(P(qe * P(.6969299912452698)) + P(P(N * P(-.12298999726772308)) + P(Z * P(.49195000529289246))))), d[W + 11064 >> 2] = tr, y = d[E + 7368 >> 2], D = d[E + 7272 >> 2], Oe = d[W + 11180 >> 2], m = d[E + 7336 >> 2], nr = d[E + 7240 >> 2], ar = d[E + 7304 >> 2], te = P(P(y * P(-1.4349000453948975)) + P(P(D * P(.6969299912452698)) + P(P(P(Oe + m) * P(-.12298999726772308)) + P(P(nr + ar) * P(.49195000529289246))))), d[W + 11068 >> 2] = te, fe = P(P(1) - se), d[E + 7368 >> 2] = P(y * fe) + P(se * Oe), d[E + 7364 >> 2] = P(fe * U) + P(se * xe), d[E + 7360 >> 2] = P(fe * ke) + P(se * Ye), d[E + 7356 >> 2] = P(fe * ue) + P(se * Xe), d[W + 11096 >> 2] = P(qe * P(-.5345199704170227)) + P(P(N * P(.5345199704170227)) + P(Z * P(-.26725998520851135))), d[W + 11092 >> 2] = P(lr * P(-.5345199704170227)) + P(P(x * P(.5345199704170227)) + P(V * P(-.26725998520851135))), x = P(P(cr * P(-.5345199704170227)) + P(P(ye * P(.5345199704170227)) + P(be * P(-.26725998520851135)))), d[W + 11088 >> 2] = x, V = P(P(P(Oe - m) * P(.6324599981307983)) + P(P(nr - ar) * P(.31622999906539917))), d[W + 11084 >> 2] = V, U = P(P(P(xe - j) * P(.6324599981307983)) + P(P(rr - ir) * P(.31622999906539917))), d[W + 11080 >> 2] = U, j = P(P(P(Ye - re) * P(.6324599981307983)) + P(P(kr - gr) * P(.31622999906539917))), d[W + 11076 >> 2] = j, N = P(P(P(Xe - Ie) * P(.6324599981307983)) + P(P(ur - br) * P(.31622999906539917))), d[W + 11072 >> 2] = N, R = (0 | G) < 3 ? 20 : o, y = P(Ve / P(18)), Te = d[E + 7388 >> 2], (0 | s) <= 5 ? (fe = d[E + 7420 >> 2], Le = d[E + 7412 >> 2], Re = d[E + 7408 >> 2], Ve = d[E + 7404 >> 2], Pe = d[E + 7400 >> 2], Z = d[E + 7396 >> 2], m = d[E + 7392 >> 2]) : (Te = P(P(fe * Te) + P(Pe * P(se * Pe))), d[E + 7388 >> 2] = Te, m = P(P(fe * d[E + 7392 >> 2]) + P(er * P(se * er))), d[E + 7392 >> 2] = m, Z = P(P(fe * d[E + 7396 >> 2]) + P(tr * P(se * tr))), d[E + 7396 >> 2] = Z, Pe = P(P(fe * d[E + 7400 >> 2]) + P(te * P(se * te))), d[E + 7400 >> 2] = Pe, Ve = P(P(fe * d[E + 7404 >> 2]) + P(N * P(se * N))), d[E + 7404 >> 2] = Ve, Re = P(P(fe * d[E + 7408 >> 2]) + P(j * P(se * j))), d[E + 7408 >> 2] = Re, Le = P(P(fe * d[E + 7412 >> 2]) + P(U * P(se * U))), d[E + 7412 >> 2] = Le, d[E + 7416 >> 2] = P(fe * d[E + 7416 >> 2]) + P(V * P(se * V)), fe = P(P(fe * d[E + 7420 >> 2]) + P(x * P(se * x))), d[E + 7420 >> 2] = fe), d[W + 11056 >> 2] = Xe - d[W + 9968 >> 2], d[W + 11060 >> 2] = Ye - d[W + 9972 >> 2], d[W + 11064 >> 2] = xe - d[W + 9976 >> 2], d[W + 11068 >> 2] = Oe - d[W + 9980 >> 2], d[E + 7260 >> 2] = ur, d[E + 7328 >> 2] = gr, d[E + 7228 >> 2] = Xe, d[E + 7296 >> 2] = lr, d[E + 7264 >> 2] = kr, d[E + 7332 >> 2] = ir, d[E + 7232 >> 2] = Ye, d[E + 7300 >> 2] = qe, d[E + 7268 >> 2] = rr, d[E + 7336 >> 2] = ar, d[E + 7236 >> 2] = xe, d[E + 7304 >> 2] = D, d[E + 7272 >> 2] = nr, d[E + 7240 >> 2] = Oe, d[E + 7324 >> 2] = br, d[E + 7292 >> 2] = cr, D = d[E + 7308 >> 2], d[E + 7308 >> 2] = d[E + 7276 >> 2], d[E + 7340 >> 2] = D, d[E + 7276 >> 2] = d[E + 7244 >> 2], d[E + 7244 >> 2] = d[W + 11184 >> 2], d[E + 7344 >> 2] = d[E + 7312 >> 2], d[E + 7312 >> 2] = d[E + 7280 >> 2], d[E + 7280 >> 2] = d[E + 7248 >> 2], d[E + 7248 >> 2] = d[W + 11188 >> 2], d[E + 7348 >> 2] = d[E + 7316 >> 2], d[E + 7316 >> 2] = d[E + 7284 >> 2], d[E + 7284 >> 2] = d[E + 7252 >> 2], d[E + 7252 >> 2] = d[W + 11192 >> 2], d[E + 7352 >> 2] = d[E + 7320 >> 2], d[E + 7320 >> 2] = d[E + 7288 >> 2], d[E + 7288 >> 2] = d[E + 7256 >> 2], d[E + 7256 >> 2] = d[W + 11196 >> 2], d[W + 11132 >> 2] = P(Q(fe)) + P(-1.9187949895858765), d[W + 11124 >> 2] = P(Q(Le)) + P(-1.260756015777588), d[W + 11120 >> 2] = P(Q(Re)) + P(-2.1633129119873047), d[W + 11116 >> 2] = P(Q(Ve)) + P(-3.7732150554656982), d[W + 11112 >> 2] = P(Q(Pe)) + P(-1.599784016609192), d[W + 11108 >> 2] = P(Q(Z)) + P(-1.7706340551376343), d[W + 11104 >> 2] = P(Q(m)) + P(-3.475287914276123), d[W + 11100 >> 2] = P(Q(Te)) + P(-5.6849470138549805), d[W + 11128 >> 2] = Br + P(-.7799999713897705), d[W + 11136 >> 2] = d[t >> 2] + P(-.15472300350666046), m = d[S >> 2], d[W + 11144 >> 2] = y + P(-.7437170147895813), d[W + 11140 >> 2] = m + P(-.7246429920196533), d[W + 11148 >> 2] = d[c >> 2] + P(.06921599805355072), d[W + 11152 >> 2] = d[E + 7428 >> 2] + P(-.06792999804019928), ze(43872, me = W + 9600 | 0, W + 11056 | 0), o = 0, s = 0, z = 0, O = q = O - 512 | 0, !((0 | (L = l[12008])) <= 0)) {
																			if (G = l[12004], (Ue = L - 1 | 0) >>> 0 >= 3) for (c = -4 & L; d[(u = q + 256 | 0) + (o << 2) >> 2] = n[o + G | 0], d[u + ((t = 1 | o) << 2) >> 2] = n[t + G | 0], d[u + ((t = 2 | o) << 2) >> 2] = n[t + G | 0], d[u + ((t = 3 | o) << 2) >> 2] = n[t + G | 0], o = o + 4 | 0, (0 | c) != (0 | (z = z + 4 | 0)););
																			if (t = 3 & L) for (; d[(q + 256 | 0) + (o << 2) >> 2] = n[o + G | 0], o = o + 1 | 0, (0 | t) != (0 | (s = s + 1 | 0)););
																			if (!((0 | L) <= 0)) {
																				for (oe = h(L, 3), S = l[12005], G = -2 & (Qe = l[12007]), u = 1 & Qe, ie = Qe - 1 | 0, s = 0;;) {
																					if ((0 | Qe) > 0) {
																						if (m = d[(t = (q + 256 | 0) + (s << 2) | 0) >> 2], o = 0, z = 0, ie) for (; m = P(P(P(n[S + (h(c = 1 | o, oe) + s | 0) | 0]) * d[me + (c << 2) >> 2]) + P(P(P(n[S + (h(o, oe) + s | 0) | 0]) * d[me + (o << 2) >> 2]) + m)), o = o + 2 | 0, (0 | G) != (0 | (z = z + 2 | 0)););
																						u && (m = P(P(P(n[S + (h(o, oe) + s | 0) | 0]) * d[me + (o << 2) >> 2]) + m)), d[t >> 2] = m;
																					}
																					if ((0 | L) == (0 | (s = s + 1 | 0))) break;
																				}
																				for (G = -2 & L, u = 1 & L, he = l[12006], s = 0;;) {
																					if (m = d[(t = (q + 256 | 0) + (s << 2) | 0) >> 2], o = 0, z = 0, Ue) for (; m = P(P(P(n[he + (h(c = 1 | o, oe) + s | 0) | 0]) * d[ve + (c << 2) >> 2]) + P(P(P(n[he + (h(o, oe) + s | 0) | 0]) * d[ve + (o << 2) >> 2]) + m)), o = o + 2 | 0, (0 | G) != (0 | (z = z + 2 | 0)););
																					if (u && (m = P(P(P(n[he + (h(o, oe) + s | 0) | 0]) * d[ve + (o << 2) >> 2]) + m)), d[t >> 2] = m, (0 | L) == (0 | (s = s + 1 | 0))) break;
																				}
																				if (o = 0, !((0 | L) <= 0)) {
																					for (; D = P(P(d[(s = (q + 256 | 0) + (o << 2) | 0) >> 2] * P(.0078125)) * P(.5)), m = P(1), D < P(8) && (m = P(-1), D > P(-8) && (m = P(0), D == D && (D = (t = D < P(0)) ? P(-D) : D, m = P(C(P(P(D * P(25)) + P(.5)))), c = P(p(m)) < P(2147483648) ? ~~m : -2147483648, m = P(P(P(0 | c) * P(-.03999999910593033)) + D), D = d[42224 + (c << 2) >> 2], m = P(P(P(m * P(P(1) - P(D * D))) * P(P(1) - P(D * m))) + D), m = t ? P(-m) : m))), d[s >> 2] = P(m * P(.5)) + P(.5), (0 | L) != (0 | (o = o + 1 | 0)););
																					if (!((0 | L) <= 0)) {
																						if (u = l[12004], z = 0, o = 0, Ue >>> 0 >= 3) for (s = -4 & L, G = 0; d[(c = q + 128 | 0) + (o << 2) >> 2] = n[u + (o + L | 0) | 0], d[c + ((t = 1 | o) << 2) >> 2] = n[u + (t + L | 0) | 0], d[c + ((t = 2 | o) << 2) >> 2] = n[u + (t + L | 0) | 0], d[c + ((t = 3 | o) << 2) >> 2] = n[u + (t + L | 0) | 0], o = o + 4 | 0, (0 | s) != (0 | (G = G + 4 | 0)););
																						if (t = 3 & L) for (; d[(q + 128 | 0) + (o << 2) >> 2] = n[u + (o + L | 0) | 0], o = o + 1 | 0, (0 | t) != (0 | (z = z + 1 | 0)););
																						if (!((0 | L) <= 0)) {
																							for (F = L + S | 0, G = -2 & Qe, u = 1 & Qe, s = 0;;) {
																								if ((0 | Qe) > 0) {
																									if (m = d[(t = (q + 128 | 0) + (s << 2) | 0) >> 2], o = 0, z = 0, ie) for (; m = P(P(P(n[F + (h(c = 1 | o, oe) + s | 0) | 0]) * d[me + (c << 2) >> 2]) + P(P(P(n[F + (h(o, oe) + s | 0) | 0]) * d[me + (o << 2) >> 2]) + m)), o = o + 2 | 0, (0 | G) != (0 | (z = z + 2 | 0)););
																									u && (m = P(P(P(n[F + (h(o, oe) + s | 0) | 0]) * d[me + (o << 2) >> 2]) + m)), d[t >> 2] = m;
																								}
																								if ((0 | L) == (0 | (s = s + 1 | 0))) break;
																							}
																							for (G = -2 & L, u = 1 & L, F = L + he | 0, s = 0;;) {
																								if (m = d[(t = (q + 128 | 0) + (s << 2) | 0) >> 2], o = 0, z = 0, Ue) for (; m = P(P(P(n[F + (h(c = 1 | o, oe) + s | 0) | 0]) * d[ve + (c << 2) >> 2]) + P(P(P(n[F + (h(o, oe) + s | 0) | 0]) * d[ve + (o << 2) >> 2]) + m)), o = o + 2 | 0, (0 | G) != (0 | (z = z + 2 | 0)););
																								if (u && (m = P(P(P(n[F + (h(o, oe) + s | 0) | 0]) * d[ve + (o << 2) >> 2]) + m)), d[t >> 2] = m, (0 | L) == (0 | (s = s + 1 | 0))) break;
																							}
																							if (o = 0, !((0 | L) <= 0)) {
																								for (; D = P(P(d[(s = (q + 128 | 0) + (o << 2) | 0) >> 2] * P(.0078125)) * P(.5)), m = P(1), D < P(8) && (m = P(-1), D > P(-8) && (m = P(0), D == D && (D = (t = D < P(0)) ? P(-D) : D, m = P(C(P(P(D * P(25)) + P(.5)))), c = P(p(m)) < P(2147483648) ? ~~m : -2147483648, m = P(P(P(0 | c) * P(-.03999999910593033)) + D), D = d[42224 + (c << 2) >> 2], m = P(P(P(m * P(P(1) - P(D * D))) * P(P(1) - P(D * m))) + D), m = t ? P(-m) : m))), d[s >> 2] = P(m * P(.5)) + P(.5), (0 | L) != (0 | (o = o + 1 | 0)););
																								if (!((0 | L) <= 0)) {
																									if (u = L << 1, c = l[12004], G = 0, o = 0, Ue >>> 0 >= 3) for (s = -4 & L, z = 0; d[q + (o << 2) >> 2] = n[c + (o + u | 0) | 0], d[q + ((t = 1 | o) << 2) >> 2] = n[c + (t + u | 0) | 0], d[q + ((t = 2 | o) << 2) >> 2] = n[c + (t + u | 0) | 0], d[q + ((t = 3 | o) << 2) >> 2] = n[c + (t + u | 0) | 0], o = o + 4 | 0, (0 | s) != (0 | (z = z + 4 | 0)););
																									if (t = 3 & L) for (; d[q + (o << 2) >> 2] = n[c + (o + u | 0) | 0], o = o + 1 | 0, (0 | t) != (0 | (G = G + 1 | 0)););
																									if (!((0 | L) <= 0)) {
																										if (c = 1 & L, Ue) for (o = -2 & L, s = 0, z = 0; G = q + 128 | 0, d[(u = s << 2) + (t = q + 384 | 0) >> 2] = d[u + ve >> 2] * d[u + G >> 2], d[t + (t = 4 | u) >> 2] = d[t + ve >> 2] * d[t + G >> 2], s = s + 2 | 0, (0 | o) != (0 | (z = z + 2 | 0)););
																										else s = 0;
																										if (c && (d[(t = s << 2) + (q + 384 | 0) >> 2] = d[t + ve >> 2] * d[t + (q + 128 | 0) >> 2]), !((0 | L) <= 0)) {
																											for (S = (F = L << 1) + S | 0, G = -2 & Qe, u = 1 & Qe, s = 0;;) {
																												if ((0 | Qe) > 0) {
																													if (m = d[(t = q + (s << 2) | 0) >> 2], o = 0, z = 0, ie) for (; m = P(P(P(n[S + (h(c = 1 | o, oe) + s | 0) | 0]) * d[me + (c << 2) >> 2]) + P(P(P(n[S + (h(o, oe) + s | 0) | 0]) * d[me + (o << 2) >> 2]) + m)), o = o + 2 | 0, (0 | G) != (0 | (z = z + 2 | 0)););
																													u && (m = P(P(P(n[S + (h(o, oe) + s | 0) | 0]) * d[me + (o << 2) >> 2]) + m)), d[t >> 2] = m;
																												}
																												if ((0 | L) == (0 | (s = s + 1 | 0))) break;
																											}
																											for (G = -2 & L, u = 1 & L, F = F + he | 0, s = 0;;) {
																												if (m = d[(t = q + (s << 2) | 0) >> 2], o = 0, z = 0, Ue) for (; D = P(n[F + (h(c = 1 | o, oe) + s | 0) | 0]), m = P(P(D * d[(c << 2) + (c = q + 384 | 0) >> 2]) + P(P(P(n[F + (h(o, oe) + s | 0) | 0]) * d[c + (o << 2) >> 2]) + m)), o = o + 2 | 0, (0 | G) != (0 | (z = z + 2 | 0)););
																												if (u && (m = P(P(P(n[F + (h(o, oe) + s | 0) | 0]) * d[(q + 384 | 0) + (o << 2) >> 2]) + m)), d[t >> 2] = m, (0 | L) == (0 | (s = s + 1 | 0))) break;
																											}
																											if (o = 0, !((0 | L) <= 0)) {
																												for (; N = d[(t = o << 2) + (q + 256 | 0) >> 2], Z = P(P(1) - N), y = d[t + ve >> 2], D = P(d[(s = t + q | 0) >> 2] * P(.0078125)), m = P(1), D < P(8) && (m = P(-1), D > P(-8) && (m = P(0), D == D && (D = (t = D < P(0)) ? P(-D) : D, m = P(C(P(P(D * P(25)) + P(.5)))), c = P(p(m)) < P(2147483648) ? ~~m : -2147483648, m = P(P(P(0 | c) * P(-.03999999910593033)) + D), D = d[42224 + (c << 2) >> 2], m = P(P(P(m * P(P(1) - P(D * D))) * P(P(1) - P(D * m))) + D), m = t ? P(-m) : m))), d[s >> 2] = P(N * y) + P(Z * m), (0 | L) != (0 | (o = o + 1 | 0)););
																												(0 | L) <= 0 || Ke(ve, q, L << 2);
																											}
																										}
																									}
																								}
																							}
																						}
																					}
																				}
																			}
																		}
																		O = q + 512 | 0, ze(48096, W + 11048 | 0, ve), d[Ce + 7640 >> 2] = d[W + 11052 >> 2], m = d[W + 11048 >> 2], l[Ce + 7636 >> 2] = R, d[Ce + 7624 >> 2] = m, l[E + 5852 >> 2] = R, d[Ce + 7616 >> 2] = sr, l[ae >> 2] = 1;
																	} else l[ae >> 2] = 0;
																}
															}
															if (X = X + ee | 0, !((0 | (we = we - ee | 0)) > 0)) break;
														}
														l[E + 7440 >> 2] = De - A;
													}
													if (G = w + 532 | 0, s = l[E + 8 >> 2], c = l[E + 7452 >> 2] + ((0 | A) / ((0 | s) / 400 | 0) | 0) | 0, l[E + 7452 >> 2] = c, o = g = l[E + 7448 >> 2], (0 | c) >= 8 && (o = 1 + (g + ((t = 7 + (c - ((0 | c) >= 15 ? 15 : c) | 0) | 0) >>> 3 | 0) | 0) | 0, l[E + 7448 >> 2] = o, l[E + 7452 >> 2] = (c - (-8 & t) | 0) - 8), u = l[E + 7444 >> 2], (0 | o) >= 100 && (l[E + 7448 >> 2] = o - 100), o = 0, t = g + 1 | 0, s = l[4 + (c = 7660 + (I = E + ((t = (0 | (t = (t = ((0 | s) / 50 | 0) >= (0 | A) || (0 | u) == (0 | g) ? g : 100 != (0 | t) ? t : 0) - ((0 | t) == (0 | u)) | 0)) < 0 ? 99 : t) << 6) | 0) | 0) >> 2], l[G + 56 >> 2] = l[c >> 2], l[G + 60 >> 2] = s, s = l[4 + (c = I + 7652 | 0) >> 2], l[G + 48 >> 2] = l[c >> 2], l[G + 52 >> 2] = s, s = l[4 + (c = I + 7644 | 0) >> 2], l[G + 40 >> 2] = l[c >> 2], l[G + 44 >> 2] = s, s = l[4 + (c = I + 7636 | 0) >> 2], l[G + 32 >> 2] = l[c >> 2], l[G + 36 >> 2] = s, s = l[4 + (c = I + 7628 | 0) >> 2], l[G + 24 >> 2] = l[c >> 2], l[G + 28 >> 2] = s, s = l[4 + (c = I + 7620 | 0) >> 2], l[G + 16 >> 2] = l[c >> 2], l[G + 20 >> 2] = s, s = l[4 + (c = I + 7612 | 0) >> 2], l[G + 8 >> 2] = l[c >> 2], l[G + 12 >> 2] = s, c = l[(s = I + 7604 | 0) >> 2], s = l[s + 4 >> 2], l[G >> 2] = c, l[G + 4 >> 2] = s, c) {
														I = (0 | (X = u - g | 0)) < 0, u = X + 100 | 0, m = d[G + 4 >> 2], y = P(1);
														n: {
															if ((0 | (z = 100 != (0 | (c = t + 1 | 0)) ? c : 0)) != (0 | (M = l[E + 7444 >> 2]))) {
																if (y = d[7608 + (o = E + (z << 6) | 0) >> 2], s = l[G + 32 >> 2], g = (0 | (o = l[o + 7636 >> 2])) < (0 | s) ? s : o, l[G + 32 >> 2] = g, D = m > y ? m : y, T = 1, o = 0, m = P(m + y), y = P(2), (0 | (s = 100 != (0 | (s = z + 1 | 0)) ? s : 0)) == (0 | M)) {
																	g = 0;
																	break n;
																}
																y = d[7608 + (o = E + (s << 6) | 0) >> 2], z = (0 | (o = l[o + 7636 >> 2])) < (0 | g) ? g : o, l[G + 32 >> 2] = z, D = D > y ? D : y, o = 0, m = P(m + y), y = P(3), g = 1, (0 | (s = 100 != (0 | (s = s + 1 | 0)) ? s : 0)) != (0 | M) && (y = d[7608 + (o = E + (s << 6) | 0) >> 2], o = l[o + 7636 >> 2], l[G + 32 >> 2] = (0 | o) < (0 | z) ? z : o, D = D > y ? D : y, m = P(m + y), o = 1, y = P(4), g = 0);
															} else D = m, g = 0;
															T = 0;
														}
														z = I ? u : X, (0 | (I = (0 | t) <= 0 ? 99 : t - 1 | 0)) != (0 | M) && (u = l[G + 32 >> 2], s = l[7636 + (E + (I << 6) | 0) >> 2], l[G + 32 >> 2] = (0 | s) < (0 | u) ? u : s, (0 | (I = (0 | I) <= 0 ? 99 : I - 1 | 0)) != (0 | M) && (u = l[G + 32 >> 2], s = l[7636 + (E + (I << 6) | 0) >> 2], l[G + 32 >> 2] = (0 | s) < (0 | u) ? u : s, (0 | (I = (0 | I) <= 0 ? 99 : I - 1 | 0)) != (0 | M) && (u = l[G + 32 >> 2], s = l[7636 + (E + (I << 6) | 0) >> 2], l[G + 32 >> 2] = (0 | s) < (0 | u) ? u : s, o || (0 | (u = (0 | I) <= 0 ? 99 : I - 1 | 0)) != (0 | M) && (s = l[G + 32 >> 2], o = l[7636 + (E + (u << 6) | 0) >> 2], l[G + 32 >> 2] = (0 | o) < (0 | s) ? s : o, g || (0 | (u = (0 | u) <= 0 ? 99 : u - 1 | 0)) != (0 | M) && (s = l[G + 32 >> 2], o = l[7636 + (E + (u << 6) | 0) >> 2], l[G + 32 >> 2] = (0 | o) < (0 | s) ? s : o, T || (0 | (o = (0 | u) <= 0 ? 99 : u - 1 | 0)) != (0 | M) && (s = l[G + 32 >> 2], o = l[7636 + (E + (o << 6) | 0) >> 2], l[G + 32 >> 2] = (0 | o) < (0 | s) ? s : o)))))), y = P(m / y), m = P(D + P(-.20000000298023224)), d[G + 4 >> 2] = m < y ? y : m, o = t, g = t, (0 | z) >= 16 && (g = ((0 | t) > 98 ? -99 : 1) + t | 0, c = 1 + (o = ((0 | t) > 94 ? -95 : 5) + t | 0) | 0), m = (V = d[36 + ((s = E + 7604 | 0) + (g << 6) | 0) >> 2]) < P(.10000000149011612) ? P(.10000000149011612) : V, D = P(d[20 + (s + (o << 6) | 0) >> 2] * m);
														n: if ((0 | M) != (0 | (c = 100 != (0 | c) ? c : 0))) for (Z = P(0), y = P(1);;) {
															if ((0 | M) == (0 | (g = 100 != (0 | (o = g + 1 | 0)) ? o : 0))) break n;
															if (U = d[36 + (s + (g << 6) | 0) >> 2], j = P(V - U), Z = Z < (N = P(P(P(j * P(10)) + D) / m)) ? N : Z, y = y > (N = P(P(P(j * P(-10)) + D) / m)) ? N : y, N = U < P(.10000000149011612) ? P(.10000000149011612) : U, m = P(m + N), D = P(P(N * d[20 + (s + (c << 6) | 0) >> 2]) + D), (0 | M) == (0 | (c = 100 != (0 | (o = c + 1 | 0)) ? o : 0))) break;
														}
														else y = P(1), Z = P(0);
														if (D = P(D / m), d[G + 20 >> 2] = D, m = (m = D > Z ? D : Z) < P(1) ? m : P(1), D = (D = D < y ? D : y) > P(0) ? D : P(0), (0 | z) <= 9) {
															if (y = D, Z = m, !((0 | (u = (0 | (o = l[E + 7436 >> 2])) > 15 ? 15 : o - 1 | 0)) <= 0)) {
																if (1 != (0 | u)) for (o = -2 & u, c = 0, s = E + 7604 | 0; Z = (Z = Z > (j = d[20 + (s + ((t = (0 | t) <= 0 ? 99 : t - 1 | 0) << 6) | 0) >> 2]) ? Z : j) > (N = d[20 + (s + ((t = (0 | t) <= 0 ? 99 : t - 1 | 0) << 6) | 0) >> 2]) ? Z : N, y = (y = y < j ? y : j) < N ? y : N, (0 | o) != (0 | (c = c + 2 | 0)););
																1 & u && (Z = Z > (N = d[7624 + (E + (((0 | t) <= 0 ? 99 : t - 1) << 6) | 0) >> 2]) ? Z : N, y = y < N ? y : N);
															}
															N = P(P(P(0 | z) * P(-.10000000149011612)) + P(1)), Z = P(P(V * P(.10000000149011612)) + Z), m = P(P(N * P((Z > P(1) ? P(1) : Z) - m)) + m), y = P(P(V * P(-.10000000149011612)) + y), D = P(P(N * P((y < P(0) ? P(0) : y) - D)) + D);
														}
														d[G + 28 >> 2] = m, d[G + 24 >> 2] = D;
													}
													if (O = W + 11360 | 0, m = P(-ce), (t = P(P(1) / P(1 << Se)) >= (m < H ? H : m)) | !(d[w + 568 >> 2] > P(.10000000149011612))) break t;
													m = P(d[e + 18132 >> 2] * P(.9990000128746033));
													n: {
														a: {
															o: {
																s: {
																	if ((0 | (c = h(l[e + 112 >> 2], A))) > 0) {
																		if (o = 3 & c, z = 0, c >>> 0 < 4) H = P(0), I = 0;
																		else for (t = -4 & c, I = 0, H = P(0), M = 0; D = d[(12 | (s = I << 2)) + r >> 2], y = P(D * D), D = d[(8 | s) + r >> 2], Z = P(D * D), D = d[(4 | s) + r >> 2], N = P(D * D), D = d[r + s >> 2], H = P(y + P(Z + P(N + P(P(D * D) + H)))), I = I + 4 | 0, (0 | t) != (0 | (M = M + 4 | 0)););
																		if (o) for (; D = d[(I << 2) + r >> 2], H = P(P(D * D) + H), I = I + 1 | 0, (0 | o) != (0 | (z = z + 1 | 0)););
																		if (D = P(0 | c), P(H / D) < m) break n;
																		if (o = 3 & c, z = 0, c >>> 0 >= 4) break s;
																		H = P(0), I = 0;
																		break o;
																	}
																	if (H = P(0), D = P(0 | c), !(P(P(0) / D) < m)) break a;
																	break n;
																}
																for (t = -4 & c, I = 0, H = P(0), M = 0; m = d[(12 | (s = I << 2)) + r >> 2], y = P(m * m), m = d[(8 | s) + r >> 2], Z = P(m * m), m = d[(4 | s) + r >> 2], N = P(m * m), m = d[r + s >> 2], H = P(y + P(Z + P(N + P(P(m * m) + H)))), I = I + 4 | 0, (0 | t) != (0 | (M = M + 4 | 0)););
															}
															if (o) for (; m = d[(I << 2) + r >> 2], H = P(P(m * m) + H), I = I + 1 | 0, (0 | o) != (0 | (z = z + 1 | 0)););
														}
														m = P(H / D);
													}
													d[e + 18132 >> 2] = m;
													break f;
												}
												pr = -1, l[e + 7652 >> 2] && YA(e + 192 | 0), _ = -1;
												break f;
											}
											if (t) {
												Cr = 1, u = l[w + 532 >> 2], s = 0;
												break i;
											}
										}
										if (s = -1, l[e + 140 >> 2] = -1, !(u = l[w + 532 >> 2])) {
											l[e + 18124 >> 2] = 0, ee = e + 18124 | 0, g = 0;
											break r;
										}
										if (d[w + 568 >> 2] >= P(.10000000149011612)) {
											ee = e + 18124 | 0, s = 1;
											break A;
										}
										if ((0 | (c = h(l[e + 112 >> 2], A))) <= 0) H = P(0);
										else {
											if (o = 3 & c, z = 0, c >>> 0 < 4) H = P(0), I = 0;
											else for (t = -4 & c, I = 0, H = P(0), M = 0; m = d[(12 | (s = I << 2)) + r >> 2], D = P(m * m), m = d[(8 | s) + r >> 2], y = P(m * m), m = d[(4 | s) + r >> 2], Z = P(m * m), m = d[r + s >> 2], H = P(D + P(y + P(Z + P(P(m * m) + H)))), I = I + 4 | 0, (0 | t) != (0 | (M = M + 4 | 0)););
											if (o) for (; m = d[(I << 2) + r >> 2], H = P(P(m * m) + H), I = I + 1 | 0, (0 | o) != (0 | (z = z + 1 | 0)););
										}
										s = d[e + 18132 >> 2] < P(P(H / P(0 | c)) * P(316.2300109863281));
									}
									if (l[e + 18124 >> 2] = 0, ee = e + 18124 | 0, g = 0, !u) break r;
								}
								if (-1e3 == l[e + 124 >> 2]) {
									A: {
										i: {
											if (1002 != (0 | (t = l[e + 14232 >> 2]))) {
												if (t) break i;
												t = w + 552 | 0;
												break A;
											}
											t = w + 560 | 0;
											break A;
										}
										t = w + 556 | 0;
									}
									Ar = C(+P(P(P(1) - d[t >> 2]) * P(100)) + .5), t = p(Ar) < 2147483648 ? ~~Ar : -2147483648, l[e + 140 >> 2] = t;
								}
								t = l[w + 564 >> 2], l[ee >> 2] = (0 | t) <= 12 ? 1101 : t >>> 0 <= 14 ? 1102 : t >>> 0 <= 16 ? 1103 : t >>> 0 <= 18 ? 1104 : 1105, g = u;
							}
							if (H = P(0), !(1 == l[e + 120 >> 2] | 2 != l[e + 112 >> 2])) {
								I = e + 14264 | 0, m = P(0), D = P(0), y = P(0), u = l[e + 144 >> 2] / (0 | A) | 0, be = P(P(P(-25) / P(0 | ((0 | u) <= 50 ? 50 : u))) + P(1));
								r: {
									A: {
										if ((0 | A) >= 4) {
											for (o = A - 3 | 0, c = 0; ke = d[(24 | (t = c << 3)) + r >> 2], re = d[(28 | t) + r >> 2], x = d[(16 | t) + r >> 2], V = d[(20 | t) + r >> 2], U = d[(8 | t) + r >> 2], j = d[(12 | t) + r >> 2], N = d[(t = r + t | 0) >> 2], Z = d[t + 4 >> 2], y = P(y + P(P(ke * re) + P(P(x * V) + P(P(U * j) + P(N * Z))))), m = P(m + P(P(re * re) + P(P(V * V) + P(P(j * j) + P(Z * Z))))), D = P(D + P(P(ke * ke) + P(P(x * x) + P(P(U * U) + P(N * N))))), (0 | o) > (0 | (c = c + 4 | 0)););
											if (!(D < P(1e9))) break A;
										}
										if (!(!(m < P(1e9)) | D != D) && m == m) break r;
									}
									m = P(0), y = P(0), D = P(0);
								}
								Z = m, m = d[I + 8 >> 2], Z = (m = P(P(be * P(Z - m)) + m)) < P(0) ? P(0) : m, d[I + 8 >> 2] = Z, m = d[I + 4 >> 2], y = (m = P(P(be * P(y - m)) + m)) < P(0) ? P(0) : m, d[I + 4 >> 2] = y, m = d[I >> 2], m = (m = P(P(be * P(D - m)) + m)) < P(0) ? P(0) : m, d[I >> 2] = m, (m > Z ? m : Z) > P(.0007999999797903001) ? (D = P(Q(m)), m = P(Q(Z)), Z = y < (N = P(D * m)) ? y : N, d[I + 4 >> 2] = Z, y = d[I + 12 >> 2], D = P(Q(D)), m = P(Q(m)), D = P(P(p(P(D - m))) / P(P(D + P(10000000036274937e-31)) + m)), m = P(Z / P(N + P(10000000036274937e-31))), D = P(P(D * P(Q(P(P(1) - P(m * m))))) - y), m = P(0 | u), D = P(y + P(D / m)), d[I + 12 >> 2] = D, m = (m = P(d[I + 16 >> 2] + P(P(-.019999999552965164) / m))) > D ? m : D, d[I + 16 >> 2] = m) : m = d[I + 16 >> 2], H = (m = P(m * P(20))) > P(1) ? P(1) : m;
							}
							r: {
								A: {
									if (-1e3 != (0 | (I = l[e + 164 >> 2]))) {
										if (-1 == (0 | I)) break A;
										t = l[e + 144 >> 2];
										break r;
									}
									t = l[e + 144 >> 2], I = h(t, l[e + 112 >> 2]) + ((0 | h(t, 60)) / (0 | A) | 0) | 0;
									break r;
								}
								t = l[e + 144 >> 2], I = (h(Ae, t) << 3) / (0 | A) | 0;
							}
							l[e + 160 >> 2] = I, ie = (0 | t) / (0 | A) | 0, (pe = l[e + 148 >> 2]) || (o = (((0 | (c = (0 | h(t, 12)) / (0 | A) | 0)) / 2 | 0) + ((0 | h(I, 12)) / 8 | 0) | 0) / (0 | c) | 0, I = (h(o = (0 | o) < (0 | Ae) ? o : Ae, c) << 3) / 12 | 0, l[e + 160 >> 2] = I, Ae = (0 | o) <= 1 ? 1 : o);
							r: {
								A: {
									if (!((0 | Ae) < 3 | (0 | h(ie, 24)) > (0 | I))) {
										if ((0 | ie) > 49) break A;
										if (!((0 | h(Ae, ie)) < 300 | (0 | I) < 2400)) {
											u = l[e + 40 >> 2], G = l[e + 44 >> 2], T = l[e + 112 >> 2], o = I;
											break r;
										}
									}
									if (o = l[e + 14244 >> 2], M = 0, r = 0, A = l[e + 14228 >> 2], (0 | (I = (t = 25 == (0 | ie) & 1e3 != (0 | (z = (0 | ie) > 100 ? 1002 : A || 1e3))) ? 50 : ie)) > 16 || ((10 == (0 | I) | 1e3 != (0 | z)) & 1 != (0 | f) ? (M = 50 / (0 | I) | 0, t = 3, I = 50) : (t = (0 | I) < 13, z = 1e3, I = 12 == (0 | I) ? 25 : 16)), I >>> 0 <= 399) {
										for (; r = r + 1 | 0, (0 | (I <<= 1)) < 400;);
										r <<= 3;
									}
									f = o || 1101, 1e3 == (0 | z) && (A = 1103, (0 | f) > 1103) || 1002 == (0 | z) && (A = 1101, 1102 == (0 | f)) || (A = 1001 == (0 | z) && (0 | f) < 1105 ? 1104 : f), f = l[e + 14196 >> 2];
									i: {
										switch (z - 1e3 | 0) {
											case 0:
												r = r - 16 | 96 + (A << 5) & 224;
												break i;
											case 2:
												r = (((0 | A) <= 1102 ? 1102 : A) << 5) - -64 & 96 | r | 128;
												break i;
										}
										r = r + 240 | A << 4 | 96;
									}
									if (n[0 | i] = r | (2 == (0 | f)) << 2 | t, 3 == (0 | t) && (n[i + 1 | 0] = M), I = t >>> 0 < 2 ? 1 : 2, l[e + 148 >> 2]) break e;
									I = bA(i, I, e = (0 | I) < (0 | Ae) ? Ae : I) ? -3 : e;
									break e;
								}
								u = l[e + 40 >> 2], G = l[e + 44 >> 2], T = l[e + 112 >> 2], o = I, 50 != (0 | ie) && (Pr = 1, o = h(h(T, -40) - 20 | 0, ie - 50 | 0) + I | 0);
							}
							X = (0 | h(Be = G + 90 | 0, pe ? o : o + ((0 | o) / -12 | 0) | 0)) / 100 | 0, F = h(u, 12) + 20 | 0, z = (0 | h(X, u)) / (0 | F) | 0, c = 127;
							r: {
								switch (l[e + 124 >> 2] - 3001 | 0) {
									case 1:
										c = 0;
										break r;
									case 0: break r;
								}
								(0 | (o = l[e + 140 >> 2])) >= 0 ? (o = h(o, 327) >> 8, c = 2049 == l[e + 108 >> 2] && (0 | o) >= 115 ? 115 : o) : c = 2048 == l[e + 108 >> 2] ? 115 : 48;
							}
							r: {
								A: {
									if (-1e3 != (0 | (o = l[e + 120 >> 2]))) {
										if (2 != (0 | T)) break A;
										l[e + 14196 >> 2] = o, T = o;
										break r;
									}
									2 == (0 | T) && (T = ((h(h(c, c), 2e3) >>> 14 | 0) + (2 == l[e + 14196 >> 2] ? 16e3 : 18e3) | 0) < (X - z | 0) ? 2 : 1);
								}
								l[e + 14196 >> 2] = T;
							}
							o = I, M = !(g | Cr) & 0 != l[e + 184 >> 2], l[e + 56 >> 2] = M, o = Pr ? h(h(T, -40) - 20 | 0, ie - 50 | 0) + o | 0 : o, g = (0 | h(Be, pe ? o : ((0 | o) / -12 | 0) + o | 0)) / 100 | 0, o = (0 | h(g, u)) / (0 | F) | 0;
							r: {
								A: {
									i: {
										if (2051 != (0 | (X = l[e + 108 >> 2]))) {
											if (-1e3 != (0 | (z = l[e + 136 >> 2]))) break i;
											z = g - o | 0, D = P(P(1) - H), m = P(P(D * P(1e4)) + P(H * P(1e4))), o = P(p(m)) < P(2147483648) ? ~~m : -2147483648, m = P(P(D * P(64e3)) + P(H * P(44e3))), g = P(p(m)) < P(2147483648) ? ~~m : -2147483648, o = o + (h(g - o | 0, h(c, c)) >> 14) | 0, X = (o = 2048 == (0 | X) ? o + 8e3 | 0 : o) - 4e3 | 0, Ne = o + 4e3 | 0, g = o, z = (0 | z) < (0 | (1002 == (0 | (o = l[e + 14232 >> 2])) ? X : (0 | o) > 0 ? Ne : g)) ? 1e3 : 1002, l[e + 14228 >> 2] = z;
											f: {
												if (!(!l[e + 48 >> 2] | 128 - c >> 4 >= (0 | u))) {
													if (2 == l[e + 188 >> 2] & (0 | c) < 26) break f;
													l[e + 14228 >> 2] = 1e3, z = 1e3;
												}
												M & (0 | c) > 100 && (z = 1e3, l[e + 14228 >> 2] = 1e3);
											}
											if (((0 | h(Pr ? 9e3 : 6e3, A)) / (t << 3) | 0) <= (0 | Ae)) break A;
										}
										z = 1002, l[e + 14228 >> 2] = 1002, ne = e + 14228 | 0, o = ((0 | t) / 100 | 0) > (0 | A);
										break r;
									}
									l[e + 14228 >> 2] = z;
								}
								ne = e + 14228 | 0, o = (0 | (t = (0 | t) / 100 | 0)) > (0 | A), 1002 == (0 | z) | (0 | A) >= (0 | t) || (z = 1002, l[ne >> 2] = 1002);
							}
							l[e + 176 >> 2] && (l[ne >> 2] = 1002, z = 1002);
							r: {
								A: {
									i: {
										if ((0 | (t = l[e + 14232 >> 2])) <= 0) we = 1;
										else {
											if (1002 != (0 | z) && (we = 1, 1002 == (0 | t))) {
												g = 1;
												break A;
											}
											if (we = 1, 1002 == (0 | z)) break i;
										}
										g = 0, X = 0;
										break r;
									}
									if (z = 1002, g = 0, X = 0, 1002 == (0 | t) | o) break r;
									l[ne >> 2] = t, we = 0, ge = 1, z = t, g = 0;
								}
								X = 1;
							}
							1 != (0 | T) | 2 != l[e + 14236 >> 2] | l[e + 68 >> 2] | 1002 == (0 | z) || 1002 == (0 | t) ? l[e + 68 >> 2] = 0 : (T = 2, l[e + 14196 >> 2] = 2, l[e + 68 >> 2] = 1), Je = e + Fe | 0, I = Pr ? h(h(T, -40) - 20 | 0, ie - 50 | 0) + I | 0 : I, T = (0 | h(Be, pe ? I : ((0 | I) / -12 | 0) + I | 0)) / 100 | 0;
							r: {
								A: {
									i: {
										f: {
											t: {
												n: {
													a: {
														if (1e3 != (-2 & z)) {
															if (M = 1002, 1002 == (0 | z)) {
																if (Fe = 0, t = 1, (0 | G) > 4) break a;
																T = (0 | h(T, 9)) / 10 | 0;
																break a;
															}
															T = T - ((0 | h(u, T)) / (0 | F) | 0) | 0;
														} else T = (o = (0 | G) <= 1 ? (T << 2) / 5 | 0 : T) - ((0 | h(o, u)) / (h(u, 6) + 10 | 0) | 0) | 0;
														if (M = 1002, Fe = 0, 1002 == (0 | t) && (Mr(Je, l[e + 180 >> 2], w + 432 | 0), Fe = 1, z = l[e + 14228 >> 2]), t = 1, 1002 != (0 | z)) {
															if (t = 0, !(l[e + 14256 >> 2] | l[e + 84 >> 2])) break n;
															M = z;
														}
													}
													if (F = h(c, c), o = l[10114], u = (h(F, l[10106] - o | 0) >> 14) + o | 0, o = l[10112], o = (h(F, l[10104] - o | 0) >> 14) + o | 0, !(G = l[e + 14256 >> 2])) {
														if (z = 1, c = l[10115], c = (h(F, l[10107] - c | 0) >> 14) + c | 0, I = 1105, (u + (l[e + 14248 >> 2] < 1105 ? c : 0 - c | 0) | 0) <= (0 | T)) break A;
														if (G) break t;
														if (c = l[10113], c = (h(F, l[10105] - c | 0) >> 14) + c | 0, l[e + 14248 >> 2] >= 1104) {
															o = o - c | 0;
															break t;
														}
														o = o + c | 0;
														break t;
													}
													if (I = 1105, (0 | u) > (0 | T)) break t;
													break f;
												}
												I = l[e + 14244 >> 2], M = z;
												break r;
											}
											if ((0 | o) <= (0 | T)) {
												z = 1, I = 1104;
												break A;
											}
											if (o = l[10110], u = (h(F, l[10102] - o | 0) >> 14) + o | 0, o = l[10108], o = (h(F, l[10100] - o | 0) >> 14) + o | 0, !G) {
												if (z = 0, c = l[10111], c = (h(F, l[10103] - c | 0) >> 14) + c | 0, I = 1103, (u + (l[e + 14248 >> 2] < 1103 ? c : 0 - c | 0) | 0) <= (0 | T)) break A;
												if (G) break i;
												if (c = l[10109], c = (h(F, l[10101] - c | 0) >> 14) + c | 0, l[e + 14248 >> 2] >= 1102) {
													o = o - c | 0;
													break i;
												}
												o = o + c | 0;
												break i;
											}
											if (I = 1103, (0 | u) > (0 | T)) break i;
										}
										l[e + 14244 >> 2] = I, l[e + 14248 >> 2] = I;
										break r;
									}
									z = 0, I = (0 | o) > (0 | T) ? 1101 : 1103;
								}
								l[e + 14244 >> 2] = I, l[e + 14248 >> 2] = I, t | G | l[e + 88 >> 2] | !z || (I = 1103, l[e + 14244 >> 2] = 1103);
							}
							(0 | (o = l[e + 132 >> 2])) < (0 | I) && (l[e + 14244 >> 2] = o, I = o), -1e3 != (0 | (c = l[e + 128 >> 2])) && (l[e + 14244 >> 2] = c, I = c), 1002 == (0 | M) | (0 | (pe = h(Ae, ie))) > 1874 || (I = (0 | I) >= 1103 ? 1103 : I, l[e + 14244 >> 2] = I);
							r: if ((0 | (u = l[e + 144 >> 2])) > 24e3) o = I;
							else {
								o = 1104;
								A: {
									i: {
										f: {
											t: {
												if ((0 | I) <= 1104) {
													if ((0 | u) >= 16001) {
														o = I;
														break r;
													}
													if ((0 | I) > 1103) break t;
													if ((0 | u) < 12001) break f;
													o = I;
													break r;
												}
												if (l[e + 14244 >> 2] = 1104, (0 | u) >= 16001) break r;
											}
											if (o = 1103, l[e + 14244 >> 2] = 1103, (0 | u) >= 12001) break r;
											break i;
										}
										if (!((0 | I) > 1102)) {
											if ((0 | u) > 8e3) {
												o = I;
												break r;
											}
											if (1102 != (0 | (o = I))) break r;
											break A;
										}
									}
									if (o = 1102, l[e + 14244 >> 2] = 1102, (0 | u) > 8e3) break r;
								}
								o = 1101, l[e + 14244 >> 2] = 1101;
							}
							if (-1e3 == (0 | c) && (c = l[ee >> 2])) {
								u = l[e + 14196 >> 2];
								r: {
									A: {
										if ((0 | h(u, 18e3)) >= (0 | T)) {
											if (I = 1101, !t) break A;
											break r;
										}
										if (I = 1102, (0 | h(u, 24e3)) >= (0 | T) & t) break r;
									}
									I = 1103, (0 | h(u, 3e4)) >= (0 | T) || (I = (0 | h(u, 44e3)) < (0 | T) ? 1105 : 1104);
								}
								c = (0 | c) > (0 | I) ? c : I, l[e + 18124 >> 2] = c, o = (0 | o) < (0 | c) ? o : c, l[e + 14244 >> 2] = o;
							}
							c = t, t = l[e + 40 >> 2], u = 0;
							r: if (!(c | !l[e + 48 >> 2] | !t)) {
								M = 125 - ((0 | t) >= 25 ? 25 : t) | 0, u = 1 == (0 | (z = l[e + 52 >> 2])), c = (0 | t) < 6, I = o;
								A: {
									for (;;) {
										if (G = l[31660 + (t = I << 3) >> 2], t = h(M, (l[t + 31656 >> 2] - (u ? G : 0) | 0) + (z ? 0 : G) | 0), (0 | (t = (h(65535 & t, 655) >>> 16 | 0) + h(t >> 16, 655) | 0)) < (0 | T) | c) break A;
										if (!((0 | I) > 1101)) break;
										I = I - 1 | 0, l[e + 14244 >> 2] = I;
									}
									l[e + 14244 >> 2] = o, u = 0;
									break r;
								}
								u = (0 | t) < (0 | T);
							}
							l[e + 52 >> 2] = u, l[w + 400 >> 2] = Se, de(Y, 4036, w + 400 | 0), 1002 != (0 | (I = l[e + 14228 >> 2])) | 1102 != l[e + 14244 >> 2] || (l[e + 14244 >> 2] = 1103);
							r: {
								A: {
									i: {
										f: {
											t: {
												if (l[e + 176 >> 2]) c = 1101, l[e + 14244 >> 2] = 1101;
												else if (c = l[e + 14244 >> 2], 1e3 == (0 | I) && (0 | c) > 1103) break t;
												if (1001 != (0 | I) | (0 | c) > 1103 || (l[ne >> 2] = 1e3, I = 1e3), (0 | (t = (0 | (z = l[e + 144 >> 2])) / 50 | 0)) < (0 | A)) break f;
												M = I;
												break i;
											}
											if (M = 1001, l[e + 14228 >> 2] = 1001, (0 | (t = (0 | (z = l[e + 144 >> 2])) / 50 | 0)) < (0 | A) | ((0 | h(z, 3)) / 50 | 0) < (0 | A)) break A;
											break r;
										}
										if (M = 1e3, 1e3 != (0 | I)) break A;
									}
									if ((0 | (o = (0 | (u = h(z, 3))) / 50 | 0)) >= (0 | A)) break r;
									1e3 == (0 | M) && (t = ((z << 1) / 25 | 0) != (0 | A) ? ((0 | u) / 25 | 0) == (0 | A) ? o : t : (0 | z) / 25 | 0);
								}
								A = (0 | A) / (0 | t) | 0, -1 != (0 | pr) && (l[e + 7644 >> 2] = _, l[e + 7640 >> 2] = pr), O = G = O - 304 | 0, T = (o = A) - 1 | 0, s = 2 == (0 | o) ? 3 : 2 + (T << 1) | 0, l[e + 148 >> 2] | -1 == l[e + 164 >> 2] || (f = (0 | (A = (0 | h(l[e + 160 >> 2], 3)) / ((0 | h(l[e + 144 >> 2], 24)) / (0 | h(t, o)) | 0) | 0)) < (0 | f) ? A : f), M = G - (h(Ae = (0 | (A = (f - s | 0) / (0 | o) | 0)) >= 1276 ? 1276 : A + 1 | 0, o) + 15 & -16) | 0, O = M, l[G + 4 >> 2] = 0, X = l[e + 136 >> 2], l[e + 136 >> 2] = l[e + 14228 >> 2], z = l[e + 128 >> 2], l[e + 128 >> 2] = l[e + 14244 >> 2], I = l[e + 120 >> 2], A = l[e + 14196 >> 2], l[e + 120 >> 2] = A, (g = l[e + 68 >> 2]) ? l[e + 120 >> 2] = 1 : l[e + 14236 >> 2] = A;
								A: {
									if ((0 | o) > 0) for (A = 0;;) {
										if (l[e + 68 >> 2] = 0, l[e + 18136 >> 2] = (0 | A) < (0 | T), !ge | (0 | A) != (0 | T) || (l[e + 136 >> 2] = 1002), c = -3, u = M + h(A, Ae) | 0, (0 | (s = J(e, r + (h(l[e + 112 >> 2], h(A, t)) << 2) | 0, t, u, Ae, Se, 0, 0, 0, 0, 0, v))) < 0) break A;
										if ((0 | Wr(G, u, s)) < 0) break A;
										if ((0 | o) == (0 | (A = A + 1 | 0))) break;
									}
									(0 | (c = Ge(G, o, i, f, !l[e + 148 >> 2]))) < 0 ? c = -3 : (l[e + 128 >> 2] = z, l[e + 136 >> 2] = X, l[e + 120 >> 2] = I, l[e + 68 >> 2] = g);
								}
								O = G + 304 | 0, I = c;
								break e;
							}
							l[e + 14252 >> 2] && (l[e + 14252 >> 2] = 0, Fe = 2, X = 1, g = 1), o = l[e + 160 >> 2], ee = 0;
							r: {
								if (X) {
									if (G = 0, X = 0, 1002 == (0 | M)) break r;
									if (G = 1, X = 1, ee = PA(Ae, o, ie, l[e + 14196 >> 2])) break r;
									ee = 0;
								}
								G = 0, X = 0;
							}
							if (DA(w + 432 | 0, Ze = i + 1 | 0, De = Ae - 1 | 0), Be = A + Ee | 0, t = l[e + 112 >> 2], Ne = f = w - (15 + (h(Be, t) << 2) & -16) | 0, O = f, _ = Ke(f, (je = e + 14284 | 0) + (h(t, l[e + 172 >> 2] - Ee | 0) << 2) | 0, h(t, Ee) << 2), M = (0 | h(A, o)) / (z << 3) | 0, f = 1002 != l[e + 14228 >> 2] ? l[Je + 8 >> 2] : zA(60) << 8, t = l[e + 14204 >> 2], f = h((f = f - t | 0) >> 16, 983) + t + (h(65535 & f, 983) >>> 16) | 0, l[e + 14204 >> 2] = f, R = e + 14212 | 0, f = vA(f >> 8), z = l[e + 112 >> 2], F = _ + (h(z, Ee) << 2) | 0, t = l[e + 144 >> 2], 2048 != l[e + 108 >> 2]) {
								if (N = P(P(18.900001525878906) / P(0 | t)), Z = P(P(1) - N), m = d[R >> 2], 2 != (0 | z)) {
									if (!((0 | A) <= 0)) {
										if (u = 1 & A, 1 != (0 | A)) for (t = -2 & A, o = 0, I = 0; y = d[(f = o << 2) + r >> 2], d[f + F >> 2] = y - m, D = d[(f |= 4) + r >> 2], m = P(P(Z * m) + P(P(N * y) + P(10000000031710769e-46))), d[f + F >> 2] = D - m, m = P(P(Z * m) + P(P(N * D) + P(10000000031710769e-46))), o = o + 2 | 0, (0 | t) != (0 | (I = I + 2 | 0)););
										else o = 0;
										u && (D = d[(f = r) + (r = o << 2) >> 2], d[r + F >> 2] = D - m, m = P(P(Z * m) + P(P(N * D) + P(10000000031710769e-46))));
									}
								} else {
									if (H = d[R + 8 >> 2], (0 | A) > 0) for (o = 0; y = d[(f = 4 | (t = o << 3)) + r >> 2], D = d[r + t >> 2], d[t + F >> 2] = D - m, d[f + F >> 2] = y - H, m = P(P(Z * m) + P(P(N * D) + P(10000000031710769e-46))), H = P(P(Z * H) + P(P(N * y) + P(10000000031710769e-46))), (0 | (o = o + 1 | 0)) != (0 | A););
									d[R + 8 >> 2] = H;
								}
								d[R >> 2] = m;
							} else if (ge = (0 | h(f << 16 >> 16, 2471)) / ((0 | t) / 1e3 | 0) | 0, !((0 | A) <= 0)) {
								for (f = (o = ((h(f = ge << 16 >> 16, 65535 & ge) >> 16) + h(f, ge >> 16) | 0) + h(ge, 1 + (ge >> 15) >> 1) | 0) << 16 >> 16, I = h(ge, -471) + 268435456 | 0, E = h(f, t = 65535 & (u = I >> 6)) >> 16, U = P(P((E + h(f, f = I >> 22) | 0) + h(u, 1 + (o - 8388608 >> 15) >> 1) | 0) * P(3.725290298461914e-9)), o = f, f = u << 16 >> 16, j = P(P((h(u, 1 + (I >> 21) >> 1) + h(o, f) | 0) + (h(f, t) >> 16) | 0) * P(3.725290298461914e-9)), N = P(P(h(ge, 942) - 536870912 | 0) * P(3.725290298461914e-9)), Z = P(P(0 | I) * P(3.725290298461914e-9)), I = 0; y = d[R + 4 >> 2], f = h(I, z) << 2, D = d[f + r >> 2], m = P(Z * D), V = P(m + d[R >> 2]), d[R + 4 >> 2] = P(m - P(V * j)) + P(10000000031710769e-46), d[R >> 2] = P(N * D) + P(y - P(V * U)), d[f + F >> 2] = V, (0 | (I = I + 1 | 0)) != (0 | A););
								if (2 == (0 | z)) for (t = F + 4 | 0, f = r + 4 | 0, I = 0; y = d[R + 12 >> 2], D = d[(r = I << 3) + f >> 2], m = P(Z * D), V = P(m + d[R + 8 >> 2]), d[R + 12 >> 2] = P(m - P(V * j)) + P(10000000031710769e-46), d[R + 8 >> 2] = P(N * D) + P(y - P(V * U)), d[r + t >> 2] = V, (0 | (I = I + 1 | 0)) != (0 | A););
							}
							if (v) {
								if (r = l[e + 112 >> 2], I = _ + (h(r, Ee) << 2) | 0, (0 | (v = h(r, A))) <= 0) H = P(0);
								else {
									if (o = 3 & v, z = 0, v >>> 0 < 4) H = P(0), r = 0;
									else for (t = -4 & v, r = 0, H = P(0), f = 0; m = d[I + (12 | (u = r << 2)) >> 2], D = P(m * m), m = d[I + (8 | u) >> 2], y = P(m * m), m = d[I + (4 | u) >> 2], Z = P(m * m), m = d[u + I >> 2], H = P(D + P(y + P(Z + P(P(m * m) + H)))), r = r + 4 | 0, (0 | t) != (0 | (f = f + 4 | 0)););
									if (o) for (; m = d[I + (r << 2) >> 2], H = P(P(m * m) + H), r = r + 1 | 0, (0 | o) != (0 | (z = z + 1 | 0)););
								}
								H == H & H < P(1e9) || (hr(I, 0, v << 2), l[(r = e + 14220 | 0) >> 2] = 0, l[r + 4 >> 2] = 0, l[e + 14212 >> 2] = 0, l[e + 14216 >> 2] = 0);
							}
							m = P(1);
							r: {
								if (1002 != l[ne >> 2]) {
									t = h(ie, (((0 | (r = Ae - ee | 0)) < (0 | M) ? r : M) << 3) - 8 | 0), S = Ne - (15 + (h(l[e + 112 >> 2], A) << 1) & -16) | 0, O = S;
									A: {
										i: {
											if (1001 == (0 | (R = l[e + 14228 >> 2]))) {
												if (f = Rr(t, c, l[e + 144 >> 2] == (0 | h(A, 50)), l[e + 148 >> 2], l[e + 52 >> 2], l[e + 14196 >> 2]), l[e + 36 >> 2] = f, z = l[e + 14260 >> 2]) {
													t = f;
													break i;
												}
												m = P(P(1) - P(_e(.6931471805599453 * +P(P(f - t | 0) * P(.0009765625)))));
												break A;
											}
											if (l[e + 36 >> 2] = t, !(z = l[e + 14260 >> 2])) {
												f = t;
												break A;
											}
										}
										if (l[e + 148 >> 2]) if (l[e + 176 >> 2]) f = t;
										else {
											D = P(8e3), f = 13;
											i: {
												f: {
													t: switch ((M = l[e + 14244 >> 2]) - 1101 | 0) {
														case 0: break i;
														case 1: break t;
														default: break f;
													}
													D = P(12e3), f = 15;
													break i;
												}
												D = P(16e3), f = 17;
											}
											if ((0 | (ge = l[e + 112 >> 2])) <= 0) ce = P(0);
											else for (u = f - 3 | 0, v = 0, ce = P(0);;) {
												for (F = h(v, 21), r = 0, I = 0; y = (y = (y = d[(r + F << 2) + z >> 2]) < P(.5) ? y : P(.5)) > P(-2) ? y : P(-2), Z = P(ce + (y > P(0) ? P(y * P(.5)) : y)), y = (y = (y = d[(F + (1 | r) << 2) + z >> 2]) < P(.5) ? y : P(.5)) > P(-2) ? y : P(-2), ce = P(Z + (y > P(0) ? P(y * P(.5)) : y)), r = r + 2 | 0, o = (0 | u) != (0 | I), I = I + 2 | 0, o;);
												if (y = (y = (y = d[(r + F << 2) + z >> 2]) < P(.5) ? y : P(.5)) > P(-2) ? y : P(-2), ce = P(ce + (y > P(0) ? P(y * P(.5)) : y)), (0 | ge) == (0 | (v = v + 1 | 0))) break;
											}
											r = (0 - (t << 1) | 0) / 3 | 0, D = P(D * P(P(P(ce / P(0 | f)) * P(0 | ge)) + P(.20000000298023224))), r = (0 | r) > (0 | (f = P(p(D)) < P(2147483648) ? ~~D : -2147483648)) ? r : f, f = (1104 == (-2 & M) ? (0 | h(r, 3)) / 5 | 0 : r) + t | 0, l[e + 36 >> 2] = f;
										}
										else f = t;
									}
									r = l[e + 112 >> 2], l[e + 8 >> 2] = r, u = l[e + 14196 >> 2], l[e + 12 >> 2] = u, v = l[e + 144 >> 2], l[e + 32 >> 2] = (0 | h(A, 1e3)) / (0 | v), t = 8e3;
									A: {
										switch (c - 1101 | 0) {
											default:
												if (t = 16e3, 1001 == (0 | R) | 1103 == (0 | c)) break A;
												mr(6078, 3641, 1753), b();
											case 0: break A;
											case 1:
										}
										t = 12e3;
									}
									l[e + 28 >> 2] = t, 1001 != (0 | R) ? (l[e + 20 >> 2] = 16e3, l[e + 24 >> 2] = 8e3, 1e3 == (0 | R) && ((0 | (o = Pr ? (pe << 4) / 3 | 0 : pe << 3)) > 7999 || (l[e + 20 >> 2] = 12e3, l[e + 28 >> 2] = (0 | t) >= 12e3 ? 12e3 : t, (0 | o) > 6999 || (l[e + 28 >> 2] = 8e3, l[e + 20 >> 2] = 8e3)))) : (l[e + 20 >> 2] = 16e3, l[e + 24 >> 2] = 16e3), t = De << 3, l[e - -64 >> 2] = t, o = l[e + 148 >> 2], l[e + 60 >> 2] = !o;
									A: {
										i: {
											f: {
												t: {
													if ((0 | ee) > 1 & G) {
														if (t = ~(ee << 3) + t | 0, l[e + 64 >> 2] = t, 1001 != (0 | R)) break A;
														if (t = t - 20 | 0, l[e + 64 >> 2] = t, !o) break f;
													} else {
														if (!o) break t;
														if (1001 != (0 | R)) break A;
													}
													f = (0 | h(Rr((0 | h(t, v)) / (0 | A) | 0, c, (0 | v) == (0 | h(A, 50)), o, l[e + 52 >> 2], u), A)) / (0 | v) | 0;
													break i;
												}
												if (1001 != (0 | R)) break A;
											}
											f = (0 | (f = (0 | h(A, f)) / (0 | v) | 0)) > (0 | t) ? t : f;
										}
										l[e + 64 >> 2] = f;
									}
									if (z = e + 8 | 0, Fe) {
										if (l[w + 424 >> 2] = 0, o = (0 | v) / 400 | 0, u = f = (t = h(l[e + 172 >> 2] - (o + l[e + 116 >> 2] | 0) | 0, r) << 2) + je | 0, f = l[w + 596 >> 2], $e(u, u, P(0), P(1), l[f + 4 >> 2], o, r, l[f + 60 >> 2], v), hr(je, 0, t), v = l[e + 172 >> 2], !((0 | (M = h(v, l[e + 112 >> 2]))) <= 0)) {
											if (r = 0, 1 != (0 | M)) for (u = -2 & M, I = e + 14284 | 0, t = 0; o = S + (r << 1) | 0, D = NA((D = (D = P(d[I + (r << 2) >> 2] * P(32768))) > P(-32768) ? D : P(-32768)) < P(32767) ? D : P(32767)), f = P(p(D)) < P(2147483648) ? ~~D : -2147483648, a[o >> 1] = f, G = S + ((o = 1 | r) << 1) | 0, D = NA((D = (D = P(d[I + (o << 2) >> 2] * P(32768))) > P(-32768) ? D : P(-32768)) < P(32767) ? D : P(32767)), f = P(p(D)) < P(2147483648) ? ~~D : -2147483648, a[G >> 1] = f, r = r + 2 | 0, (0 | u) != (0 | (t = t + 2 | 0)););
											1 & M && (f = S + (r << 1) | 0, D = NA((D = (D = P(d[14284 + ((r << 2) + e | 0) >> 2] * P(32768))) > P(-32768) ? D : P(-32768)) < P(32767) ? D : P(32767)), r = P(p(D)) < P(2147483648) ? ~~D : -2147483648, a[f >> 1] = r);
										}
										$(Je, z, S, v, 0, w + 424 | 0, Fe, s), l[e + 72 >> 2] = 0, r = l[e + 112 >> 2];
									}
									if (!((0 | (I = h(r, A))) <= 0)) {
										if (v = h(r, Ee), r = 0, 1 != (0 | I)) for (u = -2 & I, t = 0; o = S + (r << 1) | 0, D = NA((D = (D = P(d[_ + (r + v << 2) >> 2] * P(32768))) > P(-32768) ? D : P(-32768)) < P(32767) ? D : P(32767)), f = P(p(D)) < P(2147483648) ? ~~D : -2147483648, a[o >> 1] = f, M = S + ((o = 1 | r) << 1) | 0, D = NA((D = (D = P(d[_ + (o + v << 2) >> 2] * P(32768))) > P(-32768) ? D : P(-32768)) < P(32767) ? D : P(32767)), f = P(p(D)) < P(2147483648) ? ~~D : -2147483648, a[M >> 1] = f, r = r + 2 | 0, (0 | u) != (0 | (t = t + 2 | 0)););
										1 & I && (f = S + (r << 1) | 0, D = NA((D = (D = P(d[_ + (r + v << 2) >> 2] * P(32768))) > P(-32768) ? D : P(-32768)) < P(32767) ? D : P(32767)), r = P(p(D)) < P(2147483648) ? ~~D : -2147483648, a[f >> 1] = r);
									}
									A: {
										if ($(Je, z, S, A, w + 432 | 0, w + 604 | 0, 0, s)) u = -3;
										else {
											r = l[e + 80 >> 2];
											i: {
												f: {
													if (1e3 == (0 | (f = l[e + 14228 >> 2]))) {
														if (8e3 == (0 | r)) {
															c = 1101;
															break i;
														}
														if (16e3 == (0 | r)) break f;
														if (12e3 != (0 | r)) break i;
														c = 1102;
														break i;
													}
													if (16e3 == (0 | r)) break i;
													mr(9966, 3641, 1861), b();
												}
												c = 1103;
											}
											i: {
												if (l[e + 96 >> 2]) {
													if (r = l[e + 18136 >> 2], l[e + 72 >> 2] = !r, !l[w + 604 >> 2]) break i;
													if (r) break A;
													f = l[e + 14196 >> 2], r = l[e + 160 >> 2], l[e + 14252 >> 2] = 1, g = 0, X = !!(0 | (ee = PA(Ae, r, ie, f)));
													break A;
												}
												if (l[e + 72 >> 2] = 0, l[w + 604 >> 2]) break A;
											}
											l[e + 18140 >> 2] = 0, Gr = i, Tr = cA(f, l[e + 144 >> 2] / (0 | A) | 0, c, l[e + 14196 >> 2]), n[0 | Gr] = Tr, u = 1;
										}
										break r;
									}
								}
								r = (f = c - 1101 | 0) >>> 0 <= 3 ? l[40652 + (f << 2) >> 2] : 21, l[w + 384 >> 2] = r, de(Y, 10012, w + 384 | 0), l[w + 368 >> 2] = l[e + 14196 >> 2], de(Y, 10008, w + 368 | 0), l[w + 352 >> 2] = -1, de(Y, 4002, w + 352 | 0);
								A: if (1e3 != l[e + 14228 >> 2]) {
									l[w + 336 >> 2] = 0, de(Y, 4006, w + 336 | 0), l[w + 320 >> 2] = !l[e + 76 >> 2] << 1, de(Y, 10002, w + 320 | 0), r = l[e + 148 >> 2];
									i: {
										f: {
											if (1001 != (0 | (I = l[e + 14228 >> 2]))) {
												if (!r) break f;
												l[w + 304 >> 2] = 1, de(Y, 4006, w + 304 | 0), l[w + 288 >> 2] = l[e + 152 >> 2], de(Y, 4020, w + 288 | 0), l[w + 272 >> 2] = l[e + 160 >> 2], de(Y, 4002, w + 272 | 0);
											} else {
												if (!r) {
													r = l[e + 112 >> 2], t = l[e + 144 >> 2], z = (0 | h(r, t)) / 400 | 0, O = o = Ne - (15 + (z << 2) & -16) | 0, I = 1001;
													break i;
												}
												l[w + 256 >> 2] = l[e + 160 >> 2] - l[e + 36 >> 2], de(Y, 4002, w + 256 | 0), l[w + 240 >> 2] = 0, de(Y, 4020, w + 240 | 0);
											}
											I = l[ne >> 2];
										}
										if (r = l[e + 112 >> 2], t = l[e + 144 >> 2], z = (0 | h(r, t)) / 400 | 0, O = o = Ne - (15 + (z << 2) & -16) | 0, 1e3 == (0 | I)) break A;
									}
									(0 | (f = l[e + 14232 >> 2])) == (0 | I) | (0 | f) <= 0 || Ke(o, 14284 + ((h(l[e + 172 >> 2] + (((0 | t) / -400 | 0) - Ee | 0) | 0, r) << 2) + e | 0) | 0, z << 2);
								} else r = l[e + 112 >> 2], o = Ne - (15 + ((0 | h(r, l[e + 144 >> 2])) / 400 << 2) & -16) | 0, O = o;
								if (t = l[e + 172 >> 2], (0 | (f = h(t - Be | 0, r))) > 0 ? (f <<= 2, vr(je, (t = e + 14284 | 0) + (h(r, A) << 2) | 0, f), Ke(f + t | 0, _, h(r, Be) << 2)) : Ke(je, _ + (h(Be - t | 0, r) << 2) | 0, h(r, t) << 2), (D = d[e + 14208 >> 2]) < P(1) | m < P(1) && (r = l[w + 596 >> 2], $e(_, _, D, m, l[r + 4 >> 2], A, l[e + 112 >> 2], l[r + 60 >> 2], l[e + 144 >> 2])), d[e + 14208 >> 2] = m, 1001 == (0 | (M = l[e + 14228 >> 2])) & 1 != l[e + 14196 >> 2] || (r = 16384, (0 | T) > 32e3 || (r = 0, (0 | T) < 16e3 || (r = 16384 - ((65536e3 - (T << 11) >>> 0) / (T - 14e3 >>> 0) | 0) | 0)), l[e + 92 >> 2] = r), !(l[e + 14260 >> 2] | 2 != l[e + 112 >> 2] || (0 | (z = l[e + 92 >> 2])) > 16383 & (0 | (r = a[e + 14200 >> 1])) >= 16384)) {
									if (m = P(P(0 | r) * P(6103515625e-14)), r = l[w + 596 >> 2], v = l[r + 60 >> 2], y = P(P(1) - P(P(0 | z) * P(6103515625e-14))), u = 48e3 / l[e + 144 >> 2] | 0, (0 | (f = l[r + 4 >> 2] / (0 | u) | 0)) <= 0) f = 0;
									else for (D = P(P(1) - m), t = 0; T = r = (I = t << 3) + _ | 0, Z = d[r >> 2], m = d[v + (h(t, u) << 2) >> 2], m = P(m * m), r = I + 4 | 0, m = P(P(P(m * y) + P(D * P(P(1) - m))) * P(P(d[I + _ >> 2] - d[r + _ >> 2]) * P(.5))), d[T >> 2] = Z - m, d[(r = r + _ | 0) >> 2] = d[r >> 2] + m, (0 | (t = t + 1 | 0)) != (0 | f););
									if ((0 | A) > (0 | f)) for (; u = r = (t = f << 3) + _ | 0, D = d[r >> 2], r = t + 4 | 0, m = P(y * P(P(d[t + _ >> 2] - d[r + _ >> 2]) * P(.5))), d[u >> 2] = D - m, d[(r = r + _ | 0) >> 2] = d[r >> 2] + m, (0 | (f = f + 1 | 0)) != (0 | A););
									a[e + 14200 >> 1] = z;
								}
								A: if (1002 == (0 | M) | (B(l[w + 460 >> 2]) + (l[w + 452 >> 2] + (1001 == (0 | M) ? 5 : -15) | 0) | 0) > De << 3 || (1001 == (0 | M) && wr(w + 432 | 0, X, 12), !X)) I = 0, l[e + 14252 >> 2] = 0, T = 1, t = 0;
								else {
									if (I = 1, wr(w + 432 | 0, g, 1), f = l[ne >> 2], t = (r = (0 | (r = (0 | (r = De - (7 + (B(l[w + 460 >> 2]) + (l[w + 452 >> 2] + (1001 == (0 | f) ? -21 : -32) | 0) | 0) >> 3) | 0)) < (0 | ee) ? r : ee)) <= 2 ? 2 : r) >>> 0 >= 257 ? 257 : r, T = 0, 1001 != (0 | f)) break A;
									Hr(w + 432 | 0, t - 2 | 0, 256);
								}
								if (1e3 != (0 | (v = l[ne >> 2])) ? (GA(w + 432 | 0, z = De - t | 0), r = 0) : (f = l[w + 460 >> 2], r = l[w + 452 >> 2], He(w + 432 | 0), r = z = (r + B(f) | 0) - 25 >> 3), 1e3 != l[ne >> 2] | I) {
									if (l[w + 224 >> 2] = w + 532, de(Y, 10022, w + 224 | 0), 1001 == l[ne >> 2] && (l[w + 424 >> 2] = l[e + 100 >> 2], l[w + 428 >> 2] = l[e + 104 >> 2], l[w + 208 >> 2] = w + 424, de(Y, 10028, w + 208 | 0)), f = g, g = 0, I & f) {
										if (l[w + 192 >> 2] = 0, de(Y, 10010, w + 192 | 0), l[w + 176 >> 2] = 0, de(Y, 4006, w + 176 | 0), l[w + 160 >> 2] = -1, de(Y, 4002, w + 160 | 0), u = -3, (0 | K(Y, _, l[e + 144 >> 2] / 200 | 0, z + Ze | 0, t, 0)) < 0) break r;
										l[w + 144 >> 2] = w + 600, de(Y, 4031, w + 144 | 0), de(Y, 4028, 0), f = 1, g = 1;
									}
								} else f = g, g = 0;
								if (l[w + 128 >> 2] = 1002 != (0 | v) ? 17 : 0, de(Y, 10010, w + 128 | 0), 1e3 != (0 | (u = l[ne >> 2])) && ((0 | (v = u)) == (0 | (u = l[e + 14232 >> 2])) | (0 | u) <= 0 || (de(Y, 4028, 0), K(Y, o, l[e + 144 >> 2] / 400 | 0, w + 424 | 0, 2, 0), l[w + 112 >> 2] = 0, de(Y, 10002, w + 112 | 0)), !(((l[w + 452 >> 2] + B(l[w + 460 >> 2]) | 0) - 32 | 0) > z << 3))) {
									if (!l[e + 148 >> 2] | !g | 1001 != l[ne >> 2] || (l[w + 96 >> 2] = l[e + 160 >> 2] - l[e + 36 >> 2], de(Y, 4002, w + 96 | 0)), l[w + 80 >> 2] = l[e + 148 >> 2], de(Y, 4006, w + 80 | 0), u = -3, (0 | (r = K(Y, _, A, 0, z, w + 432 | 0))) < 0) break r;
									!l[e + 148 >> 2] | !g | 1001 != l[ne >> 2] || (vr(r + Ze | 0, z + Ze | 0, t), z = t + z | 0);
								}
								A: {
									if (!(f | T)) {
										if (f = l[e + 144 >> 2], de(Y, 4028, 0), l[w + 64 >> 2] = 0, de(Y, 10010, w - -64 | 0), l[w + 48 >> 2] = 0, de(Y, 10002, w + 48 | 0), l[w + 32 >> 2] = 0, de(Y, 4006, w + 32 | 0), l[w + 16 >> 2] = -1, de(Y, 4002, w + 16 | 0), 1001 == l[e + 14228 >> 2] && (GA(w + 432 | 0, r), z = r), o = A - (u = (0 | f) / 200 | 0) | 0, f = (0 | f) / 400 | 0, K(Y, _ + (h(l[e + 112 >> 2], o - f | 0) << 2) | 0, f, w + 424 | 0, 2, 0), (0 | K(Y, _ + (h(o, l[e + 112 >> 2]) << 2) | 0, u, z + Ze | 0, t, 0)) < 0) break A;
										l[w >> 2] = w + 600, de(Y, 4031, w);
									}
									Gr = i, Tr = cA(l[e + 14228 >> 2], l[e + 144 >> 2] / (0 | A) | 0, c, l[e + 14196 >> 2]), n[0 | Gr] = Tr, u = l[w + 460 >> 2], l[e + 18140 >> 2] = u ^ l[w + 600 >> 2], l[e + 14232 >> 2] = we ? l[ne >> 2] : 1002, l[e + 14256 >> 2] = 0, l[e + 14240 >> 2] = A, o = l[e + 14196 >> 2], l[e + 14236 >> 2] = o;
									i: {
										if (!(!l[e + 184 >> 2] | !(l[w + 532 >> 2] | Cr))) {
											M = 0;
											f: {
												if (!s) {
													if (f = l[e + 144 >> 2], s = l[e + 18128 >> 2] + ((0 | h(A, 2e3)) / (0 | f) | 0) | 0, l[e + 18128 >> 2] = s, (0 | s) < 401) break i;
													if (M = 400, s >>> 0 < 1201) break f;
												}
												l[e + 18128 >> 2] = M;
												break i;
											}
											l[e + 18140 >> 2] = 0, Gr = i, Tr = cA(l[e + 14228 >> 2], (0 | f) / (0 | A) | 0, c, o), n[0 | Gr] = Tr, u = 1;
											break r;
										}
										l[e + 18128 >> 2] = 0;
									}
									i: if (((l[w + 452 >> 2] + B(u) | 0) - 32 | 0) > De << 3) n[0 | Ze] = 0, l[e + 18140 >> 2] = 0, r = 1;
									else if (!(1e3 != l[ne >> 2] | I | (0 | r) < 3)) {
										for (;;) {
											if (k[r + i | 0]) break i;
											if (A = (0 | r) > 3, r = r - 1 | 0, !A) break;
										}
										r = 2;
									}
									if (r = 1 + (r + t | 0) | 0, l[e + 148 >> 2]) Ae = r;
									else if (u = -3, bA(i, r, Ae)) break r;
									u = Ae;
									break r;
								}
								u = -3;
							}
							I = u;
						}
						return O = w + 608 | 0, I;
					}
					function K(e, r, A, i, f, t) {
						var o, s, c, u, v, w, m = P(0), D = P(0), y = 0, I = 0, E = P(0), z = 0, Z = 0, G = 0, N = 0, W = 0, M = 0, T = P(0), F = 0, H = 0, j = 0, L = 0, R = 0, V = P(0), X = 0, Y = 0, x = 0, U = 0, S = 0, J = 0, K = 0, q = 0, _ = P(0), $ = 0, ee = 0, re = 0, Ae = 0, ie = 0, te = P(0), ne = 0, ae = P(0), oe = 0, se = 0, ue = 0, be = 0, le = P(0), ke = 0, ge = 0, ve = 0, de = 0, he = 0, pe = 0, Be = 0, Ce = P(0), Qe = 0, De = 0, ye = 0, Ie = 0, Ee = 0, ze = 0, Ze = 0, Ge = 0, Ne = 0, We = 0, Me = 0, Fe = 0, je = 0, Le = 0, Re = 0, Ve = P(0), Xe = P(0), Ye = 0, xe = 0, Oe = 0, Se = 0, Je = 0, qe = 0, $e = 0, er = 0, rr = 0, Ar = 0, ir = P(0), nr = P(0), ar = 0, or = 0, sr = P(0), br = 0;
						O = v = O - 80 | 0, s = l[e + 8 >> 2], S = l[e + 4 >> 2], l[v + 28 >> 2] = 15, l[v + 24 >> 2] = 0, l[v + 20 >> 2] = 0, l[v + 12 >> 2] = 0, l[v >> 2] = 0, c = l[e >> 2], oe = l[c + 32 >> 2], w = l[c + 8 >> 2], o = l[e + 36 >> 2], u = l[e + 32 >> 2], x = l[c + 4 >> 2], l[v + 8 >> 2] = 0, y = -1;
						e: if (!(!r | (0 | f) < 2 || (0 | (Z = l[c + 36 >> 2])) < 0)) {
							for (ie = h(l[e + 28 >> 2], A), A = l[c + 44 >> 2];;) {
								if ((0 | ie) != A << R) {
									if (N = (0 | Z) == (0 | R), R = R + 1 | 0, !N) continue;
									break e;
								}
								break;
							}
							t ? (rr = ZA(t), z = (A = l[t + 20 >> 2] + B(l[t + 28 >> 2]) | 0) - 32 | 0, Z = A - 28 >> 3) : (rr = 1, z = 1, Z = 0);
							r: {
								A: {
									if (!l[e + 48 >> 2]) {
										if (Fe = x + 1024 | 0, K = (ke = (0 | f) >= 1275 ? 1275 : f) - Z | 0, A = l[e + 40 >> 2], l[e + 44 >> 2]) {
											if (f = -1, -1 == (0 | A)) break A;
											f = l[c >> 2], N = (Ge = (h(A, ie) + (f >> 4) | 0) / (f >> 3) | 0) >> 6;
										} else {
											if (f = -1, -1 == (0 | A)) break A;
											f = l[c >> 2], N = (ke = (0 | (f = (0 | (f = ((h(A, ie) + ((0 | z) > 1 ? z : 0) | 0) + (f << 2) | 0) / (f << 3) | 0)) > (0 | ke) ? ke : f)) <= 2 ? 2 : f) - Z | 0;
										}
										f = A;
										break r;
									}
									mr(9215, 3621, 1547), b();
								}
								N = K;
							}
							t || DA(t = v + 32 | 0, i, ke), ve = e + 244 | 0, Le = 3 - R | 0, Se = h(ke, 400) << Le, !l[e + 52 >> 2] | (0 | Ge) <= 0 || (0 | (A = (0 | (A = (1 == (0 | z)) << 1)) > (0 | (i = (Ge << 1) - l[e + 208 >> 2] >> 6)) ? A : i)) >= (0 | K) || (GA(t, ke = A + Z | 0), K = A), je = l[c + 12 >> 2], X = v - (15 + (h(U = x + ie | 0, S) << 2) & -16) | 0, O = X, ae = d[e + 224 >> 2];
							r: {
								A: {
									i: {
										f: {
											if (L = l[e + 28 >> 2], (0 | (i = (0 | h(ie - x | 0, s)) / (0 | L) | 0)) > 0) {
												if ($ = 3 & i, i >>> 0 < 4) A = 0;
												else for (W = -4 & i, A = 0, y = 0; E = (m = d[(M = A << 2) + r >> 2]) > E ? E : m, E = (E = (E = (D = d[(4 | M) + r >> 2]) > E ? E : D) < (te = d[(8 | M) + r >> 2]) ? E : te) < (V = d[(12 | M) + r >> 2]) ? E : V, T = (m = (m = (m = m < T ? T : m) > D ? m : D) > te ? m : te) > V ? m : V, A = A + 4 | 0, (0 | W) != (0 | (y = y + 4 | 0)););
												if ($) for (; E = (m = d[(A << 2) + r >> 2]) > E ? E : m, T = m < T ? T : m, A = A + 1 | 0, (0 | $) != (0 | (I = I + 1 | 0)););
												if (((m = P(-E)) < T ? T : m) < ae) break r;
												if ($ = 3 & i, I = 0, i >>> 0 >= 4) break f;
												E = P(0), T = P(0), A = 0;
												break i;
											}
											if (!(ae > P(0))) break A;
											break r;
										}
										for (W = -4 & i, A = 0, E = P(0), T = P(0), y = 0; E = (m = d[(M = A << 2) + r >> 2]) > E ? E : m, E = (E = (E = (D = d[(4 | M) + r >> 2]) > E ? E : D) < (te = d[(8 | M) + r >> 2]) ? E : te) < (ae = d[(12 | M) + r >> 2]) ? E : ae, T = (m = (m = (m = m < T ? T : m) > D ? m : D) > te ? m : te) > ae ? m : ae, A = A + 4 | 0, (0 | W) != (0 | (y = y + 4 | 0)););
									}
									if ($) for (; E = (m = d[(A << 2) + r >> 2]) > E ? E : m, T = m < T ? T : m, A = A + 1 | 0, (0 | $) != (0 | (I = I + 1 | 0)););
								}
								ae = (m = P(-E)) < T ? T : m;
							}
							if ($ = h(x, S), We = 1, (0 | (A = (0 | h(s, x)) / (0 | L) | 0)) <= 0) T = P(0), E = P(0);
							else {
								if (I = (i << 2) + r | 0, M = 3 & A, i = 0, A >>> 0 < 4) E = P(0), T = P(0), A = 0;
								else for (L = -4 & A, A = 0, E = P(0), T = P(0); E = (m = d[(y = A << 2) + I >> 2]) > E ? E : m, E = (E = (E = (D = d[I + (4 | y) >> 2]) > E ? E : D) < (te = d[I + (8 | y) >> 2]) ? E : te) < (V = d[I + (12 | y) >> 2]) ? E : V, T = (m = (m = (m = m < T ? T : m) > D ? m : D) > te ? m : te) > V ? m : V, A = A + 4 | 0, (0 | L) != (0 | (j = j + 4 | 0)););
								if (M) for (; E = (m = d[I + (A << 2) >> 2]) > E ? E : m, T = m < T ? T : m, A = A + 1 | 0, (0 | M) != (0 | (i = i + 1 | 0)););
							}
							for (A = $ << 2, $ = ke << 3, m = (m = P(-E)) < T ? T : m, d[e + 224 >> 2] = m, E = m < ae ? ae : m, 1 == (0 | z) && (wr(t, i = E <= P(P(1) / P(1 << l[e + 60 >> 2])), 15), i ? ((0 | Ge) <= 0 ? z = $ : (K = 2, GA(t, N = (0 | (i = Z + 2 | 0)) > (0 | ke) ? ke : i), ke = N, $ = z = N << 3), i = l[t + 20 >> 2], l[t + 20 >> 2] = 32 + ((z - (i + B(l[t + 28 >> 2]) | 0) | 0) + i | 0), We = 0) : z = 1), F = A + ve | 0, Ar = (0 | S) <= 1 ? 1 : S, ee = e + 192 | 0, be = X + (x << 2) | 0, A = 0;;) {
								M = (I = A << 2) + r | 0, i = be + (h(A, U) << 2) | 0, W = 0, m = d[(L = I + ee | 0) >> 2], D = d[c + 16 >> 2];
								r: {
									A: {
										if (!((x = 0 != l[e + 16 >> 2] & E > P(65536)) | 1 != (0 | (Z = l[e + 28 >> 2])) | d[c + 20 >> 2] != P(0))) {
											if ((0 | ie) <= 0) break A;
											if (Z = 1 & ie, 1 != (0 | ie)) for (y = -2 & ie, I = 0, x = 0; T = P(d[M + (h(I, S) << 2) >> 2] * P(32768)), d[i + (I << 2) >> 2] = T - m, m = P(d[M + (h(W = 1 | I, S) << 2) >> 2] * P(32768)), d[i + (W << 2) >> 2] = m - P(D * T), I = I + 2 | 0, m = P(D * m), (0 | y) != (0 | (x = x + 2 | 0)););
											else I = 0;
											if (!Z) break A;
											T = P(d[M + (h(I, S) << 2) >> 2] * P(32768)), d[i + (I << 2) >> 2] = T - m, d[L >> 2] = D * T;
											break r;
										}
										if (y = (0 | ie) / (0 | Z) | 0, 1 != (0 | Z) && hr(i, 0, ie << 2), !((0 | y) <= 0)) {
											if (j = 1 & y, De = y - 1 | 0) for (ne = -2 & y, I = 0; d[i + (h(I, Z) << 2) >> 2] = d[M + (h(I, S) << 2) >> 2] * P(32768), d[i + (h(H = 1 | I, Z) << 2) >> 2] = d[M + (h(H, S) << 2) >> 2] * P(32768), I = I + 2 | 0, (0 | ne) != (0 | (W = W + 2 | 0)););
											else I = 0;
											if (j && (d[i + (h(I, Z) << 2) >> 2] = d[M + (h(I, S) << 2) >> 2] * P(32768)), !(!x | (0 | y) <= 0)) {
												if (x = 1 & y, De) for (M = -2 & y, I = 0, y = 0; W = i + (h(I, Z) << 2) | 0, T = (T = d[W >> 2]) > P(65536) ? P(65536) : T, d[W >> 2] = T < P(-65536) ? P(-65536) : T, W = i + (h(Z, 1 | I) << 2) | 0, T = (T = d[W >> 2]) > P(65536) ? P(65536) : T, d[W >> 2] = T < P(-65536) ? P(-65536) : T, I = I + 2 | 0, (0 | M) != (0 | (y = y + 2 | 0)););
												else I = 0;
												x && (Z = i + (h(I, Z) << 2) | 0, T = (T = d[Z >> 2]) > P(65536) ? P(65536) : T, d[Z >> 2] = T < P(-65536) ? P(-65536) : T);
											}
										}
										if (!((0 | ie) <= 0)) {
											if (y = 3 & ie, W = 0, ie >>> 0 < 4) I = 0;
											else for (M = -4 & ie, I = 0, x = 0; T = d[(j = (Z = I << 2) + i | 0) >> 2], d[j >> 2] = T - m, m = d[(j = i + (4 | Z) | 0) >> 2], d[j >> 2] = m - P(D * T), T = d[(j = i + (8 | Z) | 0) >> 2], d[j >> 2] = T - P(D * m), m = d[(Z = i + (12 | Z) | 0) >> 2], d[Z >> 2] = m - P(D * T), I = I + 4 | 0, m = P(D * m), (0 | M) != (0 | (x = x + 4 | 0)););
											if (y) for (; T = d[(Z = i + (I << 2) | 0) >> 2], d[Z >> 2] = T - m, I = I + 1 | 0, m = P(D * T), (0 | y) != (0 | (W = W + 1 | 0)););
										}
									}
									d[L >> 2] = m;
								}
								if ((0 | Ar) == (0 | (A = A + 1 | 0))) break;
							}
							r: {
								A: {
									if (!((0 | K) > 3 && l[e + 64 >> 2])) {
										if (A = 0, u | (0 | h(s, 12)) >= (0 | K)) break r;
										if (We) break A;
										break r;
									}
									if (A = 0, !We | u) break r;
								}
								l[e + 20 >> 2] || (A = l[e + 24 >> 2] > 4);
							}
							for (Je = l[e + 100 >> 2], ze = e + 120 | 0, ae = P(0), O = x = O - 16 | 0, Z = e, he = l[e >> 2], L = l[he + 4 >> 2], i = e = x - (15 + (h(r = ie + 1024 | 0, S) << 2) & -16) | 0, O = e, l[x + 12 >> 2] = e + (r << 2), l[x + 8 >> 2] = e, Be = (0 | S) <= 1 ? 1 : S, De = ie << 2, Ie = L + ie | 0, I = X + (L << 2) | 0, e = 0; Ke(Ke(l[(x + 8 | 0) + (e << 2) >> 2], F + (e << 12) | 0, 4096) + 4096 | 0, I + (h(e, Ie) << 2) | 0, De), (0 | Be) != (0 | (e = e + 1 | 0)););
							if (A) {
								if (O = e = i - (15 + (r << 1 & -4) & -16) | 0, Te(x + 8 | 0, e, r, S, l[Z + 72 >> 2]), we(I = e + 2048 | 0, e, ie, 979, r = x + 4 | 0), l[x + 4 >> 2] = 1024 - l[x + 4 >> 2], be = l[Z + 104 >> 2], _ = d[Z + 108 >> 2], y = 0, te = P(0), E = P(0), i = (0 | (e = l[r >> 2] / 2 | 0)) >= 512 ? 511 : e, M = (0 | ie) / 2 | 0, ee = O - 2064 | 0, !((0 | ie) < 2)) {
									if (e = I - (i << 2) | 0, j = 1 & M, 2 != (-2 & ie)) for (ne = -2 & M, A = 0; m = d[(H = 4 | (W = A << 2)) + I >> 2], D = d[I + W >> 2], E = P(P(m * d[e + H >> 2]) + P(P(D * d[e + W >> 2]) + E)), te = P(P(m * m) + P(P(D * D) + te)), A = A + 2 | 0, (0 | ne) != (0 | (y = y + 2 | 0)););
									else A = 0;
									j && (m = d[(A <<= 2) + I >> 2], E = P(P(m * d[e + A >> 2]) + E), te = P(P(m * m) + te));
								}
								for (d[ee >> 2] = te, A = 1, m = te; D = d[I - (e = A << 2) >> 2], D = P(P(D * D) + m), m = d[I + (M - A << 2) >> 2], m = P(D - P(m * m)), d[e + ee >> 2] = m < P(0) ? P(0) : m, e = 512 != (0 | A), A = A + 1 | 0, e;);
								for (ge = (0 | be) / -2 | 0, re = -2 & M, Re = 1 & M, be = M - 1 | 0, Ve = P(_ * P(.5)), Ee = i << 1, D = d[ee + (i << 2) >> 2], T = P(E / P(Q(P(P(te * D) + P(1))))), Xe = P(T * P(.8500000238418579)), ir = P(T * P(.699999988079071)), nr = P(T * P(.8999999761581421)), y = 2, e = i;;) {
									if ((0 | (A = (y + Ee >>> 0) / ((W = y << 1) >>> 0) | 0)) >= 7) {
										if (Ae = (W = 2 != (0 | y) ? (h(Ee, l[39392 + (y << 2) >> 2]) + y >>> 0) / (W >>> 0) | 0 : (0 | (W = A + i | 0)) > 512 ? i : W) << 2, de = A << 2, m = P(0), (0 | ie) >= 2) {
											if (j = I - Ae | 0, ne = I - de | 0, W = 0, V = P(0), q = 0, be) for (; le = d[(Me = 4 | (H = W << 2)) + I >> 2], Ce = d[I + H >> 2], m = P(P(le * d[j + Me >> 2]) + P(P(Ce * d[H + j >> 2]) + m)), V = P(P(le * d[ne + Me >> 2]) + P(P(Ce * d[H + ne >> 2]) + V)), W = W + 2 | 0, (0 | re) != (0 | (q = q + 2 | 0)););
											Re && (le = d[(W <<= 2) + I >> 2], m = P(P(le * d[W + j >> 2]) + m), V = P(P(le * d[W + ne >> 2]) + V)), m = P(V + m);
										} else m = P(0);
										if (le = P(m * P(.5)), Ce = P(P(d[ee + de >> 2] + d[ee + Ae >> 2]) * P(.5)), V = P(le / P(Q(P(P(te * Ce) + P(1))))), m = _, (W = ((W = (j = A + ge | 0) >> 31) ^ j) - W | 0) >>> 0 < 2 || (m = P(0), 2 == (0 | W) && (m = (0 | i) > (0 | h(h(y, y), 5)) ? Ve : P(0))), m = P(-m), (m = (0 | A) < 21 ? (m = P(Xe + m)) < P(.4000000059604645) ? P(.4000000059604645) : m : (0 | A) >= 14 ? (m = P(ir + m)) < P(.30000001192092896) ? P(.30000001192092896) : m : (m = P(nr + m)) < P(.5) ? P(.5) : m) < V && (T = V, E = le, D = Ce, e = A), 16 != (0 | (y = y + 1 | 0))) continue;
									}
									break;
								}
								if (V = P(0), te = P(1), (m = E < P(0) ? P(0) : E) >= D || (te = P(m / P(D + P(1)))), m = P(0), E = P(0), !((0 | ie) < 2)) {
									if (i = I + (1 - e << 2) | 0, j = 3 & M, y = 0, be >>> 0 < 3) A = 0;
									else for (ne = -4 & M, A = 0, W = 0; D = P(d[(H = 12 | (ee = A << 2)) + I >> 2] * d[i + H >> 2]), _ = P(d[(H = 8 | ee) + I >> 2] * d[i + H >> 2]), m = P(D + P(_ + P(P(d[(H = 4 | ee) + I >> 2] * d[i + H >> 2]) + P(P(d[I + ee >> 2] * d[i + ee >> 2]) + m)))), A = A + 4 | 0, (0 | ne) != (0 | (W = W + 4 | 0)););
									if (j) for (; m = P(P(d[(W = A << 2) + I >> 2] * d[i + W >> 2]) + m), A = A + 1 | 0, (0 | j) != (0 | (y = y + 1 | 0)););
									if (!((0 | ie) < 2)) {
										if (i = I - (e << 2) | 0, j = 3 & M, y = 0, be >>> 0 < 3) A = 0;
										else for (ne = -4 & M, A = 0, W = 0; D = P(d[(H = 12 | (ee = A << 2)) + I >> 2] * d[i + H >> 2]), _ = P(d[(H = 8 | ee) + I >> 2] * d[i + H >> 2]), V = P(D + P(_ + P(P(d[(H = 4 | ee) + I >> 2] * d[i + H >> 2]) + P(P(d[I + ee >> 2] * d[i + ee >> 2]) + V)))), A = A + 4 | 0, (0 | ne) != (0 | (W = W + 4 | 0)););
										if (j) for (; V = P(P(d[(W = A << 2) + I >> 2] * d[i + W >> 2]) + V), A = A + 1 | 0, (0 | j) != (0 | (y = y + 1 | 0)););
										if (!((0 | ie) < 2)) {
											if (i = I + (~e << 2) | 0, ee = 3 & M, y = 0, be >>> 0 < 3) A = 0;
											else for (be = -4 & M, A = 0, W = 0; D = P(d[(j = 12 | (M = A << 2)) + I >> 2] * d[i + j >> 2]), _ = P(d[(j = 8 | M) + I >> 2] * d[i + j >> 2]), E = P(D + P(_ + P(P(d[(j = 4 | M) + I >> 2] * d[i + j >> 2]) + P(P(d[I + M >> 2] * d[i + M >> 2]) + E)))), A = A + 4 | 0, (0 | be) != (0 | (W = W + 4 | 0)););
											if (ee) for (; E = P(P(d[(M = A << 2) + I >> 2] * d[i + M >> 2]) + E), A = A + 1 | 0, (0 | ee) != (0 | (y = y + 1 | 0)););
										}
									}
								}
								e = (e << 1) + (P(E - m) > P(P(V - m) * P(.699999988079071)) ? 1 : P(m - E) > P(P(V - E) * P(.699999988079071)) ? -1 : 0) | 0, l[r >> 2] = (0 | e) <= 15 ? 15 : e, m = T < te ? T : te, l[x + 4 >> 2] >= 1023 && (l[x + 4 >> 2] = 1022), m = P(m * P(.699999988079071)), m = (0 | (e = l[Z + 56 >> 2])) > 2 ? P(m * P(.5)) : m, m = (0 | e) > 8 ? P(0) : (0 | e) > 4 ? P(m * P(.5)) : m;
							} else l[x + 4 >> 2] = 15, m = P(0);
							for (j = 0, r = 0, e = (i = (A = l[x + 4 >> 2]) - l[Z + 104 >> 2] | 0) >> 31, m = l[ze >> 2] ? P(m * d[ze + 40 >> 2]) : m, D = (0 | A) < (0 | h((e ^ i) - e | 0, 10)) ? P(.4000000059604645) : P(.20000000298023224), ee = K, D = (0 | K) < 25 ? P(D + P(.10000000149011612)) : D, D = (0 | K) < 35 ? P(D + P(.10000000149011612)) : D, _ = P(D + P(-.10000000149011612)), E = D, E = (D = d[Z + 108 >> 2]) > P(.4000000059604645) ? _ : E, m < ((E = D > P(.550000011920929) ? P(E + P(-.10000000149011612)) : E) > P(.20000000298023224) ? E : P(.20000000298023224)) || (m = P(C(P(P(P((P(p(P(m - D))) < P(.10000000149011612) ? D : m) * P(32)) / P(3)) + P(.5)))), j = (e = (0 | (e = (0 | (e = P(p(m)) < P(2147483648) ? ~~m : -2147483648)) >= 8 ? 8 : e)) <= 1 ? 1 : e) - 1 | 0, ae = P(P(0 | e) * P(.09375)), r = 1), Ee = h(S, w), ar = (0 | f) > (0 | Se) ? Se : f, or = -1 == (0 | f), K = 1 << R, M = (0 | o) < (0 | je) ? o : je, y = 4096 - De | 0, A = L << 2, W = Z + 244 | 0, m = P(-ae), be = (0 | ie) < 1025, ne = 0 - ie << 2, e = 0; I = l[he + 44 >> 2], i = l[Z + 104 >> 2], l[Z + 104 >> 2] = (0 | i) <= 15 ? 15 : i, H = W + (h(e, L) << 2) | 0, i = Ke(X + (h(e, Ie) << 2) | 0, H, A), f = I - L | 0, (0 | I) != (0 | L) && (q = I = l[Z + 104 >> 2], D = P(-d[Z + 108 >> 2]), I = l[Z + 112 >> 2], Ue(A + i | 0, l[(x + 8 | 0) + (e << 2) >> 2] + 4096 | 0, q, q, f, D, D, I, I, 0, 0)), Ue((q = f << 2) + (A + i | 0) | 0, 4096 + (q + l[(I = (x + 8 | 0) + (e << 2) | 0) >> 2] | 0) | 0, l[Z + 104 >> 2], l[x + 4 >> 2], ie - f | 0, P(-d[Z + 108 >> 2]), m, l[Z + 112 >> 2], Je, l[he + 60 >> 2], L), Ke(H, (f = ie << 2) + i | 0, A), i = F + (e << 12) | 0, be ? Ke(4096 + (vr(i, i + f | 0, y) + ne | 0) | 0, l[I >> 2] + 4096 | 0, De) : Ke(i, f + l[I >> 2] | 0, 4096), (0 | Be) != (0 | (e = e + 1 | 0)););
							d[v + 24 >> 2] = ae, l[v + 28 >> 2] = l[x + 4 >> 2], l[v + 16 >> 2] = j, O = x + 16 | 0, be = r, ((Ve = d[v + 24 >> 2]) > P(.4000000059604645) || (De = 0, d[Z + 108 >> 2] > P(.4000000059604645))) && (!l[ze >> 2] || (De = 0, +d[Z + 124 >> 2] > .3)) && (De = (Ye = +l[v + 28 >> 2]) > 1.26 * (Ne = +l[Z + 104 >> 2]) | Ye < .79 * Ne);
							r: if (be) wr(t, 1, 1), e = l[v + 28 >> 2] + 1 | 0, Hr(t, A = 27 - (r = B(e)) | 0, 6), qr(t, e + (-16 << A) | 0, 31 - r | 0), qr(t, l[v + 16 >> 2], 3), cr(t, Je, 40063, 2);
							else {
								if ((z + 16 | 0) > (0 | $) | u) break r;
								wr(t, 0, 1);
							}
							if (Me = 1, A = 0, !(l[Z + 64 >> 2] | l[Z + 24 >> 2] <= 0)) {
								f = !u | (0 | N) > 14 ? A : 2 != l[Z + 184 >> 2], i = 0, I = 0, j = e = O, O = y = e - (15 + ((r = U) << 2) & -16) | 0, l[v >> 2] = 0, A = (0 | r) / 2 | 0, e = 0;
								r: {
									A: {
										i: {
											if (!((0 | S) <= 0)) {
												for (te = P(f ? .03125 : .0625), x = -2 & r, ne = 1 & A, H = 1 & r, F = A - 5 | 0, q = h(A, 6) - 102 | 0, L = y + ((z = A - 1 | 0) << 2) | 0, V = P(0 | A), Ne = +(0 | A), he = (0 | r) < 36;;) {
													if ((0 | r) <= 0) l[y >> 2] = 0, l[y + 4 >> 2] = 0, l[y + 40 >> 2] = 0, l[y + 44 >> 2] = 0, l[y + 32 >> 2] = 0, l[y + 36 >> 2] = 0, l[y + 24 >> 2] = 0, l[y + 28 >> 2] = 0, l[y + 16 >> 2] = 0, l[y + 20 >> 2] = 0, l[y + 8 >> 2] = 0, l[y + 12 >> 2] = 0, ae = P(0), E = P(0);
													else {
														if (U = h(r, I), m = P(0), e = 0, ae = P(0), W = 0, 1 != (0 | r)) for (; D = m, m = d[X + (e + U << 2) >> 2], T = P(D + m), d[y + (e << 2) >> 2] = T, D = d[X + ((Be = 1 | e) + U << 2) >> 2], E = P(P(P(ae + T) - P(m + m)) + D), d[y + (Be << 2) >> 2] = E, m = P(P(P(m + P(T * P(-.5))) + E) - P(D + D)), ae = P(D + P(E * P(-.5))), e = e + 2 | 0, (0 | x) != (0 | (W = W + 2 | 0)););
														if (H && (d[y + (e << 2) >> 2] = m + d[X + (e + U << 2) >> 2]), l[y >> 2] = 0, l[y + 4 >> 2] = 0, l[y + 40 >> 2] = 0, l[y + 44 >> 2] = 0, l[y + 32 >> 2] = 0, l[y + 36 >> 2] = 0, l[y + 24 >> 2] = 0, l[y + 28 >> 2] = 0, l[y + 16 >> 2] = 0, l[y + 20 >> 2] = 0, l[y + 8 >> 2] = 0, l[y + 12 >> 2] = 0, E = P(0), e = 0, m = P(0), ae = P(0), !((0 | r) <= 1)) {
															for (; D = d[(U = y + (e << 3) | 0) >> 2], _ = P(D * D), D = d[U + 4 >> 2], D = P(_ + P(D * D)), m = P(P(te * P(D - m)) + m), d[y + (e << 2) >> 2] = m, ae = P(ae + D), (0 | A) != (0 | (e = e + 1 | 0)););
															if (!((0 | r) < 2) && (m = P(0), e = A, ne && (m = P(P(d[L >> 2] * P(.125)) + P(0)), d[L >> 2] = m, E = m < P(0) ? P(0) : m, e = z), 2 != (0 | x))) for (; D = P(P(P(d[(U = (y + (e << 2) | 0) - 4 | 0) >> 2] - m) * P(.125)) + m), d[U >> 2] = D, m = P(P(P(d[(W = y + ((U = e - 2 | 0) << 2) | 0) >> 2] - D) * P(.125)) + D), d[W >> 2] = m, E = m < (D = D < E ? E : D) ? D : m, W = (0 | e) > 2, e = U, W;);
														}
													}
													if ((m = d[y >> 2]) != m) break i;
													if ((m = P(V / P(P(Q(.5 * +P(ae * E) * Ne)) + P(10000000036274937e-31)))) != m) break A;
													if (U = 0, !he) for (m = P(m * P(64)), e = 12; D = (D = (D = P(C(P(m * P(d[y + (e << 2) >> 2] + P(10000000036274937e-31)))))) >= P(127) ? P(127) : D) <= P(0) ? P(0) : D, W = P(p(D)) < P(2147483648) ? ~~D : -2147483648, U = k[W + 40272 | 0] + U | 0, (0 | F) > (0 | (e = e + 4 | 0)););
													if ((0 | (e = (U << 8) / (0 | q) | 0)) > (0 | i) && (l[v + 12 >> 2] = I, i = e), (0 | S) == (0 | (I = I + 1 | 0))) break;
												}
												e = (0 | i) > 200, !f | (0 | i) < 201 | (0 | i) > 599 || (l[v >> 2] = 1, e = 0);
											}
											Ne = +((m = (m = P(P(Q(+(0 | h(i, 27)))) + P(-42))) < P(0) ? P(0) : m) > P(163) ? P(1.1246999502182007) : P(m * P(.006899999920278788))) - .139, d[v + 8 >> 2] = Q(Ne < 0 ? 0 : Ne), O = j;
											break r;
										}
										mr(11161, 3621, 369), b();
									}
									mr(11118, 3621, 370), b();
								}
								A = e;
							}
							r: {
								A: {
									if (!(!R | ((l[t + 20 >> 2] + B(l[t + 28 >> 2]) | 0) - 29 | 0) > (0 | $))) {
										if (A) break A;
										Me = 0;
									}
									I = X - (15 + (h(S, ie) << 2) & -16) | 0, O = e = I, O = e = e - (r = 15 + (Ee << 2) & -16) | 0, O = r = i = e - r | 0, Be = h(s, w), O = r = r - (15 + (Be << 2) & -16) | 0, G = 1, x = 0, U = 0;
									break r;
								}
								if (I = X - (15 + (h(S, ie) << 2) & -16) | 0, O = e = I, O = e = e - (r = 15 + (Ee << 2) & -16) | 0, O = r = i = e - r | 0, Be = h(s, w), O = r = r - (15 + (Be << 2) & -16) | 0, l[Z + 24 >> 2] < 8) Y = 1;
								else if (Pe(c, 0, X, I, s, S, R, l[Z + 28 >> 2]), ur(c, I, e, M, s, R), tr(c, M, o, e, r, s), J = 1, Y = 1, (0 | s) > 0) for (x = -4 & o, y = 3 & o, z = 0, L = (0 | o) <= 0, W = o - 1 >>> 0 < 3, m = P(P(0 | R) * P(.5));;) {
									if (!L) {
										if (U = h(z, w), f = 0, A = 0, j = 0, !W) for (; d[(ne = (A + U << 2) + r | 0) >> 2] = m + d[ne >> 2], d[(ne = (U + (1 | A) << 2) + r | 0) >> 2] = m + d[ne >> 2], d[(ne = (U + (2 | A) << 2) + r | 0) >> 2] = m + d[ne >> 2], d[(ne = (U + (3 | A) << 2) + r | 0) >> 2] = m + d[ne >> 2], A = A + 4 | 0, (0 | x) != (0 | (j = j + 4 | 0)););
										if (y) for (; d[(j = (A + U << 2) + r | 0) >> 2] = m + d[j >> 2], A = A + 1 | 0, (0 | y) != (0 | (f = f + 1 | 0)););
									}
									if ((0 | s) == (0 | (z = z + 1 | 0))) break;
								}
								Me = 0, x = K, U = 1;
							}
							Pe(c, x, X, I, s, S, R, l[Z + 28 >> 2]);
							r: {
								A: {
									if ((m = d[I >> 2]) == m) {
										if (1 == (0 | s)) break A;
										if (ne = 0, (m = d[(ie << 2) + I >> 2]) == m) break r;
									}
									mr(11310, 3621, 1732), b();
								}
								ne = 0, 2 == (0 | S) && (l[v + 12 >> 2] = 0, ne = 1);
							}
							if (ur(c, I, e, M, s, R), !(!l[Z + 64 >> 2] | (0 | o) < 3)) {
								if (m = P(d[e >> 2] * P(9999999747378752e-20)), A = 2, 3 != (0 | o)) for (f = (-2 & o) - 4 | 0, y = 0; D = m > (D = d[(L = (z = A << 2) + e | 0) >> 2]) ? D : m, d[L >> 2] = D > P(10000000036274937e-31) ? D : P(10000000036274937e-31), D = m > (D = d[(z = (4 | z) + e | 0) >> 2]) ? D : m, d[z >> 2] = D > P(10000000036274937e-31) ? D : P(10000000036274937e-31), A = A + 2 | 0, z = (0 | f) != (0 | y), y = y + 2 | 0, z;);
								1 & o && (m = m > (D = d[(A = (A << 2) + e | 0) >> 2]) ? D : m, d[A >> 2] = m > P(10000000036274937e-31) ? m : P(10000000036274937e-31));
							}
							tr(c, M, o, e, i, s), q = A = r - (15 + (Be << 2) & -16) | 0, O = A, L = hr(A, 0, xe = o << 2), ae = P(0);
							r: {
								if (!u && (F = l[Z + 236 >> 2], ae = P(0), F)) {
									if (ae = P(0), T = P(0), A = l[Z + 64 >> 2]) break r;
									A: {
										i: {
											if (!((0 | s) <= 0)) {
												for (H = (0 | (A = l[Z + 92 >> 2])) <= 2 ? 2 : A, y = g[oe >> 1], z = 0, j = 0, E = P(0), m = P(0);;) {
													for (he = h(z, w), f = y, A = 0; D = (D = (D = (D = d[F + (A + he << 2) >> 2]) < P(.25) ? D : P(.25)) > P(-2) ? D : P(-2)) > P(0) ? P(D * P(.5)) : D, E = P(P(D * P(1 + ((A << 1) - H | 0) | 0)) + E), W = a[oe + ((A = A + 1 | 0) << 1) >> 1], m = P(P(D * P(0 | (f = W - (f << 16 >> 16) | 0))) + m), j = f + j | 0, f = W, (0 | A) != (0 | H););
													if ((0 | s) == (0 | (z = z + 1 | 0))) break;
												}
												if (A = 0, !((0 | j) <= 0)) {
													for (D = (D = P(P(P(E * P(6)) / P(0 | h(H + 1 | 0, h(H - 1 | 0, h(s, H))))) * P(.5))) < P(.03099999949336052) ? D : P(.03099999949336052), m = P(m / P(0 | j)), f = a[oe + (H << 1) >> 1] / 2 << 16 >> 16; z = A, (0 | f) > a[oe + ((A = A + 1 | 0) << 1) >> 1];);
													for (E = D > P(-.03099999949336052) ? D : P(-.03099999949336052), m = P(m + P(.20000000298023224)), A = 0, f = 0; T = d[(y = A << 2) + F >> 2], 2 == (0 | s) && (T = (D = d[F + (A + w << 2) >> 2]) < T ? T : D), (D = P((T < P(0) ? T : P(0)) - P(P(E * P(A - z | 0)) + m))) > P(.25) && (d[y + L >> 2] = D + P(-.25), f = f + 1 | 0), (0 | H) != (0 | (A = A + 1 | 0)););
													if ((0 | f) < 3) break A;
													if (D = P(m + P(.25)), m = P(0), D > P(0)) break i;
													if (f = 0, A = 0, H - 1 >>> 0 >= 3) for (y = 2147483644 & H, j = 0; m = P(d[(W = (z = A << 2) + L | 0) >> 2] + P(-.25)), d[W >> 2] = m < P(0) ? P(0) : m, m = P(d[(W = L + (4 | z) | 0) >> 2] + P(-.25)), d[W >> 2] = m < P(0) ? P(0) : m, m = P(d[(W = L + (8 | z) | 0) >> 2] + P(-.25)), d[W >> 2] = m < P(0) ? P(0) : m, m = P(d[(z = L + (12 | z) | 0) >> 2] + P(-.25)), d[z >> 2] = m < P(0) ? P(0) : m, A = A + 4 | 0, (0 | y) != (0 | (j = j + 4 | 0)););
													if (z = 3 & H) for (; m = P(d[(y = L + (A << 2) | 0) >> 2] + P(-.25)), d[y >> 2] = m < P(0) ? P(0) : m, A = A + 1 | 0, (0 | z) != (0 | (f = f + 1 | 0)););
													m = D;
													break A;
												}
											}
											mr(8853, 3621, 1773), b();
										}
										hr(L, 0, H << 2), E = P(0);
									}
									sr = P(m + P(.20000000298023224)), ae = P(E * P(64));
								}
								if (A = l[Z + 64 >> 2]) T = P(0);
								else {
									if (E = P(0), (0 | o) > (0 | u)) for (m = P(G ? 0 : P(0 | R) * P(.5)), T = P(-10), A = u; T = (D = P(T + P(-1))) > (T = P(d[(A << 2) + i >> 2] - m)) ? D : T, 2 == (0 | s) && (T = (D = P(d[(A + w << 2) + i >> 2] - m)) < T ? T : D), E = P(E + T), (0 | o) != (0 | (A = A + 1 | 0)););
									m = d[Z + 240 >> 2], T = (D = (D = P(P(E / P(o - u | 0)) - m)) < P(-1.5) ? P(-1.5) : D) > P(3) ? P(3) : D, d[Z + 240 >> 2] = P(T * P(.019999999552965164)) + m, A = 0;
								}
							}
							if (J || Ke(r, i, Be << 2), Re = (Ie = (f = Ee << 2) + (he = (H = ve + (h(S, Fe) << 2) | 0) + f | 0) | 0) + f | 0, R) {
								if (!((0 | $) < (0 | (y = (l[t + 20 >> 2] + B(l[t + 28 >> 2]) | 0) - 29 | 0)) | Y || (U = 0, u | A | l[Z + 24 >> 2] < 5))) {
									f = O - 112 | 0, m = d[H >> 2];
									r: {
										A: if (1 != (0 | s)) {
											if (m = m > (D = d[H + (w << 2) >> 2]) ? m : D, d[f >> 2] = m, (0 | o) < 2) break r;
											if (A = 1, j = 1 & (z = o - 1 | 0), 2 != (0 | o)) for (z &= -2, W = 0; m = (m = P(m + P(-1))) > (D = (D = d[(G = A << 2) + H >> 2]) > (E = d[H + (A + w << 2) >> 2]) ? D : E) ? m : D, d[f + G >> 2] = m, D = d[(F = (G = A + 1 | 0) << 2) + H >> 2], m = (m = P(m + P(-1))) > (D = D > (E = d[H + (G + w << 2) >> 2]) ? D : E) ? m : D, d[f + F >> 2] = m, A = A + 2 | 0, (0 | z) != (0 | (W = W + 2 | 0)););
											j && (D = (D = d[(z = A << 2) + H >> 2]) > (E = d[H + (A + w << 2) >> 2]) ? D : E, m = P(m + P(-1)), d[f + z >> 2] = m > D ? m : D);
										} else {
											if (d[f >> 2] = m, (0 | o) < 2) break r;
											if (A = 1, j = 1 & (z = o - 1 | 0), 2 != (0 | o)) for (G = -2 & z, W = 0; m = (m = P(m + P(-1))) > (D = d[(z = A << 2) + H >> 2]) ? m : D, d[f + z >> 2] = m, m = (m = P(m + P(-1))) > (D = d[(z = z + 4 | 0) + H >> 2]) ? m : D, d[f + z >> 2] = m, A = A + 2 | 0, (0 | G) != (0 | (W = W + 2 | 0)););
											if (!j) break A;
											D = d[(A <<= 2) + H >> 2], m = P(m + P(-1)), d[A + f >> 2] = m > D ? m : D;
										}
										if (!((0 | o) < 2) && (z = A = o - 2 | 0, 1 & o || (m = d[(z = f + (A << 2) | 0) >> 2], D = P(d[(f + (o << 2) | 0) - 4 >> 2] + P(-1)), d[z >> 2] = m > D ? m : D, z = o - 3 | 0), A)) for (; D = (m = d[(A = f + (z << 2) | 0) >> 2]) > (D = P(d[A + 4 >> 2] + P(-1))) ? m : D, d[A >> 2] = D, m = d[(W = f + ((A = z - 1 | 0) << 2) | 0) >> 2], D = P(D + P(-1)), d[W >> 2] = m > D ? m : D, z = z - 2 | 0, A;);
									}
									for (G = (0 | s) <= 1 ? 1 : s, F = -2 & (A = o - 3 | 0), Y = 1 & A, A = 0, ve = (0 | o) < 4, m = P(0);;) {
										if (!ve) {
											if (j = h(A, w), W = 0, z = 2, 4 != (0 | o)) for (; D = m, E = (m = d[(z + j << 2) + i >> 2]) < P(0) ? P(0) : m, m = d[f + (z << 2) >> 2], m = P(E - (m < P(0) ? P(0) : m)), D = P(D + (m < P(0) ? P(0) : m)), E = (m = d[((J = 1 | z) + j << 2) + i >> 2]) < P(0) ? P(0) : m, m = d[f + (J << 2) >> 2], m = P(E - (m < P(0) ? P(0) : m)), m = P(D + (m < P(0) ? P(0) : m)), z = z + 2 | 0, (0 | F) != (0 | (W = W + 2 | 0)););
											Y && (D = m, E = (m = d[(z + j << 2) + i >> 2]) < P(0) ? P(0) : m, m = d[f + (z << 2) >> 2], m = P(E - (m < P(0) ? P(0) : m)), m = P(D + (m < P(0) ? P(0) : m)));
										}
										if ((0 | G) == (0 | (A = A + 1 | 0))) break;
									}
									if (P(m / P(0 | h(o - 3 | 0, s))) > P(1)) {
										if (Pe(c, K, X, I, s, S, R, l[Z + 28 >> 2]), ur(c, I, e, M, s, R), tr(c, M, o, e, i, s), U = 1, (0 | s) > 0) for (W = -4 & o, x = 3 & o, z = 0, S = (0 | o) <= 0, X = o - 1 >>> 0 < 3, m = P(P(0 | R) * P(.5));;) {
											if (!S) {
												if (y = h(z, w), f = 0, A = 0, j = 0, !X) for (; d[(G = (A + y << 2) + r | 0) >> 2] = m + d[G >> 2], d[(G = (y + (1 | A) << 2) + r | 0) >> 2] = m + d[G >> 2], d[(G = (y + (2 | A) << 2) + r | 0) >> 2] = m + d[G >> 2], d[(G = (y + (3 | A) << 2) + r | 0) >> 2] = m + d[G >> 2], A = A + 4 | 0, (0 | W) != (0 | (j = j + 4 | 0)););
												if (x) for (; d[(j = (A + y << 2) + r | 0) >> 2] = m + d[j >> 2], A = A + 1 | 0, (0 | x) != (0 | (f = f + 1 | 0)););
											}
											if ((0 | s) == (0 | (z = z + 1 | 0))) break;
										}
										l[v + 8 >> 2] = 1045220557, y = (l[t + 20 >> 2] + B(l[t + 28 >> 2]) | 0) - 29 | 0, x = K;
									}
								}
								(0 | y) > (0 | $) || wr(t, U, 3);
							}
							for (ve = q - (15 + (h(s, ie) << 2) & -16) | 0, O = ve, j = e, z = 0, X = (0 | s) <= 1 ? 1 : s, G = h(K, l[c + 44 >> 2]), y = l[c + 32 >> 2];;) {
								if ((0 | M) > 0) for (S = h(z, G), F = h(l[c + 8 >> 2], z), W = g[y >> 1], e = 0;;) {
									if (A = e, f = h(Y = W << 16 >> 16, K), W = a[y + ((e = e + 1 | 0) << 1) >> 1], !((0 | f) >= (0 | (q = h(K, W))))) {
										if (m = P(P(1) / P(d[j + (A + F << 2) >> 2] + P(10000000272452012e-43))), A = 0, J = 0 - (Y = h(K, Y - W | 0)) & 3) for (; d[(Ae = f + S << 2) + ve >> 2] = m * d[I + Ae >> 2], f = f + 1 | 0, (0 | J) != (0 | (A = A + 1 | 0)););
										if (!(Y >>> 0 > 4294967292)) for (; d[(A = f + S << 2) + ve >> 2] = m * d[A + I >> 2], d[(Y = A + 4 | 0) + ve >> 2] = m * d[I + Y >> 2], d[(Y = A + 8 | 0) + ve >> 2] = m * d[I + Y >> 2], d[(A = A + 12 | 0) + ve >> 2] = m * d[A + I >> 2], (0 | q) != (0 | (f = f + 4 | 0)););
									}
									if ((0 | e) == (0 | M)) break;
								}
								if ((0 | X) == (0 | (z = z + 1 | 0))) break;
							}
							if (f = 0, u | (0 | h(s, 15)) > (0 | N) | l[Z + 24 >> 2] < 2 || (f = !l[Z + 64 >> 2]), O = A = W = ve - (de = 15 + (e = w << 2) & -16) | 0, O = z = A - de | 0, O = Fe = z - de | 0, I = r, r = u, S = l[Z + 60 >> 2], X = l[c + 56 >> 2], ue = l[Z + 44 >> 2], qe = l[Z + 52 >> 2], q = l[Z + 64 >> 2], ye = O, A = 15 + (h(s, w) << 2) & -16, O = Y = ye - A | 0, O = y = J = Y - A | 0, A = 0, pe = hr(W, 0, e), !(F = (0 | o) <= 0)) for (m = P(9 - S | 0), e = 0; G = e + 5 | 0, d[(S = e << 2) + J >> 2] = P(P(0 | h(G, G)) * P(.006200000178068876)) + P(P(P(P(P(a[X + (e << 1) >> 1]) * P(.0625)) + P(.5)) + m) - d[S + 33520 >> 2]), (0 | o) != (0 | (e = e + 1 | 0)););
							S = oe, oe = N, N = z, ge = (0 | s) <= 1 ? 1 : s, Ae = -2 & o, re = 1 & o, X = o - 1 | 0, te = P(-31.899999618530273);
							r: {
								A: {
									i: {
										f: {
											for (;;) {
												if (!F) {
													if (z = h(A, w), e = 0, G = 0, X) for (; te = (m = (m = P(d[(e + z << 2) + i >> 2] - d[J + (e << 2) >> 2])) < te ? te : m) > (D = P(d[((se = 1 | e) + z << 2) + i >> 2] - d[J + (se << 2) >> 2])) ? m : D, e = e + 2 | 0, (0 | Ae) != (0 | (G = G + 2 | 0)););
													if (re && (te = (m = P(d[(e + z << 2) + i >> 2] - d[J + (e << 2) >> 2])) < te ? te : m), (0 | ge) != (0 | (A = A + 1 | 0))) continue;
													if (O = e = y - (A = 15 + (w << 2) & -16) | 0, O = A = e - A | 0, (0 | o) <= 0) break f;
													if (G = 1 & o, X) break i;
													F = 0;
													break A;
												}
												if ((0 | ge) == (0 | (A = A + 1 | 0))) break;
											}
											O = e = y - (A = 15 + (w << 2) & -16) | 0, O = A = e - A | 0;
										}
										Ke(A, e, o << 2), y = o - 2 | 0, Ae = 2 == (0 | s), X = 0;
										break r;
									}
									for (Ae = -2 & o, F = 0, z = 0; d[(y = F << 2) + e >> 2] = d[i + y >> 2] - d[y + J >> 2], d[(y |= 4) + e >> 2] = d[i + y >> 2] - d[y + J >> 2], F = F + 2 | 0, (0 | Ae) != (0 | (z = z + 2 | 0)););
								}
								if (G && (d[(z = F << 2) + e >> 2] = d[i + z >> 2] - d[z + J >> 2]), !(2 != (0 | s) | (0 | o) <= 0)) {
									if (z = 1 & o, X) for (y = -2 & o, G = 0, F = 0; m = d[(re = (Ae = G << 2) + e | 0) >> 2], D = P(d[(G + w << 2) + i >> 2] - d[J + Ae >> 2]), d[re >> 2] = m > D ? m : D, m = d[(se = (re = (Ae = 1 | G) << 2) + e | 0) >> 2], D = P(d[(w + Ae << 2) + i >> 2] - d[J + re >> 2]), d[se >> 2] = m > D ? m : D, G = G + 2 | 0, (0 | y) != (0 | (F = F + 2 | 0)););
									else G = 0;
									z && (m = d[(y = (z = G << 2) + e | 0) >> 2], D = P(d[(G + w << 2) + i >> 2] - d[z + J >> 2]), d[y >> 2] = m > D ? m : D);
								}
								if (re = Ke(A, e, o << 2), A = 1, z = (0 | o) > 1) {
									if (m = d[e >> 2], o - 2 >>> 0 >= 3) for (G = -4 & X, F = 0; D = d[(y = (A << 2) + e | 0) >> 2], m = (m = P(m + P(-2))) < D ? D : m, d[y >> 2] = m, D = d[y + 4 >> 2], m = (m = P(m + P(-2))) < D ? D : m, d[y + 4 >> 2] = m, D = d[y + 8 >> 2], m = (m = P(m + P(-2))) < D ? D : m, d[y + 8 >> 2] = m, D = d[y + 12 >> 2], m = (m = P(m + P(-2))) < D ? D : m, d[y + 12 >> 2] = m, A = A + 4 | 0, (0 | G) != (0 | (F = F + 4 | 0)););
									if (y = 3 & X) for (G = 0; D = d[(F = (A << 2) + e | 0) >> 2], m = (m = P(m + P(-2))) < D ? D : m, d[F >> 2] = m, A = A + 1 | 0, (0 | y) != (0 | (G = G + 1 | 0)););
									if (y = o - 2 | 0, A = 0, !((0 | o) < 2)) {
										if (A = y, 1 & X && (m = d[(A = (y << 2) + e | 0) >> 2], D = P(d[((o << 2) + e | 0) - 4 >> 2] + P(-3)), d[A >> 2] = m > D ? m : D, A = o - 3 | 0), y) for (; D = (m = d[(X = (A << 2) + e | 0) >> 2]) > (D = P(d[X + 4 >> 2] + P(-3))) ? m : D, d[X >> 2] = D, m = d[(X = X - 4 | 0) >> 2], D = P(D + P(-3)), d[X >> 2] = m > D ? m : D, X = (0 | A) > 1, A = A - 2 | 0, X;);
										A = z;
									}
								} else y = o - 2 | 0, A = 0;
								if (X = A, Ae = 2 == (0 | s), !((0 | o) <= 0)) for (m = (m = P(te + P(-12))) < P(0) ? P(0) : m, A = 0; D = d[(G = A << 2) + e >> 2], D = P(C(P(P(d[G + re >> 2] - (m > D ? m : D)) + P(.5)))), se = G + Fe | 0, G = 0 - (z = P(p(D)) < P(2147483648) ? ~~D : -2147483648) | 0, l[se >> 2] = (0 | z) > 0 ? 32 : 32 >>> ((0 | G) >= 5 ? 5 : G) | 0, (0 | o) != (0 | (A = A + 1 | 0)););
							}
							r: if (q | (0 | oe) < 51 | (0 | R) <= 0) {
								if (A = 0, !((0 | r) >= (0 | o))) {
									if (z = (-1 ^ r) + o | 0, I = o - r & 7) for (e = 0; l[N + (r << 2) >> 2] = 13, r = r + 1 | 0, (0 | I) != (0 | (e = e + 1 | 0)););
									if (!(z >>> 0 < 7)) for (; l[(e = N + (r << 2) | 0) >> 2] = 13, l[e + 4 >> 2] = 13, l[e + 24 >> 2] = 13, l[e + 28 >> 2] = 13, l[e + 16 >> 2] = 13, l[e + 20 >> 2] = 13, l[e + 8 >> 2] = 13, l[e + 12 >> 2] = 13, (0 | o) != (0 | (r = r + 8 | 0)););
								}
							} else {
								for (Oe = -2 & o, $e = 1 & o, se = o - 1 | 0, er = o - 3 | 0, z = 0, br = (0 | o) > 4, F = 0;;) {
									if (q = (e = (G = h(F, w)) << 2) + Y | 0, D = d[(Qe = e + I | 0) >> 2], d[q >> 2] = D, m = D, A = 1, X) for (; V = d[(e = I + (A + G << 2) | 0) - 4 >> 2], m = (m = P(m + P(1.5))) < (E = d[e >> 2]) ? m : E, d[q + (A << 2) >> 2] = m, z = E > P(V + P(.5)) ? A : z, (0 | o) != (0 | (A = A + 1 | 0)););
									if (!((0 | z) <= 0) && (m = d[q + (z << 2) >> 2], 1 & z ? (E = d[(e = q + ((A = z - 1 | 0) << 2) | 0) >> 2], m = (m = (m = P(m + P(2))) < (V = d[I + (A + G << 2) >> 2]) ? m : V) > E ? E : m, d[e >> 2] = m) : A = z, 1 != (0 | z))) for (; E = d[(re = q + ((e = A - 1 | 0) << 2) | 0) >> 2], E = (m = (m = P(m + P(2))) < (V = d[I + (e + G << 2) >> 2]) ? m : V) > E ? E : m, d[re >> 2] = E, m = (m = d[(re = q + ((A = A - 2 | 0) << 2) | 0) >> 2]) < (E = (E = P(E + P(2))) < (V = d[I + (A + G << 2) >> 2]) ? E : V) ? m : E, d[re >> 2] = m, e >>> 0 > 1;);
									if (A = 2, br) for (;;) {
										Ce = (e = (m = d[(e = (re = I + (A + G << 2) | 0) - 8 | 0) >> 2]) > (E = d[e + 4 >> 2])) ? m : E, Xe = (Ze = (V = d[re + 4 >> 2]) > (_ = d[re + 8 >> 2])) ? V : _, le = (Ze = (m = e ? E : m) > (E = Ze ? _ : V)) ? Ce : Xe, E = Ze ? m : E, m = d[(e = q + (A << 2) | 0) >> 2];
										A: if (re = (V = d[re >> 2]) > (_ = Ze ? Xe : Ce)) {
											if (Ce = E > V ? V : E, E > _) break A;
											Ce = _ > le ? le : _;
										} else Ce = E > _ ? _ : E, E > V || (Ce = V < le ? V : le);
										if (!(m > P(Ce + P(-1)))) {
											A: if (re) {
												if (m = E > V ? V : E, E > _) break A;
												m = _ > le ? le : _;
											} else m = E > _ ? _ : E, E > V || (m = V < le ? V : le);
											m = P(m + P(-1));
										}
										if (d[e >> 2] = m, (0 | y) == (0 | (A = A + 1 | 0))) break;
									}
									if (e = (m = d[Qe + 4 >> 2]) < D, V = d[q >> 2], _ = e ? D : m, E = d[Qe + 8 >> 2], m = e ? m : D, m = P((E > _ ? _ : m < E ? E : m) + P(-1)), d[q >> 2] = m < V ? V : m, D = d[q + 4 >> 2], d[q + 4 >> 2] = m < D ? D : m, D = d[(re = q + (y << 2) | 0) >> 2], _ = (A = (m = d[(e = I + (G + er << 2) | 0) >> 2]) > (E = d[e + 4 >> 2])) ? m : E, V = d[e + 8 >> 2], m = A ? E : m, m = P((V > _ ? _ : m < V ? V : m) + P(-1)), d[re >> 2] = m < D ? D : m, D = d[(e = q + (se << 2) | 0) >> 2], d[e >> 2] = m < D ? D : m, !((0 | o) <= 0)) {
										if (A = 0, G = 0, se) for (; m = d[(re = (e = A << 2) + q | 0) >> 2], D = d[e + J >> 2], d[re >> 2] = m > D ? m : D, m = d[(re = (e |= 4) + q | 0) >> 2], D = d[e + J >> 2], d[re >> 2] = m > D ? m : D, A = A + 2 | 0, (0 | Oe) != (0 | (G = G + 2 | 0)););
										$e && (m = d[(A = (e = A << 2) + q | 0) >> 2], D = d[e + J >> 2], d[A >> 2] = m > D ? m : D);
									}
									if ((0 | ge) == (0 | (F = F + 1 | 0))) break;
								}
								A: if (Ae) {
									if (!((0 | r) >= (0 | o))) for (e = r; m = (m = d[(z = (I = e + w << 2) + Y | 0) >> 2]) > (D = P(d[(A = (y = e << 2) + Y | 0) >> 2] + P(-4))) ? m : D, d[z >> 2] = m, D = d[A >> 2], m = (m = P(m + P(-4))) < D ? D : m, d[A >> 2] = m, D = (m = P(d[i + y >> 2] - m)) < P(0) ? P(0) : m, m = P(d[i + I >> 2] - d[z >> 2]), d[A >> 2] = P(D + (m < P(0) ? P(0) : m)) * P(.5), (0 | o) != (0 | (e = e + 1 | 0)););
								} else {
									if ((0 | r) >= (0 | o)) break A;
									if (o - (e = r) & 1 && (A = (e = r << 2) + Y | 0, m = P(d[e + i >> 2] - d[A >> 2]), d[A >> 2] = m < P(0) ? P(0) : m, e = r + 1 | 0), (0 - o | 0) == (-1 ^ r)) break A;
									for (; z = (A = e << 2) + Y | 0, m = P(d[A + i >> 2] - d[z >> 2]), d[z >> 2] = m < P(0) ? P(0) : m, z = (A = A + 4 | 0) + Y | 0, m = P(d[A + i >> 2] - d[z >> 2]), d[z >> 2] = m < P(0) ? P(0) : m, (0 | o) != (0 | (e = e + 2 | 0)););
								}
								if (!(z = (0 | r) >= (0 | o))) {
									if (o - (e = r) & 1 && (m = d[(A = (e = r << 2) + Y | 0) >> 2], D = d[e + L >> 2], d[A >> 2] = m > D ? m : D, e = r + 1 | 0), (0 - o | 0) != (-1 ^ r)) for (; m = d[(I = (A = e << 2) + Y | 0) >> 2], D = d[A + L >> 2], d[I >> 2] = m > D ? m : D, m = d[(I = (A = A + 4 | 0) + Y | 0) >> 2], D = d[A + L >> 2], d[I >> 2] = m > D ? m : D, (0 | o) != (0 | (e = e + 2 | 0)););
									if (!((0 | r) >= (0 | o))) for (e = r; m = d[(I = e << 2) + Y >> 2], m = P(C(P(P(P(_e(.6931471805599453 * +(m < P(4) ? m : P(4)))) * P(13)) + P(.5)))), A = P(p(m)) < P(2147483648) ? ~~m : -2147483648, l[I + N >> 2] = A, (0 | o) != (0 | (e = e + 1 | 0)););
								}
								if (!(U | z | (y = !qe) & !!(0 | ue))) {
									if (I = o - (e = r) & 3) for (A = 0; d[(L = Y + (e << 2) | 0) >> 2] = d[L >> 2] * P(.5), e = e + 1 | 0, (0 | I) != (0 | (A = A + 1 | 0)););
									if (!((-1 ^ r) + o >>> 0 < 3)) for (; d[(A = Y + (e << 2) | 0) >> 2] = d[A >> 2] * P(.5), d[A + 4 >> 2] = d[A + 4 >> 2] * P(.5), d[A + 8 >> 2] = d[A + 8 >> 2] * P(.5), d[A + 12 >> 2] = d[A + 12 >> 2] * P(.5), (0 | o) != (0 | (e = e + 4 | 0)););
								}
								if (!z && (o - (e = r) & 1 && (m = P(2), (0 | r) >= 8 && (m = P(.5), r >>> 0 < 12) || (d[(e = Y + (r << 2) | 0) >> 2] = d[e >> 2] * m), e = r + 1 | 0), (0 - o | 0) != (-1 ^ r))) for (; m = P(2), (0 | e) >= 8 && (m = P(.5), e >>> 0 < 12) || (d[(A = Y + (e << 2) | 0) >> 2] = d[A >> 2] * m), A = e + 1 | 0, m = P(2), (0 | e) >= 7 && (m = P(.5), A >>> 0 < 12) || (d[(A = Y + (A << 2) | 0) >> 2] = d[A >> 2] * m), (0 | o) != (0 | (e = e + 2 | 0)););
								if (l[ze >> 2] && !((0 | (I = (0 | o) >= 19 ? 19 : o)) <= (0 | r)) && (A = r + 1 | 0, I - (e = r) & 1 && (d[(e = Y + (r << 2) | 0) >> 2] = P(P(k[44 + (r + ze | 0) | 0]) * P(.015625)) + d[e >> 2], e = A), (0 | A) != (0 | I))) for (A = ze + 44 | 0; d[(L = Y + (e << 2) | 0) >> 2] = P(P(k[e + A | 0]) * P(.015625)) + d[L >> 2], d[(X = Y + ((L = e + 1 | 0) << 2) | 0) >> 2] = P(P(k[A + L | 0]) * P(.015625)) + d[X >> 2], (0 | I) != (0 | (e = e + 2 | 0)););
								if (A = 0, z) break r;
								for (z = 0, I = (y | !!(0 | U)) & !!(0 | ue), X = (oe << 1) / 3 | 0, e = g[S + (r << 1) >> 1];;) {
									if (m = (m = d[(A = (G = r << 2) + Y | 0) >> 2]) < P(4) ? m : P(4), d[A >> 2] = m, L = a[S + ((y = r + 1 | 0) << 1) >> 1], (0 | (e = h(L - (e << 16 >> 16) | 0, s) << R)) <= 5 ? (A = e, e = P(p(m)) < P(2147483648) ? ~~m : -2147483648, A = h(A, e) << 3) : e >>> 0 >= 49 ? (A = e, m = P(m * P(8)), e = P(p(m)) < P(2147483648) ? ~~m : -2147483648, A = h(A, e) << 3 >> 3) : (m = P(P(m * P(0 | e)) / P(6)), e = P(p(m)) < P(2147483648) ? ~~m : -2147483648, A = h(e, 48)), !((0 | X) >= (A = A + z | 0) >> 6 | I)) {
										A = X << 6, l[pe + (r << 2) >> 2] = A - z;
										break r;
									}
									if (l[G + pe >> 2] = e, e = L, z = A, (0 | o) == (0 | (r = y))) break;
								}
							}
							l[v + 4 >> 2] = A, O = ye, O = L = Fe - de | 0;
							r: if (f) {
								if (X = (0 | (e = 20480 / (0 | oe) | 0)) < 78 ? 80 : e + 2 | 0, m = d[v + 8 >> 2], r = l[v + 12 >> 2], f = 0, q = 1, O = Y = (re = O) - (e = 15 + (M << 2) & -16) | 0, A = l[c + 32 >> 2], ge = M - 1 | 0, A = 15 + (a[A + (M << 1) >> 1] - a[A + (ge << 1) >> 1] << R << 2) & -16, O = z = se = Y - A | 0, O = A = Qe = z - A | 0, O = A = Ae = A - e | 0, O = de = A - e | 0, (0 | M) > 0) {
									for (V = (m = P(P(.5) - m)) < P(-.25) ? P(-.009999999776482582) : P(m * P(.03999999910593033)), _ = P(V * P(0 | (U ? R : 0))), Ze = 1 << R, xe = h(r, ie), qe = 0 - (R << 1) | 0, le = P(V * P(R + 1 | 0));;) {
										if (e = l[c + 32 >> 2], y = Ke(se, J = ve + (xe + ((A = a[e + ((r = f) << 1) >> 1]) << R) << 2) | 0, ye = (z = (ue = a[e + ((f = r + 1 | 0) << 1) >> 1] - A | 0) << R) << 2), pe = (0 | z) <= 0) E = P(0);
										else {
											if (I = 0, E = P(0), e = 0, z >>> 0 >= 4) for (F = -4 & z, A = 0; E = P(P(P(P(E + P(p(d[(G = e << 2) + y >> 2]))) + P(p(d[y + (4 | G) >> 2]))) + P(p(d[y + (8 | G) >> 2]))) + P(p(d[y + (12 | G) >> 2]))), e = e + 4 | 0, (0 | F) != (0 | (A = A + 4 | 0)););
											if (A = 3 & z) for (; E = P(E + P(p(d[y + (e << 2) >> 2]))), e = e + 1 | 0, (0 | A) != (0 | (I = I + 1 | 0)););
										}
										if (m = P(P(_ * E) + E), F = 0, !(!U | 1 == (0 | ue))) {
											if ($r(I = Ke(Qe, J, ye), z >> R, Ze), pe) E = P(0);
											else {
												if (A = 0, E = P(0), e = 0, z >>> 0 >= 4) for (ye = -4 & z, J = 0; E = P(P(P(P(E + P(p(d[(G = e << 2) + I >> 2]))) + P(p(d[I + (4 | G) >> 2]))) + P(p(d[I + (8 | G) >> 2]))) + P(p(d[I + (12 | G) >> 2]))), e = e + 4 | 0, (0 | ye) != (0 | (J = J + 4 | 0)););
												if (G = 3 & z) for (; E = P(E + P(p(d[I + (e << 2) >> 2]))), e = e + 1 | 0, (0 | G) != (0 | (A = A + 1 | 0)););
											}
											(D = P(P(le * E) + E)) < m && (F = -1, m = D);
										}
										if ((0 | (Oe = ((ye = 1 != (0 | ue)) & !U) + R | 0)) > 0) for ($e = -4 & z, ue = 3 & z, G = 0;;) {
											if ($r(y, z >> G, 1 << G), e = (-1 ^ G) + R | 0, G = G + 1 | 0, er = U ? e : G, pe) E = P(0);
											else {
												if (I = 0, E = P(0), e = 0, A = 0, z >>> 0 >= 4) for (; E = P(P(P(P(E + P(p(d[(J = e << 2) + y >> 2]))) + P(p(d[y + (4 | J) >> 2]))) + P(p(d[y + (8 | J) >> 2]))) + P(p(d[y + (12 | J) >> 2]))), e = e + 4 | 0, (0 | $e) != (0 | (A = A + 4 | 0)););
												if (ue) for (; E = P(E + P(p(d[y + (e << 2) >> 2]))), e = e + 1 | 0, (0 | ue) != (0 | (I = I + 1 | 0)););
											}
											if (m = (e = (D = P(P(P(V * P(0 | er)) * E) + E)) < m) ? D : m, F = e ? G : F, (0 | G) == (0 | Oe)) break;
										}
										if (e = F << 1, e = U ? e : 0 - e | 0, l[(r = Y + (r << 2) | 0) >> 2] = e, ((0 | e) != (0 | qe) ? e : 0) | ye || (l[r >> 2] = e - 1), (0 | f) == (0 | M)) break;
									}
									f = l[Y >> 2];
								}
								if (e = (A = f - (I = n[0 | (r = (F = 11840 + (R << 3) | 0) + (G = U << 2) | 0)] << 1) | 0) >> 31, y = l[(z = N) >> 2], e = h(y, (e ^ A) - e | 0), J = n[r + 1 | 0] << 1, r = (ue = U ? 0 : X) + h(y, ((r = (A = f - J | 0) >> 31) ^ A) - r | 0) | 0, (0 | M) <= 1) A = r;
								else for (; A = e + X | 0, N = (Qe = (se = l[(pe = q << 2) + Y >> 2]) - I | 0) >> 31, pe = l[z + pe >> 2], e = (Qe = h(pe, (N ^ Qe) - N | 0)) + ((0 | e) < (0 | (N = r + X | 0)) ? e : N) | 0, r = A = h(pe, ((N = (se = se - J | 0) >> 31) ^ se) - N | 0) + ((0 | r) > (0 | A) ? A : r) | 0, (0 | M) != (0 | (q = q + 1 | 0)););
								if (I = 1, q = n[F + (2 | G) | 0] << 1, r = h(y, ((r = (N = f - q | 0) >> 31) ^ N) - r | 0), F = n[F + (3 | G) | 0] << 1, N = ue + h(y, ((N = (J = f - F | 0) >> 31) ^ J) - N | 0) | 0, J = (0 | e) < (0 | A) ? e : A, (0 | M) < 2) e = N;
								else for (; e = r + X | 0, A = (se = (pe = l[(ue = I << 2) + Y >> 2]) - q | 0) >> 31, ue = l[z + ue >> 2], r = (se = h(ue, (A ^ se) - A | 0)) + ((0 | r) < (0 | (A = N + X | 0)) ? r : A) | 0, N = e = h(ue, ((A = (pe = pe - F | 0) >> 31) ^ pe) - A | 0) + ((0 | e) < (0 | N) ? e : N) | 0, (0 | M) != (0 | (I = I + 1 | 0)););
								if (I = 1, F = n[(N = 11840 + (R << 3) | 0) + (r = G | ((A = !!(0 | U) & (0 | J) > (0 | ((0 | e) > (0 | r) ? r : e))) ? 2 : 0)) | 0] << 1, e = h(y, ((e = (G = f - F | 0) >> 31) ^ G) - e | 0), q = n[N + (1 | r) | 0] << 1, r = h(y, ((r = (f = f - q | 0) >> 31) ^ f) - r | 0) + (U ? 0 : X) | 0, (0 | M) > 1) {
									for (; N = r + X | 0, l[(f = I << 2) + Ae >> 2] = (0 | N) <= (0 | e), y = e + X | 0, l[f + de >> 2] = (0 | y) >= (0 | r), se = ((G = (ue = (J = l[f + Y >> 2]) - q | 0) >> 31) ^ ue) - G | 0, G = l[f + z >> 2], r = h(se, G) + ((0 | r) > (0 | y) ? y : r) | 0, e = h(G, ((f = (y = J - F | 0) >> 31) ^ y) - f | 0) + ((0 | e) < (0 | N) ? e : N) | 0, (0 | M) != (0 | (I = I + 1 | 0)););
									if (I = (0 | e) >= (0 | r), l[L + (ge << 2) >> 2] = I, !((0 | M) < 2) && (N = f = M - 2 | 0, 1 & ge && (I = l[((M << 2) + ((0 | e) >= (0 | r) ? de : Ae) | 0) - 4 >> 2], l[L + (f << 2) >> 2] = I, N = M - 3 | 0), f)) for (; r = (e = N << 2) + L | 0, f = l[4 + (e + (1 == (0 | I) ? de : Ae) | 0) >> 2], l[r >> 2] = f, I = l[e + (1 == (0 | f) ? de : Ae) >> 2], l[r - 4 >> 2] = I, e = (0 | N) > 1, N = N - 2 | 0, e;);
									O = re;
								} else l[L + (ge << 2) >> 2] = (0 | e) >= (0 | r), O = re;
								if (f = A, (0 | o) <= (0 | je)) break r;
								if (e = (L + (M << 2) | 0) - 4 | 0, r = o - (A = M) & 3) for (y = 0; l[L + (A << 2) >> 2] = l[e >> 2], A = A + 1 | 0, (0 | r) != (0 | (y = y + 1 | 0)););
								if ((-1 ^ M) + o >>> 0 < 3) break r;
								for (; l[(r = L + (A << 2) | 0) >> 2] = l[e >> 2], l[r + 4 >> 2] = l[e >> 2], l[r + 8 >> 2] = l[e >> 2], l[r + 12 >> 2] = l[e >> 2], (0 | o) != (0 | (A = A + 4 | 0)););
							} else if (!u | !l[v >> 2]) if (!u | (0 | oe) > 14 | 2 == l[Z + 184 >> 2]) if ((0 | o) <= 0) f = 0;
							else {
								if (f = 0, r = 0, o - 1 >>> 0 >= 7) for (A = -8 & o, y = 0; l[(e = r << 2) + L >> 2] = U, l[L + (4 | e) >> 2] = U, l[L + (8 | e) >> 2] = U, l[L + (12 | e) >> 2] = U, l[L + (16 | e) >> 2] = U, l[L + (20 | e) >> 2] = U, l[L + (24 | e) >> 2] = U, l[L + (28 | e) >> 2] = U, r = r + 8 | 0, (0 | A) != (0 | (y = y + 8 | 0)););
								if (e = 7 & o) for (A = 0; l[L + (r << 2) >> 2] = U, r = r + 1 | 0, (0 | e) != (0 | (A = A + 1 | 0)););
							}
							else {
								if (f = U, (0 | o) <= 0) break r;
								hr(L, 0, xe);
							}
							else {
								if ((0 | o) <= 0) {
									f = 0;
									break r;
								}
								if (f = 0, r = 0, o - 1 >>> 0 >= 7) for (A = -8 & o, y = 0; l[(e = r << 2) + L >> 2] = 1, l[L + (4 | e) >> 2] = 1, l[L + (8 | e) >> 2] = 1, l[L + (12 | e) >> 2] = 1, l[L + (16 | e) >> 2] = 1, l[L + (20 | e) >> 2] = 1, l[L + (24 | e) >> 2] = 1, l[L + (28 | e) >> 2] = 1, r = r + 8 | 0, (0 | A) != (0 | (y = y + 8 | 0)););
								if (!(e = 7 & o)) break r;
								for (A = 0; l[L + (r << 2) >> 2] = 1, r = r + 1 | 0, (0 | e) != (0 | (A = A + 1 | 0)););
							}
							for (je = (0 | s) <= 1 ? 1 : s, O = X = L - (15 + (Be << 2) & -16) | 0, z = 0;;) {
								if (!(q = (0 | o) <= (0 | u))) for (r = h(z, w), A = u; m = d[(N = (e = r + A << 2) + i | 0) >> 2], P(p(P(m - d[e + H >> 2]))) < P(2) && (d[N >> 2] = m + P(d[e + Re >> 2] * P(-.25))), (0 | o) != (0 | (A = A + 1 | 0)););
								if ((0 | je) == (0 | (z = z + 1 | 0))) break;
							}
							for (F = l[Z + 24 >> 2] > 3, e = l[Z + 56 >> 2], z = l[Z + 64 >> 2], m = P(0), N = 0, O = A = O - 96 | 0, I = 1, l[Z + 12 >> 2] || (I = 0, F || (r = h(o - u | 0, s), d[Z + 84 >> 2] > P(r << 1) && (I = (0 | r) < (0 | ee)))), D = P(P(P(d[Z + 84 >> 2] * P($ >>> 0)) * P(0 | e)) / P(s << 9)), J = (0 | s) <= 1 ? 1 : s, e = u + 1 | 0, Ae = M - u & 1, y = l[c + 8 >> 2], de = (0 - M | 0) == (-1 ^ u);;) {
								if (!((0 | M) <= (0 | u) || (G = h(y, N), Ae ? (E = P(d[(r = G + u << 2) + i >> 2] - d[r + H >> 2]), m = P(P(E * E) + m), r = e) : r = u, de))) for (; E = P(d[(ge = 4 + (Y = r + G << 2) | 0) + i >> 2] - d[H + ge >> 2]), _ = P(E * E), E = P(d[i + Y >> 2] - d[H + Y >> 2]), m = P(_ + P(P(E * E) + m)), (0 | M) != (0 | (r = r + 2 | 0)););
								if ((0 | J) == (0 | (N = N + 1 | 0))) break;
							}
							e = l[t + 20 >> 2], Y = l[t + 28 >> 2], r = l[t + 20 >> 2], l[A + 88 >> 2] = l[t + 16 >> 2], l[A + 92 >> 2] = r, r = l[t + 12 >> 2], l[A + 80 >> 2] = l[t + 8 >> 2], l[A + 84 >> 2] = r, r = l[t + 4 >> 2], l[A + 72 >> 2] = l[t >> 2], l[A + 76 >> 2] = r, r = l[t + 24 >> 2], N = l[t + 40 >> 2], l[A + 56 >> 2] = l[t + 36 >> 2], l[A + 60 >> 2] = N, l[A - -64 >> 2] = l[t + 44 >> 2], N = l[t + 32 >> 2], l[A + 48 >> 2] = l[t + 28 >> 2], l[A + 52 >> 2] = N, y = A - (15 + (h(y, s) << 2) & -16) | 0, O = y, G = h(l[c + 8 >> 2], s) << 2, O = N = y - (G + 15 & -16) | 0, G = Ke(y, H, G), E = P(P(0 | ee) * P(.125)), E = (o - u | 0) > 10 ? E > P(16) ? P(16) : E : P(16), y = 0, F &= J = (Y = e + B(Y) | 0) - 29 >>> 0 <= $ >>> 0, Ae = m > P(200), e = P(p(D)) < P(2147483648) ? ~~D : -2147483648, D = z ? P(3) : E, Y = Y - 32 | 0, m = Ae ? P(200) : m;
							r: if ((I &= J) | F && (y = me(c, u, o, i, G, $, Y, h(R, 84) + 33674 | 0, N, t, s, R, 1, D, z), I)) Ke(H, G, h(e = s << 2, l[c + 8 >> 2])), Ke(X, N, h(e, l[c + 8 >> 2]));
							else {
								de = ZA(t), J = l[t >> 2], l[A + 40 >> 2] = l[t + 20 >> 2], I = l[t + 16 >> 2], l[A + 32 >> 2] = l[t + 12 >> 2], l[A + 36 >> 2] = I, I = l[t + 8 >> 2], l[A + 24 >> 2] = l[t + 4 >> 2], l[A + 28 >> 2] = I, I = l[t + 24 >> 2], Ae = l[t + 40 >> 2], l[A + 8 >> 2] = l[t + 36 >> 2], l[A + 12 >> 2] = Ae, l[A + 16 >> 2] = l[t + 44 >> 2], Ae = l[t + 32 >> 2], l[A >> 2] = l[t + 28 >> 2], l[A + 4 >> 2] = Ae, Ae = I - r | 0, O = ge = N - (((0 | r) == (0 | I) ? 1 : Ae) + 15 & -16) | 0, re = Ke(se = ge, ge = r + J | 0, Ae), ue = l[A + 92 >> 2], l[t + 16 >> 2] = l[A + 88 >> 2], l[t + 20 >> 2] = ue, ue = l[A + 84 >> 2], l[t + 8 >> 2] = l[A + 80 >> 2], l[t + 12 >> 2] = ue, ue = l[A + 76 >> 2], l[t >> 2] = l[A + 72 >> 2], l[t + 4 >> 2] = ue, l[t + 24 >> 2] = r, l[t + 44 >> 2] = l[A - -64 >> 2], r = l[A + 60 >> 2], l[t + 36 >> 2] = l[A + 56 >> 2], l[t + 40 >> 2] = r, r = l[A + 52 >> 2], l[t + 28 >> 2] = l[A + 48 >> 2], l[t + 32 >> 2] = r, r = me(c, u, o, i, H, $, Y, h(R, 84) + 33632 | 0, X, t, s, R, 0, D, z);
								A: if (F) {
									if ((0 | r) <= (0 | y)) {
										if ((0 | r) != (0 | y)) break A;
										if ((0 | de) >= (ZA(t) + e | 0)) break A;
									}
									l[t >> 2] = J, l[t + 20 >> 2] = l[A + 40 >> 2], e = l[A + 36 >> 2], l[t + 12 >> 2] = l[A + 32 >> 2], l[t + 16 >> 2] = e, e = l[A + 28 >> 2], l[t + 4 >> 2] = l[A + 24 >> 2], l[t + 8 >> 2] = e, l[t + 24 >> 2] = I, l[t + 44 >> 2] = l[A + 16 >> 2], e = l[A + 12 >> 2], l[t + 36 >> 2] = l[A + 8 >> 2], l[t + 40 >> 2] = e, e = l[A + 4 >> 2], l[t + 28 >> 2] = l[A >> 2], l[t + 32 >> 2] = e, Ke(ge, re, Ae), Ke(H, G, h(e = s << 2, l[c + 8 >> 2])), Ke(X, N, h(e, l[c + 8 >> 2]));
									break r;
								}
								D = d[33968 + (R << 2) >> 2], m = P(P(P(D * D) * d[Z + 84 >> 2]) + m);
							}
							if (d[Z + 84 >> 2] = m, O = A + 96 | 0, G = 0, r = !!(0 | R) & (z = l[t + 4 >> 2] << 3) >>> 0 >= 1 + (N = (y = (l[t + 20 >> 2] + B(l[t + 28 >> 2]) | 0) - 32 | 0) + (A = U ? 2 : 4) | 0) >>> 0, I = 0, !q && (e = L + (u << 2) | 0, (F = z - r | 0) >>> 0 >= N >>> 0 ? (wr(t, l[e >> 2], A), y = (l[t + 20 >> 2] + B(l[t + 28 >> 2]) | 0) - 32 | 0, I = l[e >> 2]) : (l[e >> 2] = 0, I = 0), (0 | o) != (0 | (A = u + 1 | 0)))) for (N = U ? 4 : 5, z = I; e = L + (A << 2) | 0, F >>> 0 >= y + N >>> 0 ? (wr(t, l[e >> 2] ^ z, N), y = (l[t + 20 >> 2] + B(l[t + 28 >> 2]) | 0) - 32 | 0, I |= z = l[e >> 2]) : l[e >> 2] = z, (0 | o) != (0 | (A = A + 1 | 0)););
							if (r && k[0 | (e = 11840 + (R << 3) + ((U << 2) + I) | 0)] != k[e + 2 | 0] && (wr(t, f, 1), G = f << 1), !q) {
								if (r = U << 2 | G, e = o - (A = u) & 3) for (y = 0, f = 11840 + (R << 3) | 0; l[(N = L + (A << 2) | 0) >> 2] = n[f + (r + l[N >> 2] | 0) | 0], A = A + 1 | 0, (0 | e) != (0 | (y = y + 1 | 0)););
								if (!((-1 ^ u) + o >>> 0 < 3)) for (f = 11840 + (R << 3) | 0; l[(e = L + (A << 2) | 0) >> 2] = n[f + (r + l[e >> 2] | 0) | 0], l[e + 4 >> 2] = n[f + (r + l[e + 4 >> 2] | 0) | 0], l[e + 8 >> 2] = n[f + (r + l[e + 8 >> 2] | 0) | 0], l[e + 12 >> 2] = n[f + (r + l[e + 12 >> 2] | 0) | 0], (0 | o) != (0 | (A = A + 4 | 0)););
							}
							if (((l[t + 20 >> 2] + B(l[t + 28 >> 2]) | 0) - 28 | 0) <= (0 | $)) {
								if (l[Z + 64 >> 2]) A = 2, l[Z + 80 >> 2] = 2, l[Z + 100 >> 2] = 0;
								else {
									r: {
										A: {
											i: {
												if (u) {
													if (!l[Z + 24 >> 2]) break A;
													if (U) break i;
													A = 3;
													break r;
												}
												if (!((0 | (e = l[Z + 24 >> 2])) < 3 | x) & (0 | ee) >= (0 | h(s, 10))) {
													re = l[Z + 80 >> 2], I = 0, Y = 0, ee = 0, F = 0, J = 0;
													f: {
														t: {
															n: {
																if ((0 | M) > 0) {
																	if (ge = l[c + 32 >> 2], !((0 | h(K, a[(e = ge + (M << 1) | 0) >> 1] - a[e - 2 >> 1] | 0)) < 9)) {
																		for (ue = h(K, l[c + 44 >> 2]), pe = (0 | s) <= 1 ? 1 : s, e = g[ge >> 1];;) {
																			for (se = ve + (h(J, ue) << 2) | 0, f = e, r = 0;;) {
																				if (N = f << 16 >> 16, f = a[ge + ((A = r + 1 | 0) << 1) >> 1], (0 | (z = h(K, f - N | 0))) >= 9) {
																					for (de = se + (h(N, K) << 2) | 0, Qe = -2 & z, Ze = 1 & z, m = P(0 | z), G = 0, N = 0, y = 0, I = 0, Ae = 0; ye = G, D = d[(G = I << 2) + de >> 2], D = P(P(D * D) * m), E = d[de + (4 | G) >> 2], E = P(P(E * E) * m), G = (ye + (D < P(.015625)) | 0) + (E < P(.015625)) | 0, N = ((D < P(.0625)) + N | 0) + (E < P(.0625)) | 0, y = ((D < P(.25)) + y | 0) + (E < P(.25)) | 0, I = I + 2 | 0, (0 | Qe) != (0 | (Ae = Ae + 2 | 0)););
																					Ze && (D = d[de + (I << 2) >> 2], G = ((m = P(P(D * D) * m)) < P(.015625)) + G | 0, y = (m < P(.25)) + y | 0, N = (m < P(.0625)) + N | 0), ee = (l[c + 8 >> 2] - 4 | 0) < (0 | r) ? ((y + N << 5 >>> 0) / (z >>> 0) | 0) + ee | 0 : ee, r = l[Fe + (r << 2) >> 2], F = h(r, (((0 | z) <= N << 1) + ((0 | z) <= y << 1) | 0) + ((0 | z) <= G << 1) | 0) + F | 0, Y = r + Y | 0;
																				}
																				if (r = A, (0 | A) == (0 | M)) break;
																			}
																			if ((0 | pe) == (0 | (J = J + 1 | 0))) break;
																		}
																		if (be) {
																			I = l[Z + 96 >> 2] + (ee ? (ee >>> 0) / (h(4 + (M - l[c + 8 >> 2] | 0) | 0, s) >>> 0) | 0 : 0) >> 1, l[Z + 96 >> 2] = I;
																			a: {
																				o: switch (l[Z + 100 >> 2]) {
																					case 2:
																						I = I + 4 | 0;
																						break a;
																					case 0: break o;
																					default: break a;
																				}
																				I = I - 4 | 0;
																			}
																			l[Z + 100 >> 2] = (0 | I) > 22 ? 2 : (0 | I) > 18;
																		}
																		if ((0 | Y) <= 0) break n;
																		if ((0 | F) < 0) break t;
																		e = l[Z + 88 >> 2] + ((F << 8 >>> 0) / (Y >>> 0) | 0) >> 1, l[Z + 88 >> 2] = e, I = 3, (0 | (e = 450 + (h(e, 3) - (re << 7) | 0) | 0)) < 320 || (I = 2, e >>> 0 < 1024 || (I = e >>> 0 < 1536));
																	}
																	A = I;
																	break f;
																}
																mr(9082, 3543, 489), b();
															}
															mr(8928, 3543, 545), b();
														}
														mr(9135, 3543, 546), b();
													}
													break r;
												}
												if (!e) break A;
											}
											A = 2;
											break r;
										}
										A = 0;
									}
									l[Z + 80 >> 2] = A;
								}
								cr(t, A, 40066, 5);
							}
							if (l[Z + 64 >> 2] && (l[W >> 2] = (0 | oe) > 26 ? 8 : (0 | oe) / 3 | 0), O = K = X - (15 + (w << 2) & -16) | 0, oA(c, K, R, s), M = $ << 3, z = 0, f = ZA(t), !q) for (N = 6, r = u;;) {
								if (r = (e = r) + 1 | 0, y = (I = e << 2) + W | 0, A = 0, !(((N << 3) + f | 0) >= (M - z | 0) || l[($ = I + K | 0) >> 2] <= 0 || (e = a[S + (e << 1) >> 1], I = a[S + (r << 1) >> 1], wr(t, (0 | (oe = l[y >> 2])) > 0, N), f = ZA(t), (0 | oe) <= 0))) {
									A = (e = h(I - e | 0, s) << R) << 3;
									r: if ((f + 8 | 0) >= (M - (z = (e = (0 | (e = (0 | e) <= 48 ? 48 : e)) > (0 | A) ? A : e) + z | 0) | 0)) A = e;
									else if (I = 1, A = e, !((0 | e) >= l[$ >> 2])) for (;;) {
										if (wr(t, (0 | (oe = l[y >> 2])) > (0 | I), 1), f = ZA(t), (0 | I) >= (0 | oe)) break r;
										if (A = e + A | 0, (f + 8 | 0) >= (M - (z = e + z | 0) | 0)) break r;
										if (I = I + 1 | 0, !(l[$ >> 2] > (0 | A))) break;
									}
									N = ((0 | N) <= 3 ? 3 : N) - 1 | 0;
								}
								if (l[y >> 2] = A, (0 | r) == (0 | o)) break;
							}
							if (be = h(s, 40) + 20 | 0, oe = (or ? Se : ar) - h(be, (400 >>> R | 0) - 50 | 0) | 0, 2 == (0 | s)) {
								if (R) {
									for (e = l[c + 32 >> 2], N = g[e >> 1], m = P(10000000036274937e-31), y = 0, E = P(10000000036274937e-31);;) {
										if ((0 | (A = N << 16 >> 16 << R)) < (0 | (r = (N = a[e + ((y = y + 1 | 0) << 1) >> 1]) << R))) for (; D = d[ve + (A << 2) >> 2], V = d[ve + (A + ie << 2) >> 2], E = P(E + P(P(p(P(D + V))) + P(p(P(D - V))))), m = P(m + P(P(p(D)) + P(p(V)))), (0 | r) != (0 | (A = A + 1 | 0)););
										if (13 == (0 | y)) break;
									}
									e = a[e + 26 >> 1] << R + 1, l[v + 20 >> 2] = P(P(E * P(.7071070075035095)) * P(e + (R >>> 0 < 2 ? 5 : 13) | 0)) > P(m * P(0 | e));
								}
								m = P((0 | oe) / 1e3 | 0), e = l[Z + 232 >> 2], r = 0;
								r: {
									for (;;) {
										if (m < d[40080 + (r << 2) >> 2]) break r;
										if (21 == (0 | (r = r + 1 | 0))) break;
									}
									r = 21;
								}
								r: {
									if (!((0 | e) < (0 | r) && m < P(d[40080 + (A = e << 2) >> 2] + d[A + 40176 >> 2]))) {
										if ((0 | e) <= (0 | r)) break r;
										if (!(m > P(d[40080 + (A = (e << 2) - 4 | 0) >> 2] - d[A + 40176 >> 2]))) break r;
									}
									r = e;
								}
								e = (0 | r) < (0 | u) ? u : r, l[Z + 232 >> 2] = (0 | e) > (0 | o) ? o : e;
							}
							if (y = 5, (f + 48 | 0) <= (M - z | 0)) {
								if (!l[Z + 64 >> 2] & (0 | u) <= 0) {
									if (V = d[v + 8 >> 2], ee = l[Z + 232 >> 2], E = P(0), f = 0, D = P(4), (0 | oe) < 64e3 || (D = P(5), oe >>> 0 > 79999 || (D = P(P(P(oe - 64e3 >>> 10 | 0) * P(.0625)) + P(4)))), 2 == (0 | s)) {
										for (M = l[c + 32 >> 2], N = g[M >> 1];;) {
											if (e = N << 16 >> 16, m = P(0), !((0 | (S = (N = a[M + ((f = f + 1 | 0) << 1) >> 1]) - e << R)) <= 0)) {
												if (e = ve + ((r = e << R) << 2) | 0, I = ve + (r + ie << 2) | 0, $ = 0, r = 0, S >>> 0 >= 4) for (G = -4 & S, A = 0; _ = P(d[(F = 12 | (y = r << 2)) + e >> 2] * d[I + F >> 2]), le = P(d[(F = 8 | y) + e >> 2] * d[I + F >> 2]), m = P(_ + P(le + P(P(d[(F = 4 | y) + e >> 2] * d[I + F >> 2]) + P(P(d[e + y >> 2] * d[y + I >> 2]) + m)))), r = r + 4 | 0, (0 | G) != (0 | (A = A + 4 | 0)););
												if (A = 3 & S) for (; m = P(P(d[(y = r << 2) + e >> 2] * d[y + I >> 2]) + m), r = r + 1 | 0, (0 | A) != (0 | ($ = $ + 1 | 0)););
											}
											if (E = P(E + m), 8 == (0 | f)) break;
										}
										if (E = _ = (m = P(p(P(E * P(.125))))) > P(1) ? P(1) : m, (0 | ee) >= 9) for (N = g[M + 16 >> 1], f = 8;;) {
											if (e = N << 16 >> 16, (0 | (S = (N = a[M + ((f = f + 1 | 0) << 1) >> 1]) - e << R)) <= 0) m = P(0);
											else {
												if (e = ve + ((r = e << R) << 2) | 0, I = ve + (r + ie << 2) | 0, $ = 0, m = P(0), r = 0, S >>> 0 >= 4) for (G = -4 & S, A = 0; le = P(d[(F = 12 | (y = r << 2)) + e >> 2] * d[I + F >> 2]), Ce = P(d[(F = 8 | y) + e >> 2] * d[I + F >> 2]), m = P(le + P(Ce + P(P(d[(F = 4 | y) + e >> 2] * d[I + F >> 2]) + P(P(d[e + y >> 2] * d[y + I >> 2]) + m)))), r = r + 4 | 0, (0 | G) != (0 | (A = A + 4 | 0)););
												if (A = 3 & S) for (; m = P(P(d[(y = r << 2) + e >> 2] * d[y + I >> 2]) + m), r = r + 1 | 0, (0 | A) != (0 | ($ = $ + 1 | 0)););
											}
											if (E = (m = P(p(m))) > E ? E : m, (0 | f) == (0 | ee)) break;
										}
										Ne = fr(+P(P(1.0010000467300415) - P(_ * _))), m = (m = P(p(E))) > P(1) ? P(1) : m, Ye = fr(+P(P(1.0010000467300415) - P(m * m))), m = P(d[Z + 228 >> 2] + P(.25)), E = P(1.4426950408889634 * Ne), _ = P(E * P(.5)), le = P(1.4426950408889634 * Ye), _ = P((_ > le ? _ : le) * P(-.5)), d[Z + 228 >> 2] = m < _ ? m : _, m = P(E * P(.75)), D = P(D + (m < P(-4) ? P(-4) : m));
									}
									for (N = (0 | s) <= 1 ? 1 : s, y = -2 & (f = o - 1 | 0), M = 1 & f, m = P(0), A = 0, $ = (0 | o) < 2;;) {
										if (!$) {
											if (e = h(l[c + 8 >> 2], A), r = 0, I = 0, 2 != (0 | o)) for (; m = P(P(d[((S = 1 | r) + e << 2) + i >> 2] * P(2 + ((S << 1) - o | 0) | 0)) + P(P(d[(e + r << 2) + i >> 2] * P(2 + ((r << 1) - o | 0) | 0)) + m)), r = r + 2 | 0, (0 | y) != (0 | (I = I + 2 | 0)););
											M && (m = P(P(d[(e + r << 2) + i >> 2] * P(2 + ((r << 1) - o | 0) | 0)) + m));
										}
										if ((0 | N) == (0 | (A = A + 1 | 0))) break;
									}
									E = D, e = (m = P(P(P(m / P(0 | h(f, s))) + P(1)) / P(6))) > P(2), r = m < P(-2), D = P(r ? e ? 2 : -2 : 2), m = P(P(P(E - (r || e ? D : m)) - ae) - P(V + V)), l[ze >> 2] && (E = m, m = P(d[ze + 8 >> 2] + P(.05000000074505806)), e = (m = P(m + m)) > P(2), r = m < P(-2), D = P(r ? e ? 2 : -2 : 2), m = P(E - (r || e ? D : m))), m = P(C(P(m + P(.5)))), y = (0 | (e = (0 | (e = P(p(m)) < P(2147483648) ? ~~m : -2147483648)) >= 10 ? 10 : e)) > 0 ? e : 0;
								} else l[Z + 228 >> 2] = 0, y = 5;
								cr(t, y, 40260, 7), f = ZA(t);
							}
							if ((0 | Ge) > 0) {
								e = l[c + 36 >> 2], r = u ? (0 | (r = (h(s, -72) + Ge | 0) - 32 | 0)) > 0 ? r : 0 : Ge - (be << 3) | 0, $ = e - R | 0, r = (S = l[Z + 52 >> 2]) ? (l[Z + 216 >> 2] >> $) + r | 0 : r, I = (0 | (e = 1275 >>> Le | 0)) > (0 | ke) ? ke : e;
								r: {
									A: {
										i: {
											if (!u) {
												if (M = l[c + 32 >> 2], e = l[Z + 92 >> 2], be = l[c + 8 >> 2], e = a[M + ((A = e || be) << 1) >> 1], i = l[Z + 232 >> 2], ke = l[Z + 236 >> 2], ee = l[Z + 64 >> 2], m = d[Z + 228 >> 2], D = d[v + 8 >> 2], G = l[v + 4 >> 2], 2 == (0 | s) && (e = e + a[M + (((0 | A) < (0 | i) ? A : i) << 1) >> 1] | 0), N = e << R, e = r, (F = l[ze >> 2]) && (e = r, +(E = d[Z + 136 >> 2]) < .4 && (E = P(P(P(.4000000059604645) - E) * P(N << 3)), e = r - (e = P(p(E)) < P(2147483648) ? ~~E : -2147483648) | 0)), E = P(D + P(-.04399999976158142)), 2 == (0 | s) && (A = (a[M + ((A = (0 | A) < (0 | i) ? A : i) << 1) >> 1] << R) - A | 0, ae = P(P(P(P(0 | A) * P(.800000011920929)) / P(0 | N)) * P(0 | e)), m = P((m < P(1) ? P(m + P(-.10000000149011612)) : P(.8999999761581421)) * P(A << 3)), e = e - (A = P(p(m = m > ae ? ae : m)) < P(2147483648) ? ~~m : -2147483648) | 0), m = P(E * P(0 | (A = (G + (-19 << R) | 0) + e | 0))), i = (e = P(p(m)) < P(2147483648) ? ~~m : -2147483648) + A | 0, !F | ee || (m = P(N << 3), E = P(d[Z + 124 >> 2] + P(-.15000000596046448)), E = P(P(m * P(1.2000000476837158)) * (E < P(0) ? P(-.11999999731779099) : P(E + P(-.11999999731779099)))), e = P(p(E)) < P(2147483648) ? ~~E : -2147483648, m = P(m * P(.800000011920929)), A = P(p(m)) < P(2147483648) ? ~~m : -2147483648, i = e + ((De ? A : 0) + i | 0) | 0), (A = !ke | !!(0 | ee)) || (ee = (0 | i) / 4 | 0, m = P(sr * P(N << 3)), i = (0 | (e = (e = P(p(m)) < P(2147483648) ? ~~m : -2147483648) + i | 0)) < (0 | ee) ? ee : e), N = i >> 2, m = P(te * P(h(a[(M + (be << 1) | 0) - 4 >> 1] << R, s) << 3)), i = (0 | (e = (0 | (e = P(p(m)) < P(2147483648) ? ~~m : -2147483648)) < (0 | N) ? N : e)) > (0 | i) ? i : e, !S | !A || (m = P(P(i - r | 0) * P(.6700000166893005)), i = (e = P(p(m)) < P(2147483648) ? ~~m : -2147483648) + r | 0), ke | !(D < P(.20000000298023224))) break A;
												if (m = P(P(P((0 | (e = (0 | (e = 96e3 - oe | 0)) >= 32e3 ? 32e3 : e)) < 0 ? 0 : P(0 | e) * P(3099999958067201e-21)) * T) * P(0 | i)), !(P(p(m)) < P(2147483648))) break i;
												i = ~~m + i | 0;
												break A;
											}
											r = (((0 | (e = l[Z + 188 >> 2])) < 100 ? 96 >>> Le | 0 : 0) + r | 0) - ((0 | e) > 100 ? 144 >>> Le | 0 : 0) | 0, m = d[v + 8 >> 2], D = P(P(m + P(-.25)) * P(400)), e = (e = P(p(D)) < P(2147483648) ? ~~D : -2147483648) + r | 0, i = m > P(.699999988079071) && (0 | e) <= 400 ? 400 : e, e = (0 | (e = 2 + (63 + (f + z | 0) >> 6) | 0)) > (0 | (r = 359 + (z + rr | 0) >> 6)) ? e : r;
											break r;
										}
										i = i - -2147483648 | 0;
									}
									i = (0 | (e = r << 1)) < (0 | i) ? e : i, e = 2 + (63 + (f + z | 0) >> 6) | 0;
								}
								e = (0 | (e = (0 | e) > (0 | (r = 32 + (A = i + f | 0) >> 6)) ? e : r)) > (0 | I) ? I : e, T = P(.0010000000474974513), (0 | (r = l[Z + 220 >> 2])) <= 969 && (l[Z + 220 >> 2] = r + 1, T = P(P(1) / P(r + 21 | 0))), r = We ? e : 2, S && (e = l[Z + 208 >> 2] + ((We ? e << 6 : 128) - Ge | 0) | 0, l[Z + 208 >> 2] = e, i = l[Z + 212 >> 2], m = P(T * P(((We ? A - Ge | 0 : 0) << $) - (i + l[Z + 216 >> 2] | 0) | 0)), A = (A = P(p(m)) < P(2147483648) ? ~~m : -2147483648) + i | 0, l[Z + 212 >> 2] = A, l[Z + 216 >> 2] = 0 - A, (0 | e) >= 0 || (l[Z + 208 >> 2] = 0, r = (We ? 0 - e >>> 6 | 0 : 0) + r | 0)), GA(t, ke = (0 | r) > (0 | I) ? I : r);
							}
							if (O = e = K - (r = 15 + (w << 2) & -16) | 0, O = A = I = e - r | 0, O = N = A - r | 0, z = 0, A = Z + 232 | 0, i = v + 20 | 0, f = (S = ke << 6) + (-1 ^ ZA(t)) | 0, M = 0, U && (M = 0, R >>> 0 < 2 || (M = (z = (0 | f) >= (16 + (R << 3) | 0)) ? 8 : 0)), f = f - M | 0, $ = v + 16 | 0, ee = l[Z + 92 >> 2], l[ze >> 2] ? (be = l[Z + 152 >> 2], r = 13, (0 | oe) < (0 | h(s, 32e3)) || (r = 16, (0 | oe) < (0 | h(s, 48e3)) || (r = 18, (0 | oe) < (0 | h(s, 6e4)) || (r = (0 | oe) < (0 | h(s, 8e4)) ? 19 : 20))), r = (0 | r) < (0 | be) ? be : r) : r = o - 1 | 0, r = ce(c, u, o, W, K, y, A, i, f, $, I, e, N, s, R, t, 1, ee, l[Z + 64 >> 2] ? 1 : r), (A = l[Z + 92 >> 2]) ? (i = A + 1 | 0, A = (0 | (A = (0 | r) < (0 | (A = A - 1 | 0)) ? A : r)) > (0 | i) ? i : A) : A = r, l[Z + 92 >> 2] = A, (0 | o) > (0 | (A = u))) for (oe = (0 | s) <= 1 ? 1 : s;;) {
								if ((0 | (f = l[(W = e + (A << 2) | 0) >> 2])) > 0) for (ee = (y = 65536 << f >> 16) - 1 | 0, m = P(0 | y), $ = l[c + 8 >> 2], i = 0; D = P(C(P(P(d[X + (h(i, $) + A << 2) >> 2] + P(.5)) * m))), qr(t, K = (0 | (K = (0 | y) > (0 | (K = P(p(D)) < P(2147483648) ? ~~D : -2147483648)) ? K : ee)) > 0 ? K : 0, f), $ = l[c + 8 >> 2], G = f = (be = h($, i) + A << 2) + H | 0, E = d[f >> 2], f = l[W >> 2], D = P(P(P(P(P(0 | K) + P(.5)) * P(1 << 14 - f)) * P(6103515625e-14)) + P(-.5)), d[G >> 2] = E + D, d[(K = X + be | 0) >> 2] = d[K >> 2] - D, (0 | oe) != (0 | (i = i + 1 | 0)););
								if ((0 | o) == (0 | (A = A + 1 | 0))) break;
							}
							i = 0, O = A = N - (Be + 15 & -16) | 0, fe(1, c, u, o, ve, 2 == (0 | s) ? ve + (ie << 2) | 0 : 0, A, j, I, x, l[Z + 80 >> 2], l[v + 20 >> 2], l[Z + 232 >> 2], L, S - M | 0, l[v + 16 >> 2], t, R, r, Z + 76 | 0, l[Z + 24 >> 2], l[Z + 72 >> 2], l[Z + 68 >> 2]), 1 & z && qr(t, l[Z + 116 >> 2] < 2, 1), A = e, z = (0 | s) <= 1 ? 1 : s;
							r: if (!((I = (0 | o) <= (0 | (e = u))) | (0 | s) > (0 | (f = 32 + ((ke << 3) - (l[t + 20 >> 2] + B(l[t + 28 >> 2]) | 0) | 0) | 0)))) for (r = e;;) {
								if (!(l[(y = (K = r << 2) + A | 0) >> 2] > 7 | l[N + K >> 2])) {
									for (K = l[c + 8 >> 2], R = 0; qr(t, !(x = d[X + (h(R, K) + r << 2) >> 2] < P(0)), 1), K = l[c + 8 >> 2], $ = (M = h(K, R) + r << 2) + H | 0, m = P(P(P(x ? -.5 : .5) * P(1 << 13 - l[y >> 2])) * P(6103515625e-14)), d[$ >> 2] = d[$ >> 2] + m, d[(x = M + X | 0) >> 2] = d[x >> 2] - m, (0 | z) != (0 | (R = R + 1 | 0)););
									f = f - z | 0;
								}
								if ((0 | o) <= (0 | (r = r + 1 | 0))) break r;
								if (!((0 | f) >= (0 | s))) break;
							}
							r: if (!((0 | f) < (0 | s) | I)) for (;;) {
								if (!(l[(I = (r = e << 2) + A | 0) >> 2] > 7 | 1 != l[r + N >> 2])) {
									for (r = l[c + 8 >> 2], R = 0; qr(t, !(K = d[X + (h(r, R) + e << 2) >> 2] < P(0)), 1), r = l[c + 8 >> 2], x = (y = h(R, r) + e << 2) + H | 0, m = P(P(P(K ? -.5 : .5) * P(1 << 13 - l[I >> 2])) * P(6103515625e-14)), d[x >> 2] = d[x >> 2] + m, d[(K = y + X | 0) >> 2] = d[K >> 2] - m, (0 | z) != (0 | (R = R + 1 | 0)););
									f = f - z | 0;
								}
								if ((0 | o) <= (0 | (e = e + 1 | 0))) break r;
								if (!((0 | f) >= (0 | s))) break;
							}
							for (r = hr(Re, 0, N = Ee << 2), I = o - u & 1, K = (0 | (e = u + 1 | 0)) == (0 | o);;) {
								if (!q && (f = h(i, w), A = u, I && (m = (m = d[(A = f + u << 2) + X >> 2]) > P(.5) ? P(.5) : m, d[r + A >> 2] = m < P(-.5) ? P(-.5) : m, A = e), !K)) for (; m = (m = d[(z = A + f << 2) + X >> 2]) > P(.5) ? P(.5) : m, d[r + z >> 2] = m < P(-.5) ? P(-.5) : m, m = (m = d[(z = z + 4 | 0) + X >> 2]) > P(.5) ? P(.5) : m, d[r + z >> 2] = m < P(-.5) ? P(-.5) : m, (0 | o) != (0 | (A = A + 2 | 0)););
								if ((0 | je) == (0 | (i = i + 1 | 0))) break;
							}
							if (!((0 | Be) <= 0 | We)) {
								if (y = 0, r = 0, Be - 1 >>> 0 >= 7) for (A = -8 & Be, f = 0; l[(e = r << 2) + H >> 2] = -1042284544, l[H + (4 | e) >> 2] = -1042284544, l[H + (8 | e) >> 2] = -1042284544, l[H + (12 | e) >> 2] = -1042284544, l[H + (16 | e) >> 2] = -1042284544, l[H + (20 | e) >> 2] = -1042284544, l[H + (24 | e) >> 2] = -1042284544, l[H + (28 | e) >> 2] = -1042284544, r = r + 8 | 0, (0 | A) != (0 | (f = f + 8 | 0)););
								if (e = 7 & Be) for (; l[H + (r << 2) >> 2] = -1042284544, r = r + 1 | 0, (0 | e) != (0 | (y = y + 1 | 0)););
							}
							e = l[v + 28 >> 2], l[Z + 112 >> 2] = Je, d[Z + 108 >> 2] = Ve, l[Z + 104 >> 2] = e, ne && Ke((e = w << 2) + H | 0, H, e);
							r: if (U) {
								if ((0 | Ee) <= 0) break r;
								if (A = 0, 1 != (0 | Ee)) for (r = -2 & Ee, y = 0; m = d[(i = (e = A << 2) + he | 0) >> 2], D = d[e + H >> 2], d[i >> 2] = m < D ? m : D, m = d[(i = (e |= 4) + he | 0) >> 2], D = d[e + H >> 2], d[i >> 2] = m < D ? m : D, A = A + 2 | 0, (0 | r) != (0 | (y = y + 2 | 0)););
								if (!(1 & Ee)) break r;
								m = d[(r = (e = A << 2) + he | 0) >> 2], D = d[e + H >> 2], d[r >> 2] = m < D ? m : D;
							} else Ke(Ie, he, N), Ke(he, H, N);
							for (N = -2 & u, z = 1 & u, I = w - o & 1, K = (0 | (e = o + 1 | 0)) == (0 | w), j = 0;;) {
								if (!((0 | u) <= 0)) {
									if (r = h(j, w), A = 0, f = 0, 1 != (0 | u)) for (; l[(i = r + A << 2) + H >> 2] = 0, l[i + Ie >> 2] = -1042284544, l[i + he >> 2] = -1042284544, l[(i = r + (1 | A) << 2) + H >> 2] = 0, l[i + Ie >> 2] = -1042284544, l[i + he >> 2] = -1042284544, A = A + 2 | 0, (0 | N) != (0 | (f = f + 2 | 0)););
									z && (l[(r = r + A << 2) + H >> 2] = 0, l[r + Ie >> 2] = -1042284544, l[r + he >> 2] = -1042284544);
								}
								if (!((0 | o) >= (0 | w) || (i = h(j, w), r = o, I && (l[(r = i + o << 2) + H >> 2] = 0, l[r + Ie >> 2] = -1042284544, l[r + he >> 2] = -1042284544, r = e), K))) for (; l[(A = r + i << 2) + H >> 2] = 0, l[A + Ie >> 2] = -1042284544, l[A + he >> 2] = -1042284544, l[(A = A + 4 | 0) + H >> 2] = 0, l[A + Ie >> 2] = -1042284544, l[A + he >> 2] = -1042284544, (0 | w) != (0 | (r = r + 2 | 0)););
								if ((0 | Ar) == (0 | (j = j + 1 | 0))) break;
							}
							l[Z + 116 >> 2] = !U & (-1 ^ Me) ? 0 : l[Z + 116 >> 2] + 1 | 0, l[Z + 76 >> 2] = l[t + 28 >> 2], He(t), y = l[t + 44 >> 2] ? -3 : ke;
						}
						return O = v + 80 | 0, y;
					}
					function q(e, r, A, i, f, t) {
						var o, s = 0, c = 0, u = 0, v = 0, w = 0, C = 0, m = P(0), Q = 0, D = 0, y = 0, I = 0, E = 0, z = 0, Z = 0, G = 0, N = 0, W = 0, M = 0, T = 0, F = 0, H = 0, j = 0, L = 0, R = 0, V = 0, X = 0, Y = 0, x = 0, S = 0, J = 0, K = 0, q = 0, _ = 0, $ = 0, ee = 0, re = 0, Ae = 0, ie = 0, fe = 0, te = 0, ne = 0, ae = 0, oe = 0, se = 0, ce = 0, ue = 0, be = 0, le = 0, ke = 0, ge = 0, ve = 0, de = 0, we = 0, he = 0, Pe = 0, pe = 0, Be = 0, Ce = 0, me = 0, Qe = 0, De = 0, ye = 0, Ie = 0, Ee = 0, ze = 0, Ze = 0, Ge = 0, Ne = 0, We = 0, Me = 0, Te = 0, Fe = 0, He = 0, je = 0, Le = 0, Re = 0, Ve = 0, Xe = 0, Ye = 0, xe = 0, Oe = 0, Ue = 0, Se = 0, Je = 0, qe = 0, _e = 0, $e = 0, er = 0, rr = 0, Ar = 0, ir = 0, fr = 0, tr = 0, nr = 0, ar = 0, or = 0, sr = 0, cr = 0;
						O = o = O - 1008 | 0;
						e: {
							if (!((0 | (C = l[e + 4580 >> 2])) <= 0)) {
								for (z = -2 & (u = l[e + 4636 >> 2]), Q = 1 & u;;) {
									if (!((0 | u) <= 0)) {
										if (s = h(w, 24), c = 0, D = 0, 1 != (0 | u)) for (; v = (j = o + 48 | 0) + ((y = c + s | 0) << 1) | 0, m = NA(P(d[(I = r + 244 | 0) + (y << 2) >> 2] * P(8192))), y = P(p(m)) < P(2147483648) ? ~~m : -2147483648, a[v >> 1] = y, v = ((y = s + (1 | c) | 0) << 1) + j | 0, m = NA(P(d[I + (y << 2) >> 2] * P(8192))), y = P(p(m)) < P(2147483648) ? ~~m : -2147483648, a[v >> 1] = y, c = c + 2 | 0, (0 | z) != (0 | (D = D + 2 | 0)););
										Q && (s = (o + 48 | 0) + ((D = c + s | 0) << 1) | 0, m = NA(P(d[244 + ((D << 2) + r | 0) >> 2] * P(8192))), c = P(p(m)) < P(2147483648) ? ~~m : -2147483648, a[s >> 1] = c);
									}
									if ((0 | C) == (0 | (w = w + 1 | 0))) break;
								}
								if (D = 0, !((0 | C) <= 0)) {
									for (; m = NA(P(d[644 + (w = (c = D << 2) + r | 0) >> 2] * P(16384))), u = P(p(m)) < P(2147483648) ? ~~m : -2147483648, y = c + (o + 32 | 0) | 0, m = NA(P(d[w + 628 >> 2] * P(16384))), s = P(p(m)) < P(2147483648) ? ~~m : -2147483648, l[y >> 2] = 65535 & s | u << 16, s = c + (o + 16 | 0) | 0, m = NA(P(d[w + 660 >> 2] * P(16384))), u = P(p(m)) < P(2147483648) ? ~~m : -2147483648, l[s >> 2] = u, c = c + o | 0, m = NA(P(d[w + 676 >> 2] * P(16384))), u = P(p(m)) < P(2147483648) ? ~~m : -2147483648, l[c >> 2] = u, (0 | C) != (0 | (D = D + 1 | 0)););
									if (m = NA(P(d[r + 692 >> 2] * P(1024))), u = P(p(m)) < P(2147483648) ? ~~m : -2147483648, (0 | C) <= 0) break e;
									if (z = 3 & (w = (0 | (D = h(C, 5))) <= 1 ? 1 : D), D = 0, c = 0, w - 1 >>> 0 >= 3) for (j = 2147483644 & w, s = r + 144 | 0, w = 0; Q = (y = o + 240 | 0) + (c << 1) | 0, m = NA(P(d[s + (c << 2) >> 2] * P(16384))), v = P(p(m)) < P(2147483648) ? ~~m : -2147483648, a[Q >> 1] = v, I = y + ((Q = 1 | c) << 1) | 0, m = NA(P(d[s + (Q << 2) >> 2] * P(16384))), v = P(p(m)) < P(2147483648) ? ~~m : -2147483648, a[I >> 1] = v, I = y + ((Q = 2 | c) << 1) | 0, m = NA(P(d[s + (Q << 2) >> 2] * P(16384))), v = P(p(m)) < P(2147483648) ? ~~m : -2147483648, a[I >> 1] = v, v = (v = y) + ((y = 3 | c) << 1) | 0, m = NA(P(d[s + (y << 2) >> 2] * P(16384))), y = P(p(m)) < P(2147483648) ? ~~m : -2147483648, a[v >> 1] = y, c = c + 4 | 0, (0 | j) != (0 | (w = w + 4 | 0)););
									if (!z) break e;
									for (; w = (o + 240 | 0) + (c << 1) | 0, m = NA(P(d[144 + ((c << 2) + r | 0) >> 2] * P(16384))), s = P(p(m)) < P(2147483648) ? ~~m : -2147483648, a[w >> 1] = s, c = c + 1 | 0, (0 | z) != (0 | (D = D + 1 | 0)););
									break e;
								}
							}
							m = NA(P(d[r + 692 >> 2] * P(1024))), u = P(p(m)) < P(2147483648) ? ~~m : -2147483648;
						}
						if (!((0 | (s = l[e + 4640 >> 2])) <= 0)) {
							if (D = 0, c = 0, s >>> 0 >= 4) for (j = -4 & s, y = r + 16 | 0, w = 0; Q = (z = o + 288 | 0) + (c << 1) | 0, m = NA(P(d[y + (c << 2) >> 2] * P(4096))), v = P(p(m)) < P(2147483648) ? ~~m : -2147483648, a[Q >> 1] = v, I = z + ((Q = 1 | c) << 1) | 0, m = NA(P(d[y + (Q << 2) >> 2] * P(4096))), v = P(p(m)) < P(2147483648) ? ~~m : -2147483648, a[I >> 1] = v, I = z + ((Q = 2 | c) << 1) | 0, m = NA(P(d[y + (Q << 2) >> 2] * P(4096))), v = P(p(m)) < P(2147483648) ? ~~m : -2147483648, a[I >> 1] = v, v = (v = z) + ((z = 3 | c) << 1) | 0, m = NA(P(d[y + (z << 2) >> 2] * P(4096))), z = P(p(m)) < P(2147483648) ? ~~m : -2147483648, a[v >> 1] = z, c = c + 4 | 0, (0 | j) != (0 | (w = w + 4 | 0)););
							if (y = 3 & s) for (; z = (o + 288 | 0) + (c << 1) | 0, m = NA(P(d[16 + ((c << 2) + r | 0) >> 2] * P(4096))), w = P(p(m)) < P(2147483648) ? ~~m : -2147483648, a[z >> 1] = w, c = c + 1 | 0, (0 | y) != (0 | (D = D + 1 | 0)););
							if (!((0 | s) <= 0)) {
								if (w = 0, c = 0, s >>> 0 >= 4) for (j = -4 & s, D = r + 80 | 0, y = o + 320 | 0, z = 0; Q = y + (c << 1) | 0, m = NA(P(d[D + (c << 2) >> 2] * P(4096))), v = P(p(m)) < P(2147483648) ? ~~m : -2147483648, a[Q >> 1] = v, I = y + ((Q = 1 | c) << 1) | 0, m = NA(P(d[D + (Q << 2) >> 2] * P(4096))), v = P(p(m)) < P(2147483648) ? ~~m : -2147483648, a[I >> 1] = v, I = y + ((Q = 2 | c) << 1) | 0, m = NA(P(d[D + (Q << 2) >> 2] * P(4096))), v = P(p(m)) < P(2147483648) ? ~~m : -2147483648, a[I >> 1] = v, I = y + ((Q = 3 | c) << 1) | 0, m = NA(P(d[D + (Q << 2) >> 2] * P(4096))), v = P(p(m)) < P(2147483648) ? ~~m : -2147483648, a[I >> 1] = v, c = c + 4 | 0, (0 | j) != (0 | (z = z + 4 | 0)););
								if (s &= 3) for (; y = (c << 1) + o | 0, m = NA(P(d[80 + ((c << 2) + r | 0) >> 2] * P(4096))), D = P(p(m)) < P(2147483648) ? ~~m : -2147483648, a[y + 320 >> 1] = D, c = c + 1 | 0, (0 | s) != (0 | (w = w + 1 | 0)););
							}
						}
						if (!((0 | C) <= 0)) {
							if (D = 0, c = 0, C >>> 0 >= 4) for (Q = -4 & C, w = 0; v = (s = c << 2) + (y = o + 352 | 0) | 0, m = NA(P(d[r + s >> 2] * P(65536))), z = P(p(m)) < P(2147483648) ? ~~m : -2147483648, l[v >> 2] = z, v = (z = 4 | s) + y | 0, m = NA(P(d[r + z >> 2] * P(65536))), z = P(p(m)) < P(2147483648) ? ~~m : -2147483648, l[v >> 2] = z, v = (z = 8 | s) + y | 0, m = NA(P(d[r + z >> 2] * P(65536))), z = P(p(m)) < P(2147483648) ? ~~m : -2147483648, l[v >> 2] = z, y = (s |= 12) + y | 0, m = NA(P(d[r + s >> 2] * P(65536))), s = P(p(m)) < P(2147483648) ? ~~m : -2147483648, l[y >> 2] = s, c = c + 4 | 0, (0 | Q) != (0 | (w = w + 4 | 0)););
							if (w = 3 & C) for (; y = (C = c << 2) + (o + 352 | 0) | 0, m = NA(P(d[r + C >> 2] * P(65536))), s = P(p(m)) < P(2147483648) ? ~~m : -2147483648, l[y >> 2] = s, c = c + 1 | 0, (0 | w) != (0 | (D = D + 1 | 0)););
						}
						if (w = 0, w = 2 == k[A + 29 | 0] ? a[16456 + (n[A + 33 | 0] << 1) >> 1] : w, !((0 | (C = l[e + 4584 >> 2])) <= 0)) {
							if (z = 0, c = 0, C >>> 0 >= 4) for (Q = -4 & C, D = 0; v = (s = o + 368 | 0) + (c << 1) | 0, m = NA(d[(c << 2) + t >> 2]), y = P(p(m)) < P(2147483648) ? ~~m : -2147483648, a[v >> 1] = y, v = s + ((y = 1 | c) << 1) | 0, m = NA(d[(y << 2) + t >> 2]), y = P(p(m)) < P(2147483648) ? ~~m : -2147483648, a[v >> 1] = y, v = s + ((y = 2 | c) << 1) | 0, m = NA(d[(y << 2) + t >> 2]), y = P(p(m)) < P(2147483648) ? ~~m : -2147483648, a[v >> 1] = y, y = (y = s) + ((s = 3 | c) << 1) | 0, m = NA(d[(s << 2) + t >> 2]), s = P(p(m)) < P(2147483648) ? ~~m : -2147483648, a[y >> 1] = s, c = c + 4 | 0, (0 | Q) != (0 | (D = D + 4 | 0)););
							if (C &= 3) for (; D = (o + 368 | 0) + (c << 1) | 0, m = NA(d[(c << 2) + t >> 2]), s = P(p(m)) < P(2147483648) ? ~~m : -2147483648, a[D >> 1] = s, c = c + 1 | 0, (0 | C) != (0 | (z = z + 1 | 0)););
						}
						if (l[e + 4628 >> 2] <= 1 & l[e + 4672 >> 2] <= 0) {
							N = o + 368 | 0, z = f, ke = o + 288 | 0, ve = o + 240 | 0, he = o + 48 | 0, Ce = o + 16 | 0, me = o + 32 | 0, Qe = o + 352 | 0, Ae = r + 228 | 0, de = r = O, l[(C = i) + 4340 >> 2] = n[A + 34 | 0], L = l[C + 4328 >> 2], i = k[A + 31 | 0], Q = A, D = n[A + 29 | 0], A = n[A + 30 | 0], f = l[e + 4584 >> 2], t = l[e + 4592 >> 2], O = c = W = de - (15 + ((r = f + t | 0) << 2) & -16) | 0, O = r = x = c - (15 + (r << 1) & -16) | 0, y = e, v = l[e + 4588 >> 2], O = F = r - (15 + (v << 2) & -16) | 0, l[C + 4332 >> 2] = t, l[C + 4336 >> 2] = t;
							e: {
								r: {
									A: {
										i: {
											if ((0 | (e = l[e + 4580 >> 2])) > 0) {
												for (De = (we = 4 == (0 | i)) ? 3 : 1, ye = (r = a[(16448 + (D << 1 & -4) | 0) + (A << 1) >> 1]) - 80 | 0, j = r - 944 | 0, ie = C + 4224 | 0, R = C + 3900 | 0, i = h(T = u << 16 >> 16, r), Ie = 512 - (e = u >>> 1 | 0) | 0, ne = e - 512 | 0, te = C + (t << 1) | 0, c = h(T, (D = r + 944 | 0) << 16 >> 16), I = h(T, 61865984 - (r << 16) >> 16), ce = w << 16 >> 16, Ee = (0 | u) < 2049, E = C + 3840 | 0;;) {
													if (S = l[(t = H << 2) + o >> 2], l[C + 4348 >> 2] = 0, Z = 1, G = ke + ((we | H >>> 1) << 5) | 0, 2 == (0 | (w = k[Q + 29 | 0])) && (w = 2, L = l[Ae + (H << 2) >> 2], !(H & De))) {
														if ((0 | (e = (A = l[y + 4592 >> 2]) - ((f = l[y + 4640 >> 2]) + L | 0) | 0)) <= 2) break i;
														Br(x + ((e = e - 2 | 0) << 1) | 0, C + (e + h(v, H) << 1) | 0, G, A - e | 0, f), l[C + 4348 >> 2] = 1, l[C + 4332 >> 2] = l[y + 4592 >> 2], w = k[Q + 29 | 0], Z = 0;
													}
													if (f = l[(_ = t + Qe | 0) >> 2], A = B(s = (0 | f) <= 1 ? 1 : f), v = 0 - (h(e = (u = 536870911 / (0 | (M = (v = s << A - 1) >> 16)) | 0) << 16 >> 16, M) + (h(e, 65535 & v) >> 16) << 3) | 0, e = ((h(v, 1 + (u >> 15) >> 1) + (u << 16) | 0) + h(e, v >> 16) | 0) + (h(e, 65528 & v) >> 16) | 0, u = l[t + Ae >> 2], s >>> 0 <= 131071 ? (v = -2147483648 >> (A = A - 15 | 0), s = ((0 | e) > (0 | (s = 2147483647 >>> A | 0)) ? s : (0 | e) > (0 | v) ? e : v) << A) : s = e >> 15 - A, !((0 | (M = l[y + 4588 >> 2])) <= 0)) {
														if (e = (A = 1 + (s >> 4) | 0) << 15 >> 16, Y = 1 + (A >> 16) >> 1, v = 0, 1 != (0 | M)) for (q = -2 & M, A = 0; K = (X = g[(v << 1) + N >> 1]) << 16 >> 16, l[F + (v << 2) >> 2] = (h(e, K >> 16) + h(Y, K) | 0) + (h(e, X) >> 16), X = ($ = g[((K = 1 | v) << 1) + N >> 1]) << 16 >> 16, l[F + (K << 2) >> 2] = (h(e, X >> 16) + h(Y, X) | 0) + (h(e, $) >> 16), v = v + 2 | 0, (0 | q) != (0 | (A = A + 2 | 0)););
														1 & M && ($ = F + (v << 2) | 0, v = (A = g[(v << 1) + N >> 1]) << 16 >> 16, l[$ >> 2] = (h(e, v >> 16) + h(v, Y) | 0) + (h(e, A) >> 16));
													}
													if (!(Z || (s = H ? s : h(ce, s >> 16) + (h(ce, 65535 & s) >> 16) << 2, (0 | (v = (Y = (Z = l[C + 4332 >> 2]) - u | 0) - 2 | 0)) >= (0 | Z) || (e = 65535 & s, A = s >> 16, 1 & u && (s = a[x + (v << 1) >> 1], l[W + (v << 2) >> 2] = (h(s, e) >> 16) + h(A, s), v = Y - 1 | 0), -1 == (0 | u))))) for (; s = a[x + (v << 1) >> 1], l[W + (v << 2) >> 2] = (h(s, e) >> 16) + h(A, s), s = a[x + ((Y = v + 1 | 0) << 1) >> 1], l[W + (Y << 2) >> 2] = h(A, s) + (h(e, s) >> 16), (0 | Z) != (0 | (v = v + 2 | 0)););
													if ((0 | (e = l[C + 4344 >> 2])) != (0 | f)) {
														if (A = e, v = A <<= (s = B((A ^ (e >>= 31)) - e | 0)) - 1, Z = B(((e = f >> 31) ^ f) - e | 0), f = dA(A = (h(e = 536870911 / ((f <<= Z - 1) >> 16) << 16 >> 16, 65535 & A) >> 16) + h(e, A >> 16) | 0, A >> 31, f, f >> 31), e = (A + h(e, (f = v - (-8 & ((536870911 & U) << 3 | f >>> 29)) | 0) >> 16) | 0) + (h(e, 65535 & f) >> 16) | 0, (0 | (A = s - Z | 0)) <= -14 ? (s = -2147483648 >> (A = -13 - A | 0), A = ((0 | e) > (0 | (f = 2147483647 >>> A | 0)) ? f : (0 | e) > (0 | s) ? e : s) << A) : A = A + 29 >>> 0 < 48 ? e >> A + 13 : 0, (0 | (e = l[y + 4592 >> 2])) > 0) for (f = 65535 & A, s = A >> 16, v = l[C + 4336 >> 2] - e | 0; e = (M = l[(Z = 1280 + (C + (v << 2) | 0) | 0) >> 2]) << 16 >> 16, l[Z >> 2] = (h(e, s) + (h(e, f) >> 16) | 0) + h(A, 1 + (M >> 15) >> 1), (0 | (v = v + 1 | 0)) < l[C + 4336 >> 2];);
														if (!(l[C + 4348 >> 2] | 2 != (0 | w) || (0 | (v = ((e = l[C + 4332 >> 2]) - u | 0) - 2 | 0)) >= (0 | e))) for (u = 65535 & A, s = A >> 16; f = (M = l[(Z = W + (v << 2) | 0) >> 2]) << 16 >> 16, l[Z >> 2] = (h(f, s) + (h(f, u) >> 16) | 0) + h(A, 1 + (M >> 15) >> 1), (0 | e) != (0 | (v = v + 1 | 0)););
														for (e = l[C + 4320 >> 2], v = h(u = e << 16 >> 16, f = 65535 & A) >> 16, s = u, u = A >> 16, l[C + 4320 >> 2] = (v + h(s, u) | 0) + h(A, 1 + (e >> 15) >> 1), s = (e = l[C + 4324 >> 2]) << 16 >> 16, l[C + 4324 >> 2] = ((h(s, f) >> 16) + h(s, u) | 0) + h(A, 1 + (e >> 15) >> 1), v = 0, e = 0; s = (M = l[(Z = 3840 + (C + (e << 2) | 0) | 0) >> 2]) << 16 >> 16, l[Z >> 2] = (h(s, u) + (h(f, s) >> 16) | 0) + h(A, 1 + (M >> 15) >> 1), 16 != (0 | (e = e + 1 | 0)););
														for (; e = (Z = l[(s = 4224 + (C + (v << 2) | 0) | 0) >> 2]) << 16 >> 16, l[s >> 2] = (h(e, u) + (h(e, f) >> 16) | 0) + h(A, 1 + (Z >> 15) >> 1), 24 != (0 | (v = v + 1 | 0)););
														l[C + 4344 >> 2] = l[_ >> 2], M = l[y + 4588 >> 2];
													}
													if ((0 | M) > 0) for (X = ve + h(H, 10) | 0, s = 0, re = (ee = 2 != (0 | w)) | (0 | L) > 0, $ = ((e = S >> 2) | S << 15) >> 16, fe = (q = l[y + 4636 >> 2]) >> 1, ze = 1 & q, Ze = (Pe = l[y + 4640 >> 2]) >> 1, oe = (A = l[_ >> 2]) << 10 >> 16, Ge = (_ = he + h(H, 48) | 0) + ((f = q - 1 | 0) << 1) | 0, Ne = ie + (f << 2) | 0, We = 1 + (A >> 21) >> 1, le = (A = l[t + me >> 2]) >> 16, S = 1284 + (C + (l[C + 4336 >> 2] - L << 2) | 0) | 0, Z = 8 + (W + (l[C + 4332 >> 2] - L << 2) | 0) | 0, se = a[t + Ce >> 1], V = A << 16 >> 16, v = l[C + 4340 >> 2], J = e << 16 >> 16, w = R;;) {
														if (l[C + 4340 >> 2] = h(v, 196314165) + 907633515, A = a[G >> 1], e = l[w >> 2], f = (Ze + h(A, e >> 16) | 0) + (h(A, 65535 & e) >> 16) | 0, A = a[G + 2 >> 1], e = l[w - 4 >> 2], f = (f + h(A, e >> 16) | 0) + (h(A, 65535 & e) >> 16) | 0, A = a[G + 4 >> 1], e = l[w - 8 >> 2], f = (f + h(A, e >> 16) | 0) + (h(A, 65535 & e) >> 16) | 0, A = a[G + 6 >> 1], e = l[w - 12 >> 2], f = (f + h(A, e >> 16) | 0) + (h(A, 65535 & e) >> 16) | 0, A = a[G + 8 >> 1], e = l[w - 16 >> 2], f = (f + h(A, e >> 16) | 0) + (h(A, 65535 & e) >> 16) | 0, A = a[G + 10 >> 1], e = l[w - 20 >> 2], f = (f + h(A, e >> 16) | 0) + (h(A, 65535 & e) >> 16) | 0, A = a[G + 12 >> 1], e = l[w - 24 >> 2], f = (f + h(A, e >> 16) | 0) + (h(A, 65535 & e) >> 16) | 0, A = a[G + 14 >> 1], e = l[w - 28 >> 2], f = (f + h(A, e >> 16) | 0) + (h(A, 65535 & e) >> 16) | 0, A = a[G + 16 >> 1], e = l[w - 32 >> 2], f = (f + h(A, e >> 16) | 0) + (h(A, 65535 & e) >> 16) | 0, A = a[G + 18 >> 1], e = l[w - 36 >> 2], Y = (f + h(A, e >> 16) | 0) + (h(A, 65535 & e) >> 16) | 0, 16 == (0 | Pe) && (A = a[G + 20 >> 1], e = l[w - 40 >> 2], f = (h(A, e >> 16) + Y | 0) + (h(A, 65535 & e) >> 16) | 0, A = a[G + 22 >> 1], e = l[w - 44 >> 2], f = (f + h(A, e >> 16) | 0) + (h(A, 65535 & e) >> 16) | 0, A = a[G + 24 >> 1], e = l[w - 48 >> 2], f = (f + h(A, e >> 16) | 0) + (h(A, 65535 & e) >> 16) | 0, A = a[G + 26 >> 1], e = l[w - 52 >> 2], f = (f + h(A, e >> 16) | 0) + (h(A, 65535 & e) >> 16) | 0, A = a[G + 28 >> 1], e = l[w - 56 >> 2], f = (f + h(A, e >> 16) | 0) + (h(A, 65535 & e) >> 16) | 0, A = a[G + 30 >> 1], e = l[w - 60 >> 2], Y = (f + h(A, e >> 16) | 0) + (h(A, 65535 & e) >> 16) | 0), K = 0, ee || (A = a[X >> 1], e = l[Z >> 2], f = h(A, e >> 16) + (h(A, 65535 & e) >> 16) | 0, A = a[X + 2 >> 1], e = l[Z - 4 >> 2], f = (f + h(A, e >> 16) | 0) + (h(A, 65535 & e) >> 16) | 0, A = a[X + 4 >> 1], e = l[Z - 8 >> 2], f = (f + h(A, e >> 16) | 0) + (h(A, 65535 & e) >> 16) | 0, A = a[X + 6 >> 1], e = l[Z - 12 >> 2], f = (f + h(A, e >> 16) | 0) + (h(A, 65535 & e) >> 16) | 0, A = a[X + 8 >> 1], e = l[Z - 16 >> 2], K = 2 + ((f + h(A, e >> 16) | 0) + (h(A, 65535 & e) >> 16) | 0) | 0, Z = Z + 4 | 0), ze) break A;
														if (e = l[C + 4224 >> 2], A = l[C + 4324 >> 2], l[C + 4224 >> 2] = A, f = a[_ >> 1], f = (fe + h(f, A >> 16) | 0) + (h(f, 65535 & A) >> 16) | 0, v = 2, (0 | q) >= 3) for (; t = l[(A = ie + ((u = v - 1 | 0) << 2) | 0) >> 2], l[A >> 2] = e, A = l[(ue = ie + (v << 2) | 0) >> 2], u = a[_ + (u << 1) >> 1], l[ue >> 2] = t, f = (h(u, e >> 16) + f | 0) + (h(u, 65535 & e) >> 16) | 0, e = a[_ + (v << 1) >> 1], f = (f + h(e, t >> 16) | 0) + (h(e, 65535 & t) >> 16) | 0, e = A, (0 | q) > (0 | (v = v + 2 | 0)););
														if (l[Ne >> 2] = e, !re) break r;
														t = 65535 & (A = l[C + 4320 >> 2]), A >>= 16, u = f, f = a[Ge >> 1], ue = ((h(t, se) >> 16) + h(A, se) | 0) + ((u + h(f, e >> 16) | 0) + (h(f, 65535 & e) >> 16) << 1) | 0, e = l[1276 + (C + (l[C + 4336 >> 2] << 2) | 0) >> 2], A = (Y << 2) - (ue + (pe = ((h(A, le) + (h(t, le) >> 16) | 0) + h(V, e >> 16) | 0) + (h(V, 65535 & e) >> 16) | 0) | 0) | 0, (0 | L) > 0 ? ((0 | (e = (f = l[S - 8 >> 2]) + (t = l[S >> 2]) | 0)) >= 0 ? (t = (f = (f & t) >= 0) ? e >>> 16 | 0 : -32768, e = f ? e : -2147483648) : (t = (f = (f | t) >= 0) ? 32767 : e >> 16, e = f ? 2147483647 : e), f = h(t, J) + (h(J, 65535 & e) >> 16) | 0, e = l[S - 4 >> 2], v = ((A << 1) + K | 0) - ((f + h($, e >> 16) | 0) + (h($, 65535 & e) >> 16) << 1) >> 2, S = S + 4 | 0) : v = A >> 1;
														f: {
															t: {
																n: {
																	a: {
																		if (e = (be = l[F + (s << 2) >> 2]) - (v + 1 >> 1) | 0, e = u = (v = (0 | (e = (0 | (e = l[C + 4340 >> 2] < 0 ? 0 - e | 0 : e)) <= -31744 ? -31744 : e)) >= 30720 ? 30720 : e) - r | 0, !(Ee || (e = u - ne | 0, (0 | u) > (0 | ne)))) {
																			if ((0 | u) >= (0 | Ie)) break a;
																			e = u + ne | 0;
																		}
																		if ((0 | (u = e)) >= 1024) {
																			f = h(T, (e = ye + (-1024 & u) | 0) << 16 >> 16), A = h(T, (t = e + 1024 | 0) << 16 >> 16);
																			break f;
																		}
																		switch (e = r, t = D, f = i, A = c, 1 + (u >> 10) | 0) {
																			case 1: break f;
																			case 0: break n;
																			default: break t;
																		}
																	}
																	if (e = r, t = D, f = i, A = c, (0 | u) >= 0) break f;
																}
																e = j, t = r, f = I, A = i;
																break f;
															}
															t = 1104 + (e = r + (-1024 & u) | 0) | 0, A = h(T, -67108864 - (f = (e = e + 80 | 0) << 16) >> 16), f = h(T, 0 - f >> 16);
														}
														if (u = s + z | 0, Me = e, e = v - e << 16 >> 16, e = ((Te = A) + h(A = v - t << 16 >> 16, A) | 0) < (h(e, e) + f | 0) ? t : Me, n[0 | u] = 1 + (e >>> 9 | 0) >>> 1, e <<= 4, f = (K << 1) + (l[C + 4340 >> 2] < 0 ? 0 - e | 0 : e) | 0, A = (h(oe, (e = f + (Y << 4) | 0) >> 16) + h(e, We) | 0) + (h(oe, 65534 & e) >> 16) | 0, a[(s << 1) + te >> 1] = (0 | A) > 8388479 ? 32767 : (0 | A) < -8388736 ? -32768 : 1 + (A >>> 7 | 0) >>> 1 | 0, l[w + 4 >> 2] = e, A = (e = e - (be << 4) | 0) - (ue << 2) | 0, l[C + 4320 >> 2] = A, l[C + 4324 >> 2] = e, l[1280 + (C + (l[C + 4336 >> 2] << 2) | 0) >> 2] = A - (pe << 2), e = l[C + 4332 >> 2], l[W + (e << 2) >> 2] = f << 1, l[C + 4332 >> 2] = e + 1, l[C + 4336 >> 2] = l[C + 4336 >> 2] + 1, v = l[C + 4340 >> 2] + n[0 | u] | 0, l[C + 4340 >> 2] = v, w = w + 4 | 0, (0 | M) == (0 | (s = s + 1 | 0))) break;
													}
													if (f = l[4 + (A = 3896 + (e = C + (M << 2) | 0) | 0) >> 2], l[E + 56 >> 2] = l[A >> 2], l[E + 60 >> 2] = f, f = l[4 + (A = e + 3888 | 0) >> 2], l[E + 48 >> 2] = l[A >> 2], l[E + 52 >> 2] = f, f = l[4 + (A = e + 3880 | 0) >> 2], l[E + 40 >> 2] = l[A >> 2], l[E + 44 >> 2] = f, f = l[4 + (A = e + 3872 | 0) >> 2], l[E + 32 >> 2] = l[A >> 2], l[E + 36 >> 2] = f, f = l[4 + (A = e + 3864 | 0) >> 2], l[E + 24 >> 2] = l[A >> 2], l[E + 28 >> 2] = f, f = l[4 + (A = e + 3856 | 0) >> 2], l[E + 16 >> 2] = l[A >> 2], l[E + 20 >> 2] = f, f = l[4 + (A = e + 3848 | 0) >> 2], l[E + 8 >> 2] = l[A >> 2], l[E + 12 >> 2] = f, A = l[4 + (e = e + 3840 | 0) >> 2], l[E >> 2] = l[e >> 2], l[E + 4 >> 2] = A, z = z + (v = l[y + 4588 >> 2]) | 0, te = (e = v << 1) + te | 0, N = e + N | 0, !((0 | (e = l[y + 4580 >> 2])) > (0 | (H = H + 1 | 0)))) break;
												}
												t = l[y + 4592 >> 2], f = l[y + 4584 >> 2];
											}
											l[C + 4328 >> 2] = l[(Ae + (e << 2) | 0) - 4 >> 2], e = vr(C, C + (f << 1) | 0, t << 1) + 1280 | 0, vr(e, e + (l[y + 4584 >> 2] << 2) | 0, l[y + 4592 >> 2] << 2), O = de;
											break e;
										}
										mr(10026, 4035, 146), b();
									}
									mr(11018, 4035, 250), b();
								}
								mr(6165, 4035, 258), b();
							}
						} else {
							if (y = A, te = o + 368 | 0, t = f, Re = o + 288 | 0, Ve = o + 240 | 0, Xe = o + 48 | 0, Ye = o + 16 | 0, xe = o + 32 | 0, ve = o + 352 | 0, S = r + 228 | 0, z = u, u = 0, Q = 0, M = r = O - 176 | 0, O = r, Y = l[(D = i) + 4328 >> 2], C = e, f = l[e + 4628 >> 2], A = e = r - (h(f, 1300) + 15 & -16) | 0, O = e, G = hr(e, 0, h(f, 1300)), (0 | f) > 0) for (i = D + 4224 | 0, r = D + 3840 | 0, c = l[1276 + (D + (l[C + 4592 >> 2] << 2) | 0) >> 2], s = l[D + 4324 >> 2], j = l[D + 4320 >> 2], R = k[y + 34 | 0]; e = G + h(u, 1300) | 0, l[e + 1296 >> 2] = 0, I = u + R & 3, l[e + 1292 >> 2] = I, l[e + 1288 >> 2] = I, l[e + 1284 >> 2] = s, l[e + 1280 >> 2] = j, l[e + 1024 >> 2] = c, I = l[r + 4 >> 2], l[e >> 2] = l[r >> 2], l[e + 4 >> 2] = I, I = l[r + 12 >> 2], l[e + 8 >> 2] = l[r + 8 >> 2], l[e + 12 >> 2] = I, I = l[r + 20 >> 2], l[e + 16 >> 2] = l[r + 16 >> 2], l[e + 20 >> 2] = I, I = l[r + 28 >> 2], l[e + 24 >> 2] = l[r + 24 >> 2], l[e + 28 >> 2] = I, I = l[r + 36 >> 2], l[e + 32 >> 2] = l[r + 32 >> 2], l[e + 36 >> 2] = I, I = l[r + 44 >> 2], l[e + 40 >> 2] = l[r + 40 >> 2], l[e + 44 >> 2] = I, I = l[r + 52 >> 2], l[e + 48 >> 2] = l[r + 48 >> 2], l[e + 52 >> 2] = I, I = l[r + 60 >> 2], l[e + 56 >> 2] = l[r + 56 >> 2], l[e + 60 >> 2] = I, Ke(e + 1184 | 0, i, 96), (0 | (u = u + 1 | 0)) != (0 | f););
							e = k[y + 29 | 0], r = n[y + 30 | 0], l[M + 172 >> 2] = 0, i = (16448 + (e << 24 >> 24 << 1 & -4) | 0) + (r << 1) | 0, H = (0 | (u = l[C + 4588 >> 2])) >= 40 ? 40 : u;
							e: if (2 != (0 | e)) (0 | Y) <= 0 || (H = (0 | (e = Y - 3 | 0)) > (0 | H) ? H : e);
							else {
								if ((0 | (e = l[C + 4580 >> 2])) <= 0) break e;
								if (r = 3 & e, e >>> 0 < 4) c = 0;
								else for (j = -4 & e, c = 0, s = 0; R = (0 | H) < (0 | (R = l[(e = c << 2) + S >> 2] - 3 | 0)) ? H : R, R = (0 | (I = l[S + (4 | e) >> 2] - 3 | 0)) > (0 | R) ? R : I, R = (0 | (I = l[S + (8 | e) >> 2] - 3 | 0)) > (0 | R) ? R : I, H = (0 | (e = l[S + (12 | e) >> 2] - 3 | 0)) > (0 | R) ? R : e, c = c + 4 | 0, (0 | j) != (0 | (s = s + 4 | 0)););
								if (!r) break e;
								for (; H = (0 | (e = l[S + (c << 2) >> 2] - 3 | 0)) > (0 | H) ? H : e, c = c + 1 | 0, (0 | r) != (0 | (Q = Q + 1 | 0)););
							}
							i = a[i >> 1], c = k[y + 31 | 0], r = (e = l[C + 4592 >> 2]) + l[C + 4584 >> 2] | 0, O = A = Ae = A - (15 + (r << 2) & -16) | 0, O = r = $ = A - (15 + (r << 1) & -16) | 0, O = oe = r - (15 + (u << 2) & -16) | 0, l[D + 4332 >> 2] = e, l[D + 4336 >> 2] = e, r = D + (e << 1) | 0;
							e: {
								r: {
									if ((0 | (s = l[C + 4580 >> 2])) > 0) {
										for (Oe = (Fe = 4 == (0 | c)) ? 3 : 1, Ce = w << 16 >> 16, A = 0;;) {
											if (N = l[(R = X << 2) + o >> 2], l[D + 4348 >> 2] = 0, s = 1, Z = ((X >>> 1 | Fe) << 5) + Re | 0, 2 == (0 | (j = k[y + 29 | 0])) && (j = 2, Y = l[S + (X << 2) >> 2], !(X & Oe))) {
												if (2 == (0 | X)) {
													if (e = 0, !((0 | (A = l[C + 4628 >> 2])) < 2)) {
														if (Q = 3 & (e = A - 1 | 0), u = l[G + 1296 >> 2], f = 0, c = 1, A - 2 >>> 0 < 3) e = 0;
														else for (E = -4 & e, e = 0, s = 0; w = G + h(c, 1300) | 0, j = l[w + 5196 >> 2], I = (0 | (v = l[w + 1296 >> 2])) < (0 | u), v = (0 | (L = l[w + 2596 >> 2])) < (0 | (u = I ? v : u)), u = (L = (0 | (u = (w = (0 | (W = l[w + 3896 >> 2])) < (0 | (u = v ? L : u))) ? W : u)) > (0 | j)) ? j : u, e = L ? c + 3 | 0 : w ? c + 2 | 0 : v ? c + 1 | 0 : I ? c : e, c = c + 4 | 0, (0 | E) != (0 | (s = s + 4 | 0)););
														if (Q) for (; u = (w = (0 | (s = l[1296 + (G + h(c, 1300) | 0) >> 2])) < (0 | u)) ? s : u, e = w ? c : e, c = c + 1 | 0, (0 | Q) != (0 | (f = f + 1 | 0)););
													}
													if (!((0 | A) <= 0)) {
														if (c = 0, 1 != (0 | A)) for (f = -2 & A, u = 0; (0 | e) != (0 | c) && (w = G + h(c, 1300) | 0, l[w + 1296 >> 2] = l[w + 1296 >> 2] + 134217727), (0 | (w = 1 | c)) != (0 | e) && (w = G + h(w, 1300) | 0, l[w + 1296 >> 2] = l[w + 1296 >> 2] + 134217727), c = c + 2 | 0, (0 | f) != (0 | (u = u + 2 | 0)););
														!(1 & A) | (0 | e) == (0 | c) || (A = G + h(c, 1300) | 0, l[A + 1296 >> 2] = l[A + 1296 >> 2] + 134217727);
													}
													if ((0 | H) <= 0) A = 0;
													else for (s = l[M + 172 >> 2] + H | 0, A = 0, c = 0; f = c - H | 0, s = (0 | (u = (s - 1 | 0) % 40 | 0)) < 0 ? u + 40 | 0 : u, u = (G + h(e, 1300) | 0) + (s << 2) | 0, n[f + t | 0] = 1 + (l[u + 544 >> 2] >>> 9 | 0) >>> 1, j = (Q = l[ve + 4 >> 2]) << 16 >> 16, w = l[u + 704 >> 2], w = ((h(j, 65535 & w) >> 16) + h(j, w >> 16) | 0) + h(w, 1 + (Q >> 15) >> 1) | 0, a[(f << 1) + r >> 1] = (0 | w) > 536862719 ? 32767 : (0 | w) < -536879104 ? -32768 : 1 + (w >>> 13 | 0) >>> 1 | 0, l[1280 + (D + (f + l[D + 4336 >> 2] << 2) | 0) >> 2] = l[u + 1024 >> 2], (0 | H) != (0 | (c = c + 1 | 0)););
												}
												if ((0 | (e = (f = l[C + 4592 >> 2]) - ((u = l[C + 4640 >> 2]) + Y | 0) | 0)) <= 2) break r;
												Br($ + ((e = e - 2 | 0) << 1) | 0, D + (e + h(l[C + 4588 >> 2], X) << 1) | 0, Z, f - e | 0, u), e = l[C + 4592 >> 2], l[D + 4348 >> 2] = 1, l[D + 4332 >> 2] = e, j = k[y + 29 | 0], s = 0;
											}
											if (f = l[(E = R + ve | 0) >> 2], u = B(c = (0 | f) <= 1 ? 1 : f), Q = 0 - (h(e = (w = 536870911 / (0 | (I = (Q = c << u - 1) >> 16)) | 0) << 16 >> 16, I) + (h(e, 65535 & Q) >> 16) << 3) | 0, e = ((h(Q, 1 + (w >> 15) >> 1) + (w << 16) | 0) + h(e, Q >> 16) | 0) + (h(e, 65528 & Q) >> 16) | 0, I = l[R + S >> 2], L = l[C + 4628 >> 2], c >>> 0 <= 131071 ? (w = -2147483648 >> (u = u - 15 | 0), u = ((0 | e) > (0 | (c = 2147483647 >>> u | 0)) ? c : (0 | e) > (0 | w) ? e : w) << u) : u = e >> 15 - u, !((0 | (e = l[C + 4588 >> 2])) <= 0)) {
												if (w = (c = 1 + (u >> 4) | 0) << 15 >> 16, v = 1 + (c >> 16) >> 1, c = 0, 1 != (0 | e)) for (T = -2 & e, Q = 0; x = (W = g[(c << 1) + te >> 1]) << 16 >> 16, l[oe + (c << 2) >> 2] = (h(w, x >> 16) + h(v, x) | 0) + (h(w, W) >> 16), W = (F = g[((x = 1 | c) << 1) + te >> 1]) << 16 >> 16, l[oe + (x << 2) >> 2] = (h(w, W >> 16) + h(v, W) | 0) + (h(w, F) >> 16), c = c + 2 | 0, (0 | T) != (0 | (Q = Q + 2 | 0)););
												1 & e && (W = oe + (c << 2) | 0, Q = (c = g[(c << 1) + te >> 1]) << 16 >> 16, l[W >> 2] = (h(w, Q >> 16) + h(v, Q) | 0) + (h(c, w) >> 16));
											}
											if (!(s || (u = X ? u : h(Ce, u >> 16) + (h(Ce, 65535 & u) >> 16) << 2, (0 | (c = (Q = (s = l[D + 4332 >> 2]) - I | 0) - 2 | 0)) >= (0 | s) || (w = 65535 & u, u >>= 16, 1 & I && (v = Ae + (c << 2) | 0, c = a[$ + (c << 1) >> 1], l[v >> 2] = (h(c, w) >> 16) + h(c, u), c = Q - 1 | 0), -1 == (0 | I))))) for (; Q = a[$ + (c << 1) >> 1], l[Ae + (c << 2) >> 2] = (h(Q, w) >> 16) + h(u, Q), Q = a[$ + ((v = c + 1 | 0) << 1) >> 1], l[Ae + (v << 2) >> 2] = h(u, Q) + (h(w, Q) >> 16), (0 | s) != (0 | (c = c + 2 | 0)););
											if ((0 | (u = l[D + 4344 >> 2])) != (0 | f)) {
												if (w = u <<= (c = B(((e = u >> 31) ^ u) - e | 0)) - 1, s = B(((e = f >> 31) ^ f) - e | 0), f = dA(u = (h(e = 536870911 / ((f <<= s - 1) >> 16) << 16 >> 16, 65535 & u) >> 16) + h(e, u >> 16) | 0, u >> 31, f, f >> 31), e = (u + h(e, (f = w - (-8 & ((536870911 & U) << 3 | f >>> 29)) | 0) >> 16) | 0) + (h(e, 65535 & f) >> 16) | 0, (0 | (f = c - s | 0)) <= -14 ? (c = -2147483648 >> (f = -13 - f | 0), f = ((0 | e) > (0 | (u = 2147483647 >>> f | 0)) ? u : (0 | e) > (0 | c) ? e : c) << f) : f = f + 29 >>> 0 < 48 ? e >> f + 13 : 0, (0 | (e = l[C + 4592 >> 2])) > 0) for (c = 65535 & f, w = f >> 16, e = l[D + 4336 >> 2] - e | 0; u = (Q = l[(s = 1280 + (D + (e << 2) | 0) | 0) >> 2]) << 16 >> 16, l[s >> 2] = (h(u, w) + (h(c, u) >> 16) | 0) + h(f, 1 + (Q >> 15) >> 1), (0 | (e = e + 1 | 0)) < l[D + 4336 >> 2];);
												if (!(l[D + 4348 >> 2] | 2 != (0 | j) || (0 | (e = ((u = l[D + 4332 >> 2]) - I | 0) - 2 | 0)) >= (0 | (c = u - H | 0)))) for (w = 65535 & f, s = f >> 16; u = (I = l[(Q = Ae + (e << 2) | 0) >> 2]) << 16 >> 16, l[Q >> 2] = (h(s, u) + (h(u, w) >> 16) | 0) + h(f, 1 + (I >> 15) >> 1), (0 | c) != (0 | (e = e + 1 | 0)););
												if ((0 | L) > 0) for (u = 65535 & f, c = f >> 16, e = 0;;) {
													for (w = G + h(e, 1300) | 0, s = (Q = l[w + 1280 >> 2]) << 16 >> 16, l[w + 1280 >> 2] = (h(c, s) + (h(s, u) >> 16) | 0) + h(f, 1 + (Q >> 15) >> 1), Q = (s = l[w + 1284 >> 2]) << 16 >> 16, l[w + 1284 >> 2] = ((h(Q, u) >> 16) + h(c, Q) | 0) + h(f, 1 + (s >> 15) >> 1), s = 0; Q = (v = l[(I = w + (s << 2) | 0) >> 2]) << 16 >> 16, l[I >> 2] = (h(c, Q) + (h(u, Q) >> 16) | 0) + h(f, 1 + (v >> 15) >> 1), Q = 0, 16 != (0 | (s = s + 1 | 0)););
													for (s = 0; I = (W = l[(v = 1184 + (w + (s << 2) | 0) | 0) >> 2]) << 16 >> 16, l[v >> 2] = (h(c, I) + (h(u, I) >> 16) | 0) + h(f, 1 + (W >> 15) >> 1), 24 != (0 | (s = s + 1 | 0)););
													for (; I = (v = l[864 + (s = w + (Q << 2) | 0) >> 2]) << 16 >> 16, l[s + 864 >> 2] = (h(c, I) + (h(u, I) >> 16) | 0) + h(f, 1 + (v >> 15) >> 1), s = (v = l[(I = s + 1024 | 0) >> 2]) << 16 >> 16, l[I >> 2] = (h(c, s) + (h(s, u) >> 16) | 0) + h(f, 1 + (v >> 15) >> 1), 40 != (0 | (Q = Q + 1 | 0)););
													if ((0 | L) == (0 | (e = e + 1 | 0))) break;
												}
												l[D + 4344 >> 2] = l[E >> 2], L = l[C + 4628 >> 2], f = l[E >> 2], e = l[C + 4588 >> 2];
											}
											E = j << 24 >> 24, Q = t, j = r, ne = h(X, 10) + Ve | 0, le = h(X, 48) + Xe | 0, r = N << 15 & -65536 | N >> 2, N = l[R + Ye >> 2], s = l[R + xe >> 2], w = e, R = A, _ = l[C + 4636 >> 2], me = l[C + 4640 >> 2], e = l[C + 4672 >> 2], K = 0, Te = A = O;
											A: {
												i: {
													if ((0 | L) > 0) {
														if (W = A - (h(L, 56) + 15 & -16) | 0, O = W, (0 | w) > 0) for (Ue = f >> 6, Se = -2 & L, Je = 1 & L, Qe = L - 2 | 0, qe = i - 80 | 0, I = i - 944 | 0, de = s >> 16, _e = _ >> 1, $e = 1 & _, er = me >> 1, we = r >> 16, rr = -2 & (se = L - 1 | 0), Ar = 1 & se, ir = -4 & se, De = 3 & se, t = h(ie = z << 16 >> 16, i << 16 >> 16), fr = 512 - (A = z >>> 1 | 0) | 0, he = A - 512 | 0, c = h(ie, (u = i + 944 | 0) << 16 >> 16), tr = le + ((He = _ - 1 | 0) << 1) | 0, v = h(ie, 61865984 - (i << 16) >> 16), ce = 1284 + (D + (l[D + 4336 >> 2] - Y << 2) | 0) | 0, q = 8 + (Ae + (l[D + 4332 >> 2] - Y << 2) | 0) | 0, ye = s << 16 >> 16, Ie = N << 16 >> 16, x = e << 16 >> 16, Ee = r << 16 >> 16, nr = 2 != (0 | E), ar = (0 | z) < 2049, or = (0 | R) > 0;;) {
															for (nr ? V = 0 : (r = a[ne >> 1], e = l[q >> 2], A = h(r, e >> 16) + (h(r, 65535 & e) >> 16) | 0, r = a[ne + 2 >> 1], e = l[q - 4 >> 2], A = (A + h(r, e >> 16) | 0) + (h(r, 65535 & e) >> 16) | 0, r = a[ne + 4 >> 1], e = l[q - 8 >> 2], A = (A + h(r, e >> 16) | 0) + (h(r, 65535 & e) >> 16) | 0, r = a[ne + 6 >> 1], e = l[q - 12 >> 2], A = (A + h(r, e >> 16) | 0) + (h(r, 65535 & e) >> 16) | 0, r = a[ne + 8 >> 1], e = l[q - 16 >> 2], V = 4 + ((A + h(r, e >> 16) | 0) + (h(r, 65535 & e) >> 16) << 1) | 0, q = q + 4 | 0), J = 0, (0 | Y) <= 0 ? ee = 0 : ((0 | (e = (r = l[ce - 8 >> 2]) + (A = l[ce >> 2]) | 0)) >= 0 ? (f = (r = (r & A) >= 0) ? e >>> 16 | 0 : -32768, e = r ? e : -2147483648) : (f = (r = (r | A) >= 0) ? 32767 : e >> 16, e = r ? 2147483647 : e), r = h(f, Ee) + (h(Ee, 65535 & e) >> 16) | 0, e = l[ce - 4 >> 2], ee = V - ((r + h(we, e >> 16) | 0) + (h(we, 65535 & e) >> 16) << 2) | 0, ce = ce + 4 | 0), sr = (ke = K << 2) + oe | 0, cr = 60 + (je = G + ke | 0) | 0, re = a[Z + 18 >> 1], fe = a[Z + 16 >> 1], ze = a[Z + 14 >> 1], Pe = a[Z + 12 >> 1], Ze = a[Z + 10 >> 1], Ge = a[Z + 8 >> 1], Ne = a[Z + 6 >> 1], We = a[Z + 4 >> 1], ue = a[Z + 2 >> 1], pe = a[Z >> 1];;) {
																if (e = h(J, 1300), l[1288 + (T = e + G | 0) >> 2] = h(l[T + 1288 >> 2], 196314165) + 907633515, r = l[(e = e + cr | 0) >> 2], A = (h(pe, r >> 16) + er | 0) + (h(pe, 65535 & r) >> 16) | 0, r = l[e - 4 >> 2], A = (A + h(ue, r >> 16) | 0) + (h(ue, 65535 & r) >> 16) | 0, r = l[e - 8 >> 2], A = (A + h(We, r >> 16) | 0) + (h(We, 65535 & r) >> 16) | 0, r = l[e - 12 >> 2], A = (A + h(Ne, r >> 16) | 0) + (h(Ne, 65535 & r) >> 16) | 0, r = l[e - 16 >> 2], A = (A + h(Ge, r >> 16) | 0) + (h(Ge, 65535 & r) >> 16) | 0, r = l[e - 20 >> 2], A = (A + h(Ze, r >> 16) | 0) + (h(Ze, 65535 & r) >> 16) | 0, r = l[e - 24 >> 2], A = (A + h(Pe, r >> 16) | 0) + (h(Pe, 65535 & r) >> 16) | 0, r = l[e - 28 >> 2], A = (A + h(ze, r >> 16) | 0) + (h(ze, 65535 & r) >> 16) | 0, r = l[e - 32 >> 2], A = (A + h(fe, r >> 16) | 0) + (h(fe, 65535 & r) >> 16) | 0, r = l[e - 36 >> 2], A = (A + h(re, r >> 16) | 0) + (h(re, 65535 & r) >> 16) | 0, 16 == (0 | me) && (f = A, A = a[Z + 20 >> 1], r = l[e - 40 >> 2], f = (f + h(A, r >> 16) | 0) + (h(A, 65535 & r) >> 16) | 0, A = a[Z + 22 >> 1], r = l[e - 44 >> 2], f = (f + h(A, r >> 16) | 0) + (h(A, 65535 & r) >> 16) | 0, A = a[Z + 24 >> 1], r = l[e - 48 >> 2], f = (f + h(A, r >> 16) | 0) + (h(A, 65535 & r) >> 16) | 0, A = a[Z + 26 >> 1], r = l[e - 52 >> 2], f = (f + h(A, r >> 16) | 0) + (h(A, 65535 & r) >> 16) | 0, A = a[Z + 28 >> 1], r = l[e - 56 >> 2], A = (f + h(A, r >> 16) | 0) + (h(A, 65535 & r) >> 16) | 0, r = a[Z + 30 >> 1], e = l[e - 60 >> 2], A = (A + h(r, e >> 16) | 0) + (h(r, 65535 & e) >> 16) | 0), $e) break i;
																if (r = l[T + 1184 >> 2], e = (l[T + 1284 >> 2] + h(x, r >> 16) | 0) + (h(x, 65535 & r) >> 16) | 0, l[T + 1184 >> 2] = e, f = a[le >> 1], N = (h(f, e >> 16) + _e | 0) + (h(f, 65535 & e) >> 16) | 0, e = l[T + 1188 >> 2] - e | 0, s = (r + h(x, e >> 16) | 0) + (h(x, 65535 & e) >> 16) | 0, f = 2, (0 | _) >= 3) for (; be = l[(F = (e = T + 1184 | 0) + ((E = f - 1 | 0) << 2) | 0) >> 2], r = l[(ae = (ge = f << 2) + e | 0) >> 2], l[F >> 2] = s, F = l[e + (4 | ge) >> 2], E = a[le + (E << 1) >> 1], e = (be + h(x, (e = r - s | 0) >> 16) | 0) + (h(x, 65535 & e) >> 16) | 0, l[ae >> 2] = e, N = (h(E, s >> 16) + N | 0) + (h(E, 65535 & s) >> 16) | 0, s = a[le + (f << 1) >> 1], N = (N + h(s, e >> 16) | 0) + (h(s, 65535 & e) >> 16) | 0, s = (r + h(x, (e = F - e | 0) >> 16) | 0) + (h(x, 65535 & e) >> 16) | 0, (0 | _) > (0 | (f = f + 2 | 0)););
																f = T + 1288 | 0, l[1184 + (T + (He << 2) | 0) >> 2] = s, E = W + h(J, 56) | 0;
																f: {
																	t: {
																		n: {
																			a: {
																				if (Me = l[sr >> 2], r = (be = A << 4) + ee | 0, A = 65535 & (e = l[T + 1280 >> 2]), e >>= 16, Le = l[M + 172 >> 2], F = l[1024 + (T + (Le << 2) | 0) >> 2], F = (((h(A, de) >> 16) + h(e, de) | 0) + h(ye, F >> 16) | 0) + (h(ye, 65535 & F) >> 16) << 2, Be = N, N = a[tr >> 1], e = Me - (1 + ((((-1 ^ ((A = (0 | (s = r - (e = (0 | (e = F + (N = ((Be + h(N, s >> 16) | 0) + (h(N, 65535 & s) >> 16) << 3) + (h(e, Ie) + (h(A, Ie) >> 16) << 2) | 0) | 0)) >= 0 ? (N & F) < 0 ? -2147483648 : e : (N | F) >= 0 ? 2147483647 : e) | 0)) >= 0) ? e : r)) & (A ? r : e)) < 0 ? A ? -2147483648 : 2147483640 : s) >> 3) >> 1) | 0, e = s = (ae = (0 | (e = (0 | (e = (ge = l[f >> 2] < 0) ? 0 - e | 0 : e)) <= -31744 ? -31744 : e)) >= 30720 ? 30720 : e) - i | 0, !(ar || (e = s - he | 0, (0 | s) > (0 | he)))) {
																					if ((0 | s) >= (0 | fr)) break a;
																					e = s + he | 0;
																				}
																				if ((0 | (s = e)) >= 1024) {
																					A = h(ie, (e = (-1024 & s) + qe | 0) << 16 >> 16), r = h(ie, (f = e + 1024 | 0) << 16 >> 16);
																					break f;
																				}
																				switch (A = t, r = c, e = i, f = u, 1 + (s >> 10) | 0) {
																					case 1: break f;
																					case 0: break n;
																					default: break t;
																				}
																			}
																			if (A = t, r = c, e = i, f = u, (0 | s) >= 0) break f;
																		}
																		A = v, r = t, e = I, f = i;
																		break f;
																	}
																	f = 1104 + (e = i + (-1024 & s) | 0) | 0, r = h(ie, -67108864 - (A = (e = e + 80 | 0) << 16) >> 16), A = h(ie, 0 - A >> 16);
																}
																if (s = l[T + 1296 >> 2], ae = (T = (0 | (A = (Be = A) + h(A = ae - e << 16 >> 16, A) >> 10)) < (0 | (r = (Be = r) + h(r = ae - f << 16 >> 16, r) >> 10))) ? f : e, l[E + 28 >> 2] = ae, e = T ? e : f, l[E >> 2] = e, l[E + 32 >> 2] = s + ((0 | r) < (0 | A) ? A : r), l[E + 4 >> 2] = s + (T ? A : r), e <<= 4, e = (ge ? 0 - e | 0 : e) + V | 0, l[E + 24 >> 2] = e, r = ae << 4, r = (ge ? 0 - r | 0 : r) + V | 0, l[E + 52 >> 2] = r, e = e + be | 0, l[E + 8 >> 2] = e, r = r + be | 0, l[E + 36 >> 2] = r, A = (A = e) - (e = Me << 4) | 0, l[E + 16 >> 2] = A, r = r - e | 0, l[E + 44 >> 2] = r, e = A - N | 0, l[E + 12 >> 2] = e, r = r - N | 0, l[E + 40 >> 2] = r, f = (0 | (A = e - F | 0)) >= 0, l[E + 20 >> 2] = ((-1 ^ (f ? F : e)) & (f ? e : F)) < 0 ? A >> 31 ^ -2147483648 : A, A = (0 | (e = r - F | 0)) >= 0, l[E + 48 >> 2] = ((-1 ^ (A ? F : r)) & (A ? r : F)) < 0 ? e >> 31 ^ -2147483648 : e, (0 | (J = J + 1 | 0)) == (0 | L)) break;
															}
															if (f = 0, e = (0 | (e = (Le - 1 | 0) % 40 | 0)) < 0 ? e + 40 | 0 : e, l[M + 172 >> 2] = e, ee = (e + H | 0) % 40 | 0, E = 0, !(re = L >>> 0 < 2)) {
																if (e = l[W + 4 >> 2], N = 0, s = 1, r = 0, Qe >>> 0 >= 3) for (; A = W + h(s, 56) | 0, T = l[A + 172 >> 2], F = (0 | (V = l[A + 4 >> 2])) < (0 | e), V = (0 | (J = l[A + 60 >> 2])) < (0 | (e = F ? V : e)), e = (J = (0 | (e = (A = (0 | (fe = l[A + 116 >> 2])) < (0 | (e = V ? J : e))) ? fe : e)) > (0 | T)) ? T : e, E = J ? s + 3 | 0 : A ? s + 2 | 0 : V ? s + 1 | 0 : F ? s : E, s = s + 4 | 0, (0 | ir) != (0 | (r = r + 4 | 0)););
																if (De) for (; e = (r = (0 | (A = l[4 + (W + h(s, 56) | 0) >> 2])) < (0 | e)) ? A : e, E = r ? s : E, s = s + 1 | 0, (0 | De) != (0 | (N = N + 1 | 0)););
															}
															if (F = (T = ee << 2) + (G + h(E, 1300) | 0) | 0, e = l[F + 384 >> 2], E = 0, se) for (; (0 | e) != l[384 + (T + (G + h(f, 1300) | 0) | 0) >> 2] && (r = W + h(f, 56) | 0, l[r + 4 >> 2] = l[r + 4 >> 2] + 134217727, l[r + 32 >> 2] = l[r + 32 >> 2] + 134217727), (0 | e) != l[384 + (T + (G + h(r = 1 | f, 1300) | 0) | 0) >> 2] && (r = W + h(r, 56) | 0, l[r + 4 >> 2] = l[r + 4 >> 2] + 134217727, l[r + 32 >> 2] = l[r + 32 >> 2] + 134217727), f = f + 2 | 0, (0 | Se) != (0 | (E = E + 2 | 0)););
															if (!Je | (0 | e) == l[384 + (T + (G + h(f, 1300) | 0) | 0) >> 2] || (e = W + h(f, 56) | 0, l[e + 4 >> 2] = l[e + 4 >> 2] + 134217727, l[e + 32 >> 2] = l[e + 32 >> 2] + 134217727), E = l[W + 32 >> 2], f = l[W + 4 >> 2], N = 0, re) r = 0;
															else {
																if (r = 0, s = 1, A = 0, Qe) for (; e = W + h(s, 56) | 0, V = l[e + 60 >> 2], f = (ee = (0 | (f = (J = (0 | (ee = l[e + 4 >> 2])) > (0 | f)) ? ee : f)) < (0 | V)) ? V : f, V = (0 | (re = l[e + 32 >> 2])) < (0 | E), E = (e = (0 | (fe = l[e + 88 >> 2])) < (0 | (E = V ? re : E))) ? fe : E, re = s + 1 | 0, N = ee ? re : J ? s : N, r = e ? re : V ? s : r, s = s + 2 | 0, (0 | rr) != (0 | (A = A + 2 | 0)););
																Ar && (A = W + h(s, 56) | 0, f = (e = (0 | (V = l[A + 4 >> 2])) > (0 | f)) ? V : f, E = (A = (0 | (V = l[A + 32 >> 2])) < (0 | E)) ? V : E, N = e ? s : N, r = A ? s : r);
															}
															for ((0 | f) > (0 | E) && (Ke(ke + (G + h(N, 1300) | 0) | 0, ke + (G + h(r, 1300) | 0) | 0, 1300 - ke | 0), e = W + h(N, 56) | 0, r = W + h(r, 56) | 0, l[e + 24 >> 2] = l[r + 52 >> 2], A = l[r + 48 >> 2], l[e + 16 >> 2] = l[r + 44 >> 2], l[e + 20 >> 2] = A, A = l[r + 40 >> 2], l[e + 8 >> 2] = l[r + 36 >> 2], l[e + 12 >> 2] = A, A = l[r + 32 >> 2], l[e >> 2] = l[r + 28 >> 2], l[e + 4 >> 2] = A), !or & (0 | H) > (0 | K) || (n[(e = K - H | 0) + Q | 0] = 1 + (l[F + 544 >> 2] >>> 9 | 0) >>> 1, f = j + (e << 1) | 0, A = (r = l[T + M >> 2]) << 16 >> 16, e = l[F + 704 >> 2], e = ((h(A, 65535 & e) >> 16) + h(A, e >> 16) | 0) + h(e, 1 + (r >> 15) >> 1) | 0, a[f >> 1] = (0 | e) > 8388479 ? 32767 : (0 | e) < -8388736 ? -32768 : 1 + (e >>> 7 | 0) >>> 1 | 0, l[1280 + (D + (l[D + 4336 >> 2] - H << 2) | 0) >> 2] = l[F + 1024 >> 2], l[Ae + (l[D + 4332 >> 2] - H << 2) >> 2] = l[F + 864 >> 2]), l[D + 4336 >> 2] = l[D + 4336 >> 2] + 1, l[D + 4332 >> 2] = l[D + 4332 >> 2] + 1, f = je - -64 | 0, e = 0; r = (s = h(e, 1300)) + G | 0, A = W + h(e, 56) | 0, l[r + 1280 >> 2] = l[A + 12 >> 2], l[r + 1284 >> 2] = l[A + 16 >> 2], N = f + s | 0, s = l[A + 8 >> 2], l[N >> 2] = s, l[704 + (r + (l[M + 172 >> 2] << 2) | 0) >> 2] = s, s = l[A >> 2], l[544 + (r + (l[M + 172 >> 2] << 2) | 0) >> 2] = s, l[864 + (r + (l[M + 172 >> 2] << 2) | 0) >> 2] = l[A + 24 >> 2] << 1, l[1024 + (r + (l[M + 172 >> 2] << 2) | 0) >> 2] = l[A + 20 >> 2], s = l[r + 1288 >> 2] + (1 + (s >> 9) >> 1) | 0, l[r + 1288 >> 2] = s, l[384 + (r + (l[M + 172 >> 2] << 2) | 0) >> 2] = s, l[r + 1296 >> 2] = l[A + 4 >> 2], (0 | L) != (0 | (e = e + 1 | 0)););
															if (l[M + (l[M + 172 >> 2] << 2) >> 2] = Ue, (0 | w) == (0 | (K = K + 1 | 0))) break;
														}
														if (E = 0, t = 0, L >>> 0 >= 4) for (u = -4 & L, f = 0; e = G + h(t, 1300) | 0, c = l[4 + (r = e + (A = w << 2) | 0) >> 2], l[e >> 2] = l[r >> 2], l[e + 4 >> 2] = c, c = l[r + 60 >> 2], l[e + 56 >> 2] = l[r + 56 >> 2], l[e + 60 >> 2] = c, c = l[r + 52 >> 2], l[e + 48 >> 2] = l[r + 48 >> 2], l[e + 52 >> 2] = c, c = l[r + 44 >> 2], l[e + 40 >> 2] = l[r + 40 >> 2], l[e + 44 >> 2] = c, c = l[r + 36 >> 2], l[e + 32 >> 2] = l[r + 32 >> 2], l[e + 36 >> 2] = c, c = l[r + 28 >> 2], l[e + 24 >> 2] = l[r + 24 >> 2], l[e + 28 >> 2] = c, c = l[r + 20 >> 2], l[e + 16 >> 2] = l[r + 16 >> 2], l[e + 20 >> 2] = c, c = l[r + 12 >> 2], l[e + 8 >> 2] = l[r + 8 >> 2], l[e + 12 >> 2] = c, e = G + h(1 | t, 1300) | 0, c = l[60 + (r = e + A | 0) >> 2], l[e + 56 >> 2] = l[r + 56 >> 2], l[e + 60 >> 2] = c, c = l[r + 52 >> 2], l[e + 48 >> 2] = l[r + 48 >> 2], l[e + 52 >> 2] = c, c = l[r + 44 >> 2], l[e + 40 >> 2] = l[r + 40 >> 2], l[e + 44 >> 2] = c, c = l[r + 36 >> 2], l[e + 32 >> 2] = l[r + 32 >> 2], l[e + 36 >> 2] = c, c = l[r + 28 >> 2], l[e + 24 >> 2] = l[r + 24 >> 2], l[e + 28 >> 2] = c, c = l[r + 20 >> 2], l[e + 16 >> 2] = l[r + 16 >> 2], l[e + 20 >> 2] = c, c = l[r + 12 >> 2], l[e + 8 >> 2] = l[r + 8 >> 2], l[e + 12 >> 2] = c, c = l[r + 4 >> 2], l[e >> 2] = l[r >> 2], l[e + 4 >> 2] = c, e = G + h(2 | t, 1300) | 0, c = l[60 + (r = e + A | 0) >> 2], l[e + 56 >> 2] = l[r + 56 >> 2], l[e + 60 >> 2] = c, c = l[r + 52 >> 2], l[e + 48 >> 2] = l[r + 48 >> 2], l[e + 52 >> 2] = c, c = l[r + 44 >> 2], l[e + 40 >> 2] = l[r + 40 >> 2], l[e + 44 >> 2] = c, c = l[r + 36 >> 2], l[e + 32 >> 2] = l[r + 32 >> 2], l[e + 36 >> 2] = c, c = l[r + 28 >> 2], l[e + 24 >> 2] = l[r + 24 >> 2], l[e + 28 >> 2] = c, c = l[r + 20 >> 2], l[e + 16 >> 2] = l[r + 16 >> 2], l[e + 20 >> 2] = c, c = l[r + 12 >> 2], l[e + 8 >> 2] = l[r + 8 >> 2], l[e + 12 >> 2] = c, c = l[r + 4 >> 2], l[e >> 2] = l[r >> 2], l[e + 4 >> 2] = c, e = G + h(3 | t, 1300) | 0, A = l[60 + (r = e + A | 0) >> 2], l[e + 56 >> 2] = l[r + 56 >> 2], l[e + 60 >> 2] = A, A = l[r + 52 >> 2], l[e + 48 >> 2] = l[r + 48 >> 2], l[e + 52 >> 2] = A, A = l[r + 44 >> 2], l[e + 40 >> 2] = l[r + 40 >> 2], l[e + 44 >> 2] = A, A = l[r + 36 >> 2], l[e + 32 >> 2] = l[r + 32 >> 2], l[e + 36 >> 2] = A, A = l[r + 28 >> 2], l[e + 24 >> 2] = l[r + 24 >> 2], l[e + 28 >> 2] = A, A = l[r + 20 >> 2], l[e + 16 >> 2] = l[r + 16 >> 2], l[e + 20 >> 2] = A, A = l[r + 12 >> 2], l[e + 8 >> 2] = l[r + 8 >> 2], l[e + 12 >> 2] = A, A = l[r + 4 >> 2], l[e >> 2] = l[r >> 2], l[e + 4 >> 2] = A, t = t + 4 | 0, (0 | u) != (0 | (f = f + 4 | 0)););
														if (A = 3 & L) for (f = w << 2; e = G + h(t, 1300) | 0, u = l[4 + (r = e + f | 0) >> 2], l[e >> 2] = l[r >> 2], l[e + 4 >> 2] = u, u = l[r + 60 >> 2], l[e + 56 >> 2] = l[r + 56 >> 2], l[e + 60 >> 2] = u, u = l[r + 52 >> 2], l[e + 48 >> 2] = l[r + 48 >> 2], l[e + 52 >> 2] = u, u = l[r + 44 >> 2], l[e + 40 >> 2] = l[r + 40 >> 2], l[e + 44 >> 2] = u, u = l[r + 36 >> 2], l[e + 32 >> 2] = l[r + 32 >> 2], l[e + 36 >> 2] = u, u = l[r + 28 >> 2], l[e + 24 >> 2] = l[r + 24 >> 2], l[e + 28 >> 2] = u, u = l[r + 20 >> 2], l[e + 16 >> 2] = l[r + 16 >> 2], l[e + 20 >> 2] = u, u = l[r + 12 >> 2], l[e + 8 >> 2] = l[r + 8 >> 2], l[e + 12 >> 2] = u, t = t + 1 | 0, (0 | A) != (0 | (E = E + 1 | 0)););
														O = Te;
														break A;
													}
													mr(10084, 3937, 364), b();
												}
												mr(11018, 3937, 422), b();
											}
											if (A = R + 1 | 0, t = Q + (u = l[C + 4588 >> 2]) | 0, r = (e = u << 1) + j | 0, te = e + te | 0, !((0 | (s = l[C + 4580 >> 2])) > (0 | (X = X + 1 | 0)))) break;
										}
										f = l[C + 4628 >> 2];
									}
									if (Q = 0, !((0 | f) < 2)) {
										if (i = 3 & (A = f - 1 | 0), e = l[G + 1296 >> 2], w = 0, f - 2 >>> 0 < 3) c = 1;
										else for (v = -4 & A, c = 1, f = 0; A = G + h(c, 1300) | 0, z = l[A + 5196 >> 2], j = (0 | (R = l[A + 1296 >> 2])) < (0 | e), R = (0 | (I = l[A + 2596 >> 2])) < (0 | (e = j ? R : e)), e = (I = (0 | (e = (A = (0 | (L = l[A + 3896 >> 2])) < (0 | (e = R ? I : e))) ? L : e)) > (0 | z)) ? z : e, Q = I ? c + 3 | 0 : A ? c + 2 | 0 : R ? c + 1 | 0 : j ? c : Q, c = c + 4 | 0, (0 | v) != (0 | (f = f + 4 | 0)););
										if (i) for (; e = (A = (0 | (f = l[1296 + (G + h(c, 1300) | 0) >> 2])) < (0 | e)) ? f : e, Q = A ? c : Q, c = c + 1 | 0, (0 | i) != (0 | (w = w + 1 | 0)););
									}
									if (e = G + h(Q, 1300) | 0, n[y + 34 | 0] = l[e + 1292 >> 2], (0 | H) > 0) {
										for (f = l[M + 172 >> 2] + H | 0, A = (i = l[(ve + (s << 2) | 0) - 4 >> 2]) << 10 >> 16, s = 1 + (i >> 21) >> 1, c = 0; u = e + ((f = (0 | (f = (f - 1 | 0) % 40 | 0)) < 0 ? f + 40 | 0 : f) << 2) | 0, n[(i = c - H | 0) + t | 0] = 1 + (l[u + 544 >> 2] >>> 9 | 0) >>> 1, w = l[u + 704 >> 2], w = (h(A, w >> 16) + h(s, w) | 0) + (h(A, 65535 & w) >> 16) | 0, a[(i << 1) + r >> 1] = (0 | w) > 8388479 ? 32767 : (0 | w) < -8388736 ? -32768 : 1 + (w >>> 7 | 0) >>> 1 | 0, l[1280 + (D + (i + l[D + 4336 >> 2] << 2) | 0) >> 2] = l[u + 1024 >> 2], (0 | H) != (0 | (c = c + 1 | 0)););
										u = l[C + 4588 >> 2];
									}
									A = l[4 + (r = (u << 2) + e | 0) >> 2], l[D + 3840 >> 2] = l[r >> 2], l[D + 3844 >> 2] = A, i = l[r + 60 >> 2], l[(A = D + 3896 | 0) >> 2] = l[r + 56 >> 2], l[A + 4 >> 2] = i, i = l[r + 52 >> 2], l[(A = D + 3888 | 0) >> 2] = l[r + 48 >> 2], l[A + 4 >> 2] = i, i = l[r + 44 >> 2], l[(A = D + 3880 | 0) >> 2] = l[r + 40 >> 2], l[A + 4 >> 2] = i, i = l[r + 36 >> 2], l[(A = D + 3872 | 0) >> 2] = l[r + 32 >> 2], l[A + 4 >> 2] = i, i = l[r + 28 >> 2], l[(A = D + 3864 | 0) >> 2] = l[r + 24 >> 2], l[A + 4 >> 2] = i, i = l[r + 20 >> 2], l[(A = D + 3856 | 0) >> 2] = l[r + 16 >> 2], l[A + 4 >> 2] = i, i = l[r + 12 >> 2], l[(A = D + 3848 | 0) >> 2] = l[r + 8 >> 2], l[A + 4 >> 2] = i, Ke(D + 4224 | 0, e + 1184 | 0, 96), l[D + 4320 >> 2] = l[e + 1280 >> 2], l[D + 4324 >> 2] = l[e + 1284 >> 2], l[D + 4328 >> 2] = l[(S + (l[C + 4580 >> 2] << 2) | 0) - 4 >> 2], e = vr(D, D + (l[C + 4584 >> 2] << 1) | 0, l[C + 4592 >> 2] << 1) + 1280 | 0, vr(e, e + (l[C + 4584 >> 2] << 2) | 0, l[C + 4592 >> 2] << 2), O = M + 176 | 0;
									break e;
								}
								mr(10026, 3937, 253), b();
							}
						}
						O = o + 1008 | 0;
					}
					function _(e, r, A, i, f, t) {
						var o, s, c, u = 0, g = 0, w = P(0), p = 0, C = 0, m = 0, D = P(0), y = 0, I = 0, E = 0, z = 0, Z = 0, G = 0, N = P(0), W = 0, M = 0, T = 0, F = 0, H = 0, j = 0, L = 0, R = 0, V = 0, X = 0, Y = P(0), x = 0, U = 0, S = 0, J = 0, K = 0, q = 0, _ = 0, $ = P(0), ee = P(0), re = 0, Ae = 0, ie = 0, te = P(0), ne = 0, ae = P(0), oe = P(0), se = P(0), ue = P(0), be = P(0), le = P(0), ke = 0, ge = P(0), ve = P(0), de = 0, he = 0, Pe = 0, pe = 0, Be = 0, Ce = P(0), me = 0, Qe = 0, De = 0, ye = 0, Ie = 0, Ee = 0, ze = P(0), Ze = 0, Ge = 0, Ne = 0, We = 0;
						O = s = O - 80 | 0, c = l[e + 8 >> 2], l[s + 12 >> 2] = 0, l[s + 8 >> 2] = 0, H = l[e + 12 >> 2];
						e: {
							r: {
								A: {
									i: {
										f: {
											t: {
												n: {
													a: {
														o: {
															s: {
																c: {
																	u: {
																		b: {
																			l: {
																				k: {
																					g: {
																						v: {
																							d: {
																								w: {
																									if (I = e, 18664 == l[e >> 2]) {
																										if (120 != l[I + 4 >> 2]) break w;
																										if ((0 | (e = l[I + 24 >> 2])) >= 22) break d;
																										if (l[I + 8 >> 2] - 1 >>> 0 >= 2) break v;
																										if (l[I + 12 >> 2] - 1 >>> 0 >= 2) break g;
																										if (l[I + 16 >> 2] <= 0) break k;
																										if (!(C = l[I + 20 >> 2]) | 17 == (0 | C) || (mr(7043, 3660, 131), b()), (0 | e) <= (0 | C)) break l;
																										if ((0 | (e = l[I + 36 >> 2])) < 0) break b;
																										if (e) break u;
																										if ((0 | (e = l[I + 48 >> 2])) >= 721) break c;
																										if (e && (0 | e) <= 99) break s;
																										if ((0 | (e = l[I + 60 >> 2])) >= 1024) break o;
																										if (e && (0 | e) <= 14) break a;
																										if ((0 | (e = l[I + 64 >> 2])) >= 1024) break n;
																										if (e && (0 | e) <= 14) break t;
																										if ((0 | (e = l[I + 76 >> 2])) >= 3) break f;
																										if ((0 | e) < 0) break i;
																										if ((0 | (e = l[I + 80 >> 2])) >= 3) break A;
																										if ((0 | e) < 0) break r;
																										break e;
																									}
																									mr(11199, 3660, 118), b();
																								}
																								mr(9489, 3660, 119), b();
																							}
																							mr(8684, 3660, 120), b();
																						}
																						mr(7963, 3660, 128), b();
																					}
																					mr(7892, 3660, 129), b();
																				}
																				mr(10165, 3660, 130), b();
																			}
																			mr(3176, 3660, 132), b();
																		}
																		mr(10410, 3660, 134), b();
																	}
																	mr(4872, 3660, 135), b();
																}
																mr(4622, 3660, 137), b();
															}
															mr(10586, 3660, 138), b();
														}
														mr(5968, 3660, 139), b();
													}
													mr(10675, 3660, 140), b();
												}
												mr(6021, 3660, 141), b();
											}
											mr(10769, 3660, 142), b();
										}
										mr(8298, 3660, 143), b();
									}
									mr(10365, 3660, 144), b();
								}
								mr(8471, 3660, 145), b();
							}
							mr(10442, 3660, 146), b();
						}
						y = -1, o = l[I >> 2];
						e: if (!((0 | (e = l[o + 36 >> 2])) < 0)) {
							for (L = h(l[I + 16 >> 2], f), C = l[I + 24 >> 2], f = l[o + 44 >> 2];;) {
								if (f << Z != (0 | L)) {
									if (g = (0 | e) == (0 | Z), Z = Z + 1 | 0, !g) continue;
									break e;
								}
								break;
							}
							if (!(!i | A >>> 0 > 1275)) {
								if (m = I + 92 | 0, q = l[o + 4 >> 2], z = (m + (h(g = q + 2048 | 0, c) << 2) | 0) + h(c, 96) | 0, _ = (F = (e = (W = l[o + 8 >> 2]) << 3) + (T = z + e | 0) | 0) + e | 0, e = l[I + 20 >> 2], j = l[o + 32 >> 2], f = 0, p = 0 - L | 0, M = 1 & (K = (0 | c) <= 1 ? 1 : c), re = K - 1 | 0) for (E = 2147483646 & K; G = f << 2, R = s + 24 | 0, y = m + (h(f, g) << 2) | 0, l[G + R >> 2] = y, x = y, y = p << 2, l[(X = G) + (G = s + 16 | 0) >> 2] = (x + y | 0) - -8192, x = R, U = (R = 1 | f) << 2, R = m + (h(g, R) << 2) | 0, l[x + U >> 2] = R, l[G + U >> 2] = (y + R | 0) - -8192, f = f + 2 | 0, (0 | E) != (0 | (u = u + 2 | 0)););
								if (M && (u = f << 2, f = m + (h(f, g) << 2) | 0, l[u + (s + 24 | 0) >> 2] = f, l[u + (s + 16 | 0) >> 2] = (f + (p << 2) | 0) - -8192), (0 | A) > 1 && r) {
									if (pe = l[o + 12 >> 2], l[I + 56 >> 2] = 0 != l[I + 52 >> 2], t || Cr(t = s + 32 | 0, r, A), ne = 1, !(1 != (0 | H) | (0 | W) <= 0)) {
										if (f = 0, 1 != (0 | W)) for (r = -2 & W, u = 0; w = d[(g = z + (f << 2) | 0) >> 2], N = d[z + (f + W << 2) >> 2], d[g >> 2] = w > N ? w : N, w = d[(m = z + ((g = 1 | f) << 2) | 0) >> 2], N = d[z + (g + W << 2) >> 2], d[m >> 2] = w > N ? w : N, f = f + 2 | 0, (0 | r) != (0 | (u = u + 2 | 0)););
										1 & W && (w = d[(r = z + (f << 2) | 0) >> 2], N = d[z + (f + W << 2) >> 2], d[r >> 2] = w > N ? w : N);
									}
									r: {
										if ((0 | (f = ((u = l[t + 20 >> 2]) + (p = B(l[t + 28 >> 2])) | 0) - 32 | 0)) < (0 | (M = A << 3))) {
											if (ne = 0, R = 0, 1 != (0 | f)) break r;
											if (!(ne = Yr(t, 15))) {
												ne = 0, f = 1, R = 0;
												break r;
											}
											p = B(l[t + 28 >> 2]), u = l[t + 20 >> 2];
										}
										l[t + 20 >> 2] = 32 + ((M - (u + p | 0) | 0) + u | 0), f = M, R = 1;
									}
									if (e ? r = 0 : (r = 0, (0 | M) < (f + 16 | 0) || (Yr(t, 1) ? (r = aA(t, (r = Ve(t, 6)) + 4 | 0) + (16 << r) | 0, f = aA(t, 3), (0 | M) >= ((l[t + 20 >> 2] + B(l[t + 28 >> 2]) | 0) - 30 | 0) && (de = Fr(t, 39456, 2)), D = P(P(f + 1 | 0) * P(.09375)), r = r - 1 | 0) : r = 0, f = (l[t + 20 >> 2] + B(l[t + 28 >> 2]) | 0) - 32 | 0)), m = e, !Z | (0 | M) < (0 | (f = f + 3 | 0)) || (J = Yr(t, 3), f = (l[t + 20 >> 2] + B(l[t + 28 >> 2]) | 0) - 29 | 0), f = (0 | f) <= (0 | M) ? Yr(t, 3) : 0, w = P(0), O = G = O - 16 | 0, l[G + 8 >> 2] = 0, l[G + 12 >> 2] = 0, f ? N = P(.149993896484375) : (w = d[33968 + (u = Z << 2) >> 2], N = d[u + 33984 >> 2]), (0 | C) > (0 | m)) for (V = 33632 + (h(Z, 84) + h(f, 42) | 0) | 0, S = (0 | H) <= 1 ? 1 : H, Ae = 32 + (l[t + 4 >> 2] << 3) | 0, ee = P(-N);;) {
										for (U = V + (((0 | m) >= 20 ? 20 : m) << 1) | 0, f = 0;;) {
											if ((0 | (g = Ae - (l[t + 20 >> 2] + B(l[t + 28 >> 2]) | 0) | 0)) >= 15) {
												g = k[0 | U] << 7, X = k[U + 1 | 0] << 6, u = 0;
												r: {
													A: {
														i: {
															f: {
																if (p = l[t + 28 >> 2] >>> 15 | 0, l[t + 36 >> 2] = p, (E = (p = 32768 + (v[t + 32 >> 2] / (p >>> 0) ^ -1) | 0) >>> 0 <= 32768 ? p : 0) >>> 0 < g >>> 0) p = g, g = 0;
																else {
																	p = 1 + ((u = h(16384 - X | 0, 32736 - g | 0)) >>> 15 | 0) | 0;
																	t: {
																		if (u >>> 0 < 32768) u = g, y = 1;
																		else for (y = 1;;) {
																			if (E >>> 0 < (u = (ie = p << 1) + g | 0) >>> 0) break t;
																			if (y = y + 1 | 0, p = 1 + ((ie = h(X, ie - 2 | 0)) >>> 15 | 0) | 0, g = u, !(ie >>> 0 > 32767)) break;
																		}
																		g = (g = u) + (-2 & (u = E - u | 0)) | 0, y = (u >>> 1 | 0) + y | 0;
																	}
																	if ((u = (X = (u = g + p | 0) >>> 0 > E >>> 0) ? g : u) >>> 0 >= 32768) break f;
																	if (u >>> 0 > E >>> 0) break i;
																	g = X ? 0 - y | 0 : y;
																}
																if ((p = (p = u + p | 0) >>> 0 >= 32768 ? 32768 : p) >>> 0 <= E >>> 0) break A;
																Or(t, u, p, 32768), u = g;
																break r;
															}
															mr(6986, 3831, 128), b();
														}
														mr(2089, 3831, 130), b();
													}
													mr(11271, 3831, 131), b();
												}
											} else (0 | g) >= 2 ? u = (u = Fr(t, 34e3, 2)) >> 1 ^ 0 - (1 & u) : (u = -1, 1 == (0 | g) && (u = 0 - Yr(t, 1) | 0));
											if (g = z + (h(l[o + 8 >> 2], f) + m << 2) | 0, N = d[g >> 2], E = g, $ = d[(g = (G + 8 | 0) + (f << 2) | 0) >> 2], ae = P(P(w * (N < P(-9) ? P(-9) : N)) + $), N = P(0 | u), d[E >> 2] = ae + N, d[g >> 2] = P(ee * N) + P($ + N), (0 | S) == (0 | (f = f + 1 | 0))) break;
										}
										if ((0 | C) == (0 | (m = m + 1 | 0))) break;
									}
									if (O = G + 16 | 0, O = U = s - (15 + (W << 2) & -16) | 0, g = !!(0 | Z) & (E = l[t + 4 >> 2] << 3) >>> 0 >= 1 + (u = (p = (l[t + 20 >> 2] + B(l[t + 28 >> 2]) | 0) - 32 | 0) + (f = J ? 2 : 4) | 0) >>> 0, m = 0, !(G = (0 | e) >= (0 | C)) && ((y = E - g | 0) >>> 0 >= u >>> 0 && (m = Yr(t, f), p = (l[t + 20 >> 2] + B(l[t + 28 >> 2]) | 0) - 32 | 0), l[U + (e << 2) >> 2] = m, (0 | C) != (0 | (f = e + 1 | 0)))) for (E = J ? 4 : 5, u = m; y >>> 0 >= p + E >>> 0 && (X = Yr(t, E), p = (l[t + 20 >> 2] + B(l[t + 28 >> 2]) | 0) - 32 | 0, m |= u ^= X), l[U + (f << 2) >> 2] = u, (0 | C) != (0 | (f = f + 1 | 0)););
									if (f = 0, g && k[0 | (u = 11840 + (Z << 3) + ((J << 2) + m) | 0)] != k[u + 2 | 0] && (f = Yr(t, 1) << 1), !G) {
										if (g = (J << 2) + f | 0, f = e, u = C - e & 3) for (p = 0, m = 11840 + (Z << 3) | 0; l[(E = U + (f << 2) | 0) >> 2] = n[m + (g + l[E >> 2] | 0) | 0], f = f + 1 | 0, (0 | u) != (0 | (p = p + 1 | 0)););
										if (!((-1 ^ e) + C >>> 0 < 3)) for (m = 11840 + (Z << 3) | 0; l[(u = U + (f << 2) | 0) >> 2] = n[m + (g + l[u >> 2] | 0) | 0], l[u + 4 >> 2] = n[m + (g + l[u + 4 >> 2] | 0) | 0], l[u + 8 >> 2] = n[m + (g + l[u + 8 >> 2] | 0) | 0], l[u + 12 >> 2] = n[m + (g + l[u + 12 >> 2] | 0) | 0], (0 | C) != (0 | (f = f + 4 | 0)););
									}
									if (Ae = 2, (0 | M) >= ((l[t + 20 >> 2] + B(l[t + 28 >> 2]) | 0) - 28 | 0) && (Ae = Fr(t, 39459, 5)), O = f = E = U - (u = 15 + (W << 2) & -16) | 0, oA(o, f, Z, H), y = 6, g = A << 6, O = m = f - u | 0, p = ZA(t), G) A = g;
									else for (f = e, A = g;;) {
										if (G = f + 1 | 0, X = f << 2, ((y << 3) + p | 0) >= (0 | A) || l[(V = E + X | 0) >> 2] <= 0 || (f = a[j + (f << 1) >> 1], u = a[j + (G << 1) >> 1], S = Yr(t, y), p = ZA(t), !S)) l[m + X >> 2] = 0;
										else {
											x = A, f = (A = h(H, u - f | 0) << Z) << 3;
											r: if ((0 | (A = x - (u = (0 | (A = (0 | A) <= 48 ? 48 : A)) > (0 | f) ? f : A) | 0)) <= (p + 8 | 0)) f = u;
											else if (f = u, !((0 | u) >= l[V >> 2])) for (;;) {
												if (S = Yr(t, 1), p = ZA(t), !S) break r;
												if (f = f + u | 0, (0 | (A = A - u | 0)) <= (p + 8 | 0)) break r;
												if (!(l[V >> 2] > (0 | f))) break;
											}
											l[m + X >> 2] = f, y = (0 | f) > 0 ? ((0 | y) <= 3 ? 3 : y) - 1 | 0 : y;
										}
										if ((0 | C) == (0 | (f = G))) break;
									}
									if (O = G = m - (15 + (W << 2) & -16) | 0, u = 5, (p + 48 | 0) <= (0 | A) && (u = Fr(t, 39463, 7)), p = g + (-1 ^ ZA(t)) | 0, f = 0, O = X = G - (A = 15 + (W << 2) & -16) | 0, O = j = X - A | 0, A = E, J ? (y = 0, E = 0, Z >>> 0 < 2 || (E = (y = (0 | p) >= (16 + (Z << 3) | 0)) ? 8 : 0)) : (y = 0, E = 0), ie = ce(x = o, e, C, m, A, u, Ee = s + 12 | 0, V = s + 8 | 0, p - E | 0, s + 4 | 0, X, G, j, H, Z, t, 0, 0, 0), (0 | (A = e)) < (0 | C)) for (p = (0 | H) <= 1 ? 1 : H;;) {
										if (m = 0, (0 | (u = l[(V = G + (A << 2) | 0) >> 2])) > 0) for (; u = aA(t, u), S = z + (h(l[o + 8 >> 2], m) + A << 2) | 0, N = P(P(0 | u) + P(.5)), u = l[V >> 2], d[S >> 2] = d[S >> 2] + P(P(P(N * P(1 << 14 - u)) * P(6103515625e-14)) + P(-.5)), (0 | p) != (0 | (m = m + 1 | 0)););
										if ((0 | C) == (0 | (A = A + 1 | 0))) break;
									}
									if (A = (((0 | q) / 2 | 0) - L << 2) - -8192 | 0, re >>> 0 >= 3) for (re = 2147483644 & K, m = 0; vr(x = V = l[(u = f << 2) + (p = s + 24 | 0) >> 2], x + (V = L << 2) | 0, A), vr(S = l[p + (4 | u) >> 2], V + S | 0, A), vr(S = l[p + (8 | u) >> 2], V + S | 0, A), vr(u = l[p + (12 | u) >> 2], u + V | 0, A), f = f + 4 | 0, (0 | re) != (0 | (m = m + 4 | 0)););
									if (u = 3 & K) for (p = 0; vr(m = l[(s + 24 | 0) + (f << 2) >> 2], m + (L << 2) | 0, A), f = f + 1 | 0, (0 | u) != (0 | (p = p + 1 | 0)););
									V = h(W, H), O = S = j - (V + 15 & -16) | 0, p = 0, re = S - (15 + (h(H, L) << 2) & -16) | 0, O = re, Be = 1 << Z, fe(0, o, e, C, re, 2 == (0 | H) ? re + (L << 2) | 0 : 0, S, 0, X, J ? Be : 0, Ae, l[s + 8 >> 2], l[s + 12 >> 2], U, g - E | 0, l[s + 4 >> 2], t, Z, ie, I + 40 | 0, 0, l[I + 36 >> 2], l[I + 32 >> 2]), y && (p = aA(t, 1)), g = (0 | H) <= 1 ? 1 : H;
									r: if (!((E = (0 | (A = e)) >= (0 | C)) | (0 | H) > (0 | (m = 32 + (M - (l[t + 20 >> 2] + B(l[t + 28 >> 2]) | 0) | 0) | 0)))) for (f = A;;) {
										if (!(l[(y = (u = f << 2) + G | 0) >> 2] > 7 | l[u + j >> 2])) {
											for (u = 0; U = aA(t, 1), Ae = z + (h(l[o + 8 >> 2], u) + f << 2) | 0, d[Ae >> 2] = d[Ae >> 2] + P(P(P(P(0 | U) + P(-.5)) * P(1 << 13 - l[y >> 2])) * P(6103515625e-14)), (0 | g) != (0 | (u = u + 1 | 0)););
											m = m - g | 0;
										}
										if ((0 | C) <= (0 | (f = f + 1 | 0))) break r;
										if (!((0 | m) >= (0 | H))) break;
									}
									r: if (!((0 | m) < (0 | H) | E)) for (;;) {
										if (!(l[(E = (f = A << 2) + G | 0) >> 2] > 7) && (u = 0, 1 == l[f + j >> 2])) {
											for (; f = aA(t, 1), y = z + (h(l[o + 8 >> 2], u) + A << 2) | 0, d[y >> 2] = d[y >> 2] + P(P(P(P(0 | f) + P(-.5)) * P(1 << 13 - l[E >> 2])) * P(6103515625e-14)), (0 | g) != (0 | (u = u + 1 | 0)););
											m = m - g | 0;
										}
										if ((0 | C) <= (0 | (A = A + 1 | 0))) break r;
										if (!((0 | m) >= (0 | H))) break;
									}
									if (p && (p = l[I + 40 >> 2], (0 | (A = e)) < (0 | C))) for (j = (0 | (f = 1 << Z)) <= 1 ? 1 : f, Ae = (0 | H) <= 1 ? 1 : H, ie = 3 == (0 | Z), me = 31 == (0 | Z);;) {
										for (u = l[o + 32 >> 2], Qe = -2 & (E = (g = a[u + ((f = A + 1 | 0) << 1) >> 1]) - (u = a[(he = A << 1) + u >> 1]) | 0), De = 1 & E, Pe = E << Z, $ = P(P(1) / P(Q(+(0 | Pe)))), ee = P(P(_e(.6931471805599453 * +P(P((l[X + (A << 2) >> 2] + 1 >>> 0) / (E >>> 0) >>> Z | 0) * P(-.125)))) * P(.5)), ye = h(A, H), Ie = -1 ^ u, u = 0, ke = 0 - g | 0;;) {
											if (m = l[o + 8 >> 2], g = h(m, u) + A << 2, w = d[g + F >> 2], Y = d[g + T >> 2], 1 == (0 | H) && (w = w > (N = d[(m = A + m << 2) + F >> 2]) ? w : N, Y = (N = d[m + T >> 2]) < Y ? Y : N), We = _e(-.6931471805599453 * +((w = P(d[g + z >> 2] - (w > Y ? Y : w))) < P(0) ? P(0) : w)), !me) {
												for (G = (re + (h(u, L) << 2) | 0) + (a[he + l[o + 32 >> 2] >> 1] << Z << 2) | 0, x = S + (u + ye | 0) | 0, w = P(We), w = P(w + w), w = ie ? P(w * P(1.4142135381698608)) : w, w = P($ * (w > ee ? ee : w)), N = P(-w), m = 0, g = 0;;) {
													if (m = (y = k[0 | x] >>> g & 1) ? m : 1, !((0 | E) <= 0 | y)) {
														if (y = 0, m = 0, (0 | ke) != (0 | Ie)) for (; p = h(p, 1664525) + 1013904223 | 0, d[G + ((y << Z) + g << 2) >> 2] = 32768 & p ? w : N, p = h(p, 1664525) + 1013904223 | 0, d[G + (((1 | y) << Z) + g << 2) >> 2] = 32768 & p ? w : N, y = y + 2 | 0, (0 | Qe) != (0 | (m = m + 2 | 0)););
														m = 1, De && (p = h(p, 1664525) + 1013904223 | 0, d[G + ((y << Z) + g << 2) >> 2] = 32768 & p ? w : N);
													}
													if ((0 | j) == (0 | (g = g + 1 | 0))) break;
												}
												m && kr(G, Pe, P(1));
											}
											if ((0 | Ae) == (0 | (u = u + 1 | 0))) break;
										}
										if ((0 | C) == (0 | (A = f))) break;
									}
									if (g = (0 | C) < (0 | pe) ? C : pe, f = 0, R & (0 | V) > 0) {
										if (A = 0, p = 0, V >>> 0 >= 8) for (E = -8 & V, m = 0; l[(u = p << 2) + z >> 2] = -1042284544, l[z + (4 | u) >> 2] = -1042284544, l[z + (8 | u) >> 2] = -1042284544, l[z + (12 | u) >> 2] = -1042284544, l[z + (16 | u) >> 2] = -1042284544, l[z + (20 | u) >> 2] = -1042284544, l[z + (24 | u) >> 2] = -1042284544, l[z + (28 | u) >> 2] = -1042284544, p = p + 8 | 0, (0 | E) != (0 | (m = m + 8 | 0)););
										if (u = 7 & V) for (; l[z + (p << 2) >> 2] = -1042284544, p = p + 1 | 0, (0 | u) != (0 | (A = A + 1 | 0)););
									}
									for (Ye(o, re, s + 16 | 0, z, e, g, H, c, J, Z, l[I + 16 >> 2], ne); u = (0 | (A = l[I + 60 >> 2])) <= 15 ? 15 : A, l[I + 60 >> 2] = u, g = (0 | (A = l[I + 64 >> 2])) <= 15 ? 15 : A, l[I + 64 >> 2] = g, Ue(A = l[(s + 16 | 0) + (f << 2) >> 2], A, g, u, l[o + 44 >> 2], d[I + 72 >> 2], d[I + 68 >> 2], l[I + 80 >> 2], l[I + 76 >> 2], l[o + 60 >> 2], q), Z && Ue(A = A + ((u = l[o + 44 >> 2]) << 2) | 0, A, l[I + 60 >> 2], r, L - u | 0, d[I + 68 >> 2], D, l[I + 76 >> 2], de, l[o + 60 >> 2], q), (0 | K) != (0 | (f = f + 1 | 0)););
									l[I + 64 >> 2] = l[I + 60 >> 2], w = d[I + 68 >> 2], d[I + 68 >> 2] = D, d[I + 72 >> 2] = w, A = l[I + 76 >> 2], l[I + 76 >> 2] = de, l[I + 80 >> 2] = A, l[I + 60 >> 2] = r, Z && (l[I + 80 >> 2] = de, d[I + 72 >> 2] = D, l[I + 64 >> 2] = r), 1 == (0 | H) && Ke((r = W << 2) + z | 0, z, r), r = W << 1;
									r: {
										A: if (J) {
											if ((0 | W) <= 0) break r;
											if (f = 1 & (A = (0 | r) <= 1 ? 1 : r), Z = 0, (0 | r) >= 2) for (g = 2147483646 & A, u = 0; w = d[(m = (A = Z << 2) + T | 0) >> 2], D = d[A + z >> 2], d[m >> 2] = w < D ? w : D, w = d[(m = (A |= 4) + T | 0) >> 2], D = d[A + z >> 2], d[m >> 2] = w < D ? w : D, Z = Z + 2 | 0, (0 | g) != (0 | (u = u + 2 | 0)););
											if (!f) break A;
											w = d[(f = (A = Z << 2) + T | 0) >> 2], D = d[A + z >> 2], d[f >> 2] = w < D ? w : D;
										} else Ke(F, T, A = W << 3), Ke(T, z, A);
										if (!((0 | W) <= 0)) {
											if (A = Be + l[I + 52 >> 2] | 0, w = P((0 | A) > 160 ? .1600000113248825 : P(0 | A) * P(.0010000000474974513)), f = 1 & (A = (0 | r) <= 1 ? 1 : r), Z = 0, (0 | r) >= 2) for (A &= 2147483646, u = 0; D = P(w + d[(g = (r = Z << 2) + _ | 0) >> 2]), N = d[r + z >> 2], d[g >> 2] = D < N ? D : N, D = P(w + d[(g = (r |= 4) + _ | 0) >> 2]), N = d[r + z >> 2], d[g >> 2] = D < N ? D : N, Z = Z + 2 | 0, (0 | A) != (0 | (u = u + 2 | 0)););
											f && (w = P(w + d[(A = (r = Z << 2) + _ | 0) >> 2]), D = d[r + z >> 2], d[A >> 2] = w < D ? w : D);
										}
									}
									if (!((0 | e) <= 0)) {
										if (p = 0, Z = 0, e >>> 0 >= 4) for (u = -4 & e, A = 0; l[(r = Z << 2) + z >> 2] = 0, l[r + F >> 2] = -1042284544, l[r + T >> 2] = -1042284544, l[(f = 4 | r) + z >> 2] = 0, l[f + F >> 2] = -1042284544, l[f + T >> 2] = -1042284544, l[(f = 8 | r) + z >> 2] = 0, l[f + F >> 2] = -1042284544, l[f + T >> 2] = -1042284544, l[(r |= 12) + z >> 2] = 0, l[r + F >> 2] = -1042284544, l[r + T >> 2] = -1042284544, Z = Z + 4 | 0, (0 | u) != (0 | (A = A + 4 | 0)););
										if (A = 3 & e) for (; l[(r = Z << 2) + z >> 2] = 0, l[r + F >> 2] = -1042284544, l[r + T >> 2] = -1042284544, Z = Z + 1 | 0, (0 | A) != (0 | (p = p + 1 | 0)););
									}
									if (!(f = (0 | C) >= (0 | W))) {
										if (Z = C, A = W - C & 3) for (u = 0; l[(r = Z << 2) + z >> 2] = 0, l[r + F >> 2] = -1042284544, l[r + T >> 2] = -1042284544, Z = Z + 1 | 0, (0 | A) != (0 | (u = u + 1 | 0)););
										if (!(W + (-1 ^ C) >>> 0 < 3)) for (; l[(r = Z << 2) + z >> 2] = 0, l[r + F >> 2] = -1042284544, l[r + T >> 2] = -1042284544, l[(A = r + 4 | 0) + z >> 2] = 0, l[A + F >> 2] = -1042284544, l[A + T >> 2] = -1042284544, l[(A = r + 8 | 0) + z >> 2] = 0, l[A + F >> 2] = -1042284544, l[A + T >> 2] = -1042284544, l[(r = r + 12 | 0) + z >> 2] = 0, l[r + F >> 2] = -1042284544, l[r + T >> 2] = -1042284544, (0 | W) != (0 | (Z = Z + 4 | 0)););
									}
									if (!((0 | e) <= 0)) {
										if (Z = 0, 1 != (0 | e)) for (A = -2 & e, u = 0; l[(r = Z + W << 2) + z >> 2] = 0, l[r + F >> 2] = -1042284544, l[r + T >> 2] = -1042284544, l[(r = W + (1 | Z) << 2) + z >> 2] = 0, l[r + F >> 2] = -1042284544, l[r + T >> 2] = -1042284544, Z = Z + 2 | 0, (0 | A) != (0 | (u = u + 2 | 0)););
										1 & e && (l[(e = Z + W << 2) + z >> 2] = 0, l[e + F >> 2] = -1042284544, l[e + T >> 2] = -1042284544);
									}
									if (!f && (e = C + 1 | 0, W - C & 1 && (l[(r = C + W << 2) + z >> 2] = 0, l[r + F >> 2] = -1042284544, l[r + T >> 2] = -1042284544, C = e), (0 | e) != (0 | W))) for (; l[(e = C + W << 2) + z >> 2] = 0, l[e + F >> 2] = -1042284544, l[e + T >> 2] = -1042284544, l[(e = e + 4 | 0) + z >> 2] = 0, l[e + F >> 2] = -1042284544, l[e + T >> 2] = -1042284544, (0 | W) != (0 | (C = C + 2 | 0)););
									l[I + 40 >> 2] = l[t + 28 >> 2], Me(s + 16 | 0, i, L, c, l[I + 16 >> 2], o + 16 | 0, I + 84 | 0), l[I + 52 >> 2] = 0, y = -3, (0 | M) >= ((l[t + 20 >> 2] + B(l[t + 28 >> 2]) | 0) - 32 | 0) && (l[t + 44 >> 2] && (l[I + 44 >> 2] = 1), y = (0 | L) / l[I + 16 >> 2] | 0);
								} else {
									if (r = 0, C = 0, O = g = O - 4320 | 0, e = I + 92 | 0, K = 0 - L | 0, t = 1 & (H = (0 | (u = l[I + 8 >> 2])) <= 1 ? 1 : u), m = l[I >> 2], A = (f = l[m + 4 >> 2]) + 2048 | 0, R = l[m + 32 >> 2], z = l[m + 8 >> 2], M = H - 1 | 0) for (p = 2147483646 & H; E = r << 2, G = g + 4312 | 0, y = e + (h(r, A) << 2) | 0, l[E + G >> 2] = y, x = y, y = K << 2, l[(X = E) + (E = g + 4304 | 0) >> 2] = (x + y | 0) - -8192, x = G, W = (G = 1 | r) << 2, G = e + (h(A, G) << 2) | 0, l[x + W >> 2] = G, l[E + W >> 2] = (y + G | 0) - -8192, r = r + 2 | 0, (0 | p) != (0 | (C = C + 2 | 0)););
									if (t && (t = r << 2, r = e + (h(r, A) << 2) | 0, l[t + (g + 4312 | 0) >> 2] = r, l[t + (g + 4304 | 0) >> 2] = (r + (K << 2) | 0) - -8192), ne = e + (h(A, u) << 2) | 0, (e = l[I + 20 >> 2]) | (0 | (U = l[I + 52 >> 2])) > 39 | l[I + 56 >> 2]) {
										if (T = (p = ne + h(u, 96) | 0) + (y = z << 3) | 0, W = l[m + 12 >> 2], C = l[I + 24 >> 2], A = ((f >>> 1 | 0) - L << 2) - -8192 | 0, f = g - (15 + (h(u, L) << 2) & -16) | 0, O = f, r = 0, M >>> 0 >= 3) for (F = 2147483644 & H, t = 0; vr(x = G = l[(M = r << 2) + (E = g + 4312 | 0) >> 2], x + (G = L << 2) | 0, A), vr(K = l[E + (4 | M) >> 2], G + K | 0, A), vr(K = l[E + (8 | M) >> 2], G + K | 0, A), vr(M = l[E + (12 | M) >> 2], G + M | 0, A), r = r + 4 | 0, (0 | F) != (0 | (t = t + 4 | 0)););
										if (t = 3 & H) for (; vr(M = l[(g + 4312 | 0) + (r << 2) >> 2], M + (L << 2) | 0, A), r = r + 1 | 0, (0 | t) != (0 | (J = J + 1 | 0)););
										for (M = y + (y + T | 0) | 0, E = (0 | C) < (0 | W) ? C : W, w = P(U ? .5 : 1.5), W = C - e & 1, t = 0, T = (0 | (A = e + 1 | 0)) == (0 | C);;) {
											if (!((0 | e) >= (0 | C) || (G = h(t, z), r = e, W && (y = (r = e + G << 2) + p | 0, D = d[r + M >> 2], N = P(d[y >> 2] - w), d[y >> 2] = D > N ? D : N, r = A), T))) for (; F = (y = r + G << 2) + p | 0, D = d[y + M >> 2], N = P(d[F >> 2] - w), d[F >> 2] = D > N ? D : N, F = (y = y + 4 | 0) + p | 0, D = d[y + M >> 2], N = P(d[F >> 2] - w), d[F >> 2] = D > N ? D : N, (0 | C) != (0 | (r = r + 2 | 0)););
											if ((0 | H) == (0 | (t = t + 1 | 0))) break;
										}
										if (M = (0 | e) > (0 | E) ? e : E, A = l[I + 40 >> 2], (0 | u) > 0) for (t = 0;;) {
											if ((0 | e) < (0 | E)) for (y = h(t, L), C = e;;) {
												if (G = y + ((z = a[R + (C << 1) >> 1]) << Z) | 0, r = 0, (0 | (z = a[R + ((C = C + 1 | 0) << 1) >> 1] - z << Z)) > 0) for (; A = h(A, 1664525) + 1013904223 | 0, d[f + (r + G << 2) >> 2] = A >> 20, (0 | z) != (0 | (r = r + 1 | 0)););
												if (kr(f + (G << 2) | 0, z, P(1)), (0 | C) == (0 | M)) break;
											}
											if ((0 | u) == (0 | (t = t + 1 | 0))) break;
										}
										l[I + 40 >> 2] = A, Ye(m, f, g + 4304 | 0, p, e, M, u, u, 0, Z, l[I + 16 >> 2], 0);
									} else for (U ? (u = l[I + 48 >> 2], ze = P(.800000011920929)) : (Te(g + 4312 | 0, e = g + 112 | 0, 2048, u, r = l[I + 36 >> 2]), we(g + 1552 | 0, e, 1328, 620, g), u = 720 - l[g >> 2] | 0, l[I + 48 >> 2] = u, ze = P(1)), de = 1073741822 & (e = (0 | (J = (R = (0 | (e = u << 1)) >= 1024 ? 1024 : e) >> 1)) <= 1 ? 1 : J), S = 1 & e, O = e = X = g - (15 + (f << 2) & -16) | 0, z = 4304 + (g - (V = R << 2) | 0) | 0, pe = -2 & f, Ae = 1 & f, ie = (0 | f) / 2 | 0, Be = -4 & (M = f + L | 0), re = 3 & M, me = M << 2, Qe = 8192 - (he = L << 2) | 0, De = (G = 2048 - L | 0) << 2, ye = 1024 + ((Pe = 1024 - u | 0) - L | 0) | 0, O = T = e - (V + 15 & -16) | 0, y = g + 208 | 0, F = l[m + 60 >> 2], Ie = M - 1 >>> 0 < 3, m = 0;;) {
										for (E = l[(g + 4312 | 0) + (m << 2) >> 2], r = 0; A = (e = r << 2) + E | 0, d[(t = g + 112 | 0) + e >> 2] = d[A + 4e3 >> 2], d[t + (4 | e) >> 2] = d[A + 4004 >> 2], d[t + (8 | e) >> 2] = d[A + 4008 >> 2], d[t + (12 | e) >> 2] = d[A + 4012 >> 2], 1048 != (0 | (r = r + 4 | 0)););
										if (U) r = h(m, 24);
										else {
											for (gr(y, g, F, f, 24, 1024), d[g >> 2] = d[g >> 2] * P(1.000100016593933), r = 1; w = d[(e = g + (r << 2) | 0) >> 2], D = P(0 | r), d[e >> 2] = P(P(P(w * P(-6400000711437315e-20)) * D) * D) + w, w = d[(A = g + ((e = r + 1 | 0) << 2) | 0) >> 2], D = P(0 | e), d[A >> 2] = P(P(P(w * P(-6400000711437315e-20)) * D) * D) + w, w = d[(A = g + ((e = r + 2 | 0) << 2) | 0) >> 2], D = P(0 | e), d[A >> 2] = P(P(P(w * P(-6400000711437315e-20)) * D) * D) + w, 25 != (0 | (r = r + 3 | 0)););
											qe(ne + ((r = h(m, 24)) << 2) | 0, g, 24);
										}
										t = ne + (r << 2) | 0, A = 0, C = 0, W = e = O;
										r: if ((0 | z) == (0 | T)) mr(1440, 3872, 150), b();
										else {
											for (O = e = e - 96 | 0; d[(r = A << 2) + e >> 2] = d[t + (24 + (-1 ^ A) << 2) >> 2], p = t + (24 - A << 2) | 0, d[e + (4 | r) >> 2] = d[p - 8 >> 2], d[e + (8 | r) >> 2] = d[p - 12 >> 2], d[e + (12 | r) >> 2] = d[p - 16 >> 2], A = A + 4 | 0, 24 != (0 | (C = C + 4 | 0)););
											if (C = 0, (0 | R) < 4) break r;
											for (j = R - 3 | 0;;) {
												for (A = 12 + (r = (p = (q = C << 2) + z | 0) - 96 | 0) | 0, w = d[r + 8 >> 2], D = d[r + 4 >> 2], N = d[r >> 2], Y = d[p >> 2], te = d[(_ = (3 | C) << 2) + z >> 2], ge = d[(ke = (2 | C) << 2) + z >> 2], ve = d[(x = (1 | C) << 2) + z >> 2], r = e, p = 0; le = d[r + 12 >> 2], ae = d[A + 12 >> 2], oe = d[r + 8 >> 2], $ = d[A + 8 >> 2], se = d[r + 4 >> 2], ee = d[A + 4 >> 2], ue = d[r >> 2], be = d[A >> 2], te = P(P(le * ae) + P(P(oe * $) + P(P(se * ee) + P(P(ue * be) + te)))), ge = P(P(le * $) + P(P(oe * ee) + P(P(se * be) + P(P(ue * w) + ge)))), ve = P(P(le * ee) + P(P(oe * be) + P(P(se * w) + P(P(ue * D) + ve)))), Y = P(P(le * be) + P(P(oe * w) + P(P(se * D) + P(P(ue * N) + Y)))), A = A + 16 | 0, r = r + 16 | 0, N = ee, w = ae, D = $, (0 | (p = p + 4 | 0)) < 21;);
												if (d[T + q >> 2] = Y, d[T + x >> 2] = ve, d[T + ke >> 2] = ge, d[T + _ >> 2] = te, !((0 | j) > (0 | (C = C + 4 | 0)))) break;
											}
										}
										if ((0 | C) < (0 | R)) for (;;) {
											for (w = d[(j = C << 2) + z >> 2], A = 0, p = 0, r = C - 24 | 0; w = P(P(d[e + ((q = 1 | A) << 2) >> 2] * d[z + (r + q << 2) >> 2]) + P(P(d[e + (A << 2) >> 2] * d[z + (r + A << 2) >> 2]) + w)), A = A + 2 | 0, 24 != (0 | (p = p + 2 | 0)););
											if (d[T + j >> 2] = w, (0 | R) == (0 | (C = C + 1 | 0))) break;
										}
										if (O = W, Ke(z, T, V), (0 | u) <= 0) Y = P(1), w = P(1);
										else {
											if (w = P(1), r = 0, Y = P(1), A = 0, (0 | R) >= 4) for (; D = d[4096 + (y + ((e = 1 | r) - R << 2) | 0) >> 2], N = P(D * D), D = d[4096 + (y + (r - R << 2) | 0) >> 2], w = P(N + P(P(D * D) + w)), D = d[4096 + (y + (e - J << 2) | 0) >> 2], N = P(D * D), D = d[4096 + (y + (r - J << 2) | 0) >> 2], Y = P(N + P(P(D * D) + Y)), r = r + 2 | 0, (0 | de) != (0 | (A = A + 2 | 0)););
											S && (D = d[4096 + (y + (r - R << 2) | 0) >> 2], w = P(P(D * D) + w), D = d[4096 + (y + (r - J << 2) | 0) >> 2], Y = P(P(D * D) + Y));
										}
										if (p = vr(E, E + he | 0, De), q = (0 | M) <= 0) Y = P(0);
										else for (D = P(Q(P((w > Y ? Y : w) / w))), w = P(ze * D), Y = P(0), A = 0, r = 0; w = P(w * ((e = (0 | r) < (0 | u)) ? P(1) : D)), e = r - (e ? 0 : u) | 0, d[p + (A + G << 2) >> 2] = w * d[y + (e + Pe << 2) >> 2], r = e + 1 | 0, N = d[p + (e + ye << 2) >> 2], Y = P(P(N * N) + Y), (0 | M) != (0 | (A = A + 1 | 0)););
										for (A = 0; d[g + (A << 2) >> 2] = d[p + (2047 - (A + L | 0) << 2) >> 2], d[g + ((e = 1 | A) << 2) >> 2] = d[p + (2047 - (e + L | 0) << 2) >> 2], d[g + ((e = 2 | A) << 2) >> 2] = d[p + (2047 - (e + L | 0) << 2) >> 2], d[g + ((e = 3 | A) << 2) >> 2] = d[p + (2047 - (e + L | 0) << 2) >> 2], 24 != (0 | (A = A + 4 | 0)););
										for (E = (ke = p - -8192 | 0) + (K << 2) | 0, r = t, t = 0, x = e = O, O = A = e - 96 | 0, O = W = A - (15 + ((e = M + 24 | 0) << 2) & -16) | 0, C = 0; d[(j = C << 2) + A >> 2] = d[r + (24 + (-1 ^ C) << 2) >> 2], _ = r + (24 - C << 2) | 0, d[A + (4 | j) >> 2] = d[_ - 8 >> 2], d[A + (8 | j) >> 2] = d[_ - 12 >> 2], d[A + (12 | j) >> 2] = d[_ - 16 >> 2], 24 != (0 | (C = C + 4 | 0)););
										for (C = 0; d[(j = C << 2) + W >> 2] = -d[g + (24 + (-1 ^ C) << 2) >> 2], d[W + (4 | j) >> 2] = -d[88 + (g + (0 - C << 2) | 0) >> 2], 24 != (0 | (C = C + 2 | 0)););
										if ((0 | e) > 24 && hr(W + 96 | 0, 0, e - 24 << 2), (0 | M) >= 4) for (Ee = M - 3 | 0;;) {
											for (C = 12 + (e = (j = t << 2) + W | 0) | 0, w = d[e + 8 >> 2], D = d[e + 4 >> 2], N = d[e >> 2], te = d[E + j >> 2], ge = d[E + (Ze = (3 | t) << 2) >> 2], ve = d[E + (Ge = (2 | t) << 2) >> 2], le = d[E + (Ne = (1 | t) << 2) >> 2], e = A, _ = 0; oe = d[e + 12 >> 2], ae = d[C + 12 >> 2], se = d[e + 8 >> 2], $ = d[C + 8 >> 2], ue = d[e + 4 >> 2], ee = d[C + 4 >> 2], be = d[e >> 2], Ce = d[C >> 2], ge = P(P(oe * ae) + P(P(se * $) + P(P(ue * ee) + P(P(be * Ce) + ge)))), ve = P(P(oe * $) + P(P(se * ee) + P(P(ue * Ce) + P(P(be * w) + ve)))), le = P(P(oe * ee) + P(P(se * Ce) + P(P(ue * w) + P(P(be * D) + le)))), te = P(P(oe * Ce) + P(P(se * w) + P(P(ue * D) + P(P(be * N) + te)))), C = C + 16 | 0, e = e + 16 | 0, N = ee, w = ae, D = $, (0 | (_ = _ + 4 | 0)) < 21;);
											if (d[(e = W + (t + 24 << 2) | 0) >> 2] = -te, d[E + j >> 2] = te, w = P(le - P(te * d[r >> 2])), d[e + 4 >> 2] = -w, d[E + Ne >> 2] = w, D = P(P(ve - P(w * d[r >> 2])) - P(te * d[r + 4 >> 2])), d[e + 8 >> 2] = -D, d[E + Ge >> 2] = D, w = P(P(P(ge - P(D * d[r >> 2])) - P(w * d[r + 4 >> 2])) - P(te * d[r + 8 >> 2])), d[e + 12 >> 2] = -w, d[E + Ze >> 2] = w, !((0 | Ee) > (0 | (t = t + 4 | 0)))) break;
										}
										if ((0 | t) < (0 | M)) for (;;) {
											for (w = d[(r = t << 2) + E >> 2], C = 0, e = 0; j = 1 | C, w = P(P(w - P(d[A + (C << 2) >> 2] * d[W + (t + C << 2) >> 2])) - P(d[A + (j << 2) >> 2] * d[W + (t + j << 2) >> 2])), C = C + 2 | 0, 24 != (0 | (e = e + 2 | 0)););
											if (d[W + (t + 24 << 2) >> 2] = w, d[r + E >> 2] = w, (0 | M) == (0 | (t = t + 1 | 0))) break;
										}
										for (C = 0, r = 0; d[(e = C << 2) + g >> 2] = d[E + (M + (-1 ^ C) << 2) >> 2], A = E + (M - C << 2) | 0, d[g + (4 | e) >> 2] = d[A - 8 >> 2], d[g + (8 | e) >> 2] = d[A - 12 >> 2], d[g + (12 | e) >> 2] = d[A - 16 >> 2], C = C + 4 | 0, 24 != (0 | (r = r + 4 | 0)););
										O = x;
										r: {
											A: {
												if (!q) {
													if (w = P(0), r = 0, A = 0, C = 0, !Ie) for (; D = d[p + (G + (3 | A) << 2) >> 2], $ = P(D * D), D = d[p + (G + (2 | A) << 2) >> 2], ae = P(D * D), D = d[p + (G + (1 | A) << 2) >> 2], N = P(D * D), D = d[p + (A + G << 2) >> 2], w = P($ + P(ae + P(N + P(P(D * D) + w)))), A = A + 4 | 0, (0 | Be) != (0 | (C = C + 4 | 0)););
													if (re) for (; D = d[p + (A + G << 2) >> 2], w = P(P(D * D) + w), A = A + 1 | 0, (0 | re) != (0 | (r = r + 1 | 0)););
													if (P(w * P(.20000000298023224)) < Y) break A;
													if (q) break r;
													hr(p + Qe | 0, 0, me);
													break r;
												}
												if (w = P(0), !(Y > P(0))) break r;
											}
											if (w > Y) {
												if (D = P(Q(P(P(Y + P(1)) / P(w + P(1))))), !((0 | f) <= 0)) {
													if (w = P(P(1) - D), A = 0, r = 0, 1 != (0 | f)) for (; d[(e = p + (A + G << 2) | 0) >> 2] = P(P(1) - P(d[F + (A << 2) >> 2] * w)) * d[e >> 2], d[(t = p + ((e = 1 | A) + G << 2) | 0) >> 2] = P(P(1) - P(d[F + (e << 2) >> 2] * w)) * d[t >> 2], A = A + 2 | 0, (0 | pe) != (0 | (r = r + 2 | 0)););
													Ae && (d[(e = p + (A + G << 2) | 0) >> 2] = P(P(1) - P(d[F + (A << 2) >> 2] * w)) * d[e >> 2]);
												}
												if (A = f, !((0 | L) <= 0)) for (; d[(e = p + (A + G << 2) | 0) >> 2] = D * d[e >> 2], (0 | M) > (0 | (A = A + 1 | 0)););
											}
										}
										if (A = 0, Ue(X, ke, r = e = l[I + 60 >> 2], r, f, w = P(-d[I + 68 >> 2]), w, e = l[I + 76 >> 2], e, 0, 0), (0 | f) >= 2) for (; r = f + (-1 ^ A) << 2, d[((e = A << 2) + p | 0) - -8192 >> 2] = P(d[e + F >> 2] * d[r + X >> 2]) + P(d[r + F >> 2] * d[e + X >> 2]), (0 | ie) != (0 | (A = A + 1 | 0)););
										if ((0 | H) == (0 | (m = m + 1 | 0))) break;
									}
									e = U + (1 << Z) | 0, l[I + 52 >> 2] = (0 | e) >= 1e4 ? 1e4 : e, O = g + 4320 | 0, Me(s + 16 | 0, i, L, c, l[I + 16 >> 2], o + 16 | 0, I + 84 | 0), y = (0 | L) / l[I + 16 >> 2] | 0;
								}
							}
						}
						return O = s + 80 | 0, y;
					}
					function $(e, r, A, i, f, t, o, s) {
						var c, u, d = 0, w = 0, P = 0, p = 0, C = 0, m = 0, Q = 0, D = 0, y = 0, I = 0, E = 0, z = 0, Z = 0, G = 0, N = 0, W = 0, M = 0, T = 0, F = 0, H = 0, j = 0, L = 0, R = 0, V = 0, X = 0, Y = 0, x = 0, J = 0, K = 0, q = 0, _ = 0, $ = 0, ee = 0, re = 0, Ae = 0, ie = 0, fe = 0, te = 0, ne = 0, oe = 0, se = 0, ce = 0, be = 0, le = 0;
						O = c = O - 32 | 0, l[r + 68 >> 2] && (l[e + 4664 >> 2] = 1, l[e + 14728 >> 2] = 1), l[e + 5748 >> 2] = 0, l[e + 15812 >> 2] = 0;
						e: {
							r: {
								A: {
									i: {
										f: {
											t: {
												n: {
													a: {
														o: {
															s: {
																c: {
																	if (C = r, r) {
																		u: if ((0 | (r = l[C + 8 >> 2])) <= 23999) {
																			if (8e3 == (0 | r) | 12e3 == (0 | r)) break u;
																			if (16e3 != (0 | r)) break r;
																		} else {
																			if ((0 | r) <= 44099) {
																				if (24e3 == (0 | r) | 32e3 == (0 | r)) break u;
																				break r;
																			}
																			if (48e3 != (0 | r) && 44100 != (0 | r)) break r;
																		}
																		if (!(8e3 == (0 | (r = l[C + 20 >> 2])) | 16e3 == (0 | r)) & 12e3 != (0 | r)) break r;
																		if (!(8e3 == (0 | (w = l[C + 12 >> 2])) | 16e3 == (0 | w)) & 12e3 != (0 | w)) break r;
																		if (!(8e3 == (0 | (P = l[C + 16 >> 2])) | 16e3 == (0 | P)) & 12e3 != (0 | P) | r >>> 0 < P >>> 0 | r >>> 0 > w >>> 0) break r;
																		if (P >>> 0 > w >>> 0) break r;
																		u: {
																			b: switch ((r = l[C + 24 >> 2]) - 10 | 0) {
																				case 1:
																				case 2:
																				case 3:
																				case 4:
																				case 5:
																				case 6:
																				case 7:
																				case 8:
																				case 9: break c;
																				case 0:
																				case 10: break u;
																			}
																			if (40 != (0 | r) && 60 != (0 | r)) break c;
																		}
																		if (v[C + 32 >> 2] >= 101) break s;
																		if (v[C + 48 >> 2] >= 2) break o;
																		if (v[C + 52 >> 2] >= 2) break a;
																		if (v[C + 40 >> 2] >= 2) break n;
																		if ((r = l[C >> 2]) - 3 >>> 0 <= 4294967293) break t;
																		if ((w = l[C + 4 >> 2]) - 3 >>> 0 <= 4294967293) break f;
																		if (r >>> 0 < w >>> 0) break i;
																		if (v[C + 36 >> 2] >= 11) break A;
																		break e;
																	}
																	mr(4835, 3356, 41), b();
																}
																mr(11098, 3356, 69), b();
															}
															mr(11098, 3356, 73), b();
														}
														mr(11098, 3356, 77), b();
													}
													mr(11098, 3356, 81), b();
												}
												mr(11098, 3356, 85), b();
											}
											mr(11098, 3356, 89), b();
										}
										mr(11098, 3356, 93), b();
									}
									mr(11098, 3356, 97), b();
								}
								mr(11098, 3356, 101), b();
							}
							mr(11098, 3356, 62), b();
						}
						u = e + 10064 | 0, l[C + 88 >> 2] = 0, l[C + 4 >> 2] <= l[e + 20196 >> 2] || (Q = Gr(u, l[e + 5092 >> 2]), l[(r = e + 20144 | 0) >> 2] = 1, l[r + 4 >> 2] = 0, l[(r = e + 20136 | 0) >> 2] = 0, l[r + 4 >> 2] = 0, l[e + 20128 >> 2] = 0, l[(r = e + 20152 | 0) >> 2] = 1, l[r + 4 >> 2] = 16384, 2 == l[e + 20192 >> 2] && (Ke(e + 15840 | 0, e + 5776 | 0, 300), r = l[e + 4 >> 2], l[e + 10064 >> 2] = l[e >> 2], l[e + 10068 >> 2] = r)), (0 | (x = l[C + 24 >> 2])) == l[e + 4612 >> 2] ? q = (0 | (w = l[C + 4 >> 2])) != l[e + 20196 >> 2] : (w = l[C + 4 >> 2], q = 1), r = l[C >> 2], l[e + 20196 >> 2] = w, l[e + 20192 >> 2] = r, D = (0 | (P = h(i, 100))) / (0 | (r = l[C + 8 >> 2])) | 0;
						e: {
							r: {
								A: {
									i: if (o) {
										if (1 != (0 | D)) break e;
										if (2 == (0 | o) && (r = l[e + 28 >> 2], l[c + 24 >> 2] = l[e + 24 >> 2], l[c + 28 >> 2] = r, r = l[e + 20 >> 2], l[c + 16 >> 2] = l[e + 16 >> 2], l[c + 20 >> 2] = r, d = l[e + 4576 >> 2]), r = 0, !((0 | w) > 0)) {
											l[C + 24 >> 2] = 10, te = l[C + 36 >> 2], l[C + 36 >> 2] = 0;
											break i;
										}
										P = 2 != (0 | o);
										f: {
											for (; m = Gr(w = h(r, 10064) + e | 0, l[w + 5092 >> 2]), P || (Q = l[c + 20 >> 2], l[w + 16 >> 2] = l[c + 16 >> 2], l[w + 20 >> 2] = Q, Q = l[c + 28 >> 2], l[w + 24 >> 2] = l[c + 24 >> 2], l[w + 28 >> 2] = Q, l[w + 32 >> 2] = d), !m;) if ((0 | (r = r + 1 | 0)) >= (0 | (w = l[C + 4 >> 2]))) break f;
											mr(1557, 4393, 222), b();
										}
										if (x = l[C + 24 >> 2], l[C + 24 >> 2] = 10, te = l[C + 36 >> 2], Q = 0, l[C + 36 >> 2] = 0, (0 | w) <= 0) break i;
										if (P = 0, w >>> 0 >= 4) for (d = -4 & w, r = 0; m = h(P, 10064) + e | 0, l[m + 4680 >> 2] = 1, l[m + 4668 >> 2] = 0, m = h(1 | P, 10064) + e | 0, l[m + 4680 >> 2] = 1, l[m + 4668 >> 2] = 0, m = h(2 | P, 10064) + e | 0, l[m + 4680 >> 2] = 1, l[m + 4668 >> 2] = 0, m = h(3 | P, 10064) + e | 0, l[m + 4680 >> 2] = 1, l[m + 4668 >> 2] = 0, P = P + 4 | 0, (0 | d) != (0 | (r = r + 4 | 0)););
										if (!(r = 3 & w)) break i;
										for (; d = h(P, 10064) + e | 0, l[d + 4680 >> 2] = 1, l[d + 4668 >> 2] = 0, P = P + 1 | 0, (0 | r) != (0 | (Q = Q + 1 | 0)););
										Q = 0;
									} else {
										if ((0 | P) != (0 | h(r, D)) | (0 | i) < 0) break r;
										if (r = h(r, x), x = 0, (0 | r) < (0 | h(i, 1e3))) break A;
									}
									i: {
										f: {
											t: {
												if (!((0 | w) <= 0)) {
													for (w = 0;;) {
														P = 0, r = h(w, 10064) + e | 0, d = l[e + 20208 >> 2], m = 1 == (0 | w) ? l[e + 4576 >> 2] : 0, G = 0, l[r + 6076 >> 2] = l[C + 48 >> 2], l[r + 4676 >> 2] = l[C + 52 >> 2], Q = l[C + 8 >> 2], l[r + 4556 >> 2] = Q, l[r + 4564 >> 2] = l[C + 12 >> 2], l[r + 4568 >> 2] = l[C + 16 >> 2], l[r + 4572 >> 2] = l[C + 20 >> 2], l[r + 6088 >> 2] = l[C + 40 >> 2], l[r + 5752 >> 2] = l[C >> 2], p = l[C + 4 >> 2], l[r + 5760 >> 2] = w, l[r + 4536 >> 2] = d, l[r + 5756 >> 2] = p;
														n: a: {
															if (!(l[r + 4680 >> 2] | !l[r + 4668 >> 2])) {
																if (m = 0, (0 | Q) == l[r + 4560 >> 2]) break a;
																if ((0 | (d = l[r + 4576 >> 2])) <= 0) break a;
																m = Xe(r, d);
																break n;
															}
															(d = l[r + 4576 >> 2]) || (d = l[r + 32 >> 2]);
															o: if (d << 16) if (!((0 | (Q = h(d << 16 >> 16, 1e3))) > (0 | (y = l[r + 4556 >> 2])) | (0 | Q) > (0 | (p = l[r + 4564 >> 2]))) & (0 | Q) >= l[r + 4568 >> 2]) {
																if ((0 | (p = l[r + 24 >> 2])) >= 256 && (l[r + 28 >> 2] = 0), l[r + 4536 >> 2] | l[C + 64 >> 2]) {
																	s: {
																		if ((0 | (y = l[r + 4572 >> 2])) < (0 | Q)) {
																			c: {
																				u: {
																					if (l[r + 28 >> 2]) {
																						if (l[C + 64 >> 2]) break u;
																						if ((0 | p) > 0) break c;
																						break s;
																					}
																					if (l[r + 16 >> 2] = 0, l[r + 20 >> 2] = 0, l[r + 24 >> 2] = 256, !l[C + 64 >> 2]) break c;
																				}
																				l[r + 28 >> 2] = 0, d = 16 == (0 | d) ? 12 : 8;
																				break o;
																			}
																			l[r + 28 >> 2] = -2;
																			break o;
																		}
																		if ((0 | Q) < (0 | y)) {
																			if (l[C + 64 >> 2]) {
																				l[r + 16 >> 2] = 0, l[r + 20 >> 2] = 0, l[r + 24 >> 2] = 0, l[r + 28 >> 2] = 1, d = 8 == (0 | d) ? 12 : 16;
																				break o;
																			}
																			if (!l[r + 28 >> 2]) break s;
																			l[r + 28 >> 2] = 1;
																			break o;
																		}
																		if (l[r + 28 >> 2] >= 0) break o;
																		l[r + 28 >> 2] = 1;
																		break o;
																	}
																	l[C + 88 >> 2] = 1, Q = l[C + 56 >> 2], l[C + 56 >> 2] = Q - ((0 | h(Q, 5)) / (l[C + 24 >> 2] + 5 | 0) | 0);
																}
															} else d = (0 | ((0 | (d = (0 | p) > (0 | y) ? y : p)) > (0 | (Q = l[r + 4568 >> 2])) ? d : Q)) / 1e3 | 0;
															else d = (0 | ((0 | (d = l[r + 4572 >> 2])) < (0 | (Q = l[r + 4556 >> 2])) ? d : Q)) / 1e3 | 0;
															if (M = Xe(r, m = m || d), (0 | (d = l[C + 24 >> 2])) != l[r + 4612 >> 2]) {
																o: {
																	switch (d - 10 | 0) {
																		default:
																			if (40 == (0 | d) | 60 == (0 | d)) break o;
																			break;
																		case 0:
																		case 10: break o;
																		case 1:
																		case 2:
																		case 3:
																		case 4:
																		case 5:
																		case 6:
																		case 7:
																		case 8:
																		case 9:
																	}
																	G = -103;
																}
																o: if ((0 | d) <= 10) {
																	if (l[r + 5744 >> 2] = 1, Q = m << 16 >> 16, l[r + 4584 >> 2] = h(Q, d << 16 >> 16), l[r + 4580 >> 2] = 10 == (0 | d) ? 2 : 1, l[r + 4548 >> 2] = h(Q, 14), 8 == l[r + 4576 >> 2]) {
																		l[r + 4688 >> 2] = 12777;
																		break o;
																	}
																	l[r + 4688 >> 2] = 12765;
																} else l[r + 4580 >> 2] = 4, l[r + 5744 >> 2] = (d >>> 0) / 20, Q = m << 16 >> 16, l[r + 4584 >> 2] = h(Q, 20), l[r + 4548 >> 2] = h(Q, 24), 8 != l[r + 4576 >> 2] ? l[r + 4688 >> 2] = 12720 : l[r + 4688 >> 2] = 12754;
																l[r + 4608 >> 2] = 0, l[r + 4612 >> 2] = d;
															}
															o: {
																s: {
																	c: {
																		u: {
																			b: {
																				if (!(!(1 << m & 69888) | m >>> 0 > 16)) {
																					l: {
																						k: switch ((Q = l[r + 4580 >> 2]) - 2 | 0) {
																							case 0:
																							case 2: break l;
																						}
																						mr(7562, 3916, 242), b();
																					}
																					if ((0 | m) == l[r + 4576 >> 2]) {
																						if (l[r + 4584 >> 2] != (0 | h(Q, l[r + 4588 >> 2]))) break b;
																					} else l[r + 7168 >> 2] = 0, l[r + 7172 >> 2] = 0, l[r + 5748 >> 2] = 0, l[r + 5740 >> 2] = 0, l[r + 16 >> 2] = 0, l[r + 20 >> 2] = 0, l[r + 4608 >> 2] = 0, l[r + 7176 >> 2] = 0, hr(r + 148 | 0, 0, 4384), d = 10, n[r + 7168 | 0] = 10, l[r + 4664 >> 2] = 1, l[r + 4544 >> 2] = 100, l[r + 4576 >> 2] = m, n[r + 4541 | 0] = 0, l[r + 4492 >> 2] = 65536, l[r + 4476 >> 2] = 100, 8 != (0 | m) ? (p = (d = 12 == (0 | m)) ? 14184 : 16308, d = d ? 10 : 16, y = 4 == (0 | Q) ? 12720 : 12765) : (p = 14184, y = 4 == (0 | Q) ? 12754 : 12777), l[r + 4692 >> 2] = p, l[r + 4640 >> 2] = d, l[r + 4688 >> 2] = y, d = h(m, 5), l[r + 4588 >> 2] = d, l[r + 4596 >> 2] = m << 1, l[r + 4592 >> 2] = h(m, 20), l[r + 4552 >> 2] = h(m, 18), l[r + 4584 >> 2] = h(d, Q), l[r + 4684 >> 2] = 16 == (0 | m) ? 16480 : 12 == (0 | m) ? 16474 : 16465, l[r + 4548 >> 2] = h(m, 4 == (0 | Q) ? 24 : 14);
																					if ((y = l[C + 36 >> 2]) >>> 0 >= 11) break u;
																					switch (0 | y) {
																						case 0:
																							l[r + 4652 >> 2] = 52429, l[r + 4644 >> 2] = 0, l[r + 4648 >> 2] = 6, l[r + 4636 >> 2] = 12, l[r + 4660 >> 2] = 2, l[r + 4628 >> 2] = 1, l[r + 4632 >> 2] = 0;
																							break s;
																						case 1:
																							l[r + 4652 >> 2] = 49807, l[r + 4644 >> 2] = 1, l[r + 4648 >> 2] = 8, l[r + 4636 >> 2] = 14, l[r + 4660 >> 2] = 3, l[r + 4628 >> 2] = 1, l[r + 4632 >> 2] = 0;
																							break c;
																						case 2:
																							l[r + 4652 >> 2] = 52429, l[r + 4644 >> 2] = 0, l[r + 4648 >> 2] = 6, l[r + 4636 >> 2] = 12, l[r + 4660 >> 2] = 2, l[r + 4628 >> 2] = 2, l[r + 4632 >> 2] = 0;
																							break s;
																					}
																					if (y >>> 0 <= 3) {
																						l[r + 4652 >> 2] = 49807, l[r + 4644 >> 2] = 1, l[r + 4636 >> 2] = 14, l[r + 4660 >> 2] = 4, l[r + 4628 >> 2] = 2, l[r + 4632 >> 2] = 0;
																						break c;
																					}
																					if (y >>> 0 <= 5) {
																						l[r + 4652 >> 2] = 48497, l[r + 4644 >> 2] = 1, l[r + 4636 >> 2] = 16, l[r + 4660 >> 2] = 6, l[r + 4628 >> 2] = 2, l[r + 4632 >> 2] = 1, d = h(m, 5), l[r + 4600 >> 2] = d, p = h(m, 983), Q = 10;
																						break o;
																					}
																					if (d = h(m, 5), y >>> 0 <= 7) {
																						l[r + 4652 >> 2] = 47186, l[r + 4644 >> 2] = 1, l[r + 4648 >> 2] = 12, l[r + 4636 >> 2] = 20, l[r + 4660 >> 2] = 8, l[r + 4628 >> 2] = 3, l[r + 4632 >> 2] = 1, l[r + 4600 >> 2] = d, p = h(m, 983), Q = 12;
																						break o;
																					}
																					l[r + 4652 >> 2] = 45875, l[r + 4644 >> 2] = 2, l[r + 4648 >> 2] = 16, l[r + 4636 >> 2] = 24, l[r + 4660 >> 2] = 16, l[r + 4628 >> 2] = 4, l[r + 4632 >> 2] = 1, l[r + 4600 >> 2] = d, p = h(m, 983), Q = 16;
																					break o;
																				}
																				mr(7156, 3916, 241), b();
																			}
																			mr(2379, 3916, 302), b();
																		}
																		mr(9567, 3916, 315), b();
																	}
																	d = h(m, 5), l[r + 4600 >> 2] = d, p = 0, Q = 8;
																	break o;
																}
																d = h(m, 3), l[r + 4600 >> 2] = d, p = 0, Q = 6;
															}
															l[r + 4672 >> 2] = p, l[r + 4624 >> 2] = y, l[r + 4604 >> 2] = h(m, 5) + (d << 1), d = l[r + 4640 >> 2], l[r + 4648 >> 2] = (0 | d) > (0 | Q) ? Q : d, d = l[C + 32 >> 2], l[r + 4616 >> 2] = d, m = l[r + 6092 >> 2], Q = l[C + 44 >> 2], l[r + 6092 >> 2] = Q, Q && (d = m ? (0 | (d = 7 + (h(d >> 16, -13107) - (h(65535 & d, 13107) >>> 16 | 0) | 0) | 0)) <= 3 ? 3 : d : 7, l[r + 6096 >> 2] = d), m = G + M | 0, l[r + 4668 >> 2] = 1;
														}
														if (Q = m) break f;
														if (!(1 != (q | 0 != l[r + 4664 >> 2]) | l[e + 5744 >> 2] <= 0)) for (; l[4724 + (r + (P << 2) | 0) >> 2] = 0, (0 | (P = P + 1 | 0)) < l[e + 5744 >> 2];);
														if (l[r + 6080 >> 2] = l[r + 6076 >> 2], !((0 | (w = w + 1 | 0)) < (0 | (r = l[C + 4 >> 2])))) break;
													}
													if (Q = 0, 1 == (0 | r)) {
														P = l[e + 4576 >> 2];
														break t;
													}
												}
												if ((0 | (P = l[e + 4576 >> 2])) != l[e + 14640 >> 2]) break i;
											}
											se = (J = (0 | D) <= 1 ? 1 : D >>> 1 | 0) << 1, ce = J - 1 | 0, be = e + 10212 | 0, q = e + 17232 | 0, $ = e + 15164 | 0, K = e + 5100 | 0, y = e + 20128 | 0, ee = e + 15840 | 0, _ = e + 5776 | 0, ne = h(D, 10), re = h(ne, P), M = c - (15 + ((0 | h(re, l[e + 4556 >> 2])) / (0 | h(P, 1e3)) << 1) & -16) | 0, O = M, oe = e + 20180 | 0, Ae = e + 5096 | 0;
											t: {
												for (;;) {
													d = l[e + 5740 >> 2], r = l[e + 4584 >> 2] - d | 0, G = (0 | h(m = (0 | r) < (0 | re) ? r : re, l[e + 4556 >> 2])) / (0 | h(l[e + 4576 >> 2], 1e3)) | 0;
													n: {
														a: {
															o: {
																s: {
																	c: switch (l[C >> 2] - 1 | 0) {
																		case 1:
																			u: switch (l[C + 4 >> 2] - 1 | 0) {
																				case 1:
																					if (!(p = (0 | G) <= 0)) {
																						if (r = 0, P = 0, G >>> 0 >= 4) for (D = -4 & G, w = 0; a[M + (P << 1) >> 1] = g[(P << 2) + A >> 1], a[M + ((I = 1 | P) << 1) >> 1] = g[(I << 2) + A >> 1], a[M + ((I = 2 | P) << 1) >> 1] = g[(I << 2) + A >> 1], a[M + ((I = 3 | P) << 1) >> 1] = g[(I << 2) + A >> 1], P = P + 4 | 0, (0 | D) != (0 | (w = w + 4 | 0)););
																						if (w = 3 & G) for (; a[M + (P << 1) >> 1] = g[(P << 2) + A >> 1], P = P + 1 | 0, (0 | w) != (0 | (r = r + 1 | 0)););
																					}
																					if (l[e + 5748 >> 2] | 1 != l[e + 20200 >> 2] || Ke(ee, _, 300), r = Ir(_, 5100 + ((d << 1) + e | 0) | 0, M, G), l[e + 5740 >> 2] = m + l[e + 5740 >> 2], d = l[e + 15804 >> 2], w = l[e + 14648 >> 2] - d | 0, m = (0 | (P = h(l[e + 14640 >> 2], ne))) > (0 | w) ? w : P, Q = r + Q | 0, !p) {
																						if (r = 0, P = 0, G >>> 0 >= 4) for (p = -4 & G, w = 0; a[M + (P << 1) >> 1] = g[2 + ((P << 2) + A | 0) >> 1], a[M + ((D = 1 | P) << 1) >> 1] = g[2 + ((D << 2) + A | 0) >> 1], a[M + ((D = 2 | P) << 1) >> 1] = g[2 + ((D << 2) + A | 0) >> 1], a[M + ((D = 3 | P) << 1) >> 1] = g[2 + ((D << 2) + A | 0) >> 1], P = P + 4 | 0, (0 | p) != (0 | (w = w + 4 | 0)););
																						if (w = 3 & G) for (; a[M + (P << 1) >> 1] = g[2 + ((P << 2) + A | 0) >> 1], P = P + 1 | 0, (0 | w) != (0 | (r = r + 1 | 0)););
																					}
																					r = Ir(ee, 15164 + ((d << 1) + e | 0) | 0, M, G), l[e + 15804 >> 2] = m + l[e + 15804 >> 2], Q = r + Q | 0, P = l[e + 5740 >> 2];
																					break s;
																				case 0: break u;
																				default: break o;
																			}
																			if (!((0 | G) <= 0)) {
																				if (P = 0, 1 != (0 | G)) for (p = -2 & G, r = 0; w = a[2 + (w = (P << 2) + A | 0) >> 1] + a[w >> 1] | 0, a[M + (P << 1) >> 1] = (w >>> 1 | 0) + (1 & w), w = a[2 + (w = ((D = 1 | P) << 2) + A | 0) >> 1] + a[w >> 1] | 0, a[M + (D << 1) >> 1] = (1 & w) + (w >>> 1 | 0), P = P + 2 | 0, (0 | p) != (0 | (r = r + 2 | 0)););
																				1 & G && (r = a[2 + (r = (P << 2) + A | 0) >> 1] + a[r >> 1] | 0, a[M + (P << 1) >> 1] = (r >>> 1 | 0) + (1 & r));
																			}
																			if (Q = Ir(_, 5100 + ((d << 1) + e | 0) | 0, M, G) + Q | 0, !(l[e + 5748 >> 2] | 2 != l[e + 20200 >> 2] || (Q = Ir(ee, 15164 + ((l[e + 15804 >> 2] << 1) + e | 0) | 0, M, G) + Q | 0, (0 | (d = l[e + 4584 >> 2])) <= 0))) {
																				if (w = l[e + 15804 >> 2], p = l[e + 5740 >> 2], P = 0, 1 != (0 | d)) for (D = -2 & d, r = 0, z = 0; E = e + 15160 | 0, a[(I = (p + (P = r + 2 | 0) << 1) + Ae | 0) >> 1] = a[E + (P + w << 1) >> 1] + a[I >> 1] >>> 1, a[(I = ((r = r + 3 | 0) + p << 1) + Ae | 0) >> 1] = a[E + (r + w << 1) >> 1] + a[I >> 1] >>> 1, r = P, (0 | D) != (0 | (z = z + 2 | 0)););
																				1 & d && (a[(d = 5096 + (((r = P + 2 | 0) + p << 1) + e | 0) | 0) >> 1] = a[15160 + ((r + w << 1) + e | 0) >> 1] + a[d >> 1] >>> 1);
																			}
																			P = m + l[e + 5740 >> 2] | 0, l[e + 5740 >> 2] = P;
																			break s;
																		case 0: break c;
																		default: break o;
																	}
																	if (1 != l[C + 4 >> 2]) break o;
																	r = Ir(_, 5100 + ((d << 1) + e | 0) | 0, Ke(M, A, G << 1), G), P = m + l[e + 5740 >> 2] | 0, l[e + 5740 >> 2] = P, Q = r + Q | 0;
																}
																if (le = l[C >> 2], l[e + 20208 >> 2] = 0, r = 0, (0 | (d = l[e + 4584 >> 2])) > (0 | P)) break t;
																if ((0 | d) == (0 | P)) {
																	if (!(1 != (0 | (d = l[C + 4 >> 2])) & l[e + 15804 >> 2] != l[e + 14648 >> 2])) {
																		if (r = 0, l[e + 5748 >> 2] | o) break n;
																		if (p = 0, a[c + 14 >> 1] = 0, n[c + 14 | 0] = 0 - (256 >>> h(d, l[e + 5744 >> 2] + 1 | 0) | 0), cr(f, 0, c + 14 | 0, 8), I = l[f + 20 >> 2], L = l[f + 28 >> 2], (0 | (E = l[C + 4 >> 2])) <= 0) break a;
																		for (;;) {
																			m = h(p, 10064) + e | 0;
																			s: if ((0 | (d = l[m + 5744 >> 2])) > 0) {
																				if (z = 0, P = 0, r = 0, d >>> 0 >= 4) for (Z = -4 & d, w = 0; V = 3 | P, N = l[(D = m + 4724 | 0) + (P << 2) >> 2] << P | r, N |= l[D + ((r = 1 | P) << 2) >> 2] << r, r = 2 | P, r = l[D + (V << 2) >> 2] << V | N | l[D + (r << 2) >> 2] << r, P = P + 4 | 0, (0 | Z) != (0 | (w = w + 4 | 0)););
																				if (w = 3 & d) for (; r = l[4724 + (m + (P << 2) | 0) >> 2] << P | r, P = P + 1 | 0, (0 | w) != (0 | (z = z + 1 | 0)););
																				if (n[m + 4723 | 0] = (0 | r) > 0, !r | (0 | d) < 2) break s;
																				cr(f, r - 1 | 0, l[16416 + (d << 2) >> 2], 8), E = l[C + 4 >> 2];
																			} else n[m + 4723 | 0] = 0;
																			if (!((0 | E) > (0 | (p = p + 1 | 0)))) break;
																		}
																		break a;
																	}
																	mr(2477, 4393, 338), b();
																}
																mr(2614, 4393, 337), b();
															}
															mr(8767, 4393, 321), b();
														}
														if (w = 0, (0 | (P = l[e + 5744 >> 2])) > 0) for (;;) {
															if ((0 | E) > 0) {
																for (m = 34 + (y + h(w, 6) | 0) | 0, p = w - 1 | 0, D = w + y | 0, Z = 14788 + ((z = w << 2) + e | 0) | 0, r = 0; d = h(r, 10064) + e | 0, l[4724 + (d + z | 0) >> 2] && (r | 2 != (0 | E) || (iA(f, m), l[Z >> 2] || xA(f, n[D + 52 | 0])), w && (P = 2, l[4724 + (d + (p << 2) | 0) >> 2]) || (P = 0), je(d, f, w, 1, P), P = d + h(w, 36) | 0, ue(f, n[P + 6129 | 0], n[P + 6130 | 0], 6208 + (d + h(w, 320) | 0) | 0, l[d + 4584 >> 2]), E = l[C + 4 >> 2]), (0 | E) > (0 | (r = r + 1 | 0)););
																P = l[e + 5744 >> 2];
															}
															if (!((0 | (w = w + 1 | 0)) < (0 | P))) break;
														}
														if (P = 0, (0 | E) > 0) for (; r = h(P, 10064) + e | 0, l[r + 4724 >> 2] = 0, l[r + 4728 >> 2] = 0, l[r + 4732 >> 2] = 0, (0 | (P = P + 1 | 0)) < l[C + 4 >> 2];);
														r = B(l[f + 28 >> 2]) + (l[f + 20 >> 2] - (I + B(L) | 0) | 0) | 0;
													}
													if (2 == k[e + 4541 | 0]) {
														d = zA((0 | h(l[e + 4576 >> 2], 65536e3)) / l[e + 4544 >> 2] | 0), w = l[e + 4696 >> 2], P = zA(3932160), m = zA(3932160), p = l[e + 8 >> 2], D = d - P << 16 >> 16, w = (h(65532 & (P = 0 - (w << 2) | 0), w = w << 16 >> 16) >> 16) + h(w, P >> 16) | 0, d = (0 | (d = (0 | (d = (((d - (p >> 8) | 0) + h(D, w >> 16) | 0) + (h(d - m << 16 >> 16, 65535 & w) >> 16) | 0) - 2048 | 0)) < 0 ? h(d, 3) : d)) <= -51 ? -51 : d, d = h(a[e + 4532 >> 1], (0 | d) >= 51 ? 51 : d), l[e + 8 >> 2] = h(d >> 16, 6554) + p + (h(65535 & d, 6554) >>> 16), w = zA(60), P = zA(100), d = l[e + 8 >> 2];
														n: {
															a: {
																if (w << 8 > P << 8) {
																	if ((0 | d) > zA(60) << 8) {
																		d = zA(60) << 8;
																		break n;
																	}
																	if (l[e + 8 >> 2] >= zA(100) << 8) break a;
																	d = zA(100) << 8;
																	break n;
																}
																if ((0 | d) > zA(100) << 8) {
																	d = zA(100) << 8;
																	break n;
																}
																if (!(l[e + 8 >> 2] >= zA(60) << 8)) {
																	d = zA(60) << 8;
																	break n;
																}
															}
															d = l[e + 8 >> 2];
														}
														l[e + 8 >> 2] = d;
													}
													m = l[C + 24 >> 2], P = l[C + 28 >> 2], w = (0 | h(m, P)) / 1e3 | 0, o || (d = 0, (0 | r) < 10 || (d = r, (0 | (p = l[e + 20184 >> 2])) < 10 || (d = r + p >>> 1 | 0)), l[e + 20184 >> 2] = d, w = w - d | 0), d = (0 | w) / l[e + 5744 >> 2] | 0, r = h(d << 16 >> 16, 10 == (0 | m) ? 100 : 50) - (l[e + 20188 >> 2] << 1) | 0, o || (0 | (w = l[e + 5748 >> 2])) <= 0 || (r = ((l[e + 20184 >> 2] + h(d, w) - (l[f + 20 >> 2] + B(l[f + 28 >> 2])) << 1) + r | 0) - -64 | 0), w = (0 | P) >= 5e3 ? 5e3 : P, m = (0 | r) > (0 | (d = (0 | P) <= 5e3 ? 5e3 : P)) ? d : (0 | r) > (0 | w) ? r : w;
													n: if (2 != l[C + 4 >> 2]) l[e + 5096 >> 2] = l[e + 20132 >> 2], r = (l[e + 4584 >> 2] << 1) + Ae | 0, l[e + 20132 >> 2] = g[r >> 1] | g[r + 2 >> 1] << 16;
													else {
														if (w = l[e + 5748 >> 2], z = 20162 + (h(w, 6) + e | 0) | 0, W = l[e + 4532 >> 2], ie = l[C + 60 >> 2], E = l[e + 4576 >> 2], p = 0, D = r = O - 16 | 0, O = r, L = K - 4 | 0, I = l[e + 4584 >> 2], O = Z = V = D - (15 + ((r = I + 2 | 0) << 1) & -16) | 0, (0 | I) >= -1) for (P = (0 | r) <= 1 ? 1 : r; d = a[(H = (r = p << 1) - 4 | 0) + $ >> 1], T = (H = a[H + K >> 1]) + d | 0, a[r + L >> 1] = (T >>> 1 | 0) + (1 & T), N = r + V | 0, r = ((r = H - d | 0) >> 1) + (1 & r) | 0, a[N >> 1] = (0 | r) >= 32767 ? 32767 : r, (0 | P) != (0 | (p = p + 1 | 0)););
														if (H = w + oe | 0, r = l[y + 4 >> 2], a[L >> 1] = r, a[L + 2 >> 1] = r >>> 16, P = l[y + 8 >> 2], l[V >> 2] = P, d = (r = I << 1) + L | 0, l[y + 4 >> 2] = g[d >> 1] | g[d + 2 >> 1] << 16, d = r + V | 0, l[y + 8 >> 2] = g[d >> 1] | g[d + 2 >> 1] << 16, O = d = N = Z - (r = r + 15 & -16) | 0, p = 0, O = T = d - r | 0, (0 | I) <= 0) O = d = w = T - (r = 15 + (I << 1) & -16) | 0, O = Z = d - r | 0;
														else {
															for (d = P >>> 16 | 0, w = g[L >> 1]; Z = w << 16 >> 16, r = p << 1, Z = 1 + ((w = a[L + ((p = p + 1 | 0) << 1) >> 1]) + (Z + a[r + K >> 1] >>> 1 | 0) | 0) >>> 1 | 0, a[r + N >> 1] = Z, a[r + T >> 1] = w - Z, (0 | p) != (0 | I););
															if (O = w = T - (r = 15 + (I << 1) & -16) | 0, O = Z = w - r | 0, !((0 | I) <= 0)) for (p = 0; P = 1 + (((r = d) << 16 >> 16) + ((d = a[4 + ((F = p << 1) + V | 0) >> 1]) + (P << 16 >> 16) >>> 1 | 0) | 0) >>> 1 | 0, a[w + F >> 1] = P, a[Z + F >> 1] = r - P, P = r, (0 | I) != (0 | (p = p + 1 | 0)););
														}
														p = w, w = (d = (0 | I) == (0 | h(E, 10))) ? 328 : 655, r = h(r = W << 16 >> 16, r), N = Ie(D + 4 | 0, N, p, y + 12 | 0, I, P = (h(w, 65535 & r) >>> 16 | 0) + h(w, r >>> 16 | 0) | 0), l[D + 8 >> 2] = N, T = Ie(D, T, Z, y + 20 | 0, I, P), l[D + 12 >> 2] = T, j = p = (w = (0 | (F = m + (d ? -1200 : -600) | 0)) <= 1 ? 1 : F) << (W = B(w)) - 1, r = l[D >> 2] + h(a[D + 4 >> 1], 3) | 0, r = (R = h(Z = (0 | r) >= 65536 ? 65536 : r, 3)) + 851968 | 0, r = dA(r <<= (Y = B((r ^ (d = r >> 31)) - d | 0)) - 1, r >> 31, p = (h(d = 536870911 / (r >> 16) << 16 >> 16, 65535 & p) >> 16) + h(d, p >> 16) | 0, p >> 31), r = (p + h(d, (r = j - (-8 & ((536870911 & U) << 3 | r >>> 29)) | 0) >> 16) | 0) + (h(d, 65535 & r) >> 16) | 0, d = h(E << 16 >> 16, 600) + 2e3 | 0, (0 | (p = W - Y | 0)) <= -11 ? (j = -2147483648 >> (p = -10 - p | 0), r = ((0 | r) > (0 | (W = 2147483647 >>> p | 0)) ? W : (0 | r) > (0 | j) ? r : j) << p) : (j = r, r = (r = p + 10 | 0) >>> 0 < 32 ? j >> r : 0), l[c + 16 >> 2] = r, fe = P << 16 >> 16, (0 | r) < (0 | d) ? (l[c + 16 >> 2] = d, r = w - d | 0, l[c + 20 >> 2] = r, Y = p = (r = (r << 1) - d | 0) << (j = B((r ^ (p = r >> 31)) - p | 0)) - 1, r = h(r = d << 16 >> 16, R + 65536 >> 16) + (h(r, 65535 & R) >> 16) | 0, R = B((r ^ (W = r >> 31)) - W | 0), W = dA(p = (h(r = 536870911 / ((W = r << R - 1) >> 16) << 16 >> 16, 65535 & p) >> 16) + h(r, p >> 16) | 0, p >> 31, W, W >> 31), r = (p + h(r, (W = Y - (-8 & ((536870911 & U) << 3 | W >>> 29)) | 0) >> 16) | 0) + (h(r, 65535 & W) >> 16) | 0, (0 | (p = j - R | 0)) <= -14 ? (R = -2147483648 >> (p = -13 - p | 0), r = ((0 | r) > (0 | (W = 2147483647 >>> p | 0)) ? W : (0 | r) > (0 | R) ? r : R) << p) : (j = r, r = (r = p + 13 | 0) >>> 0 < 32 ? j >> r : 0), p = (0 | (r = (0 | r) > 0 ? r : 0)) >= 16384 ? 16384 : r) : (l[c + 20 >> 2] = w - r, p = 16384), p = p - (r = a[y + 28 >> 1]) | 0, a[y + 28 >> 1] = ((h(fe, 65535 & p) >>> 16 | 0) + h(P, p >>> 16 | 0) | 0) + r, P = 0, n[0 | H] = 0;
														a: {
															o: {
																s: {
																	c: {
																		u: {
																			b: if (ie) l[D + 8 >> 2] = 0, l[D + 12 >> 2] = 0, nr(D + 8 | 0, z);
																			else {
																				r = w << 3;
																				l: {
																					if (!g[y + 30 >> 1]) {
																						if ((0 | r) < (0 | h(d, 13))) p = a[y + 28 >> 1];
																						else if (p = a[y + 28 >> 1], ((h(p, 65535 & Z) >> 16) + h(Z >> 16, p) | 0) > 818) break l;
																						l[D + 12 >> 2] = h(T << 16 >> 16, p) >> 14, l[D + 8 >> 2] = h(N << 16 >> 16, p) >> 14, nr(D + 8 | 0, z), l[D + 8 >> 2] = 0, l[D + 12 >> 2] = 0, l[c + 20 >> 2] = 0, l[c + 16 >> 2] = w, n[0 | H] = 1;
																						break u;
																					}
																					if ((0 | r) < (0 | h(d, 11))) p = a[y + 28 >> 1];
																					else if (p = a[y + 28 >> 1], ((h(p, 65535 & Z) >> 16) + h(Z >> 16, p) | 0) > 327) break l;
																					l[D + 12 >> 2] = h(T << 16 >> 16, p) >> 14, l[D + 8 >> 2] = h(N << 16 >> 16, p) >> 14, nr(D + 8 | 0, z), l[D + 8 >> 2] = 0, l[D + 12 >> 2] = 0;
																					break b;
																				}
																				(0 | p) >= 15566 ? (nr(D + 8 | 0, z), P = 16384) : (l[D + 12 >> 2] = h(T << 16 >> 16, p) >> 14, l[D + 8 >> 2] = h(N << 16 >> 16, p) >> 14, nr(D + 8 | 0, z), P = a[y + 28 >> 1]);
																			}
																			if (1 != k[0 | H]) break c;
																		}
																		if (r = g[y + 32 >> 1] + (I - (E << 3) | 0) | 0, a[y + 32 >> 1] = r, r << 16 >> 16 < (0 | h(E, 5))) {
																			n[0 | H] = 0;
																			break o;
																		}
																		a[y + 32 >> 1] = 1e4;
																		break s;
																	}
																	a[y + 32 >> 1] = 0;
																}
																if (k[0 | H]) break a;
															}
															l[c + 20 >> 2] > 0 || (l[c + 20 >> 2] = 1, l[c + 16 >> 2] = ((0 | F) <= 2 ? 2 : F) - 1);
														}
														if (r = 65536 / (0 | (p = E << 3)) | 0, H = l[D + 12 >> 2], T = l[D + 8 >> 2], (0 | E) > 0) for (r = r << 16 >> 16, d = a[y + 30 >> 1], R = (h(r, 65535 & (w = P - d | 0)) >> 16) + h(r, w >> 16) << 10, z = g[y + 2 >> 1], ie = 1 + (h(r, H - z << 16 >> 16) >> 15) >> 1, E = g[y >> 1], j = 1 + (h(r, T - E << 16 >> 16) >> 15) >> 1, Y = (0 | p) <= 1 ? 1 : p, w = 0, E = 0 - E | 0, z = 0 - z | 0, Z = d << 10; d = 32767, N = a[(F = (r = w + 1 | 0) << 1) + V >> 1], W = ((F = a[F + L >> 1]) << 10) + (a[(w <<= 1) + K >> 1] + a[w + L >> 1] << 9) | 0, fe = (w + $ | 0) - 2 | 0, w = (z = z - ie | 0) << 16 >> 16, (0 | (N = ((w = ((h(N, (Z = Z + R | 0) >> 16) + h(w, F >> 5) | 0) + (h(N, 65535 & Z) >> 16) | 0) + (h(F << 11 & 63488, w) >> 16) | 0) + h(N = (E = E - j | 0) << 16 >> 16, W >> 16) | 0) + (h(N, 65024 & W) >> 16) | 0)) <= 8388479 && (d = (0 | (d = 1 + (N >> 7) >> 1)) <= -32768 ? -32768 : d), a[fe >> 1] = d, w = r, (0 | r) != (0 | Y););
														if ((0 | p) < (0 | I)) for (Z = P >> 6, N = P << 10 & 64512, r = 0 - (H << 16) >> 16, d = 0 - (T << 16) >> 16; F = ((w = p << 1) + $ | 0) - 2 | 0, E = a[(z = (p = p + 1 | 0) << 1) + V >> 1], w = ((z = a[z + L >> 1]) << 10) + (a[w + K >> 1] + a[w + L >> 1] << 9) | 0, w = (0 | (w = ((((h(E, Z) + h(r, z >> 5) | 0) + (h(E, N) >> 16) | 0) + (h(r, z << 11 & 63488) >> 16) | 0) + h(d, w >> 16) | 0) + (h(d, 65024 & w) >> 16) | 0)) <= 8388479 ? (0 | (w = 1 + (w >> 7) >> 1)) <= -32768 ? -32768 : w : 32767, a[F >> 1] = w, (0 | p) != (0 | I););
														if (a[y + 30 >> 1] = P, a[y + 2 >> 1] = H, a[y >> 1] = T, O = D + 16 | 0, r = l[e + 5748 >> 2], k[r + oe | 0] ? n[14784 + (e + r | 0) | 0] = 0 : (1 == l[e + 20212 >> 2] && (l[(r = q) >> 2] = 0, l[r + 4 >> 2] = 0, l[r + 8 >> 2] = 0, l[e + 10080 >> 2] = 0, l[e + 10084 >> 2] = 0, hr(be, 0, 4384), n[e + 17232 | 0] = 10, l[e + 14540 >> 2] = 100, l[e + 14608 >> 2] = 100, n[e + 14605 | 0] = 0, l[e + 14728 >> 2] = 1, l[e + 14556 >> 2] = 65536), ae(u, s)), o) break n;
														if (iA(f, 20162 + (h(l[e + 5748 >> 2], 6) + e | 0) | 0), r = l[e + 5748 >> 2] + e | 0, k[r + 14784 | 0]) break n;
														xA(f, n[r + 20180 | 0]);
													}
													if (p = h(G, le), ae(e, s), !((0 | (d = l[C + 4 >> 2])) <= 0)) {
														P = l[C + 56 >> 2];
														n: if (D = !X & 2 == (0 | J)) w = (0 | h(P, 3)) / 5 | 0;
														else {
															if (w = P, 3 != (0 | J)) break n;
															if (X) {
																if (w = P, 1 != (0 | X)) break n;
																w = (0 | h(P, 3)) / 4 | 0;
																break n;
															}
															w = (P << 1) / 5 | 0;
														}
														if (E = (I = (0 | X) == (0 | ce)) & 0 != l[C + 52 >> 2], 1 != (0 | d) ? (r = l[c + 16 >> 2], l[c + 20 >> 2] <= 0 || (w = w - ((0 | P) / (0 | se) | 0) | 0, E = 0)) : r = m, (0 | r) > 0 && (nA(e, r), Q = S(e, t, f, (l[e + 5748 >> 2] > 0) << 1, w, E), d = l[C + 4 >> 2]), l[e + 5740 >> 2] = 0, l[e + 4668 >> 2] = 0, P = 1, l[e + 5748 >> 2] = l[e + 5748 >> 2] + 1, !((0 | d) < 2)) for (; w = l[C + 56 >> 2], D ? w = (0 | h(w, 3)) / 5 | 0 : 3 == (0 | J) && (X ? 1 == (0 | X) && (w = (0 | h(w, 3)) / 4 | 0) : w = (w << 1) / 5 | 0), E = l[C + 52 >> 2], r = m, (0 | (r = 1 != (0 | d) ? l[(c + 16 | 0) + (P << 2) >> 2] : r)) > 0 && (nA(d = h(P, 10064) + e | 0, r), Q = S(d, t, f, l[e + 5748 >> 2] > (0 | P) ? l[e + 20212 >> 2] ? 1 : 2 : 0, w, I & !!(0 | E)), d = l[C + 4 >> 2]), r = h(P, 10064) + e | 0, l[r + 5740 >> 2] = 0, l[r + 4668 >> 2] = 0, l[r + 5748 >> 2] = l[r + 5748 >> 2] + 1, (0 | d) > (0 | (P = P + 1 | 0)););
													}
													if (I = p << 1, i = i - G | 0, D = l[e + 5748 >> 2], l[e + 20212 >> 2] = n[20179 + (D + e | 0) | 0], !((0 | D) != l[e + 5744 >> 2] | l[t >> 2] <= 0)) {
														if (m = 0, r = 0, (0 | d) > 0) for (;;) {
															if (p = h(m, 10064) + e | 0, !((0 | (P = l[p + 5744 >> 2])) <= 0)) {
																if (G = 3 & P, w = 0, P >>> 0 < 4) P = 0;
																else for (E = -4 & P, P = 0, z = 0; r = ((Z = r << 2) | n[(r = p + 4720 | 0) + P | 0] << 1 | n[r + (1 | P) | 0]) << 2 | n[r + (2 | P) | 0] << 1 | n[r + (3 | P) | 0], P = P + 4 | 0, (0 | E) != (0 | (z = z + 4 | 0)););
																if (G) for (; r = n[4720 + (P + p | 0) | 0] | r << 1, P = P + 1 | 0, (0 | G) != (0 | (w = w + 1 | 0)););
															}
															if (r = n[p + 4723 | 0] | r << 1, (0 | (m = m + 1 | 0)) == (0 | d)) break;
														}
														if (!o) n: if ((d = h(D + 1 | 0, d)) >>> 0 < 9) {
															if (w = ~(-1 << d) << (P = 8 - d | 0), l[f + 24 >> 2]) {
																d = l[f >> 2], n[0 | d] = k[0 | d] & (-1 ^ w) | r << P;
																break n;
															}
															if ((0 | (m = l[f + 40 >> 2])) >= 0) {
																l[f + 40 >> 2] = m & (-1 ^ w) | r << P;
																break n;
															}
															if (v[f + 28 >> 2] <= -2147483648 >>> d >>> 0) {
																l[f + 32 >> 2] = l[f + 32 >> 2] & ~(w << 23) | r << 31 - d;
																break n;
															}
															l[f + 44 >> 2] = -1;
														} else mr(4682, 3888, 217), b();
														!l[e + 6080 >> 2] | !l[e + 16144 >> 2] & 1 != l[C + 4 >> 2] || (l[t >> 2] = 0), r = l[C + 24 >> 2], d = (0 | (d = (l[e + 20188 >> 2] + (l[t >> 2] << 3) | 0) + ((0 | h(r, l[C + 28 >> 2])) / -1e3 | 0) | 0)) > 0 ? d : 0, l[e + 20188 >> 2] = (0 | d) >= 1e4 ? 1e4 : d, d = l[e + 20204 >> 2], l[e + 4532 >> 2] < (13 + (h(d << 16 >> 16, 3188) >> 16) | 0) ? (l[e + 20208 >> 2] = 1, r = 0) : (l[e + 20208 >> 2] = 0, r = r + d | 0), l[e + 20204 >> 2] = r;
													}
													if (A = A + I | 0, X = X + 1 | 0, !i) break;
												}
												r = l[e + 20208 >> 2];
											}
											if (A = l[C + 4 >> 2], l[e + 20200 >> 2] = A, l[C + 76 >> 2] = r, i = l[e + 4576 >> 2], l[C + 80 >> 2] = !(16 != (0 | i) || l[e + 28 >> 2]), l[C + 72 >> 2] = h(i << 16 >> 16, 1e3), P = 0, l[C + 84 >> 2] = l[C + 60 >> 2] ? 0 : a[e + 20156 >> 1], o && (l[C + 36 >> 2] = te, l[C + 24 >> 2] = x, !((0 | A) <= 0))) {
												if (r = 0, A >>> 0 >= 4) for (i = -4 & A, w = 0; f = h(P, 10064) + e | 0, l[f + 4680 >> 2] = 0, l[f + 4668 >> 2] = 0, f = h(1 | P, 10064) + e | 0, l[f + 4680 >> 2] = 0, l[f + 4668 >> 2] = 0, f = h(2 | P, 10064) + e | 0, l[f + 4680 >> 2] = 0, l[f + 4668 >> 2] = 0, f = h(3 | P, 10064) + e | 0, l[f + 4680 >> 2] = 0, l[f + 4668 >> 2] = 0, P = P + 4 | 0, (0 | i) != (0 | (w = w + 4 | 0)););
												if (A &= 3) for (; i = h(P, 10064) + e | 0, l[i + 4680 >> 2] = 0, l[i + 4668 >> 2] = 0, P = P + 1 | 0, (0 | A) != (0 | (r = r + 1 | 0)););
											}
											r = n[e + 4765 | 0], l[C + 92 >> 2] = r, l[C + 96 >> 2] = a[(16448 + (r << 1 & -4) | 0) + (n[e + 4766 | 0] << 1) >> 1];
										}
										return O = c + 32 | 0, Q;
									}
									mr(1024, 4393, 262), b();
								}
								mr(11098, 4393, 241), b();
							}
							mr(11098, 4393, 235), b();
						}
						mr(11098, 4393, 206), b();
					}
					function ee(e, r, A, i, f) {
						var t, o = 0, s = 0, c = 0, u = 0, k = 0, v = 0, w = 0, p = 0, C = 0, m = 0, Q = 0, D = 0, y = 0, I = 0, E = P(0), z = 0, Z = 0, G = 0, N = 0, W = 0, M = 0, T = 0, F = 0, H = 0, j = 0, L = 0, R = 0, V = 0, X = 0, Y = 0, x = 0, U = 0, S = 0, J = 0, K = 0, q = 0, $ = 0, Ae = 0, ie = 0, fe = 0, te = 0, ne = 0, ae = 0, oe = 0, se = 0, ce = 0;
						O = t = O - 192 | 0, l[t + 136 >> 2] = 0, p = -2;
						e: {
							r: {
								A: {
									i: {
										f: {
											t: {
												n: {
													a: {
														o: {
															s: {
																c: {
																	u: if (!((0 | (F = (V = (0 | (U = l[e + 12 >> 2])) / 50 | 0) >> 3)) > (0 | f))) {
																		ie = l[e >> 2], Q = l[e + 4 >> 2], H = V >> 2, o = V >> 1, p = (0 | f) > (0 | (p = h((0 | U) / 25 | 0, 3))) ? p : f;
																		b: {
																			l: {
																				k: {
																					g: {
																						v: {
																							d: {
																								w: {
																									h: {
																										P: {
																											p: {
																												B: {
																													C: {
																														m: {
																															if ((0 | A) <= 1) p = (0 | (r = l[e + 64 >> 2])) > (0 | p) ? p : r;
																															else if (r) break m;
																															if (f = 1002, !l[e + 68 >> 2] && !(f = l[e + 60 >> 2])) {
																																if ((0 | (e = h(l[e + 8 >> 2], p))) <= 0) break u;
																																hr(i, 0, e << 2);
																																break u;
																															}
																															if ((0 | p) > (0 | V)) {
																																for (f = p;;) {
																																	if ((0 | (r = ee(e, 0, 0, i, (0 | f) < (0 | V) ? f : V))) < 0) {
																																		p = r;
																																		break u;
																																	}
																																	if (i = (h(r, l[e + 8 >> 2]) << 2) + i | 0, !((0 | (f = f - r | 0)) > 0)) break;
																																}
																																break u;
																															}
																															if ((0 | p) >= (0 | V)) break C;
																															if (T = 1, (0 | o) < (0 | p)) {
																																z = o;
																																break P;
																															}
																															if (1e3 == (0 | f)) {
																																r = 0, f = 1e3, z = p;
																																break w;
																															}
																															z = (0 | p) > (0 | H) && (0 | o) > (0 | p) ? H : p;
																															break P;
																														}
																														if (Y = l[e + 52 >> 2], f = l[e + 56 >> 2], z = l[e + 64 >> 2], Cr(t + 144 | 0, r, A), j = 1, (0 | (k = l[e + 60 >> 2])) <= 0) {
																															T = 1;
																															break h;
																														}
																														m: {
																															if (1002 == (0 | k) | 1002 != (0 | f)) {
																																if (1002 != (0 | f)) break m;
																															} else if (!l[e + 68 >> 2]) break p;
																															f = 1002, T = 1;
																															break h;
																														}
																														if (1002 == (0 | k)) break B;
																														T = 1;
																														break h;
																													}
																													if (1002 != (0 | f)) {
																														T = 1, r = 0, z = p;
																														break w;
																													}
																													O = I = t - 16 | 0, T = 1, z = p, r = 0, S = 1;
																													break v;
																												}
																												T = h(l[e + 8 >> 2], H), q = 1;
																												break h;
																											}
																											if (k = t - (15 + (h(l[e + 8 >> 2], H) << 2) & -16) | 0, O = f = k, ee(e, 0, 0, f, (0 | z) > (0 | H) ? H : z), u = -1, (0 | p) < (0 | z)) break b;
																											O = I = f - 16 | 0, q = 1, T = 1, S = 1;
																											break v;
																										}
																										r = 0;
																									}
																									if (u = -1, (0 | p) < (0 | z)) break b;
																									if (R = 1002, S = 1, p = 1, 1002 == (0 | f)) break d;
																								}
																								S = 0, R = f, p = h(l[e + 8 >> 2], (0 | o) > (0 | z) ? o : z);
																							}
																							if (O = I = t - (15 + (p << 1) & -16) | 0, k = 0, J = 1002 != (0 | R)) break g;
																						}
																						J = 0, R = 1002;
																						break k;
																					}
																					v = e + Q | 0, 1002 == l[e + 60 >> 2] && TA(v), f = (0 | h(z, 1e3)) / l[e + 12 >> 2] | 0, l[e + 32 >> 2] = (0 | f) <= 10 ? 10 : f;
																					g: {
																						if (j) {
																							if (l[e + 20 >> 2] = l[e + 48 >> 2], 1e3 == (0 | R)) {
																								if ((f = Y - 1101 | 0) >>> 0 >= 3) break g;
																								f = h(f, 4e3) + 8e3 | 0;
																							} else f = 16e3;
																							l[e + 28 >> 2] = f;
																						}
																						for (C = e + 16 | 0, W = !r, fe = z << 1, p = 0, f = I;;) {
																							o = !p, u = t + 144 | 0, x = l[e + 44 >> 2], y = 0, $ = 0, O = D = O - 656 | 0, l[(Q = D) + 652 >> 2] = 0, l[Q + 640 >> 2] = 0, l[Q + 644 >> 2] = 0;
																							v: {
																								d: {
																									w: {
																										h: {
																											P: {
																												if ((s = l[C + 4 >> 2]) - 1 >>> 0 < 2) {
																													o && (l[v + 2388 >> 2] = 0, 1 != (0 | s) && (l[v + 6652 >> 2] = 0)), l[v + 8544 >> 2] < (0 | s) && (y = Er(v + 4264 | 0), s = l[C + 4 >> 2]), 1 != (0 | s) | 2 != l[v + 8544 >> 2] || ($ = l[C + 12 >> 2] == (0 | h(l[v + 2316 >> 2], 1e3)));
																													p: {
																														if (!(l[v + 2388 >> 2] | (0 | s) <= 0)) for (o = 0;;) {
																															w = 2, c = 1;
																															B: {
																																C: {
																																	m: {
																																		Q: {
																																			D: switch (0 | (k = l[C + 16 >> 2])) {
																																				case 0:
																																				case 10: break B;
																																				case 20: break m;
																																				case 1:
																																				case 2:
																																				case 3:
																																				case 4:
																																				case 5:
																																				case 6:
																																				case 7:
																																				case 8:
																																				case 9:
																																				case 11:
																																				case 12:
																																				case 13:
																																				case 14:
																																				case 15:
																																				case 16:
																																				case 17:
																																				case 18:
																																				case 19: break Q;
																																			}
																																			if (40 == (0 | k)) break C;
																																			if (60 == (0 | k)) {
																																				w = 4, c = 3;
																																				break B;
																																			}
																																		}
																																		mr(11098, 4408, 146), b();
																																	}
																																	w = 4;
																																	break B;
																																}
																																w = 4, c = 2;
																															}
																															if (s = v + h(o, 4264) | 0, l[s + 2324 >> 2] = w, l[s + 2392 >> 2] = c, (c = l[C + 12 >> 2] >> 10) >>> 0 > 15 | !(1 << c & 34944)) break p;
																															if (k = l[C + 8 >> 2], w = 0, (m = c + 1 | 0) >>> 0 > 16 | !(1 << m & 69888)) mr(7156, 3435, 43), b();
																															else {
																																B: {
																																	C: switch ((c = l[s + 2324 >> 2]) - 2 | 0) {
																																		case 0:
																																		case 2: break B;
																																	}
																																	mr(7751, 3435, 44), b();
																																}
																																if (Z = h(m, 5), l[s + 2332 >> 2] = Z, Z = h(c, Z), !((0 | m) == l[s + 2316 >> 2] & (0 | k) == l[s + 2320 >> 2] || (c = 0, w = Re(s + 2432 | 0, h(m, 1e3), k, 0), l[s + 2320 >> 2] = k, (0 | m) == l[s + 2316 >> 2])) || (c = 1, (0 | Z) != l[s + 2328 >> 2])) {
																																	if (k = 4 == l[s + 2324 >> 2], l[s + 2384 >> 2] = 8 == (0 | m) ? k ? 12754 : 12777 : k ? 12720 : 12765, !c) {
																																		switch (l[s + 2336 >> 2] = h(m, 20), k = 14184, c = 10, m - 8 | 0) {
																																			default: k = 16308, c = 16;
																																			case 0:
																																			case 4:
																																		}
																																		l[s + 2732 >> 2] = k, l[s + 2340 >> 2] = c, k = 16480;
																																		B: {
																																			switch (m - 12 | 0) {
																																				default:
																																					if (k = 16465, 8 == (0 | m)) break B;
																																					mr(11098, 3435, 89), b();
																																				case 4: break B;
																																				case 0:
																																			}
																																			k = 16474;
																																		}
																																		l[s + 2376 >> 2] = 1, l[s + 2380 >> 2] = k, l[s + 4164 >> 2] = 0, n[s + 2312 | 0] = 10, l[s + 2308 >> 2] = 100, hr(s + 1284 | 0, 0, 1024);
																																	}
																																	l[s + 2328 >> 2] = Z, l[s + 2316 >> 2] = m;
																																}
																															}
																															if (y = w + y | 0, !((0 | (o = o + 1 | 0)) < (0 | (s = l[C + 4 >> 2])))) break;
																														}
																														if (o = 2, 2 == (0 | (k = l[C >> 2])) ? 2 == (0 | s) && (1 != l[v + 8540 >> 2] && (s = 2, 1 != l[v + 8544 >> 2]) || (l[v + 8528 >> 2] = 0, l[v + 8536 >> 2] = 0, Ke(v + 6696 | 0, v + 2432 | 0, 300), s = l[C + 4 >> 2], o = l[C >> 2])) : o = k, l[v + 8544 >> 2] = s, l[v + 8540 >> 2] = o, o = -200, l[C + 8 >> 2] - 48001 >>> 0 < 4294927295) break v;
																														if (!(l[v + 2388 >> 2] | W)) {
																															if (!((0 | s) <= 0)) {
																																for (c = 0;;) {
																																	if (s = 0, o = v + h(c, 4264) | 0, l[o + 2392 >> 2] > 0) for (k = o + 2392 | 0; se = 2404 + (o + (s << 2) | 0) | 0, ce = Yr(u, 1), l[se >> 2] = ce, (0 | (s = s + 1 | 0)) < l[k >> 2];);
																																	if (se = o, ce = Yr(u, 1), l[se + 2416 >> 2] = ce, !((0 | (s = l[C + 4 >> 2])) > (0 | (c = c + 1 | 0)))) break;
																																}
																																if (k = 0, !((0 | s) <= 0)) for (;;) {
																																	if (c = v + h(k, 4264) | 0, l[c + 2420 >> 2] = 0, l[c + 2424 >> 2] = 0, l[c + 2428 >> 2] = 0, l[c + 2416 >> 2]) if (m = c + 2420 | 0, 1 != (0 | (o = l[c + 2392 >> 2]))) {
																																		if (o = Fr(u, l[16416 + (o << 2) >> 2], 8), !((0 | (M = l[c + 2392 >> 2])) <= 0)) {
																																			if (Z = o + 1 | 0, o = 0, s = 0, M >>> 0 >= 4) for (L = -4 & M, w = 0; l[m + (s << 2) >> 2] = Z >>> s & 1, l[m + ((G = 1 | s) << 2) >> 2] = Z >>> G & 1, l[m + ((G = 2 | s) << 2) >> 2] = Z >>> G & 1, l[m + ((G = 3 | s) << 2) >> 2] = Z >>> G & 1, s = s + 4 | 0, (0 | L) != (0 | (w = w + 4 | 0)););
																																			if (w = 3 & M) for (; l[2420 + (c + (s << 2) | 0) >> 2] = Z >>> s & 1, s = s + 1 | 0, (0 | w) != (0 | (o = o + 1 | 0)););
																																		}
																																	} else l[m >> 2] = 1;
																																	if (!((0 | (s = l[C + 4 >> 2])) > (0 | (k = k + 1 | 0)))) break;
																																}
																															}
																															if (!(W || (0 | (o = l[v + 2392 >> 2])) <= 0)) for (c = 0;;) {
																																if ((0 | s) > 0) {
																																	for (m = c - 1 | 0, M = 6684 + ((Z = c << 2) + v | 0) | 0, w = 0; o = v + h(w, 4264) | 0, l[2420 + (o + Z | 0) >> 2] && (w | 2 != (0 | s) || (Jr(u, Q + 640 | 0), l[M >> 2] || RA(u, Q + 652 | 0)), c && (k = 2, l[2420 + (o + (m << 2) | 0) >> 2]) || (k = 0), Le(o, u, c, 1, k), Be(u, Q, n[o + 2765 | 0], n[o + 2766 | 0], l[o + 2328 >> 2]), s = l[C + 4 >> 2]), (0 | (w = w + 1 | 0)) < (0 | s););
																																	o = l[v + 2392 >> 2];
																																}
																																if (!((0 | (c = c + 1 | 0)) < (0 | o))) break;
																															}
																														}
																														if (2 != (0 | s)) break d;
																														switch (0 | W) {
																															case 0:
																																if (Jr(u, Q + 640 | 0), !l[6668 + (v + (l[v + 2388 >> 2] << 2) | 0) >> 2]) break h;
																																break w;
																															case 2: if (1 == l[2420 + (v + (l[v + 2388 >> 2] << 2) | 0) >> 2]) break P;
																														}
																														l[Q + 640 >> 2] = a[v + 8528 >> 1], l[Q + 644 >> 2] = a[v + 8530 >> 1];
																														break d;
																													}
																													mr(11098, 4408, 152), b();
																												}
																												mr(8020, 4408, 107), b();
																											}
																											if (Jr(u, Q + 640 | 0), l[6684 + (v + (l[v + 2388 >> 2] << 2) | 0) >> 2]) break w;
																										}
																										RA(u, Q + 652 | 0);
																										break d;
																									}
																									l[Q + 652 >> 2] = 0;
																								}
																								s = l[C + 4 >> 2], l[Q + 652 >> 2] | 2 != (0 | s) || (s = 2, 1 == l[v + 8548 >> 2] && (hr(v + 5548 | 0, 0, 1024), l[v + 8428 >> 2] = 0, n[v + 6576 | 0] = 10, l[v + 6572 >> 2] = 100, l[v + 6640 >> 2] = 1, s = l[C + 4 >> 2])), (Ae = (0 | h(l[C + 12 >> 2], s)) >= (0 | h(l[C >> 2], l[C + 8 >> 2]))) ? (D = k = Q - (15 + (h(l[v + 2328 >> 2] + 2 | 0, s) << 1) & -16) | 0, O = k, o = v + 2328 | 0) : (k = f, o = v + 2328 | 0), o = l[o >> 2], w = 1, l[Q >> 2] = k, Z = 4 + ((o << 1) + k | 0) | 0, l[Q + 4 >> 2] = Z;
																								d: {
																									if (W) {
																										if (l[v + 8548 >> 2]) {
																											if (w = 0, 2 != (0 | (s = l[C + 4 >> 2])) | 1) break d;
																											w = 1 == l[6684 + (v + (l[v + 6652 >> 2] << 2) | 0) >> 2];
																										}
																									} else w = !l[Q + 652 >> 2];
																									s = l[C + 4 >> 2];
																								}
																								d: {
																									if (!((0 | s) <= 0 || (o = re(v, u, k + 4 | 0, Q + 648 | 0, W, o = ((0 | (c = l[v + 2388 >> 2])) > 0) << 1, x), s = 1, c = l[C + 4 >> 2], l[v + 2388 >> 2] = l[v + 2388 >> 2] + 1, y = o + y | 0, (0 | c) < 2))) {
																										for (; w ? y = re(c = v + h(s, 4264) | 0, u, N = l[Q + (s << 2) >> 2] + 4 | 0, K = Q + 648 | 0, W, o = (l[v + 2388 >> 2] - s | 0) <= 0 ? 0 : l[v + 8548 >> 2] ? 1 : 2, x) + y | 0 : hr(l[Q + (s << 2) >> 2] + 4 | 0, 0, l[Q + 648 >> 2] << 1), o = v + h(s, 4264) | 0, l[o + 2388 >> 2] = l[o + 2388 >> 2] + 1, (0 | (s = s + 1 | 0)) < (0 | (o = l[C + 4 >> 2])););
																										if (!(2 != l[C >> 2] | 2 != (0 | o))) {
																											if (o = l[v + 2316 >> 2], M = l[Q + 648 >> 2], u = g[4 + (c = v + 8528 | 0) >> 1] | g[c + 6 >> 1] << 16, a[k >> 1] = u, a[k + 2 >> 1] = u >>> 16, u = g[c + 8 >> 1] | g[c + 10 >> 1] << 16, a[Z >> 1] = u, a[Z + 2 >> 1] = u >>> 16, w = g[(w = (u = M << 1) + k | 0) >> 1] | g[w + 2 >> 1] << 16, a[c + 4 >> 1] = w, a[c + 6 >> 1] = w >>> 16, u = g[(u = u + Z | 0) >> 1] | g[u + 2 >> 1] << 16, a[c + 8 >> 1] = u, a[c + 10 >> 1] = u >>> 16, u = 65536 / (0 | (m = o << 3)) | 0, x = l[Q + 644 >> 2], L = l[Q + 640 >> 2], (0 | o) > 0) for (o = u << 16 >> 16, w = g[c + 2 >> 1], te = 1 + (h(o, x - w << 16 >> 16) >> 15) >> 1, G = g[c >> 1], ne = 1 + (h(o, L - G << 16 >> 16) >> 15) >> 1, ae = (0 | m) <= 1 ? 1 : m, u = 0; s = 32767, N = (X = (o = u + 1 | 0) << 1) + Z | 0, u = ((X = a[k + X >> 1]) << 10) + (a[4 + (u = (u << 1) + k | 0) >> 1] + a[u >> 1] << 9) | 0, K = N, (0 | (u = ((N = ((a[N >> 1] << 8) + h(N = (w = w + te | 0) << 16 >> 16, X >> 5) | 0) + (h(N, X << 11 & 63488) >> 16) | 0) + h(X = (G = G + ne | 0) << 16 >> 16, u >> 16) | 0) + (h(X, 65024 & u) >> 16) | 0)) <= 8388479 && (s = (0 | (u = 1 + (u >> 7) >> 1)) <= -32768 ? -32768 : u), a[K >> 1] = s, u = o, (0 | o) != (0 | ae););
																											if ((0 | m) < (0 | M)) for (o = x << 16 >> 16, u = L << 16 >> 16; N = m << 1, w = 32767, s = (G = (m = m + 1 | 0) << 1) + Z | 0, N = ((G = a[k + G >> 1]) << 10) + (a[4 + (N = k + N | 0) >> 1] + a[N >> 1] << 9) | 0, (0 | (G = (((h(o, G >> 5) + (a[s >> 1] << 8) | 0) + (h(o, G << 11 & 63488) >> 16) | 0) + h(u, N >> 16) | 0) + (h(u, 65024 & N) >> 16) | 0)) <= 8388479 && (w = (0 | (w = 1 + (G >> 7) >> 1)) <= -32768 ? -32768 : w), a[s >> 1] = w, (0 | m) != (0 | M););
																											if (a[c + 2 >> 1] = x, a[c >> 1] = L, (0 | M) > 0) for (m = 0; o = a[(w = (u = (m = m + 1 | 0) << 1) + k | 0) >> 1], s = w, c = (0 | (c = (w = a[(u = u + Z | 0) >> 1]) + o | 0)) >= 32767 ? 32767 : c, a[s >> 1] = (0 | c) <= -32768 ? -32768 : c, o = (0 | (o = o - w | 0)) >= 32767 ? 32767 : o, a[u >> 1] = (0 | o) <= -32768 ? -32768 : o, (0 | m) != (0 | M););
																											s = l[Q + 648 >> 2];
																											break d;
																										}
																									}
																									u = l[(o = v + 8532 | 0) >> 2], a[k >> 1] = u, a[k + 2 >> 1] = u >>> 16, u = o, o = ((s = l[Q + 648 >> 2]) << 1) + k | 0, l[u >> 2] = g[o >> 1] | g[o + 2 >> 1] << 16;
																								}
																								if (o = (0 | h(l[C + 8 >> 2], s)) / (0 | h(a[v + 2316 >> 1], 1e3)) | 0, l[t + 140 >> 2] = o, w = l[C >> 2], O = o = D - (15 + (((u = 2 == (0 | w)) ? o : 1) << 1) & -16) | 0, s = l[C + 4 >> 2], Ae || (c = l[v + 2328 >> 2], D = h(c + 2 | 0, s) << 1, O = k = o - (D + 15 & -16) | 0, N = c << 1, c = Ke(k, f, D), l[Q + 4 >> 2] = 4 + (N + c | 0), l[Q >> 2] = c), D = u ? o : f, (0 | ((0 | s) > (0 | w) ? w : s)) > 0) for (u = 0;;) {
																									if (M = Ir(2432 + (v + h(u, 4264) | 0) | 0, D, l[Q + (u << 2) >> 2] + 2 | 0, l[Q + 648 >> 2]), 2 == (0 | (w = l[C >> 2])) && !((0 | (Z = l[t + 140 >> 2])) <= 0)) {
																										if (c = 0, s = 0, Z >>> 0 >= 4) for (x = -4 & Z, o = 0; a[((m = s << 1) + u << 1) + f >> 1] = g[m + D >> 1], a[((L = 2 | m) + u << 1) + f >> 1] = g[D + L >> 1], a[((L = 4 | m) + u << 1) + f >> 1] = g[D + L >> 1], a[((m |= 6) + u << 1) + f >> 1] = g[m + D >> 1], s = s + 4 | 0, (0 | x) != (0 | (o = o + 4 | 0)););
																										if (o = 3 & Z) for (; a[((m = s << 1) + u << 1) + f >> 1] = g[m + D >> 1], s = s + 1 | 0, (0 | o) != (0 | (c = c + 1 | 0)););
																									}
																									if (y = y + M | 0, !((0 | (u = u + 1 | 0)) < (0 | ((0 | (s = l[C + 4 >> 2])) > (0 | w) ? w : s)))) break;
																								}
																								d: {
																									w: {
																										if (!(2 != (0 | w) | 1 != (0 | s))) {
																											if ($) break w;
																											if (!((0 | (c = l[t + 140 >> 2])) <= 0)) {
																												if (o = 0, u = 0, c >>> 0 >= 4) for (D = -4 & c, w = 0; a[2 + (s = (k = u << 2) + f | 0) >> 1] = g[s >> 1], a[(6 | k) + f >> 1] = g[(4 | k) + f >> 1], a[(10 | k) + f >> 1] = g[(8 | k) + f >> 1], a[(14 | k) + f >> 1] = g[(12 | k) + f >> 1], u = u + 4 | 0, (0 | D) != (0 | (w = w + 4 | 0)););
																												if (k = 3 & c) for (; a[2 + (w = (u << 2) + f | 0) >> 1] = g[w >> 1], u = u + 1 | 0, (0 | k) != (0 | (o = o + 1 | 0)););
																											}
																										}
																										o = y;
																										break d;
																									}
																									if (o = Ir(v + 6696 | 0, D, k + 2 | 0, l[Q + 648 >> 2]) + y | 0, !((0 | (k = l[t + 140 >> 2])) <= 0)) {
																										if (u = 0, s = 0, k >>> 0 >= 4) for (c = -4 & k, w = 0; a[2 + ((s << 2) + f | 0) >> 1] = g[D + (s << 1) >> 1], a[2 + (((y = 1 | s) << 2) + f | 0) >> 1] = g[D + (y << 1) >> 1], a[2 + (((y = 2 | s) << 2) + f | 0) >> 1] = g[D + (y << 1) >> 1], a[2 + (((y = 3 | s) << 2) + f | 0) >> 1] = g[D + (y << 1) >> 1], s = s + 4 | 0, (0 | c) != (0 | (w = w + 4 | 0)););
																										if (k &= 3) for (; a[2 + ((s << 2) + f | 0) >> 1] = g[D + (s << 1) >> 1], s = s + 1 | 0, (0 | k) != (0 | (u = u + 1 | 0)););
																									}
																								}
																								s = 0, l[C + 20 >> 2] = 2 == l[v + 4164 >> 2] ? h(l[18652 + (l[v + 2316 >> 2] - 8 & -4) >> 2], l[v + 2308 >> 2]) : 0;
																								d: if (W) {
																									if ((0 | (k = l[v + 8544 >> 2])) <= 0) break d;
																									if (u = 0, k >>> 0 >= 8) for (w = -8 & k, D = 0; n[2312 + (v + h(s, 4264) | 0) | 0] = 10, n[2312 + (v + h(1 | s, 4264) | 0) | 0] = 10, n[2312 + (v + h(2 | s, 4264) | 0) | 0] = 10, n[2312 + (v + h(3 | s, 4264) | 0) | 0] = 10, n[2312 + (v + h(4 | s, 4264) | 0) | 0] = 10, n[2312 + (v + h(5 | s, 4264) | 0) | 0] = 10, n[2312 + (v + h(6 | s, 4264) | 0) | 0] = 10, n[2312 + (v + h(7 | s, 4264) | 0) | 0] = 10, s = s + 8 | 0, (0 | w) != (0 | (D = D + 8 | 0)););
																									if (!(k &= 7)) break d;
																									for (; n[2312 + (v + h(s, 4264) | 0) | 0] = 10, s = s + 1 | 0, (0 | k) != (0 | (u = u + 1 | 0)););
																								} else l[v + 8548 >> 2] = l[Q + 652 >> 2];
																							}
																							if (O = Q + 656 | 0, o) {
																								if (u = -3, !W) break b;
																								l[t + 140 >> 2] = z, o = l[e + 8 >> 2], (0 | (c = h(o, z))) > 0 && hr(f, 0, h(o, fe)), o = z;
																							} else o = l[t + 140 >> 2], c = h(o, l[e + 8 >> 2]);
																							if (f = (c << 1) + f | 0, !((0 | z) > (0 | (p = o + p | 0)))) break;
																						}
																						if (k = 0, w = 17, !(1 & j) | (B(l[t + 172 >> 2]) + (l[t + 164 >> 2] + (1001 == (0 | R) ? 5 : -15) | 0) | 0) > A << 3) break k;
																						if (1001 != (0 | R)) c = 1, p = Yr(t + 144 | 0, 1), o = A - (((f = B(l[t + 172 >> 2])) + (j = l[t + 164 >> 2]) | 0) - 25 >> 3) | 0;
																						else {
																							if (!(c = Yr(t + 144 | 0, 12))) {
																								R = 1001;
																								break k;
																							}
																							p = Yr(f = t + 144 | 0, 1), o = Ve(f, 256) + 2 | 0, f = B(l[t + 172 >> 2]), j = l[t + 164 >> 2];
																						}
																						j = (f = ((f + j | 0) - 32 | 0) > (A = A - o | 0) << 3) ? 0 : o, l[t + 148 >> 2] = l[t + 148 >> 2] - j, A = f ? 0 : A, u = f ? 0 : c;
																						break l;
																					}
																					l[e + 28 >> 2] = 16e3, mr(11098, 3680, 390), b();
																				}
																				j = 0, p = 0, u = 0;
																			}
																			o = f = I - (15 + ((u ? 1 : T) << 2) & -16) | 0, O = f, !J | !(y = (W = !u) & q) || (ee(e, 0, 0, f, (0 | z) > (0 | H) ? H : z), k = f), C = e + ie | 0, f = 13;
																			l: {
																				k: {
																					g: {
																						v: switch (Y - 1101 | 0) {
																							case 3:
																								f = 19;
																								break g;
																							case 4:
																								f = 21;
																								break g;
																							case 0: break g;
																							case 1:
																							case 2: break v;
																							default: break k;
																						}
																						f = 17;
																					}
																					if (l[t + 128 >> 2] = f, !Ze(C, 10012, t + 128 | 0)) break l;
																					mr(5146, 3680, 492), b();
																				}
																				if (Y) break e;
																			}
																			if (l[t + 112 >> 2] = l[e + 48 >> 2], Ze(C, 10008, t + 112 | 0)) break c;
																			if (u) if (c = o - (15 + (h(l[e + 8 >> 2], H) << 2) & -16) | 0, O = c, p) {
																				if (l[t + 96 >> 2] = 0, Ze(C, 10010, t + 96 | 0)) break s;
																				if (_(C, r + A | 0, j, c, H, 0), l[t + 80 >> 2] = t + 136, T = 1, Y = 1, Ze(C, 4031, t + 80 | 0)) break o;
																			} else T = 0, Y = 0;
																			else T = 0, Y = !!(0 | p), O = c = o - 16 | 0;
																			if (l[t + 64 >> 2] = w, Ze(C, 10010, t - -64 | 0)) break a;
																			if (1e3 == (0 | R)) {
																				if (a[t + 132 >> 1] = 65535, (0 | (f = h(l[e + 8 >> 2], z))) > 0 && hr(i, 0, f << 2), !(1001 != l[e + 60 >> 2] | (l[e + 68 >> 2] ? T : 0))) {
																					if (l[t + 48 >> 2] = 0, Ze(C, 10010, t + 48 | 0)) break t;
																					_(C, t + 132 | 0, 2, i, F, 0);
																				}
																				o = 0;
																			} else {
																				if (f = l[e + 60 >> 2], !(l[e + 68 >> 2] | (0 | f) == (0 | R) | (0 | f) <= 0) && Ze(C, 4028, 0)) break n;
																				o = _(C, r, A, i, (0 | z) > (0 | V) ? V : z, t + 144 | 0);
																			}
																			if (!(S || (0 | (Q = h(l[e + 8 >> 2], z))) <= 0)) {
																				if (f = 0, 1 != (0 | Q)) for (w = -2 & Q, p = 0; d[(D = (f << 2) + i | 0) >> 2] = P(P(a[(f << 1) + I >> 1]) * P(30517578125e-15)) + d[D >> 2], d[(s = ((D = 1 | f) << 2) + i | 0) >> 2] = P(P(a[(D << 1) + I >> 1]) * P(30517578125e-15)) + d[s >> 2], f = f + 2 | 0, (0 | w) != (0 | (p = p + 2 | 0)););
																				1 & Q && (d[(p = (f << 2) + i | 0) >> 2] = P(P(a[(f << 1) + I >> 1]) * P(30517578125e-15)) + d[p >> 2]);
																			}
																			if (l[t + 32 >> 2] = t + 132, Ze(C, 10015, t + 32 | 0)) break f;
																			if (Q = o, w = l[l[t + 132 >> 2] + 60 >> 2], !(W | Y)) {
																				if (Ze(C, 4028, 0)) break i;
																				if (l[t + 16 >> 2] = 0, Ze(C, 10010, t + 16 | 0)) break A;
																				if (_(C, r + A | 0, j, c, H, 0), l[t >> 2] = t + 136, Ze(C, 4031, t)) break r;
																				if (!((0 | (p = l[e + 8 >> 2])) <= 0)) for (o = 48e3 / l[e + 12 >> 2] | 0, C = (h(p, F) << 2) + c | 0, I = (h(p, z - F | 0) << 2) + i | 0, r = 0, W = (0 | U) < 400;;) {
																					if (f = 0, !W) for (; s = (D = h(f, p) + r << 2) + I | 0, E = d[w + (h(f, o) << 2) >> 2], E = P(E * E), d[s >> 2] = P(E * d[C + D >> 2]) + P(P(P(1) - E) * d[s >> 2]), (0 | F) != (0 | (f = f + 1 | 0)););
																					if ((0 | p) == (0 | (r = r + 1 | 0))) break;
																				}
																			}
																			if (!(!T | !l[e + 68 >> 2] & 1e3 == l[e + 60 >> 2] || (0 | (p = l[e + 8 >> 2])) <= 0)) {
																				for (W = 268435452 & (r = (0 | F) <= 1 ? 1 : F), C = 3 & r, o = 0, D = (0 | U) < 400, s = r - 1 >>> 0 < 3;;) {
																					if (!D) {
																						if (r = 0, f = 0, I = 0, !s) for (; v = h(f, p) + o << 2, d[v + i >> 2] = d[c + v >> 2], v = h(p, 1 | f) + o << 2, d[v + i >> 2] = d[c + v >> 2], v = h(p, 2 | f) + o << 2, d[v + i >> 2] = d[c + v >> 2], v = h(p, 3 | f) + o << 2, d[v + i >> 2] = d[c + v >> 2], f = f + 4 | 0, (0 | W) != (0 | (I = I + 4 | 0)););
																						if (C) for (; I = h(f, p) + o << 2, d[I + i >> 2] = d[c + I >> 2], f = f + 1 | 0, (0 | C) != (0 | (r = r + 1 | 0)););
																					}
																					if ((0 | p) == (0 | (o = o + 1 | 0))) break;
																				}
																				if (!((0 | p) <= 0)) for (o = 48e3 / l[e + 12 >> 2] | 0, C = (r = h(p, F) << 2) + i | 0, c = r + c | 0, r = 0, I = (0 | U) < 400;;) {
																					if (f = 0, !I) for (; D = (W = h(f, p) + r << 2) + C | 0, E = d[w + (h(f, o) << 2) >> 2], E = P(E * E), d[D >> 2] = P(E * d[D >> 2]) + P(P(P(1) - E) * d[c + W >> 2]), (0 | F) != (0 | (f = f + 1 | 0)););
																					if ((0 | p) == (0 | (r = r + 1 | 0))) break;
																				}
																			}
																			l: if (y) {
																				if (p = l[e + 8 >> 2], (0 | z) >= (0 | H)) {
																					if (!((0 | (o = h(p, F))) <= 0)) {
																						if (c = 0, f = 0, o >>> 0 >= 4) for (y = -4 & o, r = 0; d[(C = f << 2) + i >> 2] = d[k + C >> 2], d[(I = 4 | C) + i >> 2] = d[k + I >> 2], d[(I = 8 | C) + i >> 2] = d[k + I >> 2], d[(C |= 12) + i >> 2] = d[k + C >> 2], f = f + 4 | 0, (0 | y) != (0 | (r = r + 4 | 0)););
																						if (r = 3 & o) for (; d[(C = f << 2) + i >> 2] = d[k + C >> 2], f = f + 1 | 0, (0 | r) != (0 | (c = c + 1 | 0)););
																					}
																					if ((0 | p) <= 0) break l;
																					for (C = 48e3 / l[e + 12 >> 2] | 0, o = (r = o << 2) + i | 0, k = r + k | 0, r = 0, c = (0 | U) < 400;;) {
																						if (f = 0, !c) for (; I = (y = h(f, p) + r << 2) + o | 0, E = d[w + (h(f, C) << 2) >> 2], E = P(E * E), d[I >> 2] = P(E * d[I >> 2]) + P(P(P(1) - E) * d[k + y >> 2]), (0 | F) != (0 | (f = f + 1 | 0)););
																						if ((0 | p) == (0 | (r = r + 1 | 0))) break;
																					}
																				} else if (!((0 | p) <= 0)) for (o = 48e3 / l[e + 12 >> 2] | 0, r = 0, C = (0 | U) < 400;;) {
																					if (f = 0, !C) for (; y = (c = h(f, p) + r << 2) + i | 0, E = d[w + (h(f, o) << 2) >> 2], E = P(E * E), d[y >> 2] = P(E * d[y >> 2]) + P(P(P(1) - E) * d[c + k >> 2]), (0 | F) != (0 | (f = f + 1 | 0)););
																					if ((0 | p) == (0 | (r = r + 1 | 0))) break;
																				}
																			}
																			if ((r = l[e + 40 >> 2]) && (f = l[e + 8 >> 2], oe = _e(.6931471805599453 * +P(P(0 | r) * P(.0006488140788860619))), !((0 | (r = h(f, z))) <= 0))) {
																				if (E = P(oe), w = 0, f = 0, r >>> 0 >= 4) for (k = -4 & r, p = 0; d[(C = (o = f << 2) + i | 0) >> 2] = d[C >> 2] * E, d[(C = (4 | o) + i | 0) >> 2] = d[C >> 2] * E, d[(C = (8 | o) + i | 0) >> 2] = d[C >> 2] * E, d[(o = (12 | o) + i | 0) >> 2] = d[o >> 2] * E, f = f + 4 | 0, (0 | k) != (0 | (p = p + 4 | 0)););
																				if (r &= 3) for (; d[(p = (f << 2) + i | 0) >> 2] = d[p >> 2] * E, f = f + 1 | 0, (0 | r) != (0 | (w = w + 1 | 0)););
																			}
																			r = l[t + 136 >> 2], i = l[t + 172 >> 2], l[e + 60 >> 2] = R, l[e + 68 >> 2] = (1 ^ Y) & !!(0 | u), l[e + 84 >> 2] = (0 | A) >= 2 ? r ^ i : 0, u = (0 | Q) < 0 ? Q : z;
																		}
																		p = u;
																	}
																	return O = t + 192 | 0, p;
																}
																mr(4987, 3680, 494), b();
															}
															mr(5422, 3680, 508), b();
														}
														mr(5545, 3680, 511), b();
													}
													mr(5281, 3680, 515), b();
												}
												mr(4916, 3680, 522), b();
											}
											mr(5422, 3680, 537), b();
										}
										mr(5690, 3680, 555), b();
									}
									mr(4916, 3680, 562), b();
								}
								mr(5422, 3680, 563), b();
							}
							mr(5545, 3680, 566), b();
						}
						mr(11098, 3680, 489), b();
					}
					function re(e, r, A, i, f, t, o) {
						var s = 0, c = 0, u = 0, v = 0, d = 0, w = 0, P = 0, p = 0, C = 0, m = 0, Q = 0, D = 0, y = 0, I = 0, E = 0, z = 0, Z = 0, G = 0, N = 0, W = 0, M = 0, T = 0, F = 0, H = 0, j = 0, L = 0, R = 0, V = 0, X = 0, Y = 0, x = 0, S = 0, J = 0, K = 0, q = 0, _ = 0, $ = 0, ee = 0, re = 0, Ae = 0, ie = 0;
						O = Q = O - 144 | 0, p = l[e + 2328 >> 2], l[Q + 136 >> 2] = 0;
						e: {
							r: {
								if (p - 1 >>> 0 < 320) {
									A: {
										i: {
											f: switch (0 | f) {
												case 2:
													if (1 != l[2420 + ((l[e + 2388 >> 2] << 2) + e | 0) >> 2]) break i;
													break;
												case 0: break f;
												default: break i;
											}
											O = v = Q - ((p + 15 & 2147483632) << 1) | 0, Le(e, r, l[e + 2388 >> 2], f, t), Be(r, v, n[0 | (S = e + 2765 | 0)], n[e + 2766 | 0], l[e + 2328 >> 2]), O = f = O + -64 | 0, _r(Q + 16 | 0, e + 2736 | 0, e + 2312 | 0, 2 == (0 | t), l[e + 2324 >> 2]), yr(r = f + 32 | 0, e + 2744 | 0, l[e + 2732 >> 2]), ge(y = Q - -64 | 0, r, l[e + 2340 >> 2]), c = Q + 32 | 0;
											f: {
												if (1 != l[e + 2376 >> 2]) {
													if (!((0 | (w = n[e + 2767 | 0])) > 3)) {
														if (!((0 | (t = l[e + 2340 >> 2])) <= 0)) {
															if (r = 0, 1 != (0 | t)) for (u = -2 & t, d = e + 2344 | 0; C = a[(P = r << 1) + d >> 1], a[f + P >> 1] = C + (h(w, a[P + (f + 32 | 0) >> 1] - C | 0) >>> 2 | 0), C = a[(P |= 2) + d >> 1], a[f + P >> 1] = C + (h(w, a[P + (f + 32 | 0) >> 1] - C | 0) >>> 2 | 0), r = r + 2 | 0, (0 | u) != (0 | (m = m + 2 | 0)););
															1 & t && (P = a[2344 + ((r <<= 1) + e | 0) >> 1], a[r + f >> 1] = P + (h(w, a[r + (f + 32 | 0) >> 1] - P | 0) >>> 2 | 0));
														}
														ge(c, f, t);
														break f;
													}
												} else n[e + 2767 | 0] = 4;
												Ke(c, y, l[e + 2340 >> 2] << 1);
											}
											if (Ke(e + 2344 | 0, f + 32 | 0, (r = l[e + 2340 >> 2]) << 1), l[e + 4160 >> 2] && (Lr(c, r, 63570), Lr(y, l[e + 2340 >> 2], 63570)), 2 != k[e + 2765 | 0]) hr(hr(Q, 0, l[e + 2324 >> 2] << 2) + 96 | 0, 0, h(l[e + 2324 >> 2], 10)), n[e + 2768 | 0] = 0, r = 0;
											else {
												d = a[e + 2762 >> 1], C = n[e + 2764 | 0], w = l[e + 2324 >> 2];
												f: if (8 != (0 | (P = l[e + 2316 >> 2]))) {
													switch (r = 18480, t = 34, w - 2 | 0) {
														default: mr(8716, 3709, 63), b();
														case 2: break f;
														case 0:
													}
													r = 18400, t = 12;
												} else {
													switch (r = 18432, t = 11, w - 2 | 0) {
														default: mr(8716, 3709, 54), b();
														case 2: break f;
														case 0:
													}
													r = 18394, t = 3;
												}
												for (y = (0 | (c = P << 16 >> 15)) < (0 | (P = h(P << 16 >> 16, 18))) ? c : P, P = (0 | c) > (0 | P) ? c : P, u = c + d | 0, c = 0; d = u + n[(C + h(t, c) | 0) + r | 0] | 0, l[Q + (c << 2) >> 2] = (0 | d) > (0 | P) ? P : (0 | d) > (0 | y) ? d : y, (0 | w) != (0 | (c = c + 1 | 0)););
												if ((0 | (w = l[e + 2324 >> 2])) > 0) for (P = l[17136 + (n[e + 2768 | 0] << 2) >> 2], r = 0; t = Q + h(r, 10) | 0, c = P + h(n[2740 + (e + r | 0) | 0], 5) | 0, a[t + 96 >> 1] = n[0 | c] << 7, a[t + 98 >> 1] = n[c + 1 | 0] << 7, a[t + 100 >> 1] = n[c + 2 | 0] << 7, a[t + 102 >> 1] = n[c + 3 | 0] << 7, a[t + 104 >> 1] = n[c + 4 | 0] << 7, (0 | w) != (0 | (r = r + 1 | 0)););
												r = a[16456 + (n[e + 2769 | 0] << 1) >> 1];
											}
											if (l[Q + 136 >> 2] = r, T = r = (O = f - -64 | 0) - 32 | 0, O = r, r = l[e + 2336 >> 2], O = M = T - (15 + (r << 1) & -16) | 0, f = r, r = l[e + 2328 >> 2], O = G = M - (15 + (f + r << 2) & -16) | 0, f = l[e + 2332 >> 2] << 2, O = t = y = G - (f + 15 & -16) | 0, O = u = t - (f + 79 & -16) | 0, c = n[e + 2767 | 0], (0 | r) > 0) for (w = a[(16448 + (n[e + 2765 | 0] << 1 & -4) | 0) + (n[e + 2766 | 0] << 1) >> 1] << 4, r = n[e + 2770 | 0]; t = (f = a[v + (s << 1) >> 1]) << 14, t = w + ((0 | f) > 0 ? t - 1280 | 0 : (0 | f) < 0 ? 1280 | t : t) | 0, r = h(r, 196314165) + 907633515 | 0, l[4 + ((s << 2) + e | 0) >> 2] = (0 | r) < 0 ? 0 - t | 0 : t, r = r + f | 0, (0 | (s = s + 1 | 0)) < l[e + 2328 >> 2];);
											r = l[e + 1288 >> 2], l[u >> 2] = l[e + 1284 >> 2], l[u + 4 >> 2] = r, f = l[4 + (r = e + 1340 | 0) >> 2], l[u + 56 >> 2] = l[r >> 2], l[u + 60 >> 2] = f, f = l[4 + (r = e + 1332 | 0) >> 2], l[u + 48 >> 2] = l[r >> 2], l[u + 52 >> 2] = f, f = l[4 + (r = e + 1324 | 0) >> 2], l[u + 40 >> 2] = l[r >> 2], l[u + 44 >> 2] = f, f = l[4 + (r = e + 1316 | 0) >> 2], l[u + 32 >> 2] = l[r >> 2], l[u + 36 >> 2] = f, f = l[4 + (r = e + 1308 | 0) >> 2], l[u + 24 >> 2] = l[r >> 2], l[u + 28 >> 2] = f, f = l[4 + (r = e + 1300 | 0) >> 2], l[u + 16 >> 2] = l[r >> 2], l[u + 20 >> 2] = f, f = l[4 + (r = e + 1292 | 0) >> 2], l[u + 8 >> 2] = l[r >> 2], l[u + 12 >> 2] = f;
											f: {
												t: {
													n: {
														if (l[e + 2324 >> 2] > 0) for (P = e + 4 | 0, N = l[e + 2336 >> 2], ee = (0 | c) < 4, t = A;;) {
															if (o = Ke(T, D = 32 + (Q + (z << 4 & -32) | 0) | 0, l[e + 2340 >> 2] << 1), Z = l[16 + (C = Q + (z << 2) | 0) >> 2], c = B(d = ((r = Z >> 31) ^ Z) - r | 0), w = 0 - (h(f = (r = 536870911 / (0 | (w = (s = Z << c - 1) >> 16)) | 0) << 16 >> 16, w) + (h(f, 65535 & s) >> 16) << 3) | 0, r = ((h(w, 1 + (r >> 15) >> 1) + (r << 16) | 0) + h(f, w >> 16) | 0) + (h(f, 65528 & w) >> 16) | 0, d >>> 0 <= 131071 ? (m = -2147483648 >> (w = c - 15 | 0), w = ((0 | r) > (0 | (d = 2147483647 >>> w | 0)) ? d : (0 | r) > (0 | m) ? r : m) << w) : w = r >> 15 - c, m = k[e + 2765 | 0], r = 65536, (0 | (d = l[e >> 2])) != (0 | Z)) for (E = r = (v = d) << (d = B(((r = d >> 31) ^ d) - r | 0)) - 1, s = dA(r = h(f, r >> 16) + (h(f, 65535 & r) >> 16) | 0, r >> 31, s, s >> 31), r = (r + h(f, (s = E - (-8 & ((536870911 & U) << 3 | s >>> 29)) | 0) >> 16) | 0) + (h(f, 65535 & s) >> 16) | 0, (0 | (f = d - c | 0)) <= -14 ? (s = -2147483648 >> (f = -13 - f | 0), r = ((0 | r) > (0 | (c = 2147483647 >>> f | 0)) ? c : (0 | r) > (0 | s) ? r : s) << f) : r = f + 29 >>> 0 < 48 ? r >> f + 13 : 0, c = 65535 & r, d = r >> 16, s = 0; f = (W = l[(E = u + (s << 2) | 0) >> 2]) << 16 >> 16, l[E >> 2] = (h(f, d) + (h(f, c) >> 16) | 0) + h(1 + (W >> 15) >> 1, r), 16 != (0 | (s = s + 1 | 0)););
															d = Q + h(z, 10) | 0, l[e >> 2] = Z;
															a: {
																o: {
																	if (!l[e + 4160 >> 2] | 2 != l[e + 4164 >> 2] | 2 == (0 | m) | z >>> 0 > 1) {
																		if (2 != (0 | m)) {
																			w = l[e + 2332 >> 2], r = P;
																			break o;
																		}
																		c = l[C >> 2];
																	} else a[d + 96 >> 1] = 0, a[d + 98 >> 1] = 0, a[d + 100 >> 1] = 0, a[d + 102 >> 1] = 0, a[d + 104 >> 1] = 0, a[d + 100 >> 1] = 4096, c = l[e + 2308 >> 2], l[C >> 2] = c;
																	s: if (2 == (0 | z) & ee || !z) {
																		if ((0 | (r = (m = l[e + 2336 >> 2]) - (c + (f = l[e + 2340 >> 2]) | 0) | 0)) <= 2) break n;
																		if (2 == (0 | z) && (Ke(1348 + ((m << 1) + e | 0) | 0, A, l[e + 2332 >> 2] << 2), m = l[e + 2336 >> 2], f = l[e + 2340 >> 2]), Br(M + ((r = r - 2 | 0) << 1) | 0, 1348 + ((r + h(l[e + 2332 >> 2], z) << 1) + e | 0) | 0, D, m - r | 0, f), z || (r = a[Q + 136 >> 1], w = (h(r, 65535 & w) >> 16) + h(r, w >> 16) << 2), (0 | c) < -1) break s;
																		if (D = 1 & c, r = 65535 & w, f = w >> 16, w = l[e + 2336 >> 2], -1 != (0 | c)) for (E = -2 & c, s = 0, m = 0; C = a[M + ((W = -1 ^ s) + w << 1) >> 1], l[G + (N + W << 2) >> 2] = h(f, C) + (h(r, C) >> 16), C = a[M + ((W = -2 - s | 0) + w << 1) >> 1], l[G + (N + W << 2) >> 2] = h(f, C) + (h(r, C) >> 16), s = s + 2 | 0, C = (0 | m) == (0 | E), m = m + 2 | 0, !C;);
																		else s = 0;
																		if (!D) break s;
																		s = a[M + ((v = w) + (w = -1 ^ s) << 1) >> 1], l[G + (w + N << 2) >> 2] = h(f, s) + (h(r, s) >> 16);
																	} else if (!(65536 == (0 | r) | (0 | c) < -1)) for (w = c + 1 | 0, C = 65535 & r, m = r >> 16, s = 0; f = (E = l[(D = G + ((-1 ^ s) + N << 2) | 0) >> 2]) << 16 >> 16, l[D >> 2] = (h(f, m) + (h(f, C) >> 16) | 0) + h(1 + (E >> 15) >> 1, r), f = (0 | s) == (0 | w), s = s + 1 | 0, !f;);
																	if ((0 | (w = l[e + 2332 >> 2])) <= 0) break a;
																	for (s = 8 + (G + (N - c << 2) | 0) | 0, r = a[d + 104 >> 1], f = a[d + 102 >> 1], c = a[d + 100 >> 1], C = a[d + 98 >> 1], d = a[d + 96 >> 1], m = 0; E = m << 2, D = l[s >> 2], v = h(d, D >> 16) + (h(d, 65535 & D) >> 16) | 0, D = l[s - 4 >> 2], v = (v + h(C, D >> 16) | 0) + (h(C, 65535 & D) >> 16) | 0, D = l[s - 8 >> 2], v = (v + h(c, D >> 16) | 0) + (h(c, 65535 & D) >> 16) | 0, D = l[s - 12 >> 2], v = (v + h(f, D >> 16) | 0) + (h(f, 65535 & D) >> 16) | 0, D = l[s - 16 >> 2], D = 4 + (l[E + P >> 2] + ((v + h(r, D >> 16) | 0) + (h(r, 65535 & D) >> 16) << 1) | 0) | 0, l[y + E >> 2] = D, l[G + (N << 2) >> 2] = D << 1, N = N + 1 | 0, s = s + 4 | 0, (0 | w) != (0 | (m = m + 1 | 0)););
																	r = y;
																}
																if (!((0 | w) <= 0)) {
																	C = r;
																	o: switch ((D = l[e + 2340 >> 2]) - 10 | 0) {
																		case 0:
																		case 6: break o;
																		default: break t;
																	}
																	for (E = Z << 10 >> 16, re = D >>> 1 | 0, Ae = 1 + (Z >> 21) >> 1, Z = a[o + 30 >> 1], W = a[o + 28 >> 1], H = a[o + 26 >> 1], j = a[o + 24 >> 1], L = a[o + 22 >> 1], R = a[o + 20 >> 1], V = a[o + 18 >> 1], I = a[o + 16 >> 1], Y = a[o + 14 >> 1], x = a[o + 12 >> 1], X = a[o + 10 >> 1], J = a[o + 8 >> 1], K = a[o + 6 >> 1], q = a[o + 4 >> 1], _ = a[o + 2 >> 1], $ = a[o >> 1], f = l[u + 28 >> 2], r = l[u + 36 >> 2], o = l[u + 44 >> 2], c = l[u + 52 >> 2], s = l[u + 60 >> 2], m = 0; v = (h(s >> 16, $) + re | 0) + (h(65535 & s, $) >> 16) | 0, d = l[56 + (s = (F = m << 2) + u | 0) >> 2], v = (((v + h(d >> 16, _) | 0) + (h(65535 & d, _) >> 16) | 0) + h(c >> 16, q) | 0) + (h(65535 & c, q) >> 16) | 0, c = l[s + 48 >> 2], v = (((v + h(c >> 16, K) | 0) + (h(65535 & c, K) >> 16) | 0) + h(J, o >> 16) | 0) + (h(J, 65535 & o) >> 16) | 0, o = l[s + 40 >> 2], v = (((v + h(X, o >> 16) | 0) + (h(X, 65535 & o) >> 16) | 0) + h(x, r >> 16) | 0) + (h(x, 65535 & r) >> 16) | 0, r = l[s + 32 >> 2], v = (((v + h(Y, r >> 16) | 0) + (h(Y, 65535 & r) >> 16) | 0) + h(I, f >> 16) | 0) + (h(I, 65535 & f) >> 16) | 0, f = l[s + 24 >> 2], f = (v + h(V, f >> 16) | 0) + (h(V, 65535 & f) >> 16) | 0, ie = u + (m + 16 << 2) | 0, 16 == (0 | D) && (v = f, f = l[s + 20 >> 2], v = (v + h(R, f >> 16) | 0) + (h(R, 65535 & f) >> 16) | 0, f = l[s + 16 >> 2], v = (v + h(L, f >> 16) | 0) + (h(L, 65535 & f) >> 16) | 0, f = l[s + 12 >> 2], v = (v + h(j, f >> 16) | 0) + (h(j, 65535 & f) >> 16) | 0, f = l[s + 8 >> 2], v = (v + h(H, f >> 16) | 0) + (h(H, 65535 & f) >> 16) | 0, f = l[s + 4 >> 2], v = (v + h(W, f >> 16) | 0) + (h(W, 65535 & f) >> 16) | 0, f = l[s >> 2], f = (v + h(Z, f >> 16) | 0) + (h(Z, 65535 & f) >> 16) | 0), s = (0 | (F = (f = ((0 | (f = (0 | f) <= -134217728 ? -134217728 : f)) >= 134217727 ? 134217727 : f) << 4) + (s = l[C + F >> 2]) | 0)) >= 0 ? (f & s) < 0 ? -2147483648 : F : (f | s) >= 0 ? 2147483647 : F, l[ie >> 2] = s, f = (h(E, s >> 16) + h(s, Ae) | 0) + (h(E, 65535 & s) >> 16) | 0, a[(m << 1) + t >> 1] = (0 | f) > 8388479 ? 32767 : (0 | f) < -8388736 ? -32768 : 1 + (f >>> 7 | 0) >>> 1 | 0, f = r, r = o, o = c, c = d, (0 | w) != (0 | (m = m + 1 | 0)););
																}
															}
															if (o = l[4 + (r = (f = w << 2) + u | 0) >> 2], l[u >> 2] = l[r >> 2], l[u + 4 >> 2] = o, o = l[r + 60 >> 2], l[u + 56 >> 2] = l[r + 56 >> 2], l[u + 60 >> 2] = o, o = l[r + 52 >> 2], l[u + 48 >> 2] = l[r + 48 >> 2], l[u + 52 >> 2] = o, o = l[r + 44 >> 2], l[u + 40 >> 2] = l[r + 40 >> 2], l[u + 44 >> 2] = o, o = l[r + 36 >> 2], l[u + 32 >> 2] = l[r + 32 >> 2], l[u + 36 >> 2] = o, o = l[r + 28 >> 2], l[u + 24 >> 2] = l[r + 24 >> 2], l[u + 28 >> 2] = o, o = l[r + 20 >> 2], l[u + 16 >> 2] = l[r + 16 >> 2], l[u + 20 >> 2] = o, o = l[r + 12 >> 2], l[u + 8 >> 2] = l[r + 8 >> 2], l[u + 12 >> 2] = o, t = (w << 1) + t | 0, P = f + P | 0, !((0 | (z = z + 1 | 0)) < l[e + 2324 >> 2])) break;
														}
														f = l[u + 4 >> 2], l[(r = e + 1284 | 0) >> 2] = l[u >> 2], l[r + 4 >> 2] = f, f = l[u + 60 >> 2], l[r + 56 >> 2] = l[u + 56 >> 2], l[r + 60 >> 2] = f, f = l[u + 52 >> 2], l[r + 48 >> 2] = l[u + 48 >> 2], l[r + 52 >> 2] = f, f = l[u + 44 >> 2], l[r + 40 >> 2] = l[u + 40 >> 2], l[r + 44 >> 2] = f, f = l[u + 36 >> 2], l[r + 32 >> 2] = l[u + 32 >> 2], l[r + 36 >> 2] = f, f = l[u + 28 >> 2], l[r + 24 >> 2] = l[u + 24 >> 2], l[r + 28 >> 2] = f, f = l[u + 20 >> 2], l[r + 16 >> 2] = l[u + 16 >> 2], l[r + 20 >> 2] = f, f = l[u + 12 >> 2], l[r + 8 >> 2] = l[u + 8 >> 2], l[r + 12 >> 2] = f, O = T + 32 | 0;
														break f;
													}
													mr(10026, 3773, 144), b();
												}
												mr(7280, 3773, 199), b();
											}
											if (te(e, Q, A, 0), l[e + 4160 >> 2] = 0, r = n[0 | S], l[e + 4164 >> 2] = r, r >>> 0 >= 3) break r;
											l[e + 2376 >> 2] = 0;
											break A;
										}
										te(e, Q, A, 1);
									}
									if ((0 | (f = l[e + 2336 >> 2])) < (0 | (r = l[e + 2328 >> 2]))) break e;
									if (Ke(vr(t = e + 1348 | 0, o = t + (r << 1) | 0, r = f - r << 1) + r | 0, A, l[e + 2328 >> 2] << 1), f = 0, o = 0, c = 0, r = 0, O = y = O - 32 | 0, (0 | (v = l[e + 2316 >> 2])) != l[e + 4156 >> 2]) {
										if (t = 32767 / ((s = l[e + 2340 >> 2]) + 1 | 0) | 0, !((0 | s) <= 0)) {
											if (s >>> 0 >= 4) for (d = -4 & s, w = e + 4052 | 0; o = t + o | 0, a[(P = f << 1) + w >> 1] = o, o = t + o | 0, a[w + (2 | P) >> 1] = o, o = t + o | 0, a[w + (4 | P) >> 1] = o, o = t + o | 0, a[w + (6 | P) >> 1] = o, f = f + 4 | 0, (0 | d) != (0 | (c = c + 4 | 0)););
											if (c = 3 & s) for (; o = t + o | 0, a[4052 + ((f << 1) + e | 0) >> 1] = o, f = f + 1 | 0, (0 | c) != (0 | (r = r + 1 | 0)););
										}
										l[e + 4156 >> 2] = v, l[(r = e + 4148 | 0) >> 2] = 0, l[r + 4 >> 2] = 3176576;
									}
									w = Q, Q = p, s = e + 2772 | 0;
									A: {
										i: {
											if (!l[e + 4160 >> 2]) {
												if (!l[e + 4164 >> 2]) {
													if (!((0 | (t = l[e + 2340 >> 2])) <= 0)) {
														if (f = 0, 1 != (0 | t)) for (v = -2 & t, o = e + 4052 | 0, c = e + 2344 | 0, r = 0; C = p = a[(d = (P = f << 1) + o | 0) >> 1], p = a[c + P >> 1] - p | 0, a[d >> 1] = C + ((h(65535 & p, 16348) >>> 16 | 0) + h(p >>> 16 | 0, 16348) | 0), P = a[(d = (p = 2 | P) + o | 0) >> 1], p = a[c + p >> 1] - P | 0, a[d >> 1] = P + ((h(65535 & p, 16348) >>> 16 | 0) + h(p >>> 16 | 0, 16348) | 0), f = f + 2 | 0, (0 | v) != (0 | (r = r + 2 | 0)););
														1 & t && (r = a[(t = 4052 + (f = (f << 1) + e | 0) | 0) >> 1], f = a[f + 2344 >> 1] - r | 0, a[t >> 1] = r + ((h(65535 & f, 16348) >>> 16 | 0) + h(f >>> 16 | 0, 16348) | 0));
													}
													if ((0 | (P = l[e + 2324 >> 2])) <= 0) o = 0;
													else {
														if (r = 0, f = 0, o = 0, t = 0, P >>> 0 >= 4) for (m = -4 & P, p = w + 16 | 0, c = 0; v = (0 | (d = l[p + (f << 2) >> 2])) > (0 | t), d = (0 | (C = l[p + ((z = 1 | f) << 2) >> 2])) > (0 | (t = v ? d : t)), C = (0 | (u = l[p + ((N = 2 | f) << 2) >> 2])) > (0 | (t = d ? C : t)), t = (u = (0 | (Z = l[p + ((G = 3 | f) << 2) >> 2])) > (0 | (t = C ? u : t))) ? Z : t, o = u ? G : C ? N : d ? z : v ? f : o, f = f + 4 | 0, (0 | m) != (0 | (c = c + 4 | 0)););
														if (p = 3 & P) for (; t = (c = (0 | (v = l[16 + (w + (f << 2) | 0) >> 2])) > (0 | t)) ? v : t, o = c ? f : o, f = f + 1 | 0, (0 | p) != (0 | (r = r + 1 | 0)););
													}
													if (vr(s + ((r = l[e + 2332 >> 2]) << 2) | 0, s, h(r, (P << 2) - 4 | 0)), r = l[e + 2332 >> 2], Ke(s, 4 + ((h(r, o) << 2) + e | 0) | 0, r << 2), !((0 | (o = l[e + 2324 >> 2])) <= 0)) for (f = l[e + 4148 >> 2], t = 0; c = f, f = l[16 + (r = w + (t << 2) | 0) >> 2] - f | 0, f = c + h(f >> 16, 4634) + (h(65535 & f, 4634) >>> 16) | 0, l[e + 4148 >> 2] = f, (0 | (r = l[r + 16 >> 2])) < ((h(f >> 16, -19140) + f | 0) + (h(65535 & f, -19140) >> 16) | 0) && (l[e + 4148 >> 2] = r, f = r), (0 | o) != (0 | (t = t + 1 | 0)););
												}
												if (!l[e + 4160 >> 2]) break i;
											}
											O = p = y - (79 + (Q << 2) & -16) | 0, r = (f = g[e + 4228 >> 1]) << 16 >> 16, t = l[e + 4248 >> 2], o = (t = ((h(f, o = t << 16 >> 16) >> 16) + h(o, r >> 16) | 0) + h(r, 1 + (t >> 15) >> 1) | 0) >> 16;
											f: if ((0 | (f = l[e + 4148 >> 2])) < 8388609 & (0 | t) <= 2097151) P = t << 16 >> 16, f = ((h(c = f << 16 >> 16, f >> 16) - (((h(P, 65535 & t) >> 16) + h(o, P) | 0) + h(t, 1 + (t >> 15) >>> 1 | 0) << 5) | 0) + (h(c, 65535 & f) >> 16) | 0) + h(f, 1 + (f >> 15) >> 1) | 0, c = 0, (0 | f) <= 0 || (24 != (0 | (r = B(f))) && (f = f >>> 0 <= 127 ? f << r - 24 | f >>> 56 - r : f << r + 8 | f >>> 24 - r), c = (h(h(r = (1 & r ? 32768 : 46214) >>> (r >>> 1) | 0, 127 & f), 213) >>> 16 | 0) + r << 8);
											else {
												if (c = 0, (0 | (f = h(f >>= 16, f) - (h(o, o) << 5) | 0)) <= 0) break f;
												24 != (0 | (r = B(f))) && (f = f >>> 0 <= 127 ? f << r - 24 | f >>> 56 - r : f << r + 8 | f >>> 24 - r), c = -65536 & h(65536 | h(127 & f, 213), (1 & r ? 32768 : 46214) >>> (r >>> 1) | 0);
											}
											for (P = p - -64 | 0, t = 255; t = (f = t) >>> 1 | 0, (0 | f) > (0 | Q););
											if (o = l[e + 4152 >> 2], !((0 | Q) <= 0)) {
												if (v = 1 & Q, 1 != (0 | Q)) for (d = -2 & Q, t = 0, r = 0; C = t << 2, o = h(o, 196314165) + 907633515 | 0, l[C + P >> 2] = l[s + ((f & o >>> 24) << 2) >> 2], o = h(o, 196314165) + 907633515 | 0, l[P + (4 | C) >> 2] = l[s + ((f & o >>> 24) << 2) >> 2], t = t + 2 | 0, (0 | d) != (0 | (r = r + 2 | 0)););
												else t = 0;
												v && (o = h(o, 196314165) + 907633515 | 0, l[P + (t << 2) >> 2] = l[s + ((f & o >>> 24) << 2) >> 2]);
											}
											l[e + 4152 >> 2] = o, ge(y, e + 4052 | 0, l[e + 2340 >> 2]), f = l[4 + (r = e + 4140 | 0) >> 2], l[p + 56 >> 2] = l[r >> 2], l[p + 60 >> 2] = f, f = l[4 + (r = e + 4132 | 0) >> 2], l[p + 48 >> 2] = l[r >> 2], l[p + 52 >> 2] = f, f = l[4 + (r = e + 4124 | 0) >> 2], l[p + 40 >> 2] = l[r >> 2], l[p + 44 >> 2] = f, f = l[4 + (r = e + 4116 | 0) >> 2], l[p + 32 >> 2] = l[r >> 2], l[p + 36 >> 2] = f, f = l[4 + (r = e + 4108 | 0) >> 2], l[p + 24 >> 2] = l[r >> 2], l[p + 28 >> 2] = f, f = l[4 + (r = e + 4100 | 0) >> 2], l[p + 16 >> 2] = l[r >> 2], l[p + 20 >> 2] = f, f = l[4 + (r = e + 4092 | 0) >> 2], l[p + 8 >> 2] = l[r >> 2], l[p + 12 >> 2] = f, f = l[4 + (r = v = e + 4084 | 0) >> 2], l[p >> 2] = l[r >> 2], l[p + 4 >> 2] = f;
											f: {
												t: switch ((d = l[e + 2340 >> 2]) - 10 | 0) {
													case 0:
													case 6: break f;
												}
												mr(7280, 4423, 153), b();
											}
											if ((0 | Q) > 0) for (Y = d >>> 1 | 0, C = c << 10 >> 16, x = 1 + (c >> 21) >> 1, s = l[p + 28 >> 2], o = l[p + 36 >> 2], c = l[p + 44 >> 2], r = l[p + 52 >> 2], f = l[p + 60 >> 2], u = a[y + 30 >> 1], m = a[y + 28 >> 1], z = a[y + 26 >> 1], N = a[y + 24 >> 1], G = a[y + 22 >> 1], Z = a[y + 20 >> 1], M = a[y + 18 >> 1], T = a[y + 16 >> 1], D = a[y + 14 >> 1], E = a[y + 12 >> 1], W = a[y + 10 >> 1], H = a[y + 8 >> 1], j = a[y + 6 >> 1], L = a[y + 4 >> 1], R = a[y + 2 >> 1], V = a[y >> 1], t = 0; I = (Y + h(V, f >> 16) | 0) + (h(V, 65535 & f) >> 16) | 0, P = l[56 + (f = p + (t << 2) | 0) >> 2], I = (((I + h(R, P >> 16) | 0) + (h(R, 65535 & P) >> 16) | 0) + h(L, r >> 16) | 0) + (h(L, 65535 & r) >> 16) | 0, r = l[f + 48 >> 2], I = (((I + h(j, r >> 16) | 0) + (h(j, 65535 & r) >> 16) | 0) + h(H, c >> 16) | 0) + (h(H, 65535 & c) >> 16) | 0, c = l[f + 40 >> 2], I = (((I + h(W, c >> 16) | 0) + (h(W, 65535 & c) >> 16) | 0) + h(E, o >> 16) | 0) + (h(E, 65535 & o) >> 16) | 0, o = l[f + 32 >> 2], I = (((I + h(D, o >> 16) | 0) + (h(D, 65535 & o) >> 16) | 0) + h(T, s >> 16) | 0) + (h(T, 65535 & s) >> 16) | 0, s = l[f + 24 >> 2], s = (I + h(M, s >> 16) | 0) + (h(M, 65535 & s) >> 16) | 0, 16 == (0 | d) && (I = s, s = l[f + 20 >> 2], I = (I + h(Z, s >> 16) | 0) + (h(Z, 65535 & s) >> 16) | 0, s = l[f + 16 >> 2], I = (I + h(G, s >> 16) | 0) + (h(G, 65535 & s) >> 16) | 0, s = l[f + 12 >> 2], I = (I + h(N, s >> 16) | 0) + (h(N, 65535 & s) >> 16) | 0, s = l[f + 8 >> 2], I = (I + h(z, s >> 16) | 0) + (h(z, 65535 & s) >> 16) | 0, s = l[f + 4 >> 2], f = l[f >> 2], s = (((I + h(m, s >> 16) | 0) + (h(m, 65535 & s) >> 16) | 0) + h(u, f >> 16) | 0) + (h(u, 65535 & f) >> 16) | 0), f = (0 | (I = (f = ((0 | (f = (0 | s) <= -134217728 ? -134217728 : s)) >= 134217727 ? 134217727 : f) << 4) + (s = l[(X = p + (t + 16 << 2) | 0) >> 2]) | 0)) >= 0 ? (f & s) < 0 ? -2147483648 : I : (f | s) >= 0 ? 2147483647 : I, l[X >> 2] = f, I = (t << 1) + A | 0, s = (h(C, f >> 16) + h(f, x) | 0) + (h(C, 65535 & f) >> 16) | 0, s = (0 | (s = a[I >> 1] + ((0 | s) > 8388479 ? 32767 : (0 | s) < -8388736 ? -32768 : 1 + (s >> 7) >> 1) | 0)) <= -32768 ? -32768 : s, a[I >> 1] = (0 | s) >= 32767 ? 32767 : s, s = o, o = c, c = r, r = P, (0 | Q) != (0 | (t = t + 1 | 0)););
											f = l[4 + (r = p + (Q << 2) | 0) >> 2], l[v >> 2] = l[r >> 2], l[v + 4 >> 2] = f, f = l[r + 60 >> 2], l[v + 56 >> 2] = l[r + 56 >> 2], l[v + 60 >> 2] = f, f = l[r + 52 >> 2], l[v + 48 >> 2] = l[r + 48 >> 2], l[v + 52 >> 2] = f, f = l[r + 44 >> 2], l[v + 40 >> 2] = l[r + 40 >> 2], l[v + 44 >> 2] = f, f = l[r + 36 >> 2], l[v + 32 >> 2] = l[r + 32 >> 2], l[v + 36 >> 2] = f, f = l[r + 28 >> 2], l[v + 24 >> 2] = l[r + 24 >> 2], l[v + 28 >> 2] = f, f = l[r + 20 >> 2], l[v + 16 >> 2] = l[r + 16 >> 2], l[v + 20 >> 2] = f, f = l[r + 12 >> 2], l[v + 8 >> 2] = l[r + 8 >> 2], l[v + 12 >> 2] = f;
											break A;
										}
										hr(e + 4084 | 0, 0, l[e + 2340 >> 2] << 2);
									}
									if (O = t = (O = y + 32 | 0) - 16 | 0, l[e + 4160 >> 2]) er(e + 4232 | 0, e + 4236 | 0, A, Q), l[e + 4220 >> 2] = 1;
									else {
										A: if (l[e + 4220 >> 2] && (er(t + 8 | 0, t + 12 | 0, A, Q), (0 | (r = l[t + 12 >> 2])) > (0 | (f = l[e + 4236 >> 2])) ? l[(o = e + 4232 | 0) >> 2] = l[o >> 2] >> r - f : (0 | r) >= (0 | f) || (l[t + 8 >> 2] = l[t + 8 >> 2] >> f - r), !((0 | (f = l[t + 8 >> 2])) <= (0 | (r = l[e + 4232 >> 2])) || (s = r << (c = B(r)) - 1, l[e + 4232 >> 2] = s, r = 0, o = 0, (0 | (f = (0 | s) / (0 | ((0 | (f = (d = f) >> ((0 | (f = 25 - c | 0)) > 0 ? f : 0))) <= 1 ? 1 : f)) | 0)) > 0 && (24 != (0 | (o = B(f))) && (f = f >>> 0 <= 127 ? f << o - 24 | f >>> 56 - o : f << o + 8 | f >>> 24 - o), o = (h(h(c = 127 & f, f = (1 & o ? 32768 : 46214) >>> (o >>> 1) | 0), 213) >>> 16 | 0) + f << 4), (0 | Q) <= 0)))) for (c = (65536 - o | 0) / (0 | Q) << 2;;) {
											if (f = a[(s = (r << 1) + A | 0) >> 1], a[s >> 1] = h(f, o >>> 16 | 0) + (h(f, 65532 & o) >>> 16 | 0), (0 | (o = o + c | 0)) > 65536) break A;
											if ((0 | Q) == (0 | (r = r + 1 | 0))) break;
										}
										l[e + 4220 >> 2] = 0;
									}
									return O = t + 16 | 0, l[e + 2308 >> 2] = l[(w + (l[e + 2324 >> 2] << 2) | 0) - 4 >> 2], l[i >> 2] = Q, O = w + 144 | 0, 0;
								}
								mr(5859, 3792, 58), b();
							}
							mr(8396, 3792, 94), b();
						}
						mr(2257, 3792, 106), b();
					}
					function Ae(e) {
						var r, A = 0, i = 0, f = 0, t = 0, n = 0, a = 0, o = 0, s = 0, c = 0, u = 0, b = 0, g = 0;
						O = r = O - 16 | 0;
						e: {
							r: {
								A: {
									i: {
										f: {
											t: {
												n: {
													a: {
														o: {
															if ((e |= 0) >>> 0 <= 244) {
																if (3 & (A = (a = l[14985]) >>> (i = (o = e >>> 0 < 11 ? 16 : e + 11 & -8) >>> 3 | 0) | 0)) {
																	A = 59980 + (e = (i = i + (1 & ~A) | 0) << 3) | 0, f = l[e + 59988 >> 2], (0 | A) != (0 | (e = l[f + 8 >> 2])) ? (l[e + 12 >> 2] = A, l[A + 8 >> 2] = e) : (b = 59940, g = jA(i) & a, l[b >> 2] = g), e = f + 8 | 0, A = i << 3, l[f + 4 >> 2] = 3 | A, l[4 + (A = A + f | 0) >> 2] = 1 | l[A + 4 >> 2];
																	break e;
																}
																if ((u = l[14987]) >>> 0 >= o >>> 0) break o;
																if (A) {
																	A = 59980 + (e = (f = VA(0 - (e = (0 - (e = 2 << i) | e) & A << i) & e)) << 3) | 0, t = l[e + 59988 >> 2], (0 | A) != (0 | (e = l[t + 8 >> 2])) ? (l[e + 12 >> 2] = A, l[A + 8 >> 2] = e) : (a = jA(f) & a, l[14985] = a), l[t + 4 >> 2] = 3 | o, f = (e = f << 3) - o | 0, l[4 + (i = t + o | 0) >> 2] = 1 | f, l[e + t >> 2] = f, u && (A = 59980 + (-8 & u) | 0, n = l[14990], (e = 1 << (u >>> 3)) & a ? e = l[A + 8 >> 2] : (l[14985] = e | a, e = A), l[A + 8 >> 2] = n, l[e + 12 >> 2] = n, l[n + 12 >> 2] = A, l[n + 8 >> 2] = e), e = t + 8 | 0, l[14990] = i, l[14987] = f;
																	break e;
																}
																if (!(c = l[14986])) break o;
																for (i = l[60244 + (VA(0 - c & c) << 2) >> 2], n = (-8 & l[i + 4 >> 2]) - o | 0, A = i; (e = l[A + 16 >> 2]) || (e = l[A + 20 >> 2]);) n = (f = (A = (-8 & l[e + 4 >> 2]) - o | 0) >>> 0 < n >>> 0) ? A : n, i = f ? e : i, A = e;
																if (s = l[i + 24 >> 2], (0 | (f = l[i + 12 >> 2])) != (0 | i)) {
																	e = l[i + 8 >> 2], l[e + 12 >> 2] = f, l[f + 8 >> 2] = e;
																	break r;
																}
																if (!(e = l[(A = i + 20 | 0) >> 2])) {
																	if (!(e = l[i + 16 >> 2])) break a;
																	A = i + 16 | 0;
																}
																for (; t = A, f = e, (e = l[(A = e + 20 | 0) >> 2]) || (A = f + 16 | 0, e = l[f + 16 >> 2]););
																l[t >> 2] = 0;
																break r;
															}
															if (o = -1, !(e >>> 0 > 4294967231) && (o = -8 & (e = e + 11 | 0), c = l[14986])) {
																n = 0 - o | 0, a = 0, o >>> 0 < 256 || (a = 31, o >>> 0 > 16777215 || (a = 62 + ((o >>> 38 - (e = B(e >>> 8 | 0)) & 1) - (e << 1) | 0) | 0));
																s: {
																	c: {
																		if (A = l[60244 + (a << 2) >> 2]) for (e = 0, i = o << (31 != (0 | a) ? 25 - (a >>> 1 | 0) | 0 : 0);;) {
																			if (!((t = (-8 & l[A + 4 >> 2]) - o | 0) >>> 0 >= n >>> 0 || (f = A, n = t, t))) {
																				n = 0, e = A;
																				break c;
																			}
																			if (t = l[A + 20 >> 2], A = l[16 + ((i >>> 29 & 4) + A | 0) >> 2], e = t ? (0 | t) == (0 | A) ? e : t : e, i <<= 1, !A) break;
																		}
																		else e = 0;
																		if (!(e | f)) {
																			if (f = 0, !(e = (0 - (e = 2 << a) | e) & c)) break o;
																			e = l[60244 + (VA(e & 0 - e) << 2) >> 2];
																		}
																		if (!e) break s;
																	}
																	for (; n = (i = (A = (-8 & l[e + 4 >> 2]) - o | 0) >>> 0 < n >>> 0) ? A : n, f = i ? e : f, e = (A = l[e + 16 >> 2]) || l[e + 20 >> 2];);
																}
																if (!(!f | l[14987] - o >>> 0 <= n >>> 0)) {
																	if (a = l[f + 24 >> 2], (0 | f) != (0 | (i = l[f + 12 >> 2]))) {
																		e = l[f + 8 >> 2], l[e + 12 >> 2] = i, l[i + 8 >> 2] = e;
																		break A;
																	}
																	if (!(e = l[(A = f + 20 | 0) >> 2])) {
																		if (!(e = l[f + 16 >> 2])) break n;
																		A = f + 16 | 0;
																	}
																	for (; t = A, i = e, (e = l[(A = e + 20 | 0) >> 2]) || (A = i + 16 | 0, e = l[i + 16 >> 2]););
																	l[t >> 2] = 0;
																	break A;
																}
															}
														}
														if ((e = l[14987]) >>> 0 >= o >>> 0) {
															f = l[14990], (A = e - o | 0) >>> 0 >= 16 ? (l[4 + (i = f + o | 0) >> 2] = 1 | A, l[e + f >> 2] = A, l[f + 4 >> 2] = 3 | o) : (l[f + 4 >> 2] = 3 | e, l[4 + (e = e + f | 0) >> 2] = 1 | l[e + 4 >> 2], i = 0, A = 0), l[14987] = A, l[14990] = i, e = f + 8 | 0;
															break e;
														}
														if ((s = l[14988]) >>> 0 > o >>> 0) {
															A = s - o | 0, l[14988] = A, e = (i = l[14991]) + o | 0, l[14991] = e, l[e + 4 >> 2] = 1 | A, l[i + 4 >> 2] = 3 | o, e = i + 8 | 0;
															break e;
														}
														if (e = 0, c = o + 47 | 0, l[15103] ? i = l[15105] : (l[15106] = -1, l[15107] = -1, l[15104] = 4096, l[15105] = 4096, l[15103] = r + 12 & -16 ^ 1431655768, l[15108] = 0, l[15096] = 0, i = 4096), (A = (t = c + i | 0) & (n = 0 - i | 0)) >>> 0 <= o >>> 0) break e;
														if ((f = l[15095]) && f >>> 0 < (a = (i = l[15093]) + A | 0) >>> 0 | i >>> 0 >= a >>> 0) break e;
														o: {
															if (!(4 & k[60384])) {
																s: {
																	c: {
																		u: {
																			b: {
																				if (f = l[14991]) for (e = 60388;;) {
																					if ((i = l[e >> 2]) >>> 0 <= f >>> 0 & f >>> 0 < i + l[e + 4 >> 2] >>> 0) break b;
																					if (!(e = l[e + 8 >> 2])) break;
																				}
																				if (-1 == (0 | (i = yA(0)))) break s;
																				if (a = A, (e = (f = l[15104]) - 1 | 0) & i && (a = (A - i | 0) + (e + i & 0 - f) | 0), a >>> 0 <= o >>> 0) break s;
																				if ((f = l[15095]) && f >>> 0 < (n = (e = l[15093]) + a | 0) >>> 0 | e >>> 0 >= n >>> 0) break s;
																				if ((0 | i) != (0 | (e = yA(a)))) break u;
																				break o;
																			}
																			if ((0 | (i = yA(a = n & t - s))) == (l[e >> 2] + l[e + 4 >> 2] | 0)) break c;
																			e = i;
																		}
																		if (-1 == (0 | e)) break s;
																		if (o + 48 >>> 0 <= a >>> 0) {
																			i = e;
																			break o;
																		}
																		if (-1 == (0 | yA(i = (i = l[15105]) + (c - a | 0) & 0 - i))) break s;
																		a = i + a | 0, i = e;
																		break o;
																	}
																	if (-1 != (0 | i)) break o;
																}
																l[15096] = 4 | l[15096];
															}
															if (-1 == (0 | (i = yA(A))) | -1 == (0 | (e = yA(0))) | e >>> 0 <= i >>> 0) break i;
															if ((a = e - i | 0) >>> 0 <= o + 40 >>> 0) break i;
														}
														e = l[15093] + a | 0, l[15093] = e, e >>> 0 > v[15094] && (l[15094] = e);
														o: {
															if (t = l[14991]) {
																for (e = 60388;;) {
																	if (((f = l[e >> 2]) + (A = l[e + 4 >> 2]) | 0) == (0 | i)) break o;
																	if (!(e = l[e + 8 >> 2])) break;
																}
																break t;
															}
															for ((e = l[14989]) >>> 0 <= i >>> 0 && e || (l[14989] = i), e = 0, l[15098] = a, l[15097] = i, l[14993] = -1, l[14994] = l[15103], l[15100] = 0; A = 59980 + (f = e << 3) | 0, l[f + 59988 >> 2] = A, l[f + 59992 >> 2] = A, 32 != (0 | (e = e + 1 | 0)););
															A = (f = a - 40 | 0) - (e = i + 8 & 7 ? -8 - i & 7 : 0) | 0, l[14988] = A, e = e + i | 0, l[14991] = e, l[e + 4 >> 2] = 1 | A, l[4 + (i + f | 0) >> 2] = 40, l[14992] = l[15107];
															break f;
														}
														if (8 & k[e + 12 | 0] | f >>> 0 > t >>> 0 | i >>> 0 <= t >>> 0) break t;
														l[e + 4 >> 2] = A + a, i = (e = t + 8 & 7 ? -8 - t & 7 : 0) + t | 0, l[14991] = i, e = (A = l[14988] + a | 0) - e | 0, l[14988] = e, l[i + 4 >> 2] = 1 | e, l[4 + (A + t | 0) >> 2] = 40, l[14992] = l[15107];
														break f;
													}
													f = 0;
													break r;
												}
												i = 0;
												break A;
											}
											v[14989] > i >>> 0 && (l[14989] = i), A = i + a | 0, e = 60388;
											t: {
												n: {
													a: {
														o: {
															s: {
																c: {
																	for (;;) {
																		if ((0 | A) != l[e >> 2]) {
																			if (e = l[e + 8 >> 2]) continue;
																			break c;
																		}
																		break;
																	}
																	if (!(8 & k[e + 12 | 0])) break s;
																}
																for (e = 60388;;) {
																	if ((A = l[e >> 2]) >>> 0 <= t >>> 0 && (n = A + l[e + 4 >> 2] | 0) >>> 0 > t >>> 0) break o;
																	e = l[e + 8 >> 2];
																}
															}
															if (l[e >> 2] = i, l[e + 4 >> 2] = l[e + 4 >> 2] + a, l[4 + (c = (i + 8 & 7 ? -8 - i & 7 : 0) + i | 0) >> 2] = 3 | o, e = (a = A + (A + 8 & 7 ? -8 - A & 7 : 0) | 0) - (s = o + c | 0) | 0, (0 | t) == (0 | a)) {
																l[14991] = s, e = l[14988] + e | 0, l[14988] = e, l[s + 4 >> 2] = 1 | e;
																break n;
															}
															if (l[14990] == (0 | a)) {
																l[14990] = s, e = l[14987] + e | 0, l[14987] = e, l[s + 4 >> 2] = 1 | e, l[e + s >> 2] = e;
																break n;
															}
															if (1 == (3 & (n = l[a + 4 >> 2]))) {
																t = -8 & n;
																s: if (n >>> 0 <= 255) {
																	if ((0 | (i = l[a + 12 >> 2])) == (0 | (A = l[a + 8 >> 2]))) {
																		b = 59940, g = l[14985] & jA(n >>> 3 | 0), l[b >> 2] = g;
																		break s;
																	}
																	l[A + 12 >> 2] = i, l[i + 8 >> 2] = A;
																} else {
																	if (o = l[a + 24 >> 2], (0 | a) == (0 | (i = l[a + 12 >> 2]))) if ((A = l[(n = a + 20 | 0) >> 2]) || (A = l[(n = a + 16 | 0) >> 2])) {
																		for (; f = n, (A = l[(n = (i = A) + 20 | 0) >> 2]) || (n = i + 16 | 0, A = l[i + 16 >> 2]););
																		l[f >> 2] = 0;
																	} else i = 0;
																	else A = l[a + 8 >> 2], l[A + 12 >> 2] = i, l[i + 8 >> 2] = A;
																	if (o) {
																		f = l[a + 28 >> 2];
																		c: {
																			if (l[(A = 60244 + (f << 2) | 0) >> 2] == (0 | a)) {
																				if (l[A >> 2] = i, i) break c;
																				b = 59944, g = l[14986] & jA(f), l[b >> 2] = g;
																				break s;
																			}
																			if (l[o + (l[o + 16 >> 2] == (0 | a) ? 16 : 20) >> 2] = i, !i) break s;
																		}
																		l[i + 24 >> 2] = o, (A = l[a + 16 >> 2]) && (l[i + 16 >> 2] = A, l[A + 24 >> 2] = i), (A = l[a + 20 >> 2]) && (l[i + 20 >> 2] = A, l[A + 24 >> 2] = i);
																	}
																}
																n = l[4 + (a = t + a | 0) >> 2], e = e + t | 0;
															}
															if (l[a + 4 >> 2] = -2 & n, l[s + 4 >> 2] = 1 | e, l[e + s >> 2] = e, e >>> 0 <= 255) {
																A = 59980 + (-8 & e) | 0, (i = l[14985]) & (e = 1 << (e >>> 3)) ? e = l[A + 8 >> 2] : (l[14985] = e | i, e = A), l[A + 8 >> 2] = s, l[e + 12 >> 2] = s, l[s + 12 >> 2] = A, l[s + 8 >> 2] = e;
																break n;
															}
															if (n = 31, e >>> 0 <= 16777215 && (n = 62 + ((e >>> 38 - (A = B(e >>> 8 | 0)) & 1) - (A << 1) | 0) | 0), l[s + 28 >> 2] = n, l[s + 16 >> 2] = 0, l[s + 20 >> 2] = 0, A = 60244 + (n << 2) | 0, (f = l[14986]) & (i = 1 << n)) {
																for (n = e << (31 != (0 | n) ? 25 - (n >>> 1 | 0) | 0 : 0), i = l[A >> 2];;) {
																	if (A = i, (-8 & l[i + 4 >> 2]) == (0 | e)) break a;
																	if (i = n >>> 29 | 0, n <<= 1, !(i = l[16 + (f = (4 & i) + A | 0) >> 2])) break;
																}
																l[f + 16 >> 2] = s;
															} else l[14986] = i | f, l[A >> 2] = s;
															l[s + 24 >> 2] = A, l[s + 12 >> 2] = s, l[s + 8 >> 2] = s;
															break n;
														}
														for (A = (f = a - 40 | 0) - (e = i + 8 & 7 ? -8 - i & 7 : 0) | 0, l[14988] = A, e = e + i | 0, l[14991] = e, l[e + 4 >> 2] = 1 | A, l[4 + (i + f | 0) >> 2] = 40, l[14992] = l[15107], l[(f = (e = (n + (n - 39 & 7 ? 39 - n & 7 : 0) | 0) - 47 | 0) >>> 0 < t + 16 >>> 0 ? t : e) + 4 >> 2] = 27, e = l[15100], l[f + 16 >> 2] = l[15099], l[f + 20 >> 2] = e, e = l[15098], l[f + 8 >> 2] = l[15097], l[f + 12 >> 2] = e, l[15099] = f + 8, l[15098] = a, l[15097] = i, l[15100] = 0, e = f + 24 | 0; l[e + 4 >> 2] = 7, A = e + 8 | 0, e = e + 4 | 0, A >>> 0 < n >>> 0;);
														if ((0 | f) == (0 | t)) break f;
														if (l[f + 4 >> 2] = -2 & l[f + 4 >> 2], n = f - t | 0, l[t + 4 >> 2] = 1 | n, l[f >> 2] = n, n >>> 0 <= 255) {
															A = 59980 + (-8 & n) | 0, (i = l[14985]) & (e = 1 << (n >>> 3)) ? e = l[A + 8 >> 2] : (l[14985] = e | i, e = A), l[A + 8 >> 2] = t, l[e + 12 >> 2] = t, l[t + 12 >> 2] = A, l[t + 8 >> 2] = e;
															break f;
														}
														if (e = 31, n >>> 0 <= 16777215 && (e = 62 + ((n >>> 38 - (e = B(n >>> 8 | 0)) & 1) - (e << 1) | 0) | 0), l[t + 28 >> 2] = e, l[t + 16 >> 2] = 0, l[t + 20 >> 2] = 0, A = 60244 + (e << 2) | 0, (f = l[14986]) & (i = 1 << e)) {
															for (e = n << (31 != (0 | e) ? 25 - (e >>> 1 | 0) | 0 : 0), f = l[A >> 2];;) {
																if ((0 | n) == (-8 & l[(A = f) + 4 >> 2])) break t;
																if (i = e >>> 29 | 0, e <<= 1, !(f = l[16 + (i = (4 & i) + A | 0) >> 2])) break;
															}
															l[i + 16 >> 2] = t;
														} else l[14986] = i | f, l[A >> 2] = t;
														l[t + 24 >> 2] = A, l[t + 12 >> 2] = t, l[t + 8 >> 2] = t;
														break f;
													}
													e = l[A + 8 >> 2], l[e + 12 >> 2] = s, l[A + 8 >> 2] = s, l[s + 24 >> 2] = 0, l[s + 12 >> 2] = A, l[s + 8 >> 2] = e;
												}
												e = c + 8 | 0;
												break e;
											}
											e = l[A + 8 >> 2], l[e + 12 >> 2] = t, l[A + 8 >> 2] = t, l[t + 24 >> 2] = 0, l[t + 12 >> 2] = A, l[t + 8 >> 2] = e;
										}
										if (!((e = l[14988]) >>> 0 <= o >>> 0)) {
											A = e - o | 0, l[14988] = A, e = (i = l[14991]) + o | 0, l[14991] = e, l[e + 4 >> 2] = 1 | A, l[i + 4 >> 2] = 3 | o, e = i + 8 | 0;
											break e;
										}
									}
									l[14984] = 48, e = 0;
									break e;
								}
								A: if (a) {
									A = l[f + 28 >> 2];
									i: {
										if (l[(e = 60244 + (A << 2) | 0) >> 2] == (0 | f)) {
											if (l[e >> 2] = i, i) break i;
											c = jA(A) & c, l[14986] = c;
											break A;
										}
										if (l[a + (l[a + 16 >> 2] == (0 | f) ? 16 : 20) >> 2] = i, !i) break A;
									}
									l[i + 24 >> 2] = a, (e = l[f + 16 >> 2]) && (l[i + 16 >> 2] = e, l[e + 24 >> 2] = i), (e = l[f + 20 >> 2]) && (l[i + 20 >> 2] = e, l[e + 24 >> 2] = i);
								}
								A: if (n >>> 0 <= 15) e = n + o | 0, l[f + 4 >> 2] = 3 | e, l[4 + (e = e + f | 0) >> 2] = 1 | l[e + 4 >> 2];
								else if (l[f + 4 >> 2] = 3 | o, l[4 + (t = f + o | 0) >> 2] = 1 | n, l[t + n >> 2] = n, n >>> 0 <= 255) A = 59980 + (-8 & n) | 0, (i = l[14985]) & (e = 1 << (n >>> 3)) ? e = l[A + 8 >> 2] : (l[14985] = e | i, e = A), l[A + 8 >> 2] = t, l[e + 12 >> 2] = t, l[t + 12 >> 2] = A, l[t + 8 >> 2] = e;
								else {
									e = 31, n >>> 0 <= 16777215 && (e = 62 + ((n >>> 38 - (e = B(n >>> 8 | 0)) & 1) - (e << 1) | 0) | 0), l[t + 28 >> 2] = e, l[t + 16 >> 2] = 0, l[t + 20 >> 2] = 0, A = 60244 + (e << 2) | 0;
									i: {
										if ((i = 1 << e) & c) {
											for (e = n << (31 != (0 | e) ? 25 - (e >>> 1 | 0) | 0 : 0), o = l[A >> 2];;) {
												if ((-8 & l[(A = o) + 4 >> 2]) == (0 | n)) break i;
												if (i = e >>> 29 | 0, e <<= 1, !(o = l[16 + (i = (4 & i) + A | 0) >> 2])) break;
											}
											l[i + 16 >> 2] = t;
										} else l[14986] = i | c, l[A >> 2] = t;
										l[t + 24 >> 2] = A, l[t + 12 >> 2] = t, l[t + 8 >> 2] = t;
										break A;
									}
									e = l[A + 8 >> 2], l[e + 12 >> 2] = t, l[A + 8 >> 2] = t, l[t + 24 >> 2] = 0, l[t + 12 >> 2] = A, l[t + 8 >> 2] = e;
								}
								e = f + 8 | 0;
								break e;
							}
							r: if (s) {
								A = l[i + 28 >> 2];
								A: {
									if (l[(e = 60244 + (A << 2) | 0) >> 2] == (0 | i)) {
										if (l[e >> 2] = f, f) break A;
										b = 59944, g = jA(A) & c, l[b >> 2] = g;
										break r;
									}
									if (l[s + (l[s + 16 >> 2] == (0 | i) ? 16 : 20) >> 2] = f, !f) break r;
								}
								l[f + 24 >> 2] = s, (e = l[i + 16 >> 2]) && (l[f + 16 >> 2] = e, l[e + 24 >> 2] = f), (e = l[i + 20 >> 2]) && (l[f + 20 >> 2] = e, l[e + 24 >> 2] = f);
							}
							n >>> 0 <= 15 ? (e = n + o | 0, l[i + 4 >> 2] = 3 | e, l[4 + (e = e + i | 0) >> 2] = 1 | l[e + 4 >> 2]) : (l[i + 4 >> 2] = 3 | o, l[4 + (f = i + o | 0) >> 2] = 1 | n, l[f + n >> 2] = n, u && (A = 59980 + (-8 & u) | 0, t = l[14990], (e = 1 << (u >>> 3)) & a ? e = l[A + 8 >> 2] : (l[14985] = e | a, e = A), l[A + 8 >> 2] = t, l[e + 12 >> 2] = t, l[t + 12 >> 2] = A, l[t + 8 >> 2] = e), l[14990] = f, l[14987] = n), e = i + 8 | 0;
						}
						return O = r + 16 | 0, 0 | e;
					}
					function ie(e, r, A, i, f, t, n, o, s) {
						var c, u, g = 0, w = 0, B = 0, m = 0, D = 0, y = 0, I = P(0), E = 0, z = P(0), Z = P(0), G = 0, N = 0, W = 0, M = P(0), T = 0, F = 0, H = P(0), j = 0, L = 0, R = 0, V = P(0), X = 0, Y = P(0), x = 0;
						O = c = O - 32 | 0, l[c + 24 >> 2] = s, l[c + 28 >> 2] = i, w = l[e + 8 >> 2], g = l[w + 96 >> 2], B = l[w + 100 >> 2], F = l[e + 28 >> 2], u = l[e + 20 >> 2], y = l[e + 12 >> 2], N = l[e >> 2];
						e: {
							if (-1 != (0 | n)) {
								if (w = y + h(l[w + 8 >> 2], n + 1 | 0) | 0, !((0 | A) < 3 || (y = B + a[g + (w << 1) >> 1] | 0, (k[k[0 | y] + y | 0] + 12 | 0) >= (0 | i)))) {
									if (m = ((i = A >>> 1 | 0) << 2) + r | 0, 1 == (0 | f) && (l[c + 24 >> 2] = 1 & s | s << 1), ne(e, c, r, m, i, c + 28 | 0, s = f + 1 >> 1, f, D = n - 1 | 0, 0, c + 24 | 0), z = P(l[c + 8 >> 2]), I = P(l[c + 4 >> 2]), g = l[c + 20 >> 2], E = A = l[c + 12 >> 2], !(16383 & (w = l[c + 16 >> 2])) | (0 | f) < 2 || (E = A - (A >> 5 - n) | 0, (0 | w) >= 8193 || (E = (A = (i << 3 >> 6 - n) + A | 0) >> 31 & A)), A = E, z = P(z * P(30517578125e-15)), I = P(I * P(30517578125e-15)), n = l[c + 28 >> 2], B = l[e + 32 >> 2] - g | 0, l[e + 32 >> 2] = B, y = t ? (i << 2) + t | 0 : 0, g = l[c + 24 >> 2], (0 | (A = (0 | (A = (0 | (A = (n - A | 0) / 2 | 0)) > (0 | n) ? n : A)) > 0 ? A : 0)) >= (0 | (n = n - A | 0))) {
										i = (t = ie(e, r, i, A, s, t, D, P(I * o), g)) | ie(r = e, m, i, n + ((0 | (e = A + (l[e + 32 >> 2] - B | 0) | 0)) > 24 && w ? e - 24 | 0 : 0) | 0, s, y, D, P(z * o), g >> s) << (f >> 1);
										break e;
									}
									m = ie(e, m, i, n, s, y, D, P(z * o), g >> s), i = ie(E = e, r, i, A + ((0 | (e = n + (l[e + 32 >> 2] - B | 0) | 0)) > 24 && 16384 != (0 | w) ? e - 24 | 0 : 0) | 0, s, t, D, P(I * o), g) | m << (f >> 1);
									break e;
								}
							} else w = y + h(l[w + 8 >> 2], n + 1 | 0) | 0;
							n = -1, w = B + a[g + (w << 1) >> 1] | 0, y = k[0 | w], B = (E = (0 | (i = i - 1 | 0)) > k[(g = y + 1 >>> 1 | 0) + w | 0]) ? g : 0, y = (0 | i) > k[(g = 1 + ((E = E ? y : g) + B | 0) >>> 1 | 0) + w | 0], B = (0 | i) > k[(g = 1 + ((T = y ? g : B) + (y = y ? E : g) | 0) >>> 1 | 0) + w | 0], B = (0 | i) > k[(g = 1 + ((E = B ? g : T) + (y = B ? y : g) | 0) >>> 1 | 0) + w | 0], B = (0 | i) > k[(g = 1 + ((E = B ? g : E) + (y = B ? y : g) | 0) >>> 1 | 0) + w | 0], (y = (B = (0 | i) > k[(g = 1 + ((E = B ? g : E) + (T = B ? y : g) | 0) >>> 1 | 0) + w | 0]) ? g : E) && (n = k[w + y | 0]);
							r: if (n = (i - n | 0) > (k[(g = B ? T : g) + w | 0] - i | 0) ? g : y) {
								if (g = k[n + w | 0] + 1 | 0, i = l[e + 32 >> 2] - g | 0, l[e + 32 >> 2] = i, (0 | i) < 0) for (;;) {
									if (i = i + g | 0, l[e + 32 >> 2] = i, !(n = n - 1 | 0)) break r;
									if (i = i - (g = k[n + w | 0] + 1 | 0) | 0, l[e + 32 >> 2] = i, !((0 | i) < 0)) break;
								}
								if (n = n >>> 0 >= 8 ? (7 & n | 8) << (n >>> 3 | 0) - 1 : n, N) {
									V = o, T = l[e + 4 >> 2], s = 0, g = 0, X = e = O;
									A: {
										i: {
											if ((0 | n) > 0) {
												if ((0 | A) <= 1) break i;
												if (O = w = (i = e) - (27 + (e = A << 2) & -16) | 0, he(r, A, 1, f, n, u), i = r, t = n, O = e = (j = O) - (r = e + 15 & -16) | 0, O = N = e - r | 0, y = hr(e, 0, (B = (0 | A) <= 1 ? 1 : A) << 2), E = B - 1 | 0) for (r = 2147483646 & B; o = d[(W = (e = m << 2) + i | 0) >> 2], l[e + N >> 2] = o < P(0), d[W >> 2] = p(o), l[e + w >> 2] = 0, o = d[(W = (e |= 4) + i | 0) >> 2], l[e + N >> 2] = o < P(0), d[W >> 2] = p(o), l[e + w >> 2] = 0, m = m + 2 | 0, (0 | r) != (0 | (s = s + 2 | 0)););
												if (1 & B && (o = d[(r = (e = m << 2) + i | 0) >> 2], l[e + N >> 2] = o < P(0), d[r >> 2] = p(o), l[e + w >> 2] = 0), A >> 1 < (0 | t)) {
													if (m = 3 & B, s = 0, E >>> 0 < 3) r = 0;
													else for (W = 2147483644 & B, r = 0; I = P(P(P(P(I + d[(e = r << 2) + i >> 2]) + d[i + (4 | e) >> 2]) + d[i + (8 | e) >> 2]) + d[i + (12 | e) >> 2]), r = r + 4 | 0, (0 | W) != (0 | (g = g + 4 | 0)););
													if (m) for (; I = P(I + d[i + (r << 2) >> 2]), r = r + 1 | 0, (0 | m) != (0 | (s = s + 1 | 0)););
													for (o = P(P(0 | t) + P(.800000011920929)), I < P(64) & I > P(10000000036274937e-31) || (l[i >> 2] = 1065353216, hr(i + 4 | 0, 0, (((0 | A) <= 2 ? 2 : A) << 2) - 4 | 0), I = P(1)), Z = P(o * P(P(1) / I)), m = 0, I = P(0); s = (r = m << 2) + w | 0, M = d[r + i >> 2], o = P(C(P(Z * M))), e = P(p(o)) < P(2147483648) ? ~~o : -2147483648, l[s >> 2] = e, o = P(0 | e), d[r + y >> 2] = o + o, I = P(P(M * o) + I), t = t - e | 0, z = P(P(o * o) + z), (0 | B) != (0 | (m = m + 1 | 0)););
												}
												if ((A + 3 | 0) < (0 | t)) o = d[y >> 2], l[w >> 2] = l[w >> 2] + t, Z = o, o = P(0 | t), z = P(P(Z * o) + P(P(o * o) + z));
												else if (!((0 | t) <= 0)) for (g = -2 & (e = ((0 | A) <= 2 ? 2 : A) - 1 | 0), W = 1 & e, Y = d[i >> 2], x = (0 | A) < 3;;) {
													if (H = P(z + P(1)), z = P(H + d[y >> 2]), o = P(I + Y), o = P(o * o), r = 1, e = 0, m = 0, !x) for (; Z = P(I + d[(s = r << 2) + i >> 2]), Z = P(Z * Z), M = P(H + d[s + y >> 2]), P(z * Z) > P(o * M) && (o = Z, z = M, e = r), Z = P(I + d[(L = (s = r + 1 | 0) << 2) + i >> 2]), Z = P(Z * Z), M = P(H + d[y + L >> 2]), P(z * Z) > P(o * M) && (o = Z, z = M, e = s), r = r + 2 | 0, (0 | g) != (0 | (m = m + 2 | 0)););
													if (W && (Z = z, z = P(I + d[(s = r << 2) + i >> 2]), P(Z * P(z * z)) > P(o * P(H + d[s + y >> 2])) && (e = r)), Z = d[(e <<= 2) + i >> 2], o = d[(r = e + y | 0) >> 2], d[r >> 2] = o + P(2), l[(e = e + w | 0) >> 2] = l[e >> 2] + 1, z = P(H + o), I = P(I + Z), (0 | (R = R + 1 | 0)) == (0 | t)) break;
												}
												if (t = 1 & B, E) for (s = 2147483646 & B, r = 0, g = 0; E = m = (e = r << 2) + w | 0, B = l[m >> 2], m = l[e + N >> 2], l[E >> 2] = (B ^ 0 - m) + m, m = (e |= 4) + w | 0, e = l[e + N >> 2], l[m >> 2] = (l[m >> 2] ^ 0 - e) + e, r = r + 2 | 0, (0 | s) != (0 | (g = g + 2 | 0)););
												else r = 0;
												t && (r = (e = r << 2) + w | 0, e = l[e + N >> 2], l[r >> 2] = (l[r >> 2] ^ 0 - e) + e), O = j;
												f: {
													t: {
														if ((0 | n) > 0) {
															if ((0 | A) <= 1) break t;
															for (s = ((e = l[((r = A - 1 | 0) << 2) + w >> 2]) ^ (t = e >> 31)) - t | 0, t = e >>> 31 | 0; t = l[l[34048 + (((0 | s) > (0 | (g = A - (e = r - 1 | 0) | 0)) ? g : s) << 2) >> 2] + (((0 | s) < (0 | g) ? g : s) << 2) >> 2] + t | 0, s = (((B = (m = l[(e << 2) + w >> 2]) >> 31) ^ m) - B | 0) + s | 0, (0 | m) < 0 && (E = t, t = s + 1 | 0, t = E + l[l[34048 + (((0 | s) < (0 | g) ? t : g) << 2) >> 2] + (((0 | t) < (0 | g) ? g : t) << 2) >> 2] | 0), g = r >>> 0 > 1, r = e, g;);
															Hr(F, t, l[l[34048 + (((0 | (e = n + 1 | 0)) < (0 | A) ? e : A) << 2) >> 2] + (((0 | e) > (0 | A) ? e : A) << 2) >> 2] + l[l[34048 + (((0 | A) < (0 | n) ? A : n) << 2) >> 2] + (((0 | A) > (0 | n) ? A : n) << 2) >> 2] | 0);
															break f;
														}
														mr(9002, 3423, 459), b();
													}
													mr(7727, 3423, 444), b();
												}
												if (T) {
													if (o = P(P(P(1) / P(Q(z))) * V), e = 0, A >>> 0 >= 4) for (t = -4 & A; d[(r = e << 2) + i >> 2] = o * P(l[r + w >> 2]), d[(s = 4 | r) + i >> 2] = o * P(l[s + w >> 2]), d[(s = 8 | r) + i >> 2] = o * P(l[s + w >> 2]), d[(r |= 12) + i >> 2] = o * P(l[r + w >> 2]), e = e + 4 | 0, (0 | t) != (0 | (D = D + 4 | 0)););
													if (r = 3 & A) for (; d[(t = e << 2) + i >> 2] = o * P(l[t + w >> 2]), e = e + 1 | 0, (0 | r) != (0 | (G = G + 1 | 0)););
													he(i, A, -1, f, n, u);
												}
												if (n = 1, (0 | f) >= 2) for (D = 2147483644 & (e = (0 | (i = (A >>> 0) / (f >>> 0) | 0)) <= 1 ? 1 : i), t = 3 & e, g = e - 1 >>> 0 < 3, n = 0, r = 0;;) {
													if (A = h(r, i), e = 0, s = 0, G = 0, !g) for (; s = l[(A + (3 | e) << 2) + w >> 2] | l[(A + (2 | e) << 2) + w >> 2] | l[(A + (1 | e) << 2) + w >> 2] | l[(e + A << 2) + w >> 2] | s, e = e + 4 | 0, (0 | D) != (0 | (G = G + 4 | 0)););
													if (G = 0, t) for (; s = l[(e + A << 2) + w >> 2] | s, e = e + 1 | 0, (0 | t) != (0 | (G = G + 1 | 0)););
													if (n |= !!(0 | s) << r, (0 | f) == (0 | (r = r + 1 | 0))) break;
												}
												O = X, i = n;
												break A;
											}
											mr(3094, 3699, 338), b();
										}
										mr(1669, 3699, 339), b();
									}
									break e;
								}
								s = r, i = A, w = f, y = 0, E = e = O;
								A: {
									i: {
										if ((0 | n) > 0) {
											if ((0 | i) <= 1) break i;
											O = f = e - (15 + (i << 2) & -16) | 0, t = f, D = Ve(F, l[l[34048 + (((0 | (e = i)) > (0 | (A = (r = n) + 1 | 0)) ? A : e) << 2) >> 2] + (((0 | e) < (0 | A) ? A : e) << 2) >> 2] + l[l[34048 + (((0 | e) < (0 | r) ? e : r) << 2) >> 2] + (((0 | e) > (0 | r) ? e : r) << 2) >> 2] | 0);
											f: {
												t: {
													if ((0 | r) > 0) {
														if ((0 | e) < 2) break t;
														if (2 != (0 | e)) for (;;) {
															if (g = e, (0 | e) <= (0 | r)) {
																A = r, N = l[34048 + (G = g << 2) >> 2];
																n: {
																	if ((B = D - ((F = (B = l[4 + (N + (r << 2) | 0) >> 2]) >>> 0 > D >>> 0) ? 0 : B) | 0) >>> 0 < v[G + N >> 2]) {
																		for (;;) if (!(B >>> 0 < (D = l[G + l[34048 + ((e = e - 1 | 0) << 2) >> 2] >> 2]) >>> 0)) break n;
																	}
																	for (; A = (e = A) - 1 | 0, B >>> 0 < (D = l[N + (e << 2) >> 2]) >>> 0;);
																}
																r = r - e | 0, r = (F ? r : 0 - r) << 16 >> 16, l[t >> 2] = r, I = P(0 | r), z = P(P(I * I) + z), r = e, D = B - D | 0;
															} else if ((e = l[(A = g << 2) + l[34052 + (B = r << 2) >> 2] >> 2]) >>> 0 <= D >>> 0 | (B = l[A + l[B + 34048 >> 2] >> 2]) >>> 0 > D >>> 0) {
																for (D = D - ((B = e >>> 0 > D >>> 0) ? 0 : e) | 0, e = r; (G = l[A + l[34048 + ((e = e - 1 | 0) << 2) >> 2] >> 2]) >>> 0 > D >>> 0;);
																r = r - e | 0, r = (B ? r : 0 - r) << 16 >> 16, l[t >> 2] = r, I = P(0 | r), z = P(P(I * I) + z), r = e, D = D - G | 0;
															} else l[t >> 2] = 0, D = D - B | 0;
															if (e = g - 1 | 0, t = t + 4 | 0, !((0 | g) > 3)) break;
														}
														g = (g = r) - (D = (r = 1 + (A = D - ((e = (A = r << 1 | 1) >>> 0 > D >>> 0) ? 0 : A) | 0) | 0) >>> 1 | 0) | 0, e = (e ? g : 0 - g) << 16 >> 16, l[t >> 2] = e, r = (D - (r = A - (r >>> 0 >= 2 ? (-2 & r) - 1 | 0 : 0) | 0) ^ 0 - r) << 16 >> 16, l[t + 4 >> 2] = r, I = P(0 | r), Z = P(I * I), I = P(0 | e), z = P(Z + P(P(I * I) + z));
														break f;
													}
													mr(9002, 3423, 469), b();
												}
												mr(8661, 3423, 470), b();
											}
											if (o = P(P(P(1) / P(Q(z))) * o), e = 0, i >>> 0 >= 4) for (A = -4 & i; d[(r = e << 2) + s >> 2] = o * P(l[r + f >> 2]), d[(t = 4 | r) + s >> 2] = o * P(l[f + t >> 2]), d[(t = 8 | r) + s >> 2] = o * P(l[f + t >> 2]), d[(r |= 12) + s >> 2] = o * P(l[r + f >> 2]), e = e + 4 | 0, (0 | A) != (0 | (y = y + 4 | 0)););
											if (r = 3 & i) for (; d[(A = e << 2) + s >> 2] = o * P(l[A + f >> 2]), e = e + 1 | 0, (0 | r) != (0 | (m = m + 1 | 0)););
											if (he(s, i, -1, w, n, u), s = 1, (0 | w) >= 2) for (D = 2147483644 & (e = (0 | (i = (i >>> 0) / (w >>> 0) | 0)) <= 1 ? 1 : i), t = 3 & e, g = e - 1 >>> 0 < 3, s = 0, n = 0;;) {
												if (r = h(i, n), e = 0, A = 0, m = 0, !g) for (; A = l[f + (r + (3 | e) << 2) >> 2] | l[f + (r + (2 | e) << 2) >> 2] | l[f + (r + (1 | e) << 2) >> 2] | l[f + (e + r << 2) >> 2] | A, e = e + 4 | 0, (0 | D) != (0 | (m = m + 4 | 0)););
												if (m = 0, t) for (; A = l[f + (e + r << 2) >> 2] | A, e = e + 1 | 0, (0 | t) != (0 | (m = m + 1 | 0)););
												if (s |= !!(0 | A) << n, (0 | w) == (0 | (n = n + 1 | 0))) break;
											}
											O = E, i = s;
											break A;
										}
										mr(3033, 3699, 371), b();
									}
									mr(1603, 3699, 372), b();
								}
								break e;
							}
							if (l[e + 4 >> 2]) if (f = s & (i = ~(-1 << f))) {
								r: {
									A: {
										i: {
											f: {
												if (t) {
													if ((0 | A) <= 0) break A;
													if (D = 1 & A, i = l[e + 40 >> 2], 1 != (0 | A)) break f;
													n = 0;
													break i;
												}
												if ((0 | A) <= 0) break r;
												if (D = 3 & A, w = l[e + 40 >> 2], t = 0, A >>> 0 < 4) n = 0;
												else for (g = -4 & A, n = 0, f = 0; s = n << 2, w = h(w, 1664525) + 1013904223 | 0, d[s + r >> 2] = w >> 20, w = h(w, 1664525) + 1013904223 | 0, d[(4 | s) + r >> 2] = w >> 20, w = h(w, 1664525) + 1013904223 | 0, d[(8 | s) + r >> 2] = w >> 20, w = h(w, 1664525) + 1013904223 | 0, d[(12 | s) + r >> 2] = w >> 20, n = n + 4 | 0, (0 | g) != (0 | (f = f + 4 | 0)););
												if (D) for (; w = h(w, 1664525) + 1013904223 | 0, d[(n << 2) + r >> 2] = w >> 20, n = n + 1 | 0, (0 | D) != (0 | (t = t + 1 | 0)););
												l[e + 40 >> 2] = w;
												break r;
											}
											for (w = -2 & A, n = 0, g = 0; s = n << 2, i = h(i, 1664525) + 1013904223 | 0, d[s + r >> 2] = d[t + s >> 2] + P(32768 & i ? .00390625 : -.00390625), s |= 4, i = h(i, 1664525) + 1013904223 | 0, d[s + r >> 2] = d[t + s >> 2] + P(32768 & i ? .00390625 : -.00390625), n = n + 2 | 0, (0 | w) != (0 | (g = g + 2 | 0)););
										}
										D && (n <<= 2, i = h(i, 1664525) + 1013904223 | 0, d[n + r >> 2] = d[t + n >> 2] + P(32768 & i ? .00390625 : -.00390625)), l[e + 40 >> 2] = i;
									}
									i = f;
								}
								kr(r, A, o);
							} else i = 0, hr(r, 0, A << 2);
							else i = 0;
						}
						return O = c + 32 | 0, i;
					}
					function fe(e, r, A, i, f, t, o, s, c, u, g, v, w, h, p, B, C, m, Q, D, y, I, E) {
						var z, Z, G, N, W, M, T, F, H, j, L, R, V, X, Y, x = 0, U = 0, S = 0, J = 0, K = 0, q = 0, _ = 0, $ = 0, ee = 0, re = 0, Ae = 0, ie = P(0), fe = 0, te = P(0), ne = 0, ae = P(0), oe = 0, se = 0, ce = 0, ue = 0, be = 0, le = 0, ge = 0, ve = 0, de = 0, we = P(0), he = P(0), Pe = 0, Be = 0, Ce = 0, me = 0, Qe = 0, De = 0, ye = 0, Ie = 0, Ee = 0, ze = P(0), Ze = 0, Ge = 0, Ne = 0, We = 0, Me = 0, Te = 0, Fe = 0, He = 0, je = 0, Le = 0, Re = 0, Ve = 0, Xe = 0, Ye = 0, xe = 0, Oe = 0, Ue = 0, Se = 0, Je = 0, qe = P(0), _e = 0, $e = 0, er = 0, rr = 0, Ar = 0, ir = 0, fr = 0, tr = 0, nr = 0, ar = 0, or = 0, sr = 0, cr = 0, ur = 0, br = 0, lr = 0, kr = P(0), gr = P(0);
						if (O = z = O - 1568 | 0, U = 1, G = l[r + 32 >> 2], W = a[(j = G + (A << 1) | 0) >> 1], J = l[r + 8 >> 2], M = !!(0 | t), Z = z - (15 + (a[((J << 1) + G | 0) - 2 >> 1] - W << m << M << 2) & -16) | 0, O = x = Z, Pe = (S = a[((J << 1) + G | 0) - 2 >> 1]) << m << 2, T = (y = !v & (0 | y) > 7 & M) | !e, N = u ? 1 << m : 1, (F = y & !!(0 | e)) ? (U = a[(J << 1) + G >> 1] - S << m, O = x = _ = x - (15 + (U << 2) & -16) | 0) : _ = f + Pe | 0, O = y = L = x - (u = 15 + (U << 2) & -16) | 0, O = y = R = y - u | 0, O = y = V = y - u | 0, O = y = X = y - u | 0, O = H = y - u | 0, l[z + 1532 >> 2] = C, l[z + 1540 >> 2] = s, l[z + 1520 >> 2] = w, l[z + 1504 >> 2] = e, l[z + 1512 >> 2] = r, e = l[D >> 2], l[z + 1556 >> 2] = E, l[z + 1548 >> 2] = I, l[z + 1524 >> 2] = g, l[z + 1544 >> 2] = e, u = (0 | N) > 1, l[z + 1560 >> 2] = u, l[z + 1552 >> 2] = 0, l[z + 1508 >> 2] = T, Y = D, (0 | A) < (0 | i)) {
							for (sr = (oe = (Z + Pe | 0) - ((ye = W << m) << 2) | 0) + (e = 0 - ye << 2) | 0, ue = e + Z | 0, cr = t ? Z : 0, ur = u | 3 != (0 | g), fe = C + 28 | 0, ee = C + 8 | 0, _e = !!(0 | t), $e = A + 2 | 0, Ce = A + 1 | 0, me = i - 1 | 0, Pe = ~(-1 << N), E = A, x = 1;;) {
								S = E, l[z + 1516 >> 2] = S;
								e: {
									r: {
										if (E = S + 1 | 0, g = a[(Ae = (S << 1) + G | 0) >> 1], (0 | (J = (u = a[(E << 1) + G >> 1] - g | 0) << m)) > 0) {
											if (e = p - (Ie = ZA(C)) | 0, l[z + 1536 >> 2] = e - 1, D = 0, er = B - ((0 | A) != (0 | S) ? Ie : 0) | 0, (0 | Q) > (0 | S) && (B = Q - S | 0, D = (0 | (e = (0 | (e = (0 | e) < (0 | (B = l[(S << 2) + c >> 2] + ((0 | er) / (0 | ((0 | B) >= 3 ? 3 : B)) | 0) | 0)) ? e : B)) > 0 ? e : 0)) >= 16383 ? 16383 : e), e = g << m << 2, ne = !T | (0 | S) != (0 | Ce) & a[Ae >> 1] - u << m < a[j >> 1] << m ? ne : x ? S : ne || S, y = e + t | 0, (rr = (0 | S) != (0 | Ce)) || (g = l[r + 32 >> 2], Ke((U = (B = (I = a[g + (Ce << 1) >> 1]) - a[g + (A << 1) >> 1] << m) << 2) + Z | 0, (I = (B << 1) - (g = a[g + ($e << 1) >> 1] - I << m) << 2) + Z | 0, g = g - B << 2), v && Ke(U + oe | 0, I + oe | 0, g)), Be = t ? y : 0, y = e + f | 0, g = l[(Ee = S << 2) + h >> 2], l[z + 1528 >> 2] = g, q = (U = (0 | S) < l[r + 12 >> 2]) ? _ : 0, _ = ($ = (0 | S) != (0 | me)) ? q : 0, I = -1, ne) {
												if (x = e = Pe, (0 | g) < 0 | ur) {
													for (e = ye + (I = (0 | (e = a[(ne << 1) + G >> 1] - (u + W | 0) << m)) > 0 ? e : 0) | 0, B = ne; (0 | e) < a[((B = B - 1 | 0) << 1) + G >> 1] << m;);
													for (x = e + J | 0, e = ne - 1 | 0, g = ((0 | S) < (0 | ne) ? ne : S) - 1 | 0;;) {
														if (u = e, (0 | e) != (0 | g)) {
															if ((0 | x) > a[((e = u + 1 | 0) << 1) + G >> 1] << m) continue;
														} else u = g;
														break;
													}
													for (e = 0, x = 0; e = k[(g = B << M) + o | 0] | e, x = k[(g + _e | 0) + o | 0] | x, g = (0 | u) > (0 | B), B = B + 1 | 0, g;);
												}
											} else x = e = Pe;
											if (_ = F ? q : _, y = U ? y : Z, U = U ? Be : cr, !v) break r;
											if (!(!T | (0 | w) != (0 | S))) {
												if ((0 | (u = a[Ae >> 1] - W << m)) <= 0) break r;
												if (B = 0, 1 != (0 | u)) for (Be = -2 & u, g = 0; d[(q = (v = B << 2) + Z | 0) >> 2] = P(d[q >> 2] + d[v + oe >> 2]) * P(.5), d[(q = (v |= 4) + Z | 0) >> 2] = P(d[q >> 2] + d[v + oe >> 2]) * P(.5), B = B + 2 | 0, (0 | Be) != (0 | (g = g + 2 | 0)););
												if (!(1 & u)) break r;
												d[(g = (u = B << 2) + Z | 0) >> 2] = P(d[g >> 2] + d[u + oe >> 2]) * P(.5);
												break r;
											}
											if ((0 | w) == (0 | S)) break r;
											u = I << 2, I = (g = -1 == (0 | I)) ? 0 : u + Z | 0, B = D >>> 1 | 0, $ ? (u = g ? 0 : u + oe | 0, g = ke(z + 1504 | 0, y, J, B, N, I, m, (a[Ae >> 1] << m << 2) + ue | 0, P(1), _, e), e = (a[Ae >> 1] << m << 2) + sr | 0) : (u = g ? 0 : u + oe | 0, g = ke(z + 1504 | 0, y, J, B, N, I, m, 0, P(1), _, e), e = 0), e = ke(z + 1504 | 0, U, J, B, N, u, m, e, P(1), _, x);
											break e;
										}
										mr(10202, 3543, 1496), b();
									}
									r: if (U) {
										if ((0 | w) > (0 | S) & F) {
											if (ae = d[s + Ee >> 2], ze = d[(S + l[r + 8 >> 2] << 2) + s >> 2], Ar = l[C + 4 >> 2], ir = l[C >> 2], g = l[ee + 12 >> 2], l[(u = Ze = z + 1496 | 0) >> 2] = l[ee + 8 >> 2], l[u + 4 >> 2] = g, u = l[ee + 4 >> 2], l[z + 1488 >> 2] = l[ee >> 2], l[z + 1492 >> 2] = u, K = l[C + 24 >> 2], l[(fr = z + 1480 | 0) >> 2] = l[fe + 16 >> 2], g = l[fe + 12 >> 2], l[(u = Ge = z + 1472 | 0) >> 2] = l[fe + 8 >> 2], l[u + 4 >> 2] = g, u = l[fe + 4 >> 2], l[z + 1464 >> 2] = l[fe >> 2], l[z + 1468 >> 2] = u, Ne = z + 1560 | 0, l[(tr = z + 1408 | 0) >> 2] = l[Ne >> 2], v = l[4 + (g = se = z + 1552 | 0) >> 2], l[(u = We = z + 1400 | 0) >> 2] = l[g >> 2], l[u + 4 >> 2] = v, v = l[4 + (g = be = z + 1544 | 0) >> 2], l[(u = Me = z + 1392 | 0) >> 2] = l[g >> 2], l[u + 4 >> 2] = v, v = l[4 + (g = le = z + 1536 | 0) >> 2], l[(u = Te = z + 1384 | 0) >> 2] = l[g >> 2], l[u + 4 >> 2] = v, v = l[4 + (g = ge = z + 1528 | 0) >> 2], l[(u = Fe = z + 1376 | 0) >> 2] = l[g >> 2], l[u + 4 >> 2] = v, v = l[4 + (g = ve = z + 1520 | 0) >> 2], l[(u = He = z + 1368 | 0) >> 2] = l[g >> 2], l[u + 4 >> 2] = v, v = l[4 + (g = de = z + 1512 | 0) >> 2], l[(u = je = z + 1360 | 0) >> 2] = l[g >> 2], l[u + 4 >> 2] = v, u = l[z + 1508 >> 2], l[z + 1352 >> 2] = l[z + 1504 >> 2], l[z + 1356 >> 2] = u, B = Ke(L, y, $ = J << 2), q = Ke(R, U, $), l[se >> 2] = -1, g = 0, nr = e | x, ie = P(0), Be = pe(z + 1504 | 0, y, U, J, D, N, v = -1 != (0 | I) ? (I << 2) + Z | 0 : 0, m, (Qe = (0 | S) == (0 | me)) ? 0 : (a[Ae >> 1] << m << 2) + ue | 0, _, nr), !(De = J >>> 0 < 4)) for (u = -4 & J, x = 0; te = P(d[(I = 12 | (e = g << 2)) + B >> 2] * d[y + I >> 2]), we = P(d[(I = 8 | e) + B >> 2] * d[y + I >> 2]), ie = P(te + P(we + P(P(d[(I = 4 | e) + B >> 2] * d[y + I >> 2]) + P(P(d[e + B >> 2] * d[e + y >> 2]) + ie)))), g = g + 4 | 0, (0 | u) != (0 | (x = x + 4 | 0)););
											if (e = 0, ce = 3 & J) for (; ie = P(P(d[(u = g << 2) + B >> 2] * d[u + y >> 2]) + ie), g = g + 1 | 0, (0 | ce) != (0 | (e = e + 1 | 0)););
											if (g = 0, we = P(0), e = 0, !De) for (x = -4 & J, I = 0; te = P(d[(re = 12 | (u = e << 2)) + q >> 2] * d[U + re >> 2]), he = P(d[(re = 8 | u) + q >> 2] * d[U + re >> 2]), we = P(te + P(he + P(P(d[(re = 4 | u) + q >> 2] * d[U + re >> 2]) + P(P(d[u + q >> 2] * d[u + U >> 2]) + we)))), e = e + 4 | 0, (0 | x) != (0 | (I = I + 4 | 0)););
											if (ce) for (; we = P(P(d[(u = e << 2) + q >> 2] * d[u + U >> 2]) + we), e = e + 1 | 0, (0 | ce) != (0 | (g = g + 1 | 0)););
											if (u = l[C + 44 >> 2], l[(e = re = z + 1456 | 0) >> 2] = l[C + 40 >> 2], l[e + 4 >> 2] = u, u = l[C + 36 >> 2], l[(e = Le = z + 1448 | 0) >> 2] = l[C + 32 >> 2], l[e + 4 >> 2] = u, u = l[C + 28 >> 2], l[(e = Re = z + 1440 | 0) >> 2] = l[C + 24 >> 2], l[e + 4 >> 2] = u, u = l[C + 20 >> 2], l[(e = Ve = z + 1432 | 0) >> 2] = l[C + 16 >> 2], l[e + 4 >> 2] = u, u = l[ee + 4 >> 2], l[(e = Xe = z + 1424 | 0) >> 2] = l[ee >> 2], l[e + 4 >> 2] = u, e = l[C >> 2], u = l[C + 4 >> 2], I = l[de + 4 >> 2], l[(g = Ye = z + 1296 | 0) >> 2] = l[de >> 2], l[g + 4 >> 2] = I, I = l[ve + 4 >> 2], l[(g = xe = z + 1304 | 0) >> 2] = l[ve >> 2], l[g + 4 >> 2] = I, I = l[ge + 4 >> 2], l[(g = Oe = z + 1312 | 0) >> 2] = l[ge >> 2], l[g + 4 >> 2] = I, I = l[le + 4 >> 2], l[(g = Ue = z + 1320 | 0) >> 2] = l[le >> 2], l[g + 4 >> 2] = I, I = l[be + 4 >> 2], l[(g = Se = z + 1328 | 0) >> 2] = l[be >> 2], l[g + 4 >> 2] = I, I = l[se + 4 >> 2], l[(g = Je = z + 1336 | 0) >> 2] = l[se >> 2], l[g + 4 >> 2] = I, l[z + 1344 >> 2] = l[Ne >> 2], l[z + 1416 >> 2] = e, l[z + 1420 >> 2] = u, e = l[z + 1508 >> 2], l[z + 1288 >> 2] = l[z + 1504 >> 2], l[z + 1292 >> 2] = e, br = Ke(V, y, $), lr = Ke(X, U, $), Qe || Ke(H, (a[Ae >> 1] << m << 2) + ue | 0, $), x = Ke(z, ar = K + ir | 0, or = Ar - K | 0), l[C + 4 >> 2] = Ar, l[C >> 2] = ir, e = l[Ze + 4 >> 2], l[ee + 8 >> 2] = l[Ze >> 2], l[ee + 12 >> 2] = e, e = l[x + 1492 >> 2], l[ee >> 2] = l[x + 1488 >> 2], l[ee + 4 >> 2] = e, l[C + 24 >> 2] = K, l[fe + 16 >> 2] = l[fr >> 2], e = l[Ge + 4 >> 2], l[fe + 8 >> 2] = l[Ge >> 2], l[fe + 12 >> 2] = e, e = l[x + 1468 >> 2], l[fe >> 2] = l[x + 1464 >> 2], l[fe + 4 >> 2] = e, e = l[je + 4 >> 2], l[de >> 2] = l[je >> 2], l[de + 4 >> 2] = e, e = l[He + 4 >> 2], l[ve >> 2] = l[He >> 2], l[ve + 4 >> 2] = e, e = l[Fe + 4 >> 2], l[ge >> 2] = l[Fe >> 2], l[ge + 4 >> 2] = e, e = l[Te + 4 >> 2], l[le >> 2] = l[Te >> 2], l[le + 4 >> 2] = e, e = l[Me + 4 >> 2], l[be >> 2] = l[Me >> 2], l[be + 4 >> 2] = e, e = l[We + 4 >> 2], l[se >> 2] = l[We >> 2], l[se + 4 >> 2] = e, l[Ne >> 2] = l[tr >> 2], e = l[x + 1356 >> 2], l[x + 1504 >> 2] = l[x + 1352 >> 2], l[x + 1508 >> 2] = e, u = Ke(y, B, $), g = Ke(U, q, $), rr || (e = l[r + 32 >> 2], Ke(((y = (I = a[e + (Ce << 1) >> 1]) - a[e + (A << 1) >> 1] << m) << 2) + Z | 0, ((y << 1) - (e = a[e + ($e << 1) >> 1] - I << m) << 2) + Z | 0, e - y << 2)), l[x + 1552 >> 2] = 1, e = 0, he = P(0), I = pe(x + 1504 | 0, u, g, J, D, N, v, m, Qe ? 0 : (a[Ae >> 1] << m << 2) + ue | 0, _, nr), !De) for (U = -4 & J, y = 0; te = P(d[(K = 12 | (v = e << 2)) + B >> 2] * d[u + K >> 2]), qe = P(d[(K = 8 | v) + B >> 2] * d[u + K >> 2]), he = P(te + P(qe + P(P(d[(K = 4 | v) + B >> 2] * d[u + K >> 2]) + P(P(d[v + B >> 2] * d[u + v >> 2]) + he)))), e = e + 4 | 0, (0 | U) != (0 | (y = y + 4 | 0)););
											if (U = 0, ce) for (; he = P(P(d[(v = e << 2) + B >> 2] * d[u + v >> 2]) + he), e = e + 1 | 0, (0 | ce) != (0 | (U = U + 1 | 0)););
											if (te = ae, ae = P((ae < ze ? ae : ze) / P(3)), te = P(te + ae), qe = P(te * ie), U = 0, ie = P(0), B = 0, !De) for (v = -4 & J, y = 0; kr = P(d[(K = 12 | (e = B << 2)) + q >> 2] * d[g + K >> 2]), gr = P(d[(K = 8 | e) + q >> 2] * d[g + K >> 2]), ie = P(kr + P(gr + P(P(d[(K = 4 | e) + q >> 2] * d[g + K >> 2]) + P(P(d[e + q >> 2] * d[e + g >> 2]) + ie)))), B = B + 4 | 0, (0 | v) != (0 | (y = y + 4 | 0)););
											if (ce) for (; ie = P(P(d[(e = B << 2) + q >> 2] * d[e + g >> 2]) + ie), B = B + 1 | 0, (0 | ce) != (0 | (U = U + 1 | 0)););
											v = 0, ae = P(ze + ae), P(qe + P(ae * we)) >= P(P(te * he) + P(ae * ie)) && (e = l[x + 1420 >> 2], l[C >> 2] = l[x + 1416 >> 2], l[C + 4 >> 2] = e, e = l[re + 4 >> 2], l[C + 40 >> 2] = l[re >> 2], l[C + 44 >> 2] = e, e = l[Le + 4 >> 2], l[C + 32 >> 2] = l[Le >> 2], l[C + 36 >> 2] = e, e = l[Re + 4 >> 2], l[C + 24 >> 2] = l[Re >> 2], l[C + 28 >> 2] = e, e = l[Ve + 4 >> 2], l[C + 16 >> 2] = l[Ve >> 2], l[C + 20 >> 2] = e, e = l[Xe + 4 >> 2], l[ee >> 2] = l[Xe >> 2], l[ee + 4 >> 2] = e, e = l[Ye + 4 >> 2], l[de >> 2] = l[Ye >> 2], l[de + 4 >> 2] = e, e = l[xe + 4 >> 2], l[ve >> 2] = l[xe >> 2], l[ve + 4 >> 2] = e, e = l[Oe + 4 >> 2], l[ge >> 2] = l[Oe >> 2], l[ge + 4 >> 2] = e, e = l[Ue + 4 >> 2], l[le >> 2] = l[Ue >> 2], l[le + 4 >> 2] = e, e = l[Se + 4 >> 2], l[be >> 2] = l[Se >> 2], l[be + 4 >> 2] = e, e = l[Je + 4 >> 2], l[se >> 2] = l[Je >> 2], l[se + 4 >> 2] = e, e = l[x + 1292 >> 2], l[x + 1504 >> 2] = l[x + 1288 >> 2], l[x + 1508 >> 2] = e, Ke(u, br, $), Ke(g, lr, $), Qe || Ke((a[Ae >> 1] << m << 2) + ue | 0, H, $), Ke(ar, x, or), I = Be), g = I;
											break r;
										}
										v = 0, l[z + 1552 >> 2] = 0, g = pe(z + 1504 | 0, y, U, J, D, N, -1 != (0 | I) ? (I << 2) + Z | 0 : 0, m, (0 | S) != (0 | me) ? (a[Ae >> 1] << m << 2) + ue | 0 : 0, _, e | x);
									} else v = 0, g = ke(z + 1504 | 0, y, J, D, N, -1 != (0 | I) ? (I << 2) + Z | 0 : 0, m, (0 | S) != (0 | me) ? (a[Ae >> 1] << m << 2) + ue | 0 : 0, P(1), _, e | x);
									e = g;
								}
								if (n[(u = S << M) + o | 0] = g, n[(u + _e | 0) + o | 0] = e, e = l[c + Ee >> 2], l[z + 1560 >> 2] = 0, B = e + (Ie + er | 0) | 0, x = J << 3 < (0 | D), (0 | i) == (0 | E)) break;
							}
							e = l[z + 1544 >> 2];
						}
						l[Y >> 2] = e, O = z + 1568 | 0;
					}
					function te(e, r, A, i) {
						var f = 0, t = 0, o = 0, s = 0, c = 0, u = 0, k = 0, v = 0, d = 0, w = 0, P = 0, p = 0, C = 0, m = 0, Q = 0, D = 0, y = 0, I = 0, E = 0, z = 0, Z = 0, G = 0, N = 0, W = 0, M = 0, T = 0, F = 0, H = 0, j = 0, L = 0, R = 0, V = 0, X = 0, Y = 0, x = 0;
						if ((0 | (o = l[e + 2316 >> 2])) != l[e + 4252 >> 2] && (l[e + 4252 >> 2] = o, l[(v = e + 4244 | 0) >> 2] = 65536, l[v + 4 >> 2] = 65536, l[(v = e + 4256 | 0) >> 2] = 2, l[v + 4 >> 2] = 20, l[e + 4172 >> 2] = l[e + 2328 >> 2] << 7), i) {
							if (O = s = O + -64 | 0, Q = s - (15 + ((i = l[e + 2336 >> 2]) + l[e + 2328 >> 2] << 2) & -16) | 0, O = o = Q, O = o = o - (15 + (i << 1) & -16) | 0, l[s + 8 >> 2] = l[e + 4244 >> 2] >> 6, z = (E = l[e + 4248 >> 2]) >> 6, l[s + 12 >> 2] = z, l[e + 2376 >> 2] && (a[(i = e + 4210 | 0) >> 1] = 0, a[i + 2 >> 1] = 0, a[i + 4 >> 1] = 0, a[i + 6 >> 1] = 0, a[(i = e + 4202 | 0) >> 1] = 0, a[i + 2 >> 1] = 0, a[i + 4 >> 1] = 0, a[i + 6 >> 1] = 0, a[(i = e + 4194 | 0) >> 1] = 0, a[i + 2 >> 1] = 0, a[i + 4 >> 1] = 0, a[i + 6 >> 1] = 0, a[(i = e + 4186 | 0) >> 1] = 0, a[i + 2 >> 1] = 0, a[i + 4 >> 1] = 0, a[i + 6 >> 1] = 0), v = r, D = A, P = s + 52 | 0, k = s + 60 | 0, d = s + 48 | 0, w = s + 56 | 0, u = e + 4 | 0, f = l[e + 2324 >> 2], A = 0, p = O, r = l[e + 2332 >> 2], O = i = p - (15 + (r << 2) & -16) | 0, (0 | r) <= 0) c = i + (r << 1) | 0;
							else {
								for (C = h(r, f - 2 | 0), y = 1 + ((c = l[s + 8 >> 2]) >> 15) >> 1, c = c << 16 >> 16; t = l[u + (A + C << 2) >> 2], t = ((h(c, 65535 & t) >> 16) + h(c, t >> 16) | 0) + h(t, y) | 0, a[i + (A << 1) >> 1] = (0 | t) > 8388607 ? 32767 : (0 | t) < -8388608 ? -32768 : t >>> 8 | 0, (0 | r) != (0 | (A = A + 1 | 0)););
								if (c = i + (r << 1) | 0, !((0 | r) <= 0)) for (C = h(r, f - 1 | 0), y = 1 + ((A = l[s + 12 >> 2]) >> 15) >> 1, f = A << 16 >> 16, A = 0; t = l[u + (A + C << 2) >> 2], t = ((h(f, 65535 & t) >> 16) + h(f, t >> 16) | 0) + h(t, y) | 0, a[(A << 1) + c >> 1] = (0 | t) > 8388607 ? 32767 : (0 | t) < -8388608 ? -32768 : t >>> 8 | 0, (0 | r) != (0 | (A = A + 1 | 0)););
							}
							er(P, k, i, r), er(d, w, c, r), O = p, c = l[e + 4256 >> 2], l[s + 52 >> 2] >> l[s + 56 >> 2] < l[s + 48 >> 2] >> l[s + 60 >> 2] ? (u = c - 1 | 0, c = l[e + 4260 >> 2]) : u = l[e + 4260 >> 2], k = g[e + 4228 >> 1], r = l[e + 4160 >> 2], i = l[e + 4164 >> 2], Lr(A = e + 4186 | 0, l[e + 2340 >> 2], 64881), Ke(s + 16 | 0, A, (f = l[e + 2340 >> 2]) << 1), P = a[(r = ((0 | r) > 0 ? 1 : r) << 1) + (2 == (0 | i) ? 12206 : 12210) >> 1], p = a[r + 12202 >> 1], l[e + 4160 >> 2] || (2 != l[e + 4164 >> 2] ? (r = Qe(A, f), P = (h((r = (0 | (r = (0 | r) >= 134217728 ? 134217728 : r)) <= 4194304 ? 4194304 : r) << 3 & 65528, P) >> 16) + h(r >>> 13 | 0, P) >>> 14 | 0, f = l[e + 2340 >> 2], k = 16384) : (r = 16384 - (g[e + 4184 >> 1] + (g[e + 4182 >> 1] + (g[e + 4180 >> 1] + (g[e + 4176 >> 1] + g[e + 4178 >> 1] | 0) | 0) | 0) | 0) << 16 >> 16, k = h(a[e + 4240 >> 1], (0 | r) <= 3277 ? 3277 : r) >>> 14 | 0));
							e: {
								if ((0 | (r = (A = l[e + 2336 >> 2]) - ((d = 1 + (l[e + 4172 >> 2] >> 7) >> 1) + f | 0) | 0)) > 2) {
									if (y = l[e + 4224 >> 2], Br((r = (i = r - 2 | 0) << 1) + o | 0, 1348 + (e + r | 0) | 0, s + 16 | 0, A - i | 0, f), r = l[e + 4248 >> 2], f = B(C = (r ^ (f = r >> 31)) - f | 0), w = 0 - (h(r = (t = 536870911 / (0 | (m = (w = r << f - 1) >> 16)) | 0) << 16 >> 16, m) + (h(r, 65535 & w) >> 16) << 3) | 0, r = ((h(w, 1 + (t >> 15) >> 1) + (t << 16) | 0) + h(r, w >> 16) | 0) + (h(r, 65528 & w) >> 16) | 0, C >>> 0 <= 65535 ? (w = -2147483648 >> (f = f - 16 | 0), r = ((0 | r) > (0 | (t = 2147483647 >>> f | 0)) ? t : (0 | r) > (0 | w) ? r : w) << f) : r >>= 16 - f, (0 | (f = (w = l[e + 2340 >> 2]) + i | 0)) < (0 | (m = l[e + 2336 >> 2]))) for (i = 65535 & (r = (0 | r) >= 1073741823 ? 1073741823 : r), r >>= 16; t = a[o + (f << 1) >> 1], l[Q + (f << 2) >> 2] = (h(t, i) >> 16) + h(r, t), (0 | m) > (0 | (f = f + 1 | 0)););
									if ((0 | (Z = l[e + 2324 >> 2])) > 0) {
										for (T = ((((0 | (r = h(c, u))) <= 128 ? 128 : r) << 2) + e | 0) - 508 | 0, G = h(a[e + 2316 >> 1], 4608), u = g[e + 4184 >> 1], i = g[e + 4182 >> 1], o = g[e + 4180 >> 1], c = g[e + 4178 >> 1], t = g[e + 4176 >> 1], C = l[e + 4172 >> 2], F = P << 16 >> 16, N = l[e + 2332 >> 2];;) {
											if ((0 | N) <= 0) r = k << 16 >> 16, u = u << 16 >> 16, i = i << 16 >> 16, o = o << 16 >> 16, c = c << 16 >> 16, t = t << 16 >> 16;
											else for (f = 8 + (Q + (A - d << 2) | 0) | 0, r = k << 16 >> 16, u = u << 16 >> 16, i = i << 16 >> 16, o = o << 16 >> 16, c = c << 16 >> 16, t = t << 16 >> 16, P = 0; k = l[f >> 2], d = h(k >> 16, t) + (h(65535 & k, t) >> 16) | 0, k = l[f - 4 >> 2], d = (d + h(k >> 16, c) | 0) + (h(65535 & k, c) >> 16) | 0, k = l[f - 8 >> 2], d = (d + h(k >> 16, o) | 0) + (h(65535 & k, o) >> 16) | 0, k = l[f - 12 >> 2], d = (d + h(k >> 16, i) | 0) + (h(65535 & k, i) >> 16) | 0, k = l[f - 16 >> 2], d = (d + h(k >> 16, u) | 0) + (h(65535 & k, u) >> 16) | 0, y = h(y, 196314165) + 907633515 | 0, k = l[T + (y >>> 23 & 508) >> 2], l[Q + (A << 2) >> 2] = 8 + ((d + h(k >> 16, r) | 0) + (h(65535 & k, r) >> 16) << 2), A = A + 1 | 0, f = f + 4 | 0, (0 | N) != (0 | (P = P + 1 | 0)););
											if (C = (0 | (f = h(C >> 16, 655) + C + (h(65535 & C, 655) >>> 16) | 0)) < (0 | G) ? f : G, l[e + 4172 >> 2] = C, d = 1 + (C >> 7) >> 1, k = h(r, F) >>> 15 | 0, u = h(u, p) >>> 15 | 0, i = h(i, p) >>> 15 | 0, o = h(o, p) >>> 15 | 0, c = h(c, p) >>> 15 | 0, t = h(t, p) >>> 15 | 0, (0 | Z) == (0 | (W = W + 1 | 0))) break;
										}
										a[e + 4184 >> 1] = u, a[e + 4182 >> 1] = i, a[e + 4180 >> 1] = o, a[e + 4178 >> 1] = c, a[e + 4176 >> 1] = t;
									}
									if (r = l[e + 1288 >> 2], l[(A = t = (Q + (m << 2) | 0) - 64 | 0) >> 2] = l[e + 1284 >> 2], l[A + 4 >> 2] = r, A = l[4 + (r = e + 1340 | 0) >> 2], l[t + 56 >> 2] = l[r >> 2], l[t + 60 >> 2] = A, A = l[4 + (r = e + 1332 | 0) >> 2], l[t + 48 >> 2] = l[r >> 2], l[t + 52 >> 2] = A, A = l[4 + (r = e + 1324 | 0) >> 2], l[t + 40 >> 2] = l[r >> 2], l[t + 44 >> 2] = A, A = l[4 + (r = e + 1316 | 0) >> 2], l[t + 32 >> 2] = l[r >> 2], l[t + 36 >> 2] = A, A = l[4 + (r = e + 1308 | 0) >> 2], l[t + 24 >> 2] = l[r >> 2], l[t + 28 >> 2] = A, A = l[4 + (r = e + 1300 | 0) >> 2], l[t + 16 >> 2] = l[r >> 2], l[t + 20 >> 2] = A, A = l[4 + (r = e + 1292 | 0) >> 2], l[t + 8 >> 2] = l[r >> 2], l[t + 12 >> 2] = A, (0 | w) >= 10) {
										if ((0 | (C = l[e + 2328 >> 2])) > 0) for (R = 1 & w, V = w >>> 1 | 0, X = (-2 & w) - 12 | 0, Y = 1 + (E >> 21) >> 1, A = l[t + 28 >> 2], r = l[t + 36 >> 2], i = l[t + 44 >> 2], o = l[t + 52 >> 2], f = l[t + 60 >> 2], Q = z << 16 >> 16, m = a[s + 34 >> 1], G = a[s + 32 >> 1], N = a[s + 30 >> 1], E = a[s + 28 >> 1], z = a[s + 26 >> 1], Z = a[s + 24 >> 1], T = a[s + 22 >> 1], F = a[s + 20 >> 1], W = a[s + 18 >> 1], H = a[s + 16 >> 1], x = w >>> 0 < 11, P = 0;;) {
											if (u = (h(f >> 16, H) + V | 0) + (h(65535 & f, H) >> 16) | 0, c = l[56 + (f = t + (P << 2) | 0) >> 2], u = (((u + h(W, c >> 16) | 0) + (h(W, 65535 & c) >> 16) | 0) + h(F, o >> 16) | 0) + (h(F, 65535 & o) >> 16) | 0, o = l[f + 48 >> 2], p = (((u + h(T, o >> 16) | 0) + (h(T, 65535 & o) >> 16) | 0) + h(Z, i >> 16) | 0) + (h(Z, 65535 & i) >> 16) | 0, i = l[f + 40 >> 2], u = l[f + 32 >> 2], A = (((((((p + h(z, i >> 16) | 0) + (h(z, 65535 & i) >> 16) | 0) + h(E, r >> 16) | 0) + (h(E, 65535 & r) >> 16) | 0) + h(N, u >> 16) | 0) + (h(N, 65535 & u) >> 16) | 0) + h(G, A >> 16) | 0) + (h(G, 65535 & A) >> 16) | 0, r = l[f + 24 >> 2], r = (A + h(m, r >> 16) | 0) + (h(m, 65535 & r) >> 16) | 0, p = P + 16 | 0, !x) {
												if (A = 0, f = 10, 11 != (0 | w)) for (; j = a[(I = s + 16 | 0) + (2 | (M = f << 1)) >> 1], L = l[56 + (t + (P - f << 2) | 0) >> 2], I = a[I + M >> 1], M = l[t + (p + (-1 ^ f) << 2) >> 2], r = (h(j, L >> 16) + ((r + h(I, M >> 16) | 0) + (h(I, 65535 & M) >> 16) | 0) | 0) + (h(65535 & L, j) >> 16) | 0, f = f + 2 | 0, I = (0 | A) != (0 | X), A = A + 2 | 0, I;);
												R && (A = a[(s + 16 | 0) + (f << 1) >> 1], f = l[t + (p + (-1 ^ f) << 2) >> 2], r = (r + h(A, f >> 16) | 0) + (h(A, 65535 & f) >> 16) | 0);
											}
											if (f = (0 | (f = (A = l[(p = t + (p << 2) | 0) >> 2]) + (r = ((0 | (r = (0 | r) <= -134217728 ? -134217728 : r)) >= 134217727 ? 134217727 : r) << 4) | 0)) >= 0 ? (r & A) < 0 ? -2147483648 : f : (r | A) >= 0 ? 2147483647 : f, l[p >> 2] = f, r = (h(Q, f >> 16) + h(f, Y) | 0) + (h(Q, 65535 & f) >> 16) | 0, a[D + (P << 1) >> 1] = (0 | r) > 8388479 ? 32767 : (0 | r) < -8388736 ? -32768 : 1 + (r >>> 7 | 0) >>> 1 | 0, A = u, r = i, i = o, o = c, (0 | C) == (0 | (P = P + 1 | 0))) break;
										}
										i = l[4 + (r = t + (C << 2) | 0) >> 2], l[(A = e + 1284 | 0) >> 2] = l[r >> 2], l[A + 4 >> 2] = i, i = l[r + 60 >> 2], l[A + 56 >> 2] = l[r + 56 >> 2], l[A + 60 >> 2] = i, i = l[r + 52 >> 2], l[A + 48 >> 2] = l[r + 48 >> 2], l[A + 52 >> 2] = i, i = l[r + 44 >> 2], l[A + 40 >> 2] = l[r + 40 >> 2], l[A + 44 >> 2] = i, i = l[r + 36 >> 2], l[A + 32 >> 2] = l[r + 32 >> 2], l[A + 36 >> 2] = i, i = l[r + 28 >> 2], l[A + 24 >> 2] = l[r + 24 >> 2], l[A + 28 >> 2] = i, i = l[r + 20 >> 2], l[A + 16 >> 2] = l[r + 16 >> 2], l[A + 20 >> 2] = i, i = l[r + 12 >> 2], l[A + 8 >> 2] = l[r + 8 >> 2], l[A + 12 >> 2] = i, a[e + 4228 >> 1] = k, l[e + 4224 >> 2] = y, l[v + 12 >> 2] = d, l[v + 8 >> 2] = d, l[v + 4 >> 2] = d, l[v >> 2] = d, O = s - -64 | 0;
										break e;
									}
									mr(9526, 4445, 348), b();
								}
								mr(10058, 4445, 294), b();
							}
							l[e + 4160 >> 2] = l[e + 4160 >> 2] + 1;
						} else {
							A = n[e + 2765 | 0], l[e + 4164 >> 2] = A;
							e: {
								r: {
									A: {
										if (2 == (0 | A)) {
											if (c = l[e + 2332 >> 2], o = l[e + 2324 >> 2], (0 | (D = l[(s = ((o << 2) + r | 0) - 4 | 0) >> 2])) <= 0 | !o) break A;
											for (v = e + 4176 | 0, A = 0; i = h(f = (-1 ^ u) + o | 0, 10) + r | 0, (0 | (i = (((a[i + 98 >> 1] + a[i + 96 >> 1] | 0) + a[i + 100 >> 1] | 0) + a[i + 102 >> 1] | 0) + a[i + 104 >> 1] | 0)) > (0 | A) && (A = h(f << 16 >> 16, 10) + r | 0, a[v + 8 >> 1] = g[A + 104 >> 1], D = g[A + 100 >> 1] | g[A + 102 >> 1] << 16, A = g[A + 96 >> 1] | g[A + 98 >> 1] << 16, a[v >> 1] = A, a[v + 2 >> 1] = A >>> 16, a[v + 4 >> 1] = D, a[v + 6 >> 1] = D >>> 16, l[e + 4172 >> 2] = l[(f << 2) + r >> 2] << 8, D = l[s >> 2], A = i), (0 | h(u = u + 1 | 0, c)) < (0 | D) & (0 | o) != (0 | u););
											if (l[v >> 2] = 0, l[v + 4 >> 2] = 0, a[v + 8 >> 1] = 0, a[e + 4180 >> 1] = A, (0 | A) <= 11468) break r;
											if (A >>> 0 < 15566) break e;
											a[e + 4180 >> 1] = h(A << 16 >> 16, 255016960 / (A >>> 0) | 0) >>> 14;
											break e;
										}
										l[(A = e + 4176 | 0) >> 2] = 0, l[A + 4 >> 2] = 0, a[e + 4184 >> 1] = 0, l[e + 4172 >> 2] = h(o << 16 >> 16, 4608), c = l[e + 2332 >> 2], o = l[e + 2324 >> 2];
										break e;
									}
									l[e + 4176 >> 2] = 0, l[e + 4180 >> 2] = 0, A = 0;
								}
								a[e + 4176 >> 1] = 0, a[e + 4178 >> 1] = 0, a[(i = e + 4182 | 0) >> 1] = 0, a[i + 2 >> 1] = 0, a[e + 4180 >> 1] = h(11744256 / (((0 | A) <= 1 ? 1 : A) >>> 0) << 16 >> 16, A << 16 >> 16) >>> 10;
							}
							Ke(e + 4186 | 0, r - -64 | 0, l[e + 2340 >> 2] << 1), a[e + 4240 >> 1] = l[r + 136 >> 2], A = l[8 + (r = (o << 2) + r | 0) >> 2], r = l[r + 12 >> 2], l[e + 4260 >> 2] = c, l[(i = e + 4244 | 0) >> 2] = A, l[i + 4 >> 2] = r, l[e + 4256 >> 2] = o;
						}
					}
					function ne(e, r, A, i, f, t, n, o, s, c, u) {
						var k, g, v = P(0), w = 0, m = P(0), D = 0, y = 0, I = 0, E = P(0), z = 0, Z = 0, G = P(0), N = P(0), W = 0, M = 0, T = P(0), F = 0, H = P(0), j = P(0);
						M = l[e + 36 >> 2], k = l[e + 28 >> 2], w = l[e + 16 >> 2], g = l[e >> 2], D = 1, Z = (f << 1) + ((y = 2 == (0 | f) & !!(0 | c)) ? -2 : -1) | 0;
						e: {
							r: {
								A: {
									i: {
										f: {
											t: {
												n: {
													a: {
														o: {
															s: {
																c: {
																	if (I = l[t >> 2], F = l[e + 8 >> 2], z = l[e + 12 >> 2], W = (I - (s = a[l[F + 56 >> 2] + (z << 1) >> 1] + (s << 3) | 0) | 0) - 32 | 0, !((0 | (s = (0 | (s = (0 | (s = (I + h(Z, (s >> 1) + (y ? -16 : -4) | 0) | 0) / (0 | Z) | 0)) > (0 | W) ? W : s)) >= 64 ? 64 : s)) >= 4 && (0 | (D = 1 + (a[39376 + ((7 & s) << 1) >> 1] >> 14 - (s >>> 3 | 0)) & -2)) >= 257)) {
																		D = c && (0 | w) <= (0 | z) ? 1 : D;
																		u: {
																			b: {
																				l: {
																					if (g) {
																						y = 0;
																						k: {
																							g: {
																								if (c) {
																									if ((0 | f) <= 0) break g;
																									if (y = 1 & f, 1 != (0 | f)) for (I = -2 & f, v = P(10000000036274937e-31), s = 0, m = P(10000000036274937e-31), Z = 0; E = d[(W = 4 | (w = s << 2)) + A >> 2], N = d[i + W >> 2], G = P(E - N), j = P(G * G), G = d[A + w >> 2], T = d[i + w >> 2], H = P(G - T), m = P(j + P(P(H * H) + m)), E = P(E + N), N = P(E * E), E = P(G + T), v = P(N + P(P(E * E) + v)), s = s + 2 | 0, (0 | I) != (0 | (Z = Z + 2 | 0)););
																									else v = P(10000000036274937e-31), s = 0, m = P(10000000036274937e-31);
																									if (!y) break k;
																									E = d[(s <<= 2) + A >> 2], N = d[i + s >> 2], G = P(E - N), m = P(P(G * G) + m), E = P(E + N), v = P(P(E * E) + v);
																									break k;
																								}
																								if (!((0 | f) <= 0)) {
																									if (I = 3 & f, Z = 0, f >>> 0 < 4) s = 0;
																									else for (W = -4 & f, s = 0; v = d[(12 | (w = s << 2)) + A >> 2], G = P(v * v), v = d[(8 | w) + A >> 2], N = P(v * v), v = d[(4 | w) + A >> 2], T = P(v * v), v = d[A + w >> 2], m = P(G + P(N + P(T + P(P(v * v) + m)))), s = s + 4 | 0, (0 | W) != (0 | (y = y + 4 | 0)););
																									if (I) for (; v = d[(s << 2) + A >> 2], m = P(P(v * v) + m), s = s + 1 | 0, (0 | I) != (0 | (Z = Z + 1 | 0)););
																									if (y = 3 & f, I = 0, f >>> 0 < 4) s = 0;
																									else for (W = -4 & f, s = 0, Z = 0; v = d[(12 | (w = s << 2)) + i >> 2], G = P(v * v), v = d[(8 | w) + i >> 2], N = P(v * v), v = d[(4 | w) + i >> 2], T = P(v * v), v = d[i + w >> 2], E = P(G + P(N + P(T + P(P(v * v) + E)))), s = s + 4 | 0, (0 | W) != (0 | (Z = Z + 4 | 0)););
																									if (y) for (; v = d[(s << 2) + i >> 2], E = P(P(v * v) + E), s = s + 1 | 0, (0 | y) != (0 | (I = I + 1 | 0)););
																									v = P(m + P(10000000036274937e-31)), m = P(E + P(10000000036274937e-31));
																									break k;
																								}
																							}
																							m = P(10000000036274937e-31), v = P(10000000036274937e-31);
																						}
																						if (N = P(Q(m)), m = P(N * N), G = P(Q(v)), v = P(G * G), E = P(0), P(m + v) < P(1000000045813705e-33) || (E = P(P(1.5707963705062866) - P(P(P(N * G) * P(P(v * P(.43157973885536194)) + m)) / P(P(P(v * P(.6784840226173401)) + m) * P(P(v * P(.0859554186463356)) + m)))), v < m || (E = P(P(P(P(P(N * G) * P(P(m * P(.43157973885536194)) + v)) / P(P(P(m * P(.6784840226173401)) + v) * P(P(m * P(.0859554186463356)) + v))) + P(1.5707963705062866)) + P(-1.5707963705062866)))), m = P(C(P(P(E * P(10430.3818359375)) + P(.5)))), s = P(p(m)) < P(2147483648) ? ~~m : -2147483648, Z = ZA(k), 1 == (0 | D)) break u;
																						k: {
																							g: {
																								if (c) {
																									if (e = l[e + 48 >> 2]) break g;
																									e = h(s, D) - -8192 >> 14;
																									break k;
																								}
																								if (s = (y = (w = h(s, D)) - -8192 | 0) >> 14, l[e + 56 >> 2] ? (0 | w) < 8192 || (0 | s) >= (0 | D) ? e = s : (w = h((y = (w = ((-16384 & y) >>> 0) / ((e = D) >>> 0) | 0) << 16) >> 13, w << 16 >> 16) + 32768 >> 16, I = (h((h(8277 + (h(w, 2147483022) + 16384 >>> 15 | 0) & 65535, w) << 1) - 501383168 >> 16, w) + 16384 >>> 15 | 0) - w << 16 >> 16 ^ -32768, W = B(I), w = h((w = 1073741824 - y | 0) >> 13, w >> 16) + 32768 >> 16, w = (w = (h((h(8277 + (h(w, 2147483022) + 16384 >>> 15 | 0) & 65535, w) << 1) - 501383168 >> 16, w) + 16384 >>> 15 | 0) - w << 16 >> 16 ^ -32768) << (y = B(w)) - 17 << 16 >> 16, (0 | (w = h((W - y << 11) - (h(7932 + (h(I = I << W - 17 << 16 >> 16, 2147481051) + 16384 >>> 15 | 0) & 65535, I) + 16384 >>> 15 | 0) + (h(7932 + (h(w, 2147481051) + 16384 >>> 15 | 0) & 65535, w) + 16384 >>> 15) << 16 >> 16, (f << 7) - 128 << 16 >> 16) + 16384 >> 15)) > (0 | (y = l[t >> 2])) || (e = (0 | w) >= (0 - y | 0) ? s : 0)) : e = s, (0 | o) < 2) break l;
																								break o;
																							}
																							e = (o = (-1 ^ e) >>> 31 | 0) + ((0 | (e = (0 | (e = h(s, D) + ((0 | ((0 | s) > 8192 ? 32767 : -32767)) / (0 | D) | 0) | 0)) >= 0 ? e >>> 14 | 0 : 0)) < (0 | D) ? e : D - 1 | 0) | 0;
																						}
																						if ((0 | f) <= 2) break o;
																						s = h(o = (0 | D) / 2 | 0, 3) + 3 | 0, w = h(e, 3), lr(k, (y = (0 | e) > (0 | o)) ? (s + (-1 ^ o) | 0) + e | 0 : w, y ? (s - o | 0) + e | 0 : w + 3 | 0, o + s | 0);
																						break a;
																					}
																					if (Z = ZA(k), 1 == (0 | D)) break c;
																					if (!(!c | (0 | f) < 3)) {
																						e = MA(k, y = (o = (0 | D) / 2 | 0) + (s = h(w = o + 1 | 0, 3)) | 0), w = h(e = (0 | s) > (0 | e) ? (0 | e) / 3 | 0 : e - (w << 1) | 0, 3), Or(k, (I = (0 | e) > (0 | o)) ? e + (s + (-1 ^ o) | 0) | 0 : w, I ? (s - o | 0) + e | 0 : w + 3 | 0, y);
																						break a;
																					}
																					if (!c & (0 | o) <= 1) break b;
																					e = Ve(k, D + 1 | 0);
																					break a;
																				}
																				w = 1 + (o = D - e | 0) | 0, y = e + 1 | 0, W = (I = (0 | (s = D >> 1)) < (0 | e)) ? w : y, s = h(s = s + 1 | 0, s), lr(k, o = I ? s - (h(w, o + 2 | 0) >> 1) | 0 : h(e, y) >> 1, o + W | 0, s);
																				break a;
																			}
																			(0 | (e = MA(k, A = h(i = 1 + (o = D >> 1) | 0, i)))) < h(i, o) >> 1 ? (e = QA(e << 3 | 1) - 1 >>> 1 | 0, i = h(e, c = e + 1 | 0) >>> 1 | 0) : (e = ((i = D + 1 | 0) << 1) - QA(A + (-1 ^ e) << 3 | 1) >>> 1 | 0, i = A - (h(c = i - e | 0, 2 + (D - e | 0) | 0) >> 1) | 0), Or(k, i, i + c | 0, A), s = (e << 14 >>> 0) / (D >>> 0) | 0;
																			break f;
																		}
																		if (!c) break f;
																		if (o = 0, !(l[e + 52 >> 2] | (0 | s) < 8193 || (o = 1, (0 | f) <= 0))) {
																			if (s = 0, c = 0, f >>> 0 >= 4) for (y = -4 & f, w = 0; d[(I = (D = c << 2) + i | 0) >> 2] = -d[I >> 2], d[(I = (4 | D) + i | 0) >> 2] = -d[I >> 2], d[(I = (8 | D) + i | 0) >> 2] = -d[I >> 2], d[(D = (12 | D) + i | 0) >> 2] = -d[D >> 2], c = c + 4 | 0, (0 | y) != (0 | (w = w + 4 | 0)););
																			if (D = 3 & f) for (; d[(o = (c << 2) + i | 0) >> 2] = -d[o >> 2], o = 1, c = c + 1 | 0, (0 | D) != (0 | (s = s + 1 | 0)););
																		}
																		if ((0 | f) <= 0) break s;
																		if (m = d[M + (z + l[F + 8 >> 2] << 2) >> 2], v = d[M + (z << 2) >> 2], E = P(P(Q(P(P(m * m) + P(P(v * v) + P(10000000036274937e-31))))) + P(10000000036274937e-31)), m = P(m / E), v = P(v / E), c = 0, 1 != (0 | f)) for (z = -2 & f, D = 0; d[(M = (s = c << 2) + A | 0) >> 2] = P(v * d[M >> 2]) + P(m * d[i + s >> 2]), d[(M = (s |= 4) + A | 0) >> 2] = P(v * d[M >> 2]) + P(m * d[i + s >> 2]), c = c + 2 | 0, (0 | z) != (0 | (D = D + 2 | 0)););
																		if (!(1 & f)) break s;
																		d[(f = (f = A) + (A = c << 2) | 0) >> 2] = P(v * d[f >> 2]) + P(m * d[A + i >> 2]);
																		break s;
																	}
																	mr(7095, 3543, 669), b();
																}
																if (o = 0, !c) break n;
															}
															A = 0, l[t >> 2] < 17 || (A = 0, l[e + 32 >> 2] < 17 || (g ? (wr(k, o, 2), A = o) : A = Yr(k, 2))), o = l[e + 52 >> 2] ? 0 : A;
															break n;
														}
														Hr(k, e, D + 1 | 0);
													}
													if ((0 | e) < 0) break t;
													if (s = ((e <<= 14) >>> 0) / (D >>> 0) | 0, !c | !g) break f;
													if (!(e >>> 0 < D >>> 0)) {
														if ((0 | f) <= 0) break f;
														if (e = 0, 1 != (0 | f)) for (c = -2 & f, D = 0; m = P(d[(z = (o = e << 2) + A | 0) >> 2] * P(.7071067690849304)), w = z, v = P(d[(z = i + o | 0) >> 2] * P(.7071067690849304)), d[w >> 2] = m + v, d[z >> 2] = v - m, m = P(d[(z = (o |= 4) + A | 0) >> 2] * P(.7071067690849304)), v = P(d[(o = i + o | 0) >> 2] * P(.7071067690849304)), d[z >> 2] = m + v, d[o >> 2] = v - m, e = e + 2 | 0, (0 | c) != (0 | (D = D + 2 | 0)););
														if (!(1 & f)) break f;
														m = P(d[(A = (e <<= 2) + A | 0) >> 2] * P(.7071067690849304)), v = P(d[(e = e + i | 0) >> 2] * P(.7071067690849304)), d[A >> 2] = m + v, d[e >> 2] = v - m;
														break f;
													}
													if ((0 | f) <= 0) o = 0;
													else {
														if (m = d[M + (z + l[F + 8 >> 2] << 2) >> 2], v = d[M + (z << 2) >> 2], E = P(P(Q(P(P(m * m) + P(P(v * v) + P(10000000036274937e-31))))) + P(10000000036274937e-31)), m = P(m / E), v = P(v / E), c = 1 & f, o = 0, e = 0, 1 != (0 | f)) for (D = -2 & f, f = 0; d[(z = (s = e << 2) + A | 0) >> 2] = P(v * d[z >> 2]) + P(m * d[i + s >> 2]), d[(z = (s |= 4) + A | 0) >> 2] = P(v * d[z >> 2]) + P(m * d[i + s >> 2]), e = e + 2 | 0, (0 | D) != (0 | (f = f + 2 | 0)););
														c && (d[(A = (e <<= 2) + A | 0) >> 2] = P(v * d[A >> 2]) + P(m * d[e + i >> 2]));
													}
												}
												c = ZA(k) - Z | 0, l[t >> 2] = l[t >> 2] - c;
												break i;
											}
											mr(9160, 3543, 838), b();
										}
										if (c = ZA(k) - Z | 0, l[t >> 2] = l[t >> 2] - c, i = 16384, 16384 == (0 | s)) break A;
										if (s) break r;
										o = s;
									}
									l[u >> 2] = l[u >> 2] & ~(-1 << n), f = -16384, A = 32767, i = 0, e = 0;
									break e;
								}
								l[u >> 2] = l[u >> 2] & ~(-1 << n) << n, e = 32767, o = 0, A = 0, f = 16384;
								break e;
							}
							e = h(s << 16 >> 16, (i = s << 16) >> 13) + 32768 >> 16, A = (h((h(8277 + (h(e, 2147483022) + 16384 >>> 15 | 0) & 65535, e) << 1) - 501383168 >> 16, e) + 16384 >>> 15 | 0) - e << 16 >> 16 ^ -32768, t = B(A), e = h((e = 1073741824 - i | 0) >> 13, e >> 16) + 32768 >> 16, e = (h((h(8277 + (h(e, 2147483022) + 16384 >>> 15 | 0) & 65535, e) << 1) - 501383168 >> 16, e) + 16384 >>> 15 | 0) - e << 16 >> 16 ^ -32768, n = t - (i = B(e)) << 11, i = e << i - 17 << 16 >> 16, f = h(n - (h(7932 + (h(t = A << t - 17 << 16 >> 16, 2147481051) + 16384 >>> 15 | 0) & 65535, t) + 16384 >>> 15 | 0) + (h(7932 + (h(i, 2147481051) + 16384 >>> 15 | 0) & 65535, i) + 16384 >>> 15) << 16 >> 16, (f << 7) - 128 << 16 >> 16) + 16384 >> 15, o = 0, i = s;
						}
						l[r + 20 >> 2] = c, l[r + 16 >> 2] = i, l[r + 12 >> 2] = f, l[r + 8 >> 2] = e, l[r + 4 >> 2] = A, l[r >> 2] = o;
					}
					function ae(e, r) {
						var A, i = 0, f = 0, t = 0, o = 0, s = 0, c = 0, u = 0, k = 0, v = 0, d = 0, w = 0, P = 0, p = 0, C = 0, m = 0, Q = 0, D = 0, y = 0, I = 0, E = 0;
						v = e + 5098 | 0, A = o = O - 48 | 0, O = o;
						e: {
							r: {
								if (s = e, (0 | (e = l[e + 4584 >> 2])) < 321) {
									if ((0 | e) != (-8 & e)) break r;
									if (l[A >> 2] = 0, f = (c = e >> 3) + (i = e >> 2) | 0, l[A + 4 >> 2] = f, t = f + c | 0, l[A + 8 >> 2] = t, u = i + t | 0, l[A + 12 >> 2] = u, O = o = o - (15 + ((P = e >> 1) + u << 1) & -16) | 0, Tr(v, s + 36 | 0, o, (u << 1) + o | 0, l[s + 4584 >> 2]), Tr(o, s + 44 | 0, o, (t << 1) + o | 0, P), Tr(o, s + 52 | 0, o, (f << 1) + o | 0, i), t = a[(i = ((f = c - 1 | 0) << 1) + o | 0) >> 1] >> 1, a[i >> 1] = t, !((0 | e) < 16) && (u = (e = (0 | f) > 0 ? 1 : f) + 1 | 0, c - e & 1 ? (i = a[(v = ((e = c - 2 | 0) << 1) + o | 0) >> 1] >> 1, a[v >> 1] = i, a[(f << 1) + o >> 1] = t - i) : (i = t, e = f), (0 | c) != (0 | u))) for (; c = a[(u = (f = (e << 1) + o | 0) - 2 | 0) >> 1] >> 1, a[u >> 1] = c, a[f >> 1] = i - c, i = a[(v = ((f = e - 2 | 0) << 1) + o | 0) >> 1] >> 1, a[v >> 1] = i, a[u >> 1] = c - i, c = (0 | e) > 2, e = f, c;);
									for (a[o >> 1] = g[o >> 1] - g[s + 92 >> 1], a[s + 92 >> 1] = t;;) {
										if (D = (e = k << 2) + (A + 32 | 0) | 0, f = l[60 + (m = e + s | 0) >> 2], i = 4 - k | 0, (0 | (p = l[s + 4584 >> 2] >> ((0 | i) >= 3 ? 3 : i))) <= 3) f = (0 | f) < 0 ? 2147483647 : f, e = 0;
										else {
											if (v = 1 & (u = (0 | (c = p >> 2)) <= 1 ? 1 : c), d = l[(P = e + A | 0) >> 2], Q = u - 1 | 0) for (C = 2147483646 & u, e = 0, i = 0, t = 0; w = i, i = a[(e + d << 1) + o >> 1] >> 3, w = w + h(i, i) | 0, i = a[(d + (1 | e) << 1) + o >> 1] >> 3, i = w + h(i, i) | 0, e = e + 2 | 0, (0 | C) != (0 | (t = t + 2 | 0)););
											else e = 0, i = 0;
											if (v && (e = a[(e + d << 1) + o >> 1] >> 3, i = h(e, e) + i | 0), f = (0 | (e = i + f | 0)) < 0 ? 2147483647 : e, e = 0, !(C = (0 | p) < 4)) {
												if (d = l[P >> 2], Q) for (p = 2147483646 & u, i = 0, t = 0; w = i, i = a[(d + (e + c | 0) << 1) + o >> 1] >> 3, w = w + h(i, i) | 0, i = a[(d + (c + (1 | e) | 0) << 1) + o >> 1] >> 3, i = w + h(i, i) | 0, e = e + 2 | 0, (0 | p) != (0 | (t = t + 2 | 0)););
												else i = 0;
												if (v && (e = a[(d + (e + c | 0) << 1) + o >> 1] >> 3, i = h(e, e) + i | 0), f = (0 | (e = i + f | 0)) < 0 ? 2147483647 : e, e = 0, !C) {
													if (d = c << 1, p = l[P >> 2], Q) for (y = 2147483646 & u, i = 0, t = 0; w = i, i = a[(p + (e + d | 0) << 1) + o >> 1] >> 3, w = w + h(i, i) | 0, i = a[(p + (d + (1 | e) | 0) << 1) + o >> 1] >> 3, i = w + h(i, i) | 0, e = e + 2 | 0, (0 | y) != (0 | (t = t + 2 | 0)););
													else i = 0;
													if (v && (e = a[(p + (e + d | 0) << 1) + o >> 1] >> 3, i = h(e, e) + i | 0), f = (0 | (e = i + f | 0)) < 0 ? 2147483647 : e, e = 0, !C) {
														if (c = h(c, 3), P = l[P >> 2], Q) for (u &= 2147483646, i = 0, t = 0; w = e, e = a[(P + (i + c | 0) << 1) + o >> 1] >> 3, w = w + h(e, e) | 0, e = a[(P + (c + (1 | i) | 0) << 1) + o >> 1] >> 3, e = w + h(e, e) | 0, i = i + 2 | 0, (0 | u) != (0 | (t = t + 2 | 0)););
														else i = 0;
														v && (t = e, e = a[(P + (i + c | 0) << 1) + o >> 1] >> 3, e = t + h(e, e) | 0);
													}
												}
											}
										}
										if (i = (e >>> 1 | 0) + f | 0, l[D >> 2] = (0 | i) < 0 ? 2147483647 : i, l[m + 60 >> 2] = e, 4 == (0 | (k = k + 1 | 0))) break;
									}
									for (e = 0, (0 | (i = l[s + 144 >> 2])) <= 999 && (l[s + 144 >> 2] = i + 1, e = 32767 / (1 + (i >> 4) | 0) | 0), i = 128, f = 2147483647 / ((k = (0 | (f = (Q = l[A + 32 >> 2]) + l[s + 128 >> 2] | 0)) < 0 ? 2147483647 : f) >>> 0) | 0, t = 128, (0 | k) > (o = l[s + 96 >> 2]) << 3 || (t = 1024, (0 | o) > (0 | k) || (t = (t = (h(t = o << 16 >> 16, f >>> 16 | 0) + h(f, 1 + (o >> 15) >> 1) | 0) + (h(t, 65535 & f) >> 16) | 0) >> 5 & -2048 | t >>> 5 & 2047)), t = ((0 | e) < (0 | t) ? t : e) << 16 >> 16, o = f, f = l[s + 112 >> 2], f = (h(t, (o = o - f | 0) >> 16) + f | 0) + (h(t, 65535 & o) >> 16) | 0, l[s + 112 >> 2] = f, f = 2147483647 / (0 | f) | 0, l[s + 96 >> 2] = (0 | f) >= 16777215 ? 16777215 : f, f = 2147483647 / ((o = (0 | (f = (p = l[A + 36 >> 2]) + l[s + 132 >> 2] | 0)) < 0 ? 2147483647 : f) >>> 0) | 0, (0 | o) > (t = l[s + 100 >> 2]) << 3 || (i = 1024, (0 | o) < (0 | t) || (i = (i = (h(i = t << 16 >> 16, f >>> 16 | 0) + h(f, 1 + (t >> 15) >> 1) | 0) + (h(i, 65535 & f) >> 16) | 0) >> 5 & -2048 | i >>> 5 & 2047)), i = ((0 | e) < (0 | i) ? i : e) << 16 >> 16, t = f, f = l[s + 116 >> 2], i = (h(i, (t = t - f | 0) >> 16) + f | 0) + (h(i, 65535 & t) >> 16) | 0, l[s + 116 >> 2] = i, i = 2147483647 / (0 | i) | 0, l[s + 100 >> 2] = (0 | i) >= 16777215 ? 16777215 : i, f = 2147483647 / ((k = (0 | (i = (C = l[A + 40 >> 2]) + l[s + 136 >> 2] | 0)) < 0 ? 2147483647 : i) >>> 0) | 0, i = 128, t = 128, (0 | k) > (o = l[s + 104 >> 2]) << 3 || (t = 1024, (0 | o) > (0 | k) || (t = (t = (h(t = o << 16 >> 16, f >>> 16 | 0) + h(f, 1 + (o >> 15) >> 1) | 0) + (h(t, 65535 & f) >> 16) | 0) >> 5 & -2048 | t >>> 5 & 2047)), t = ((0 | e) < (0 | t) ? t : e) << 16 >> 16, o = f, f = l[s + 120 >> 2], f = (h(t, (o = o - f | 0) >> 16) + f | 0) + (h(t, 65535 & o) >> 16) | 0, l[s + 120 >> 2] = f, f = 2147483647 / (0 | f) | 0, l[s + 104 >> 2] = (0 | f) >= 16777215 ? 16777215 : f, f = 2147483647 / ((o = (0 | (f = (D = l[A + 44 >> 2]) + l[s + 140 >> 2] | 0)) < 0 ? 2147483647 : f) >>> 0) | 0, (0 | o) > (t = l[s + 108 >> 2]) << 3 || (i = 1024, (0 | o) < (0 | t) || (i = (i = (h(i = t << 16 >> 16, f >>> 16 | 0) + h(f, 1 + (t >> 15) >> 1) | 0) + (h(i, 65535 & f) >> 16) | 0) >> 5 & -2048 | i >>> 5 & 2047)), e = ((0 | e) < (0 | i) ? i : e) << 16 >> 16, i = f, f = l[s + 124 >> 2], e = (h(e, (t = i - f | 0) >> 16) + f | 0) + (h(e, 65535 & t) >> 16) | 0, l[s + 124 >> 2] = e, e = 2147483647 / (0 | e) | 0, l[s + 108 >> 2] = (0 | e) >= 16777215 ? 16777215 : e, u = 0, t = 0, k = 0; (0 | (e = (i = l[(c = k << 2) + (A + 32 | 0) >> 2]) - (f = l[96 + (s + c | 0) >> 2]) | 0)) > 0 ? (m = i << 8, o = i, i = (0 | ((i = i >>> 0 < 8388608) ? m : o)) / ((i ? f : f >> 8) + 1 | 0) | 0, l[c + (A + 16 | 0) >> 2] = i, i = (zA(i) << 16) - 67108864 >> 16, t = h(i, i) + t | 0, e >>> 0 <= 1048575 && (v = 24 - (o = B(e)) | 0, P = o - 24 | 0, m = h(d = (1 & o ? 32768 : 46214) >>> (o >>> 1) | 0, 213), f = e, (y = 24 == (0 | o)) || (f = e << P | e >>> 56 - o, e >>> 0 <= 127 || (f = e << o + 8 | e >>> v)), f = h((h(m, 127 & f) >>> 16 | 0) + d >>> 10 | 0, i), y || (e = e >>> 0 <= 127 ? e << P | e >>> 56 - o : e << o + 8 | e >>> v), i = h(d + (h(m, 127 & e) >>> 16 | 0) << 6 & 65472, i) + (f << 16) >> 16), e = l[c + 39584 >> 2], u = (h(e >> 16, i) + u | 0) + (h(65535 & e, i) >> 16) | 0) : l[c + (A + 16 | 0) >> 2] = 256, 4 != (0 | (k = k + 1 | 0)););
									e = (0 | t) / 4 | 0, (0 | t) >= 4 ? (24 != (0 | (i = B(e))) && (e = e >>> 0 <= 127 ? e << i - 24 | e >>> 56 - i : e << i + 8 | e >>> 24 - i), e = (h(h((h(h(f = 127 & e, e = (1 & i ? 32768 : 46214) >>> (i >>> 1) | 0), 213) >>> 16 | 0) + e | 0, 196608) >> 16, 45e3) >> 16) - 128 | 0) : e = -128, e = kA(e), I = s, E = (kA(u) << 1) - 32768 | 0, l[I + 4712 >> 2] = E, o = l[s + 4584 >> 2], t = l[s + 4576 >> 2], (0 | (i = (((p - l[s + 100 >> 2] >> 3 & -2) + (Q - l[s + 96 >> 2] >> 4) | 0) + h(C - l[s + 104 >> 2] >> 4, 3) | 0) + (D - l[s + 108 >> 2] >> 2 & -4) >> ((0 | o) == (0 | h(t, 20))))) <= 0 ? e >>= 1 : i >>> 0 > 16383 || (e = e << 16 >> 16, i = 32768 + ((f = (1 & (i = B(k = i << 16)) ? 32768 : 46214) >>> (i >>> 1) | 0) + (h(h(f, k >>> 24 - i & 127), 213) >>> 16 | 0) | 0) | 0, e = h(e, i >>> 16 | 0) + (h(e, i) >> 16) | 0), i = e >> 7, l[s + 4532 >> 2] = (0 | i) >= 255 ? 255 : i, e = h(e << 16 >> 16, 65535 & e) + (h(e >>> 16 | 0, e) << 16) >> ((0 | o) == (0 | h(t, 10)) ? 21 : 20), i = l[s + 76 >> 2], f = l[A + 16 >> 2] - i | 0, i = (h(e, f >> 16) + i | 0) + (h(e, 65535 & f) >> 16) | 0, l[s + 76 >> 2] = i, I = s, E = kA(h(zA(i), 3) - 5120 >> 4), l[I + 4696 >> 2] = E, i = l[s + 80 >> 2], f = l[A + 20 >> 2] - i | 0, i = (h(e, f >> 16) + i | 0) + (h(e, 65535 & f) >> 16) | 0, l[s + 80 >> 2] = i, I = s + 4700 | 0, E = kA(h(zA(i), 3) - 5120 >> 4), l[I >> 2] = E, i = l[s + 84 >> 2], f = l[A + 24 >> 2] - i | 0, i = (h(e, f >> 16) + i | 0) + (h(e, 65535 & f) >> 16) | 0, l[s + 84 >> 2] = i, I = s + 4704 | 0, E = kA(h(zA(i), 3) - 5120 >> 4), l[I >> 2] = E, i = l[s + 88 >> 2], f = l[A + 28 >> 2] - i | 0, e = (h(e, f >> 16) + i | 0) + (h(e, 65535 & f) >> 16) | 0, l[s + 88 >> 2] = e, I = s + 4708 | 0, E = kA(h(zA(e), 3) - 5120 >> 4), l[I >> 2] = E, O = A + 48 | 0;
									break e;
								}
								mr(2320, 4434, 104), b();
							}
							mr(11548, 4434, 106), b();
						}
						e = l[s + 4532 >> 2];
						e: {
							r: {
								A: if (r) {
									if ((0 | e) > 12) break r;
								} else {
									if ((0 | e) < 13) break A;
									l[s + 4532 >> 2] = 12;
								}
								if (r = 0, n[s + 4765 | 0] = 0, e = l[s + 6084 >> 2], l[s + 6084 >> 2] = e + 1, (0 | e) >= 10) {
									if (e >>> 0 < 30) break e;
									l[s + 6084 >> 2] = 10;
								}
								l[s + 6080 >> 2] = 0;
								break e;
							}
							l[s + 6080 >> 2] = 0, l[s + 6084 >> 2] = 0, r = 1, n[s + 4765 | 0] = 1;
						}
						n[4720 + (l[s + 5748 >> 2] + s | 0) | 0] = r;
					}
					function oe(e, r, A, i) {
						var f, t, o, s = 0, c = 0, u = 0, b = 0, g = 0, v = 0, d = 0, w = 0, P = 0, p = 0, C = 0, m = 0, Q = 0, D = 0, y = 0, I = 0, E = 0, z = 0, Z = 0, G = 0, N = 0, W = 0, M = 0, T = 0, F = 0, H = 0, j = 0;
						P = 11736, O = f = O - 80 | 0, l[f + 76 >> 2] = 11736, o = f + 55 | 0, t = f + 56 | 0;
						e: {
							r: {
								A: {
									i: for (;;) {
										f: {
											c = P;
											t: {
												n: if (!((2147483647 ^ C) < (0 | s))) {
													C = s + C | 0;
													a: {
														o: {
															if (u = k[0 | (s = c)]) for (;;) {
																s: {
																	c: if (u &= 255) {
																		if (37 != (0 | u)) break s;
																		for (u = s;;) {
																			if (37 != k[u + 1 | 0]) {
																				P = u;
																				break c;
																			}
																			if (s = s + 1 | 0, b = k[u + 2 | 0], u = P = u + 2 | 0, 37 != (0 | b)) break;
																		}
																	} else P = s;
																	if ((0 | (s = s - c | 0)) > (0 | (T = 2147483647 ^ C))) break n;
																	if (e && Kr(e, c, s), s) continue i;
																	l[f + 76 >> 2] = P, s = P + 1 | 0, m = -1, u = n[P + 1 | 0], 36 != k[P + 2 | 0] | u - 48 >>> 0 >= 10 || (m = u - 48 | 0, z = 1, s = P + 3 | 0), l[f + 76 >> 2] = s, d = 0;
																	c: if ((P = (g = n[0 | s]) - 32 | 0) >>> 0 > 31) u = s;
																	else if (u = s, 75913 & (P = 1 << P)) for (;;) {
																		if (u = s + 1 | 0, l[f + 76 >> 2] = u, d |= P, (P = (g = n[s + 1 | 0]) - 32 | 0) >>> 0 >= 32) break c;
																		if (s = u, !(75913 & (P = 1 << P))) break;
																	}
																	c: if (42 != (0 | g)) {
																		if ((0 | (Q = CA(f + 76 | 0))) < 0) break n;
																		g = l[f + 76 >> 2];
																	} else {
																		if (s = n[u + 1 | 0], 36 != k[u + 2 | 0] | s - 48 >>> 0 >= 10) {
																			if (z) break o;
																			if (g = u + 1 | 0, !e) {
																				l[f + 76 >> 2] = g, z = 0, Q = 0;
																				break c;
																			}
																			s = l[r >> 2], l[r >> 2] = s + 4, z = 0, Q = l[s >> 2];
																		} else l[((s << 2) + i | 0) - 192 >> 2] = 10, g = u + 3 | 0, z = 1, Q = l[((n[u + 1 | 0] << 3) + A | 0) - 384 >> 2];
																		if (l[f + 76 >> 2] = g, (0 | Q) >= 0) break c;
																		Q = 0 - Q | 0, d |= 8192;
																	}
																	if (s = 0, w = -1, 46 == k[0 | g]) if (42 != k[g + 1 | 0]) l[f + 76 >> 2] = g + 1, w = CA(f + 76 | 0), P = l[f + 76 >> 2], M = 1;
																	else {
																		if (u = n[g + 2 | 0], 36 != k[g + 3 | 0] | u - 48 >>> 0 >= 10) {
																			if (z) break o;
																			P = g + 2 | 0, w = 0, e && (u = l[r >> 2], l[r >> 2] = u + 4, w = l[u >> 2]);
																		} else l[((u << 2) + i | 0) - 192 >> 2] = 10, P = g + 4 | 0, w = l[((n[g + 2 | 0] << 3) + A | 0) - 384 >> 2];
																		l[f + 76 >> 2] = P, M = (-1 ^ w) >>> 31 | 0;
																	}
																	else P = g, M = 0;
																	for (;;) {
																		if (v = s, u = 28, (s = n[0 | (g = P)]) - 123 >>> 0 < 4294967238) break f;
																		if (P = g + 1 | 0, !((s = k[58479 + (s + h(v, 58) | 0) | 0]) - 1 >>> 0 < 8)) break;
																	}
																	l[f + 76 >> 2] = P;
																	c: {
																		u: {
																			if (27 != (0 | s)) {
																				if (!s) break f;
																				if ((0 | m) >= 0) {
																					l[(m << 2) + i >> 2] = s, s = l[4 + (u = (m << 3) + A | 0) >> 2], l[f + 64 >> 2] = l[u >> 2], l[f + 68 >> 2] = s;
																					break u;
																				}
																				if (!e) break r;
																				Pr(f - -64 | 0, s, r);
																				break c;
																			}
																			if ((0 | m) >= 0) break f;
																		}
																		if (s = 0, !e) continue i;
																	}
																	b = -65537 & d, d = 8192 & d ? b : d, m = 0, Z = 1465, u = t;
																	c: {
																		u: {
																			b: {
																				l: {
																					k: {
																						g: {
																							v: {
																								d: {
																									w: {
																										h: {
																											P: {
																												p: {
																													B: {
																														C: {
																															m: switch (s = n[0 | g], (s = v && 3 == (15 & s) ? -33 & s : s) - 88 | 0) {
																																case 11: break c;
																																case 27: break g;
																																case 12:
																																case 17: break w;
																																case 23: break h;
																																case 0:
																																case 32: break P;
																																case 24: break p;
																																case 22: break B;
																																case 29: break C;
																																case 9:
																																case 13:
																																case 14:
																																case 15: break n;
																																case 1:
																																case 2:
																																case 3:
																																case 4:
																																case 5:
																																case 6:
																																case 7:
																																case 8:
																																case 10:
																																case 16:
																																case 18:
																																case 19:
																																case 20:
																																case 21:
																																case 25:
																																case 26:
																																case 28:
																																case 30:
																																case 31: break a;
																															}
																															switch (s - 65 | 0) {
																																case 2: break l;
																																case 0:
																																case 4:
																																case 5:
																																case 6: break n;
																																case 1:
																																case 3: break a;
																															}
																															if (83 == (0 | s)) break k;
																															break a;
																														}
																														p = l[f + 64 >> 2], y = l[f + 68 >> 2], Z = 1465;
																														break d;
																													}
																													s = 0;
																													B: switch (255 & v) {
																														case 0:
																														case 1:
																														case 6:
																															l[l[f + 64 >> 2] >> 2] = C;
																															continue i;
																														case 2:
																															c = l[f + 64 >> 2], l[c >> 2] = C, l[c + 4 >> 2] = C >> 31;
																															continue i;
																														case 3:
																															a[l[f + 64 >> 2] >> 1] = C;
																															continue i;
																														case 4:
																															n[l[f + 64 >> 2]] = C;
																															continue i;
																														case 7: break B;
																														default: continue i;
																													}
																													c = l[f + 64 >> 2], l[c >> 2] = C, l[c + 4 >> 2] = C >> 31;
																													continue i;
																												}
																												w = w >>> 0 <= 8 ? 8 : w, d |= 8, s = 120;
																											}
																											if (c = t, y = b = l[f + 68 >> 2], b | (v = p = l[f + 64 >> 2])) for (I = 32 & s; n[0 | (c = c - 1 | 0)] = I | k[59008 + (15 & v) | 0], D = !b & v >>> 0 > 15 | !!(0 | b), g = b, b = b >>> 4 | 0, v = (15 & g) << 28 | v >>> 4, D;);
																											if (!(p | y) | !(8 & d)) break v;
																											Z = 1465 + (s >>> 4 | 0) | 0, m = 2;
																											break v;
																										}
																										if (s = t, y = b = l[f + 68 >> 2], b | (v = p = l[f + 64 >> 2])) for (; n[0 | (s = s - 1 | 0)] = 7 & v | 48, g = !b & v >>> 0 > 7 | !!(0 | b), b = (c = b) >>> 3 | 0, v = (7 & c) << 29 | v >>> 3, g;);
																										if (c = s, !(8 & d)) break v;
																										w = (0 | (s = t - c | 0)) < (0 | w) ? w : s + 1 | 0;
																										break v;
																									}
																									p = l[f + 64 >> 2], y = c = l[f + 68 >> 2], (0 | c) < 0 ? (y = c = 0 - (y + !!(0 | p) | 0) | 0, p = 0 - p | 0, l[f + 64 >> 2] = p, l[f + 68 >> 2] = c, m = 1, Z = 1465) : 2048 & d ? (m = 1, Z = 1466) : Z = (m = 1 & d) ? 1467 : 1465;
																								}
																								if (g = t, v = p, b = y) for (;;) {
																									if (g = g - 1 | 0, D = 0, F = 0, b) {
																										if (E = 31 & (c = 63 & (G = 61 - B(b) | 0)), c >>> 0 >= 32 ? (I = 0, c = b >>> E | 0) : (I = b >>> E | 0, c = ((1 << E) - 1 & b) << 32 - E | v >>> E), E = c, s = 31 & (c = 63 & (s = 0 - G | 0)), c >>> 0 >= 32 ? (N = v << s, c = 0) : (N = (1 << s) - 1 & v >>> 32 - s | b << s, c = v << s), W = c, G) for (; s = I << 1 | E >>> 31, E = (I = E << 1 | N >>> 31) - (c = 10 & (D = 0 - (s + (I >>> 0 > 9) | 0) >> 31)) | 0, I = s - (c >>> 0 > I >>> 0) | 0, N = N << 1 | W >>> 31, W = F | W << 1, F = D &= 1, G = G - 1 | 0;);
																										U = N << 1 | W >>> 31, c = D | W << 1;
																									} else U = 0, c = (v >>> 0) / 10 | 0;
																									if (H = g, j = dA(c, s = U, 246, 0) + v | 48, n[0 | H] = j, D = b >>> 0 > 9, v = c, b = s, !D) break;
																								}
																								else c = v;
																								if (c) for (; s = (c >>> 0) / 10 | 0, n[0 | (g = g - 1 | 0)] = h(s, 246) + c | 48, b = c >>> 0 > 9, c = s, b;);
																								c = g;
																							}
																							if ((0 | w) < 0 && M) break n;
																							if (d = M ? -65537 & d : d, !(w | 0 != (p | y))) {
																								c = t, w = 0;
																								break a;
																							}
																							w = (0 | (s = !(p | y) + (t - c | 0) | 0)) < (0 | w) ? w : s;
																							break a;
																						}
																						d = 0, v = u = w >>> 0 >= 2147483647 ? 2147483647 : w, s = !!(0 | u);
																						g: {
																							v: {
																								p = c = (c = l[f + 64 >> 2]) || 11154;
																								d: {
																									w: {
																										h: if (!(!(3 & c) | !u)) for (;;) {
																											if (!(d = k[0 | p])) break w;
																											if (s = !!(0 | (v = v - 1 | 0)), !(3 & (p = p + 1 | 0))) break h;
																											if (!v) break;
																										}
																										if (!s) break v;
																										h: {
																											if (!(!k[0 | p] | v >>> 0 < 4)) for (;;) {
																												if (~(s = l[p >> 2]) & s - 16843009 & -2139062144) break h;
																												if (p = p + 4 | 0, !((v = v - 4 | 0) >>> 0 > 3)) break;
																											}
																											if (!v) break v;
																										}
																										s = 0;
																										break d;
																									}
																									s = 1;
																								}
																								for (;;) if (s) {
																									if (s = p, !d) break g;
																									if (p = p + 1 | 0, !(v = v - 1 | 0)) break v;
																									s = 0;
																								} else d = k[0 | p], s = 1;
																							}
																							s = 0;
																						}
																						if (u = (s = s ? s - c | 0 : u) + c | 0, (0 | w) >= 0) {
																							d = b, w = s;
																							break a;
																						}
																						if (d = b, w = s, !k[0 | u]) break a;
																						break n;
																					}
																					if (w) {
																						c = l[f + 64 >> 2];
																						break b;
																					}
																					BA(e, 32, Q, 0, d), b = 0;
																					break u;
																				}
																				l[f + 12 >> 2] = 0, l[f + 8 >> 2] = l[f + 64 >> 2], c = f + 8 | 0, l[f + 64 >> 2] = c, w = -1;
																			}
																			s = 0, u = c;
																			b: {
																				for (;;) {
																					if (!(b = l[u >> 2])) break b;
																					if (!((b = (0 | (g = WA(f + 4 | 0, b))) < 0) | g >>> 0 > w - s >>> 0)) {
																						if (u = u + 4 | 0, w >>> 0 > (s = s + g | 0) >>> 0) continue;
																						break b;
																					}
																					break;
																				}
																				if (b) break A;
																			}
																			if (u = 61, (0 | s) < 0) break f;
																			if (BA(e, 32, Q, s, d), u = 0, b = 0, s) {
																				for (; (b = l[c >> 2]) && !((u = (b = WA(f + 4 | 0, b)) + u | 0) >>> 0 > s >>> 0) && (Kr(e, f + 4 | 0, b), c = c + 4 | 0, s >>> 0 > u >>> 0););
																				b = s;
																			}
																		}
																		BA(e, 32, Q, c = b, 8192 ^ d), s = (0 | c) < (0 | Q) ? Q : c;
																		continue i;
																	}
																	n[f + 55 | 0] = l[f + 64 >> 2], w = 1, c = o, d = b;
																	break a;
																}
																u = k[s + 1 | 0], s = s + 1 | 0;
															}
															if (e) break e;
															if (!z) break r;
															for (s = 1;;) {
																if (e = l[(s << 2) + i >> 2]) {
																	if (Pr((s << 3) + A | 0, e, r), C = 1, 10 != (0 | (s = s + 1 | 0))) continue;
																	break e;
																}
																break;
															}
															if (C = 1, s >>> 0 >= 10) break e;
															for (;;) {
																if (l[(s << 2) + i >> 2]) break o;
																if (10 == (0 | (s = s + 1 | 0))) break;
															}
															break e;
														}
														u = 28;
														break f;
													}
													if ((0 | (b = (0 | (g = u - c | 0)) < (0 | w) ? w : g)) <= (2147483647 ^ m)) break t;
												}
												u = 61;
												break f;
											}
											if (u = 61, !((0 | T) < (0 | (s = (0 | (v = b + m | 0)) < (0 | Q) ? Q : v)))) {
												BA(e, 32, s, v, d), Kr(e, Z, m), BA(e, 48, s, v, 65536 ^ d), BA(e, 48, b, g, 0), Kr(e, c, g), BA(e, 32, s, v, 8192 ^ d);
												continue;
											}
										}
										break;
									}
									l[14984] = u;
								}
								C = -1;
								break e;
							}
							C = 0;
						}
						return O = f + 80 | 0, C;
					}
					function se(e) {
						var r, A = 0, i = 0, f = 0, t = 0, n = 0, a = 0, b = 0, k = 0, g = 0, v = 0, d = 0, P = 0, B = 0, m = 0, Q = 0, D = 0, y = 0, I = 0, E = 0, z = 0, Z = 0, G = 0, N = 0, W = 0, M = 0;
						O = r = O - 16 | 0, u(+e), f = 0 | o(1), o(0);
						e: if ((f &= 2147483647) >>> 0 <= 1072243195) {
							if (t = 1, f >>> 0 < 1044816030) break e;
							t = lA(e, 0);
						} else if (t = e - e, !(f >>> 0 >= 2146435072)) {
							O = d = O - 48 | 0, u(+e), f = 0 | o(1), A = 0 | o(0), B = f;
							r: {
								A: {
									i: {
										if ((n = 2147483647 & f) >>> 0 <= 1074752122) {
											if (598523 == (1048575 & f)) break i;
											if (n >>> 0 <= 1073928572) {
												if ((0 | B) > 0 | (0 | B) >= 0) {
													t = (e += -1.5707963267341256) + -6077100506506192e-26, w[r >> 3] = t, w[r + 8 >> 3] = e - t - 6077100506506192e-26, i = 1;
													break r;
												}
												t = (e += 1.5707963267341256) + 6077100506506192e-26, w[r >> 3] = t, w[r + 8 >> 3] = e - t + 6077100506506192e-26, i = -1;
												break r;
											}
											if ((0 | B) > 0 | (0 | B) >= 0) {
												t = (e += -3.1415926534682512) + -12154201013012384e-26, w[r >> 3] = t, w[r + 8 >> 3] = e - t - 12154201013012384e-26, i = 2;
												break r;
											}
											t = (e += 3.1415926534682512) + 12154201013012384e-26, w[r >> 3] = t, w[r + 8 >> 3] = e - t + 12154201013012384e-26, i = -2;
											break r;
										}
										if (n >>> 0 <= 1075594811) {
											if (n >>> 0 <= 1075183036) {
												if (1074977148 == (0 | n)) break i;
												if ((0 | B) > 0 | (0 | B) >= 0) {
													t = (e += -4.712388980202377) + -18231301519518578e-26, w[r >> 3] = t, w[r + 8 >> 3] = e - t - 18231301519518578e-26, i = 3;
													break r;
												}
												t = (e += 4.712388980202377) + 18231301519518578e-26, w[r >> 3] = t, w[r + 8 >> 3] = e - t + 18231301519518578e-26, i = -3;
												break r;
											}
											if (1075388923 == (0 | n)) break i;
											if ((0 | B) > 0 | (0 | B) >= 0) {
												t = (e += -6.2831853069365025) + -2430840202602477e-25, w[r >> 3] = t, w[r + 8 >> 3] = e - t - 2430840202602477e-25, i = 4;
												break r;
											}
											t = (e += 6.2831853069365025) + 2430840202602477e-25, w[r >> 3] = t, w[r + 8 >> 3] = e - t + 2430840202602477e-25, i = -4;
											break r;
										}
										if (n >>> 0 > 1094263290) break A;
									}
									f = (E = (t = e + -1.5707963267341256 * (k = .6366197723675814 * e + 6755399441055744 - 6755399441055744)) - (v = 6077100506506192e-26 * k)) < -.7853981633974483, i = p(k) < 2147483648 ? ~~k : -2147483648, f ? (i = i - 1 | 0, v = 6077100506506192e-26 * (k += -1), t = e + -1.5707963267341256 * k) : E > .7853981633974483 && (i = i + 1 | 0, v = 6077100506506192e-26 * (k += 1), t = e + -1.5707963267341256 * k), e = t - v, w[r >> 3] = e, u(+e), f = 0 | o(1), o(0), ((A = n >>> 20 | 0) - (f >>> 20 & 2047) | 0) < 17 || (v = t, e = (t -= e = 6077100506303966e-26 * k) - (v = 20222662487959506e-37 * k - (v - t - e)), w[r >> 3] = e, u(+e), f = 0 | o(1), o(0), (A - (f >>> 20 & 2047) | 0) < 50 || (v = t, e = (t -= e = 20222662487111665e-37 * k) - (v = 84784276603689e-45 * k - (v - t - e)), w[r >> 3] = e)), w[r + 8 >> 3] = t - e - v;
									break r;
								}
								if (n >>> 0 >= 2146435072) e -= e, w[r >> 3] = e, w[r + 8 >> 3] = e;
								else {
									for (s(0, 0 | A), s(1, 1048575 & B | 1096810496), e = +c(), f = 1; A = (d + 16 | 0) + (i << 3) | 0, t = +(0 | (i = p(e) < 2147483648 ? ~~e : -2147483648)), w[A >> 3] = t, e = 16777216 * (e - t), i = 1, A = f, f = 0, A;);
									for (w[d + 32 >> 3] = e, i = 2; i = (A = i) - 1 | 0, 0 == w[(d + 16 | 0) + (A << 3) >> 3];);
									if (z = d + 16 | 0, O = a = O - 560 | 0, n = h(I = (0 | (n = ((i = (n >>> 20 | 0) - 1046 | 0) - 3 | 0) / 24 | 0)) > 0 ? n : 0, -24) + i | 0, ((m = l[13921]) + (b = (D = A + 1 | 0) - 1 | 0) | 0) >= 0) for (i = m + D | 0, A = I - b | 0; w[(a + 320 | 0) + (f << 3) >> 3] = (0 | A) < 0 ? 0 : +l[55696 + (A << 2) >> 2], A = A + 1 | 0, (0 | i) != (0 | (f = f + 1 | 0)););
									for (Q = n - 24 | 0, i = 0, f = (0 | m) > 0 ? m : 0, P = (0 | D) <= 0;;) {
										if (P) e = 0;
										else for (g = i + b | 0, A = 0, e = 0; e = w[(A << 3) + z >> 3] * w[(a + 320 | 0) + (g - A << 3) >> 3] + e, (0 | D) != (0 | (A = A + 1 | 0)););
										if (w[(i << 3) + a >> 3] = e, A = (0 | i) == (0 | f), i = i + 1 | 0, A) break;
									}
									W = 47 - n | 0, Z = 48 - n | 0, G = (0 | n) < 25, M = n - 25 | 0, i = m;
									A: {
										for (;;) {
											if (e = w[(i << 3) + a >> 3], A = 0, f = i, !(g = (0 | i) <= 0)) for (; P = (a + 480 | 0) + (A << 2) | 0, b = p(t = 5.960464477539063e-8 * e) < 2147483648 ? ~~t : -2147483648, b = p(e = -16777216 * (t = +(0 | b)) + e) < 2147483648 ? ~~e : -2147483648, l[P >> 2] = b, e = w[((f = f - 1 | 0) << 3) + a >> 3] + t, (0 | (A = A + 1 | 0)) != (0 | i););
											e = fA(e, Q), e += -8 * C(.125 * e), e -= +(0 | (P = p(e) < 2147483648 ? ~~e : -2147483648));
											i: {
												f: {
													t: {
														if (G) {
															if (Q) break t;
															b = l[476 + ((i << 2) + a | 0) >> 2] >> 23;
														} else y = A = (i << 2) + a | 0, A = (b = l[A + 476 >> 2]) - ((f = b >> Z) << Z) | 0, l[y + 476 >> 2] = A, P = f + P | 0, b = A >> W;
														if ((0 | b) <= 0) break i;
														break f;
													}
													if (b = 2, !(e >= .5)) {
														b = 0;
														break i;
													}
												}
												if (A = 0, f = 0, !g) for (; N = l[(y = (a + 480 | 0) + (A << 2) | 0) >> 2], g = 16777215, f || (g = 16777216, N) ? (l[y >> 2] = g - N, f = 1) : f = 0, (0 | (A = A + 1 | 0)) != (0 | i););
												f: if (!G) {
													A = 8388607;
													t: switch (0 | M) {
														case 1:
															A = 4194303;
															break;
														case 0: break t;
														default: break f;
													}
													l[476 + (g = (i << 2) + a | 0) >> 2] = l[g + 476 >> 2] & A;
												}
												P = P + 1 | 0, 2 == (0 | b) && (e = 1 - e, b = 2, f && (e -= fA(1, Q)));
											}
											if (0 != e) break;
											if (A = 1, g = 0, f = i, !((0 | i) <= (0 | m))) {
												for (; g = l[(a + 480 | 0) + ((f = f - 1 | 0) << 2) >> 2] | g, (0 | f) > (0 | m););
												if (g) {
													for (n = Q; n = n - 24 | 0, !l[(a + 480 | 0) + ((i = i - 1 | 0) << 2) >> 2];);
													break A;
												}
											}
											for (; f = A, A = A + 1 | 0, !l[(a + 480 | 0) + (m - f << 2) >> 2];);
											for (f = i + f | 0;;) {
												if (b = i + D | 0, i = i + 1 | 0, w[(a + 320 | 0) + (b << 3) >> 3] = l[55696 + (I + i << 2) >> 2], A = 0, e = 0, (0 | D) > 0) for (; e = w[(A << 3) + z >> 3] * w[(a + 320 | 0) + (b - A << 3) >> 3] + e, (0 | D) != (0 | (A = A + 1 | 0)););
												if (w[(i << 3) + a >> 3] = e, !((0 | i) < (0 | f))) break;
											}
											i = f;
										}
										(e = fA(e, 24 - n | 0)) >= 16777216 ? (Q = (a + 480 | 0) + (i << 2) | 0, A = p(t = 5.960464477539063e-8 * e) < 2147483648 ? ~~t : -2147483648, f = p(e = -16777216 * +(0 | A) + e) < 2147483648 ? ~~e : -2147483648, l[Q >> 2] = f, i = i + 1 | 0) : (A = p(e) < 2147483648 ? ~~e : -2147483648, n = Q), l[(a + 480 | 0) + (i << 2) >> 2] = A;
									}
									if (e = fA(1, n), (0 | i) >= 0) {
										for (f = i; w[((A = f) << 3) + a >> 3] = e * +l[(a + 480 | 0) + (A << 2) >> 2], f = A - 1 | 0, e *= 5.960464477539063e-8, A;);
										for (f = i;;) {
											if (e = 0, A = 0, (0 | (Q = (0 | (n = i - f | 0)) > (0 | m) ? m : n)) >= 0) for (; e = w[58464 + (A << 3) >> 3] * w[(A + f << 3) + a >> 3] + e, D = (0 | A) != (0 | Q), A = A + 1 | 0, D;);
											if (w[(a + 160 | 0) + (n << 3) >> 3] = e, A = (0 | f) > 0, f = f - 1 | 0, !A) break;
										}
									}
									if (e = 0, (0 | i) >= 0) for (f = i; f = (A = f) - 1 | 0, e += w[(a + 160 | 0) + (A << 3) >> 3], A;);
									if (w[d >> 3] = b ? -e : e, e = w[a + 160 >> 3] - e, A = 1, (0 | i) > 0) for (; e += w[(a + 160 | 0) + (A << 3) >> 3], f = (0 | A) != (0 | i), A = A + 1 | 0, f;);
									w[d + 8 >> 3] = b ? -e : e, O = a + 560 | 0, i = 7 & P, e = w[d >> 3], (0 | B) < 0 ? (w[r >> 3] = -e, w[r + 8 >> 3] = -w[d + 8 >> 3], i = 0 - i | 0) : (w[r >> 3] = e, w[r + 8 >> 3] = w[d + 8 >> 3]);
								}
							}
							switch (O = d + 48 | 0, 3 & i) {
								case 0:
									t = lA(w[r >> 3], w[r + 8 >> 3]);
									break e;
								case 1:
									t = -wA(w[r >> 3], w[r + 8 >> 3]);
									break e;
								case 2:
									t = -lA(w[r >> 3], w[r + 8 >> 3]);
									break e;
							}
							t = wA(w[r >> 3], w[r + 8 >> 3]);
						}
						return O = r + 16 | 0, t;
					}
					function ce(e, r, A, i, f, t, n, o, s, c, u, v, d, w, P, p, B, C, m) {
						var Q, D, y, I = 0, E = 0, z = 0, Z = 0, G = 0, N = 0, W = 0, M = 0, T = 0, F = 0, H = 0, j = 0, L = 0, R = 0, V = 0, X = 0, Y = 0, x = 0, U = 0, S = 0, J = 0, K = 0, q = 0;
						if (y = I = O, T = (s = (0 | s) > 0 ? s : 0) - (D = (s >>> 0 > 7) << 3) | 0, F = l[e + 8 >> 2], 2 == (0 | w) && ((0 | T) < (0 | (N = k[34016 + (A - r | 0) | 0])) ? N = 0 : T = (s = T - N | 0) - (H = ((0 | s) > 7) << 3) | 0), O = I = R = I - (s = 15 + (F << 2) & -16) | 0, O = I = V = I - s | 0, O = I = j = I - s | 0, Q = w << 3, O = L = I - s | 0, !(X = (0 | r) >= (0 | A))) for (E = P + 3 | 0, W = h((t - P | 0) - 5 | 0, w), G = l[e + 32 >> 2], t = g[G + (r << 1) >> 1], s = r; Z = s << 2, z = a[G + ((I = s + 1 | 0) << 1) >> 1], M = h(t = z - (t << 16 >> 16) | 0, 3) << P << 3 >> 4, l[Z + j >> 2] = (0 | M) < (0 | Q) ? Q : M, l[Z + L >> 2] = (h(t, h(W, (-1 ^ s) + A | 0)) << E >> 6) - (t << P == 1 ? Q : 0), t = z, s = I, (0 | I) != (0 | A););
						W = (Y = l[e + 48 >> 2]) - 1 | 0, Z = 1;
						e: {
							for (;;) {
								if (M = Z + W >> 1, !X) {
									for (S = h(M, F), x = l[e + 32 >> 2], E = g[x + (A << 1) >> 1], U = l[e + 52 >> 2], z = 0, I = 0, s = A; G = a[x + ((s = s - 1 | 0) << 1) >> 1], t = (E = h(h((E << 16 >> 16) - G | 0, w), k[U + (s + S | 0) | 0]) << P) >> 2, (0 | E) >= 4 && (t = (0 | (t = t + l[L + (s << 2) >> 2] | 0)) > 0 ? t : 0), !I & (0 | (t = l[(E = s << 2) + i >> 2] + t | 0)) < l[E + j >> 2] ? (E = (0 | t) >= (0 | Q) ? Q : 0, I = 0) : (E = (0 | t) < (0 | (I = l[f + E >> 2])) ? t : I, I = 1), z = E + z | 0, E = G, (0 | r) < (0 | s););
									if ((0 | (Z = (t = (0 | z) > (0 | T)) ? Z : M + 1 | 0)) <= (0 | (W = t ? M - 1 | 0 : W))) continue;
									if (W = r, X) break e;
									for (S = h(Z, F), x = h(F, Z - 1 | 0), U = l[e + 32 >> 2], E = g[U + (r << 1) >> 1], G = l[e + 52 >> 2], s = r; z = a[U + ((t = s + 1 | 0) << 1) >> 1], I = h(z - (E << 16 >> 16) | 0, w), M = h(I, k[G + (s + x | 0) | 0]) << P, E = (0 | Z) >= (0 | Y) ? l[(s << 2) + f >> 2] : h(I, k[G + (s + S | 0) | 0]) << P >> 2, I = M >> 2, (0 | M) >= 4 && (I = (0 | (I = l[L + (s << 2) >> 2] + I | 0)) > 0 ? I : 0), (0 | E) > 0 && (E = (0 | (E = l[L + (s << 2) >> 2] + E | 0)) > 0 ? E : 0), F = I, M = l[(I = s << 2) + i >> 2], F = F + ((0 | Z) > 1 ? M : 0) | 0, l[I + R >> 2] = F, J = I + V | 0, I = M + (E - F | 0) | 0, l[J >> 2] = (0 | I) > 0 ? I : 0, W = (0 | M) > 0 ? s : W, E = z, s = t, (0 | t) != (0 | A););
									break e;
								}
								if (!((0 | (Z = (t = (0 | T) < 0) ? Z : M + 1 | 0)) <= (0 | (W = t ? M - 1 | 0 : W)))) break;
							}
							W = r;
						}
						for (F = (0 | w) > 1, E = 64, i = 0, Z = 0;;) {
							if (G = i + E >> 1, t = A, z = 0, I = 0, X) {
								if (s = 0, i = (t = (0 | T) < 0) ? i : G, E = t ? G : E, 6 != (0 | (Z = Z + 1 | 0))) continue;
							} else {
								for (; !I & (0 | (s = (h(G, l[(M = (t = t - 1 | 0) << 2) + V >> 2]) >> 6) + l[M + R >> 2] | 0)) < l[M + j >> 2] ? (s = (0 | s) >= (0 | Q) ? Q : 0, I = 0) : (s = (0 | s) < (0 | (I = l[f + M >> 2])) ? s : I, I = 1), z = s + z | 0, (0 | r) < (0 | t););
								if (i = (t = (0 | z) > (0 | T)) ? i : G, E = t ? G : E, 6 != (0 | (Z = Z + 1 | 0))) continue;
								for (s = 0, t = A, I = 0; G = u + (z = (t = t - 1 | 0) << 2) | 0, z = (0 | (E = 1 & (I = (0 | (E = l[z + R >> 2] + (h(l[z + V >> 2], i) >> 6) | 0)) >= l[z + j >> 2] | I) ? E : (0 | E) >= (0 | Q) ? Q : 0)) < (0 | (z = l[f + z >> 2])) ? E : z, l[G >> 2] = z, s = s + z | 0, (0 | r) < (0 | t););
							}
							break;
						}
						e: {
							if ((0 | W) >= (0 | (I = A - 1 | 0))) i = A, t = N;
							else for (M = r + 2 | 0, G = Q + 8 | 0, z = A;;) {
								if (i = I, Z = l[(I = (L = I << 2) + u | 0) >> 2], t = l[e + 32 >> 2], V = (E = a[t + (z << 1) >> 1]) - (R = a[t + (i << 1) >> 1]) | 0, X = T - s | 0, t = (((t = a[t + (r << 1) >> 1]) + X | 0) - R | 0) + h(Y = (X >>> 0) / (E - t >>> 0) | 0, t - E | 0) | 0, (0 | (E = (Z + h(V, Y) | 0) + ((0 | t) > 0 ? t : 0) | 0)) >= (0 | ((0 | (t = l[j + L >> 2])) > (0 | G) ? t : G))) {
									r: {
										if (B) {
											if (!(h(V, (0 | z) > 17 ? (0 | C) < (0 | z) ? 9 : 7 : 0) << P << 3 >> 4 < (0 | E) & (0 | i) <= (0 | m) | (0 | z) <= (0 | M))) {
												wr(p, 0, 1);
												break r;
											}
											wr(p, 1, 1);
										} else if (!Yr(p, 1)) break r;
										i = z, t = N;
										break e;
									}
									E = E - 8 | 0, Z = l[I >> 2], s = s + 8 | 0;
								}
								if (t = N ? k[34016 + (i - r | 0) | 0] : 0, z = I, I = (0 | E) >= (0 | Q) ? Q : 0, l[z >> 2] = I, s = (I + (s - (Z + N | 0) | 0) | 0) + t | 0, N = t, !((0 | W) < (0 | (I = (z = i) - 1 | 0)))) break;
							}
							T = T + D | 0;
						}
						e: {
							r: {
								A: {
									if (C = (0 | r) < (0 | i)) {
										i: {
											f: {
												t: {
													n: {
														if ((0 | t) > 0) {
															if (!B) break n;
															t = (0 | i) > (0 | (t = l[n >> 2])) ? t : i, l[n >> 2] = t, Hr(p, t - r | 0, 1 + (i - r | 0) | 0), t = l[n >> 2];
														} else l[n >> 2] = 0, t = 0;
														if (t = (m = (0 | t) > (0 | r)) ? 0 : H, !H | !m) break f;
														if (!B) break t;
														wr(p, l[o >> 2], 1);
														break i;
													}
													if (t = Ve(p, 1 + (i - r | 0) | 0) + r | 0, l[n >> 2] = t, t = (B = (0 | r) < (0 | t)) ? 0 : H, !H | !B) break f;
												}
												K = o, q = Yr(p, 1), l[K >> 2] = q;
												break i;
											}
											l[o >> 2] = 0;
										}
										if (p = l[e + 32 >> 2], m = (I = a[p + (r << 1) >> 1]) - (B = a[p + (i << 1) >> 1]) | 0, B = ((z = (T - s | 0) + t | 0) >>> 0) / (B - I >>> 0) | 0, t = I, 1 & (N = i - (s = r) | 0) && (E = t = (r << 2) + u | 0, W = l[t >> 2], t = a[p + ((s = r + 1 | 0) << 1) >> 1], l[E >> 2] = W + h(B, t - I | 0)), W = (-1 ^ r) + i | 0) for (; G = E = (s << 2) + u | 0, j = l[E >> 2], H = a[p + ((E = s + 1 | 0) << 1) >> 1], l[G >> 2] = j + h(B, H - (t << 16 >> 16) | 0), E = t = (E << 2) + u | 0, G = l[t >> 2], t = a[p + ((s = s + 2 | 0) << 1) >> 1], l[E >> 2] = G + h(B, t - H | 0), (0 | i) != (0 | s););
										if (E = z + h(B, m) | 0, 1 & N ? (m = t = (r << 2) + u | 0, z = l[t >> 2], B = (0 | (B = (t = a[p + ((s = r + 1 | 0) << 1) >> 1]) - I | 0)) > (0 | E) ? E : B, l[m >> 2] = z + B, E = E - B | 0) : (t = I, s = r), W) for (; z = B = (s << 2) + u | 0, N = l[B >> 2], t = (0 | (t = (m = a[p + ((B = s + 1 | 0) << 1) >> 1]) - (t << 16 >> 16) | 0)) > (0 | E) ? E : t, l[z >> 2] = N + t, z = B = (B << 2) + u | 0, N = l[B >> 2], m = (0 | (B = E - t | 0)) < (0 | (m = (t = a[p + ((s = s + 2 | 0) << 1) >> 1]) - m | 0)) ? B : m, l[z >> 2] = N + m, E = B - m | 0, (0 | i) != (0 | s););
										W = P << 3, Z = C ? i : r, H = (0 | w) > 1 ? 4 : 3, z = 0;
										i: {
											for (;;) {
												if ((0 | r) == (0 | Z)) break i;
												if ((0 | (t = l[(C = (B = r << 2) + u | 0) >> 2])) < 0) break A;
												if (m = t + z | 0, (0 | (I = (s = a[p + ((t = r + 1 | 0) << 1) >> 1]) - (I << 16 >> 16) << P)) >= 2 ? (N = (0 | m) < (0 | (E = l[f + B >> 2])) ? m : E, l[C >> 2] = N, G = h(w, I), j = (0 | (T = m - E | 0)) > 0, m = 0, 2 == (0 | w) && (m = 0, 2 != (0 | I) && (m = 0, l[o >> 2] || (m = l[n >> 2] > (0 | r)))), E = (m = m + G | 0) << 3, (0 | (G = N + (r = (G = h(m, -21) + (2 == (0 | I) ? E >> 2 : 0) | 0) + ((I = h(m, W + a[l[e + 56 >> 2] + (r << 1) >> 1] | 0)) >> 1) | 0) | 0)) < m << 4 ? r = (I >> 2) + r | 0 : (0 | G) >= (0 | h(m, 24)) || (r = (I >> 3) + r | 0), m = (((0 | (N = (N + (m << 2) | 0) + r | 0)) > 0 ? N : 0) >>> 0) / (m >>> 0) >>> 3 | 0, l[(I = v + B | 0) >> 2] = m, N = l[C >> 2], m = (0 | (m = (0 | h(w, m)) > N >> 3 ? N >> F >> 3 : m)) >= 8 ? 8 : m, l[I >> 2] = m, l[d + B >> 2] = (l[C >> 2] + r | 0) <= (0 | h(m, E)), l[C >> 2] = l[C >> 2] - h(l[I >> 2], Q), r = j ? T : 0) : (l[C >> 2] = (0 | m) < (0 | Q) ? m : Q, l[v + B >> 2] = 0, l[d + B >> 2] = 1, r = (0 | (r = m - Q | 0)) > 0 ? r : 0), r ? (m = (0 | (m = r >>> H | 0)) < (0 | (N = 8 - (E = l[(I = v + B | 0) >> 2]) | 0)) ? m : N, l[I >> 2] = m + E, m = h(m, Q), l[d + B >> 2] = (0 | m) >= (r - z | 0), z = r - m | 0) : z = 0, l[C >> 2] < 0) break r;
												if (I = s, r = t, !(l[v + B >> 2] >= 0)) break;
											}
											mr(10491, 3742, 516), b();
										}
										if (l[c >> 2] = z, (0 | A) > (0 | Z)) for (;;) {
											if (f = (e = Z << 2) + v | 0, t = l[(r = e + u | 0) >> 2] >> F >> 3, l[f >> 2] = t, l[r >> 2] != (0 | h(t, Q))) break e;
											if (l[r >> 2] = 0, l[e + d >> 2] = l[f >> 2] <= 0, (0 | (Z = Z + 1 | 0)) == (0 | A)) break;
										}
										return O = y, i;
									}
									mr(1490, 3742, 393), b();
								}
								mr(10523, 3742, 444), b();
							}
							mr(10523, 3742, 515), b();
						}
						mr(4470, 3742, 526), b();
					}
					function ue(e, r, A, i, f) {
						var t, a = 0, o = 0, s = 0, c = 0, u = 0, g = 0, v = 0, d = 0, w = 0, P = 0, p = 0, B = 0, C = 0, m = 0, Q = 0, D = 0, y = 0, I = 0, E = 0, z = 0, Z = 0, G = 0, N = 0, W = 0, M = 0, T = 0, F = 0, H = 0, j = 0;
						t = a = O;
						e: {
							r: {
								A: {
									if ((0 | (g = -16 & f)) < (0 | f)) {
										if (120 != (0 | f)) break A;
										n[i + 120 | 0] = 0, n[i + 121 | 0] = 0, n[i + 122 | 0] = 0, n[i + 123 | 0] = 0, n[i + 124 | 0] = 0, n[i + 125 | 0] = 0, n[i + 126 | 0] = 0, n[i + 127 | 0] = 0, g = 128, n[i + 128 | 0] = 0, n[i + 129 | 0] = 0, n[i + 130 | 0] = 0, n[i + 131 | 0] = 0, n[i + 132 | 0] = 0, n[i + 133 | 0] = 0, n[i + 134 | 0] = 0, n[i + 135 | 0] = 0, O = u = Q = a - 512 | 0, C = 8;
										break r;
									}
									if (C = f >> 4, O = u = Q = a - (g << 2) | 0, (0 | f) > 15) break r;
									O = s = m = u - (a = 15 + (C << 2) & -16) | 0, O = D = s - a | 0;
									break e;
								}
								mr(9621, 3457, 89), b();
							}
							for (; a = (s = n[i + o | 0]) >> 31, l[(o << 2) + Q >> 2] = (a ^ s) - a, a = (c = n[(s = 1 | o) + i | 0]) >> 31, l[(s << 2) + Q >> 2] = (a ^ c) - a, a = (c = n[(s = 2 | o) + i | 0]) >> 31, l[(s << 2) + Q >> 2] = (a ^ c) - a, a = (c = n[(s = 3 | o) + i | 0]) >> 31, l[(s << 2) + Q >> 2] = (a ^ c) - a, (0 | g) > (0 | (o = o + 4 | 0)););
							for (O = s = m = u - (a = 15 + (C << 2) & -16) | 0, O = D = s - a | 0, F = k[17234], W = k[17233], B = k[17232], P = k[17231], g = 0, s = 0, u = 0, o = Q;;) {
								for (l[(M = (a = N << 2) + D | 0) >> 2] = 0, H = a + m | 0, y = l[o + 4 >> 2], I = l[o >> 2], E = 0;;) {
									G = 1;
									r: {
										A: {
											if ((0 | P) < (0 | (a = y + I | 0))) a = g, c = s, s = u;
											else if ((0 | P) < (0 | (c = l[o + 12 >> 2] + l[o + 8 >> 2] | 0))) c = s, s = u;
											else if ((0 | P) < (0 | (s = l[o + 20 >> 2] + l[o + 16 >> 2] | 0))) s = u;
											else if ((0 | P) >= (0 | (v = l[o + 28 >> 2] + l[o + 24 >> 2] | 0))) break A;
											v = d, p = 1;
											break r;
										}
										(0 | (u = l[o + 36 >> 2] + l[o + 32 >> 2] | 0)) > (0 | P) ? p = 1 : (0 | (g = l[o + 44 >> 2] + l[o + 40 >> 2] | 0)) > (0 | P) ? (w = u, p = 1) : (0 | (d = l[o + 52 >> 2] + l[o + 48 >> 2] | 0)) > (0 | P) ? (w = u, z = g, p = 1) : (T = (p = (0 | (w = l[o + 60 >> 2] + l[o + 56 >> 2] | 0)) > (0 | P)) ? T : w, w = u, z = g, Z = d);
									}
									r: {
										A: {
											if ((0 | B) < (0 | (g = a + c | 0))) g = a, a = c;
											else if ((0 | B) < (0 | (a = s + v | 0))) a = c;
											else if ((0 | B) >= (0 | (u = w + z | 0))) break A;
											u = s;
											break r;
										}
										v = (G = (0 | (s = Z + T | 0)) > (0 | B)) ? v : s;
									}
									if (d = v, j = a, s = (c = (0 | (s = v + u | 0)) > (0 | W)) ? a : s, (0 | (v = (s = (a = (0 | (v = a + g | 0)) > (0 | W)) ? j : s) + (g = a ? g : v) | 0)) <= (0 | F) && (l[H >> 2] = v, (p + G | 0) == (0 - (a | c) | 0))) break;
									E = E + 1 | 0, l[M >> 2] = E, y >>= 1, l[o + 4 >> 2] = y, I >>= 1, l[o >> 2] = I, l[o + 8 >> 2] = l[o + 8 >> 2] >> 1, l[o + 12 >> 2] = l[o + 12 >> 2] >> 1, l[o + 16 >> 2] = l[o + 16 >> 2] >> 1, l[o + 20 >> 2] = l[o + 20 >> 2] >> 1, l[o + 24 >> 2] = l[o + 24 >> 2] >> 1, l[o + 28 >> 2] = l[o + 28 >> 2] >> 1, l[o + 32 >> 2] = l[o + 32 >> 2] >> 1, l[o + 36 >> 2] = l[o + 36 >> 2] >> 1, l[o + 40 >> 2] = l[o + 40 >> 2] >> 1, l[o + 44 >> 2] = l[o + 44 >> 2] >> 1, l[o + 48 >> 2] = l[o + 48 >> 2] >> 1, l[o + 52 >> 2] = l[o + 52 >> 2] >> 1, l[o + 56 >> 2] = l[o + 56 >> 2] >> 1, l[o + 60 >> 2] = l[o + 60 >> 2] >> 1;
								}
								if (o = o - -64 | 0, E = 1, (0 | (N = N + 1 | 0)) == (0 | C)) break;
							}
						}
						for (z = -2 & C, Z = 1 & C, s = 2147483647, p = h(P = r >> 1, 9) + 17648 | 0, v = 0, g = 0;;) {
							if (a = k[v + p | 0], E) {
								if (u = 17 + (d = h(v, 18) + 17440 | 0) | 0, o = 0, c = 0, 1 != (0 | C)) for (; w = a, a = l[(a = o << 2) + D >> 2] <= 0 ? d + l[a + m >> 2] | 0 : u, w = w + k[0 | a] | 0, a = u, l[(B = (1 | o) << 2) + D >> 2] <= 0 && (a = d + l[B + m >> 2] | 0), o = o + 2 | 0, a = w + k[0 | a] | 0, (0 | z) != (0 | (c = c + 2 | 0)););
								Z && (l[(c = o << 2) + D >> 2] <= 0 && (u = d + l[c + m >> 2] | 0), a = k[0 | u] + a | 0);
							}
							if (g = (c = (0 | a) < (0 | s)) ? v : g, s = c ? a : s, 9 == (0 | (v = v + 1 | 0))) break;
						}
						if (cr(e, g, h(P, 9) + 17616 | 0, 8), E) {
							for (a = h(g, 18) + 17248 | 0, c = 0;;) {
								if (g = a, (s = l[(u = c << 2) + D >> 2]) && (cr(e, 17, a, 8), g = 17410, !((0 | s) < 2))) for (s = s - 2 | 0, o = 0; cr(e, 17, 17410, 8), w = (0 | o) != (0 | s), o = o + 1 | 0, w;);
								if (cr(e, l[u + m >> 2], g, 8), (0 | C) == (0 | (c = c + 1 | 0))) break;
							}
							if (E) {
								for (o = 0; l[(o << 2) + m >> 2] > 0 && ((0 | (G = (p = (Z = (z = l[60 + (a = (o << 6) + Q | 0) >> 2] + l[a + 56 >> 2] | 0) + (s = l[a + 52 >> 2] + l[a + 48 >> 2] | 0) | 0) + (u = (P = l[a + 44 >> 2] + l[a + 40 >> 2] | 0) + (c = l[a + 36 >> 2] + l[a + 32 >> 2] | 0) | 0) | 0) + (d = (y = (B = l[a + 28 >> 2] + l[a + 24 >> 2] | 0) + (g = l[a + 20 >> 2] + l[a + 16 >> 2] | 0) | 0) + (v = (I = l[a + 12 >> 2] + l[a + 8 >> 2] | 0) + (w = l[a + 4 >> 2] + l[a >> 2] | 0) | 0) | 0) | 0)) > 0 && cr(e, d, k[G + 18320 | 0] + 18160 | 0, 8), (0 | d) > 0 && cr(e, v, k[d + 18320 | 0] + 18e3 | 0, 8), (0 | v) > 0 && cr(e, w, k[v + 18320 | 0] + 17840 | 0, 8), (0 | w) > 0 && cr(e, l[a >> 2], k[w + 18320 | 0] + 17680 | 0, 8), (0 | I) > 0 && cr(e, l[a + 8 >> 2], k[I + 18320 | 0] + 17680 | 0, 8), (0 | y) > 0 && cr(e, g, k[y + 18320 | 0] + 17840 | 0, 8), (0 | g) > 0 && cr(e, l[a + 16 >> 2], k[g + 18320 | 0] + 17680 | 0, 8), (0 | B) > 0 && cr(e, l[a + 24 >> 2], k[B + 18320 | 0] + 17680 | 0, 8), (0 | p) > 0 && cr(e, u, k[p + 18320 | 0] + 18e3 | 0, 8), (0 | u) > 0 && cr(e, c, k[u + 18320 | 0] + 17840 | 0, 8), (0 | c) > 0 && cr(e, l[a + 32 >> 2], k[c + 18320 | 0] + 17680 | 0, 8), (0 | P) > 0 && cr(e, l[a + 40 >> 2], k[P + 18320 | 0] + 17680 | 0, 8), (0 | Z) > 0 && cr(e, s, k[Z + 18320 | 0] + 17840 | 0, 8), (0 | s) > 0 && cr(e, l[a + 48 >> 2], k[s + 18320 | 0] + 17680 | 0, 8), (0 | z) > 0 && cr(e, l[a + 56 >> 2], k[z + 18320 | 0] + 17680 | 0, 8)), (0 | C) != (0 | (o = o + 1 | 0)););
								if (E) for (d = 0;;) {
									if ((0 | (a = l[(d << 2) + D >> 2])) > 0) for (g = (d << 4) + i | 0, c = 0;;) {
										if (u = ((s = (u = k[c + g | 0]) << 24 >> 24 >> 7) ^ u) - s << 24 >> 24, 1 != (0 | (o = a))) for (; cr(e, u >>> (s = o - 1 | 0) & 1, 16432, 8), w = (0 | o) > 2, o = s, w;);
										if (cr(e, 1 & u, 16432, 8), 16 == (0 | (c = c + 1 | 0))) break;
									}
									if ((0 | C) == (0 | (d = d + 1 | 0))) break;
								}
							}
						}
						if (a = 0, O = s = O - 16 | 0, n[s + 15 | 0] = 0, (0 | f) >= 8) for (A = h((A << 16) + (r << 17) >> 16, 7) + 18352 | 0, f = f + 8 >>> 4 | 0;;) {
							if ((0 | (r = l[(a << 2) + m >> 2])) > 0) for (r &= 31, n[s + 14 | 0] = k[A + (r >>> 0 >= 6 ? 6 : r) | 0], r = 0; (c = n[r + i | 0]) && cr(e, (0 | c) >= 0, s + 14 | 0, 8), 16 != (0 | (r = r + 1 | 0)););
							if (i = i + 16 | 0, (0 | f) == (0 | (a = a + 1 | 0))) break;
						}
						O = s + 16 | 0, O = t;
					}
					function be(e, r, A, i) {
						var f, t, n, o, s, c = 0, u = 0, k = 0, g = 0, v = 0, d = 0, w = 0, P = 0, p = 0, B = 0, C = 0, m = 0, Q = 0;
						for (s = w = O, c = l[e + 268 >> 2], v = l[e + 276 >> 2], O = w = w - (15 + (c + v << 2) & -16) | 0, f = Ke(w, n = e + 24 | 0, v << 2), o = (w = l[e + 296 >> 2]) + 4 | 0, t = l[e + 272 >> 2], k = w;;) {
							sA(e, (v << 2) + f | 0, A, k, B = (0 | i) < (0 | c) ? i : c), C = B << 16;
							e: {
								r: {
									A: {
										i: {
											f: switch ((m = l[e + 276 >> 2]) - 18 | 0) {
												case 18: break r;
												case 6: break i;
												case 0: break f;
												default: break A;
											}
											if ((0 | C) <= 0) break e;
											for (Q = (g = l[e + 280 >> 2]) << 16 >> 16, k = 0; P = h(65535 & k, Q) >> 16, c = h(P, 18) + o | 0, d = a[c >> 1], u = l[(v = (k >> 16 << 2) + f | 0) >> 2], p = (h(d, 65535 & u) >> 16) + h(d, u >> 16) | 0, d = a[c + 2 >> 1], u = l[v + 4 >> 2], p = (p + h(d, u >> 16) | 0) + (h(d, 65535 & u) >> 16) | 0, d = a[c + 4 >> 1], u = l[v + 8 >> 2], p = (p + h(d, u >> 16) | 0) + (h(d, 65535 & u) >> 16) | 0, d = a[c + 6 >> 1], u = l[v + 12 >> 2], p = (p + h(d, u >> 16) | 0) + (h(d, 65535 & u) >> 16) | 0, d = a[c + 8 >> 1], u = l[v + 16 >> 2], p = (p + h(d, u >> 16) | 0) + (h(d, 65535 & u) >> 16) | 0, d = a[c + 10 >> 1], u = l[v + 20 >> 2], p = (p + h(d, u >> 16) | 0) + (h(d, 65535 & u) >> 16) | 0, d = a[c + 12 >> 1], u = l[v + 24 >> 2], p = (p + h(d, u >> 16) | 0) + (h(d, 65535 & u) >> 16) | 0, d = a[c + 14 >> 1], u = l[v + 28 >> 2], d = (p + h(d, u >> 16) | 0) + (h(d, 65535 & u) >> 16) | 0, c = a[c + 16 >> 1], u = l[v + 32 >> 2], d = (d + h(c, u >> 16) | 0) + (h(c, 65535 & u) >> 16) | 0, c = h(g + (-1 ^ P) | 0, 18) + o | 0, P = a[c >> 1], u = l[v + 68 >> 2], d = (d + h(P, u >> 16) | 0) + (h(P, 65535 & u) >> 16) | 0, P = a[c + 2 >> 1], u = l[v + 64 >> 2], d = (d + h(P, u >> 16) | 0) + (h(P, 65535 & u) >> 16) | 0, P = a[c + 4 >> 1], u = l[v + 60 >> 2], d = (d + h(P, u >> 16) | 0) + (h(P, 65535 & u) >> 16) | 0, P = a[c + 6 >> 1], u = l[v + 56 >> 2], d = (d + h(P, u >> 16) | 0) + (h(P, 65535 & u) >> 16) | 0, P = a[c + 8 >> 1], u = l[v + 52 >> 2], d = (d + h(P, u >> 16) | 0) + (h(P, 65535 & u) >> 16) | 0, P = a[c + 10 >> 1], u = l[v + 48 >> 2], d = (d + h(P, u >> 16) | 0) + (h(P, 65535 & u) >> 16) | 0, P = a[c + 12 >> 1], u = l[v + 44 >> 2], d = (d + h(P, u >> 16) | 0) + (h(P, 65535 & u) >> 16) | 0, P = a[c + 14 >> 1], u = l[v + 40 >> 2], c = a[c + 16 >> 1], v = l[v + 36 >> 2], c = (0 | (v = (((d + h(P, u >> 16) | 0) + (h(P, 65535 & u) >> 16) | 0) + h(c, v >> 16) | 0) + (h(c, 65535 & v) >> 16) | 0)) <= 2097119 ? (0 | (v = 1 + (v >> 5) >> 1)) <= -32768 ? -32768 : v : 32767, a[r >> 1] = c, r = r + 2 | 0, (0 | C) > (0 | (k = k + t | 0)););
											break e;
										}
										if (v = 0, (0 | C) <= 0) break e;
										for (; g = a[w + 4 >> 1], c = l[92 + (k = (v >> 16 << 2) + f | 0) >> 2] + l[k >> 2] | 0, u = (h(g, 65535 & c) >> 16) + h(g, c >> 16) | 0, g = a[w + 6 >> 1], c = l[k + 88 >> 2] + l[k + 4 >> 2] | 0, u = (u + h(g, c >> 16) | 0) + (h(g, 65535 & c) >> 16) | 0, g = a[w + 8 >> 1], c = l[k + 84 >> 2] + l[k + 8 >> 2] | 0, u = (u + h(g, c >> 16) | 0) + (h(g, 65535 & c) >> 16) | 0, g = a[w + 10 >> 1], c = l[k + 80 >> 2] + l[k + 12 >> 2] | 0, u = (u + h(g, c >> 16) | 0) + (h(g, 65535 & c) >> 16) | 0, g = a[w + 12 >> 1], c = l[k + 76 >> 2] + l[k + 16 >> 2] | 0, u = (u + h(g, c >> 16) | 0) + (h(g, 65535 & c) >> 16) | 0, g = a[w + 14 >> 1], c = l[k + 72 >> 2] + l[k + 20 >> 2] | 0, u = (u + h(g, c >> 16) | 0) + (h(g, 65535 & c) >> 16) | 0, g = a[w + 16 >> 1], c = l[k + 68 >> 2] + l[k + 24 >> 2] | 0, u = (u + h(g, c >> 16) | 0) + (h(g, 65535 & c) >> 16) | 0, g = a[w + 18 >> 1], c = l[k + 64 >> 2] + l[k + 28 >> 2] | 0, u = (u + h(g, c >> 16) | 0) + (h(g, 65535 & c) >> 16) | 0, g = a[w + 20 >> 1], c = l[k + 60 >> 2] + l[k + 32 >> 2] | 0, u = (u + h(g, c >> 16) | 0) + (h(g, 65535 & c) >> 16) | 0, g = a[w + 22 >> 1], c = l[k + 56 >> 2] + l[k + 36 >> 2] | 0, u = (u + h(g, c >> 16) | 0) + (h(g, 65535 & c) >> 16) | 0, g = a[w + 24 >> 1], c = l[k + 52 >> 2] + l[k + 40 >> 2] | 0, g = (u + h(g, c >> 16) | 0) + (h(g, 65535 & c) >> 16) | 0, c = a[w + 26 >> 1], k = l[k + 48 >> 2] + l[k + 44 >> 2] | 0, k = (0 | (k = (g + h(c, k >> 16) | 0) + (h(c, 65535 & k) >> 16) | 0)) <= 2097119 ? (0 | (k = 1 + (k >> 5) >> 1)) <= -32768 ? -32768 : k : 32767, a[r >> 1] = k, r = r + 2 | 0, (0 | C) > (0 | (v = v + t | 0)););
										break e;
									}
									mr(11098, 3986, 139), b();
								}
								if (v = 0, !((0 | C) <= 0)) for (; g = a[w + 4 >> 1], c = l[140 + (k = (v >> 16 << 2) + f | 0) >> 2] + l[k >> 2] | 0, u = (h(g, 65535 & c) >> 16) + h(g, c >> 16) | 0, g = a[w + 6 >> 1], c = l[k + 136 >> 2] + l[k + 4 >> 2] | 0, u = (u + h(g, c >> 16) | 0) + (h(g, 65535 & c) >> 16) | 0, g = a[w + 8 >> 1], c = l[k + 132 >> 2] + l[k + 8 >> 2] | 0, u = (u + h(g, c >> 16) | 0) + (h(g, 65535 & c) >> 16) | 0, g = a[w + 10 >> 1], c = l[k + 128 >> 2] + l[k + 12 >> 2] | 0, u = (u + h(g, c >> 16) | 0) + (h(g, 65535 & c) >> 16) | 0, g = a[w + 12 >> 1], c = l[k + 124 >> 2] + l[k + 16 >> 2] | 0, u = (u + h(g, c >> 16) | 0) + (h(g, 65535 & c) >> 16) | 0, g = a[w + 14 >> 1], c = l[k + 120 >> 2] + l[k + 20 >> 2] | 0, u = (u + h(g, c >> 16) | 0) + (h(g, 65535 & c) >> 16) | 0, g = a[w + 16 >> 1], c = l[k + 116 >> 2] + l[k + 24 >> 2] | 0, u = (u + h(g, c >> 16) | 0) + (h(g, 65535 & c) >> 16) | 0, g = a[w + 18 >> 1], c = l[k + 112 >> 2] + l[k + 28 >> 2] | 0, u = (u + h(g, c >> 16) | 0) + (h(g, 65535 & c) >> 16) | 0, g = a[w + 20 >> 1], c = l[k + 108 >> 2] + l[k + 32 >> 2] | 0, u = (u + h(g, c >> 16) | 0) + (h(g, 65535 & c) >> 16) | 0, g = a[w + 22 >> 1], c = l[k + 104 >> 2] + l[k + 36 >> 2] | 0, u = (u + h(g, c >> 16) | 0) + (h(g, 65535 & c) >> 16) | 0, g = a[w + 24 >> 1], c = l[k + 100 >> 2] + l[k + 40 >> 2] | 0, u = (u + h(g, c >> 16) | 0) + (h(g, 65535 & c) >> 16) | 0, g = a[w + 26 >> 1], c = l[k + 96 >> 2] + l[k + 44 >> 2] | 0, u = (u + h(g, c >> 16) | 0) + (h(g, 65535 & c) >> 16) | 0, g = a[w + 28 >> 1], c = l[k + 92 >> 2] + l[k + 48 >> 2] | 0, u = (u + h(g, c >> 16) | 0) + (h(g, 65535 & c) >> 16) | 0, g = a[w + 30 >> 1], c = l[k + 88 >> 2] + l[k + 52 >> 2] | 0, u = (u + h(g, c >> 16) | 0) + (h(g, 65535 & c) >> 16) | 0, g = a[w + 32 >> 1], c = l[k + 84 >> 2] + l[k + 56 >> 2] | 0, u = (u + h(g, c >> 16) | 0) + (h(g, 65535 & c) >> 16) | 0, g = a[w + 34 >> 1], c = l[k + 80 >> 2] + l[k + 60 >> 2] | 0, u = (u + h(g, c >> 16) | 0) + (h(g, 65535 & c) >> 16) | 0, g = a[w + 36 >> 1], c = l[k + 76 >> 2] + l[k + 64 >> 2] | 0, g = (u + h(g, c >> 16) | 0) + (h(g, 65535 & c) >> 16) | 0, c = a[w + 38 >> 1], k = l[k + 72 >> 2] + l[k + 68 >> 2] | 0, k = (0 | (k = (g + h(c, k >> 16) | 0) + (h(c, 65535 & k) >> 16) | 0)) <= 2097119 ? (0 | (k = 1 + (k >> 5) >> 1)) <= -32768 ? -32768 : k : 32767, a[r >> 1] = k, r = r + 2 | 0, (0 | C) > (0 | (v = v + t | 0)););
							}
							if (!((0 | (i = i - B | 0)) >= 2)) break;
							Ke(f, (B << 2) + f | 0, m << 2), A = (B << 1) + A | 0, k = l[e + 296 >> 2], v = l[e + 276 >> 2], c = l[e + 268 >> 2];
						}
						Ke(n, (B << 2) + f | 0, m << 2), O = s;
					}
					function le(e, r) {
						var A, i, f = 0, t = P(0), n = P(0), o = P(0), s = P(0), c = 0, u = 0, k = P(0), v = 0, w = 0, p = 0, B = 0, C = P(0), m = P(0), Q = P(0), D = P(0), y = 0, I = 0, E = P(0), z = P(0), Z = 0, G = 0, N = 0, W = 0, M = P(0), T = 0, F = 0, H = 0, j = P(0), L = 0, R = 0, V = 0, X = P(0), Y = P(0), x = P(0), U = P(0), S = P(0), J = P(0), K = P(0), q = P(0), _ = P(0), $ = P(0), ee = P(0), re = P(0), Ae = P(0), ie = P(0), fe = P(0);
						for (O = A = O - 32 | 0, N = l[e + 8 >> 2], l[A >> 2] = 1, v = 1; u = g[14 + (p = ((f = c) << 2) + e | 0) >> 1], c = f + 1 | 0, v = h(a[p + 12 >> 1], v), l[(c << 2) + A >> 2] = v, 1 != (0 | u););
						i = (0 | N) > 0 ? N : 0, N = a[10 + ((c << 2) + e | 0) >> 1];
						e: {
							for (;;) {
								u = N, c = 0, N = 1, T = f;
								r: {
									A: {
										i: {
											f: {
												t: switch (f ? (N = a[10 + ((T << 2) + e | 0) >> 1], f = T << 1) : f = 0, a[12 + ((f << 1) + e | 0) >> 1] - 2 | 0) {
													case 3: break A;
													case 1: break i;
													case 2: break f;
													case 0: break t;
													default: break r;
												}
												if (4 != (0 | u)) break e;
												if (f = r, (0 | (u = l[(T << 2) + A >> 2])) <= 0) break r;
												for (; n = d[f >> 2], t = d[f + 32 >> 2], d[f + 32 >> 2] = n - t, d[f >> 2] = t + n, n = d[f + 36 >> 2], t = d[f + 4 >> 2], d[f + 4 >> 2] = n + t, d[f + 36 >> 2] = t - n, k = d[f + 8 >> 2], s = d[f + 40 >> 2], t = d[f + 44 >> 2], o = P(P(s + t) * P(.7071067690849304)), d[f + 40 >> 2] = k - o, n = d[f + 12 >> 2], t = P(P(t - s) * P(.7071067690849304)), d[f + 44 >> 2] = n - t, d[f + 8 >> 2] = k + o, d[f + 12 >> 2] = t + n, s = d[f + 48 >> 2], o = d[f + 16 >> 2], n = d[f + 52 >> 2], d[f + 48 >> 2] = o - n, t = d[f + 20 >> 2], d[f + 52 >> 2] = s + t, d[f + 20 >> 2] = t - s, d[f + 16 >> 2] = n + o, k = d[f + 24 >> 2], s = d[f + 60 >> 2], t = d[f + 56 >> 2], o = P(P(s - t) * P(.7071067690849304)), d[f + 56 >> 2] = k - o, n = d[f + 28 >> 2], t = P(P(s + t) * P(-.7071067690849304)), d[f + 60 >> 2] = n - t, d[f + 28 >> 2] = t + n, d[f + 24 >> 2] = k + o, f = f - -64 | 0, (0 | u) != (0 | (c = c + 1 | 0)););
												break r;
											}
											if (L = l[(T << 2) + A >> 2], 1 == (0 | u)) {
												if (f = r, (0 | L) <= 0) break r;
												for (; E = d[f >> 2], C = d[f + 16 >> 2], n = P(E + C), z = d[f + 8 >> 2], m = d[f + 24 >> 2], t = P(z + m), d[f + 16 >> 2] = n - t, d[f >> 2] = n + t, o = d[f + 4 >> 2], n = d[f + 20 >> 2], Q = P(o + n), D = d[f + 12 >> 2], t = d[f + 28 >> 2], k = P(D + t), d[f + 20 >> 2] = Q - k, s = P(o - n), o = P(z - m), d[f + 28 >> 2] = s + o, n = P(E - C), t = P(D - t), d[f + 24 >> 2] = n - t, d[f + 12 >> 2] = s - o, d[f + 8 >> 2] = n + t, d[f + 4 >> 2] = Q + k, f = f + 32 | 0, (0 | L) != (0 | (c = c + 1 | 0)););
												break r;
											}
											if ((0 | L) <= 0) break r;
											for (W = h(u, 3), F = u << 1, R = h(I = L << i, 3), V = I << 1, p = l[e + 48 >> 2], Z = 0;;) {
												if ((0 | u) > 0) for (f = (h(Z, N) << 3) + r | 0, H = 0, v = c = p, B = c; X = d[f >> 2], Y = d[(G = (F << 3) + f | 0) >> 2], x = d[v + 4 >> 2], k = d[v >> 2], s = d[G + 4 >> 2], U = P(P(Y * x) + P(k * s)), S = d[f + 4 >> 2], M = P(U + S), J = d[(w = (u << 3) + f | 0) >> 2], j = d[B + 4 >> 2], E = d[B >> 2], o = d[w + 4 >> 2], C = P(P(J * j) + P(E * o)), z = d[(y = (W << 3) + f | 0) >> 2], m = d[c + 4 >> 2], n = d[c >> 2], t = d[y + 4 >> 2], Q = P(P(z * m) + P(n * t)), D = P(C + Q), d[G + 4 >> 2] = M - D, k = P(P(Y * k) - P(x * s)), s = P(X + k), o = P(P(J * E) - P(j * o)), n = P(P(z * n) - P(m * t)), t = P(o + n), d[G >> 2] = s - t, d[f + 4 >> 2] = D + M, d[f >> 2] = s + t, s = P(S - U), o = P(o - n), d[w + 4 >> 2] = s - o, n = P(X - k), t = P(C - Q), d[w >> 2] = n + t, d[y + 4 >> 2] = s + o, d[y >> 2] = n - t, f = f + 8 | 0, c = (R << 3) + c | 0, v = (V << 3) + v | 0, B = (I << 3) + B | 0, (0 | u) != (0 | (H = H + 1 | 0)););
												if ((0 | L) == (0 | (Z = Z + 1 | 0))) break;
											}
											break r;
										}
										if ((0 | (W = l[(T << 2) + A >> 2])) <= 0) break r;
										for (p = l[e + 48 >> 2], j = d[4 + (p + (h(F = W << i, u) << 3) | 0) >> 2], R = u << 1, V = F << 1, y = 0;;) {
											for (f = (h(y, N) << 3) + r | 0, B = v = p, c = u; E = d[(w = (u << 3) + f | 0) >> 2], C = d[B >> 2], z = d[B + 4 >> 2], o = d[w + 4 >> 2], m = P(P(E * C) - P(z * o)), Q = d[(I = (R << 3) + f | 0) >> 2], D = d[v >> 2], n = d[v + 4 >> 2], t = d[I + 4 >> 2], k = P(P(Q * D) - P(n * t)), s = P(m + k), d[w >> 2] = d[f >> 2] - P(s * P(.5)), o = P(P(E * z) + P(C * o)), n = P(P(Q * n) + P(D * t)), t = P(o + n), d[w + 4 >> 2] = d[f + 4 >> 2] - P(t * P(.5)), d[f >> 2] = s + d[f >> 2], d[f + 4 >> 2] = t + d[f + 4 >> 2], n = P(j * P(o - n)), d[I >> 2] = n + d[w >> 2], t = P(j * P(m - k)), d[I + 4 >> 2] = d[w + 4 >> 2] - t, d[w >> 2] = d[w >> 2] - n, d[w + 4 >> 2] = t + d[w + 4 >> 2], f = f + 8 | 0, v = (V << 3) + v | 0, B = (F << 3) + B | 0, c = c - 1 | 0;);
											if ((0 | W) == (0 | (y = y + 1 | 0))) break;
										}
										break r;
									}
									if (!((0 | (I = l[(T << 2) + A >> 2])) <= 0)) for (c = (G = l[e + 48 >> 2]) + (h(F = u << 1, W = I << i) << 3) | 0, K = d[c + 4 >> 2], q = d[c >> 2], c = G + (h(u, W) << 3) | 0, _ = d[c + 4 >> 2], $ = d[c >> 2], R = u << 2, V = h(u, 3), w = 0;;) {
										if ((0 | u) > 0) for (c = (f = (h(w, N) << 3) + r | 0) + (u << 3) | 0, v = (F << 3) + f | 0, B = (V << 3) + f | 0, Z = (R << 3) + f | 0, H = 0; ee = d[f >> 2], re = d[f + 4 >> 2], fe = d[v >> 2], y = h(W, H), X = d[4 + (p = G + (y << 4) | 0) >> 2], Y = d[p >> 2], s = d[v + 4 >> 2], x = P(P(fe * X) + P(Y * s)), U = d[B >> 2], p = G + h(y, 24) | 0, S = d[p + 4 >> 2], M = d[p >> 2], o = d[B + 4 >> 2], J = P(P(U * S) + P(M * o)), Ae = P(x + J), j = d[c >> 2], E = d[4 + (p = G + (y << 3) | 0) >> 2], C = d[p >> 2], n = d[c + 4 >> 2], z = P(P(j * E) + P(C * n)), m = d[Z >> 2], Q = d[4 + (p = G + (y << 5) | 0) >> 2], D = d[p >> 2], t = d[Z + 4 >> 2], k = P(P(m * Q) + P(D * t)), ie = P(z + k), d[f + 4 >> 2] = re + P(Ae + ie), s = P(P(fe * Y) - P(X * s)), o = P(P(U * M) - P(S * o)), M = P(s + o), n = P(P(j * C) - P(E * n)), t = P(P(m * D) - P(Q * t)), C = P(n + t), d[f >> 2] = ee + P(M + C), m = P(re + P(P(ie * $) + P(q * Ae))), Q = P(n - t), D = P(s - o), s = P(P(Q * _) + P(K * D)), d[c + 4 >> 2] = m + s, o = P(ee + P(P(C * $) + P(q * M))), k = P(z - k), n = P(x - J), t = P(P(k * _) + P(K * n)), d[c >> 2] = o - t, d[Z + 4 >> 2] = m - s, d[Z >> 2] = t + o, s = P(re + P(P(ie * q) + P($ * Ae))), o = P(P(Q * K) - P(_ * D)), d[v + 4 >> 2] = s + o, n = P(P(n * _) - P(K * k)), t = P(ee + P(P(C * q) + P($ * M))), d[v >> 2] = n + t, d[B + 4 >> 2] = s - o, d[B >> 2] = t - n, Z = Z + 8 | 0, B = B + 8 | 0, v = v + 8 | 0, c = c + 8 | 0, f = f + 8 | 0, (0 | u) != (0 | (H = H + 1 | 0)););
										if ((0 | I) == (0 | (w = w + 1 | 0))) break;
									}
								}
								if (f = T - 1 | 0, !((0 | T) > 0)) break;
							}
							O = A + 32 | 0;
							return;
						}
						mr(7539, 3407, 76), b();
					}
					function ke(e, r, A, i, f, t, n, a, o, s, c) {
						var u = 0, b = 0, g = 0, v = 0, w = 0, p = 0, B = P(0), C = 0, m = 0, D = 0, y = P(0), I = 0, E = 0, z = 0, Z = 0;
						g = (A >>> 0) / (f >>> 0) | 0, I = l[e >> 2];
						e: {
							r: {
								if (1 == (0 | A)) {
									if (t = 0, l[e + 32 >> 2] >= 8 && (A = l[e + 28 >> 2], I ? qr(A, t = d[r >> 2] < P(0), 1) : t = aA(A, 1), l[e + 32 >> 2] = l[e + 32 >> 2] - 8), l[e + 4 >> 2] && (d[r >> 2] = P(t ? -1 : 1)), c = 1, !a) break r;
									return d[a >> 2] = d[r >> 2], 1;
								}
								D = (0 | (m = l[e + 24 >> 2])) > 0 ? m : 0;
								A: {
									if (t) if (s) {
										if (!((0 | m) > 0 || (Z = 1, !(1 & g) & !!(0 | m) | (0 | f) > 1))) {
											s = t;
											break A;
										}
										Ke(s, t, A << 2);
									} else s = t;
									else s = t;
									if (Z = (0 | m) <= 0) Z = 1;
									else for (;;) {
										i: {
											if (I) {
												if (31 == (0 | b)) break i;
												for (v = 1 << b, E = (0 | (t = (p = A >>> b | 0) >> 1)) <= 1 ? 1 : t, C = b + 1 | 0, u = 0;;) {
													if (t = 0, (0 | p) >= 2) for (; B = P(d[(w = ((t << C) + u << 2) + r | 0) >> 2] * P(.7071067690849304)), z = w, y = P(d[(w = (((t << 1 | 1) << b) + u << 2) + r | 0) >> 2] * P(.7071067690849304)), d[z >> 2] = B + y, d[w >> 2] = B - y, (0 | E) != (0 | (t = t + 1 | 0)););
													if ((0 | v) == (0 | (u = u + 1 | 0))) break;
												}
											}
											if (!(!s | 31 == (0 | b))) for (v = 1 << b, E = (0 | (t = (p = A >>> b | 0) >> 1)) <= 1 ? 1 : t, C = b + 1 | 0, u = 0;;) {
												if (t = 0, (0 | p) >= 2) for (; B = P(d[(w = ((t << C) + u << 2) + s | 0) >> 2] * P(.7071067690849304)), z = w, y = P(d[(w = (((t << 1 | 1) << b) + u << 2) + s | 0) >> 2] * P(.7071067690849304)), d[z >> 2] = B + y, d[w >> 2] = B - y, (0 | E) != (0 | (t = t + 1 | 0)););
												if ((0 | v) == (0 | (u = u + 1 | 0))) break;
											}
										}
										if (c = k[39216 + (15 & c) | 0] | k[39216 + (c >> 4) | 0] << 2, (0 | D) == (0 | (b = b + 1 | 0))) break;
									}
								}
								u = f >> D, E = 0;
								A: if (1 & (p = g << D) | (0 | m) >= 0) b = p, g = u;
								else for (;;) {
									if (!(!I | (0 | u) <= 0)) for (g = (0 | (t = p >> 1)) <= 1 ? 1 : t, b = u << 1, v = 0;;) {
										if (t = 0, (0 | p) >= 2) for (; C = (h(t, b) + v << 2) + r | 0, B = P(d[C >> 2] * P(.7071067690849304)), w = C, C = (h(t << 1 | 1, u) + v << 2) + r | 0, y = P(d[C >> 2] * P(.7071067690849304)), d[w >> 2] = B + y, d[C >> 2] = B - y, (0 | g) != (0 | (t = t + 1 | 0)););
										if ((0 | (v = v + 1 | 0)) == (0 | u)) break;
									}
									if ((0 | u) > 0 && s) for (C = (0 | (b = p >> 1)) <= 1 ? 1 : b, g = u << 1, v = 0;;) {
										if (t = 0, (0 | p) >= 2) for (; w = (h(t, g) + v << 2) + s | 0, B = P(d[w >> 2] * P(.7071067690849304)), z = w, w = (h(t << 1 | 1, u) + v << 2) + s | 0, y = P(d[w >> 2] * P(.7071067690849304)), d[z >> 2] = B + y, d[w >> 2] = B - y, (0 | C) != (0 | (t = t + 1 | 0)););
										if ((0 | (v = v + 1 | 0)) == (0 | u)) break;
									}
									else b = p >> 1, g = u << 1;
									if (E = E + 1 | 0, c |= c << u, 2 & p) break A;
									if (t = (0 | m) < -1, m = m + 1 | 0, u = g, p = b, !t) break;
								}
								if ((0 | g) >= 2) {
									if (u = 1 == (0 | f), I && sr(r, b >> D, g << D, u), s && sr(s, b >> D, g << D, u), c = ie(e, r, A, i, g, s, n, o, c), !l[e + 4 >> 2]) break r;
									v = e = O, p = h(t = b >> D, f = g << D), O = n = e - (15 + (p << 2) & -16) | 0;
									A: if (u) {
										if (!((0 | f) <= 0)) for (m = 39240 + (f << 2) | 0, I = -2 & t, C = 1 & t, i = 0;;) {
											if (!((0 | t) <= 0)) {
												if (u = h(t, l[m + (i << 2) >> 2]), e = 0, s = 0, 1 != (0 | t)) for (; d[n + (h(e, f) + i << 2) >> 2] = d[(e + u << 2) + r >> 2], d[n + (h(w = 1 | e, f) + i << 2) >> 2] = d[(u + w << 2) + r >> 2], e = e + 2 | 0, (0 | I) != (0 | (s = s + 2 | 0)););
												C && (d[n + (h(e, f) + i << 2) >> 2] = d[(e + u << 2) + r >> 2]);
											}
											if ((0 | f) == (0 | (i = i + 1 | 0))) break;
										}
									} else {
										if ((0 | f) <= 0) break A;
										for (m = -2 & t, I = 1 & t, i = 0;;) {
											if (!((0 | t) <= 0)) {
												if (u = h(i, t), e = 0, s = 0, 1 != (0 | t)) for (; d[n + (h(e, f) + i << 2) >> 2] = d[(e + u << 2) + r >> 2], d[n + (h(C = 1 | e, f) + i << 2) >> 2] = d[(u + C << 2) + r >> 2], e = e + 2 | 0, (0 | m) != (0 | (s = s + 2 | 0)););
												I && (d[n + (h(e, f) + i << 2) >> 2] = d[(e + u << 2) + r >> 2]);
											}
											if ((0 | f) == (0 | (i = i + 1 | 0))) break;
										}
									}
									Ke(r, n, p << 2), O = v;
									break e;
								}
								if (c = ie(e, r, A, i, g, s, n, o, c), l[e + 4 >> 2]) break e;
							}
							return c;
						}
						if (E) for (e = 0;;) {
							if (b <<= 1, i = c >>> (v = g >> 1) | 0, (0 | g) >= 2) for (f = (0 | (f = b >> 1)) <= 1 ? 1 : f, n = -2 & g, s = 0;;) {
								if (t = 0, (0 | b) >= 2) for (; g = (h(t, n) + s << 2) + r | 0, o = P(d[g >> 2] * P(.7071067690849304)), w = g, g = (h(t << 1 | 1, v) + s << 2) + r | 0, B = P(d[g >> 2] * P(.7071067690849304)), d[w >> 2] = o + B, d[g >> 2] = o - B, (0 | f) != (0 | (t = t + 1 | 0)););
								if ((0 | v) == (0 | (s = s + 1 | 0))) break;
							}
							if (c |= i, g = v, (0 | E) == (0 | (e = e + 1 | 0))) break;
						}
						else v = g;
						if (!Z) for (b = 0;;) {
							if (c = k[c + 39232 | 0], g = 32, 31 != (0 | b)) for (e = 1 << b, f = (0 | (f = (i = A >>> b | 0) >> 1)) <= 1 ? 1 : f, g = b + 1 | 0, s = 0;;) {
								if (t = 0, (0 | i) >= 2) for (; o = P(d[(n = ((t << g) + s << 2) + r | 0) >> 2] * P(.7071067690849304)), w = n, B = P(d[(n = (((t << 1 | 1) << b) + s << 2) + r | 0) >> 2] * P(.7071067690849304)), d[w >> 2] = o + B, d[n >> 2] = o - B, (0 | f) != (0 | (t = t + 1 | 0)););
								if ((0 | e) == (0 | (s = s + 1 | 0))) break;
							}
							if ((0 | D) == (0 | (b = g))) break;
						}
						if (i = v << D, !(!a | (0 | A) <= 0)) {
							if (o = P(Q(+(0 | A))), u = 0, t = 0, A >>> 0 >= 4) for (f = -4 & A, v = 0; d[(e = t << 2) + a >> 2] = d[e + r >> 2] * o, d[(n = 4 | e) + a >> 2] = d[r + n >> 2] * o, d[(n = 8 | e) + a >> 2] = d[r + n >> 2] * o, d[(e |= 12) + a >> 2] = d[e + r >> 2] * o, t = t + 4 | 0, (0 | f) != (0 | (v = v + 4 | 0)););
							if (e = 3 & A) for (; d[(A = t << 2) + a >> 2] = d[r + A >> 2] * o, t = t + 1 | 0, (0 | e) != (0 | (u = u + 1 | 0)););
						}
						return ~(-1 << i) & c;
					}
					function ge(e, r, A) {
						var i, f = 0, t = 0, n = 0, o = 0, s = 0, c = 0, u = 0, g = 0, v = 0, d = 0, w = 0, P = 0, p = 0;
						switch (O = i = O - 320 | 0, A - 10 | 0) {
							default: mr(7123, 4456, 89), b();
							case 0:
							case 6:
						}
						for (o = 16 == (0 | A) ? 12176 : 12192; c = a[(t << 1) + r >> 1], f = a[(g = 11904 + (c >> 8 << 1) | 0) >> 1], l[(i + 224 | 0) + (k[t + o | 0] << 2) >> 2] = 1 + (h(a[g + 2 >> 1] - f | 0, 255 & c) + (f << 8) >> 3) >> 1, (0 | (t = t + 1 | 0)) != (0 | A););
						if (l[i + 160 >> 2] = 65536, l[i + 164 >> 2] = 0 - l[i + 224 >> 2], r = 1, g = A >> 1, (0 | A) > 3) {
							for (;;) {
								if (s = (f = i + 160 | 0) + ((r = (t = r) + 1 | 0) << 2) | 0, f = (o = l[(n = f + (t << 2) | 0) - 4 >> 2]) << 1, d = dA(c = l[(i + 224 | 0) + (t << 3) >> 2], w = c >> 31, d = l[n >> 2], d >> 31), P = s, u = f, s = (f = U) >>> 15 | 0, f = 1 + ((32767 & f) << 17 | d >>> 15) | 0, l[P >> 2] = u - ((1 & (f ? s : s + 1)) << 31 | f >>> 1), !(t >>> 0 < 2) && (1 & v ? (s = (f = l[n - 8 >> 2]) + l[n >> 2] | 0, o = dA(o, o >> 31, c, w), u = n, d = s, s = (n = U) >>> 15 | 0, o = 1 + ((32767 & n) << 17 | o >>> 15) | 0, l[u >> 2] = d - ((1 & (o ? s : s + 1)) << 31 | o >>> 1), t = t - 1 | 0) : f = o, 1 != (0 | v))) for (; n = (s = i + 160 | 0) + (t << 2) | 0, s = l[s + ((o = t - 2 | 0) << 2) >> 2], d = l[n >> 2] + s | 0, f = dA(f, f >> 31, c, w), P = d, u = (d = U) >>> 15 | 0, f = 1 + ((32767 & d) << 17 | f >>> 15) | 0, l[n >> 2] = P - ((1 & (f ? u : u + 1)) << 31 | f >>> 1), n = (f = l[n - 12 >> 2]) + l[(d = n - 4 | 0) >> 2] | 0, s = dA(s, s >> 31, c, w), P = d, u = n, d = (n = U) >>> 15 | 0, n = 1 + ((32767 & n) << 17 | s >>> 15) | 0, l[P >> 2] = u - ((1 & (n ? d : d + 1)) << 31 | n >>> 1), n = (0 | t) > 3, t = o, n;);
								if (l[i + 164 >> 2] = l[i + 164 >> 2] - c, v = v + 1 | 0, (0 | r) == (0 | g)) break;
							}
							for (l[i + 96 >> 2] = 65536, v = 0, l[i + 100 >> 2] = 0 - l[i + 228 >> 2], d = i + 224 | 4, r = 1;;) {
								if (s = (f = i + 96 | 0) + ((r = (t = r) + 1 | 0) << 2) | 0, f = (o = l[(n = f + (t << 2) | 0) - 4 >> 2]) << 1, u = dA(c = l[d + (t << 3) >> 2], w = c >> 31, u = l[n >> 2], u >> 31), p = s, P = f, s = (f = U) >>> 15 | 0, f = 1 + ((32767 & f) << 17 | u >>> 15) | 0, l[p >> 2] = P - ((1 & (f ? s : s + 1)) << 31 | f >>> 1), !(t >>> 0 < 2) && (1 & v ? (s = (f = l[n - 8 >> 2]) + l[n >> 2] | 0, o = dA(o, o >> 31, c, w), P = n, u = s, s = (n = U) >>> 15 | 0, o = 1 + ((32767 & n) << 17 | o >>> 15) | 0, l[P >> 2] = u - ((1 & (o ? s : s + 1)) << 31 | o >>> 1), t = t - 1 | 0) : f = o, 1 != (0 | v))) for (; n = (s = i + 96 | 0) + (t << 2) | 0, s = l[s + ((o = t - 2 | 0) << 2) >> 2], u = l[n >> 2] + s | 0, f = dA(f, f >> 31, c, w), P = u, p = (u = U) >>> 15 | 0, f = 1 + ((32767 & u) << 17 | f >>> 15) | 0, l[n >> 2] = P - ((1 & (f ? p : p + 1)) << 31 | f >>> 1), n = (f = l[n - 12 >> 2]) + l[(u = n - 4 | 0) >> 2] | 0, s = dA(s, s >> 31, c, w), p = u, P = n, u = (n = U) >>> 15 | 0, n = 1 + ((32767 & n) << 17 | s >>> 15) | 0, l[p >> 2] = P - ((1 & (n ? u : u + 1)) << 31 | n >>> 1), n = (0 | t) > 3, t = o, n;);
								if (l[i + 100 >> 2] = l[i + 100 >> 2] - c, v = v + 1 | 0, (0 | r) == (0 | g)) break;
							}
						} else l[i + 96 >> 2] = 65536, l[i + 100 >> 2] = 0 - l[i + 228 >> 2];
						if ((0 | A) >= 2) for (c = (0 | g) <= 1 ? 1 : g, f = l[i + 96 >> 2], r = l[i + 160 >> 2], t = 0; g = (s = r) + (r = l[(v = (o = t + 1 | 0) << 2) + (i + 160 | 0) >> 2]) | 0, f = (v = l[v + (i + 96 | 0) >> 2]) - f | 0, l[(t << 2) + i >> 2] = 0 - (g + f | 0), l[((-1 ^ t) + A << 2) + i >> 2] = f - g, f = v, (0 | c) != (0 | (t = o)););
						f = 0, o = 0, s = -2 & A, d = 1 & A, v = A - 1 | 0;
						e: {
							r: {
								for (;;) {
									if ((0 | A) <= 0) t = 0;
									else {
										if (r = 0, t = 0, c = 0, v) for (; t = (0 | (g = ((g = (w = l[((u = 1 | r) << 2) + i >> 2]) >> 31) ^ w) - g | 0)) > (0 | (w = (n = (0 | (p = ((n = (p = l[(r << 2) + i >> 2]) >> 31) ^ p) - n | 0)) > (0 | t)) ? p : t)) ? g : w, f = g >>> 0 > w >>> 0 ? u : n ? r : f, r = r + 2 | 0, (0 | s) != (0 | (c = c + 2 | 0)););
										d && (t = (c = (0 | (g = ((c = (g = l[(r << 2) + i >> 2]) >> 31) ^ g) - c | 0)) > (0 | t)) ? g : t, f = c ? r : f);
									}
									if ((r = 1 + (t >>> 4 | 0) >>> 1 | 0) >>> 0 >= 32768) {
										if (rA(i, A, 65470 - ((((r = r >>> 0 >= 163838 ? 163838 : r) << 14) - 536854528 | 0) / (h(r, f + 1 | 0) >> 2) | 0) | 0), 10 != (0 | (o = o + 1 | 0))) continue;
										break r;
									}
									break;
								}
								if (10 != (0 | o)) {
									if ((0 | A) <= 0) break e;
									if (f = 1 & A, v) for (o = -2 & A, r = 0, t = 0; a[(r << 1) + e >> 1] = 1 + (l[(r << 2) + i >> 2] >> 4) >> 1, a[((v = 1 | r) << 1) + e >> 1] = 1 + (l[(v << 2) + i >> 2] >> 4) >> 1, r = r + 2 | 0, (0 | o) != (0 | (t = t + 2 | 0)););
									else r = 0;
									if (!f) break e;
									a[(r << 1) + e >> 1] = 1 + (l[(r << 2) + i >> 2] >> 4) >> 1;
									break e;
								}
							}
							if (!((0 | A) <= 0)) for (r = 0; s = (r << 1) + e | 0, o = 32767, (0 | (t = l[(f = (r << 2) + i | 0) >> 2] >> 4)) > 65534 || (o = -32768, (0 | t) < -65537 || (o = t + 1 >> 1)), t = o, a[s >> 1] = t, l[f >> 2] = t << 5, (0 | A) != (0 | (r = r + 1 | 0)););
						}
						e: if (!Qe(e, A)) for (o = -2 & A, v = 1 & A, r = 0;;) {
							if (rA(i, A, 65536 + (-2 << r) | 0), t = 0, f = 0, 1 != (0 | A)) for (; a[(t << 1) + e >> 1] = 1 + (l[(t << 2) + i >> 2] >>> 4 | 0) >>> 1, a[((c = 1 | t) << 1) + e >> 1] = 1 + (l[(c << 2) + i >> 2] >>> 4 | 0) >>> 1, t = t + 2 | 0, (0 | o) != (0 | (f = f + 2 | 0)););
							if (v && (a[(t << 1) + e >> 1] = 1 + (l[(t << 2) + i >> 2] >>> 4 | 0) >>> 1), Qe(e, A)) break e;
							if (t = r >>> 0 < 15, r = r + 1 | 0, !t) break;
						}
						O = i + 320 | 0;
					}
					function ve(e, r, A, i, f, t) {
						var n, a = 0, o = 0, s = 0, c = 0, u = 0, l = 0, k = 0, g = 0, v = 0, p = 0, B = 0, C = 0, m = 0, D = 0, y = 0, I = 0, E = 0, z = 0, Z = 0, G = 0, N = 0, W = P(0), M = P(0), T = P(0), F = 0, H = 0, j = 0;
						if (O = n = O - 992 | 0, (0 | (a = h(i, f))) < 385) {
							if (z = Zr(r, a), hr(n + 800 | 0, 0, 192), (0 | f) > 0) for (;;) {
								if (a = 1, (0 | t) > 0) for (s = (h(i, g) << 2) + r | 0; H = 792 + (c = (a << 3) + n | 0) | 0, j = jr(s, s + (a << 2) | 0, i - a | 0) + w[c + 792 >> 3], w[H >> 3] = j, c = (0 | t) != (0 | a), a = a + 1 | 0, c;);
								if ((0 | (g = g + 1 | 0)) == (0 | f)) break;
							}
							Ke(n + 608 | 0, n + 800 | 0, 192), m = 9999999747378752e-21 * z + z + 9999999717180685e-25, w[n + 192 >> 3] = m, w[n + 400 >> 3] = m;
							e: {
								if ((0 | t) <= 0) o = 1;
								else {
									I = +A, c = 0, G = 2, B = 1, N = 1, v = 1;
									r: {
										for (;;) {
											if (s = c, (0 | f) > 0) for (y = (p = i - s | 0) - 1 | 0, g = 0;;) {
												if (c = (h(i, g) << 2) + r | 0, u = +(A = d[c + (y << 2) >> 2]), l = +(W = d[c + (s << 2) >> 2]), a = 0, s) for (; D = (k = a << 3) + (n + 800 | 0) | 0, M = d[c + (s + (-1 ^ a) << 2) >> 2], w[D >> 3] = w[D >> 3] - +P(W * M), D = k + (n + 608 | 0) | 0, T = d[c + (a + p << 2) >> 2], w[D >> 3] = w[D >> 3] - +P(A * T), l = +M * (o = w[n + k >> 3]) + l, u = +T * o + u, (0 | s) != (0 | (a = a + 1 | 0)););
												for (o = -u, u = -l, a = 0; w[(D = (k = a << 3) + (n + 400 | 0) | 0) >> 3] = u * +d[c + (s - a << 2) >> 2] + w[D >> 3], w[(k = k + (n + 192 | 0) | 0) >> 3] = o * +d[c + (a + y << 2) >> 2] + w[k >> 3], (0 | B) != (0 | (a = a + 1 | 0)););
												if ((0 | (g = g + 1 | 0)) == (0 | f)) break;
											}
											if (l = w[(y = s << 3) + (n + 608 | 0) >> 3], u = w[y + (n + 800 | 0) >> 3], s) {
												if (a = 0, 1 != (0 | s)) for (g = 2147483646 & s, c = 0; k = (s - a << 3) - 16 | 0, p = n + 800 | 0, o = w[(8 | (D = a << 3)) + n >> 3], Z = w[k + p >> 3] * o, C = p, p = s + (-1 ^ a) << 3, m = w[n + D >> 3], l = Z + (w[C + p >> 3] * m + l), u = w[(C = k) + (k = n + 608 | 0) >> 3] * o + (w[k + p >> 3] * m + u), a = a + 2 | 0, (0 | g) != (0 | (c = c + 2 | 0)););
												1 & s && (c = s + (-1 ^ a) << 3, o = w[(a << 3) + n >> 3], l = w[c + (n + 800 | 0) >> 3] * o + l, u = w[c + (n + 608 | 0) >> 3] * o + u);
											}
											if (w[(a = (c = s + 1 | 0) << 3) + (n + 400 | 0) >> 3] = u, w[a + (n + 192 | 0) >> 3] = l, a = 0, o = w[n + 192 >> 3], u = m = w[n + 400 >> 3], s) for (; k = (g = a + 1 | 0) << 3, Z = w[(a << 3) + n >> 3], u = w[k + (n + 400 | 0) >> 3] * Z + u, o = w[(p = k) + (k = n + 192 | 0) >> 3] * Z + o, l = w[k + (s - a << 3) >> 3] * Z + l, (0 | s) != (0 | (a = g)););
											if ((k = (o = v * (1 - (u = -2 * l / (u + o)) * u)) <= I) ? (v = Q(1 - I / v), u = l > 0 ? -v : v, v = I) : v = o, s) {
												if (p = 1 & (g = (a = B >>> 1 | 0) >>> 0 <= 1 ? 1 : a), a = 0, B >>> 0 >= 4) for (D = 2147483646 & g, g = 0; o = w[(E = (C = a << 3) + n | 0) >> 3], F = E, l = w[(E = (s + (-1 ^ a) << 3) + n | 0) >> 3], w[F >> 3] = u * l + o, w[E >> 3] = l + u * o, o = w[(C = (8 | C) + n | 0) >> 3], E = C, l = w[(C = ((s - a << 3) + n | 0) - 16 | 0) >> 3], w[E >> 3] = u * l + o, w[C >> 3] = l + u * o, a = a + 2 | 0, (0 | D) != (0 | (g = g + 2 | 0)););
												p && (o = w[(g = (a << 3) + n | 0) >> 3], l = w[(a = (s + (-1 ^ a) << 3) + n | 0) >> 3], w[g >> 3] = u * l + o, w[a >> 3] = l + u * o);
											}
											if (w[n + y >> 3] = u, k) {
												if ((0 | t) > (0 | c) && hr(8 + ((a = s << 3) + n | 0) | 0, 0, ((t << 3) - a | 0) - 8 | 0), !N) break r;
												if (c = 0, a = 0, t >>> 0 >= 4) for (g = -4 & t, s = 0; d[(a << 2) + e >> 2] = -P(w[(a << 3) + n >> 3]), d[((B = 1 | a) << 2) + e >> 2] = -P(w[(B << 3) + n >> 3]), d[((B = 2 | a) << 2) + e >> 2] = -P(w[(B << 3) + n >> 3]), d[((B = 3 | a) << 2) + e >> 2] = -P(w[(B << 3) + n >> 3]), a = a + 4 | 0, (0 | g) != (0 | (s = s + 4 | 0)););
												if (s = 3 & t) for (; d[(a << 2) + e >> 2] = -P(w[(a << 3) + n >> 3]), a = a + 1 | 0, (0 | s) != (0 | (c = c + 1 | 0)););
												if (a = 0, (0 | f) > 0) for (; z -= Zr((h(i, a) << 2) + r | 0, t), (0 | (a = a + 1 | 0)) != (0 | f););
												v *= z;
												break e;
											}
											for (g = -2 & G, N = 1 & G, a = 0, s = 0; o = w[(k = (y = n + 192 | 0) + (c - a << 3) | 0) >> 3], C = k, l = w[(p = (k = n + 400 | 0) + (a << 3) | 0) >> 3], w[C >> 3] = u * l + o, w[p >> 3] = l + u * o, k = k + ((p = 1 | a) << 3) | 0, o = w[(y = y + (c - p << 3) | 0) >> 3], l = w[k >> 3], w[k >> 3] = u * o + l, w[y >> 3] = o + u * l, a = a + 2 | 0, (0 | g) != (0 | (s = s + 2 | 0)););
											if (N && (o = w[(s = (n + 192 | 0) + (c - a << 3) | 0) >> 3], l = w[(a = (n + 400 | 0) + (a << 3) | 0) >> 3], w[s >> 3] = u * l + o, w[a >> 3] = l + u * o), G = G + 1 | 0, B = B + 1 | 0, N = (0 | t) > (0 | c), (0 | t) == (0 | c)) break;
										}
										m = w[n + 400 >> 3];
									}
									if ((0 | t) <= 0) o = 1;
									else {
										if (r = 1 & t, 1 != (0 | t)) for (i = -2 & t, a = 0, o = 1, c = 0; u = w[(t = (f = 1 | a) << 3) + (s = n + 400 | 0) >> 3], v = w[(a << 3) + n >> 3], d[(a << 2) + e >> 2] = -P(v), l = w[s + ((a = a + 2 | 0) << 3) >> 3], I = w[t + n >> 3], d[(f << 2) + e >> 2] = -P(I), m = l * I + (u * v + m), o = I * I + (v * v + o), (0 | i) != (0 | (c = c + 2 | 0)););
										else a = 0, o = 1;
										r && (I = w[408 + ((r = a << 3) + n | 0) >> 3], v = w[r + n >> 3], d[(a << 2) + e >> 2] = -P(v), m = I * v + m, o = v * v + o);
									}
								}
								v = -9999999747378752e-21 * z * o + m;
							}
							return O = n + 992 | 0, P(v);
						}
						mr(5908, 4336, 55), b();
					}
					function de(e, r, A) {
						var i, f = 0, t = 0, n = 0, a = 0, o = 0, s = 0, c = 0, u = 0;
						O = i = O - 16 | 0, l[i + 12 >> 2] = A, A = -5;
						e: {
							r: {
								A: {
									i: {
										f: {
											t: {
												n: {
													a: {
														o: {
															s: {
																c: {
																	u: {
																		b: {
																			l: {
																				k: {
																					g: {
																						v: {
																							d: {
																								w: {
																									h: {
																										P: {
																											p: {
																												B: switch (r - 4002 | 0) {
																													default: switch (r - 10002 | 0) {
																														case 6: break k;
																														case 0: break h;
																														case 10: break P;
																														case 8: break p;
																														case 24: break A;
																														case 22: break i;
																														case 13: break t;
																														case 26: break n;
																														case 20: break a;
																														case 14: break o;
																														default: break e;
																													}
																													case 1:
																													case 2:
																													case 3:
																													case 5:
																													case 6:
																													case 7:
																													case 9:
																													case 10:
																													case 11:
																													case 13:
																													case 14:
																													case 15:
																													case 16:
																													case 17:
																													case 19:
																													case 20:
																													case 21:
																													case 22:
																													case 23:
																													case 24:
																													case 25:
																													case 27:
																													case 28:
																													case 30:
																													case 31:
																													case 32:
																													case 33:
																													case 36:
																													case 37:
																													case 38:
																													case 39:
																													case 40:
																													case 41:
																													case 42:
																													case 43: break e;
																													case 26: break s;
																													case 45: break c;
																													case 44: break u;
																													case 35: break b;
																													case 34: break l;
																													case 0: break g;
																													case 4: break v;
																													case 18: break d;
																													case 12: break w;
																													case 8: break B;
																													case 29: break f;
																												}
																												if (r = l[i + 12 >> 2], l[i + 12 >> 2] = r + 4, A = -1, (r = l[r >> 2]) >>> 0 > 10) break e;
																												l[e + 24 >> 2] = r;
																												break r;
																											}
																											if (r = l[i + 12 >> 2], l[i + 12 >> 2] = r + 4, A = -1, (0 | (r = l[r >> 2])) < 0 | (0 | r) >= l[l[e >> 2] + 8 >> 2]) break e;
																											l[e + 32 >> 2] = r;
																											break r;
																										}
																										if (r = l[i + 12 >> 2], l[i + 12 >> 2] = r + 4, A = -1, (0 | (r = l[r >> 2])) <= 0 | (0 | r) > l[l[e >> 2] + 8 >> 2]) break e;
																										l[e + 36 >> 2] = r;
																										break r;
																									}
																									if (r = l[i + 12 >> 2], l[i + 12 >> 2] = r + 4, A = -1, (r = l[r >> 2]) >>> 0 > 2) break e;
																									l[e + 12 >> 2] = !r, l[e + 20 >> 2] = 2 != (0 | r);
																									break r;
																								}
																								if (r = l[i + 12 >> 2], l[i + 12 >> 2] = r + 4, A = -1, (r = l[r >> 2]) >>> 0 > 100) break e;
																								l[e + 56 >> 2] = r;
																								break r;
																							}
																							r = l[i + 12 >> 2], l[i + 12 >> 2] = r + 4, l[e + 52 >> 2] = l[r >> 2];
																							break r;
																						}
																						r = l[i + 12 >> 2], l[i + 12 >> 2] = r + 4, l[e + 44 >> 2] = l[r >> 2];
																						break r;
																					}
																					if (r = l[i + 12 >> 2], l[i + 12 >> 2] = r + 4, (0 | (r = l[r >> 2])) <= 500 && (A = -1, -1 != (0 | r))) break e;
																					A = e, e = h(l[e + 4 >> 2], 26e4), l[A + 40 >> 2] = (0 | e) > (0 | r) ? r : e;
																					break r;
																				}
																				if (r = l[i + 12 >> 2], l[i + 12 >> 2] = r + 4, A = -1, (r = l[r >> 2]) - 3 >>> 0 < 4294967294) break e;
																				l[e + 8 >> 2] = r;
																				break r;
																			}
																			if (r = l[i + 12 >> 2], l[i + 12 >> 2] = r + 4, A = -1, (r = l[r >> 2]) - 25 >>> 0 < 4294967279) break e;
																			l[e + 60 >> 2] = r;
																			break r;
																		}
																		r = l[i + 12 >> 2], l[i + 12 >> 2] = r + 4, l[l[r >> 2] >> 2] = l[e + 60 >> 2];
																		break r;
																	}
																	if (r = l[i + 12 >> 2], l[i + 12 >> 2] = r + 4, A = -1, (r = l[r >> 2]) >>> 0 > 1) break e;
																	l[e + 68 >> 2] = r;
																	break r;
																}
																if (r = l[i + 12 >> 2], l[i + 12 >> 2] = r + 4, !(r = l[r >> 2])) {
																	A = -1;
																	break e;
																}
																l[r >> 2] = l[e + 68 >> 2];
																break r;
															}
															if (A = 0, r = l[e >> 2], f = l[r + 4 >> 2], n = l[r + 8 >> 2], r = l[e + 4 >> 2], hr(e + 76 | 0, 0, h(4096 + ((f << 2) + (n << 4) | 0) | 0, r) + 168 | 0), !((0 | (a = h(r, n))) <= 0)) {
																if (f = (h(r, f + 1024 | 0) << 2) + e | 0, n = (r = a << 2) + (f = 244 + (f + r | 0) | 0) | 0, r = 0, a >>> 0 >= 4) for (u = -4 & a; l[(t = r << 2) + n >> 2] = -1042284544, l[f + t >> 2] = -1042284544, l[(o = 4 | t) + n >> 2] = -1042284544, l[f + o >> 2] = -1042284544, l[(o = 8 | t) + n >> 2] = -1042284544, l[f + o >> 2] = -1042284544, l[(t |= 12) + n >> 2] = -1042284544, l[f + t >> 2] = -1042284544, r = r + 4 | 0, (0 | u) != (0 | (s = s + 4 | 0)););
																if (a &= 3) for (; l[(t = r << 2) + n >> 2] = -1042284544, l[f + t >> 2] = -1042284544, r = r + 1 | 0, (0 | a) != (0 | (c = c + 1 | 0)););
															}
															l[e + 216 >> 2] = 0, l[e + 96 >> 2] = 0, l[e + 100 >> 2] = 0, l[e + 88 >> 2] = 256, l[e + 80 >> 2] = 2, l[e + 84 >> 2] = 1065353216;
															break e;
														}
														r = l[i + 12 >> 2], l[i + 12 >> 2] = r + 4, l[e + 48 >> 2] = l[r >> 2];
														break r;
													}
													if (r = l[i + 12 >> 2], l[i + 12 >> 2] = r + 4, A = 0, !(r = l[r >> 2])) break e;
													f = l[r + 4 >> 2], l[e + 120 >> 2] = l[r >> 2], l[e + 124 >> 2] = f, f = l[r + 60 >> 2], l[e + 176 >> 2] = l[r + 56 >> 2], l[e + 180 >> 2] = f, f = l[r + 52 >> 2], l[e + 168 >> 2] = l[r + 48 >> 2], l[e + 172 >> 2] = f, f = l[r + 44 >> 2], l[e + 160 >> 2] = l[r + 40 >> 2], l[e + 164 >> 2] = f, f = l[r + 36 >> 2], l[e + 152 >> 2] = l[r + 32 >> 2], l[e + 156 >> 2] = f, f = l[r + 28 >> 2], l[e + 144 >> 2] = l[r + 24 >> 2], l[e + 148 >> 2] = f, f = l[r + 20 >> 2], l[e + 136 >> 2] = l[r + 16 >> 2], l[e + 140 >> 2] = f, f = l[r + 12 >> 2], l[e + 128 >> 2] = l[r + 8 >> 2], l[e + 132 >> 2] = f;
													break e;
												}
												if (r = l[i + 12 >> 2], l[i + 12 >> 2] = r + 4, A = 0, !(r = l[r >> 2])) break e;
												f = l[r + 4 >> 2], l[e + 184 >> 2] = l[r >> 2], l[e + 188 >> 2] = f;
												break e;
											}
											if (r = l[i + 12 >> 2], l[i + 12 >> 2] = r + 4, !(r = l[r >> 2])) {
												A = -1;
												break e;
											}
											l[r >> 2] = l[e >> 2];
											break r;
										}
										if (r = l[i + 12 >> 2], l[i + 12 >> 2] = r + 4, !(r = l[r >> 2])) {
											A = -1;
											break e;
										}
										l[r >> 2] = l[e + 76 >> 2];
										break r;
									}
									r = l[i + 12 >> 2], l[i + 12 >> 2] = r + 4, l[e + 64 >> 2] = l[r >> 2];
									break r;
								}
								r = l[i + 12 >> 2], l[i + 12 >> 2] = r + 4, l[e + 236 >> 2] = l[r >> 2];
							}
							A = 0;
						}
						return O = i + 16 | 0, A;
					}
					function we(e, r, A, i, f) {
						var t, n = 0, a = 0, o = P(0), s = P(0), c = P(0), u = 0, k = P(0), g = 0, v = 0, w = 0, h = P(0), p = 0, B = 0, C = 0, m = 0, Q = 0, D = P(0), y = 0, I = 0, E = 0, z = P(0), Z = 0, G = 0, N = 0;
						t = n = O - 16 | 0, O = n;
						e: {
							r: {
								A: {
									if ((0 | A) > 0) {
										if ((0 | i) <= 0) break A;
										if (O = n = m = n - (15 + (-4 & A) & -16) | 0, O = n = u = n - (15 + (-4 & (p = A + i | 0)) & -16) | 0, Q = A >>> 2 | 0, O = I = n - (15 + ((E = i >>> 1 | 0) << 2) & -16) | 0, !(A >>> 0 < 4)) {
											if (B = 3 & (n = Q >>> 0 <= 1 ? 1 : Q), n - 1 >>> 0 >= 3) for (v = 1073741820 & n; d[m + (a << 2) >> 2] = d[(a << 3) + e >> 2], d[m + ((n = 1 | a) << 2) >> 2] = d[(n << 3) + e >> 2], d[m + ((n = 2 | a) << 2) >> 2] = d[(n << 3) + e >> 2], d[m + ((n = 3 | a) << 2) >> 2] = d[(n << 3) + e >> 2], a = a + 4 | 0, (0 | v) != (0 | (w = w + 4 | 0)););
											if (B) for (; d[m + (a << 2) >> 2] = d[(a << 3) + e >> 2], a = a + 1 | 0, (0 | B) != (0 | (C = C + 1 | 0)););
										}
										if (!(p >>> 0 < 4)) {
											if (B = 3 & (n = (n = p >>> 2 | 0) >>> 0 <= 1 ? 1 : n), C = 0, a = 0, n - 1 >>> 0 >= 3) for (v = 1073741820 & n, w = 0; d[u + (a << 2) >> 2] = d[(a << 3) + r >> 2], d[u + ((n = 1 | a) << 2) >> 2] = d[(n << 3) + r >> 2], d[u + ((n = 2 | a) << 2) >> 2] = d[(n << 3) + r >> 2], d[u + ((n = 3 | a) << 2) >> 2] = d[(n << 3) + r >> 2], a = a + 4 | 0, (0 | v) != (0 | (w = w + 4 | 0)););
											if (B) for (; d[u + (a << 2) >> 2] = d[(a << 3) + r >> 2], a = a + 1 | 0, (0 | B) != (0 | (C = C + 1 | 0)););
										}
										if (Fe(m, u, I, Q, B = i >>> 2 | 0), l[t + 4 >> 2] = 1, a = 0, l[t + 8 >> 2] = 0, o = P(1), A >>> 0 < 4) break e;
										if (v = 3 & Q, Q - 1 >>> 0 < 3) break r;
										for (n = 1073741820 & Q, w = 0; s = d[u + (12 | (p = a << 2)) >> 2], c = P(s * s), s = d[u + (8 | p) >> 2], D = P(s * s), s = d[u + (4 | p) >> 2], z = P(s * s), s = d[u + p >> 2], o = P(c + P(D + P(z + P(P(s * s) + o)))), a = a + 4 | 0, (0 | n) != (0 | (w = w + 4 | 0)););
										break r;
									}
									mr(8956, 3729, 311), b();
								}
								mr(9025, 3729, 312), b();
							}
							if (v) for (n = 0; s = d[u + (a << 2) >> 2], o = P(P(s * s) + o), a = a + 1 | 0, (0 | v) != (0 | (n = n + 1 | 0)););
						}
						if (i >>> 0 >= 4) for (D = P(-1), n = 0, a = 0, s = P(-1); (c = d[(v = a << 2) + I >> 2]) > P(0) && (c = P(c * P(9999999960041972e-28)), c = P(c * c), P(h * c) > P(s * o) && (w = t + 4 | 0, P(k * c) > P(D * o) ? (l[t + 4 >> 2] = n, w = t + 8 | 0, n = a, s = D, D = c, h = k, k = o) : (s = c, h = o), l[w >> 2] = a)), c = o, o = d[u + (a + Q << 2) >> 2], z = P(o * o), o = d[u + v >> 2], o = (o = P(c + P(z - P(o * o)))) < P(1) ? P(1) : o, (0 | B) != (0 | (a = a + 1 | 0)););
						if (i >>> 0 <= 1) y = A >>> 1 | 0;
						else for (w = E >>> 0 <= 1 ? 1 : E, Q = l[t + 4 >> 2] << 1, m = l[t + 8 >> 2] << 1, p = 2147483644 & (y = A >>> 1 | 0), N = 3 & y, B = y - 1 >>> 0 < 3;;) {
							if (l[(a = (v = Z << 2) + I | 0) >> 2] = 0, !(((n = Z - m | 0) ^ (u = n >> 31)) - u >>> 0 >= 3 && ((n = Z - Q | 0) ^ (u = n >> 31)) - u >>> 0 > 2)) {
								if (o = P(0), !(A >>> 0 < 2)) {
									if (G = r + v | 0, C = 0, g = 0, v = 0, !B) for (; s = P(d[(n = 12 | (u = g << 2)) + e >> 2] * d[n + G >> 2]), k = P(d[(n = 8 | u) + e >> 2] * d[n + G >> 2]), o = P(s + P(k + P(P(d[(n = 4 | u) + e >> 2] * d[n + G >> 2]) + P(P(d[e + u >> 2] * d[u + G >> 2]) + o)))), g = g + 4 | 0, (0 | p) != (0 | (v = v + 4 | 0)););
									if (N) for (; o = P(P(d[(n = g << 2) + e >> 2] * d[n + G >> 2]) + o), g = g + 1 | 0, (0 | N) != (0 | (C = C + 1 | 0)););
								}
								d[a >> 2] = o < P(-1) ? P(-1) : o;
							}
							if ((0 | w) == (0 | (Z = Z + 1 | 0))) break;
						}
						if (g = 0, l[t + 8 >> 2] = 0, o = P(1), !(A >>> 0 < 2)) {
							if (y - 1 >>> 0 >= 3) for (e = 2147483644 & y, a = 0; k = d[(12 | (A = g << 2)) + r >> 2], s = P(k * k), k = d[(8 | A) + r >> 2], c = P(k * k), k = d[(4 | A) + r >> 2], h = P(k * k), k = d[r + A >> 2], o = P(s + P(c + P(h + P(P(k * k) + o)))), g = g + 4 | 0, (0 | e) != (0 | (a = a + 4 | 0)););
							if (A = 3 & y) for (e = 0; k = d[(g << 2) + r >> 2], o = P(P(k * k) + o), g = g + 1 | 0, (0 | A) != (0 | (e = e + 1 | 0)););
						}
						if (n = 0, i >>> 0 < 2) g = 0;
						else {
							for (D = P(-1), k = P(0), g = 0, h = P(0), s = P(-1); (c = d[(e = g << 2) + I >> 2]) > P(0) && (c = P(c * P(9999999960041972e-28)), c = P(c * c), P(h * c) > P(s * o) && (a = t + 4 | 0, P(k * c) > P(D * o) ? (a = t + 8 | 0, s = D, D = c, h = k, k = o) : (s = c, h = o), l[a >> 2] = g)), c = o, o = d[(g + y << 2) + r >> 2], z = P(o * o), o = d[e + r >> 2], o = (o = P(c + P(z - P(o * o)))) < P(1) ? P(1) : o, (0 | E) != (0 | (g = g + 1 | 0)););
							(0 | (g = l[t + 8 >> 2])) <= 0 | (E - 1 | 0) <= (0 | g) || (n = -1, s = d[4 + (e = (g << 2) + I | 0) >> 2], h = d[e - 4 >> 2], k = d[e >> 2], P(s - h) > P(P(k - h) * P(.699999988079071)) || (n = P(h - s) > P(P(k - s) * P(.699999988079071))));
						}
						l[f >> 2] = (g << 1) + n, O = t + 16 | 0;
					}
					function he(e, r, A, i, f, t) {
						var n = P(0), a = P(0), o = P(0), s = P(0), c = 0, u = 0, b = P(0), k = P(0), g = 0, v = 0, w = 0, p = P(0), B = 0, C = 0, m = 0, Q = 0, D = 0, y = 0, I = 0, E = 0, z = 0, Z = 0, G = 0, N = 0, W = 0, M = 0, T = 0;
						if (!(!t | f << 1 >= (0 | r))) {
							if (o = P(P(0 | r) / P(h(l[39196 + (t << 2) >> 2], f) + r | 0)), o = P(P(o * o) * P(.5)), W = se(+P(o * P(1.5707963705062866))), M = se(+P(P(P(1) - o) * P(1.5707963705062866))), t = 0, i << 3 <= (0 | r)) for (w = i >> 2, f = 1; t = f, g = h(i, f), (w + h(g, f = f + 1 | 0) | 0) < (0 | r););
							if (!((0 | i) <= 0)) for (Q = (v = (r >>> 0) / (i >>> 0) | 0) - 4 | 0, B = 1 & v, w = v - 3 | 0, D = v - 2 | 0, y = -2 & (r = v - 1 | 0), I = 1 & r, E = -2 & (C = v - t | 0), z = 1 & C, Z = (-1 ^ t) + v | 0, G = (g = ~(t << 1) + v | 0) - 1 | 0, o = P(W), b = P(-o), s = P(M), k = P(-s), T = (0 | A) >= 0;;) {
								c = h(v, m);
								e: if (T) {
									if (A = (c << 2) + e | 0, !((0 | v) < 2)) {
										if (a = d[A >> 2], r = 0, f = A, D) for (; n = d[f + 4 >> 2], d[f >> 2] = P(o * a) + P(n * s), p = d[f + 8 >> 2], n = P(P(o * n) + P(a * k)), a = P(P(o * p) + P(n * k)), d[f + 8 >> 2] = a, d[f + 4 >> 2] = P(o * n) + P(p * s), f = f + 8 | 0, (0 | y) != (0 | (r = r + 2 | 0)););
										I && (n = d[f + 4 >> 2], d[f >> 2] = P(o * a) + P(n * s), d[f + 4 >> 2] = P(o * n) + P(a * k));
									}
									if (!((0 | w) < 0) && (f = A + (w << 2) | 0, B ? (a = d[f + 4 >> 2], n = d[f >> 2], d[f + 4 >> 2] = P(o * a) + P(n * k), d[f >> 2] = P(o * n) + P(a * s), f = f - 4 | 0, r = Q) : r = w, w)) for (; a = d[f + 4 >> 2], n = d[f >> 2], d[f + 4 >> 2] = P(o * a) + P(n * k), a = P(P(o * n) + P(a * s)), n = d[(c = f - 4 | 0) >> 2], d[f >> 2] = P(o * a) + P(n * k), d[c >> 2] = P(o * n) + P(a * s), f = f - 8 | 0, c = 1 != (0 | r), r = r - 2 | 0, c;);
									if (t) {
										if (!((0 | C) <= 0)) {
											if (r = 0, f = A, Z) for (; a = d[(u = (c = t << 2) + f | 0) >> 2], n = d[f >> 2], d[u >> 2] = P(s * a) + P(n * b), d[f >> 2] = P(s * n) + P(a * o), a = d[(c = c + (f + 4 | 0) | 0) >> 2], n = d[f + 4 >> 2], d[c >> 2] = P(s * a) + P(n * b), d[f + 4 >> 2] = P(s * n) + P(a * o), f = f + 8 | 0, (0 | E) != (0 | (r = r + 2 | 0)););
											z && (a = d[(r = (t << 2) + f | 0) >> 2], n = d[f >> 2], d[r >> 2] = P(s * a) + P(n * b), d[f >> 2] = P(s * n) + P(a * o));
										}
										if (!((0 | g) < 0) && (f = A + (g << 2) | 0, B ? (a = d[(r = (t << 2) + f | 0) >> 2], n = d[f >> 2], d[r >> 2] = P(s * a) + P(n * b), d[f >> 2] = P(s * n) + P(a * o), f = f - 4 | 0, r = G) : r = g, g)) for (; a = d[(c = (A = t << 2) + f | 0) >> 2], n = d[f >> 2], d[c >> 2] = P(s * a) + P(n * b), d[f >> 2] = P(s * n) + P(a * o), a = d[(c = (u = A) + (A = f - 4 | 0) | 0) >> 2], n = d[A >> 2], d[c >> 2] = P(s * a) + P(n * b), d[A >> 2] = P(s * n) + P(a * o), f = f - 8 | 0, A = 1 != (0 | r), r = r - 2 | 0, A;);
									}
								} else {
									if (t) {
										if (A = (c << 2) + e | 0, !((0 | C) <= 0)) {
											if (r = 0, f = A, Z) for (; a = d[(N = (u = t << 2) + f | 0) >> 2], n = d[f >> 2], d[N >> 2] = P(s * a) + P(n * o), d[f >> 2] = P(s * n) + P(a * b), a = d[(u = u + (f + 4 | 0) | 0) >> 2], n = d[f + 4 >> 2], d[u >> 2] = P(s * a) + P(n * o), d[f + 4 >> 2] = P(s * n) + P(a * b), f = f + 8 | 0, (0 | E) != (0 | (r = r + 2 | 0)););
											z && (a = d[(r = (t << 2) + f | 0) >> 2], n = d[f >> 2], d[r >> 2] = P(s * a) + P(n * o), d[f >> 2] = P(s * n) + P(a * b));
										}
										if (!((0 | g) < 0) && (f = A + (g << 2) | 0, B ? (a = d[(r = (t << 2) + f | 0) >> 2], n = d[f >> 2], d[r >> 2] = P(s * a) + P(n * o), d[f >> 2] = P(s * n) + P(a * b), f = f - 4 | 0, r = G) : r = g, g)) for (; a = d[(u = (A = t << 2) + f | 0) >> 2], n = d[f >> 2], d[u >> 2] = P(s * a) + P(n * o), d[f >> 2] = P(s * n) + P(a * b), a = d[(u = (u = A) + (A = f - 4 | 0) | 0) >> 2], n = d[A >> 2], d[u >> 2] = P(s * a) + P(n * o), d[A >> 2] = P(s * n) + P(a * b), f = f - 8 | 0, A = 1 != (0 | r), r = r - 2 | 0, A;);
									}
									if (A = (c << 2) + e | 0, !((0 | v) < 2)) {
										if (a = d[A >> 2], r = 0, f = A, D) for (; n = d[f + 4 >> 2], d[f >> 2] = P(o * a) + P(n * k), p = d[f + 8 >> 2], n = P(P(o * n) + P(a * s)), a = P(P(o * p) + P(n * s)), d[f + 8 >> 2] = a, d[f + 4 >> 2] = P(o * n) + P(p * k), f = f + 8 | 0, (0 | y) != (0 | (r = r + 2 | 0)););
										I && (n = d[f + 4 >> 2], d[f >> 2] = P(o * a) + P(n * k), d[f + 4 >> 2] = P(o * n) + P(a * s));
									}
									if ((0 | w) < 0) break e;
									if (f = A + (w << 2) | 0, B ? (a = d[f + 4 >> 2], n = d[f >> 2], d[f + 4 >> 2] = P(o * a) + P(n * s), d[f >> 2] = P(o * n) + P(a * k), f = f - 4 | 0, r = Q) : r = w, !w) break e;
									for (; a = d[f + 4 >> 2], n = d[f >> 2], d[f + 4 >> 2] = P(o * a) + P(n * s), a = P(P(o * n) + P(a * k)), n = d[(A = f - 4 | 0) >> 2], d[f >> 2] = P(o * a) + P(n * s), d[A >> 2] = P(o * n) + P(a * k), f = f - 8 | 0, A = 1 == (0 | r), r = r - 2 | 0, !A;);
								}
								if ((0 | (m = m + 1 | 0)) == (0 | i)) break;
							}
						}
					}
					function Pe(e, r, A, i, f, t, n, o) {
						var s, c, u, b, k, g, v = 0, w = 0, p = 0, B = 0, C = 0, m = 0, Q = 0, D = P(0), y = 0, I = 0, E = 0, z = P(0), Z = 0, G = 0, N = 0, W = 0, M = 0, T = 0, F = 0, H = P(0), j = P(0), L = 0, R = 0, V = 0, X = P(0), Y = 0, x = 0, U = 0;
						for (L = l[e + 44 >> 2], c = l[e + 4 >> 2], r ? n = l[e + 36 >> 2] : (L <<= n, r = 1, n = l[e + 36 >> 2] - n | 0), u = n, k = (0 | t) <= 1 ? 1 : t, b = e - -64 | 0, g = c + (s = h(r, L)) | 0;;) {
							if ((0 | r) > 0) for (Y = h(s, R), x = (h(R, g) << 2) + A | 0, n = 0;;) {
								if (y = (h(n, L) << 2) + x | 0, V = (n + Y << 2) + i | 0, M = l[e + 60 >> 2], T = 0, U = w = O, C = b + (u << 2) | 0, Z = l[b + 24 >> 2], m = l[b >> 2], !((0 | u) <= 0)) {
									if (u >>> 0 >= 8) for (p = -8 & u, v = 0; Z = (N = (((((((m << 1 & -4) + Z | 0) + (-4 & m) | 0) + (m >> 3 << 2) | 0) + (m >> 4 << 2) | 0) + (m >> 5 << 2) | 0) + (m >> 6 << 2) | 0) + (m >> 7 << 2) | 0) + ((m >>= 8) << 2) | 0, (0 | p) != (0 | (v = v + 8 | 0)););
									if (p = 7 & u) for (v = 0; Z = ((m >>= 1) << 2) + Z | 0, (0 | p) != (0 | (v = v + 1 | 0)););
								}
								if (N = l[C + 8 >> 2], Q = ((B = y + ((v = c >> 1) << 2) | 0) + (p = (W = m >> 1) << 2) | 0) - 4 | 0, O = p = w - (p + 15 & -16) | 0, F = c + 3 >> 2, O = G = p - (15 + ((I = m >> 2) << 3) & -16) | 0, (0 | c) <= 0) w = 0, v = p;
								else for (w = (0 | F) <= 1 ? 1 : F, y = (E = (v << 2) + M | 0) - 4 | 0, C = 0 - W << 2, v = p; z = d[y >> 2], D = d[E >> 2], d[v >> 2] = P(z * d[(W << 2) + B >> 2]) + P(D * d[Q >> 2]), d[v + 4 >> 2] = P(D * d[B >> 2]) - P(z * d[Q + C >> 2]), y = y - 8 | 0, E = E + 8 | 0, Q = Q - 8 | 0, B = B + 8 | 0, v = v + 8 | 0, (0 | (T = T + 1 | 0)) != (0 | w););
								if (X = d[N + 4 >> 2], (0 | (C = I - F | 0)) > (0 | w)) {
									if (T = ((-1 ^ w) + I | 0) - F | 0, y = I - (w + F | 0) & 3) for (E = 0; d[v >> 2] = d[Q >> 2], d[v + 4 >> 2] = d[B >> 2], w = w + 1 | 0, Q = Q - 8 | 0, B = B + 8 | 0, v = v + 8 | 0, (0 | y) != (0 | (E = E + 1 | 0)););
									if (T >>> 0 > 2) for (; d[v >> 2] = d[Q >> 2], d[v + 4 >> 2] = d[B >> 2], d[v + 8 >> 2] = d[Q - 8 >> 2], d[v + 12 >> 2] = d[B + 8 >> 2], d[v + 16 >> 2] = d[Q - 16 >> 2], d[v + 20 >> 2] = d[B + 16 >> 2], d[v + 24 >> 2] = d[Q - 24 >> 2], d[v + 28 >> 2] = d[B + 24 >> 2], Q = Q - 32 | 0, B = B + 32 | 0, v = v + 32 | 0, (0 | C) > (0 | (w = w + 4 | 0)););
									w = C;
								}
								if ((0 | w) < (0 | I)) for (E = ((c << 2) + M | 0) - 4 | 0, C = 0 - W << 2; z = d[E >> 2], D = d[M >> 2], d[v >> 2] = P(z * d[Q >> 2]) - P(D * d[B + C >> 2]), d[v + 4 >> 2] = P(z * d[B >> 2]) + P(D * d[(W << 2) + Q >> 2]), E = E - 8 | 0, M = M + 8 | 0, Q = Q - 8 | 0, B = B + 8 | 0, v = v + 8 | 0, (0 | I) != (0 | (w = w + 1 | 0)););
								if ((0 | m) <= 3) le(N, G);
								else {
									for (w = (0 | I) <= 1 ? 1 : I, v = 0; C = (a[l[N + 44 >> 2] + (v << 1) >> 1] << 3) + G | 0, H = d[p + 4 >> 2], j = d[(v << 2) + Z >> 2], z = d[(v + I << 2) + Z >> 2], D = d[p >> 2], d[C + 4 >> 2] = X * P(P(H * j) + P(z * D)), d[C >> 2] = X * P(P(D * j) - P(z * H)), p = p + 8 | 0, (0 | w) != (0 | (v = v + 1 | 0)););
									if (le(N, G), (0 | m) >= 4) for (w = (0 | I) <= 1 ? 1 : I, v = 0, B = (h(W - 1 | 0, r) << 2) + V | 0, p = 0 - (C = r << 1) << 2; H = d[G + 4 >> 2], j = d[(v + I << 2) + Z >> 2], z = d[(v << 2) + Z >> 2], D = d[G >> 2], d[V >> 2] = P(H * j) - P(z * D), d[B >> 2] = P(D * j) + P(H * z), G = G + 8 | 0, B = B + p | 0, V = (C << 2) + V | 0, (0 | w) != (0 | (v = v + 1 | 0)););
								}
								if (O = U, (0 | (n = n + 1 | 0)) == (0 | r)) break;
							}
							if ((0 | k) == (0 | (R = R + 1 | 0))) break;
						}
						if (!(1 != (0 | f) | 2 != (0 | t) | (0 | s) <= 0)) {
							if (n = 0, 1 != (0 | s)) for (t = -2 & s, r = 0; d[(e = (n << 2) + i | 0) >> 2] = P(d[e >> 2] * P(.5)) + P(d[(n + s << 2) + i >> 2] * P(.5)), d[(e = ((A = 1 | n) << 2) + i | 0) >> 2] = P(d[e >> 2] * P(.5)) + P(d[(A + s << 2) + i >> 2] * P(.5)), n = n + 2 | 0, (0 | t) != (0 | (r = r + 2 | 0)););
							1 & s && (d[(e = (n << 2) + i | 0) >> 2] = P(d[e >> 2] * P(.5)) + P(d[(n + s << 2) + i >> 2] * P(.5)));
						}
						if (1 != (0 | o)) for (C = (0 | f) <= 1 ? 1 : f, v = -4 & (y = (0 | s) / (0 | o) | 0), w = 3 & y, A = s - y << 2, D = P(0 | o), r = y >>> 0 < 4, p = 0;;) {
							if (o = h(p, s), !((0 | y) <= 0)) {
								if (f = 0, n = 0, t = 0, !r) for (; d[(e = (n + o << 2) + i | 0) >> 2] = d[e >> 2] * D, d[(e = (o + (1 | n) << 2) + i | 0) >> 2] = d[e >> 2] * D, d[(e = (o + (2 | n) << 2) + i | 0) >> 2] = d[e >> 2] * D, d[(e = (o + (3 | n) << 2) + i | 0) >> 2] = d[e >> 2] * D, n = n + 4 | 0, (0 | v) != (0 | (t = t + 4 | 0)););
								if (w) for (; d[(e = (n + o << 2) + i | 0) >> 2] = d[e >> 2] * D, n = n + 1 | 0, (0 | w) != (0 | (f = f + 1 | 0)););
							}
							if (hr((o + y << 2) + i | 0, 0, A), (0 | C) == (0 | (p = p + 1 | 0))) break;
						}
					}
					function pe(e, r, A, i, f, t, n, a, o, s, c) {
						var u, b, k, g = P(0), v = P(0), w = 0, h = 0, p = P(0), B = 0, C = P(0), m = P(0), D = 0, y = 0, I = 0, E = 0;
						O = u = O - 32 | 0, l[u + 24 >> 2] = c, l[u + 28 >> 2] = f, b = l[e + 28 >> 2], k = l[e >> 2];
						e: if (1 != (0 | i)) {
							ne(e, u, r, A, i, u + 28 | 0, t, t, a, 1, u + 24 | 0), g = P(P(l[u + 8 >> 2]) * P(30517578125e-15)), C = P(P(l[u + 4 >> 2]) * P(30517578125e-15)), h = l[u + 20 >> 2], B = l[u + 16 >> 2], I = l[u >> 2];
							r: if (2 != (0 | i)) w = l[u + 28 >> 2], f = l[u + 12 >> 2], c = l[e + 32 >> 2] - h | 0, l[e + 32 >> 2] = c, D = l[u + 24 >> 2], f = (0 | (f = (h = w) - (w = (0 | (f = (0 | (f = (w - f | 0) / 2 | 0)) > (0 | w) ? w : f)) > 0 ? f : 0) | 0)) <= (0 | w) ? (o = ke(e, r, i, w, t, n, a, o, P(1), s, D)) | ke(e, A, i, (n = f) + ((0 | (f = w + (l[e + 32 >> 2] - c | 0) | 0)) > 24 && B ? f - 24 | 0 : 0) | 0, t, 0, a, 0, g, 0, D >> t) : (h = ke(e, A, i, f, t, 0, a, 0, g, 0, D >> t)) | ke(e, r, i, w + ((0 | (f = f + (l[e + 32 >> 2] - c | 0) | 0)) > 24 && 16384 != (0 | B) ? f - 24 | 0 : 0) | 0, t, n, a, o, P(1), s, D);
							else {
								if (E = l[u + 28 >> 2], w = (D = -16385 & B) ? -8 : 0, l[e + 32 >> 2] = l[e + 32 >> 2] + (w - h | 0), h = (f = (0 | B) > 8192) ? r : A, B = f ? A : r, f = w + E | 0, D && (k ? qr(b, y = P(P(d[B >> 2] * d[h + 4 >> 2]) - P(d[h >> 2] * d[B + 4 >> 2])) < P(0), 1) : y = aA(b, 1)), f = ke(e, B, 2, f, t, n, a, o, P(1), s, c), t = y << 1, d[h >> 2] = d[B + 4 >> 2] * P(t - 1 | 0), d[h + 4 >> 2] = d[B >> 2] * P(1 - t | 0), !l[e + 4 >> 2]) break r;
								d[r >> 2] = C * d[r >> 2], d[r + 4 >> 2] = C * d[r + 4 >> 2], v = P(g * d[A >> 2]), d[A >> 2] = v, d[A + 4 >> 2] = g * d[A + 4 >> 2], g = d[r >> 2], d[r >> 2] = g - v, d[A >> 2] = g + d[A >> 2], g = d[r + 4 >> 2], d[r + 4 >> 2] = g - d[A + 4 >> 2], d[A + 4 >> 2] = g + d[A + 4 >> 2];
							}
							if (l[e + 4 >> 2]) {
								if (2 != (0 | i)) {
									if (!((0 | i) <= 0)) {
										if (a = 1 & i, 1 != (0 | i)) for (n = -2 & i, e = 0, o = 0; v = d[(t = 4 | (s = e << 2)) + A >> 2], g = d[A + s >> 2], p = P(P(v * d[r + t >> 2]) + P(P(g * d[r + s >> 2]) + p)), m = P(P(v * v) + P(P(g * g) + m)), e = e + 2 | 0, (0 | n) != (0 | (o = o + 2 | 0)););
										else e = 0;
										a && (g = d[(e <<= 2) + A >> 2], p = P(P(g * d[e + r >> 2]) + p), m = P(P(g * g) + m));
									}
									if (g = P(C * p), p = P(g + g), g = P(P(C * C) + m), (v = P(p + g)) < P(.0006000000284984708) || (g = P(g - p)) < P(.0006000000284984708)) Ke(A, r, i << 2);
									else {
										if ((0 | i) <= 0) break e;
										if (m = P(P(1) / P(Q(v))), p = P(P(1) / P(Q(g))), e = 0, 1 != (0 | i)) for (a = -2 & i, o = 0; v = P(C * d[(t = (n = e << 2) + r | 0) >> 2]), s = t, g = d[(t = A + n | 0) >> 2], d[s >> 2] = p * P(v - g), d[t >> 2] = m * P(v + g), v = P(C * d[(t = (n |= 4) + r | 0) >> 2]), s = t, g = d[(t = A + n | 0) >> 2], d[s >> 2] = p * P(v - g), d[t >> 2] = m * P(v + g), e = e + 2 | 0, (0 | a) != (0 | (o = o + 2 | 0)););
										1 & i && (v = P(C * d[(e = (t = r) + (r = e << 2) | 0) >> 2]), t = e, g = d[(e = r + A | 0) >> 2], d[t >> 2] = p * P(v - g), d[e >> 2] = m * P(v + g));
									}
								}
								if (!(!I | (0 | i) <= 0)) {
									if (a = 3 & i, t = 0, r = 0, i >>> 0 >= 4) for (n = -4 & i, i = 0; d[(e = (o = r << 2) + A | 0) >> 2] = -d[e >> 2], d[(e = (4 | o) + A | 0) >> 2] = -d[e >> 2], d[(e = (8 | o) + A | 0) >> 2] = -d[e >> 2], d[(e = (12 | o) + A | 0) >> 2] = -d[e >> 2], r = r + 4 | 0, (0 | n) != (0 | (i = i + 4 | 0)););
									if (a) for (; d[(e = (r << 2) + A | 0) >> 2] = -d[e >> 2], r = r + 1 | 0, (0 | a) != (0 | (t = t + 1 | 0)););
								}
							}
						} else {
							if (t = 0, (0 | (i = l[e + 32 >> 2])) >= 8 && (k ? qr(b, t = d[r >> 2] < P(0), 1) : t = aA(b, 1), i = l[e + 32 >> 2] - 8 | 0, l[e + 32 >> 2] = i), (f = l[e + 4 >> 2]) && (d[r >> 2] = P(t ? -1 : 1)), A && (t = 0, (0 | i) >= 8 && (k ? qr(b, t = d[A >> 2] < P(0), 1) : t = aA(b, 1), l[e + 32 >> 2] = l[e + 32 >> 2] - 8, f = l[e + 4 >> 2]), f && (d[A >> 2] = P(t ? -1 : 1))), f = 1, !o) break e;
							d[o >> 2] = d[r >> 2];
						}
						return O = u + 32 | 0, f;
					}
					function Be(e, r, A, i, f) {
						var t, o = 0, s = 0, c = 0, u = 0, v = 0, d = 0, w = 0, P = 0, p = 0, B = 0, C = 0, m = 0;
						O = t = O - 160 | 0, p = 8, s = Fr(e, h(A >> 1, 9) + 17616 | 0, 8);
						e: {
							r: {
								if ((-16 & f) < (0 | f)) {
									if (120 == (0 | f)) break r;
									mr(9621, 3478, 59), b();
								}
								if ((0 | f) < 16) break e;
								p = f >> 4;
							}
							for (s = h(s, 18) + 17248 | 0;;) {
								if (l[(v = (u = o << 2) + t | 0) >> 2] = 0, d = 0, 17 == (0 | (c = Fr(e, s, 8)))) {
									for (; 17 == (0 | (c = Fr(e, (10 == (0 | (d = d + 1 | 0))) + 17410 | 0, 8))););
									l[v >> 2] = d;
								}
								if (l[u + (t + 80 | 0) >> 2] = c, (0 | p) == (0 | (o = o + 1 | 0))) break;
							}
							for (d = 0; o = (d << 16 >> 11) + r | 0, (0 | (s = l[(t + 80 | 0) + (d << 2) >> 2])) > 0 ? (u = 0, v = 0, B = 0, w = 0, (0 | s) <= 0 || (w = (c = s) - (s = Fr(e, k[s + 18320 | 0] + 18160 | 0, 8)) | 0, s << 16 <= 0 || (u = (c = 65535 & s) - (s = Fr(e, k[c + 18320 | 0] + 18e3 | 0, 8)) | 0, !(s << 16 > 0))) ? (a[o >> 1] = 0, a[o + 2 >> 1] = 0, s = 0) : (P = s - (c = Fr(e, k[18320 + (65535 & s) | 0] + 17840 | 0, 8)) | 0, s = o, c = c << 16 > 0 ? c - (B = Fr(e, k[18320 + (65535 & c) | 0] + 17680 | 0, 8)) | 0 : 0, a[s + 2 >> 1] = c, a[o >> 1] = B, s = 0, P << 16 <= 0 || (s = P - (v = Fr(e, k[18320 + (65535 & P) | 0] + 17680 | 0, 8)) | 0)), a[o + 6 >> 1] = s, a[o + 4 >> 1] = v, c = 0, u << 16 <= 0 ? (a[o + 8 >> 1] = 0, a[o + 10 >> 1] = 0, s = 0) : (P = u - (v = Fr(e, k[18320 + (65535 & u) | 0] + 17840 | 0, 8)) | 0, u = 0, s = o, v = v << 16 > 0 ? v - (u = Fr(e, k[18320 + (65535 & v) | 0] + 17680 | 0, 8)) | 0 : 0, a[s + 10 >> 1] = v, a[o + 8 >> 1] = u, s = 0, P << 16 <= 0 || (s = P - (c = Fr(e, k[18320 + (65535 & P) | 0] + 17680 | 0, 8)) | 0)), a[o + 14 >> 1] = s, a[o + 12 >> 1] = c, c = 0, u = 0, w << 16 > 0 && (u = (u = 65535 & w) - (s = Fr(e, k[u + 18320 | 0] + 18e3 | 0, 8)) | 0, v = 0, s << 16 > 0) ? (w = s - (c = Fr(e, k[18320 + (65535 & s) | 0] + 17840 | 0, 8)) | 0, s = o, c = c << 16 > 0 ? c - (v = Fr(e, k[18320 + (65535 & c) | 0] + 17680 | 0, 8)) | 0 : 0, a[s + 18 >> 1] = c, a[o + 16 >> 1] = v, w << 16 <= 0 ? (c = 0, s = 0) : s = w - (c = Fr(e, k[18320 + (65535 & w) | 0] + 17680 | 0, 8)) | 0) : (a[o + 16 >> 1] = 0, a[o + 18 >> 1] = 0, s = 0), a[o + 22 >> 1] = s, a[o + 20 >> 1] = c, c = 0, u << 16 <= 0 ? (a[o + 24 >> 1] = 0, a[o + 26 >> 1] = 0, s = 0) : (w = u - (v = Fr(e, k[18320 + (65535 & u) | 0] + 17840 | 0, 8)) | 0, u = 0, s = o, v = v << 16 > 0 ? v - (u = Fr(e, k[18320 + (65535 & v) | 0] + 17680 | 0, 8)) | 0 : 0, a[s + 26 >> 1] = v, a[o + 24 >> 1] = u, s = 0, w << 16 <= 0 || (s = w - (c = Fr(e, k[18320 + (65535 & w) | 0] + 17680 | 0, 8)) | 0)), a[o + 30 >> 1] = s, a[o + 28 >> 1] = c) : (a[o >> 1] = 0, a[o + 2 >> 1] = 0, a[o + 4 >> 1] = 0, a[o + 6 >> 1] = 0, a[o + 24 >> 1] = 0, a[o + 26 >> 1] = 0, a[o + 28 >> 1] = 0, a[o + 30 >> 1] = 0, a[o + 16 >> 1] = 0, a[o + 18 >> 1] = 0, a[o + 20 >> 1] = 0, a[o + 22 >> 1] = 0, a[o + 8 >> 1] = 0, a[o + 10 >> 1] = 0, a[o + 12 >> 1] = 0, a[o + 14 >> 1] = 0), (0 | p) != (0 | (d = d + 1 | 0)););
							for (o = 0;;) {
								if ((0 | (s = l[(v = o << 2) + t >> 2])) > 0) {
									for (w = (o << 16 >> 11) + r | 0, u = 0;;) {
										for (d = g[(P = w + (u << 1) | 0) >> 1], c = 0; d = Fr(e, 16432, 8) + (d << 1) | 0, (0 | s) != (0 | (c = c + 1 | 0)););
										if (a[P >> 1] = d, 16 == (0 | (u = u + 1 | 0))) break;
									}
									l[(c = v + (t + 80 | 0) | 0) >> 2] = l[c >> 2] | s << 5;
								}
								if ((0 | p) == (0 | (o = o + 1 | 0))) break;
							}
						}
						if (s = t + 80 | 0, c = 0, O = o = O - 16 | 0, n[o + 15 | 0] = 0, (0 | f) >= 8) for (u = h((i << 16) + (A << 17) >> 16, 7) + 18352 | 0, f = f + 8 >>> 4 | 0;;) {
							if ((0 | (A = l[s + (c << 2) >> 2])) > 0) for (A &= 31, n[o + 14 | 0] = k[u + (A >>> 0 >= 6 ? 6 : A) | 0], A = 0; a[(i = (A << 1) + r | 0) >> 1] > 0 && (C = i, m = h((Fr(e, o + 14 | 0, 8) << 1) - 1 | 0, g[i >> 1]), a[C >> 1] = m), 16 != (0 | (A = A + 1 | 0)););
							if (r = r + 32 | 0, (0 | f) == (0 | (c = c + 1 | 0))) break;
						}
						O = o + 16 | 0, O = t + 160 | 0;
					}
					function Ce(e) {
						var r = 0, A = 0, i = 0, f = 0, t = 0, n = 0, a = 0, o = 0, s = 0;
						e: if (e |= 0) {
							t = (i = e - 8 | 0) + (e = -8 & (r = l[e - 4 >> 2])) | 0;
							r: if (!(1 & r)) {
								if (!(3 & r)) break e;
								if ((i = i - (r = l[i >> 2]) | 0) >>> 0 < v[14989]) break e;
								if (e = e + r | 0, l[14990] == (0 | i)) {
									if (!(3 & ~(r = l[t + 4 >> 2]))) return l[14987] = e, l[t + 4 >> 2] = -2 & r, l[i + 4 >> 2] = 1 | e, void (l[e + i >> 2] = e);
								} else {
									if (r >>> 0 <= 255) {
										if (r = r >>> 3 | 0, (0 | (f = l[i + 12 >> 2])) == (0 | (A = l[i + 8 >> 2]))) {
											o = 59940, s = l[14985] & jA(r), l[o >> 2] = s;
											break r;
										}
										l[A + 12 >> 2] = f, l[f + 8 >> 2] = A;
										break r;
									}
									if (a = l[i + 24 >> 2], (0 | i) == (0 | (r = l[i + 12 >> 2]))) if ((A = l[(f = i + 20 | 0) >> 2]) || (A = l[(f = i + 16 | 0) >> 2])) {
										for (; n = f, (A = l[(f = (r = A) + 20 | 0) >> 2]) || (f = r + 16 | 0, A = l[r + 16 >> 2]););
										l[n >> 2] = 0;
									} else r = 0;
									else A = l[i + 8 >> 2], l[A + 12 >> 2] = r, l[r + 8 >> 2] = A;
									if (!a) break r;
									f = l[i + 28 >> 2];
									A: {
										if (l[(A = 60244 + (f << 2) | 0) >> 2] == (0 | i)) {
											if (l[A >> 2] = r, r) break A;
											o = 59944, s = l[14986] & jA(f), l[o >> 2] = s;
											break r;
										}
										if (l[a + (l[a + 16 >> 2] == (0 | i) ? 16 : 20) >> 2] = r, !r) break r;
									}
									if (l[r + 24 >> 2] = a, (A = l[i + 16 >> 2]) && (l[r + 16 >> 2] = A, l[A + 24 >> 2] = r), !(A = l[i + 20 >> 2])) break r;
									l[r + 20 >> 2] = A, l[A + 24 >> 2] = r;
								}
							}
							if (!(i >>> 0 >= t >>> 0) && 1 & (r = l[t + 4 >> 2])) {
								r: {
									if (!(2 & r)) {
										if (l[14991] == (0 | t)) {
											if (l[14991] = i, e = l[14988] + e | 0, l[14988] = e, l[i + 4 >> 2] = 1 | e, l[14990] != (0 | i)) break e;
											l[14987] = 0, l[14990] = 0;
											return;
										}
										if (l[14990] == (0 | t)) return l[14990] = i, e = l[14987] + e | 0, l[14987] = e, l[i + 4 >> 2] = 1 | e, void (l[e + i >> 2] = e);
										e = (-8 & r) + e | 0;
										A: if (r >>> 0 <= 255) {
											if (r = r >>> 3 | 0, (0 | (f = l[t + 12 >> 2])) == (0 | (A = l[t + 8 >> 2]))) {
												o = 59940, s = l[14985] & jA(r), l[o >> 2] = s;
												break A;
											}
											l[A + 12 >> 2] = f, l[f + 8 >> 2] = A;
										} else {
											if (a = l[t + 24 >> 2], (0 | t) == (0 | (r = l[t + 12 >> 2]))) if ((A = l[(f = t + 20 | 0) >> 2]) || (A = l[(f = t + 16 | 0) >> 2])) {
												for (; n = f, (A = l[(f = (r = A) + 20 | 0) >> 2]) || (f = r + 16 | 0, A = l[r + 16 >> 2]););
												l[n >> 2] = 0;
											} else r = 0;
											else A = l[t + 8 >> 2], l[A + 12 >> 2] = r, l[r + 8 >> 2] = A;
											if (a) {
												f = l[t + 28 >> 2];
												i: {
													if (l[(A = 60244 + (f << 2) | 0) >> 2] == (0 | t)) {
														if (l[A >> 2] = r, r) break i;
														o = 59944, s = l[14986] & jA(f), l[o >> 2] = s;
														break A;
													}
													if (l[a + (l[a + 16 >> 2] == (0 | t) ? 16 : 20) >> 2] = r, !r) break A;
												}
												l[r + 24 >> 2] = a, (A = l[t + 16 >> 2]) && (l[r + 16 >> 2] = A, l[A + 24 >> 2] = r), (A = l[t + 20 >> 2]) && (l[r + 20 >> 2] = A, l[A + 24 >> 2] = r);
											}
										}
										if (l[i + 4 >> 2] = 1 | e, l[e + i >> 2] = e, l[14990] != (0 | i)) break r;
										l[14987] = e;
										return;
									}
									l[t + 4 >> 2] = -2 & r, l[i + 4 >> 2] = 1 | e, l[e + i >> 2] = e;
								}
								if (e >>> 0 <= 255) return r = 59980 + (-8 & e) | 0, (A = l[14985]) & (e = 1 << (e >>> 3)) ? e = l[r + 8 >> 2] : (l[14985] = e | A, e = r), l[r + 8 >> 2] = i, l[e + 12 >> 2] = i, l[i + 12 >> 2] = r, void (l[i + 8 >> 2] = e);
								f = 31, e >>> 0 <= 16777215 && (f = 62 + ((e >>> 38 - (r = B(e >>> 8 | 0)) & 1) - (r << 1) | 0) | 0), l[i + 28 >> 2] = f, l[i + 16 >> 2] = 0, l[i + 20 >> 2] = 0, n = 60244 + (f << 2) | 0;
								r: {
									A: {
										if ((A = l[14986]) & (r = 1 << f)) {
											for (f = e << (31 != (0 | f) ? 25 - (f >>> 1 | 0) | 0 : 0), r = l[n >> 2];;) {
												if (A = r, (-8 & l[r + 4 >> 2]) == (0 | e)) break A;
												if (r = f >>> 29 | 0, f <<= 1, !(r = l[16 + (n = A + (4 & r) | 0) >> 2])) break;
											}
											l[n + 16 >> 2] = i, l[i + 24 >> 2] = A;
										} else l[14986] = r | A, l[n >> 2] = i, l[i + 24 >> 2] = n;
										l[i + 12 >> 2] = i, l[i + 8 >> 2] = i;
										break r;
									}
									e = l[A + 8 >> 2], l[e + 12 >> 2] = i, l[A + 8 >> 2] = i, l[i + 24 >> 2] = 0, l[i + 12 >> 2] = A, l[i + 8 >> 2] = e;
								}
								e = l[14993] - 1 | 0, l[14993] = e || -1;
							}
						}
					}
					function me(e, r, A, i, f, t, a, o, s, c, u, g, w, m, Q) {
						var D, y = 0, I = 0, E = P(0), z = 0, Z = 0, G = P(0), N = P(0), W = 0, M = 0, T = P(0), F = 0, H = P(0), j = 0, L = P(0), R = P(0), V = 0, X = 0, Y = 0, x = 0, U = 0, S = P(0), J = P(0), K = 0, q = 0;
						if (O = D = O - 16 | 0, l[D + 8 >> 2] = 0, l[D + 12 >> 2] = 0, (a + 3 | 0) <= (0 | t) && wr(c, w, 3), w ? E = P(.149993896484375) : (T = d[33968 + (a = g << 2) >> 2], E = d[a + 33984 >> 2]), a = 0, (0 | r) < (0 | A)) for (Y = (0 | u) <= 1 ? 1 : u, x = h(u, 3), U = t + 32 | 0, w = l[e + 8 >> 2], S = P(-E), J = P(-T), g = r;;) {
							for (K = !!(0 | Q) & (0 | g) > 1, q = h(g - A | 0, x), F = (((0 | g) >= 20 ? 20 : g) << 1) + o | 0, u = 0;;) {
								t = h(u, w) + g << 2, H = (E = d[t + f >> 2]) < P(-9) ? P(-9) : E, G = d[i + t >> 2], N = d[(j = (D + 8 | 0) + (u << 2) | 0) >> 2], L = P(P(P(J * H) + G) - N), R = P(C(P(L + P(.5)))), (0 | (t = P(p(R)) < P(2147483648) ? ~~R : -2147483648)) >= 0 || (E = P((E < P(-28) ? P(-28) : E) - m)) > G && (E = P(E - G), t = (w = P(p(E)) < P(2147483648) ? ~~E : -2147483648) + t | 0, t &= t >> 31), l[D + 4 >> 2] = t, y = U - (l[c + 20 >> 2] + B(l[c + 28 >> 2]) | 0) | 0, w = t, (0 | r) != (0 | g) && ((0 | (I = y + q | 0)) > 29 | (0 | I) > 23 || (w = (0 | t) > 0 ? 1 : t, l[D + 4 >> 2] = w, (0 | I) > 15 || (w = (0 | w) < 0 ? -1 : w, l[D + 4 >> 2] = w))), K && (w &= w >> 31, l[D + 4 >> 2] = w);
								e: {
									if ((0 | y) >= 15) {
										w = k[0 | F] << 7, V = k[F + 1 | 0] << 6, y = 0;
										r: {
											A: {
												if (I = l[D + 4 >> 2]) {
													W = (z = h(16384 - V | 0, 32736 - w | 0)) >>> 15 | 0, y = 1;
													i: if (!((0 | (M = (Z = I >> 31) + I ^ Z)) < 2 | z >>> 0 < 32768)) for (;;) {
														if (y = y + 1 | 0, W = (z = h(X = W << 1, V)) >>> 15 | 0, w = 2 + (w + X | 0) | 0, z >>> 0 < 32768) break i;
														if (!((0 | y) < (0 | M))) break;
													}
													if (z >>> 0 <= 32767 ? (z = y + Z | 0, y = (0 | (y = M - y | 0)) < (0 | (I = ((I >>> 31 | 32768) - w >> 1) - 1 | 0)) ? y : I, l[D + 4 >> 2] = Z ^ z + y, w = 32768 != (0 | (y = 1 + ((w + Z | 0) + (y << 1) | 0) | 0))) : (y = w, w = W + 1 | 0, y = y + ((0 | I) >= 0 ? w : 0) | 0), w + y >>> 0 >= 32769) break A;
													if (!w) break r;
												}
												if (I = w + y | 0, w = (z = l[c + 28 >> 2]) >>> 15 | 0, y ? (l[c + 32 >> 2] = l[c + 32 >> 2] + (z + h(w, y - 32768 | 0) | 0), w = h(w, I - y | 0)) : w = z + h(w, I - 32768 | 0) | 0, l[c + 28 >> 2] = w, w >>> 0 <= 8388608) for (y = l[c + 32 >> 2];;) {
													if (255 == (0 | (z = y >>> 23 | 0))) l[c + 36 >> 2] = l[c + 36 >> 2] + 1;
													else {
														if (w = y >>> 31 | 0, (0 | (I = l[c + 40 >> 2])) >= 0 && (y = l[c + 24 >> 2], v[c + 4 >> 2] > y + l[c + 8 >> 2] >>> 0 ? (l[c + 24 >> 2] = y + 1, n[y + l[c >> 2] | 0] = w + I, y = 0) : y = -1, l[c + 44 >> 2] = y | l[c + 44 >> 2]), y = l[c + 36 >> 2]) for (Z = w - 1 | 0; w = -1, I = l[c + 24 >> 2], v[c + 4 >> 2] > I + l[c + 8 >> 2] >>> 0 && (l[c + 24 >> 2] = I + 1, n[I + l[c >> 2] | 0] = Z, w = 0, y = l[c + 36 >> 2]), y = y - 1 | 0, l[c + 36 >> 2] = y, l[c + 44 >> 2] = l[c + 44 >> 2] | w, y;);
														l[c + 40 >> 2] = 255 & z, w = l[c + 28 >> 2], y = l[c + 32 >> 2];
													}
													if (w <<= 8, l[c + 28 >> 2] = w, y = y << 8 & 2147483392, l[c + 32 >> 2] = y, l[c + 20 >> 2] = l[c + 20 >> 2] + 8, !(w >>> 0 < 8388609)) break;
												}
												break e;
											}
											mr(6955, 3831, 88), b();
										}
										mr(8905, 3831, 89), b();
									}
									(0 | y) >= 2 ? (w = (0 | (w = (0 | w) > 0 ? 1 : w)) < 0 ? -1 : w, l[D + 4 >> 2] = w, cr(c, w << 1 ^ w >> 31, 34e3, 2)) : 1 != (0 | y) ? l[D + 4 >> 2] = -1 : (w &= w >> 31, l[D + 4 >> 2] = w, wr(c, 0 - w | 0, 1));
								}
								if (w = l[e + 8 >> 2], y = h(w, u) + g << 2, I = l[D + 4 >> 2], E = P(0 | I), d[y + s >> 2] = L - E, d[f + y >> 2] = P(P(T * H) + N) + E, d[j >> 2] = P(S * E) + P(N + E), a = (((t = (y = t - I | 0) >> 31) ^ y) - t | 0) + a | 0, (0 | Y) == (0 | (u = u + 1 | 0))) break;
							}
							if ((0 | (g = g + 1 | 0)) == (0 | A)) break;
						}
						return O = D + 16 | 0, Q ? 0 : a;
					}
					function Qe(e, r) {
						var A, i = 0, f = 0, t = 0, n = 0, o = 0, s = 0, c = 0, u = 0, b = 0, k = 0, g = 0, v = 0, d = 0, w = 0, P = 0, p = 0, C = 0, m = 0;
						A = O - 96 | 0;
						e: {
							r: if ((0 | r) > 0) {
								if (r >>> 0 >= 4) for (u = -4 & r; b = a[(f << 1) + e >> 1], l[(f << 2) + A >> 2] = b << 12, i = a[((n = 1 | f) << 1) + e >> 1], l[(n << 2) + A >> 2] = i << 12, n = a[((s = 2 | f) << 1) + e >> 1], l[(s << 2) + A >> 2] = n << 12, s = a[((t = 3 | f) << 1) + e >> 1], l[(t << 2) + A >> 2] = s << 12, c = s + (n + (i + (c + b | 0) | 0) | 0) | 0, f = f + 4 | 0, (0 | u) != (0 | (k = k + 4 | 0)););
								if (i = 3 & r) for (; n = a[(f << 1) + e >> 1], l[(f << 2) + A >> 2] = n << 12, f = f + 1 | 0, c = n + c | 0, (0 | i) != (0 | (o = o + 1 | 0)););
								if (e = 0, (0 | c) > 4095) break e;
								if (c = 0, i = e = r - 1 | 0, f = 1073741824, (0 | r) <= 1) break r;
								k = 1073741824;
								A: {
									for (;;) {
										if (c = e, (e = l[(e << 2) + A >> 2]) - 16773023 >>> 0 < 4261421251) return 0;
										if (dA(b = 0 - (e << 7) | 0, s = b >> 31, b, s), n = dA(f = 1073741824 - U | 0, f >> 31, k, 0), e = 0, (0 | (k = -4 & (P = (1073741823 & (i = U)) << 2 | n >>> 30))) < 107374) break e;
										e = 0, d = B(((i = f) ^ (f >>= 31)) - f | 0), n = 0 - (h(f = (i = 536870911 / (0 | (u = (n = i << d - 1) >> 16)) | 0) << 16 >> 16, u) + (h(f, 65535 & n) >> 16) << 3) | 0, v = (n = ((h(n, 1 + (i >> 15) >> 1) + (i << 16) | 0) + h(f, n >> 16) | 0) + (h(f, 65528 & n) >> 16) | 0) >> 31, u = 31 - d | 0, C = r >>> 1 | 0;
										i: {
											for (;;) {
												t = o = l[(w = (e << 2) + A | 0) >> 2], g = dA(r = f = l[(p = (c + (-1 ^ e) << 2) + A | 0) >> 2], r >> 31, b, s), r = (i = U) >>> 30 | 0, t = dA(i = ((-1 ^ ((t = (0 | (i = t - (r = (1 & ((i = 1 + ((1073741823 & i) << 2 | g >>> 30) | 0) ? r : r + 1)) << 31 | i >>> 1) | 0)) >= 0) ? r : o)) & (t ? o : r)) < 0 ? i >> 31 ^ -2147483648 : i, i >> 31, n, v), r = U;
												f: {
													t: {
														n: {
															if (31 == (0 | d)) {
																if (m = 1 & dA(i, 0, n, v), g = (1 & (i = r)) << 31 | t >>> 1, i = r = i >> 1, -1 == (((t = m + g | 0) >>> 0 < g >>> 0 ? i + 1 | 0 : i) - (t >>> 0 < 2147483648) | 0)) break n;
																return 0;
															}
															if (i = r, g = t, t = 31 & u, (63 & u) >>> 0 >= 32 ? (r = i >> 31, i >>= t) : (r = i >> t, i = ((1 << t) - 1 & i) << 32 - t | g >>> t), (t = i + 1 | 0) || (r = r + 1 | 0), -1 == ((i = r >> 1) - ((r = (1 & r) << 31 | t >>> 1) >>> 0 < 2147483648) | 0)) break t;
															return 0;
														}
														l[w >> 2] = t, t = dA(o, o >> 31, b, s), r = (i = U) >>> 30 | 0, i = dA(r = ((-1 ^ ((t = (0 | (i = f - (r = (1 & ((i = 1 + ((1073741823 & i) << 2 | t >>> 30) | 0) ? r : r + 1)) << 31 | i >>> 1) | 0)) >= 0) ? r : f)) & (t ? f : r)) < 0 ? i >> 31 ^ -2147483648 : i, 0, n, v), o = dA(r, r >> 31, n, v), r = (f = U) >> 1, t = 1 & i, r = (i = (1 & f) << 31 | o >>> 1) >>> 0 > (f = t + i | 0) >>> 0 ? r + 1 | 0 : r;
														break f;
													}
													l[w >> 2] = r, t = dA(o, o >> 31, b, s), r = (i = U) >>> 30 | 0, r = dA(r = ((-1 ^ ((t = (0 | (i = f - (r = (1 & ((i = 1 + ((1073741823 & i) << 2 | t >>> 30) | 0) ? r : r + 1)) << 31 | i >>> 1) | 0)) >= 0) ? r : f)) & (t ? f : r)) < 0 ? i >> 31 ^ -2147483648 : i, r >> 31, n, v), i = U, t = r, f = 31 & u, (63 & u) >>> 0 >= 32 ? (r = i >> 31, i >>= f) : (r = i >> f, i = ((1 << f) - 1 & i) << 32 - f | t >>> f), f = i + 1 | 0, i = r, r = (i = f ? i : i + 1 | 0) >> 1, f = (1 & i) << 31 | f >>> 1;
												}
												if (-1 != (r - (f >>> 0 < 2147483648) | 0)) break i;
												if (l[p >> 2] = f, (0 | C) == (0 | (e = e + 1 | 0))) break;
											}
											if (e = c - 1 | 0, (0 | (r = c)) < 2) break A;
											continue;
										}
										break;
									}
									return 0;
								}
								c = 0, i = 0, f = -4 & P;
							} else i = r - 1 | 0, f = 1073741824;
							e = 0, l[(i << 2) + A >> 2] - 16773023 >>> 0 < 4261421251 || (dA(e = 0 - (l[A >> 2] << 7) | 0, r = e >> 31, e, r), e = dA(f, c, e = 1073741824 - ((2147483647 & U) + !!(0 | (e = 0)) | 0) | 0, r = e >> 31), e = (0 | (e = -4 & ((1073741823 & U) << 2 | e >>> 30))) >= 107374 ? e : 0);
						}
						return e;
					}
					function De(e, r, A) {
						var i, f, t, n, o, s, c = 0, u = 0, l = 0, k = 0, v = 0, d = 0, w = 0, h = 0, P = 0, p = 0, B = 0, C = 0, m = 0;
						t = A - 2 | 0, n = -2 & (i = A - 1 | 0), o = 1 & i, f = (A << 1) + r | 0, P = (i << 1) + e | 0, s = (0 | A) < 2;
						e: {
							r: {
								for (;;) {
									if (c = (k = a[e >> 1]) - (B = a[r >> 1]) | 0, s) l = 0;
									else {
										if (l = 0, u = 1, v = 0, t) for (; h = k << 16 >> 16, d = (k = a[(d = (p = u + 1 | 0) << 1) + e >> 1]) - ((C = a[(w = u << 1) + e >> 1]) + a[r + d >> 1] | 0) | 0, c = (w = (0 | (c = (h = (0 | (w = C - (h + a[r + w >> 1] | 0) | 0)) < (0 | c)) ? w : c)) > (0 | d)) ? d : c, l = w ? p : h ? u : l, u = u + 2 | 0, (0 | n) != (0 | (v = v + 2 | 0)););
										o && (c = (k = (0 | (v = a[(v = u << 1) + e >> 1] - (a[r + v >> 1] + k | 0) | 0)) < (0 | c)) ? v : c, l = k ? u : l);
									}
									if ((0 | ((u = (0 | (v = 32768 - ((k = a[f >> 1]) + a[P >> 1] | 0) | 0)) < (0 | c)) ? v : c)) >= 0) break r;
									if (l = u ? A : l) if ((0 | A) == (0 | l)) a[P >> 1] = -32768 - k;
									else {
										if ((0 | l) <= 0) c = 0;
										else {
											if (k = 0, c = 0, u = 0, l >>> 0 >= 4) for (d = -4 & l, v = 0; c = ((((p = c) + a[(c = u << 1) + r >> 1] | 0) + a[(2 | c) + r >> 1] | 0) + a[(4 | c) + r >> 1] | 0) + a[(6 | c) + r >> 1] | 0, u = u + 4 | 0, (0 | d) != (0 | (v = v + 4 | 0)););
											if (v = 3 & l) for (; c = a[(u << 1) + r >> 1] + c | 0, u = u + 1 | 0, (0 | v) != (0 | (k = k + 1 | 0)););
										}
										if (v = (d = a[(B = (w = l << 1) + r | 0) >> 1] >> 1) + c | 0, c = 32768, !((0 | A) <= (0 | l))) {
											if (h = 3 & (k = A - l | 0), (u = A) + (-1 ^ l) >>> 0 >= 3) for (l = -4 & k, k = 0; c = (p = c) - (((a[(c = (u << 1) + r | 0) >> 1] + a[c - 2 >> 1] | 0) + a[c - 4 >> 1] | 0) + a[c - 6 >> 1] | 0) | 0, u = u - 4 | 0, (0 | l) != (0 | (k = k + 4 | 0)););
											if (l = 0, h) for (; c = c - a[(u << 1) + r >> 1] | 0, u = u - 1 | 0, (0 | h) != (0 | (l = l + 1 | 0)););
										}
										l = (k = e + w | 0) - 2 | 0, h = (0 | (u = c - d | 0)) < (0 | v) ? v : u, u = (0 | u) > (0 | v) ? v : u, u = ((0 | (c = ((c = a[k >> 1] + a[l >> 1] | 0) >> 1) + (1 & c) | 0)) > (0 | h) ? h : (0 | c) > (0 | u) ? c : u) - d | 0, a[l >> 1] = u, a[k >> 1] = u + g[B >> 1];
									}
									else a[e >> 1] = B;
									if (20 == (0 | (m = m + 1 | 0))) break;
								}
								if (k = e, u = 1, (0 | A) > 0) {
									if (1 != (0 | A)) for (;;) {
										l = a[k + (u << 1) >> 1], e = u;
										A: {
											for (;;) {
												if ((0 | (v = a[k + ((c = e - 1 | 0) << 1) >> 1])) <= (0 | l)) break A;
												if (a[k + (e << 1) >> 1] = v, v = (0 | e) > 1, e = c, !v) break;
											}
											e = 0;
										}
										if (a[k + (e << 1) >> 1] = l, (0 | (u = u + 1 | 0)) == (0 | A)) break;
									}
								} else mr(10226, 3383, 144), b();
								if (c = (0 | (e = a[k >> 1])) > (0 | (u = a[r >> 1])) ? e : u, a[k >> 1] = c, u = 1, (0 | A) <= 1) break e;
								for (; c = (0 | (e = a[(v = (l = u << 1) + k | 0) >> 1])) > (0 | (c = (0 | (c = (0 | (c = a[r + l >> 1] + (c << 16 >> 16) | 0)) >= 32767 ? 32767 : c)) <= -32768 ? -32768 : c)) ? e : c, a[v >> 1] = c, (0 | (u = u + 1 | 0)) != (0 | A););
								if (c = (0 | (e = a[P >> 1])) < (0 | (u = 32768 - a[f >> 1] | 0)) ? e : u, a[P >> 1] = c, !((0 | A) < 2) && (u = A - 2 | 0, 1 & i && (u = a[(e = k + (u << 1) | 0) >> 1], c = (0 | (c = (c << 16 >> 16) - a[((A << 1) + r | 0) - 2 >> 1] | 0)) > (0 | u) ? u : c, a[e >> 1] = c, u = A - 3 | 0), t)) for (; e = (0 | (e = a[(l = (A = u << 1) + k | 0) >> 1])) < (0 | (c = (c << 16 >> 16) - a[2 + (A = r + A | 0) >> 1] | 0)) ? e : c, a[l >> 1] = e, c = a[(P = k + ((l = u - 1 | 0) << 1) | 0) >> 1], c = (0 | (e = (e << 16 >> 16) - a[A >> 1] | 0)) > (0 | c) ? c : e, a[P >> 1] = c, u = u - 2 | 0, l;);
							}
							return;
						}
						e = a[P >> 1], r = 32768 - a[f >> 1] | 0, a[P >> 1] = (0 | e) < (0 | r) ? e : r;
					}
					function ye(e, r, A) {
						var i, f, t, n, o, s = 0, c = 0, u = 0, b = 0, k = P(0), g = 0, v = 0, w = 0, h = 0, B = 0, C = 0;
						if (O = t = O + -64 | 0, !((0 | A) <= 0)) {
							if (A >>> 0 >= 4) for (B = -4 & A; c = (w = b << 2) + t | 0, k = NA(P(d[r + w >> 2] * P(65536))), u = P(p(k)) < P(2147483648) ? ~~k : -2147483648, l[c >> 2] = u, c = (u = 4 | w) + t | 0, k = NA(P(d[r + u >> 2] * P(65536))), u = P(p(k)) < P(2147483648) ? ~~k : -2147483648, l[c >> 2] = u, c = (u = 8 | w) + t | 0, k = NA(P(d[r + u >> 2] * P(65536))), u = P(p(k)) < P(2147483648) ? ~~k : -2147483648, l[c >> 2] = u, c = (u = 12 | w) + t | 0, k = NA(P(d[r + u >> 2] * P(65536))), u = P(p(k)) < P(2147483648) ? ~~k : -2147483648, l[c >> 2] = u, b = b + 4 | 0, (0 | B) != (0 | (s = s + 4 | 0)););
							if (u = 3 & A) for (; s = (c = b << 2) + t | 0, k = NA(P(d[r + c >> 2] * P(65536))), c = P(p(k)) < P(2147483648) ? ~~k : -2147483648, l[s >> 2] = c, b = b + 1 | 0, (0 | u) != (0 | (g = g + 1 | 0)););
						}
						n = e, O = i = O - 144 | 0, e = i + 16 | 0, l[i + 12 >> 2] = e, v = i + 80 | 0, l[i + 8 >> 2] = v, o = A, xe(t, v, e, f = A >> 1), (0 | (s = ir(v, w = a[5952], f))) < 0 && (a[n >> 1] = 0, v = e = i + 16 | 0, h = 1, s = ir(e, w, f));
						e: for (;;) {
							for (A = 1, r = 0, g = w;;) {
								r: {
									A: {
										if (!((0 | s) <= 0 & (0 | r) <= (0 | (e = ir(v, c = a[11904 + (A << 1) >> 1], f))) | (0 - r | 0) >= (0 | e) & (0 | s) >= 0)) {
											if ((0 | A) <= 127) for (;;) {
												if (!(!((0 | e) <= 0 & (0 | (u = ir(v, r = a[11904 + ((b = A + 1 | 0) << 1) >> 1], f))) >= 0) & ((0 | e) < 0 | (0 | u) > 0))) {
													g = c, s = e;
													break A;
												}
												if (g = (0 | A) < 127, c = r, e = u, A = b, !g) break;
											}
											if (C >>> 0 >= 16) {
												if (s = 1, e = 32768 / (o + 1 | 0) | 0, a[n >> 1] = e, (0 | o) < 2) break r;
												if (b = 3 & (r = o - 1 | 0), A = e, o - 2 >>> 0 >= 3) for (g = -4 & r, u = 0; r = e + A | 0, a[(c = (s << 1) + n | 0) >> 1] = r, r = (A = e + r | 0) + e | 0, a[c + 4 >> 1] = r, a[c + 2 >> 1] = A, A = e + r | 0, a[c + 6 >> 1] = A, s = s + 4 | 0, (0 | g) != (0 | (u = u + 4 | 0)););
												if (!b) break r;
												for (r = 0; A = e + A | 0, a[(s << 1) + n >> 1] = A, s = s + 1 | 0, (0 | b) != (0 | (r = r + 1 | 0)););
												break r;
											}
											if (rA(t, o, 65536 + (-2 << C) | 0), xe(t, v = i + 80 | 0, i + 16 | 0, f), h = 0, C = C + 1 | 0, (0 | (s = ir(v, w, f))) >= 0) continue e;
											a[n >> 1] = 0, v = e = i + 16 | 0, h = 1, s = ir(e, w, f);
											continue e;
										}
										b = A, r = c, u = e;
									}
									A = -256, (0 | (e = ir(v, c = ((e = r + g | 0) >> 1) + (1 & e) | 0, f))) < 0 | (0 | s) > 0 && (0 | s) < 0 | (0 | e) > 0 ? (A = -128, g = c, s = e, e = u) : r = c, (0 | s) <= 0 & (0 | (B = ir(v, c = ((c = r + g | 0) >> 1) + (1 & c) | 0, f))) >= 0 | (0 | B) <= 0 & (0 | s) >= 0 ? (r = c, e = B) : (A |= 64, g = c, s = B), (0 | (r = ir(v, ((r = r + g | 0) >> 1) + (1 & r) | 0, f))) < 0 | (0 | s) > 0 && (0 | s) < 0 | (0 | r) > 0 ? (A = A + 32 | 0, s = r) : e = r;
									A: if (((r = s >> 31) ^ s) - r >>> 0 <= 65535) {
										if ((0 | e) == (0 | s)) break A;
										A = (((s << 5) + ((e = s - e | 0) >> 1) | 0) / (0 | e) | 0) + A | 0;
									} else A = ((0 | s) / (s - e >> 5) | 0) + A | 0;
									if (e = (b << 8) + A | 0, a[(h << 1) + n >> 1] = (0 | e) >= 32767 ? 32767 : e, !((0 | o) <= (0 | (h = h + 1 | 0)))) {
										r = !u, s = 4096 - (h << 12 & 8192) | 0, g = a[11902 + (b << 1) >> 1], v = l[(i + 8 | 0) + ((1 & h) << 2) >> 2], A = b;
										continue;
									}
								}
								break;
							}
							break;
						}
						O = i + 144 | 0, O = t - -64 | 0;
					}
					function Ie(e, r, A, i, f, t) {
						var n, o = 0, s = 0, c = 0, u = 0, b = 0, k = 0, g = 0, v = 0, d = 0, w = 0, P = 0;
						if (O = n = O - 16 | 0, er(n + 4 | 0, n + 12 | 0, r, f), er(n, n + 8 | 0, A, f), c = l[n + 12 >> 2], s = (1 & (s = (0 | (o = l[n + 8 >> 2])) < (0 | c) ? c : o)) + s | 0, l[n >> 2] = l[n >> 2] >> s - o, c = l[n + 4 >> 2] >> s - c, l[n + 4 >> 2] = (0 | c) <= 1 ? 1 : c, o = 0, c = 0, (0 | f) > 0) {
							if (u = 1 & f, 1 != (0 | f)) for (k = -2 & f, f = 0; c = (h(a[(v = 2 | (b = f << 1)) + A >> 1], a[r + v >> 1]) >> s) + ((h(a[A + b >> 1], a[r + b >> 1]) >> s) + c | 0) | 0, f = f + 2 | 0, (0 | k) != (0 | (o = o + 2 | 0)););
							else f = 0;
							u && (c = (h(a[(u = A) + (A = f << 1) >> 1], a[r + A >> 1]) >> s) + c | 0);
						}
						return u = f = c << (b = B(((r = c >> 31) ^ c) - r | 0)) - 1, A = l[n + 4 >> 2], k = B(((r = A >> 31) ^ A) - r | 0), o = dA(f = (h(r = 536870911 / ((o = A << k - 1) >> 16) << 16 >> 16, 65535 & f) >> 16) + h(r, f >> 16) | 0, f >> 31, o, o >> 31), r = (f + h(r, (o = u - (-8 & ((536870911 & U) << 3 | o >>> 29)) | 0) >> 16) | 0) + (h(r, 65535 & o) >> 16) | 0, (0 | (f = b - k | 0)) <= -17 ? (b = -2147483648 >> (f = -16 - f | 0), r = ((0 | r) > (0 | (o = 2147483647 >>> f | 0)) ? o : (0 | r) > (0 | b) ? r : b) << f) : (u = r, r = (r = f + 16 | 0) >>> 0 < 32 ? u >> r : 0), t = (0 | (r = ((r = (k = (h(65535 & (o = (0 | (r = (0 | r) <= -16384 ? -16384 : r)) >= 16384 ? 16384 : r), o) >> 16) + h(o, o >> 16) | 0) >> 31) ^ k) - r | 0)) < (0 | t) ? t : r, b = s >> 1, r = 0, u = l[i >> 2], (0 | A) <= 0 ? f = h(t = t << 16 >> 16, 0 - u >> 16) : (v = 24 - (s = B(A)) | 0, w = s - 24 | 0, f = h(g = (1 & s ? 32768 : 46214) >>> (s >>> 1) | 0, 213), d = A, (r = 24 == (0 | s)) || (d = A << w | A >>> 56 - s, A >>> 0 <= 127 || (d = A << s + 8 | A >>> v)), P = ((h(f, 127 & d) >>> 16 | 0) + g << b) - u >> 16, t = t << 16 >> 16, d = g, g = A, r || (g = A << w | A >>> 56 - s, A >>> 0 <= 127 || (g = A << s + 8 | A >>> v)), r = d + (h(127 & g, f) >>> 16 | 0) | 0, f = h(t, P)), s = (f + u | 0) + (h((r << b) - u & 65535, t) >> 16) | 0, l[i >> 2] = s, u = l[i + 4 >> 2], (0 | (f = (l[n >> 2] - (h(o, c >> 16) + (h(o, 65535 & c) >> 16) << 4) | 0) + (h(k, A >> 16) + (h(k, 65535 & A) >> 16) << 6) | 0)) <= 0 ? (f = 0, r = 0) : (c = 24 - (A = B(f)) | 0, k = A - 24 | 0, w = h(v = (1 & A ? 32768 : 46214) >>> (A >>> 1) | 0, 213), r = f, (g = 24 == (0 | A)) || (r = f << k | f >>> 56 - A, f >>> 0 <= 127 || (r = f << A + 8 | f >>> c)), r = (h(w, 127 & r) >>> 16 | 0) + v | 0, g || (f = f >>> 0 <= 127 ? f << k | f >>> 56 - A : f << A + 8 | f >>> c), f = v + (h(w, 127 & f) >>> 16 | 0) | 0, r <<= b), r = (u + h(r - u >> 16, t) | 0) + (h((f << b) - u & 65535, t) >> 16) | 0, l[i + 4 >> 2] = r, A = r, c = A <<= (t = B((A ^ (r >>= 31)) - r | 0)) - 1, i = B(r = (0 | s) <= 1 ? 1 : s), f = dA(A = (h(r = 536870911 / ((f = r << i - 1) >> 16) << 16 >> 16, 65535 & A) >> 16) + h(r, A >> 16) | 0, A >> 31, f, f >> 31), r = (A + h(r, (f = c - (-8 & ((536870911 & U) << 3 | f >>> 29)) | 0) >> 16) | 0) + (h(r, 65535 & f) >> 16) | 0, u = e, (0 | (A = t - i | 0)) <= -16 ? (f = -2147483648 >> (A = -15 - A | 0), r = ((0 | r) > (0 | (i = 2147483647 >>> A | 0)) ? i : (0 | r) > (0 | f) ? r : f) << A) : (e = r, r = (r = A + 15 | 0) >>> 0 < 32 ? e >> r : 0), e = (0 | r) > 0 ? r : 0, l[u >> 2] = (0 | e) >= 32767 ? 32767 : e, O = n + 16 | 0, o;
					}
					function Ee(e, r, A, i, f) {
						var t = 0, n = 0, a = 0;
						e: {
							if ((0 | i) >= (0 | f)) {
								r: {
									A: switch (f - 6 | 0) {
										case 0:
											if ((0 | i) < 7) break r;
											for (n = 6; t = (a = n << 2) + A | 0, d[e + a >> 2] = d[t >> 2] - P(P(d[t - 24 >> 2] * d[r + 20 >> 2]) + P(P(d[t - 20 >> 2] * d[r + 16 >> 2]) + P(P(d[t - 16 >> 2] * d[r + 12 >> 2]) + P(P(d[t - 12 >> 2] * d[r + 8 >> 2]) + P(P(d[t - 4 >> 2] * d[r >> 2]) + P(d[t - 8 >> 2] * d[r + 4 >> 2])))))), (0 | (n = n + 1 | 0)) != (0 | i););
											break r;
										case 2:
											if ((0 | i) < 9) break r;
											for (n = 8; t = (a = n << 2) + A | 0, d[e + a >> 2] = d[t >> 2] - P(P(d[t - 32 >> 2] * d[r + 28 >> 2]) + P(P(d[t - 28 >> 2] * d[r + 24 >> 2]) + P(P(d[t - 24 >> 2] * d[r + 20 >> 2]) + P(P(d[t - 20 >> 2] * d[r + 16 >> 2]) + P(P(d[t - 16 >> 2] * d[r + 12 >> 2]) + P(P(d[t - 12 >> 2] * d[r + 8 >> 2]) + P(P(d[t - 4 >> 2] * d[r >> 2]) + P(d[t - 8 >> 2] * d[r + 4 >> 2])))))))), (0 | (n = n + 1 | 0)) != (0 | i););
											break r;
										case 4:
											if ((0 | i) < 11) break r;
											for (n = 10; t = (a = n << 2) + A | 0, d[e + a >> 2] = d[t >> 2] - P(P(d[t - 40 >> 2] * d[r + 36 >> 2]) + P(P(d[t - 36 >> 2] * d[r + 32 >> 2]) + P(P(d[t - 32 >> 2] * d[r + 28 >> 2]) + P(P(d[t - 28 >> 2] * d[r + 24 >> 2]) + P(P(d[t - 24 >> 2] * d[r + 20 >> 2]) + P(P(d[t - 20 >> 2] * d[r + 16 >> 2]) + P(P(d[t - 16 >> 2] * d[r + 12 >> 2]) + P(P(d[t - 12 >> 2] * d[r + 8 >> 2]) + P(P(d[t - 4 >> 2] * d[r >> 2]) + P(d[t - 8 >> 2] * d[r + 4 >> 2])))))))))), (0 | (n = n + 1 | 0)) != (0 | i););
											break r;
										case 6:
											if ((0 | i) < 13) break r;
											for (n = 12; t = (a = n << 2) + A | 0, d[e + a >> 2] = d[t >> 2] - P(P(d[t - 48 >> 2] * d[r + 44 >> 2]) + P(P(d[t - 44 >> 2] * d[r + 40 >> 2]) + P(P(d[t - 40 >> 2] * d[r + 36 >> 2]) + P(P(d[t - 36 >> 2] * d[r + 32 >> 2]) + P(P(d[t - 32 >> 2] * d[r + 28 >> 2]) + P(P(d[t - 28 >> 2] * d[r + 24 >> 2]) + P(P(d[t - 24 >> 2] * d[r + 20 >> 2]) + P(P(d[t - 20 >> 2] * d[r + 16 >> 2]) + P(P(d[t - 16 >> 2] * d[r + 12 >> 2]) + P(P(d[t - 12 >> 2] * d[r + 8 >> 2]) + P(P(d[t - 4 >> 2] * d[r >> 2]) + P(d[t - 8 >> 2] * d[r + 4 >> 2])))))))))))), (0 | (n = n + 1 | 0)) != (0 | i););
											break r;
										case 10: break A;
										default: break e;
									}
									if (!((0 | i) < 17)) for (n = 16; t = (a = n << 2) + A | 0, d[e + a >> 2] = d[t >> 2] - P(P(d[t + -64 >> 2] * d[r + 60 >> 2]) + P(P(d[t - 60 >> 2] * d[r + 56 >> 2]) + P(P(d[t - 56 >> 2] * d[r + 52 >> 2]) + P(P(d[t - 52 >> 2] * d[r + 48 >> 2]) + P(P(d[t - 48 >> 2] * d[r + 44 >> 2]) + P(P(d[t - 44 >> 2] * d[r + 40 >> 2]) + P(P(d[t - 40 >> 2] * d[r + 36 >> 2]) + P(P(d[t - 36 >> 2] * d[r + 32 >> 2]) + P(P(d[t - 32 >> 2] * d[r + 28 >> 2]) + P(P(d[t - 28 >> 2] * d[r + 24 >> 2]) + P(P(d[t - 24 >> 2] * d[r + 20 >> 2]) + P(P(d[t - 20 >> 2] * d[r + 16 >> 2]) + P(P(d[t - 16 >> 2] * d[r + 12 >> 2]) + P(P(d[t - 12 >> 2] * d[r + 8 >> 2]) + P(P(d[t - 4 >> 2] * d[r >> 2]) + P(d[t - 8 >> 2] * d[r + 4 >> 2])))))))))))))))), (0 | (n = n + 1 | 0)) != (0 | i););
								}
								hr(e, 0, f << 2);
								return;
							}
							mr(2713, 4192, 218), b();
						}
						mr(11098, 4192, 242), b();
					}
					function ze(e, r, A) {
						var i, f = P(0), t = 0, a = P(0), o = 0, s = 0, c = 0, u = 0, b = 0, k = 0, g = 0, v = 0;
						if (!((0 | (i = l[e + 12 >> 2])) <= 0)) {
							if (c = l[e + 8 >> 2], u = l[e >> 2], i >>> 0 >= 4) for (k = -4 & i; d[(t << 2) + r >> 2] = n[t + u | 0], d[((b = 1 | t) << 2) + r >> 2] = n[u + b | 0], d[((b = 2 | t) << 2) + r >> 2] = n[u + b | 0], d[((b = 3 | t) << 2) + r >> 2] = n[u + b | 0], t = t + 4 | 0, (0 | k) != (0 | (s = s + 4 | 0)););
							if (s = 3 & i) for (; d[(t << 2) + r >> 2] = n[t + u | 0], t = t + 1 | 0, (0 | s) != (0 | (o = o + 1 | 0)););
							if (!((0 | i) <= 0)) {
								for (u = l[e + 4 >> 2], b = -2 & c, v = 1 & c, o = 0;;) {
									if (!((0 | c) <= 0)) {
										if (f = d[(k = (o << 2) + r | 0) >> 2], t = 0, s = 0, 1 != (0 | c)) for (; f = P(P(P(n[u + (h(t, i) + o | 0) | 0]) * d[(t << 2) + A >> 2]) + f), d[k >> 2] = f, f = P(P(P(n[u + (h(g = 1 | t, i) + o | 0) | 0]) * d[(g << 2) + A >> 2]) + f), d[k >> 2] = f, t = t + 2 | 0, (0 | b) != (0 | (s = s + 2 | 0)););
										v && (d[k >> 2] = P(P(n[u + (h(t, i) + o | 0) | 0]) * d[(t << 2) + A >> 2]) + f);
									}
									if ((0 | (o = o + 1 | 0)) == (0 | i)) break;
								}
								if (!((0 | i) <= 0)) {
									if (o = 0, t = 0, i >>> 0 >= 4) for (u = -4 & i, s = 0; d[(c = (A = t << 2) + r | 0) >> 2] = d[c >> 2] * P(.0078125), d[(c = (4 | A) + r | 0) >> 2] = d[c >> 2] * P(.0078125), d[(c = (8 | A) + r | 0) >> 2] = d[c >> 2] * P(.0078125), d[(A = (12 | A) + r | 0) >> 2] = d[A >> 2] * P(.0078125), t = t + 4 | 0, (0 | u) != (0 | (s = s + 4 | 0)););
									if (A = 3 & i) for (; d[(s = (t << 2) + r | 0) >> 2] = d[s >> 2] * P(.0078125), t = t + 1 | 0, (0 | A) != (0 | (o = o + 1 | 0)););
								}
							}
						}
						e: if (l[e + 16 >> 2]) {
							if (t = 0, (0 | i) <= 0) break e;
							for (; f = P(d[(A = (t << 2) + r | 0) >> 2] * P(.5)), a = P(1), f < P(8) && (a = P(-1), f > P(-8) && (a = P(0), f == f && (f = (o = f < P(0)) ? P(-f) : f, a = P(C(P(P(f * P(25)) + P(.5)))), e = P(p(a)) < P(2147483648) ? ~~a : -2147483648, a = P(P(P(0 | e) * P(-.03999999910593033)) + f), f = d[42224 + (e << 2) >> 2], f = P(P(P(a * P(P(1) - P(f * f))) * P(P(1) - P(f * a))) + f), a = o ? P(-f) : f))), d[A >> 2] = P(a * P(.5)) + P(.5), (0 | i) != (0 | (t = t + 1 | 0)););
						} else if (t = 0, !((0 | i) <= 0)) for (; f = d[(A = (t << 2) + r | 0) >> 2], a = P(1), f < P(8) && (a = P(-1), f > P(-8) && (a = P(0), f == f && (f = (o = f < P(0)) ? P(-f) : f, a = P(C(P(P(f * P(25)) + P(.5)))), e = P(p(a)) < P(2147483648) ? ~~a : -2147483648, a = P(P(P(0 | e) * P(-.03999999910593033)) + f), f = d[42224 + (e << 2) >> 2], f = P(P(P(a * P(P(1) - P(f * f))) * P(P(1) - P(f * a))) + f), a = o ? P(-f) : f))), d[A >> 2] = a, (0 | i) != (0 | (t = t + 1 | 0)););
					}
					function Ze(e, r, A) {
						var i, f = 0, t = 0, n = 0, a = 0, o = 0, s = 0, c = 0, u = 0;
						O = i = O - 16 | 0, l[i + 12 >> 2] = A, A = -5;
						e: {
							r: {
								A: {
									i: {
										f: {
											t: {
												n: {
													switch (r - 4027 | 0) {
														default:
															a: switch (r - 10007 | 0) {
																case 3:
																	if (r = l[i + 12 >> 2], l[i + 12 >> 2] = r + 4, A = -1, (0 | (r = l[r >> 2])) < 0 | (0 | r) >= l[l[e >> 2] + 8 >> 2]) break e;
																	l[e + 20 >> 2] = r;
																	break r;
																case 5:
																	if (r = l[i + 12 >> 2], l[i + 12 >> 2] = r + 4, A = -1, (0 | (r = l[r >> 2])) <= 0 | (0 | r) > l[l[e >> 2] + 8 >> 2]) break e;
																	l[e + 24 >> 2] = r;
																	break r;
																case 1:
																	if (r = l[i + 12 >> 2], l[i + 12 >> 2] = r + 4, A = -1, (r = l[r >> 2]) - 3 >>> 0 < 4294967294) break e;
																	l[e + 12 >> 2] = r;
																	break r;
																case 0: break a;
																case 9: break t;
																case 8: break n;
																default: break e;
															}
															if (r = l[i + 12 >> 2], l[i + 12 >> 2] = r + 4, !(r = l[r >> 2])) {
																A = -1;
																break e;
															}
															l[r >> 2] = l[e + 44 >> 2], A = 0, l[e + 44 >> 2] = 0;
															break e;
														case 0:
															if (r = l[i + 12 >> 2], l[i + 12 >> 2] = r + 4, !(r = l[r >> 2])) {
																A = -1;
																break e;
															}
															l[r >> 2] = l[e + 4 >> 2] / l[e + 16 >> 2];
															break r;
														case 1:
															if (n = l[e + 4 >> 2], A = 0, t = l[e >> 2], r = l[t + 8 >> 2], f = 8288 + (l[t + 4 >> 2] << 2) | 0, t = l[e + 8 >> 2], hr(e + 40 | 0, 0, 52 + ((r << 5) + h(f, t) | 0) | 0), !((0 | r) <= 0)) {
																if (n = (t = 92 + ((f = ((h(t, n + 2048 | 0) << 2) + e | 0) + h(t, 96) | 0) + (n = r << 3) | 0) | 0) + n | 0, o = 3 & (f = (0 | (r <<= 1)) <= 1 ? 1 : r), r = 0, f - 1 >>> 0 >= 3) for (u = 2147483644 & f; l[(f = r << 2) + n >> 2] = -1042284544, l[t + f >> 2] = -1042284544, l[(a = 4 | f) + n >> 2] = -1042284544, l[t + a >> 2] = -1042284544, l[(a = 8 | f) + n >> 2] = -1042284544, l[t + a >> 2] = -1042284544, l[(f |= 12) + n >> 2] = -1042284544, l[t + f >> 2] = -1042284544, r = r + 4 | 0, (0 | u) != (0 | (s = s + 4 | 0)););
																if (o) for (; l[(f = r << 2) + n >> 2] = -1042284544, l[t + f >> 2] = -1042284544, r = r + 1 | 0, (0 | (c = c + 1 | 0)) != (0 | o););
															}
															l[e + 56 >> 2] = 1;
															break e;
														case 2:
														case 3:
														case 5:
														case 7:
														case 8:
														case 9:
														case 10:
														case 11:
														case 12:
														case 13:
														case 14:
														case 15:
														case 16:
														case 17:
														case 18: break e;
														case 20: break A;
														case 19: break i;
														case 4: break f;
														case 6:
													}
													if (r = l[i + 12 >> 2], l[i + 12 >> 2] = r + 4, !(r = l[r >> 2])) {
														A = -1;
														break e;
													}
													l[r >> 2] = l[e + 60 >> 2];
													break r;
												}
												if (r = l[i + 12 >> 2], l[i + 12 >> 2] = r + 4, !(r = l[r >> 2])) {
													A = -1;
													break e;
												}
												l[r >> 2] = l[e >> 2];
												break r;
											}
											r = l[i + 12 >> 2], l[i + 12 >> 2] = r + 4, l[e + 28 >> 2] = l[r >> 2];
											break r;
										}
										if (r = l[i + 12 >> 2], l[i + 12 >> 2] = r + 4, !(r = l[r >> 2])) {
											A = -1;
											break e;
										}
										l[r >> 2] = l[e + 40 >> 2];
										break r;
									}
									if (r = l[i + 12 >> 2], l[i + 12 >> 2] = r + 4, A = -1, (r = l[r >> 2]) >>> 0 > 1) break e;
									l[e + 32 >> 2] = r;
									break r;
								}
								if (r = l[i + 12 >> 2], l[i + 12 >> 2] = r + 4, !(r = l[r >> 2])) {
									A = -1;
									break e;
								}
								l[r >> 2] = l[e + 32 >> 2];
							}
							A = 0;
						}
						return O = i + 16 | 0, A;
					}
					function Ge(e, r, A, i, f) {
						var t = 0, o = 0, s = 0, c = 0, u = 0, b = 0, v = 0, d = 0, w = 0, P = 0;
						t = -1;
						e: if (!(l[e + 4 >> 2] < (0 | r) | (0 | r) <= 0)) {
							c = e + 200 | 0;
							r: {
								A: {
									i: {
										switch (r - 1 | 0) {
											case 0:
												if (t = -2, (0 | (s = a[c >> 1] + 1 | 0)) > (0 | i)) break e;
												n[0 | A] = 252 & k[0 | e], t = A + 1 | 0;
												break i;
											case 1:
												if (t = (s = g[c >> 1]) << 16 >> 16, (0 | (o = s)) == (0 | (s = g[c + 2 >> 1]))) {
													if (s = 1 + (t << 1) | 0, t = -2, (0 | s) > (0 | i)) break e;
													n[0 | A] = 252 & k[0 | e] | 1, t = A + 1 | 0;
													break i;
												}
												if (s = 2 + ((t + (s << 16 >> 16) | 0) + ((0 | t) > 251) | 0) | 0, t = -2, (0 | s) > (0 | i)) break e;
												n[0 | A] = 252 & k[0 | e] | 2, o = A + 1 | 0, t = FA(a[c >> 1], o) + o | 0;
												break i;
										}
										if (t = A, (0 | r) > 2) break A;
									}
									if (!f | (0 | i) <= (0 | s)) break r;
								}
								t = 2, b = a[c >> 1];
								A: {
									i: if (!((0 | r) < 2)) {
										if (P = 1, (0 | (s = 65535 & b)) == g[c + 2 >> 1]) {
											for (o = 1;;) {
												if ((0 | (o = o + 1 | 0)) == (0 | r)) break i;
												if ((0 | s) != g[(o << 1) + c >> 1]) break;
											}
											P = (0 | r) > (0 | o);
										}
										if (w = 3 & (o = (0 | (d = r - 1 | 0)) <= 1 ? 1 : d), s = 0, o - 1 >>> 0 < 3) o = 0;
										else for (b = 2147483644 & o, o = 0; t = (((((((t + (t = a[(v = o << 1) + c >> 1]) | 0) + ((0 | t) > 251 ? 2 : 1) | 0) + (t = a[(2 | v) + c >> 1]) | 0) + ((0 | t) > 251 ? 2 : 1) | 0) + (t = a[(4 | v) + c >> 1]) | 0) + ((0 | t) > 251 ? 2 : 1) | 0) + (t = a[(6 | v) + c >> 1]) | 0) + ((0 | t) > 251 ? 2 : 1) | 0, o = o + 4 | 0, (0 | b) != (0 | (u = u + 4 | 0)););
										if (w) for (; t = (t + (t = a[(o << 1) + c >> 1]) | 0) + ((0 | t) > 251 ? 2 : 1) | 0, o = o + 1 | 0, (0 | w) != (0 | (s = s + 1 | 0)););
										if (s = a[(d << 1) + c >> 1] + t | 0, t = -2, (0 | s) > (0 | i)) break e;
										t = k[0 | e], o = -128 | r, n[A + 1 | 0] = o, n[0 | A] = 3 | t;
										break A;
									}
									if (t = -2, (0 | (s = h(r, b) + 2 | 0)) > (0 | i)) break e;
									o = k[0 | e], n[A + 1 | 0] = r, n[0 | A] = 3 | o, P = 0, o = r;
								}
								if (t = A + 2 | 0, !f | (0 | i) == (0 | s) || (n[A + 1 | 0] = 64 | o, u = ((o = i - s | 0) - 1 | 0) / 255 | 0, (0 | o) >= 256 && (hr(t, 255, s = (0 | u) <= 1 ? 1 : u), t = 2 + (A + s | 0) | 0), n[0 | t] = (o + u | 0) - 1, t = t + 1 | 0, s = i), !(!P | (0 | r) < 2)) for (b = r - 2 | 0, o = 0; t = FA(a[(o << 1) + c >> 1], t) + t | 0, u = (0 | o) != (0 | b), o = o + 1 | 0, u;);
							}
							if (!((0 | r) <= 0)) {
								if (v = e + 8 | 0, o = 0, -1 != (0 - r | 0)) for (b = -2 & r, d = 0; w = ((u = 1 | o) << 1) + c | 0, e = (o << 1) + c | 0, t = vr(vr(t, l[v + (o << 2) >> 2], a[e >> 1]) + a[e >> 1] | 0, l[v + (u << 2) >> 2], a[w >> 1]) + a[w >> 1] | 0, o = o + 2 | 0, (0 | b) != (0 | (d = d + 2 | 0)););
								1 & r && (e = (o << 1) + c | 0, t = vr(t, l[v + (o << 2) >> 2], a[e >> 1]) + a[e >> 1] | 0);
							}
							f && ((e = A + i | 0) >>> 0 <= t >>> 0 || hr(t, 0, e - t | 0)), t = s;
						}
						return t;
					}
					function Ne(e, r, A, i, f, t) {
						var o = 0, s = 0, c = 0, u = 0, b = 0, g = 0, v = 0, d = 0, w = 0, P = 0, p = 0;
						P = -1;
						e: if (!(!f | (0 | r) < 0) && (P = -4, r)) {
							(0 | (p = (o = k[0 | e]) << 24 >> 24)) < 0 ? c = (48e3 << (o >>> 3 & 3) >>> 0) / 400 | 0 : (c = 8 & o ? 960 : 480, 96 & ~o && (c = 2880, 3 != (0 | (o = o >>> 3 & 3)) && (c = (48e3 << o >>> 0) / 100 | 0))), s = 1, u = e + 1 | 0, o = r - 1 | 0;
							r: {
								A: {
									i: {
										switch (3 & p) {
											case 1:
												if (1 & o) break e;
												o = o >>> 1 | 0, a[f >> 1] = o, s = 2;
												break r;
											case 2:
												if (!o) break i;
												if (g = 1, (s = k[0 | u]) >>> 0 >= 252) {
													if (r >>> 0 < 3) break i;
													g = 2, s = (k[e + 2 | 0] << 2) + s | 0;
												}
												if (a[f >> 1] = s, (0 | (r = o - g | 0)) < (0 | s)) break e;
												o = r - s | 0, u = u + g | 0, s = 2;
												break r;
											case 0: break r;
										}
										if (r >>> 0 < 2) break e;
										if (!(s = 63 & (v = k[0 | u])) | h(s, c) >>> 0 > 5760) break e;
										if (r = r - 2 | 0, o = e + 2 | 0, 64 & v) {
											for (;;) {
												if ((0 | r) <= 0) break e;
												if (g = (c = (b = k[0 | o]) >>> 0 >= 254 ? 254 : b) + g | 0, r = (-1 ^ c) + r | 0, o = u = o + 1 | 0, 255 != (0 | b)) break;
											}
											if ((0 | r) < 0) break e;
										} else u = o;
										if (v << 24 >> 24 < 0) {
											if (s >>> 0 < 2) {
												o = r;
												break r;
											}
											for (c = s - 2 | 0, v = o = r;;) {
												if (b = (d << 1) + f | 0, (0 | v) <= 0) break A;
												if (g = 1, (r = k[0 | u]) >>> 0 >= 252) {
													if (v >>> 0 < 2) break A;
													g = 2, r = (k[u + 1 | 0] << 2) + r | 0;
												}
												if (a[b >> 1] = r, (0 | (v = v - g | 0)) < (0 | r)) break e;
												if (u = u + g | 0, o = o - (r + g | 0) | 0, r = (0 | c) != (0 | d), d = d + 1 | 0, !r) break;
											}
											if ((0 | o) >= 0) break r;
											break e;
										}
										if ((0 | h(s, o = (r >>> 0) / (s >>> 0) | 0)) != (0 | r)) break e;
										if (s >>> 0 < 2) break r;
										if (c = 7 & (r = s - 1 | 0), s - 2 >>> 0 >= 7) for (r &= -8, g = 0; a[(b = d << 1) + f >> 1] = o, a[(2 | b) + f >> 1] = o, a[(4 | b) + f >> 1] = o, a[(6 | b) + f >> 1] = o, a[(8 | b) + f >> 1] = o, a[(10 | b) + f >> 1] = o, a[(12 | b) + f >> 1] = o, a[(14 | b) + f >> 1] = o, d = d + 8 | 0, (0 | r) != (0 | (g = g + 8 | 0)););
										if (c) for (; a[(d << 1) + f >> 1] = o, d = d + 1 | 0, (0 | c) != (0 | (w = w + 1 | 0)););
										break r;
									}
									return a[f >> 1] = 65535, -4;
								}
								return a[b >> 1] = 65535, -4;
							}
							if (!((0 | o) > 1275)) {
								if (a[((s << 1) + f | 0) - 2 >> 1] = o, t && (l[t >> 2] = u - e), s) {
									if (t = 1 & s, 1 != (0 | s)) for (e = 62 & s, r = 0, w = 0; i && (l[(r << 2) + i >> 2] = u), c = 1 | r, o = a[(r << 1) + f >> 1] + u | 0, i && (l[(c << 2) + i >> 2] = o), r = r + 2 | 0, u = o + a[(c << 1) + f >> 1] | 0, (0 | e) != (0 | (w = w + 2 | 0)););
									else r = 0;
									t && i && (l[(r << 2) + i >> 2] = u);
								}
								A && (n[0 | A] = p), P = s;
							}
						}
						return P;
					}
					function We(e, r, A, i, f, t, n, a, o) {
						var s, c = P(0), u = 0, b = 0, l = P(0), k = P(0), g = P(0), v = P(0), w = P(0), p = P(0), B = P(0);
						if (s = u = O, !f) return O = s, P(0);
						if (48e3 != (0 | o) ? 16e3 == (0 | o) && (t = (t << 1) / 3 | 0, f = (f << 1) / 3 | 0) : (t <<= 1, f <<= 1), O = u = u - (15 + (f << 2) & -16) | 0, KA[0 | e](r, u, f, t, 0, n, a), l = P(-2 == (0 | n) ? P(30517578125e-15) / P(0 | a) : (0 | n) >= 0 ? 152587890625e-16 : 30517578125e-15), !((0 | f) <= 0)) {
							if (a = 0, n = 0, f >>> 0 >= 4) for (t = -4 & f, e = 0; d[(b = (r = n << 2) + u | 0) >> 2] = l * d[b >> 2], d[(b = u + (4 | r) | 0) >> 2] = l * d[b >> 2], d[(b = u + (8 | r) | 0) >> 2] = l * d[b >> 2], d[(r = u + (12 | r) | 0) >> 2] = l * d[r >> 2], n = n + 4 | 0, (0 | t) != (0 | (e = e + 4 | 0)););
							if (e = 3 & f) for (; d[(r = u + (n << 2) | 0) >> 2] = l * d[r >> 2], n = n + 1 | 0, (0 | e) != (0 | (a = a + 1 | 0)););
						}
						e: if (48e3 != (0 | o)) if (l = P(0), 16e3 == (0 | o)) {
							if (a = h(f, 3), O = r = u - (15 + (a << 2) & -16) | 0, !((0 | f) <= 0)) {
								if (n = 0, 1 != (0 | f)) for (o = -2 & f, e = 0; b = (t = h(n, 12)) + r | 0, c = d[u + (n << 2) >> 2], d[b >> 2] = c, d[r + (4 | t) >> 2] = c, d[b + 8 >> 2] = c, t = r + h(b = 1 | n, 12) | 0, c = d[u + (b << 2) >> 2], d[t + 8 >> 2] = c, d[t + 4 >> 2] = c, d[t >> 2] = c, n = n + 2 | 0, (0 | o) != (0 | (e = e + 2 | 0)););
								if (1 & f && (e = r + h(n, 12) | 0, c = d[u + (n << 2) >> 2], d[e + 8 >> 2] = c, d[e + 4 >> 2] = c, d[e >> 2] = c), !((0 | f) <= 0)) for (e = (0 | a) / 2 | 0, n = 0; c = d[(f = r + (n << 3) | 0) >> 2], k = d[i >> 2], g = P(P(c - k) * P(.6074370741844177)), d[i >> 2] = c + g, c = d[f + 4 >> 2], v = d[i + 4 >> 2], w = P(P(c - v) * P(.15062999725341797)), d[i + 4 >> 2] = c + w, d[i + 8 >> 2] = P(P(P(-c) - d[i + 8 >> 2]) * P(.15062999725341797)) - c, d[(n << 2) + A >> 2] = P(P(v + P(k + g)) + w) * P(.5), (0 | e) != (0 | (n = n + 1 | 0)););
							}
						} else {
							if (24e3 != (0 | o)) break e;
							Ke(A, u, f << 2);
						}
						else {
							if (l = P(0), (0 | f) < 2) break e;
							for (e = (0 | f) / 2 | 0, n = 0; c = d[(r = u + (n << 3) | 0) >> 2], k = d[i >> 2], g = P(P(c - k) * P(.6074370741844177)), d[i >> 2] = c + g, c = d[r + 4 >> 2], v = d[i + 4 >> 2], w = P(P(c - v) * P(.15062999725341797)), d[i + 4 >> 2] = c + w, p = d[i + 8 >> 2], B = P(P(P(-c) - p) * P(.15062999725341797)), d[i + 8 >> 2] = B - c, c = P(k + g), d[(n << 2) + A >> 2] = P(P(v + c) + w) * P(.5), c = P(P(c + p) + B), l = P(P(c * c) + l), (0 | e) != (0 | (n = n + 1 | 0)););
						}
						return O = s, l;
					}
					function Me(e, r, A, i, f, t, n) {
						var a, o, s, c, u, b, k, g, v, w = P(0), p = 0, B = P(0), C = 0, m = 0, Q = 0, D = 0, y = P(0), I = 0, E = P(0), z = 0;
						if (s = p = O, !(2 != (0 | i) | 1 != (0 | f))) {
							if (w = d[n + 4 >> 2], B = d[n >> 2], (0 | A) > 0) for (i = l[e + 4 >> 2], e = l[e >> 2], y = d[t >> 2], p = 0; E = d[(f = p << 2) + e >> 2], t = (p << 3) + r | 0, w = P(w + P(d[i + f >> 2] + P(10000000031710769e-46))), d[t + 4 >> 2] = w * P(30517578125e-15), B = P(B + P(E + P(10000000031710769e-46))), d[t >> 2] = B * P(30517578125e-15), w = P(y * w), B = P(y * B), (0 | (p = p + 1 | 0)) != (0 | A););
							d[n + 4 >> 2] = w, d[n >> 2] = B, O = s;
							return;
						}
						for (k = (0 | i) <= 1 ? 1 : i, c = -2 & A, u = 1 & A, b = A - 1 | 0, g = -2 & (o = (0 | A) / (0 | f) | 0), v = 1 & o, O = a = p - (15 + (A << 2) & -16) | 0, B = d[t >> 2];;) {
							Q = (t = D << 2) + r | 0, C = l[e + t >> 2], w = d[(I = t + n | 0) >> 2];
							e: if ((0 | f) <= 1) {
								if ((0 | A) <= 0) break e;
								if (p = 0, t = 0, b) for (; w = P(w + P(d[C + (p << 2) >> 2] + P(10000000031710769e-46))), d[(h(i, p) << 2) + Q >> 2] = w * P(30517578125e-15), m = 1 | p, w = P(P(B * w) + P(d[C + (m << 2) >> 2] + P(10000000031710769e-46))), d[(h(i, m) << 2) + Q >> 2] = w * P(30517578125e-15), w = P(B * w), p = p + 2 | 0, (0 | c) != (0 | (t = t + 2 | 0)););
								if (!u) break e;
								w = P(w + P(d[C + (p << 2) >> 2] + P(10000000031710769e-46))), d[(h(i, p) << 2) + Q >> 2] = w * P(30517578125e-15), w = P(B * w);
							} else if (z = 1, !((0 | A) <= 0)) {
								if (p = 0, t = 0, b) for (; w = P(w + P(d[(m = p << 2) + C >> 2] + P(10000000031710769e-46))), d[a + m >> 2] = w, m |= 4, w = P(P(B * w) + P(d[m + C >> 2] + P(10000000031710769e-46))), d[a + m >> 2] = w, w = P(B * w), p = p + 2 | 0, (0 | c) != (0 | (t = t + 2 | 0)););
								u && (w = P(w + P(d[(t = p << 2) + C >> 2] + P(10000000031710769e-46))), d[t + a >> 2] = w, w = P(B * w));
							}
							if (d[I >> 2] = w, !(!z | (0 | o) <= 0)) {
								if (p = 0, t = 0, 1 != (0 | o)) for (; d[(h(i, p) << 2) + Q >> 2] = d[(h(f, p) << 2) + a >> 2] * P(30517578125e-15), d[(h(C = 1 | p, i) << 2) + Q >> 2] = d[(h(f, C) << 2) + a >> 2] * P(30517578125e-15), p = p + 2 | 0, (0 | g) != (0 | (t = t + 2 | 0)););
								v && (d[(h(i, p) << 2) + Q >> 2] = d[(h(f, p) << 2) + a >> 2] * P(30517578125e-15));
							}
							if ((0 | k) == (0 | (D = D + 1 | 0))) break;
						}
						O = s;
					}
					function Te(e, r, A, i, f) {
						var t, n = P(0), a = 0, o = 0, s = P(0), c = P(0), u = 0, b = P(0), k = P(0), g = P(0), v = P(0), w = P(0), h = P(0), p = P(0), B = P(0), C = 0, m = P(0);
						if (O = t = O - 48 | 0, o = A >> 1, u = l[e >> 2], (0 | A) >= 4) for (C = (0 | o) <= 2 ? 2 : o, a = 1; f = u + (a << 3) | 0, d[(a << 2) + r >> 2] = P(d[f >> 2] * P(.5)) + P(P(d[f - 4 >> 2] * P(.25)) + P(d[f + 4 >> 2] * P(.25))), (0 | C) != (0 | (a = a + 1 | 0)););
						if (n = P(P(d[u + 4 >> 2] * P(.25)) + P(d[u >> 2] * P(.5))), d[r >> 2] = n, 2 == (0 | i)) {
							if (e = l[e + 4 >> 2], (0 | A) >= 4) for (u = (0 | o) <= 2 ? 2 : o, a = 1; f = i = (a << 2) + r | 0, s = d[i >> 2], i = e + (a << 3) | 0, d[f >> 2] = s + P(P(d[i >> 2] * P(.5)) + P(P(d[i - 4 >> 2] * P(.25)) + P(d[i + 4 >> 2] * P(.25)))), (0 | u) != (0 | (a = a + 1 | 0)););
							d[r >> 2] = n + P(P(d[e + 4 >> 2] * P(.25)) + P(d[e >> 2] * P(.5)));
						}
						if (a = 0, gr(r, e = t + 16 | 0, 0, 0, 4, o), d[t + 16 >> 2] = d[t + 16 >> 2] * P(1.000100016593933), n = d[t + 20 >> 2], d[t + 20 >> 2] = P(P(n * P(-.00800000037997961)) * P(.00800000037997961)) + n, n = d[t + 24 >> 2], d[t + 24 >> 2] = P(P(n * P(-.01600000075995922)) * P(.01600000075995922)) + n, n = d[t + 28 >> 2], d[t + 28 >> 2] = P(P(n * P(-.024000000208616257)) * P(.024000000208616257)) + n, n = d[t + 32 >> 2], d[t + 32 >> 2] = P(P(n * P(-.03200000151991844)) * P(.03200000151991844)) + n, qe(t, e, 4), !((0 | A) < 2)) {
							if (n = P(d[t + 8 >> 2] * P(.7289999127388)), s = P(d[t + 12 >> 2] * P(.6560999155044556)), k = P(P(n * P(.800000011920929)) + s), c = P(d[t + 4 >> 2] * P(.809999942779541)), g = P(P(c * P(.800000011920929)) + n), n = P(d[t >> 2] * P(.8999999761581421)), v = P(P(n * P(.800000011920929)) + c), w = P(s * P(.800000011920929)), h = P(n + P(.800000011920929)), c = P(0), n = P(0), s = P(0), 1 != (0 | o)) for (i = -2 & o, e = 0; n = b, b = d[(o = (f = a << 2) + r | 0) >> 2], m = P(w * c), c = s, s = p, d[o >> 2] = m + P(P(k * B) + P(P(g * c) + P(P(v * n) + P(P(h * s) + b)))), p = d[(f = (4 | f) + r | 0) >> 2], d[f >> 2] = P(w * B) + P(P(k * c) + P(P(g * n) + P(P(v * s) + P(P(h * b) + p)))), a = a + 2 | 0, B = n, (0 | i) != (0 | (e = e + 2 | 0)););
							2 & A && (d[(e = (a << 2) + r | 0) >> 2] = P(w * c) + P(P(k * n) + P(P(g * s) + P(P(v * b) + P(P(h * p) + d[e >> 2])))));
						}
						O = t + 48 | 0;
					}
					function Fe(e, r, A, i, f) {
						var t = 0, n = 0, a = P(0), o = P(0), s = 0, c = 0, u = P(0), l = P(0), k = P(0), g = P(0), v = P(0), w = P(0), h = 0, p = 0, B = 0, C = P(0), m = 0, Q = P(0), D = P(0), y = P(0), I = P(0), E = P(0), z = P(0), Z = 0, G = 0, N = 0;
						if ((0 | f) > 0) {
							if (!(f >>> 0 < 4)) if ((0 | i) >= 3) for (m = f - 3 | 0, Z = i - 3 | 0, G = 3 == (0 | i), N = (1 | (B = -4 & i)) >= (0 | i), c = (2 | B) >= (0 | i);;) {
								if (n = 12 + (t = (p = h << 2) + r | 0) | 0, a = d[t + 8 >> 2], u = d[t + 4 >> 2], C = d[t >> 2], l = P(0), k = P(0), g = P(0), v = P(0), t = e, s = 0, w = P(0), !G) for (; D = d[t + 12 >> 2], y = d[n + 12 >> 2], I = d[t + 8 >> 2], Q = d[n + 8 >> 2], E = d[t + 4 >> 2], o = d[n + 4 >> 2], z = d[t >> 2], w = d[n >> 2], l = P(P(D * y) + P(P(I * Q) + P(P(E * o) + P(P(z * w) + l)))), k = P(P(D * Q) + P(P(I * o) + P(P(E * w) + P(P(z * a) + k)))), g = P(P(D * o) + P(P(I * w) + P(P(E * a) + P(P(z * u) + g)))), v = P(P(D * w) + P(P(I * a) + P(P(E * u) + P(P(z * C) + v)))), n = n + 16 | 0, t = t + 16 | 0, C = o, a = y, u = Q, (0 | Z) > (0 | (s = s + 4 | 0)););
								if ((0 | i) <= (0 | B) || (o = d[t >> 2], w = d[n >> 2], l = P(P(o * w) + l), k = P(P(o * a) + k), g = P(P(o * u) + g), v = P(P(o * C) + v), n = n + 4 | 0, t = t + 4 | 0), s = t, t = n, N || (o = d[s >> 2], C = d[t >> 2], l = P(P(o * C) + l), k = P(P(o * w) + k), g = P(P(o * a) + g), v = P(P(o * u) + v), s = s + 4 | 0, t = t + 4 | 0), n = t, t = A + p | 0, c || (u = d[s >> 2], l = P(P(u * d[n >> 2]) + l), g = P(P(u * w) + g), k = P(P(u * C) + k), v = P(P(u * a) + v)), d[t >> 2] = v, d[(4 | p) + A >> 2] = g, d[(8 | p) + A >> 2] = k, d[(12 | p) + A >> 2] = l, !((0 | m) > (0 | (h = h + 4 | 0)))) break;
							}
							else mr(7667, 2747, 69), b();
							if ((0 | f) > (0 | h)) for (Z = -4 & i, s = 3 & i, G = (0 | i) <= 0, N = i >>> 0 < 4;;) {
								if (p = h << 2, G) a = P(0);
								else {
									if (i = r + p | 0, B = 0, a = P(0), n = 0, m = 0, !N) for (; Q = P(d[(c = 12 | (t = n << 2)) + e >> 2] * d[i + c >> 2]), y = P(d[(c = 8 | t) + e >> 2] * d[i + c >> 2]), a = P(Q + P(y + P(P(d[(c = 4 | t) + e >> 2] * d[i + c >> 2]) + P(P(d[e + t >> 2] * d[i + t >> 2]) + a)))), n = n + 4 | 0, (0 | Z) != (0 | (m = m + 4 | 0)););
									if (s) for (; a = P(P(d[(t = n << 2) + e >> 2] * d[i + t >> 2]) + a), n = n + 1 | 0, (0 | s) != (0 | (B = B + 1 | 0)););
								}
								if (d[A + p >> 2] = a, (0 | (h = h + 1 | 0)) == (0 | f)) break;
							}
						} else mr(9025, 3729, 260), b();
					}
					function He(e) {
						var r = 0, A = 0, i = 0, f = 0, t = 0, a = 0, o = 0;
						e: {
							if (f = l[e + 28 >> 2], ((A = (t = 2147483647 >>> (i = B(f)) | 0) + (r = l[e + 32 >> 2]) & -2147483648 >> i) | t) >>> 0 >= r + f >>> 0) A = r + (1073741823 >>> i | 0) & -1073741824 >> i, i = i + 1 | 0;
							else if (!i) break e;
							for (;;) {
								if (255 == (0 | (a = A >>> 23 | 0))) l[e + 36 >> 2] = l[e + 36 >> 2] + 1;
								else {
									if (f = A >>> 31 | 0, (0 | (t = l[e + 40 >> 2])) >= 0 && (r = l[e + 24 >> 2], v[e + 4 >> 2] > r + l[e + 8 >> 2] >>> 0 ? (l[e + 24 >> 2] = r + 1, n[r + l[e >> 2] | 0] = f + t, r = 0) : r = -1, l[e + 44 >> 2] = r | l[e + 44 >> 2]), r = l[e + 36 >> 2]) for (o = f - 1 | 0; f = -1, t = l[e + 24 >> 2], v[e + 4 >> 2] > t + l[e + 8 >> 2] >>> 0 && (l[e + 24 >> 2] = t + 1, n[t + l[e >> 2] | 0] = o, f = 0, r = l[e + 36 >> 2]), r = r - 1 | 0, l[e + 36 >> 2] = r, l[e + 44 >> 2] = l[e + 44 >> 2] | f, r;);
									l[e + 40 >> 2] = 255 & a;
								}
								if (A = A << 8 & 2147483392, r = (0 | i) > 8, i = a = i - 8 | 0, !r) break;
							}
						}
						e: {
							r: {
								A: {
									if ((0 | (A = l[e + 40 >> 2])) < 0) {
										if (r = l[e + 36 >> 2]) break A;
										break e;
									}
									if (r = l[e + 24 >> 2], v[e + 4 >> 2] > r + l[e + 8 >> 2] >>> 0 ? (l[e + 24 >> 2] = r + 1, n[r + l[e >> 2] | 0] = A, A = 0) : A = -1, l[e + 44 >> 2] = A | l[e + 44 >> 2], !(r = l[e + 36 >> 2])) break r;
								}
								for (; f = -1, A = l[e + 24 >> 2], v[e + 4 >> 2] > A + l[e + 8 >> 2] >>> 0 && (l[e + 24 >> 2] = A + 1, n[A + l[e >> 2] | 0] = 255, f = 0, r = l[e + 36 >> 2]), r = r - 1 | 0, l[e + 36 >> 2] = r, l[e + 44 >> 2] = l[e + 44 >> 2] | f, r;);
							}
							l[e + 40 >> 2] = 0;
						}
						if (f = l[e + 12 >> 2], (0 | (A = l[e + 16 >> 2])) <= 7) i = l[e + 44 >> 2];
						else for (r = A; (i = l[e + 4 >> 2]) >>> 0 > (A = l[e + 8 >> 2]) + l[e + 24 >> 2] >>> 0 ? (A = A + 1 | 0, l[e + 8 >> 2] = A, n[l[e >> 2] + (i - A | 0) | 0] = f, A = 0) : A = -1, i = A | l[e + 44 >> 2], l[e + 44 >> 2] = i, f = f >>> 8 | 0, t = (0 | r) > 15, r = A = r - 8 | 0, t;);
						if (!(i || (hr((r = l[e + 24 >> 2]) + l[e >> 2] | 0, 0, l[e + 4 >> 2] - (r + l[e + 8 >> 2] | 0) | 0), (0 | A) <= 0))) {
							if ((r = l[e + 8 >> 2]) >>> 0 >= (i = l[e + 4 >> 2]) >>> 0) return void (l[e + 44 >> 2] = -1);
							i >>> 0 > r + l[e + 24 >> 2] >>> 0 || (0 | (t = A)) <= (0 | (A = 0 - a | 0)) || (l[e + 44 >> 2] = -1, f &= ~(-1 << A)), e = l[e >> 2] + (i + (-1 ^ r) | 0) | 0, n[0 | e] = k[0 | e] | f;
						}
					}
					function je(e, r, A, i, f) {
						var t, o = 0, s = 0, c = 0, u = 0;
						O = t = O - 48 | 0;
						e: {
							r: {
								if (o = i ? 6100 + (h(A, 36) + e | 0) | 0 : e + 4736 | 0, (A = (n[o + 29 | 0] << 1) + n[o + 30 | 0] | 0) >>> 0 < 6) {
									if (A >>> 0 <= 1 && i) break r;
									if (!i & A >>> 0 < 2 ? cr(r, A, 16441, 8) : cr(r, A - 2 | 0, 16437, 8), A = n[0 | o], 2 != (0 | f) ? (cr(r, A >> 3, 16608 + (n[o + 29 | 0] << 3) | 0, 8), cr(r, 7 & k[0 | o], 16480, 8)) : cr(r, A, 16640, 8), l[e + 4580 >> 2] >= 2) for (i = 1; cr(r, n[i + o | 0], 16640, 8), (0 | (i = i + 1 | 0)) < l[e + 4580 >> 2];);
									if (A = l[e + 4692 >> 2], cr(r, n[o + 8 | 0], l[A + 16 >> 2] + h(a[A >> 1], n[o + 29 | 0] >> 1) | 0, 8), AA(t + 16 | 0, t, l[e + 4692 >> 2], n[o + 8 | 0]), s = l[e + 4692 >> 2], (0 | (A = a[s + 2 >> 1])) != l[e + 4640 >> 2]) break e;
									if (i = 0, (0 | A) > 0) for (; (0 | (u = n[8 + (c = o + (i = (A = i) + 1 | 0) | 0) | 0])) >= 4 ? (cr(r, 8, l[s + 28 >> 2] + a[(t + 16 | 0) + (A << 1) >> 1] | 0, 8), cr(r, n[c + 8 | 0] - 4 | 0, 16488, 8)) : (0 | u) <= -4 ? (cr(r, 0, l[s + 28 >> 2] + a[(t + 16 | 0) + (A << 1) >> 1] | 0, 8), cr(r, -4 - n[c + 8 | 0] | 0, 16488, 8)) : cr(r, u + 4 | 0, l[s + 28 >> 2] + a[(t + 16 | 0) + (A << 1) >> 1] | 0, 8), s = l[e + 4692 >> 2], a[s + 2 >> 1] > (0 | i););
									if (4 == l[e + 4580 >> 2] && cr(r, n[o + 31 | 0], 16443, 8), 2 == k[o + 29 | 0]) {
										if (!(2 != (0 | f) | 2 != l[e + 5768 >> 2]) && (cr(r, (A = (i = a[o + 26 >> 1] - a[e + 5772 >> 1] | 0) - 12 | 0) >>> 0 >= 4294967276 ? i + 9 | 0 : 0, 12688, 8), A >>> 0 > 4294967275) || (cr(r, s = (0 | (A = a[o + 26 >> 1])) / (0 | (i = l[e + 4576 >> 2] >> 1)) | 0, 12656, 8), cr(r, A - h(s << 16 >> 16, i << 16 >> 16) | 0, l[e + 4684 >> 2], 8)), a[e + 5772 >> 1] = g[o + 26 >> 1], cr(r, n[o + 28 | 0], l[e + 4688 >> 2], 8), cr(r, n[o + 32 | 0], 16681, 8), l[e + 4580 >> 2] > 0) for (i = 0; cr(r, n[4 + (i + o | 0) | 0], l[16752 + (n[o + 32 | 0] << 2) >> 2], 8), (0 | (i = i + 1 | 0)) < l[e + 4580 >> 2];);
										f || cr(r, n[o + 33 | 0], 16434, 8);
									}
									l[e + 5768 >> 2] = n[o + 29 | 0], cr(r, n[o + 34 | 0], 16465, 8), O = t + 48 | 0;
									return;
								}
								mr(7372, 3499, 59), b();
							}
							mr(7838, 3499, 60), b();
						}
						mr(1978, 3499, 93), b();
					}
					function Le(e, r, A, i, f) {
						var t, o = 0, s = 0, c = 0;
						if (O = t = O - 48 | 0, o = e + 2766 | 0, A = i | l[2404 + ((A << 2) + e | 0) >> 2] ? Fr(r, 16437, 8) + 2 | 0 : Fr(r, 16441, 8), n[0 | o] = 1 & A, i = A >>> 1 | 0, n[e + 2765 | 0] = i, A = e + 2736 | 0, 2 != (0 | f) ? (s = A, c = Fr(r, 16608 + (i << 24 >> 21) | 0, 8) << 3, n[0 | s] = c, i = Fr(r, 16480, 8) + k[0 | A] | 0) : i = Fr(r, 16640, 8), n[e + 2736 | 0] = i, l[e + 2324 >> 2] >= 2) for (i = 1; s = A + i | 0, c = Fr(r, 16640, 8), n[0 | s] = c, (0 | (i = i + 1 | 0)) < l[e + 2324 >> 2];);
						if (A = l[e + 2732 >> 2], A = Fr(r, l[A + 16 >> 2] + h(a[A >> 1], n[e + 2765 | 0] >> 1) | 0, 8), n[e + 2744 | 0] = A, AA(t + 16 | 0, t, l[e + 2732 >> 2], A << 24 >> 24), A = l[e + 2732 >> 2], (0 | (o = a[A + 2 >> 1])) == l[e + 2340 >> 2]) {
							if (i = 0, (0 | o) > 0) for (;;) {
								e: {
									r: {
										A: switch (0 | (A = Fr(r, l[A + 28 >> 2] + a[(t + 16 | 0) + (i << 1) >> 1] | 0, 8))) {
											case 8: break r;
											case 0: break A;
											default: break e;
										}
										A = 0 - Fr(r, 16488, 8) | 0;
										break e;
									}
									A = Fr(r, 16488, 8) + 8 | 0;
								}
								if (n[2744 + ((i = i + 1 | 0) + e | 0) | 0] = A - 4, A = l[e + 2732 >> 2], !(a[A + 2 >> 1] > (0 | i))) break;
							}
							if (i = e + 2767 | 0, A = 4 == l[e + 2324 >> 2] ? Fr(r, 16443, 8) : 4, n[0 | i] = A, 2 == k[e + 2765 | 0]) {
								if (2 != (0 | f) | 2 != l[e + 2396 >> 2] || (A = Fr(r, 12688, 8)) << 16 <= 0 ? (s = A = e + 2762 | 0, c = h(Fr(r, 12656, 8), l[e + 2316 >> 2] >>> 1 | 0), a[s >> 1] = c, i = A, A = Fr(r, l[e + 2380 >> 2], 8) + g[A >> 1] | 0, a[i >> 1] = A) : (A = (A + g[e + 2400 >> 1] | 0) - 9 | 0, a[e + 2762 >> 1] = A), a[e + 2400 >> 1] = A, s = e + 2764 | 0, c = Fr(r, l[e + 2384 >> 2], 8), n[0 | s] = c, s = e + 2768 | 0, c = Fr(r, 16681, 8), n[0 | s] = c, l[e + 2324 >> 2] > 0) for (i = 0; s = 2740 + (e + i | 0) | 0, c = Fr(r, l[16752 + (n[e + 2768 | 0] << 2) >> 2], 8), n[0 | s] = c, (0 | (i = i + 1 | 0)) < l[e + 2324 >> 2];);
								i = e + 2769 | 0, A = f ? 0 : Fr(r, 16434, 8), n[0 | i] = A;
							}
							l[e + 2396 >> 2] = n[e + 2765 | 0], s = e + 2770 | 0, c = Fr(r, 16465, 8), n[0 | s] = c, O = t + 48 | 0;
							return;
						}
						mr(1916, 3521, 82), b();
					}
					function Re(e, r, A, i) {
						var f = 0, t = 0;
						e: {
							r: {
								if (f = hr(e, 0, 300), i) {
									A: {
										if ((0 | r) <= 15999) {
											if (8e3 == (0 | r) | 12e3 == (0 | r)) break A;
											break e;
										}
										if (!(16e3 == (0 | r) | 48e3 == (0 | r)) && 24e3 != (0 | r)) break e;
									}
									if (!(8e3 == (0 | A) | 12e3 == (0 | A)) & 16e3 != (0 | A)) break e;
									e = 12620 + (h((r >>> 12 | 0) - (r >>> 0 > 16e3) >>> (r >>> 0 > 24e3) | 0, 3) + (A >>> 12 | 0) | 0) | 0;
								} else {
									if (!(8e3 == (0 | r) | 16e3 == (0 | r)) & 12e3 != (0 | r)) break r;
									A: {
										if ((0 | A) <= 15999) {
											if (8e3 == (0 | A) | 12e3 == (0 | A)) break A;
											break r;
										}
										if (!(16e3 == (0 | A) | 24e3 == (0 | A)) && 48e3 != (0 | A)) break r;
									}
									e = 12633 + (h(r >>> 12 | 0, 5) + ((A >>> 12 | 0) - (A >>> 0 > 16e3) >>> (A >>> 0 > 24e3) | 0) | 0) | 0;
								}
								l[f + 292 >> 2] = n[0 | e], l[f + 288 >> 2] = ((65535 & A) >>> 0) / 1e3, e = ((65535 & r) >>> 0) / 1e3 | 0, l[f + 284 >> 2] = e, l[f + 268 >> 2] = h(e, 10);
								A: if (r >>> 0 < A >>> 0) {
									if (e = 1, r << 1 == (0 | A)) {
										l[f + 264 >> 2] = 1, e = 0;
										break A;
									}
									l[f + 264 >> 2] = 2;
								} else {
									if (r >>> 0 > A >>> 0) {
										if (l[f + 264 >> 2] = 3, (0 | (e = A << 2)) == (0 | h(r, 3))) {
											l[f + 296 >> 2] = 12224, l[f + 276 >> 2] = 18, l[f + 280 >> 2] = 3, e = 0;
											break A;
										}
										if ((0 | (i = h(A, 3))) == r << 1) {
											l[f + 296 >> 2] = 12288, l[f + 276 >> 2] = 18, l[f + 280 >> 2] = 2, e = 0;
											break A;
										}
										if (A << 1 == (0 | r)) {
											l[f + 296 >> 2] = 12336, l[f + 276 >> 2] = 24, l[f + 280 >> 2] = 1, e = 0;
											break A;
										}
										if ((0 | r) == (0 | i)) {
											l[f + 296 >> 2] = 12368, l[f + 276 >> 2] = 36, l[f + 280 >> 2] = 1, e = 0;
											break A;
										}
										if ((0 | e) == (0 | r)) {
											l[f + 296 >> 2] = 12416, l[f + 276 >> 2] = 36, l[f + 280 >> 2] = 1, e = 0;
											break A;
										}
										if ((0 | h(A, 6)) == (0 | r)) {
											l[f + 296 >> 2] = 12464, l[f + 276 >> 2] = 36, l[f + 280 >> 2] = 1, e = 0;
											break A;
										}
										mr(11098, 3604, 154), b();
									}
									e = 0, l[f + 264 >> 2] = 0;
								}
								for (i = r << e, t = 1 + (A >>> 15 | 0) >>> 1 | 0, r = (r << (14 | e) >>> 0) / (A >>> 0) << 2, A = A << 16 >> 16; e = r, r = r + 1 | 0, (0 | i) > ((h(A, e >> 16) + h(e, t) | 0) + (h(A, 65535 & e) >> 16) | 0););
								return l[f + 272 >> 2] = e, 0;
							}
							mr(11098, 3604, 101), b();
						}
						mr(11098, 3604, 94), b();
					}
					function Ve(e, r) {
						var A = 0, i = 0, f = 0, t = 0, n = 0, a = 0, o = 0, s = 0, c = 0, u = 0, g = 0;
						if (r >>> 0 > 1) {
							e: {
								if ((c = r - 1 | 0) >>> 0 >= 256) {
									if (r = ((a = l[e + 28 >> 2]) >>> 0) / ((i = 1 + (A = c >>> (s = 24 - B(c) | 0) | 0) | 0) >>> 0) | 0, l[e + 36 >> 2] = r, n = (f = l[e + 32 >> 2]) - (i = h(r, A - (u = i >>> 0 >= (t = i - (o = 1 + ((f >>> 0) / (r >>> 0) | 0) | 0) | 0) >>> 0 ? t : 0) | 0)) | 0, l[e + 32 >> 2] = n, A = A >>> 0 < o >>> 0 ? a - i | 0 : r, l[e + 28 >> 2] = A, A >>> 0 <= 8388608) for (i = l[e + 24 >> 2], a = l[e + 40 >> 2], f = l[e + 20 >> 2], g = l[e + 4 >> 2]; o = A << 8, l[e + 28 >> 2] = o, f = f + 8 | 0, l[e + 20 >> 2] = f, r = 0, i >>> 0 < g >>> 0 && (t = i + 1 | 0, l[e + 24 >> 2] = t, r = k[l[e >> 2] + i | 0], i = t), l[e + 40 >> 2] = r, n = 255 ^ ((a << 8 | r) >>> 1 & 255 | n << 8 & 2147483392), l[e + 32 >> 2] = n, t = A >>> 0 < 32769, a = r, A = o, t;);
									if (o = u << s, n = l[e + 12 >> 2], s >>> 0 <= (r = l[e + 16 >> 2]) >>> 0) f = r;
									else for (A = l[e + 8 >> 2], i = l[e + 4 >> 2]; i >>> 0 > A >>> 0 ? (A = A + 1 | 0, l[e + 8 >> 2] = A, t = k[l[e >> 2] + (i - A | 0) | 0]) : t = 0, n |= t << r, a = (0 | r) < 17, r = f = r + 8 | 0, a;);
									if (l[e + 16 >> 2] = f - s, l[e + 12 >> 2] = n >>> s, l[e + 20 >> 2] = s + l[e + 20 >> 2], c >>> 0 >= (s = o | ~(-1 << s) & n) >>> 0) break e;
									return l[e + 44 >> 2] = 1, c;
								}
								if (A = ((a = l[e + 28 >> 2]) >>> 0) / (r >>> 0) | 0, l[e + 36 >> 2] = A, n = (f = l[e + 32 >> 2]) - (i = h(A, (-1 ^ (s = r >>> 0 >= (i = r - (o = 1 + ((f >>> 0) / (A >>> 0) | 0) | 0) | 0) >>> 0 ? i : 0)) + r | 0)) | 0, l[e + 32 >> 2] = n, A = r >>> 0 > o >>> 0 ? A : a - i | 0, l[e + 28 >> 2] = A, !(A >>> 0 > 8388608)) for (i = l[e + 24 >> 2], a = l[e + 40 >> 2], f = l[e + 20 >> 2], c = l[e + 4 >> 2]; o = A << 8, l[e + 28 >> 2] = o, f = f + 8 | 0, l[e + 20 >> 2] = f, r = 0, i >>> 0 < c >>> 0 && (t = i + 1 | 0, l[e + 24 >> 2] = t, r = k[l[e >> 2] + i | 0], i = t), l[e + 40 >> 2] = r, n = 255 ^ ((a << 8 | r) >>> 1 & 255 | n << 8 & 2147483392), l[e + 32 >> 2] = n, t = A >>> 0 < 32769, a = r, A = o, t;);
							}
							return s;
						}
						mr(8637, 3902, 203), b();
					}
					function Xe(e, r) {
						var A, i = 0, f = 0, t = 0, n = 0, o = 0, s = 0, c = P(0), u = 0, b = 0, k = 0;
						if (A = t = O - 304 | 0, O = t, (0 | (o = l[e + 4576 >> 2])) != (0 | r) || (i = 0, l[e + 4560 >> 2] != l[e + 4556 >> 2])) if (o) {
							if (s = e + 7180 | 0, f = t, k = h(l[e + 4580 >> 2], 10) + 5 | 0, t = h(k, o), o = h(r, k), O = n = f - (15 + (((0 | t) > (0 | o) ? t : o) << 1) & -16) | 0, !((0 | t) <= 0) && (1 & (i = t) && (u = ((i = t - 1 | 0) << 1) + n | 0, c = NA(d[(i << 2) + s >> 2]), f = (0 | (f = P(p(c)) < P(2147483648) ? ~~c : -2147483648)) <= -32768 ? -32768 : f, a[u >> 1] = (0 | f) >= 32767 ? 32767 : f), 1 != (0 | t))) for (; u = ((b = i - 1 | 0) << 1) + n | 0, c = NA(d[(b << 2) + s >> 2]), f = (0 | (f = P(p(c)) < P(2147483648) ? ~~c : -2147483648)) <= -32768 ? -32768 : f, a[u >> 1] = (0 | f) >= 32767 ? 32767 : f, u = ((i = i - 2 | 0) << 1) + n | 0, c = NA(d[(i << 2) + s >> 2]), f = (0 | (f = P(p(c)) < P(2147483648) ? ~~c : -2147483648)) <= -32768 ? -32768 : f, a[u >> 1] = (0 | f) >= 32767 ? 32767 : f, b >>> 0 > 1;);
							if (f = 0, b = Re(A, h(a[e + 4576 >> 1], 1e3), l[e + 4556 >> 2], 0), k = h(k, l[e + 4556 >> 2] / 1e3 | 0), O = i = n - (15 + (k << 1) & -16) | 0, b = (u = Ir(A, i, n, t) + b | 0) + Re(t = e + 5776 | 0, l[e + 4556 >> 2], h(r << 16 >> 16, 1e3), 1) | 0, t = Ir(t, n, i, k), !((0 | o) <= 0)) {
								if (r = 3 & (i = o)) for (; d[((i = i - 1 | 0) << 2) + s >> 2] = a[(i << 1) + n >> 1], (0 | r) != (0 | (f = f + 1 | 0)););
								if (!(o >>> 0 < 4)) for (; d[((r = i - 1 | 0) << 2) + s >> 2] = a[(r << 1) + n >> 1], d[((r = i - 2 | 0) << 2) + s >> 2] = a[(r << 1) + n >> 1], d[((r = i - 3 | 0) << 2) + s >> 2] = a[(r << 1) + n >> 1], d[((i = i - 4 | 0) << 2) + s >> 2] = a[(i << 1) + n >> 1], r >>> 0 > 1;);
							}
							i = t + b | 0;
						} else i = Re(e + 5776 | 0, l[e + 4556 >> 2], h(r, 1e3), 1);
						return l[e + 4560 >> 2] = l[e + 4556 >> 2], O = A + 304 | 0, i;
					}
					function Ye(e, r, A, i, f, t, n, a, o, s, c, u) {
						var b, k, g, v, w, p, B = 0, C = 0, m = 0, Q = 0;
						p = B = O, w = l[e + 8 >> 2], k = l[e + 4 >> 2], C = l[e + 44 >> 2], O = B = B - (15 + ((b = C << s) << 2) & -16) | 0, v = l[e + 36 >> 2] - (o ? 0 : s) | 0, g = 1 << s, s = o ? g : 1, C = o ? C : b;
						e: if (1 != (0 | n) | 2 != (0 | a)) if (2 == (0 | n) & 1 == (0 | a)) {
							if (n = l[A >> 2], zr(e, r, B, i, f, t, g, c, u), zr(e, a = (b << 2) + r | 0, r = n + ((0 | k) / 2 << 2) | 0, (w << 2) + i | 0, f, t, g, c, u), !((0 | b) <= 0)) {
								if (o = 0, 1 != (0 | b)) for (f = -2 & b, n = 0; d[(t = (i = o << 2) + B | 0) >> 2] = P(d[t >> 2] * P(.5)) + P(d[r + i >> 2] * P(.5)), d[(t = (i |= 4) + B | 0) >> 2] = P(d[t >> 2] * P(.5)) + P(d[r + i >> 2] * P(.5)), o = o + 2 | 0, (0 | f) != (0 | (n = n + 2 | 0)););
								1 & b && (d[(f = (i = o << 2) + B | 0) >> 2] = P(d[f >> 2] * P(.5)) + P(d[r + i >> 2] * P(.5)));
							}
							if (!((0 | s) <= 0)) for (r = e - -64 | 0, o = 0; Oe(r, B + (o << 2) | 0, l[A >> 2] + (h(o, C) << 2) | 0, l[e + 60 >> 2], k, v, s), (0 | s) != (0 | (o = o + 1 | 0)););
						} else for (a = (0 | a) <= 1 ? 1 : a, m = e - -64 | 0, n = 0;;) {
							if (zr(e, (h(n, b) << 2) + r | 0, B, (h(n, w) << 2) + i | 0, f, t, g, c, u), (0 | s) > 0) for (Q = (n << 2) + A | 0, o = 0; Oe(m, B + (o << 2) | 0, l[Q >> 2] + (h(o, C) << 2) | 0, l[e + 60 >> 2], k, v, s), (0 | s) != (0 | (o = o + 1 | 0)););
							if ((0 | a) == (0 | (n = n + 1 | 0))) break;
						}
						else {
							if (zr(e, r, B, i, f, t, g, c, u), r = Ke(l[A + 4 >> 2] + ((0 | k) / 2 << 2) | 0, B, b << 2), (0 | s) <= 0) break e;
							for (i = e - -64 | 0, o = 0; Oe(i, r + (o << 2) | 0, l[A >> 2] + (h(o, C) << 2) | 0, l[e + 60 >> 2], k, v, s), (0 | s) != (0 | (o = o + 1 | 0)););
							if ((0 | s) <= 0) break e;
							for (r = e - -64 | 0, o = 0; Oe(r, B + (o << 2) | 0, l[A + 4 >> 2] + (h(o, C) << 2) | 0, l[e + 60 >> 2], k, v, s), (0 | s) != (0 | (o = o + 1 | 0)););
						}
						O = p;
					}
					function xe(e, r, A, i) {
						var f = 0, t = 0, n = 0, a = 0, o = 0, s = 0, c = 0, u = 0;
						if (l[(f = i << 2) + r >> 2] = 65536, l[A + f >> 2] = 65536, f = 0, !((0 | i) <= 0)) {
							for (; a = ((-1 ^ f) + i << 2) + e | 0, n = (i + f << 2) + e | 0, l[(t = f << 2) + r >> 2] = 0 - (l[a >> 2] + l[n >> 2] | 0), l[A + t >> 2] = l[n >> 2] - l[a >> 2], (0 | (f = f + 1 | 0)) != (0 | i););
							if (!((0 | i) <= 0)) {
								if (1 & (f = i) && (n = t = (e = (f = i - 1 | 0) << 2) + r | 0, a = l[t >> 2], t = i << 2, l[n >> 2] = a - l[t + r >> 2], l[(e = e + A | 0) >> 2] = l[e >> 2] + l[A + t >> 2]), 1 != (0 | i)) for (; n = f << 2, l[(e = (t = (a = f - 1 | 0) << 2) + r | 0) >> 2] = l[e >> 2] - l[n + r >> 2], l[(t = A + t | 0) >> 2] = l[t >> 2] + l[A + n >> 2], l[(o = (n = (f = f - 2 | 0) << 2) + r | 0) >> 2] = l[o >> 2] - l[e >> 2], l[(e = A + n | 0) >> 2] = l[e >> 2] + l[t >> 2], a >>> 0 > 1;);
								if (!((0 | i) < 2)) {
									for (t = i - 1 | 0, u = i - 3 | 0, n = (s = (i << 2) + r | 0) - 8 | 0, a = 0, f = 2;;) {
										if (e = f, !((0 | i) <= (0 | f)) && ((f = i) - a & 1 && (l[n >> 2] = l[n >> 2] - l[s >> 2], f = t), (0 | a) != (0 | u))) for (; o = r + (o = f << 2) | 0, l[(c = ((f = f - 2 | 0) << 2) + r | 0) >> 2] = l[c >> 2] - l[o >> 2], l[(c = o - 12 | 0) >> 2] = l[c >> 2] - l[o - 4 >> 2], (0 | e) < (0 | f););
										if (l[(o = (f = (e << 2) + r | 0) - 8 | 0) >> 2] = l[o >> 2] - (l[f >> 2] << 1), a = a + 1 | 0, f = e + 1 | 0, (0 | e) == (0 | i)) break;
									}
									for (r = i - 1 | 0, o = i - 3 | 0, a = (u = (i << 2) + A | 0) - 8 | 0, t = 0, f = 2;;) {
										if (e = f, !((0 | i) <= (0 | f)) && ((f = i) - t & 1 && (l[a >> 2] = l[a >> 2] - l[u >> 2], f = r), (0 | t) != (0 | o))) for (; n = A + (n = f << 2) | 0, l[(s = ((f = f - 2 | 0) << 2) + A | 0) >> 2] = l[s >> 2] - l[n >> 2], l[(s = n - 12 | 0) >> 2] = l[s >> 2] - l[n - 4 >> 2], (0 | e) < (0 | f););
										if (l[(n = (f = (e << 2) + A | 0) - 8 | 0) >> 2] = l[n >> 2] - (l[f >> 2] << 1), t = t + 1 | 0, f = e + 1 | 0, (0 | e) == (0 | i)) break;
									}
								}
							}
						}
					}
					function Oe(e, r, A, i, f, t, n) {
						var o, s = 0, c = 0, u = 0, b = 0, k = P(0), g = P(0), v = P(0), w = P(0), p = 0, B = 0, C = 0, m = P(0), Q = P(0), D = 0, y = 0;
						if (u = l[e + 24 >> 2], s = l[e >> 2], !((0 | t) <= 0)) {
							if (t >>> 0 >= 8) for (b = -8 & t; u = (u = (((((((s << 1 & -4) + u | 0) + (-4 & s) | 0) + (s >> 3 << 2) | 0) + (s >> 4 << 2) | 0) + (s >> 5 << 2) | 0) + (s >> 6 << 2) | 0) + (s >> 7 << 2) | 0) + ((s >>= 8) << 2) | 0, (0 | b) != (0 | (c = c + 8 | 0)););
							if (b = 7 & t) for (c = 0; u = ((s >>= 1) << 2) + u | 0, (0 | b) != (0 | (c = c + 1 | 0)););
						}
						if (c = (f << 1 & -4) + A | 0, o = l[8 + ((t << 2) + e | 0) >> 2], (0 | s) <= 3) le(o, c);
						else {
							for (D = (0 | (b = s >> 2)) <= 1 ? 1 : b, e = 0, B = (h((p = s >> 1) - 1 | 0, n) << 2) + r | 0, t = l[o + 44 >> 2], y = 0 - (n <<= 1) << 2; C = (a[t >> 1] << 3) + c | 0, v = d[r >> 2], w = d[(e << 2) + u >> 2], k = d[(e + b << 2) + u >> 2], g = d[B >> 2], d[C >> 2] = P(v * w) - P(k * g), d[C + 4 >> 2] = P(g * w) + P(v * k), t = t + 2 | 0, B = B + y | 0, r = (n << 2) + r | 0, (0 | D) != (0 | (e = e + 1 | 0)););
							if (le(o, c), !((0 | s) < 4)) for (r = (0 | (e = b + 1 >> 1)) <= 1 ? 1 : e, e = (p << 2) + c | 0, s = 0; v = d[(t = e - 4 | 0) >> 2], w = d[(e = e - 8 | 0) >> 2], k = d[c + 4 >> 2], g = d[(s << 2) + u >> 2], m = d[c >> 2], Q = d[(s + b << 2) + u >> 2], d[c >> 2] = P(k * g) + P(m * Q), d[t >> 2] = P(k * Q) - P(g * m), k = d[((t = -1 ^ s) + b << 2) + u >> 2], g = d[(t + p << 2) + u >> 2], d[e >> 2] = P(v * k) + P(w * g), d[c + 4 >> 2] = P(v * g) - P(k * w), c = c + 8 | 0, (0 | r) != (0 | (s = s + 1 | 0)););
						}
						if ((0 | f) >= 2) for (e = (0 | f) / 2 | 0, s = (r = f << 2) + A | 0, u = r + i | 0, c = 0; v = d[(u = u - 4 | 0) >> 2], w = d[A >> 2], k = d[(s = s - 4 | 0) >> 2], g = d[i >> 2], d[A >> 2] = P(v * w) - P(k * g), d[s >> 2] = P(g * w) + P(k * v), i = i + 4 | 0, A = A + 4 | 0, (0 | e) != (0 | (c = c + 1 | 0)););
					}
					function Ue(e, r, A, i, f, t, n, a, o, s, c) {
						var u = 0, b = P(0), l = P(0), k = P(0), g = P(0), v = P(0), w = 0, p = 0, B = 0, C = 0, m = P(0), Q = P(0), D = P(0), y = P(0), I = 0, E = P(0), z = P(0), Z = P(0);
						e: {
							if (!(t != P(0) | n != P(0))) {
								if ((0 | e) == (0 | r)) break e;
								vr(e, r, f << 2);
								return;
							}
							if (w = -2 - (u = (0 | i) <= 15 ? 15 : i) | 0, p = -1 ^ u, B = 1 - u | 0, C = 0 - u | 0, i = h(o, 12), m = P(d[i + 11800 >> 2] * n), Q = P(d[i + 11796 >> 2] * n), D = P(d[i + 11792 >> 2] * n), (0 | (A = (0 | (i = (0 | A) <= 15 ? 15 : A)) == (0 | u) && t == n ? (0 | a) != (0 | o) ? c : 0 : c)) > 0) {
								for (a = h(a, 12), E = P(d[a + 11800 >> 2] * t), z = P(d[a + 11796 >> 2] * t), Z = P(d[a + 11792 >> 2] * t), b = d[(B << 2) + r >> 2], l = d[(C << 2) + r >> 2], k = d[(p << 2) + r >> 2], y = d[(w << 2) + r >> 2], c = 0; t = d[(a = c << 2) + s >> 2], g = P(t * t), v = P(P(1) - g), t = d[8 + ((c - u << 2) + r | 0) >> 2], o = (c - i << 2) + r | 0, d[e + a >> 2] = P(P(m * g) * P(y + t)) + P(P(P(Q * g) * P(b + k)) + P(P(P(D * g) * l) + P(P(P(E * v) * P(d[o + 8 >> 2] + d[o - 8 >> 2])) + P(P(P(z * v) * P(d[o + 4 >> 2] + d[o - 4 >> 2])) + P(P(P(Z * v) * d[o >> 2]) + d[r + a >> 2]))))), y = k, k = l, l = b, b = t, (0 | A) != (0 | (c = c + 1 | 0)););
								I = A;
							}
							if (n == P(0)) {
								if ((0 | e) == (0 | r)) break e;
								vr(e + (i = A << 2) | 0, r + i | 0, f - A << 2);
								return;
							}
							if (!((0 | (f = f - I | 0)) <= 0)) for (A = e + (i = I << 2) | 0, k = d[(r = r + i | 0) + (w << 2) >> 2], t = d[r + (p << 2) >> 2], b = d[r + (C << 2) >> 2], l = d[r + (B << 2) >> 2], c = 0; e = c << 2, n = d[8 + (r + (c - u << 2) | 0) >> 2], d[e + A >> 2] = P(m * P(k + n)) + P(P(Q * P(t + l)) + P(P(D * b) + d[e + r >> 2])), k = t, t = b, b = l, l = n, (0 | f) != (0 | (c = c + 1 | 0)););
						}
					}
					function Se(e, r, A, i) {
						var f = 0, t = 0, n = 0, a = 0, o = 0, s = 0, c = 0, u = 0;
						e: {
							r: {
								if ((0 | i) > 0) {
									if ((0 | A) <= 0) break r;
									if (A >>> 0 < i >>> 0) break e;
									if (i >>> 0 >= 8) for (s = -8 & i; l[(f << 2) + r >> 2] = f, l[((t = 1 | f) << 2) + r >> 2] = t, l[((t = 2 | f) << 2) + r >> 2] = t, l[((t = 3 | f) << 2) + r >> 2] = t, l[((t = 4 | f) << 2) + r >> 2] = t, l[((t = 5 | f) << 2) + r >> 2] = t, l[((t = 6 | f) << 2) + r >> 2] = t, l[((t = 7 | f) << 2) + r >> 2] = t, f = f + 8 | 0, (0 | s) != (0 | (n = n + 8 | 0)););
									if (n = 7 & i) for (; l[(f << 2) + r >> 2] = f, f = f + 1 | 0, (0 | n) != (0 | (a = a + 1 | 0)););
									if (n = 1, (0 | i) > 1) for (;;) {
										s = l[(n << 2) + e >> 2], f = n;
										A: {
											for (;;) {
												if ((0 | (c = l[(t = (a = f - 1 | 0) << 2) + e >> 2])) <= (0 | s)) break A;
												if (l[(o = f << 2) + e >> 2] = c, l[r + o >> 2] = l[r + t >> 2], t = (0 | f) > 1, f = a, !t) break;
											}
											f = 0;
										}
										if (l[(f <<= 2) + e >> 2] = s, l[r + f >> 2] = n, (0 | (n = n + 1 | 0)) == (0 | i)) break;
									}
									if ((0 | A) > (0 | i)) for (s = i - 2 | 0, c = ((i << 2) + e | 0) - 4 | 0, a = i;;) {
										if ((0 | (t = l[(a << 2) + e >> 2])) < l[c >> 2]) {
											n = f = s;
											A: if (!((0 | i) < 2)) for (;;) {
												if ((0 | (o = l[(n = f << 2) + e >> 2])) <= (0 | t)) {
													n = f;
													break A;
												}
												if (l[(u = n + 4 | 0) + e >> 2] = o, l[r + u >> 2] = l[r + n >> 2], n = -1, o = (0 | f) > 0, f = f - 1 | 0, !o) break;
											}
											l[(f = 4 + (n << 2) | 0) + e >> 2] = t, l[r + f >> 2] = a;
										}
										if ((0 | (a = a + 1 | 0)) == (0 | A)) break;
									}
									return;
								}
								mr(10250, 3383, 51), b();
							}
							mr(10226, 3383, 52), b();
						}
						mr(5834, 3383, 53), b();
					}
					function Je(e) {
						var r = 0, A = 0, i = 0, f = 0, t = 0, n = 0, a = 0, b = 0;
						u(+e), r = 0 | o(1), o(0);
						e: {
							if ((f = r >>> 20 & 2047) - 969 >>> 0 >= 63) {
								if (f >>> 0 < 969) return e + 1;
								if (u(+e), r = 0 | o(1), i = 0 | o(0), !(f >>> 0 < 1033)) {
									if (A = 0, !i & -1048576 == (0 | r)) break e;
									if (f >>> 0 >= 2047) return e + 1;
									if ((0 | r) > 0 | (0 | r) >= 0) return w[8 + (r = O - 16 | 0) >> 3] = 3105036184601418e216, 3105036184601418e216 * w[r + 8 >> 3];
									if (!(r >>> 0 < 3230714880)) return w[8 + (r = O - 16 | 0) >> 3] = 12882297539194267e-247, 12882297539194267e-247 * w[r + 8 >> 3];
								}
								f = !(i << 1) & -2129002496 == (0 | (r = r << 1 | i >>> 31)) | r >>> 0 < 2165964800 ? f : 0;
							}
							if (n = (A = (e -= (t = (A = w[6023]) + e) - A) * e) * A * (e * w[6028] + w[6027]), A *= e * w[6026] + w[6025], e *= w[6024], u(+t), o(1), b = 0 | o(0), e = n + (A + (e + w[48232 + (i = b << 4 & 2032) >> 3])), a = l[(i = i + 48240 | 0) >> 2], r = (b << 13) + (r = l[i + 4 >> 2]) | 0, r = (i = (i = a) + (a = 0) | 0) >>> 0 < a >>> 0 ? r + 1 | 0 : r, !f) return -2147483648 & b ? (s(0, 0 | i), s(1, r + 1071644672 | 0), (e = (t = (A = +c()) * e) + A) < 1 && (l[8 + (r = O - 16 | 0) >> 2] = 0, l[r + 12 >> 2] = 1048576, w[r + 8 >> 3] = 22250738585072014e-324 * w[r + 8 >> 3], e = 0 == (e = (n = e + 1) + (t + (A - e) + (e + (1 - n))) + -1) ? 0 : e), e *= 22250738585072014e-324) : (s(0, 0 | i), s(1, r + -1048576 | 0), e = (A = +c()) * e + A, e += e), e;
							s(0, 0 | i), s(1, 0 | r), A = (A = +c()) * e + A;
						}
						return A;
					}
					function Ke(e, r, A) {
						var i, f = 0, t = 0;
						if (A >>> 0 >= 512) return V(0 | e, 0 | r, 0 | A), e;
						i = e + A | 0;
						e: if (3 & (e ^ r)) if (i >>> 0 < 4) A = e;
						else if ((f = i - 4 | 0) >>> 0 < e >>> 0) A = e;
						else for (A = e; n[0 | A] = k[0 | r], n[A + 1 | 0] = k[r + 1 | 0], n[A + 2 | 0] = k[r + 2 | 0], n[A + 3 | 0] = k[r + 3 | 0], r = r + 4 | 0, f >>> 0 >= (A = A + 4 | 0) >>> 0;);
						else {
							r: if (3 & e) if (A) for (A = e;;) {
								if (n[0 | A] = k[0 | r], r = r + 1 | 0, !(3 & (A = A + 1 | 0))) break r;
								if (!(A >>> 0 < i >>> 0)) break;
							}
							else A = e;
							else A = e;
							if (!((f = -4 & i) >>> 0 < 64 || (t = f + -64 | 0) >>> 0 < A >>> 0)) for (; l[A >> 2] = l[r >> 2], l[A + 4 >> 2] = l[r + 4 >> 2], l[A + 8 >> 2] = l[r + 8 >> 2], l[A + 12 >> 2] = l[r + 12 >> 2], l[A + 16 >> 2] = l[r + 16 >> 2], l[A + 20 >> 2] = l[r + 20 >> 2], l[A + 24 >> 2] = l[r + 24 >> 2], l[A + 28 >> 2] = l[r + 28 >> 2], l[A + 32 >> 2] = l[r + 32 >> 2], l[A + 36 >> 2] = l[r + 36 >> 2], l[A + 40 >> 2] = l[r + 40 >> 2], l[A + 44 >> 2] = l[r + 44 >> 2], l[A + 48 >> 2] = l[r + 48 >> 2], l[A + 52 >> 2] = l[r + 52 >> 2], l[A + 56 >> 2] = l[r + 56 >> 2], l[A + 60 >> 2] = l[r + 60 >> 2], r = r - -64 | 0, t >>> 0 >= (A = A - -64 | 0) >>> 0;);
							if (A >>> 0 >= f >>> 0) break e;
							for (; l[A >> 2] = l[r >> 2], r = r + 4 | 0, f >>> 0 > (A = A + 4 | 0) >>> 0;);
						}
						if (A >>> 0 < i >>> 0) for (; n[0 | A] = k[0 | r], r = r + 1 | 0, (0 | i) != (0 | (A = A + 1 | 0)););
						return e;
					}
					function qe(e, r, A) {
						var i, f = P(0), t = 0, n = 0, a = P(0), o = P(0), s = 0, c = P(0), u = 0, b = 0, l = 0, k = 0, g = 0, v = 0;
						c = d[r >> 2], i = hr(e, 0, A << 2);
						e: if (d[r >> 2] > P(1000000013351432e-25)) for (g = (0 | A) > 0 ? A : 0, u = 1;;) {
							if ((0 | (e = b)) == (0 | g)) break e;
							if (e) {
								if (b = 1 & e, 1 != (0 | e)) for (k = -2 & e, f = P(0), A = 0, t = 0; f = P(P(d[((l = 1 | A) << 2) + i >> 2] * d[(e - l << 2) + r >> 2]) + P(P(d[(A << 2) + i >> 2] * d[(e - A << 2) + r >> 2]) + f)), A = A + 2 | 0, (0 | k) != (0 | (t = t + 2 | 0)););
								else f = P(0), A = 0;
								b && (f = P(P(d[(A << 2) + i >> 2] * d[(e - A << 2) + r >> 2]) + f));
							} else f = P(0);
							if (f = P(P(-P(f + d[((b = e + 1 | 0) << 2) + r >> 2])) / c), d[(e << 2) + i >> 2] = f, e) {
								if (k = 1 & (t = (A = u >>> 1 | 0) >>> 0 <= 1 ? 1 : A), A = 0, u >>> 0 >= 4) for (l = 2147483646 & t, t = 0; a = d[(s = (n = A << 2) + i | 0) >> 2], v = s, o = d[(s = (e + (-1 ^ A) << 2) + i | 0) >> 2], d[v >> 2] = P(f * o) + a, d[s >> 2] = o + P(f * a), a = d[(n = (4 | n) + i | 0) >> 2], s = n, o = d[(n = ((e - A << 2) + i | 0) - 8 | 0) >> 2], d[s >> 2] = P(f * o) + a, d[n >> 2] = o + P(f * a), A = A + 2 | 0, (0 | l) != (0 | (t = t + 2 | 0)););
								k && (a = d[(t = (A << 2) + i | 0) >> 2], o = d[(e = (e + (-1 ^ A) << 2) + i | 0) >> 2], d[t >> 2] = P(f * o) + a, d[e >> 2] = o + P(f * a));
							}
							if (u = u + 1 | 0, (c = P(c - P(P(f * f) * c))) <= P(d[r >> 2] * P(.0010000000474974513))) break;
						}
					}
					function _e(e) {
						var r = 0, A = 0, i = 0, f = 0, t = 0, n = 0, a = 0, b = 0;
						u(+e), r = 0 | o(1), o(0);
						e: {
							if ((r = r >>> 20 & 2047) - 969 >>> 0 < 63) b = r;
							else {
								if (r >>> 0 < 969) return e + 1;
								if (!(r >>> 0 < 1033)) {
									if (u(+e), i = 0 | o(1), A = 0, !(0 | o(0)) & -1048576 == (0 | i)) break e;
									return r >>> 0 >= 2047 ? e + 1 : (0 | i) < 0 ? (w[8 + (r = O - 16 | 0) >> 3] = 12882297539194267e-247, 12882297539194267e-247 * w[r + 8 >> 3]) : (w[8 + (r = O - 16 | 0) >> 3] = 3105036184601418e216, 3105036184601418e216 * w[r + 8 >> 3]);
								}
							}
							if (A = w[6016], t = (A = (e = (A = (f = w[6015] * e + A) - A) * w[6018] + (A * w[6017] + e)) * e) * A * (e * w[6022] + w[6021]), A *= e * w[6020] + w[6019], u(+f), o(1), a = 0 | o(0), e = t + (A + (w[48232 + (i = a << 4 & 2032) >> 3] + e)), n = l[(i = i + 48240 | 0) >> 2], r = (a << 13) + (r = l[i + 4 >> 2]) | 0, r = (i = (i = n) + (n = 0) | 0) >>> 0 < n >>> 0 ? r + 1 | 0 : r, !b) return -2147483648 & a ? (s(0, 0 | i), s(1, r + 1071644672 | 0), (e = (f = (A = +c()) * e) + A) < 1 && (l[8 + (r = O - 16 | 0) >> 2] = 0, l[r + 12 >> 2] = 1048576, w[r + 8 >> 3] = 22250738585072014e-324 * w[r + 8 >> 3], e = 0 == (e = (t = e + 1) + (f + (A - e) + (e + (1 - t))) + -1) ? 0 : e), e *= 22250738585072014e-324) : (s(0, 0 | i), s(1, r - 1058013184 | 0), e = 5486124068793689e288 * ((A = +c()) * e + A)), e;
							s(0, 0 | i), s(1, 0 | r), A = (A = +c()) * e + A;
						}
						return A;
					}
					function $e(e, r, A, i, f, t, n, a, o) {
						var s, c = P(0), u = 0, b = 0, l = 0, k = 0, g = 0;
						s = (0 | f) / (0 | (u = 48e3 / (0 | o) | 0)) | 0;
						e: if (1 == (0 | n)) {
							if (!((0 | s) <= 0)) {
								if (o = 0, 1 != (0 | s)) for (g = -2 & s, f = 0; b = o << 2, c = d[(h(o, u) << 2) + a >> 2], c = P(c * c), d[b + r >> 2] = d[e + b >> 2] * P(P(c * i) + P(P(P(1) - c) * A)), k = (b = 1 | o) << 2, c = d[(h(u, b) << 2) + a >> 2], c = P(c * c), d[k + r >> 2] = d[e + k >> 2] * P(P(c * i) + P(P(P(1) - c) * A)), o = o + 2 | 0, (0 | g) != (0 | (f = f + 2 | 0)););
								1 & s && (f = o << 2, c = d[(h(o, u) << 2) + a >> 2], c = P(c * c), d[f + r >> 2] = d[e + f >> 2] * P(P(c * i) + P(P(P(1) - c) * A)));
							}
						} else {
							if (o = 0, (0 | s) <= 0) break e;
							for (; f = o << 3, c = d[(h(o, u) << 2) + a >> 2], c = P(c * c), c = P(P(c * i) + P(P(P(1) - c) * A)), d[f + r >> 2] = d[e + f >> 2] * c, d[(f |= 4) + r >> 2] = d[e + f >> 2] * c, (0 | s) != (0 | (o = o + 1 | 0)););
						}
						for (u = (0 | n) <= 1 ? 1 : n, f = 0, a = s + 1 | 0, g = h(n, s), b = t - s & 1, k = (0 - t | 0) == (-1 ^ s);;) {
							if (!((0 | t) <= (0 | s) || (o = s, b && (d[(o = f + g << 2) + r >> 2] = d[e + o >> 2] * i, o = a), k))) for (; l = h(n, o) + f << 2, d[l + r >> 2] = d[e + l >> 2] * i, l = h(o + 1 | 0, n) + f << 2, d[l + r >> 2] = d[e + l >> 2] * i, (0 | (o = o + 2 | 0)) != (0 | t););
							if ((0 | u) == (0 | (f = f + 1 | 0))) break;
						}
					}
					function er(e, r, A, i) {
						var f = 0, t = 0, n = 0, o = 0, s = 0, c = 0, u = 0, b = 0, k = 0, g = 0, v = 0, d = 0;
						if (o = 31 - (k = B(i)) | 0, !((0 | (f = i)) < 2)) {
							if (g = 1 & (t = 1 + ((f = i - 2 | 0) >>> 1 | 0) | 0), f >>> 0 < 2) t = 0, f = i;
							else for (u = -2 & t, t = 0, f = i; b = a[(6 | (s = t << 1)) + A >> 1], v = h(b, b), b = a[(4 | s) + A >> 1], c = f, f = a[(2 | s) + A >> 1], d = h(f, f), f = a[A + s >> 1], f = (v + h(b, b) >>> o) + (c + (d + h(f, f) >>> o | 0)) | 0, t = t + 4 | 0, (0 | u) != (0 | (n = n + 2 | 0)););
							n = -2 & i, g && (c = f, t = a[(2 | (f = t << 1)) + A >> 1], f = a[A + f >> 1], f = c + (h(t, t) + h(f, f) >>> o | 0) | 0);
						}
						if ((0 | i) > (0 | n) && (c = f, f = a[(n << 1) + A >> 1], f = c + (h(f, f) >>> o | 0) | 0), n = 0, o = (0 | (f = 34 - (k + B(f) | 0) | 0)) > 0 ? f : 0, f = 0, !((0 | i) < 2)) {
							if (k = 1 & (t = 1 + ((f = i - 2 | 0) >>> 1 | 0) | 0), f >>> 0 < 2) f = 0, t = 0;
							else for (g = -2 & t, f = 0, t = 0; u = a[(6 | (s = t << 1)) + A >> 1], b = h(u, u), u = a[(4 | s) + A >> 1], c = f, f = a[(2 | s) + A >> 1], v = h(f, f), f = a[A + s >> 1], f = (b + h(u, u) >>> o) + (c + (v + h(f, f) >>> o | 0)) | 0, t = t + 4 | 0, (0 | g) != (0 | (n = n + 2 | 0)););
							n = -2 & i, k && (c = f, t = a[(2 | (f = t << 1)) + A >> 1], f = a[A + f >> 1], f = c + (h(t, t) + h(f, f) >>> o | 0) | 0);
						}
						(0 | i) > (0 | n) && (A = a[(n << 1) + A >> 1], f = (h(A, A) >>> o | 0) + f | 0), l[r >> 2] = o, l[e >> 2] = f;
					}
					function rr(e, r, A) {
						var i, f = 0, t = 0, n = 0, a = 0, o = 0, s = 0, c = 0, u = 0, l = 0, k = 0;
						O = i = O - 400 | 0;
						e: {
							r: {
								if (A >>> 0 <= 24) {
									if (k = 1 & (o = A + 1 | 0), A) break r;
									break e;
								}
								mr(6220, 4169, 44), b();
							}
							for (o &= -2; l = (n << 4) + i | 0, f = +d[(n << 2) + r >> 2], w[l >> 3] = f, w[l + 8 >> 3] = f, a = ((l = 1 | n) << 4) + i | 0, f = +d[(l << 2) + r >> 2], w[a >> 3] = f, w[a + 8 >> 3] = f, n = n + 2 | 0, (0 | o) != (0 | (t = t + 2 | 0)););
						}
						if (k && (o = (n << 4) + i | 0, f = +d[(n << 2) + r >> 2], w[o >> 3] = f, w[o + 8 >> 3] = f), (0 | A) > 0) for (r = 0, k = 0 - A | 0, o = A;;) {
							if (t = r, s = (r << 2) + e | 0, r = r + 1 | 0, f = w[i + 8 >> 3], f = -w[(r << 4) + i >> 3] / (f > 9999999717180685e-25 ? f : 9999999717180685e-25), d[s >> 2] = f, !((0 | A) <= (0 | t))) {
								if (n = 0, (0 | k) != (-1 ^ t)) for (l = -2 & o, t = 0; c = w[(a = (r + n << 4) + i | 0) >> 3], s = a, u = w[8 + (a = (n << 4) + i | 0) >> 3], w[s >> 3] = u * f + c, w[a + 8 >> 3] = u + c * f, s = ((a = 1 | n) + r << 4) + i | 0, c = w[8 + (a = (a << 4) + i | 0) >> 3], u = w[s >> 3], w[s >> 3] = c * f + u, w[a + 8 >> 3] = c + u * f, n = n + 2 | 0, (0 | l) != (0 | (t = t + 2 | 0)););
								1 & o && (c = w[(t = (r + n << 4) + i | 0) >> 3], s = t, u = w[8 + (t = (n << 4) + i | 0) >> 3], w[s >> 3] = u * f + c, w[t + 8 >> 3] = u + c * f);
							}
							if (o = o - 1 | 0, (0 | r) == (0 | A)) break;
						}
						return O = i + 400 | 0, P(w[i + 8 >> 3]);
					}
					function Ar(e, r, A, i) {
						var f, t, n, o = 0, s = 0, c = 0, u = 0, b = 0, k = 0, g = 0;
						for (f = s = O, o = l[e + 268 >> 2], O = s = s - (31 + (o << 2) & -16) | 0, c = l[e + 36 >> 2], l[s + 8 >> 2] = l[e + 32 >> 2], l[s + 12 >> 2] = c, c = l[e + 28 >> 2], l[s >> 2] = l[e + 24 >> 2], l[s + 4 >> 2] = c, t = s + 16 | 0, n = l[e + 272 >> 2];;) {
							if (ar(e, t, A, c = (0 | i) < (0 | o) ? i : o), u = 0, (0 | (k = c << 17)) > 0) for (; g = h(65535 & u, 12) >>> 16 | 0, o = s + (u >> 16 << 1) | 0, o = (0 | (o = ((((((h(a[2 + (b = 12528 + (g << 3) | 0) >> 1], a[o + 2 >> 1]) + h(a[b >> 1], a[o >> 1]) | 0) + h(a[b + 4 >> 1], a[o + 4 >> 1]) | 0) + h(a[b + 6 >> 1], a[o + 6 >> 1]) | 0) + h(a[6 + (b = 12616 + (0 - g << 3) | 0) >> 1], a[o + 8 >> 1]) | 0) + h(a[b + 4 >> 1], a[o + 10 >> 1]) | 0) + h(a[b + 2 >> 1], a[o + 12 >> 1]) | 0) + h(a[b >> 1], a[o + 14 >> 1]) | 0)) <= 1073725439 ? (0 | (o = 1 + (o >> 14) >> 1)) <= -32768 ? -32768 : o : 32767, a[r >> 1] = o, r = r + 2 | 0, (0 | k) > (0 | (u = u + n | 0)););
							if (!((0 | (i = i - c | 0)) > 0)) break;
							u = l[4 + (o = s + (c << 2) | 0) >> 2], l[s >> 2] = l[o >> 2], l[s + 4 >> 2] = u, u = l[o + 12 >> 2], l[s + 8 >> 2] = l[o + 8 >> 2], l[s + 12 >> 2] = u, A = (c << 1) + A | 0, o = l[e + 268 >> 2];
						}
						A = l[4 + (r = s + (c << 2) | 0) >> 2], l[e + 24 >> 2] = l[r >> 2], l[e + 28 >> 2] = A, A = l[r + 12 >> 2], l[e + 32 >> 2] = l[r + 8 >> 2], l[e + 36 >> 2] = A, O = f;
					}
					function ir(e, r, A) {
						var i, f, t, n = 0, a = 0, o = 0, s = 0;
						if (a = r << 4, n = l[(A << 2) + e >> 2], 8 != (0 | A)) {
							if (!((0 | A) <= 0) && (o = r << 20 >> 16, a = 1 + (a >> 15) >> 1, 1 & A ? n = l[((r = A - 1 | 0) << 2) + e >> 2] + ((h(n >> 16, o) + h(n, a) | 0) + (h(65535 & n, o) >> 16) | 0) | 0 : r = A, 1 != (0 | A))) for (; A = l[((s = r - 1 | 0) << 2) + e >> 2] + ((h(n >> 16, o) + h(n, a) | 0) + (h(65535 & n, o) >> 16) | 0) | 0, r = r - 2 | 0, n = ((h(A >> 16, o) + h(A, a) | 0) + (h(65535 & A, o) >> 16) | 0) + l[(r << 2) + e >> 2] | 0, s >>> 0 > 1;);
							return n;
						}
						return r = r << 20 >> 16, A = 1 + (a >> 15) >> 1, n = l[e + 28 >> 2] + ((h(r, n >> 16) + h(A, n) | 0) + (h(r, 65535 & n) >> 16) | 0) | 0, a = l[e >> 2], o = l[e + 4 >> 2], s = l[e + 8 >> 2], i = l[e + 12 >> 2], f = l[e + 16 >> 2], t = l[e + 20 >> 2], e = ((l[e + 24 >> 2] + h(A, n) | 0) + h(r, n >> 16) | 0) + (h(r, 65535 & n) >> 16) | 0, e = ((t + h(e, A) | 0) + h(r, e >> 16) | 0) + (h(r, 65535 & e) >> 16) | 0, e = ((f + h(e, A) | 0) + h(r, e >> 16) | 0) + (h(r, 65535 & e) >> 16) | 0, e = ((i + h(e, A) | 0) + h(r, e >> 16) | 0) + (h(r, 65535 & e) >> 16) | 0, e = ((s + h(e, A) | 0) + h(r, e >> 16) | 0) + (h(r, 65535 & e) >> 16) | 0, e = ((o + h(e, A) | 0) + h(r, e >> 16) | 0) + (h(r, 65535 & e) >> 16) | 0, ((a + h(e, A) | 0) + h(r, e >> 16) | 0) + (h(r, 65535 & e) >> 16) | 0;
					}
					function fr(e) {
						var r = 0, A = 0, i = 0, f = 0, t = 0, n = 0, a = 0, b = 0, l = 0, k = 0;
						if (u(+e), i = 0 | o(1), f = 0 | o(0), r = i >>> 16 | 0, 198911 == (0 | (b = i - 1072562176 | 0)) | b >>> 0 < 198911) return !f & 1072693248 == (0 | i) ? 0 : (k = (e += -1) + (l = (A = e + (A = 134217728 * e) - A) * A * (a = w[6292]))) + ((n = e * (t = e * e)) * (n * (n * (n * w[6302] + (t * w[6301] + (e * w[6300] + w[6299]))) + (t * w[6298] + (e * w[6297] + w[6296]))) + (t * w[6295] + (e * w[6294] + w[6293]))) + ((e - A) * a * (e + A) + (l + (e - k))));
						e: {
							if (r - 32752 >>> 0 <= 4294934559) {
								if (!(2147483647 & i | f)) return w[8 + (f = O - 16 | 0) >> 3] = -1, w[f + 8 >> 3] / 0;
								if (!f & 2146435072 == (0 | i)) break e;
								if (!(!!(32752 & ~r) & r >>> 0 <= 32767)) return (e -= e) / e;
								u(4503599627370496 * e), i = 0 | o(1), f = 0 | o(0), i = i - 54525952 | 0;
							}
							b = r = i - 1072037888 | 0, t = +(r >> 20), r = (r >>> 13 & 127) << 4, n = t * w[6285] + w[r + 50432 >> 3], e = w[r + 50424 >> 3], s(0, f - 0 | 0), s(1, i - ((-1048576 & b) + (f >>> 0 < 0) | 0) | 0), e = (a = n + (e *= +c() - w[r + 52472 >> 3] - w[r + 52480 >> 3])) + (e * (A = e * e) * (A * (e * w[6291] + w[6290]) + (e * w[6289] + w[6288])) + (A * w[6287] + (t * w[6286] + (e + (n - a)))));
						}
						return e;
					}
					function tr(e, r, A, i, f, t) {
						var n, a, o, s, c, u = 0, b = 0, k = 0, g = P(0), v = 0, w = 0, p = P(0);
						for (a = (0 | t) <= 1 ? 1 : t, o = -2 & r, s = 1 & r, n = A - r & 3, c = (-1 ^ r) + A >>> 0 < 3;;) {
							if (!((0 | r) <= 0)) {
								if (k = h(l[e + 8 >> 2], v), t = 0, u = 0, 1 != (0 | r)) for (; g = d[33520 + (t << 2) >> 2], w = (b = t + k << 2) + f | 0, p = P(P(1.4426950408889634 * fr(+d[i + b >> 2])) - g), d[w >> 2] = p, g = d[33520 + ((b = 1 | t) << 2) >> 2], w = (b = k + b << 2) + f | 0, p = P(P(1.4426950408889634 * fr(+d[i + b >> 2])) - g), d[w >> 2] = p, t = t + 2 | 0, (0 | o) != (0 | (u = u + 2 | 0)););
								s && (g = d[33520 + (t << 2) >> 2], w = (t = t + k << 2) + f | 0, p = P(P(1.4426950408889634 * fr(+d[i + t >> 2])) - g), d[w >> 2] = p);
							}
							if (!((0 | r) >= (0 | A))) {
								if (k = h(l[e + 8 >> 2], v), u = 0, t = r, n) for (; l[(t + k << 2) + f >> 2] = -1050673152, t = t + 1 | 0, (0 | n) != (0 | (u = u + 1 | 0)););
								if (!c) for (; l[(u = (t + k << 2) + f | 0) >> 2] = -1050673152, l[u + 4 >> 2] = -1050673152, l[u + 8 >> 2] = -1050673152, l[u + 12 >> 2] = -1050673152, (0 | (t = t + 4 | 0)) != (0 | A););
							}
							if ((0 | a) == (0 | (v = v + 1 | 0))) break;
						}
					}
					function nr(e, r) {
						var A = 0, i = 0, f = 0, t = 0, o = 0, s = 0, c = 0, u = 0, b = 0, g = 0, v = 0, d = 0;
						for (d = 1;;) {
							g = (A << 2) + e | 0, f = h(A, 3) + r | 0, t = 2147483647, A = 0;
							e: {
								r: {
									A: {
										i: {
											for (;;) {
												if (b = A + 1 | 0, u = a[16352 + (A << 1) >> 1], o = a[16352 + (b << 1) >> 1] - u | 0, o = u + (v = (h(65535 & o, 6554) >>> 16 | 0) + h(o >> 16, 6554) | 0) | 0, (i = ((i = (s = l[g >> 2] - o | 0) >> 31) ^ s) - i | 0) >>> 0 >= t >>> 0) {
													A = k[0 | f];
													break e;
												}
												if (n[0 | f] = A, n[f + 1 | 0] = 0, t = h(v, 3) + u | 0, i >>> 0 <= (i = ((c = (s = l[g >> 2] - t | 0) >> 31) ^ s) - c | 0) >>> 0) break r;
												if (n[0 | f] = A, n[f + 1 | 0] = 1, c = h(v, 5) + u | 0, i >>> 0 <= (i = ((o = (s = l[g >> 2] - c | 0) >> 31) ^ s) - o | 0) >>> 0) break A;
												if (n[0 | f] = A, n[f + 1 | 0] = 2, o = h(v, 7) + u | 0, i >>> 0 <= (i = ((t = (s = l[g >> 2] - o | 0) >> 31) ^ s) - t | 0) >>> 0) break e;
												if (n[0 | f] = A, n[f + 1 | 0] = 3, c = h(v, 9) + u | 0, i >>> 0 <= (t = ((t = (u = l[g >> 2] - c | 0) >> 31) ^ u) - t | 0) >>> 0) break i;
												if (n[0 | f] = A, n[f + 1 | 0] = 4, 15 == (0 | (A = b))) break;
											}
											A = 14;
											break e;
										}
										c = o;
										break e;
									}
									c = t;
									break e;
								}
								c = o;
							}
							if (b = (A << 24 >> 24) / 3 | 0, n[f + 2 | 0] = b, n[0 | f] = h(b, -3) + A, l[g >> 2] = c, A = 1, b = d, d = 0, !b) break;
						}
						l[e >> 2] = l[e >> 2] - l[e + 4 >> 2];
					}
					function ar(e, r, A, i) {
						var f = 0, t = 0, n = 0, o = 0, s = 0, c = 0, u = 0, b = 0, k = 0, g = 0, v = 0, d = 0, w = 0, P = 0, p = 0;
						if ((0 | i) > 0) {
							for (o = l[e + 20 >> 2], t = l[e + 16 >> 2], s = l[e + 12 >> 2], c = l[e + 8 >> 2], n = l[e + 4 >> 2], u = l[e >> 2]; v = 32767, k = (b << 2) + r | 0, g = a[(d = b << 1) + A >> 1] << 10, w = (h(65535 & (f = g - u | 0), 1746) >>> 16 | 0) + h(f >> 16, 1746) | 0, u = (h(65535 & (f = (P = u + w | 0) - n | 0), 14986) >>> 16 | 0) + h(f >> 16, 14986) | 0, f = (0 | (c = ((h(65535 & (n = (f = u + n | 0) - c | 0), -26453) >> 16) + h(n >> 16, -26453) | 0) + f | 0)) <= 33553919 ? (0 | (f = 1 + (c >> 9) >> 1)) <= -32768 ? -32768 : f : 32767, a[k >> 1] = f, k = (h(65535 & (f = g - s | 0), 6854) >>> 16 | 0) + h(f >> 16, 6854) | 0, p = (h(65535 & (f = (s = k + s | 0) - t | 0), 25769) >>> 16 | 0) + h(f >> 16, 25769) | 0, (0 | (o = ((h(65535 & (t = (f = p + t | 0) - o | 0), -9994) >> 16) + h(t >> 16, -9994) | 0) + f | 0)) <= 33553919 && (v = (0 | (f = 1 + (o >> 9) >> 1)) <= -32768 ? -32768 : f), c = n + c | 0, n = u + P | 0, u = g + w | 0, o = t + o | 0, t = s + p | 0, s = g + k | 0, a[(d << 1 | 2) + r >> 1] = v, (0 | (b = b + 1 | 0)) != (0 | i););
							l[e + 20 >> 2] = o, l[e + 16 >> 2] = t, l[e + 12 >> 2] = s, l[e + 8 >> 2] = c, l[e + 4 >> 2] = n, l[e >> 2] = u;
						}
					}
					function or(e) {
						var r = 0, A = 0, i = 0, f = 0, t = 0, n = 0, a = 0, b = 0, l = 0, k = 0, g = 0, v = 0, d = 0;
						u(+e), r = 0 | o(1), i = 0 | o(0);
						e: {
							r: {
								A: {
									if (!(((0 | r) > 0 | (0 | r) >= 0) & r >>> 0 > 1048575)) {
										if (!(2147483647 & r | i)) return -1 / (e * e);
										if ((0 | r) > 0 | (0 | r) >= 0) break A;
										return (e - e) / 0;
									}
									if (r >>> 0 > 2146435071) break e;
									if (f = 1072693248, k = -1023, 1072693248 != (0 | r)) {
										f = r;
										break r;
									}
									if (i) break r;
									return 0;
								}
								u(0x40000000000000 * e), r = 0 | o(1), i = 0 | o(0), f = r, k = -1077;
							}
							t = .30102999566361177 * (g = +(((r = f + 614242 | 0) >>> 20 | 0) + k | 0)), s(0, 0 | i), s(1, 1072079006 + (1048575 & r) | 0), e = (b = (a = (A = +c() - 1) / (A + 2)) * a) * b, u(+(A - (n = A * (.5 * A)))), r = 0 | o(1), o(0), s(0, 0), s(1, 0 | r), e = (d = t + (v = .4342944818781689 * (l = +c()))) + (v + (t - d) + (.4342944818781689 * (e = a * (n + (e * (e * (.15313837699209373 * e + .22222198432149784) + .3999999999940942) + b * (e * (e * (.14798198605116586 * e + .1818357216161805) + .2857142874366239) + .6666666666666735))) + (A - l - n)) + (3694239077158931e-28 * g + 25082946711645275e-27 * (e + l))));
						}
						return e;
					}
					function sr(e, r, A, i) {
						var f, t, n, a = 0, o = 0, s = 0, c = 0, u = 0, k = 0, g = 0;
						if (n = a = O, t = h(r, A), O = f = a - (15 + (t << 2) & -16) | 0, (0 | A) > 0) {
							if (i) for (u = -2 & r, k = 1 & r, c = 39240 + (A << 2) | 0, i = 0;;) {
								if (!((0 | r) <= 0)) {
									if (o = h(l[c + (i << 2) >> 2], r), a = 0, s = 0, 1 != (0 | r)) for (; d[(a + o << 2) + f >> 2] = d[(h(A, a) + i << 2) + e >> 2], d[(o + (g = 1 | a) << 2) + f >> 2] = d[(h(A, g) + i << 2) + e >> 2], a = a + 2 | 0, (0 | u) != (0 | (s = s + 2 | 0)););
									k && (d[(a + o << 2) + f >> 2] = d[(h(A, a) + i << 2) + e >> 2]);
								}
								if ((0 | (i = i + 1 | 0)) == (0 | A)) break;
							}
							else for (u = -2 & r, k = 1 & r, i = 0;;) {
								if (!((0 | r) <= 0)) {
									if (o = h(r, i), a = 0, s = 0, 1 != (0 | r)) for (; d[(a + o << 2) + f >> 2] = d[(h(A, a) + i << 2) + e >> 2], d[((c = 1 | a) + o << 2) + f >> 2] = d[(h(A, c) + i << 2) + e >> 2], a = a + 2 | 0, (0 | u) != (0 | (s = s + 2 | 0)););
									k && (d[(a + o << 2) + f >> 2] = d[(h(A, a) + i << 2) + e >> 2]);
								}
								if ((0 | (i = i + 1 | 0)) == (0 | A)) break;
							}
							Ke(e, f, t << 2), O = n;
							return;
						}
						mr(9055, 3543, 591), b();
					}
					function cr(e, r, A, i) {
						var f = 0, t = 0;
						if (i = (f = l[e + 28 >> 2]) >>> i | 0, (0 | r) > 0 ? (A = (r = r + A | 0) - 1 | 0, l[e + 32 >> 2] = (f + l[e + 32 >> 2] | 0) - h(i, k[0 | A]), i = h(i, k[0 | A] - k[0 | r] | 0)) : i = f - h(i, k[r + A | 0]) | 0, l[e + 28 >> 2] = i, i >>> 0 <= 8388608) for (r = l[e + 32 >> 2];;) {
							if (255 == (0 | (f = r >>> 23 | 0))) l[e + 36 >> 2] = l[e + 36 >> 2] + 1;
							else {
								if (A = r >>> 31 | 0, (0 | (i = l[e + 40 >> 2])) >= 0 && (r = l[e + 24 >> 2], v[e + 4 >> 2] > r + l[e + 8 >> 2] >>> 0 ? (l[e + 24 >> 2] = r + 1, n[r + l[e >> 2] | 0] = A + i, r = 0) : r = -1, l[e + 44 >> 2] = r | l[e + 44 >> 2]), r = l[e + 36 >> 2]) for (t = A - 1 | 0; i = -1, A = l[e + 24 >> 2], v[e + 4 >> 2] > A + l[e + 8 >> 2] >>> 0 && (l[e + 24 >> 2] = A + 1, n[A + l[e >> 2] | 0] = t, i = 0, r = l[e + 36 >> 2]), r = r - 1 | 0, l[e + 36 >> 2] = r, l[e + 44 >> 2] = l[e + 44 >> 2] | i, r;);
								l[e + 40 >> 2] = 255 & f, i = l[e + 28 >> 2], r = l[e + 32 >> 2];
							}
							if (i <<= 8, l[e + 28 >> 2] = i, r = r << 8 & 2147483392, l[e + 32 >> 2] = r, l[e + 20 >> 2] = l[e + 20 >> 2] + 8, !(i >>> 0 < 8388609)) break;
						}
					}
					function ur(e, r, A, i, f, t) {
						var n, o, s, c = P(0), u = 0, b = P(0), k = 0, v = 0, w = 0, p = 0, B = 0, C = 0, m = 0, D = 0, y = 0, I = 0, E = 0, z = P(0), Z = P(0), G = P(0);
						for (o = (0 | f) <= 1 ? 1 : f, s = l[e + 44 >> 2] << t, n = l[e + 32 >> 2];;) {
							if ((0 | i) > 0) for (D = h(w, s), y = h(l[e + 8 >> 2], w), B = g[n >> 1], k = 0;;) {
								if (f = B << 16 >> 16, I = k, (0 | (u = (B = a[((k = k + 1 | 0) << 1) + n >> 1]) - f << t)) <= 0) b = P(0);
								else {
									if (v = ((f << t) + D << 2) + r | 0, C = 0, b = P(0), f = 0, u >>> 0 >= 4) for (E = -4 & u, m = 0; c = d[(12 | (p = f << 2)) + v >> 2], z = P(c * c), c = d[(8 | p) + v >> 2], Z = P(c * c), c = d[(4 | p) + v >> 2], G = P(c * c), c = d[v + p >> 2], b = P(z + P(Z + P(G + P(P(c * c) + b)))), f = f + 4 | 0, (0 | E) != (0 | (m = m + 4 | 0)););
									if (u &= 3) for (; c = d[(f << 2) + v >> 2], b = P(P(c * c) + b), f = f + 1 | 0, (0 | u) != (0 | (C = C + 1 | 0)););
								}
								if (d[(y + I << 2) + A >> 2] = Q(P(b + P(10000000272452012e-43))), (0 | i) == (0 | k)) break;
							}
							if ((0 | o) == (0 | (w = w + 1 | 0))) break;
						}
					}
					function br() {
						M(59412, 3245), W(59436, 2157, 1, 1, 0), y(59448, 2057, 1, -128, 127), y(59472, 2050, 1, -128, 127), y(59460, 2048, 1, 0, 255), y(59484, 1484, 2, -32768, 32767), y(59496, 1475, 2, 0, 65535), y(59508, 1536, 4, -2147483648, 2147483647), y(59520, 1527, 4, 0, -1), y(59532, 2771, 4, -2147483648, 2147483647), y(59544, 2762, 4, 0, -1), XA(59556, 1587, -2147483648, 2147483647), XA(59568, 1586, 0, -1), N(59580, 1580, 4), N(59592, 3153, 8), z(54828, 2789), z(54900, 6784), E(54972, 4, 2776), E(55048, 2, 2801), E(55124, 4, 2816), X(55152, 2179), D(55192, 0, 6715), D(55232, 0, 6817), D(55272, 1, 6745), D(55312, 2, 6280), D(55352, 3, 6311), D(55392, 4, 6351), D(55432, 5, 6380), D(55472, 4, 6854), D(55512, 5, 6884), D(55232, 0, 6482), D(55272, 1, 6449), D(55312, 2, 6548), D(55352, 3, 6514), D(55392, 4, 6682), D(55432, 5, 6648), D(55552, 8, 6615), D(55592, 9, 6581), D(55632, 6, 6418), D(55672, 7, 6923);
					}
					function lr(e, r, A, i) {
						var f = 0, t = 0;
						if (f = ((t = l[e + 28 >> 2]) >>> 0) / (i >>> 0) | 0, r ? (l[e + 32 >> 2] = l[e + 32 >> 2] + (t + h(f, r - i | 0) | 0), i = h(f, A - r | 0)) : i = t + h(f, A - i | 0) | 0, l[e + 28 >> 2] = i, i >>> 0 <= 8388608) for (r = l[e + 32 >> 2];;) {
							if (255 == (0 | (f = r >>> 23 | 0))) l[e + 36 >> 2] = l[e + 36 >> 2] + 1;
							else {
								if (A = r >>> 31 | 0, (0 | (i = l[e + 40 >> 2])) >= 0 && (r = l[e + 24 >> 2], v[e + 4 >> 2] > r + l[e + 8 >> 2] >>> 0 ? (l[e + 24 >> 2] = r + 1, n[r + l[e >> 2] | 0] = A + i, r = 0) : r = -1, l[e + 44 >> 2] = r | l[e + 44 >> 2]), r = l[e + 36 >> 2]) for (t = A - 1 | 0; i = -1, A = l[e + 24 >> 2], v[e + 4 >> 2] > A + l[e + 8 >> 2] >>> 0 && (l[e + 24 >> 2] = A + 1, n[A + l[e >> 2] | 0] = t, i = 0, r = l[e + 36 >> 2]), r = r - 1 | 0, l[e + 36 >> 2] = r, l[e + 44 >> 2] = l[e + 44 >> 2] | i, r;);
								l[e + 40 >> 2] = 255 & f, i = l[e + 28 >> 2], r = l[e + 32 >> 2];
							}
							if (i <<= 8, l[e + 28 >> 2] = i, r = r << 8 & 2147483392, l[e + 32 >> 2] = r, l[e + 20 >> 2] = l[e + 20 >> 2] + 8, !(i >>> 0 < 8388609)) break;
						}
					}
					function kr(e, r, A) {
						var i = P(0), f = 0, t = 0, n = P(0), a = 0, o = 0, s = 0, c = 0, u = P(0), b = P(0), l = P(0);
						if (!((0 | r) <= 0)) {
							if (a = 3 & r, !(r >>> 0 < 4)) for (c = -4 & r; i = d[(12 | (t = f << 2)) + e >> 2], u = P(i * i), i = d[(8 | t) + e >> 2], b = P(i * i), i = d[(4 | t) + e >> 2], l = P(i * i), i = d[e + t >> 2], n = P(u + P(b + P(l + P(P(i * i) + n)))), f = f + 4 | 0, (0 | c) != (0 | (o = o + 4 | 0)););
							if (a) for (; i = d[(f << 2) + e >> 2], n = P(P(i * i) + n), f = f + 1 | 0, (0 | (s = s + 1 | 0)) != (0 | a););
							if (!((0 | r) <= 0)) {
								if (A = P(P(P(1) / P(Q(P(n + P(10000000036274937e-31))))) * A), r >>> 0 >= 4) for (t = -4 & r, f = 0; d[e >> 2] = A * d[e >> 2], d[e + 4 >> 2] = A * d[e + 4 >> 2], d[e + 8 >> 2] = A * d[e + 8 >> 2], d[e + 12 >> 2] = A * d[e + 12 >> 2], e = e + 16 | 0, (0 | t) != (0 | (f = f + 4 | 0)););
								if (r &= 3) for (f = 0; d[e >> 2] = A * d[e >> 2], e = e + 4 | 0, (0 | r) != (0 | (f = f + 1 | 0)););
							}
						}
					}
					function gr(e, r, A, i, f, t) {
						var n, a = 0, o = 0, s = 0, c = P(0), u = 0;
						n = o = O, O = o = o - (15 + (t << 2) & -16) | 0;
						e: {
							if ((0 | t) > 0) {
								if ((0 | i) < 0) break e;
								if (i) {
									for (o = Ke(o, e, t << 2); c = d[(s = a << 2) + A >> 2], d[o + s >> 2] = d[e + s >> 2] * c, d[(s = (-1 ^ a) + t << 2) + o >> 2] = c * d[e + s >> 2], (0 | (a = a + 1 | 0)) != (0 | i););
									e = o;
								}
								if (Fe(e, e, r, u = t - f | 0, f + 1 | 0), a = 0, (0 | f) >= 0) for (s = 0 - f | 0, o = (u << 2) + e | 0;;) {
									if (c = P(0), A = a, !((0 | (a = a + u | 0)) >= (0 | t)) && (f - A & 1 && (c = P(P(d[(a << 2) + e >> 2] * d[o >> 2]) + P(0)), a = a + 1 | 0), (-1 ^ A) != (0 | s))) for (; c = P(P(d[((i = a + 1 | 0) << 2) + e >> 2] * d[(i - A << 2) + e >> 2]) + P(P(d[(a << 2) + e >> 2] * d[(a - A << 2) + e >> 2]) + c)), (0 | (a = a + 2 | 0)) != (0 | t););
									if (d[(i = (A << 2) + r | 0) >> 2] = c + d[i >> 2], a = A + 1 | 0, (0 | A) == (0 | f)) break;
								}
								O = n;
								return;
							}
							mr(8980, 3872, 276), b();
						}
						mr(9106, 3872, 277), b();
					}
					function vr(e, r, A) {
						var i = 0, f = 0;
						e: if ((0 | e) != (0 | r)) {
							if (r - (f = e + A | 0) >>> 0 <= 0 - (A << 1) >>> 0) return Ke(e, r, A);
							if (i = 3 & (e ^ r), e >>> 0 < r >>> 0) {
								if (i) i = e;
								else {
									if (3 & e) for (i = e;;) {
										if (!A) break e;
										if (n[0 | i] = k[0 | r], r = r + 1 | 0, A = A - 1 | 0, !(3 & (i = i + 1 | 0))) break;
									}
									else i = e;
									if (!(A >>> 0 <= 3)) for (; l[i >> 2] = l[r >> 2], r = r + 4 | 0, i = i + 4 | 0, (A = A - 4 | 0) >>> 0 > 3;);
								}
								if (A) for (; n[0 | i] = k[0 | r], i = i + 1 | 0, r = r + 1 | 0, A = A - 1 | 0;);
							} else {
								if (!i) {
									if (3 & f) for (;;) {
										if (!A) break e;
										if (n[0 | (i = (A = A - 1 | 0) + e | 0)] = k[r + A | 0], !(3 & i)) break;
									}
									if (!(A >>> 0 <= 3)) for (; l[(A = A - 4 | 0) + e >> 2] = l[r + A >> 2], A >>> 0 > 3;);
								}
								if (!A) break e;
								for (; n[(A = A - 1 | 0) + e | 0] = k[r + A | 0], A;);
							}
						}
						return e;
					}
					function dr(e, r, A, i, f) {
						var t = 0, a = 0, o = 0, s = 0, c = 0, u = 0, b = 0, g = 0, v = 0;
						if ((0 | f) > 0) for (; zA(l[(u = (c << 2) + r | 0) >> 2]), t = e + c | 0, a = h((zA(l[u >> 2]) << 16) - 136970240 >> 16, 2251) >>> 16 | 0, n[0 | t] = a, o = (0 | (a = (0 | (a = a + (n[0 | A] > a << 24 >> 24) << 24 >> 24)) > 0 ? a : 0)) >= 63 ? 63 : a, n[0 | t] = o, a = n[0 | A], i | c ? (o = o - a | 0, n[0 | t] = o, o = (0 | (o = (0 | (o = ((0 | (a = (b = n[0 | A]) + 8 | 0)) < (0 | (s = o << 24 >> 24)) ? a + (505 + (s - b | 0) >>> 1 | 0) : o) << 24 >> 24)) <= -4 ? -4 : o)) >= 36 ? 36 : o, n[0 | t] = o, s = (0 | a) < (0 | o) ? (0 | (a = k[0 | A] + ((o << 1) - a | 0) << 24 >> 24)) >= 63 ? 63 : a : o + k[0 | A] | 0, n[0 | A] = s, n[0 | t] = k[0 | t] + 4, t = k[0 | A]) : (s = t, t = a - 4 | 0, o &= 255, t = (0 | a) > 67 ? 63 : (0 | t) > (0 | o) ? t : o, n[0 | s] = t, n[0 | A] = t), g = u, v = vA(((0 | (t = (h(t = t << 24 >> 24, 7281) >> 16) + h(t, 29) | 0)) >= 1877 ? 1877 : t) + 2090 | 0), l[g >> 2] = v, (0 | (c = c + 1 | 0)) != (0 | f););
					}
					function wr(e, r, A) {
						var i = 0, f = 0, t = 0;
						if (A = (f = l[e + 28 >> 2]) - (i = f >>> A | 0) | 0, r ? l[e + 32 >> 2] = A + l[e + 32 >> 2] : i = A, l[e + 28 >> 2] = i, i >>> 0 <= 8388608) for (A = l[e + 32 >> 2];;) {
							if (255 == (0 | (f = A >>> 23 | 0))) l[e + 36 >> 2] = l[e + 36 >> 2] + 1;
							else {
								if (r = A >>> 31 | 0, (0 | (i = l[e + 40 >> 2])) >= 0 && (A = l[e + 24 >> 2], v[e + 4 >> 2] > A + l[e + 8 >> 2] >>> 0 ? (l[e + 24 >> 2] = A + 1, n[A + l[e >> 2] | 0] = r + i, A = 0) : A = -1, l[e + 44 >> 2] = A | l[e + 44 >> 2]), A = l[e + 36 >> 2]) for (t = r - 1 | 0; i = -1, r = l[e + 24 >> 2], v[e + 4 >> 2] > r + l[e + 8 >> 2] >>> 0 && (l[e + 24 >> 2] = r + 1, n[r + l[e >> 2] | 0] = t, i = 0, A = l[e + 36 >> 2]), A = A - 1 | 0, l[e + 36 >> 2] = A, l[e + 44 >> 2] = l[e + 44 >> 2] | i, A;);
								l[e + 40 >> 2] = 255 & f, i = l[e + 28 >> 2], A = l[e + 32 >> 2];
							}
							if (i <<= 8, l[e + 28 >> 2] = i, A = A << 8 & 2147483392, l[e + 32 >> 2] = A, l[e + 20 >> 2] = l[e + 20 >> 2] + 8, !(i >>> 0 < 8388609)) break;
						}
					}
					function hr(e, r, A) {
						var i = 0, f = 0, t = 0, a = 0;
						if (A && (n[0 | e] = r, n[(i = e + A | 0) - 1 | 0] = r, !(A >>> 0 < 3 || (n[e + 2 | 0] = r, n[e + 1 | 0] = r, n[i - 3 | 0] = r, n[i - 2 | 0] = r, A >>> 0 < 7 || (n[e + 3 | 0] = r, n[i - 4 | 0] = r, A >>> 0 < 9 || (f = (i = 0 - e & 3) + e | 0, r = h(255 & r, 16843009), l[f >> 2] = r, l[(A = (i = A - i & -4) + f | 0) - 4 >> 2] = r, i >>> 0 < 9 || (l[f + 8 >> 2] = r, l[f + 4 >> 2] = r, l[A - 8 >> 2] = r, l[A - 12 >> 2] = r, i >>> 0 < 25 || (l[f + 24 >> 2] = r, l[f + 20 >> 2] = r, l[f + 16 >> 2] = r, l[f + 12 >> 2] = r, l[A - 16 >> 2] = r, l[A - 20 >> 2] = r, l[A - 24 >> 2] = r, l[A - 28 >> 2] = r, (A = i - (a = 4 & f | 24) | 0) >>> 0 < 32)))))))) for (i = dA(r, 0, 1, 1), t = U, r = f + a | 0; l[r + 24 >> 2] = i, l[r + 28 >> 2] = t, l[r + 16 >> 2] = i, l[r + 20 >> 2] = t, l[r + 8 >> 2] = i, l[r + 12 >> 2] = t, l[r >> 2] = i, l[r + 4 >> 2] = t, r = r + 32 | 0, (A = A - 32 | 0) >>> 0 > 31;);
						return e;
					}
					function Pr(e, r, A) {
						switch (r - 9 | 0) {
							case 0:
								r = l[A >> 2], l[A >> 2] = r + 4, l[e >> 2] = l[r >> 2];
								return;
							case 6:
								r = l[A >> 2], l[A >> 2] = r + 4, r = a[r >> 1], l[e >> 2] = r, l[e + 4 >> 2] = r >> 31;
								return;
							case 7:
								r = l[A >> 2], l[A >> 2] = r + 4, l[e >> 2] = g[r >> 1], l[e + 4 >> 2] = 0;
								return;
							case 8:
								r = l[A >> 2], l[A >> 2] = r + 4, r = n[0 | r], l[e >> 2] = r, l[e + 4 >> 2] = r >> 31;
								return;
							case 9:
								r = l[A >> 2], l[A >> 2] = r + 4, l[e >> 2] = k[0 | r], l[e + 4 >> 2] = 0;
								return;
							case 16: r = l[A >> 2] + 7 & -8, l[A >> 2] = r + 8, w[e >> 3] = w[r >> 3];
							default: return;
							case 1:
							case 4:
							case 14:
								r = l[A >> 2], l[A >> 2] = r + 4, r = l[r >> 2], l[e >> 2] = r, l[e + 4 >> 2] = r >> 31;
								return;
							case 2:
							case 5:
							case 11:
							case 15:
								r = l[A >> 2], l[A >> 2] = r + 4, l[e >> 2] = l[r >> 2], l[e + 4 >> 2] = 0;
								return;
							case 3:
							case 10:
							case 12:
							case 13:
						}
						r = l[A >> 2] + 7 & -8, l[A >> 2] = r + 8, A = l[r + 4 >> 2], l[e >> 2] = l[r >> 2], l[e + 4 >> 2] = A;
					}
					function pr(e, r) {
						var A, i, f, t = 0;
						O = A = O + -64 | 0, t = l[e >> 2], i = l[t - 4 >> 2], f = l[t - 8 >> 2], l[A + 28 >> 2] = 0, l[A + 32 >> 2] = 0, l[A + 36 >> 2] = 0, l[A + 40 >> 2] = 0, l[A + 44 >> 2] = 0, l[A + 48 >> 2] = 0, l[A + 52 >> 2] = 0, l[A + 56 >> 2] = 0, t = 0, n[A + 59 | 0] = 0, n[A + 60 | 0] = 0, n[A + 61 | 0] = 0, n[A + 62 | 0] = 0, l[A + 20 >> 2] = 0, l[A + 24 >> 2] = 0, l[A + 16 >> 2] = 59060, l[A + 12 >> 2] = e, l[A + 8 >> 2] = r, e = e + f | 0;
						e: if (uA(i, r, 0)) l[A + 56 >> 2] = 1, KA[l[l[i >> 2] + 20 >> 2]](i, A + 8 | 0, e, e, 1, 0), t = 1 == l[A + 32 >> 2] ? e : 0;
						else {
							KA[l[l[i >> 2] + 24 >> 2]](i, A + 8 | 0, e, 1, 0);
							r: switch (l[A + 44 >> 2]) {
								case 0:
									t = 1 == l[A + 48 >> 2] && 1 == l[A + 36 >> 2] && 1 == l[A + 40 >> 2] ? l[A + 28 >> 2] : 0;
									break e;
								case 1: break r;
								default: break e;
							}
							1 != l[A + 32 >> 2] && l[A + 48 >> 2] | 1 != l[A + 36 >> 2] | 1 != l[A + 40 >> 2] || (t = l[A + 24 >> 2]);
						}
						return O = A - -64 | 0, t;
					}
					function Br(e, r, A, i, f) {
						var t = 0, n = 0, o = 0, s = 0, c = 0, u = 0, l = 0, k = 0;
						e: {
							r: {
								if ((0 | f) > 5) {
									if (1 & f) break r;
									if ((0 | i) < (0 | f)) break e;
									if ((0 | i) > (0 | f)) for (k = f >>> 0 < 7, o = f;;) {
										if (s = (t = (l = o << 1) + r | 0) - 2 | 0, c = ((((h(a[A + 2 >> 1], a[t - 4 >> 1]) + h(a[A >> 1], a[s >> 1]) | 0) + h(a[A + 4 >> 1], a[t - 6 >> 1]) | 0) + h(a[A + 6 >> 1], a[t - 8 >> 1]) | 0) + h(a[A + 8 >> 1], a[t - 10 >> 1]) | 0) + h(a[A + 10 >> 1], a[t - 12 >> 1]) | 0, n = 6, !k) for (; c = (c + h(a[(u = n << 1) + A >> 1], a[s - u >> 1]) | 0) + h(a[(2 | u) + A >> 1], a[(~n << 1) + s >> 1]) | 0, (0 | (n = n + 2 | 0)) < (0 | f););
										if (t = (0 | (t = 1 + ((a[t >> 1] << 12) - c >> 11) >> 1)) <= -32768 ? -32768 : t, a[e + l >> 1] = (0 | t) >= 32767 ? 32767 : t, (0 | (o = o + 1 | 0)) == (0 | i)) break;
									}
									hr(e, 0, f << 1);
									return;
								}
								mr(7347, 3577, 67), b();
							}
							mr(10871, 3577, 68), b();
						}
						mr(2062, 3577, 69), b();
					}
					function Cr(e, r, A) {
						var i = 0, f = 0, t = 0, n = 0, a = 0;
						l[e + 24 >> 2] = 0, l[e + 28 >> 2] = 128, l[e + 16 >> 2] = 0, l[e + 20 >> 2] = 9, l[e + 8 >> 2] = 0, l[e + 12 >> 2] = 0, l[e + 4 >> 2] = A, l[e >> 2] = r, A && (l[e + 24 >> 2] = 1, f = k[0 | r], t = 1), l[e + 44 >> 2] = 0, l[e + 40 >> 2] = f, l[e + 28 >> 2] = 32768, l[e + 20 >> 2] = 17, a = f >>> 1 ^ 127, l[e + 32 >> 2] = a, A >>> 0 <= t >>> 0 ? i = t : (i = t + 1 | 0, l[e + 24 >> 2] = i, n = k[r + t | 0]), l[e + 40 >> 2] = n, l[e + 28 >> 2] = 8388608, l[e + 20 >> 2] = 25, a = 255 ^ ((f << 8 | n) >>> 1 & 255 | a << 8), l[e + 32 >> 2] = a, t = 0, A >>> 0 <= i >>> 0 ? (f = i, i = 0) : (f = i + 1 | 0, l[e + 24 >> 2] = f, i = k[r + i | 0]), l[e + 40 >> 2] = i, l[e + 28 >> 2] = -2147483648, l[e + 20 >> 2] = 33, n = 255 ^ ((i | n << 8) >>> 1 & 255 | a << 8), l[e + 32 >> 2] = n, A >>> 0 > f >>> 0 && (l[e + 24 >> 2] = f + 1, t = k[r + f | 0]), l[e + 40 >> 2] = t, l[e + 32 >> 2] = 255 ^ ((i << 8 | t) >>> 1 & 255 | n << 8);
					}
					function mr(e, r, A) {
						var i, f, t = 0;
						if (O = t = O - 16 | 0, l[t + 8 >> 2] = e, l[t + 4 >> 2] = A, l[t >> 2] = r, r = l[14632], O = f = O - 16 | 0, l[f + 12 >> 2] = t, A = 0, O = i = O - 208 | 0, l[i + 204 >> 2] = t, hr(e = i + 160 | 0, 0, 40), l[i + 200 >> 2] = l[i + 204 >> 2], !((0 | oe(0, i + 200 | 0, i + 80 | 0, e)) < 0)) {
							e = l[r + 76 >> 2] >= 0, t = l[r >> 2], l[r + 72 >> 2] <= 0 && (l[r >> 2] = -33 & t);
							e: {
								r: {
									if (l[r + 48 >> 2]) {
										if (l[r + 16 >> 2]) break r;
									} else l[r + 48 >> 2] = 80, l[r + 28 >> 2] = 0, l[r + 16 >> 2] = 0, l[r + 20 >> 2] = 0, A = l[r + 44 >> 2], l[r + 44 >> 2] = i;
									if (mA(r)) break e;
								}
								oe(r, i + 200 | 0, i + 80 | 0, i + 160 | 0);
							}
							A && (KA[l[r + 36 >> 2]](r, 0, 0), l[r + 48 >> 2] = 0, l[r + 44 >> 2] = A, l[r + 28 >> 2] = 0, l[r + 16 >> 2] = 0, l[r + 20 >> 2] = 0), l[r >> 2] = l[r >> 2] | 32 & t;
						}
						O = i + 208 | 0, O = f + 16 | 0, Z(), b();
					}
					function Qr(e, r, A) {
						var i = 0, f = 0, t = 0, n = 0, a = P(0), o = P(0), s = P(0), c = 0, u = 0, b = 0, l = 0, k = 0, g = 0, v = 0;
						if (u = 1, (0 | A) > 0) for (;;) {
							if (l = (f = l) + 1 | 0, s = d[(k = f << 2) + r >> 2], f) {
								if (g = 1 & (t = (i = u >>> 1 | 0) >>> 0 <= 1 ? 1 : i), i = 0, u >>> 0 >= 4) for (v = 2147483646 & t, t = 0; a = d[(c = (n = i << 2) + e | 0) >> 2], b = c, o = d[(c = (f + (-1 ^ i) << 2) + e | 0) >> 2], d[b >> 2] = P(o * s) + a, d[c >> 2] = o + P(a * s), a = d[(n = (4 | n) + e | 0) >> 2], b = n, o = d[(n = ((f - i << 2) + e | 0) - 8 | 0) >> 2], d[b >> 2] = P(o * s) + a, d[n >> 2] = o + P(a * s), i = i + 2 | 0, (0 | v) != (0 | (t = t + 2 | 0)););
								g && (a = d[(t = (i << 2) + e | 0) >> 2], o = d[(f = (f + (-1 ^ i) << 2) + e | 0) >> 2], d[t >> 2] = P(o * s) + a, d[f >> 2] = o + P(a * s));
							}
							if (d[e + k >> 2] = -s, u = u + 1 | 0, (0 | A) == (0 | l)) break;
						}
					}
					function Dr(e, r, A) {
						var i = 0, f = 0, t = 0, n = 0, o = 0, s = 0;
						e: {
							if ((0 | A) > 0) {
								if (t = 1, 1 & A) break e;
								if (f = a[r >> 1], f = (i = 131072 / (((0 | (i = a[r + 2 >> 1] - f | 0)) <= 1 ? 1 : i) >>> 0) | 0) + (131072 / (((0 | f) <= 1 ? 1 : f) >>> 0) | 0) | 0, a[e >> 1] = f >>> 0 >= 32767 ? 32767 : f, f = A - 1 | 0, A >>> 0 >= 3) for (; i = i + (s = 131072 / (((0 | (i = a[(o = (n = 2 + (A = t << 1) | 0) + r | 0) >> 1] - a[r + A >> 1] | 0)) <= 1 ? 1 : i) >>> 0) | 0) | 0, a[e + A >> 1] = (0 | i) >= 32767 ? 32767 : i, A = s + (i = 131072 / (((0 | (A = a[((t = t + 2 | 0) << 1) + r >> 1] - a[o >> 1] | 0)) <= 1 ? 1 : A) >>> 0) | 0) | 0, a[e + n >> 1] = (0 | A) >= 32767 ? 32767 : A, (0 | f) > (0 | t););
								r = (131072 / (32768 - a[(A = f << 1) + r >> 1] >>> 0) | 0) + i | 0, a[e + A >> 1] = (0 | r) >= 32767 ? 32767 : r;
								return;
							}
							mr(10274, 3956, 51), b();
						}
						mr(11065, 3956, 52), b();
					}
					function yr(e, r, A) {
						var i, f = 0, t = 0, o = 0, s = 0, c = 0, u = 0;
						if (O = i = O - 80 | 0, AA(i + 32 | 0, i - -64 | 0, A, n[0 | r]), !((0 | (s = (f = g[A + 2 >> 1]) << 16 >> 16)) <= 0)) {
							for (u = a[A + 4 >> 1]; o = (t = n[r + f | 0]) << 10, t = (0 | t) > 0 ? o - 102 | 0 : (102 | o) & t >> 31, o = f - 1 | 0, c = (h(t >> 16, u) + (h(k[o + (i - -64 | 0) | 0], c << 16 >> 16) >> 8) | 0) + (h(65534 & t, u) >> 16) | 0, a[(o << 1) + i >> 1] = c, t = f >>> 0 > 1, f = o, t;);
							if (!((0 | s) <= 0)) for (t = (r = h(n[0 | r], s)) + l[A + 8 >> 2] | 0, o = l[A + 12 >> 2] + (r << 1) | 0, f = 0; r = (0 | (r = ((a[(c = f << 1) + i >> 1] << 14) / a[o + c >> 1] | 0) + (k[f + t | 0] << 7) | 0)) > 0 ? r : 0, a[e + c >> 1] = (0 | r) >= 32767 ? 32767 : r, (0 | (f = f + 1 | 0)) < (0 | (s = a[A + 2 >> 1])););
						}
						De(e, l[A + 36 >> 2], s), O = i + 80 | 0;
					}
					function Ir(e, r, A, i) {
						var f = 0, t = 0, n = 0;
						e: {
							if ((0 | (f = l[e + 284 >> 2])) <= (0 | i)) {
								if ((0 | f) < (0 | (n = l[e + 292 >> 2]))) break e;
								Ke((t = e + 168 | 0) + (n << 1) | 0, A, f = f - n << 1);
								r: {
									switch (l[e + 264 >> 2] - 1 | 0) {
										case 0:
											OA(e, r, t, l[e + 284 >> 2]), OA(e, (l[e + 288 >> 2] << 1) + r | 0, A + f | 0, i - l[e + 284 >> 2] | 0);
											break r;
										case 1:
											Ar(e, r, t, l[e + 284 >> 2]), Ar(e, (l[e + 288 >> 2] << 1) + r | 0, A + f | 0, i - l[e + 284 >> 2] | 0);
											break r;
										case 2:
											be(e, r, t, l[e + 284 >> 2]), be(e, (l[e + 288 >> 2] << 1) + r | 0, A + f | 0, i - l[e + 284 >> 2] | 0);
											break r;
									}
									Ke(Ke(r, t, l[e + 284 >> 2] << 1) + (l[e + 288 >> 2] << 1) | 0, A + f | 0, i - l[e + 284 >> 2] << 1);
								}
								return Ke(t, (i - (e = l[e + 292 >> 2]) << 1) + A | 0, e << 1), 0;
							}
							mr(1151, 3604, 184), b();
						}
						mr(1191, 3604, 186), b();
					}
					function Er(e) {
						var r = 0, A = 0, i = 0, f = 0, t = 0, n = 0, o = 0, s = 0, c = 0;
						if (hr(e + 4 | 0, 0, 4260), l[e >> 2] = 65536, l[e + 2376 >> 2] = 1, r = 32767 / ((i = l[e + 2340 >> 2]) + 1 | 0) | 0, !((0 | i) <= 0)) {
							if (i >>> 0 >= 4) for (c = -4 & i, t = e + 4052 | 0; A = r + A | 0, a[(n = f << 1) + t >> 1] = A, A = r + A | 0, a[(2 | n) + t >> 1] = A, A = r + A | 0, a[(4 | n) + t >> 1] = A, A = r + A | 0, a[(6 | n) + t >> 1] = A, f = f + 4 | 0, (0 | c) != (0 | (o = o + 4 | 0)););
							if (i &= 3) for (; A = r + A | 0, a[4052 + ((f << 1) + e | 0) >> 1] = A, f = f + 1 | 0, (0 | i) != (0 | (s = s + 1 | 0)););
						}
						return l[(r = e + 4148 | 0) >> 2] = 0, l[r + 4 >> 2] = 3176576, l[(r = e + 4244 | 0) >> 2] = 65536, l[r + 4 >> 2] = 65536, l[(r = e + 4256 | 0) >> 2] = 2, l[r + 4 >> 2] = 20, l[e + 4172 >> 2] = l[e + 2328 >> 2] << 7, 0;
					}
					function zr(e, r, A, i, f, t, n, o, s) {
						var c, u, k = 0, g = 0, v = 0, w = P(0), p = 0;
						if (u = h(l[e + 44 >> 2], n), c = l[e + 32 >> 2], g = h(a[c + (t << 1) >> 1], n), 1 != (0 | o) && (g = (0 | (e = (0 | u) / (0 | o) | 0)) > (0 | g) ? g : e), v = a[((f = s ? 0 : f) << 1) + c >> 1], o = (k = h(v, n)) << 2, e = A, (0 | k) > 0 && (e = hr(A, 0, o) + o | 0), (0 | (k = s ? 0 : t)) > (0 | f)) for (t = r + o | 0, r = f;;) {
							for (w = P(d[(o = r << 2) + i >> 2] + d[o + 33520 >> 2]), w = P(_e(.6931471805599453 * +(w > P(32) ? P(32) : w))), o = h(v << 16 >> 16, n), v = a[((r = r + 1 | 0) << 1) + c >> 1], p = h(v, n); d[e >> 2] = d[t >> 2] * w, e = e + 4 | 0, t = t + 4 | 0, (0 | p) > (0 | (o = o + 1 | 0)););
							if ((0 | r) == (0 | k)) break;
						}
						(0 | f) > (0 | k) && (mr(3214, 3543, 263), b()), hr(((e = s ? 0 : g) << 2) + A | 0, 0, u - e << 2);
					}
					function Zr(e, r) {
						var A = 0, i = 0, f = 0, t = 0, n = 0, a = 0;
						if ((0 | r) >= 4) for (a = r - 3 | 0, t = -4 & r; A += (i = (A = +d[(12 | (n = f << 2)) + e >> 2]) * A) + ((A = +d[(8 | n) + e >> 2]) * A + ((A = +d[e + n >> 2]) * A + (A = +d[(4 | n) + e >> 2]) * A)), (0 | a) > (0 | (f = f + 4 | 0)););
						if (!((0 | r) <= (0 | t))) {
							if (n = (-1 ^ t) + r | 0, a = 3 & r) for (f = 0; A = (i = +d[(t << 2) + e >> 2]) * i + A, t = t + 1 | 0, (0 | a) != (0 | (f = f + 1 | 0)););
							if (!(n >>> 0 < 3)) for (; A = (i = +d[12 + (f = (t << 2) + e | 0) >> 2]) * i + ((i = +d[f + 8 >> 2]) * i + ((i = +d[f + 4 >> 2]) * i + ((i = +d[f >> 2]) * i + A))), (0 | (t = t + 4 | 0)) != (0 | r););
						}
						return A;
					}
					function Gr(e, r) {
						return e = hr(e, 0, 10064), l[e + 5092 >> 2] = r, r = zA(3932160), l[e + 4664 >> 2] = 1, r = (r << 8) - 524288 | 0, l[e + 12 >> 2] = r, l[e + 8 >> 2] = r, l[(e = e + 36 | 0) >> 2] = 0, l[e + 4 >> 2] = 0, l[e + 56 >> 2] = 0, l[e + 60 >> 2] = 5e3, l[e + 32 >> 2] = 0, l[e + 36 >> 2] = 0, l[e + 24 >> 2] = 0, l[e + 28 >> 2] = 0, l[e + 16 >> 2] = 0, l[e + 20 >> 2] = 0, l[e + 8 >> 2] = 0, l[e + 12 >> 2] = 0, l[e + 96 >> 2] = 25, l[e + 100 >> 2] = 16, l[e + 80 >> 2] = 858993, l[e + 84 >> 2] = 1342177, l[(r = e - -64 | 0) >> 2] = 2500, l[r + 4 >> 2] = 1600, l[e + 104 >> 2] = 12, l[e + 108 >> 2] = 15, l[e + 88 >> 2] = 1789569, l[e + 92 >> 2] = 50, l[e + 72 >> 2] = 1200, l[e + 76 >> 2] = 429496, l[e + 40 >> 2] = 25600, l[e + 44 >> 2] = 25600, l[e + 48 >> 2] = 25600, l[e + 52 >> 2] = 25600, 0;
					}
					function Nr(e, r, A) {
						var i = 0, f = 0, t = 0, n = 0, a = 0;
						if (n = 65532 & A) for (; d[(t = (i = f << 2) + e | 0) >> 2] = d[t >> 2] * r, d[(t = (4 | i) + e | 0) >> 2] = d[t >> 2] * r, d[(t = (8 | i) + e | 0) >> 2] = d[t >> 2] * r, d[(i = (12 | i) + e | 0) >> 2] = d[i >> 2] * r, n >>> 0 > (f = f + 4 | 0) >>> 0;);
						if (!((0 | A) <= (0 | f))) {
							if (n = (-1 ^ f) + A | 0, t = A - f & 3) for (i = 0; d[(a = (f << 2) + e | 0) >> 2] = d[a >> 2] * r, f = f + 1 | 0, (0 | t) != (0 | (i = i + 1 | 0)););
							if (!(n >>> 0 < 3)) for (; d[(i = (f << 2) + e | 0) >> 2] = d[i >> 2] * r, d[i + 4 >> 2] = d[i + 4 >> 2] * r, d[i + 8 >> 2] = d[i + 8 >> 2] * r, d[i + 12 >> 2] = d[i + 12 >> 2] * r, (0 | (f = f + 4 | 0)) != (0 | A););
						}
					}
					function Wr(e, r, A) {
						var i, f = 0, t = 0, a = 0, o = 0, s = 0;
						O = i = O - 16 | 0, a = -4;
						e: if (!((0 | A) <= 0)) {
							if (l[e + 4 >> 2]) {
								if ((k[0 | r] ^ k[0 | e]) >>> 0 > 3) break e;
							} else n[0 | e] = k[0 | r], o = e, s = pA(r, 8e3), l[o + 296 >> 2] = s;
							f = 1, t = -1;
							r: if (!((0 | A) <= 0)) {
								A: {
									switch (3 & k[0 | r]) {
										default:
											t = 2;
											break r;
										case 0: break A;
										case 3:
									}
									f = -4, A >>> 0 < 2 || (f = 63 & k[r + 1 | 0]);
								}
								t = f;
							}
							(0 | t) <= 0 || (f = l[e + 4 >> 2], (0 | h(l[e + 296 >> 2], t + f | 0)) > 960 || (0 | (a = Ne(r, A, i + 15 | 0, 8 + ((f << 2) + e | 0) | 0, 200 + ((f << 1) + e | 0) | 0, 0))) <= 0 || (l[e + 4 >> 2] = t + l[e + 4 >> 2], a = 0));
						}
						return O = i + 16 | 0, a;
					}
					function Mr(e, r, A) {
						if (!Gr(e = hr(e, 0, 20216), r) && !Gr(e + 10064 | 0, r)) return l[e + 20192 >> 2] = 1, l[e + 20196 >> 2] = 1, l[A >> 2] = 1, l[A + 4 >> 2] = 1, l[A + 8 >> 2] = l[e + 4556 >> 2], l[A + 12 >> 2] = l[e + 4564 >> 2], l[A + 16 >> 2] = l[e + 4568 >> 2], l[A + 20 >> 2] = l[e + 4572 >> 2], l[A + 24 >> 2] = l[e + 4612 >> 2], l[A + 28 >> 2] = l[e + 4608 >> 2], l[A + 32 >> 2] = l[e + 4616 >> 2], l[A + 36 >> 2] = l[e + 4624 >> 2], l[A + 40 >> 2] = l[e + 6088 >> 2], l[A + 48 >> 2] = l[e + 6076 >> 2], l[A + 52 >> 2] = l[e + 4676 >> 2], r = l[e + 4576 >> 2], l[A + 72 >> 2] = h(r << 16 >> 16, 1e3), l[A + 76 >> 2] = l[e + 4536 >> 2], l[A + 80 >> 2] = !(16 != (0 | r) || l[e + 28 >> 2]), 0;
						mr(11098, 4393, 85), b();
					}
					function Tr(e, r, A, i, f) {
						var t = 0, n = 0, o = 0, s = 0, c = 0, u = 0, b = 0, k = 0;
						if ((0 | f) >= 2) {
							for (k = f >>> 1 | 0, t = l[r + 4 >> 2], n = l[r >> 2], f = 0; c = f << 1, u = a[2 + (o = (f << 2) + e | 0) >> 1] << 10, b = t + (s = (h(65535 & (s = u - t | 0), 10788) >>> 16 | 0) + h(s >> 16, 10788) | 0) | 0, t = a[o >> 1] << 10, t = b + (o = ((h(65535 & (n = t - n | 0), -24290) >> 16) + h(n >> 16, -24290) | 0) + t | 0) | 0, a[c + A >> 1] = (0 | t) > 67107839 ? 32767 : (0 | t) < -67109888 ? -32768 : 1 + (t >>> 10 | 0) >>> 1 | 0, t = b - o | 0, a[i + c >> 1] = (0 | t) > 67107839 ? 32767 : (0 | t) < -67109888 ? -32768 : 1 + (t >>> 10 | 0) >>> 1 | 0, t = s + u | 0, n = n + o | 0, (0 | k) != (0 | (f = f + 1 | 0)););
							l[r + 4 >> 2] = t, l[r >> 2] = n;
						}
					}
					function Fr(e, r, A) {
						var i = 0, f = 0, t = 0, n = 0, a = 0, o = 0, s = 0, c = 0;
						for (n = (i = l[e + 28 >> 2]) >>> A | 0, t = l[e + 32 >> 2], A = -1; f = i, t >>> 0 < (i = h(n, k[(A = A + 1 | 0) + r | 0])) >>> 0;);
						if (r = f - i | 0, l[e + 28 >> 2] = r, a = t - i | 0, l[e + 32 >> 2] = a, r >>> 0 <= 8388608) for (o = l[e + 24 >> 2], t = l[e + 40 >> 2], s = l[e + 20 >> 2], c = l[e + 4 >> 2]; n = r << 8, l[e + 28 >> 2] = n, s = s + 8 | 0, l[e + 20 >> 2] = s, i = 0, o >>> 0 < c >>> 0 && (f = o + 1 | 0, l[e + 24 >> 2] = f, i = k[l[e >> 2] + o | 0], o = f), l[e + 40 >> 2] = i, a = 255 ^ ((t << 8 | i) >>> 1 & 255 | a << 8 & 2147483392), l[e + 32 >> 2] = a, f = r >>> 0 < 32769, t = i, r = n, f;);
						return A;
					}
					function Hr(e, r, A) {
						var i = 0, f = 0, t = 0, a = 0, o = 0;
						if (A >>> 0 > 1) {
							if ((i = A - 1 | 0) >>> 0 >= 256) {
								if (lr(e, A = r >>> (f = 24 - B(i) | 0) | 0, A + 1 | 0, 1 + (i >>> f | 0) | 0), a = ~(-1 << f) & r, r = l[e + 12 >> 2], (i = f + (A = l[e + 16 >> 2]) | 0) >>> 0 >= 33) {
									for (; o = e, (i = l[e + 4 >> 2]) >>> 0 > (t = l[e + 8 >> 2]) + l[e + 24 >> 2] >>> 0 ? (t = t + 1 | 0, l[e + 8 >> 2] = t, n[l[e >> 2] + (i - t | 0) | 0] = r, i = 0) : i = -1, l[o + 44 >> 2] = i | l[e + 44 >> 2], r = r >>> 8 | 0, i = (0 | A) > 15, A = A - 8 | 0, i;);
									i = A + f | 0;
								}
								l[e + 16 >> 2] = i, l[e + 12 >> 2] = a << A | r, l[e + 20 >> 2] = l[e + 20 >> 2] + f;
								return;
							}
							lr(e, r, r + 1 | 0, A);
						} else mr(8637, 3888, 180), b();
					}
					function jr(e, r, A) {
						var i = 0, f = 0, t = 0, n = 0, a = 0, o = 0, s = 0, c = 0;
						if ((0 | A) >= 4) for (o = A - 3 | 0, f = -4 & A; s = +d[(a = 12 | (i = t << 2)) + e >> 2] * +d[r + a >> 2], a = 8 | i, c = +d[e + i >> 2] * +d[r + i >> 2], i |= 4, n += s + (+d[a + e >> 2] * +d[r + a >> 2] + (c + +d[i + e >> 2] * +d[r + i >> 2])), (0 | o) > (0 | (t = t + 4 | 0)););
						if (!((0 | A) <= (0 | f)) && (i = -1 ^ f, 1 & A && (n = +d[(t = f << 2) + e >> 2] * +d[r + t >> 2] + n, f |= 1), (0 | i) != (0 - A | 0))) for (; n = +d[(t = 4 + (i = f << 2) | 0) + e >> 2] * +d[r + t >> 2] + (+d[e + i >> 2] * +d[r + i >> 2] + n), (0 | (f = f + 2 | 0)) != (0 | A););
						return n;
					}
					function Lr(e, r, A) {
						var i, f = 0, t = 0, n = 0, o = 0, s = 0, c = 0;
						if (i = r - 1 | 0, !((0 | r) < 2)) {
							if (t = A - 65536 | 0, s = 1 & i, 2 != (0 | r)) for (c = -2 & i, r = 0; a[(n = (f = r << 1) + e | 0) >> 1] = 1 + (h(a[n >> 1], A) >>> 15 | 0) >>> 1, f = (2 | f) + e | 0, A = (1 + (h(A, t) >> 15) >> 1) + A | 0, a[f >> 1] = 1 + (h(A, a[f >> 1]) >>> 15 | 0) >>> 1, A = A + (1 + (h(A, t) >> 15) >> 1) | 0, r = r + 2 | 0, (0 | c) != (0 | (o = o + 2 | 0)););
							else r = 0;
							s && (a[(r = (r << 1) + e | 0) >> 1] = 1 + (h(a[r >> 1], A) >>> 15 | 0) >>> 1, A = (1 + (h(A, t) >> 15) >> 1) + A | 0);
						}
						a[(e = (i << 1) + e | 0) >> 1] = 1 + (h(a[e >> 1], A) >>> 15 | 0) >>> 1;
					}
					function Rr(e, r, A, i, f, t) {
						var n = 0, a = 0, o = 0;
						return n = 1, A = 1 + ((f << 1) + A | 0) | 0, (0 | (e = (0 | e) / (0 | t) | 0)) < 12e3 || (n = 2, e >>> 0 < 16e3 || (n = 3, e >>> 0 < 2e4 || (n = 4, e >>> 0 < 24e3 || (n = 5, e >>> 0 < 32e3 || (n = 6, e >>> 0 < 64e3))))) ? (n = h(n, 20), f = l[(a = n + 40512 | 0) >> 2], n = l[(o = n + 40492 | 0) >> 2], A = (h(l[(A <<= 2) + o >> 2], f - e | 0) + h(l[A + a >> 2], e - n | 0) | 0) / (f - n | 0) | 0) : A = l[40632 + (A << 2) >> 2] + (e - 64e3 >>> 1 | 0) | 0, A = i ? A : A + 100 | 0, r = h(1104 == (0 | r) ? A + 300 | 0 : A, t), 2 == (0 | t) && (0 | e) > 11999 ? r - 1e3 | 0 : r;
					}
					function Vr(e, r, A) {
						var i, f = P(0), t = 0, n = 0, a = 0, o = 0, s = 0;
						if (i = r - 1 | 0, (0 | r) < 2) f = A;
						else {
							if (f = A, r - 2 >>> 0 >= 3) for (a = -4 & i; d[(t = (r = n << 2) + e | 0) >> 2] = f * d[t >> 2], t = (4 | r) + e | 0, f = P(f * A), d[t >> 2] = f * d[t >> 2], t = (8 | r) + e | 0, f = P(f * A), d[t >> 2] = f * d[t >> 2], r = (12 | r) + e | 0, f = P(f * A), d[r >> 2] = f * d[r >> 2], n = n + 4 | 0, f = P(f * A), (0 | a) != (0 | (o = o + 4 | 0)););
							if (r = 3 & i) for (; d[(a = (n << 2) + e | 0) >> 2] = f * d[a >> 2], n = n + 1 | 0, f = P(f * A), (0 | r) != (0 | (s = s + 1 | 0)););
						}
						d[(e = (i << 2) + e | 0) >> 2] = f * d[e >> 2];
					}
					function Xr(e, r, A, i) {
						var f = P(0), t = P(0), n = 0, a = P(0), o = 0;
						e: {
							if (A - 1 >>> 0 < 2) {
								if (3 & i) break e;
								if ((0 | i) > 0) for (f = P(P(3.1415927410125732) / P(i + 1 | 0)), a = P(P(2) - P(f * f)), f = (A = A >>> 0 < 2) ? f : P(a * P(.5)), t = P(A ? 0 : 1); d[(A = o << 2) + e >> 2] = P(t + f) * P(d[r + A >> 2] * P(.5)), d[(n = 4 | A) + e >> 2] = f * d[r + n >> 2], n = 8 | A, t = P(P(a * f) - t), d[n + e >> 2] = P(f + t) * P(d[r + n >> 2] * P(.5)), d[(A |= 12) + e >> 2] = t * d[r + A >> 2], f = P(P(a * t) - f), (0 | (o = o + 4 | 0)) < (0 | i););
								return;
							}
							mr(8249, 4046, 48), b();
						}
						mr(10902, 4046, 51), b();
					}
					function Yr(e, r) {
						var A, i = 0, f = 0, t = 0, n = 0, a = 0, o = 0, s = 0, c = 0;
						if ((A = (i = l[e + 32 >> 2]) >>> 0 < (r = (f = l[e + 28 >> 2]) >>> r | 0) >>> 0) || (i = i - r | 0, l[e + 32 >> 2] = i), t = A ? r : f - r | 0, l[e + 28 >> 2] = t, t >>> 0 <= 8388608) for (n = l[e + 24 >> 2], o = l[e + 40 >> 2], a = l[e + 20 >> 2], c = l[e + 4 >> 2]; s = t << 8, l[e + 28 >> 2] = s, a = a + 8 | 0, l[e + 20 >> 2] = a, r = 0, n >>> 0 < c >>> 0 && (f = n + 1 | 0, l[e + 24 >> 2] = f, r = k[l[e >> 2] + n | 0], n = f), l[e + 40 >> 2] = r, i = 255 ^ ((o << 8 | r) >>> 1 & 255 | i << 8 & 2147483392), l[e + 32 >> 2] = i, f = t >>> 0 < 32769, o = r, t = s, f;);
						return A;
					}
					function xr(e, r, A, i, f) {
						var t = 0, n = 0, o = 0, s = 0, c = 0;
						e: {
							if ((0 | i) >= 0) {
								if (i >>> 0 > 4) break e;
								if (!((0 | f) <= 0)) {
									if (1 != (0 | f)) for (c = -2 & f; n = g[(t = o << 1) + r >> 1], a[e + t >> 1] = n + (h(g[A + t >> 1] - n << 16 >> 16, i) >>> 2 | 0), n = g[(t |= 2) + r >> 1], a[e + t >> 1] = n + (h(g[A + t >> 1] - n << 16 >> 16, i) >>> 2 | 0), o = o + 2 | 0, (0 | c) != (0 | (s = s + 2 | 0)););
									1 & f && (f = g[(f = r) + (r = o << 1) >> 1], a[e + r >> 1] = f + (h(g[r + A >> 1] - f << 16 >> 16, i) >>> 2 | 0));
								}
								return;
							}
							mr(10554, 3754, 45), b();
						}
						mr(7635, 3754, 46), b();
					}
					function Or(e, r, A, i) {
						var f = 0, t = 0, n = 0, a = 0, o = 0, s = 0;
						if (f = i - A | 0, i = l[e + 36 >> 2], f = h(f, i), t = l[e + 32 >> 2] - f | 0, l[e + 32 >> 2] = t, r = r ? h(i, A - r | 0) : l[e + 28 >> 2] - f | 0, l[e + 28 >> 2] = r, r >>> 0 <= 8388608) for (i = l[e + 24 >> 2], f = l[e + 40 >> 2], a = l[e + 20 >> 2], s = l[e + 4 >> 2]; o = r << 8, l[e + 28 >> 2] = o, a = a + 8 | 0, l[e + 20 >> 2] = a, A = 0, i >>> 0 < s >>> 0 && (n = i + 1 | 0, l[e + 24 >> 2] = n, A = k[l[e >> 2] + i | 0], i = n), l[e + 40 >> 2] = A, t = 255 ^ ((f << 8 | A) >>> 1 & 255 | t << 8 & 2147483392), l[e + 32 >> 2] = t, n = r >>> 0 < 32769, f = A, r = o, n;);
					}
					function Ur(e, r, A, i) {
						var f = 0, t = 0, n = 0, o = 0, s = 0, c = 0, u = 0;
						if ((0 | i) >= 2) {
							for (u = i >>> 1 | 0, f = l[e + 4 >> 2], t = l[e >> 2], i = 0; n = 32767, s = a[(o = (i << 2) + A | 0) >> 1] << 10, c = (s = ((h(65535 & (t = s - t | 0), -25727) >> 16) + h(t >> 16, -25727) | 0) + s | 0) + f | 0, o = a[o + 2 >> 1] << 10, (0 | (c = c + (f = (h(65535 & (f = o - f | 0), 9872) >>> 16 | 0) + h(f >> 16, 9872) | 0) | 0)) <= 67107839 && (n = (0 | (n = 1 + (c >> 10) >> 1)) <= -32768 ? -32768 : n), f = f + o | 0, t = t + s | 0, a[(i << 1) + r >> 1] = n, (0 | u) != (0 | (i = i + 1 | 0)););
							l[e + 4 >> 2] = f, l[e >> 2] = t;
						}
					}
					function Sr() {
						var e = 0;
						x(54540, 54572, 54612, 0, 54628, 3, 54631, 0, 54631, 0, 1898, 54633, 4), Y(54540, 4, 54640, 54656, 5, 6), e = LA(8), l[e + 4 >> 2] = 0, l[e >> 2] = 7, I(54540, 3160, 6, 54672, 54696, 8, 0 | e, 0, 0), e = LA(8), l[e + 4 >> 2] = 0, l[e >> 2] = 9, I(54540, 3168, 5, 54704, 54724, 10, 0 | e, 0, 0), e = LA(8), l[e + 4 >> 2] = 0, l[e >> 2] = 11, I(54540, 2131, 4, 54736, 54656, 12, 0 | e, 0, 0), e = LA(8), l[e + 4 >> 2] = 0, l[e >> 2] = 13, I(54540, 2144, 4, 54736, 54656, 12, 0 | e, 0, 0), T(54540, 1882, 2, 54752, 54760, 14, 15, 0);
					}
					function Jr(e, r) {
						var A, i, f = 0, t = 0, n = 0;
						f = Fr(e, 16384, 8), t = Fr(e, 16462, 8), i = Fr(e, 16469, 8), n = (0 | f) / 5 | 0, f = 16352 + (Fr(e, 16462, 8) + h(f + h(n, -5) | 0, 3) << 1) | 0, A = a[f >> 1], f = a[f + 2 >> 1] - A | 0, f = A + h((h(65535 & f, 6554) >>> 16 | 0) + h(f >> 16, 6554) | 0, (Fr(e, 16469, 8) << 1 | 1) << 16 >> 16) | 0, l[r + 4 >> 2] = f, t = 16352 + (h(n, 3) + t << 1) | 0, e = a[t >> 1], n = r, r = a[t + 2 >> 1] - e | 0, l[n >> 2] = (e + h((i << 1 | 1) << 16 >> 16, (h(65535 & r, 6554) >>> 16 | 0) + h(r >> 16, 6554) | 0) | 0) - f;
					}
					function Kr(e, r, A) {
						var i = 0, f = 0, t = 0;
						if (!(32 & k[0 | e])) e: {
							i = r;
							r: {
								if (!(e = l[(r = e) + 16 >> 2])) {
									if (mA(r)) break r;
									e = l[r + 16 >> 2];
								}
								if (e - (t = l[r + 20 >> 2]) >>> 0 < A >>> 0) {
									KA[l[r + 36 >> 2]](r, i, A);
									break e;
								}
								A: if (!(l[r + 80 >> 2] < 0)) {
									for (e = A;;) {
										if (f = e, !e) break A;
										if (10 == k[i + (e = f - 1 | 0) | 0]) break;
									}
									if (KA[l[r + 36 >> 2]](r, i, f) >>> 0 < f >>> 0) break r;
									i = i + f | 0, A = A - f | 0, t = l[r + 20 >> 2];
								}
								Ke(t, i, A), l[r + 20 >> 2] = l[r + 20 >> 2] + A;
							}
						}
					}
					function qr(e, r, A) {
						var i = 0, f = 0, t = 0, a = 0, o = 0;
						if (A) {
							if (a = l[e + 12 >> 2], (i = (f = l[e + 16 >> 2]) + A | 0) >>> 0 >= 33) {
								for (; o = e, (i = l[e + 4 >> 2]) >>> 0 > (t = l[e + 8 >> 2]) + l[e + 24 >> 2] >>> 0 ? (t = t + 1 | 0, l[e + 8 >> 2] = t, n[l[e >> 2] + (i - t | 0) | 0] = a, i = 0) : i = -1, l[o + 44 >> 2] = i | l[e + 44 >> 2], a = a >>> 8 | 0, i = (0 | f) > 15, f = f - 8 | 0, i;);
								i = A + f | 0;
							}
							l[e + 16 >> 2] = i, l[e + 12 >> 2] = r << f | a, l[e + 20 >> 2] = l[e + 20 >> 2] + A;
							return;
						}
						mr(8879, 3888, 198), b();
					}
					function _r(e, r, A, i, f) {
						var t = 0, a = 0, o = 0, s = 0, c = 0, u = 0;
						if ((0 | f) > 0) for (; t = (0 | (t = (0 | (t = (t = i | o ? (0 | (s = (t = n[0 | A]) + 8 | 0)) < (0 | (a = n[r + o | 0] - 4 | 0)) ? t + ((a << 1) - s | 0) | 0 : t + a | 0 : (0 | (t = n[0 | r])) > (0 | (a = n[0 | A] - 16 | 0)) ? t : a) << 24 >> 24)) > 0 ? t : 0)) >= 63 ? 63 : t, n[0 | A] = t, c = (o << 2) + e | 0, u = vA(2090 + (h(t, 29) + (h(t, 7281) >>> 16 | 0) | 0) | 0), l[c >> 2] = u, (0 | (o = o + 1 | 0)) != (0 | f););
					}
					function $r(e, r, A) {
						var i = 0, f = 0, t = P(0), n = P(0), a = 0, o = 0, s = 0, c = 0;
						if ((0 | A) > 0) for (a = (0 | (i = r >> 1)) <= 1 ? 1 : i, o = A << 1, i = 0, s = (0 | r) < 2;;) {
							if (r = 0, !s) for (; f = (h(r, o) + i << 2) + e | 0, t = P(d[f >> 2] * P(.7071067690849304)), c = f, f = (h(r << 1 | 1, A) + i << 2) + e | 0, n = P(d[f >> 2] * P(.7071067690849304)), d[c >> 2] = t + n, d[f >> 2] = t - n, (0 | a) != (0 | (r = r + 1 | 0)););
							if ((0 | (i = i + 1 | 0)) == (0 | A)) break;
						}
					}
					function eA(e, r, A, i) {
						n[e + 53 | 0] = 1;
						e: if (l[e + 4 >> 2] == (0 | A)) {
							n[e + 52 | 0] = 1;
							r: {
								if (!(A = l[e + 16 >> 2])) {
									if (l[e + 36 >> 2] = 1, l[e + 24 >> 2] = i, l[e + 16 >> 2] = r, 1 != (0 | i)) break e;
									if (1 == l[e + 48 >> 2]) break r;
									break e;
								}
								if ((0 | r) == (0 | A)) {
									if (2 == (0 | (A = l[e + 24 >> 2])) && (l[e + 24 >> 2] = i, A = i), 1 != l[e + 48 >> 2]) break e;
									if (1 == (0 | A)) break r;
									break e;
								}
								l[e + 36 >> 2] = l[e + 36 >> 2] + 1;
							}
							n[e + 54 | 0] = 1;
						}
					}
					function rA(e, r, A) {
						var i = 0, f = 0, t = 0, n = 0, a = 0;
						if (i = r - 1 | 0, (0 | r) >= 2) for (a = A - 65536 | 0, r = 0; n = (t = l[(f = (r << 2) + e | 0) >> 2]) << 16 >> 16, l[f >> 2] = (h(A >> 16, n) + (h(65535 & A, n) >> 16) | 0) + h(1 + (t >> 15) >> 1, A), A = (1 + (h(A, a) >> 15) >> 1) + A | 0, (0 | i) != (0 | (r = r + 1 | 0)););
						e = (i = l[(r = (i << 2) + e | 0) >> 2]) << 16 >> 16, l[r >> 2] = (h(e, A >> 16) + (h(e, 65535 & A) >> 16) | 0) + h(1 + (i >> 15) >> 1, A);
					}
					function AA(e, r, A, i) {
						var f = 0, t = 0, o = 0;
						if ((0 | (f = a[A + 2 >> 1])) > 0) for (f = l[A + 24 >> 2] + ((0 | h(65535 & f, i)) / 2 | 0) | 0, i = 0; t = k[0 | f], a[(i << 1) + e >> 1] = h(t >>> 1 & 7, 9), n[r + i | 0] = k[l[A + 20 >> 2] + ((a[A + 2 >> 1] - 1 & 0 - (1 & t)) + i | 0) | 0], a[((o = 1 | i) << 1) + e >> 1] = h(t >>> 5 | 0, 9), n[r + o | 0] = k[l[A + 20 >> 2] + ((a[A + 2 >> 1] - 1 & t << 27 >> 31) + o | 0) | 0], f = f + 1 | 0, (0 | (i = i + 2 | 0)) < a[A + 2 >> 1];);
					}
					function iA(e, r) {
						var A = 0;
						e: {
							r: {
								if ((0 | (A = n[r + 5 | 0] + h(n[r + 2 | 0], 5) | 0)) < 25) {
									if (cr(e, A, 16384, 8), (0 | (A = n[0 | r])) >= 3) break r;
									if (n[r + 1 | 0] >= 5) break e;
									if (cr(e, A, 16462, 8), cr(e, n[r + 1 | 0], 16469, 8), (0 | (A = n[r + 3 | 0])) > 2) break r;
									if (n[r + 4 | 0] > 4) break e;
									cr(e, A, 16462, 8), cr(e, n[r + 4 | 0], 16469, 8);
									return;
								}
								mr(7514, 3846, 44), b();
							}
							mr(7692, 3846, 47), b();
						}
						mr(4720, 3846, 48), b();
					}
					function fA(e, r) {
						e: if ((0 | r) >= 1024) {
							if (e *= 898846567431158e293, r >>> 0 < 2047) {
								r = r - 1023 | 0;
								break e;
							}
							e *= 898846567431158e293, r = ((0 | r) >= 3069 ? 3069 : r) - 2046 | 0;
						} else (0 | r) > -1023 || (e *= 2004168360008973e-307, r >>> 0 > 4294965304 ? r = r + 969 | 0 : (e *= 2004168360008973e-307, r = ((0 | r) <= -2960 ? -2960 : r) + 1938 | 0));
						return s(0, 0), s(1, r + 1023 << 20), e * +c();
					}
					function tA(e, r) {
						var A = 0, i = 0, f = 0, t = 0, a = 0;
						if ((0 | r) <= 0) return 0;
						if (r >>> 0 >= 4) {
							for (a = -4 & r; f = (i = f) + 4 | 0, (0 | a) != (0 | (A = A + 4 | 0)););
							A = n[(3 | i) + e | 0] + (n[(2 | i) + e | 0] + ((k[e + i | 0] << 16) + (n[(1 | i) + e | 0] << 8) | 0) << 8) | 0;
						}
						if (r &= 3) for (; A = n[e + f | 0] + (A << 8) | 0, f = f + 1 | 0, (0 | r) != (0 | (t = t + 1 | 0)););
						return A;
					}
					function nA(e, r) {
						var A, i = 0, f = 0;
						l[e + 4608 >> 2] = r, i = l[e + 4576 >> 2], A = 2 == l[e + 4580 >> 2] ? (((0 | i) / -16 | 0) + r | 0) - 2e3 | 0 : r, f = 39600, r = 106;
						e: {
							switch (i - 8 | 0) {
								case 4:
									f = 39712, r = 154;
									break e;
								case 0: break e;
							}
							f = 39872, r = 190;
						}
						r = (0 | (r = (0 | r) > (0 | (i = ((A + 200 | 0) / 400 | 0) - 10 | 0)) ? i : r)) > 0 ? h(k[r + f | 0], 21) : 0, l[e + 4716 >> 2] = r;
					}
					function aA(e, r) {
						var A = 0, i = 0, f = 0, t = 0, n = 0;
						if (f = l[e + 12 >> 2], (A = l[e + 16 >> 2]) >>> 0 < r >>> 0) for (i = l[e + 8 >> 2], n = l[e + 4 >> 2]; i >>> 0 < n >>> 0 ? (i = i + 1 | 0, l[e + 8 >> 2] = i, t = k[l[e >> 2] + (n - i | 0) | 0]) : t = 0, f |= t << A, t = (0 | A) < 17, A = A + 8 | 0, t;);
						return l[e + 16 >> 2] = A - r, l[e + 12 >> 2] = f >>> r, l[e + 20 >> 2] = l[e + 20 >> 2] + r, ~(-1 << r) & f;
					}
					function oA(e, r, A, i) {
						var f = 0, t = 0, n = 0, o = 0, s = 0, c = 0, u = 0, b = 0;
						if ((0 | (f = l[e + 8 >> 2])) > 0) for (s = ((A << 1) + i | 0) - 1 | 0, c = l[e + 104 >> 2], n = l[e + 32 >> 2], o = g[n >> 1]; u = (t << 2) + r | 0, b = k[(h(f, s) + t | 0) + c | 0] - -64 | 0, f = a[((t = t + 1 | 0) << 1) + n >> 1], l[u >> 2] = h(b, h(f - (o << 16 >> 16) << A, i)) >> 2, o = f, (0 | (f = l[e + 8 >> 2])) > (0 | t););
					}
					function sA(e, r, A, i, f) {
						var t = 0, n = 0, o = 0, s = 0, c = 0;
						if ((0 | f) > 0) for (t = l[e >> 2], n = a[i + 2 >> 1], o = a[i >> 1], i = 0; t = (a[(i << 1) + A >> 1] << 8) + t | 0, l[(i << 2) + r >> 2] = t, c = l[e + 4 >> 2], s = 65532 & (t <<= 2), t >>= 16, l[e + 4 >> 2] = (h(s, n) >> 16) + h(t, n), t = (h(t, o) + c | 0) + (h(o, s) >> 16) | 0, l[e >> 2] = t, (0 | f) != (0 | (i = i + 1 | 0)););
					}
					function cA(e, r, A, i) {
						var f = 0;
						if ((0 | r) <= 399) {
							for (; f = f + 1 | 0, (0 | (r <<= 1)) < 400;);
							f <<= 3;
						}
						e: {
							switch (e - 1e3 | 0) {
								case 0:
									e = f - 16 | 96 + (A << 5) & 224;
									break e;
								case 2:
									e = (((0 | A) <= 1102 ? 1102 : A) << 5) - -64 & 96 | f | 128;
									break e;
							}
							e = f + 240 | A << 4 | 96;
						}
						return 255 & (e | (2 == (0 | i)) << 2);
					}
					function uA(e, r, A) {
						var i = 0;
						if (!A) return l[e + 4 >> 2] == l[r + 4 >> 2];
						if ((0 | e) == (0 | r)) return 1;
						i = l[e + 4 >> 2], e = k[0 | i], A = l[r + 4 >> 2];
						e: if (!(!e | (0 | (r = k[0 | A])) != (0 | e))) for (;;) {
							if (r = k[A + 1 | 0], !(e = k[i + 1 | 0])) break e;
							if (A = A + 1 | 0, i = i + 1 | 0, (0 | e) != (0 | r)) break;
						}
						return (0 | e) == (0 | r);
					}
					function bA(e, r, A) {
						var i, f = 0;
						return O = i = O - 304 | 0, f = -1, (0 | r) <= 0 || (f = 0, (0 | r) != (0 | A) && (f = -1, (0 | r) > (0 | A) || (l[i + 8 >> 2] = 0, (f = Wr(i + 4 | 0, vr((e + A | 0) - r | 0, e, r), r)) || (f = (e = Ge(i + 4 | 0, l[i + 8 >> 2], e, A, 1)) >> 31 & e)))), O = i + 304 | 0, f;
					}
					function lA(e, r) {
						var A, i, f = 0;
						return (i = 1 - (f = .5 * (A = e * e))) + (1 - i - f + (A * (A * (A * (2480158728947673e-20 * A - .001388888888887411) + .0416666666666666) + (f = A * A) * f * (A * (-11359647557788195e-27 * A + 2.087572321298175e-9) - 2.7557314351390663e-7)) - e * r));
					}
					function kA(e) {
						var r = 0;
						e: {
							if ((0 | e) < 0) {
								if (r = 0, e >>> 0 < 4294967105) break e;
								return l[39488 + (r = (e = 0 - e | 0) >>> 3 & 536870908) >> 2] - h(a[r + 39520 >> 1], 31 & e) | 0;
							}
							r = 32767, e >>> 0 > 191 || (r = h(a[39520 + (r = e >>> 3 & 536870908) >> 1], 31 & e) + l[r + 39552 >> 2] | 0);
						}
						return r;
					}
					function gA(e) {
						var r = 0;
						e: {
							r: {
								A: {
									i: {
										if ((0 | e) <= 15999) {
											if (8e3 == (0 | e)) break i;
											if (12e3 != (0 | e)) break A;
											return 4;
										}
										if (16e3 == (0 | e)) break r;
										if (r = 1, 48e3 == (0 | e)) break e;
										if (24e3 != (0 | e)) break A;
										return 2;
									}
									return 6;
								}
								mr(11098, 3395, 84), b();
							}
							r = 3;
						}
						return r;
					}
					function vA(e) {
						var r = 0, A = 0, i = 0;
						return r = 0, (0 | e) < 0 || (r = 2147483647, e >>> 0 > 3966 || (r = 127 & e, r = (i = 1 << (A = e >>> 7 | 0)) + (e >>> 0 <= 2047 ? (h(h(128 - r | 0, r), -174) >> 16) + r << A >> 7 : h((h(h(128 - r | 0, r), -174) >> 16) + r | 0, i >>> 7 | 0)) | 0)), r;
					}
					function dA(e, r, A, i) {
						var f, t, n, a, o = 0, s = 0;
						return a = h(o = A >>> 16 | 0, s = e >>> 16 | 0), o = (65535 & (s = ((n = h(f = 65535 & A, t = 65535 & e)) >>> 16 | 0) + h(s, f) | 0)) + h(o, t) | 0, U = (h(r, A) + a | 0) + h(e, i) + (s >>> 16) + (o >>> 16) | 0, 65535 & n | o << 16;
					}
					function wA(e, r) {
						var A, i;
						return e - ((A = e * e) * (.5 * r - (A * (A * A) * (158969099521155e-24 * A - 2.5050760253406863e-8) + (A * (27557313707070068e-22 * A - .0001984126982985795) + .00833333333332249)) * (i = A * e)) - r + .16666666666666632 * i);
					}
					function hA(e, r, A) {
						var i;
						if (!(i = l[e + 16 >> 2])) return l[e + 36 >> 2] = 1, l[e + 24 >> 2] = A, void (l[e + 16 >> 2] = r);
						e: {
							if ((0 | r) == (0 | i)) {
								if (2 != l[e + 24 >> 2]) break e;
								l[e + 24 >> 2] = A;
								return;
							}
							n[e + 54 | 0] = 1, l[e + 24 >> 2] = 2, l[e + 36 >> 2] = l[e + 36 >> 2] + 1;
						}
					}
					function PA(e, r, A, i) {
						var f = 0;
						return f = r, r = h(i, 40) + 20 | 0, f = (0 | h(f + h(r, 200 - A | 0) | 0, 3)) / 3200 | 0, (0 | (e = (0 | (e = (r + ((0 | h((e << 3) - (r << 1) | 0, 240)) / (240 + (48e3 / (0 | A) | 0) | 0) | 0) | 0) / 8 | 0)) > (0 | f) ? f : e)) > (i << 3 | 4) ? (0 | e) >= 257 ? 257 : e : 0;
					}
					function pA(e, r) {
						var A;
						return e = 255 & (A = n[0 | e]), (0 | A) < 0 ? (r << (e >>> 3 & 3)) / 400 | 0 : 96 & ~e ? 3 == (0 | (e = e >>> 3 & 3)) ? (0 | h(r, 60)) / 1e3 | 0 : (r << e) / 100 | 0 : 8 & e ? (0 | r) / 50 | 0 : (0 | r) / 100 | 0;
					}
					function BA(e, r, A, i, f) {
						var t;
						if (O = t = O - 256 | 0, !(73728 & f | (0 | A) <= (0 | i))) {
							if (hr(t, 255 & r, (A = (i = A - i | 0) >>> 0 < 256) ? i : 256), !A) for (; Kr(e, t, 256), (i = i - 256 | 0) >>> 0 > 255;);
							Kr(e, t, i);
						}
						O = t + 256 | 0;
					}
					function CA(e) {
						var r = 0, A = 0, i = 0;
						for (i = l[e >> 2]; (A = n[0 | i]) - 48 >>> 0 < 10;) i = i + 1 | 0, l[e >> 2] = i, r = r >>> 0 <= 214748364 ? (0 | (A = A - 48 | 0)) > (2147483647 ^ (r = h(r, 10))) ? -1 : A + r | 0 : -1;
						return r;
					}
					function mA(e) {
						var r = 0;
						return r = l[e + 72 >> 2], l[e + 72 >> 2] = r - 1 | r, 8 & (r = l[e >> 2]) ? (l[e >> 2] = 32 | r, -1) : (l[e + 4 >> 2] = 0, l[e + 8 >> 2] = 0, r = l[e + 44 >> 2], l[e + 28 >> 2] = r, l[e + 20 >> 2] = r, l[e + 16 >> 2] = r + l[e + 48 >> 2], 0);
					}
					function QA(e) {
						var r = 0, A = 0, i = 0, f = 0, t = 0;
						for (A = 1 << (r = 31 - B(e) >> 1); e = e - ((i = (t = (f << 1) + A << r) >>> 0 > e >>> 0) ? 0 : t) | 0, f = (i ? 0 : A) + f | 0, i = (0 | r) > 0, A = A >>> 1 | 0, r = r - 1 | 0, i;);
						return f;
					}
					function DA(e, r, A) {
						l[e + 24 >> 2] = 0, l[e + 28 >> 2] = -2147483648, l[e + 16 >> 2] = 0, l[e + 20 >> 2] = 33, l[e + 8 >> 2] = 0, l[e + 12 >> 2] = 0, l[e >> 2] = r, l[e + 32 >> 2] = 0, l[e + 36 >> 2] = 0, l[e + 40 >> 2] = -1, l[e + 44 >> 2] = 0, l[e + 4 >> 2] = A;
					}
					function yA(e) {
						var r, A;
						return (e = (r = l[14946]) + (A = e + 7 & -8) | 0) >>> 0 <= r >>> 0 && A || e >>> 0 > qA() << 16 >>> 0 && !(0 | j(0 | e)) ? (l[14984] = 48, -1) : (l[14946] = e, r);
					}
					function IA(e, r, A, i) {
						var f, t = 0, n = 0, a = P(0);
						if ((0 | (f = (0 | A) > (0 | i) ? i : A)) > 0) for (i = 0; n = (t = i << 2) + e | 0, a = P(jr(r, r + t | 0, A - i | 0)), d[n >> 2] = a, (0 | f) != (0 | (i = i + 1 | 0)););
					}
					function EA(e, r) {
						var A = 0;
						return r && (!(r = pr(r, 59316)) | l[r + 8 >> 2] & (-1 ^ l[e + 8 >> 2]) || uA(l[e + 12 >> 2], l[r + 12 >> 2], 0) && (A = uA(l[e + 16 >> 2], l[r + 16 >> 2], 0))), A;
					}
					function zA(e) {
						var r;
						return 24 != (0 | (r = B(e))) && (e = e >>> 0 <= 127 ? e << r - 24 | e >>> 56 - r : e << r + 8 | e >>> 24 - r), 3968 + ((e &= 127) - (r << 7) + (h(h(e, 128 - e | 0), 179) >>> 16) | 0) | 0;
					}
					function ZA(e) {
						var r, A, i = 0;
						return i = (A = (i = l[e + 28 >> 2]) >>> 16 - (r = B(i)) | 0) >>> 12 | 0, ((((l[e + 20 >> 2] << 3) + (r << 3) | 0) - (v[33456 + (i << 2) >> 2] < A >>> 0) | 0) - i | 0) - 248 | 0;
					}
					function GA(e, r) {
						var A, i;
						(A = l[e + 8 >> 2]) + l[e + 24 >> 2] >>> 0 > r >>> 0 && (mr(2966, 3888, 238), b()), vr(((i = l[e >> 2]) + r | 0) - A | 0, (l[e + 4 >> 2] + i | 0) - A | 0, A), l[e + 4 >> 2] = r;
					}
					function NA(e) {
						var r = P(0), A = P(0);
						if (r = P(C(e)), !((A = P(e - r)) < P(.5))) {
							if (e = P(m(e)), A > P(.5)) return e;
							A = e, e = P(r * P(.5)), r = P(e - P(C(e))) == P(0) ? r : A;
						}
						return r;
					}
					function WA(e, r) {
						return e ? (57216 == (-128 & r) | r >>> 0 <= 127 ? (n[0 | e] = r, e = 1) : (l[14984] = 25, e = -1), e) : 0;
					}
					function MA(e, r) {
						var A;
						return A = v[e + 28 >> 2] / (r >>> 0) | 0, l[e + 36 >> 2] = A, (e = (v[e + 32 >> 2] / (A >>> 0) ^ -1) + r | 0) >>> 0 <= r >>> 0 ? e : 0;
					}
					function TA(e) {
						var r;
						return Er(e), r = Er(e + 4264 | 0), l[e + 8536 >> 2] = 0, l[e + 8528 >> 2] = 0, l[e + 8532 >> 2] = 0, l[e + 8548 >> 2] = 0, r;
					}
					function FA(e, r) {
						var A;
						return (0 | e) < 252 ? (n[0 | r] = e, 1) : (A = e, e |= -4, n[r + 1 | 0] = A - (255 & e) >>> 2, n[0 | r] = e, 2);
					}
					function HA(e) {
						var r = 0;
						(e |= 0) && (Ce(l[e + 4 >> 2]), Ce(l[e + 8 >> 2]), (r = l[e + 12 >> 2]) && Ce(r), Ce(e));
					}
					function jA(e) {
						var r;
						return (-1 >>> (r = 31 & e) & -2) << r | (-1 << (e = 0 - e & 31) & -2) >>> e;
					}
					function LA(e) {
						return (e = Ae(e >>> 0 <= 1 ? 1 : e)) || (Z(), b()), e;
					}
					function RA(e, r) {
						var A = r, i = Fr(e, 16409, 8);
						l[A >> 2] = i;
					}
					function VA(e) {
						return e ? 31 - B(e - 1 ^ e) | 0 : 32;
					}
					function XA(e, r, A, i) {
						H(0 | e, 0 | r, 8, 0, 0 | A, -1, 0 | i);
					}
					function YA(e) {
						hr(e + 12 | 0, 0, 13992);
					}
					function xA(e, r) {
						cr(e, r, 16409, 8);
					}
					function OA(e, r, A, i) {
						ar(e, r, A, i);
					}
					function UA(e) {
						Ce(e |= 0);
					}
					function SA(e) {}
					f(r = k, 1024, "YXNzZXJ0aW9uIGZhaWxlZDogZW5jQ29udHJvbC0+bkNoYW5uZWxzSW50ZXJuYWwgPT0gMSB8fCBwc0VuYy0+c3RhdGVfRnh4WyAwIF0uc0Ntbi5mc19rSHogPT0gcHNFbmMtPnN0YXRlX0Z4eFsgMSBdLnNDbW4uZnNfa0h6AGFzc2VydGlvbiBmYWlsZWQ6IGluTGVuID49IFMtPkZzX2luX2tIegBhc3NlcnRpb24gZmFpbGVkOiBTLT5pbnB1dERlbGF5IDw9IFMtPkZzX2luX2tIegBhc3NlcnRpb24gZmFpbGVkOiB0YXJnZXRfcHRyICsgc2ZfbGVuZ3RoXzhrSHogPD0gZnJhbWVfNGtIeiArIGZyYW1lX2xlbmd0aF80a0h6AGFzc2VydGlvbiBmYWlsZWQ6IGJhc2lzX3B0ciArIHNmX2xlbmd0aF84a0h6IDw9IGZyYW1lXzRrSHogKyBmcmFtZV9sZW5ndGhfNGtIegBhc3NlcnRpb24gZmFpbGVkOiBiYXNpc19wdHIgPj0gZnJhbWVfNGtIegBhc3NlcnRpb24gZmFpbGVkOiB4ICE9IHkALSsgICAwWDB4AHVuc2lnbmVkIHNob3J0AGFzc2VydGlvbiBmYWlsZWQ6IGNvZGVkQmFuZHMgPiBzdGFydAB1bnNpZ25lZCBpbnQAaW52YWxpZCBhcmd1bWVudABhc3NlcnRpb24gZmFpbGVkOiAhcmV0AGZsb2F0AHVpbnQ2NF90AHN1Y2Nlc3MAYXNzZXJ0aW9uIGZhaWxlZDogTj4xCmFsZ191bnF1YW50KCkgbmVlZHMgYXQgbGVhc3QgdHdvIGRpbWVuc2lvbnMAYXNzZXJ0aW9uIGZhaWxlZDogTj4xCmFsZ19xdWFudCgpIG5lZWRzIGF0IGxlYXN0IHR3byBkaW1lbnNpb25zAGFzc2VydGlvbiBmYWlsZWQ6IHN0LT5EZWNDb250cm9sLm5DaGFubmVsc0FQSSA9PSBzdC0+Y2hhbm5lbHMAYXNzZXJ0aW9uIGZhaWxlZDogc3QtPkRlY0NvbnRyb2wuQVBJX3NhbXBsZVJhdGUgPT0gc3QtPkZzAHVua25vd24gZXJyb3IAaW50ZXJuYWwgZXJyb3IAZGVzdHJveV9oYW5kbGVyAE9wdXNTY3JpcHRIYW5kbGVyAGFzc2VydGlvbiBmYWlsZWQ6IHBzRGVjLT5wc05MU0ZfQ0ItPm9yZGVyID09IHBzRGVjLT5MUENfb3JkZXIAYXNzZXJ0aW9uIGZhaWxlZDogcHNFbmNDLT5wc05MU0ZfQ0ItPm9yZGVyID09IHBzRW5jQy0+cHJlZGljdExQQ09yZGVyAHVuc2lnbmVkIGNoYXIAYXNzZXJ0aW9uIGZhaWxlZDogZCA8PSBsZW4AYXNzZXJ0aW9uIGZhaWxlZDogZmw8PWZtAGNvcnJ1cHRlZCBzdHJlYW0AX2VuY29kZXJfY3RsAF9kZWNvZGVyX2N0bABib29sAGJ1ZmZlciB0b28gc21hbGwAZW1zY3JpcHRlbjo6dmFsAGFzc2VydGlvbiBmYWlsZWQ6IGJ1Zl9sZW4gPj0gcHNFbmMtPnNDbW4ucGl0Y2hfTFBDX3dpbl9sZW5ndGgAYXNzZXJ0aW9uIGZhaWxlZDogcHNEZWMtPmx0cF9tZW1fbGVuZ3RoID49IHBzRGVjLT5mcmFtZV9sZW5ndGgAYXNzZXJ0aW9uIGZhaWxlZDogTUFYX0ZSQU1FX0xFTkdUSCA+PSBwc0VuY0MtPmZyYW1lX2xlbmd0aABhc3NlcnRpb24gZmFpbGVkOiAoIHBzRW5jLT5zQ21uLnN1YmZyX2xlbmd0aCAqIHBzRW5jLT5zQ21uLm5iX3N1YmZyICkgPT0gcHNFbmMtPnNDbW4uZnJhbWVfbGVuZ3RoAGFzc2VydGlvbiBmYWlsZWQ6IGVuY0NvbnRyb2wtPm5DaGFubmVsc0ludGVybmFsID09IDEgfHwgcHNFbmMtPnN0YXRlX0Z4eFsgMSBdLnNDbW4uaW5wdXRCdWZJeCA9PSBwc0VuYy0+c3RhdGVfRnh4WyAxIF0uc0Ntbi5mcmFtZV9sZW5ndGgAYXNzZXJ0aW9uIGZhaWxlZDogcHNFbmMtPnN0YXRlX0Z4eFsgMCBdLnNDbW4uaW5wdXRCdWZJeCA9PSBwc0VuYy0+c3RhdGVfRnh4WyAwIF0uc0Ntbi5mcmFtZV9sZW5ndGgAYXNzZXJ0aW9uIGZhaWxlZDogT3JkZXIgPD0gbGVuZ3RoAC4vY2VsdC9waXRjaC5oAHVuc2lnbmVkIGxvbmcAc3RkOjp3c3RyaW5nAHN0ZDo6c3RyaW5nAHN0ZDo6dTE2c3RyaW5nAHN0ZDo6dTMyc3RyaW5nAGFzc2VydGlvbiBmYWlsZWQ6IHJldD09cGFja2V0X2ZyYW1lX3NpemUAYXNzZXJ0aW9uIGZhaWxlZDogcmV0PT1mcmFtZV9zaXplLXBhY2tldF9mcmFtZV9zaXplAGFzc2VydGlvbiBmYWlsZWQ6IHBjbV9jb3VudCA9PSBmcmFtZV9zaXplAGFzc2VydGlvbiBmYWlsZWQ6IF90aGlzLT5vZmZzK190aGlzLT5lbmRfb2Zmczw9X3NpemUAaW52YWxpZCBzdGF0ZQBhc3NlcnRpb24gZmFpbGVkOiBLPjAKYWxnX3VucXVhbnQoKSBuZWVkcyBhdCBsZWFzdCBvbmUgcHVsc2UAYXNzZXJ0aW9uIGZhaWxlZDogSz4wCmFsZ19xdWFudCgpIG5lZWRzIGF0IGxlYXN0IG9uZSBwdWxzZQBkb3VibGUAX2VuY29kZQBfZGVjb2RlAGFzc2VydGlvbiBmYWlsZWQ6IHN0LT5zdGFydCA8IHN0LT5lbmQAYXNzZXJ0aW9uIGZhaWxlZDogc3RhcnQgPD0gZW5kAHZvaWQAYXNzZXJ0aW9uIGZhaWxlZDogZmluICE9IGZvdXQKSW4tcGxhY2UgRkZUIG5vdCBzdXBwb3J0ZWQAcmVxdWVzdCBub3QgaW1wbGVtZW50ZWQAbWVtb3J5IGFsbG9jYXRpb24gZmFpbGVkAHNpbGsvY2hlY2tfY29udHJvbF9pbnB1dC5jAHNpbGsvc29ydC5jAGNlbHQvY2VsdC5jAGNlbHQva2lzc19mZnQuYwBjZWx0L2N3cnMuYwBzaWxrL2RlY29kZXJfc2V0X2ZzLmMAc2lsay9lbmNvZGVfcHVsc2VzLmMAc2lsay9kZWNvZGVfcHVsc2VzLmMAc2lsay9lbmNvZGVfaW5kaWNlcy5jAHNpbGsvZGVjb2RlX2luZGljZXMuYwBjZWx0L2JhbmRzLmMAc2lsay9wcm9jZXNzX05MU0ZzLmMAc2lsay9MUENfYW5hbHlzaXNfZmlsdGVyLmMAc2lsay9yZXNhbXBsZXIuYwBjZWx0L2NlbHRfZW5jb2Rlci5jAHNyYy9vcHVzX2VuY29kZXIuYwBjZWx0L2NlbHRfZGVjb2Rlci5jAHNyYy9vcHVzX2RlY29kZXIuYwBjZWx0L3ZxLmMAc2lsay9kZWNvZGVfcGl0Y2guYwBjZWx0L3BpdGNoLmMAY2VsdC9yYXRlLmMAc2lsay9pbnRlcnBvbGF0ZS5jAHNpbGsvZGVjb2RlX2NvcmUuYwBzaWxrL2RlY29kZV9mcmFtZS5jAHNpbGsvTkxTRl9lbmNvZGUuYwBjZWx0L2xhcGxhY2UuYwBzaWxrL3N0ZXJlb19lbmNvZGVfcHJlZC5jAGNlbHQvY2VsdF9scGMuYwBjZWx0L2VudGVuYy5jAGNlbHQvZW50ZGVjLmMAc2lsay9jb250cm9sX2NvZGVjLmMAc2lsay9OU1FfZGVsX2RlYy5jAHNpbGsvTkxTRl9WUV93ZWlnaHRzX2xhcm9pYS5jAHNpbGsvcmVzYW1wbGVyX3ByaXZhdGVfZG93bl9GSVIuYwBzaWxrL05MU0ZfVlEuYwBzaWxrL05TUS5jAHNpbGsvZmxvYXQvYXBwbHlfc2luZV93aW5kb3dfRkxQLmMAc2lsay9mbG9hdC9zb3J0X0ZMUC5jAHNpbGsvZmxvYXQvZmluZF9waXRjaF9sYWdzX0ZMUC5jAHNpbGsvZmxvYXQvZmluZF9wcmVkX2NvZWZzX0ZMUC5jAHNpbGsvZmxvYXQvc2NodXJfRkxQLmMAc2lsay9mbG9hdC9MUENfYW5hbHlzaXNfZmlsdGVyX0ZMUC5jAHNpbGsvZmxvYXQvd2FycGVkX2F1dG9jb3JyZWxhdGlvbl9GTFAuYwBzaWxrL2Zsb2F0L3BpdGNoX2FuYWx5c2lzX2NvcmVfRkxQLmMAc2lsay9mbG9hdC9lbmNvZGVfZnJhbWVfRkxQLmMAc2lsay9mbG9hdC9idXJnX21vZGlmaWVkX0ZMUC5jAHNpbGsvZmxvYXQvZmluZF9MUENfRkxQLmMAc2lsay9lbmNfQVBJLmMAc2lsay9kZWNfQVBJLmMAc2lsay9DTkcuYwBzaWxrL1ZBRC5jAHNpbGsvUExDLmMAc2lsay9OTFNGMkEuYwBhc3NlcnRpb24gZmFpbGVkOiBDKmViaXRzW2pdPDxCSVRSRVMgPT0gYml0c1tqXQBhc3NlcnRpb24gZmFpbGVkOiBjb21wbGV4aXR5IDw9IFNJTEtfUEVfTUFYX0NPTVBMRVgAYXNzZXJ0aW9uIGZhaWxlZDogY29tcGxleGl0eSA+PSBTSUxLX1BFX01JTl9DT01QTEVYAGFzc2VydGlvbiBmYWlsZWQ6IHN0LT5sYXN0X3BpdGNoX2luZGV4IDw9IFBMQ19QSVRDSF9MQUdfTUFYAGFzc2VydGlvbiBmYWlsZWQ6IF9uYml0czw9RUNfU1lNX0JJVFMAYXNzZXJ0aW9uIGZhaWxlZDogaXhbIG4gXVsgMSBdIDwgU1RFUkVPX1FVQU5UX1NVQl9TVEVQUwBhc3NlcnRpb24gZmFpbGVkOiBwc0VuY0MtPnByZWRpY3RMUENPcmRlciA8PSBNQVhfTFBDX09SREVSAGFzc2VydGlvbiBmYWlsZWQ6IGVuY0NvbnRyb2wgIT0gTlVMTABhc3NlcnRpb24gZmFpbGVkOiBzdC0+YXJjaCA8PSBPUFVTX0FSQ0hNQVNLAGFzc2VydGlvbiBmYWlsZWQ6IChvcHVzX2N1c3RvbV9kZWNvZGVyX2N0bChjZWx0X2RlYywgNDAyOCkpID09IE9QVVNfT0sAYXNzZXJ0aW9uIGZhaWxlZDogKG9wdXNfY3VzdG9tX2RlY29kZXJfY3RsKGNlbHRfZGVjLCAxMDAwOCwgKCgodm9pZCkoKHN0LT5zdHJlYW1fY2hhbm5lbHMpID09IChvcHVzX2ludDMyKTApKSwgKG9wdXNfaW50MzIpKHN0LT5zdHJlYW1fY2hhbm5lbHMpKSkpID09IE9QVVNfT0sAYXNzZXJ0aW9uIGZhaWxlZDogKG9wdXNfY3VzdG9tX2RlY29kZXJfY3RsKGNlbHRfZGVjLCAxMDAxMiwgKCgodm9pZCkoKGVuZGJhbmQpID09IChvcHVzX2ludDMyKTApKSwgKG9wdXNfaW50MzIpKGVuZGJhbmQpKSkpID09IE9QVVNfT0sAYXNzZXJ0aW9uIGZhaWxlZDogKG9wdXNfY3VzdG9tX2RlY29kZXJfY3RsKGNlbHRfZGVjLCAxMDAxMCwgKCgodm9pZCkoKHN0YXJ0X2JhbmQpID09IChvcHVzX2ludDMyKTApKSwgKG9wdXNfaW50MzIpKHN0YXJ0X2JhbmQpKSkpID09IE9QVVNfT0sAYXNzZXJ0aW9uIGZhaWxlZDogKG9wdXNfY3VzdG9tX2RlY29kZXJfY3RsKGNlbHRfZGVjLCAxMDAxMCwgKCgodm9pZCkoKDApID09IChvcHVzX2ludDMyKTApKSwgKG9wdXNfaW50MzIpKDApKSkpID09IE9QVVNfT0sAYXNzZXJ0aW9uIGZhaWxlZDogKG9wdXNfY3VzdG9tX2RlY29kZXJfY3RsKGNlbHRfZGVjLCA0MDMxLCAoKCZyZWR1bmRhbnRfcm5nKSArICgoJnJlZHVuZGFudF9ybmcpIC0gKG9wdXNfdWludDMyKikoJnJlZHVuZGFudF9ybmcpKSkpKSA9PSBPUFVTX09LAGFzc2VydGlvbiBmYWlsZWQ6IChvcHVzX2N1c3RvbV9kZWNvZGVyX2N0bChjZWx0X2RlYywgMTAwMTUsICgoJmNlbHRfbW9kZSkgKyAoKCZjZWx0X21vZGUpIC0gKGNvbnN0IE9wdXNDdXN0b21Nb2RlKiopKCZjZWx0X21vZGUpKSkpKSA9PSBPUFVTX09LAGFzc2VydGlvbiBmYWlsZWQ6IEwgPj0gSwBhc3NlcnRpb24gZmFpbGVkOiBMID4gMCAmJiBMIDw9IE1BWF9GUkFNRV9MRU5HVEgAYXNzZXJ0aW9uIGZhaWxlZDogc3ViZnJfbGVuZ3RoICogbmJfc3ViZnIgPD0gTUFYX0ZSQU1FX1NJWkUAYXNzZXJ0aW9uIGZhaWxlZDogc3QtPnBvc3RmaWx0ZXJfcGVyaW9kIDwgTUFYX1BFUklPRABhc3NlcnRpb24gZmFpbGVkOiBzdC0+cG9zdGZpbHRlcl9wZXJpb2Rfb2xkIDwgTUFYX1BFUklPRABhc3NlcnRpb24gZmFpbGVkOiBzdC0+bW9kZSA9PSBNT0RFX0hZQlJJRCB8fCBjdXJyX2JhbmR3aWR0aCA9PSBPUFVTX0JBTkRXSURUSF9XSURFQkFORABhc3NlcnRpb24gZmFpbGVkOiBsYWcgPiAwIHx8IHNpZ25hbFR5cGUgIT0gVFlQRV9WT0lDRUQAYXNzZXJ0aW9uIGZhaWxlZDogb3JkZXIgPj0gMCAmJiBvcmRlciA8PSBTSUxLX01BWF9PUkRFUl9MUEMAZW1zY3JpcHRlbjo6bWVtb3J5X3ZpZXc8c2hvcnQ+AGVtc2NyaXB0ZW46Om1lbW9yeV92aWV3PHVuc2lnbmVkIHNob3J0PgBlbXNjcmlwdGVuOjptZW1vcnlfdmlldzxpbnQ+AGVtc2NyaXB0ZW46Om1lbW9yeV92aWV3PHVuc2lnbmVkIGludD4AZW1zY3JpcHRlbjo6bWVtb3J5X3ZpZXc8ZmxvYXQ+AGVtc2NyaXB0ZW46Om1lbW9yeV92aWV3PHVpbnQ4X3Q+AGVtc2NyaXB0ZW46Om1lbW9yeV92aWV3PGludDhfdD4AZW1zY3JpcHRlbjo6bWVtb3J5X3ZpZXc8dWludDE2X3Q+AGVtc2NyaXB0ZW46Om1lbW9yeV92aWV3PGludDE2X3Q+AGVtc2NyaXB0ZW46Om1lbW9yeV92aWV3PHVpbnQ2NF90PgBlbXNjcmlwdGVuOjptZW1vcnlfdmlldzxpbnQ2NF90PgBlbXNjcmlwdGVuOjptZW1vcnlfdmlldzx1aW50MzJfdD4AZW1zY3JpcHRlbjo6bWVtb3J5X3ZpZXc8aW50MzJfdD4AZW1zY3JpcHRlbjo6bWVtb3J5X3ZpZXc8Y2hhcj4AZW1zY3JpcHRlbjo6bWVtb3J5X3ZpZXc8dW5zaWduZWQgY2hhcj4Ac3RkOjpiYXNpY19zdHJpbmc8dW5zaWduZWQgY2hhcj4AZW1zY3JpcHRlbjo6bWVtb3J5X3ZpZXc8c2lnbmVkIGNoYXI+AGVtc2NyaXB0ZW46Om1lbW9yeV92aWV3PGxvbmc+AGVtc2NyaXB0ZW46Om1lbW9yeV92aWV3PHVuc2lnbmVkIGxvbmc+AGVtc2NyaXB0ZW46Om1lbW9yeV92aWV3PGRvdWJsZT4AYXNzZXJ0aW9uIGZhaWxlZDogZmwrZnM8PTMyNzY4AGFzc2VydGlvbiBmYWlsZWQ6IGZsPDMyNzY4AGFzc2VydGlvbiBmYWlsZWQ6IEZzX2tIeiA9PSA4AGFzc2VydGlvbiBmYWlsZWQ6IHN0LT5zdGFydCA9PSAwIHx8IHN0LT5zdGFydCA9PSAxNwBhc3NlcnRpb24gZmFpbGVkOiBxbiA8PSAyNTYAYXNzZXJ0aW9uIGZhaWxlZDogZD09MTAgfHwgZD09MTYAYXNzZXJ0aW9uIGZhaWxlZDogZnNfa0h6ID09IDggfHwgZnNfa0h6ID09IDEyIHx8IGZzX2tIeiA9PSAxNgBhc3NlcnRpb24gZmFpbGVkOiBGc19rSHogPT0gOCB8fCBGc19rSHogPT0gMTIgfHwgRnNfa0h6ID09IDE2AGFzc2VydGlvbiBmYWlsZWQ6IHBzRGVjLT5MUENfb3JkZXIgPT0gMTAgfHwgcHNEZWMtPkxQQ19vcmRlciA9PSAxNgBhc3NlcnRpb24gZmFpbGVkOiBkID49IDYAYXNzZXJ0aW9uIGZhaWxlZDogdHlwZU9mZnNldCA+PSAwICYmIHR5cGVPZmZzZXQgPCA2AGFzc2VydGlvbiBmYWlsZWQ6IHBzUmFuZ2VFbmMtPm9mZnMgPD0gMTI3NQBhc3NlcnRpb24gZmFpbGVkOiBzUmFuZ2VFbmNfY29weTIub2ZmcyA8PSAxMjc1AGFzc2VydGlvbiBmYWlsZWQ6IG4gPCAyNQBhc3NlcnRpb24gZmFpbGVkOiBtPT00AGFzc2VydGlvbiBmYWlsZWQ6IHBzRW5jLT5zQ21uLm5iX3N1YmZyID09IDIgfHwgcHNFbmMtPnNDbW4ubmJfc3ViZnIgPT0gNABhc3NlcnRpb24gZmFpbGVkOiBpZmFjdF9RMiA8PSA0AGFzc2VydGlvbiBmYWlsZWQ6IGxlbj49MwBhc3NlcnRpb24gZmFpbGVkOiBpeFsgbiBdWyAwIF0gPCAzAGFzc2VydGlvbiBmYWlsZWQ6IF9uPj0yAGFzc2VydGlvbiBmYWlsZWQ6IHBzRGVjLT5uYl9zdWJmciA9PSBNQVhfTkJfU1VCRlIgfHwgcHNEZWMtPm5iX3N1YmZyID09IE1BWF9OQl9TVUJGUi8yAGFzc2VydGlvbiBmYWlsZWQ6IGVuY29kZV9MQlJSID09IDAgfHwgdHlwZU9mZnNldCA+PSAyAGFzc2VydGlvbiBmYWlsZWQ6IHN0LT5zdHJlYW1fY2hhbm5lbHMgPT0gMSB8fCBzdC0+c3RyZWFtX2NoYW5uZWxzID09IDIAYXNzZXJ0aW9uIGZhaWxlZDogc3QtPmNoYW5uZWxzID09IDEgfHwgc3QtPmNoYW5uZWxzID09IDIAYXNzZXJ0aW9uIGZhaWxlZDogZGVjQ29udHJvbC0+bkNoYW5uZWxzSW50ZXJuYWwgPT0gMSB8fCBkZWNDb250cm9sLT5uQ2hhbm5lbHNJbnRlcm5hbCA9PSAyAGFzc2VydGlvbiBmYWlsZWQ6IHN0LT5EZWNDb250cm9sLm5DaGFubmVsc0ludGVybmFsID09IDAgfHwgc3QtPkRlY0NvbnRyb2wubkNoYW5uZWxzSW50ZXJuYWwgPT0gMSB8fCBzdC0+RGVjQ29udHJvbC5uQ2hhbm5lbHNJbnRlcm5hbCA9PSAyAGFzc2VydGlvbiBmYWlsZWQ6IHdpbl90eXBlID09IDEgfHwgd2luX3R5cGUgPT0gMgBhc3NlcnRpb24gZmFpbGVkOiBzdC0+cG9zdGZpbHRlcl90YXBzZXQgPD0gMgBhc3NlcnRpb24gZmFpbGVkOiBzaWduYWxUeXBlID49IDAgJiYgc2lnbmFsVHlwZSA8PSAyAGFzc2VydGlvbiBmYWlsZWQ6IHBzRGVjLT5wcmV2U2lnbmFsVHlwZSA+PSAwICYmIHBzRGVjLT5wcmV2U2lnbmFsVHlwZSA8PSAyAGFzc2VydGlvbiBmYWlsZWQ6IHN0LT5wb3N0ZmlsdGVyX3RhcHNldF9vbGQgPD0gMgBhc3NlcnRpb24gZmFpbGVkOiBwc0VuYy0+c0Ntbi5sdHBfbWVtX2xlbmd0aCAtIHBzRW5jLT5zQ21uLnByZWRpY3RMUENPcmRlciA+PSBwc0VuY0N0cmwtPnBpdGNoTFsgMCBdICsgTFRQX09SREVSIC8gMgBhc3NlcnRpb24gZmFpbGVkOiBfZnQ+MQBhc3NlcnRpb24gZmFpbGVkOiBfbj4xAGFzc2VydGlvbiBmYWlsZWQ6IHN0LT5lbmQgPD0gMjEAYXNzZXJ0aW9uIGZhaWxlZDogbmJfc3ViZnIgPT0gUEVfTUFYX05CX1NVQkZSID4+IDEAYXNzZXJ0aW9uIGZhaWxlZDogZW5jQ29udHJvbC0+bkNoYW5uZWxzQVBJID09IDEgJiYgZW5jQ29udHJvbC0+bkNoYW5uZWxzSW50ZXJuYWwgPT0gMQBhc3NlcnRpb24gZmFpbGVkOiBjb3VudD4wAGFzc2VydGlvbiBmYWlsZWQ6IF9iaXRzPjAAYXNzZXJ0aW9uIGZhaWxlZDogZnM+MABhc3NlcnRpb24gZmFpbGVkOiBuYkJhbmRzPjAAYXNzZXJ0aW9uIGZhaWxlZDogbGVuPjAAYXNzZXJ0aW9uIGZhaWxlZDogbj4wAGFzc2VydGlvbiBmYWlsZWQ6IF9rPjAAYXNzZXJ0aW9uIGZhaWxlZDogbWF4X3BpdGNoPjAAYXNzZXJ0aW9uIGZhaWxlZDogc3RyaWRlPjAAYXNzZXJ0aW9uIGZhaWxlZDogZW5kPjAAYXNzZXJ0aW9uIGZhaWxlZDogb3ZlcmxhcD49MABhc3NlcnRpb24gZmFpbGVkOiBzdW0+PTAAYXNzZXJ0aW9uIGZhaWxlZDogaXRoZXRhPj0wAGFzc2VydGlvbiBmYWlsZWQ6IGFjY3VtPT0wAGFzc2VydGlvbiBmYWlsZWQ6IHN0LT5zaWduYWxsaW5nPT0wAGFzc2VydGlvbiBmYWlsZWQ6IChvcmQmMyk9PTAAYXNzZXJ0aW9uIGZhaWxlZDogc3QtPkRlY0NvbnRyb2wucGF5bG9hZFNpemVfbXMgPT0gMCB8fCBzdC0+RGVjQ29udHJvbC5wYXlsb2FkU2l6ZV9tcyA9PSAxMCB8fCBzdC0+RGVjQ29udHJvbC5wYXlsb2FkU2l6ZV9tcyA9PSAyMCB8fCBzdC0+RGVjQ29udHJvbC5wYXlsb2FkU2l6ZV9tcyA9PSA0MCB8fCBzdC0+RGVjQ29udHJvbC5wYXlsb2FkU2l6ZV9tcyA9PSA2MABhc3NlcnRpb24gZmFpbGVkOiBzdC0+b3ZlcmxhcCA9PSAxMjAAYXNzZXJ0aW9uIGZhaWxlZDogcHNEZWMtPkxQQ19vcmRlciA+PSAxMABhc3NlcnRpb24gZmFpbGVkOiBDb21wbGV4aXR5ID49IDAgJiYgQ29tcGxleGl0eSA8PSAxMABhc3NlcnRpb24gZmFpbGVkOiBmcmFtZV9sZW5ndGggPT0gMTIgKiAxMABhc3NlcnRpb24gZmFpbGVkOiBzdC0+RnMgPT0gNDgwMDAgfHwgc3QtPkZzID09IDI0MDAwIHx8IHN0LT5GcyA9PSAxNjAwMCB8fCBzdC0+RnMgPT0gMTIwMDAgfHwgc3QtPkZzID09IDgwMDAAYXNzZXJ0aW9uIGZhaWxlZDogc3QtPkRlY0NvbnRyb2wuaW50ZXJuYWxTYW1wbGVSYXRlID09IDAgfHwgc3QtPkRlY0NvbnRyb2wuaW50ZXJuYWxTYW1wbGVSYXRlID09IDE2MDAwIHx8IHN0LT5EZWNDb250cm9sLmludGVybmFsU2FtcGxlUmF0ZSA9PSAxMjAwMCB8fCBzdC0+RGVjQ29udHJvbC5pbnRlcm5hbFNhbXBsZVJhdGUgPT0gODAwMABhc3NlcnRpb24gZmFpbGVkOiBzdC0+c2lsa19tb2RlLmludGVybmFsU2FtcGxlUmF0ZSA9PSAxNjAwMABhc3NlcnRpb24gZmFpbGVkOiBzdGFydF9pZHggPiAwAGFzc2VydGlvbiBmYWlsZWQ6IGlkeCA+IDAAYXNzZXJ0aW9uIGZhaWxlZDogblN0YXRlc0RlbGF5ZWREZWNpc2lvbiA+IDAAYXNzZXJ0aW9uIGZhaWxlZDogbGVuZ3RoX2Rfc3JjaCA+IDAAYXNzZXJ0aW9uIGZhaWxlZDogc3QtPmRvd25zYW1wbGUgPiAwAGFzc2VydGlvbiBmYWlsZWQ6IE4gPiAwAGFzc2VydGlvbiBmYWlsZWQ6IEwgPiAwAGFzc2VydGlvbiBmYWlsZWQ6IEsgPiAwAGFzc2VydGlvbiBmYWlsZWQ6IEQgPiAwAGFzc2VydGlvbiBmYWlsZWQ6IE5MU0ZfbXVfUTIwID4gMABhc3NlcnRpb24gZmFpbGVkOiAqbGFnSW5kZXggPj0gMABhc3NlcnRpb24gZmFpbGVkOiBzdC0+cG9zdGZpbHRlcl90YXBzZXQgPj0gMABhc3NlcnRpb24gZmFpbGVkOiBzdC0+YXJjaCA+PSAwAGFzc2VydGlvbiBmYWlsZWQ6IHN0LT5wb3N0ZmlsdGVyX3RhcHNldF9vbGQgPj0gMABhc3NlcnRpb24gZmFpbGVkOiBlYml0c1tqXSA+PSAwAGFzc2VydGlvbiBmYWlsZWQ6IGJpdHNbal0gPj0gMABhc3NlcnRpb24gZmFpbGVkOiBpZmFjdF9RMiA+PSAwAGFzc2VydGlvbiBmYWlsZWQ6IHN0LT5sYXN0X3BpdGNoX2luZGV4ID49IFBMQ19QSVRDSF9MQUdfTUlOIHx8IHN0LT5sYXN0X3BpdGNoX2luZGV4ID09IDAAYXNzZXJ0aW9uIGZhaWxlZDogc3QtPnBvc3RmaWx0ZXJfcGVyaW9kID49IENPTUJGSUxURVJfTUlOUEVSSU9EIHx8IHN0LT5wb3N0ZmlsdGVyX3BlcmlvZCA9PSAwAGFzc2VydGlvbiBmYWlsZWQ6IHN0LT5wb3N0ZmlsdGVyX3BlcmlvZF9vbGQgPj0gQ09NQkZJTFRFUl9NSU5QRVJJT0QgfHwgc3QtPnBvc3RmaWx0ZXJfcGVyaW9kX29sZCA9PSAwAGFzc2VydGlvbiBmYWlsZWQ6IChkICYgMSkgPT0gMABhc3NlcnRpb24gZmFpbGVkOiAoIGxlbmd0aCAmIDMgKSA9PSAwAGFzc2VydGlvbiBmYWlsZWQ6ICggTFBDX29yZGVyICYgMSApID09IDAAYXNzZXJ0aW9uIGZhaWxlZDogKCBvcmRlciAmIDEgKSA9PSAwAGFzc2VydGlvbiBmYWlsZWQ6ICggc2hhcGluZ0xQQ09yZGVyICYgMSApID09IDAAYXNzZXJ0aW9uIGZhaWxlZDogKCBEICYgMSApID09IDAAYXNzZXJ0aW9uIGZhaWxlZDogMABhc3NlcnRpb24gZmFpbGVkOiAhY2VsdF9pc25hbihub3JtKQAobnVsbCkAYXNzZXJ0aW9uIGZhaWxlZDogIWNlbHRfaXNuYW4odG1wWzBdKQBhc3NlcnRpb24gZmFpbGVkOiBzdC0+bW9kZSA9PSBvcHVzX2N1c3RvbV9tb2RlX2NyZWF0ZSg0ODAwMCwgOTYwLCBOVUxMKQBhc3NlcnRpb24gZmFpbGVkOiBmbTxJTUlOKGZsK2ZzLDMyNzY4KQBhc3NlcnRpb24gZmFpbGVkOiAhY2VsdF9pc25hbihmcmVxWzBdKSAmJiAoQz09MSB8fCAhY2VsdF9pc25hbihmcmVxW05dKSkAYXNzZXJ0aW9uIGZhaWxlZDogcHNFbmNDLT5pbmRpY2VzLk5MU0ZJbnRlcnBDb2VmX1EyID09IDQgfHwgKCBwc0VuY0MtPnVzZUludGVycG9sYXRlZE5MU0ZzICYmICFwc0VuY0MtPmZpcnN0X2ZyYW1lX2FmdGVyX3Jlc2V0ICYmIHBzRW5jQy0+bmJfc3ViZnIgPT0gTUFYX05CX1NVQkZSICkAYXNzZXJ0aW9uIGZhaWxlZDogcHNFbmNDLT5mcmFtZV9sZW5ndGggPT0gOCAqIHNpbGtfUlNISUZUKCBwc0VuY0MtPmZyYW1lX2xlbmd0aCwgMyApAGFzc2VydGlvbiBmYWlsZWQ6IHBzRW5jQy0+dXNlSW50ZXJwb2xhdGVkTkxTRnMgPT0gMSB8fCBwc0VuY0MtPmluZGljZXMuTkxTRkludGVycENvZWZfUTIgPT0gKCAxIDw8IDIgKQBGYXRhbCAoaW50ZXJuYWwpIGVycm9yIGluICVzLCBsaW5lICVkOiAlcwo="), f(r, 11794, "nT4AQF4+AMAEPgCA7T4AQIk+AAAAAADATD8AAM09"), f(r, 11841, "/wD/AP8A/wD/AP4BAAH/AP4A/QIAAf8A/gD9AwAB/zsGAAAEBgAAcggAAEsHAABCCAAA6wwAAMsLAAADDQAAACD+H/Yf6h/YH8IfqB+IH2IfOh8KH9geoB5iHiIe3B2QHUId7hyWHDoc2BtyGwobnBoqGrQZOhm8GDwYthcuF6AWEBZ+FegUThSwExATbhLIER4RdBDGDxYPZA6uDfgMQAyEC8gKCgpKCYoIxgcCBz4GeAWyBOoDIgNaApIBygAAADb/bv6m/d78FvxO+4j6wvn++Dr4dve29vb1OPV89MDzCPNS8pzx6vA68Izv4u447pLt8OxQ7LLrGOuC6vDpYOnS6EroxOdE58bmTObW5WTl9uSO5CjkxuNq4xLjvuJw4iTi3uGe4WDhKOH24MbgnuB44FjgPuAo4BbgCuAC4ADg"), f(r, 12177, "DwgHBAsMAwINCgUGCQ4BAAkGAwQFCAECB7h+mnmaeWZmuH4zcw=="), f(r, 12224, "Kq/Vyc//QAARAGP/YQEQ/qMAJyu9Vtn/BgBbAFb/ugAXAID8wBjYTe3/3P9mAKf/6P9IAUn8CAolPgAAAAAAAIfHPclAAIAAhv8kADYBAP1IAjMkRUUMAIAAEgBy/yABi/+f/BsQezgAAAAAAAAAAGgCDcj2/ycAOgDS/6z/eAC4AMX+4/0EBQQVQCMAAAAA5j7GxPP/AAAUABoABQDh/9X//P9BAFoABwBj/wj/1P9RAi8GNArHDAAAAAAAAAAA5FcFxQMA8v/s//H/AgAZACUAGQDw/7n/lf+x/zIAJAFvAtYDCAW4BQAAAAAAAAAAlGtnxBEADAAIAAEA9v/q/+L/4P/q/wMALABkAKgA8wA9AX0BrQHHARP1leZZEvMpHwZUIA=="), f(r, 12528, "vQCo/WkCZ3d1AGH/0vsIdDQA3QCo9nRu/P8RAury5WbQ//YCjPClXbD/iQN17wZTnf/MA4LvZkeV/8cDi/AnO5n/gANh8q4upf8FA8/0XiK5/2MCofeYFtL/qQGh+rQLBgADAAcDAAEKAAIGEgoMBAACAAAACQQHBAADDAcHAAD9+vTp1LaWg3huYlVIPDEoIBkTDw0LCQgHBgUEAwIBANLQzsvHwbeojmhKNCUbFA4KBgQC"), f(r, 12720, "38m3p5iKfG9iWE9GPjgyLCcjHxsYFRIQDgwKCAYEAwIBALywm4p3YUMrGgoApXdQPS8jGxQOCQQAcT8AAAAAAAwjPFNshJ20zuQPIDdNZX2Xr8nhEypCWXKJorjR5gwZMkhheJOsyN8aLEVacoeftM3hDRY1UGqCnLTN5A8ZLEBac46oxN4TGD5SZHiRqL7WFh8yT2d4l6rL4xUdLUFqfJarxOAeMUtheY6lutHlExk0Rl10j6bA2xoiPkthdpGnwtkZIThGW3GPpcTfFSIzSGF1kavE3hQdMkNadZCoxd0WHzBCX3WSqMTeGCEzTXSGnrTI4BUcRldqfJWqwtkaITVAU3WYrczhGyJBX2yBm67S4RQaSGNxg5qwyNsiKz1OXXKbsc3lFx02YXyKo7PR5R4mOFl2gZ6yyOcVHTE/VW+Oo8HeGzBNZ4Wes8TX6B0vSmN8l7DG3O0hKj1MXXmbrs/hHTVXcIiaqrzQ4xgeNFSDlqa6y+UlMEBUaHacscnmUQsKCQoJCgnvCO8ICgn8CBcJ7whICxQKWgk/CQoJ4gjiCOII4giSCLcJJAkkCQoJCgkKCSQJJAk/CTIJkAzOCiQJJAkKCeIIrQifCNUIkgicCaoJPwlaCVoJWglaCT8JZwkKCZcN8AtPCJ8I4gjiCOII7wgKCdUI0gxFDBQKWgnHCK0InwiSCJIIQggAEAUPrQg8CjwKZwkKCVoJPwkaCGoMrAw/Ca0I+QmCCSQJCgl3CK0ICg2gDaYKkgjVCJwJMgk/CZ8INQgyCXQJFwk/CVoJdAl0CXQJnAk/CcMOLQ6CCd8JPwniCOII/AifCAAItgyZDJkKHguPCRcJ/Aj8COIITwi/DOQMwQr2Co8J1QjVCMcITwg1CDkLpQtJCj8JZwkyCZIIxwjHCEIImQx9DEkKFAriCIUIxwitCK0IXQhqDO4MtApnCeII4gjiCO8IkghCCEUMyAycCQ0I7wjECT8JtwmCCYUIsw3SDAoJjApXCqoJPwlaCSQJTwhfDc8N3gvwC/wIngetCOII4gjiCEwNJg0nCH8KOQsyCXQJ4giqCewJsA6gDZ4HZApRC98JWgk/CZwJ1QjUC8gMtApIC7QKaghPCO8IugjHCG8OSQ7pB7EHZAqMChQKxAkXCT8JhwxVDTIJGghIC0gLJAm3CccIdwgKDSYNHgvcChcJagjiCO8IQggNCBcJ/AiFCHcIhQg/CUkKjAqMCvkJZwmCCa0I1QitCK0IJAl0CS8KjAreC6wM9gpIC6oJGgj8CAoJMglMCa0IaghPCO8IxAnpCukKPAoUCj8JXA6BDroILgeFCMEKpgpxCtEJnwjpClgMpgr5CR4L0QmFCFoJrQiFCNSylIFsYFVST009Ozk4MzEwLSopKCYkIh8eFQwKAwEA//X07Onh2cu+sK+hlYh9cmZbUUc8NCsjHBQTEgwLBQCzioyUl5WZl6N0Q1I7XEhkWVw="), f(r, 13840, "EAAAAABjQiQkIiQiIiIiU0UkNCJ0ZkZERLBmREQiQVVEVCR0jZiLqoS7uNiJhPmouYtoZmRERLLaubmq9Ni7u6r0u7vbimebuLmJdLebmIiE2bi4qqTZq5uL9Km4uaqk2N/aitaPvNqo9I2Im6qoitzbi6TbytiJqLr2uYt0udu5imRkhmRmIkREZESoy93aqKeaiGhGpPariYuJm9rbi//+/e4OAwIBAP/+/NojAwIBAP/++tA7BAIBAP/+9sJHCgIBAP/87LdSCAIBAP/867RaEQIBAP/44KthHgQBAP/+7K1fJQcB"), f(r, 14080, "////gwaR///////sXQ9g///////CUxlH3f////+iSSJCov///9J+SSs5rf///8l9RzA6gv///6ZuSTk+aNL///t7QTdEZKv/AAAAAAAAAAD6AAMABgADAAMAAwAEAAMAAwADAM0BAAAgAAoAFC5kAfAxAAAwMwAAsDUAAPA1AAAQNgAAsDYAAAA3AABQNwAABxcmNkVVZHSDk6KywdDf7w0ZKTdFU2Jwf46dq7vL3OwPFSIzPU5can6ImKe5zeHwChUkMj9PX25+jZ2tvc3d7REUJTM7Tllre4aWpLjN4PAKDyAzQ1FgcIGOnq29zNzsCBUlM0FPYnF+ipuos8DR2gwPIjc/TldsdoOUp7nL2+wQEyAkOE9bbHaImqu6zNztCxwrOkpZaXiHlqW0xNPi8QYQIS48S1xre4mcqbnH1uELEx4sOUpZaXmHmKm6ytrqDBMdLjlHWGR4hJSltsfY6REXIy44TVxqe4aYp7nM3u0OES01P0tZa3OEl6u8zt3wCRAdKDhHWGd3iZqrvc3e7RATJDA5TFdpdoSWp7nK2uwMER02R1FeaH6IlaS2yd3tDxwvPk9hc4GOm6i0wtDf7ggOHi0+Tl5vf4+fr8DP3+8RHjE+T1xrd4SRoK6+zNzrDhMkLT1MW2x5ipqsvc3e7gwSHy08TFtre4qaq7vM3ewNER8rNUZTZ3KDlae5y9ztERYjKjpOXW59i5uqvM7g8AgPIjJDU2Nzg5KissHR4O8NEClCSVZfb4CJlqO3zuHxERklND9LXGZ3hJCgr7/U5xMfMUFTZHWFk6Guu8jV4/ISHzREWGd1foqVo7HAz9/vEB0vPUxaaneFk6GwwdHg8A8VIzI9SVZhbneBja/G2u1JDm0LbQttC20LbQttC20LbQttC20LbQuTC5MLbQseC5AMDQycC/AL8AvCC8ILwguTC5MLwgucC0gLHgseC6YKUA+uD6ULhwyHDHYL8AseCzIMrAxtCx4LPAr5CdwKbQu8DX0MwgsfDMsLSAttC20LbQttC0gLSAtIC0gLSAvBCr4TvhN2C/UNOQ3wCw0M6QpYDFgMnAseC9EJ7AnBCkgLTBE1EIwKwQqcC8ILbQseC6ULywttC20LbQttC0gLpgokDssLnAvwC/ALOQv2CvALkAznC6UL2wzbDKUL7gyvC2sUlhPsCQoNxg05DX0MFgwwDaULjApXCn8K6QoeC3EK2RM2FAcSTBGcCVEL5wuHDGEMfwq0CkgLHgvpCh4LjAoyDEgLkwttC20LbQttC5MLkwuTC5MLbQttC5MLkwuTC2oQhwylCx8MwgtIC0gLbQucCzkLZAvLC5wLwgt9DDkLsA6wDqwMHwylC0gLbQtIC5wLdgvpCukKHgtIC0gLZAoOD64PhwwyDKwMdgvnC5MLkwsNDB4L6QrpCukK6QoUCgUP8A8dDbwNFgy0CsILdgsyDA0MHgseC1cKVwoeC/YKGxQeE5kMBQ9xDWEMUQtVDXsNjAoUCnEKtAoeC/YKwQoNEM0O2wxYDG0LSAtIC20L6Qq0CukKtArpCh4LSAv2CtkTvhPnC9kNrAzwCw0MgAsfDFELtAq0CrQKHgvpCjwK1RDVECwL3wmHDDANMA0DDAMMMA3wCx4LVwoUCqYKwQrwC2QL9gpIC7QKfwpRCx8MTgxODJAMYQzwC8ILkwseCxcRKg9tC0gLHgtICx4LHgtIC0gLSAseC0gLbQtICx4LpQtkC2QLpQulC/ALMgyQDE4M8AvCC5wLnAucC20LtAqFEDUQ7gwTDW0LkwtIC6ULpQseC+kKtAoeCx4LHgvpCvAPrg8fDMILbQttC20LSAttC20LHgseCx4L6QpIC9wKBxLfEWEMcQ2HDKULUQveCzIMtAp/Cn8Kfwq0CukKjAo1EK0QzQ5JDqYK3ApIC0gLwgucC20LHgt/Cn8K6QpIC3cQ4g3BCh4LHgtIC0gLSAttC20LSAttC20LbQuTC0gLNhQ5E9UIaA3NDpcNEw0eC+4Mlw1ODFELnAm3CcEKbQt7DWUOMgx9DB0N5wuHDIcMpQuQDA0MbQttC38K7AmCCaULwgvpCukKtArpCh4LnAvwCx8MTgxODE4MHwzCC8ILgAs5C38KpgrcCsILaA3ZDR0NrAzwC8ILkwttC0gLHgvLC4ALUQvCC8ILnAvLCx8M8AvwC8ILSAseC20LbQtIC1APfw/CC30MHQ2QDNsM2wyXDXgOcQ2mCoUInAkUCi8K4czJuLevnpqZh3dzcW5tY2JfT0Q0MjAtKyAfGxIKAwD/++vm1MnEtqemo5eKfG5oWk5MRkU5LSIYFQsGBQQDAK+UoLCyra6ksa7EtsbAtkQ+QjxIdVVadoiXjqCOmw=="), f(r, 15863, "AWRmZkREJCJgpGueubS5i2ZAQiQiIgABINCLjb+YuZtoYKtopmZmZoQBAAAAABAQAFBtTmu5i2dl0NSNi62Ze2ckAAAAAAAAATAAAAAAAAAgRId7d3dnRWJEZ3h2dmZHYoaInbi2mYuG0Kj4S72PeWsgMSIiIgARAtLri3u5iWmGYodotmS3q4ZkRkRGQkIig0CmZkQkAgEAhqZmRCIiQoTU9p6La2tXZmTbfXqJdmeEcoeJaatqMiKk1o2PuZd5Z8AiAAAAAAAB0G1Ku4b5n4lmbpp2V2V3ZQACACQkQkQjYKRmZCQAAiGniq5mZFQCAmRreHckxRgA//799AwDAgEA//784CYDAgEA//770TkEAgEA//70w0UEAgEA//vouFQHAgEA//7wulYOAgEA//7vslseBQEA//jjsWQTAgE="), f(r, 16192, "////nASa///////jZg9c///////VUxhI7P////+WTCE/1v///755TSs3uf////WJRys7i/////+DQjJCa8L//6Z0TDc1ff//AAAAAAAAAABkAAMAKAADAAMAAwAFAA4ADgAKAAsAAwAIAAkABwADAFsBAAAgABAAZiarAZA3AACQOQAAkD0AANA9AADwPQAA8D4AAEA/AACQPwAAAAAAAFzKvti235rinOZ47Hr0zPw0A4YLiBNkGWYdSiBCJ6Q1+ff29fTq0srJyMWuUjs4NzYuFgwLCgkHAEAAy5YA18OmfW5SAAAAABtAAAAeQAAAeACAQADongoA5gDz3cC1AGQA8AAgAGQAzTwAMAAgq1UAwIBAAM2aZjMA1auAVSsA4MCggGBAIABkKBAHAwEAAApn8g5WzeQdCmfyDnVSggxZmgQZdVKCDEYRMQrtA2IURhExCtoC1wf5xq0P2gLXByK2UgXa+qQKIrZSBQAAAABG8y4eK+NLDh9mgBgcLB0K2mFIEu2c9AbsMBML45ClBO2kHQIK32sDAAAAAAAAAADgcCwPAwIBAP7twIRGFwQA//zimz0LAg=="), f(r, 16640, "+vXqy0cyKiYjIR8dHBsaGRgXFhUUExIREA8ODQwLCgkIBwYFBAMCAQCzYwBHOCseFQwG"), f(r, 16704, "x6WQfG1gVEc9MyogFw8IAPHh08e7r6SZjoR7cmlgWFBIQDkyLCYhHRgUEAwJBQIALEEAAEBBAABQQQAAD4OKipubra0="), f(r, 16784, "RV1zdoOKjYqWlpuWm6CmoIOAho2NjZGRkZabm5uboKCgoKamra22wLbAwMDNwM3gfEEAAJBBAACgQQAAAAAAAAQGGAcFAAACAAAMHCkN/PcPKhkOAf4+Kff2JUH8A/oEQgf4EA4m/SEAAAAAAAAAAA0WJxcM/yRAG/r5CjcrEQEBCAEBBvVKNff0N0z0CP0DXRv8Gic7A/gCAE0LCfgWLPoHKAkaAwn5FGX5BAP4KhoA8SFEAhf+Ny7+DwP/FRAp+hs9JwX1KlgEAf48QQb8//tJOAH3E14d9wAMYwYECO1mLvMDAg0DAgnrVEju9S5o6ggSJjAXAPBGU+sLBfV1Fvj6F3X0AwP4XxwE9g9NPPH/BHwC/AMmVBjnAg0qDR8V/Dgu//8jT/MT+UFY9/IUBFEx4xQASwPvBfcsXPgB/RZFH/pfKfQFJ0MQ/AEA+ng33PMsegToUQULAwcCAAkKWNBBAAAAQgAAUEIAAC4CWlddW1Ji"), f(r, 17168, "bXh2DHFzdXdjO1dvP29wUH58fXyBeX4XhH9/f35/eoWChmV2d5F+Vnx4e3eqrWtt/EIAABBDAAAgQwAACBAgCAoMEA=="), f(r, 17248, "fTMaEg8MCwoJCAcGBQQDAgEAxmktFg8MCwoJCAcGBQQDAgEA1aJ0UzsrIBgSDwwJBwYFAwIA77t0OxwQCwoJCAcGBQQDAgEA+uW8h1YzHhMNCggGBQQDAgEA+evVuZyAZ1NCNSohGhURDQoA/vnrzqR2TS4bEAoHBQQDAgEA//3579y/nHdVOSUXDwoGBAIA//379u3fy7OYfGJLNygdFQ8A//7999yiakMqHBIMCQYEAwI="), f(r, 17440, "HzlroM3N////////////////RS9Db6bN////////////////UkpPX22AkaCtzc3N4P//4P/gfUo7RWGNtv//////////////rXNVSUxcc5GtzeDg////////poZxZmVma3Z9ipGbprbAwM2W4LaGZVNPVWF4ka3N4P///////+DAlnhlXFldZnaGoLbA4ODg/+DgtpuGdm1oZmpvdoORoK2D"), f(r, 17616, "8b6yhFdKKQ4A38GdjGo5JxI="), f(r, 17648, "g0qNT1CKX2iGX2NbfV1Me3N7"), f(r, 17680, "gADWKgDrgBUA9LhICwD41oAqBwD44apQGQUA++zGfjYSAwD67tOfUiMPBQD658uogFg1GQYA/O7YuZRsRygSBAD98+HHpoBaOR8NAwD+9unUt5NtSSwXCgIA//rw38amgFo6IRAGAQD/+/Tn0rWSbksuGQwFAQD//fju3cSkgFw8IxIIAwEA//358uXQtJJuTDAbDgcDAQ=="), f(r, 17840, "gQDPMgDsgRQA9blICgD51YEqBgD64qlXGwQA++nCgj4UBAD67M+gYy8RAwD/8Nm2g1EpCwEA//7pyZ9rPRQCAQD/+enOqoBWMhcHAQD/+u7ZupRsRicSBgEA//zz4simgFo4Hg0EAQD//PXn0bSSbkwvGQsEAQD//fjt28KjgF0+JRMIAwEA//768eLNsZFvTzMeDwYCAQ=="), f(r, 18e3, "gQDLNgDqgRcA9bhJCgD614EpBQD86K1WGAMA/fDIgTgPAgD99NmkXiYKAQD99eK9hEcbBwEA/fbny59pOBcGAQD/+OvVs4VVLxMFAQD//vPdwp91RiUMAgEA//746tCrgFUwFggCAQD//vrw3L2Va0MkEAYCAQD//vvz48mmgFo3HQ0FAgEA//789urVt5NtSSsWCgQCAQ=="), f(r, 18160, "ggDIOgDnghoA9LhMDAD51oIrBgD86K1XGAMA/fHLgzgOAgD+9t2nXiMIAQD++ejBgkEXBQEA//vv06JjLQ8EAQD/+/PfuoNKIQsDAQD//PXmyp5pORgIAgEA//3369azhFQsEwcCAQD//vrw38SfcEUkDwYCAQD//v3159GwiF03GwsDAgEA//79/O/dwp51TCoSBAMCAQ=="), f(r, 18322, "AgUJDhQbIyw2QU1aaHeH"), f(r, 18352, "/jFDTVJdY8YLEhgfJC3/LkJOV15o0A4VICozQv9eaG1wc3b4NUVQWF9mAAEAAAABAAAB/wH/Av4C/gP9AAEAAf8C/wL+A/4D/Qf+BwAAAAAAAv///wAAAQEAAQABAAAAAAABAAAAAAABAAAAAQAAAAAA/wIBAAEBAAD//wAAAAAAAAH/AAH/AP8B/gL+/gL9AgP9/AP8BAT7Bfr7BvkGBQj3AAABAAAAAAAAAP8BAAAB/wAB//8B/wIB/wL+/gL+AgID/QABAAAAAAAAAQABAAAB/wEAAAIB/wL//wL/AgL/A/7+/gMAAQAAAQAB/wL/Av8CA/4D/v4EBP0F/fwG/AYF+wj6+/kJAAAAAAAAAAD7CP8G/wb8CvoK/gb/BvsK9wz9B/4H+Q0QGCIABgAAAAQAAAADAAAAgLsAAHgAAAAVAAAAFQAAAACaWT8AAAAAAACAPwAAgD9gSQAAAwAAAAgAAAB4AAAACwAAAJBJAACASgAAsEoAAIAHAAADAAAAkEwAALCAAADggQAAmIIAANBMAACIAQAA8GgAANBpAABgaw=="), f(r, 18786, "AQACAAMABAAFAAYABwAIAAoADAAOABAAFAAYABwAIgAoADAAPABOAGQ="), f(r, 18853, "WlBLRT84MSgiHRQSCgAAAAAAAAAAbmRaVE5HQTozLScgGhQMAAAAAAAAdm5nXVZQS0ZBOzUvKB8XDwQAAAAAfndwaF9ZU05IQjw2LycgGREMAQAAhn94cmdhW1VOSEI8Ni8pIx0XEAoBkImCfHFrZV9YUkxGQDkzLSchGg8BmJGKhHt1b2liXFZQSkM9NzErJBQBopuUjoV/eXNsZmBaVE1HQTs1Lh4BrKWemI+Jg312cGpkXldRS0U/OC0UyMjIyMjIyMjGwby3sq2oo56ZlIFo"), f(r, 19088, "CAAIAAgACAAQABAAEAAVABUAGAAdACIAJAAAAAAAAABqHI04UrseOghp3DqC7Vc7iWOyOwMqBTww3Dk8tD53PByjnjzR8sU8/obxPJurED0FrSo9hMJGPVPmZD0RiYI9h5+TPcuypT3Rvrg9Or/MPVSv4T0Uivc9DiUHPtn0Ej5fMR8+aNcrPorjOD4wUkY+lB9UPr9HYj6OxnA+sJd/PlJbhz5gD48+mOWWPnnbnj5w7qY+2BuvPvtgtz4Ru78+RifIPrei0D54Ktk+lLvhPgxT6j7e7fI+Bon7Pr4QAj8fWgY/JJ8KP1DeDj8rFhM/QUUXPyVqGz9zgx8/zo8jP+aNJz90fCs/P1ovPxkmMz/n3jY/mYM6PzMTPj/FjEE/d+9EP386SD8nbUs/zoZOP+WGUT/xbFQ/jjhXP2npWT9Ff1w/+vleP3NZYT+vnWM/wcZlP8/UZz8RyGk/0qBrP25fbT9QBG8/9I9wP+YCcj+9XXM/H6F0P7/NdT9X5HY/sOV3P5fSeD/jq3k/c3J6Pycnez/nyns/nV58PzXjfD+cWX0/vcJ9P4Yffj/ecH4/q7d+P8/0fj8mKX8/hlV/P756fz+WmX8/zLJ/PxTHfz8c138/guN/P93sfz+2838/ivh/P8j7fz/W/X8/B/9/P6X/fz/o/38//f9/PwAAgD/gAQAAh4gIO/////8FAGAAAwAgAAQACAACAAQABAAB"), f(r, 19644, "EGwAANBv"), f(r, 19664, "//9/P47/fz9q/n8/k/x/Pwf6fz/I9n8/1vJ/PzDufz/W6H8/yOJ/Pwfcfz+T1H8/a8x/P4/Dfz8Aun8/va9/P8ekfz8dmX8/wIx/P7B/fz/scX8/dmN/P0tUfz9uRH8/3jN/P5oifz+jEH8/+v1+P53qfj+N1n4/y8F+P1asfj8uln4/U39+P8Znfj+GT34/lDZ+P+8cfj+YAn4/j+d9P9PLfT9mr30/RpJ9P3R0fT/xVX0/vDZ9P9UWfT889nw/8tR8P/ayfD9JkHw/62x8P9tIfD8bJHw/qf57P4fYez+0sXs/MIp7P/xhez8XOXs/gg97Pz3lej9Iuno/oo56P01iej9INXo/lAd6PzDZeT8dqnk/Wnp5P+lJeT/IGHk/+eZ4P3u0eD9OgXg/c014P+oYeD+y43c/za13Pzp3dz/5P3c/Cgh3P27Pdj8llnY/L1x2P4whdj885nU/QKp1P5dtdT9CMHU/QfJ0P5SzdD87dHQ/NzR0P4fzcz8ssnM/JnBzP3Ytcz8a6nI/FKZyP2Rhcj8KHHI/BdZxP1ePcT8ASHE///9wP1W3cD8CbnA/BiRwP2LZbz8Vjm8/IEJvP4T1bj8/qG4/U1puP8ALbj+GvG0/pWxtPx0cbT/vymw/G3lsP6EmbD+A02s/u39rP1Araz9A1mo/jIBqPzIqaj8102k/k3tpP00jaT9kymg/2HBoP6gWaD/Vu2c/YGBnP0gEZz+Pp2Y/M0pmPzbsZT+XjWU/Vy5lP3fOZD/1bWQ/1AxkPxKrYz+xSGM/sOViPxCCYj/RHWI/87hhP3dTYT9c7WA/pIZgP04fYD9bt18/y05fP57lXj/Ve14/cBFeP26mXT/SOl0/ms5cP8ZhXD9Z9Fs/UYZbP64XWz9yqFo/nThaPy7IWT8nV1k/h+VYP09zWD9/AFg/F41XPxgZVz+CpFY/Vi9WP5O5VT86Q1U/S8xUP8dUVD+u3FM/AWRTP7/qUj/pcFI/f/ZRP4J7UT/y/1A/z4NQPxoHUD/SiU8/+gtPP5CNTj+UDk4/CY9NP+0OTT9Bjkw/BQ1MPzuLSz/hCEs/+YVKP4MCSj9/fkk/7vlIP890SD8k70c/7WhHPyniRj/aWkY/ANNFP5tKRT+swUQ/MjhEPy+uQz+iI0M/jZhCP+8MQj/IgEE/GvRAP+VmQD8o2T8/5Uo/Pxu8Pj/MLD4/95w9P50MPT++ezw/XOo7P3VYOz8Kxjo/HTM6P62fOT+7Czk/R3c4P1HiNz/aTDc/47Y2P2sgNj90iTU//fE0PwdaND+TwTM/oCgzPzCPMj9C9TE/2FoxP/G/MD+OJDA/r4gvP1XsLj+BTy4/MrItP2kULT8ndiw/a9crPzc4Kz+LmCo/Z/gpP8xXKT+6tig/MhUoPzNzJz+/0CY/1i0mP3mKJT+n5iQ/YUIkP6mdIz99+CI/31IiP8+sIT9NBiE/W18gP/i3Hz8lEB8/4mcePzC/HT8QFh0/gWwcP4TCGz8aGBs/Q20aPwDCGT9RFhk/NmoYP7G9Fz/BEBc/Z2MWP6O1FT92BxU/4VgUP+SpEz9/+hI/s0oSP4CaET/n6RA/6DgQP4SHDz+71Q4/jiMOP/5wDT8Kvgw/swoMP/pWCz/fogo/Y+4JP4Y5CT9JhAg/rM4HP68YBz9UYgY/m6sFP4P0BD8PPQQ/PYUDPw/NAj+GFAI/oVsBP2GiAD+P0f8+p13+Pg7p/D7Cc/s+xv35PhuH+D7BD/c+upf1PgYf9D6opfI+nivxPuyw7z6RNe4+kLnsPug86z6av+k+qUHoPhXD5j7fQ+U+CMTjPpFD4j58wuA+yEDfPni+3T6MO9w+BrjaPuYz2T4ur9c+3ynWPvmj1D59HdM+bpbRPswO0D6Xhs4+0v3MPn10yz6Z6sk+J2DIPijVxj6fScU+ir3DPuwwwj7Go8A+GRa/PuaHvT4t+bs+8Wm6PjLauD7xSbc+L7m1Pu4ntD4vlrI+8gOxPjlxrz4E3q0+VkqsPi+2qj6QIak+eoynPu/2pT7vYKQ+fMqiPpczoT5AnJ8+egSePkRsnD6h05o+kTqZPhahlz4wB5Y+4WyUPinSkj4LN5E+h5uPPp7/jT5RY4w+osaKPpEpiT4gjIc+UO6FPiJQhD6XsYI+sBKBPt7mfj6pp3s+w2d4Pi8ndT7u5XE+BKRuPnNhaz48Hmg+YtpkPuiVYT7PUF4+GgtbPszEVz7mfVQ+azZRPl3uTT6/pUo+klxHPtoSRD6XyEA+zn09PoAyOj6u5jY+XZozPo1NMD5CAC0+fbIpPkJkJj6RFSM+bsYfPtt2HD7aJhk+bdYVPpiFEj5bNA8+uuILPreQCD5UPgU+lOsBPvAw/T0GivY9ceLvPTM66T1PkeI9z+fbPbU91T0Dk849wOfHPfI7wT2cj7o9w+KzPWw1rT2bh6Y9VdmfPZ8qmT1+e5I99suLPQschT2H13w9RnZvPV0UYj3WsVQ9uU5HPRDrOT3lhiw9QCIfPSy9ET2yVwQ9tePtPGAX0zx2Srg8C32dPDKvgjz6wU88/iQaPCoPyTuZpzs7Ln3WudJGcbur3uO7pownvIEpXbzhYom8oDCkvOz9vryzytm84Jb0vDGxB72TFhW9jHsivRPgL70eRD29padKvZ0KWL3+bGW9vs5yveoXgL0byIa97XeNvVwnlL1j1pq9/YShvSYzqL3Z4K69EY61vco6vL3+5sK9qpLJvcg90L1U6Na9SpLdvaQ75L1d5Oq9cozxvd0z+L2a2v69UsACvvwSBr5HZQm+MrcMvroIEL7dWRO+mKoWvur6Gb7QSh2+R5ogvk7pI77hNye+AIYqvqbTLb7TIDG+g200vrW5N75lBTu+k1A+vjqbQb5a5US+8C5Ivvl3S750wE6+XQhSvrNPVb5zlli+nNxbvioiX74bZ2K+batlvh/vaL4sMmy+lHRvvlS2cr5q93W+0zd5vo13fL6Wtn++dXqBvkUZg765t4S+0FWGvojzh77hkIm+2i2LvnDKjL6kZo6+dAKQvt+dkb7kOJO+gdOUvrZtlr6BB5i+4qCZvtc5m75f0py+eWqeviMCoL5emaG+JjCjvn3GpL5gXKa+zvGnvsaGqb5HG6u+UK+svuBCrr711a++j2ixvq36sr5NjLS+bh22vhCut74wPrm+z826vupcvL6C672+lHm/vh8Hwb4jlMK+nyDEvpGsxb74N8e+08LIviJNyr7i1su+E2DNvrXozr7FcNC+QvjRvi1/076DBdW+Q4vWvm0Q2L7/lNm++Rjbvlmc3L4dH96+RqHfvtMi4b7Bo+K+ECTkvr6j5b7MIue+OKHovgAf6r4knOu+ohjtvnqU7r6rD/C+M4rxvhIE875GffS+z/X1vqpt977Z5Pi+WFv6vijR+75HRv2+tbr+vjgXAL+70AC/5IkBv7JCAr8l+wK/O7MDv/ZqBL9TIgW/U9kFv/WPBr84Rge/HfwHv6KxCL/HZgm/jBsKv/DPCr/zgwu/kzcMv9HqDL+snQ2/JFAOvzgCD7/osw+/MmUQvxgWEb+XxhG/sHYSv2MmE7+u1RO/kYQUvw0zFb8f4RW/yI4Wvwg8F7/d6Be/SJUYv0hBGb/c7Bm/BJgav8BCG78P7Ru/8JYcv2NAHb9o6R2//pEevyU6H7/c4R+/I4kgv/ovIb9f1iG/Unwiv9QhI7/jxiO/f2skv6cPJb9csyW/nVYmv2j5Jr+/mye/oD0ovwvfKL//fym/fSAqv4PAKr8RYCu/J/8rv8SdLL/oOy2/ktktv8N2Lr95Ey+/tK8vv3NLML+35jC/f4Exv8sbMr+ZtTK/6k4zv73nM78SgDS/6Bc1vz+vNb8WRja/btw2v0VyN7+cBzi/cZw4v8UwOb+WxDm/5lc6v7LqOr/8fDu/wg48vwOgPL/BMD2/+sA9v61QPr/b3z6/g24/v6X8P79AikC/UxdBv+CjQb/kL0K/YLtCv1NGQ7++0EO/nlpEv/bjRL/CbEW/BfVFv7x8Rr/oA0e/iYpHv50QSL8llki/IBtJv46fSb9vI0q/waZKv4YpS7+8q0u/Yy1Mv3quTL8CL02/+q5Nv2IuTr85rU6/fitPvzOpT79VJlC/5qJQv+QeUb9QmlG/KBVSv22PUr8eCVO/O4JTv8P6U7+3clS/FupUv99gVb8S11W/sExWv7fBVr8nNle/AKpXv0IdWL/sj1i//gFZv3hzWb9Z5Fm/olRav1HEWr9mM1u/4qFbv8MPXL8KfVy/t+lcv8hVXb8+wV2/GCxev1eWXr/5/16//2hfv2jRX78zOWC/YqBgv/MGYb/lbGG/OtJhv/A2Yr8Im2K/gP5iv1lhY7+Sw2O/LCVkvyWGZL9+5mS/N0Zlv06lZb/FA2a/mmFmv82+Zr9eG2e/TXdnv5rSZ79ELWi/S4dov67gaL9vOWm/i5FpvwTpab/ZP2q/CZZqv5Trar97QGu/vJRrv1noa79PO2y/oI1sv0vfbL9PMG2/rYBtv2XQbb91H26/321uv6G7br+7CG+/LlVvv/igb78b7G+/lTZwv2eAcL+QyXC/DxJxv+ZZcb8ToXG/l+dxv3Etcr+gcnK/JrdyvwH7cr8yPnO/uIBzv5TCc7/EA3S/SUR0vyKEdL9Qw3S/0gF1v6g/db/SfHW/ULl1vyH1db9FMHa/vWp2v4ikdr+m3Xa/FhZ3v9lNd7/vhHe/V7t3vxHxd78dJni/elp4vyqOeL8rwXi/ffN4vyEleb8WVnm/XIZ5v/K1eb/a5Hm/EhN6v5pAer9zbXq/nZl6vxbFer/f73q/+Bl7v2FDe78abHu/IpR7v3q7e78g4nu/Fwh8v1wtfL/wUXy/03V8vwWZfL+Gu3y/Vd18v3P+fL/fHn2/mj59v6Ndfb/6e32/n5l9v5K2fb/T0n2/Yu59vz8Jfr9pI36/4Tx+v6dVfr+6bX6/G4V+v8mbfr/EsX6/Dcd+v6Lbfr+F736/tQJ/vzIVf7/8Jn+/Ezh/v3ZIf78nWH+/JGd/v251f78Fg3+/6I9/vxmcf7+Vp3+/X7J/v3S8f7/XxX+/hc5/v4HWf7/I3X+/XeR/vz3qf79q73+/4/N/v6n3f7+7+n+/Gf1/v8T+f7+7/3+/+v9/Pzn+fz+p+X8/S/J/Px7ofz8j238/Wct/P8G4fz9bo38/KIt/Pydwfz9aUn8/vzF/P1gOfz8l6H4/Jr9+P1yTfj/IZH4/aTN+P0H/fT9PyH0/lo59PxRSfT/LEn0/vNB8P+eLfD9NRHw/7/l7P82sez/pXHs/Qwp7P920ej+2XHo/0QF6Py6keT/OQ3k/suB4P9x6eD9MEng/BKd3PwQ5dz9PyHY/5FR2P8bedT/2ZXU/dep0P0RsdD9l63M/2mdzP6Phcj/CWHI/Oc1xPwk/cT80rnA/uxpwP6CEbz/k624/ilBuP5OybT8BEm0/1W5sPxHJaz+3IGs/yXVqP0nIaT85GGk/m2VoP2+wZz+6+GY/fD5mP7iBZT9vwmQ/pABkP1o8Yz+RdWI/TKxhP47gYD9ZEmA/rkFfP5FuXj8DmV0/CMFcP6DmWz/PCVs/mCpaP/tIWT/9ZFg/n35XP+WVVj/QqlU/Y71UP6HNUz+M21I/J+dRP3XwUD95908/NPxOP6v+TT/f/kw/1PxLP4z4Sj8K8kk/UulIP2XeRz9H0UY/+8FFP4SwRD/lnEM/IIdCPzpvQT80VUA/Ezk/P9gaPj+I+jw/Jtg7P7SzOj82jTk/r2Q4PyI6Nz+TDTY/Bd80P3yuMz/5ezI/gkcxPxkRMD/C2C4/f54tP1ZiLD9IJCs/WuQpP5CiKD/rXic/cRkmPyXSJD8JiSM/Iz4iP3XxID8Eox8/0lIeP+QAHT89rRs/4VcaP9MAGT8ZqBc/tE0WP6rxFD/9kxM/sjQSP8zTED9QcQ8/Qg0OP6SnDD98QAs/zdcJP5ptCD/pAQc/vZQFPxkmBD8DtgI/fkQBPxyj/z5uuvw++s75Psrg9j7k7/M+UfzwPhoG7j5HDes+4BHoPu0T5T53E+I+hxDfPiQL3D5YA9k+KvnVPqTs0j7N3c8+r8zMPlK5yT6/o8Y+/ovDPhhywD4WVr0+ADi6PuAXtz699bM+odGwPpWrrT6ig6o+z1mnPicupD6yAKE+edGdPoWgmj7fbZc+jzmUPqADkT4azI0+BZOKPmtYhz5WHIQ+zd6APrY/ez4Qv3Q+uztuPsm1Zz5NLWE+WaJaPv8UVD5RhU0+Y/NGPkZfQD4NyTk+yjAzPpCWLD5y+iU+glwfPtK8GD52GxI+f3gLPgHUBD4dXPw9cg3vPSm84T1maNQ9ThLHPQi6uT24X6w9hAOfPZKlkT0HRoQ9EsptPXoFUz2RPjg9pHUdPfyqAj3Kvc88ViOaPGEOSTzFp7s7PXpWuglG8bsS3WO8UIqnvEEk3bzjXQm9IygkvZbwPr3ytlm96np0vRqeh71C/ZS9yFqivYa2r71XEL29FmjKvZu9173DEOW9aWHyvWWv/71KfQa+aCENvvrDE77tZBq+LgQhvqyhJ75TPS6+ENc0vtJuO76GBEK+GZhIvnkpT76UuFW+VkVcvq7PYr6JV2m+1txvvoBfdr5433y+VK6BvoHrhL44J4i+cmGLviSajr5F0ZG+zQaVvrM6mL7ubJu+dJ2evj3Mob5A+aS+cySovs9Nq75Jda6+2pqxvni+tL4b4Le+uv+6vksdvr7HOMG+JVLEvltpx75hfsq+MJHNvryh0L4AsNO+8bvWvofF2b66zNy+gdHfvtPT4r6p0+W++tDovr3L677qw+6+eLnxvmCs9L6anPe+HIr6vt90/b5tLgC/A6EBvy0SA7/mgQS/LPAFv/pcB79MyAi/HjIKv2yaC78yAQ2/bGYOvxfKD78tLBG/rIwSv5DrE7/VSBW/dqQWv3H+F7/AVhm/Yq0av1ECHL+KVR2/Cacev8v2H7/MRCG/CZEiv3zbI78kJCW//WomvwKwJ78w8yi/hDQqv/pzK7+PsSy/P+0tvwcnL7/jXjC/0JQxv8rIMr/O+jO/2io1v+hYNr/3hDe/Aq84vwfXOb8D/Tq/8SA8v89CPb+aYj6/T4A/v+mbQL9otUG/xsxCvwHiQ78X9US/AwZGv8QUR79WIUi/titJv+EzSr/UOUu/jT1Mvwk/Tb9EPk6/PTtPv/A1UL9aLlG/eSRSv0oYU7/KCVS/9/hUv87lVb9N0Fa/cLhXvzeeWL+cgVm/oGJavz5BW791HVy/Qfdcv6LOXb+Uo16/FHZfvyJGYL+6E2G/2d5hv3+nYr+pbWO/VDFkv37yZL8msWW/SW1mv+UmZ7/43We/gJJov3tEab/o82m/w6BqvwxLa7/A8mu/3pdsv2Q6bb9Q2m2/oHduv1MSb79mqm+/2T9wv6nScL/VYnG/W/Bxvzp7cr9xA3O//Yhzv94LdL8RjHS/lgl1v2uEdb+P/HW/AHJ2v73kdr/GVHe/GMJ3v7IseL+TlHi/u/l4vyhceb/Zu3m/zRh6vwJzer95ynq/Lx97vyRxe79YwHu/yQx8v3ZWfL9fnXy/guF8v+Aifb93YX2/R519v0/Wfb+ODH6/BEB+v7Bwfr+Snn6/qcl+v/Xxfr91F3+/KTp/vxBaf78rd3+/eJF/v/iof7+qvX+/j89/v6Xef7/t6n+/ZvR/vxH7f7/t/n+/6v9/P+X4fz+m5n8/Lcl/P3ygfz+VbH8/eS1/Pyzjfj+xjX4/Cy1+Pz/BfT9SSn0/SMh8Pyg7fD/3ons/vf96P4BRej9ImHk/HtR4PwkFeD8TK3c/RkZ2P6xWdT9OXHQ/OFdzP3ZHcj8TLXE/HAhwP57Ybj+lnm0/QFpsP34Laz9rsmk/GU9oP5bhZj/yaWU/PuhjP4tcYj/qxmA/bSdfPyZ+XT8oy1s/hQ5aP1NIWD+jeFY/i59UPyC9Uj920VA/o9xOP73eTD/b10o/E8hIP3yvRj8ujkQ/QWRCP84xQD/s9j0/tLM7P0JoOT+tFDc/ELk0P4ZVMj8p6i8/FXctP2X8Kj81eig/ofAlP8ZfIz/AxyA/rCgeP6mCGz/U1Rg/SiIWPypoEz+TpxA/pOANP3sTCz85QAg//WYFP+eHAj8tRv8+W3H5PpeR8z4kp+0+RbLnPjyz4T5Mqts+upfVPsl7zz6+Vsk+3yjDPnDyvD63s7Y++2ywPoEeqj6SyKM+c2udPmwHlz7FnJA+xyuKPrm0gz7Hb3o+IWttPhFcYD4pQ1M+/SBGPiD2OD4mwys+pIgePi1HET5X/wM+bmPtPcK90j3aDrg93ledPfuZgj28rE89ZRwaPZkKyTwqpzs8wXjWui1EcbxX1+O8TIEnvZQPXb0VSom9WgakvW27vr0iaNm9Tgv0veNRB74vmBS+99chvqUQL76mQTy+ZGpJvk2KVr7NoGO+UK1wvkWvfb4NU4W+nsiLvg04kr4SoZi+ZgOfvr9epb7Ysqu+af+xvitEuL7YgL6+KrXEvtvgyr6lA9G+RR3XvnUt3b7xM+O+djDpvsAi776NCvW+m+f6vtNcAL84QAO/2x0Gv5v1CL9axwu/95IOv1RYEb9QFxS/zc8Wv6yBGb/QLBy/GtEev21uIb+rBCS/t5Mmv3QbKb/Hmyu/kxQuv7uFML8m7zK/t1A1v1WqN7/j+zm/SkU8v26GPr83v0C/i+9Cv1MXRb91Nke/2kxJv2taS78QX02/s1pPvz5NUb+aNlO/sxZVv3LtVr/Fuli/lX5av9A4XL9i6V2/OJBfv0AtYb9nwGK/nElkv87IZb/rPWe/46hov6cJar8nYGu/VKxsvx/ubb96JW+/WFJwv6t0cb9njHK/f5lzv+ebdL+Vk3W/foB2v5Zid7/UOXi/LwZ5v57Heb8Xfnq/lCl7vw3Ke796X3y/1el8vxhpfb8+3X2/QEZ+vxykfr/M9n6/TT5/v5x6f7+2q3+/mdF/v0Psf7+0+3+/pv9/P5Tjfz+cmn8/zCR/PziCfj/9sn0/P7d8PyqPez/zOno/1Lp4PxEPdz/2N3U/1TVzPwgJcT/xsW4/+TBsP5CGaT8vs2Y/U7djP4STYD9OSF0/RdZZPwM+Vj8rgFI/ZZ1OP16WSj/Ma0Y/ah5CP/muPT9AHjk/DW00PzKcLz+HrCo/654lPz90ID9tLRs/YcsVPw1PED9ouQo/awsFPy6M/j7d1PI+8fLmPn/o2j6mt84+iGLCPk7rtT4qVKk+UZ+cPv3Ojz5t5YI+zslrPmKfUT4wUDc+0+AcPvFVAj5iaM89fACaPST7SD0bpLs883dWu2Q98by7wGO9Z12nvRS93L0D+wi+c38jvjTnPb6kLVi+Jk5yvhIihr6JBZO+NM+fvtV8rL4zDLm+GnvFvlvH0b7N7t2+UO/pvsfG9b6QuQC/JnkGvyQhDL+NsBG/ZiYXv7qBHL+YwSG/FeUmv0rrK79W0zC/W5w1v4NFOr/9zT6//DRDv7x5R799m0u/hJlPvx9zU7+hJ1e/Y7Zav8YeXr8wYGG/D3pkv9hrZ78HNWq/H9Vsv6lLb783mHG/Yrpzv8mxdb8Wfne/9h55vyGUer9V3Xu/Wfp8v/rqfb8Or36/dEZ/vw+xf7/O7n+//////////////////////wAAAAAAAAAAKQApACkAUgBSAHsApADIAN4="), f(r, 26922, "KQApACkAKQB7AHsAewCkAKQA8AAKARsBJwEpACkAKQApACkAKQApACkAewB7AHsAewDwAPAA8AAKAQoBMQE+AUgBUAF7AHsAewB7AHsAewB7AHsA8ADwAPAA8AAxATEBMQE+AT4BVwFfAWYBbAHwAPAA8ADwAPAA8ADwAPAAMQExATEBMQFXAVcBVwFfAV8BcgF4AX4BgwE="), f(r, 27088, "KAcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcoDxccHyIkJicpKissLS4vLzEyMzQ1Njc3OTo7PD0+Pz9BQkNERUZHRygUISkwNTk9QEJFR0lLTE5QUlVXWVtcXmBiZWdpa2xucHJ1d3l7fH6AKBcnMzxDSU9TV1teYWRmaWtvc3Z5fH6Bg4eLjpGUlpmbn6OmqayusbMjHDFBTllja3J4foSIjZGVmZ+lq7C0ub3Ax83T2Nzh5ejv9fsVITpPYXB9iZSdpq62vcPJz9nj6/P7ESM/Vmp7i5ilsbvFztbe5u36GR83S1tpdYCKkpqhqK60ub7I0Nfe5evw9f8QJEFZboCQn625xM/Z4ury+gspSmeAl6y/0eHx/wkrT26Ko7rP4/YMJ0dje5CktsbW5PH9CSxRcY6owNbr/wcxWn+gv9z3BjNfhqrL6gcvV3ubuNTtBjRhia7Q8AU5apfA5wU7b57K8wU3Z5O74AU8caHO+ARBeq/gBEN/tuoAAAAAAAAAAODg4ODg4ODgoKCgoLm5ubKyqIY9JeDg4ODg4ODg8PDw8M/Pz8bGt5BCKKCgoKCgoKCgubm5ucHBwbe3rIpAJvDw8PDw8PDwz8/Pz8zMzMHBtI9CKLm5ubm5ubm5wcHBwcHBwbe3rIpBJ8/Pz8/Pz8/PzMzMzMnJyby8sI1CKMHBwcHBwcHBwcHBwcLCwri4rYtBJ8zMzMzMzMzMycnJycbGxru7r4xCKA=="), f(r, 27666, "YADAACABgAEgAIAA4ABAAaABQACgAAABYAHAAQgAaADIACgBiAEoAIgA6ABIAagBSACoAAgBaAHIARAAcADQADABkAEwAJAA8ABQAbABUACwABABcAHQARgAeADYADgBmAE4AJgA+ABYAbgBWAC4ABgBeAHYAQQAZADEACQBhAEkAIQA5ABEAaQBRACkAAQBZAHEAQwAbADMACwBjAEsAIwA7ABMAawBTACsAAwBbAHMARQAdADUADQBlAE0AJQA9ABUAbQBVAC0ABQBdAHUARwAfADcADwBnAE8AJwA/ABcAbwBXAC8ABwBfAHcAQEAYQDBACEBgQEhAIEA4QBBAaEBQQChAAEBYQHBAQkAaQDJACkBiQEpAIkA6QBJAakBSQCpAAkBaQHJAREAcQDRADEBkQExAJEA8QBRAbEBUQCxABEBcQHRARkAeQDZADkBmQE5AJkA+QBZAbkBWQC5ABkBeQHZAQUAZQDFACUBhQElAIUA5QBFAaUBRQClAAUBZQHFAQ0AbQDNAC0BjQEtAI0A7QBNAa0BTQCtAA0BbQHNARUAdQDVADUBlQE1AJUA9QBVAbUBVQC1ABUBdQHVAR0AfQDdAD0BnQE9AJ0A/QBdAb0BXQC9AB0BfQHdAQIAYgDCACIBggEiAIIA4gBCAaIBQgCiAAIBYgHCAQoAagDKACoBigEqAIoA6gBKAaoBSgCqAAoBagHKARIAcgDSADIBkgEyAJIA8gBSAbIBUgCyABIBcgHSARoAegDaADoBmgE6AJoA+gBaAboBWgC6ABoBegHaAQYAZgDGACYBhgEmAIYA5gBGAaYBRgCmAAYBZgHGAQ4AbgDOAC4BjgEuAI4A7gBOAa4BTgCuAA4BbgHOARYAdgDWADYBlgE2AJYA9gBWAbYBVgC2ABYBdgHWAR4AfgDeAD4BngE+AJ4A/gBeAb4BXgC+AB4BfgHeAQMAYwDDACMBgwEjAIMA4wBDAaMBQwCjAAMBYwHDAQsAawDLACsBiwErAIsA6wBLAasBSwCrAAsBawHLARMAcwDTADMBkwEzAJMA8wBTAbMBUwCzABMBcwHTARsAewDbADsBmwE7AJsA+wBbAbsBWwC7ABsBewHbAQcAZwDHACcBhwEnAIcA5wBHAacBRwCnAAcBZwHHAQ8AbwDPAC8BjwEvAI8A7wBPAa8BTwCvAA8BbwHPARcAdwDXADcBlwE3AJcA9wBXAbcBVwC3ABcBdwHXAR8AfwDfAD8BnwE/AJ8A/wBfAb8BXwC/AB8BfwHfAQAAgD8AAACAY/p/P791VryL6X8/CnHWvHnNfz/nziC9L6Z/PzpeVr2vc38/E/KFvfk1fz8qr6C9Eu1+PzNlu739mH4/BBPWvbw5fj9zt/C9Vc99P6ioBb7LWX0/u+8SviXZfD9cMCC+Z018P/VpLb6Ytns/85s6vr4Uez/CxUe+4md6P83mVL4JsHk/gv5hvjzteD9NDG++hB94P5wPfL7qRnc/7oOEvndjdj8++oq+NnV1P3Vqkb4wfHQ/TNSXvnF4cz96N56+A2pyP7eTpL70UHE/vOiqvk8tcD9BNrG+If9uPwF8t752xm0/tLm9vl6DbD8V78O+5zVrP94byr4e3mk/yT/QvhJ8aD+SWta+1A9nP/Nr3L50mWU/qnPivgEZZD9xcei+jY5iPwdl7r4o+mA/J070vuZbXz+QLPq+17NdPwAAAL8PAlw/G+QCv6BGWj93wgW/noFYP/aaCL8ds1Y/d20LvzHbVD/aOQ6/7/lSPwAAEb9sD1E/yr8Tv70bTz8YeRa/+B5NP80rGb80GUs/ytcbv4gKST/xfB6/CvNGPyQbIb/R0kQ/RrIjv/epQj86Qia/k3hAP+PKKL+9Pj4/JUwrv4/8Oz/jxS2/IrI5PwE4ML+QXzc/ZaIyv/MENT/zBDW/ZaIyP5BfN78BODA/IrI5v+PFLT+P/Du/JUwrP70+Pr/jyig/k3hAvzpCJj/3qUK/RrIjP9HSRL8kGyE/CvNGv/F8Hj+ICkm/ytcbPzQZS7/NKxk/+B5Nvxh5Fj+9G0+/yr8TP2wPUb8AABE/7/lSv9o5Dj8x21S/d20LPx2zVr/2mgg/noFYv3fCBT+gRlq/G+QCPw8CXL8AAAA/17Ndv5As+j7mW1+/J070Pij6YL8HZe4+jY5iv3Fx6D4BGWS/qnPiPnSZZb/za9w+1A9nv5Ja1j4SfGi/yT/QPh7eab/eG8o+5zVrvxXvwz5eg2y/tLm9PnbGbb8BfLc+If9uv0E2sT5PLXC/vOiqPvRQcb+3k6Q+A2pyv3o3nj5xeHO/TNSXPjB8dL91apE+NnV1vz76ij53Y3a/7oOEPupGd7+cD3w+hB94v00Mbz487Xi/gv5hPgmweb/N5lQ+4md6v8LFRz6+FHu/85s6Ppi2e7/1aS0+Z018v1wwID4l2Xy/u+8SPstZfb+oqAU+Vc99v3O38D28OX6/BBPWPf2Yfr8zZbs9Eu1+vyqvoD35NX+/E/KFPa9zf786XlY9L6Z/v+fOID15zX+/CnHWPIvpf7+/dVY8Y/p/vwAwjSQAAIC/v3VWvGP6f78Kcda8i+l/v+fOIL15zX+/Ol5WvS+mf78T8oW9r3N/vyqvoL35NX+/M2W7vRLtfr8EE9a9/Zh+v3O38L28OX6/qKgFvlXPfb+77xK+y1l9v1wwIL4l2Xy/9WktvmdNfL/zmzq+mLZ7v8LFR76+FHu/zeZUvuJner+C/mG+CbB5v00Mb7487Xi/nA98voQfeL/ug4S+6kZ3vz76ir53Y3a/dWqRvjZ1db9M1Je+MHx0v3o3nr5xeHO/t5OkvgNqcr+86Kq+9FBxv0E2sb5PLXC/AXy3viH/br+0ub2+dsZtvxXvw75eg2y/3hvKvuc1a7/JP9C+Ht5pv5Ja1r4SfGi/82vcvtQPZ7+qc+K+dJllv3Fx6L4BGWS/B2Xuvo2OYr8nTvS+KPpgv5As+r7mW1+/AAAAv9ezXb8b5AK/DwJcv3fCBb+gRlq/9poIv56BWL93bQu/HbNWv9o5Dr8x21S/AAARv+/5Ur/KvxO/bA9Rvxh5Fr+9G0+/zSsZv/geTb/K1xu/NBlLv/F8Hr+ICkm/JBshvwrzRr9GsiO/0dJEvzpCJr/3qUK/48oov5N4QL8lTCu/vT4+v+PFLb+P/Du/ATgwvyKyOb9lojK/kF83v/MENb/zBDW/kF83v2WiMr8isjm/ATgwv4/8O7/jxS2/vT4+vyVMK7+TeEC/48oov/epQr86Qia/0dJEv0ayI78K80a/JBshv4gKSb/xfB6/NBlLv8rXG7/4Hk2/zSsZv70bT78YeRa/bA9Rv8q/E7/v+VK/AAARvzHbVL/aOQ6/HbNWv3dtC7+egVi/9poIv6BGWr93wgW/DwJcvxvkAr/Xs12/AAAAv+ZbX7+QLPq+KPpgvydO9L6NjmK/B2XuvgEZZL9xcei+dJllv6pz4r7UD2e/82vcvhJ8aL+SWta+Ht5pv8k/0L7nNWu/3hvKvl6DbL8V78O+dsZtv7S5vb4h/26/AXy3vk8tcL9BNrG+9FBxv7zoqr4DanK/t5OkvnF4c796N56+MHx0v0zUl742dXW/dWqRvndjdr8++oq+6kZ3v+6DhL6EH3i/nA98vjzteL9NDG++CbB5v4L+Yb7iZ3q/zeZUvr4Ue7/CxUe+mLZ7v/ObOr5nTXy/9WktviXZfL9cMCC+y1l9v7vvEr5Vz32/qKgFvrw5fr9zt/C9/Zh+vwQT1r0S7X6/M2W7vfk1f78qr6C9r3N/vxPyhb0vpn+/Ol5WvXnNf7/nziC9i+l/vwpx1rxj+n+/v3VWvAAAgL8AMA2lY/p/v791VjyL6X+/CnHWPHnNf7/nziA9L6Z/vzpeVj2vc3+/E/KFPfk1f78qr6A9Eu1+vzNluz39mH6/BBPWPbw5fr9zt/A9Vc99v6ioBT7LWX2/u+8SPiXZfL9cMCA+Z018v/VpLT6Ytnu/85s6Pr4Ue7/CxUc+4md6v83mVD4JsHm/gv5hPjzteL9NDG8+hB94v5wPfD7qRne/7oOEPndjdr8++oo+NnV1v3VqkT4wfHS/TNSXPnF4c796N54+A2pyv7eTpD70UHG/vOiqPk8tcL9BNrE+If9uvwF8tz52xm2/tLm9Pl6DbL8V78M+5zVrv94byj4e3mm/yT/QPhJ8aL+SWtY+1A9nv/Nr3D50mWW/qnPiPgEZZL9xceg+jY5ivwdl7j4o+mC/J070PuZbX7+QLPo+17NdvwAAAD8PAly/G+QCP6BGWr93wgU/noFYv/aaCD8ds1a/d20LPzHbVL/aOQ4/7/lSvwAAET9sD1G/yr8TP70bT78YeRY/+B5Nv80rGT80GUu/ytcbP4gKSb/xfB4/CvNGvyQbIT/R0kS/RrIjP/epQr86QiY/k3hAv+PKKD+9Pj6/JUwrP4/8O7/jxS0/IrI5vwE4MD+QXze/ZaIyP/MENb/zBDU/ZaIyv5BfNz8BODC/IrI5P+PFLb+P/Ds/JUwrv70+Pj/jyii/k3hAPzpCJr/3qUI/RrIjv9HSRD8kGyG/CvNGP/F8Hr+ICkk/ytcbvzQZSz/NKxm/+B5NPxh5Fr+9G08/yr8Tv2wPUT8AABG/7/lSP9o5Dr8x21Q/d20Lvx2zVj/2mgi/noFYP3fCBb+gRlo/G+QCvw8CXD8AAAC/17NdP5As+r7mW18/J070vij6YD8HZe6+jY5iP3Fx6L4BGWQ/qnPivnSZZT/za9y+1A9nP5Ja1r4SfGg/yT/Qvh7eaT/eG8q+5zVrPxXvw75eg2w/tLm9vnbGbT8BfLe+If9uP0E2sb5PLXA/vOiqvvRQcT+3k6S+A2pyP3o3nr5xeHM/TNSXvjB8dD91apG+NnV1Pz76ir53Y3Y/7oOEvupGdz+cD3y+hB94P00Mb7487Xg/gv5hvgmweT/N5lS+4md6P8LFR76+FHs/85s6vpi2ez/1aS2+Z018P1wwIL4l2Xw/u+8SvstZfT+oqAW+Vc99P3O38L28OX4/BBPWvf2Yfj8zZbu9Eu1+PyqvoL35NX8/E/KFva9zfz86Xla9L6Z/P+fOIL15zX8/CnHWvIvpfz+/dVa8Y/p/PwDIU6UAAIA/v3VWPGP6fz8KcdY8i+l/P+fOID15zX8/Ol5WPS+mfz8T8oU9r3N/PyqvoD35NX8/M2W7PRLtfj8EE9Y9/Zh+P3O38D28OX4/qKgFPlXPfT+77xI+y1l9P1wwID4l2Xw/9WktPmdNfD/zmzo+mLZ7P8LFRz6+FHs/zeZUPuJnej+C/mE+CbB5P00Mbz487Xg/nA98PoQfeD/ug4Q+6kZ3Pz76ij53Y3Y/dWqRPjZ1dT9M1Jc+MHx0P3o3nj5xeHM/t5OkPgNqcj+86Ko+9FBxP0E2sT5PLXA/AXy3PiH/bj+0ub0+dsZtPxXvwz5eg2w/3hvKPuc1az/JP9A+Ht5pP5Ja1j4SfGg/82vcPtQPZz+qc+I+dJllP3Fx6D4BGWQ/B2XuPo2OYj8nTvQ+KPpgP5As+j7mW18/AAAAP9ezXT8b5AI/DwJcP3fCBT+gRlo/9poIP56BWD93bQs/HbNWP9o5Dj8x21Q/AAARP+/5Uj/KvxM/bA9RPxh5Fj+9G08/zSsZP/geTT/K1xs/NBlLP/F8Hj+ICkk/JBshPwrzRj9GsiM/0dJEPzpCJj/3qUI/48ooP5N4QD8lTCs/vT4+P+PFLT+P/Ds/ATgwPyKyOT9lojI/kF83P/MENT/zBDU/kF83P2WiMj8isjk/ATgwP4/8Oz/jxS0/vT4+PyVMKz+TeEA/48ooP/epQj86QiY/0dJEP0ayIz8K80Y/JBshP4gKST/xfB4/NBlLP8rXGz/4Hk0/zSsZP70bTz8YeRY/bA9RP8q/Ez/v+VI/AAARPzHbVD/aOQ4/HbNWP3dtCz+egVg/9poIP6BGWj93wgU/DwJcPxvkAj/Xs10/AAAAP+ZbXz+QLPo+KPpgPydO9D6NjmI/B2XuPgEZZD9xceg+dJllP6pz4j7UD2c/82vcPhJ8aD+SWtY+Ht5pP8k/0D7nNWs/3hvKPl6DbD8V78M+dsZtP7S5vT4h/24/AXy3Pk8tcD9BNrE+9FBxP7zoqj4DanI/t5OkPnF4cz96N54+MHx0P0zUlz42dXU/dWqRPndjdj8++oo+6kZ3P+6DhD6EH3g/nA98PjzteD9NDG8+CbB5P4L+YT7iZ3o/zeZUPr4Uez/CxUc+mLZ7P/ObOj5nTXw/9WktPiXZfD9cMCA+y1l9P7vvEj5Vz30/qKgFPrw5fj9zt/A9/Zh+PwQT1j0S7X4/M2W7Pfk1fz8qr6A9r3N/PxPyhT0vpn8/Ol5WPXnNfz/nziA9i+l/Pwpx1jxj+n8/v3VWPAAAMABgAJAAwAAQAEAAcACgANAAIABQAIAAsADgAAQANABkAJQAxAAUAEQAdACkANQAJABUAIQAtADkAAgAOABoAJgAyAAYAEgAeACoANgAKABYAIgAuADoAAwAPABsAJwAzAAcAEwAfACsANwALABcAIwAvADsAAEAMQBhAJEAwQARAEEAcQChANEAIQBRAIEAsQDhAAUANQBlAJUAxQAVAEUAdQClANUAJQBVAIUAtQDlAAkAOQBpAJkAyQAZAEkAeQCpANkAKQBZAIkAuQDpAA0APQBtAJ0AzQAdAE0AfQCtAN0ALQBdAI0AvQDtAAIAMgBiAJIAwgASAEIAcgCiANIAIgBSAIIAsgDiAAYANgBmAJYAxgAWAEYAdgCmANYAJgBWAIYAtgDmAAoAOgBqAJoAygAaAEoAegCqANoAKgBaAIoAugDqAA4APgBuAJ4AzgAeAE4AfgCuAN4ALgBeAI4AvgDuAAMAMwBjAJMAwwATAEMAcwCjANMAIwBTAIMAswDjAAcANwBnAJcAxwAXAEcAdwCnANcAJwBXAIcAtwDnAAsAOwBrAJsAywAbAEsAewCrANsAKwBbAIsAuwDrAA8APwBvAJ8AzwAfAE8AfwCvAN8ALwBfAI8AvwDvAPAAAACJiIg7AQAAAAUAMAADABAABAAEAAQAAQ=="), f(r, 32988, "0H4AANBv"), f(r, 33010, "GAAwAEgAYAAIACAAOABQAGgAEAAoAEAAWABwAAQAHAA0AEwAZAAMACQAPABUAGwAFAAsAEQAXAB0AAEAGQAxAEkAYQAJACEAOQBRAGkAEQApAEEAWQBxAAUAHQA1AE0AZQANACUAPQBVAG0AFQAtAEUAXQB1AAIAGgAyAEoAYgAKACIAOgBSAGoAEgAqAEIAWgByAAYAHgA2AE4AZgAOACYAPgBWAG4AFgAuAEYAXgB2AAMAGwAzAEsAYwALACMAOwBTAGsAEwArAEMAWwBzAAcAHwA3AE8AZwAPACcAPwBXAG8AFwAvAEcAXwB3AHgAAACIiAg8AgAAAAUAGAADAAgAAgAEAAQAAQ=="), f(r, 33292, "8IAAANBv"), f(r, 33314, "DAAYACQAMAAEABAAHAAoADQACAAUACAALAA4AAEADQAZACUAMQAFABEAHQApADUACQAVACEALQA5AAIADgAaACYAMgAGABIAHgAqADYACgAWACIALgA6AAMADwAbACcAMwAHABMAHwArADcACwAXACMALwA7ADwAAACJiIg8AwAAAAUADAADAAQABAAB"), f(r, 33476, "IIIAANBvAAAAAAAAlYsAADeYAAD/pQAABLUAAGfFAABF1wAAweoAAP//AAAAAM5AAADIQAAAuEAAAKpAAACiQAAAmkAAAJBAAACMQAAAnEAAAJZAAACSQAAAjkAAAJxAAACUQAAAikAAAJBAAACMQAAAlEAAAJhAAACOQAAAcEAAAHBAAABwQAAAcEAAAHBA"), f(r, 33632, "SH9BgUKAQYBAgD6AQIBAgFxOXE9cTlpPdClzKHIohBqEGpERoQywCrELGLMwijaHNoQ1hjiFN4Q3hD1yRmBKWEtYV0pZQltDZDtsMngoeiVhK04yU05UUVhLVkpXR1pJXUpdSm0ociR1InUijxGREpITogylCrIHvQa+CLEJF7I2cz9mQmJFY0pZR1tJW05ZVlBcQl1AZjtnPGg8dTR7LIojhR9hJk0tPVpdPGkqayluLXQmcSZwJnwahBuIE4wUmw6fEJ4Sqg2xCrsIwAavCZ8KFbI7bkdWS1VUU1tCWElXSFxLYkhpOms2czRyN3A4gTOEKJYhjB1iI00qKnlgQmwrbyh1LHsgeCR3IX8hhiKLFZMXmBSeGZoaphWtELgNuAqWDYsPFrI/ckpSVFNcUmc+YEhgQ2VJa0hxN3Y0fTR2NHU3hzGJJ50gkR1hIU0oAABmPwAATD8AACY/AAAAPwCGaz8AFC4/AHC9PgDQTD4CAQ=="), f(r, 34017, "CA0QExUXGBobHB0eHyAgISIiIyQkJSUAAAAAAAAAAECFAAAAiAAAvIoAAHSNAAAokAAA2JIAAISVAADslgAAqJcAAByYAABomAAAoJgAAMCYAADYmAAA5JgAAAAAAAAB"), f(r, 34820, "AQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAADAAAABQAAAAcAAAAJAAAACwAAAA0AAAAPAAAAEQAAABMAAAAVAAAAFwAAABkAAAAbAAAAHQAAAB8AAAAhAAAAIwAAACUAAAAnAAAAKQAAACsAAAAtAAAALwAAADEAAAAzAAAANQAAADcAAAA5AAAAOwAAAD0AAAA/AAAAQQAAAEMAAABFAAAARwAAAEkAAABLAAAATQAAAE8AAABRAAAAUwAAAFUAAABXAAAAWQAAAFsAAABdAAAAXwAAAGEAAABjAAAAZQAAAGcAAABpAAAAawAAAG0AAABvAAAAcQAAAHMAAAB1AAAAdwAAAHkAAAB7AAAAfQAAAH8AAACBAAAAgwAAAIUAAACHAAAAiQAAAIsAAACNAAAAjwAAAJEAAACTAAAAlQAAAJcAAACZAAAAmwAAAJ0AAACfAAAAoQAAAKMAAAClAAAApwAAAKkAAACrAAAArQAAAK8AAACxAAAAswAAALUAAAC3AAAAuQAAALsAAAC9AAAAvwAAAMEAAADDAAAAxQAAAMcAAADJAAAAywAAAM0AAADPAAAA0QAAANMAAADVAAAA1wAAANkAAADbAAAA3QAAAN8AAADhAAAA4wAAAOUAAADnAAAA6QAAAOsAAADtAAAA7wAAAPEAAADzAAAA9QAAAPcAAAD5AAAA+wAAAP0AAAD/AAAAAQEAAAMBAAAFAQAABwEAAAkBAAALAQAADQEAAA8BAAARAQAAEwEAABUBAAAXAQAAGQEAABsBAAAdAQAAHwEAACEBAAAjAQAAJQEAACcBAAApAQAAKwEAAC0BAAAvAQAAMQEAADMBAAA1AQAANwEAADkBAAA7AQAAPQEAAD8BAABBAQAAQwEAAEUBAABHAQAASQEAAEsBAABNAQAATwEAAFEBAABTAQAAVQEAAFcBAABZAQAAWwEAAF0BAABfAQAADQAAABkAAAApAAAAPQAAAFUAAABxAAAAkQAAALUAAADdAAAACQEAADkBAABtAQAApQEAAOEBAAAhAgAAZQIAAK0CAAD5AgAASQMAAJ0DAAD1AwAAUQQAALEEAAAVBQAAfQUAAOkFAABZBgAAzQYAAEUHAADBBwAAQQgAAMUIAABNCQAA2QkAAGkKAAD9CgAAlQsAADEMAADRDAAAdQ0AAB0OAADJDgAAeQ8AAC0QAADlEAAAoREAAGESAAAlEwAA7RMAALkUAACJFQAAXRYAADUXAAARGAAA8RgAANUZAAC9GgAAqRsAAJkcAACNHQAAhR4AAIEfAACBIAAAhSEAAI0iAACZIwAAqSQAAL0lAADVJgAA8ScAABEpAAA1KgAAXSsAAIksAAC5LQAA7S4AACUwAABhMQAAoTIAAOUzAAAtNQAAeTYAAMk3AAAdOQAAdToAANE7AAAxPQAAlT4AAP0/AABpQQAA2UIAAE1EAADFRQAAQUcAAMFIAABFSgAAzUsAAFlNAADpTgAAfVAAABVSAACxUwAAUVUAAPVWAACdWAAASVoAAPlbAACtXQAAZV8AACFhAADhYgAApWQAAG1mAAA5aAAACWoAAN1rAAC1bQAAkW8AAHFxAABVcwAAPXUAACl3AAAZeQAADXsAAAV9AAABfwAAAYEAAAWDAAANhQAAGYcAACmJAAA9iwAAVY0AAHGPAACRkQAAtZMAAN2VAAAJmAAAOZoAAG2cAAClngAA4aAAACGjAABlpQAAracAAPmpAABJrAAAna4AAPWwAABRswAAsbUAABW4AAB9ugAA6bwAAFm/AADNwQAARcQAAMHGAABByQAAxcsAAE3OAADZ0AAAadMAAP3VAACV2AAAMdsAANHdAAB14AAAHeMAAMnlAAB56AAALesAAOXtAACh8AAAPwAAAIEAAADnAAAAeQEAAD8CAABBAwAAhwQAABkGAAD/BwAAQQoAAOcMAAD5DwAAfxMAAIEXAAAHHAAAGSEAAL8mAAABLQAA5zMAAHk7AAC/QwAAwUwAAIdWAAAZYQAAf2wAAMF4AADnhQAA+ZMAAP+iAAABswAAB8QAABnWAAA/6QAAgf0AAOcSAQB5KQEAP0EBAEFaAQCHdAEAGZABAP+sAQBBywEA5+oBAPkLAgB/LgIAgVICAAd4AgAZnwIAv8cCAAHyAgDnHQMAeUsDAL96AwDBqwMAh94DABkTBAB/SQQAwYEEAOe7BAD59wQA/zUFAAF2BQAHuAUAGfwFAD9CBgCBigYA59QGAHkhBwA/cAcAQcEHAIcUCAAZaggA/8EIAEEcCQDneAkA+dcJAH85CgCBnQoABwQLABltCwC/2AsAAUcMAOe3DAB5Kw0Av6ENAMEaDgCHlg4AGRUPAH+WDwDBGhAA56EQAPkrEQD/uBEAAUkSAAfcEgAZchMAPwsUAIGnFADnRhUAeekVAD+PFgBBOBcAh+QXABmUGAD/RhkAQf0ZAOe2GgD5cxsAfzQcAIH4HAAHwB0AGYseAL9ZHwABLCAA5wEhAHnbIQC/uCIAwZkjAId+JAAZZyUAf1MmAMFDJwDnNygA+S8pAP8rKgABLCsABzAsABk4LQA/RC4AgVQvAOdoMAB5gTEAP54yAEG/MwCH5DQAGQ42AP87NwBBbjgA56Q5APnfOgB/HzwAgWM9AAesPgAZ+T8Av0pBAAGhQgDn+0MAeVtFAL+/RgDBKEgAh5ZJABkJSwB/gEwAwfxNAOd9TwD5A1EA/45SAAEfVAAHtFUAGU5XAD/tWACBkVoA5zpcAHnpXQA/nV8AQVZhAIcUYwAZ2GQA/6BmAEFvaADnQmoA+RtsAH/6bQBBAQAAqQIAAAkFAADBCAAAQQ4AAAkWAACpIAAAwS4AAAFBAAApWAAACXUAAIGYAACBwwAACfcAACk0AQABfAEAwc8BAKkwAgAJoAIAQR8DAMGvAwAJUwQAqQoFAEHYBQCBvQYAKbwHAAnWCAABDQoAAWMLAAnaDAApdA4AgTMQAEEaEgCpKhQACWcWAMHRGABBbRsACTweAKlAIQDBfSQAAfYnACmsKwAJoy8Agd0zAIFeOAAJKT0AKUBCAAGnRwDBYE0AqXBTAAnaWQBBoGAAwcZnAAlRbwCpQncAQZ9/AIFqiAApqJEACVybAAGKpQABNrAACWS7ACkYxwCBVtMAQSPgAKmC7QAJefsAwQoKAUE8GQEJEikBqZA5AcG8SgEBm1wBKTBvAQmBggGBkpYBgWmrAQkLwQEpfNcBAcLuAcHhBgKp4B8CCcQ5AkGRVALBTXACCf+MAqmqqgJBVskCgQfpAinECQMJkisDAXdOAwF5cgMJnpcDKey9A4Fp5QNBHA4EqQo4BAk7YwTBs48EQXu9BAmY7ASpEB0FwetOBQEwggUp5LYFCQ/tBYG3JAaB5F0GCZ2YBino1AYBzRIHwVJSB6mAkwcJXtYHQfIaCMFEYQgJXakIqULzCEH9PgmBlIwJKRDcCQl4LQoB1IAKASzWCgmILQsp8IYLgWziC0EFQAypwp8MCa0BDcHMZQ1BKswNCc40DqnAnw7BCg0PAbV8DynI7g8JTWMQgUzaEIHPUxEJ388RKYROEgHIzxLBs1MTqVDaEwmoYxRBw+8Uwat+FQlrEBapCqUWQZQ8F4ER1xcpjHQYCQ4VGQGhuBkBT18aCSIJGykkthuBX2YcQd4ZHamq0B0Jz4oewVVIH0FJCSAJtM0gqaCVIcEZYSIBKjAjKdwCJAk72SSBUbMlkwYAAEUOAAAPHAAAETMAAFtXAAANjgAAd90AADlNAQBj5gEAlbMCAB/BAwAhHQUAq9cGAN0CCQAHswsAyf4OADP/EgDlzxcAL48dADFeJAD7YCwArb41AJehQABZN00AA7FbADVDbAA/Jn8AQZaUAEvTrAB9IcgAJ8nmAOkWCQHTWy8Bhe1ZAU8miQFRZb0Bmw73AU2LNgK3SXwCeb3IAqNfHAPVrncDXy/bA2FrRwTr8rwEHVw8BUdDxgUJS1sGcxz8BiVnqQdv4WMIcUgsCTtgAwrt8+kK19XgC5nf6AxD8gIOdfYvD3/ccBCBnMYRizYyE72ytBRnIU8WKZsCGBNB0BnFPLkbj8C+HZEH4h/bVSQijfiGJPdFCye5nbIp42h+LBUacC+fLYkyoSnLNSueNzldJdA8h2OWQEkHjESzybJIZW4MTa/DmlGxol9We+9cWy2ZlGAXmghm2fe6a4PDrXG1GeN3vyJdfh0jAABxTQAAkZwAAP0mAQBlDAIA6XcDAJmiBQA11ggALXANAOHkEwAhwxwA7bcoAHWSOABZSE0AKfpnACX4iQA9x7QAUSbqALETLAHd0nwBhfLeAclSVQK5K+MCFRSMA00IVATBcT8FQS5TBs2XlAeVjAkJOXe4CklXqAwFyuAOXRNqETEnTRTRspMXvSZIG6XAdR+plSgk2ZxtKfW5Ui9tyOY1oaY5PWFBXEWtn2BOte5ZWBmOXGNpHH5v5YPVfP+9AAABqAEAj2sDAPGeBgA/IwwAwT0VAI+2IwDx/DkA/1FbAAH6iwAPddEAcb8yAT+auAHB3G0CD89fA3GOngT/ez0GAbZTCI+c/ArxYVgOP6eMEsElxRePZTQe8YEUJv/7py8BnDo7D2IiSXGGwFk/ioJtwVjjhAEOBACRIQkAESwTAEHuJQBBT0cAkUOAABH33QABRnMBAZJaAhEBuAORNbwFQY+nCEEGzgwRspsSkQ+aGgEadiUBTAc0kZ5XRxGdrGBBppGBI1EWAMWeMgAXuWsAmfbYAGuJoAENxP4CHwFQBSHZHQkzbDAP1aKkGKdnCCcp/X08e7XnWx13HYmvoC3JrY57AInmGQE5ll4CPRbYBLVjdwnhKMYRIQM0IHVIgjh9V1dgv1uvAoHYJwb3hF4N6f6tG3+L6zaBt+VoFwOcwcEM/w45aoUiGe6RS4F4K54z4QlUDwAAAAoAAAAFAAAAAAAAAAABAQECAwMDAgMDAwIDAwMAAwwPMDM8P8DDzM/w8/z/AQAAAAAAAAADAAAAAAAAAAIAAAABAAAABwAAAAAAAAAEAAAAAwAAAAYAAAABAAAABQAAAAIAAAAPAAAAAAAAAAgAAAAHAAAADAAAAAMAAAALAAAABAAAAA4AAAABAAAACQAAAAYAAAANAAAAAgAAAAoAAAAF"), f(r, 39377, "QMpFG0z/UoJas2Kia2B1AAAAAAAAAAADAAAAAgAAAAMAAAACAAAABQAAAAIAAAADAAAAAgAAAAMAAAACAAAABQAAAAIAAAADAAAAAgAAAAIBABkXAgB+fHdtVykTCQQC"), f(r, 39489, "QAAAbCIAAEIPAAASBgAATQIAANs="), f(r, 39520, "7QAAAJkAAABJAAAAHgAAAAwAAAAH"), f(r, 39553, "QAAAk10AAL1wAADteQAAsn0AACR/"), f(r, 39584, "MHUAAHAXAAAg0f//INH//wAPJzQ9REpPVFhcX2NmaWxvcnV3enx+gYOFh4mLjo+Rk5WXmZudnqCio6WnqKqrra6wsbO0tre5uru9vsDBwsTFx8jJy8zNz9DR09TV19jZ29zd3+Dh4+Tm5+jq6+zu7/Hy8/X2+Pn6/P3/AAAAAAAAABwrNDtBRkpOUVVXWl1fYmRmaWttb3FzdHZ4ent9f4CCg4WGiImKjI2PkJGTlJWXmJmanJ2en6Cio6Slpqeoqausra6vsLGys7S1tre4ubq7vLy9vr/AwcLDxMXGx8jJysvLzM3Oz9DR0tPU1dbW19jZ2tvc3d7f4ODh4uPk5ebn6Onq6+zs7e7v8PHy8/T19vf4+fr7/P3+/wAAAAAAAAAACB0pMTg+QkZKTVBTVlhbXV9hY2VnaWtsbnBxc3R2d3l6e31+f4GCg4SGh4iJioyNjo+QkZKTlJWWl5iZmpydnp+foKGio6Slpqeoqaqrq6ytrq+wsbGys7S1tba3uLm5uru8vb2+v8DAwcLDw8TFxsbHyMjJysvLzM3Ozs/Q0dHS09PU1dbW19jY2drb29zd3d7f4ODh4uLj5OXl5ufo6Onq6uvs7e3u7/Dw8fLz8/T19vb3+Pn5+vv8/f8CAQAZFwI="), f(r, 40082, "gD8AAABAAABAQAAAgEAAAKBAAADAQAAA4EAAAABBAACAQQAAwEEAABBCAAAwQgAASEIAAGBCAAB4QgAAhkIAAJBCAACeQgAAsEIAANRCAAAGQw=="), f(r, 40178, "gD8AAIA/AACAPwAAgD8AAIA/AACAPwAAgD8AAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAABAQAAAQEAAAIBAAACgQAAAwEAAAABBAAAAQX58d21XKRMJBAIAAP//nG5WRjszLSglIR8cGhkXFhUUExIREBAPDw4NDQwMDAwLCwsKCgoJCQkJCQkICAgICAcHBwcHBwYGBgYGBgYGBgYGBgYGBgYFBQUFBQUFBQUFBQUEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEAwMDAwMDAwMDAwMDAwMDAwMCKCMAALwCAAAoIwAAvAIAALw0AADoAwAAsDYAANAHAAAoIwAAvAIAACgjAAC8AgAA+CoAAOgDAADgLgAA0AcAAOAuAADoAwAAsDYAAOgDAACAPgAA6AMAACBOAADoAwAA8FUAAOgD"), f(r, 40532, "4C4AABAnAAAQJwAA+CoAAPgqAACAPgAAvDQAALw0AACYOgAAmDoAACBOAACAPgAAgD4AAFBGAABQRgAAwF0AAFBGAABQRgAACFIAAAhSAAAAfQAA8FUAAPBVAABgbQAAYG0AAAD6AABwlAAAcJQAAFDDAABQwwAADQAAABEAAAARAAAAEwAAAAAAAADmWjQ4d04zOdPZyTmSkTM6zGCMOmH7yTqZfgk7y4AzO9UlYzt3Low7qIqpO0W4yTuHpuw76C4JPK5mHTz3AjM8k/9JPE9YYjxeEXw8LpGLPL3HmTxcrKg88zy4PIF5yDzuX9k8OfDqPGMq/Tw1Bwg9EMwRPc3kGz1hUCY9yw4xPQAfPD3+gEc9xjRTPT84Xz1pi2s9RS54PWmQgj17MIk94PePPYrllj17+Z09sTOlPSGTrD1QGLQ9M8K7PU+Rwz0ShMs9ApvTPR/W2z3XM+Q9r7TsPSFY9T2oHf49oYIDPvIGCD7Hmww+3UARPjT2FT5Fuxo+EZAfPlR0JD7LZyk+M2ouPo17Mz5Smzg+xck9PhwGQz5ZUEg+eqhNPrcNUz5SgFg+CABePlSMYz7yJGk+JcpuPiR7dD6sN3o+AACAPqvpgj752IU+hc2IPlDHiz43xo4+98mRPrPSlD4m4Jc+D/KaPmwInj4cI6E+/0GkPtBkpz6xi6o+HLatPlTksD7TFbQ+ukq3PuiCuj75vb0+DfzAPuI8xD5WgMc+R8bKPpUOzj77WNE+eqXUPvHz1z4cRNs+2ZXePgjp4T6nPeU+U5PoPgzq6z6vQe8+HJryPg7z9T6ITPk+Iqb8PgAAAD/vrAE/vFkDP3kGBT/ysgY/KV8IP/oKCj9Wtgs/LGENP3wLDz8TtRA/8l0SPwgGFD9DrRU/glMXP7b4GD/cnBo/1T8cP4/hHT/5gR8/BCEhP4y+Ij+jWiQ/F/UlP9aNJz/yJCk/KLoqP5hNLD8B3y0/cm4vP8r7MD/5hjI/7Q80P6eWNT8EGzc/5Zw4P1gcOj89mTs/gxM9PyqLPj8AAEA/FXJBPzfhQj93TUQ/w7ZFP+scRz/+f0g/7N9JP5I8Sz/hlUw/6utNP3k+Tz+PjVA/K9lRPx0hUz9zZVQ/DaZVP+viVj/8G1g/L1FZP3OCWj/Jr1s/DtlcP0P+XT9YH18/SzxgP/xUYT9qaWI/hXljPzyFZD+gjGU/fo9mP9aNZz+6h2g/9nxpP5xtaj+KWWs/0UBsP08jbT8EAW4/8dluP/Otbz8cfXA/SUdxP3wMcj+0zHI/8IdzPxA+dD8T73Q/+pp1P7NBdj8/43Y/jX93P60WeD9+qHg/ATV5PzS8eT8YPno/nbp6P8Ixez93o3s/uw98P592fD8C2Hw/9DN9P2WKfT9E230/syZ+P49sfj/rrH4/o+d+P9ocfz9/TH8/gXZ/PwKbfz/QuX8/HNN/P8Xmfz/L9H8/L/1/PwAAgD8EAAAACAAAAAwAAAAQAAAAFAAAABgAAAAcAAAAIAAAACgAAAAwAAAAOAAAAEAAAABQAAAAYAAAAHAAAACIAAAAoAAAAMAAAADw"), f(r, 41714, "gD4AAIA+AACAPgAAgD4AAIA+AACAPgAAgD4AAIA+AACAPgAAgD4AAIA+AACAPgAAgD4AAIA+AACAPgAAgD7QJbQ+lzmtPgmlnz767Ys+zaxlPvipKj40MNI9WvENPVrxDb00MNK9+Kkqvs2sZb767Yu+CaWfvpc5rb7QJbS+h4qxPhuDlj5gI0k+xEKNPcRCjb1gI0m+G4OWvoeKsb6HirG+G4OWvmAjSb7EQo29xEKNPWAjST4bg5Y+h4qxPpc5rT7NrGU+WvENPfipKr4JpZ++0CW0vvrti740MNK9NDDSPfrtiz7QJbQ+CaWfPvipKj5a8Q29zaxlvpc5rb59Pac+0osKPtKLCr59Pae+fT2nvtKLCr7Siwo+fT2nPn09pz7Siwo+0osKvn09p759Pae+0osKvtKLCj59Pac+CaWfPlrxDT367Yu+lzmtvjQw0r3NrGU+0CW0PvipKj74qSq+0CW0vs2sZb40MNI9lzmtPvrtiz5a8Q29CaWfvhuDlj7EQo29h4qxvmAjSb5gI0k+h4qxPsRCjT0bg5a+G4OWvsRCjT2HirE+YCNJPmAjSb6HirG+xEKNvRuDlj767Ys++Kkqvpc5rb5a8Q090CW0PjQw0j0JpZ++zaxlvs2sZT4JpZ8+NDDSvdAltL5a8Q29lzmtPvipKj767Yu+AAAAAAXBIz3pfaM9JZb0PeJ0Ij6sHEo+3SVxPjS6iz60d54+5L+wPq2Iwj4lydM+GHrkPhiV9D7ICgI/HHwJP0mdED/KbRc/wO0dP58dJD9U/ik/LpEvP+DXND9j1Dk/8Ig+P9P3Qj+rI0c/Fw9LP9i8Tj+tL1I/ampVP85vWD+aQls/juVdP0tbYD9upmI/ZMlkP5vGZj9voGg/91hqP4Dyaz/fbm0/C9BuP8oXcD/gR3E/4WFyP01ncz+WWXQ/DDp1P/8Jdj+KynY/u3x3P8AheD9iung/nUd5P0vKeT8kQ3o/8rJ6Pzsaez/IeXs/INJ7P8gjfD83b3w/8rR8P171fD/gMH0/7Gd9P7eafT+0yX0/BvV9PxEdfj8YQn4/TmR+P9ODfj/9oH4/7bt+P8PUfj+z634/7wB/P4cUfz+NJn8/Qzd/P6pGfz/jVH8/D2J/Py9ufz9keX8/voN/Pz+Nfz8Yln8/OJ5/P8Klfz+jrH8/ELN/P/W4fz93vn8/csN/PxnIfz9szH8/W9B/PwbUfz9v138/g9p/P2bdfz8V4H8/guJ/P83kfz/m5n8/zeh/P5Lqfz9G7H8/yO1/Pyjvfz948H8/pvF/P8Pyfz+/838/uvR/P5T1fz9e9n8/J/d/P8/3fz93+H8//fh/P5T5fz8J+n8/f/p/P/T6fz9Z+38/rft/PwH8fz9U/H8/mPx/P9v8fz8e/X8/UP1/P4L9fz+1/X8/5/1/Pwn+fz87/n8/Xf5/P37+fz+P/n8/sP5/P9L+fz/j/n8/9P5/PxX/fz8m/38/N/9/P0f/fz9Y/38/WP9/P2n/fz96/38/ev9/P4v/fz+b/38/m/9/P5v/fz+s/38/rP9/P73/fz+9/38/vf9/P87/fz/O/38/zv9/P87/fz/O/38/3v9/P97/fz/e/38/3v9/P97/fz/e/38/7/9/P+//fz/v/38/7/9/P+//fz/v/38/7/9/P+//fz/v/38/7/9/P+//fz/v/38/7/9/PwAAgD8AAIA/AACAPwAAgD8AAIA/AACAPwAAgD8AAIA/AACAPwAAgD8AAIA/"), f(r, 43040, "M/ABDfv68PkL+moaHPIV4wcS7u8V7/cU5/3eMAvz4ezi9wL0Bf8ICQkI8xLv3vsR9QD8CgIKD/gC/wAFDf3wAfsDB+TzBiT9E8Tv5Af14vkC1uv9Buoh9wfiFfIY9ezu+/QMz87PEAnb/wki8+HhDBAs1gL3CO76CSQTCw0M6wPk9AMhGfILAaLZEvT18fkxNArVCTkIFfoO8Sz4B+Lz/vcZ/oES9cwa5RsK9gcrBugpCu7lChEJCu/2FPoWNyOwJBno3A8J7VgTQM3dEQD5KfAbBA//EvAv2cr4DefsZu77LAvkRwLN+wUCrffjCBXLOtv5DSYJIv/XFQTo3N/rIEv+Abz/L+MgFAy/qQUQ9BgoDwcT5u8RBv7b4vcggdkA4eUE6hf6syPDINvoDfX/2P0R+Q0LO+0KBu4ADQP66RML7w3/sCjLRePKAPwh5/4mIyTxLgLz8Pj4DOj3yfv3IAsHDO72qto2JecS1Qfl5coNCRZGBiP5F/HU+ge+qyAo7ff5DPEHAgbdCxwAGg4BAQQMEiMW7v0O/wcO+PL9BP3t+f/n5Rnm/iHq5ecE9wcVGuIK9+wLGwoF7g78Au/7+ffzDx0B9vD2IyT56tQRHhYV/xb1IPj5BfYFHuwd7N4M/PoG8wr7vP8YCRPowB8TG+ZL0ykn1ggGF+IQ5x4iCNr9EhDhFvz3ARQJJuAA0wD68wvn4Oof6PX1/PwU3hYUCecb+xzjHQYV+u42BNIXFfLhJNfoBBYKCwck4PPM7xgc29z/GAnaIzASAv8tCicY2g0I8AgZCwfj9QcU4trTDu7k90E9Fsva8CQuFNkgw/r63N/u5DhlLQvk6ePDFNECMBvvASgBA80PIxwWIzXD4wz66woD7ALnAfofC/0B9swGfpd6f4B/f4B/bAx/MIDcgH9/gIB/WYB/gICAf3+AgKOuFH1Brn8mtlFYqE8z0ZHmDlOokBgjm2Kd0NMuU8SxLezXCQQ0Nl32BA0DewZekbvy4QoMNbH16/7UuFxBxzjaf8iAf3+AVnW1gH/tnZB/gH/QcnaAgHXv+nmAf4BSNpZ/f99k2ekSst7j/+J/5n+AfoAb6bGIgX9IQh0HvsiLgCCoAABAqAAAGQAAACA="), f(r, 43904, "1hQQAGk8AZ8YPBINPhl/Ik83dn9fH/xXFQwC8hIXCBH/+AUEGCUVDSQNERIlHiEBCPD1++H9+wAGAzr5//AF8xAK/vIL/AP1AAAAAAAAAAAW//kHHeXh7/MhLPgLIRhODxMe/ugFMQUkHfL10N8V1tr0N9s2+AEkEQAzHzsH9DUEIPIwBfbw+AHwyOj6Ev4XBi769hQj1PHPJBAF+bG9DEb9scqr6C/qIRVF/wsWDvDw6uT1C9cf5t/t/BsgzgX22ur4I+EB1/H1LBzv1+kRAunm8/PvBg7h5wntJ/gEH//T9eSk0vEVduotzQvs7PEN65/j4OnWXgEX+D/90hPmINi25hr88x7s4ufy4dPVBMTQ9N4CAgMNDwsQBS73yfDHHQ4mzv7U9fg05dr5FC8RxQAvLsEj7xMhRO0CD/Ac8Jka3S/ZxB4f6czzdC/nHige6gIM5e4f9hv4vgwOBObk8wMN5s0lBQLrLwMNGdfl+PwFtN8cCgnSthMcGR82yUQm6OACBEQL/2MFEP62KBrmIR//vA76GQkdPD0H+QDoB00E/xD5DfHtHOHo8CUYDR4K4gsL9hY8HC392ML7mgng5coVD/sl1fUl7S/AgOWOFb47Lv30qfcEE4/cTjnm2rP2Bga1GZ/1IdIBDevf7BD6/fX85SYI1/7fEhPmAePq/PLJ9bD9CyJaMwsRKyR/4B1nCRsNQDhG8gP0CiUDDOr2LhwKFBroEgkHDiL7+R/yyAvu+O/59tgK3+DVBQkL/Aoy9PsuCQcBCw9b7wfOFwbinQDvDgj25+K7wh9/cull+8r66gfIJxLjAC4IsQTrEuA+9Pj0xh/gEQboGRgJ/O0tBhHyBeUQ/NcZ3AUPDDIbGRfUu/ft0PgEDPoN7eLcGiX//eLW8vbsGsrl1ARJ5logu+PwA2cP7yUY6eEh28AZDa/k4BsF3ekP6hP5CR4T6RvzKx3j+gnY39/gCQvQ+OnMLhHq1iPx1xAiH9bt9TcH2Vn13xTyFiAD7/oOIgE366b4EhsN4xUP38339QTw7hf8/DABBx3y9PARIwgA+f4JCBH6NeDrzgVjxPvLCuEM+wdQJBLhCWIkwd0E8+ToHPMSEP/u3goUBwQdCxn5JA4tGAHwHgYj+vXoDf8bJxQw9fzzHAvh7h/jFv7s8AUe9OT9XfAXEuMGytsc/f3R/dzJ/Sn2L/4XKvm55VPAB+gIGu8PDB/i2vPfyATvFBIB4vv64fLbABYK4iXvEgYFF9zgDhLzw8y7LOIQEvznDlEa+OnFNJgRd+AaEQEXLR3Ax/JJFfPzCbz5zAMY2SzxGw4T9+T1BQPe/gIW+ukEAw3q8/buHQYs8+j4Ah4OKwYRt/r5FLD5+eQPu9r7nN0PsRcd7uUVvtsI6tkwBPMB9wvjFgbPIPIv7vwszLYrHhfyBQDlBPkK/AoB8Avu/vsC9QDs/CZKOydA9hr92LwD4s0I7eXSMzQ2JFpcDg37ABDCEAvR2/r7FTbHICr6PvcQFRgJ9vwhMg3xAd3QEvXvvfMVJtQk8B0RBfYSEeACCBbI8eAoKxMu+ZygEzUYFebQm649Jqvk3v8/+/snJ9og9OQUKPgCHwzd8xTnHggD8/fsAvMYJfYhBhTw6Pr67fsWFQoL/Nn/BjEp8ccVwk278wC2Afna+AY/HAQazFI/DS3fLMy/69LPQO8gGETZ8PvmHAXD5AIYC/TfCdv95Bbb9BMA7v4OAQQI9/4r7/6+4TjYqdz+/NbT/x/V8Rs/9SD23xvtBA/m3h382b8O7Ovv3A07L9rfDdv42/n6tOH00gcY6+LyCQ/08y/l5//ZABT3BgcEAwcnMhb5DuwBRuQd1wrw++T+2yDuET717M4kFcL0yDQyEQMwLNfnAxD9ACH6Dxsi5xYJEfUkEP4MFcwt/vYuFe5D5PMeJSoQ9wtLB8DY9h056QU1swPv+y/J3dzzNMu5NJHp5uQd1TftK+029N/U2e324fYVJsfsAucI+jIMDxnnD+L6CRklE/wf6gIEAiQHA96wJPb++x/cMboU3BUYGdLNJMbQ2PY3Ry8K/wEC0rwQDQC240nM7vUH1K7guuT/2bz61wzq8Cj15zP3FQQE3geyEAba4v7UIAAWQAW4/vL28PjnDGbGJfbpDzEH+QLs4C36MBweIf8W+h5B7x1KJeb2D+gTvhb24f/u9wsl/C0FKREBARjGKQXNDggrEPb/LSDAA9/n/eW8DBf189vYBOv0IOntTCnp6NS///EBRz8FFP0V6R/gEv4bHy772fvdEu7Y9gMMAv7qKAX6PCQDHeUKGcoFGicj6NsepRz86+XZ+gUMgCbwHaHjUv4jAgwI6gpQ0QLnt7EQ4uC+MBXT9dEO5e/5D9Ty1ObgGukR+eQa+hwG5gIN8unyEy4QAt/rHO/WLNsB2RxU0g8KDdRI5hog5PStAgri1PbkNS1BAOc5JN8GHSzLCxP+5SMgMQQXJiQYCjPZBPkaJd0L0e4cEN0qEevXHA70C9MH1fES+ybYzuLrCZ4NDBdLyPn9/P/eDM8LGu7k7yEN8igYuNsKEfoWEBD69OLyCijpDA/98Q3I/OIB/e8bMvtA3O0HHRYZCfDGu9jDufIqXRoL+sb1RswTCeLfC9vR6+rYCi8E6REwKdAOCg8i6f7RF+Dz9ubm/BAm8gD0+fkULP/g5fAE+u4OBQTjHAf5D/Xs09wQVCLF4hZ+CERP7xW8JQUPPzF/plUrBxAJBtPH1TkL6fXjPOYAByroChfnCPnYE+8jBBvZpRvcIgIQ6BkH6wURCuriCe/D5iEVOs3yRdoUB1D8v/rlNfQv//EBPGax/AwJFiX4/CUC/fHw9fsT+tUU5+4K5QDk5fUK7v788BoO+gf6ATX+4xcJ4vr8+jhGAN/s7/foLvuXL9LNFBTLr//5S/vrvwzMFs70MTZMrwot18US7RkO4cv7DB9U6QIHAgrgJ/70AfcA9vUJD/j+Av8KDvvYE/n5GvwCAeUjIBXhGiv3BOAowswkFiYWJKAG9unPD9/u/QApFe0VF9np+gYvOARKAJ4d0fLcFeoWEA0MEPsNEfPxAd7mGgwgGw29GwIIChIQFO/vOcAFDhMf7tTS8ATnEYLoJwQIN+feJ/ADCUdI4ckGCucgq+sS+A8M5fkB6/77MPASAermEA7hG/rx6wTyEtwUQ50MKecx1CNRbi8ivvIOxCIdtwopI1kH3RYHG+z6OBpCBiHJNQHrDhFENzsAEvcF1wb7jvQdKukKUeUUy+LCKF8Z/AMS+PHjrgLH/cPj4zECyQW7nc/NBucMWSzfBSkBF9vb5NADBNfix93Z//PI+zIxKfz8Ier/ISISKNYMAfr+EhEnLAtBxNMKWxUJwvUIRSUY4hUa5QHkGEL4BrkiGCw6su05EcQBDP3/2BYL+xkMAUhPB84XEg0V9ewFTaIYDznNAyQ1/wQOHuEWKCD13tzFOhkVyukoLhIADDagncUFd9oyNwzwQwAiIycj/0UYG+Ld/LoC1Pn6E/c8LOv2JSvw/R7xvx/JEp5MQBkY7vm89iYbxCQhEB4i2dsfDDXKDubPgPP76vWrN/jN9d/24bTXFyzYyoGbE+nxDxs6xAgO3wEw9/WFAzUXBOQWAuO9JAwHN+tYFP/r7wMpIPby+8dDORUX/uW36HgVEt0q+QPT50zeMgvKpQOP7PsvD9ERG/3m+QoHSthA+fvoz+j99hvv+P0O5SENJxz52h0QLBM3/QnzxysrHwCj7xPIBPTnJavziiHvOEew/Ab17i/MGQkwlQEVFP0K8PwYER/D7s4Y9gxHGgv9BAEA+dgSJt4mEQjeAhV74OYrDt7/9yXwBu/CRBYRC7UhsD73tUwk1/jY9bko2T7PrxD3zDQ9EZnl9vjKxxUX8MwkEgr7CA/jBe3bCMsGE9sm7zAKAFEuRuNlCyzU/RgLAw73Cw7TDS79x0QsP2IZ5OkPIPY1+v73+hCV9fXkOznqJipTGwUd4gzr8x8m6zr29vH++wsMt+TaFgLnScz0ySDBFTMhNOY35uY54PzMwxXfpc1Fpsva1Ay07E3T+VYrk9+X2If2ALgtzbXP2v/CEv8e1PL2vSj23i7A4B3zIQPg+xzl510YRNg5F/3rxhHZ7+qnCxLSGxgufz1XH3/cL+kvf+hueh5kAGD0BjIs80kEN/XxMSr6FN06EiYqSBPrCwnbBx0fEO8NzhMF6TPw+wToTArL5Pm/Sijw4yDwz939O6DO1dXD8fjc3t/yC/3ZBI6F9c/rDsgBK8EaKBL25vLx3d31INS9AhYHA/fizeQcBuoQIufMyvj6BQgU8O/UGwMf+9D//XQLR+HRbTLq9McgQgjno8r2E7TeYTDc7uLZ5vQcDgz04SYCCgTYFBDDAkAnBQ8hKMPPXfYhHPXl7ifC+vo+C/gmvQwbJ+V77vq/U8AUE/UhGBE4TgfxNpv3c6AyMyMiGyXY9QjcKtMC6QBD+PfzMvLlBAD48h73HQ8J2iX4MtI2KfX49eYnLQ7m7+VFJidiQgAqe5vtrXXgOAoMqE/LOD9fwgkk87HwJdIj3g4RygUV+Qc/OA8btOcE5sEcvcwr0boo9Ci+2wAjJcsE780LFQ7e/BjWHRYHHAwlJ9ntQcTO/gFSJxPp1eq93d4gZlF/JEPTAb3M/CMUHEdW3fet3gwJ6QIOHOkH5y0HEdsA7R8aKOXwEQXrFxhgyTTt8voBMt5WyyYCzNzzPKuIIAf0Fkb5oia04ewP5AcGKDVYAyYS+OrpMyX3DeAZ6xsfFBL38wEV6PMnD/Xj3BIPCBsVov/qMUL/Bv3Y7gYcDCHFPjzQWv9sCRL+G02/UtDa7fV/MkIS8+o82ijy5vMmQzkeIRokJu8b5BQMwBIF3+UN5iAj+9DyXCvR8igLM0IWwfDDBOQbFN/i6+PLH9gYK/ztFUMUZPCjTvruzNv3QuH4GhIEGOoR/vMbAAju5wXr6PkSoxUHArVFMvvx7zzWNwH8AwouEPMt+fbUlDEC8cD0uCDa0wrKDfPl3MA6wptYqrnZ94AgD/w28Nnm3C4wwPYTHvMi+DI86vr14gUyIDgAGQZEC+Mt9/QEARLPANrtWh0jMwjQYP/09+DBv/kmWRyr5OnngDhP3GP62wfzu9LjGUDrEQEqvgFQGuAVDw8GBvYPfwUmG1fH5wtI6/sL875OJP0p6wjfF0kcOef7BOrRDwTHuCEBEgI1uZ3r/ZFsR/JSGT3QBQnN7Of9Dt8O/d4WDO3a8AIVEBrhSyzhEBpCEffq6hbUFhsCOvIKt9Y358NI/x7G5z8a0Nga4jwI7//u7Cvs/OR/lh1GQOUn3/uo2MwaLO8XAs8W9/hWMdXEAQotJMv8ISYwuAETFb8E+8Ib5xH6BtPZ0gQaf/cS3+79IQL7D+bqi8HvxT22B9HGgL0P8IAMAhQJ0NgrA9jw2vrq5PDF6gb7C/S+2BvC1O0m/Sf4KOgNFTLE6jXj+gEWxQAR2XOAqwAA0KsAANC0AAAgAAAAGAAAAA51"), f(r, 48048, "j6gfgILDVd12gMN/gO+Af2j3gCEtfwVTVICrgNMwy4Auf+99ddeLpYG8/6ewIGoHpLsAALC7AAAYAAAAAgAAAAEAAAAAAAAA/oIrZUcVZ0AAAAAAAAA4QwAA+v5CLna/OjuevJr3DL29/f/////fPzxUVVVVVcU/kSsXz1VVpT8X0KRnERGBPwAAAAAAAMhC7zn6/kIu5j8kxIL/vb/OP7X0DNcIa6w/zFBG0quygz+EOk6b4NdVPw=="), f(r, 48246, "8D9uv4gaTzubPDUz+6k99u8/XdzYnBNgcbxhgHc+muzvP9FmhxB6XpC8hX9u6BXj7z8T9mc1UtKMPHSFFdOw2e8/+o75I4DOi7ze9t0pa9DvP2HI5mFO92A8yJt1GEXH7z+Z0zNb5KOQPIPzxso+vu8/bXuDXaaalzwPiflsWLXvP/zv/ZIatY4890dyK5Ks7z/RnC9wPb4+PKLR0zLso+8/C26QiTQDarwb0/6vZpvvPw69LypSVpW8UVsS0AGT7z9V6k6M74BQvMwxbMC9iu8/FvTVuSPJkbzgLamumoLvP69VXOnj04A8UY6lyJh67z9Ik6XqFRuAvHtRfTy4cu8/PTLeVfAfj7zqjYw4+WrvP79TEz+MiYs8dctv61tj7z8m6xF2nNmWvNRcBITgW+8/YC86PvfsmjyquWgxh1TvP504hsuC54+8Hdn8IlBN7z+Nw6ZEQW+KPNaMYog7Ru8/fQTksAV6gDyW3H2RST/vP5SoqOP9jpY8OGJ1bno47z99SHTyGF6HPD+msk/OMe8/8ucfmCtHgDzdfOJlRSvvP14IcT97uJa8gWP14d8k7z8xqwlt4feCPOHeH/WdHu8/+r9vGpshPbyQ2drQfxjvP7QKDHKCN4s8CwPkpoUS7z+Py86JkhRuPFYvPqmvDO8/tquwTXVNgzwVtzEK/gbvP0x0rOIBQoY8MdhM/HAB7z9K+NNdOd2PPP8WZLII/O4/BFuOO4Cjhrzxn5JfxfbuP2hQS8ztSpK8y6k6N6fx7j+OLVEb+AeZvGbYBW2u7O4/0jaUPujRcbz3n+U02+fuPxUbzrMZGZm85agTwy3j7j9tTCqnSJ+FPCI0Ekym3u4/imkoemASk7wcgKwERdruP1uJF0iPp1i8Ki73IQrW7j8bmklnmyx8vJeoUNn10e4/EazCYO1jQzwtiWFgCM7uP+9kBjsJZpY8VwAd7UHK7j95A6Ha4cxuPNA8wbWixu4/MBIPP47/kzze09fwKsPuP7CvervOkHY8Jyo21dq/7j934FTrvR2TPA3d/ZmyvO4/jqNxADSUj7ynLJ12srnuP0mjk9zM3oe8QmbPotq27j9fOA+9xt54vIJPnVYrtO4/9lx77EYShrwPkl3KpLHuP47X/RgFNZM82ie1Nkev7j8Fm4ovt5h7PP3Hl9QSre4/CVQc4uFjkDwpVEjdB6vuP+rGGVCFxzQ8t0ZZiiap7j81wGQr5jKUPEghrRVvp+4/n3aZYUrkjLwJ3Ha54aXuP6hN7zvFM4y8hVU6sH6k7j+u6SuJeFOEvCDDzDRGo+4/WFhWeN3Ok7wlIlWCOKLuP2QZfoCqEFc8c6lM1FWh7j8oIl6/77OTvM07f2aeoO4/grk0h60Sary/2gt1EqDuP+6pbbjvZ2O8LxplPLKf7j9RiOBUPdyAvISUUfl9n+4/zz5afmQfeLx0X+zodZ/uP7B9i8BK7oa8dIGlSJqf7j+K5lUeMhmGvMlnQlbrn+4/09QJXsuckDw/Xd5PaaDuPx2lTbncMnu8hwHrcxSh7j9rwGdU/eyUPDLBMAHtoe4/VWzWq+HrZTxiTs8286LuP0LPsy/FoYi8Eho+VCek7j80NzvxtmmTvBPOTJmJpe4/Hv8ZOoRegLytxyNGGqfuP25XcthQ1JS87ZJEm9mo7j8Aig5bZ62QPJlmitnHqu4/tOrwwS+3jTzboCpC5azuP//nxZxgtmW8jES1FjKv7j9EX/NZg/Z7PDZ3FZmuse4/gz0epx8Jk7zG/5ELW7TuPykebIu4qV285cXNsDe37j9ZuZB8+SNsvA9SyMtEuu4/qvn0IkNDkrxQTt6fgr3uP0uOZtdsyoW8ugfKcPHA7j8nzpEr/K9xPJDwo4KRxO4/u3MK4TXSbTwjI+MZY8juP2MiYiIExYe8ZeVde2bM7j/VMeLjhhyLPDMtSuyb0O4/Fbu809G7kbxdJT6yA9XuP9Ix7pwxzJA8WLMwE57Z7j+zWnNuhGmEPL/9eVVr3u4/tJ2Ol83fgrx689O/a+PuP4czy5J3Gow8rdNamZ/o7j/62dFKj3uQvGa2jSkH7u4/uq7cVtnDVbz7FU+4ovPuP0D2pj0OpJC8OlnljXL57j80k6049NZovEde+/J2/+4/NYpYa+LukbxKBqEwsAXvP83dXwrX/3Q80sFLkB4M7z+smJL6+72RvAke11vCEu8/swyvMK5uczycUoXdmxnvP5T9n1wy4448etD/X6sg7z+sWQnRj+CEPEvRVy7xJ+8/ZxpOOK/NYzy15waUbS/vP2gZkmwsa2c8aZDv3CA37z/StcyDGIqAvPrDXVULP+8/b/r/P12tj7x8iQdKLUfvP0mpdTiuDZC88okNCIdP7z+nBz2mhaN0PIek+9wYWO8/DyJAIJ6RgryYg8kW42DvP6ySwdVQWo48hTLbA+Zp7z9LawGsWTqEPGC0AfMhc+8/Hz60ByHVgrxfm3szl3zvP8kNRzu5Kom8KaH1FEaG7z/TiDpgBLZ0PPY/i+cukO8/cXKdUezFgzyDTMf7UZrvP/CR048S94+82pCkoq+k7z99dCPimK6NvPFnji1Ir+8/CCCqQbzDjjwnWmHuG7rvPzLrqcOUK4Q8l7prNyvF7z/uhdExqWSKPEBFblt20O8/7eM75Lo3jrwUvpyt/dvvP53NkU07iXc82JCegcHn7z+JzGBBwQVTPPFxjyvC8+8/ADj6/kIu5j8wZ8eTV/MuPQEAAAAAAOC/WzBRVVVV1T+QRev////PvxEB8SSzmck/n8gG5XVVxb8AAAAAAADgv3dVVVVVVdU/y/3/////z78M3ZWZmZnJP6dFZ1VVVcW/MN5EoyRJwj9lPUKk//+/v8rWKiiEcbw//2iwQ+uZub+F0K/3goG3P81F0XUTUrW/n97gw/A09z8AkOZ5f8zXvx/pLGp4E/c/AAANwu5v17+gtfoIYPL2PwDgURPjE9e/fYwTH6bR9j8AeCg4W7jWv9G0xQtJsfY/AHiAkFVd1r+6DC8zR5H2PwAAGHbQAta/I0IiGJ9x9j8AkJCGyqjVv9kepZlPUvY/AFADVkNP1b/EJI+qVjP2PwBAa8M39tS/FNyda7MU9j8AUKj9p53Uv0xcxlJk9vU/AKiJOZJF1L9PLJG1Z9j1PwC4sDn07dO/3pBby7y69T8AcI9EzpbTv3ga2fJhnfU/AKC9Fx5A07+HVkYSVoD1PwCARu/i6dK/02vnzpdj9T8A4DA4G5TSv5N/p+IlR/U/AIjajMU+0r+DRQZC/yr1PwCQJynh6dG/372y2yIP9T8A+EgrbZXRv9feNEeP8/Q/APi5mmdB0b9AKN7PQ9j0PwCY75TQ7dC/yKN4wD699D8AENsYpZrQv4ol4MN/ovQ/ALhjUuZH0L80hNQkBYj0PwDwhkUi68+/Cy0ZG85t9D8AsBd1SkfPv1QYOdPZU/Q/ADAQPUSkzr9ahLREJzr0PwCw6UQNAs6/+/gVQbUg9D8A8HcpomDNv7H0PtqCB/Q/AJCVBAHAzL+P/lddj+7zPwAQiVYpIMy/6UwLoNnV8z8AEIGNF4HLvyvBEMBgvfM/ANDTzMniyr+42nUrJKXzPwCQEi5ARcq/AtCfzSKN8z8A8B1od6jJvxx6hMVbdfM/ADBIaW0Myb/iNq1Jzl3zPwDARaYgcci/QNRNmHlG8z8AMBS0j9bHvyTL/85cL/M/AHBiPLg8x79JDaF1dxjzPwBgN5uao8a/kDk+N8gB8z8AoLdUMQvGv0H4lbtO6/I/ADAkdn1zxb/RqRkCCtXyPwAwwo973MS/Kv23qPm+8j8AANJRLEbEv6sbDHocqfI/AACDvIqww78wtRRgcpPyPwAASWuZG8O/9aFXV/p98j8AQKSQVIfCv787HZuzaPI/AKB5+Lnzwb+99Y+DnVPyPwCgLCXIYMG/OwjJqrc+8j8AIPdXf87Av7ZAqSsBKvI/AKD+Sdw8wL8yQcyWeRXyPwCAS7y9V7+/m/zSHSAB8j8AQECWCDe+vwtITUn07PE/AED5PpgXvb9pZY9S9djxPwCg2E5n+bu/fH5XESPF8T8AYC8gedy6v+kmy3R8sfE/AIAo58PAub+2GiwMAZ7xPwDAcrNGpri/vXC2e7CK8T8AAKyzAY23v7a87yWKd/E/AAA4RfF0tr/aMUw1jWTxPwCAh20OXrW/3V8nkLlR8T8A4KHeXEi0v0zSMqQOP/E/AKBqTdkzs7/a+RByiyzxPwBgxfh5ILK/MbXsKDAa8T8AIGKYRg6xv680hNr7B/E/AADSamz6r7+za04P7vXwPwBAd0qN2q2/zp8qXQbk8D8AAIXk7LyrvyGlLGNE0vA/AMASQImhqb8amOJ8p8DwPwDAAjNYiKe/0TbGgy+v8D8AgNZnXnGlvzkToJjbnfA/AIBlSYpco7/f51Kvq4zwPwBAFWTjSaG/+yhOL5978D8AgOuCwHKevxmPNYy1avA/AIBSUvFVmr8s+eyl7lnwPwCAgc9iPZa/kCzRzUlJ8D8AAKqM+yiSv6mt8MbGOPA/AAD5IHsxjL+pMnkTZSjwPwAAql01GYS/SHPqJyQY8D8AAOzCAxJ4v5WxFAYECPA/AAAkeQkEYL8a+ib3H+DvPwAAkITz728/dOphwhyh7z8AAD01QdyHPy6ZgbAQY+8/AIDCxKPOkz/Nre489iXvPwAAiRTBn5s/5xORA8jp7j8AABHO2LChP6uxy3iAru4/AMAB0FuKpT+bDJ2iGnTuPwCA2ECDXKk/tZkKg5E67j8AgFfvaietP1aaYAngAe4/AMCY5Zh1sD+Yu3flAcrtPwAgDeP1U7I/A5F8C/KS7T8AADiL3S60P85c+2asXO0/AMBXh1kGtj+d3l6qLCftPwAAajV22rc/zSxrPm7y7D8AYBxOQ6u5PwJ5p6Jtvuw/AGANu8d4uz9tCDdtJovsPwAg5zITQ70/BFhdvZRY7D8AYN5xMQq/P4yfuzO1Juw/AECRKxVnwD8/5+zug/XrPwCwkoKFR8E/wZbbdf3E6z8AMMrNbibCPyhKhgweles/AFDFptcDwz8sPu/F4mXrPwAQMzzD38M/i4jJZ0g36z8AgHprNrrEP0owHSFLCes/APDRKDmTxT9+7/KF6NvqPwDwGCTNasY/oj1gMR2v6j8AkGbs+EDHP6dY0z/mguo/APAa9cAVyD+LcwnvQFfqPwCA9lQp6cg/J0urkCos6j8AQPgCNrvJP9HykxOgAeo/AAAsHO2Lyj8bPNskn9fpPwDQAVxRW8s/kLHHBSWu6T8AwLzMZynMPy/Ol/Iuhek/AGBI1TX2zD91S6TuulzpPwDARjS9wc0/OEjnncY06T8A4M+4AYzOP+ZSZy9PDek/AJAXwAlVzz+d1/+OUuboPwC4HxJsDtA/fADMn86/6D8A0JMOuHHQPw7DvtrAmeg/AHCGnmvU0D/7FyOqJ3ToPwDQSzOHNtE/CJqzrABP6D8ASCNnDZjRP1U+ZehJKug/AIDM4P/40T9gAvSVAQboPwBoY9dfWdI/KaPgYyXi5z8AqBQJMLnSP6213Hezvuc/AGBDEHIY0z/CJZdnqpvnPwAY7G0md9M/VwYX8gd55z8AMK/7T9XTPwwT1tvKVuc/AOAv4+4y1D9rtk8BABDmPzxbQpFsAn48lbRNAwAw5j9BXQBI6r+NPHjUlA0AUOY/t6XWhqd/jjytb04HAHDmP0wlVGvq/GE8rg/f/v+P5j/9DllMJ358vLzFYwcAsOY/AdrcSGjBirz2wVweANDmPxGTSZ0cP4M8PvYF6//v5j9TLeIaBIB+vICXhg4AEOc/UnkJcWb/ezwS6Wf8/y/nPySHvSbiAIw8ahGB3/9P5z/SAfFukQJuvJCcZw8AcOc/dJxUzXH8Z7w1yH76/4/nP4ME9Z7BvoE85sIg/v+v5z9lZMwpF35wvADJP+3/z+c/HIt7CHKAgLx2Gibp/+/nP675nW0owI086KOcBAAQ6D8zTOVR0n+JPI8skxcAMOg/gfMwtun+irycczMGAFDoP7w1ZWu/v4k8xolCIABw6D91exHzZb+LvAR59ev/j+g/V8s9om4AibzfBLwiALDoPwpL4DjfAH28ihsM5f/P6D8Fn/9GcQCIvEOOkfz/7+g/OHB60HuBgzzHX/oeABDpPwO033aRPok8uXtGEwAw6T92AphLToB/PG8H7ub/T+k/LmL/2fB+j7zREjze/2/pP7o4JpaqgnC8DYpF9P+P6T/vqGSRG4CHvD4umN3/r+k/N5NaiuBAh7xm+0nt/8/pPwDgm8EIzj88UZzxIADw6T8KW4gnqj+KvAawRREAEOo/VtpYmUj/dDz69rsHADDqPxhtK4qrvow8eR2XEABQ6j8weXjdyv6IPEgu9R0AcOo/26vYPXZBj7xSM1kcAJDqPxJ2woQCv468Sz5PKgCw6j9fP/88BP1pvNEertf/z+o/tHCQEuc+grx4BFHu/+/qP6PeDuA+Bmo8Ww1l2/8P6z+5Ch84yAZaPFfKqv7/L+s/HTwjdB4BebzcupXZ/0/rP58qhmgQ/3m8nGWeJABw6z8+T4bQRf+KPEAWh/n/j+s/+cPClnf+fDxPywTS/6/rP8Qr8u4n/2O8RVxB0v/P6z8h6jvut/9svN8JY/j/7+s/XAsulwNBgbxTdrXh/w/sPxlqt5RkwYs841f68f8v7D/txjCN7/5kvCTkv9z/T+w/dUfsvGg/hLz3uVTt/2/sP+zgU/CjfoQ81Y+Z6/+P7D/xkvmNBoNzPJohJSEAsOw/BA4YZI79aLycRpTd/8/sP3Lqxxy+fo48dsT96v/v7D/+iJ+tOb6OPCv4mhYAEO0/cVq5qJF9dTwd9w8NADDtP9rHcGmQwYk8xA956v9P7T8M/ljFNw5YvOWH3C4AcO0/RA/BTdaAf7yqgtwhAJDtP1xc/ZSPfHS8gwJr2P+v7T9+YSHFHX+MPDlHbCkA0O0/U7H/sp4BiDz1kETl/+/tP4nMUsbSAG48lParzf8P7j/SaS0gQIN/vN3IUtv/L+4/ZAgbysEAezzvFkLy/0/uP1GrlLCo/3I8EV6K6P9v7j9Zvu+xc/ZXvA3/nhEAkO4/AcgLXo2AhLxEF6Xf/6/uP7UgQ9UGAHg8oX8SGgDQ7j+SXFZg+AJQvMS8ugcA8O4/EeY1XURAhbwCjXr1/w/vPwWR7zkx+0+8x4rlHgAw7z9VEXPyrIGKPJQ0gvX/T+8/Q8fX1EE/ijxrTKn8/2/vP3V4mBz0AmK8QcT54f+P7z9L53f00X13PH7j4NL/r+8/MaN8mhkBb7ye5HccANDvP7GszkvugXE8McPg9//v7z9ah3ABNwVuvG5gZfT/D/A/2gocSa1+irxYeobz/y/wP+Cy/MNpf5e8Fw38/f9P8D9blMs0/r+XPIJNzQMAcPA/y1bkwIMAgjzoy/L5/4/wPxp1N77f/228ZdoMAQCw8D/rJuaufz+RvDjTpAEA0PA/959Iefp9gDz9/dr6/+/wP8Br1nAFBHe8lv26CwAQ8T9iC22E1ICOPF305fr/L/E/7zb9ZPq/nTzZmtUNAFDxP65QEnB3AJo8mlUhDwBw8T/u3uPi+f2NPCZUJ/z/j/E/c3I73DAAkTxZPD0SALDxP4gBA4B5f5k8t54p+P/P8T9njJ+rMvllvADUivT/7/E/61unnb9/kzykhosMABDyPyJb/ZFrgJ88A0OFAwAw8j8zv5/rwv+TPIT2vP//T/I/ci4ufucBdjzZISn1/2/yP2EMf3a7/H88PDqTFACQ8j8rQQI8ygJyvBNjVRQAsPI/Ah/yM4KAkrw7Uv7r/8/yP/LcTzh+/4i8lq24CwDw8j/FQTBQUf+FvK/ievv/D/M/nSheiHEAgbx/X6z+/y/zPxW3tz9d/5G8VmemDABQ8z+9gosign+VPCH3+xEAcPM/zNUNxLoAgDy5L1n5/4/zP1Gnsi2dP5S8QtLdBACw8z/hOHZwa3+FPFfJsvX/z/M/MRK/EDoCejwYtLDq/+/zP7BSsWZtf5g89K8yFQAQ9D8khRlfN/hnPCmLRxcAMPQ/Q1HccuYBgzxjtJXn/0/0P1qJsrhp/4k84HUE6P9v9D9U8sKbscCVvOfBb+//j/Q/cio68glAmzwEp77l/6/0P0V9Db+3/5S83icQFwDQ9D89atxxZMCZvOI+8A8A8PQ/HFOFC4l/lzzRS9wSABD1PzakZnFlBGA8eicFFgAw9T8JMiPOzr+WvExw2+z/T/U/16EFBXICibypVF/v/2/1PxJkyQ7mv5s8EhDmFwCQ9T+Q76+BxX6IPJI+yQMAsPU/wAy/CghBn7y8GUkdAND1PylHJfsqgZi8iXq45//v9T8Eae2At36UvDE3T3B1c1NjcmlwdEhhbmRsZXIAKOkAAPjUAABQMTdPcHVzU2NyaXB0SGFuZGxlcgAAAAAM6QAAFNUAAAAAAAAM1QAAUEsxN09wdXNTY3JpcHRIYW5kbGVyAAAADOkAADzVAAABAAAADNUAAGlpAHYAdmkAAAAAACzVAAB06AAAdOgAAHToAABpaWlpaQ=="), f(r, 54672, "dOgAACzVAAB06AAAdOgAAHToAAB06AAAaWlpaWlpaQB06AAALNUAAHToAAB06AAAdOgAAGlpaWlpaQAAAAAAAHToAAAs1QAAdOgAAHToAAAU6AAALNUAAHZpaQBOU3QzX18yMTJiYXNpY19zdHJpbmdJY05TXzExY2hhcl90cmFpdHNJY0VFTlNfOWFsbG9jYXRvckljRUVFRQAAKOkAAOzVAABOU3QzX18yMTJiYXNpY19zdHJpbmdJaE5TXzExY2hhcl90cmFpdHNJaEVFTlNfOWFsbG9jYXRvckloRUVFRQAAKOkAADTWAABOU3QzX18yMTJiYXNpY19zdHJpbmdJd05TXzExY2hhcl90cmFpdHNJd0VFTlNfOWFsbG9jYXRvckl3RUVFRQAAKOkAAHzWAABOU3QzX18yMTJiYXNpY19zdHJpbmdJRHNOU18xMWNoYXJfdHJhaXRzSURzRUVOU185YWxsb2NhdG9ySURzRUVFRQAAACjpAADE1gAATlN0M19fMjEyYmFzaWNfc3RyaW5nSURpTlNfMTFjaGFyX3RyYWl0c0lEaUVFTlNfOWFsbG9jYXRvcklEaUVFRUUAAAAo6QAAENcAAE4xMGVtc2NyaXB0ZW4zdmFsRQAAKOkAAFzXAABOMTBlbXNjcmlwdGVuMTFtZW1vcnlfdmlld0ljRUUAACjpAAB41wAATjEwZW1zY3JpcHRlbjExbWVtb3J5X3ZpZXdJYUVFAAAo6QAAoNcAAE4xMGVtc2NyaXB0ZW4xMW1lbW9yeV92aWV3SWhFRQAAKOkAAMjXAABOMTBlbXNjcmlwdGVuMTFtZW1vcnlfdmlld0lzRUUAACjpAADw1wAATjEwZW1zY3JpcHRlbjExbWVtb3J5X3ZpZXdJdEVFAAAo6QAAGNgAAE4xMGVtc2NyaXB0ZW4xMW1lbW9yeV92aWV3SWlFRQAAKOkAAEDYAABOMTBlbXNjcmlwdGVuMTFtZW1vcnlfdmlld0lqRUUAACjpAABo2AAATjEwZW1zY3JpcHRlbjExbWVtb3J5X3ZpZXdJbEVFAAAo6QAAkNgAAE4xMGVtc2NyaXB0ZW4xMW1lbW9yeV92aWV3SW1FRQAAKOkAALjYAABOMTBlbXNjcmlwdGVuMTFtZW1vcnlfdmlld0l4RUUAACjpAADg2AAATjEwZW1zY3JpcHRlbjExbWVtb3J5X3ZpZXdJeUVFAAAo6QAACNkAAE4xMGVtc2NyaXB0ZW4xMW1lbW9yeV92aWV3SWZFRQAAKOkAADDZAABOMTBlbXNjcmlwdGVuMTFtZW1vcnlfdmlld0lkRUUAACjpAABY2QAAAwAAAAQAAAAEAAAABgAAAIP5ogBETm4A/CkVANFXJwDdNPUAYtvAADyZlQBBkEMAY1H+ALveqwC3YcUAOm4kANJNQgBJBuAACeouAByS0QDrHf4AKbEcAOg+pwD1NYIARLsuAJzphAC0JnAAQX5fANaROQBTgzkAnPQ5AItfhAAo+b0A+B87AN7/lwAPmAUAES/vAApaiwBtH20Az342AAnLJwBGT7cAnmY/AC3qXwC6J3UA5evHAD178QD3OQcAklKKAPtr6gAfsV8ACF2NADADVgB7/EYA8KtrACC8zwA29JoA46kdAF5hkQAIG+YAhZllAKAUXwCNQGgAgNj/ACdzTQAGBjEAylYVAMmocwB74mAAa4zAABnERwDNZ8MACejcAFmDKgCLdsQAphyWAESv3QAZV9EApT4FAAUH/wAzfj8AwjLoAJhP3gC7fTIAJj3DAB5r7wCf+F4ANR86AH/yygDxhx0AfJAhAGokfADVbvoAMC13ABU7QwC1FMYAwxmdAK3EwgAsTUEADABdAIZ9RgDjcS0Am8aaADNiAAC00nwAtKeXADdV1QDXPvYAoxAYAE12/ABknSoAcNerAGN8+AB6sFcAFxXnAMBJVgA71tkAp4Q4ACQjywDWincAWlQjAAAfuQDxChsAGc7fAJ8x/wBmHmoAmVdhAKz7RwB+f9gAImW3ADLoiQDmv2AA78TNAGw2CQBdP9QAFt7XAFg73gDem5IA0iIoACiG6ADiWE0AxsoyAAjjFgDgfcsAF8BQAPMdpwAY4FsALhM0AIMSYgCDSAEA9Y5bAK2wfwAe6fIASEpDABBn0wCq3dgArl9CAGphzgAKKKQA05m0AAam8gBcd38Ao8KDAGE8iACKc3gAr4xaAG/XvQAtpmMA9L/LAI2B7wAmwWcAVcpFAMrZNgAoqNIAwmGNABLJdwAEJhQAEkabAMRZxADIxUQATbKRAAAX8wDUQ60AKUnlAP3VEAAAvvwAHpTMAHDO7gATPvUA7PGAALPnwwDH+CgAkwWUAMFxPgAuCbMAC0XzAIgSnACrIHsALrWfAEeSwgB7Mi8ADFVtAHKnkABr5x8AMcuWAHkWSgBBeeIA9N+JAOiUlwDi5oQAmTGXAIjtawBfXzYAu/0OAEiatABnpGwAcXJCAI1dMgCfFbgAvOUJAI0xJQD3dDkAMAUcAA0MAQBLCGgALO5YAEeqkAB05wIAvdYkAPd9pgBuSHIAnxbvAI6UpgC0kfYA0VNRAM8K8gAgmDMA9Ut+ALJjaADdPl8AQF0DAIWJfwBVUikAN2TAAG3YEAAySDIAW0x1AE5x1ABFVG4ACwnBACr1aQAUZtUAJwedAF0EUAC0O9sA6nbFAIf5FwBJa30AHSe6AJZpKQDGzKwArRRUAJDiagCI2YkALHJQAASkvgB3B5QA8zBwAAD8JwDqcagAZsJJAGTgPQCX3YMAoz+XAEOU/QANhowAMUHeAJI5nQDdcIwAF7fnAAjfOwAVNysAXICgAFqAkwAQEZIAD+jYAGyArwDb/0sAOJAPAFkYdgBipRUAYcu7AMeJuQAQQL0A0vIEAEl1JwDrtvYA2yK7AAoUqgCJJi8AZIN2AAk7MwAOlBoAUTqqAB2jwgCv7a4AXCYSAG3CTQAtepwAwFaXAAM/gwAJ8PYAK0CMAG0xmQA5tAcADCAVANjDWwD1ksQAxq1LAE7KpQCnN80A5qk2AKuSlADdQmgAGWPeAHaM7wBoi1IA/Ns3AK6hqwDfFTEAAK6hAAz72gBkTWYA7QW3ACllMABXVr8AR/86AGr5uQB1vvMAKJPfAKuAMABmjPYABMsVAPoiBgDZ5B0APbOkAFcbjwA2zQkATkLpABO+pAAzI7UA8KoaAE9lqADSwaUACz8PAFt4zQAj+XYAe4sEAIkXcgDGplMAb27iAO/rAACbSlgAxNq3AKpmugB2z88A0QIdALHxLQCMmcEAw613AIZI2gD3XaAAxoD0AKzwLwDd7JoAP1y8ANDebQCQxx8AKtu2AKMlOgAAr5oArVOTALZXBAApLbQAS4B+ANoHpwB2qg4Ae1mhABYSKgDcty0A+uX9AInb/gCJvv0A5HZsAAap/AA+gHAAhW4VAP2H/wAoPgcAYWczACoYhgBNveoAs+evAI9tbgCVZzkAMb9bAITXSAAw3xYAxy1DACVhNQDJcM4AMMu4AL9s/QCkAKIABWzkAFrdoAAhb0cAYhLSALlchABwYUkAa1bgAJlSAQBQVTcAHtW3ADPxxAATbl8AXTDkAIUuqQAdssMAoTI2AAi3pADqsdQAFvchAI9p5AAn/3cADAOAAI1ALQBPzaAAIKWZALOi0wAvXQoAtPlCABHaywB9vtAAm9vBAKsXvQDKooEACGpcAC5VFwAnAFUAfxTwAOEHhgAUC2QAlkGNAIe+3gDa/SoAayW2AHuJNAAF8/4Aub+eAGhqTwBKKqgAT8RaAC34vADXWpgA9MeVAA1NjQAgOqYApFdfABQ/sQCAOJUAzCABAHHdhgDJ3rYAv2D1AE1lEQABB2sAjLCsALLA0ABRVUgAHvsOAJVywwCjBjsAwEA1AAbcewDgRcwATin6ANbKyADo80EAfGTeAJtk2ADZvjEApJfDAHdY1ABp48UA8NoTALo6PABGGEYAVXVfANK99QBuksYArC5dAA5E7QAcPkIAYcSHACn96QDn1vMAInzKAG+RNQAI4MUA/9eNAG5q4gCw/cYAkwjBAHxddABrrbIAzW6dAD5yewDGEWoA98+pAClz3wC1yboAtwBRAOKyDQB0uiQA5X1gAHTYigANFSwAgRgMAH5mlAABKRYAn3p2AP39vgBWRe8A2X42AOzZEwCLurkAxJf8ADGoJwDxbsMAlMU2ANioVgC0qLUAz8wOABKJLQBvVzQALFaJAJnO4wDWILkAa16qAD4qnAARX8wA/QtKAOH0+wCOO20A4oYsAOnUhAD8tKkA7+7RAC41yQAvOWEAOCFEABvZyACB/AoA+0pqAC8c2ABTtIQATpmMAFQizAAqVdwAwMbWAAsZlgAacLgAaZVkACZaYAA/Uu4AfxEPAPS1EQD8y/UANLwtADS87gDoXcwA3V5gAGeOmwCSM+8AyRe4AGFYmwDhV7wAUYPGANg+EADdcUgALRzdAK8YoQAhLEYAWfPXANl6mACeVMAAT4b6AFYG/ADlea4AiSI2ADitIgBnk9wAVeiqAIImOADK55sAUQ2kAJkzsQCp1w4AaQVIAGWy8AB/iKcAiEyXAPnRNgAhkrMAe4JKAJjPIQBAn9wA3EdVAOF0OgBn60IA/p3fAF7UXwB7Z6QAuqx6AFX2ogAriCMAQbpVAFluCAAhKoYAOUeDAInj5gDlntQASftAAP9W6QAcD8oAxVmKAJT6KwDTwcUAD8XPANtargBHxYYAhUNiACGGOwAseZQAEGGHACpMewCALBoAQ78SAIgmkAB4PIkAqMTkAOXbewDEOsIAJvTqAPdnigANkr8AZaMrAD2TsQC9fAsApFHcACfdYwBp4d0AmpQZAKgplQBozigACe20AESfIABOmMoAcIJjAH58IwAPuTIAp/WOABRW5wAh8QgAtZ0qAG9+TQClGVEAtfmrAILf1gCW3WEAFjYCAMQ6nwCDoqEAcu1tADmNegCCuKkAazJcAEYnWwAANO0A0gB3APz0VQABWU0A4HGA"), f(r, 58467, "QPsh+T8AAAAALUR0PgAAAICYRvg8AAAAYFHMeDsAAACAgxvwOQAAAEAgJXo4AAAAgCKC4zYAAAAAHfNpNZDp"), f(r, 58544, "GQAKABkZGQAAAAAFAAAAAAAACQAAAAALAAAAAAAAAAAZABEKGRkZAwoHAAEACQsYAAAJBgsAAAsABhkAAAAZGRk="), f(r, 58625, "DgAAAAAAAAAAGQAKDRkZGQANAAACAAkOAAAACQAOAAAO"), f(r, 58683, "DA=="), f(r, 58695, "EwAAAAATAAAAAAkMAAAAAAAMAAAM"), f(r, 58741, "EA=="), f(r, 58753, "DwAAAAQPAAAAAAkQAAAAAAAQAAAQ"), f(r, 58799, "Eg=="), f(r, 58811, "EQAAAAARAAAAAAkSAAAAAAASAAASAAAaAAAAGhoa"), f(r, 58866, "GgAAABoaGgAAAAAAAAk="), f(r, 58915, "FA=="), f(r, 58927, "FwAAAAAXAAAAAAkUAAAAAAAUAAAU"), f(r, 58973, "Fg=="), f(r, 58985, "FQAAAAAVAAAAAAkWAAAAAAAWAAAWAAAwMTIzNDU2Nzg5QUJDREVGTjEwX19jeHhhYml2MTE2X19zaGltX3R5cGVfaW5mb0UAAAAAaOkAAJDmAABY6QAATjEwX19jeHhhYml2MTE3X19jbGFzc190eXBlX2luZm9FAAAAaOkAAMDmAAC05gAATjEwX19jeHhhYml2MTE3X19wYmFzZV90eXBlX2luZm9FAAAAaOkAAPDmAAC05gAATjEwX19jeHhhYml2MTE5X19wb2ludGVyX3R5cGVfaW5mb0UAaOkAACDnAAAU5wAATjEwX19jeHhhYml2MTIwX19mdW5jdGlvbl90eXBlX2luZm9FAAAAAGjpAABQ5wAAtOYAAE4xMF9fY3h4YWJpdjEyOV9fcG9pbnRlcl90b19tZW1iZXJfdHlwZV9pbmZvRQAAAGjpAACE5wAAFOcAAAAAAAAE6AAAFAAAABUAAAAWAAAAFwAAABgAAABOMTBfX2N4eGFiaXYxMjNfX2Z1bmRhbWVudGFsX3R5cGVfaW5mb0UAaOkAANznAAC05gAAdgAAAMjnAAAQ6AAARG4AAMjnAAAc6AAAYgAAAMjnAAAo6AAAYwAAAMjnAAA06AAAaAAAAMjnAABA6AAAYQAAAMjnAABM6AAAcwAAAMjnAABY6AAAdAAAAMjnAABk6AAAaQAAAMjnAABw6AAAagAAAMjnAAB86AAAbAAAAMjnAACI6AAAbQAAAMjnAACU6AAAeAAAAMjnAACg6AAAeQAAAMjnAACs6AAAZgAAAMjnAAC46AAAZAAAAMjnAADE6AAATjEwX19jeHhhYml2MTIwX19zaV9jbGFzc190eXBlX2luZm9FAAAAAGjpAADQ6AAA5OYAAAAAAABE5wAAFAAAABkAAAAWAAAAFwAAABoAAAAAAAAA5OYAABQAAAAbAAAAFgAAABcAAAAcAAAAHQAAAB4AAAAfAAAAU3Q5dHlwZV9pbmZvAAAAACjpAABI6QAAAAAAAPjoAAAUAAAAIAAAABYAAAAXAAAAHAAAACEAAAAiAAAAIw=="), f(r, 59784, "MOwBAAAAAAAF"), f(r, 59804, "EQ=="), f(r, 59828, "EgAAABMAAAAw7A=="), f(r, 59852, "Ag=="), f(r, 59868, "//////////8=");
					var JA, KA = (JA = [
						null,
						function(e, r, A, i, f, t, n) {
							e |= 0, r |= 0, i |= 0, f |= 0, t |= 0, n |= 0;
							var o = 0, s = 0, c = 0, u = 0, b = 0, l = 0;
							e: {
								r: {
									if ((0 | (A |= 0)) > 0) {
										if (u = 1 & A, s = A - 1 | 0) for (b = -2 & A; d[(o << 2) + r >> 2] = a[(h(i + o | 0, n) + f << 1) + e >> 1], d[((l = 1 | o) << 2) + r >> 2] = a[(h(i + l | 0, n) + f << 1) + e >> 1], o = o + 2 | 0, (0 | b) != (0 | (c = c + 2 | 0)););
										if (u && (d[(o << 2) + r >> 2] = a[(h(i + o | 0, n) + f << 1) + e >> 1]), (0 | t) < 0) break r;
										if ((0 | A) <= 0) break e;
										if (c = 1 & A, s) for (A &= -2, o = 0, f = 0; d[(u = (o << 2) + r | 0) >> 2] = d[u >> 2] + P(a[(h(i + o | 0, n) + t << 1) + e >> 1]), d[(s = ((u = 1 | o) << 2) + r | 0) >> 2] = d[s >> 2] + P(a[(h(i + u | 0, n) + t << 1) + e >> 1]), o = o + 2 | 0, (0 | A) != (0 | (f = f + 2 | 0)););
										else o = 0;
										if (!c) break e;
										d[(r = (o << 2) + r | 0) >> 2] = d[r >> 2] + P(a[(h(i + o | 0, n) + t << 1) + e >> 1]);
										return;
									}
									if ((0 | t) >= 0) break e;
								}
								if (!(-2 != (0 | t) | (0 | n) < 2)) for (t = -2 & A, u = 1 & A, f = 1;;) {
									if (!((0 | A) <= 0)) {
										if (o = 0, c = 0, 1 != (0 | A)) for (; d[(s = (o << 2) + r | 0) >> 2] = d[s >> 2] + P(a[(h(i + o | 0, n) + f << 1) + e >> 1]), d[(b = ((s = 1 | o) << 2) + r | 0) >> 2] = d[b >> 2] + P(a[(h(i + s | 0, n) + f << 1) + e >> 1]), o = o + 2 | 0, (0 | t) != (0 | (c = c + 2 | 0)););
										u && (d[(c = (o << 2) + r | 0) >> 2] = d[c >> 2] + P(a[(h(i + o | 0, n) + f << 1) + e >> 1]));
									}
									if ((0 | n) == (0 | (f = f + 1 | 0))) break;
								}
							}
						},
						Sr,
						function(e) {
							return 54540;
						},
						HA,
						function(e, r, A, i) {
							var f;
							return e |= 0, r |= 0, A |= 0, i |= 0, O = f = O - 16 | 0, l[f + 12 >> 2] = r, l[f + 8 >> 2] = A, l[f + 4 >> 2] = i, e = 0 | KA[0 | e](f + 12 | 0, f + 8 | 0, f + 4 | 0), O = f + 16 | 0, 0 | e;
						},
						function(e, r, A) {
							e |= 0, r |= 0, A |= 0;
							var i, f, t, n = 0, o = 0, s = 0, c = 0, u = 0, k = 0, g = 0, v = 0, d = 0, w = 0, P = 0;
							O = f = O - 16 | 0, t = LA(16), g = l[A >> 2], i = l[e >> 2], r = l[r >> 2], l[t >> 2] = r, w = t, P = LA((0 | h(r, 11520)) < 0 ? -1 : h(r, 23040)), l[w + 12 >> 2] = P, o = f + 12 | 0, O = c = O - 16 | 0;
							e: {
								r: {
									A: {
										i: {
											if ((0 | i) <= 15999) {
												if (8e3 == (0 | i) | 12e3 == (0 | i)) break i;
												break A;
											}
											if (!(16e3 == (0 | i) | 48e3 == (0 | i)) && 24e3 != (0 | i)) break A;
										}
										if (!(r - 3 >>> 0 < 4294967294 || (e = g - 2048 | 0) >>> 0 > 3 || 2 == (0 | e))) break r;
									}
									if (!o) break e;
									l[o >> 2] = -1;
									break e;
								}
								if (l[c + 12 >> 2] = 20216, l[c + 12 >> 2] = l[c + 12 >> 2] + 3 & -4, s = Ae(18388 + (l[c + 12 >> 2] + h(r, 4096 + ((l[4667] << 2) + (l[4668] << 4) | 0) | 0) | 0) | 0)) {
									O = n = O - 32 | 0, u = -1;
									r: {
										A: {
											if ((0 | i) <= 15999) {
												if (8e3 == (0 | i) | 12e3 == (0 | i)) break A;
												break r;
											}
											if (!(16e3 == (0 | i) | 48e3 == (0 | i)) && 24e3 != (0 | i)) break r;
										}
										r - 3 >>> 0 < 4294967294 || (e = g - 2048 | 0) >>> 0 > 3 | 2 == (0 | e) || (l[n + 28 >> 2] = 20216, l[n + 28 >> 2] = l[n + 28 >> 2] + 3 & -4, e = hr(s, 0, 18388 + (l[n + 28 >> 2] + h(r, 4096 + ((l[4667] << 2) + (l[4668] << 4) | 0) | 0) | 0) | 0), l[n + 28 >> 2] = 20216, A = l[n + 28 >> 2] + 3 & -4, l[n + 28 >> 2] = A, l[e + 14196 >> 2] = r, l[e + 112 >> 2] = r, l[e + 4 >> 2] = 18144, l[e + 180 >> 2] = 0, l[e + 144 >> 2] = i, A = A + 18144 | 0, l[e >> 2] = A, u = -3, Mr(e + 18144 | 0, 0, e + 8 | 0) || (l[e + 8 >> 2] = r, l[e + 12 >> 2] = r, l[e + 76 >> 2] = 0, l[e + 56 >> 2] = 0, l[e + 60 >> 2] = 0, l[e + 44 >> 2] = 9, l[e + 48 >> 2] = 0, l[e + 36 >> 2] = 25e3, l[e + 40 >> 2] = 0, l[e + 28 >> 2] = 16e3, l[e + 32 >> 2] = 20, l[e + 20 >> 2] = 16e3, l[e + 24 >> 2] = 8e3, l[e + 16 >> 2] = l[e + 144 >> 2], k = e + A | 0, v = l[e + 180 >> 2], A = -1, r >>> 0 > 2 || (A = -7, k && (A = hr(k, 0, h(r, 4096 + ((l[4667] << 2) + (l[4668] << 4) | 0) | 0) + 244 | 0), l[A + 28 >> 2] = 1, l[A + 32 >> 2] = 0, l[A + 8 >> 2] = r, l[A + 4 >> 2] = r, l[A >> 2] = 18664, d = l[4669], l[A + 72 >> 2] = v, l[A + 36 >> 2] = d, l[A + 48 >> 2] = 1, l[A + 52 >> 2] = 1, l[A + 40 >> 2] = -1, l[A + 44 >> 2] = 0, l[A + 60 >> 2] = 24, l[A + 24 >> 2] = 5, l[A + 12 >> 2] = 0, l[A + 16 >> 2] = 1, de(A, 4028, 0), w = A, P = gA(i), l[w + 28 >> 2] = P, A = 0)), A || (u = 0, l[n + 16 >> 2] = 0, de(k, 10016, n + 16 | 0), l[n >> 2] = l[e + 44 >> 2], de(k, 4010, n), l[e + 148 >> 2] = 1, l[e + 152 >> 2] = 1, l[e + 160 >> 2] = h(r, i) + 3e3, l[e + 128 >> 2] = -1e3, l[e + 132 >> 2] = 1105, l[e + 108 >> 2] = g, l[e + 136 >> 2] = -1e3, l[e + 140 >> 2] = -1, l[e + 120 >> 2] = -1e3, l[e + 124 >> 2] = -1e3, l[e + 164 >> 2] = -1e3, l[e + 168 >> 2] = 24, l[e + 156 >> 2] = 5e3, l[e + 14208 >> 2] = 1065353216, a[e + 14200 >> 1] = 16384, A = l[e + 144 >> 2], l[e + 172 >> 2] = (0 | A) / 100, l[e + 116 >> 2] = (0 | A) / 250, A = zA(60), l[e + 14256 >> 2] = 1, l[e + 14244 >> 2] = 1105, l[e + 14228 >> 2] = 1001, l[e + 14204 >> 2] = A << 8, l[8 + (A = e + 192 | 0) >> 2] = l[e + 144 >> 2], l[A >> 2] = 0, hr(A + 12 | 0, 0, 13992), l[e + 196 >> 2] = l[e + 108 >> 2])));
									}
									O = n + 32 | 0, o && (l[o >> 2] = u), u && (Ce(s), s = 0);
								} else {
									if (s = 0, !o) break e;
									l[o >> 2] = -7;
								}
							}
							if (O = c + 16 | 0, l[t + 4 >> 2] = s, (0 | (e = l[f + 12 >> 2])) >= 0) {
								c = f + 8 | 0, s = 0, O = u = O - 16 | 0;
								e: {
									r: {
										A: {
											i: {
												if ((0 | i) <= 15999) {
													if (8e3 == (0 | i) | 12e3 == (0 | i)) break i;
													break A;
												}
												if (!(16e3 == (0 | i) | 48e3 == (0 | i)) && 24e3 != (0 | i)) break A;
											}
											if (r - 3 >>> 0 > 4294967293) break r;
										}
										if (!c) break e;
										l[c >> 2] = -1;
										break e;
									}
									if (l[u + 12 >> 2] = 8552, l[u + 12 >> 2] = l[u + 12 >> 2] + 3 & -4, s = Ae(180 + (l[u + 12 >> 2] + (h(r, 8288 + (l[4667] << 2) | 0) + (l[4668] << 5) | 0) | 0) | 0)) {
										O = o = O - 16 | 0, A = -1;
										r: {
											A: {
												if ((0 | i) <= 15999) {
													if (8e3 == (0 | i) | 12e3 == (0 | i)) break A;
													break r;
												}
												if (!(16e3 == (0 | i) | 48e3 == (0 | i)) && 24e3 != (0 | i)) break r;
											}
											if (!(r - 3 >>> 0 < 4294967294 || (l[o + 12 >> 2] = 8552, l[o + 12 >> 2] = l[o + 12 >> 2] + 3 & -4, e = hr(s, 0, 180 + (l[o + 12 >> 2] + (h(r, 8288 + (l[4667] << 2) | 0) + (l[4668] << 5) | 0) | 0) | 0), A = -3, l[o + 8 >> 2] = 8552, n = l[o + 8 >> 2] + 3 & -4, l[o + 8 >> 2] = n, l[e + 48 >> 2] = r, l[e + 8 >> 2] = r, l[e + 4 >> 2] = 88, l[e + 24 >> 2] = i, l[e + 12 >> 2] = i, l[e + 16 >> 2] = r, n = n + 88 | 0, l[e >> 2] = n, TA(e + 88 | 0)))) {
												k = e + n | 0;
												A: if (r >>> 0 <= 2) {
													if (n = -7, !k) break A;
													n = hr(k, 0, 92 + (h(r, 8288 + (l[4667] << 2) | 0) + (l[4668] << 5) | 0) | 0), l[n >> 2] = 18664, g = l[4667], l[n + 16 >> 2] = 1, l[n + 20 >> 2] = 0, l[n + 12 >> 2] = r, l[n + 8 >> 2] = r, l[n + 4 >> 2] = g, g = l[4669], l[n + 36 >> 2] = 0, l[n + 32 >> 2] = 1 == (0 | r), l[n + 28 >> 2] = 1, l[n + 24 >> 2] = g, Ze(n, 4028, 0), r = gA(i), l[n + 16 >> 2] = r, n = r ? 0 : -1;
												} else n = -1;
												n || (A = 0, l[o >> 2] = 0, Ze(k, 10016, o), l[e + 64 >> 2] = ((65535 & i) >>> 0) / 400, l[e + 60 >> 2] = 0, l[e + 44 >> 2] = 0);
											}
										}
										O = o + 16 | 0, c && (l[c >> 2] = A), A && (Ce(s), s = 0);
									} else {
										if (s = 0, !c) break e;
										l[c >> 2] = -7;
									}
								}
								if (O = u + 16 | 0, l[t + 8 >> 2] = s, !((0 | (e = l[f + 8 >> 2])) < 0)) return O = f + 16 | 0, 0 | t;
							}
							r = Ae(84) + 80 | 0, l[r >> 2] = e, G(0 | r, 59508, 0), b();
						},
						function(e, r, A, i, f) {
							e |= 0, r |= 0, i |= 0, f |= 0;
							var t, n = 0, o = 0, s = 0, c = 0, u = 0, b = 0, k = 0, v = 0;
							e: if (!((0 | (A |= 0)) <= 0)) {
								if (1 != (0 | A)) {
									for (s = 1 & A, u = -2 & A; A = (n << 2) + r | 0, a[(n << 1) + r >> 1] = g[A + 2 >> 1] << 8 | g[A >> 1], A = ((o = 1 | n) << 2) + r | 0, a[(o << 1) + r >> 1] = g[A >> 1] | g[A + 2 >> 1] << 8, (0 | u) != (0 | (n = n + 2 | 0)););
									if (!s) break e;
								}
								A = (n << 2) + r | 0, a[(n << 1) + r >> 1] = g[A + 2 >> 1] << 8 | g[A >> 1];
							}
							t = o = O, s = -1, u = l[e + 4 >> 2];
							e: if (!((0 | (b = (0 | (A = l[u + 144 >> 2])) / 400 | 0)) > (0 | f))) {
								if (e = f, 5e3 != (0 | (n = l[u + 156 >> 2]))) {
									if ((e = n - 5001 | 0) >>> 0 > 8) break e;
									if ((0 | f) < (0 | (e = n >>> 0 <= 5005 ? b << e : (0 | h(A, n - 5003 | 0)) / 50 | 0))) break e;
								}
								r: {
									if (!((0 | A) == (0 | h(e, 400)) | (0 | A) == (0 | h(e, 200)) | (0 | A) == (0 | h(e, 100)))) {
										if ((0 | (n = h(e, 50))) != (0 | A) & (0 | A) != (0 | h(e, 25)) & (0 | n) != (0 | h(A, 3)) & (0 | n) != A << 2 & (0 | n) != (0 | h(A, 5)) & (0 | n) != (0 | h(A, 6))) break e;
										if ((0 | e) > 0) break r;
										break e;
									}
									if ((0 | e) <= 0) break e;
								}
								if (b = l[u + 112 >> 2], n = o - (15 + (h(b, e) << 2) & -16) | 0, O = n, !((0 | (o = h(e, b))) <= 0)) {
									if (s = 0, A = 0, o >>> 0 >= 4) for (v = -4 & o; d[n + (A << 2) >> 2] = P(a[(A << 1) + r >> 1]) * P(30517578125e-15), d[n + ((c = 1 | A) << 2) >> 2] = P(a[(c << 1) + r >> 1]) * P(30517578125e-15), d[n + ((c = 2 | A) << 2) >> 2] = P(a[(c << 1) + r >> 1]) * P(30517578125e-15), d[n + ((c = 3 | A) << 2) >> 2] = P(a[(c << 1) + r >> 1]) * P(30517578125e-15), A = A + 4 | 0, (0 | v) != (0 | (k = k + 4 | 0)););
									if (o &= 3) for (; d[n + (A << 2) >> 2] = P(a[(A << 1) + r >> 1]) * P(30517578125e-15), A = A + 1 | 0, (0 | o) != (0 | (s = s + 1 | 0)););
								}
								s = J(u, n, e, i, 3828, 16, r, f, -2, b, 1, 0);
							}
							return O = t, 0 | s;
						},
						function(e, r, A, i, f, t) {
							r |= 0, A |= 0, i |= 0, f |= 0, t |= 0;
							var n = 0;
							return n = l[(e |= 0) >> 2], r = ((e = l[e + 4 >> 2]) >> 1) + r | 0, 1 & e && (n = l[n + l[r >> 2] >> 2]), 0 | KA[0 | n](r, A, i, f, t);
						},
						function(e, r, A, i) {
							e |= 0, r |= 0, A |= 0, i |= 0;
							var f, t, n = P(0), o = 0, s = 0, c = 0, u = 0, g = 0, w = 0, B = 0, C = 0, m = P(0), Q = P(0), D = P(0), y = 0, I = 0, E = 0, z = 0, Z = 0, G = 0, N = 0, W = P(0);
							w = l[e + 8 >> 2], f = l[e + 12 >> 2], o = 5760, t = O;
							e: {
								r: {
									A: {
										if (!(!r | (0 | A) <= 0)) {
											s = l[w + 12 >> 2], o = 1;
											i: {
												switch (3 & k[0 | r]) {
													default:
														o = 2;
														break i;
													case 0: break i;
													case 3:
												}
												if (c = -4, A >>> 0 < 2) break A;
												o = 63 & k[r + 1 | 0];
											}
											if (c = -4, (0 | (o = h(pA(r, s), o))) <= 0 | (0 | h(o, 25)) > (0 | h(s, 3))) break A;
											o = (0 | o) >= 5760 ? 5760 : o;
										}
										if ((c = l[w + 8 >> 2]) - 1 >>> 0 >= 2) break r;
										z = t - (15 + (h(o, c) << 2) & -16) | 0, c = r, s = A, r = z, O = y = (O = z) - 112 | 0;
										i: {
											f: {
												t: {
													n: {
														a: {
															o: {
																s: {
																	c: {
																		if ((g = l[w + 8 >> 2]) - 1 >>> 0 < 2) {
																			u: {
																				if ((0 | (C = l[w + 12 >> 2])) <= 15999) {
																					if (8e3 == (0 | C) | 12e3 == (0 | C)) break u;
																					break f;
																				}
																				if (!(16e3 == (0 | C) | 24e3 == (0 | C)) && 48e3 != (0 | C)) break f;
																			}
																			if ((0 | C) != l[w + 24 >> 2]) break c;
																			u: {
																				if ((0 | (A = l[w + 28 >> 2])) <= 11999) {
																					if (!A | 8e3 == (0 | A)) break u;
																					break t;
																				}
																				if (12e3 != (0 | A) && 16e3 != (0 | A)) break t;
																			}
																			if ((0 | g) != l[w + 16 >> 2]) break s;
																			if (v[w + 20 >> 2] >= 3) break o;
																			if ((A = l[w + 32 >> 2]) >>> 0 > 20 | !(1 << A & 1049601)) break a;
																			break n;
																		}
																		mr(7963, 3680, 84), b();
																	}
																	mr(1795, 3680, 86), b();
																}
																mr(1733, 3680, 88), b();
															}
															mr(8111, 3680, 89), b();
														}
														40 == (0 | A) | 60 == (0 | A) || (mr(9280, 3680, 90), b());
													}
													n: {
														a: {
															o: {
																s: {
																	c: {
																		u: {
																			if ((0 | (A = l[w + 44 >> 2])) >= 0) {
																				if (A) break u;
																				if (A = -1, l[w + 48 >> 2] - 1 >>> 0 >= 2) break c;
																				if (!c | !s && (0 | o) % (((65535 & C) >>> 0) / 400 | 0) | 0) break n;
																				if (!s || !c) {
																					for (;;) {
																						if ((0 | (A = ee(w, 0, 0, r + (h(l[w + 8 >> 2], u) << 2) | 0, o - u | 0))) < 0) break n;
																						if (!((0 | (u = A + u | 0)) < (0 | o))) break;
																					}
																					if ((0 | o) != (0 | u)) break s;
																					break a;
																				}
																				if ((0 | s) < 0) break n;
																				if (B = 96 & (A = k[0 | c]), (0 | (I = A << 24 >> 24)) < 0 ? g = (A = A >>> 5 & 3) ? A + 1102 | 0 : 1101 : (g = 16 & A ? 1105 : 1104, 96 != (0 | B) && (g = 1101 + (A >>> 5 & 3) | 0)), C = pA(c, C), Z = k[0 | c], (0 | (s = Ne(c, s, y + 107 | 0, 0, y, y + 108 | 0))) < 0) {
																					A = s;
																					break n;
																				}
																				if (u = c + l[y + 108 >> 2] | 0, A = -2, (0 | h(s, C)) > (0 | o)) break n;
																				if (l[w + 64 >> 2] = C, l[w + 52 >> 2] = g, l[w + 56 >> 2] = (0 | I) < 0 ? 1002 : 96 == (0 | B) ? 1001 : 1e3, l[w + 48 >> 2] = 4 & Z ? 2 : 1, g = 0, s) for (A = 0;;) {
																					if ((0 | (c = ee(w, u, a[(B = (g << 1) + y | 0) >> 1], r + (h(l[w + 8 >> 2], A) << 2) | 0, o - A | 0))) < 0) {
																						A = c;
																						break n;
																					}
																					if ((0 | c) != (0 | C)) break o;
																					if (A = A + C | 0, u = a[B >> 1] + u | 0, (0 | s) == (0 | (g = g + 1 | 0))) break;
																				}
																				else A = 0;
																				if (l[w + 72 >> 2] = A, C = r, o = 0, r = 0, I = 0, !(!(G = w + 76 | 0) | !C | (0 | A) <= 0 | (0 | (g = l[w + 8 >> 2])) <= 0)) {
																					if (!((0 | (c = h(A, g))) <= 0)) {
																						if (1 != (0 | c)) for (s = -2 & c; n = (n = d[(B = (u = r << 2) + C | 0) >> 2]) > P(2) ? P(2) : n, d[B >> 2] = n < P(-2) ? P(-2) : n, n = (n = d[(u = C + (4 | u) | 0) >> 2]) > P(2) ? P(2) : n, d[u >> 2] = n < P(-2) ? P(-2) : n, r = r + 2 | 0, (0 | s) != (0 | (o = o + 2 | 0)););
																						1 & c && (n = (n = d[(r = C + (r << 2) | 0) >> 2]) > P(2) ? P(2) : n, d[r >> 2] = n < P(-2) ? P(-2) : n);
																					}
																					for (;;) {
																						for (B = (r = I << 2) + C | 0, m = d[(N = r + G | 0) >> 2], o = 0; r = B + (h(o, g) << 2) | 0, n = d[r >> 2], !((D = P(m * n)) >= P(0) || (d[r >> 2] = P(D * n) + n, (0 | (o = o + 1 | 0)) == (0 | A))););
																						for (W = d[B >> 2], r = 0;;) {
																							b: {
																								s = r, c = r;
																								l: if (!((0 | r) >= (0 | A))) {
																									for (;;) {
																										if ((n = d[B + (h(c, g) << 2) >> 2]) > P(1) | n < P(-1)) break l;
																										if ((0 | (c = c + 1 | 0)) == (0 | A)) break;
																									}
																									m = P(0);
																									break b;
																								}
																								if ((0 | A) != (0 | c)) {
																									for (u = c >> 31 & c, m = d[B + (h(c, g) << 2) >> 2], n = P(p(m)), r = c;;) {
																										if ((0 | (o = r)) <= 0) o = u;
																										else if (P(m * d[B + (h(g, r = o - 1 | 0) << 2) >> 2]) >= P(0)) continue;
																										break;
																									}
																									l: if (!((0 | A) <= (0 | (r = c)))) {
																										for (;;) {
																											if (D = d[B + (h(r, g) << 2) >> 2], !(P(m * D) >= P(0))) break l;
																											if (c = (u = (D = P(p(D))) > n) ? r : c, n = u ? D : n, (0 | A) == (0 | (r = r + 1 | 0))) break;
																										}
																										r = A;
																									}
																									if (Z = 0, Z = o ? Z : P(m * d[B >> 2]) >= P(0), n = P(P(n + P(-1)) / P(n * n)), n = P(P(n * P(2.399999914359796e-7)) + n), m = m > P(0) ? P(-n) : n, !((0 | r) <= (0 | o)) && (u = o + 1 | 0, r - o & 1 && (o = B + (h(o, g) << 2) | 0, n = d[o >> 2], d[o >> 2] = P(P(m * n) * n) + n, o = u), (0 | r) != (0 | u))) for (; u = B + (h(o, g) << 2) | 0, n = d[u >> 2], d[u >> 2] = P(P(m * n) * n) + n, u = B + (h(o + 1 | 0, g) << 2) | 0, n = d[u >> 2], d[u >> 2] = P(P(m * n) * n) + n, (0 | (o = o + 2 | 0)) != (0 | r););
																									if (!(!((0 | c) > 1 & Z) | (0 | c) <= (0 | s)) && (n = P(W - d[B >> 2]), D = P(n / P(0 | c)), o = s + 1 | 0, c - s & 1 && (n = P(n - D), s = B + (h(s, g) << 2) | 0, Q = (Q = P(n + d[s >> 2])) > P(1) ? P(1) : Q, d[s >> 2] = Q < P(-1) ? P(-1) : Q, s = o), (0 | o) != (0 | c))) for (; Q = P(n - D), o = B + (h(s, g) << 2) | 0, n = (n = P(Q + d[o >> 2])) > P(1) ? P(1) : n, d[o >> 2] = n < P(-1) ? P(-1) : n, n = P(Q - D), o = B + (h(s + 1 | 0, g) << 2) | 0, Q = (Q = P(n + d[o >> 2])) > P(1) ? P(1) : Q, d[o >> 2] = Q < P(-1) ? P(-1) : Q, (0 | (s = s + 2 | 0)) != (0 | c););
																									if ((0 | r) != (0 | A)) continue;
																								} else m = P(0);
																							}
																							break;
																						}
																						if (d[N >> 2] = m, (0 | (I = I + 1 | 0)) == (0 | g)) break;
																					}
																				}
																				break n;
																			}
																			mr(10410, 3680, 92), b();
																		}
																		mr(4872, 3680, 93), b();
																	}
																	mr(7892, 3680, 95), b();
																}
																mr(2924, 3680, 661), b();
															}
															mr(2831, 3680, 733), b();
														}
														l[w + 72 >> 2] = o, A = o;
													}
													O = y + 112 | 0;
													break i;
												}
												mr(9772, 3680, 87), b();
											}
											mr(9663, 3680, 85), b();
										}
										if (c = A, !((0 | A) <= 0 || (0 | (r = h(l[w + 8 >> 2], c))) <= 0)) {
											if (o = 0, 1 != (0 | r)) for (w = -2 & r, A = 0; u = (o << 1) + f | 0, n = NA((n = (n = P(d[(o << 2) + z >> 2] * P(32768))) > P(-32768) ? n : P(-32768)) < P(32767) ? n : P(32767)), s = P(p(n)) < P(2147483648) ? ~~n : -2147483648, a[u >> 1] = s, u = ((s = 1 | o) << 1) + f | 0, n = NA((n = (n = P(d[(s << 2) + z >> 2] * P(32768))) > P(-32768) ? n : P(-32768)) < P(32767) ? n : P(32767)), s = P(p(n)) < P(2147483648) ? ~~n : -2147483648, a[u >> 1] = s, o = o + 2 | 0, (0 | w) != (0 | (A = A + 2 | 0)););
											1 & r && (A = (o << 1) + f | 0, n = NA((n = (n = P(d[(o << 2) + z >> 2] * P(32768))) > P(-32768) ? n : P(-32768)) < P(32767) ? n : P(32767)), r = P(p(n)) < P(2147483648) ? ~~n : -2147483648, a[A >> 1] = r);
										}
									}
									O = t;
									break e;
								}
								mr(7963, 3680, 819), b();
							}
							e: if (!((0 | (r = h(c, l[e >> 2]))) <= 0)) {
								if (e = l[e + 12 >> 2], 1 != (0 | r)) {
									for (A = 1 & r, r &= -2; s = e + (E << 1) | 0, a[(o = (E << 2) + i | 0) >> 1] = k[0 | s], a[o + 2 >> 1] = k[s + 1 | 0], s = ((o = 1 | E) << 2) + i | 0, o = e + (o << 1) | 0, a[s >> 1] = k[0 | o], a[s + 2 >> 1] = k[o + 1 | 0], (0 | r) != (0 | (E = E + 2 | 0)););
									if (!A) break e;
								}
								e = e + (E << 1) | 0, a[(r = (E << 2) + i | 0) >> 1] = k[0 | e], a[r + 2 >> 1] = k[e + 1 | 0];
							}
							return 0 | c;
						},
						function(e, r, A, i, f) {
							r |= 0, A |= 0, i |= 0, f |= 0;
							var t = 0;
							return t = l[(e |= 0) >> 2], r = ((e = l[e + 4 >> 2]) >> 1) + r | 0, 1 & e && (t = l[t + l[r >> 2] >> 2]), 0 | KA[0 | t](r, A, i, f);
						},
						function(e, r, A) {
							r |= 0, A |= 0;
							var i, f, t, n = 0, o = 0, s = 0;
							O = t = O - 16 | 0, f = l[4 + (e |= 0) >> 2], l[t >> 2] = A, O = i = O - 208 | 0, l[i + 204 >> 2] = t, e = f + l[f >> 2] | 0, A = -5;
							e: {
								r: {
									A: {
										i: {
											f: {
												t: {
													n: {
														a: {
															o: {
																s: {
																	c: {
																		u: {
																			b: {
																				l: {
																					k: {
																						g: {
																							v: {
																								d: {
																									w: {
																										h: {
																											P: {
																												p: {
																													B: {
																														C: {
																															m: switch (r - 4e3 | 0) {
																																default:
																																	switch (r - 10015 | 0) {
																																		case 1:
																																		case 2:
																																		case 3:
																																		case 4:
																																		case 5:
																																		case 6:
																																		case 7:
																																		case 8:
																																		case 10: break e;
																																		case 0: break r;
																																		case 11: break i;
																																		case 9: break f;
																																	}
																																	switch (r - 11002 | 0) {
																																		case 17: break B;
																																		case 16: break C;
																																		case 0: break t;
																																		default: break e;
																																	}
																																case 0:
																																	if (e = l[i + 204 >> 2], l[i + 204 >> 2] = e + 4, A = -1, (r = (e = l[e >> 2]) - 2048 | 0) >>> 0 > 3 | 2 == (0 | r) | !l[f + 14256 >> 2] & (0 | e) != l[f + 108 >> 2]) break e;
																																	l[f + 108 >> 2] = e, l[f + 196 >> 2] = e, A = 0;
																																	break e;
																																case 1:
																																	if (e = l[i + 204 >> 2], l[i + 204 >> 2] = e + 4, !(e = l[e >> 2])) {
																																		A = -1;
																																		break e;
																																	}
																																	l[e >> 2] = l[f + 108 >> 2], A = 0;
																																	break e;
																																case 2:
																																	if (e = l[i + 204 >> 2], l[i + 204 >> 2] = e + 4, -1e3 != (0 | (e = l[e >> 2]))) {
																																		if (A = -1, r = e, -1 != (0 | e)) {
																																			if ((0 | e) <= 0) break e;
																																			r = 500, e >>> 0 < 501 || (r = (0 | e) < (0 | (r = h(l[f + 112 >> 2], 3e5))) ? e : r);
																																		}
																																	} else r = e;
																																	l[f + 164 >> 2] = r, A = 0;
																																	break e;
																																case 3:
																																	if (e = l[i + 204 >> 2], l[i + 204 >> 2] = e + 4, !(e = l[e >> 2])) {
																																		A = -1;
																																		break e;
																																	}
																																	(r = l[f + 14240 >> 2]) || (r = l[f + 144 >> 2] / 400 | 0);
																																	Q: if (-1 == (0 | (A = l[f + 164 >> 2]))) A = (0 | h(l[f + 144 >> 2], 10208)) / (0 | r) | 0;
																																	else {
																																		if (-1e3 != (0 | A)) break Q;
																																		A = l[f + 144 >> 2], A = h(A, l[f + 112 >> 2]) + ((0 | h(A, 60)) / (0 | r) | 0) | 0;
																																	}
																																	l[e >> 2] = A, A = 0;
																																	break e;
																																case 22:
																																	e = l[i + 204 >> 2], l[i + 204 >> 2] = e + 4;
																																	Q: {
																																		if ((0 | (e = l[e >> 2])) > 0) {
																																			if (A = -1, (0 | e) <= l[f + 112 >> 2]) break Q;
																																			break e;
																																		}
																																		if (A = -1, -1e3 != (0 | e)) break e;
																																	}
																																	l[f + 120 >> 2] = e, A = 0;
																																	break e;
																																case 23:
																																	if (e = l[i + 204 >> 2], l[i + 204 >> 2] = e + 4, !(e = l[e >> 2])) {
																																		A = -1;
																																		break e;
																																	}
																																	l[e >> 2] = l[f + 120 >> 2], A = 0;
																																	break e;
																																case 4:
																																	if (e = l[i + 204 >> 2], l[i + 204 >> 2] = e + 4, A = -1, (e = l[e >> 2]) - 1106 >>> 0 < 4294967291) break e;
																																	switch (l[f + 132 >> 2] = e, e - 1101 | 0) {
																																		case 0:
																																			l[f + 20 >> 2] = 8e3, A = 0;
																																			break e;
																																		case 1:
																																			l[f + 20 >> 2] = 12e3, A = 0;
																																			break e;
																																	}
																																	l[f + 20 >> 2] = 16e3, A = 0;
																																	break e;
																																case 5:
																																	if (e = l[i + 204 >> 2], l[i + 204 >> 2] = e + 4, !(e = l[e >> 2])) {
																																		A = -1;
																																		break e;
																																	}
																																	l[e >> 2] = l[f + 132 >> 2], A = 0;
																																	break e;
																																case 8:
																																	if (e = l[i + 204 >> 2], l[i + 204 >> 2] = e + 4, (r = (e = l[e >> 2]) - 1101 | 0) >>> 0 >= 5 && (A = -1, -1e3 != (0 | e))) break e;
																																	switch (l[f + 128 >> 2] = e, 0 | r) {
																																		case 0:
																																			l[f + 20 >> 2] = 8e3, A = 0;
																																			break e;
																																		case 1:
																																			l[f + 20 >> 2] = 12e3, A = 0;
																																			break e;
																																	}
																																	l[f + 20 >> 2] = 16e3, A = 0;
																																	break e;
																																case 9:
																																	if (e = l[i + 204 >> 2], l[i + 204 >> 2] = e + 4, !(e = l[e >> 2])) {
																																		A = -1;
																																		break e;
																																	}
																																	l[e >> 2] = l[f + 14244 >> 2], A = 0;
																																	break e;
																																case 16:
																																	if (e = l[i + 204 >> 2], l[i + 204 >> 2] = e + 4, A = -1, (e = l[e >> 2]) >>> 0 > 1) break e;
																																	l[f + 184 >> 2] = e, A = 0;
																																	break e;
																																case 17:
																																	if (e = l[i + 204 >> 2], l[i + 204 >> 2] = e + 4, !(e = l[e >> 2])) {
																																		A = -1;
																																		break e;
																																	}
																																	l[e >> 2] = l[f + 184 >> 2], A = 0;
																																	break e;
																																case 10:
																																	if (r = l[i + 204 >> 2], l[i + 204 >> 2] = r + 4, A = -1, (r = l[r >> 2]) >>> 0 > 10) break e;
																																	l[f + 44 >> 2] = r, l[i >> 2] = r, de(e, 4010, i), A = 0;
																																	break e;
																																case 11:
																																	if (e = l[i + 204 >> 2], l[i + 204 >> 2] = e + 4, !(e = l[e >> 2])) {
																																		A = -1;
																																		break e;
																																	}
																																	l[e >> 2] = l[f + 44 >> 2], A = 0;
																																	break e;
																																case 12:
																																	if (e = l[i + 204 >> 2], l[i + 204 >> 2] = e + 4, A = -1, (e = l[e >> 2]) >>> 0 > 2) break e;
																																	l[f + 188 >> 2] = e, A = 0, l[f + 48 >> 2] = !!(0 | e);
																																	break e;
																																case 13:
																																	if (e = l[i + 204 >> 2], l[i + 204 >> 2] = e + 4, !(e = l[e >> 2])) {
																																		A = -1;
																																		break e;
																																	}
																																	l[e >> 2] = l[f + 188 >> 2], A = 0;
																																	break e;
																																case 14:
																																	if (r = l[i + 204 >> 2], l[i + 204 >> 2] = r + 4, A = -1, (r = l[r >> 2]) >>> 0 > 100) break e;
																																	l[f + 40 >> 2] = r, l[i + 16 >> 2] = r, de(e, 4014, i + 16 | 0), A = 0;
																																	break e;
																																case 15:
																																	if (e = l[i + 204 >> 2], l[i + 204 >> 2] = e + 4, !(e = l[e >> 2])) {
																																		A = -1;
																																		break e;
																																	}
																																	l[e >> 2] = l[f + 40 >> 2], A = 0;
																																	break e;
																																case 6:
																																	if (e = l[i + 204 >> 2], l[i + 204 >> 2] = e + 4, A = -1, (e = l[e >> 2]) >>> 0 > 1) break e;
																																	l[f + 148 >> 2] = e, l[f + 60 >> 2] = 1 - e, A = 0;
																																	break e;
																																case 18:
																																case 19:
																																case 26:
																																case 30:
																																case 32:
																																case 33:
																																case 34:
																																case 35:
																																case 38:
																																case 39:
																																case 44:
																																case 45:
																																case 48: break e;
																																case 43: break s;
																																case 42: break c;
																																case 41: break u;
																																case 40: break b;
																																case 37: break l;
																																case 36: break k;
																																case 31: break g;
																																case 29: break v;
																																case 27: break d;
																																case 25: break w;
																																case 24: break h;
																																case 21: break P;
																																case 20: break p;
																																case 7: break m;
																																case 49: break A;
																																case 28: break n;
																																case 47: break a;
																																case 46: break o;
																															}
																															if (e = l[i + 204 >> 2], l[i + 204 >> 2] = e + 4, !(e = l[e >> 2])) {
																																A = -1;
																																break e;
																															}
																															l[e >> 2] = l[f + 148 >> 2], A = 0;
																															break e;
																														}
																														if (e = l[i + 204 >> 2], l[i + 204 >> 2] = e + 4, A = -1, (e = l[e >> 2]) - 101 >>> 0 < 4294967194) break e;
																														l[f + 140 >> 2] = e, A = 0;
																														break e;
																													}
																													if (e = l[i + 204 >> 2], l[i + 204 >> 2] = e + 4, !(e = l[e >> 2])) {
																														A = -1;
																														break e;
																													}
																													l[e >> 2] = l[f + 140 >> 2], A = 0;
																													break e;
																												}
																												if (e = l[i + 204 >> 2], l[i + 204 >> 2] = e + 4, A = -1, (e = l[e >> 2]) >>> 0 > 1) break e;
																												l[f + 152 >> 2] = e, A = 0;
																												break e;
																											}
																											if (e = l[i + 204 >> 2], l[i + 204 >> 2] = e + 4, !(e = l[e >> 2])) {
																												A = -1;
																												break e;
																											}
																											l[e >> 2] = l[f + 152 >> 2], A = 0;
																											break e;
																										}
																										if (e = l[i + 204 >> 2], l[i + 204 >> 2] = e + 4, (e = l[e >> 2]) - 3001 >>> 0 >= 2 && (A = -1, -1e3 != (0 | e))) break e;
																										l[f + 124 >> 2] = e, A = 0;
																										break e;
																									}
																									if (e = l[i + 204 >> 2], l[i + 204 >> 2] = e + 4, !(e = l[e >> 2])) {
																										A = -1;
																										break e;
																									}
																									l[e >> 2] = l[f + 124 >> 2], A = 0;
																									break e;
																								}
																								if (e = l[i + 204 >> 2], l[i + 204 >> 2] = e + 4, !(e = l[e >> 2])) {
																									A = -1;
																									break e;
																								}
																								if (r = l[f + 144 >> 2] / 400 | 0, l[e >> 2] = r, A = 0, 2051 == l[f + 108 >> 2]) break e;
																								l[e >> 2] = r + l[f + 116 >> 2];
																								break e;
																							}
																							if (e = l[i + 204 >> 2], l[i + 204 >> 2] = e + 4, !(e = l[e >> 2])) {
																								A = -1;
																								break e;
																							}
																							l[e >> 2] = l[f + 144 >> 2], A = 0;
																							break e;
																						}
																						if (e = l[i + 204 >> 2], l[i + 204 >> 2] = e + 4, !(e = l[e >> 2])) {
																							A = -1;
																							break e;
																						}
																						l[e >> 2] = l[f + 18140 >> 2], A = 0;
																						break e;
																					}
																					if (e = l[i + 204 >> 2], l[i + 204 >> 2] = e + 4, A = -1, (e = l[e >> 2]) - 25 >>> 0 < 4294967279) break e;
																					l[f + 168 >> 2] = e, A = 0;
																					break e;
																				}
																				if (e = l[i + 204 >> 2], l[i + 204 >> 2] = e + 4, !(e = l[e >> 2])) {
																					A = -1;
																					break e;
																				}
																				l[e >> 2] = l[f + 168 >> 2], A = 0;
																				break e;
																			}
																			if (e = l[i + 204 >> 2], l[i + 204 >> 2] = e + 4, A = -1, (e = l[e >> 2]) - 5010 >>> 0 < 4294967286) break e;
																			l[f + 156 >> 2] = e, A = 0;
																			break e;
																		}
																		if (e = l[i + 204 >> 2], l[i + 204 >> 2] = e + 4, !(e = l[e >> 2])) {
																			A = -1;
																			break e;
																		}
																		l[e >> 2] = l[f + 156 >> 2], A = 0;
																		break e;
																	}
																	if (e = l[i + 204 >> 2], l[i + 204 >> 2] = e + 4, A = -1, (e = l[e >> 2]) >>> 0 > 1) break e;
																	l[f + 76 >> 2] = e, A = 0;
																	break e;
																}
																if (e = l[i + 204 >> 2], l[i + 204 >> 2] = e + 4, !(e = l[e >> 2])) {
																	A = -1;
																	break e;
																}
																l[e >> 2] = l[f + 76 >> 2], A = 0;
																break e;
															}
															if (r = l[i + 204 >> 2], l[i + 204 >> 2] = r + 4, A = -1, (r = l[r >> 2]) >>> 0 > 1) break e;
															l[i + 32 >> 2] = r, de(e, 4046, i + 32 | 0), A = 0;
															break e;
														}
														if (r = l[i + 204 >> 2], l[i + 204 >> 2] = r + 4, !(r = l[r >> 2])) {
															A = -1;
															break e;
														}
														l[i + 48 >> 2] = r, de(e, 4047, i + 48 | 0), A = 0;
														break e;
													}
													r = l[f + 4 >> 2], YA(f + 192 | 0), A = 0, hr(f + 14196 | 0, 0, 3948), de(e, 4028, 0), Mr(r + f | 0, l[f + 180 >> 2], i + 104 | 0), l[f + 14256 >> 2] = 1, l[f + 14208 >> 2] = 1065353216, a[f + 14200 >> 1] = 16384, l[f + 14244 >> 2] = 1105, l[f + 14228 >> 2] = 1001, l[f + 14196 >> 2] = l[f + 112 >> 2], o = f, s = zA(60) << 8, l[o + 14204 >> 2] = s;
													break e;
												}
												if (e = l[i + 204 >> 2], l[i + 204 >> 2] = e + 4, (e = l[e >> 2]) - 1e3 >>> 0 >= 3 && (A = -1, -1e3 != (0 | e))) break e;
												l[f + 136 >> 2] = e, A = 0;
												break e;
											}
											r = l[i + 204 >> 2], l[i + 204 >> 2] = r + 4, r = l[r >> 2], l[f + 176 >> 2] = r, l[i + 64 >> 2] = r, A = de(e, 10024, i - -64 | 0);
											break e;
										}
										r = l[i + 204 >> 2], l[i + 204 >> 2] = r + 4, r = l[r >> 2], l[f + 14260 >> 2] = r, l[i + 80 >> 2] = r, A = de(e, 10026, i + 80 | 0);
										break e;
									}
									if (e = l[i + 204 >> 2], l[i + 204 >> 2] = e + 4, !(e = l[e >> 2])) {
										A = -1;
										break e;
									}
									if (!(!l[f + 56 >> 2] | 1e3 != (-2 & l[f + 14232 >> 2]))) {
										if (r = f + l[f + 4 >> 2] | 0, n = l[r + 6084 >> 2], l[e >> 2] = (0 | n) > 9, A = 0, l[r + 20212 >> 2] | 2 != l[f + 12 >> 2] | (0 | n) < 10) break e;
										l[e >> 2] = l[r + 16148 >> 2] > 9;
										break e;
									}
									if (l[f + 184 >> 2]) {
										l[e >> 2] = l[f + 18128 >> 2] > 399, A = 0;
										break e;
									}
									A = 0, l[e >> 2] = 0;
									break e;
								}
								r = l[i + 204 >> 2], l[i + 204 >> 2] = r + 4, (r = l[r >> 2]) ? (l[i + 96 >> 2] = r, A = de(e, 10015, i + 96 | 0)) : A = -1;
							}
							return O = i + 208 | 0, O = t + 16 | 0, 0 | A;
						},
						function(e, r, A, i) {
							r |= 0, A |= 0, i |= 0;
							var f = 0;
							return f = l[(e |= 0) >> 2], r = ((e = l[e + 4 >> 2]) >> 1) + r | 0, 1 & e && (f = l[f + l[r >> 2] >> 2]), 0 | KA[0 | f](r, A, i);
						},
						function(e, r, A) {
							var i, f, t, n;
							r |= 0, A |= 0, O = f = O - 16 | 0, i = l[8 + (e |= 0) >> 2], l[f >> 2] = A, O = e = O - 48 | 0, n = l[i + 4 >> 2], A = l[i >> 2], l[e + 44 >> 2] = f, t = A + i | 0, A = -5;
							e: {
								r: switch (r - 4009 | 0) {
									case 0:
										if (r = l[e + 44 >> 2], l[e + 44 >> 2] = r + 4, !(r = l[r >> 2])) {
											A = -1;
											break e;
										}
										l[r >> 2] = l[i + 52 >> 2], A = 0;
										break e;
									case 22:
										if (r = l[e + 44 >> 2], l[e + 44 >> 2] = r + 4, !(r = l[r >> 2])) {
											A = -1;
											break e;
										}
										l[r >> 2] = l[i + 84 >> 2], A = 0;
										break e;
									case 19:
										l[i + 48 >> 2] = 0, l[i + 52 >> 2] = 0, l[i + 80 >> 2] = 0, l[i + 84 >> 2] = 0, l[i + 72 >> 2] = 0, l[i + 76 >> 2] = 0, l[(r = i - -64 | 0) >> 2] = 0, l[r + 4 >> 2] = 0, l[i + 56 >> 2] = 0, l[i + 60 >> 2] = 0, A = 0, Ze(t, 4028, 0), TA(i + n | 0), l[i + 48 >> 2] = l[i + 8 >> 2], l[r >> 2] = l[i + 12 >> 2] / 400;
										break e;
									case 20:
										if (r = l[e + 44 >> 2], l[e + 44 >> 2] = r + 4, !(r = l[r >> 2])) {
											A = -1;
											break e;
										}
										l[r >> 2] = l[i + 12 >> 2], A = 0;
										break e;
									case 24:
										if (r = l[e + 44 >> 2], l[e + 44 >> 2] = r + 4, !(r = l[r >> 2])) {
											A = -1;
											break e;
										}
										if (1002 == l[i + 60 >> 2]) {
											l[e >> 2] = r, A = Ze(t, 4033, e);
											break e;
										}
										l[r >> 2] = l[i + 36 >> 2], A = 0;
										break e;
									case 36:
										if (r = l[e + 44 >> 2], l[e + 44 >> 2] = r + 4, !(r = l[r >> 2])) {
											A = -1;
											break e;
										}
										l[r >> 2] = l[i + 40 >> 2], A = 0;
										break e;
									case 25:
										if (r = l[e + 44 >> 2], l[e + 44 >> 2] = r + 4, A = -1, (r = l[r >> 2]) - 32768 >>> 0 < 4294901760) break e;
										l[i + 40 >> 2] = r, A = 0;
										break e;
									case 30:
										if (r = l[e + 44 >> 2], l[e + 44 >> 2] = r + 4, !(r = l[r >> 2])) {
											A = -1;
											break e;
										}
										l[r >> 2] = l[i + 72 >> 2], A = 0;
										break e;
									case 37:
										if (r = l[e + 44 >> 2], l[e + 44 >> 2] = r + 4, A = -1, (r = l[r >> 2]) >>> 0 > 1) break e;
										l[e + 16 >> 2] = r, A = Ze(t, 4046, e + 16 | 0);
										break e;
									case 38: break r;
									default: break e;
								}
								r = l[e + 44 >> 2], l[e + 44 >> 2] = r + 4, (r = l[r >> 2]) ? (l[e + 32 >> 2] = r, A = Ze(t, 4047, e + 32 | 0)) : A = -1;
							}
							return O = e + 48 | 0, O = f + 16 | 0, 0 | A;
						},
						function(e, r) {
							r |= 0, KA[0 | (e |= 0)](r);
						},
						HA,
						br,
						function(e) {
							return 0 | R(l[60 + (e |= 0) >> 2]);
						},
						function(e, r, A) {
							r |= 0, A |= 0;
							var i, f = 0, t = 0, n = 0, a = 0, o = 0, s = 0;
							O = i = O - 32 | 0, f = l[28 + (e |= 0) >> 2], l[i + 16 >> 2] = f, t = l[e + 20 >> 2], l[i + 28 >> 2] = A, l[i + 24 >> 2] = r, r = t - f | 0, l[i + 20 >> 2] = r, t = r + A | 0, o = 2, r = i + 16 | 0;
							e: {
								for (;;) {
									r: {
										A: {
											(f = 0 | L(l[e + 60 >> 2], 0 | r, 0 | o, i + 12 | 0)) ? (l[14984] = f, f = -1) : f = 0;
											i: {
												if (!f) {
													if ((0 | (n = l[i + 12 >> 2])) == (0 | t)) break i;
													if ((0 | n) >= 0) break A;
													break r;
												}
												if (-1 != (0 | t)) break r;
											}
											r = l[e + 44 >> 2], l[e + 28 >> 2] = r, l[e + 20 >> 2] = r, l[e + 16 >> 2] = r + l[e + 48 >> 2], e = A;
											break e;
										}
										a = n - ((s = (a = l[r + 4 >> 2]) >>> 0 < n >>> 0) ? a : 0) | 0, l[(f = (s << 3) + r | 0) >> 2] = a + l[f >> 2], l[(r = (s ? 12 : 4) + r | 0) >> 2] = l[r >> 2] - a, t = t - n | 0, o = o - s | 0, r = f;
										continue;
									}
									break;
								}
								l[e + 28 >> 2] = 0, l[e + 16 >> 2] = 0, l[e + 20 >> 2] = 0, l[e >> 2] = 32 | l[e >> 2], e = 0, 2 != (0 | o) && (e = A - l[r + 4 >> 2] | 0);
							}
							return O = i + 32 | 0, 0 | e;
						},
						function(e, r, A, i) {
							var f;
							return r |= 0, A |= 0, i |= 0, O = f = O - 16 | 0, (e = 0 | F(l[60 + (e |= 0) >> 2], 0 | r, 0 | A, 255 & i, f + 8 | 0)) ? (l[14984] = e, e = -1) : e = 0, O = f + 16 | 0, U = e ? -1 : l[f + 12 >> 2], 0 | (e ? -1 : l[f + 8 >> 2]);
						},
						function(e) {
							return 0 | (e |= 0);
						},
						UA,
						SA,
						SA,
						function(e, r, A) {
							return 0 | uA(e |= 0, r |= 0, 0);
						},
						UA,
						function(e, r, A) {
							e |= 0, A |= 0;
							var i, f = 0, t = 0, n = 0, a = 0;
							O = i = O + -64 | 0;
							e: if (uA(r |= 0, 59424, 0)) l[A >> 2] = 0, t = 1;
							else if (24 & k[e + 8 | 0] ? f = uA(e, r, 1) : r && (n = pr(r, 59156)) && (f = uA(e, r, !!(24 & l[n + 8 >> 2]))), f) {
								if (t = 1, !(e = l[A >> 2])) break e;
								l[A >> 2] = l[e >> 2];
							} else if (r && (r = pr(r, 59204)) && ((f = l[A >> 2]) && (a = l[f >> 2], l[A >> 2] = a), !((f = l[r + 8 >> 2]) & (-1 ^ (n = l[e + 8 >> 2])) & 7 | n & (-1 ^ f) & 96 || (t = 1, uA(f = l[e + 12 >> 2], e = l[r + 12 >> 2], 0))))) {
								if (uA(f, 59412, 0)) {
									if (!e) break e;
									t = !pr(e, 59256);
								} else if (t = 0, f) if (r = pr(f, 59204)) {
									if (!(1 & n)) break e;
									r: {
										A: {
											for (;;) {
												if (!e) break A;
												if (!(e = pr(e, 59204))) break A;
												if (n = l[r + 8 >> 2], l[e + 8 >> 2] & (-1 ^ n)) break A;
												if (f = l[r + 12 >> 2], r = 1, uA(f, e = l[e + 12 >> 2], 0)) break r;
												if (!(1 & n) | !f) break A;
												if (!(r = pr(f, 59204))) break;
											}
											(r = pr(f, 59316)) && (t = EA(r, e));
										}
										r = t;
									}
									t = r;
								} else if (r = pr(f, 59316)) {
									if (!(1 & n)) break e;
									t = EA(r, e);
								} else !(r = pr(f, 59108)) | !e || (e = pr(e, 59108)) && (hr(i + 12 | 0, 0, 52), l[i + 56 >> 2] = 1, l[i + 20 >> 2] = -1, l[i + 16 >> 2] = r, l[i + 8 >> 2] = e, KA[l[l[e >> 2] + 28 >> 2]](e, i + 8 | 0, a, 1), e = l[i + 32 >> 2], !l[A >> 2] | 1 != (0 | e) || (l[A >> 2] = l[i + 24 >> 2]), t = 1 == (0 | e));
							}
							return O = i - -64 | 0, 0 | t;
						},
						UA,
						function(e, r, A) {
							A |= 0;
							var i, f = 0;
							return O = i = O + -64 | 0, f = 1, uA(e |= 0, r |= 0, 0) || (f = 0, r && (f = 0, (r = pr(r, 59108)) && (hr(i + 12 | 0, 0, 52), l[i + 56 >> 2] = 1, l[i + 20 >> 2] = -1, l[i + 16 >> 2] = e, l[i + 8 >> 2] = r, KA[l[l[r >> 2] + 28 >> 2]](r, i + 8 | 0, l[A >> 2], 1), 1 == (0 | (e = l[i + 32 >> 2])) && (l[A >> 2] = l[i + 24 >> 2]), f = 1 == (0 | e)))), O = i - -64 | 0, 0 | (e = f);
						},
						function(e, r, A, i, f, t) {
							A |= 0, i |= 0, f |= 0, t |= 0, uA(e |= 0, l[8 + (r |= 0) >> 2], t) && eA(r, A, i, f);
						},
						function(e, r, A, i, f) {
							if (A |= 0, i |= 0, f |= 0, uA(e |= 0, l[8 + (r |= 0) >> 2], f)) 1 == l[r + 28 >> 2] | l[r + 4 >> 2] != (0 | A) || (l[r + 28 >> 2] = i);
							else e: if (uA(e, l[r >> 2], f)) {
								if (!(l[r + 16 >> 2] != (0 | A) & l[r + 20 >> 2] != (0 | A))) {
									if (1 != (0 | i)) break e;
									l[r + 32 >> 2] = 1;
									return;
								}
								l[r + 20 >> 2] = A, l[r + 32 >> 2] = i, l[r + 40 >> 2] = l[r + 40 >> 2] + 1, 1 != l[r + 36 >> 2] | 2 != l[r + 24 >> 2] || (n[r + 54 | 0] = 1), l[r + 44 >> 2] = 4;
							}
						},
						function(e, r, A, i) {
							A |= 0, i |= 0, uA(e |= 0, l[8 + (r |= 0) >> 2], 0) && hA(r, A, i);
						},
						UA,
						function(e, r, A, i, f, t) {
							A |= 0, i |= 0, f |= 0, t |= 0, uA(e |= 0, l[8 + (r |= 0) >> 2], t) ? eA(r, A, i, f) : (e = l[e + 8 >> 2], KA[l[l[e >> 2] + 20 >> 2]](e, r, A, i, f, t));
						},
						function(e, r, A, i, f) {
							if (A |= 0, i |= 0, f |= 0, uA(e |= 0, l[8 + (r |= 0) >> 2], f)) 1 == l[r + 28 >> 2] | l[r + 4 >> 2] != (0 | A) || (l[r + 28 >> 2] = i);
							else e: {
								if (uA(e, l[r >> 2], f)) {
									if (!(l[r + 16 >> 2] != (0 | A) & l[r + 20 >> 2] != (0 | A))) {
										if (1 != (0 | i)) break e;
										l[r + 32 >> 2] = 1;
										return;
									}
									l[r + 32 >> 2] = i;
									r: if (4 != l[r + 44 >> 2]) {
										if (a[r + 52 >> 1] = 0, e = l[e + 8 >> 2], KA[l[l[e >> 2] + 20 >> 2]](e, r, A, A, 1, f), k[r + 53 | 0]) {
											if (l[r + 44 >> 2] = 3, !k[r + 52 | 0]) break r;
											break e;
										}
										l[r + 44 >> 2] = 4;
									}
									if (l[r + 20 >> 2] = A, l[r + 40 >> 2] = l[r + 40 >> 2] + 1, 1 != l[r + 36 >> 2] | 2 != l[r + 24 >> 2]) break e;
									n[r + 54 | 0] = 1;
									return;
								}
								e = l[e + 8 >> 2], KA[l[l[e >> 2] + 24 >> 2]](e, r, A, i, f);
							}
						},
						function(e, r, A, i) {
							A |= 0, i |= 0, uA(e |= 0, l[8 + (r |= 0) >> 2], 0) ? hA(r, A, i) : (e = l[e + 8 >> 2], KA[l[l[e >> 2] + 28 >> 2]](e, r, A, i));
						}
					], JA.set = function(e, r) {
						this[e] = r;
					}, JA.get = function(e) {
						return this[e];
					}, JA);
					function qA() {
						return t.byteLength / 65536 | 0;
					}
					return {
						v: function() {
							l[15109] = 2, l[15110] = 0, Sr(), l[15110] = l[15111], l[15111] = 60436, l[15112] = 16, l[15113] = 0, br(), l[15113] = l[15111], l[15111] = 60448;
						},
						w: function(e) {
							return 0 | ((e |= 0) - 1 >>> 0 < 4294967288 ? 1853 : l[11872 - (e << 2) >> 2]);
						},
						x: Ae,
						y: Ce,
						z: KA,
						A: function(e) {
							var r, A = 0, i = 0;
							r = l[4 + (e |= 0) >> 2];
							e: {
								if (3 & (e = r)) for (;;) {
									if (!k[0 | e]) break e;
									if (!(3 & (e = e + 1 | 0))) break;
								}
								for (; A = e, e = e + 4 | 0, !(~(i = l[A >> 2]) & i - 16843009 & -2139062144););
								for (; A = (e = A) + 1 | 0, k[0 | e];);
							}
							return 0 | (e = (A = Ae(e = 1 + (e - r | 0) | 0)) ? Ke(A, r, e) : 0);
						},
						B: function() {
							var e = 0;
							if (e = l[15111]) for (; KA[l[e >> 2]](), e = l[e + 4 >> 2];);
						},
						C: function(e) {
							return (e |= 0) ? 0 | !!(0 | pr(e, 59204)) : 0;
						},
						D: function(e, r, A, i, f) {
							return r |= 0, A |= 0, i |= 0, f |= 0, 0 | KA[0 | (e |= 0)](r, A, i, f);
						}
					};
				}(e);
			}(e);
		}
		Object.assign(r, a), a = null, r.wasmBinary && (g = r.wasmBinary), r.noExitRuntime;
		var P = Error;
		g = [];
		var p, B, C, m, Q, D, y, I, E, z = !1;
		function Z() {
			var e = p.buffer;
			r.HEAP8 = B = new Int8Array(e), r.HEAP16 = m = new Int16Array(e), r.HEAP32 = D = new Int32Array(e), r.HEAPU8 = C = new Uint8Array(e), r.HEAPU16 = Q = new Uint16Array(e), r.HEAPU32 = y = new Uint32Array(e), r.HEAPF32 = I = new Float32Array(e), r.HEAPF64 = E = new Float64Array(e);
		}
		var G = r.INITIAL_MEMORY || 16777216;
		65536 <= G || R("INITIAL_MEMORY should be larger than STACK_SIZE, was " + G + "! (STACK_SIZE=65536)"), p = r.wasmMemory ? r.wasmMemory : new function() {
			this.buffer = /* @__PURE__ */ new ArrayBuffer(G / 65536 * 65536);
		}(), Z(), G = p.buffer.byteLength;
		var N, W = [], M = [], T = [];
		function F() {
			var e = r.preRun.shift();
			W.unshift(e);
		}
		var H = 0, j = null, L = null;
		function R(e) {
			throw r.onAbort && r.onAbort(e), d(e = "Aborted(" + e + ")"), z = !0, e = new P(e + ". Build with -sASSERTIONS for more info."), f(e), e;
		}
		var V, X, Y = "data:application/octet-stream;base64,", x = "opusscript_native_nasm.wasm";
		if (!x.startsWith(Y)) {
			var O = x;
			x = r.locateFile ? r.locateFile(O, b) : b + O;
		}
		function U(e) {
			for (; 0 < e.length;) e.shift()(r);
		}
		function S(e) {
			this.G = e - 24, this.$ = function(e) {
				y[this.G + 4 >> 2] = e;
			}, this.X = function(e) {
				y[this.G + 8 >> 2] = e;
			}, this.L = function(e, r) {
				this.W(), this.$(e), this.X(r);
			}, this.W = function() {
				y[this.G + 16 >> 2] = 0;
			};
		}
		function J(e) {
			switch (e) {
				case 1: return 0;
				case 2: return 1;
				case 4: return 2;
				case 8: return 3;
				default: throw new TypeError("Unknown type size: " + e);
			}
		}
		var K = void 0;
		function q(e) {
			for (var r = ""; C[e];) r += K[C[e++]];
			return r;
		}
		var _ = {}, $ = {}, ee = {};
		function re(e) {
			if (void 0 === e) return "_unknown";
			var r = (e = e.replace(/[^a-zA-Z0-9_]/g, "$")).charCodeAt(0);
			return 48 <= r && 57 >= r ? "_" + e : e;
		}
		function Ae(e, r) {
			return e = re(e), { [e]: function() {
				return r.apply(this, arguments);
			} }[e];
		}
		function ie(e) {
			var r = Error, A = Ae(e, function(r) {
				this.name = e, this.message = r, void 0 !== (r = Error(r).stack) && (this.stack = this.toString() + "\n" + r.replace(/^Error(:[^\n]*)?\n/, ""));
			});
			return A.prototype = Object.create(r.prototype), A.prototype.constructor = A, A.prototype.toString = function() {
				return void 0 === this.message ? this.name : this.name + ": " + this.message;
			}, A;
		}
		var fe = void 0;
		function te(e) {
			throw new fe(e);
		}
		var ne = void 0;
		function ae(e) {
			throw new ne(e);
		}
		function oe(e, r, A) {
			function i(r) {
				(r = A(r)).length !== e.length && ae("Mismatched type converter count");
				for (var i = 0; i < e.length; ++i) se(e[i], r[i]);
			}
			e.forEach(function(e) {
				ee[e] = r;
			});
			var f = Array(r.length), t = [], n = 0;
			r.forEach((e, r) => {
				$.hasOwnProperty(e) ? f[r] = $[e] : (t.push(e), _.hasOwnProperty(e) || (_[e] = []), _[e].push(() => {
					f[r] = $[e], ++n === t.length && i(f);
				}));
			}), 0 === t.length && i(f);
		}
		function se(e, r, A = {}) {
			if (!("argPackAdvance" in r)) throw new TypeError("registerType registeredInstance requires argPackAdvance");
			var i = r.name;
			if (e || te("type \"" + i + "\" must have a positive integer typeid pointer"), $.hasOwnProperty(e)) {
				if (A.ja) return;
				te("Cannot register type '" + i + "' twice");
			}
			$[e] = r, delete ee[e], _.hasOwnProperty(e) && (r = _[e], delete _[e], r.forEach((e) => e()));
		}
		function ce(e) {
			te(e.C.H.F.name + " instance already deleted");
		}
		var ue = !1;
		function be() {}
		function le(e) {
			--e.count.value, 0 === e.count.value && (e.J ? e.K.P(e.J) : e.H.F.P(e.G));
		}
		function ke(e, r, A) {
			return r === A ? e : void 0 === A.M || null === (e = ke(e, r, A.M)) ? null : A.ga(e);
		}
		var ge = {}, ve = [];
		function de() {
			for (; ve.length;) {
				var e = ve.pop();
				e.C.S = !1, e.delete();
			}
		}
		var we = void 0, he = {};
		function Pe(e, r) {
			return r.H && r.G || ae("makeClassHandle requires ptr and ptrType"), !!r.K != !!r.J && ae("Both smartPtrType and smartPtr must be specified"), r.count = { value: 1 }, pe(Object.create(e, { C: { value: r } }));
		}
		function pe(e) {
			return "undefined" == typeof FinalizationRegistry ? (pe = (e) => e, e) : (ue = new FinalizationRegistry((e) => {
				le(e.C);
			}), be = (e) => {
				ue.unregister(e);
			}, (pe = (e) => {
				var r = e.C;
				return r.J && ue.register(e, { C: r }, e), e;
			})(e));
		}
		function Be() {}
		function Ce(e, r, A) {
			if (void 0 === e[r].I) {
				var i = e[r];
				e[r] = function() {
					return e[r].I.hasOwnProperty(arguments.length) || te("Function '" + A + "' called with an invalid number of arguments (" + arguments.length + ") - expects one of (" + e[r].I + ")!"), e[r].I[arguments.length].apply(this, arguments);
				}, e[r].I = [], e[r].I[i.R] = i;
			}
		}
		function me(e, r, A, i, f, t, n, a) {
			this.name = e, this.constructor = r, this.T = A, this.P = i, this.M = f, this.ha = t, this.V = n, this.ga = a, this.la = [];
		}
		function Qe(e, r, A) {
			for (; r !== A;) r.V || te("Expected null or instance of " + A.name + ", got an instance of " + r.name), e = r.V(e), r = r.M;
			return e;
		}
		function De(e, r) {
			return null === r ? (this.aa && te("null is not a valid " + this.name), 0) : (r.C || te("Cannot pass \"" + Ve(r) + "\" as a " + this.name), r.C.G || te("Cannot pass deleted object as a pointer of type " + this.name), Qe(r.C.G, r.C.H.F, this.F));
		}
		function ye(e, r) {
			if (null === r) {
				if (this.aa && te("null is not a valid " + this.name), this.Z) {
					var A = this.ma();
					return null !== e && e.push(this.P, A), A;
				}
				return 0;
			}
			if (r.C || te("Cannot pass \"" + Ve(r) + "\" as a " + this.name), r.C.G || te("Cannot pass deleted object as a pointer of type " + this.name), !this.Y && r.C.H.Y && te("Cannot convert argument of type " + (r.C.K ? r.C.K.name : r.C.H.name) + " to parameter type " + this.name), A = Qe(r.C.G, r.C.H.F, this.F), this.Z) switch (void 0 === r.C.J && te("Passing raw pointer to smart pointer is illegal"), this.pa) {
				case 0:
					r.C.K === this ? A = r.C.J : te("Cannot convert argument of type " + (r.C.K ? r.C.K.name : r.C.H.name) + " to parameter type " + this.name);
					break;
				case 1:
					A = r.C.J;
					break;
				case 2:
					if (r.C.K === this) A = r.C.J;
					else {
						var i = r.clone();
						A = this.na(A, Re(function() {
							i.delete();
						})), null !== e && e.push(this.P, A);
					}
					break;
				default: te("Unsupporting sharing policy");
			}
			return A;
		}
		function Ie(e, r) {
			return null === r ? (this.aa && te("null is not a valid " + this.name), 0) : (r.C || te("Cannot pass \"" + Ve(r) + "\" as a " + this.name), r.C.G || te("Cannot pass deleted object as a pointer of type " + this.name), r.C.H.Y && te("Cannot convert argument of type " + r.C.H.name + " to parameter type " + this.name), Qe(r.C.G, r.C.H.F, this.F));
		}
		function Ee(e) {
			return this.fromWireType(D[e >> 2]);
		}
		function ze(e, r, A, i) {
			this.name = e, this.F = r, this.aa = A, this.Y = i, this.Z = !1, this.P = this.na = this.ma = this.da = this.pa = this.ka = void 0, void 0 !== r.M ? this.toWireType = ye : (this.toWireType = i ? De : Ie, this.N = null);
		}
		var Ze = [];
		function Ge(e) {
			var r = Ze[e];
			return r || (e >= Ze.length && (Ze.length = e + 1), Ze[e] = r = N.get(e)), r;
		}
		function Ne(e, A) {
			var i = (e = q(e)).includes("j") ? function(e, A) {
				var i = [];
				return function() {
					if (i.length = 0, Object.assign(i, arguments), e.includes("j")) {
						var f = r["dynCall_" + e];
						f = i && i.length ? f.apply(null, [A].concat(i)) : f.call(null, A);
					} else f = Ge(A).apply(null, i);
					return f;
				};
			}(e, A) : Ge(A);
			return "function" != typeof i && te("unknown function pointer with signature " + e + ": " + A), i;
		}
		var We = void 0;
		function Me(e) {
			var r = q(e = cr(e));
			return sr(e), r;
		}
		function Te(e, r) {
			var A = [], i = {};
			throw r.forEach(function e(r) {
				i[r] || $[r] || (ee[r] ? ee[r].forEach(e) : (A.push(r), i[r] = !0));
			}), new We(e + ": " + A.map(Me).join([", "]));
		}
		function Fe(e) {
			for (; e.length;) {
				var r = e.pop();
				e.pop()(r);
			}
		}
		function He(e, r, A, i, f, t) {
			var n = r.length;
			2 > n && te("argTypes array size mismatch! Must at least get return value and 'this' types!");
			var a = null !== r[1] && null !== A, o = !1;
			for (A = 1; A < r.length; ++A) if (null !== r[A] && void 0 === r[A].N) {
				o = !0;
				break;
			}
			var s = "void" !== r[0].name, c = "", u = "";
			for (A = 0; A < n - 2; ++A) c += (0 !== A ? ", " : "") + "arg" + A, u += (0 !== A ? ", " : "") + "arg" + A + "Wired";
			e = "return function " + re(e) + "(" + c + ") {\nif (arguments.length !== " + (n - 2) + ") {\nthrowBindingError('function " + e + " called with ' + arguments.length + ' arguments, expected " + (n - 2) + " args!');\n}\n", o && (e += "var destructors = [];\n");
			var b = o ? "destructors" : "null";
			for (c = "throwBindingError invoker fn runDestructors retType classParam".split(" "), i = [
				te,
				i,
				f,
				Fe,
				r[0],
				r[1]
			], a && (e += "var thisWired = classParam.toWireType(" + b + ", this);\n"), A = 0; A < n - 2; ++A) e += "var arg" + A + "Wired = argType" + A + ".toWireType(" + b + ", arg" + A + "); // " + r[A + 2].name + "\n", c.push("argType" + A), i.push(r[A + 2]);
			if (a && (u = "thisWired" + (0 < u.length ? ", " : "") + u), e += (s || t ? "var rv = " : "") + "invoker(fn" + (0 < u.length ? ", " : "") + u + ");\n", o) e += "runDestructors(destructors);\n";
			else for (A = a ? 1 : 2; A < r.length; ++A) t = 1 === A ? "thisWired" : "arg" + (A - 2) + "Wired", null !== r[A].N && (e += t + "_dtor(" + t + "); // " + r[A].name + "\n", c.push(t + "_dtor"), i.push(r[A].N));
			return s && (e += "var ret = retType.fromWireType(rv);\nreturn ret;\n"), c.push(e + "}\n"), function(e) {
				var r = Function;
				if (!(r instanceof Function)) throw new TypeError("new_ called with constructor type " + typeof r + " which is not a function");
				var A = Ae(r.name || "unknownFunctionName", function() {});
				return A.prototype = r.prototype, A = new A(), (e = r.apply(A, e)) instanceof Object ? e : A;
			}(c).apply(null, i);
		}
		function je(e, r) {
			for (var A = [], i = 0; i < e; i++) A.push(y[r + 4 * i >> 2]);
			return A;
		}
		var Le = new function() {
			this.L = [void 0], this.W = [], this.get = function(e) {
				return this.L[e];
			}, this.$ = function(e) {
				let r = this.W.pop() || this.L.length;
				return this.L[r] = e, r;
			}, this.ea = function(e) {
				this.L[e] = void 0, this.W.push(e);
			};
		}(), Re = (e) => {
			switch (e) {
				case void 0: return 1;
				case null: return 2;
				case !0: return 3;
				case !1: return 4;
				default: return Le.$({
					oa: 1,
					value: e
				});
			}
		};
		function Ve(e) {
			if (null === e) return "null";
			var r = typeof e;
			return "object" === r || "array" === r || "function" === r ? e.toString() : "" + e;
		}
		function Xe(e, r) {
			switch (r) {
				case 2: return function(e) {
					return this.fromWireType(I[e >> 2]);
				};
				case 3: return function(e) {
					return this.fromWireType(E[e >> 3]);
				};
				default: throw new TypeError("Unknown float type: " + e);
			}
		}
		function Ye(e, r, A) {
			switch (r) {
				case 0: return A ? function(e) {
					return B[e];
				} : function(e) {
					return C[e];
				};
				case 1: return A ? function(e) {
					return m[e >> 1];
				} : function(e) {
					return Q[e >> 1];
				};
				case 2: return A ? function(e) {
					return D[e >> 2];
				} : function(e) {
					return y[e >> 2];
				};
				default: throw new TypeError("Unknown integer type: " + e);
			}
		}
		var xe = "undefined" != typeof TextDecoder ? new TextDecoder("utf8") : void 0;
		function Oe(e, r, A) {
			var i = r + A;
			for (A = r; e[A] && !(A >= i);) ++A;
			if (16 < A - r && e.buffer && xe) return xe.decode(e.subarray(r, A));
			for (i = ""; r < A;) {
				var f = e[r++];
				if (128 & f) {
					var t = 63 & e[r++];
					if (192 == (224 & f)) i += String.fromCharCode((31 & f) << 6 | t);
					else {
						var n = 63 & e[r++];
						65536 > (f = 224 == (240 & f) ? (15 & f) << 12 | t << 6 | n : (7 & f) << 18 | t << 12 | n << 6 | 63 & e[r++]) ? i += String.fromCharCode(f) : (f -= 65536, i += String.fromCharCode(55296 | f >> 10, 56320 | 1023 & f));
					}
				} else i += String.fromCharCode(f);
			}
			return i;
		}
		var Ue = "undefined" != typeof TextDecoder ? new TextDecoder("utf-16le") : void 0;
		function Se(e, r) {
			for (var A = e >> 1, i = A + r / 2; !(A >= i) && Q[A];) ++A;
			if (32 < (A <<= 1) - e && Ue) return Ue.decode(C.subarray(e, A));
			for (A = "", i = 0; !(i >= r / 2); ++i) {
				var f = m[e + 2 * i >> 1];
				if (0 == f) break;
				A += String.fromCharCode(f);
			}
			return A;
		}
		function Je(e, r, A) {
			if (void 0 === A && (A = 2147483647), 2 > A) return 0;
			var i = r;
			A = (A -= 2) < 2 * e.length ? A / 2 : e.length;
			for (var f = 0; f < A; ++f) m[r >> 1] = e.charCodeAt(f), r += 2;
			return m[r >> 1] = 0, r - i;
		}
		function Ke(e) {
			return 2 * e.length;
		}
		function qe(e, r) {
			for (var A = 0, i = ""; !(A >= r / 4);) {
				var f = D[e + 4 * A >> 2];
				if (0 == f) break;
				++A, 65536 <= f ? (f -= 65536, i += String.fromCharCode(55296 | f >> 10, 56320 | 1023 & f)) : i += String.fromCharCode(f);
			}
			return i;
		}
		function _e(e, r, A) {
			if (void 0 === A && (A = 2147483647), 4 > A) return 0;
			var i = r;
			A = i + A - 4;
			for (var f = 0; f < e.length; ++f) {
				var t = e.charCodeAt(f);
				if (55296 <= t && 57343 >= t && (t = 65536 + ((1023 & t) << 10) | 1023 & e.charCodeAt(++f)), D[r >> 2] = t, (r += 4) + 4 > A) break;
			}
			return D[r >> 2] = 0, r - i;
		}
		function $e(e) {
			for (var r = 0, A = 0; A < e.length; ++A) {
				var i = e.charCodeAt(A);
				55296 <= i && 57343 >= i && ++A, r += 4;
			}
			return r;
		}
		for (var er = [
			null,
			[],
			[]
		], rr = Array(256), Ar = 0; 256 > Ar; ++Ar) rr[Ar] = String.fromCharCode(Ar);
		K = rr, fe = r.BindingError = ie("BindingError"), ne = r.InternalError = ie("InternalError"), Be.prototype.isAliasOf = function(e) {
			if (!(this instanceof Be && e instanceof Be)) return !1;
			var r = this.C.H.F, A = this.C.G, i = e.C.H.F;
			for (e = e.C.G; r.M;) A = r.V(A), r = r.M;
			for (; i.M;) e = i.V(e), i = i.M;
			return r === i && A === e;
		}, Be.prototype.clone = function() {
			if (this.C.G || ce(this), this.C.U) return this.C.count.value += 1, this;
			var e = pe, r = Object, A = r.create, i = Object.getPrototypeOf(this), f = this.C;
			return (e = e(A.call(r, i, { C: { value: {
				count: f.count,
				S: f.S,
				U: f.U,
				G: f.G,
				H: f.H,
				J: f.J,
				K: f.K
			} } }))).C.count.value += 1, e.C.S = !1, e;
		}, Be.prototype.delete = function() {
			this.C.G || ce(this), this.C.S && !this.C.U && te("Object already scheduled for deletion"), be(this), le(this.C), this.C.U || (this.C.J = void 0, this.C.G = void 0);
		}, Be.prototype.isDeleted = function() {
			return !this.C.G;
		}, Be.prototype.deleteLater = function() {
			return this.C.G || ce(this), this.C.S && !this.C.U && te("Object already scheduled for deletion"), ve.push(this), 1 === ve.length && we && we(de), this.C.S = !0, this;
		}, r.getInheritedInstanceCount = function() {
			return Object.keys(he).length;
		}, r.getLiveInheritedInstances = function() {
			var e, r = [];
			for (e in he) he.hasOwnProperty(e) && r.push(he[e]);
			return r;
		}, r.flushPendingDeletes = de, r.setDelayFunction = function(e) {
			we = e, ve.length && we && we(de);
		}, ze.prototype.ia = function(e) {
			return this.da && (e = this.da(e)), e;
		}, ze.prototype.ba = function(e) {
			this.P && this.P(e);
		}, ze.prototype.argPackAdvance = 8, ze.prototype.readValueFromPointer = Ee, ze.prototype.deleteObject = function(e) {
			null !== e && e.delete();
		}, ze.prototype.fromWireType = function(e) {
			function r() {
				return this.Z ? Pe(this.F.T, {
					H: this.ka,
					G: A,
					K: this,
					J: e
				}) : Pe(this.F.T, {
					H: this,
					G: e
				});
			}
			var A = this.ia(e);
			if (!A) return this.ba(e), null;
			var i = function(e, r) {
				for (void 0 === r && te("ptr should not be undefined"); e.M;) r = e.V(r), e = e.M;
				return he[r];
			}(this.F, A);
			if (void 0 !== i) return 0 === i.C.count.value ? (i.C.G = A, i.C.J = e, i.clone()) : (i = i.clone(), this.ba(e), i);
			if (i = this.F.ha(A), !(i = ge[i])) return r.call(this);
			i = this.Y ? i.fa : i.pointerType;
			var f = ke(A, this.F, i.F);
			return null === f ? r.call(this) : this.Z ? Pe(i.F.T, {
				H: i,
				G: f,
				K: this,
				J: e
			}) : Pe(i.F.T, {
				H: i,
				G: f
			});
		}, We = r.UnboundTypeError = ie("UnboundTypeError"), Le.L.push({ value: void 0 }, { value: null }, { value: !0 }, { value: !1 }), Le.X = Le.L.length, r.count_emval_handles = function() {
			for (var e = 0, r = Le.X; r < Le.L.length; ++r) void 0 !== Le.L[r] && ++e;
			return e;
		};
		var ir = "function" == typeof atob ? atob : function(e) {
			var r = "", A = 0;
			e = e.replace(/[^A-Za-z0-9\+\/=]/g, "");
			do {
				var i = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=".indexOf(e.charAt(A++)), f = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=".indexOf(e.charAt(A++)), t = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=".indexOf(e.charAt(A++)), n = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=".indexOf(e.charAt(A++));
				i = i << 2 | f >> 4, f = (15 & f) << 4 | t >> 2;
				var a = (3 & t) << 6 | n;
				r += String.fromCharCode(i), 64 !== t && (r += String.fromCharCode(f)), 64 !== n && (r += String.fromCharCode(a));
			} while (A < e.length);
			return r;
		};
		function fr(e) {
			if (e.startsWith(Y)) {
				if (e = e.slice(Y.length), "boolean" == typeof u && u) {
					var r = Buffer.from(e, "base64");
					r = new Uint8Array(r.buffer, r.byteOffset, r.byteLength);
				} else try {
					var A = ir(e), i = new Uint8Array(A.length);
					for (e = 0; e < A.length; ++e) i[e] = A.charCodeAt(e);
					r = i;
				} catch (f) {
					throw Error("Converting base64 string to bytes failed.");
				}
				return r;
			}
		}
		var tr = {
			h: function(e, r, A) {
				throw new S(e).L(r, A), e;
			},
			n: function() {},
			j: function(e, r, A, i, f) {
				var t = J(A);
				se(e, {
					name: r = q(r),
					fromWireType: function(e) {
						return !!e;
					},
					toWireType: function(e, r) {
						return r ? i : f;
					},
					argPackAdvance: 8,
					readValueFromPointer: function(e) {
						if (1 === A) var i = B;
						else if (2 === A) i = m;
						else {
							if (4 !== A) throw new TypeError("Unknown boolean type size: " + r);
							i = D;
						}
						return this.fromWireType(i[e >> t]);
					},
					N: null
				});
			},
			u: function(e, A, i, f, t, n, a, o, s, c, u, b, l) {
				u = q(u), n = Ne(t, n), o && (o = Ne(a, o)), c && (c = Ne(s, c)), l = Ne(b, l);
				var k = re(u);
				(function(e, A) {
					r.hasOwnProperty(e) ? (te("Cannot register public name '" + e + "' twice"), Ce(r, e, e), r.hasOwnProperty(void 0) && te("Cannot register multiple overloads of a function with the same number of arguments (undefined)!"), r[e].I[void 0] = A) : r[e] = A;
				})(k, function() {
					Te("Cannot construct " + u + " due to unbound types", [f]);
				}), oe([
					e,
					A,
					i
				], f ? [f] : [], function(A) {
					if (A = A[0], f) var i = A.F, t = i.T;
					else t = Be.prototype;
					A = Ae(k, function() {
						if (Object.getPrototypeOf(this) !== a) throw new fe("Use 'new' to construct " + u);
						if (void 0 === s.O) throw new fe(u + " has no accessible constructor");
						var e = s.O[arguments.length];
						if (void 0 === e) throw new fe("Tried to invoke ctor of " + u + " with invalid number of parameters (" + arguments.length + ") - expected (" + Object.keys(s.O).toString() + ") parameters instead!");
						return e.apply(this, arguments);
					});
					var a = Object.create(t, { constructor: { value: A } });
					A.prototype = a;
					var s = new me(u, A, a, l, i, n, o, c);
					i = new ze(u, s, !0, !1), t = new ze(u + "*", s, !1, !1);
					var b = new ze(u + " const*", s, !1, !0);
					return ge[e] = {
						pointerType: t,
						fa: b
					}, function(e, A) {
						r.hasOwnProperty(e) || ae("Replacing nonexistant public symbol"), r[e] = A, r[e].R = void 0;
					}(k, A), [
						i,
						t,
						b
					];
				});
			},
			l: function(e, r, A, i, f, t, n, a) {
				var o = je(A, i);
				r = q(r), t = Ne(f, t), oe([], [e], function(e) {
					function i() {
						Te("Cannot call " + f + " due to unbound types", o);
					}
					var f = (e = e[0]).name + "." + r;
					r.startsWith("@@") && (r = Symbol[r.substring(2)]);
					var s = e.F.constructor;
					return void 0 === s[r] ? (i.R = A - 1, s[r] = i) : (Ce(s, r, f), s[r].I[A - 1] = i), oe([], o, function(e) {
						return e = [e[0], null].concat(e.slice(1)), e = He(f, e, null, t, n, a), void 0 === s[r].I ? (e.R = A - 1, s[r] = e) : s[r].I[A - 1] = e, [];
					}), [];
				});
			},
			t: function(e, r, A, i, f, t) {
				0 < r || R();
				var n = je(r, A);
				f = Ne(i, f), oe([], [e], function(e) {
					var A = "constructor " + (e = e[0]).name;
					if (void 0 === e.F.O && (e.F.O = []), void 0 !== e.F.O[r - 1]) throw new fe("Cannot register multiple constructors with identical number of parameters (" + (r - 1) + ") for class '" + e.name + "'! Overload resolution is currently only performed using the parameter count, not actual type info!");
					return e.F.O[r - 1] = () => {
						Te("Cannot construct " + e.name + " due to unbound types", n);
					}, oe([], n, function(i) {
						return i.splice(1, 0, null), e.F.O[r - 1] = He(A, i, null, f, t), [];
					}), [];
				});
			},
			d: function(e, r, A, i, f, t, n, a, o) {
				var s = je(A, i);
				r = q(r), t = Ne(f, t), oe([], [e], function(e) {
					function i() {
						Te("Cannot call " + f + " due to unbound types", s);
					}
					var f = (e = e[0]).name + "." + r;
					r.startsWith("@@") && (r = Symbol[r.substring(2)]), a && e.F.la.push(r);
					var c = e.F.T, u = c[r];
					return void 0 === u || void 0 === u.I && u.className !== e.name && u.R === A - 2 ? (i.R = A - 2, i.className = e.name, c[r] = i) : (Ce(c, r, f), c[r].I[A - 2] = i), oe([], s, function(i) {
						return i = He(f, i, e, t, n, o), void 0 === c[r].I ? (i.R = A - 2, c[r] = i) : c[r].I[A - 2] = i, [];
					}), [];
				});
			},
			s: function(e, r) {
				se(e, {
					name: r = q(r),
					fromWireType: function(e) {
						e || te("Cannot use deleted val. handle = " + e);
						var r = Le.get(e).value;
						return e >= Le.X && 0 === --Le.get(e).oa && Le.ea(e), r;
					},
					toWireType: function(e, r) {
						return Re(r);
					},
					argPackAdvance: 8,
					readValueFromPointer: Ee,
					N: null
				});
			},
			i: function(e, r, A) {
				A = J(A), se(e, {
					name: r = q(r),
					fromWireType: function(e) {
						return e;
					},
					toWireType: function(e, r) {
						return r;
					},
					argPackAdvance: 8,
					readValueFromPointer: Xe(r, A),
					N: null
				});
			},
			c: function(e, r, A, i, f) {
				r = q(r), -1 === f && (f = 4294967295), f = J(A);
				var t = (e) => e;
				if (0 === i) {
					var n = 32 - 8 * A;
					t = (e) => e << n >>> n;
				}
				A = r.includes("unsigned") ? function(e, r) {
					return r >>> 0;
				} : function(e, r) {
					return r;
				}, se(e, {
					name: r,
					fromWireType: t,
					toWireType: A,
					argPackAdvance: 8,
					readValueFromPointer: Ye(r, f, 0 !== i),
					N: null
				});
			},
			b: function(e, r, A) {
				function i(e) {
					e >>= 2;
					var r = y;
					return new f(r.buffer, r[e + 1], r[e]);
				}
				var f = [
					Int8Array,
					Uint8Array,
					Int16Array,
					Uint16Array,
					Int32Array,
					Uint32Array,
					Float32Array,
					Float64Array
				][r];
				se(e, {
					name: A = q(A),
					fromWireType: i,
					argPackAdvance: 8,
					readValueFromPointer: i
				}, { ja: !0 });
			},
			f: function(e, r) {
				var A = "std::string" === (r = q(r));
				se(e, {
					name: r,
					fromWireType: function(e) {
						var r = y[e >> 2], i = e + 4;
						if (A) for (var f = i, t = 0; t <= r; ++t) {
							var n = i + t;
							if (t == r || 0 == C[n]) {
								if (f = f ? Oe(C, f, n - f) : "", void 0 === a) var a = f;
								else a += String.fromCharCode(0), a += f;
								f = n + 1;
							}
						}
						else {
							for (a = Array(r), t = 0; t < r; ++t) a[t] = String.fromCharCode(C[i + t]);
							a = a.join("");
						}
						return sr(e), a;
					},
					toWireType: function(e, r) {
						r instanceof ArrayBuffer && (r = new Uint8Array(r));
						var i, f, t = "string" == typeof r;
						if (t || r instanceof Uint8Array || r instanceof Uint8ClampedArray || r instanceof Int8Array || te("Cannot pass non-string to std::string"), A && t) for (i = f = 0; i < r.length; ++i) {
							var n = r.charCodeAt(i);
							127 >= n ? f++ : 2047 >= n ? f += 2 : 55296 <= n && 57343 >= n ? (f += 4, ++i) : f += 3;
						}
						else f = r.length;
						if (n = (f = or(4 + (i = f) + 1)) + 4, y[f >> 2] = i, A && t) {
							if (t = n, n = i + 1, i = C, 0 < n) {
								n = t + n - 1;
								for (var a = 0; a < r.length; ++a) {
									var o = r.charCodeAt(a);
									if (55296 <= o && 57343 >= o && (o = 65536 + ((1023 & o) << 10) | 1023 & r.charCodeAt(++a)), 127 >= o) {
										if (t >= n) break;
										i[t++] = o;
									} else {
										if (2047 >= o) {
											if (t + 1 >= n) break;
											i[t++] = 192 | o >> 6;
										} else {
											if (65535 >= o) {
												if (t + 2 >= n) break;
												i[t++] = 224 | o >> 12;
											} else {
												if (t + 3 >= n) break;
												i[t++] = 240 | o >> 18, i[t++] = 128 | o >> 12 & 63;
											}
											i[t++] = 128 | o >> 6 & 63;
										}
										i[t++] = 128 | 63 & o;
									}
								}
								i[t] = 0;
							}
						} else if (t) for (t = 0; t < i; ++t) 255 < (a = r.charCodeAt(t)) && (sr(n), te("String has UTF-16 code units that do not fit in 8 bits")), C[n + t] = a;
						else for (t = 0; t < i; ++t) C[n + t] = r[t];
						return null !== e && e.push(sr, f), f;
					},
					argPackAdvance: 8,
					readValueFromPointer: Ee,
					N: function(e) {
						sr(e);
					}
				});
			},
			e: function(e, r, A) {
				if (A = q(A), 2 === r) var i = Se, f = Je, t = Ke, n = () => Q, a = 1;
				else 4 === r && (i = qe, f = _e, t = $e, n = () => y, a = 2);
				se(e, {
					name: A,
					fromWireType: function(e) {
						for (var A, f = y[e >> 2], t = n(), o = e + 4, s = 0; s <= f; ++s) {
							var c = e + 4 + s * r;
							s != f && 0 != t[c >> a] || (o = i(o, c - o), void 0 === A ? A = o : (A += String.fromCharCode(0), A += o), o = c + r);
						}
						return sr(e), A;
					},
					toWireType: function(e, i) {
						"string" != typeof i && te("Cannot pass non-string to C++ string type " + A);
						var n = t(i), o = or(4 + n + r);
						return y[o >> 2] = n >> a, f(i, o + 4, n + r), null !== e && e.push(sr, o), o;
					},
					argPackAdvance: 8,
					readValueFromPointer: Ee,
					N: function(e) {
						sr(e);
					}
				});
			},
			k: function(e, r) {
				se(e, {
					qa: !0,
					name: r = q(r),
					argPackAdvance: 0,
					fromWireType: function() {},
					toWireType: function() {}
				});
			},
			g: function() {
				R("");
			},
			r: function(e, r, A) {
				C.copyWithin(e, r, r + A);
			},
			o: function(e) {
				var r = C.length;
				if (2147483648 < (e >>>= 0)) return !1;
				for (var A = 1; 4 >= A; A *= 2) {
					var i = r * (1 + .2 / A);
					i = Math.min(i, e + 100663296);
					var f = Math, t = f.min;
					i = Math.max(e, i), i += (65536 - i % 65536) % 65536;
					e: {
						var n = p.buffer;
						try {
							p.grow(t.call(f, 2147483648, i) - n.byteLength + 65535 >>> 16), Z();
							var a = 1;
							break e;
						} catch (o) {}
						a = void 0;
					}
					if (a) return !0;
				}
				return !1;
			},
			q: function() {
				return 52;
			},
			m: function() {
				return 70;
			},
			p: function(e, r, A, i) {
				for (var f = 0, t = 0; t < A; t++) {
					var n = y[r >> 2], a = y[r + 4 >> 2];
					r += 8;
					for (var o = 0; o < a; o++) {
						var s = C[n + o], c = er[e];
						0 === s || 10 === s ? ((1 === e ? v : d)(Oe(c, 0)), c.length = 0) : c.push(s);
					}
					f += a;
				}
				return y[i >> 2] = f, 0;
			},
			a: p
		}, nr = function() {
			function e(e) {
				if (e = e.exports, r.asm = e, N = r.asm.z, M.unshift(r.asm.v), H--, r.monitorRunDependencies && r.monitorRunDependencies(H), 0 == H && (null !== j && (clearInterval(j), j = null), L)) {
					var A = L;
					L = null, A();
				}
				return e;
			}
			var A = { a: tr };
			if (H++, r.monitorRunDependencies && r.monitorRunDependencies(H), r.instantiateWasm) try {
				return r.instantiateWasm(A, e);
			} catch (i) {
				d("Module.instantiateWasm callback failed with error: " + i), f(i);
			}
			return A = function(e) {
				var r = x;
				try {
					try {
						if (r == x && g) new Uint8Array(g);
						else if (!fr(r)) {
							if (!n) throw "sync fetching of the wasm failed: you can preload it to Module['wasmBinary'] manually, or emcc.py will do that for you when generating HTML (but not JS)";
							n(r);
						}
					} catch (f) {
						R(f);
					}
					var A = new w(), i = new h(e);
				} catch (f) {
					throw e = f.toString(), d("failed to compile wasm module: " + e), (e.includes("imported Memory") || e.includes("memory import")) && d("Memory size incompatibility issues may be due to changing INITIAL_MEMORY at runtime to something too large. Use ALLOW_MEMORY_GROWTH to allow any size memory (and also make sure not to set INITIAL_MEMORY at runtime to something smaller than it was at compile time)."), f;
				}
				return [i, A];
			}(A), e(A[0]);
		}();
		r._opus_strerror = nr.w;
		var ar, or = r._malloc = nr.x, sr = r._free = nr.y, cr = r.___getTypeName = nr.A;
		function ur() {
			function e() {
				if (!ar && (ar = !0, r.calledRun = !0, !z)) {
					if (U(M), i(r), r.onRuntimeInitialized && r.onRuntimeInitialized(), r.postRun) for ("function" == typeof r.postRun && (r.postRun = [r.postRun]); r.postRun.length;) {
						var e = r.postRun.shift();
						T.unshift(e);
					}
					U(T);
				}
			}
			if (!(0 < H)) {
				if (r.preRun) for ("function" == typeof r.preRun && (r.preRun = [r.preRun]); r.preRun.length;) F();
				U(W), 0 < H || (r.setStatus ? (r.setStatus("Running..."), setTimeout(function() {
					setTimeout(function() {
						r.setStatus("");
					}, 1), e();
				}, 1)) : e());
			}
		}
		if (r.__embind_initialize_bindings = nr.B, r.dynCall_jiji = nr.D, r.setValue = function(e, r, A = "i8") {
			switch (A.endsWith("*") && (A = "*"), A) {
				case "i1":
				case "i8":
					B[0 | e] = r;
					break;
				case "i16":
					m[e >> 1] = r;
					break;
				case "i32":
					D[e >> 2] = r;
					break;
				case "i64":
					X = [r >>> 0, (V = r, 1 <= +Math.abs(V) ? 0 < V ? (0 | Math.min(+Math.floor(V / 4294967296), 4294967295)) >>> 0 : ~~+Math.ceil((V - +(~~V >>> 0)) / 4294967296) >>> 0 : 0)], D[e >> 2] = X[0], D[e + 4 >> 2] = X[1];
					break;
				case "float":
					I[e >> 2] = r;
					break;
				case "double":
					E[e >> 3] = r;
					break;
				case "*":
					y[e >> 2] = r;
					break;
				default: R("invalid type for setValue: " + A);
			}
		}, r.getValue = function(e, r = "i8") {
			switch (r.endsWith("*") && (r = "*"), r) {
				case "i1":
				case "i8": return B[0 | e];
				case "i16": return m[e >> 1];
				case "i32":
				case "i64": return D[e >> 2];
				case "float": return I[e >> 2];
				case "double": return E[e >> 3];
				case "*": return y[e >> 2];
				default: R("invalid type for getValue: " + r);
			}
		}, L = function e() {
			ar || ur(), ar || (L = e);
		}, r.preInit) for ("function" == typeof r.preInit && (r.preInit = [r.preInit]); 0 < r.preInit.length;) r.preInit.pop()();
		return ur(), e;
	});
	"object" == typeof e && "object" == typeof r ? r.exports = i : "function" == typeof define && define.amd ? define([], function() {
		return i;
	}) : "object" == typeof e && (e.Module = i);
}), u = /* @__PURE__ */ a(/* @__PURE__ */ n((e, r) => {
	let A = null, i = null;
	var f = {
		VOIP: 2048,
		AUDIO: 2049,
		RESTRICTED_LOWDELAY: 2051
	}, t = {
		0: "OK",
		"-1": "Bad argument",
		"-2": "Buffer too small",
		"-3": "Internal error",
		"-4": "Invalid packet",
		"-5": "Unimplemented",
		"-6": "Invalid state",
		"-7": "Memory allocation fail"
	}, n = [
		8e3,
		12e3,
		16e3,
		24e3,
		48e3
	], a = 3828;
	function o(e, r, t, o) {
		if (!~n.indexOf(e)) throw new RangeError(`${e} is an invalid sampling rate.`);
		this.options = Object.assign({ wasm: !0 }, o), this.samplingRate = e, this.channels = r || 1, this.application = t || f.AUDIO;
		let u = null;
		this.options.wasm ? (i || (i = s()()), u = i) : (A || (A = c()()), u = A), this.handler = new u.OpusScriptHandler(this.samplingRate, this.channels, this.application), this.inPCMLength = 2880 * this.channels * 2, this.inPCMPointer = u._malloc(this.inPCMLength), this.inPCM = u.HEAPU16.subarray(this.inPCMPointer, this.inPCMPointer + this.inPCMLength), this.inOpusPointer = u._malloc(a), this.inOpus = u.HEAPU8.subarray(this.inOpusPointer, this.inOpusPointer + a), this.outOpusPointer = u._malloc(a), this.outOpus = u.HEAPU8.subarray(this.outOpusPointer, this.outOpusPointer + a), this.outPCMLength = 2880 * this.channels * 2, this.outPCMPointer = u._malloc(this.outPCMLength), this.outPCM = u.HEAPU16.subarray(this.outPCMPointer, this.outPCMPointer + this.outPCMLength);
	}
	o.prototype.encode = function(e, r) {
		this.inPCM.set(e);
		var A = this.handler._encode(this.inPCM.byteOffset, e.length, this.outOpusPointer, r);
		if (A < 0) throw new Error("Encode error: " + t["" + A]);
		return Buffer.from(this.outOpus.subarray(0, A));
	}, o.prototype.decode = function(e) {
		this.inOpus.set(e);
		var r = this.handler._decode(this.inOpusPointer, e.length, this.outPCM.byteOffset);
		if (r < 0) throw new Error("Decode error: " + t["" + r]);
		return Buffer.from(this.outPCM.subarray(0, r * this.channels * 2));
	}, o.prototype.encoderCTL = function(e, r) {
		var A = this.handler._encoder_ctl(e, r);
		if (A < 0) throw new Error("Encoder CTL error: " + t["" + A]);
	}, o.prototype.setBitrate = function(e) {
		this.encoderCTL(4002, e);
	}, o.prototype.decoderCTL = function(e, r) {
		var A = this.handler._decoder_ctl(e, r);
		if (A < 0) throw new Error("Decoder CTL error: " + t["" + A]);
	}, o.prototype.delete = function() {
		let e = this.options.wasm ? i : A;
		e.OpusScriptHandler.destroy_handler(this.handler), e._free(this.inPCMPointer), e._free(this.inOpusPointer), e._free(this.outOpusPointer), e._free(this.outPCMPointer);
	}, o.Application = f, o.Error = t, o.VALID_SAMPLING_RATES = n, o.MAX_PACKET_SIZE = a, r.exports = o;
})(), 1);
var b = /* @__PURE__ */ n((e, r) => {
	var A = e, i = function() {
		function e(e) {
			return e.charAt(0).toUpperCase() + e.substring(1);
		}
		function r(e) {
			return function() {
				return this[e];
			};
		}
		var A = [
			"isConstructor",
			"isEval",
			"isNative",
			"isToplevel"
		], i = ["columnNumber", "lineNumber"], f = [
			"fileName",
			"functionName",
			"source"
		], t = A.concat(i, f, ["args"], ["evalOrigin"]);
		function n(r) {
			if (r) for (var A = 0; A < t.length; A++) void 0 !== r[t[A]] && this["set" + e(t[A])](r[t[A]]);
		}
		n.prototype = {
			getArgs: function() {
				return this.args;
			},
			setArgs: function(e) {
				if ("[object Array]" !== Object.prototype.toString.call(e)) throw new TypeError("Args must be an Array");
				this.args = e;
			},
			getEvalOrigin: function() {
				return this.evalOrigin;
			},
			setEvalOrigin: function(e) {
				if (e instanceof n) this.evalOrigin = e;
				else {
					if (!(e instanceof Object)) throw new TypeError("Eval Origin must be an Object or StackFrame");
					this.evalOrigin = new n(e);
				}
			},
			toString: function() {
				var e = this.getFileName() || "", r = this.getLineNumber() || "", A = this.getColumnNumber() || "", i = this.getFunctionName() || "";
				return this.getIsEval() ? e ? "[eval] (" + e + ":" + r + ":" + A + ")" : "[eval]:" + r + ":" + A : i ? i + " (" + e + ":" + r + ":" + A + ")" : e + ":" + r + ":" + A;
			}
		}, n.fromString = function(e) {
			var r = e.indexOf("("), A = e.lastIndexOf(")"), i = e.substring(0, r), f = e.substring(r + 1, A).split(","), t = e.substring(A + 1);
			if (0 === t.indexOf("@")) var a = /@(.+?)(?::(\d+))?(?::(\d+))?$/.exec(t, ""), o = a[1], s = a[2], c = a[3];
			return new n({
				functionName: i,
				args: f || void 0,
				fileName: o,
				lineNumber: s || void 0,
				columnNumber: c || void 0
			});
		};
		for (var a = 0; a < A.length; a++) n.prototype["get" + e(A[a])] = r(A[a]), n.prototype["set" + e(A[a])] = function(e) {
			return function(r) {
				this[e] = Boolean(r);
			};
		}(A[a]);
		for (var o = 0; o < i.length; o++) n.prototype["get" + e(i[o])] = r(i[o]), n.prototype["set" + e(i[o])] = function(e) {
			return function(r) {
				if (A = r, isNaN(parseFloat(A)) || !isFinite(A)) throw new TypeError(e + " must be a Number");
				var A;
				this[e] = Number(r);
			};
		}(i[o]);
		for (var s = 0; s < f.length; s++) n.prototype["get" + e(f[s])] = r(f[s]), n.prototype["set" + e(f[s])] = function(e) {
			return function(r) {
				this[e] = String(r);
			};
		}(f[s]);
		return n;
	};
	"function" == typeof define && define.amd ? define("stackframe", [], i) : "object" == typeof e ? r.exports = i() : A.StackFrame = i();
}), l = /* @__PURE__ */ a(/* @__PURE__ */ n((e, r) => {
	var A = e, i = function(e) {
		var r = /(^|@)\S+:\d+/, A = /^\s*at .*(\S+:\d+|\(native\))/m, i = /^(eval@)?(\[native code])?$/;
		return {
			parse: function(e) {
				if (void 0 !== e.stacktrace || void 0 !== e["opera#sourceloc"]) return this.parseOpera(e);
				if (e.stack && e.stack.match(A)) return this.parseV8OrIE(e);
				if (e.stack) return this.parseFFOrSafari(e);
				throw new Error("Cannot parse given Error object");
			},
			extractLocation: function(e) {
				if (-1 === e.indexOf(":")) return [e];
				var r = /(.+?)(?::(\d+))?(?::(\d+))?$/.exec(e.replace(/[()]/g, ""));
				return [
					r[1],
					r[2] || void 0,
					r[3] || void 0
				];
			},
			parseV8OrIE: function(r) {
				return r.stack.split("\n").filter(function(e) {
					return !!e.match(A);
				}, this).map(function(r) {
					r.indexOf("(eval ") > -1 && (r = r.replace(/eval code/g, "eval").replace(/(\(eval at [^()]*)|(,.*$)/g, ""));
					var A = r.replace(/^\s+/, "").replace(/\(eval code/g, "(").replace(/^.*?\s+/, ""), i = A.match(/ (\(.+\)$)/);
					A = i ? A.replace(i[0], "") : A;
					var f = this.extractLocation(i ? i[1] : A);
					return new e({
						functionName: i && A || void 0,
						fileName: ["eval", "<anonymous>"].indexOf(f[0]) > -1 ? void 0 : f[0],
						lineNumber: f[1],
						columnNumber: f[2],
						source: r
					});
				}, this);
			},
			parseFFOrSafari: function(r) {
				return r.stack.split("\n").filter(function(e) {
					return !e.match(i);
				}, this).map(function(r) {
					if (r.indexOf(" > eval") > -1 && (r = r.replace(/ line (\d+)(?: > eval line \d+)* > eval:\d+:\d+/g, ":$1")), -1 === r.indexOf("@") && -1 === r.indexOf(":")) return new e({ functionName: r });
					var A = /((.*".+"[^@]*)?[^@]*)(?:@)/, i = r.match(A), f = i && i[1] ? i[1] : void 0, t = this.extractLocation(r.replace(A, ""));
					return new e({
						functionName: f,
						fileName: t[0],
						lineNumber: t[1],
						columnNumber: t[2],
						source: r
					});
				}, this);
			},
			parseOpera: function(e) {
				return !e.stacktrace || e.message.indexOf("\n") > -1 && e.message.split("\n").length > e.stacktrace.split("\n").length ? this.parseOpera9(e) : e.stack ? this.parseOpera11(e) : this.parseOpera10(e);
			},
			parseOpera9: function(r) {
				for (var A = /Line (\d+).*script (?:in )?(\S+)/i, i = r.message.split("\n"), f = [], t = 2, n = i.length; t < n; t += 2) {
					var a = A.exec(i[t]);
					a && f.push(new e({
						fileName: a[2],
						lineNumber: a[1],
						source: i[t]
					}));
				}
				return f;
			},
			parseOpera10: function(r) {
				for (var A = /Line (\d+).*script (?:in )?(\S+)(?:: In function (\S+))?$/i, i = r.stacktrace.split("\n"), f = [], t = 0, n = i.length; t < n; t += 2) {
					var a = A.exec(i[t]);
					a && f.push(new e({
						functionName: a[3] || void 0,
						fileName: a[2],
						lineNumber: a[1],
						source: i[t]
					}));
				}
				return f;
			},
			parseOpera11: function(A) {
				return A.stack.split("\n").filter(function(e) {
					return !!e.match(r) && !e.match(/^Error created at/);
				}, this).map(function(r) {
					var A, i = r.split("@"), f = this.extractLocation(i.pop()), t = i.shift() || "", n = t.replace(/<anonymous function(: (\w+))?>/, "$2").replace(/\([^)]*\)/g, "") || void 0;
					return t.match(/\(([^)]*)\)/) && (A = t.replace(/^[^(]+\(([^)]*)\)$/, "$1")), new e({
						functionName: n,
						args: void 0 === A || "[arguments not available]" === A ? void 0 : A.split(","),
						fileName: f[0],
						lineNumber: f[1],
						columnNumber: f[2],
						source: r
					});
				}, this);
			}
		};
	};
	"function" == typeof define && define.amd ? define("error-stack-parser", ["stackframe"], i) : "object" == typeof e ? r.exports = i(b()) : A.ErrorStackParser = i(A.StackFrame);
})(), 1);
let k, g = () => {
	var e = (() => {
		var e = Object.defineProperty, r = Object.getOwnPropertyDescriptor, A = Object.getOwnPropertyNames, i = Object.prototype.hasOwnProperty, f = {};
		((r, A) => {
			for (var i in A) e(r, i, {
				get: A[i],
				enumerable: !0
			});
		})(f, { default: () => ae });
		var t, n = (e) => Array.isArray(e), a = (e) => "function" == typeof e, o = (e) => "string" == typeof e, s = (e) => void 0 === e, c = (e, r) => n(e) ? u(e, r) : o(e) ? l(e, r) : b(e, r), u = (e, r) => {
			const A = {};
			for (const i of e) {
				if (1 !== i.length) throw new Error(`Invalid character: "${i}"`);
				const e = i.charCodeAt(0);
				A[e] = !0;
			}
			return (e) => {
				const i = e.index, f = e.input;
				for (; e.index < f.length && f.charCodeAt(e.index) in A;) e.index += 1;
				const t = e.index;
				if (t > i) {
					if (!s(r) && !e.options.silent) {
						const A = e.input.slice(i, t), n = a(r) ? r(A, f, String(i)) : r;
						s(n) || e.output.push(n);
					}
					e.indexMax = Math.max(e.indexMax, e.index);
				}
				return !0;
			};
		}, b = (e, r) => {
			const A = e.source, i = e.flags.replace(/y|$/, "y"), f = new RegExp(A, i);
			return P((e) => {
				f.lastIndex = e.index;
				const A = f.exec(e.input);
				if (A) {
					if (!s(r) && !e.options.silent) {
						const i = a(r) ? r(...A, e.input, String(e.index)) : r;
						s(i) || e.output.push(i);
					}
					return e.index += A[0].length, e.indexMax = Math.max(e.indexMax, e.index), !0;
				}
				return !1;
			});
		}, l = (e, r) => (A) => {
			if (A.input.startsWith(e, A.index)) {
				if (!s(r) && !A.options.silent) {
					const i = a(r) ? r(e, A.input, String(A.index)) : r;
					s(i) || A.output.push(i);
				}
				return A.index += e.length, A.indexMax = Math.max(A.indexMax, A.index), !0;
			}
			return !1;
		}, k = (e, r, A, i) => {
			const f = B(e);
			return P(h(w((e) => {
				let i = 0;
				for (; i < A;) {
					const r = e.index;
					if (!f(e) || (i += 1, e.index === r)) break;
				}
				return i >= r;
			})));
		}, g = (e, r) => k(e, 0, Infinity), v = (e, r) => {
			const A = e.map(B);
			return P(h(w((e) => {
				for (let r = 0, i = A.length; r < i; r++) if (!A[r](e)) return !1;
				return !0;
			})));
		}, d = (e, r) => {
			const A = e.map(B);
			return P(h((e) => {
				for (let r = 0, i = A.length; r < i; r++) if (A[r](e)) return !0;
				return !1;
			}));
		}, w = (e, r = !1) => {
			const A = B(e);
			return (e) => {
				const i = e.index, f = e.output.length, t = A(e);
				return (!t || r) && (e.index = i, e.output.length !== f && (e.output.length = f)), t;
			};
		}, h = (e, r) => B(e), P = (() => {
			let e = 0;
			return (r) => {
				const A = B(r), i = e += 1;
				return (e) => {
					var r;
					if (!1 === e.options.memoization) return A(e);
					const f = e.index, t = (r = e.cache)[i] || (r[i] = /* @__PURE__ */ new Map()), n = t.get(f);
					if (!1 === n) return !1;
					if (((e) => "number" == typeof e)(n)) return e.index = n, !0;
					if (n) return e.index = n.index, n.output?.length && e.output.push(...n.output), !0;
					{
						const r = e.output.length;
						if (A(e)) {
							const A = e.index, i = e.output.length;
							if (i > r) {
								const n = e.output.slice(r, i);
								t.set(f, {
									index: A,
									output: n
								});
							} else t.set(f, A);
							return !0;
						}
						return t.set(f, !1), !1;
					}
				};
			};
		})(), p = (e) => {
			let r;
			return (A) => (r || (r = B(e())), r(A));
		}, B = ((e) => {
			const r = /* @__PURE__ */ new Map();
			return (A) => {
				const i = r.get(A);
				if (i) return i;
				const f = e(A);
				return r.set(A, f), f;
			};
		})((e) => {
			if (a(e)) return ((e) => 0 === e.length)(e) ? p(e) : e;
			if (o(e) || ((e) => e instanceof RegExp)(e)) return c(e);
			if (n(e)) return v(e);
			if (((e) => "object" == typeof e && null !== e)(e)) return d(Object.values(e));
			throw new Error("Invalid rule");
		}), C = "abcdefghijklmnopqrstuvwxyz", m = (e) => {
			let r = "";
			for (; e > 0;) r = C[(e - 1) % 26] + r, e = Math.floor((e - 1) / 26);
			return r;
		}, Q = (e) => {
			let r = 0;
			for (let A = 0, i = e.length; A < i; A++) r = 26 * r + C.indexOf(e[A]) + 1;
			return r;
		}, D = (e, r) => {
			if (r < e) return D(r, e);
			const A = [];
			for (; e <= r;) A.push(e++);
			return A;
		}, y = (e, r) => D(Q(e), Q(r)).map(m), I = (e) => e, E = (e) => z((r) => ((e, r, A = {}) => {
			const i = {
				cache: {},
				input: e,
				index: 0,
				indexMax: 0,
				options: A,
				output: []
			};
			if (B(r)(i) && i.index === e.length) return i.output;
			throw new Error(`Failed to parse at index ${i.indexMax}`);
		})(r, e, { memoization: !1 }).join("")), z = (e) => {
			const r = {};
			return (A) => r[A] ?? (r[A] = e(A));
		}, Z = c(/^\*\*\/\*$/, ".*"), G = c(/^\*\*\/(\*)?([ a-zA-Z0-9._-]+)$/, (e, r, A) => `.*${r ? "" : "(?:^|/)"}${A.replaceAll(".", "\\.")}`), N = c(/^\*\*\/(\*)?([ a-zA-Z0-9._-]*)\{([ a-zA-Z0-9._-]+(?:,[ a-zA-Z0-9._-]+)*)\}$/, (e, r, A, i) => `.*${r ? "" : "(?:^|/)"}${A.replaceAll(".", "\\.")}(?:${i.replaceAll(",", "|").replaceAll(".", "\\.")})`), W = c(/\\./, I), M = c(/[$.*+?^(){}[\]\|]/, (e) => `\\${e}`), T = c(/./, I), F = d([c(/^(?:!!)*!(.*)$/, (e, r) => `(?!^${Ae(r)}$).*?`), c(/^(!!)+/, "")]), H = d([
			c(/\/(\*\*\/)+/, "(?:/.+/|/)"),
			c(/^(\*\*\/)+/, "(?:^|.*/)"),
			c(/\/(\*\*)$/, "(?:/.*|$)"),
			c(/\*\*/, ".*")
		]), j = d([c(/\*\/(?!\*\*\/)/, "[^/]*/"), c(/\*/, "[^/]*")]), L = c("?", "[^/]"), R = c("[", I), V = c("]", I), X = c(/[!^]/, "^/"), Y = c(/[a-z]-[a-z]|[0-9]-[0-9]/i, I), x = d([
			W,
			c(/[$.*+?^(){}[\|]/, (e) => `\\${e}`),
			Y,
			c(/[^\]]/, I)
		]), O = v([
			R,
			(t = X, k(t, 0, 1)),
			g(x),
			V
		]), U = c("{", "(?:"), S = c("}", ")"), J = v([
			U,
			d([
				c(/(\d+)\.\.(\d+)/, (e, r, A) => ((e, r, A) => D(e, r).map((e) => String(e).padStart(A, "0")))(+r, +A, Math.min(r.length, A.length)).join("|")),
				c(/([a-z]+)\.\.([a-z]+)/, (e, r, A) => y(r, A).join("|")),
				c(/([A-Z]+)\.\.([A-Z]+)/, (e, r, A) => y(r.toLowerCase(), A.toLowerCase()).join("|").toUpperCase())
			]),
			S
		]), K = c("{", "(?:"), q = c("}", ")"), _ = c(",", "|"), $ = c(/[$.*+?^(){[\]\|]/, (e) => `\\${e}`), ee = c(/[^}]/, I), re = v([
			K,
			g(d([
				H,
				j,
				L,
				O,
				J,
				p(() => re),
				W,
				$,
				_,
				ee
			])),
			q
		]), Ae = E(g(d([
			Z,
			G,
			N,
			F,
			H,
			j,
			L,
			O,
			J,
			re,
			W,
			M,
			T
		]))), ie = c(/\\./, I), fe = c(/./, I), te = E(g(d([
			ie,
			c(/\*\*\*+/, "*"),
			c(/([^/{[(!])\*\*/, (e, r) => `${r}*`),
			c(/(^|.)\*\*(?=[^*/)\]}])/, (e, r) => `${r}*`),
			fe
		]))), ne = (e, r) => {
			const A = Array.isArray(e) ? e : [e];
			if (!A.length) return !1;
			const i = A.map(ne.compile), f = A.every((e) => /(\/(?:\*\*)?|\[\/\])$/.test(e)), t = r.replace(/[\\\/]+/g, "/").replace(/\/$/, f ? "/" : "");
			return i.some((e) => e.test(t));
		};
		ne.compile = (e) => new RegExp(`^${Ae(te(e))}$`, "s");
		var ae = ne;
		return ((f) => ((f, t, n, a) => {
			if (t && "object" == typeof t || "function" == typeof t) for (let o of A(t)) !i.call(f, o) && o !== n && e(f, o, {
				get: () => t[o],
				enumerable: !(a = r(t, o)) || a.enumerable
			});
			return f;
		})(e({}, "__esModule", { value: !0 }), f))(f);
	})();
	return e.default || e;
};
const v = /^[A-Za-z]:\//;
function d(e = "") {
	return e ? e.replace(/\\/g, "/").replace(v, (e) => e.toUpperCase()) : e;
}
const w = /^[/\\]{2}/, h = /^[/\\](?![/\\])|^[/\\]{2}(?!\.)|^[A-Za-z]:[/\\]/, P = /^[A-Za-z]:$/, p = /^\/([A-Za-z]:)?$/, B = /.(\.[^./]+|\.)$/, C = /^[/\\]|^[a-zA-Z]:[/\\]/, m = function(e) {
	if (0 === e.length) return ".";
	const r = (e = d(e)).match(w), A = I(e), i = "/" === e[e.length - 1];
	return 0 === (e = y(e, !A)).length ? A ? "/" : i ? "./" : "." : (i && (e += "/"), P.test(e) && (e += "/"), r ? A ? `//${e}` : `//./${e}` : A && !I(e) ? `/${e}` : e);
};
function Q() {
	return "undefined" != typeof process && "function" == typeof process.cwd ? process.cwd().replace(/\\/g, "/") : "/";
}
const D = function(...e) {
	let r = "", A = !1;
	for (let i = (e = e.map((e) => d(e))).length - 1; i >= -1 && !A; i--) {
		const f = i >= 0 ? e[i] : Q();
		f && 0 !== f.length && (r = `${f}/${r}`, A = I(f));
	}
	return r = y(r, !A), A && !I(r) ? `/${r}` : r.length > 0 ? r : ".";
};
function y(e, r) {
	let A = "", i = 0, f = -1, t = 0, n = null;
	for (let a = 0; a <= e.length; ++a) {
		if (a < e.length) n = e[a];
		else {
			if ("/" === n) break;
			n = "/";
		}
		if ("/" === n) {
			if (f === a - 1 || 1 === t);
			else if (2 === t) {
				if (A.length < 2 || 2 !== i || "." !== A[A.length - 1] || "." !== A[A.length - 2]) {
					if (A.length > 2) {
						const e = A.lastIndexOf("/");
						-1 === e ? (A = "", i = 0) : (A = A.slice(0, e), i = A.length - 1 - A.lastIndexOf("/")), f = a, t = 0;
						continue;
					}
					if (A.length > 0) {
						A = "", i = 0, f = a, t = 0;
						continue;
					}
				}
				r && (A += A.length > 0 ? "/.." : "..", i = 2);
			} else A.length > 0 ? A += `/${e.slice(f + 1, a)}` : A = e.slice(f + 1, a), i = a - f - 1;
			f = a, t = 0;
		} else "." === n && -1 !== t ? ++t : t = -1;
	}
	return A;
}
const I = function(e) {
	return h.test(e);
}, E = function(e) {
	if (".." === e) return "";
	const r = B.exec(d(e));
	return r && r[1] || "";
}, z = function(e) {
	const r = d(e).replace(/\/$/, "").split("/").slice(0, -1);
	return 1 === r.length && P.test(r[0]) && (r[0] += "/"), r.join("/") || (I(e) ? "/" : ".");
}, Z = function(e, r) {
	const A = d(e).split("/");
	let i = "";
	for (let f = A.length - 1; f >= 0; f--) {
		const e = A[f];
		if (e) {
			i = e;
			break;
		}
	}
	return r && i.endsWith(r) ? i.slice(0, -r.length) : i;
}, G = {
	__proto__: null,
	basename: Z,
	dirname: z,
	extname: E,
	format: function(e) {
		const r = e.ext ? e.ext.startsWith(".") ? e.ext : `.${e.ext}` : "", A = [
			e.root,
			e.dir,
			e.base ?? (e.name ?? "") + r
		].filter(Boolean);
		return d(e.root ? D(...A) : A.join("/"));
	},
	isAbsolute: I,
	join: function(...e) {
		let r = "";
		for (const A of e) if (A) if (r.length > 0) {
			const e = "/" === r[r.length - 1], i = "/" === A[0];
			r += e && i ? A.slice(1) : e || i ? A : `/${A}`;
		} else r += A;
		return m(r);
	},
	matchesGlob: (e, r) => ((e, r) => (k || (k = g(), g = null), k(e, r)))(r, m(e)),
	normalize: m,
	normalizeString: y,
	parse: function(e) {
		const r = C.exec(e)?.[0]?.replace(/\\/g, "/") || "", A = Z(e), i = E(A);
		return {
			root: r,
			dir: z(e),
			base: A,
			ext: i,
			name: A.slice(0, A.length - i.length)
		};
	},
	relative: function(e, r) {
		const A = D(e).replace(p, "$1").split("/"), i = D(r).replace(p, "$1").split("/");
		if (":" === i[0][1] && ":" === A[0][1] && A[0] !== i[0]) return i.join("/");
		const f = [...A];
		for (const t of f) {
			if (i[0] !== t) break;
			A.shift(), i.shift();
		}
		return [...A.map(() => ".."), ...i].join("/");
	},
	resolve: D,
	sep: "/",
	toNamespacedPath: function(e) {
		return d(e);
	}
}, N = /* @__PURE__ */ (() => "win32" === globalThis.process?.platform ? ";" : ":")(), W = {
	posix: void 0,
	win32: void 0
}, M = (e = N) => new Proxy(G, { get: (r, A) => "delimiter" === A ? e : "posix" === A ? T : "win32" === A ? F : W[A] || G[A] }), T = /* @__PURE__ */ M(":"), F = /* @__PURE__ */ M(";");
var H = /* @__PURE__ */ ((e) => (e[e.Error = 0] = "Error", e[e.Warning = 1] = "Warning", e[e.Log = 2] = "Log", e[e.Verbose = 3] = "Verbose", e[e.Debug = 4] = "Debug", e))(H || {}), j = /* @__PURE__ */ ((e) => (e.Error = "error", e.Warning = "warn", e.Log = "log", e.Verbose = "verbose", e.Debug = "debug", e))(j || {}), L = /* @__PURE__ */ ((e) => (e.JSON = "json", e.Pretty = "pretty", e))(L || {});
function R(e, r, A = e) {
	return (i) => {
		const f = `${i}`, t = f.indexOf(r, e.length);
		return ~t ? e + V(f, r, A, t) + r : e + f + r;
	};
}
function V(e, r, A, i) {
	const f = e.substring(0, i) + A, t = e.substring(i + r.length), n = t.indexOf(r);
	return ~n ? f + V(t, r, A, n) : f + t;
}
const X = function(e = true) {
	return {
		isColorSupported: e,
		reset: e ? (e) => `[0m${e}[0m` : String,
		bold: e ? R("\x1B[1m", "\x1B[22m", "\x1B[22m\x1B[1m") : String,
		dim: e ? R("\x1B[2m", "\x1B[22m", "\x1B[22m\x1B[2m") : String,
		italic: e ? R("\x1B[3m", "\x1B[23m") : String,
		underline: e ? R("\x1B[4m", "\x1B[24m") : String,
		inverse: e ? R("\x1B[7m", "\x1B[27m") : String,
		hidden: e ? R("\x1B[8m", "\x1B[28m") : String,
		strikethrough: e ? R("\x1B[9m", "\x1B[29m") : String,
		black: e ? R("\x1B[30m", "\x1B[39m") : String,
		red: e ? R("\x1B[31m", "\x1B[39m") : String,
		green: e ? R("\x1B[32m", "\x1B[39m") : String,
		yellow: e ? R("\x1B[33m", "\x1B[39m") : String,
		blue: e ? R("\x1B[34m", "\x1B[39m") : String,
		magenta: e ? R("\x1B[35m", "\x1B[39m") : String,
		cyan: e ? R("\x1B[36m", "\x1B[39m") : String,
		white: e ? R("\x1B[37m", "\x1B[39m") : String,
		gray: e ? R("\x1B[90m", "\x1B[39m") : String,
		bgBlack: e ? R("\x1B[40m", "\x1B[49m") : String,
		bgRed: e ? R("\x1B[41m", "\x1B[49m") : String,
		bgGreen: e ? R("\x1B[42m", "\x1B[49m") : String,
		bgYellow: e ? R("\x1B[43m", "\x1B[49m") : String,
		bgBlue: e ? R("\x1B[44m", "\x1B[49m") : String,
		bgMagenta: e ? R("\x1B[45m", "\x1B[49m") : String,
		bgCyan: e ? R("\x1B[46m", "\x1B[49m") : String,
		bgWhite: e ? R("\x1B[47m", "\x1B[49m") : String
	};
}(), Y = {
	[j.Error]: H.Error,
	[j.Warning]: H.Warning,
	[j.Log]: H.Log,
	[j.Verbose]: H.Verbose,
	[j.Debug]: H.Debug
}, x = {
	[H.Error]: j.Error,
	[H.Warning]: j.Warning,
	[H.Log]: j.Log,
	[H.Verbose]: j.Verbose,
	[H.Debug]: j.Debug
}, O = [
	j.Error,
	j.Warning,
	j.Log,
	j.Verbose,
	j.Debug
], U = {
	[H.Error]: X.red,
	[H.Warning]: X.yellow,
	[H.Log]: X.blue,
	[H.Verbose]: X.cyan,
	[H.Debug]: X.green
}, S = [
	H.Error,
	H.Warning,
	H.Log,
	H.Verbose,
	H.Debug
], J = [L.JSON, L.Pretty];
function K(e) {
	return null != e && e instanceof Error;
}
function q(e, r, A, i, f) {
	let t = { context: "" };
	null != A && (t = { ...A }), null != r && (t.context = r);
	const n = /* @__PURE__ */ new Date();
	return {
		"@timestamp": n.getTime(),
		"@localetime": f ? f(n) : n.toISOString(),
		level: e,
		fields: t,
		message: i
	};
}
function _(e) {
	let r = "";
	switch (typeof e) {
		case "number":
			r = X.yellow(e);
			break;
		case "object":
			r = X.green(JSON.stringify(e));
			break;
		case "boolean":
			r = X.yellow(String(e));
			break;
		case "undefined":
			r = X.gray("undefined");
			break;
		default: r = String(e);
	}
	return r;
}
function $(e) {
	const r = [];
	r.push(e["@localetime"]), r.push(U[Y[e.level]](`[${e.level}]`));
	let A = "";
	null != e.fields.isNestSystemModule && (A = X.magenta(`[${e.fields.nestSystemModule}]`), delete e.fields.isNestSystemModule, delete e.fields.nestSystemModule), null != e.fields.context && (A = X.magenta(`[${e.fields.context}]`), delete e.fields.context), A.length > 0 && r.push(A), "module" in e.fields && null != e.fields.module && (r.push(X.magenta(`[${e.fields.module}]`)), delete e.fields.module), r.push(e.message);
	const i = Object.entries(e.fields);
	i.length > 0 && r.push(" {");
	for (const [t, n] of i) {
		let e = n;
		if (K(n)) {
			if (n.message && (e = _(n.message)), e || (e = ""), null != n.cause) try {
				e += JSON.stringify(n.cause);
			} catch {
				e += String(n.cause);
			}
		} else e = _(n);
		r.push(`${X.gray(t)}${X.gray("=")}${e}`);
	}
	i.length > 0 && r.push("}");
	let f = r.join(" ");
	return null != e.errored && e.errored && e.error && null != e.error.stack && e.error.stack && (f += `\n${e.error.stack}`), f;
}
function ee(e) {
	return e >= H.Debug;
}
function re(e) {
	return e >= H.Verbose;
}
function Ae(e) {
	return e >= H.Log;
}
function ie(e) {
	return e >= H.Warning;
}
function fe() {
	return "undefined" != typeof window;
}
function te(e, r) {
	return fe() || oe() !== L.Pretty ? r : `]8;;file://${e}\\${r}]8;;\\`;
}
const ne = {
	configured: !1,
	logLevel: H.Debug,
	format: L.JSON,
	timeFormatter: (e) => e.toISOString()
};
function ae() {
	return ne.logLevel;
}
function oe() {
	return ne.format;
}
function se(e) {
	const r = {
		fields: {},
		context: e,
		logLevel: H.Debug,
		format: L.JSON,
		shouldUseGlobalConfig: !1,
		errorProcessor: (e) => e,
		timeFormatter: (e) => e.toISOString(),
		useGlobalConfig: () => (r.shouldUseGlobalConfig = !0, r.format = oe(), r.logLevel = ae(), r.child()),
		child: (e) => {
			const A = se(r.context);
			return A.fields = null != e ? {
				...r.fields,
				...e
			} : r.fields, null != A.fields && "context" in A.fields ? A.context = A.fields.context : A.context = r.context, A.logLevel = r.logLevel, A.format = r.format, A.shouldUseGlobalConfig = r.shouldUseGlobalConfig, A;
		},
		withContext: (e) => {
			const A = r.child();
			return A.context = e, A;
		},
		withLogLevel: (e) => {
			const A = r.child();
			if (!S.includes(e)) throw new Error(`log level ${e} is not available. available log levels are: ${S.join(", ")}`);
			return A.logLevel = e, A.shouldUseGlobalConfig = !1, A.debug(`setting log level to ${x[e]} (${e})`), A;
		},
		withLogLevelString: (e) => {
			const A = r.child();
			if (!O.includes(e)) throw new Error(`log level ${e} is not available. available log levels are: ${O.join(", ")}`);
			return A.logLevel = Y[e], A.shouldUseGlobalConfig = !1, A.debug(`setting log level to ${e} (${Y[e]})`), A;
		},
		withFormat: (e) => {
			const A = r.child();
			if (!J.includes(e)) throw new Error(`format ${e} is not available. available formats are: ${J.join(", ")}`);
			return A.format = e, A.shouldUseGlobalConfig = !1, A.debug(`setting format to ${e}`), A;
		},
		withFields: (e) => null == e ? r.child({}) : r.child(e),
		withField(e, A) {
			if (null == e) throw new Error("key is required");
			return r.child({ [e]: A });
		},
		withError: (e) => {
			if (!K(e = r.errorProcessor(e))) return r.withField("error", String(e));
			let A = r;
			if (A = A.withField("error", e.message), null != e.stack && (A = A.withField("stack", e.stack)), null != e.cause) try {
				A = A.withField("cause", JSON.stringify(e.cause));
			} catch {
				A = A.withField("cause", String(e.cause));
			}
			return A;
		},
		withCallStack(e) {
			const A = function(e) {
				return null == e.stack ? [] : e.stack.split("\n").map((e) => e.trim()).slice(1).filter((e) => !!/^at (.*)( \(.*:(\d+):(\d+)\))|at (.*)(:(\d+):(\d+))/i.exec(e)).map((e) => {
					const r = /at (.*)( \((.*):(\d+):(\d+)\))|at (.*)(:(\d+):(\d+))/i.exec(e);
					return r ? void 0 !== r[1] && void 0 !== r[2] && void 0 !== r[3] && void 0 !== r[4] && void 0 !== r[5] ? {
						invalid: !1,
						function: r[1] ?? "",
						file: r[3] ?? "",
						line: Number.parseInt(r[4] ?? "0"),
						column: Number.parseInt(r[5] ?? "0")
					} : void 0 !== r[6] && void 0 !== r[7] && void 0 !== r[8] && void 0 !== r[9] ? {
						invalid: !1,
						function: r[6] ?? "",
						file: r[7] ?? "",
						line: Number.parseInt(r[8] ?? "0"),
						column: Number.parseInt(r[9] ?? "0")
					} : { invalid: !0 } : { invalid: !0 };
				});
			}(e).slice(2).filter((e) => !e.invalid);
			return 0 === A.length ? r : r.child({
				function: A[0].function,
				file: `${A[0].file}:${A[0].line}:${A[0].column}`,
				line: A[0].line,
				column: A[0].column
			});
		},
		debug: () => {},
		verbose: () => {},
		log: () => {},
		error: () => {},
		errorWithError: () => {},
		warn: () => {},
		withTimeFormat: (e) => r.child(),
		withTimeFormatter: (e) => {
			const A = r.child();
			return A.timeFormatter = e, A;
		},
		withErrorProcessor: (e) => {
			const A = r.child();
			return A.errorProcessor = e, A;
		}
	}, A = () => r.shouldUseGlobalConfig ? ae() : r.logLevel, i = () => r.shouldUseGlobalConfig ? ne.timeFormatter : r.timeFormatter ?? ((e) => e.toISOString()), f = (e) => null != e && e.length > 0 ? Object.keys(r.fields).length > 0 ? [r.fields, ...e] : e : r.fields, t = (e, A, i) => {
		const f = r.shouldUseGlobalConfig ? oe() : r.format;
		if (fe() && f === L.Pretty) {
			e.fields = Object.fromEntries(Object.entries(e.fields).filter(([e, r]) => {
				if ("isNestSystemModule" === e || "nestSystemModule" === e || "context" === e) return [e, r];
			}));
			const f = i ?? r.fields;
			Array.isArray(f) && f.length > 0 ? console[A]($(e), ...f) : Object.keys(f).length > 0 ? console[A]($(e), f) : console[A]($(e));
			return;
		}
		const t = f === L.Pretty ? $(e) : JSON.stringify(e);
		console[A](t);
	}, n = {
		[j.Debug]: ee,
		[j.Verbose]: re,
		[j.Log]: Ae,
		[j.Warning]: ie
	}, a = {
		[j.Debug]: "debug",
		[j.Verbose]: "log",
		[j.Log]: "log",
		[j.Warning]: "warn"
	}, o = (e, o, s) => {
		const c = A();
		if (!(0, n[e])(c)) return;
		const u = f(s), b = q(e, r.context, u, o, i());
		t(b, a[e], u);
	};
	return r.debug = (e, ...r) => {
		o(j.Debug, e, r);
	}, r.verbose = (e, ...r) => {
		o(j.Verbose, e, r);
	}, r.log = (e, ...r) => {
		o(j.Log, e, r);
	}, r.warn = (e, ...r) => {
		o(j.Warning, e, r);
	}, r.error = (e, n, ...a) => {
		if (!(A() >= H.Error)) return;
		const o = f(a), s = function(e, r, A, i, f, t) {
			const n = q(e, r, A, i, t);
			return null != f && (n.errored = !0, n.error = { stack: f }), n;
		}(j.Error, r.context, o, e, n, i());
		t(s, "error", o);
	}, r.errorWithError = (e, A, ...i) => r.withError(A).error(e, void 0, ...i), r;
}
let ce = /* @__PURE__ */ function(e) {
	return e.off = "off", e.error = "error", e.warning = "warning", e.all = "all", e;
}({});
const ue = class e {
	static instance = null;
	db = null;
	dbName = "avatarkit_logs";
	storeName = "logs";
	version = 1;
	trimThreshold = 5e3;
	trimBufferSize = 1e3;
	constructor() {}
	static getInstance() {
		return e.instance || (e.instance = new e()), e.instance;
	}
	async initialize() {
		if (!this.db) return new Promise((e, r) => {
			const A = indexedDB.open(this.dbName, this.version);
			A.onerror = () => {
				r(/* @__PURE__ */ new Error("Failed to open IndexedDB"));
			}, A.onsuccess = () => {
				this.db = A.result, e();
			}, A.onupgradeneeded = (e) => {
				const r = e.target.result;
				r.objectStoreNames.contains(this.storeName) || r.createObjectStore(this.storeName, {
					keyPath: "id",
					autoIncrement: !0
				}).createIndex("ts", "ts", { unique: !1 });
			};
		});
	}
	async append(e) {
		if (!this.db) try {
			await this.initialize();
		} catch {
			return;
		}
		if (this.db) try {
			const r = this.db.transaction([this.storeName], "readwrite").objectStore(this.storeName);
			await new Promise((A, i) => {
				const f = r.add(e);
				f.onsuccess = () => A(), f.onerror = () => i(/* @__PURE__ */ new Error("Failed to add log"));
			}), this.getCount().then((e) => {
				e > this.trimThreshold && this.trim().catch(() => {});
			}).catch(() => {});
		} catch (r) {}
	}
	async getCount() {
		return this.db ? new Promise((e, r) => {
			const A = this.db.transaction([this.storeName], "readonly").objectStore(this.storeName).count();
			A.onsuccess = () => {
				e(A.result);
			}, A.onerror = () => {
				r(/* @__PURE__ */ new Error("Failed to count logs"));
			};
		}) : 0;
	}
	async trim() {
		if (this.db) try {
			const e = this.db.transaction([this.storeName], "readwrite").objectStore(this.storeName), r = e.getAll(), A = await new Promise((e, A) => {
				r.onsuccess = () => {
					e(r.result);
				}, r.onerror = () => {
					A(/* @__PURE__ */ new Error("Failed to get logs"));
				};
			}), i = this.trimThreshold - this.trimBufferSize;
			if (A.length <= i) return;
			A.sort((e, r) => e.ts - r.ts);
			const f = A.slice(0, A.length - i);
			for (const t of f) void 0 !== t.id && await new Promise((r, A) => {
				const i = e.delete(t.id);
				i.onsuccess = () => r(), i.onerror = () => A(/* @__PURE__ */ new Error("Failed to delete log"));
			});
		} catch (e) {}
	}
}.getInstance();
let be = (e) => crypto.getRandomValues(new Uint8Array(e)), le = (e, r = 21) => ((e, r, A) => {
	let i = (2 << Math.log2(e.length - 1)) - 1, f = -~(1.6 * i * r / e.length);
	return (t = r) => {
		let n = "";
		for (;;) {
			let r = A(f), a = 0 | f;
			for (; a--;) if (n += e[r[a] & i] || "", n.length >= t) return n;
		}
	};
})(e, 0 | r, be), ke = (e = 21) => {
	let r = "", A = crypto.getRandomValues(new Uint8Array(e |= 0));
	for (; e--;) r += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict"[63 & A[e]];
	return r;
};
const ge = "spavatar_client_id";
const ve = le("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789", 12);
function de() {
	const e = /* @__PURE__ */ new Date();
	return `${e.getUTCFullYear()}${String(e.getUTCMonth() + 1).padStart(2, "0")}${String(e.getUTCDate()).padStart(2, "0")}${String(e.getUTCHours()).padStart(2, "0")}${String(e.getUTCMinutes()).padStart(2, "0")}${String(e.getUTCSeconds()).padStart(2, "0")}_${ve()}`;
}
const we = le("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789", 12);
const he = new class {
	ids = {
		clientId: "",
		sessionId: "",
		userId: null,
		appId: null,
		sessionToken: null,
		connectionId: null,
		conversationId: null
	};
	constructor() {
		this.ids.clientId = function() {
			try {
				const e = localStorage.getItem(ge);
				if (e) return e;
				const r = ke(21);
				return localStorage.setItem(ge, r), r;
			} catch (e) {
				return `temp_${ke(21)}_${Date.now()}`;
			}
		}();
	}
	getClientId() {
		return this.ids.clientId;
	}
	setUserId(e) {
		this.ids.userId = e;
	}
	getUserId() {
		return this.ids.userId;
	}
	setAppId(e) {
		this.ids.appId = e;
	}
	getAppId() {
		return this.ids.appId;
	}
	setSessionToken(e) {
		this.ids.sessionToken = e;
	}
	getSessionToken() {
		return this.ids.sessionToken;
	}
	generateConnectionId() {
		return this.ids.connectionId = de(), this.ids.connectionId;
	}
	setConnectionId(e) {
		this.ids.connectionId = e;
	}
	getConnectionId() {
		return this.ids.connectionId;
	}
	clearConnectionId() {
		this.ids.connectionId = null;
	}
	generateNewConversationId() {
		return this.ids.conversationId = de(), this.ids.conversationId;
	}
	getConversationId() {
		return this.ids.conversationId;
	}
	setConversationId(e) {
		this.ids.conversationId = e;
	}
	clearConversationId() {
		this.ids.conversationId = null;
	}
	getAllIds() {
		return { ...this.ids };
	}
	getLogContext() {
		return {
			client_id: this.ids.clientId,
			session_id: this.ids.sessionId,
			user_id: this.ids.userId || "",
			app_id: this.ids.appId || ""
		};
	}
	getSessionId() {
		return this.ids.sessionId || (this.ids.sessionId = we()), this.ids.sessionId;
	}
	clear() {
		this.ids.userId = null, this.ids.appId = null, this.ids.sessionToken = null, this.ids.connectionId = null, this.ids.conversationId = null;
	}
}(), Pe = new RegExp(`\\b(${[
	"flame",
	"keyframe",
	"keyframes",
	"splat",
	"splats",
	"covariance",
	"gaussian",
	"cov6",
	"packeddata",
	"sortorder",
	"sortindex",
	"avatar_core",
	"emscripten",
	"wasm",
	"blendshape",
	"expressionparam",
	"rig"
].join("|")})\\b`, "gi"), pe = /[\u4e00-\u9fff\u3400-\u4dbf\uf900-\ufaff]/, Be = [
	{
		reg: /\b(token|sessiontoken|accesstoken|apikey|apisecret|secret|password|auth)=([^\s,}\]'"]+)/gi,
		replacement: "$1=***"
	},
	{
		reg: /\b(conversationid|connectionid|clientid|sessionid)=([^\s,}\]'"]+)/gi,
		replacement: "$1=***"
	},
	{
		reg: /\b(appid|app_id)=([^\s,}\]'"]+)/gi,
		replacement: "$1=***"
	},
	{
		reg: /\b(userid|user_id)=([^\s,}\]'"]+)/gi,
		replacement: "$1=***"
	},
	{
		reg: /(https?:\/\/)[^\s,}\]'"]+/gi,
		replacement: "$1***"
	},
	{
		reg: /(wss?:\/\/)[^\s,}\]'"]+/gi,
		replacement: "$1***"
	}
];
function Ce(e) {
	let r = e;
	for (const { reg: A, replacement: i } of Be) r = r.replace(A, i);
	return r;
}
function me(e) {
	return r = e, pe.test(r) || function(e) {
		return Pe.test(e);
	}(e) ? {
		shouldPersist: !1,
		sanitized: e
	} : {
		shouldPersist: !0,
		sanitized: Ce(e)
	};
	var r;
}
(function(e) {
	if (!S.includes(e)) throw new Error(`log level ${e} is not available. available log levels are: ${S.join(", ")}`);
	ne.logLevel = e, ne.configured = !0;
})(H.Warning);
const Qe = (De = "Web", function(e) {
	const r = l.default.parse(/* @__PURE__ */ new Error())[1], A = r.fileName?.replace("async", "").trim() ?? "", i = T.join(...A.split(T.sep).slice(-2));
	return se(te(A, e = e ?? `${i}:${r.lineNumber}`));
}(De).useGlobalConfig()).useGlobalConfig();
var De;
ue.initialize().catch(() => {});
let ye = ce.off;
async function Ie(e, r, A = {}) {
	try {
		const { shouldPersist: i, sanitized: f } = me(e);
		if (!i) return;
		const t = function() {
			throw new Error("[AvatarKit] AvatarSDK module has not been evaluated");
		}().version, n = he.getAppId(), a = he.getUserId(), o = {
			level: r,
			ts: Date.now(),
			msg: f,
			extra: {
				...A,
				_category: "Web",
				sdk_version: t || "",
				app_id: n || "",
				user_id: a || "",
				platform: "Web",
				framework: "",
				framework_version: ""
			}
		};
		await ue.append(o);
	} catch {}
}
function Ee(e) {
	return `[AvatarKit] ${e}`;
}
const ze = {
	debug: (e, ...r) => {
		Ie(e, "info", {}).catch(() => {}), ye === ce.all && Qe.debug(Ee(e), ...r);
	},
	verbose: (e, ...r) => {
		Ie(e, "info", {}).catch(() => {}), ye === ce.all && Qe.verbose(Ee(e), ...r);
	},
	log: (e, ...r) => {
		Ie(e, "info", {}).catch(() => {}), ye === ce.all && Qe.log(Ee(e), ...r);
	},
	warn: (e, ...r) => {
		Ie(e, "warn", {}).catch(() => {}), ye !== ce.warning && ye !== ce.all || Qe.warn(Ee(e), ...r);
	},
	error: (e, ...r) => {
		const A = e + (r.length > 0 ? " " + r.map((e) => e instanceof Error ? e.message : "string" == typeof e ? e : JSON.stringify(e)).join(" ") : "");
		Ie(A, "error", {}).catch(() => {}), ye !== ce.off && Qe.error(Ee(A));
	}
}, Ze = /* @__PURE__ */ new Map(), Ge = [
	"stage",
	"op",
	"path",
	"direction",
	"backend",
	"code"
];
var Ne;
(function(e) {
	e[e.UNSPECIFIED = 0] = "UNSPECIFIED", e[e.TRACE = 1] = "TRACE", e[e.TRACE2 = 2] = "TRACE2", e[e.TRACE3 = 3] = "TRACE3", e[e.TRACE4 = 4] = "TRACE4", e[e.DEBUG = 5] = "DEBUG", e[e.DEBUG2 = 6] = "DEBUG2", e[e.DEBUG3 = 7] = "DEBUG3", e[e.DEBUG4 = 8] = "DEBUG4", e[e.INFO = 9] = "INFO", e[e.INFO2 = 10] = "INFO2", e[e.INFO3 = 11] = "INFO3", e[e.INFO4 = 12] = "INFO4", e[e.WARN = 13] = "WARN", e[e.WARN2 = 14] = "WARN2", e[e.WARN3 = 15] = "WARN3", e[e.WARN4 = 16] = "WARN4", e[e.ERROR = 17] = "ERROR", e[e.ERROR2 = 18] = "ERROR2", e[e.ERROR3 = 19] = "ERROR3", e[e.ERROR4 = 20] = "ERROR4", e[e.FATAL = 21] = "FATAL", e[e.FATAL2 = 22] = "FATAL2", e[e.FATAL3 = 23] = "FATAL3", e[e.FATAL4 = 24] = "FATAL4";
})(Ne || (Ne = {}));
var We = class {
	emit(e) {}
	enabled() {
		return !1;
	}
};
const Me = new We(), Te = Symbol.for("io.opentelemetry.js.api.logs"), Fe = globalThis;
const He = new class {
	getLogger(e, r, A) {
		return new We();
	}
}();
var je = class {
	constructor(e, r, A, i) {
		this._provider = e, this.name = r, this.version = A, this.options = i;
	}
	emit(e) {
		this._getLogger().emit(e);
	}
	enabled(e) {
		return this._getLogger().enabled(e);
	}
	_getLogger() {
		if (this._delegate) return this._delegate;
		const e = this._provider._getDelegateLogger(this.name, this.version, this.options);
		return e ? (this._delegate = e, this._delegate) : Me;
	}
}, Le = class {
	getLogger(e, r, A) {
		var i;
		return null !== (i = this._getDelegateLogger(e, r, A)) && void 0 !== i ? i : new je(this, e, r, A);
	}
	_getDelegate() {
		var e;
		return null !== (e = this._delegate) && void 0 !== e ? e : He;
	}
	_setDelegate(e) {
		this._delegate = e;
	}
	_getDelegateLogger(e, r, A) {
		var i;
		return null === (i = this._delegate) || void 0 === i ? void 0 : i.getLogger(e, r, A);
	}
};
(class e {
	constructor() {
		this._proxyLoggerProvider = new Le();
	}
	static getInstance() {
		return this._instance || (this._instance = new e()), this._instance;
	}
	setGlobalLoggerProvider(e) {
		return Fe[Te] ? this.getLoggerProvider() : (Fe[Te] = (r = 1, A = e, i = He, (e) => e === r ? A : i), this._proxyLoggerProvider._setDelegate(e), e);
		var r, A, i;
	}
	getLoggerProvider() {
		var e, r;
		return null !== (r = null === (e = Fe[Te]) || void 0 === e ? void 0 : e.call(Fe, 1)) && void 0 !== r ? r : this._proxyLoggerProvider;
	}
	getLogger(e, r, A) {
		return this.getLoggerProvider().getLogger(e, r, A);
	}
	disable() {
		delete Fe[Te], this._proxyLoggerProvider = new Le();
	}
}).getInstance();
const Ve = "1.9.1", Xe = /^(\d+)\.(\d+)\.(\d+)(-(.+))?$/;
const Ye = function(e) {
	const r = /* @__PURE__ */ new Set([e]), A = /* @__PURE__ */ new Set(), i = e.match(Xe);
	if (!i) return () => !1;
	const f = +i[1], t = +i[2], n = +i[3];
	if (null != i[4]) return function(r) {
		return r === e;
	};
	function a(e) {
		return A.add(e), !1;
	}
	function o(e) {
		return r.add(e), !0;
	}
	return function(e) {
		if (r.has(e)) return !0;
		if (A.has(e)) return !1;
		const i = e.match(Xe);
		if (!i) return a(e);
		const s = +i[1], c = +i[2], u = +i[3];
		return null != i[4] || f !== s ? a(e) : 0 === f ? t === c && n <= u ? o(e) : a(e) : t <= c ? o(e) : a(e);
	};
}(Ve), xe = Ve.split(".")[0], Oe = Symbol.for(`opentelemetry.js.api.${xe}`), Ue = "object" == typeof globalThis ? globalThis : "object" == typeof self ? self : "object" == typeof window ? window : "object" == typeof global ? global : {};
function Se(e, r, A, i = !1) {
	var f;
	const t = Ue[Oe] = null !== (f = Ue[Oe]) && void 0 !== f ? f : { version: Ve };
	if (!i && t[e]) {
		const r = /* @__PURE__ */ new Error(`@opentelemetry/api: Attempted duplicate registration of API: ${e}`);
		return A.error(r.stack || r.message), !1;
	}
	if ("1.9.1" !== t.version) {
		const r = /* @__PURE__ */ new Error(`@opentelemetry/api: Registration of version v${t.version} for ${e} does not match previously registered API v${Ve}`);
		return A.error(r.stack || r.message), !1;
	}
	return t[e] = r, A.debug(`@opentelemetry/api: Registered a global for ${e} v${Ve}.`), !0;
}
function Je(e) {
	var r, A;
	const i = null === (r = Ue[Oe]) || void 0 === r ? void 0 : r.version;
	if (i && Ye(i)) return null === (A = Ue[Oe]) || void 0 === A ? void 0 : A[e];
}
function Ke(e, r) {
	r.debug(`@opentelemetry/api: Unregistering a global for ${e} v${Ve}.`);
	const A = Ue[Oe];
	A && delete A[e];
}
var qe, _e = class {
	constructor(e) {
		this._namespace = e.namespace || "DiagComponentLogger";
	}
	debug(...e) {
		return $e("debug", this._namespace, e);
	}
	error(...e) {
		return $e("error", this._namespace, e);
	}
	info(...e) {
		return $e("info", this._namespace, e);
	}
	warn(...e) {
		return $e("warn", this._namespace, e);
	}
	verbose(...e) {
		return $e("verbose", this._namespace, e);
	}
};
function $e(e, r, A) {
	const i = Je("diag");
	if (i) return i[e](r, ...A);
}
(function(e) {
	e[e.NONE = 0] = "NONE", e[e.ERROR = 30] = "ERROR", e[e.WARN = 50] = "WARN", e[e.INFO = 60] = "INFO", e[e.DEBUG = 70] = "DEBUG", e[e.VERBOSE = 80] = "VERBOSE", e[e.ALL = 9999] = "ALL";
})(qe || (qe = {}));
var er = class e {
	static instance() {
		return this._instance || (this._instance = new e()), this._instance;
	}
	constructor() {
		function e(e) {
			return function(...r) {
				const A = Je("diag");
				if (A) return A[e](...r);
			};
		}
		const r = this;
		r.setLogger = (e, A = { logLevel: qe.INFO }) => {
			var i, f, t;
			if (e === r) {
				const e = /* @__PURE__ */ new Error("Cannot use diag as the logger for itself. Please use a DiagLogger implementation like ConsoleDiagLogger or a custom implementation");
				return r.error(null !== (i = e.stack) && void 0 !== i ? i : e.message), !1;
			}
			"number" == typeof A && (A = { logLevel: A });
			const n = Je("diag"), a = function(e, r) {
				function A(A, i) {
					const f = r[A];
					return "function" == typeof f && e >= i ? f.bind(r) : function() {};
				}
				return e < qe.NONE ? e = qe.NONE : e > qe.ALL && (e = qe.ALL), r = r || {}, {
					error: A("error", qe.ERROR),
					warn: A("warn", qe.WARN),
					info: A("info", qe.INFO),
					debug: A("debug", qe.DEBUG),
					verbose: A("verbose", qe.VERBOSE)
				};
			}(null !== (f = A.logLevel) && void 0 !== f ? f : qe.INFO, e);
			if (n && !A.suppressOverrideMessage) {
				const e = null !== (t = (/* @__PURE__ */ new Error()).stack) && void 0 !== t ? t : "<failed to generate stacktrace>";
				n.warn(`Current logger will be overwritten from ${e}`), a.warn(`Current logger will overwrite one already registered from ${e}`);
			}
			return Se("diag", a, r, !0);
		}, r.disable = () => {
			Ke("diag", r);
		}, r.createComponentLogger = (e) => new _e(e), r.verbose = e("verbose"), r.debug = e("debug"), r.info = e("info"), r.warn = e("warn"), r.error = e("error");
	}
}, rr = class {}, Ar = class {
	addCallback(e) {}
	removeCallback(e) {}
};
const ir = new class {
	constructor() {}
	createGauge(e, r) {
		return tr;
	}
	createHistogram(e, r) {
		return nr;
	}
	createCounter(e, r) {
		return fr;
	}
	createUpDownCounter(e, r) {
		return ar;
	}
	createObservableGauge(e, r) {
		return sr;
	}
	createObservableCounter(e, r) {
		return or;
	}
	createObservableUpDownCounter(e, r) {
		return cr;
	}
	addBatchObservableCallback(e, r) {}
	removeBatchObservableCallback(e) {}
}(), fr = new class extends rr {
	add(e, r) {}
}(), tr = new class extends rr {
	record(e, r) {}
}(), nr = new class extends rr {
	record(e, r) {}
}(), ar = new class extends rr {
	add(e, r) {}
}(), or = new class extends Ar {}(), sr = new class extends Ar {}(), cr = new class extends Ar {}();
const ur = new class {
	getMeter(e, r, A) {
		return ir;
	}
}(), br = "metrics";
(class e {
	constructor() {}
	static getInstance() {
		return this._instance || (this._instance = new e()), this._instance;
	}
	setGlobalMeterProvider(e) {
		return Se(br, e, er.instance());
	}
	getMeterProvider() {
		return Je(br) || ur;
	}
	getMeter(e, r, A) {
		return this.getMeterProvider().getMeter(e, r, A);
	}
	disable() {
		Ke(br, er.instance());
	}
}).getInstance();
const vr = "events";
const dr = new class {
	db = null;
	initPromise = null;
	initialize() {
		return this.db ? Promise.resolve() : (this.initPromise || (this.initPromise = new Promise((e, r) => {
			const A = indexedDB.open("avatarkit_events", 1);
			A.onerror = () => r(/* @__PURE__ */ new Error("Failed to open avatarkit_events")), A.onsuccess = () => {
				this.db = A.result, e();
			}, A.onupgradeneeded = (e) => {
				const r = e.target.result;
				r.objectStoreNames.contains(vr) || r.createObjectStore(vr, {
					keyPath: "id",
					autoIncrement: !0
				});
			};
		})), this.initPromise);
	}
	async add(e) {
		if (this.db || await this.initialize(), !this.db) throw new Error("event-store not available");
		return new Promise((r, A) => {
			const i = this.db.transaction([vr], "readwrite").objectStore(vr).add(e);
			i.onsuccess = () => r(i.result), i.onerror = () => A(/* @__PURE__ */ new Error("event-store add failed"));
		});
	}
	async takeIfExists(e) {
		const r = /* @__PURE__ */ new Set();
		return 0 === e.length ? r : (this.db || await this.initialize(), this.db ? new Promise((A) => {
			const i = this.db.transaction([vr], "readwrite"), f = i.objectStore(vr);
			let t = e.length;
			const n = () => {
				0 === --t && A(r);
			};
			for (const a of e) {
				const e = f.get(a);
				e.onsuccess = () => {
					void 0 !== e.result && (r.add(a), f.delete(a)), n();
				}, e.onerror = () => n();
			}
			i.onerror = () => {
				ze.warn("[event-store] takeIfExists tx failed"), A(r);
			};
		}) : r);
	}
	async getAll() {
		return this.db || await this.initialize(), this.db ? new Promise((e) => {
			const r = this.db.transaction([vr], "readonly").objectStore(vr).getAll();
			r.onsuccess = () => e(r.result || []), r.onerror = () => {
				ze.warn("[event-store] getAll failed"), e([]);
			};
		}) : [];
	}
}();
async function wr(e, r, A) {
	const i = performance.now();
	let f, t, n = "transport_error";
	try {
		const i = await fetch("https://global.spatialwalk.top/bootstrap", {
			method: "POST",
			body: JSON.stringify({
				app_id: e.appId,
				sdk_version: e.sdkVersion,
				region: e.region ?? "auto",
				platform: e.platform ?? "web"
			}),
			cache: "no-store",
			signal: r
		});
		f = i.status, A?.(), n = "response_body_error";
		const t = await i.text();
		if (!i.ok) throw n = void 0, /* @__PURE__ */ new Error(`bootstrap HTTP ${i.status}`);
		return n = "response_decode_error", JSON.parse(t);
	} catch (a) {
		throw t = r?.aborted ? "cancelled" : n, a;
	} finally {
		(function(e) {
			const { operation: r, method: A, durationMs: i, statusCode: f, serverAddress: t, errorType: n } = e, a = {
				"http.request.method": A,
				operation: r || "_OTHER"
			};
			t && (a["server.address"] = t), "number" == typeof f ? a["http.response.status_code"] = f : a["error.type"] = "transport_error", n && (a["error.type"] = n);
		})({
			operation: "/bootstrap",
			method: "POST",
			durationMs: Math.round(performance.now() - i),
			statusCode: f,
			serverAddress: "global.spatialwalk.top",
			errorType: t
		});
	}
}
const hr = new class {
	localBase = Date.now();
	serverBase = null;
	monoAtCalibrate = performance.now();
	calibrated = !1;
	appId = "";
	sdkVersion = "";
	platform = "web";
	timer = null;
	visibilityHandler = null;
	syncing = !1;
	readyCallbacks = [];
	isReady() {
		return this.calibrated;
	}
	onReady(e) {
		this.calibrated ? e() : this.readyCallbacks.push(e);
	}
	fireReady() {
		const e = this.readyCallbacks;
		this.readyCallbacks = [];
		for (const r of e) try {
			r();
		} catch {}
	}
	localNow() {
		return this.localAt(performance.now());
	}
	serverNow() {
		return this.serverAt(performance.now());
	}
	__setBaselineForTest(e) {
		this.localBase = e.localBase, this.serverBase = e.serverBase, this.monoAtCalibrate = e.monoAtCalibrate, this.calibrated = e.calibrated ?? !0;
	}
	localAt(e) {
		return Math.round(this.localBase + (e - this.monoAtCalibrate));
	}
	serverAt(e) {
		return null === this.serverBase ? null : Math.round(this.serverBase + (e - this.monoAtCalibrate));
	}
	timelineNow() {
		return this.serverNow() ?? this.localNow();
	}
	resolveMono(e) {
		const r = e - this.monoAtCalibrate, A = this.serverBase ?? this.localBase;
		return Math.round(A + r);
	}
	start(e) {
		this.appId = e.appId, this.sdkVersion = e.sdkVersion, this.calibrate(), null === this.timer && (this.timer = setInterval(() => {
			this.calibrate();
		}, 12e5)), null === this.visibilityHandler && "undefined" != typeof document && (this.visibilityHandler = () => {
			"visible" === document.visibilityState && this.calibrate();
		}, document.addEventListener("visibilitychange", this.visibilityHandler));
	}
	async calibrate() {
		if (!this.syncing) {
			this.syncing = !0;
			try {
				const e = [];
				for (let r = 0; r < 3; r++) {
					const r = await this.probe();
					r && e.push(r);
				}
				if (e.length > 0) {
					const r = e.reduce((e, r) => r.rttNet < e.rttNet ? r : e), A = !this.calibrated;
					this.serverBase = r.serverBase, this.localBase = r.localBase, this.monoAtCalibrate = r.monoAtCalibrate, this.calibrated = !0, A && this.fireReady(), function(e, r, A = {}) {}("time_calibrated", Math.round(r.rttNet), { has_server: !0 });
					return;
				}
				if (this.calibrated) return void ze.log("[ClockSync] recalibrate got no server time, keeping previous baseline");
				this.localBase = Date.now(), this.monoAtCalibrate = performance.now(), this.serverBase = null, this.calibrated = !0, this.fireReady(), Tr("time_calibrated", "info", { has_server: !1 });
			} finally {
				this.syncing = !1;
			}
		}
	}
	async probe() {
		const e = new AbortController(), r = setTimeout(() => e.abort(), 5e3);
		try {
			let r = 0, A = 0;
			const i = performance.now(), f = (await wr({
				appId: this.appId,
				sdkVersion: this.sdkVersion,
				region: "auto",
				platform: this.platform
			}, e.signal, () => {
				r = performance.now(), A = Date.now();
			}))?.time_sync;
			if (!f || "number" != typeof f.server_receive_ms || "number" != typeof f.server_send_ms) return null;
			const t = r - i - (f.server_send_ms - f.server_receive_ms), n = f.server_send_ms + t / 2;
			return {
				rttNet: Math.max(0, t),
				serverBase: n,
				monoAtCalibrate: r,
				localBase: A
			};
		} catch {
			return null;
		} finally {
			clearTimeout(r);
		}
	}
	cleanup() {
		null !== this.timer && (clearInterval(this.timer), this.timer = null), null !== this.visibilityHandler && "undefined" != typeof document && (document.removeEventListener("visibilitychange", this.visibilityHandler), this.visibilityHandler = null);
	}
}(), Pr = "__mark";
function pr(e) {
	return Br(e);
}
function Br(e) {
	if ("object" == typeof (r = e) && null !== r && Pr in r) return function(e) {
		if ("mono" === e[Pr]) return hr.resolveMono(e.value);
	}(e);
	var r;
	if (Array.isArray(e)) {
		let r = null;
		for (let A = 0; A < e.length; A++) {
			const i = Br(e[A]);
			i !== e[A] && (r || (r = [...e]), r[A] = i);
		}
		return r ?? e;
	}
	if ("object" == typeof e && null !== e) {
		const r = e;
		let A = null;
		for (const [e, i] of Object.entries(r)) {
			const f = Br(i);
			f !== i && (A || (A = { ...r }), A[e] = f);
		}
		return A ?? e;
	}
	return e;
}
let Qr = null;
const Dr = [], yr = [];
function Ir(e) {
	if (null == e) return null;
	const r = typeof e;
	if ("string" === r || "number" === r || "boolean" === r) return e;
	if (Array.isArray(e)) return e.map(Ir);
	if ("object" === r) {
		const r = {};
		for (const [A, i] of Object.entries(e)) r[A] = Ir(i);
		return r;
	}
	return String(e);
}
function Zr(e, r = "info", A = {}) {
	hr.isReady() ? function(e, r, A, i) {
		A = pr(A);
		const f = hr.localAt(i), t = hr.serverAt(i);
		null !== t && (A = {
			...A,
			server_timestamp: t
		});
		dr.add({
			event: e,
			level: r,
			contents: A,
			timestamp: f
		}).then((i) => {
			({ ...A });
		}).catch((i) => {
			if (ze.warn("[OTel] event-store write failed, emitting without persistence:", i instanceof Error ? i.message : String(i)), Qr);
			else Dr.push({
				event: e,
				level: r,
				contents: A,
				timestamp: f
			});
		});
	}(e, r, A, performance.now()) : yr.push({
		event: e,
		level: r,
		contents: A,
		enqueueMono: performance.now()
	});
}
function Gr() {
	const e = {};
	try {
		if ("undefined" != typeof window && window.location) {
			const r = window.location;
			r.host && (e.host = r.host), r.hostname && (e.domain = r.hostname), r.href && (e.url = r.href), r.pathname && (e.pathname = r.pathname);
		}
		"undefined" != typeof document && document.referrer && (e.referrer = document.referrer), "undefined" != typeof navigator && (navigator.userAgent && (e.user_agent = navigator.userAgent), navigator.language && (e.locale = navigator.language)), "undefined" != typeof screen && (screen.width && (e.screen_width = screen.width), screen.height && (e.screen_height = screen.height)), "undefined" != typeof window && (window.innerWidth && (e.viewport_width = window.innerWidth), window.innerHeight && (e.viewport_height = window.innerHeight));
		const r = Intl?.DateTimeFormat?.().resolvedOptions?.().timeZone;
		r && (e.timezone = r);
	} catch {}
	return e;
}
const Nr = {
	debug: "log",
	info: "log",
	warning: "warn",
	error: "error"
}, Wr = 16384;
function Mr(e, r, A) {
	const i = function(e) {
		let r = null;
		for (const [A, i] of Object.entries(e)) "string" == typeof i && i.length > Wr && (r ??= { ...e }, r[A] = `${i.slice(0, Wr)}…(truncated, ${i.length} chars)`);
		return r ?? e;
	}(A), f = he.getSessionToken() ?? "", t = {
		session_token_suffix: f ? f.slice(-8) : "",
		connection_id: he.getConnectionId() ?? "",
		...Gr(),
		...i
	}, n = Nr[r] ?? "log", a = Object.entries(i).map(([e, r]) => `${e}=${r}`).join(", ");
	return ze[n](`[Telemetry] ${e} [${a}]`), t;
}
function Tr(e, r = "info", A = {}, i = {}) {
	if (i.rateLimit) {
		const r = function(e, r = Date.now()) {
			const A = Ze.get(e);
			if (!A) return Ze.set(e, {
				lastSent: r,
				suppressed: 0
			}), 0;
			if (r - A.lastSent < 6e4) return A.suppressed++, null;
			const i = A.suppressed;
			return A.lastSent = r, A.suppressed = 0, i;
		}(function(e, r) {
			for (const A of Ge) {
				const i = r[A];
				if (null != i && "" !== i) return `${e}|${A}=${String(i)}`;
			}
			return e;
		}(e, A));
		if (null === r) return;
		r > 0 && (A = {
			...A,
			suppressed_count: r
		});
	}
	(function(e, r, A) {
		try {
			Zr(e, r, A);
		} catch (i) {
			ze.warn("[OTel] Send failed:", i instanceof Error ? i.message : String(i));
		}
	})(e, r, Mr(e, r, A));
}
(() => {
	const e = /* @__PURE__ */ new Uint32Array(256);
	for (let r = 0; r < 256; r++) {
		let A = r << 24;
		for (let e = 0; e < 8; e++) A = 2147483648 & A ? A << 1 ^ 79764919 : A << 1;
		e[r] = A >>> 0;
	}
})();
const Fr = [
	79,
	103,
	103,
	83
];
var Hr = class {
	sampleRate = 48e3;
	opus;
	carry = /* @__PURE__ */ new Uint8Array(0);
	preSkipRemaining = 0;
	sawHead = !1;
	constructor() {
		(function() {
			const e = globalThis;
			e.Buffer || (e.Buffer = { from(e) {
				if (e instanceof Uint8Array) return e;
				if (ArrayBuffer.isView(e)) {
					const r = e, A = new Uint8Array(r.length);
					for (let e = 0; e < r.length; e++) A[e] = 255 & r[e];
					return A;
				}
				return new Uint8Array(e);
			} });
		})(), this.opus = new u.default(48e3, 1, 2049, { wasm: !1 });
	}
	decode(e, r) {
		const A = e instanceof Uint8Array ? e : new Uint8Array(e);
		let i;
		this.carry.length > 0 ? (i = new Uint8Array(this.carry.length + A.length), i.set(this.carry, 0), i.set(A, this.carry.length)) : i = A;
		const f = [];
		let t = 0;
		for (;;) {
			const e = this.parsePageAt(i, t);
			if (null === e) break;
			t = e.nextOffset;
			for (const A of e.packets) {
				const e = this.decodePacket(A);
				e.length > 0 && (f.push(e), r?.(e));
			}
		}
		return this.carry = t < i.length ? i.slice(t) : /* @__PURE__ */ new Uint8Array(0), function(e) {
			if (0 === e.length) /* @__PURE__ */ return /* @__PURE__ */ new Uint8Array(0);
			if (1 === e.length) return e[0];
			const r = e.reduce((e, r) => e + r.length, 0), A = new Uint8Array(r);
			let i = 0;
			for (const f of e) A.set(f, i), i += f.length;
			return A;
		}(f);
	}
	reset() {
		this.carry = /* @__PURE__ */ new Uint8Array(0), this.preSkipRemaining = 0, this.sawHead = !1;
	}
	destroy() {
		this.reset();
		try {
			this.opus.delete();
		} catch (e) {
			ze.warn("[Opus][Codec] Failed to delete opus decoder:", e instanceof Error ? e.message : String(e));
		}
	}
	decodePacket(e) {
		if ((r = e).length >= 8 && 79 === r[0] && 112 === r[1] && 117 === r[2] && 115 === r[3] && 72 === r[4] && 101 === r[5] && 97 === r[6] && 100 === r[7]) return this.sawHead = !0, this.preSkipRemaining = e[10] | e[11] << 8, /* @__PURE__ */ new Uint8Array(0);
		var r;
		if (function(e) {
			return e.length >= 8 && 79 === e[0] && 112 === e[1] && 117 === e[2] && 115 === e[3] && 84 === e[4] && 97 === e[5] && 103 === e[6] && 115 === e[7];
		}(e)) /* @__PURE__ */ return /* @__PURE__ */ new Uint8Array(0);
		if (!this.sawHead || 0 === e.length) /* @__PURE__ */ return /* @__PURE__ */ new Uint8Array(0);
		let A;
		try {
			A = new Uint8Array(this.opus.decode(e));
		} catch (i) {
			return ze.error("[Opus][Codec] Opus decode failed:", i instanceof Error ? i.stack || i.message : String(i)), Tr("opus_codec_failed", "error", {
				direction: "decode",
				reason: i instanceof Error ? i.message : String(i)
			}, { rateLimit: !0 }), /* @__PURE__ */ new Uint8Array(0);
		}
		if (this.preSkipRemaining > 0) {
			const e = Math.min(2 * this.preSkipRemaining, A.length);
			this.preSkipRemaining -= e / 2, A = A.subarray(e);
		}
		return A;
	}
	parsePageAt(e, r) {
		let A = r;
		for (; A + 27 <= e.length && (e[A] !== Fr[0] || e[A + 1] !== Fr[1] || e[A + 2] !== Fr[2] || e[A + 3] !== Fr[3]);) A++;
		if (A + 27 > e.length) return null;
		const i = e[A + 26], f = A + 27 + i;
		if (f > e.length) return null;
		let t = 0;
		for (let u = 0; u < i; u++) t += e[A + 27 + u];
		const n = f, a = n + t;
		if (a > e.length) return null;
		const o = [];
		let s = n, c = 0;
		for (let u = 0; u < i; u++) {
			const r = e[A + 27 + u];
			c += r, r < 255 && (o.push(e.slice(s, s + c)), s += c, c = 0);
		}
		return {
			packets: o,
			nextOffset: a
		};
	}
};
let jr = null;
const Lr = (e, r) => self.postMessage(e, r ?? []);
self.onmessage = (e) => {
	const r = e.data;
	try {
		switch (r.type) {
			case "init":
				jr?.destroy(), jr = new Hr(), Lr({ type: "ready" });
				break;
			case "decode": {
				if (!jr) return void Lr({
					type: "error",
					seq: r.seq,
					message: "decoder not initialized"
				});
				const e = [], A = [], i = jr.decode(r.ogg, (r) => {
					e.push(r.length), A.push(performance.timeOrigin + performance.now());
				});
				Lr({
					type: "pcm",
					seq: r.seq,
					pcm: i.buffer,
					segments: e,
					segmentTs: A
				}, [i.buffer]);
				break;
			}
			case "destroy": jr?.destroy(), jr = null, Lr({ type: "destroyed" });
		}
	} catch (A) {
		const e = A instanceof Error ? A.message : String(A);
		Lr({
			type: "error",
			seq: r.seq ?? -1,
			message: e
		});
	}
};
