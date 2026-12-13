var e = Object.create, r = Object.defineProperty, A = Object.getOwnPropertyDescriptor, i = Object.getOwnPropertyNames, t = Object.getPrototypeOf, f = Object.prototype.hasOwnProperty, n = (e, r) => () => (r || (e((r = { exports: {} }).exports, r), e = null), r.exports), a = (n, a, o) => (o = null != n ? e(t(n)) : {}, ((e, t, n, a) => {
	if (t && "object" == typeof t || "function" == typeof t) for (var o, s = i(t), c = 0, u = s.length; c < u; c++) o = s[c], f.call(e, o) || o === n || r(e, o, {
		get: ((e) => t[e]).bind(null, o),
		enumerable: !(a = A(t, o)) || a.enumerable
	});
	return e;
})(!a && n && n.__esModule ? o : r(o, "default", {
	value: n,
	enumerable: !0
}), n)), o = /* @__PURE__ */ n((e, r) => {
	r.exports = {};
}), s = /* @__PURE__ */ n((e, r) => {
	var A, i = (A = "undefined" != typeof document && document.currentScript ? document.currentScript.src : void 0, "undefined" != typeof __filename && (A = A || __filename), function(e = {}) {
		var r, i, t;
		r || (r = void 0 !== e ? e : {}), r.ready = new Promise(function(e, r) {
			i = e, t = r;
		});
		var f, n, a = Object.assign({}, r), s = "object" == typeof window, c = "function" == typeof importScripts, u = "";
		if ("object" == typeof process && "object" == typeof process.versions && "string" == typeof process.versions.node) {
			var l = o(), b = o();
			u = c ? b.dirname(u) + "/" : __dirname + "/", f = (e, r) => (e = e.startsWith("file://") ? new URL(e) : b.normalize(e), l.readFileSync(e, r ? void 0 : "utf8")), n = (e) => ((e = f(e, !0)).buffer || (e = new Uint8Array(e)), e), process.argv.slice(2), r.inspect = function() {
				return "[Emscripten Module object]";
			};
		} else (s || c) && (c ? u = self.location.href : "undefined" != typeof document && document.currentScript && (u = document.currentScript.src), A && (u = A), u = 0 !== u.indexOf("blob:") ? u.substr(0, u.replace(/[?#].*/, "").lastIndexOf("/") + 1) : "", f = (e) => {
			var r = new XMLHttpRequest();
			return r.open("GET", e, !1), r.send(null), r.responseText;
		}, c && (n = (e) => {
			var r = new XMLHttpRequest();
			return r.open("GET", e, !1), r.responseType = "arraybuffer", r.send(null), new Uint8Array(r.response);
		}));
		var k, g = r.print || console.log.bind(console), v = r.printErr || console.warn.bind(console);
		Object.assign(r, a), a = null, r.wasmBinary && (k = r.wasmBinary), r.noExitRuntime, "object" != typeof WebAssembly && H("no native wasm support detected");
		var d, h, w, P, p, m, B, C, Q, D, y, I = !1;
		function E() {
			var e = d.buffer;
			r.HEAP8 = h = new Int8Array(e), r.HEAP16 = P = new Int16Array(e), r.HEAP32 = m = new Int32Array(e), r.HEAPU8 = w = new Uint8Array(e), r.HEAPU16 = p = new Uint16Array(e), r.HEAPU32 = B = new Uint32Array(e), r.HEAPF32 = C = new Float32Array(e), r.HEAPF64 = y = new Float64Array(e), r.HEAP64 = Q = new BigInt64Array(e), r.HEAPU64 = D = new BigUint64Array(e);
		}
		var z, Z = [], G = [], N = [];
		function W() {
			var e = r.preRun.shift();
			Z.unshift(e);
		}
		var M = 0, T = null, F = null;
		function H(e) {
			throw r.onAbort && r.onAbort(e), v(e = "Aborted(" + e + ")"), I = !0, e = new WebAssembly.RuntimeError(e + ". Build with -sASSERTIONS for more info."), t(e), e;
		}
		var L, j, R = "opusscript_native_wasm.wasm";
		if (!R.startsWith("data:application/octet-stream;base64,")) {
			var V = R;
			R = r.locateFile ? r.locateFile(V, u) : u + V;
		}
		function X(e) {
			for (; 0 < e.length;) e.shift()(r);
		}
		function x(e) {
			this.F = e - 24, this.Z = function(e) {
				B[this.F + 4 >> 2] = e;
			}, this.W = function(e) {
				B[this.F + 8 >> 2] = e;
			}, this.K = function(e, r) {
				this.V(), this.Z(e), this.W(r);
			}, this.V = function() {
				B[this.F + 16 >> 2] = 0;
			};
		}
		function Y(e) {
			if (null === e) return "null";
			var r = typeof e;
			return "object" === r || "array" === r || "function" === r ? e.toString() : "" + e;
		}
		var S = void 0;
		function O(e) {
			for (var r = ""; w[e];) r += S[w[e++]];
			return r;
		}
		var U = {}, J = {}, K = {};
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
		function te(e, r, A) {
			function i(r) {
				(r = A(r)).length !== e.length && ie("Mismatched type converter count");
				for (var i = 0; i < e.length; ++i) fe(e[i], r[i]);
			}
			e.forEach(function(e) {
				K[e] = r;
			});
			var t = Array(r.length), f = [], n = 0;
			r.forEach((e, r) => {
				J.hasOwnProperty(e) ? t[r] = J[e] : (f.push(e), U.hasOwnProperty(e) || (U[e] = []), U[e].push(() => {
					t[r] = J[e], ++n === f.length && i(t);
				}));
			}), 0 === f.length && i(t);
		}
		function fe(e, r, A = {}) {
			if (!("argPackAdvance" in r)) throw new TypeError("registerType registeredInstance requires argPackAdvance");
			var i = r.name;
			if (e || re("type \"" + i + "\" must have a positive integer typeid pointer"), J.hasOwnProperty(e)) {
				if (A.ia) return;
				re("Cannot register type '" + i + "' twice");
			}
			J[e] = r, delete K[e], U.hasOwnProperty(e) && (r = U[e], delete U[e], r.forEach((e) => e()));
		}
		function ne(e, r, A) {
			switch (r) {
				case 0: return A ? function(e) {
					return h[e];
				} : function(e) {
					return w[e];
				};
				case 1: return A ? function(e) {
					return P[e >> 1];
				} : function(e) {
					return p[e >> 1];
				};
				case 2: return A ? function(e) {
					return m[e >> 2];
				} : function(e) {
					return B[e >> 2];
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
		function le(e, r, A) {
			return r === A ? e : void 0 === A.L || null === (e = le(e, r, A.L)) ? null : A.fa(e);
		}
		var be = {}, ke = [];
		function ge() {
			for (; ke.length;) {
				var e = ke.pop();
				e.C.R = !1, e.delete();
			}
		}
		var ve = void 0, de = {};
		function he(e, r) {
			return r.G && r.F || ie("makeClassHandle requires ptr and ptrType"), !!r.J != !!r.I && ie("Both smartPtrType and smartPtr must be specified"), r.count = { value: 1 }, we(Object.create(e, { C: { value: r } }));
		}
		function we(e) {
			return "undefined" == typeof FinalizationRegistry ? (we = (e) => e, e) : (se = new FinalizationRegistry((e) => {
				ue(e.C);
			}), ce = (e) => {
				se.unregister(e);
			}, (we = (e) => {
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
		function me(e, r, A, i, t, f, n, a) {
			this.name = e, this.constructor = r, this.S = A, this.O = i, this.L = t, this.ga = f, this.U = n, this.fa = a, this.ka = [];
		}
		function Be(e, r, A) {
			for (; r !== A;) r.U || re("Expected null or instance of " + A.name + ", got an instance of " + r.name), e = r.U(e), r = r.L;
			return e;
		}
		function Ce(e, r) {
			return null === r ? (this.$ && re("null is not a valid " + this.name), 0) : (r.C || re("Cannot pass \"" + Y(r) + "\" as a " + this.name), r.C.F || re("Cannot pass deleted object as a pointer of type " + this.name), Be(r.C.F, r.C.G.D, this.D));
		}
		function Qe(e, r) {
			if (null === r) {
				if (this.$ && re("null is not a valid " + this.name), this.Y) {
					var A = this.la();
					return null !== e && e.push(this.O, A), A;
				}
				return 0;
			}
			if (r.C || re("Cannot pass \"" + Y(r) + "\" as a " + this.name), r.C.F || re("Cannot pass deleted object as a pointer of type " + this.name), !this.X && r.C.G.X && re("Cannot convert argument of type " + (r.C.J ? r.C.J.name : r.C.G.name) + " to parameter type " + this.name), A = Be(r.C.F, r.C.G.D, this.D), this.Y) switch (void 0 === r.C.I && re("Passing raw pointer to smart pointer is illegal"), this.oa) {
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
			return null === r ? (this.$ && re("null is not a valid " + this.name), 0) : (r.C || re("Cannot pass \"" + Y(r) + "\" as a " + this.name), r.C.F || re("Cannot pass deleted object as a pointer of type " + this.name), r.C.G.X && re("Cannot convert argument of type " + r.C.G.name + " to parameter type " + this.name), Be(r.C.F, r.C.G.D, this.D));
		}
		function ye(e) {
			return this.fromWireType(m[e >> 2]);
		}
		function Ie(e, r, A, i) {
			this.name = e, this.D = r, this.$ = A, this.X = i, this.Y = !1, this.O = this.ma = this.la = this.ba = this.oa = this.ja = void 0, void 0 !== r.L ? this.toWireType = Qe : (this.toWireType = i ? Ce : De, this.M = null);
		}
		var Ee = [];
		function ze(e, r) {
			e = O(e);
			var A = Ee[r];
			return A || (r >= Ee.length && (Ee.length = r + 1), Ee[r] = A = z.get(r)), "function" != typeof A && re("unknown function pointer with signature " + e + ": " + r), A;
		}
		var Ze = void 0;
		function Ge(e) {
			var r = O(e = ir(e));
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
		function Me(e, r, A, i, t, f) {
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
			var l = o ? "destructors" : "null";
			for (c = "throwBindingError invoker fn runDestructors retType classParam".split(" "), i = [
				re,
				i,
				t,
				We,
				r[0],
				r[1]
			], a && (e += "var thisWired = classParam.toWireType(" + l + ", this);\n"), A = 0; A < n - 2; ++A) e += "var arg" + A + "Wired = argType" + A + ".toWireType(" + l + ", arg" + A + "); // " + r[A + 2].name + "\n", c.push("argType" + A), i.push(r[A + 2]);
			if (a && (u = "thisWired" + (0 < u.length ? ", " : "") + u), e += (s || f ? "var rv = " : "") + "invoker(fn" + (0 < u.length ? ", " : "") + u + ");\n", o) e += "runDestructors(destructors);\n";
			else for (A = a ? 1 : 2; A < r.length; ++A) f = 1 === A ? "thisWired" : "arg" + (A - 2) + "Wired", null !== r[A].M && (e += f + "_dtor(" + f + "); // " + r[A].name + "\n", c.push(f + "_dtor"), i.push(r[A].M));
			return s && (e += "var ret = retType.fromWireType(rv);\nreturn ret;\n"), c.push(e + "}\n"), function(e) {
				var r = Function;
				if (!(r instanceof Function)) throw new TypeError("new_ called with constructor type " + typeof r + " which is not a function");
				var A = _(r.name || "unknownFunctionName", function() {});
				return A.prototype = r.prototype, A = new A(), (e = r.apply(A, e)) instanceof Object ? e : A;
			}(c).apply(null, i);
		}
		function Te(e, r) {
			for (var A = [], i = 0; i < e; i++) A.push(B[r + 4 * i >> 2]);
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
		function Le(e, r) {
			switch (r) {
				case 2: return function(e) {
					return this.fromWireType(C[e >> 2]);
				};
				case 3: return function(e) {
					return this.fromWireType(y[e >> 3]);
				};
				default: throw new TypeError("Unknown float type: " + e);
			}
		}
		var je = "undefined" != typeof TextDecoder ? new TextDecoder("utf8") : void 0;
		function Re(e, r, A) {
			var i = r + A;
			for (A = r; e[A] && !(A >= i);) ++A;
			if (16 < A - r && e.buffer && je) return je.decode(e.subarray(r, A));
			for (i = ""; r < A;) {
				var t = e[r++];
				if (128 & t) {
					var f = 63 & e[r++];
					if (192 == (224 & t)) i += String.fromCharCode((31 & t) << 6 | f);
					else {
						var n = 63 & e[r++];
						65536 > (t = 224 == (240 & t) ? (15 & t) << 12 | f << 6 | n : (7 & t) << 18 | f << 12 | n << 6 | 63 & e[r++]) ? i += String.fromCharCode(t) : (t -= 65536, i += String.fromCharCode(55296 | t >> 10, 56320 | 1023 & t));
					}
				} else i += String.fromCharCode(t);
			}
			return i;
		}
		var Ve = "undefined" != typeof TextDecoder ? new TextDecoder("utf-16le") : void 0;
		function Xe(e, r) {
			for (var A = e >> 1, i = A + r / 2; !(A >= i) && p[A];) ++A;
			if (32 < (A <<= 1) - e && Ve) return Ve.decode(w.subarray(e, A));
			for (A = "", i = 0; !(i >= r / 2); ++i) {
				var t = P[e + 2 * i >> 1];
				if (0 == t) break;
				A += String.fromCharCode(t);
			}
			return A;
		}
		function xe(e, r, A) {
			if (void 0 === A && (A = 2147483647), 2 > A) return 0;
			var i = r;
			A = (A -= 2) < 2 * e.length ? A / 2 : e.length;
			for (var t = 0; t < A; ++t) P[r >> 1] = e.charCodeAt(t), r += 2;
			return P[r >> 1] = 0, r - i;
		}
		function Ye(e) {
			return 2 * e.length;
		}
		function Se(e, r) {
			for (var A = 0, i = ""; !(A >= r / 4);) {
				var t = m[e + 4 * A >> 2];
				if (0 == t) break;
				++A, 65536 <= t ? (t -= 65536, i += String.fromCharCode(55296 | t >> 10, 56320 | 1023 & t)) : i += String.fromCharCode(t);
			}
			return i;
		}
		function Oe(e, r, A) {
			if (void 0 === A && (A = 2147483647), 4 > A) return 0;
			var i = r;
			A = i + A - 4;
			for (var t = 0; t < e.length; ++t) {
				var f = e.charCodeAt(t);
				if (55296 <= f && 57343 >= f && (f = 65536 + ((1023 & f) << 10) | 1023 & e.charCodeAt(++t)), m[r >> 2] = f, (r += 4) + 4 > A) break;
			}
			return m[r >> 2] = 0, r - i;
		}
		function Ue(e) {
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
		S = Ke, ee = r.BindingError = $("BindingError"), Ae = r.InternalError = $("InternalError"), Pe.prototype.isAliasOf = function(e) {
			if (!(this instanceof Pe && e instanceof Pe)) return !1;
			var r = this.C.G.D, A = this.C.F, i = e.C.G.D;
			for (e = e.C.F; r.L;) A = r.U(A), r = r.L;
			for (; i.L;) e = i.U(e), i = i.L;
			return r === i && A === e;
		}, Pe.prototype.clone = function() {
			if (this.C.F || oe(this), this.C.T) return this.C.count.value += 1, this;
			var e = we, r = Object, A = r.create, i = Object.getPrototypeOf(this), t = this.C;
			return (e = e(A.call(r, i, { C: { value: {
				count: t.count,
				R: t.R,
				T: t.T,
				F: t.F,
				G: t.G,
				I: t.I,
				J: t.J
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
				return this.Y ? he(this.D.S, {
					G: this.ja,
					F: A,
					J: this,
					I: e
				}) : he(this.D.S, {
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
			if (i = this.D.ga(A), !(i = be[i])) return r.call(this);
			i = this.X ? i.ea : i.pointerType;
			var t = le(A, this.D, i.D);
			return null === t ? r.call(this) : this.Y ? he(i.D.S, {
				G: i,
				F: t,
				J: this,
				I: e
			}) : he(i.D.S, {
				G: i,
				F: t
			});
		}, Ze = r.UnboundTypeError = $("UnboundTypeError"), Fe.K.push({ value: void 0 }, { value: null }, { value: !0 }, { value: !1 }), Fe.W = Fe.K.length, r.count_emval_handles = function() {
			for (var e = 0, r = Fe.W; r < Fe.K.length; ++r) void 0 !== Fe.K[r] && ++e;
			return e;
		};
		var _e = {
			g: function(e, r, A) {
				throw new x(e).K(r, A), e;
			},
			i: function(e, r, A, i, t) {
				r = O(r), A = ae(A);
				var f = -1 != r.indexOf("u");
				f && (t = (1n << 64n) - 1n), fe(e, {
					name: r,
					fromWireType: function(e) {
						return e;
					},
					toWireType: function(e, A) {
						if ("bigint" != typeof A && "number" != typeof A) throw new TypeError("Cannot convert \"" + Y(A) + "\" to " + this.name);
						if (A < i || A > t) throw new TypeError("Passing a number \"" + Y(A) + "\" from JS side to C/C++ side to an argument of type \"" + r + "\", which is outside the valid range [" + i + ", " + t + "]!");
						return A;
					},
					argPackAdvance: 8,
					readValueFromPointer: ne(r, A, !f),
					M: null
				});
			},
			j: function(e, r, A, i, t) {
				var f = ae(A);
				fe(e, {
					name: r = O(r),
					fromWireType: function(e) {
						return !!e;
					},
					toWireType: function(e, r) {
						return r ? i : t;
					},
					argPackAdvance: 8,
					readValueFromPointer: function(e) {
						if (1 === A) var i = h;
						else if (2 === A) i = P;
						else {
							if (4 !== A) throw new TypeError("Unknown boolean type size: " + r);
							i = m;
						}
						return this.fromWireType(i[e >> f]);
					},
					M: null
				});
			},
			t: function(e, A, i, t, f, n, a, o, s, c, u, l, b) {
				u = O(u), n = ze(f, n), o && (o = ze(a, o)), c && (c = ze(s, c)), b = ze(l, b);
				var k = q(u);
				(function(e, A) {
					r.hasOwnProperty(e) ? (re("Cannot register public name '" + e + "' twice"), pe(r, e, e), r.hasOwnProperty(void 0) && re("Cannot register multiple overloads of a function with the same number of arguments (undefined)!"), r[e].H[void 0] = A) : r[e] = A;
				})(k, function() {
					Ne("Cannot construct " + u + " due to unbound types", [t]);
				}), te([
					e,
					A,
					i
				], t ? [t] : [], function(A) {
					if (A = A[0], t) var i = A.D, f = i.S;
					else f = Pe.prototype;
					A = _(k, function() {
						if (Object.getPrototypeOf(this) !== a) throw new ee("Use 'new' to construct " + u);
						if (void 0 === s.N) throw new ee(u + " has no accessible constructor");
						var e = s.N[arguments.length];
						if (void 0 === e) throw new ee("Tried to invoke ctor of " + u + " with invalid number of parameters (" + arguments.length + ") - expected (" + Object.keys(s.N).toString() + ") parameters instead!");
						return e.apply(this, arguments);
					});
					var a = Object.create(f, { constructor: { value: A } });
					A.prototype = a;
					var s = new me(u, A, a, b, i, n, o, c);
					i = new Ie(u, s, !0, !1), f = new Ie(u + "*", s, !1, !1);
					var l = new Ie(u + " const*", s, !1, !0);
					return be[e] = {
						pointerType: f,
						ea: l
					}, function(e, A) {
						r.hasOwnProperty(e) || ie("Replacing nonexistant public symbol"), r[e] = A, r[e].P = void 0;
					}(k, A), [
						i,
						f,
						l
					];
				});
			},
			l: function(e, r, A, i, t, f, n, a) {
				var o = Te(A, i);
				r = O(r), f = ze(t, f), te([], [e], function(e) {
					function i() {
						Ne("Cannot call " + t + " due to unbound types", o);
					}
					var t = (e = e[0]).name + "." + r;
					r.startsWith("@@") && (r = Symbol[r.substring(2)]);
					var s = e.D.constructor;
					return void 0 === s[r] ? (i.P = A - 1, s[r] = i) : (pe(s, r, t), s[r].H[A - 1] = i), te([], o, function(e) {
						return e = [e[0], null].concat(e.slice(1)), e = Me(t, e, null, f, n, a), void 0 === s[r].H ? (e.P = A - 1, s[r] = e) : s[r].H[A - 1] = e, [];
					}), [];
				});
			},
			s: function(e, r, A, i, t, f) {
				0 < r || H();
				var n = Te(r, A);
				t = ze(i, t), te([], [e], function(e) {
					var A = "constructor " + (e = e[0]).name;
					if (void 0 === e.D.N && (e.D.N = []), void 0 !== e.D.N[r - 1]) throw new ee("Cannot register multiple constructors with identical number of parameters (" + (r - 1) + ") for class '" + e.name + "'! Overload resolution is currently only performed using the parameter count, not actual type info!");
					return e.D.N[r - 1] = () => {
						Ne("Cannot construct " + e.name + " due to unbound types", n);
					}, te([], n, function(i) {
						return i.splice(1, 0, null), e.D.N[r - 1] = Me(A, i, null, t, f), [];
					}), [];
				});
			},
			c: function(e, r, A, i, t, f, n, a, o) {
				var s = Te(A, i);
				r = O(r), f = ze(t, f), te([], [e], function(e) {
					function i() {
						Ne("Cannot call " + t + " due to unbound types", s);
					}
					var t = (e = e[0]).name + "." + r;
					r.startsWith("@@") && (r = Symbol[r.substring(2)]), a && e.D.ka.push(r);
					var c = e.D.S, u = c[r];
					return void 0 === u || void 0 === u.H && u.className !== e.name && u.P === A - 2 ? (i.P = A - 2, i.className = e.name, c[r] = i) : (pe(c, r, t), c[r].H[A - 2] = i), te([], s, function(i) {
						return i = Me(t, i, e, f, n, o), void 0 === c[r].H ? (i.P = A - 2, c[r] = i) : c[r].H[A - 2] = i, [];
					}), [];
				});
			},
			r: function(e, r) {
				fe(e, {
					name: r = O(r),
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
				A = ae(A), fe(e, {
					name: r = O(r),
					fromWireType: function(e) {
						return e;
					},
					toWireType: function(e, r) {
						return r;
					},
					argPackAdvance: 8,
					readValueFromPointer: Le(r, A),
					M: null
				});
			},
			b: function(e, r, A, i, t) {
				r = O(r), -1 === t && (t = 4294967295), t = ae(A);
				var f = (e) => e;
				if (0 === i) {
					var n = 32 - 8 * A;
					f = (e) => e << n >>> n;
				}
				A = r.includes("unsigned") ? function(e, r) {
					return r >>> 0;
				} : function(e, r) {
					return r;
				}, fe(e, {
					name: r,
					fromWireType: f,
					toWireType: A,
					argPackAdvance: 8,
					readValueFromPointer: ne(r, t, 0 !== i),
					M: null
				});
			},
			a: function(e, r, A) {
				function i(e) {
					e >>= 2;
					var r = B;
					return new t(r.buffer, r[e + 1], r[e]);
				}
				var t = [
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
				fe(e, {
					name: A = O(A),
					fromWireType: i,
					argPackAdvance: 8,
					readValueFromPointer: i
				}, { ia: !0 });
			},
			e: function(e, r) {
				var A = "std::string" === (r = O(r));
				fe(e, {
					name: r,
					fromWireType: function(e) {
						var r = B[e >> 2], i = e + 4;
						if (A) for (var t = i, f = 0; f <= r; ++f) {
							var n = i + f;
							if (f == r || 0 == w[n]) {
								if (t = t ? Re(w, t, n - t) : "", void 0 === a) var a = t;
								else a += String.fromCharCode(0), a += t;
								t = n + 1;
							}
						}
						else {
							for (a = Array(r), f = 0; f < r; ++f) a[f] = String.fromCharCode(w[i + f]);
							a = a.join("");
						}
						return Ar(e), a;
					},
					toWireType: function(e, r) {
						r instanceof ArrayBuffer && (r = new Uint8Array(r));
						var i, t, f = "string" == typeof r;
						if (f || r instanceof Uint8Array || r instanceof Uint8ClampedArray || r instanceof Int8Array || re("Cannot pass non-string to std::string"), A && f) for (i = t = 0; i < r.length; ++i) {
							var n = r.charCodeAt(i);
							127 >= n ? t++ : 2047 >= n ? t += 2 : 55296 <= n && 57343 >= n ? (t += 4, ++i) : t += 3;
						}
						else t = r.length;
						if (n = (t = rr(4 + (i = t) + 1)) + 4, B[t >> 2] = i, A && f) {
							if (f = n, n = i + 1, i = w, 0 < n) {
								n = f + n - 1;
								for (var a = 0; a < r.length; ++a) {
									var o = r.charCodeAt(a);
									if (55296 <= o && 57343 >= o && (o = 65536 + ((1023 & o) << 10) | 1023 & r.charCodeAt(++a)), 127 >= o) {
										if (f >= n) break;
										i[f++] = o;
									} else {
										if (2047 >= o) {
											if (f + 1 >= n) break;
											i[f++] = 192 | o >> 6;
										} else {
											if (65535 >= o) {
												if (f + 2 >= n) break;
												i[f++] = 224 | o >> 12;
											} else {
												if (f + 3 >= n) break;
												i[f++] = 240 | o >> 18, i[f++] = 128 | o >> 12 & 63;
											}
											i[f++] = 128 | o >> 6 & 63;
										}
										i[f++] = 128 | 63 & o;
									}
								}
								i[f] = 0;
							}
						} else if (f) for (f = 0; f < i; ++f) 255 < (a = r.charCodeAt(f)) && (Ar(n), re("String has UTF-16 code units that do not fit in 8 bits")), w[n + f] = a;
						else for (f = 0; f < i; ++f) w[n + f] = r[f];
						return null !== e && e.push(Ar, t), t;
					},
					argPackAdvance: 8,
					readValueFromPointer: ye,
					M: function(e) {
						Ar(e);
					}
				});
			},
			d: function(e, r, A) {
				if (A = O(A), 2 === r) var i = Xe, t = xe, f = Ye, n = () => p, a = 1;
				else 4 === r && (i = Se, t = Oe, f = Ue, n = () => B, a = 2);
				fe(e, {
					name: A,
					fromWireType: function(e) {
						for (var A, t = B[e >> 2], f = n(), o = e + 4, s = 0; s <= t; ++s) {
							var c = e + 4 + s * r;
							s != t && 0 != f[c >> a] || (o = i(o, c - o), void 0 === A ? A = o : (A += String.fromCharCode(0), A += o), o = c + r);
						}
						return Ar(e), A;
					},
					toWireType: function(e, i) {
						"string" != typeof i && re("Cannot pass non-string to C++ string type " + A);
						var n = f(i), o = rr(4 + n + r);
						return B[o >> 2] = n >> a, t(i, o + 4, n + r), null !== e && e.push(Ar, o), o;
					},
					argPackAdvance: 8,
					readValueFromPointer: ye,
					M: function(e) {
						Ar(e);
					}
				});
			},
			k: function(e, r) {
				fe(e, {
					pa: !0,
					name: r = O(r),
					argPackAdvance: 0,
					fromWireType: function() {},
					toWireType: function() {}
				});
			},
			f: function() {
				H("");
			},
			q: function(e, r, A) {
				w.copyWithin(e, r, r + A);
			},
			m: function(e) {
				var r = w.length;
				if (2147483648 < (e >>>= 0)) return !1;
				for (var A = 1; 4 >= A; A *= 2) {
					var i = r * (1 + .2 / A);
					i = Math.min(i, e + 100663296);
					var t = Math, f = t.min;
					i = Math.max(e, i), i += (65536 - i % 65536) % 65536;
					e: {
						var n = d.buffer;
						try {
							d.grow(f.call(t, 2147483648, i) - n.byteLength + 65535 >>> 16), E();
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
				for (var t = 0, f = 0; f < A; f++) {
					var n = B[r >> 2], a = B[r + 4 >> 2];
					r += 8;
					for (var o = 0; o < a; o++) {
						var s = w[n + o], c = Je[e];
						0 === s || 10 === s ? ((1 === e ? g : v)(Re(c, 0)), c.length = 0) : c.push(s);
					}
					t += a;
				}
				return B[i >> 2] = t, 0;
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
				v("Module.instantiateWasm callback failed with error: " + i), t(i);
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
						} catch (f) {
							H(f);
						}
						A = void 0;
					}
					var i = new WebAssembly.Module(A), t = new WebAssembly.Instance(i, e);
				} catch (f) {
					throw e = f.toString(), v("failed to compile wasm module: " + e), (e.includes("imported Memory") || e.includes("memory import")) && v("Memory size incompatibility issues may be due to changing INITIAL_MEMORY at runtime to something too large. Use ALLOW_MEMORY_GROWTH to allow any size memory (and also make sure not to set INITIAL_MEMORY at runtime to something smaller than it was at compile time)."), f;
				}
				return [t, i];
			}(A), e(A[0]);
		}();
		r._opus_strerror = $e.w;
		var er, rr = r._malloc = $e.x, Ar = r._free = $e.y, ir = r.___getTypeName = $e.A;
		function tr() {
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
					h[0 | e] = r;
					break;
				case "i16":
					P[e >> 1] = r;
					break;
				case "i32":
					m[e >> 2] = r;
					break;
				case "i64":
					j = [r >>> 0, (L = r, 1 <= +Math.abs(L) ? 0 < L ? (0 | Math.min(+Math.floor(L / 4294967296), 4294967295)) >>> 0 : ~~+Math.ceil((L - +(~~L >>> 0)) / 4294967296) >>> 0 : 0)], m[e >> 2] = j[0], m[e + 4 >> 2] = j[1];
					break;
				case "float":
					C[e >> 2] = r;
					break;
				case "double":
					y[e >> 3] = r;
					break;
				case "*":
					B[e >> 2] = r;
					break;
				default: H("invalid type for setValue: " + A);
			}
		}, r.getValue = function(e, r = "i8") {
			switch (r.endsWith("*") && (r = "*"), r) {
				case "i1":
				case "i8": return h[0 | e];
				case "i16": return P[e >> 1];
				case "i32": return m[e >> 2];
				case "i64": return Q[e >> 3];
				case "float": return C[e >> 2];
				case "double": return y[e >> 3];
				case "*": return B[e >> 2];
				default: H("invalid type for getValue: " + r);
			}
		}, F = function e() {
			er || tr(), er || (F = e);
		}, r.preInit) for ("function" == typeof r.preInit && (r.preInit = [r.preInit]); 0 < r.preInit.length;) r.preInit.pop()();
		return tr(), e;
	});
	"object" == typeof e && "object" == typeof r ? r.exports = i : "function" == typeof define && define.amd ? define([], function() {
		return i;
	}) : "object" == typeof e && (e.Module = i);
}), c = /* @__PURE__ */ n((e, r) => {
	var A, i = (A = "undefined" != typeof document && document.currentScript ? document.currentScript.src : void 0, "undefined" != typeof __filename && (A = A || __filename), function(e = {}) {
		var r, i, t;
		r || (r = void 0 !== e ? e : {}), r.ready = new Promise(function(e, r) {
			i = e, t = r;
		});
		var f, n, a = Object.assign({}, r), s = "object" == typeof window, c = "function" == typeof importScripts, u = "object" == typeof process && "object" == typeof process.versions && "string" == typeof process.versions.node, l = "";
		if (u) {
			var b = o(), k = o();
			l = c ? k.dirname(l) + "/" : __dirname + "/", f = (e, r) => {
				var A = tr(e);
				return A ? r ? A : A.toString() : (e = e.startsWith("file://") ? new URL(e) : k.normalize(e), b.readFileSync(e, r ? void 0 : "utf8"));
			}, n = (e) => ((e = f(e, !0)).buffer || (e = new Uint8Array(e)), e), process.argv.slice(2), r.inspect = function() {
				return "[Emscripten Module object]";
			};
		} else (s || c) && (c ? l = self.location.href : "undefined" != typeof document && document.currentScript && (l = document.currentScript.src), A && (l = A), l = 0 !== l.indexOf("blob:") ? l.substr(0, l.replace(/[?#].*/, "").lastIndexOf("/") + 1) : "", f = (e) => {
			try {
				var r = new XMLHttpRequest();
				return r.open("GET", e, !1), r.send(null), r.responseText;
			} catch (t) {
				if (e = tr(e)) {
					r = [];
					for (var A = 0; A < e.length; A++) {
						var i = e[A];
						255 < i && (i &= 255), r.push(String.fromCharCode(i));
					}
					return r.join("");
				}
				throw t;
			}
		}, c && (n = (e) => {
			try {
				var r = new XMLHttpRequest();
				return r.open("GET", e, !1), r.responseType = "arraybuffer", r.send(null), new Uint8Array(r.response);
			} catch (A) {
				if (e = tr(e)) return e;
				throw A;
			}
		}));
		var g, v = r.print || console.log.bind(console), d = r.printErr || console.warn.bind(console);
		function h() {}
		function w(e) {
			this.exports = function(e) {
				for (var r, A = /* @__PURE__ */ new Uint8Array(123), i = 25; i >= 0; --i) A[48 + i] = 52 + i, A[65 + i] = i, A[97 + i] = 26 + i;
				function t(e, r, i) {
					for (var t, f, n = 0, a = r, o = i.length, s = r + (3 * o >> 2) - ("=" == i[o - 2]) - ("=" == i[o - 1]); n < o; n += 4) t = A[i.charCodeAt(n + 1)], f = A[i.charCodeAt(n + 2)], e[a++] = A[i.charCodeAt(n)] << 2 | t >> 4, a < s && (e[a++] = t << 4 | f >> 2), a < s && (e[a++] = f << 6 | A[i.charCodeAt(n + 3)]);
				}
				A[43] = 62, A[47] = 63;
				var f = /* @__PURE__ */ new ArrayBuffer(16), n = new Int32Array(f);
				new Float32Array(f);
				var a = new Float64Array(f);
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
				function l() {
					throw new Error("abort");
				}
				return function(e) {
					var A = e.a, i = A.a, f = i.buffer;
					i.grow = function(e) {
						e |= 0;
						var A = 0 | qA(), t = A + e | 0;
						if (A < t && t < 65536) {
							var o = new ArrayBuffer(w(t, 65536));
							new Int8Array(o).set(n), n = new Int8Array(o), a = new Int16Array(o), b = new Int32Array(o), k = new Uint8Array(o), g = new Uint16Array(o), v = new Uint32Array(o), d = new Float32Array(o), h = new Float64Array(o), f = o, i.buffer = f, r = k;
						}
						return A;
					};
					var n = new Int8Array(f), a = new Int16Array(f), b = new Int32Array(f), k = new Uint8Array(f), g = new Uint16Array(f), v = new Uint32Array(f), d = new Float32Array(f), h = new Float64Array(f), w = Math.imul, P = Math.fround, p = Math.abs, m = Math.clz32, B = Math.floor, C = Math.ceil, Q = Math.sqrt, D = A.b, y = A.c, I = A.d, E = A.e, z = A.f, Z = A.g, G = A.h, N = A.i, W = A.j, M = A.k, T = A.l, F = A.m, H = A.n, L = A.o, j = A.p, R = A.q, V = A.r, X = A.s, x = A.t, Y = A.u, S = 126e3, O = 0;
					function U(e, r, A, i, t, f) {
						var o, s, c = 0, u = 0, v = 0, B = 0, C = 0, D = 0, y = P(0), I = 0, E = 0, z = 0, Z = 0, G = 0, N = 0, W = 0, M = 0, T = 0, F = 0, H = P(0), L = 0, j = P(0), R = 0, V = 0, X = 0, x = 0, Y = 0, U = 0, J = 0, K = 0, _ = 0, $ = 0, ee = 0, re = P(0), Ae = 0, ie = 0, te = 0, fe = 0, ne = 0, ae = 0, oe = 0, se = P(0), ce = P(0), le = 0, be = 0, ke = 0, de = 0, he = 0, we = 0, Pe = 0, pe = 0, me = 0, Be = P(0), Ce = 0, Qe = P(0), Ie = 0, ze = P(0), Ze = 0, Ge = 0, Ne = 0, We = 0, Me = 0, Te = 0, He = 0, je = P(0), Re = 0, Ve = 0, Xe = 0, xe = P(0), Ye = 0, Se = 0, Oe = 0, qe = 0, $e = 0, er = 0, Ar = 0, ir = 0, tr = 0, fr = 0, nr = P(0), ar = 0;
						if (S = o = S - 13584 | 0, b[o + 40 >> 2] = 0, b[o + 44 >> 2] = 0, b[o + 32 >> 2] = 0, b[o + 36 >> 2] = 0, c = b[e + 4620 >> 2], n[e + 4770 | 0] = 3 & c, b[e + 4620 >> 2] = c + 1, W = b[e + 4592 >> 2], z = b[e + 4584 >> 2], S = c = S - 32 | 0, M = b[e + 28 >> 2]) {
							e: if ((0 | (u = 262144 - ((E = b[e + 24 >> 2]) << 10) | 0)) <= 262143) {
								if (D = u >> 16, u &= 64512) {
									if (v = w(I = D + 1 | 0, 12) + 16496 | 0, C = b[v >> 2], u >>> 0 >= 32768) {
										u = u << 16 >> 16, T = b[v + 8 >> 2], Z = w(D, 12) + 16496 | 0, N = T - b[Z + 8 >> 2] | 0, b[c + 24 >> 2] = (w(u, N >> 16) + T | 0) + (w(u, 65535 & N) >> 16), T = (v = b[v + 4 >> 2]) - b[Z + 4 >> 2] | 0, b[c + 20 >> 2] = (w(u, T >> 16) + v | 0) + (w(u, 65535 & T) >> 16), v = C - b[Z >> 2] | 0, b[c + 16 >> 2] = (C + w(u, v >> 16) | 0) + (w(u, 65535 & v) >> 16), I = (C = b[4 + (v = 16560 + (I << 3) | 0) >> 2]) - b[4 + (D = 16560 + (D << 3) | 0) >> 2] | 0, b[c + 12 >> 2] = (w(u, I >> 16) + C | 0) + (w(u, 65535 & I) >> 16), D = (v = b[v >> 2]) - b[D >> 2] | 0, b[c + 8 >> 2] = (w(u, D >> 16) + v | 0) + (w(u, 65535 & D) >> 16);
										break e;
									}
									Z = w(D, 12) + 16496 | 0, T = b[Z + 8 >> 2], N = b[v + 8 >> 2] - T | 0, b[c + 24 >> 2] = w(u, N >> 16) + T + (w(u, 65535 & N) >>> 16), T = (N = b[v + 4 >> 2]) - (v = b[Z + 4 >> 2]) | 0, b[c + 20 >> 2] = w(u, T >> 16) + v + (w(u, 65535 & T) >>> 16), C = C - (v = b[Z >> 2]) | 0, b[c + 16 >> 2] = w(u, C >> 16) + v + (w(u, 65535 & C) >>> 16), v = 16560 + (I << 3) | 0, C = b[4 + (D = 16560 + (D << 3) | 0) >> 2], I = b[v + 4 >> 2] - C | 0, b[c + 12 >> 2] = w(u, I >> 16) + C + (w(u, 65535 & I) >>> 16), D = b[D >> 2], v = b[v >> 2] - D | 0, b[c + 8 >> 2] = w(u, v >> 16) + D + (w(u, 65535 & v) >>> 16);
									break e;
								}
								u = w(D, 12) + 16496 | 0, b[c + 24 >> 2] = b[u + 8 >> 2], v = b[u + 4 >> 2], b[c + 16 >> 2] = b[u >> 2], b[c + 20 >> 2] = v, D = b[4 + (u = 16560 + (D << 3) | 0) >> 2], b[c + 8 >> 2] = b[u >> 2], b[c + 12 >> 2] = D;
							} else b[c + 24 >> 2] = b[4138], u = b[4137], b[c + 16 >> 2] = b[4136], b[c + 20 >> 2] = u, u = b[4149], b[c + 8 >> 2] = b[4148], b[c + 12 >> 2] = u;
							if (u = (0 | (u = E + M | 0)) > 0 ? u : 0, b[e + 24 >> 2] = (0 | u) >= 256 ? 256 : u, D = 0, (0 | z) > 0) for (Z = e + 5098 | 0, M = 16383 & (u = 0 - b[c + 12 >> 2] | 0), T = 16383 & (v = 0 - b[c + 8 >> 2] | 0), N = u << 2 >> 16, Y = v << 2 >> 16, C = b[e + 20 >> 2], E = b[e + 16 >> 2]; U = C, u = a[(X = D << 1) + Z >> 1], v = b[c + 16 >> 2], I = 65532 & (v = (w(u, v >> 16) + E | 0) + (w(u, 65535 & v) >> 16) << 2), G = ((U + w(C = v >> 16, Y) | 0) + (w(I, Y) >> 16) | 0) + (1 + (w(C, T) + (w(I, T) >>> 16 | 0) >> 13) >> 1) | 0, b[e + 16 >> 2] = G, E = b[c + 20 >> 2], C = (w(C, N) + (w(I, N) >> 16) | 0) + (1 + (w(C, M) + (w(I, M) >>> 16 | 0) >> 13) >> 1) | 0, b[e + 20 >> 2] = C, E = G + (w(u, E >> 16) + (w(u, 65535 & E) >> 16) | 0) | 0, b[e + 16 >> 2] = E, I = b[c + 24 >> 2], C = C + ((w(u, 65535 & I) >> 16) + w(u, I >> 16) | 0) | 0, b[e + 20 >> 2] = C, u = v + 16383 >> 14, a[Z + X >> 1] = (0 | v) > 536854528 ? 32767 : (0 | u) <= -32768 ? -32768 : u, (0 | z) != (0 | (D = D + 1 | 0)););
						}
						if (S = c + 32 | 0, z = (s = e + 7180 | 0) + (Ze = W << 2) | 0, I = b[e + 4576 >> 2], D = z + ((C = w(I, 5)) << 2) | 0, !((0 | (u = b[e + 4584 >> 2])) <= 0)) {
							if (Z = 3 & (c = u)) for (v = u; d[D + ((c = v - 1 | 0) << 2) >> 2] = a[5096 + ((v << 1) + e | 0) >> 1], v = c, (0 | Z) != (0 | (B = B + 1 | 0)););
							if (!(u >>> 0 < 4)) for (v = e + 5096 | 0; d[D + ((B = c - 1 | 0) << 2) >> 2] = a[v + (c << 1) >> 1], d[D + ((Z = c - 2 | 0) << 2) >> 2] = a[v + (B << 1) >> 1], d[D + ((B = c - 3 | 0) << 2) >> 2] = a[v + (Z << 1) >> 1], d[D + ((c = c - 4 | 0) << 2) >> 2] = a[v + (B << 1) >> 1], B >>> 0 > 1;);
						}
						d[D >> 2] = d[D >> 2] + P(9.999999974752427e-7), d[(u = z + ((c = u >> 3) + C << 2) | 0) >> 2] = d[u >> 2] + P(9.999999974752427e-7), d[(u = z + (C + (c << 1) << 2) | 0) >> 2] = d[u >> 2] + P(-9.999999974752427e-7), u = z + (C + w(c, 3) << 2) | 0, d[u >> 2] = d[u >> 2] + P(-9.999999974752427e-7), d[(u = z + (C + (c << 2) << 2) | 0) >> 2] = d[u >> 2] + P(9.999999974752427e-7), u = z + w(c + I | 0, 20) | 0, d[u >> 2] = d[u >> 2] + P(9.999999974752427e-7), u = z + (C + w(c, 6) << 2) | 0, d[u >> 2] = d[u >> 2] + P(-9.999999974752427e-7), c = z + (C + w(c, 7) << 2) | 0, d[c >> 2] = d[c >> 2] + P(-9.999999974752427e-7);
						e: if (!b[e + 4680 >> 2]) {
							if (T = o + 8484 | 0, U = o + 5792 | 0, S = X = S - 1744 | 0, (0 | (C = (u = (c = b[e + 4596 >> 2]) + b[e + 4584 >> 2] | 0) + (v = b[e + 4592 >> 2]) | 0)) >= (0 | (D = b[e + 4548 >> 2]))) {
								Xr(X, u = (z + (u << 2) | 0) - (D << 2) | 0, 1, c), u = (B = (c = b[e + 4596 >> 2]) << 2) + u | 0, D = (I = b[e + 4548 >> 2]) - (c << 1) << 2, Xr(Ke(B + X | 0, u, (I << 2) - (c << 3) | 0) + D | 0, u + D | 0, 2, c), IA(c = X + 1664 | 0, X, b[e + 4548 >> 2], b[e + 4648 >> 2] + 1 | 0), y = d[X + 1664 >> 2], d[X + 1664 >> 2] = y + P(P(y * P(.0010000000474974513)) + P(1)), y = rr(u = X + 1536 | 0, c, b[e + 4648 >> 2]), d[T + 704 >> 2] = d[X + 1664 >> 2] / (y > P(1) ? y : P(1)), Qr(c = X + 1600 | 0, u, b[e + 4648 >> 2]), Vr(c, b[e + 4648 >> 2], P(.9900000095367432)), Ee(U, c, z - (v << 2) | 0, C, b[e + 4648 >> 2]);
								r: if (b[e + 4664 >> 2] | !k[e + 4765 | 0]) b[T + 228 >> 2] = 0, b[T + 232 >> 2] = 0, b[T + 236 >> 2] = 0, b[T + 240 >> 2] = 0, b[e + 10060 >> 2] = 0, n[e + 4764 | 0] = 0, a[e + 4762 >> 1] = 0;
								else {
									R = T + 228 | 0, M = e + 4762 | 0, oe = e + 4764 | 0, ie = e + 10060 | 0, C = b[e + 4544 >> 2], j = P(P(b[e + 4652 >> 2]) * P(152587890625e-16)), re = P(P(P(P(b[e + 4712 >> 2]) * P(-.10000000149011612)) * P(30517578125e-15)) + P(P(P(n[e + 4541 | 0] >> 1) * P(-.15000000596046448)) + P(P(P(P(b[e + 4532 >> 2]) * P(-.10000000149011612)) * P(.00390625)) + P(P(P(b[e + 4648 >> 2]) * P(-.004000000189989805)) + P(.6000000238418579))))), G = b[e + 4644 >> 2], N = b[e + 4580 >> 2], S = E = S - 11552 | 0;
									A: {
										i: {
											t: {
												f: {
													n: {
														a: {
															o: {
																s: {
																	c: {
																		if (!((Y = b[e + 4576 >> 2]) >>> 0 > 16 | !(1 << Y & 69888))) {
																			if ((0 | G) < 0) break c;
																			if (G >>> 0 >= 3) break s;
																			D = (le = w(N, 5) + 20 | 0) << 3, u = w(Y, le);
																			u: if (16 != (0 | Y)) if (12 != (0 | Y)) {
																				if (8 != (0 | Y)) break o;
																				if ((0 | N) <= -4) break t;
																				for (c = D; B = (E + 8896 | 0) + ((u = c - 1 | 0) << 1) | 0, y = NA(d[U + (u << 2) >> 2]), v = (0 | (v = P(p(y)) < P(2147483648) ? ~~y : -2147483648)) <= -32768 ? -32768 : v, a[B >> 1] = (0 | v) >= 32767 ? 32767 : v, v = c >>> 0 > 1, c = u, v;);
																			} else {
																				if ((0 | u) > 0) for (c = u; Z = (I = E + 2720 | 0) + ((B = c - 1 | 0) << 1) | 0, y = NA(d[U + (B << 2) >> 2]), v = (0 | (v = P(p(y)) < P(2147483648) ? ~~y : -2147483648)) <= -32768 ? -32768 : v, a[Z >> 1] = (0 | v) >= 32767 ? 32767 : v, I = I + ((c = c - 2 | 0) << 1) | 0, y = NA(d[U + (c << 2) >> 2]), v = (0 | (v = P(p(y)) < P(2147483648) ? ~~y : -2147483648)) <= -32768 ? -32768 : v, a[I >> 1] = (0 | v) >= 32767 ? 32767 : v, B >>> 0 > 1;);
																				for (b[(c = E + 8560 | 0) >> 2] = 0, b[c + 4 >> 2] = 0, b[E + 8552 >> 2] = 0, b[E + 8556 >> 2] = 0, b[E + 8544 >> 2] = 0, b[E + 8548 >> 2] = 0, I = E + 8896 | 0, L = E + 2720 | 0, S = B = S - 1936 | 0, v = b[4 + (c = $ = E + 8544 | 0) >> 2], b[B >> 2] = b[c >> 2], b[B + 4 >> 2] = v, v = b[c + 12 >> 2], b[B + 8 >> 2] = b[c + 8 >> 2], b[B + 12 >> 2] = v, he = c + 16 | 0, te = a[6256], be = a[6257], x = a[6255], ee = a[6254], ke = B + 16 | 0;;) {
																					if (sA(he, ke, L, 12504, Z = (0 | u) >= 480 ? 480 : u), (0 | Z) >= 3) for (J = b[(v = B) >> 2], c = Z; W = 32767, Pe = w(ee, J >> 16) + (w(ee, 65535 & J) >> 16) | 0, de = (J = b[v + 4 >> 2]) >> 16, pe = 65535 & J, J = b[v + 8 >> 2], me = (w(be, 65535 & J) >> 16) + w(be, J >> 16) | 0, we = (J = b[v + 12 >> 2]) >> 16, Ie = 65535 & J, Pe = (0 | (ne = ((((Pe + w(de, x) | 0) + (w(pe, x) >> 16) | 0) + me | 0) + w(we, te) | 0) + (w(Ie, te) >> 16) | 0)) <= 2097119 ? (0 | (ne = 1 + (ne >> 5) >> 1)) <= -32768 ? -32768 : ne : 32767, a[I >> 1] = Pe, ne = b[v + 16 >> 2], (0 | (ne = (((me + ((w(x, we) + (w(x, Ie) >> 16) | 0) + w(te, de) | 0) | 0) + (w(te, pe) >> 16) | 0) + w(ee, ne >> 16) | 0) + (w(ee, 65535 & ne) >> 16) | 0)) <= 2097119 && (W = (0 | (W = 1 + (ne >> 5) >> 1)) <= -32768 ? -32768 : W), v = v + 12 | 0, a[I + 2 >> 1] = W, I = I + 4 | 0, W = (0 | c) > 5, c = c - 3 | 0, W;);
																					if (!((0 | (u = u - Z | 0)) > 0)) break;
																					v = b[4 + (c = B + (Z << 2) | 0) >> 2], b[B >> 2] = b[c >> 2], b[B + 4 >> 2] = v, v = b[c + 12 >> 2], b[B + 8 >> 2] = b[c + 8 >> 2], b[B + 12 >> 2] = v, L = (Z << 1) + L | 0;
																				}
																				if (u = b[4 + (c = B + (Z << 2) | 0) >> 2], b[$ >> 2] = b[c >> 2], b[$ + 4 >> 2] = u, u = b[c + 12 >> 2], b[$ + 8 >> 2] = b[c + 8 >> 2], b[$ + 12 >> 2] = u, S = B + 1936 | 0, (0 | N) < -3) break u;
																				for (c = D; d[(E + 10176 | 0) + ((u = c - 1 | 0) << 2) >> 2] = a[(E + 8896 | 0) + (u << 1) >> 1], v = c >>> 0 > 1, c = u, v;);
																			}
																			else {
																				if ((0 | u) > 0) for (c = u; Z = (I = E + 2720 | 0) + ((B = c - 1 | 0) << 1) | 0, y = NA(d[U + (B << 2) >> 2]), v = (0 | (v = P(p(y)) < P(2147483648) ? ~~y : -2147483648)) <= -32768 ? -32768 : v, a[Z >> 1] = (0 | v) >= 32767 ? 32767 : v, I = I + ((c = c - 2 | 0) << 1) | 0, y = NA(d[U + (c << 2) >> 2]), v = (0 | (v = P(p(y)) < P(2147483648) ? ~~y : -2147483648)) <= -32768 ? -32768 : v, a[I >> 1] = (0 | v) >= 32767 ? 32767 : v, B >>> 0 > 1;);
																				if (b[E + 8544 >> 2] = 0, b[E + 8548 >> 2] = 0, Or(E + 8544 | 0, E + 8896 | 0, E + 2720 | 0, u), (0 | N) < -3) break u;
																				for (c = D; d[(E + 10176 | 0) + ((u = c - 1 | 0) << 2) >> 2] = a[(E + 8896 | 0) + (u << 1) >> 1], v = c >>> 0 > 1, c = u, v;);
																			}
																			if (b[E + 8544 >> 2] = 0, b[E + 8548 >> 2] = 0, Or(E + 8544 | 0, E + 8576 | 0, E + 8896 | 0, D), (0 | N) < -3) break i;
																			for (c = u = le << 2; d[(E + 9536 | 0) + ((D = c - 1 | 0) << 2) >> 2] = a[(E + 8576 | 0) + (D << 1) >> 1], v = c >>> 0 > 1, c = D, v;);
																			if ((0 | N) >= -3) for (c = u; H = d[9528 + (E + (c << 2) | 0) >> 2], y = d[(v = (E + 9536 | 0) + ((D = c - 1 | 0) << 2) | 0) >> 2], B = P(p(y)) < P(2147483648) ? ~~y : -2147483648, H = P(H + P(0 | B)), y = P(32767), H > P(32767) || (y = P(-32768), H < P(-32768) || (y = H)), B = P(p(y)) < P(2147483648) ? ~~y : -2147483648, d[v >> 2] = 0 | B, v = (0 | c) > 2, c = D, v;);
																			if (wr(E + 6160 | 0, 0, w(N, 596)), (0 | N) < 2) break A;
																			for (I = N >>> 1 | 0, B = (E + 9536 | 0) + (u << 2) | 0, c = E + 9856 | 0;;) {
																				if ((u = c + 160 | 0) >>> 0 > B >>> 0) break a;
																				if ((v = c - 32 | 0) >>> 0 < E + 9536 >>> 0) break n;
																				if (B >>> 0 < c + 128 >>> 0) break f;
																				for (Fe(c, c - 288 | 0, E + 5888 | 0, 40, 65), y = d[E + 6144 >> 2], ae = Zr(c, 40) + Zr(v, 40) + 16e4, V = +y, d[E + 6192 >> 2] = d[E + 6192 >> 2] + P((V + V) / ae), c = 9; Z = D = (E + 6160 | 0) + (c << 2) | 0, y = d[D >> 2], Ce = (V = +d[6176 + (E + (0 - c << 2) | 0) >> 2]) + V, ae += (He = (V = +d[(D = v - 4 | 0) >> 2]) * V) - (V = +d[v + 156 >> 2]) * V, d[Z >> 2] = y + P(Ce / ae), v = D, 73 != (0 | (c = c + 1 | 0)););
																				if (c = u, (0 | I) == (0 | (F = F + 1 | 0))) break;
																			}
																			break A;
																		}
																		Cr(7218, 4269, 112), l();
																	}
																	Cr(4570, 4269, 115), l();
																}
																Cr(4518, 4269, 116), l();
															}
															Cr(7013, 4269, 151), l();
														}
														Cr(1239, 4269, 173), l();
													}
													Cr(1398, 4269, 178), l();
												}
												Cr(1319, 4269, 179), l();
											}
											b[E + 8544 >> 2] = 0, b[E + 8548 >> 2] = 0, Or(E + 8544 | 0, E + 8576 | 0, E + 8896 | 0, D);
										}
										wr(E + 6160 | 0, 0, w(N, 596));
									}
									for (Z = Y << 1, $ = w(Y, 5), x = (te = w(Y, 18)) - 1 | 0, W = N << 2, c = 72; y = d[(u = (E + 6160 | 0) + (c << 2) | 0) >> 2], d[u >> 2] = y + P(P(y * P(0 | c)) * P(-.000244140625)), c >>> 0 >= 9;) y = d[(D = (E + 6160 | 0) + ((u = c - 1 | 0) << 2) | 0) >> 2], d[D >> 2] = y + P(P(y * P(0 | u)) * P(-.000244140625)), c = c - 2 | 0;
									F = E + 6192 | 0, I = E + 5744 | 0, c = 0, D = 0, v = 0;
									A: {
										i: {
											if ((0 | (u = 4 + (G << 1) | 0)) > 0) {
												if (u >>> 0 > 65) break i;
												if (u >>> 0 >= 8) for (B = -8 & u; b[I + (c << 2) >> 2] = c, b[I + ((L = 1 | c) << 2) >> 2] = L, b[I + ((L = 2 | c) << 2) >> 2] = L, b[I + ((L = 3 | c) << 2) >> 2] = L, b[I + ((L = 4 | c) << 2) >> 2] = L, b[I + ((L = 5 | c) << 2) >> 2] = L, b[I + ((L = 6 | c) << 2) >> 2] = L, b[I + ((L = 7 | c) << 2) >> 2] = L, c = c + 8 | 0, (0 | B) != (0 | (D = D + 8 | 0)););
												if (D = 7 & u) for (; b[I + (c << 2) >> 2] = c, c = c + 1 | 0, (0 | D) != (0 | (v = v + 1 | 0)););
												if (D = 1, (0 | u) > 1) for (;;) {
													y = d[F + (D << 2) >> 2], c = D;
													t: {
														for (;;) {
															if (!((H = d[(B = (v = c - 1 | 0) << 2) + F >> 2]) < y)) break t;
															if (d[(L = c << 2) + F >> 2] = H, b[I + L >> 2] = b[B + I >> 2], B = (0 | c) > 1, c = v, !B) break;
														}
														c = 0;
													}
													if (d[(c <<= 2) + F >> 2] = y, b[c + I >> 2] = D, (0 | (D = D + 1 | 0)) == (0 | u)) break;
												}
												if ((0 | u) < 65) for (B = u - 2 | 0, L = (F + (u << 2) | 0) - 4 | 0, v = u;;) {
													if ((y = d[F + (v << 2) >> 2]) > d[L >> 2]) {
														D = c = B;
														t: if (!((0 | u) < 2)) for (;;) {
															if (!((H = d[(D = c << 2) + F >> 2]) < y)) {
																D = c;
																break t;
															}
															if (d[(ee = D + 4 | 0) + F >> 2] = H, b[I + ee >> 2] = b[D + I >> 2], D = -1, ee = (0 | c) > 0, c = c - 1 | 0, !ee) break;
														}
														d[(c = 4 + (D << 2) | 0) + F >> 2] = y, b[c + I >> 2] = v;
													}
													if (65 == (0 | (v = v + 1 | 0))) break;
												}
												break A;
											}
											Cr(10250, 4081, 50), l();
										}
										Cr(5834, 4081, 52), l();
									}
									A: {
										i: if ((y = d[E + 6192 >> 2]) < P(.20000000298023224)) wr(R, 0, W);
										else {
											t: if (!((0 | G) < -1)) for (y = P(y * j), D = (0 | u) <= 1 ? 1 : u, c = 0;;) {
												if (!(y < d[6192 + ((v = c << 2) + E | 0) >> 2])) {
													u = c;
													break t;
												}
												if (b[(v = v + (E + 5744 | 0) | 0) >> 2] = 16 + (b[v >> 2] << 1), (0 | D) == (0 | (c = c + 1 | 0))) break;
											}
											if (c = 0, (0 | u) > 0) {
												if (wr(E + 5462 | 0, 0, 274), u >>> 0 >= 4) for (I = -4 & u; a[(B = E + 5440 | 0) + (b[(D = c << 2) + (v = E + 5744 | 0) >> 2] << 1) >> 1] = 1, a[B + (b[v + (4 | D) >> 2] << 1) >> 1] = 1, a[B + (b[v + (8 | D) >> 2] << 1) >> 1] = 1, a[B + (b[v + (12 | D) >> 2] << 1) >> 1] = 1, c = c + 4 | 0, (0 | I) != (0 | (K = K + 4 | 0)););
												if (u &= 3) for (v = 0; a[(E + 5440 | 0) + (b[(E + 5744 | 0) + (c << 2) >> 2] << 1) >> 1] = 1, c = c + 1 | 0, (0 | u) != (0 | (v = v + 1 | 0)););
												for (c = 146, K = g[E + 5730 >> 1];;) if (D = g[(u = (v = c << 1) + (E + 5440 | 0) | 0) - 4 >> 1], a[u >> 1] = g[u >> 1] + (D + K | 0), c >>> 0 < 17) {
													for (c = 16; a[(E + 5440 | 0) + ((u = 1 | c) << 1) >> 1] > 0 && (b[(E + 5744 | 0) + (_ << 2) >> 2] = c, _ = _ + 1 | 0), a[(E + 5440 | 0) + ((c = c + 2 | 0) << 1) >> 1] > 0 && (b[(E + 5744 | 0) + (_ << 2) >> 2] = u, _ = _ + 1 | 0), 144 != (0 | c););
													for (c = 146, F = g[E + 5728 >> 1], v = g[E + 5730 >> 1];;) if (D = v + F | 0, v = g[(u = (B = c << 1) + (E + 5440 | 0) | 0) - 6 >> 1], a[u >> 1] = g[u >> 1] + (v + D | 0), c >>> 0 < 17) {
														for (u = 0, c = 16; a[(E + 5440 | 0) + (c << 1) >> 1] > 0 && (a[(E + 5440 | 0) + (u << 1) >> 1] = c - 2, u = u + 1 | 0), 147 != (0 | (D = 1 | c));) a[(E + 5440 | 0) + (D << 1) >> 1] > 0 && (a[(E + 5440 | 0) + (u << 1) >> 1] = D - 2, u = u + 1 | 0), c = c + 2 | 0;
														if (F = 0, wr(E + 6160 | 0, 0, 2384), (0 | N) > 0) for (v = (8 == (0 | Y) ? U : E + 10176 | 0) + 640 | 0, D = (0 | u) <= 0;;) {
															if (V = Zr(v, 40), !D) for (Ce = V + 1, c = 0; y = P(0), (V = Lr(I = v - (B = a[(E + 5440 | 0) + (c << 1) >> 1] << 2) | 0, v, 40)) > 0 && (y = P((V + V) / (Ce + Zr(I, 40)))), d[B + ((E + 6160 | 0) + w(F, 596) | 0) >> 2] = y, (0 | u) != (0 | (c = c + 1 | 0)););
															if (v = v + 160 | 0, (0 | N) == (0 | (F = F + 1 | 0))) break;
														}
														se = P((0 | C) <= 0 ? 0 : 3.32192809488736 * or(+P(0 | (C = 12 == (0 | Y) ? (C << 1) / 3 | 0 : C >>> (16 == (0 | Y)) | 0))));
														t: {
															if ((0 | _) > 0) {
																for (I = (c = 4 == (0 | N)) ? 18432 : 18394, F = c ? 11 : 3, he = (ne = (be = c & 8 == (0 | Y) & (0 | G) > 0) ? 11 : 3) - 7 | 0, ke = -2 & N, de = 1 & N, D = -1, ee = N - 1 | 0, Qe = P(0 | N), ce = P(Qe * re), Be = P(Qe * P(.20000000298023224)), xe = P(-Be), j = P(-1e3), re = P(0), pe = (0 | C) <= 0, C = 0;;) {
																	for (B = b[(E + 5744 | 0) + (fe << 2) >> 2], v = 0;;) {
																		if (b[(u = (E + 5840 | 0) + (v << 2) | 0) >> 2] = 0, (0 | N) > 0) {
																			if (c = 0, y = P(0), K = 0, ee) for (; y = P(d[((L = E + 6160 | 0) + w(W = 1 | c, 596) | 0) + (B + n[I + (w(W, F) + v | 0) | 0] << 2) >> 2] + P(d[(L + w(c, 596) | 0) + (B + n[I + (w(c, F) + v | 0) | 0] << 2) >> 2] + y)), c = c + 2 | 0, (0 | ke) != (0 | (K = K + 2 | 0)););
																			de && (y = P(d[((E + 6160 | 0) + w(c, 596) | 0) + (B + n[I + (w(c, F) + v | 0) | 0] << 2) >> 2] + y)), d[u >> 2] = y;
																		}
																		if ((0 | ne) == (0 | (v = v + 1 | 0))) break;
																	}
																	if (y = P(-1e3), K = 0, c = 0, v = 0, u = 0, be) for (; H = d[(W = E + 5840 | 0) + ((me = 3 | c) << 2) >> 2], L = (ze = d[W + (c << 2) >> 2]) > y, J = (je = d[W + ((we = 1 | c) << 2) >> 2]) > (y = L ? ze : y), y = (le = (y = (W = (ze = d[W + ((Ie = 2 | c) << 2) >> 2]) > (y = J ? je : y)) ? ze : y) < H) ? H : y, v = le ? me : W ? Ie : J ? we : L ? c : v, c = c + 4 | 0, W = (0 | u) != (0 | he), u = u + 4 | 0, W;);
																	for (; y = (u = (H = d[(E + 5840 | 0) + (c << 2) >> 2]) > y) ? H : y, v = u ? c : v, c = c + 1 | 0, 3 != (0 | (K = K + 1 | 0)););
																	if (ze = P(3.32192809488736 * or(+P(0 | B))), H = P(P(xe * ze) + y), pe || (je = H, H = P(ze - se), H = P(H * H), H = P(je - P(P(H * P(Be * d[ie >> 2])) / P(H + P(.5))))), !(H > j) | !(y > ce) || (C = v, j = H, re = y, D = B), (0 | _) == (0 | (fe = fe + 1 | 0))) break;
																}
																if (-1 != (0 | D)) break t;
															}
															b[R >> 2] = 0, b[R + 4 >> 2] = 0, b[R + 8 >> 2] = 0, b[R + 12 >> 2] = 0;
															break i;
														}
														d[ie >> 2] = re / Qe;
														t: {
															f: {
																n: {
																	a: {
																		if ((0 | Y) <= 8) {
																			if ((0 | N) <= 0) break f;
																			if (B = 1 & N, ee) break a;
																			c = 0;
																			break n;
																		}
																		switch (u = (0 | (c = 12 != (0 | Y) ? D << 1 : ((c = w(D << 16 >> 16, 3)) >> 1) + (1 & c) | 0)) > (0 | Z), B = (he = (0 | Z) < (0 | te)) ? (0 | c) < (0 | te) ? u ? c : Z : x : u ? Z : (0 | c) > (0 | x) ? c : x, K = 18400, W = 18424, L = 12, fe = 12, N - 2 | 0) {
																			default: Cr(8716, 4269, 518), l();
																			case 2: W = 18624 + (G << 3) | 0, L = n[G + 18648 | 0], K = 18480, fe = 34;
																			case 0:
																		}
																		for (le = (0 | (c = B + 2 | 0)) < (0 | x) ? c : x, ke = -2 & L, de = 1 & L, _ = 0, pe = 0 - (D = (0 | (c = B - 2 | 0)) > (0 | Z) ? c : Z) << 2, Y = I = U + w(Y, 80) | 0;;) {
																			if (Fe(Y, (Y + pe | 0) - ((x = n[1 + (c = (_ << 1) + W | 0) | 0]) << 2) | 0, E + 11456 | 0, $, be = 1 + (u = x - (C = n[0 | c]) | 0) | 0), !((0 | C) > (0 | x))) {
																				if (F = 0, c = C, v = 0, u >>> 0 >= 3) for (me = -4 & be, u = 0; ne = (we = E + 11456 | 0) + (x - c << 2) | 0, d[(J = v << 2) + (ie = E + 2720 | 0) >> 2] = d[ne >> 2], d[ie + (4 | J) >> 2] = d[we + (x + (-1 ^ c) << 2) >> 2], d[ie + (8 | J) >> 2] = d[ne - 8 >> 2], d[ie + (12 | J) >> 2] = d[ne - 12 >> 2], c = c + 4 | 0, v = v + 4 | 0, (0 | me) != (0 | (u = u + 4 | 0)););
																				if (u = 3 & be) for (; d[(E + 2720 | 0) + (v << 2) >> 2] = d[(E + 11456 | 0) + (x - c << 2) >> 2], c = c + 1 | 0, v = v + 1 | 0, (0 | u) != (0 | (F = F + 1 | 0)););
																			}
																			if (!((0 | L) <= 0)) {
																				if (F = w(_, 680), x = w(_, fe), J = (E + 2720 | 0) - (C << 2) | 0, c = 0, u = 0, 1 != (0 | L)) for (; C = J + (n[(c + x | 0) + K | 0] << 2) | 0, ie = b[C + 4 >> 2], v = E + (F + w(c, 20) | 0) | 0, b[v >> 2] = b[C >> 2], b[v + 4 >> 2] = ie, b[v + 16 >> 2] = b[C + 16 >> 2], ie = b[C + 12 >> 2], b[v + 8 >> 2] = b[C + 8 >> 2], b[v + 12 >> 2] = ie, v = E + (F + w(C = 1 | c, 20) | 0) | 0, C = J + (n[(C + x | 0) + K | 0] << 2) | 0, b[v + 16 >> 2] = b[C + 16 >> 2], ie = b[C + 12 >> 2], b[v + 8 >> 2] = b[C + 8 >> 2], b[v + 12 >> 2] = ie, ie = b[C + 4 >> 2], b[v >> 2] = b[C >> 2], b[v + 4 >> 2] = ie, c = c + 2 | 0, (0 | ke) != (0 | (u = u + 2 | 0)););
																				de && (u = E + (F + w(c, 20) | 0) | 0, c = J + (n[(c + x | 0) + K | 0] << 2) | 0, v = b[c + 4 >> 2], b[u >> 2] = b[c >> 2], b[u + 4 >> 2] = v, b[u + 16 >> 2] = b[c + 16 >> 2], v = b[c + 12 >> 2], b[u + 8 >> 2] = b[c + 8 >> 2], b[u + 12 >> 2] = v);
																			}
																			if (Y = ($ << 2) + Y | 0, (0 | N) == (0 | (_ = _ + 1 | 0))) break;
																		}
																		switch (K = 18400, Y = 18424, _ = 12, F = 12, N - 2 | 0) {
																			default: Cr(8716, 4269, 584), l();
																			case 2: Y = 18624 + (G << 3) | 0, _ = n[G + 18648 | 0], K = 18480, F = 34;
																			case 0:
																		}
																		for (ie = -2 & _, be = 1 & _, W = 0, v = I;;) {
																			if (ae = Zr(C = v - ((u = n[0 | (c = (W << 1) + Y | 0)]) + D << 2) | 0, $) + .001, d[E + 11456 >> 2] = ae, (0 | (c = n[c + 1 | 0])) > (0 | u)) for (L = c - u | 0, c = 1; ae = (Ce = (V = +d[C - (x = c << 2) >> 2]) * V) + (ae - (V = +d[C + ($ - c << 2) >> 2]) * V), d[x + (E + 11456 | 0) >> 2] = ae, x = (0 | c) == (0 | L), c = c + 1 | 0, !x;);
																			if (!((0 | _) <= 0)) {
																				if (x = w(W, 680), fe = w(W, F), J = (E + 11456 | 0) - (u << 2) | 0, c = 0, u = 0, 1 != (0 | _)) for (; C = J + (n[(c + fe | 0) + K | 0] << 2) | 0, ke = b[C + 4 >> 2], L = (ne = E + 2720 | 0) + (x + w(c, 20) | 0) | 0, b[L >> 2] = b[C >> 2], b[L + 4 >> 2] = ke, b[L + 16 >> 2] = b[C + 16 >> 2], ke = b[C + 12 >> 2], b[L + 8 >> 2] = b[C + 8 >> 2], b[L + 12 >> 2] = ke, C = ne + (x + w(L = 1 | c, 20) | 0) | 0, L = J + (n[(L + fe | 0) + K | 0] << 2) | 0, b[C + 16 >> 2] = b[L + 16 >> 2], ne = b[L + 12 >> 2], b[C + 8 >> 2] = b[L + 8 >> 2], b[C + 12 >> 2] = ne, ne = b[L + 4 >> 2], b[C >> 2] = b[L >> 2], b[C + 4 >> 2] = ne, c = c + 2 | 0, (0 | ie) != (0 | (u = u + 2 | 0)););
																				be && (u = E + 2720 + (x + w(c, 20)) | 0, c = J + (n[(c + fe | 0) + K | 0] << 2) | 0, C = b[c + 4 >> 2], b[u >> 2] = b[c >> 2], b[u + 4 >> 2] = C, b[u + 16 >> 2] = b[c + 16 >> 2], C = b[c + 12 >> 2], b[u + 8 >> 2] = b[c + 8 >> 2], b[u + 12 >> 2] = C);
																			}
																			if (v = ($ << 2) + v | 0, (0 | N) == (0 | (W = W + 1 | 0))) break;
																		}
																		if (4 == (0 | N) ? (W = n[G + 18648 | 0], _ = 18480, v = 34) : (_ = 18400, W = 12, v = 12), V = Zr(I, w(N, $)), C = 0, (0 | D) <= (0 | le)) for (Ce = V + 1, G = -2 & N, L = 1 & N, j = P(P(-.05000000074505806) / P(0 | B)), $ = 1 + (le - D | 0) | 0, H = P(-1e3), K = 0;;) {
																			if (u = 0, (0 | W) > 0) for (;;) {
																				if (y = P(0), !((0 | N) <= 0)) {
																					if (ae = 0, c = 0, V = Ce, F = 0, ee) for (; Y = K << 2, I = w(u, 20), x = w(c, 680), V += +d[Y + (I + (x + (fe = E + 2720 | 0) | 0) | 0) >> 2], ke = fe, fe = w(1 | c, 680), V += +d[Y + (I + (ke + fe | 0) | 0) >> 2], ae = ae + +d[Y + (I + (E + x | 0) | 0) >> 2] + +d[Y + (I + (E + fe | 0) | 0) >> 2], c = c + 2 | 0, (0 | G) != (0 | (F = F + 2 | 0)););
																					L && (Y = K << 2, I = w(u, 20), c = w(c, 680), V += +d[Y + (I + (c + (E + 2720 | 0) | 0) | 0) >> 2], ae += +d[Y + (I + (c + E | 0) | 0) >> 2]), ae > 0 && (y = P(P(P(j * P(0 | u)) + P(1)) * P((ae + ae) / V)));
																				}
																				if (!(y > H) | (0 | te) <= (n[u + 18480 | 0] + D | 0) || (H = y, B = D, C = u), (0 | W) == (0 | (u = u + 1 | 0))) break;
																			}
																			if (D = D + 1 | 0, (0 | $) == (0 | (K = K + 1 | 0))) break;
																		}
																		if ((0 | N) > 0) for (u = he ? Z : te, D = (0 | Z) > (0 | te) ? Z : te, c = 0; I = n[(w(c, v) + C | 0) + _ | 0] + B | 0, b[R + (c << 2) >> 2] = (0 | D) < (0 | I) ? D : (0 | u) < (0 | I) ? I : u, (0 | N) != (0 | (c = c + 1 | 0)););
																		c = B - Z | 0;
																		break t;
																	}
																	for (Z = -2 & N, c = 0, v = 0; u = (0 | (u = n[I + (w(c, F) + C | 0) | 0] + D | 0)) <= 16 ? 16 : u, b[R + (c << 2) >> 2] = (0 | u) >= 144 ? 144 : u, u = (0 | (u = n[I + (w(N = 1 | c, F) + C | 0) | 0] + D | 0)) <= 16 ? 16 : u, b[R + (N << 2) >> 2] = (0 | u) >= 144 ? 144 : u, c = c + 2 | 0, (0 | Z) != (0 | (v = v + 2 | 0)););
																}
																B && (u = R + (c << 2) | 0, c = (0 | (c = n[I + (w(c, F) + C | 0) | 0] + D | 0)) <= 16 ? 16 : c, b[u >> 2] = (0 | c) >= 144 ? 144 : c);
															}
															c = D - 16 | 0;
														}
														if (a[M >> 1] = c, n[0 | oe] = C, c = 0, a[M >> 1] >= 0) break A;
														Cr(10332, 4269, 474), l();
													} else u = v + F | 0, B = (D = B + (E + 5440 | 0) | 0) - 2 | 0, F = g[D - 8 >> 1], a[B >> 1] = g[B >> 1] + (u + F | 0), c = c - 2 | 0;
												} else v = (u = v + (E + 5440 | 0) | 0) - 2 | 0, K = g[u - 6 >> 1], a[v >> 1] = g[v >> 1] + (D + K | 0), c = c - 2 | 0;
											}
											Cr(10129, 4269, 241), l();
										}
										b[ie >> 2] = 0, a[M >> 1] = 0, n[0 | oe] = 0, c = 1;
									}
									if (S = E + 11552 | 0, !c) {
										n[e + 4765 | 0] = 2;
										break r;
									}
									n[e + 4765 | 0] = 1;
								}
								S = X + 1744 | 0;
							} else Cr(2195, 4103, 59), l();
							if (v = I = U + Ze | 0, K = 0, S = M = S - 1184 | 0, B = b[e + 4600 >> 2], c = b[e + 4716 >> 2], y = P(P(P(b[e + 4700 >> 2] + b[e + 4696 >> 2] | 0) * P(.5)) * P(30517578125e-15)), d[T + 696 >> 2] = y, H = P(0 | c), re = P(H * P(.0078125)), j = P(1 / (_e(+P(P(re + P(-20)) * P(-.25))) + 1)), d[T + 700 >> 2] = j, b[e + 4676 >> 2] || (se = P(P(P(y * P(.5)) + P(.5)) * P(j * P(-2))), j = P(P(P(b[e + 4532 >> 2]) * P(-.00390625)) + P(1)), re = P(P(P(se * j) * j) + re)), D = z, 2 != k[e + 4765 | 0]) {
								if (se = P(P(P(P(H * P(-.4000000059604645)) * P(.0078125)) + P(6)) * P(P(1) - y)), c = b[e + 4580 >> 2], u = (0 | w(c << 16 >> 16, 5)) / 2 | 0, c << 16 <= 0) j = P(0);
								else for (z = (0 | u) <= 1 ? 1 : u, C = b[e + 4576 >> 2] << 1, Qe = P(0 | C), y = P(0), c = 0, Z = C << 2, j = P(0); H = P(3.32192809488736 * or(+P(Qe + P(Zr(v, C))))), j = P(j + P(c ? p(P(H - y)) : -0)), v = v + Z | 0, y = H, (0 | z) != (0 | (c = c + 1 | 0)););
								Qe = P(se + re), P(P(u - 1 | 0) * P(.6000000238418579)) < j ? n[e + 4766 | 0] = 0 : n[e + 4766 | 0] = 1;
							} else n[e + 4766 | 0] = 0, y = d[e + 10060 >> 2], Qe = P(P(y + y) + re);
							if ((0 | (c = b[e + 4580 >> 2])) <= 0) u = 0;
							else {
								for (N = D - (B << 2) | 0, y = P(d[T + 704 >> 2] * P(.0010000000474974513)), xe = P(P(.9399999976158142) / P(P(y * y) + P(1))), se = P(P(d[T + 700 >> 2] * P(.009999999776482582)) + P(P(b[e + 4672 >> 2]) * P(152587890625e-16))), ce = P(P(1) - P(se * se)), H = P(-se);;) {
									u = M + 224 | 0, v = b[e + 4576 >> 2], C = w(v, 3), Xr(u, N, 1, c = (b[e + 4604 >> 2] - C | 0) / 2 | 0), Ke((B = c << 2) + u | 0, B + N | 0, w(v, 12)), Xr((v = u) + (u = c + C << 2) | 0, u + N | 0, 2, c), _ = b[e + 4588 >> 2], v = b[e + 4636 >> 2], B = b[e + 4604 >> 2];
									r: {
										if (b[e + 4672 >> 2] > 0) {
											if (C = 0, V = 0, S = c = S - 416 | 0, wr(c + 208 | 0, 0, 200), u = wr(c, 0, 200), !(1 & v)) {
												if ((0 | B) > 0) for (Y = M + 224 | 0, z = (c = v << 3) + u | 0, F = c + (u + 208 | 0) | 0, He = +se, W = (0 | v) <= 0;;) {
													if (ae = +d[Y + (C << 2) >> 2], c = 0, !W) for (; Ye = h[(G = (X = 8 | (Z = c << 3)) + (E = u + 208 | 0) | 0) >> 3], h[E + Z >> 3] = ae, Ce = h[E + ((c = c + 2 | 0) << 3) >> 3], qe = h[u + 208 >> 3], V = He * (Ye - ae) + V, h[G >> 3] = V, h[(Z = u + Z | 0) >> 3] = qe * ae + h[Z >> 3], h[(Z = u + X | 0) >> 3] = h[u + 208 >> 3] * V + h[Z >> 3], ae = Ye + He * (Ce - V), V = Ce, (0 | c) < (0 | v););
													if (h[F >> 3] = ae, V = h[u + 208 >> 3], h[z >> 3] = V * ae + h[z >> 3], (0 | B) == (0 | (C = C + 1 | 0))) break;
												}
												if (C = M + 112 | 0, c = 0, !((0 | v) < 0)) {
													if (B = 3 & (z = v + 1 | 0), v >>> 0 >= 3) for (z &= -4, v = 0; d[C + (c << 2) >> 2] = h[u + (c << 3) >> 3], d[C + ((Z = 1 | c) << 2) >> 2] = h[u + (Z << 3) >> 3], d[C + ((Z = 2 | c) << 2) >> 2] = h[u + (Z << 3) >> 3], d[C + ((Z = 3 | c) << 2) >> 2] = h[u + (Z << 3) >> 3], c = c + 4 | 0, (0 | z) != (0 | (v = v + 4 | 0)););
													if (B) for (v = 0; d[C + (c << 2) >> 2] = h[u + (c << 3) >> 3], c = c + 1 | 0, (0 | B) != (0 | (v = v + 1 | 0)););
												}
												S = u + 416 | 0;
												break r;
											}
											Cr(10981, 4229, 49), l();
										}
										IA(M + 112 | 0, M + 224 | 0, B, v + 1 | 0);
									}
									if (y = d[M + 112 >> 2], d[M + 112 >> 2] = y + P(P(y * P(29999999242136255e-21)) + P(1)), y = rr(M, M + 112 | 0, b[e + 4636 >> 2]), Qr(z = 244 + (T + w(K, 96) | 0) | 0, M, b[e + 4636 >> 2]), C = T + (K << 2) | 0, y = P(Q(y)), d[C >> 2] = y, u = b[e + 4636 >> 2], b[e + 4672 >> 2] > 0) {
										if (j = d[(z + (u << 2) | 0) - 4 >> 2], !((0 | u) < 2)) {
											if (E = 0, c = v = u - 2 | 0, B = u - 1 & 3) for (; j = P(P(H * j) + d[z + (c << 2) >> 2]), c = c - 1 | 0, (0 | B) != (0 | (E = E + 1 | 0)););
											if (!(v >>> 0 < 3)) for (; v = z + (c << 2) | 0, j = P(H * P(P(H * P(P(H * P(P(H * j) + d[v >> 2])) + d[v - 4 >> 2])) + d[v - 8 >> 2])), j = P(j + d[z + ((v = c - 3 | 0) << 2) >> 2]), c = c - 4 | 0, v;);
										}
										d[C >> 2] = y * P(P(1) / P(P(se * j) + P(1)));
									}
									$ = _ << 2, Vr(z, u, xe), Z = b[e + 4636 >> 2];
									r: if (b[e + 4672 >> 2] > 0) {
										if (u = Z - 1 | 0, !(X = (0 | Z) < 2)) {
											if (j = d[z + (u << 2) >> 2], E = 0, v = 3 & (c = u)) for (; C = z + ((c = c - 1 | 0) << 2) | 0, j = P(P(H * j) + d[C >> 2]), d[C >> 2] = j, (0 | v) != (0 | (E = E + 1 | 0)););
											if (!(Z - 2 >>> 0 < 3)) for (; C = (v = z + (c << 2) | 0) - 4 | 0, y = P(P(H * j) + d[C >> 2]), d[C >> 2] = y, v = v - 8 | 0, y = P(P(H * y) + d[v >> 2]), d[v >> 2] = y, C = z + ((v = c - 3 | 0) << 2) | 0, y = P(P(H * y) + d[C >> 2]), d[C >> 2] = y, C = z + ((c = c - 4 | 0) << 2) | 0, j = P(P(H * y) + d[C >> 2]), d[C >> 2] = j, v >>> 0 > 1;);
										}
										if (C = (0 | Z) <= 0) break r;
										if (y = P(ce / P(P(se * d[z >> 2]) + P(1))), B = 0, c = 0, !(_ = Z >>> 0 < 4)) for (Y = -4 & Z, E = 0; d[(F = (v = c << 2) + z | 0) >> 2] = y * d[F >> 2], d[(F = z + (4 | v) | 0) >> 2] = y * d[F >> 2], d[(F = z + (8 | v) | 0) >> 2] = y * d[F >> 2], d[(v = z + (12 | v) | 0) >> 2] = y * d[v >> 2], c = c + 4 | 0, (0 | Y) != (0 | (E = E + 4 | 0)););
										if (v = 3 & Z) for (; d[(E = z + (c << 2) | 0) >> 2] = y * d[E >> 2], c = c + 1 | 0, (0 | v) != (0 | (B = B + 1 | 0)););
										if (C) break r;
										for (te = z + (u << 2) | 0, Y = -4 & Z, G = 3 & u, x = -2 & u, fe = 1 & u, U = Z - 2 | 0, F = 0, E = 0;;) {
											if (j = P(-1), c = 0, B = 0, !_) for (; C = (re = P(p(d[z + (c << 2) >> 2]))) > j, W = (Be = P(p(d[z + ((ee = 1 | c) << 2) >> 2]))) > (j = C ? re : j), R = (re = P(p(d[z + ((J = 2 | c) << 2) >> 2]))) > (j = W ? Be : j), j = (L = (Be = P(p(d[z + ((ie = 3 | c) << 2) >> 2]))) > (j = R ? re : j)) ? Be : j, E = L ? ie : R ? J : W ? ee : C ? c : E, c = c + 4 | 0, (0 | Y) != (0 | (B = B + 4 | 0)););
											if (B = 0, v) for (; j = (C = (re = P(p(d[z + (c << 2) >> 2]))) > j) ? re : j, E = C ? c : E, c = c + 1 | 0, (0 | v) != (0 | (B = B + 1 | 0)););
											if (j <= P(3.999000072479248)) break r;
											if (!X) {
												if (re = d[z >> 2], C = 0, B = 1, U) for (; Be = d[(c = z + (B << 2) | 0) >> 2], d[c - 4 >> 2] = P(se * Be) + re, re = d[c + 4 >> 2], d[c >> 2] = Be + P(se * re), B = B + 2 | 0, (0 | x) != (0 | (C = C + 2 | 0)););
												fe && (d[(c = z + (B << 2) | 0) - 4 >> 2] = P(se * d[c >> 2]) + re);
											}
											if (y = P(P(1) / y), C = 0, c = 0, B = 0, !_) for (; d[(R = (W = c << 2) + z | 0) >> 2] = y * d[R >> 2], d[(R = z + (4 | W) | 0) >> 2] = y * d[R >> 2], d[(R = z + (8 | W) | 0) >> 2] = y * d[R >> 2], d[(W = z + (12 | W) | 0) >> 2] = y * d[W >> 2], c = c + 4 | 0, (0 | Y) != (0 | (B = B + 4 | 0)););
											if (v) for (; d[(B = z + (c << 2) | 0) >> 2] = y * d[B >> 2], c = c + 1 | 0, (0 | v) != (0 | (C = C + 1 | 0)););
											if (Vr(z, Z, P(P(.9900000095367432) - P(P(P(P(P(0 | F) * P(.10000000149011612)) + P(.800000011920929)) * P(j + P(-3.999000072479248))) / P(j * P(E + 1 | 0))))), !X) {
												if (j = d[te >> 2], B = 0, c = u, G) for (; C = z + ((c = c - 1 | 0) << 2) | 0, j = P(P(H * j) + d[C >> 2]), d[C >> 2] = j, (0 | G) != (0 | (B = B + 1 | 0)););
												if (!(U >>> 0 < 3)) for (; B = (C = z + (c << 2) | 0) - 4 | 0, y = P(P(H * j) + d[B >> 2]), d[B >> 2] = y, C = C - 8 | 0, y = P(P(H * y) + d[C >> 2]), d[C >> 2] = y, B = z + ((C = c - 3 | 0) << 2) | 0, y = P(P(H * y) + d[B >> 2]), d[B >> 2] = y, B = z + ((c = c - 4 | 0) << 2) | 0, j = P(P(H * y) + d[B >> 2]), d[B >> 2] = j, C >>> 0 > 1;);
											}
											if (y = P(ce / P(P(se * d[z >> 2]) + P(1))), C = 0, c = 0, B = 0, !_) for (; d[(R = (W = c << 2) + z | 0) >> 2] = y * d[R >> 2], d[(R = z + (4 | W) | 0) >> 2] = y * d[R >> 2], d[(R = z + (8 | W) | 0) >> 2] = y * d[R >> 2], d[(W = z + (12 | W) | 0) >> 2] = y * d[W >> 2], c = c + 4 | 0, (0 | Y) != (0 | (B = B + 4 | 0)););
											if (v) for (; d[(B = z + (c << 2) | 0) >> 2] = y * d[B >> 2], c = c + 1 | 0, (0 | v) != (0 | (C = C + 1 | 0)););
											if (10 == (0 | (F = F + 1 | 0))) break;
										}
									} else if (!((0 | Z) <= 0)) for (W = -4 & Z, u = 3 & Z, v = 0, E = 0;;) {
										if (j = P(-1), c = 0, C = 0, Z >>> 0 >= 4) for (; B = (y = P(p(d[z + (c << 2) >> 2]))) > j, _ = (re = P(p(d[z + ((X = 1 | c) << 2) >> 2]))) > (y = B ? y : j), Y = (j = P(p(d[z + ((G = 2 | c) << 2) >> 2]))) > (y = _ ? re : y), j = (F = (re = P(p(d[z + ((U = 3 | c) << 2) >> 2]))) > (y = Y ? j : y)) ? re : y, E = F ? U : Y ? G : _ ? X : B ? c : E, c = c + 4 | 0, (0 | W) != (0 | (C = C + 4 | 0)););
										if (C = 0, u) for (; j = (B = (y = P(p(d[z + (c << 2) >> 2]))) > j) ? y : j, E = B ? c : E, c = c + 1 | 0, (0 | u) != (0 | (C = C + 1 | 0)););
										if (j <= P(3.999000072479248)) break r;
										if (Vr(z, Z, P(P(.9900000095367432) - P(P(P(P(P(0 | v) * P(.10000000149011612)) + P(.800000011920929)) * P(j + P(-3.999000072479248))) / P(j * P(E + 1 | 0))))), 10 == (0 | (v = v + 1 | 0))) break;
									}
									if (N = N + $ | 0, !((0 | (c = b[e + 4580 >> 2])) > (0 | (K = K + 1 | 0)))) break;
								}
								if (u = 0, V = Je(+P(Qe * P(-.1599999964237213))), !((0 | c) <= 0)) {
									if (y = P(V), C = 0, v = 0, c >>> 0 >= 4) for (z = -4 & c, B = 0; d[(Z = (u = v << 2) + T | 0) >> 2] = P(d[Z >> 2] * y) + P(1.2483305931091309), d[(Z = T + (4 | u) | 0) >> 2] = P(d[Z >> 2] * y) + P(1.2483305931091309), d[(Z = T + (8 | u) | 0) >> 2] = P(d[Z >> 2] * y) + P(1.2483305931091309), d[(u = T + (12 | u) | 0) >> 2] = P(d[u >> 2] * y) + P(1.2483305931091309), v = v + 4 | 0, (0 | z) != (0 | (B = B + 4 | 0)););
									if (u = (0 | c) > 0, B = 3 & c) for (; d[(z = T + (v << 2) | 0) >> 2] = P(d[z >> 2] * y) + P(1.2483305931091309), v = v + 1 | 0, (0 | B) != (0 | (C = C + 1 | 0)););
								}
							}
							j = P(b[e + 4532 >> 2]), H = P(P(j * P(.00390625)) * P(P(P(P(P(P(b[e + 4696 >> 2]) * P(30517578125e-15)) + P(-1)) * P(.5)) + P(1)) * P(4)));
							r: {
								if (2 != (0 | (N = k[e + 4765 | 0]))) {
									if (j = P(P(1.2999999523162842) / P(b[e + 4576 >> 2])), y = P(j + P(-1)), d[T + 628 >> 2] = y, d[T + 644 >> 2] = P(P(1) - j) + P(P(H * j) * P(-.6000000238418579)), (0 | c) < 2) {
										re = P(-.25), y = P(0);
										break r;
									}
									if (Z = 3 & (C = c - 1 | 0), v = 1, c - 2 >>> 0 >= 3) for (K = -4 & C, E = 0, C = T + 628 | 0, B = T + 644 | 0; d[(z = v << 2) + C >> 2] = y, d[B + z >> 2] = d[T + 644 >> 2], d[(_ = z + 4 | 0) + C >> 2] = y, d[B + _ >> 2] = d[T + 644 >> 2], d[(_ = z + 8 | 0) + C >> 2] = y, d[B + _ >> 2] = d[T + 644 >> 2], d[(z = z + 12 | 0) + C >> 2] = y, d[B + z >> 2] = d[T + 644 >> 2], v = v + 4 | 0, (0 | K) != (0 | (E = E + 4 | 0)););
									if (re = P(-.25), Z) for (E = 0, C = T + 644 | 0; d[628 + ((B = v << 2) + T | 0) >> 2] = y, d[B + C >> 2] = d[T + 644 >> 2], v = v + 1 | 0, (0 | Z) != (0 | (E = E + 1 | 0)););
								} else {
									if (u) for (re = P(P(.20000000298023224) / P(b[e + 4576 >> 2])), v = 0; C = T + (v << 2) | 0, y = P(re + P(P(3) / P(b[C + 228 >> 2]))), d[C + 628 >> 2] = y + P(-1), d[C + 644 >> 2] = P(P(1) - y) - P(y * H), (0 | (v = v + 1 | 0)) != (0 | c););
									re = P(P(P(j * P(-.26249998807907104)) * P(.00390625)) + P(-.25));
								}
								y = P(0), 2 == (0 | N) && (y = P(P(P(P(P(1) - P(P(P(1) - d[T + 700 >> 2]) * d[T + 696 >> 2])) * P(.20000000298023224)) + P(.30000001192092896)) * P(Q(d[e + 10060 >> 2]))));
							}
							if (u) for (v = 0; H = d[e + 7172 >> 2], H = P(P(P(y - H) * P(.4000000059604645)) + H), d[e + 7172 >> 2] = H, d[676 + (u = T + (v << 2) | 0) >> 2] = H, H = d[e + 7176 >> 2], H = P(P(P(re - H) * P(.4000000059604645)) + H), d[e + 7176 >> 2] = H, d[u + 660 >> 2] = H, (0 | (v = v + 1 | 0)) != (0 | c););
							K = e + 4736 | 0, c = I, Y = D, _ = i, B = 0, E = 0, C = 0, D = 0, S = Z = (S = M + 1184 | 0) - 2064 | 0, b[(i = Z + 1560 | 0) >> 2] = 0, b[i + 4 >> 2] = 0, b[(i = Z + 1552 | 0) >> 2] = 0, b[i + 4 >> 2] = 0, b[Z + 1544 >> 2] = 0, b[Z + 1548 >> 2] = 0, b[Z + 1536 >> 2] = 0, b[Z + 1540 >> 2] = 0;
							r: {
								A: {
									i: {
										if ((0 | (u = b[e + 4580 >> 2])) > 0) {
											if (1 != (0 | u)) for (v = -2 & u; d[(i = B << 2) + (I = Z + 1568 | 0) >> 2] = P(1) / d[i + T >> 2], d[(i |= 4) + I >> 2] = P(1) / d[i + T >> 2], B = B + 2 | 0, (0 | v) != (0 | (C = C + 2 | 0)););
											if (1 & u && (d[(i = B << 2) + (Z + 1568 | 0) >> 2] = P(1) / d[i + T >> 2]), 2 == k[e + 4765 | 0]) break i;
											if ((0 | u) <= 0) break A;
											for (B = Y - ((z = b[e + 4640 >> 2]) << 2) | 0, D = b[e + 4588 >> 2], C = 0, c = Z;;) {
												if (y = d[(Z + 1568 | 0) + (C << 2) >> 2], I = 0, D = 65532 & (i = D + z | 0)) for (; d[(u = I << 2) + c >> 2] = d[u + B >> 2] * y, d[(v = 4 | u) + c >> 2] = d[v + B >> 2] * y, d[(v = 8 | u) + c >> 2] = d[v + B >> 2] * y, d[(u |= 12) + c >> 2] = d[u + B >> 2] * y, D >>> 0 > (I = I + 4 | 0) >>> 0;);
												if (!((0 | i) <= (0 | I))) {
													if (u = i + (-1 ^ I) | 0, D = i - I & 3) for (z = 0; d[(v = I << 2) + c >> 2] = d[v + B >> 2] * y, I = I + 1 | 0, (0 | D) != (0 | (z = z + 1 | 0)););
													if (!(u >>> 0 < 3)) for (; d[(u = I << 2) + c >> 2] = d[u + B >> 2] * y, d[(D = u + 4 | 0) + c >> 2] = d[B + D >> 2] * y, d[(D = u + 8 | 0) + c >> 2] = d[B + D >> 2] * y, d[(u = u + 12 | 0) + c >> 2] = d[u + B >> 2] * y, (0 | i) != (0 | (I = I + 4 | 0)););
												}
												if (B = ((D = b[e + 4588 >> 2]) << 2) + B | 0, c = ((z = b[e + 4640 >> 2]) + D << 2) + c | 0, !((0 | (u = b[e + 4580 >> 2])) > (0 | (C = C + 1 | 0)))) break;
											}
											break A;
										}
										if (2 != k[e + 4765 | 0]) break A;
									}
									if ((b[T + 228 >> 2] + 2 | 0) <= (b[e + 4592 >> 2] - b[e + 4640 >> 2] | 0)) {
										if (M = v = Z + 1664 | 0, N = B = Z + 1584 | 0, X = oe = T + 228 | 0, i = b[e + 4588 >> 2], (0 | u) > 0) for (G = i + 5 | 0;;) {
											for (F = 4, V = Zr(z = 16 + (C = U = (-2 - b[X + (E << 2) >> 2] << 2) + c | 0) | 0, i), d[M >> 2] = V, I = 1; y = d[z - (I << 2) >> 2], H = P(y * y), y = d[z + (i - I << 2) >> 2], V += +P(H - P(y * y)), d[w(I, 24) + M >> 2] = V, 5 != (0 | (I = I + 1 | 0)););
											for (W = C + 12 | 0, C = 1;;) {
												if (V = Lr(z, W, i), y = P(V), d[w(C, 20) + M >> 2] = y, d[(C << 2) + M >> 2] = y, I = 1, (5 - C | 0) >= 2) for (; R = C + I | 0, y = P(d[z - (L = I << 2) >> 2] * d[W - L >> 2]), V += +P(y - P(d[(L = i - I << 2) + W >> 2] * d[z + L >> 2])), y = P(V), d[(w(R, 5) + I << 2) + M >> 2] = y, d[(R + w(I, 5) << 2) + M >> 2] = y, (0 | F) != (0 | (I = I + 1 | 0)););
												if (F = F - 1 | 0, W = W - 4 | 0, 5 == (0 | (C = C + 1 | 0))) break;
											}
											for (I = 0, C = U + 16 | 0; fr = (I << 2) + N | 0, nr = P(Lr(C, c, i)), d[fr >> 2] = nr, C = C - 4 | 0, 5 != (0 | (I = I + 1 | 0)););
											if (y = P(Zr(c, G)), H = P(P(P(d[M >> 2] + d[M + 96 >> 2]) * P(.014999999664723873)) + P(1)), Nr(M, y = P(P(1) / (y > H ? y : H)), 25), Nr(N, y, 5), N = N + 20 | 0, M = M + 100 | 0, c = (i << 2) + c | 0, (0 | (E = E + 1 | 0)) == (0 | u)) break;
										}
										if (le = b[e + 4588 >> 2], C = 0, S = i = S - 528 | 0, E = b[e + 4580 >> 2], z = 3 & (c = (0 | (c = w(E, 25))) <= 1 ? 1 : c), I = 0, c - 1 >>> 0 >= 3) for (N = 2147483644 & c; X = (c = I << 2) + (u = i + 80 | 0) | 0, y = NA(P(d[c + v >> 2] * P(131072))), M = P(p(y)) < P(2147483648) ? ~~y : -2147483648, b[X >> 2] = M, X = (M = 4 | c) + u | 0, y = NA(P(d[v + M >> 2] * P(131072))), M = P(p(y)) < P(2147483648) ? ~~y : -2147483648, b[X >> 2] = M, X = (M = 8 | c) + u | 0, y = NA(P(d[v + M >> 2] * P(131072))), M = P(p(y)) < P(2147483648) ? ~~y : -2147483648, b[X >> 2] = M, u = (c |= 12) + u | 0, y = NA(P(d[c + v >> 2] * P(131072))), c = P(p(y)) < P(2147483648) ? ~~y : -2147483648, b[u >> 2] = c, I = I + 4 | 0, (0 | N) != (0 | (D = D + 4 | 0)););
										if (z) for (; u = (c = I << 2) + (i + 80 | 0) | 0, y = NA(P(d[c + v >> 2] * P(131072))), c = P(p(y)) < P(2147483648) ? ~~y : -2147483648, b[u >> 2] = c, I = I + 1 | 0, (0 | z) != (0 | (C = C + 1 | 0)););
										if (u = 3 & (G = (0 | (c = w(E, 5))) <= 1 ? 1 : c), D = 0, I = 0, (be = G - 1 | 0) >>> 0 >= 3) for (z = 2147483644 & G, C = 0; N = (c = I << 2) + i | 0, y = NA(P(d[c + B >> 2] * P(131072))), v = P(p(y)) < P(2147483648) ? ~~y : -2147483648, b[N >> 2] = v, N = (v = 4 | c) + i | 0, y = NA(P(d[v + B >> 2] * P(131072))), v = P(p(y)) < P(2147483648) ? ~~y : -2147483648, b[N >> 2] = v, N = (v = 8 | c) + i | 0, y = NA(P(d[v + B >> 2] * P(131072))), v = P(p(y)) < P(2147483648) ? ~~y : -2147483648, b[N >> 2] = v, v = (c |= 12) + i | 0, y = NA(P(d[c + B >> 2] * P(131072))), c = P(p(y)) < P(2147483648) ? ~~y : -2147483648, b[v >> 2] = c, I = I + 4 | 0, (0 | z) != (0 | (C = C + 4 | 0)););
										if (u) for (; v = (c = I << 2) + i | 0, y = NA(P(d[c + B >> 2] * P(131072))), c = P(p(y)) < P(2147483648) ? ~~y : -2147483648, b[v >> 2] = c, I = I + 1 | 0, (0 | u) != (0 | (D = D + 1 | 0)););
										for (te = e + 4740 | 0, fe = e + 4768 | 0, ee = e + 4656 | 0, D = i + 80 | 0, F = 0, v = 0, S = M = S - 16 | 0, ne = (0 | E) <= 0, N = 2147483647;;) {
											if (u = b[ee >> 2], ne) U = 0, C = 0, c = u;
											else for (J = n[F + 17228 | 0], Ze = b[17216 + (c = F << 2) >> 2], z = b[c + 17136 >> 2], he = b[c + 16832 >> 2], L = 0, C = 0, U = 0, I = i, B = D;;) {
												if (c = z, ke = vA(6229 - u | 0) - 51 | 0, W = b[I + 16 >> 2], X = b[I + 12 >> 2], R = b[I + 8 >> 2], $ = b[I + 4 >> 2], x = b[I >> 2], b[M + 4 >> 2] = 2147483647, b[M + 8 >> 2] = 2147483647, n[0 | (de = (M + 12 | 0) + L | 0)] = 0, (0 | J) > 0) for (pe = R << 7, me = $ << 7, we = x << 7, Ie = W << 8, Re = X << 8, Ve = le << 16 >> 16, x = 0; ie = n[0 | c], $ = n[c + 1 | 0], R = n[c + 2 | 0], X = n[c + 3 | 0], W = n[c + 4 | 0], Xe = w(ie, b[B >> 2]) + ((((w($, b[B + 4 >> 2]) - we | 0) + w(R, b[B + 8 >> 2]) | 0) + w(X, b[B + 12 >> 2]) | 0) + w(W, b[B + 16 >> 2]) << 1) | 0, Pe = w(Xe >> 16, ie) + (w(ie, 65535 & Xe) >> 16) | 0, ie = w($, b[B + 24 >> 2]) + (((w(R, b[B + 28 >> 2]) - me | 0) + w(X, b[B + 32 >> 2]) | 0) + w(W, b[B + 36 >> 2]) << 1) | 0, Pe = (Pe + w($, ie >> 16) | 0) + (w($, 65535 & ie) >> 16) | 0, $ = w(R, b[B + 48 >> 2]) + ((w(X, b[B + 52 >> 2]) - pe | 0) + w(W, b[B + 56 >> 2]) << 1) | 0, $ = (Pe + w(R, $ >> 16) | 0) + (w(R, 65535 & $) >> 16) | 0, R = ((w(W, b[B + 76 >> 2]) << 1) - Re | 0) + w(X, b[B + 72 >> 2]) | 0, R = ($ + w(X, R >> 16) | 0) + (w(X, 65535 & R) >> 16) | 0, X = w(W, b[B + 96 >> 2]) - Ie | 0, (0 | (W = 32801 + ((R + w(W, X >> 16) | 0) + (w(W, 65535 & X) >> 16) | 0) | 0)) < 0 || (X = k[x + Ze | 0], (0 | (W = w(Ve, (zA(R = W + (((0 | (R = X - ke | 0)) > 0 ? R : 0) << 11) | 0) << 16) - 125829120 >> 16) + (k[x + he | 0] << 2) | 0)) > b[M + 4 >> 2] || (b[M + 4 >> 2] = W, b[M + 8 >> 2] = R, n[0 | de] = x, b[M >> 2] = X)), c = c + 5 | 0, (0 | J) != (0 | (x = x + 1 | 0)););
												if (c = 0, C = (0 | (C = b[M + 4 >> 2] + C | 0)) < 0 ? 2147483647 : C, U = (0 | (W = b[M + 8 >> 2] + U | 0)) < 0 ? 2147483647 : W, I = I + 20 | 0, B = B + 100 | 0, (zA(b[M >> 2] + 51 | 0) + u | 0) >= 896 && (c = (zA(b[M >> 2] + 51 | 0) + u | 0) - 896 | 0), u = c, (0 | E) == (0 | (L = L + 1 | 0))) break;
											}
											if ((0 | C) <= (0 | N) && (n[0 | fe] = F, Ke(te, M + 12 | 0, E), N = C, v = c), 3 == (0 | (F = F + 1 | 0))) break;
										}
										if ((0 | E) > 0) for (C = i + 480 | 0, c = b[17136 + (n[0 | fe] << 2) >> 2], B = 0; u = C + w(B, 10) | 0, D = B + te | 0, a[u >> 1] = n[c + w(n[0 | D], 5) | 0] << 7, a[u + 2 >> 1] = n[1 + (c + w(n[0 | D], 5) | 0) | 0] << 7, a[u + 4 >> 1] = n[2 + (c + w(n[0 | D], 5) | 0) | 0] << 7, a[u + 6 >> 1] = n[3 + (c + w(n[0 | D], 5) | 0) | 0] << 7, a[u + 8 >> 1] = n[4 + (c + w(n[0 | D], 5) | 0) | 0] << 7, (0 | E) != (0 | (B = B + 1 | 0)););
										if (z = T + 144 | 0, b[ee >> 2] = v, fr = i, ar = w((zA(U >> (2 == (0 | E) ? 1 : 2)) << 16) - 125829120 >> 16, -3), b[fr + 524 >> 2] = ar, S = M + 16 | 0, !((0 | E) <= 0)) {
											if (B = 0, I = 0, be >>> 0 >= 3) for (u = 2147483644 & G, C = 0; c = i + 480 | 0, d[z + (I << 2) >> 2] = P(a[c + (I << 1) >> 1]) * P(6103515625e-14), d[z + ((D = 1 | I) << 2) >> 2] = P(a[c + (D << 1) >> 1]) * P(6103515625e-14), d[z + ((D = 2 | I) << 2) >> 2] = P(a[c + (D << 1) >> 1]) * P(6103515625e-14), d[z + ((D = 3 | I) << 2) >> 2] = P(a[c + (D << 1) >> 1]) * P(6103515625e-14), I = I + 4 | 0, (0 | u) != (0 | (C = C + 4 | 0)););
											if (c = 3 & G) for (; d[z + (I << 2) >> 2] = P(a[(i + 480 | 0) + (I << 1) >> 1]) * P(6103515625e-14), I = I + 1 | 0, (0 | c) != (0 | (B = B + 1 | 0)););
										}
										if (d[T + 708 >> 2] = P(b[i + 524 >> 2]) * P(.0078125), S = i + 528 | 0, _ ? (n[e + 4769 | 0] = 0, i = 0) : (i = w(b[e + 5744 >> 2], b[e + 4616 >> 2]), k[e + 4723 | 0] && (i = 2 + ((w(i = i << 16 >> 16, i) >>> 0) / 100 | 0) | 0), i = i << 16 >> 16, y = d[T + 708 >> 2], c = P(p(y)) < P(2147483648) ? ~~y : -2147483648, fr = u = e + 4769 | 0, ar = (0 | vA(2900 - b[e + 4716 >> 2] | 0)) < (0 | w(i, c)), n[0 | fr] = ar, y = d[T + 708 >> 2], c = P(p(y)) < P(2147483648) ? ~~y : -2147483648, D = vA(3900 - b[e + 4716 >> 2] | 0), i = k[0 | u] + ((0 | D) < (0 | w(i, c))) | 0, n[0 | u] = i, i = i << 24 >> 24), d[T + 224 >> 2] = P(a[16456 + (i << 1) >> 1]) * P(6103515625e-14), c = Z, B = Y - ((i = b[e + 4640 >> 2]) << 2) | 0, v = b[e + 4588 >> 2], I = 0, (0 | (M = b[e + 4580 >> 2])) > 0) for (E = Z + 1568 | 0, N = (0 | (C = i + v | 0)) <= 0;;) {
											if (!N) for (y = d[(i = I << 2) + E >> 2], D = B - (b[i + oe >> 2] << 2) | 0, i = z + w(I, 20) | 0, H = P(-d[i + 16 >> 2]), j = P(-d[i + 12 >> 2]), re = P(-d[i + 8 >> 2]), se = P(-d[i + 4 >> 2]), Qe = P(-d[i >> 2]), u = 0; i = (F = u << 2) + c | 0, ce = d[B + F >> 2], d[i >> 2] = ce, ce = P(ce + P(Qe * d[D + 8 >> 2])), d[i >> 2] = ce, ce = P(P(se * d[D + 4 >> 2]) + ce), d[i >> 2] = ce, ce = P(P(re * d[D >> 2]) + ce), d[i >> 2] = ce, ce = P(P(j * d[D - 4 >> 2]) + ce), d[i >> 2] = ce, d[i >> 2] = y * P(P(H * d[D - 8 >> 2]) + ce), D = D + 4 | 0, (0 | C) != (0 | (u = u + 1 | 0)););
											if (B = (v << 2) + B | 0, c = (C << 2) + c | 0, (0 | M) == (0 | (I = I + 1 | 0))) break;
										}
										break r;
									}
									Cr(8520, 4136, 63), l();
								}
								wr(T + 144 | 0, 0, w(u, 20)), b[T + 708 >> 2] = 0, b[e + 4656 >> 2] = 0;
							}
							R = Z + 1536 | 0, b[e + 4664 >> 2] ? y = P(.009999999776482582) : (y = d[T + 700 >> 2], y = P(P(P(Je(+P(d[T + 708 >> 2] / P(3)))) / P(1e4)) / P(P(y * P(.75)) + P(.25)))), S = u = S - 1696 | 0, n[e + 4767 | 0] = 4, H = ve(u + 1632 | 0, Z, y, B = (i = b[e + 4640 >> 2]) + b[e + 4588 >> 2] | 0, b[e + 4580 >> 2], i);
							r: if (!(b[e + 4664 >> 2] | !b[e + 4632 >> 2] | 4 != b[e + 4580 >> 2])) for (c = 3, y = ve(i = u + 1536 | 0, Z + (B << 3) | 0, y, B, 2, b[e + 4640 >> 2]), ye(R, i, b[e + 4640 >> 2]), M = e + 4500 | 0, E = B << 1, j = P(H - y), N = u + (B << 2) | 0, H = P(34028234663852886e22);;) {
								if (i = c, Yr(v = u + 1600 | 0, M, R, c, b[e + 4640 >> 2]), I = u + 1536 | 0, S = D = S - 32 | 0, ge(D, v, z = b[e + 4640 >> 2]), !((0 | z) <= 0)) {
									if (C = 0, c = 0, z >>> 0 >= 4) for (F = -4 & z, v = 0; d[I + (c << 2) >> 2] = P(a[D + (c << 1) >> 1]) * P(.000244140625), d[I + ((W = 1 | c) << 2) >> 2] = P(a[D + (W << 1) >> 1]) * P(.000244140625), d[I + ((W = 2 | c) << 2) >> 2] = P(a[D + (W << 1) >> 1]) * P(.000244140625), d[I + ((W = 3 | c) << 2) >> 2] = P(a[D + (W << 1) >> 1]) * P(.000244140625), c = c + 4 | 0, (0 | F) != (0 | (v = v + 4 | 0)););
									if (v = 3 & z) for (; d[I + (c << 2) >> 2] = P(a[D + (c << 1) >> 1]) * P(.000244140625), c = c + 1 | 0, (0 | v) != (0 | (C = C + 1 | 0)););
								}
								if (S = D + 32 | 0, Ee(u, I, Z, E, b[e + 4640 >> 2]), V = Zr(u + ((c = b[e + 4640 >> 2]) << 2) | 0, B - c | 0), c = b[e + 4640 >> 2], (y = P(V + Zr(N + (c << 2) | 0, B - c | 0))) < j) n[e + 4767 | 0] = i, j = y;
								else if (y > H) break r;
								if (c = i - 1 | 0, H = y, !i) break;
							}
							4 == k[e + 4767 | 0] && (ye(R, u + 1632 | 0, b[e + 4640 >> 2]), 4 == k[e + 4767 | 0]) || !(b[e + 4664 >> 2] | !b[e + 4632 >> 2]) & 4 == b[e + 4580 >> 2] || (Cr(11383, 4367, 103), l()), fe = T + 16 | 0, ne = e + 4500 | 0, I = 0, x = 0, Ze = 0, S = $ = (S = L = (S = u + 1696 | 0) - 64 | 0) - 96 | 0;
							r: {
								A: {
									i: {
										if (!(1 != b[e + 4632 >> 2] & 4 != k[e + 4767 | 0])) {
											if (i = a[e + 4532 >> 1], i = 3146 + (w(i, -5) + (w(i, 59246) >> 16) | 0) | 0, (0 | (W = (2 == b[e + 4580 >> 2] ? i >> 1 : 0) + i | 0)) <= 0) break i;
											if (Dr($ + 32 | 0, R, b[e + 4640 >> 2]), 1 == b[e + 4632 >> 2] && !((0 | (i = n[e + 4767 | 0])) > 3 || (Yr(c = $ - -64 | 0, ne, R, i, b[e + 4640 >> 2]), Dr($, c, b[e + 4640 >> 2]), Ze = 1, (0 | (c = b[e + 4640 >> 2])) <= 0))) {
												if (i = k[e + 4767 | 0], u = w(i, i) << 11 << 16 >> 16, i = 0, 1 != (0 | c)) for (v = -2 & c; a[(B = (D = i << 1) + (C = $ + 32 | 0) | 0) >> 1] = (a[B >> 1] >>> 1) + (w(u, a[D + $ >> 1]) >>> 16), a[(C = (D |= 2) + C | 0) >> 1] = (a[C >> 1] >>> 1) + (w(u, a[D + $ >> 1]) >>> 16), i = i + 2 | 0, (0 | v) != (0 | (I = I + 2 | 0)););
												1 & c && (a[(c = (i <<= 1) + ($ + 32 | 0) | 0) >> 1] = (a[c >> 1] >>> 1) + (w(u, a[i + $ >> 1]) >>> 16));
											}
											if (le = e + 4744 | 0, U = b[e + 4692 >> 2], me = $ + 32 | 0, J = b[e + 4660 >> 2], I = 0, S = te = S - 128 | 0, (F = n[e + 4765 | 0]) >>> 0 < 3) {
												if (De(R, b[U + 36 >> 2], a[U + 2 >> 1]), v = te - (15 + (g[U >> 1] << 2) & 524272) | 0, S = v, u = b[U + 8 >> 2], B = b[U + 12 >> 2], M = a[U >> 1], 1 & (c = a[U + 2 >> 1])) Cr(10940, 4020, 49), l();
												else if ((0 | M) > 0) for (X = (0 | c) < 2;;) {
													if (C = 0, z = 0, i = c, !X) for (; z = (((E = (G = (N = w(g[(E = (D = i - 1 | 0) << 1) + R >> 1] - (k[u + D | 0] << 7) << 16 >> 16, a[B + E >> 1])) - (C >> 1) | 0) >> 31) ^ G) - E | 0) + z + (((N = (ee = (C = w(g[(C = (D = i - 2 | 0) << 1) + R >> 1] - (k[u + D | 0] << 7) << 16 >> 16, a[B + C >> 1])) - (N >> 1) | 0) >> 31) ^ ee) - N) | 0, E = i >>> 0 > 3, i = D, E;);
													if (b[v + (I << 2) >> 2] = z, u = c + u | 0, B = (c << 1) + B | 0, (0 | M) == (0 | (I = I + 1 | 0))) break;
												}
												if (S = i = he = v - (c = 15 + (J << 2) & -16) | 0, Ue(v, i, a[U >> 1], J), S = i = ke = i - c | 0, S = de = i - (J << 4) | 0, (0 | J) > 0) for (we = F >>> 1 | 0, Ie = W << 14 >> 16;;) {
													if (ie = b[(Re = x << 2) + he >> 2], (0 | (v = a[U + 2 >> 1])) > 0) for (I = (i = w(v, ie)) + b[U + 8 >> 2] | 0, z = b[U + 12 >> 2] + (i << 1) | 0, D = 0; c = a[(i = D << 1) + z >> 1], a[i + (te + 80 | 0) >> 1] = w(c, g[i + R >> 1] - (k[D + I | 0] << 7) << 16 >> 16) >>> 14, u = a[i + me >> 1], E = u <<= (M = m((u ^ (C = u >> 31)) - C | 0)) - 1, c = w(c, c), C = m(c), B = dA(u = (w(c = 536870911 / ((B = c << C - 1) >> 16) << 16 >> 16, 65535 & u) >> 16) + w(c, u >> 16) | 0, u >> 31, B, B >> 31), c = (u + w(c, (B = E - (-8 & ((536870911 & O) << 3 | B >>> 29)) | 0) >> 16) | 0) + (w(c, 65535 & B) >> 16) | 0, u = i + (te + 48 | 0) | 0, (0 | (i = M - C | 0)) <= -9 ? (B = -2147483648 >> (i = -8 - i | 0), i = ((0 | c) > (0 | (C = 2147483647 >>> i | 0)) ? C : (0 | c) > (0 | B) ? c : B) << i) : i = i + 29 >>> 0 < 53 ? c >> i + 8 : 0, a[u >> 1] = i, (0 | v) != (0 | (D = D + 1 | 0)););
													for (AA(te, Ve = te + 32 | 0, U, ie), be = de + (x << 4) | 0, Xe = te + 80 | 0, $e = te + 48 | 0, er = b[U + 32 >> 2], Ar = a[U + 6 >> 1], D = W, F = a[U + 2 >> 1], B = 0, S = G = S - 320 | 0, u = a[U + 4 >> 1] << 16 >> 16, z = -10;;) {
														c = z << 10;
														t: if ((0 | z) > 0) i = 922 | c, c = c - 102 | 0;
														else {
															switch (i = c + 1024 | 0, z + 1 | 0) {
																case 1:
																	i = 922 | c;
																	break t;
																default: i |= 102;
																case 0:
															}
															c |= 102;
														}
														if (b[G + (C = 40 + (z << 2) | 0) >> 2] = w(i << 16 >> 16, u) >> 16, b[(G + 80 | 0) + C >> 2] = w(c << 16 >> 16, u) >> 16, 10 == (0 | (z = z + 1 | 0))) break;
													}
													if (a[G + 224 >> 1] = 0, b[G + 192 >> 2] = 0, (0 | F) <= 0) v = 0;
													else {
														for (pe = D << 16 >> 16, z = F, D = 1;;) {
															X = z, z = z - 1 | 0;
															t: {
																f: {
																	n: {
																		a: {
																			o: if (!(I = (0 | D) <= 0)) {
																				for (u = er + a[(i = z << 1) + te >> 1] | 0, v = a[i + Xe >> 1], M = k[z + Ve | 0], C = a[i + $e >> 1], c = 0;;) {
																					B = w(M, a[(N = (E = G + 224 | 0) + (c << 1) | 0) >> 1]) >> 8, i = (0 | (i = (0 | (i = w(Ar, v - B << 16 >> 16) >> 16)) <= -10 ? -10 : i)) >= 9 ? 9 : i, n[((G + 240 | 0) + (c << 4) | 0) + z | 0] = i, oe = N, ee = B + b[(N = 40 + (i << 2) | 0) + (G + 80 | 0) >> 2] | 0, a[oe >> 1] = ee, oe = c + D | 0, B = B + b[G + N >> 2] | 0, a[E + (oe << 1) >> 1] = B, ir = N = (E = G + 192 | 0) + (c << 2) | 0, Pe = b[N >> 2];
																					s: if ((0 | i) >= 3) {
																						if (3 == (0 | i)) {
																							N = 280, We = k[u + 7 | 0];
																							break s;
																						}
																						N = (i = w(i, 43)) + 151 | 0, We = i + 108 | 0;
																					} else if ((0 | i) <= -4) {
																						if (-4 == (0 | i)) {
																							N = k[u + 1 | 0], We = 280;
																							break s;
																						}
																						N = (i = w(i, -43)) + 65 | 0, We = i + 108 | 0;
																					} else N = k[5 + (i = i + u | 0) | 0], We = k[i + 4 | 0];
																					if (i = v - ee << 16 >> 16, b[ir >> 2] = (Pe + w(We, pe) | 0) + w(C, w(i, i)), i = v - B << 16 >> 16, b[E + (oe << 2) >> 2] = (Pe + w(N, pe) | 0) + w(C, w(i, i)), (0 | D) == (0 | (c = c + 1 | 0))) break;
																				}
																				s: {
																					c: {
																						if ((0 | D) >= 3) {
																							if (c = 0, (0 | (I = b[G + 208 >> 2])) < (0 | (i = b[G + 192 >> 2]))) break c;
																							C = I, I = i;
																							break s;
																						}
																						if (I) break o;
																						if (n[0 | (c = (i = (G + 240 | 0) + z | 0) + (D << 4) | 0)] = k[0 | i] + 1, 1 != (0 | D) && (n[c + 16 | 0] = k[i + 16 | 0] + 1), c = (0 | D) > 1, D = i = D << 1, c) break t;
																						break f;
																					}
																					b[G + 208 >> 2] = i, b[G + 192 >> 2] = I, c = g[G + 224 >> 1], a[G + 224 >> 1] = g[G + 232 >> 1], a[G + 232 >> 1] = c, c = 4, C = i;
																				}
																				if (b[G + 176 >> 2] = I, b[G + 160 >> 2] = C, b[G + 304 >> 2] = c, i = 1, (0 | (c = b[G + 212 >> 2])) >= (0 | (u = b[G + 196 >> 2])) ? (B = c, c = u) : (b[G + 212 >> 2] = u, b[G + 196 >> 2] = c, i = g[G + 226 >> 1], a[G + 226 >> 1] = g[G + 234 >> 1], a[G + 234 >> 1] = i, i = 5, B = u), b[G + 180 >> 2] = c, b[G + 164 >> 2] = B, b[G + 308 >> 2] = i, u = 2, (0 | (i = b[G + 216 >> 2])) >= (0 | (v = b[G + 200 >> 2])) ? (M = i, i = v) : (b[G + 216 >> 2] = v, b[G + 200 >> 2] = i, u = g[G + 228 >> 1], a[G + 228 >> 1] = g[G + 236 >> 1], a[G + 236 >> 1] = u, u = 6, M = v), b[G + 184 >> 2] = i, b[G + 168 >> 2] = M, b[G + 312 >> 2] = u, ee = 3, (0 | (u = b[G + 220 >> 2])) >= (0 | (E = b[G + 204 >> 2])) ? (v = u, u = E) : (b[G + 220 >> 2] = E, b[G + 204 >> 2] = u, v = g[G + 230 >> 1], a[G + 230 >> 1] = g[G + 238 >> 1], a[G + 238 >> 1] = v, ee = 7, v = E), b[G + 316 >> 2] = ee, b[G + 188 >> 2] = u, b[G + 172 >> 2] = v, (0 | ((0 | v) > (0 | (N = (0 | M) > (0 | (ee = (0 | B) > (0 | C) ? C : B)) ? ee : M)) ? N : v)) < (0 | ((0 | u) < (0 | (E = (0 | i) < (0 | (oe = (0 | c) < (0 | (I = (0 | I) > 0 ? I : 0)) ? I : c)) ? oe : i)) ? E : u))) break a;
																				break n;
																			}
																			i = D << 1;
																			break f;
																		}
																		for (; E = (c = (i = (0 | u) > (0 | E) ? 3 : (0 | i) > (0 | oe) ? 2 : (0 | c) > (0 | I)) << 2) | (u = G + 304 | 0), I = u, v = (u = (0 | v) < (0 | N) ? 3 : (0 | M) < (0 | ee) ? 2 : (0 | B) < (0 | C)) << 2, b[E >> 2] = 4 ^ b[(I | v) >> 2], B = 4 | u, b[((C = G + 192 | 0) | c) >> 2] = b[C + (B << 2) >> 2], b[(c | G + 176) >> 2] = 0, a[((c = G + 224 | 0) | i << 1) >> 1] = g[(c | B << 1) >> 1], b[(v | G + 160) >> 2] = 2147483647, i = (c = G + 240 | 0) + (i << 4) | 0, u = b[4 + (c = c + (u << 4) | 0) >> 2], b[i >> 2] = b[c >> 2], b[i + 4 >> 2] = u, u = b[c + 12 >> 2], b[i + 8 >> 2] = b[c + 8 >> 2], b[i + 12 >> 2] = u, C = b[G + 160 >> 2], ee = (0 | (B = b[G + 164 >> 2])) > (0 | C) ? C : B, N = (0 | (M = b[G + 168 >> 2])) > (0 | ee) ? ee : M, v = b[G + 172 >> 2], I = (0 | (i = b[G + 176 >> 2])) > 0 ? i : 0, oe = (0 | (c = b[G + 180 >> 2])) < (0 | I) ? I : c, E = (0 | (i = b[G + 184 >> 2])) < (0 | oe) ? oe : i, (0 | ((0 | v) > (0 | N) ? N : v)) < (0 | ((0 | (u = b[G + 188 >> 2])) < (0 | E) ? E : u)););
																	}
																	n[0 | (i = (G + 240 | 0) + z | 0)] = k[0 | i] + (b[G + 304 >> 2] >>> 2 | 0), n[i + 16 | 0] = k[i + 16 | 0] + (b[G + 308 >> 2] >>> 2 | 0), n[i + 48 | 0] = k[i + 48 | 0] + (b[G + 316 >> 2] >>> 2 | 0), n[i + 32 | 0] = k[i + 32 | 0] + (b[G + 312 >> 2] >>> 2 | 0);
																	break t;
																}
																if (u = 0, C = 1 + (D = (v = (0 | (c = i)) <= 3 ? 3 : c) - c | 0) & 3) for (; n[((B = G + 240 | 0) + (c << 4) | 0) + z | 0] = k[(B + (c - i << 4) | 0) + z | 0], c = c + 1 | 0, (0 | C) != (0 | (u = u + 1 | 0)););
																if (D >>> 0 < 3) D = i;
																else {
																	for (; n[((u = G + 240 | 0) + (c << 4) | 0) + z | 0] = k[(u + (c - i << 4) | 0) + z | 0], n[(u + ((D = c + 1 | 0) << 4) | 0) + z | 0] = k[(u + (D - i << 4) | 0) + z | 0], n[(u + ((D = c + 2 | 0) << 4) | 0) + z | 0] = k[(u + (D - i << 4) | 0) + z | 0], n[(u + ((D = c + 3 | 0) << 4) | 0) + z | 0] = k[(u + (D - i << 4) | 0) + z | 0], c = c + 4 | 0, (0 | v) != (0 | D););
																	D = i;
																}
															}
															if (!((0 | X) > 1)) break;
														}
														z = b[G + 220 >> 2], c = b[G + 216 >> 2], i = b[G + 212 >> 2], u = b[G + 208 >> 2], C = b[G + 204 >> 2], D = b[G + 200 >> 2], B = b[G + 196 >> 2], v = b[G + 192 >> 2];
													}
													if (i = (0 | (I = (0 | c) > (0 | (ee = (0 | i) > (0 | (X = (0 | u) > (0 | (N = (0 | C) > (0 | (E = (0 | D) > (0 | (M = (0 | v) < (0 | B) ? v : B)) ? M : D)) ? E : C)) ? N : u)) ? X : i)) ? ee : c)) > (0 | z) ? 7 : (0 | c) < (0 | ee) ? 6 : (0 | i) < (0 | X) ? 5 : (0 | u) < (0 | N) ? 4 : (0 | C) < (0 | E) ? 3 : (0 | D) < (0 | M) ? 2 : (0 | v) > (0 | B), (0 | F) > 0 && Ke(be, (G + 240 | 0) + (i << 4 & 48) | 0, F), n[0 | be] = k[0 | be] + (i >>> 2 | 0), S = G + 320 | 0, D = b[U + 16 >> 2] + w(we, a[U >> 1]) | 0, c = ke + Re | 0, i = ie ? k[(D = D + ie | 0) - 1 | 0] : 256, fr = c, ar = w(Ie, 67108864 - (zA(i - k[0 | D] | 0) << 16) >> 16) + ((0 | I) < (0 | z) ? I : z) | 0, b[fr >> 2] = ar, (0 | J) == (0 | (x = x + 1 | 0))) break;
												}
												Ue(ke, te + 124 | 0, J, 1), i = b[te + 124 >> 2], n[0 | le] = b[he + (i << 2) >> 2], Ke(le + 1 | 0, de + (i << 4) | 0, a[U + 2 >> 1]), yr(R, le, U), S = te + 128 | 0;
											} else Cr(8343, 3812, 63), l();
											if (ge(i = L + 32 | 0, R, b[e + 4640 >> 2]), Ze) Yr(i = $ - -64 | 0, ne, R, n[e + 4767 | 0], b[e + 4640 >> 2]), ge(L, i, b[e + 4640 >> 2]);
											else {
												if ((0 | (c = b[e + 4640 >> 2])) >= 17) break A;
												Ke(L, i, c << 1);
											}
											S = $ + 96 | 0;
											break r;
										}
										Cr(11633, 3556, 51), l();
									}
									Cr(10298, 3556, 63), l();
								}
								Cr(4776, 3556, 104), l();
							}
							if (!((0 | (u = b[e + 4640 >> 2])) <= 0)) {
								if (i = 0, c = 0, u >>> 0 >= 4) for (v = -4 & u, D = 0; d[fe + (c << 2) >> 2] = P(a[L + (c << 1) >> 1]) * P(.000244140625), d[fe + ((C = 1 | c) << 2) >> 2] = P(a[L + (C << 1) >> 1]) * P(.000244140625), d[fe + ((C = 2 | c) << 2) >> 2] = P(a[L + (C << 1) >> 1]) * P(.000244140625), d[fe + ((C = 3 | c) << 2) >> 2] = P(a[L + (C << 1) >> 1]) * P(.000244140625), c = c + 4 | 0, (0 | v) != (0 | (D = D + 4 | 0)););
								if (D = 3 & u) for (; d[fe + (c << 2) >> 2] = P(a[L + (c << 1) >> 1]) * P(.000244140625), c = c + 1 | 0, (0 | D) != (0 | (i = i + 1 | 0)););
								if (!((0 | u) <= 0)) {
									if (i = 0, c = 0, u >>> 0 >= 4) for (B = -4 & u, v = fe - -64 | 0, C = L + 32 | 0, D = 0; d[v + (c << 2) >> 2] = P(a[C + (c << 1) >> 1]) * P(.000244140625), d[v + ((I = 1 | c) << 2) >> 2] = P(a[C + (I << 1) >> 1]) * P(.000244140625), d[v + ((I = 2 | c) << 2) >> 2] = P(a[C + (I << 1) >> 1]) * P(.000244140625), d[v + ((I = 3 | c) << 2) >> 2] = P(a[C + (I << 1) >> 1]) * P(.000244140625), c = c + 4 | 0, (0 | B) != (0 | (D = D + 4 | 0)););
									if (u &= 3) for (; d[(fe + (c << 2) | 0) - -64 >> 2] = P(a[32 + (L + (c << 1) | 0) >> 1]) * P(.000244140625), c = c + 1 | 0, (0 | u) != (0 | (i = i + 1 | 0)););
								}
							}
							if (S = L - -64 | 0, C = b[e + 4580 >> 2], S = i = S - 768 | 0, Ee(i, fe, Z, D = (B = (c = b[e + 4588 >> 2]) + (u = b[e + 4640 >> 2]) | 0) << 1, u), y = d[T >> 2], fr = T, nr = P(Zr(v = i + (u << 2) | 0, c) * +P(y * y)), d[fr + 712 >> 2] = nr, y = d[T + 4 >> 2], fr = T, nr = P(Zr(B = v + (B << 2) | 0, c) * +P(y * y)), d[fr + 716 >> 2] = nr, 4 == (0 | C) && (Ee(i, fe - -64 | 0, Z + (D << 2) | 0, D, u), y = d[T + 8 >> 2], fr = T, nr = P(Zr(v, c) * +P(y * y)), d[fr + 720 >> 2] = nr, y = d[T + 12 >> 2], fr = T, nr = P(Zr(B, c) * +P(y * y)), d[fr + 724 >> 2] = nr), S = i + 768 | 0, u = b[4 + (c = Z + 1560 | 0) >> 2], b[(i = e + 4524 | 0) >> 2] = b[c >> 2], b[i + 4 >> 2] = u, u = b[4 + (c = Z + 1552 | 0) >> 2], b[(i = e + 4516 | 0) >> 2] = b[c >> 2], b[i + 4 >> 2] = u, c = b[Z + 1548 >> 2], b[(i = e + 4508 | 0) >> 2] = b[Z + 1544 >> 2], b[i + 4 >> 2] = c, i = b[Z + 1540 >> 2], b[e + 4500 >> 2] = b[Z + 1536 >> 2], b[e + 4504 >> 2] = i, B = 0, C = 0, S = i = (S = Z + 2064 | 0) - 16 | 0, 2 == k[e + 4765 | 0]) {
								if (V = _e(+P(P(d[T + 708 >> 2] + P(-12)) * P(-.25))), !((0 | (E = b[e + 4580 >> 2])) <= 0)) {
									if (y = P(P(P(1 / (V + 1)) * P(-.5)) + P(1)), E >>> 0 >= 4) for (u = -4 & E; d[(D = (c = Ae << 2) + T | 0) >> 2] = y * d[D >> 2], d[(D = T + (4 | c) | 0) >> 2] = y * d[D >> 2], d[(D = T + (8 | c) | 0) >> 2] = y * d[D >> 2], d[(c = T + (12 | c) | 0) >> 2] = y * d[c >> 2], Ae = Ae + 4 | 0, (0 | u) != (0 | (B = B + 4 | 0)););
									if (c = 3 & E) for (; d[(u = T + (Ae << 2) | 0) >> 2] = y * d[u >> 2], Ae = Ae + 1 | 0, (0 | c) != (0 | (C = C + 1 | 0)););
								}
							} else E = b[e + 4580 >> 2];
							if (D = e + 4736 | 0, v = e + 7168 | 0, c = b[e + 4588 >> 2], V = Je(+P(P(P(P(b[e + 4716 >> 2]) * P(-.0078125)) + P(21)) * P(.33000001311302185))), !((0 | E) <= 0)) {
								if (y = P(V / +(0 | c)), Ae = 0, 1 != (0 | E)) for (C = -2 & E, c = T + 712 | 0, B = 0; H = d[(I = (u = Ae << 2) + T | 0) >> 2], H = P(Q(P(P(H * H) + P(d[c + u >> 2] * y)))), d[I >> 2] = H < P(32767) ? H : P(32767), H = d[(I = (u |= 4) + T | 0) >> 2], H = P(Q(P(P(H * H) + P(d[c + u >> 2] * y)))), d[I >> 2] = H < P(32767) ? H : P(32767), Ae = Ae + 2 | 0, (0 | C) != (0 | (B = B + 2 | 0)););
								if (1 & E && (H = d[(c = T + (Ae << 2) | 0) >> 2], y = P(Q(P(P(H * H) + P(d[c + 712 >> 2] * y)))), d[c >> 2] = y < P(32767) ? y : P(32767)), !((0 | E) <= 0)) {
									if (C = 0, Ae = 0, E >>> 0 >= 4) for (I = -4 & E, B = 0; z = (c = Ae << 2) + i | 0, y = P(d[c + T >> 2] * P(65536)), u = P(p(y)) < P(2147483648) ? ~~y : -2147483648, b[z >> 2] = u, z = (u = 4 | c) + i | 0, y = P(d[u + T >> 2] * P(65536)), u = P(p(y)) < P(2147483648) ? ~~y : -2147483648, b[z >> 2] = u, z = (u = 8 | c) + i | 0, y = P(d[u + T >> 2] * P(65536)), u = P(p(y)) < P(2147483648) ? ~~y : -2147483648, b[z >> 2] = u, u = (c |= 12) + i | 0, y = P(d[c + T >> 2] * P(65536)), c = P(p(y)) < P(2147483648) ? ~~y : -2147483648, b[u >> 2] = c, Ae = Ae + 4 | 0, (0 | I) != (0 | (B = B + 4 | 0)););
									if (u = 3 & E) for (; B = (c = Ae << 2) + i | 0, y = P(d[c + T >> 2] * P(65536)), c = P(p(y)) < P(2147483648) ? ~~y : -2147483648, b[B >> 2] = c, Ae = Ae + 1 | 0, (0 | u) != (0 | (C = C + 1 | 0)););
								}
							}
							if (Ke(T + 728 | 0, i, E << 2), n[T + 744 | 0] = k[e + 7168 | 0], dr(D, i, v, 2 == (0 | _), b[e + 4580 >> 2]), !((0 | (u = b[e + 4580 >> 2])) <= 0)) {
								if (C = 0, Ae = 0, u >>> 0 >= 4) for (D = -4 & u, B = 0; d[(c = Ae << 2) + T >> 2] = P(b[i + c >> 2]) * P(152587890625e-16), d[(v = 4 | c) + T >> 2] = P(b[i + v >> 2]) * P(152587890625e-16), d[(v = 8 | c) + T >> 2] = P(b[i + v >> 2]) * P(152587890625e-16), d[(c |= 12) + T >> 2] = P(b[i + c >> 2]) * P(152587890625e-16), Ae = Ae + 4 | 0, (0 | D) != (0 | (B = B + 4 | 0)););
								if (c = 3 & u) for (; d[(u = Ae << 2) + T >> 2] = P(b[i + u >> 2]) * P(152587890625e-16), Ae = Ae + 1 | 0, (0 | c) != (0 | (C = C + 1 | 0)););
							}
							if (2 == (0 | (c = k[e + 4765 | 0])) ? (Ae = !(P(P(P(b[e + 4712 >> 2]) * P(30517578125e-15)) + d[T + 708 >> 2]) > P(1)), n[e + 4766 | 0] = Ae) : Ae = n[e + 4766 | 0], d[T + 692 >> 2] = P(P(P(a[(16448 + (c << 24 >> 24 << 1 & -4) | 0) + (Ae << 1) >> 1]) * P(.0009765625)) * P(.800000011920929)) + P(P(d[T + 700 >> 2] * P(-.20000000298023224)) + P(P(d[T + 696 >> 2] * P(-.10000000149011612)) + P(P(P(P(b[e + 4532 >> 2]) * P(-.20000000298023224)) * P(.00390625)) + P(P(P(b[e + 4628 >> 2]) * P(-.05000000074505806)) + P(1.2000000476837158))))), S = i + 16 | 0, !(!b[e + 6092 >> 2] | b[e + 4532 >> 2] < 78)) {
								if (i = b[e + 5748 >> 2], b[4724 + ((i << 2) + e | 0) >> 2] = 1, Ke(o + 9232 | 0, e + 148 | 0, 4352), u = 6100 + (w(i, 36) + e | 0) | 0, i = g[K + 32 >> 1] | g[K + 34 >> 1] << 16, a[u + 32 >> 1] = i, a[u + 34 >> 1] = i >>> 16, c = g[(i = K) + 28 >> 1] | g[i + 30 >> 1] << 16, D = g[i + 24 >> 1] | g[i + 26 >> 1] << 16, a[u + 24 >> 1] = D, a[u + 26 >> 1] = D >>> 16, a[u + 28 >> 1] = c, a[u + 30 >> 1] = c >>> 16, c = g[i + 20 >> 1] | g[i + 22 >> 1] << 16, D = g[i + 16 >> 1] | g[i + 18 >> 1] << 16, a[u + 16 >> 1] = D, a[u + 18 >> 1] = D >>> 16, a[u + 20 >> 1] = c, a[u + 22 >> 1] = c >>> 16, c = g[i + 12 >> 1] | g[i + 14 >> 1] << 16, D = g[i + 8 >> 1] | g[i + 10 >> 1] << 16, a[u + 8 >> 1] = D, a[u + 10 >> 1] = D >>> 16, a[u + 12 >> 1] = c, a[u + 14 >> 1] = c >>> 16, c = g[i + 4 >> 1] | g[i + 6 >> 1] << 16, i = g[i >> 1] | g[i + 2 >> 1] << 16, a[u >> 1] = i, a[u + 2 >> 1] = i >>> 16, a[u + 4 >> 1] = c, a[u + 6 >> 1] = c >>> 16, Ke(o + 48 | 0, o + 8484 | 0, (i = b[e + 4580 >> 2]) << 2), c = b[e + 5748 >> 2], b[4720 + ((c << 2) + e | 0) >> 2] && c || (n[e + 4540 | 0] = k[e + 7168 | 0], c = k[0 | u] + k[e + 6096 | 0] << 24 >> 24, n[0 | u] = (0 | c) >= 63 ? 63 : c), _r(o + 1344 | 0, u, e + 4540 | 0, 2 == (0 | _), i), !((0 | (D = b[e + 4580 >> 2])) <= 0)) {
									if (v = 0, c = 0, D >>> 0 >= 4) for (z = -4 & D, B = 0; I = o + 1344 | 0, d[(i = c << 2) + (C = o + 8484 | 0) >> 2] = P(b[I + i >> 2]) * P(152587890625e-16), d[(Ae = 4 | i) + C >> 2] = P(b[I + Ae >> 2]) * P(152587890625e-16), d[(Ae = 8 | i) + C >> 2] = P(b[I + Ae >> 2]) * P(152587890625e-16), d[(i |= 12) + C >> 2] = P(b[i + I >> 2]) * P(152587890625e-16), c = c + 4 | 0, (0 | z) != (0 | (B = B + 4 | 0)););
									if (i = 3 & D) for (; d[(D = c << 2) + (o + 8484 | 0) >> 2] = P(b[D + (o + 1344 | 0) >> 2]) * P(152587890625e-16), c = c + 1 | 0, (0 | i) != (0 | (v = v + 1 | 0)););
								}
								q(e, i = o + 8484 | 0, u, o + 9232 | 0, 6208 + (w(b[e + 5748 >> 2], 320) + e | 0) | 0, Y), Ke(i, o + 48 | 0, b[e + 4580 >> 2] << 2);
							}
							for (D = fA(K, b[e + 4580 >> 2]), c = b[A + 44 >> 2], b[(i = W = o + 5784 | 0) >> 2] = b[A + 40 >> 2], b[i + 4 >> 2] = c, c = b[A + 36 >> 2], b[(i = X = o + 5776 | 0) >> 2] = b[A + 32 >> 2], b[i + 4 >> 2] = c, c = b[A + 28 >> 2], b[(i = G = o + 5768 | 0) >> 2] = b[A + 24 >> 2], b[i + 4 >> 2] = c, c = b[A + 20 >> 2], b[(i = U = o + 5760 | 0) >> 2] = b[A + 16 >> 2], b[i + 4 >> 2] = c, c = b[A + 12 >> 2], b[(i = R = o + 5752 | 0) >> 2] = b[A + 8 >> 2], b[i + 4 >> 2] = c, i = b[A + 4 >> 2], b[o + 5744 >> 2] = b[A >> 2], b[o + 5748 >> 2] = i, Ke(o + 9232 | 0, z = e + 148 | 0, 4352), L = 2 == (0 | _), x = t - 5 | 0, T = e + 7168 | 0, Z = e + 4772 | 0, $ = b[e + 5768 >> 2], te = g[e + 5772 >> 1], fe = k[e + 4770 | 0], E = 256, Ae = -1, u = 0, i = 0, C = -1;;) {
								if (v = (0 | D) == (0 | Ae)) c = u;
								else if ((0 | C) != (0 | D)) {
									if (Ge && (c = b[o + 5748 >> 2], b[A >> 2] = b[o + 5744 >> 2], b[A + 4 >> 2] = c, c = b[W + 4 >> 2], b[A + 40 >> 2] = b[W >> 2], b[A + 44 >> 2] = c, c = b[X + 4 >> 2], b[A + 32 >> 2] = b[X >> 2], b[A + 36 >> 2] = c, c = b[G + 4 >> 2], b[A + 24 >> 2] = b[G >> 2], b[A + 28 >> 2] = c, c = b[U + 4 >> 2], b[A + 16 >> 2] = b[U >> 2], b[A + 20 >> 2] = c, c = b[R + 4 >> 2], b[A + 8 >> 2] = b[R >> 2], b[A + 12 >> 2] = c, Ke(z, o + 9232 | 0, 4352), a[e + 5772 >> 1] = te, n[e + 4770 | 0] = fe, b[e + 5768 >> 2] = $), q(e, o + 8484 | 0, K, z, Z, Y), (B = !Me & 6 == (0 | Ge)) && (I = b[A + 20 >> 2], b[(c = o + 5736 | 0) >> 2] = b[A + 16 >> 2], b[c + 4 >> 2] = I, I = b[A + 12 >> 2], b[(c = o + 5728 | 0) >> 2] = b[A + 8 >> 2], b[c + 4 >> 2] = I, c = b[A + 4 >> 2], b[o + 5720 >> 2] = b[A >> 2], b[o + 5724 >> 2] = c, Ne = b[A + 24 >> 2], I = b[A + 40 >> 2], b[(c = o + 5704 | 0) >> 2] = b[A + 36 >> 2], b[c + 4 >> 2] = I, b[o + 5712 >> 2] = b[A + 44 >> 2], c = b[A + 32 >> 2], b[o + 5696 >> 2] = b[A + 28 >> 2], b[o + 5700 >> 2] = c), Le(e, A, b[e + 5748 >> 2], 0, _), ue(A, n[e + 4765 | 0], n[e + 4766 | 0], Z, b[e + 4584 >> 2]), B & (0 | (c = (b[A + 20 >> 2] + m(b[A + 28 >> 2]) | 0) - 32 | 0)) > (0 | t) && (c = b[o + 5724 >> 2], b[A >> 2] = b[o + 5720 >> 2], b[A + 4 >> 2] = c, B = b[4 + (c = o + 5736 | 0) >> 2], b[A + 16 >> 2] = b[c >> 2], b[A + 20 >> 2] = B, B = b[4 + (c = o + 5728 | 0) >> 2], b[A + 8 >> 2] = b[c >> 2], b[A + 12 >> 2] = B, b[A + 24 >> 2] = Ne, b[A + 44 >> 2] = b[o + 5712 >> 2], B = b[4 + (c = o + 5704 | 0) >> 2], b[A + 36 >> 2] = b[c >> 2], b[A + 40 >> 2] = B, c = b[o + 5700 >> 2], b[A + 28 >> 2] = b[o + 5696 >> 2], b[A + 32 >> 2] = c, c = k[o + 9228 | 0], n[e + 7168 | 0] = c, (0 | (B = b[e + 4580 >> 2])) > 0 && wr(K, 4, B), L || (n[0 | K] = c), b[e + 5768 >> 2] = $, a[e + 5772 >> 1] = te, (0 | (c = b[e + 4584 >> 2])) > 0 && wr(Z, 0, c), Le(e, A, b[e + 5748 >> 2], 0, _), ue(A, n[e + 4765 | 0], n[e + 4766 | 0], Z, b[e + 4584 >> 2]), c = (b[A + 20 >> 2] + m(b[A + 28 >> 2]) | 0) - 32 | 0), !(f | Ge) && (0 | t) >= (0 | c)) break e;
								} else c = i;
								r: {
									A: {
										i: {
											t: {
												f: {
													if (6 == (0 | Ge)) {
														if (!Me | !(v | (0 | t) < (0 | c))) break e;
														if (i = b[o + 5724 >> 2], b[A >> 2] = b[o + 5720 >> 2], b[A + 4 >> 2] = i, t = b[4 + (i = o + 5736 | 0) >> 2], b[A + 16 >> 2] = b[i >> 2], b[A + 20 >> 2] = t, t = b[4 + (i = o + 5728 | 0) >> 2], b[A + 8 >> 2] = b[i >> 2], b[A + 12 >> 2] = t, b[A + 24 >> 2] = Ne, b[A + 44 >> 2] = b[o + 5712 >> 2], t = b[4 + (i = o + 5704 | 0) >> 2], b[A + 36 >> 2] = b[i >> 2], b[A + 40 >> 2] = t, i = b[o + 5700 >> 2], b[A + 28 >> 2] = b[o + 5696 >> 2], b[A + 32 >> 2] = i, Ne >>> 0 >= 1276) break f;
														Ke(b[A >> 2], o + 48 | 0, Ne), Ke(z, o + 1344 | 0, 4352), n[0 | T] = tr;
														break e;
													}
													n: {
														a: {
															o: {
																s: {
																	if ((0 | t) < (0 | c)) {
																		if (Ge >>> 0 < 2 | Me) break s;
																		y = P(d[o + 9176 >> 2] * P(1.5)), d[o + 9176 >> 2] = y > P(1.5) ? y : P(1.5), Se = 0, n[e + 4766 | 0] = 0, D = -1;
																		break o;
																	}
																	if ((0 | c) >= (0 | x)) break e;
																	if (!v) {
																		if (v = b[A + 20 >> 2], b[(u = o + 5736 | 0) >> 2] = b[A + 16 >> 2], b[u + 4 >> 2] = v, v = b[A + 12 >> 2], b[(u = o + 5728 | 0) >> 2] = b[A + 8 >> 2], b[u + 4 >> 2] = v, u = b[A + 4 >> 2], b[o + 5720 >> 2] = b[A >> 2], b[o + 5724 >> 2] = u, Ne = b[A + 24 >> 2], v = b[A + 40 >> 2], b[(u = o + 5704 | 0) >> 2] = b[A + 36 >> 2], b[u + 4 >> 2] = v, b[o + 5712 >> 2] = b[A + 44 >> 2], u = b[A + 32 >> 2], b[o + 5696 >> 2] = b[A + 28 >> 2], b[o + 5700 >> 2] = u, Ne >>> 0 >= 1276) break t;
																		Ke(o + 48 | 0, b[A >> 2], Ne), Ke(o + 1344 | 0, z, 4352), tr = k[0 | T];
																	}
																	if (Te = E << 16 >> 16, Me = 1, !Se) break i;
																	u = c, Ae = D;
																	break n;
																}
																if (Oe = E << 16 >> 16, Se = 1, Me) break a;
																i = c;
															}
															if ((0 | (ee = b[e + 4580 >> 2])) <= 0) break A;
															for (J = -2 & (M = b[e + 4588 >> 2]), ie = 1 & M, B = 0;;) {
																if (I = 0, !((0 | (c = w(B, M))) >= (0 | w(C = B + 1 | 0, M)))) {
																	if (v = 0, 1 != (0 | M)) for (; I = (((N = (oe = n[4772 + (F = e + c | 0) | 0]) >> 31) ^ oe) - N | 0) + I + (((F = (le = n[F + 4773 | 0]) >> 31) ^ le) - F) | 0, c = c + 2 | 0, (0 | J) != (0 | (v = v + 2 | 0)););
																	ie && (I = (((c = (v = n[4772 + (e + c | 0) | 0]) >> 31) ^ v) - c | 0) + I | 0);
																}
																if (Ge && b[(c = B << 2) + o >> 2] <= (0 | I) | b[c + (o + 32 | 0) >> 2] ? b[c + (o + 32 | 0) >> 2] = 1 : (a[(o + 24 | 0) + (B << 1) >> 1] = E, b[(B << 2) + o >> 2] = I), (0 | ee) == (0 | (B = C))) break;
															}
															break A;
														}
														if (i = c, C = D, !Me) break A;
													}
													if ((0 | (c = (v = ((0 | w(D = Oe - Te | 0, t - u | 0)) / (i - u | 0) | 0) + Te | 0) << 16 >> 16)) > (0 | (E = (D >>= 2) + Te | 0))) break r;
													E = (0 | c) < (0 | (D = Oe - D | 0)) ? D : v;
													break r;
												}
												Cr(7467, 4306, 251), l();
											}
											Cr(7424, 4306, 281), l();
										}
										u = vA(2048 + ((c - t << 7) / b[e + 4584 >> 2] | 0) | 0), E = (w(65535 & u, Te) >>> 16 | 0) + w(u >>> 16 | 0, Te) | 0, u = c, Ae = D;
										break r;
									}
									C = D, E = E << 16 >> 16 >= 16384 ? 32767 : E << 1;
								}
								if (c = 0, (0 | (D = b[e + 4580 >> 2])) > 0) for (; v = E, I = (B = c << 2) + (o + 1328 | 0) | 0, v = (v = b[B + (o + 32 | 0) >> 2] ? g[(o + 24 | 0) + (c << 1) >> 1] : v) << 16 >> 16, B = b[9212 + (B + o | 0) >> 2], v = (0 | (v = (w(v, 65535 & B) >> 16) + w(v, B >> 16) | 0)) <= -8388608 ? -8388608 : v, b[I >> 2] = ((0 | v) >= 8388607 ? 8388607 : v) << 8, (0 | D) != (0 | (c = c + 1 | 0)););
								if (n[e + 7168 | 0] = k[o + 9228 | 0], dr(K, o + 1328 | 0, T, L, D), D = fA(K, b[e + 4580 >> 2]), !((0 | (M = b[e + 4580 >> 2])) <= 0)) {
									if (v = 0, c = 0, M >>> 0 >= 4) for (ee = -4 & M, B = 0; F = o + 1328 | 0, d[(I = c << 2) + (N = o + 8484 | 0) >> 2] = P(b[F + I >> 2]) * P(152587890625e-16), d[(J = 4 | I) + N >> 2] = P(b[F + J >> 2]) * P(152587890625e-16), d[(J = 8 | I) + N >> 2] = P(b[F + J >> 2]) * P(152587890625e-16), d[(I |= 12) + N >> 2] = P(b[I + F >> 2]) * P(152587890625e-16), c = c + 4 | 0, (0 | ee) != (0 | (B = B + 4 | 0)););
									if (B = 3 & M) for (; d[(I = c << 2) + (o + 8484 | 0) >> 2] = P(b[I + (o + 1328 | 0) >> 2]) * P(152587890625e-16), c = c + 1 | 0, (0 | B) != (0 | (v = v + 1 | 0)););
								}
								Ge = Ge + 1 | 0;
							}
						}
						return vr(s, 7180 + ((b[e + 4584 >> 2] << 2) + e | 0) | 0, b[e + 4592 >> 2] + w(b[e + 4576 >> 2], 5) << 2), b[e + 4680 >> 2] ? e = 0 : (i = b[8708 + ((b[e + 4580 >> 2] << 2) + o | 0) >> 2], b[e + 4664 >> 2] = 0, n[e + 4541 | 0] = k[e + 4765 | 0], b[e + 4544 >> 2] = i, e = (b[A + 20 >> 2] + m(b[A + 28 >> 2]) | 0) - 25 >> 3), b[r >> 2] = e, S = o + 13584 | 0, 0;
					}
					function J(e, r, A, i, t, f, o, s, c, u, g, v) {
						var h, C = P(0), D = P(0), y = P(0), I = 0, E = 0, z = 0, Z = P(0), G = 0, N = P(0), W = 0, M = 0, T = 0, F = 0, H = P(0), L = P(0), j = 0, R = 0, V = P(0), X = 0, x = 0, Y = P(0), O = P(0), U = 0, q = 0, _ = 0, ee = 0, re = P(0), Ae = 0, ie = 0, te = P(0), fe = P(0), ne = 0, ae = 0, oe = 0, se = P(0), ce = P(0), ue = P(0), le = P(0), ke = P(0), ge = 0, ve = 0, he = 0, we = 0, Pe = P(0), pe = 0, me = 0, Be = 0, Ce = 0, Qe = 0, De = 0, ye = P(0), Ie = P(0), Ee = 0, Ze = 0, Ne = 0, Me = 0, Te = P(0), Fe = 0, Le = 0, je = P(0), Re = P(0), Ve = P(0), Xe = P(0), xe = P(0), Ye = P(0), Se = P(0), Oe = 0, Ue = 0, Je = 0, qe = P(0), er = P(0), rr = P(0), Ar = 0, ir = P(0), fr = P(0), nr = P(0), ar = P(0), sr = P(0), cr = P(0), ur = P(0), lr = P(0), br = P(0), kr = P(0), gr = P(0), dr = P(0), Pr = 0, pr = 0, mr = P(0), Br = 0, Qr = P(0), Dr = P(0), yr = P(0), Ir = P(0), Er = P(0), zr = P(0), Zr = P(0), Gr = 0, Nr = P(0), Tr = 0;
						S = h = S - 608 | 0, b[h + 600 >> 2] = 0, b[e + 18140 >> 2] = 0, I = -1;
						e: if (!((0 | A) <= 0 || (0 | (Ae = (0 | t) >= 1276 ? 1276 : t)) <= 0 || 1 == (0 | Ae) && (I = -2, b[e + 144 >> 2] == (0 | w(A, 10))))) {
							x = b[e >> 2] + e | 0, Ee = 2051 != b[e + 108 >> 2] ? b[e + 116 >> 2] : Ee, Fe = b[e + 4 >> 2], I = b[e + 168 >> 2], b[h + 416 >> 2] = h + 596, de(x, 10015, h + 416 | 0), b[h + 532 >> 2] = 0, Ue = (0 | f) > (0 | I) ? I : f;
							r: {
								A: {
									i: {
										t: {
											f: {
												if (!(b[e + 44 >> 2] < 7 || (0 | (G = b[e + 144 >> 2])) < 16e3)) {
													if (!((0 | (f = w(b[e + 112 >> 2], A))) <= 0)) {
														if (X = 3 & f, f >>> 0 < 4) I = 0;
														else for (f &= -4, I = 0; ce = (C = (C = (C = (N = d[(T = I << 2) + r >> 2]) > ce ? ce : N) < (Z = d[(4 | T) + r >> 2]) ? C : Z) < (y = d[(8 | T) + r >> 2]) ? C : y) < (D = d[(12 | T) + r >> 2]) ? C : D, H = (C = (C = (C = N < H ? H : N) > Z ? C : Z) > y ? C : y) > D ? C : D, I = I + 4 | 0, (0 | f) != (0 | (M = M + 4 | 0)););
														if (X) for (; ce = (C = d[(I << 2) + r >> 2]) > ce ? ce : C, H = C < H ? H : C, I = I + 1 | 0, (0 | X) != (0 | (z = z + 1 | 0)););
													}
													if (_ = b[e + 7644 >> 2], pr = b[e + 7640 >> 2], E = e + 192 | 0, Ze = b[h + 596 >> 2], S = W = S - 11360 | 0, o) {
														if (T = o, M = c, I = u, (0 | (he = (De = (0 | (f = -2 & s)) > (0 | (o = (0 | w(G, 95)) / 50 | 0)) ? o : f) - (X = b[E + 7440 >> 2]) | 0)) > 0) for (ve = E + 7464 | 0, Je = E + 3852 | 0, Ne = E + 4812 | 0, ne = E + 7592 | 0, Me = E + 2892 | 0, Le = E + 1932 | 0, pe = E + 972 | 0, me = E + 12 | 0, ee = (0 | G) / 50 | 0, C = P(P(.0005699999746866524) / P(1 << ((0 | Ue) <= 8 ? 8 : Ue) - 8)), dr = P(C * C), Qr = P(dr * P(3));;) {
															b[E + 7460 >> 2] || (b[E + 7460 >> 2] = 1, b[E + 5772 >> 2] = 240), f = (0 | ee) > (0 | he) ? he : ee, we = b[E + 7436 >> 2];
															n: if (16e3 == (0 | (z = b[E + 8 >> 2]))) f = (0 | w(f, 3)) / 2 | 0, o = (0 | w(X, 3)) / 2 | 0;
															else {
																if (o = X, 48e3 != (0 | z)) break n;
																f = (0 | f) / 2 | 0, o = (0 | X) / 2 | 0;
															}
															c = b[Ze + 72 >> 2], s = b[E + 5772 >> 2], qe = P(We(g, T, 2892 + (E + (s << 2) | 0) | 0, ne, (0 | f) < (0 | (u = 720 - s | 0)) ? f : u, o, M, I, z) + d[E + 7456 >> 2]), d[E + 7456 >> 2] = qe;
															n: if ((0 | (s = b[E + 5772 >> 2] + f | 0)) <= 719) b[E + 5772 >> 2] = s;
															else {
																for (ie = we + 1 | 0, er = P(P(1) / P(0 | ((0 | we) >= 25 ? 25 : ie))), R = b[E + 7444 >> 2], b[E + 7444 >> 2] = ((0 | R) > 98 ? -99 : 1) + R, D = P(0), C = P(0), s = 0, u = 0; D = (D = (D = (D = D < (L = d[(z = s << 2) + Me >> 2]) ? D : L) < (N = d[Me + (4 | z) >> 2]) ? D : N) < (Z = d[Me + (8 | z) >> 2]) ? D : Z) < (y = d[Me + (12 | z) >> 2]) ? D : y, C = (C = (C = (C = C > L ? C : L) > N ? C : N) > Z ? C : Z) > y ? C : y, s = s + 4 | 0, 720 != (0 | (u = u + 4 | 0)););
																for (D = P(-D), F = P(P(1) / P(1 << Ue)) >= (C > D ? C : D), s = 0; z = (G = W + 5760 | 0) + (s << 3) | 0, C = d[40672 + (u = s << 2) >> 2], u = u + Me | 0, d[z >> 2] = C * d[u >> 2], d[z + 4 >> 2] = C * d[u + 960 >> 2], d[(u = G + ((z = 479 - s | 0) << 3) | 0) >> 2] = C * d[Me + (z << 2) >> 2], d[u + 4 >> 2] = C * d[Me + (719 - s << 2) >> 2], 240 != (0 | (s = s + 1 | 0)););
																if (Ke(Me, Ne, 960), C = We(g, T, Je, ne, f = ((s = b[E + 5772 >> 2]) + f | 0) - 720 | 0, 720 + (o - s | 0) | 0, M, I, b[E + 8 >> 2]), b[E + 5772 >> 2] = f + 240, d[E + 7456 >> 2] = C, ae = 7604 + (Be = E + (R << 6) | 0) | 0, F) f = b[E + 7444 >> 2], f = b[4 + (o = 7660 + (s = E + (((0 | f) < 2 ? 98 : -2) + f << 6) | 0) | 0) >> 2], b[ae + 56 >> 2] = b[o >> 2], b[ae + 60 >> 2] = f, f = b[4 + (o = s + 7652 | 0) >> 2], b[ae + 48 >> 2] = b[o >> 2], b[ae + 52 >> 2] = f, f = b[4 + (o = s + 7644 | 0) >> 2], b[ae + 40 >> 2] = b[o >> 2], b[ae + 44 >> 2] = f, f = b[4 + (o = s + 7636 | 0) >> 2], b[ae + 32 >> 2] = b[o >> 2], b[ae + 36 >> 2] = f, f = b[4 + (o = s + 7628 | 0) >> 2], b[ae + 24 >> 2] = b[o >> 2], b[ae + 28 >> 2] = f, f = b[4 + (o = s + 7620 | 0) >> 2], b[ae + 16 >> 2] = b[o >> 2], b[ae + 20 >> 2] = f, f = b[4 + (o = s + 7612 | 0) >> 2], b[ae + 8 >> 2] = b[o >> 2], b[ae + 12 >> 2] = f, f = b[4 + (o = s + 7604 | 0) >> 2], b[ae >> 2] = b[o >> 2], b[ae + 4 >> 2] = f;
																else {
																	if (o = 0, z = 0, (0 | (U = W + 1920 | 0)) == (0 | (R = W + 5760 | 0))) Cr(3250, 3407, 580), l();
																	else {
																		if (!((0 | (F = b[c >> 2])) <= 0)) {
																			if (D = d[c + 4 >> 2], G = b[c + 44 >> 2], 1 != (0 | F)) for (u = -2 & F; C = d[(s = R + (o << 3) | 0) >> 2], f = U + (a[G + (o << 1) >> 1] << 3) | 0, d[f + 4 >> 2] = D * d[s + 4 >> 2], d[f >> 2] = D * C, C = d[(s = R + ((f = 1 | o) << 3) | 0) >> 2], f = U + (a[G + (f << 1) >> 1] << 3) | 0, d[f + 4 >> 2] = D * d[s + 4 >> 2], d[f >> 2] = D * C, o = o + 2 | 0, (0 | u) != (0 | (z = z + 2 | 0)););
																			1 & F && (C = d[(s = R + (o << 3) | 0) >> 2], f = U + (a[G + (o << 1) >> 1] << 3) | 0, d[f + 4 >> 2] = D * d[s + 4 >> 2], d[f >> 2] = D * C);
																		}
																		be(c, U);
																	}
																	if (f = 1, (O = d[W + 1920 >> 2]) == O) {
																		for (; N = d[(s = 5760 + (W + (0 - f << 3) | 0) | 0) >> 2], Z = d[(o = (W + 1920 | 0) + (f << 3) | 0) >> 2], Y = P(N - Z), D = d[o + 4 >> 2], C = d[s + 4 >> 2], V = P(D + C), y = P(0), Z = P(Z + N), N = P(Z * Z), C = P(D - C), D = P(C * C), L = P(0), P(N + D) < P(1000000045813705e-33) || (L = P((C < P(0) ? P(-1.5707963705062866) : P(1.5707963705062866)) - P(P(P(C * Z) * P(P(N * P(.43157973885536194)) + D)) / P(P(P(N * P(.6784840226173401)) + D) * P(P(N * P(.0859554186463356)) + D)))), D > N || (L = C < P(0) ? P(-1.5707963705062866) : P(1.5707963705062866), C = P(Z * C), L = P(P(L + P(P(C * P(P(D * P(.43157973885536194)) + N)) / P(P(P(D * P(.6784840226173401)) + N) * P(P(D * P(.0859554186463356)) + N)))) - (C < P(0) ? P(-1.5707963705062866) : P(1.5707963705062866))))), Z = P(L * P(.15915493667125702)), L = P(Z - d[(u = (G = f << 2) + me | 0) >> 2]), C = P(L - d[(c = G + pe | 0) >> 2]), re = P(Y * Y), N = P(V * V), P(re + N) < P(1000000045813705e-33) || (N < re ? y = P((Y < P(0) ? P(-1.5707963705062866) : P(1.5707963705062866)) - P(P(P(Y * V) * P(P(N * P(.43157973885536194)) + re)) / P(P(P(N * P(.6784840226173401)) + re) * P(P(N * P(.0859554186463356)) + re)))) : (D = P(Y * V), y = P(P((Y < P(0) ? P(-1.5707963705062866) : P(1.5707963705062866)) + P(P(D * P(P(re * P(.43157973885536194)) + N)) / P(P(P(re * P(.6784840226173401)) + N) * P(P(re * P(.0859554186463356)) + N)))) - (D < P(0) ? P(-1.5707963705062866) : P(1.5707963705062866))))), N = P(y * P(.15915493667125702)), Z = P(N - Z), D = NA(y = P(Z - L)), o = P(p(D)) < P(2147483648) ? ~~D : -2147483648, z = G + W | 0, D = NA(C), s = P(p(D)) < P(2147483648) ? ~~D : -2147483648, L = P(C - P(0 | s)), C = P(y - P(0 | o)), d[z >> 2] = P(p(L)) + P(p(C)), D = d[(o = G + Le | 0) >> 2], C = P(C * C), y = P(C * C), d[G + (W + 1e4 | 0) >> 2] = P(P(1) / P(P(y * P(62341.81640625)) + P(1))) + P(-.014999999664723873), C = P(L * L), d[G + (W + 960 | 0) >> 2] = P(P(1) / P(P(P(P(P(y + y) + P(D + P(C * C))) * P(.25)) * P(62341.81640625)) + P(1))) + P(-.014999999664723873), d[u >> 2] = N, d[c >> 2] = Z, d[o >> 2] = y, 240 != (0 | (f = f + 1 | 0)););
																		for (s = 2, C = d[W + 10008 >> 2]; Z = d[(f = (o = s << 2) + (W + 960 | 0) | 0) >> 2], y = d[9996 + (o + W | 0) >> 2], D = d[(W + 1e4 | 0) + ((s = s + 1 | 0) << 2) >> 2], C = P((C < (y = D < y ? y : D) ? C : y) + P(-.10000000149011612)), d[f >> 2] = (C < Z ? Z : C) * P(.8999999761581421), C = D, 239 != (0 | s););
																		for (b[(U = Be + 7620 | 0) >> 2] = 0, (F = b[E + 7436 >> 2]) || (b[E + 7008 >> 2] = 1343554297, b[E + 7012 >> 2] = 1343554297, b[E + 7080 >> 2] = -803929351, b[E + 7084 >> 2] = -803929351, b[E + 7088 >> 2] = -803929351, b[E + 7092 >> 2] = -803929351, b[E + 7016 >> 2] = 1343554297, b[E + 7020 >> 2] = 1343554297, b[E + 7096 >> 2] = -803929351, b[E + 7100 >> 2] = -803929351, b[E + 7024 >> 2] = 1343554297, b[E + 7028 >> 2] = 1343554297, b[E + 7104 >> 2] = -803929351, b[E + 7108 >> 2] = -803929351, b[E + 7032 >> 2] = 1343554297, b[E + 7036 >> 2] = 1343554297, b[E + 7112 >> 2] = -803929351, b[E + 7116 >> 2] = -803929351, b[E + 7040 >> 2] = 1343554297, b[E + 7044 >> 2] = 1343554297, b[E + 7048 >> 2] = 1343554297, b[E + 7052 >> 2] = 1343554297, b[E + 7120 >> 2] = -803929351, b[E + 7124 >> 2] = -803929351, b[E + 7056 >> 2] = 1343554297, b[E + 7060 >> 2] = 1343554297, b[E + 7136 >> 2] = -803929351, b[E + 7140 >> 2] = -803929351, b[E + 7128 >> 2] = -803929351, b[E + 7132 >> 2] = -803929351, b[E + 7064 >> 2] = 1343554297, b[E + 7068 >> 2] = 1343554297, b[E + 7072 >> 2] = 1343554297, b[E + 7144 >> 2] = -803929351, b[E + 7148 >> 2] = -803929351, b[E + 7076 >> 2] = 1343554297), se = P(P(1) / P(0 | ((0 | we) >= 10 ? 10 : ie))), rr = P(P(1) - P(P(1) / P(0 | ((0 | we) >= 100 ? 100 : ie)))), C = P(O + O), D = P(C * C), C = d[W + 1924 >> 2], C = P(C + C), D = P(D + P(C * C)), C = d[W + 5756 >> 2], y = P(C * C), C = d[W + 1932 >> 2], Z = P(C * C), C = d[W + 1928 >> 2], N = P(C * C), C = d[W + 5752 >> 2], D = P(D + P(y + P(Z + P(N + P(C * C))))), C = d[W + 5748 >> 2], y = P(C * C), C = d[W + 1940 >> 2], Z = P(C * C), C = d[W + 1936 >> 2], N = P(C * C), C = d[W + 5744 >> 2], D = P(D + P(y + P(Z + P(N + P(C * C))))), C = d[W + 5740 >> 2], y = P(C * C), C = d[W + 1948 >> 2], Z = P(C * C), C = d[W + 1944 >> 2], N = P(C * C), C = d[W + 5736 >> 2], Gr = W, Nr = P(P(tr(+P(P(D + P(y + P(Z + P(N + P(C * C))))) + P(1000000013351432e-25)))) * P(.7213475108146667)), d[Gr + 9888 >> 2] = Nr, ue = P(0), f = 0, s = 4, te = P(0), je = P(0), Re = P(0), Ve = P(0), Te = P(0), Pe = P(0);;) {
																			if (fe = P(0), Y = P(0), Z = P(0), (0 | (c = b[41632 + (G = (o = f + 1 | 0) << 2) >> 2])) > (0 | s)) for (; C = d[4 + (z = 5760 + (W + (0 - s << 3) | 0) | 0) >> 2], D = P(C * C), C = d[4 + (u = (W + 1920 | 0) + (s << 3) | 0) >> 2], y = P(C * C), C = d[u >> 2], N = P(C * C), C = d[z >> 2], D = P(D + P(y + P(N + P(C * C)))), C = d[(u = s << 2) + (W + 960 | 0) >> 2], Y = P(P(D * (C < P(0) ? P(0) : C)) + Y), Z = P(Z + D), fe = P(P(P(D + D) * P(P(.5) - d[u + W >> 2])) + fe), (0 | c) != (0 | (s = s + 1 | 0)););
																			if (!(Z == Z & Z < P(1e9))) {
																				b[ae >> 2] = 0;
																				break n;
																			}
																			if (s = (R = f << 2) + (E + w(b[E + 7432 >> 2], 72) | 0) | 0, d[s + 5856 >> 2] = Z, ye = P(Z + P(1000000013351432e-25)), C = P(tr(+ye)), d[G + (W + 9888 | 0) >> 2] = C * P(.7213475108146667), d[R + (W + 11200 | 0) >> 2] = C, d[s + 6432 >> 2] = C, z = 7008 + (G = E + R | 0) | 0, u = G + 7080 | 0, F ? (D = d[7008 + (s = E + R | 0) >> 2], y = d[s + 7080 >> 2]) : (d[7080 + (s = E + R | 0) >> 2] = C, d[s + 7008 >> 2] = C, D = C, y = C), +y > +D + 7.5 && (P(y - C) > P(C - D) ? (y = P(y + P(-.009999999776482582)), d[u >> 2] = y) : (D = P(D + P(.009999999776482582)), d[z >> 2] = D)), Ie = P(Z + P(10000000036274937e-31)), C > y ? (d[u >> 2] = C, D = D < (y = P(C + P(-15))) ? y : D, d[z >> 2] = D, y = C) : C < D && (d[z >> 2] = C, y = (D = P(C + P(15))) < y ? D : y, d[u >> 2] = y, D = C), le = P(Y / Ie), s = G + 5776 | 0, ke = d[G + 5856 >> 2], re = d[G + 5928 >> 2], Y = d[G + 6e3 >> 2], V = d[G + 6072 >> 2], O = d[G + 6144 >> 2], L = d[G + 6216 >> 2], N = d[G + 6288 >> 2], Z = d[G + 6360 >> 2], Z = (Z = P(P(P(P(P(P(P(P(P(P(Q(ke)) + P(0)) + P(Q(re))) + P(Q(Y))) + P(Q(V))) + P(Q(O))) + P(Q(L))) + P(Q(N))) + P(Q(Z))) / P(Q(+P(P(P(P(P(P(P(P(P(ke + P(0)) + re) + Y) + V) + O) + L) + N) + Z) * P(8)) + 1e-15)))) > P(.9900000095367432) ? P(.9900000095367432) : Z, Z = P(Z * Z), N = P(Z * Z), Z = (Z = P(d[s >> 2] * N)) < le ? le : Z, d[R + (W + 11280 | 0) >> 2] = Z, ue = P(ue + Z), ue = f >>> 0 >= 9 ? P(ue - d[11244 + (W + R | 0) >> 2]) : ue, Pe = P(Pe + P(Q(ye))), je = P(je + P(fe / Ie)), Ve = P(Ve + N), Te = P(Te + P(P(C - D) / P(P(y - D) + P(9999999747378752e-21)))), d[s >> 2] = Z, te = (C = P(P(P(P(f - 18 | 0) * P(.029999999329447746)) + P(1)) * ue)) < te ? te : C, Re = P(P(Z * P(f - 8 | 0)) + Re), s = c, 18 == (0 | (f = o))) break;
																		}
																		for (Z = d[W + 9888 >> 2], d[W + 9808 >> 2] = Z, fe = P(Z + P(-2.5)), d[W + 9728 >> 2] = fe, f = 1, o = 4; s = b[41632 + (c = f << 2) >> 2], C = P(s - o | 0), C = P(P(C + C) * P(.25)), Z = (D = P(Z + C)) < (y = d[c + (W + 9888 | 0) >> 2]) ? D : y, d[c + (W + 9808 | 0) >> 2] = Z, D = P(fe - C), fe = (C = P(y + P(-2.5))) < D ? D : C, d[c + (W + 9728 | 0) >> 2] = fe, o = s, 19 != (0 | (f = f + 1 | 0)););
																		for (f = 16, o = 192, C = d[W + 9796 >> 2], Z = d[W + 9876 >> 2]; s = (c = f << 2) + (W + 9808 | 0) | 0, u = o, o = b[c + 41632 >> 2], D = P(u - o | 0), N = P(P(D + D) * P(.25)), y = P(Z + N), Z = (D = d[s >> 2]) > y ? y : D, d[s >> 2] = Z, D = P(C - N), C = (C = d[(s = c + (W + 9728 | 0) | 0) >> 2]) < D ? D : C, d[s >> 2] = C, s = f, f = f - 1 | 0, s;);
																		for (s = 0; D = P(0), f = 7648 + (s + Be | 0) | 0, y = d[(o = s << 2) + (W + 9888 | 0) >> 2], Z = (C = P(d[o + (W + 9728 | 0) >> 2] - y)) < P(0) ? P(0) : C, C = P(y - P(d[o + (W + 9808 | 0) >> 2] + P(2.5))), Ar = B(+P(P(Z + (C < P(0) ? P(0) : C)) * P(64)) + .5), o = p(Ar) < 2147483648 ? ~~Ar : -2147483648, n[0 | f] = (0 | o) >= 255 ? 255 : o, o = 0, 19 != (0 | (s = s + 1 | 0)););
																		for (;;) {
																			for (f = E + w(o, 72) | 0, ir = d[f + 6440 >> 2], fr = d[f + 6436 >> 2], nr = d[f + 6432 >> 2], ar = d[f + 6500 >> 2], mr = d[f + 6496 >> 2], fe = d[f + 6492 >> 2], ue = d[f + 6488 >> 2], Ie = d[f + 6484 >> 2], ye = d[f + 6480 >> 2], le = d[f + 6476 >> 2], ke = d[f + 6472 >> 2], re = d[f + 6468 >> 2], Y = d[f + 6464 >> 2], V = d[f + 6460 >> 2], O = d[f + 6456 >> 2], L = d[f + 6452 >> 2], N = d[f + 6448 >> 2], Z = d[f + 6444 >> 2], C = P(999999986991104), f = 0; s = E + w(f, 72) | 0, y = P(ar - d[s + 6500 >> 2]), Xe = P(y * y), y = P(mr - d[s + 6496 >> 2]), xe = P(y * y), y = P(fe - d[s + 6492 >> 2]), Ye = P(y * y), y = P(ue - d[s + 6488 >> 2]), Se = P(y * y), y = P(Ie - d[s + 6484 >> 2]), sr = P(y * y), y = P(ye - d[s + 6480 >> 2]), cr = P(y * y), y = P(le - d[s + 6476 >> 2]), ur = P(y * y), y = P(ke - d[s + 6472 >> 2]), lr = P(y * y), y = P(re - d[s + 6468 >> 2]), br = P(y * y), y = P(Y - d[s + 6464 >> 2]), kr = P(y * y), y = P(V - d[s + 6460 >> 2]), gr = P(y * y), y = P(O - d[s + 6456 >> 2]), Dr = P(y * y), y = P(L - d[s + 6452 >> 2]), yr = P(y * y), y = P(N - d[s + 6448 >> 2]), Ir = P(y * y), y = P(Z - d[s + 6444 >> 2]), Er = P(y * y), y = P(ir - d[s + 6440 >> 2]), zr = P(y * y), y = P(fr - d[s + 6436 >> 2]), Zr = P(y * y), y = P(nr - d[s + 6432 >> 2]), y = P(Xe + P(xe + P(Ye + P(Se + P(sr + P(cr + P(ur + P(lr + P(br + P(kr + P(gr + P(Dr + P(yr + P(Ir + P(Er + P(zr + P(Zr + P(P(y * y) + P(0))))))))))))))))))), C = (0 | f) == (0 | o) || C < y ? C : y, 8 != (0 | (f = f + 1 | 0)););
																			if (D = P(D + C), 8 == (0 | (o = o + 1 | 0))) break;
																		}
																		for (fe = P(0), O = (0 | we) < 2 ? P(0) : rr, L = P(D * P(.125)), R = b[E + 5852 >> 2], f = 0, o = 4, G = 0, Y = P(0), y = P(0), D = P(0);;) {
																			if (C = P(0), s = o, (0 | (c = b[41632 + ((u = f + 1 | 0) << 2) >> 2])) > (0 | o)) for (; Z = C, C = d[4 + (F = 5760 + (W + (0 - s << 3) | 0) | 0) >> 2], N = P(C * C), C = d[4 + (z = (W + 1920 | 0) + (s << 3) | 0) >> 2], V = P(C * C), C = d[z >> 2], re = P(C * C), C = d[F >> 2], C = P(Z + P(N + P(V + P(re + P(C * C))))), (0 | c) != (0 | (s = s + 1 | 0)););
																			if (V = C < (Z = P(O * d[(s = 7152 + ((z = f << 2) + E | 0) | 0) >> 2])) ? Z : C, d[s >> 2] = V, N = (s = f >>> 0 < 11) ? C : P(-0), (Y = C < Y ? Y : C) < P(C * P(1e9)) && (Z = P(c - o | 0), G = P(Qr * Z) < (C > V ? C : V) || P(dr * Z) < C ? u : G), y = P(y + N), D = P(D + (s ? P(-0) : C)), b[z + (W + 10960 | 0) >> 2] = P(fe * P((0 | f) < (0 | R) ? .009999999776482582 : .05000000074505806)) > C, fe = C < (Z = P(fe * P(.05000000074505806))) ? Z : C, o = c, 18 == (0 | (f = u))) break;
																		}
																		for (48e3 == b[E + 8 >> 2] ? (Z = (C = P(O * d[E + 7224 >> 2])) > (N = P(qe * P(.00027777778450399637))) ? C : N, d[E + 7224 >> 2] = Z, C = P((f = 20 == (0 | R)) ? 10 : 30), G = P(P(dr * P(C * P(3))) * P(160)) < (Z < N ? N : Z) | N > P(P(dr * C) * P(160)) ? 20 : G, D = P(N + D), s = N < P(P(f ? .009999999776482582 : .05000000074505806) * fe), b[W + 11032 >> 2] = s) : s = b[W + 11032 >> 2], C = P(L / P(18)), d[Be + 7644 >> 2] = P(D > y ? y / D : 1), 20 == (0 | G) && (f = 18, s) || (o = (f = G) - 1 | 0) >>> 0 > 17 || (f = b[(W + 10960 | 0) + (o << 2) >> 2] ? o : G), o = f, mr = P(Q(C)), C = (C = P(d[E + 7424 >> 2] + P(-.003000000026077032))) > (D = P(P(or(+Pe)) * P(20))) ? C : D, d[E + 7424 >> 2] = C, d[E + 7428 >> 2] = P(P(P(1) - er) * d[E + 7428 >> 2]) + (D < P(C + P(-30)) ? er : P(-0)), G = b[E + 7436 >> 2], u = 0, fe = d[W + 11260 >> 2], ue = d[W + 11256 >> 2], Ie = d[W + 11252 >> 2], ye = d[W + 11248 >> 2], le = d[W + 11244 >> 2], ke = d[W + 11240 >> 2], re = d[W + 11236 >> 2], Y = d[W + 11232 >> 2], V = d[W + 11228 >> 2], O = d[W + 11224 >> 2], L = d[W + 11220 >> 2], N = d[W + 11216 >> 2], Z = d[W + 11212 >> 2], y = d[W + 11208 >> 2], D = d[W + 11204 >> 2], C = d[W + 11200 >> 2], f = 0; s = f << 6, d[(W + 11168 | 0) + (f << 2) >> 2] = P(d[s + 41772 >> 2] * fe) + P(P(d[s + 41768 >> 2] * ue) + P(P(d[s + 41764 >> 2] * Ie) + P(P(d[s + 41760 >> 2] * ye) + P(P(d[s + 41756 >> 2] * le) + P(P(d[s + 41752 >> 2] * ke) + P(P(d[s + 41748 >> 2] * re) + P(P(d[s + 41744 >> 2] * Y) + P(P(d[s + 41740 >> 2] * V) + P(P(d[s + 41736 >> 2] * O) + P(P(d[s + 41732 >> 2] * L) + P(P(d[s + 41728 >> 2] * N) + P(P(d[s + 41724 >> 2] * Z) + P(P(d[s + 41720 >> 2] * y) + P(P(d[s + 41716 >> 2] * D) + P(P(d[s + 41712 >> 2] * C) + P(0)))))))))))))))), 8 != (0 | (f = f + 1 | 0)););
																		for (;;) {
																			for (z = u << 4, s = 0, C = P(0); c = (f = 1 | s) << 2, D = P(d[41712 + (f + z << 2) >> 2] * P(.5)), y = d[c + (f = E + 7080 | 0) >> 2], F = f, f = s << 2, C = P(P(D * P(y + d[c + (c = E + 7008 | 0) >> 2])) + P(P(P(d[41712 + (s + z << 2) >> 2] * P(.5)) * P(d[F + f >> 2] + d[f + c >> 2])) + C)), 16 != (0 | (s = s + 2 | 0)););
																			if (d[(W + 9968 | 0) + (u << 2) >> 2] = C, 8 == (0 | (u = u + 1 | 0))) break;
																		}
																		if (sr = P(je / P(18)), d[U >> 2] = P(P(P(1) - sr) * P((0 | G) < 10 ? .5 : Te / P(18))) + sr, D = P(te / P(9)), C = (C = P(d[E + 5848 >> 2] * P(.800000011920929))) < D ? D : C, d[E + 5848 >> 2] = C, d[(c = Be + 7612 | 0) >> 2] = Re * P(.015625), s = (0 | G) >= 9999 ? 1e4 : G + 1 | 0, b[E + 7436 >> 2] = s, b[E + 7432 >> 2] = (b[E + 7432 >> 2] + 1 | 0) % 8, d[(f = Be + 7608 | 0) >> 2] = C, ue = d[E + 7356 >> 2], cr = d[E + 7260 >> 2], Xe = d[W + 11168 >> 2], Ie = d[E + 7324 >> 2], ye = P(Xe + Ie), ur = d[E + 7228 >> 2], lr = d[E + 7292 >> 2], le = P(ur + lr), Pe = P(P(ue * P(-1.4349000453948975)) + P(P(cr * P(.6969299912452698)) + P(P(ye * P(-.12298999726772308)) + P(le * P(.49195000529289246))))), d[W + 11056 >> 2] = Pe, ke = d[E + 7360 >> 2], br = d[E + 7264 >> 2], xe = d[W + 11172 >> 2], re = d[E + 7328 >> 2], Y = P(xe + re), kr = d[E + 7232 >> 2], gr = d[E + 7296 >> 2], V = P(kr + gr), er = P(P(ke * P(-1.4349000453948975)) + P(P(br * P(.6969299912452698)) + P(P(Y * P(-.12298999726772308)) + P(V * P(.49195000529289246))))), d[W + 11060 >> 2] = er, O = d[E + 7364 >> 2], qe = d[E + 7268 >> 2], Ye = d[W + 11176 >> 2], L = d[E + 7332 >> 2], N = P(Ye + L), rr = d[E + 7236 >> 2], ir = d[E + 7300 >> 2], Z = P(rr + ir), fr = P(P(O * P(-1.4349000453948975)) + P(P(qe * P(.6969299912452698)) + P(P(N * P(-.12298999726772308)) + P(Z * P(.49195000529289246))))), d[W + 11064 >> 2] = fr, y = d[E + 7368 >> 2], D = d[E + 7272 >> 2], Se = d[W + 11180 >> 2], C = d[E + 7336 >> 2], nr = d[E + 7240 >> 2], ar = d[E + 7304 >> 2], fe = P(P(y * P(-1.4349000453948975)) + P(P(D * P(.6969299912452698)) + P(P(P(Se + C) * P(-.12298999726772308)) + P(P(nr + ar) * P(.49195000529289246))))), d[W + 11068 >> 2] = fe, te = P(P(1) - se), d[E + 7368 >> 2] = P(y * te) + P(se * Se), d[E + 7364 >> 2] = P(te * O) + P(se * Ye), d[E + 7360 >> 2] = P(te * ke) + P(se * xe), d[E + 7356 >> 2] = P(te * ue) + P(se * Xe), d[W + 11096 >> 2] = P(qe * P(-.5345199704170227)) + P(P(N * P(.5345199704170227)) + P(Z * P(-.26725998520851135))), d[W + 11092 >> 2] = P(br * P(-.5345199704170227)) + P(P(Y * P(.5345199704170227)) + P(V * P(-.26725998520851135))), Y = P(P(cr * P(-.5345199704170227)) + P(P(ye * P(.5345199704170227)) + P(le * P(-.26725998520851135)))), d[W + 11088 >> 2] = Y, V = P(P(P(Se - C) * P(.6324599981307983)) + P(P(nr - ar) * P(.31622999906539917))), d[W + 11084 >> 2] = V, O = P(P(P(Ye - L) * P(.6324599981307983)) + P(P(rr - ir) * P(.31622999906539917))), d[W + 11080 >> 2] = O, L = P(P(P(xe - re) * P(.6324599981307983)) + P(P(kr - gr) * P(.31622999906539917))), d[W + 11076 >> 2] = L, N = P(P(P(Xe - Ie) * P(.6324599981307983)) + P(P(ur - lr) * P(.31622999906539917))), d[W + 11072 >> 2] = N, R = (0 | G) < 3 ? 20 : o, y = P(Ve / P(18)), Te = d[E + 7388 >> 2], (0 | s) <= 5 ? (te = d[E + 7420 >> 2], je = d[E + 7412 >> 2], Re = d[E + 7408 >> 2], Ve = d[E + 7404 >> 2], Pe = d[E + 7400 >> 2], Z = d[E + 7396 >> 2], C = d[E + 7392 >> 2]) : (Te = P(P(te * Te) + P(Pe * P(se * Pe))), d[E + 7388 >> 2] = Te, C = P(P(te * d[E + 7392 >> 2]) + P(er * P(se * er))), d[E + 7392 >> 2] = C, Z = P(P(te * d[E + 7396 >> 2]) + P(fr * P(se * fr))), d[E + 7396 >> 2] = Z, Pe = P(P(te * d[E + 7400 >> 2]) + P(fe * P(se * fe))), d[E + 7400 >> 2] = Pe, Ve = P(P(te * d[E + 7404 >> 2]) + P(N * P(se * N))), d[E + 7404 >> 2] = Ve, Re = P(P(te * d[E + 7408 >> 2]) + P(L * P(se * L))), d[E + 7408 >> 2] = Re, je = P(P(te * d[E + 7412 >> 2]) + P(O * P(se * O))), d[E + 7412 >> 2] = je, d[E + 7416 >> 2] = P(te * d[E + 7416 >> 2]) + P(V * P(se * V)), te = P(P(te * d[E + 7420 >> 2]) + P(Y * P(se * Y))), d[E + 7420 >> 2] = te), d[W + 11056 >> 2] = Xe - d[W + 9968 >> 2], d[W + 11060 >> 2] = xe - d[W + 9972 >> 2], d[W + 11064 >> 2] = Ye - d[W + 9976 >> 2], d[W + 11068 >> 2] = Se - d[W + 9980 >> 2], d[E + 7260 >> 2] = ur, d[E + 7328 >> 2] = gr, d[E + 7228 >> 2] = Xe, d[E + 7296 >> 2] = br, d[E + 7264 >> 2] = kr, d[E + 7332 >> 2] = ir, d[E + 7232 >> 2] = xe, d[E + 7300 >> 2] = qe, d[E + 7268 >> 2] = rr, d[E + 7336 >> 2] = ar, d[E + 7236 >> 2] = Ye, d[E + 7304 >> 2] = D, d[E + 7272 >> 2] = nr, d[E + 7240 >> 2] = Se, d[E + 7324 >> 2] = lr, d[E + 7292 >> 2] = cr, D = d[E + 7308 >> 2], d[E + 7308 >> 2] = d[E + 7276 >> 2], d[E + 7340 >> 2] = D, d[E + 7276 >> 2] = d[E + 7244 >> 2], d[E + 7244 >> 2] = d[W + 11184 >> 2], d[E + 7344 >> 2] = d[E + 7312 >> 2], d[E + 7312 >> 2] = d[E + 7280 >> 2], d[E + 7280 >> 2] = d[E + 7248 >> 2], d[E + 7248 >> 2] = d[W + 11188 >> 2], d[E + 7348 >> 2] = d[E + 7316 >> 2], d[E + 7316 >> 2] = d[E + 7284 >> 2], d[E + 7284 >> 2] = d[E + 7252 >> 2], d[E + 7252 >> 2] = d[W + 11192 >> 2], d[E + 7352 >> 2] = d[E + 7320 >> 2], d[E + 7320 >> 2] = d[E + 7288 >> 2], d[E + 7288 >> 2] = d[E + 7256 >> 2], d[E + 7256 >> 2] = d[W + 11196 >> 2], d[W + 11132 >> 2] = P(Q(te)) + P(-1.9187949895858765), d[W + 11124 >> 2] = P(Q(je)) + P(-1.260756015777588), d[W + 11120 >> 2] = P(Q(Re)) + P(-2.1633129119873047), d[W + 11116 >> 2] = P(Q(Ve)) + P(-3.7732150554656982), d[W + 11112 >> 2] = P(Q(Pe)) + P(-1.599784016609192), d[W + 11108 >> 2] = P(Q(Z)) + P(-1.7706340551376343), d[W + 11104 >> 2] = P(Q(C)) + P(-3.475287914276123), d[W + 11100 >> 2] = P(Q(Te)) + P(-5.6849470138549805), d[W + 11128 >> 2] = mr + P(-.7799999713897705), d[W + 11136 >> 2] = d[f >> 2] + P(-.15472300350666046), C = d[U >> 2], d[W + 11144 >> 2] = y + P(-.7437170147895813), d[W + 11140 >> 2] = C + P(-.7246429920196533), d[W + 11148 >> 2] = d[c >> 2] + P(.06921599805355072), d[W + 11152 >> 2] = d[E + 7428 >> 2] + P(-.06792999804019928), ze(43872, Ce = W + 9600 | 0, W + 11056 | 0), o = 0, s = 0, z = 0, S = q = S - 512 | 0, !((0 | (j = b[12008])) <= 0)) {
																			if (G = b[12004], (Oe = j - 1 | 0) >>> 0 >= 3) for (c = -4 & j; d[(u = q + 256 | 0) + (o << 2) >> 2] = n[o + G | 0], d[u + ((f = 1 | o) << 2) >> 2] = n[f + G | 0], d[u + ((f = 2 | o) << 2) >> 2] = n[f + G | 0], d[u + ((f = 3 | o) << 2) >> 2] = n[f + G | 0], o = o + 4 | 0, (0 | c) != (0 | (z = z + 4 | 0)););
																			if (f = 3 & j) for (; d[(q + 256 | 0) + (o << 2) >> 2] = n[o + G | 0], o = o + 1 | 0, (0 | f) != (0 | (s = s + 1 | 0)););
																			if (!((0 | j) <= 0)) {
																				for (oe = w(j, 3), U = b[12005], G = -2 & (Qe = b[12007]), u = 1 & Qe, ie = Qe - 1 | 0, s = 0;;) {
																					if ((0 | Qe) > 0) {
																						if (C = d[(f = (q + 256 | 0) + (s << 2) | 0) >> 2], o = 0, z = 0, ie) for (; C = P(P(P(n[U + (w(c = 1 | o, oe) + s | 0) | 0]) * d[Ce + (c << 2) >> 2]) + P(P(P(n[U + (w(o, oe) + s | 0) | 0]) * d[Ce + (o << 2) >> 2]) + C)), o = o + 2 | 0, (0 | G) != (0 | (z = z + 2 | 0)););
																						u && (C = P(P(P(n[U + (w(o, oe) + s | 0) | 0]) * d[Ce + (o << 2) >> 2]) + C)), d[f >> 2] = C;
																					}
																					if ((0 | j) == (0 | (s = s + 1 | 0))) break;
																				}
																				for (G = -2 & j, u = 1 & j, we = b[12006], s = 0;;) {
																					if (C = d[(f = (q + 256 | 0) + (s << 2) | 0) >> 2], o = 0, z = 0, Oe) for (; C = P(P(P(n[we + (w(c = 1 | o, oe) + s | 0) | 0]) * d[ve + (c << 2) >> 2]) + P(P(P(n[we + (w(o, oe) + s | 0) | 0]) * d[ve + (o << 2) >> 2]) + C)), o = o + 2 | 0, (0 | G) != (0 | (z = z + 2 | 0)););
																					if (u && (C = P(P(P(n[we + (w(o, oe) + s | 0) | 0]) * d[ve + (o << 2) >> 2]) + C)), d[f >> 2] = C, (0 | j) == (0 | (s = s + 1 | 0))) break;
																				}
																				if (o = 0, !((0 | j) <= 0)) {
																					for (; D = P(P(d[(s = (q + 256 | 0) + (o << 2) | 0) >> 2] * P(.0078125)) * P(.5)), C = P(1), D < P(8) && (C = P(-1), D > P(-8) && (C = P(0), D == D && (D = (f = D < P(0)) ? P(-D) : D, C = P(B(P(P(D * P(25)) + P(.5)))), c = P(p(C)) < P(2147483648) ? ~~C : -2147483648, C = P(P(P(0 | c) * P(-.03999999910593033)) + D), D = d[42224 + (c << 2) >> 2], C = P(P(P(C * P(P(1) - P(D * D))) * P(P(1) - P(D * C))) + D), C = f ? P(-C) : C))), d[s >> 2] = P(C * P(.5)) + P(.5), (0 | j) != (0 | (o = o + 1 | 0)););
																					if (!((0 | j) <= 0)) {
																						if (u = b[12004], z = 0, o = 0, Oe >>> 0 >= 3) for (s = -4 & j, G = 0; d[(c = q + 128 | 0) + (o << 2) >> 2] = n[u + (o + j | 0) | 0], d[c + ((f = 1 | o) << 2) >> 2] = n[u + (f + j | 0) | 0], d[c + ((f = 2 | o) << 2) >> 2] = n[u + (f + j | 0) | 0], d[c + ((f = 3 | o) << 2) >> 2] = n[u + (f + j | 0) | 0], o = o + 4 | 0, (0 | s) != (0 | (G = G + 4 | 0)););
																						if (f = 3 & j) for (; d[(q + 128 | 0) + (o << 2) >> 2] = n[u + (o + j | 0) | 0], o = o + 1 | 0, (0 | f) != (0 | (z = z + 1 | 0)););
																						if (!((0 | j) <= 0)) {
																							for (F = j + U | 0, G = -2 & Qe, u = 1 & Qe, s = 0;;) {
																								if ((0 | Qe) > 0) {
																									if (C = d[(f = (q + 128 | 0) + (s << 2) | 0) >> 2], o = 0, z = 0, ie) for (; C = P(P(P(n[F + (w(c = 1 | o, oe) + s | 0) | 0]) * d[Ce + (c << 2) >> 2]) + P(P(P(n[F + (w(o, oe) + s | 0) | 0]) * d[Ce + (o << 2) >> 2]) + C)), o = o + 2 | 0, (0 | G) != (0 | (z = z + 2 | 0)););
																									u && (C = P(P(P(n[F + (w(o, oe) + s | 0) | 0]) * d[Ce + (o << 2) >> 2]) + C)), d[f >> 2] = C;
																								}
																								if ((0 | j) == (0 | (s = s + 1 | 0))) break;
																							}
																							for (G = -2 & j, u = 1 & j, F = j + we | 0, s = 0;;) {
																								if (C = d[(f = (q + 128 | 0) + (s << 2) | 0) >> 2], o = 0, z = 0, Oe) for (; C = P(P(P(n[F + (w(c = 1 | o, oe) + s | 0) | 0]) * d[ve + (c << 2) >> 2]) + P(P(P(n[F + (w(o, oe) + s | 0) | 0]) * d[ve + (o << 2) >> 2]) + C)), o = o + 2 | 0, (0 | G) != (0 | (z = z + 2 | 0)););
																								if (u && (C = P(P(P(n[F + (w(o, oe) + s | 0) | 0]) * d[ve + (o << 2) >> 2]) + C)), d[f >> 2] = C, (0 | j) == (0 | (s = s + 1 | 0))) break;
																							}
																							if (o = 0, !((0 | j) <= 0)) {
																								for (; D = P(P(d[(s = (q + 128 | 0) + (o << 2) | 0) >> 2] * P(.0078125)) * P(.5)), C = P(1), D < P(8) && (C = P(-1), D > P(-8) && (C = P(0), D == D && (D = (f = D < P(0)) ? P(-D) : D, C = P(B(P(P(D * P(25)) + P(.5)))), c = P(p(C)) < P(2147483648) ? ~~C : -2147483648, C = P(P(P(0 | c) * P(-.03999999910593033)) + D), D = d[42224 + (c << 2) >> 2], C = P(P(P(C * P(P(1) - P(D * D))) * P(P(1) - P(D * C))) + D), C = f ? P(-C) : C))), d[s >> 2] = P(C * P(.5)) + P(.5), (0 | j) != (0 | (o = o + 1 | 0)););
																								if (!((0 | j) <= 0)) {
																									if (u = j << 1, c = b[12004], G = 0, o = 0, Oe >>> 0 >= 3) for (s = -4 & j, z = 0; d[q + (o << 2) >> 2] = n[c + (o + u | 0) | 0], d[q + ((f = 1 | o) << 2) >> 2] = n[c + (f + u | 0) | 0], d[q + ((f = 2 | o) << 2) >> 2] = n[c + (f + u | 0) | 0], d[q + ((f = 3 | o) << 2) >> 2] = n[c + (f + u | 0) | 0], o = o + 4 | 0, (0 | s) != (0 | (z = z + 4 | 0)););
																									if (f = 3 & j) for (; d[q + (o << 2) >> 2] = n[c + (o + u | 0) | 0], o = o + 1 | 0, (0 | f) != (0 | (G = G + 1 | 0)););
																									if (!((0 | j) <= 0)) {
																										if (c = 1 & j, Oe) for (o = -2 & j, s = 0, z = 0; G = q + 128 | 0, d[(u = s << 2) + (f = q + 384 | 0) >> 2] = d[u + ve >> 2] * d[u + G >> 2], d[f + (f = 4 | u) >> 2] = d[f + ve >> 2] * d[f + G >> 2], s = s + 2 | 0, (0 | o) != (0 | (z = z + 2 | 0)););
																										else s = 0;
																										if (c && (d[(f = s << 2) + (q + 384 | 0) >> 2] = d[f + ve >> 2] * d[f + (q + 128 | 0) >> 2]), !((0 | j) <= 0)) {
																											for (U = (F = j << 1) + U | 0, G = -2 & Qe, u = 1 & Qe, s = 0;;) {
																												if ((0 | Qe) > 0) {
																													if (C = d[(f = q + (s << 2) | 0) >> 2], o = 0, z = 0, ie) for (; C = P(P(P(n[U + (w(c = 1 | o, oe) + s | 0) | 0]) * d[Ce + (c << 2) >> 2]) + P(P(P(n[U + (w(o, oe) + s | 0) | 0]) * d[Ce + (o << 2) >> 2]) + C)), o = o + 2 | 0, (0 | G) != (0 | (z = z + 2 | 0)););
																													u && (C = P(P(P(n[U + (w(o, oe) + s | 0) | 0]) * d[Ce + (o << 2) >> 2]) + C)), d[f >> 2] = C;
																												}
																												if ((0 | j) == (0 | (s = s + 1 | 0))) break;
																											}
																											for (G = -2 & j, u = 1 & j, F = F + we | 0, s = 0;;) {
																												if (C = d[(f = q + (s << 2) | 0) >> 2], o = 0, z = 0, Oe) for (; D = P(n[F + (w(c = 1 | o, oe) + s | 0) | 0]), C = P(P(D * d[(c << 2) + (c = q + 384 | 0) >> 2]) + P(P(P(n[F + (w(o, oe) + s | 0) | 0]) * d[c + (o << 2) >> 2]) + C)), o = o + 2 | 0, (0 | G) != (0 | (z = z + 2 | 0)););
																												if (u && (C = P(P(P(n[F + (w(o, oe) + s | 0) | 0]) * d[(q + 384 | 0) + (o << 2) >> 2]) + C)), d[f >> 2] = C, (0 | j) == (0 | (s = s + 1 | 0))) break;
																											}
																											if (o = 0, !((0 | j) <= 0)) {
																												for (; N = d[(f = o << 2) + (q + 256 | 0) >> 2], Z = P(P(1) - N), y = d[f + ve >> 2], D = P(d[(s = f + q | 0) >> 2] * P(.0078125)), C = P(1), D < P(8) && (C = P(-1), D > P(-8) && (C = P(0), D == D && (D = (f = D < P(0)) ? P(-D) : D, C = P(B(P(P(D * P(25)) + P(.5)))), c = P(p(C)) < P(2147483648) ? ~~C : -2147483648, C = P(P(P(0 | c) * P(-.03999999910593033)) + D), D = d[42224 + (c << 2) >> 2], C = P(P(P(C * P(P(1) - P(D * D))) * P(P(1) - P(D * C))) + D), C = f ? P(-C) : C))), d[s >> 2] = P(N * y) + P(Z * C), (0 | j) != (0 | (o = o + 1 | 0)););
																												(0 | j) <= 0 || Ke(ve, q, j << 2);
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
																		S = q + 512 | 0, ze(48096, W + 11048 | 0, ve), d[Be + 7640 >> 2] = d[W + 11052 >> 2], C = d[W + 11048 >> 2], b[Be + 7636 >> 2] = R, d[Be + 7624 >> 2] = C, b[E + 5852 >> 2] = R, d[Be + 7616 >> 2] = sr, b[ae >> 2] = 1;
																	} else b[ae >> 2] = 0;
																}
															}
															if (X = X + ee | 0, !((0 | (he = he - ee | 0)) > 0)) break;
														}
														b[E + 7440 >> 2] = De - A;
													}
													if (G = h + 532 | 0, s = b[E + 8 >> 2], c = b[E + 7452 >> 2] + ((0 | A) / ((0 | s) / 400 | 0) | 0) | 0, b[E + 7452 >> 2] = c, o = g = b[E + 7448 >> 2], (0 | c) >= 8 && (o = 1 + (g + ((f = 7 + (c - ((0 | c) >= 15 ? 15 : c) | 0) | 0) >>> 3 | 0) | 0) | 0, b[E + 7448 >> 2] = o, b[E + 7452 >> 2] = (c - (-8 & f) | 0) - 8), u = b[E + 7444 >> 2], (0 | o) >= 100 && (b[E + 7448 >> 2] = o - 100), o = 0, f = g + 1 | 0, s = b[4 + (c = 7660 + (I = E + ((f = (0 | (f = (f = ((0 | s) / 50 | 0) >= (0 | A) || (0 | u) == (0 | g) ? g : 100 != (0 | f) ? f : 0) - ((0 | f) == (0 | u)) | 0)) < 0 ? 99 : f) << 6) | 0) | 0) >> 2], b[G + 56 >> 2] = b[c >> 2], b[G + 60 >> 2] = s, s = b[4 + (c = I + 7652 | 0) >> 2], b[G + 48 >> 2] = b[c >> 2], b[G + 52 >> 2] = s, s = b[4 + (c = I + 7644 | 0) >> 2], b[G + 40 >> 2] = b[c >> 2], b[G + 44 >> 2] = s, s = b[4 + (c = I + 7636 | 0) >> 2], b[G + 32 >> 2] = b[c >> 2], b[G + 36 >> 2] = s, s = b[4 + (c = I + 7628 | 0) >> 2], b[G + 24 >> 2] = b[c >> 2], b[G + 28 >> 2] = s, s = b[4 + (c = I + 7620 | 0) >> 2], b[G + 16 >> 2] = b[c >> 2], b[G + 20 >> 2] = s, s = b[4 + (c = I + 7612 | 0) >> 2], b[G + 8 >> 2] = b[c >> 2], b[G + 12 >> 2] = s, c = b[(s = I + 7604 | 0) >> 2], s = b[s + 4 >> 2], b[G >> 2] = c, b[G + 4 >> 2] = s, c) {
														I = (0 | (X = u - g | 0)) < 0, u = X + 100 | 0, C = d[G + 4 >> 2], y = P(1);
														n: {
															if ((0 | (z = 100 != (0 | (c = f + 1 | 0)) ? c : 0)) != (0 | (M = b[E + 7444 >> 2]))) {
																if (y = d[7608 + (o = E + (z << 6) | 0) >> 2], s = b[G + 32 >> 2], g = (0 | (o = b[o + 7636 >> 2])) < (0 | s) ? s : o, b[G + 32 >> 2] = g, D = C > y ? C : y, T = 1, o = 0, C = P(C + y), y = P(2), (0 | (s = 100 != (0 | (s = z + 1 | 0)) ? s : 0)) == (0 | M)) {
																	g = 0;
																	break n;
																}
																y = d[7608 + (o = E + (s << 6) | 0) >> 2], z = (0 | (o = b[o + 7636 >> 2])) < (0 | g) ? g : o, b[G + 32 >> 2] = z, D = D > y ? D : y, o = 0, C = P(C + y), y = P(3), g = 1, (0 | (s = 100 != (0 | (s = s + 1 | 0)) ? s : 0)) != (0 | M) && (y = d[7608 + (o = E + (s << 6) | 0) >> 2], o = b[o + 7636 >> 2], b[G + 32 >> 2] = (0 | o) < (0 | z) ? z : o, D = D > y ? D : y, C = P(C + y), o = 1, y = P(4), g = 0);
															} else D = C, g = 0;
															T = 0;
														}
														z = I ? u : X, (0 | (I = (0 | f) <= 0 ? 99 : f - 1 | 0)) != (0 | M) && (u = b[G + 32 >> 2], s = b[7636 + (E + (I << 6) | 0) >> 2], b[G + 32 >> 2] = (0 | s) < (0 | u) ? u : s, (0 | (I = (0 | I) <= 0 ? 99 : I - 1 | 0)) != (0 | M) && (u = b[G + 32 >> 2], s = b[7636 + (E + (I << 6) | 0) >> 2], b[G + 32 >> 2] = (0 | s) < (0 | u) ? u : s, (0 | (I = (0 | I) <= 0 ? 99 : I - 1 | 0)) != (0 | M) && (u = b[G + 32 >> 2], s = b[7636 + (E + (I << 6) | 0) >> 2], b[G + 32 >> 2] = (0 | s) < (0 | u) ? u : s, o || (0 | (u = (0 | I) <= 0 ? 99 : I - 1 | 0)) != (0 | M) && (s = b[G + 32 >> 2], o = b[7636 + (E + (u << 6) | 0) >> 2], b[G + 32 >> 2] = (0 | o) < (0 | s) ? s : o, g || (0 | (u = (0 | u) <= 0 ? 99 : u - 1 | 0)) != (0 | M) && (s = b[G + 32 >> 2], o = b[7636 + (E + (u << 6) | 0) >> 2], b[G + 32 >> 2] = (0 | o) < (0 | s) ? s : o, T || (0 | (o = (0 | u) <= 0 ? 99 : u - 1 | 0)) != (0 | M) && (s = b[G + 32 >> 2], o = b[7636 + (E + (o << 6) | 0) >> 2], b[G + 32 >> 2] = (0 | o) < (0 | s) ? s : o)))))), y = P(C / y), C = P(D + P(-.20000000298023224)), d[G + 4 >> 2] = C < y ? y : C, o = f, g = f, (0 | z) >= 16 && (g = ((0 | f) > 98 ? -99 : 1) + f | 0, c = 1 + (o = ((0 | f) > 94 ? -95 : 5) + f | 0) | 0), C = (V = d[36 + ((s = E + 7604 | 0) + (g << 6) | 0) >> 2]) < P(.10000000149011612) ? P(.10000000149011612) : V, D = P(d[20 + (s + (o << 6) | 0) >> 2] * C);
														n: if ((0 | M) != (0 | (c = 100 != (0 | c) ? c : 0))) for (Z = P(0), y = P(1);;) {
															if ((0 | M) == (0 | (g = 100 != (0 | (o = g + 1 | 0)) ? o : 0))) break n;
															if (O = d[36 + (s + (g << 6) | 0) >> 2], L = P(V - O), Z = Z < (N = P(P(P(L * P(10)) + D) / C)) ? N : Z, y = y > (N = P(P(P(L * P(-10)) + D) / C)) ? N : y, N = O < P(.10000000149011612) ? P(.10000000149011612) : O, C = P(C + N), D = P(P(N * d[20 + (s + (c << 6) | 0) >> 2]) + D), (0 | M) == (0 | (c = 100 != (0 | (o = c + 1 | 0)) ? o : 0))) break;
														}
														else y = P(1), Z = P(0);
														if (D = P(D / C), d[G + 20 >> 2] = D, C = (C = D > Z ? D : Z) < P(1) ? C : P(1), D = (D = D < y ? D : y) > P(0) ? D : P(0), (0 | z) <= 9) {
															if (y = D, Z = C, !((0 | (u = (0 | (o = b[E + 7436 >> 2])) > 15 ? 15 : o - 1 | 0)) <= 0)) {
																if (1 != (0 | u)) for (o = -2 & u, c = 0, s = E + 7604 | 0; Z = (Z = Z > (L = d[20 + (s + ((f = (0 | f) <= 0 ? 99 : f - 1 | 0) << 6) | 0) >> 2]) ? Z : L) > (N = d[20 + (s + ((f = (0 | f) <= 0 ? 99 : f - 1 | 0) << 6) | 0) >> 2]) ? Z : N, y = (y = y < L ? y : L) < N ? y : N, (0 | o) != (0 | (c = c + 2 | 0)););
																1 & u && (Z = Z > (N = d[7624 + (E + (((0 | f) <= 0 ? 99 : f - 1) << 6) | 0) >> 2]) ? Z : N, y = y < N ? y : N);
															}
															N = P(P(P(0 | z) * P(-.10000000149011612)) + P(1)), Z = P(P(V * P(.10000000149011612)) + Z), C = P(P(N * P((Z > P(1) ? P(1) : Z) - C)) + C), y = P(P(V * P(-.10000000149011612)) + y), D = P(P(N * P((y < P(0) ? P(0) : y) - D)) + D);
														}
														d[G + 28 >> 2] = C, d[G + 24 >> 2] = D;
													}
													if (S = W + 11360 | 0, C = P(-ce), (f = P(P(1) / P(1 << Ue)) >= (C < H ? H : C)) | !(d[h + 568 >> 2] > P(.10000000149011612))) break f;
													C = P(d[e + 18132 >> 2] * P(.9990000128746033));
													n: {
														a: {
															o: {
																s: {
																	if ((0 | (c = w(b[e + 112 >> 2], A))) > 0) {
																		if (o = 3 & c, z = 0, c >>> 0 < 4) H = P(0), I = 0;
																		else for (f = -4 & c, I = 0, H = P(0), M = 0; D = d[(12 | (s = I << 2)) + r >> 2], y = P(D * D), D = d[(8 | s) + r >> 2], Z = P(D * D), D = d[(4 | s) + r >> 2], N = P(D * D), D = d[r + s >> 2], H = P(y + P(Z + P(N + P(P(D * D) + H)))), I = I + 4 | 0, (0 | f) != (0 | (M = M + 4 | 0)););
																		if (o) for (; D = d[(I << 2) + r >> 2], H = P(P(D * D) + H), I = I + 1 | 0, (0 | o) != (0 | (z = z + 1 | 0)););
																		if (D = P(0 | c), P(H / D) < C) break n;
																		if (o = 3 & c, z = 0, c >>> 0 >= 4) break s;
																		H = P(0), I = 0;
																		break o;
																	}
																	if (H = P(0), D = P(0 | c), !(P(P(0) / D) < C)) break a;
																	break n;
																}
																for (f = -4 & c, I = 0, H = P(0), M = 0; C = d[(12 | (s = I << 2)) + r >> 2], y = P(C * C), C = d[(8 | s) + r >> 2], Z = P(C * C), C = d[(4 | s) + r >> 2], N = P(C * C), C = d[r + s >> 2], H = P(y + P(Z + P(N + P(P(C * C) + H)))), I = I + 4 | 0, (0 | f) != (0 | (M = M + 4 | 0)););
															}
															if (o) for (; C = d[(I << 2) + r >> 2], H = P(P(C * C) + H), I = I + 1 | 0, (0 | o) != (0 | (z = z + 1 | 0)););
														}
														C = P(H / D);
													}
													d[e + 18132 >> 2] = C;
													break t;
												}
												pr = -1, b[e + 7652 >> 2] && xA(e + 192 | 0), _ = -1;
												break t;
											}
											if (f) {
												Br = 1, u = b[h + 532 >> 2], s = 0;
												break i;
											}
										}
										if (s = -1, b[e + 140 >> 2] = -1, !(u = b[h + 532 >> 2])) {
											b[e + 18124 >> 2] = 0, ee = e + 18124 | 0, g = 0;
											break r;
										}
										if (d[h + 568 >> 2] >= P(.10000000149011612)) {
											ee = e + 18124 | 0, s = 1;
											break A;
										}
										if ((0 | (c = w(b[e + 112 >> 2], A))) <= 0) H = P(0);
										else {
											if (o = 3 & c, z = 0, c >>> 0 < 4) H = P(0), I = 0;
											else for (f = -4 & c, I = 0, H = P(0), M = 0; C = d[(12 | (s = I << 2)) + r >> 2], D = P(C * C), C = d[(8 | s) + r >> 2], y = P(C * C), C = d[(4 | s) + r >> 2], Z = P(C * C), C = d[r + s >> 2], H = P(D + P(y + P(Z + P(P(C * C) + H)))), I = I + 4 | 0, (0 | f) != (0 | (M = M + 4 | 0)););
											if (o) for (; C = d[(I << 2) + r >> 2], H = P(P(C * C) + H), I = I + 1 | 0, (0 | o) != (0 | (z = z + 1 | 0)););
										}
										s = d[e + 18132 >> 2] < P(P(H / P(0 | c)) * P(316.2300109863281));
									}
									if (b[e + 18124 >> 2] = 0, ee = e + 18124 | 0, g = 0, !u) break r;
								}
								if (-1e3 == b[e + 124 >> 2]) {
									A: {
										i: {
											if (1002 != (0 | (f = b[e + 14232 >> 2]))) {
												if (f) break i;
												f = h + 552 | 0;
												break A;
											}
											f = h + 560 | 0;
											break A;
										}
										f = h + 556 | 0;
									}
									Ar = B(+P(P(P(1) - d[f >> 2]) * P(100)) + .5), f = p(Ar) < 2147483648 ? ~~Ar : -2147483648, b[e + 140 >> 2] = f;
								}
								f = b[h + 564 >> 2], b[ee >> 2] = (0 | f) <= 12 ? 1101 : f >>> 0 <= 14 ? 1102 : f >>> 0 <= 16 ? 1103 : f >>> 0 <= 18 ? 1104 : 1105, g = u;
							}
							if (H = P(0), !(1 == b[e + 120 >> 2] | 2 != b[e + 112 >> 2])) {
								I = e + 14264 | 0, C = P(0), D = P(0), y = P(0), u = b[e + 144 >> 2] / (0 | A) | 0, le = P(P(P(-25) / P(0 | ((0 | u) <= 50 ? 50 : u))) + P(1));
								r: {
									A: {
										if ((0 | A) >= 4) {
											for (o = A - 3 | 0, c = 0; ke = d[(24 | (f = c << 3)) + r >> 2], re = d[(28 | f) + r >> 2], Y = d[(16 | f) + r >> 2], V = d[(20 | f) + r >> 2], O = d[(8 | f) + r >> 2], L = d[(12 | f) + r >> 2], N = d[(f = r + f | 0) >> 2], Z = d[f + 4 >> 2], y = P(y + P(P(ke * re) + P(P(Y * V) + P(P(O * L) + P(N * Z))))), C = P(C + P(P(re * re) + P(P(V * V) + P(P(L * L) + P(Z * Z))))), D = P(D + P(P(ke * ke) + P(P(Y * Y) + P(P(O * O) + P(N * N))))), (0 | o) > (0 | (c = c + 4 | 0)););
											if (!(D < P(1e9))) break A;
										}
										if (!(!(C < P(1e9)) | D != D) && C == C) break r;
									}
									C = P(0), y = P(0), D = P(0);
								}
								Z = C, C = d[I + 8 >> 2], Z = (C = P(P(le * P(Z - C)) + C)) < P(0) ? P(0) : C, d[I + 8 >> 2] = Z, C = d[I + 4 >> 2], y = (C = P(P(le * P(y - C)) + C)) < P(0) ? P(0) : C, d[I + 4 >> 2] = y, C = d[I >> 2], C = (C = P(P(le * P(D - C)) + C)) < P(0) ? P(0) : C, d[I >> 2] = C, (C > Z ? C : Z) > P(.0007999999797903001) ? (D = P(Q(C)), C = P(Q(Z)), Z = y < (N = P(D * C)) ? y : N, d[I + 4 >> 2] = Z, y = d[I + 12 >> 2], D = P(Q(D)), C = P(Q(C)), D = P(P(p(P(D - C))) / P(P(D + P(10000000036274937e-31)) + C)), C = P(Z / P(N + P(10000000036274937e-31))), D = P(P(D * P(Q(P(P(1) - P(C * C))))) - y), C = P(0 | u), D = P(y + P(D / C)), d[I + 12 >> 2] = D, C = (C = P(d[I + 16 >> 2] + P(P(-.019999999552965164) / C))) > D ? C : D, d[I + 16 >> 2] = C) : C = d[I + 16 >> 2], H = (C = P(C * P(20))) > P(1) ? P(1) : C;
							}
							r: {
								A: {
									if (-1e3 != (0 | (I = b[e + 164 >> 2]))) {
										if (-1 == (0 | I)) break A;
										f = b[e + 144 >> 2];
										break r;
									}
									f = b[e + 144 >> 2], I = w(f, b[e + 112 >> 2]) + ((0 | w(f, 60)) / (0 | A) | 0) | 0;
									break r;
								}
								f = b[e + 144 >> 2], I = (w(Ae, f) << 3) / (0 | A) | 0;
							}
							b[e + 160 >> 2] = I, ie = (0 | f) / (0 | A) | 0, (pe = b[e + 148 >> 2]) || (o = (((0 | (c = (0 | w(f, 12)) / (0 | A) | 0)) / 2 | 0) + ((0 | w(I, 12)) / 8 | 0) | 0) / (0 | c) | 0, I = (w(o = (0 | o) < (0 | Ae) ? o : Ae, c) << 3) / 12 | 0, b[e + 160 >> 2] = I, Ae = (0 | o) <= 1 ? 1 : o);
							r: {
								A: {
									if (!((0 | Ae) < 3 | (0 | w(ie, 24)) > (0 | I))) {
										if ((0 | ie) > 49) break A;
										if (!((0 | w(Ae, ie)) < 300 | (0 | I) < 2400)) {
											u = b[e + 40 >> 2], G = b[e + 44 >> 2], T = b[e + 112 >> 2], o = I;
											break r;
										}
									}
									if (o = b[e + 14244 >> 2], M = 0, r = 0, A = b[e + 14228 >> 2], (0 | (I = (f = 25 == (0 | ie) & 1e3 != (0 | (z = (0 | ie) > 100 ? 1002 : A || 1e3))) ? 50 : ie)) > 16 || ((10 == (0 | I) | 1e3 != (0 | z)) & 1 != (0 | t) ? (M = 50 / (0 | I) | 0, f = 3, I = 50) : (f = (0 | I) < 13, z = 1e3, I = 12 == (0 | I) ? 25 : 16)), I >>> 0 <= 399) {
										for (; r = r + 1 | 0, (0 | (I <<= 1)) < 400;);
										r <<= 3;
									}
									t = o || 1101, 1e3 == (0 | z) && (A = 1103, (0 | t) > 1103) || 1002 == (0 | z) && (A = 1101, 1102 == (0 | t)) || (A = 1001 == (0 | z) && (0 | t) < 1105 ? 1104 : t), t = b[e + 14196 >> 2];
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
									if (n[0 | i] = r | (2 == (0 | t)) << 2 | f, 3 == (0 | f) && (n[i + 1 | 0] = M), I = f >>> 0 < 2 ? 1 : 2, b[e + 148 >> 2]) break e;
									I = lA(i, I, e = (0 | I) < (0 | Ae) ? Ae : I) ? -3 : e;
									break e;
								}
								u = b[e + 40 >> 2], G = b[e + 44 >> 2], T = b[e + 112 >> 2], o = I, 50 != (0 | ie) && (Pr = 1, o = w(w(T, -40) - 20 | 0, ie - 50 | 0) + I | 0);
							}
							X = (0 | w(me = G + 90 | 0, pe ? o : o + ((0 | o) / -12 | 0) | 0)) / 100 | 0, F = w(u, 12) + 20 | 0, z = (0 | w(X, u)) / (0 | F) | 0, c = 127;
							r: {
								switch (b[e + 124 >> 2] - 3001 | 0) {
									case 1:
										c = 0;
										break r;
									case 0: break r;
								}
								(0 | (o = b[e + 140 >> 2])) >= 0 ? (o = w(o, 327) >> 8, c = 2049 == b[e + 108 >> 2] && (0 | o) >= 115 ? 115 : o) : c = 2048 == b[e + 108 >> 2] ? 115 : 48;
							}
							r: {
								A: {
									if (-1e3 != (0 | (o = b[e + 120 >> 2]))) {
										if (2 != (0 | T)) break A;
										b[e + 14196 >> 2] = o, T = o;
										break r;
									}
									2 == (0 | T) && (T = ((w(w(c, c), 2e3) >>> 14 | 0) + (2 == b[e + 14196 >> 2] ? 16e3 : 18e3) | 0) < (X - z | 0) ? 2 : 1);
								}
								b[e + 14196 >> 2] = T;
							}
							o = I, M = !(g | Br) & 0 != b[e + 184 >> 2], b[e + 56 >> 2] = M, o = Pr ? w(w(T, -40) - 20 | 0, ie - 50 | 0) + o | 0 : o, g = (0 | w(me, pe ? o : ((0 | o) / -12 | 0) + o | 0)) / 100 | 0, o = (0 | w(g, u)) / (0 | F) | 0;
							r: {
								A: {
									i: {
										if (2051 != (0 | (X = b[e + 108 >> 2]))) {
											if (-1e3 != (0 | (z = b[e + 136 >> 2]))) break i;
											z = g - o | 0, D = P(P(1) - H), C = P(P(D * P(1e4)) + P(H * P(1e4))), o = P(p(C)) < P(2147483648) ? ~~C : -2147483648, C = P(P(D * P(64e3)) + P(H * P(44e3))), g = P(p(C)) < P(2147483648) ? ~~C : -2147483648, o = o + (w(g - o | 0, w(c, c)) >> 14) | 0, X = (o = 2048 == (0 | X) ? o + 8e3 | 0 : o) - 4e3 | 0, Ne = o + 4e3 | 0, g = o, z = (0 | z) < (0 | (1002 == (0 | (o = b[e + 14232 >> 2])) ? X : (0 | o) > 0 ? Ne : g)) ? 1e3 : 1002, b[e + 14228 >> 2] = z;
											t: {
												if (!(!b[e + 48 >> 2] | 128 - c >> 4 >= (0 | u))) {
													if (2 == b[e + 188 >> 2] & (0 | c) < 26) break t;
													b[e + 14228 >> 2] = 1e3, z = 1e3;
												}
												M & (0 | c) > 100 && (z = 1e3, b[e + 14228 >> 2] = 1e3);
											}
											if (((0 | w(Pr ? 9e3 : 6e3, A)) / (f << 3) | 0) <= (0 | Ae)) break A;
										}
										z = 1002, b[e + 14228 >> 2] = 1002, ne = e + 14228 | 0, o = ((0 | f) / 100 | 0) > (0 | A);
										break r;
									}
									b[e + 14228 >> 2] = z;
								}
								ne = e + 14228 | 0, o = (0 | (f = (0 | f) / 100 | 0)) > (0 | A), 1002 == (0 | z) | (0 | A) >= (0 | f) || (z = 1002, b[ne >> 2] = 1002);
							}
							b[e + 176 >> 2] && (b[ne >> 2] = 1002, z = 1002);
							r: {
								A: {
									i: {
										if ((0 | (f = b[e + 14232 >> 2])) <= 0) he = 1;
										else {
											if (1002 != (0 | z) && (he = 1, 1002 == (0 | f))) {
												g = 1;
												break A;
											}
											if (he = 1, 1002 == (0 | z)) break i;
										}
										g = 0, X = 0;
										break r;
									}
									if (z = 1002, g = 0, X = 0, 1002 == (0 | f) | o) break r;
									b[ne >> 2] = f, he = 0, ge = 1, z = f, g = 0;
								}
								X = 1;
							}
							1 != (0 | T) | 2 != b[e + 14236 >> 2] | b[e + 68 >> 2] | 1002 == (0 | z) || 1002 == (0 | f) ? b[e + 68 >> 2] = 0 : (T = 2, b[e + 14196 >> 2] = 2, b[e + 68 >> 2] = 1), Je = e + Fe | 0, I = Pr ? w(w(T, -40) - 20 | 0, ie - 50 | 0) + I | 0 : I, T = (0 | w(me, pe ? I : ((0 | I) / -12 | 0) + I | 0)) / 100 | 0;
							r: {
								A: {
									i: {
										t: {
											f: {
												n: {
													a: {
														if (1e3 != (-2 & z)) {
															if (M = 1002, 1002 == (0 | z)) {
																if (Fe = 0, f = 1, (0 | G) > 4) break a;
																T = (0 | w(T, 9)) / 10 | 0;
																break a;
															}
															T = T - ((0 | w(u, T)) / (0 | F) | 0) | 0;
														} else T = (o = (0 | G) <= 1 ? (T << 2) / 5 | 0 : T) - ((0 | w(o, u)) / (w(u, 6) + 10 | 0) | 0) | 0;
														if (M = 1002, Fe = 0, 1002 == (0 | f) && (Mr(Je, b[e + 180 >> 2], h + 432 | 0), Fe = 1, z = b[e + 14228 >> 2]), f = 1, 1002 != (0 | z)) {
															if (f = 0, !(b[e + 14256 >> 2] | b[e + 84 >> 2])) break n;
															M = z;
														}
													}
													if (F = w(c, c), o = b[10114], u = (w(F, b[10106] - o | 0) >> 14) + o | 0, o = b[10112], o = (w(F, b[10104] - o | 0) >> 14) + o | 0, !(G = b[e + 14256 >> 2])) {
														if (z = 1, c = b[10115], c = (w(F, b[10107] - c | 0) >> 14) + c | 0, I = 1105, (u + (b[e + 14248 >> 2] < 1105 ? c : 0 - c | 0) | 0) <= (0 | T)) break A;
														if (G) break f;
														if (c = b[10113], c = (w(F, b[10105] - c | 0) >> 14) + c | 0, b[e + 14248 >> 2] >= 1104) {
															o = o - c | 0;
															break f;
														}
														o = o + c | 0;
														break f;
													}
													if (I = 1105, (0 | u) > (0 | T)) break f;
													break t;
												}
												I = b[e + 14244 >> 2], M = z;
												break r;
											}
											if ((0 | o) <= (0 | T)) {
												z = 1, I = 1104;
												break A;
											}
											if (o = b[10110], u = (w(F, b[10102] - o | 0) >> 14) + o | 0, o = b[10108], o = (w(F, b[10100] - o | 0) >> 14) + o | 0, !G) {
												if (z = 0, c = b[10111], c = (w(F, b[10103] - c | 0) >> 14) + c | 0, I = 1103, (u + (b[e + 14248 >> 2] < 1103 ? c : 0 - c | 0) | 0) <= (0 | T)) break A;
												if (G) break i;
												if (c = b[10109], c = (w(F, b[10101] - c | 0) >> 14) + c | 0, b[e + 14248 >> 2] >= 1102) {
													o = o - c | 0;
													break i;
												}
												o = o + c | 0;
												break i;
											}
											if (I = 1103, (0 | u) > (0 | T)) break i;
										}
										b[e + 14244 >> 2] = I, b[e + 14248 >> 2] = I;
										break r;
									}
									z = 0, I = (0 | o) > (0 | T) ? 1101 : 1103;
								}
								b[e + 14244 >> 2] = I, b[e + 14248 >> 2] = I, f | G | b[e + 88 >> 2] | !z || (I = 1103, b[e + 14244 >> 2] = 1103);
							}
							(0 | (o = b[e + 132 >> 2])) < (0 | I) && (b[e + 14244 >> 2] = o, I = o), -1e3 != (0 | (c = b[e + 128 >> 2])) && (b[e + 14244 >> 2] = c, I = c), 1002 == (0 | M) | (0 | (pe = w(Ae, ie))) > 1874 || (I = (0 | I) >= 1103 ? 1103 : I, b[e + 14244 >> 2] = I);
							r: if ((0 | (u = b[e + 144 >> 2])) > 24e3) o = I;
							else {
								o = 1104;
								A: {
									i: {
										t: {
											f: {
												if ((0 | I) <= 1104) {
													if ((0 | u) >= 16001) {
														o = I;
														break r;
													}
													if ((0 | I) > 1103) break f;
													if ((0 | u) < 12001) break t;
													o = I;
													break r;
												}
												if (b[e + 14244 >> 2] = 1104, (0 | u) >= 16001) break r;
											}
											if (o = 1103, b[e + 14244 >> 2] = 1103, (0 | u) >= 12001) break r;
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
									if (o = 1102, b[e + 14244 >> 2] = 1102, (0 | u) > 8e3) break r;
								}
								o = 1101, b[e + 14244 >> 2] = 1101;
							}
							if (-1e3 == (0 | c) && (c = b[ee >> 2])) {
								u = b[e + 14196 >> 2];
								r: {
									A: {
										if ((0 | w(u, 18e3)) >= (0 | T)) {
											if (I = 1101, !f) break A;
											break r;
										}
										if (I = 1102, (0 | w(u, 24e3)) >= (0 | T) & f) break r;
									}
									I = 1103, (0 | w(u, 3e4)) >= (0 | T) || (I = (0 | w(u, 44e3)) < (0 | T) ? 1105 : 1104);
								}
								c = (0 | c) > (0 | I) ? c : I, b[e + 18124 >> 2] = c, o = (0 | o) < (0 | c) ? o : c, b[e + 14244 >> 2] = o;
							}
							c = f, f = b[e + 40 >> 2], u = 0;
							r: if (!(c | !b[e + 48 >> 2] | !f)) {
								M = 125 - ((0 | f) >= 25 ? 25 : f) | 0, u = 1 == (0 | (z = b[e + 52 >> 2])), c = (0 | f) < 6, I = o;
								A: {
									for (;;) {
										if (G = b[31660 + (f = I << 3) >> 2], f = w(M, (b[f + 31656 >> 2] - (u ? G : 0) | 0) + (z ? 0 : G) | 0), (0 | (f = (w(65535 & f, 655) >>> 16 | 0) + w(f >> 16, 655) | 0)) < (0 | T) | c) break A;
										if (!((0 | I) > 1101)) break;
										I = I - 1 | 0, b[e + 14244 >> 2] = I;
									}
									b[e + 14244 >> 2] = o, u = 0;
									break r;
								}
								u = (0 | f) < (0 | T);
							}
							b[e + 52 >> 2] = u, b[h + 400 >> 2] = Ue, de(x, 4036, h + 400 | 0), 1002 != (0 | (I = b[e + 14228 >> 2])) | 1102 != b[e + 14244 >> 2] || (b[e + 14244 >> 2] = 1103);
							r: {
								A: {
									i: {
										t: {
											f: {
												if (b[e + 176 >> 2]) c = 1101, b[e + 14244 >> 2] = 1101;
												else if (c = b[e + 14244 >> 2], 1e3 == (0 | I) && (0 | c) > 1103) break f;
												if (1001 != (0 | I) | (0 | c) > 1103 || (b[ne >> 2] = 1e3, I = 1e3), (0 | (f = (0 | (z = b[e + 144 >> 2])) / 50 | 0)) < (0 | A)) break t;
												M = I;
												break i;
											}
											if (M = 1001, b[e + 14228 >> 2] = 1001, (0 | (f = (0 | (z = b[e + 144 >> 2])) / 50 | 0)) < (0 | A) | ((0 | w(z, 3)) / 50 | 0) < (0 | A)) break A;
											break r;
										}
										if (M = 1e3, 1e3 != (0 | I)) break A;
									}
									if ((0 | (o = (0 | (u = w(z, 3))) / 50 | 0)) >= (0 | A)) break r;
									1e3 == (0 | M) && (f = ((z << 1) / 25 | 0) != (0 | A) ? ((0 | u) / 25 | 0) == (0 | A) ? o : f : (0 | z) / 25 | 0);
								}
								A = (0 | A) / (0 | f) | 0, -1 != (0 | pr) && (b[e + 7644 >> 2] = _, b[e + 7640 >> 2] = pr), S = G = S - 304 | 0, T = (o = A) - 1 | 0, s = 2 == (0 | o) ? 3 : 2 + (T << 1) | 0, b[e + 148 >> 2] | -1 == b[e + 164 >> 2] || (t = (0 | (A = (0 | w(b[e + 160 >> 2], 3)) / ((0 | w(b[e + 144 >> 2], 24)) / (0 | w(f, o)) | 0) | 0)) < (0 | t) ? A : t), M = G - (w(Ae = (0 | (A = (t - s | 0) / (0 | o) | 0)) >= 1276 ? 1276 : A + 1 | 0, o) + 15 & -16) | 0, S = M, b[G + 4 >> 2] = 0, X = b[e + 136 >> 2], b[e + 136 >> 2] = b[e + 14228 >> 2], z = b[e + 128 >> 2], b[e + 128 >> 2] = b[e + 14244 >> 2], I = b[e + 120 >> 2], A = b[e + 14196 >> 2], b[e + 120 >> 2] = A, (g = b[e + 68 >> 2]) ? b[e + 120 >> 2] = 1 : b[e + 14236 >> 2] = A;
								A: {
									if ((0 | o) > 0) for (A = 0;;) {
										if (b[e + 68 >> 2] = 0, b[e + 18136 >> 2] = (0 | A) < (0 | T), !ge | (0 | A) != (0 | T) || (b[e + 136 >> 2] = 1002), c = -3, u = M + w(A, Ae) | 0, (0 | (s = J(e, r + (w(b[e + 112 >> 2], w(A, f)) << 2) | 0, f, u, Ae, Ue, 0, 0, 0, 0, 0, v))) < 0) break A;
										if ((0 | Wr(G, u, s)) < 0) break A;
										if ((0 | o) == (0 | (A = A + 1 | 0))) break;
									}
									(0 | (c = Ge(G, o, i, t, !b[e + 148 >> 2]))) < 0 ? c = -3 : (b[e + 128 >> 2] = z, b[e + 136 >> 2] = X, b[e + 120 >> 2] = I, b[e + 68 >> 2] = g);
								}
								S = G + 304 | 0, I = c;
								break e;
							}
							b[e + 14252 >> 2] && (b[e + 14252 >> 2] = 0, Fe = 2, X = 1, g = 1), o = b[e + 160 >> 2], ee = 0;
							r: {
								if (X) {
									if (G = 0, X = 0, 1002 == (0 | M)) break r;
									if (G = 1, X = 1, ee = PA(Ae, o, ie, b[e + 14196 >> 2])) break r;
									ee = 0;
								}
								G = 0, X = 0;
							}
							if (DA(h + 432 | 0, Ze = i + 1 | 0, De = Ae - 1 | 0), me = A + Ee | 0, f = b[e + 112 >> 2], Ne = t = h - (15 + (w(me, f) << 2) & -16) | 0, S = t, _ = Ke(t, (Le = e + 14284 | 0) + (w(f, b[e + 172 >> 2] - Ee | 0) << 2) | 0, w(f, Ee) << 2), M = (0 | w(A, o)) / (z << 3) | 0, t = 1002 != b[e + 14228 >> 2] ? b[Je + 8 >> 2] : zA(60) << 8, f = b[e + 14204 >> 2], t = w((t = t - f | 0) >> 16, 983) + f + (w(65535 & t, 983) >>> 16) | 0, b[e + 14204 >> 2] = t, R = e + 14212 | 0, t = vA(t >> 8), z = b[e + 112 >> 2], F = _ + (w(z, Ee) << 2) | 0, f = b[e + 144 >> 2], 2048 != b[e + 108 >> 2]) {
								if (N = P(P(18.900001525878906) / P(0 | f)), Z = P(P(1) - N), C = d[R >> 2], 2 != (0 | z)) {
									if (!((0 | A) <= 0)) {
										if (u = 1 & A, 1 != (0 | A)) for (f = -2 & A, o = 0, I = 0; y = d[(t = o << 2) + r >> 2], d[t + F >> 2] = y - C, D = d[(t |= 4) + r >> 2], C = P(P(Z * C) + P(P(N * y) + P(10000000031710769e-46))), d[t + F >> 2] = D - C, C = P(P(Z * C) + P(P(N * D) + P(10000000031710769e-46))), o = o + 2 | 0, (0 | f) != (0 | (I = I + 2 | 0)););
										else o = 0;
										u && (D = d[(t = r) + (r = o << 2) >> 2], d[r + F >> 2] = D - C, C = P(P(Z * C) + P(P(N * D) + P(10000000031710769e-46))));
									}
								} else {
									if (H = d[R + 8 >> 2], (0 | A) > 0) for (o = 0; y = d[(t = 4 | (f = o << 3)) + r >> 2], D = d[r + f >> 2], d[f + F >> 2] = D - C, d[t + F >> 2] = y - H, C = P(P(Z * C) + P(P(N * D) + P(10000000031710769e-46))), H = P(P(Z * H) + P(P(N * y) + P(10000000031710769e-46))), (0 | (o = o + 1 | 0)) != (0 | A););
									d[R + 8 >> 2] = H;
								}
								d[R >> 2] = C;
							} else if (ge = (0 | w(t << 16 >> 16, 2471)) / ((0 | f) / 1e3 | 0) | 0, !((0 | A) <= 0)) {
								for (t = (o = ((w(t = ge << 16 >> 16, 65535 & ge) >> 16) + w(t, ge >> 16) | 0) + w(ge, 1 + (ge >> 15) >> 1) | 0) << 16 >> 16, I = w(ge, -471) + 268435456 | 0, E = w(t, f = 65535 & (u = I >> 6)) >> 16, O = P(P((E + w(t, t = I >> 22) | 0) + w(u, 1 + (o - 8388608 >> 15) >> 1) | 0) * P(3.725290298461914e-9)), o = t, t = u << 16 >> 16, L = P(P((w(u, 1 + (I >> 21) >> 1) + w(o, t) | 0) + (w(t, f) >> 16) | 0) * P(3.725290298461914e-9)), N = P(P(w(ge, 942) - 536870912 | 0) * P(3.725290298461914e-9)), Z = P(P(0 | I) * P(3.725290298461914e-9)), I = 0; y = d[R + 4 >> 2], t = w(I, z) << 2, D = d[t + r >> 2], C = P(Z * D), V = P(C + d[R >> 2]), d[R + 4 >> 2] = P(C - P(V * L)) + P(10000000031710769e-46), d[R >> 2] = P(N * D) + P(y - P(V * O)), d[t + F >> 2] = V, (0 | (I = I + 1 | 0)) != (0 | A););
								if (2 == (0 | z)) for (f = F + 4 | 0, t = r + 4 | 0, I = 0; y = d[R + 12 >> 2], D = d[(r = I << 3) + t >> 2], C = P(Z * D), V = P(C + d[R + 8 >> 2]), d[R + 12 >> 2] = P(C - P(V * L)) + P(10000000031710769e-46), d[R + 8 >> 2] = P(N * D) + P(y - P(V * O)), d[r + f >> 2] = V, (0 | (I = I + 1 | 0)) != (0 | A););
							}
							if (v) {
								if (r = b[e + 112 >> 2], I = _ + (w(r, Ee) << 2) | 0, (0 | (v = w(r, A))) <= 0) H = P(0);
								else {
									if (o = 3 & v, z = 0, v >>> 0 < 4) H = P(0), r = 0;
									else for (f = -4 & v, r = 0, H = P(0), t = 0; C = d[I + (12 | (u = r << 2)) >> 2], D = P(C * C), C = d[I + (8 | u) >> 2], y = P(C * C), C = d[I + (4 | u) >> 2], Z = P(C * C), C = d[u + I >> 2], H = P(D + P(y + P(Z + P(P(C * C) + H)))), r = r + 4 | 0, (0 | f) != (0 | (t = t + 4 | 0)););
									if (o) for (; C = d[I + (r << 2) >> 2], H = P(P(C * C) + H), r = r + 1 | 0, (0 | o) != (0 | (z = z + 1 | 0)););
								}
								H == H & H < P(1e9) || (wr(I, 0, v << 2), b[(r = e + 14220 | 0) >> 2] = 0, b[r + 4 >> 2] = 0, b[e + 14212 >> 2] = 0, b[e + 14216 >> 2] = 0);
							}
							C = P(1);
							r: {
								if (1002 != b[ne >> 2]) {
									f = w(ie, (((0 | (r = Ae - ee | 0)) < (0 | M) ? r : M) << 3) - 8 | 0), U = Ne - (15 + (w(b[e + 112 >> 2], A) << 1) & -16) | 0, S = U;
									A: {
										i: {
											if (1001 == (0 | (R = b[e + 14228 >> 2]))) {
												if (t = Rr(f, c, b[e + 144 >> 2] == (0 | w(A, 50)), b[e + 148 >> 2], b[e + 52 >> 2], b[e + 14196 >> 2]), b[e + 36 >> 2] = t, z = b[e + 14260 >> 2]) {
													f = t;
													break i;
												}
												C = P(P(1) - P(_e(.6931471805599453 * +P(P(t - f | 0) * P(.0009765625)))));
												break A;
											}
											if (b[e + 36 >> 2] = f, !(z = b[e + 14260 >> 2])) {
												t = f;
												break A;
											}
										}
										if (b[e + 148 >> 2]) if (b[e + 176 >> 2]) t = f;
										else {
											D = P(8e3), t = 13;
											i: {
												t: {
													f: switch ((M = b[e + 14244 >> 2]) - 1101 | 0) {
														case 0: break i;
														case 1: break f;
														default: break t;
													}
													D = P(12e3), t = 15;
													break i;
												}
												D = P(16e3), t = 17;
											}
											if ((0 | (ge = b[e + 112 >> 2])) <= 0) ce = P(0);
											else for (u = t - 3 | 0, v = 0, ce = P(0);;) {
												for (F = w(v, 21), r = 0, I = 0; y = (y = (y = d[(r + F << 2) + z >> 2]) < P(.5) ? y : P(.5)) > P(-2) ? y : P(-2), Z = P(ce + (y > P(0) ? P(y * P(.5)) : y)), y = (y = (y = d[(F + (1 | r) << 2) + z >> 2]) < P(.5) ? y : P(.5)) > P(-2) ? y : P(-2), ce = P(Z + (y > P(0) ? P(y * P(.5)) : y)), r = r + 2 | 0, o = (0 | u) != (0 | I), I = I + 2 | 0, o;);
												if (y = (y = (y = d[(r + F << 2) + z >> 2]) < P(.5) ? y : P(.5)) > P(-2) ? y : P(-2), ce = P(ce + (y > P(0) ? P(y * P(.5)) : y)), (0 | ge) == (0 | (v = v + 1 | 0))) break;
											}
											r = (0 - (f << 1) | 0) / 3 | 0, D = P(D * P(P(P(ce / P(0 | t)) * P(0 | ge)) + P(.20000000298023224))), r = (0 | r) > (0 | (t = P(p(D)) < P(2147483648) ? ~~D : -2147483648)) ? r : t, t = (1104 == (-2 & M) ? (0 | w(r, 3)) / 5 | 0 : r) + f | 0, b[e + 36 >> 2] = t;
										}
										else t = f;
									}
									r = b[e + 112 >> 2], b[e + 8 >> 2] = r, u = b[e + 14196 >> 2], b[e + 12 >> 2] = u, v = b[e + 144 >> 2], b[e + 32 >> 2] = (0 | w(A, 1e3)) / (0 | v), f = 8e3;
									A: {
										switch (c - 1101 | 0) {
											default:
												if (f = 16e3, 1001 == (0 | R) | 1103 == (0 | c)) break A;
												Cr(6078, 3641, 1753), l();
											case 0: break A;
											case 1:
										}
										f = 12e3;
									}
									b[e + 28 >> 2] = f, 1001 != (0 | R) ? (b[e + 20 >> 2] = 16e3, b[e + 24 >> 2] = 8e3, 1e3 == (0 | R) && ((0 | (o = Pr ? (pe << 4) / 3 | 0 : pe << 3)) > 7999 || (b[e + 20 >> 2] = 12e3, b[e + 28 >> 2] = (0 | f) >= 12e3 ? 12e3 : f, (0 | o) > 6999 || (b[e + 28 >> 2] = 8e3, b[e + 20 >> 2] = 8e3)))) : (b[e + 20 >> 2] = 16e3, b[e + 24 >> 2] = 16e3), f = De << 3, b[e - -64 >> 2] = f, o = b[e + 148 >> 2], b[e + 60 >> 2] = !o;
									A: {
										i: {
											t: {
												f: {
													if ((0 | ee) > 1 & G) {
														if (f = ~(ee << 3) + f | 0, b[e + 64 >> 2] = f, 1001 != (0 | R)) break A;
														if (f = f - 20 | 0, b[e + 64 >> 2] = f, !o) break t;
													} else {
														if (!o) break f;
														if (1001 != (0 | R)) break A;
													}
													t = (0 | w(Rr((0 | w(f, v)) / (0 | A) | 0, c, (0 | v) == (0 | w(A, 50)), o, b[e + 52 >> 2], u), A)) / (0 | v) | 0;
													break i;
												}
												if (1001 != (0 | R)) break A;
											}
											t = (0 | (t = (0 | w(A, t)) / (0 | v) | 0)) > (0 | f) ? f : t;
										}
										b[e + 64 >> 2] = t;
									}
									if (z = e + 8 | 0, Fe) {
										if (b[h + 424 >> 2] = 0, o = (0 | v) / 400 | 0, u = t = (f = w(b[e + 172 >> 2] - (o + b[e + 116 >> 2] | 0) | 0, r) << 2) + Le | 0, t = b[h + 596 >> 2], $e(u, u, P(0), P(1), b[t + 4 >> 2], o, r, b[t + 60 >> 2], v), wr(Le, 0, f), v = b[e + 172 >> 2], !((0 | (M = w(v, b[e + 112 >> 2]))) <= 0)) {
											if (r = 0, 1 != (0 | M)) for (u = -2 & M, I = e + 14284 | 0, f = 0; o = U + (r << 1) | 0, D = NA((D = (D = P(d[I + (r << 2) >> 2] * P(32768))) > P(-32768) ? D : P(-32768)) < P(32767) ? D : P(32767)), t = P(p(D)) < P(2147483648) ? ~~D : -2147483648, a[o >> 1] = t, G = U + ((o = 1 | r) << 1) | 0, D = NA((D = (D = P(d[I + (o << 2) >> 2] * P(32768))) > P(-32768) ? D : P(-32768)) < P(32767) ? D : P(32767)), t = P(p(D)) < P(2147483648) ? ~~D : -2147483648, a[G >> 1] = t, r = r + 2 | 0, (0 | u) != (0 | (f = f + 2 | 0)););
											1 & M && (t = U + (r << 1) | 0, D = NA((D = (D = P(d[14284 + ((r << 2) + e | 0) >> 2] * P(32768))) > P(-32768) ? D : P(-32768)) < P(32767) ? D : P(32767)), r = P(p(D)) < P(2147483648) ? ~~D : -2147483648, a[t >> 1] = r);
										}
										$(Je, z, U, v, 0, h + 424 | 0, Fe, s), b[e + 72 >> 2] = 0, r = b[e + 112 >> 2];
									}
									if (!((0 | (I = w(r, A))) <= 0)) {
										if (v = w(r, Ee), r = 0, 1 != (0 | I)) for (u = -2 & I, f = 0; o = U + (r << 1) | 0, D = NA((D = (D = P(d[_ + (r + v << 2) >> 2] * P(32768))) > P(-32768) ? D : P(-32768)) < P(32767) ? D : P(32767)), t = P(p(D)) < P(2147483648) ? ~~D : -2147483648, a[o >> 1] = t, M = U + ((o = 1 | r) << 1) | 0, D = NA((D = (D = P(d[_ + (o + v << 2) >> 2] * P(32768))) > P(-32768) ? D : P(-32768)) < P(32767) ? D : P(32767)), t = P(p(D)) < P(2147483648) ? ~~D : -2147483648, a[M >> 1] = t, r = r + 2 | 0, (0 | u) != (0 | (f = f + 2 | 0)););
										1 & I && (t = U + (r << 1) | 0, D = NA((D = (D = P(d[_ + (r + v << 2) >> 2] * P(32768))) > P(-32768) ? D : P(-32768)) < P(32767) ? D : P(32767)), r = P(p(D)) < P(2147483648) ? ~~D : -2147483648, a[t >> 1] = r);
									}
									A: {
										if ($(Je, z, U, A, h + 432 | 0, h + 604 | 0, 0, s)) u = -3;
										else {
											r = b[e + 80 >> 2];
											i: {
												t: {
													if (1e3 == (0 | (t = b[e + 14228 >> 2]))) {
														if (8e3 == (0 | r)) {
															c = 1101;
															break i;
														}
														if (16e3 == (0 | r)) break t;
														if (12e3 != (0 | r)) break i;
														c = 1102;
														break i;
													}
													if (16e3 == (0 | r)) break i;
													Cr(9966, 3641, 1861), l();
												}
												c = 1103;
											}
											i: {
												if (b[e + 96 >> 2]) {
													if (r = b[e + 18136 >> 2], b[e + 72 >> 2] = !r, !b[h + 604 >> 2]) break i;
													if (r) break A;
													t = b[e + 14196 >> 2], r = b[e + 160 >> 2], b[e + 14252 >> 2] = 1, g = 0, X = !!(0 | (ee = PA(Ae, r, ie, t)));
													break A;
												}
												if (b[e + 72 >> 2] = 0, b[h + 604 >> 2]) break A;
											}
											b[e + 18140 >> 2] = 0, Gr = i, Tr = cA(t, b[e + 144 >> 2] / (0 | A) | 0, c, b[e + 14196 >> 2]), n[0 | Gr] = Tr, u = 1;
										}
										break r;
									}
								}
								r = (t = c - 1101 | 0) >>> 0 <= 3 ? b[40652 + (t << 2) >> 2] : 21, b[h + 384 >> 2] = r, de(x, 10012, h + 384 | 0), b[h + 368 >> 2] = b[e + 14196 >> 2], de(x, 10008, h + 368 | 0), b[h + 352 >> 2] = -1, de(x, 4002, h + 352 | 0);
								A: if (1e3 != b[e + 14228 >> 2]) {
									b[h + 336 >> 2] = 0, de(x, 4006, h + 336 | 0), b[h + 320 >> 2] = !b[e + 76 >> 2] << 1, de(x, 10002, h + 320 | 0), r = b[e + 148 >> 2];
									i: {
										t: {
											if (1001 != (0 | (I = b[e + 14228 >> 2]))) {
												if (!r) break t;
												b[h + 304 >> 2] = 1, de(x, 4006, h + 304 | 0), b[h + 288 >> 2] = b[e + 152 >> 2], de(x, 4020, h + 288 | 0), b[h + 272 >> 2] = b[e + 160 >> 2], de(x, 4002, h + 272 | 0);
											} else {
												if (!r) {
													r = b[e + 112 >> 2], f = b[e + 144 >> 2], z = (0 | w(r, f)) / 400 | 0, S = o = Ne - (15 + (z << 2) & -16) | 0, I = 1001;
													break i;
												}
												b[h + 256 >> 2] = b[e + 160 >> 2] - b[e + 36 >> 2], de(x, 4002, h + 256 | 0), b[h + 240 >> 2] = 0, de(x, 4020, h + 240 | 0);
											}
											I = b[ne >> 2];
										}
										if (r = b[e + 112 >> 2], f = b[e + 144 >> 2], z = (0 | w(r, f)) / 400 | 0, S = o = Ne - (15 + (z << 2) & -16) | 0, 1e3 == (0 | I)) break A;
									}
									(0 | (t = b[e + 14232 >> 2])) == (0 | I) | (0 | t) <= 0 || Ke(o, 14284 + ((w(b[e + 172 >> 2] + (((0 | f) / -400 | 0) - Ee | 0) | 0, r) << 2) + e | 0) | 0, z << 2);
								} else r = b[e + 112 >> 2], o = Ne - (15 + ((0 | w(r, b[e + 144 >> 2])) / 400 << 2) & -16) | 0, S = o;
								if (f = b[e + 172 >> 2], (0 | (t = w(f - me | 0, r))) > 0 ? (t <<= 2, vr(Le, (f = e + 14284 | 0) + (w(r, A) << 2) | 0, t), Ke(t + f | 0, _, w(r, me) << 2)) : Ke(Le, _ + (w(me - f | 0, r) << 2) | 0, w(r, f) << 2), (D = d[e + 14208 >> 2]) < P(1) | C < P(1) && (r = b[h + 596 >> 2], $e(_, _, D, C, b[r + 4 >> 2], A, b[e + 112 >> 2], b[r + 60 >> 2], b[e + 144 >> 2])), d[e + 14208 >> 2] = C, 1001 == (0 | (M = b[e + 14228 >> 2])) & 1 != b[e + 14196 >> 2] || (r = 16384, (0 | T) > 32e3 || (r = 0, (0 | T) < 16e3 || (r = 16384 - ((65536e3 - (T << 11) >>> 0) / (T - 14e3 >>> 0) | 0) | 0)), b[e + 92 >> 2] = r), !(b[e + 14260 >> 2] | 2 != b[e + 112 >> 2] || (0 | (z = b[e + 92 >> 2])) > 16383 & (0 | (r = a[e + 14200 >> 1])) >= 16384)) {
									if (C = P(P(0 | r) * P(6103515625e-14)), r = b[h + 596 >> 2], v = b[r + 60 >> 2], y = P(P(1) - P(P(0 | z) * P(6103515625e-14))), u = 48e3 / b[e + 144 >> 2] | 0, (0 | (t = b[r + 4 >> 2] / (0 | u) | 0)) <= 0) t = 0;
									else for (D = P(P(1) - C), f = 0; T = r = (I = f << 3) + _ | 0, Z = d[r >> 2], C = d[v + (w(f, u) << 2) >> 2], C = P(C * C), r = I + 4 | 0, C = P(P(P(C * y) + P(D * P(P(1) - C))) * P(P(d[I + _ >> 2] - d[r + _ >> 2]) * P(.5))), d[T >> 2] = Z - C, d[(r = r + _ | 0) >> 2] = d[r >> 2] + C, (0 | (f = f + 1 | 0)) != (0 | t););
									if ((0 | A) > (0 | t)) for (; u = r = (f = t << 3) + _ | 0, D = d[r >> 2], r = f + 4 | 0, C = P(y * P(P(d[f + _ >> 2] - d[r + _ >> 2]) * P(.5))), d[u >> 2] = D - C, d[(r = r + _ | 0) >> 2] = d[r >> 2] + C, (0 | (t = t + 1 | 0)) != (0 | A););
									a[e + 14200 >> 1] = z;
								}
								A: if (1002 == (0 | M) | (m(b[h + 460 >> 2]) + (b[h + 452 >> 2] + (1001 == (0 | M) ? 5 : -15) | 0) | 0) > De << 3 || (1001 == (0 | M) && hr(h + 432 | 0, X, 12), !X)) I = 0, b[e + 14252 >> 2] = 0, T = 1, f = 0;
								else {
									if (I = 1, hr(h + 432 | 0, g, 1), t = b[ne >> 2], f = (r = (0 | (r = (0 | (r = De - (7 + (m(b[h + 460 >> 2]) + (b[h + 452 >> 2] + (1001 == (0 | t) ? -21 : -32) | 0) | 0) >> 3) | 0)) < (0 | ee) ? r : ee)) <= 2 ? 2 : r) >>> 0 >= 257 ? 257 : r, T = 0, 1001 != (0 | t)) break A;
									Hr(h + 432 | 0, f - 2 | 0, 256);
								}
								if (1e3 != (0 | (v = b[ne >> 2])) ? (GA(h + 432 | 0, z = De - f | 0), r = 0) : (t = b[h + 460 >> 2], r = b[h + 452 >> 2], He(h + 432 | 0), r = z = (r + m(t) | 0) - 25 >> 3), 1e3 != b[ne >> 2] | I) {
									if (b[h + 224 >> 2] = h + 532, de(x, 10022, h + 224 | 0), 1001 == b[ne >> 2] && (b[h + 424 >> 2] = b[e + 100 >> 2], b[h + 428 >> 2] = b[e + 104 >> 2], b[h + 208 >> 2] = h + 424, de(x, 10028, h + 208 | 0)), t = g, g = 0, I & t) {
										if (b[h + 192 >> 2] = 0, de(x, 10010, h + 192 | 0), b[h + 176 >> 2] = 0, de(x, 4006, h + 176 | 0), b[h + 160 >> 2] = -1, de(x, 4002, h + 160 | 0), u = -3, (0 | K(x, _, b[e + 144 >> 2] / 200 | 0, z + Ze | 0, f, 0)) < 0) break r;
										b[h + 144 >> 2] = h + 600, de(x, 4031, h + 144 | 0), de(x, 4028, 0), t = 1, g = 1;
									}
								} else t = g, g = 0;
								if (b[h + 128 >> 2] = 1002 != (0 | v) ? 17 : 0, de(x, 10010, h + 128 | 0), 1e3 != (0 | (u = b[ne >> 2])) && ((0 | (v = u)) == (0 | (u = b[e + 14232 >> 2])) | (0 | u) <= 0 || (de(x, 4028, 0), K(x, o, b[e + 144 >> 2] / 400 | 0, h + 424 | 0, 2, 0), b[h + 112 >> 2] = 0, de(x, 10002, h + 112 | 0)), !(((b[h + 452 >> 2] + m(b[h + 460 >> 2]) | 0) - 32 | 0) > z << 3))) {
									if (!b[e + 148 >> 2] | !g | 1001 != b[ne >> 2] || (b[h + 96 >> 2] = b[e + 160 >> 2] - b[e + 36 >> 2], de(x, 4002, h + 96 | 0)), b[h + 80 >> 2] = b[e + 148 >> 2], de(x, 4006, h + 80 | 0), u = -3, (0 | (r = K(x, _, A, 0, z, h + 432 | 0))) < 0) break r;
									!b[e + 148 >> 2] | !g | 1001 != b[ne >> 2] || (vr(r + Ze | 0, z + Ze | 0, f), z = f + z | 0);
								}
								A: {
									if (!(t | T)) {
										if (t = b[e + 144 >> 2], de(x, 4028, 0), b[h + 64 >> 2] = 0, de(x, 10010, h - -64 | 0), b[h + 48 >> 2] = 0, de(x, 10002, h + 48 | 0), b[h + 32 >> 2] = 0, de(x, 4006, h + 32 | 0), b[h + 16 >> 2] = -1, de(x, 4002, h + 16 | 0), 1001 == b[e + 14228 >> 2] && (GA(h + 432 | 0, r), z = r), o = A - (u = (0 | t) / 200 | 0) | 0, t = (0 | t) / 400 | 0, K(x, _ + (w(b[e + 112 >> 2], o - t | 0) << 2) | 0, t, h + 424 | 0, 2, 0), (0 | K(x, _ + (w(o, b[e + 112 >> 2]) << 2) | 0, u, z + Ze | 0, f, 0)) < 0) break A;
										b[h >> 2] = h + 600, de(x, 4031, h);
									}
									Gr = i, Tr = cA(b[e + 14228 >> 2], b[e + 144 >> 2] / (0 | A) | 0, c, b[e + 14196 >> 2]), n[0 | Gr] = Tr, u = b[h + 460 >> 2], b[e + 18140 >> 2] = u ^ b[h + 600 >> 2], b[e + 14232 >> 2] = he ? b[ne >> 2] : 1002, b[e + 14256 >> 2] = 0, b[e + 14240 >> 2] = A, o = b[e + 14196 >> 2], b[e + 14236 >> 2] = o;
									i: {
										if (!(!b[e + 184 >> 2] | !(b[h + 532 >> 2] | Br))) {
											M = 0;
											t: {
												if (!s) {
													if (t = b[e + 144 >> 2], s = b[e + 18128 >> 2] + ((0 | w(A, 2e3)) / (0 | t) | 0) | 0, b[e + 18128 >> 2] = s, (0 | s) < 401) break i;
													if (M = 400, s >>> 0 < 1201) break t;
												}
												b[e + 18128 >> 2] = M;
												break i;
											}
											b[e + 18140 >> 2] = 0, Gr = i, Tr = cA(b[e + 14228 >> 2], (0 | t) / (0 | A) | 0, c, o), n[0 | Gr] = Tr, u = 1;
											break r;
										}
										b[e + 18128 >> 2] = 0;
									}
									i: if (((b[h + 452 >> 2] + m(u) | 0) - 32 | 0) > De << 3) n[0 | Ze] = 0, b[e + 18140 >> 2] = 0, r = 1;
									else if (!(1e3 != b[ne >> 2] | I | (0 | r) < 3)) {
										for (;;) {
											if (k[r + i | 0]) break i;
											if (A = (0 | r) > 3, r = r - 1 | 0, !A) break;
										}
										r = 2;
									}
									if (r = 1 + (r + f | 0) | 0, b[e + 148 >> 2]) Ae = r;
									else if (u = -3, lA(i, r, Ae)) break r;
									u = Ae;
									break r;
								}
								u = -3;
							}
							I = u;
						}
						return S = h + 608 | 0, I;
					}
					function K(e, r, A, i, t, f) {
						var o, s, c, u, v, h, C = P(0), D = P(0), y = 0, I = 0, E = P(0), z = 0, Z = 0, G = 0, N = 0, W = 0, M = 0, T = P(0), F = 0, H = 0, L = 0, j = 0, R = 0, V = P(0), X = 0, x = 0, Y = 0, O = 0, U = 0, J = 0, K = 0, q = 0, _ = P(0), $ = 0, ee = 0, re = 0, Ae = 0, ie = 0, fe = P(0), ne = 0, ae = P(0), oe = 0, se = 0, ue = 0, le = 0, be = P(0), ke = 0, ge = 0, ve = 0, de = 0, we = 0, pe = 0, me = 0, Be = P(0), Qe = 0, De = 0, ye = 0, Ie = 0, Ee = 0, ze = 0, Ze = 0, Ge = 0, Ne = 0, We = 0, Me = 0, Fe = 0, Le = 0, je = 0, Re = 0, Ve = P(0), Xe = P(0), xe = 0, Ye = 0, Se = 0, Ue = 0, Je = 0, qe = 0, $e = 0, er = 0, rr = 0, Ar = 0, ir = P(0), nr = P(0), ar = 0, or = 0, sr = P(0), lr = 0;
						S = v = S - 80 | 0, s = b[e + 8 >> 2], U = b[e + 4 >> 2], b[v + 28 >> 2] = 15, b[v + 24 >> 2] = 0, b[v + 20 >> 2] = 0, b[v + 12 >> 2] = 0, b[v >> 2] = 0, c = b[e >> 2], oe = b[c + 32 >> 2], h = b[c + 8 >> 2], o = b[e + 36 >> 2], u = b[e + 32 >> 2], Y = b[c + 4 >> 2], b[v + 8 >> 2] = 0, y = -1;
						e: if (!(!r | (0 | t) < 2 || (0 | (Z = b[c + 36 >> 2])) < 0)) {
							for (ie = w(b[e + 28 >> 2], A), A = b[c + 44 >> 2];;) {
								if ((0 | ie) != A << R) {
									if (N = (0 | Z) == (0 | R), R = R + 1 | 0, !N) continue;
									break e;
								}
								break;
							}
							f ? (rr = ZA(f), z = (A = b[f + 20 >> 2] + m(b[f + 28 >> 2]) | 0) - 32 | 0, Z = A - 28 >> 3) : (rr = 1, z = 1, Z = 0);
							r: {
								A: {
									if (!b[e + 48 >> 2]) {
										if (Fe = Y + 1024 | 0, K = (ke = (0 | t) >= 1275 ? 1275 : t) - Z | 0, A = b[e + 40 >> 2], b[e + 44 >> 2]) {
											if (t = -1, -1 == (0 | A)) break A;
											t = b[c >> 2], N = (Ge = (w(A, ie) + (t >> 4) | 0) / (t >> 3) | 0) >> 6;
										} else {
											if (t = -1, -1 == (0 | A)) break A;
											t = b[c >> 2], N = (ke = (0 | (t = (0 | (t = ((w(A, ie) + ((0 | z) > 1 ? z : 0) | 0) + (t << 2) | 0) / (t << 3) | 0)) > (0 | ke) ? ke : t)) <= 2 ? 2 : t) - Z | 0;
										}
										t = A;
										break r;
									}
									Cr(9215, 3621, 1547), l();
								}
								N = K;
							}
							f || DA(f = v + 32 | 0, i, ke), ve = e + 244 | 0, je = 3 - R | 0, Ue = w(ke, 400) << je, !b[e + 52 >> 2] | (0 | Ge) <= 0 || (0 | (A = (0 | (A = (1 == (0 | z)) << 1)) > (0 | (i = (Ge << 1) - b[e + 208 >> 2] >> 6)) ? A : i)) >= (0 | K) || (GA(f, ke = A + Z | 0), K = A), Le = b[c + 12 >> 2], X = v - (15 + (w(O = Y + ie | 0, U) << 2) & -16) | 0, S = X, ae = d[e + 224 >> 2];
							r: {
								A: {
									i: {
										t: {
											if (j = b[e + 28 >> 2], (0 | (i = (0 | w(ie - Y | 0, s)) / (0 | j) | 0)) > 0) {
												if ($ = 3 & i, i >>> 0 < 4) A = 0;
												else for (W = -4 & i, A = 0, y = 0; E = (C = d[(M = A << 2) + r >> 2]) > E ? E : C, E = (E = (E = (D = d[(4 | M) + r >> 2]) > E ? E : D) < (fe = d[(8 | M) + r >> 2]) ? E : fe) < (V = d[(12 | M) + r >> 2]) ? E : V, T = (C = (C = (C = C < T ? T : C) > D ? C : D) > fe ? C : fe) > V ? C : V, A = A + 4 | 0, (0 | W) != (0 | (y = y + 4 | 0)););
												if ($) for (; E = (C = d[(A << 2) + r >> 2]) > E ? E : C, T = C < T ? T : C, A = A + 1 | 0, (0 | $) != (0 | (I = I + 1 | 0)););
												if (((C = P(-E)) < T ? T : C) < ae) break r;
												if ($ = 3 & i, I = 0, i >>> 0 >= 4) break t;
												E = P(0), T = P(0), A = 0;
												break i;
											}
											if (!(ae > P(0))) break A;
											break r;
										}
										for (W = -4 & i, A = 0, E = P(0), T = P(0), y = 0; E = (C = d[(M = A << 2) + r >> 2]) > E ? E : C, E = (E = (E = (D = d[(4 | M) + r >> 2]) > E ? E : D) < (fe = d[(8 | M) + r >> 2]) ? E : fe) < (ae = d[(12 | M) + r >> 2]) ? E : ae, T = (C = (C = (C = C < T ? T : C) > D ? C : D) > fe ? C : fe) > ae ? C : ae, A = A + 4 | 0, (0 | W) != (0 | (y = y + 4 | 0)););
									}
									if ($) for (; E = (C = d[(A << 2) + r >> 2]) > E ? E : C, T = C < T ? T : C, A = A + 1 | 0, (0 | $) != (0 | (I = I + 1 | 0)););
								}
								ae = (C = P(-E)) < T ? T : C;
							}
							if ($ = w(Y, U), We = 1, (0 | (A = (0 | w(s, Y)) / (0 | j) | 0)) <= 0) T = P(0), E = P(0);
							else {
								if (I = (i << 2) + r | 0, M = 3 & A, i = 0, A >>> 0 < 4) E = P(0), T = P(0), A = 0;
								else for (j = -4 & A, A = 0, E = P(0), T = P(0); E = (C = d[(y = A << 2) + I >> 2]) > E ? E : C, E = (E = (E = (D = d[I + (4 | y) >> 2]) > E ? E : D) < (fe = d[I + (8 | y) >> 2]) ? E : fe) < (V = d[I + (12 | y) >> 2]) ? E : V, T = (C = (C = (C = C < T ? T : C) > D ? C : D) > fe ? C : fe) > V ? C : V, A = A + 4 | 0, (0 | j) != (0 | (L = L + 4 | 0)););
								if (M) for (; E = (C = d[I + (A << 2) >> 2]) > E ? E : C, T = C < T ? T : C, A = A + 1 | 0, (0 | M) != (0 | (i = i + 1 | 0)););
							}
							for (A = $ << 2, $ = ke << 3, C = (C = P(-E)) < T ? T : C, d[e + 224 >> 2] = C, E = C < ae ? ae : C, 1 == (0 | z) && (hr(f, i = E <= P(P(1) / P(1 << b[e + 60 >> 2])), 15), i ? ((0 | Ge) <= 0 ? z = $ : (K = 2, GA(f, N = (0 | (i = Z + 2 | 0)) > (0 | ke) ? ke : i), ke = N, $ = z = N << 3), i = b[f + 20 >> 2], b[f + 20 >> 2] = 32 + ((z - (i + m(b[f + 28 >> 2]) | 0) | 0) + i | 0), We = 0) : z = 1), F = A + ve | 0, Ar = (0 | U) <= 1 ? 1 : U, ee = e + 192 | 0, le = X + (Y << 2) | 0, A = 0;;) {
								M = (I = A << 2) + r | 0, i = le + (w(A, O) << 2) | 0, W = 0, C = d[(j = I + ee | 0) >> 2], D = d[c + 16 >> 2];
								r: {
									A: {
										if (!((Y = 0 != b[e + 16 >> 2] & E > P(65536)) | 1 != (0 | (Z = b[e + 28 >> 2])) | d[c + 20 >> 2] != P(0))) {
											if ((0 | ie) <= 0) break A;
											if (Z = 1 & ie, 1 != (0 | ie)) for (y = -2 & ie, I = 0, Y = 0; T = P(d[M + (w(I, U) << 2) >> 2] * P(32768)), d[i + (I << 2) >> 2] = T - C, C = P(d[M + (w(W = 1 | I, U) << 2) >> 2] * P(32768)), d[i + (W << 2) >> 2] = C - P(D * T), I = I + 2 | 0, C = P(D * C), (0 | y) != (0 | (Y = Y + 2 | 0)););
											else I = 0;
											if (!Z) break A;
											T = P(d[M + (w(I, U) << 2) >> 2] * P(32768)), d[i + (I << 2) >> 2] = T - C, d[j >> 2] = D * T;
											break r;
										}
										if (y = (0 | ie) / (0 | Z) | 0, 1 != (0 | Z) && wr(i, 0, ie << 2), !((0 | y) <= 0)) {
											if (L = 1 & y, De = y - 1 | 0) for (ne = -2 & y, I = 0; d[i + (w(I, Z) << 2) >> 2] = d[M + (w(I, U) << 2) >> 2] * P(32768), d[i + (w(H = 1 | I, Z) << 2) >> 2] = d[M + (w(H, U) << 2) >> 2] * P(32768), I = I + 2 | 0, (0 | ne) != (0 | (W = W + 2 | 0)););
											else I = 0;
											if (L && (d[i + (w(I, Z) << 2) >> 2] = d[M + (w(I, U) << 2) >> 2] * P(32768)), !(!Y | (0 | y) <= 0)) {
												if (Y = 1 & y, De) for (M = -2 & y, I = 0, y = 0; W = i + (w(I, Z) << 2) | 0, T = (T = d[W >> 2]) > P(65536) ? P(65536) : T, d[W >> 2] = T < P(-65536) ? P(-65536) : T, W = i + (w(Z, 1 | I) << 2) | 0, T = (T = d[W >> 2]) > P(65536) ? P(65536) : T, d[W >> 2] = T < P(-65536) ? P(-65536) : T, I = I + 2 | 0, (0 | M) != (0 | (y = y + 2 | 0)););
												else I = 0;
												Y && (Z = i + (w(I, Z) << 2) | 0, T = (T = d[Z >> 2]) > P(65536) ? P(65536) : T, d[Z >> 2] = T < P(-65536) ? P(-65536) : T);
											}
										}
										if (!((0 | ie) <= 0)) {
											if (y = 3 & ie, W = 0, ie >>> 0 < 4) I = 0;
											else for (M = -4 & ie, I = 0, Y = 0; T = d[(L = (Z = I << 2) + i | 0) >> 2], d[L >> 2] = T - C, C = d[(L = i + (4 | Z) | 0) >> 2], d[L >> 2] = C - P(D * T), T = d[(L = i + (8 | Z) | 0) >> 2], d[L >> 2] = T - P(D * C), C = d[(Z = i + (12 | Z) | 0) >> 2], d[Z >> 2] = C - P(D * T), I = I + 4 | 0, C = P(D * C), (0 | M) != (0 | (Y = Y + 4 | 0)););
											if (y) for (; T = d[(Z = i + (I << 2) | 0) >> 2], d[Z >> 2] = T - C, I = I + 1 | 0, C = P(D * T), (0 | y) != (0 | (W = W + 1 | 0)););
										}
									}
									d[j >> 2] = C;
								}
								if ((0 | Ar) == (0 | (A = A + 1 | 0))) break;
							}
							r: {
								A: {
									if (!((0 | K) > 3 && b[e + 64 >> 2])) {
										if (A = 0, u | (0 | w(s, 12)) >= (0 | K)) break r;
										if (We) break A;
										break r;
									}
									if (A = 0, !We | u) break r;
								}
								b[e + 20 >> 2] || (A = b[e + 24 >> 2] > 4);
							}
							for (Je = b[e + 100 >> 2], ze = e + 120 | 0, ae = P(0), S = Y = S - 16 | 0, Z = e, we = b[e >> 2], j = b[we + 4 >> 2], i = e = Y - (15 + (w(r = ie + 1024 | 0, U) << 2) & -16) | 0, S = e, b[Y + 12 >> 2] = e + (r << 2), b[Y + 8 >> 2] = e, me = (0 | U) <= 1 ? 1 : U, De = ie << 2, Ie = j + ie | 0, I = X + (j << 2) | 0, e = 0; Ke(Ke(b[(Y + 8 | 0) + (e << 2) >> 2], F + (e << 12) | 0, 4096) + 4096 | 0, I + (w(e, Ie) << 2) | 0, De), (0 | me) != (0 | (e = e + 1 | 0)););
							if (A) {
								if (S = e = i - (15 + (r << 1 & -4) & -16) | 0, Te(Y + 8 | 0, e, r, U, b[Z + 72 >> 2]), he(I = e + 2048 | 0, e, ie, 979, r = Y + 4 | 0), b[Y + 4 >> 2] = 1024 - b[Y + 4 >> 2], le = b[Z + 104 >> 2], _ = d[Z + 108 >> 2], y = 0, fe = P(0), E = P(0), i = (0 | (e = b[r >> 2] / 2 | 0)) >= 512 ? 511 : e, M = (0 | ie) / 2 | 0, ee = S - 2064 | 0, !((0 | ie) < 2)) {
									if (e = I - (i << 2) | 0, L = 1 & M, 2 != (-2 & ie)) for (ne = -2 & M, A = 0; C = d[(H = 4 | (W = A << 2)) + I >> 2], D = d[I + W >> 2], E = P(P(C * d[e + H >> 2]) + P(P(D * d[e + W >> 2]) + E)), fe = P(P(C * C) + P(P(D * D) + fe)), A = A + 2 | 0, (0 | ne) != (0 | (y = y + 2 | 0)););
									else A = 0;
									L && (C = d[(A <<= 2) + I >> 2], E = P(P(C * d[e + A >> 2]) + E), fe = P(P(C * C) + fe));
								}
								for (d[ee >> 2] = fe, A = 1, C = fe; D = d[I - (e = A << 2) >> 2], D = P(P(D * D) + C), C = d[I + (M - A << 2) >> 2], C = P(D - P(C * C)), d[e + ee >> 2] = C < P(0) ? P(0) : C, e = 512 != (0 | A), A = A + 1 | 0, e;);
								for (ge = (0 | le) / -2 | 0, re = -2 & M, Re = 1 & M, le = M - 1 | 0, Ve = P(_ * P(.5)), Ee = i << 1, D = d[ee + (i << 2) >> 2], T = P(E / P(Q(P(P(fe * D) + P(1))))), Xe = P(T * P(.8500000238418579)), ir = P(T * P(.699999988079071)), nr = P(T * P(.8999999761581421)), y = 2, e = i;;) {
									if ((0 | (A = (y + Ee >>> 0) / ((W = y << 1) >>> 0) | 0)) >= 7) {
										if (Ae = (W = 2 != (0 | y) ? (w(Ee, b[39392 + (y << 2) >> 2]) + y >>> 0) / (W >>> 0) | 0 : (0 | (W = A + i | 0)) > 512 ? i : W) << 2, de = A << 2, C = P(0), (0 | ie) >= 2) {
											if (L = I - Ae | 0, ne = I - de | 0, W = 0, V = P(0), q = 0, le) for (; be = d[(Me = 4 | (H = W << 2)) + I >> 2], Be = d[I + H >> 2], C = P(P(be * d[L + Me >> 2]) + P(P(Be * d[H + L >> 2]) + C)), V = P(P(be * d[ne + Me >> 2]) + P(P(Be * d[H + ne >> 2]) + V)), W = W + 2 | 0, (0 | re) != (0 | (q = q + 2 | 0)););
											Re && (be = d[(W <<= 2) + I >> 2], C = P(P(be * d[W + L >> 2]) + C), V = P(P(be * d[W + ne >> 2]) + V)), C = P(V + C);
										} else C = P(0);
										if (be = P(C * P(.5)), Be = P(P(d[ee + de >> 2] + d[ee + Ae >> 2]) * P(.5)), V = P(be / P(Q(P(P(fe * Be) + P(1))))), C = _, (W = ((W = (L = A + ge | 0) >> 31) ^ L) - W | 0) >>> 0 < 2 || (C = P(0), 2 == (0 | W) && (C = (0 | i) > (0 | w(w(y, y), 5)) ? Ve : P(0))), C = P(-C), (C = (0 | A) < 21 ? (C = P(Xe + C)) < P(.4000000059604645) ? P(.4000000059604645) : C : (0 | A) >= 14 ? (C = P(ir + C)) < P(.30000001192092896) ? P(.30000001192092896) : C : (C = P(nr + C)) < P(.5) ? P(.5) : C) < V && (T = V, E = be, D = Be, e = A), 16 != (0 | (y = y + 1 | 0))) continue;
									}
									break;
								}
								if (V = P(0), fe = P(1), (C = E < P(0) ? P(0) : E) >= D || (fe = P(C / P(D + P(1)))), C = P(0), E = P(0), !((0 | ie) < 2)) {
									if (i = I + (1 - e << 2) | 0, L = 3 & M, y = 0, le >>> 0 < 3) A = 0;
									else for (ne = -4 & M, A = 0, W = 0; D = P(d[(H = 12 | (ee = A << 2)) + I >> 2] * d[i + H >> 2]), _ = P(d[(H = 8 | ee) + I >> 2] * d[i + H >> 2]), C = P(D + P(_ + P(P(d[(H = 4 | ee) + I >> 2] * d[i + H >> 2]) + P(P(d[I + ee >> 2] * d[i + ee >> 2]) + C)))), A = A + 4 | 0, (0 | ne) != (0 | (W = W + 4 | 0)););
									if (L) for (; C = P(P(d[(W = A << 2) + I >> 2] * d[i + W >> 2]) + C), A = A + 1 | 0, (0 | L) != (0 | (y = y + 1 | 0)););
									if (!((0 | ie) < 2)) {
										if (i = I - (e << 2) | 0, L = 3 & M, y = 0, le >>> 0 < 3) A = 0;
										else for (ne = -4 & M, A = 0, W = 0; D = P(d[(H = 12 | (ee = A << 2)) + I >> 2] * d[i + H >> 2]), _ = P(d[(H = 8 | ee) + I >> 2] * d[i + H >> 2]), V = P(D + P(_ + P(P(d[(H = 4 | ee) + I >> 2] * d[i + H >> 2]) + P(P(d[I + ee >> 2] * d[i + ee >> 2]) + V)))), A = A + 4 | 0, (0 | ne) != (0 | (W = W + 4 | 0)););
										if (L) for (; V = P(P(d[(W = A << 2) + I >> 2] * d[i + W >> 2]) + V), A = A + 1 | 0, (0 | L) != (0 | (y = y + 1 | 0)););
										if (!((0 | ie) < 2)) {
											if (i = I + (~e << 2) | 0, ee = 3 & M, y = 0, le >>> 0 < 3) A = 0;
											else for (le = -4 & M, A = 0, W = 0; D = P(d[(L = 12 | (M = A << 2)) + I >> 2] * d[i + L >> 2]), _ = P(d[(L = 8 | M) + I >> 2] * d[i + L >> 2]), E = P(D + P(_ + P(P(d[(L = 4 | M) + I >> 2] * d[i + L >> 2]) + P(P(d[I + M >> 2] * d[i + M >> 2]) + E)))), A = A + 4 | 0, (0 | le) != (0 | (W = W + 4 | 0)););
											if (ee) for (; E = P(P(d[(M = A << 2) + I >> 2] * d[i + M >> 2]) + E), A = A + 1 | 0, (0 | ee) != (0 | (y = y + 1 | 0)););
										}
									}
								}
								e = (e << 1) + (P(E - C) > P(P(V - C) * P(.699999988079071)) ? 1 : P(C - E) > P(P(V - E) * P(.699999988079071)) ? -1 : 0) | 0, b[r >> 2] = (0 | e) <= 15 ? 15 : e, C = T < fe ? T : fe, b[Y + 4 >> 2] >= 1023 && (b[Y + 4 >> 2] = 1022), C = P(C * P(.699999988079071)), C = (0 | (e = b[Z + 56 >> 2])) > 2 ? P(C * P(.5)) : C, C = (0 | e) > 8 ? P(0) : (0 | e) > 4 ? P(C * P(.5)) : C;
							} else b[Y + 4 >> 2] = 15, C = P(0);
							for (L = 0, r = 0, e = (i = (A = b[Y + 4 >> 2]) - b[Z + 104 >> 2] | 0) >> 31, C = b[ze >> 2] ? P(C * d[ze + 40 >> 2]) : C, D = (0 | A) < (0 | w((e ^ i) - e | 0, 10)) ? P(.4000000059604645) : P(.20000000298023224), ee = K, D = (0 | K) < 25 ? P(D + P(.10000000149011612)) : D, D = (0 | K) < 35 ? P(D + P(.10000000149011612)) : D, _ = P(D + P(-.10000000149011612)), E = D, E = (D = d[Z + 108 >> 2]) > P(.4000000059604645) ? _ : E, C < ((E = D > P(.550000011920929) ? P(E + P(-.10000000149011612)) : E) > P(.20000000298023224) ? E : P(.20000000298023224)) || (C = P(B(P(P(P((P(p(P(C - D))) < P(.10000000149011612) ? D : C) * P(32)) / P(3)) + P(.5)))), L = (e = (0 | (e = (0 | (e = P(p(C)) < P(2147483648) ? ~~C : -2147483648)) >= 8 ? 8 : e)) <= 1 ? 1 : e) - 1 | 0, ae = P(P(0 | e) * P(.09375)), r = 1), Ee = w(U, h), ar = (0 | t) > (0 | Ue) ? Ue : t, or = -1 == (0 | t), K = 1 << R, M = (0 | o) < (0 | Le) ? o : Le, y = 4096 - De | 0, A = j << 2, W = Z + 244 | 0, C = P(-ae), le = (0 | ie) < 1025, ne = 0 - ie << 2, e = 0; I = b[we + 44 >> 2], i = b[Z + 104 >> 2], b[Z + 104 >> 2] = (0 | i) <= 15 ? 15 : i, H = W + (w(e, j) << 2) | 0, i = Ke(X + (w(e, Ie) << 2) | 0, H, A), t = I - j | 0, (0 | I) != (0 | j) && (q = I = b[Z + 104 >> 2], D = P(-d[Z + 108 >> 2]), I = b[Z + 112 >> 2], Oe(A + i | 0, b[(Y + 8 | 0) + (e << 2) >> 2] + 4096 | 0, q, q, t, D, D, I, I, 0, 0)), Oe((q = t << 2) + (A + i | 0) | 0, 4096 + (q + b[(I = (Y + 8 | 0) + (e << 2) | 0) >> 2] | 0) | 0, b[Z + 104 >> 2], b[Y + 4 >> 2], ie - t | 0, P(-d[Z + 108 >> 2]), C, b[Z + 112 >> 2], Je, b[we + 60 >> 2], j), Ke(H, (t = ie << 2) + i | 0, A), i = F + (e << 12) | 0, le ? Ke(4096 + (vr(i, i + t | 0, y) + ne | 0) | 0, b[I >> 2] + 4096 | 0, De) : Ke(i, t + b[I >> 2] | 0, 4096), (0 | me) != (0 | (e = e + 1 | 0)););
							d[v + 24 >> 2] = ae, b[v + 28 >> 2] = b[Y + 4 >> 2], b[v + 16 >> 2] = L, S = Y + 16 | 0, le = r, ((Ve = d[v + 24 >> 2]) > P(.4000000059604645) || (De = 0, d[Z + 108 >> 2] > P(.4000000059604645))) && (!b[ze >> 2] || (De = 0, +d[Z + 124 >> 2] > .3)) && (De = (xe = +b[v + 28 >> 2]) > 1.26 * (Ne = +b[Z + 104 >> 2]) | xe < .79 * Ne);
							r: if (le) hr(f, 1, 1), e = b[v + 28 >> 2] + 1 | 0, Hr(f, A = 27 - (r = m(e)) | 0, 6), qr(f, e + (-16 << A) | 0, 31 - r | 0), qr(f, b[v + 16 >> 2], 3), cr(f, Je, 40063, 2);
							else {
								if ((z + 16 | 0) > (0 | $) | u) break r;
								hr(f, 0, 1);
							}
							if (Me = 1, A = 0, !(b[Z + 64 >> 2] | b[Z + 24 >> 2] <= 0)) {
								t = !u | (0 | N) > 14 ? A : 2 != b[Z + 184 >> 2], i = 0, I = 0, L = e = S, S = y = e - (15 + ((r = O) << 2) & -16) | 0, b[v >> 2] = 0, A = (0 | r) / 2 | 0, e = 0;
								r: {
									A: {
										i: {
											if (!((0 | U) <= 0)) {
												for (fe = P(t ? .03125 : .0625), Y = -2 & r, ne = 1 & A, H = 1 & r, F = A - 5 | 0, q = w(A, 6) - 102 | 0, j = y + ((z = A - 1 | 0) << 2) | 0, V = P(0 | A), Ne = +(0 | A), we = (0 | r) < 36;;) {
													if ((0 | r) <= 0) b[y >> 2] = 0, b[y + 4 >> 2] = 0, b[y + 40 >> 2] = 0, b[y + 44 >> 2] = 0, b[y + 32 >> 2] = 0, b[y + 36 >> 2] = 0, b[y + 24 >> 2] = 0, b[y + 28 >> 2] = 0, b[y + 16 >> 2] = 0, b[y + 20 >> 2] = 0, b[y + 8 >> 2] = 0, b[y + 12 >> 2] = 0, ae = P(0), E = P(0);
													else {
														if (O = w(r, I), C = P(0), e = 0, ae = P(0), W = 0, 1 != (0 | r)) for (; D = C, C = d[X + (e + O << 2) >> 2], T = P(D + C), d[y + (e << 2) >> 2] = T, D = d[X + ((me = 1 | e) + O << 2) >> 2], E = P(P(P(ae + T) - P(C + C)) + D), d[y + (me << 2) >> 2] = E, C = P(P(P(C + P(T * P(-.5))) + E) - P(D + D)), ae = P(D + P(E * P(-.5))), e = e + 2 | 0, (0 | Y) != (0 | (W = W + 2 | 0)););
														if (H && (d[y + (e << 2) >> 2] = C + d[X + (e + O << 2) >> 2]), b[y >> 2] = 0, b[y + 4 >> 2] = 0, b[y + 40 >> 2] = 0, b[y + 44 >> 2] = 0, b[y + 32 >> 2] = 0, b[y + 36 >> 2] = 0, b[y + 24 >> 2] = 0, b[y + 28 >> 2] = 0, b[y + 16 >> 2] = 0, b[y + 20 >> 2] = 0, b[y + 8 >> 2] = 0, b[y + 12 >> 2] = 0, E = P(0), e = 0, C = P(0), ae = P(0), !((0 | r) <= 1)) {
															for (; D = d[(O = y + (e << 3) | 0) >> 2], _ = P(D * D), D = d[O + 4 >> 2], D = P(_ + P(D * D)), C = P(P(fe * P(D - C)) + C), d[y + (e << 2) >> 2] = C, ae = P(ae + D), (0 | A) != (0 | (e = e + 1 | 0)););
															if (!((0 | r) < 2) && (C = P(0), e = A, ne && (C = P(P(d[j >> 2] * P(.125)) + P(0)), d[j >> 2] = C, E = C < P(0) ? P(0) : C, e = z), 2 != (0 | Y))) for (; D = P(P(P(d[(O = (y + (e << 2) | 0) - 4 | 0) >> 2] - C) * P(.125)) + C), d[O >> 2] = D, C = P(P(P(d[(W = y + ((O = e - 2 | 0) << 2) | 0) >> 2] - D) * P(.125)) + D), d[W >> 2] = C, E = C < (D = D < E ? E : D) ? D : C, W = (0 | e) > 2, e = O, W;);
														}
													}
													if ((C = d[y >> 2]) != C) break i;
													if ((C = P(V / P(P(Q(.5 * +P(ae * E) * Ne)) + P(10000000036274937e-31)))) != C) break A;
													if (O = 0, !we) for (C = P(C * P(64)), e = 12; D = (D = (D = P(B(P(C * P(d[y + (e << 2) >> 2] + P(10000000036274937e-31)))))) >= P(127) ? P(127) : D) <= P(0) ? P(0) : D, W = P(p(D)) < P(2147483648) ? ~~D : -2147483648, O = k[W + 40272 | 0] + O | 0, (0 | F) > (0 | (e = e + 4 | 0)););
													if ((0 | (e = (O << 8) / (0 | q) | 0)) > (0 | i) && (b[v + 12 >> 2] = I, i = e), (0 | U) == (0 | (I = I + 1 | 0))) break;
												}
												e = (0 | i) > 200, !t | (0 | i) < 201 | (0 | i) > 599 || (b[v >> 2] = 1, e = 0);
											}
											Ne = +((C = (C = P(P(Q(+(0 | w(i, 27)))) + P(-42))) < P(0) ? P(0) : C) > P(163) ? P(1.1246999502182007) : P(C * P(.006899999920278788))) - .139, d[v + 8 >> 2] = Q(Ne < 0 ? 0 : Ne), S = L;
											break r;
										}
										Cr(11161, 3621, 369), l();
									}
									Cr(11118, 3621, 370), l();
								}
								A = e;
							}
							r: {
								A: {
									if (!(!R | ((b[f + 20 >> 2] + m(b[f + 28 >> 2]) | 0) - 29 | 0) > (0 | $))) {
										if (A) break A;
										Me = 0;
									}
									I = X - (15 + (w(U, ie) << 2) & -16) | 0, S = e = I, S = e = e - (r = 15 + (Ee << 2) & -16) | 0, S = r = i = e - r | 0, me = w(s, h), S = r = r - (15 + (me << 2) & -16) | 0, G = 1, Y = 0, O = 0;
									break r;
								}
								if (I = X - (15 + (w(U, ie) << 2) & -16) | 0, S = e = I, S = e = e - (r = 15 + (Ee << 2) & -16) | 0, S = r = i = e - r | 0, me = w(s, h), S = r = r - (15 + (me << 2) & -16) | 0, b[Z + 24 >> 2] < 8) x = 1;
								else if (Pe(c, 0, X, I, s, U, R, b[Z + 28 >> 2]), ur(c, I, e, M, s, R), fr(c, M, o, e, r, s), J = 1, x = 1, (0 | s) > 0) for (Y = -4 & o, y = 3 & o, z = 0, j = (0 | o) <= 0, W = o - 1 >>> 0 < 3, C = P(P(0 | R) * P(.5));;) {
									if (!j) {
										if (O = w(z, h), t = 0, A = 0, L = 0, !W) for (; d[(ne = (A + O << 2) + r | 0) >> 2] = C + d[ne >> 2], d[(ne = (O + (1 | A) << 2) + r | 0) >> 2] = C + d[ne >> 2], d[(ne = (O + (2 | A) << 2) + r | 0) >> 2] = C + d[ne >> 2], d[(ne = (O + (3 | A) << 2) + r | 0) >> 2] = C + d[ne >> 2], A = A + 4 | 0, (0 | Y) != (0 | (L = L + 4 | 0)););
										if (y) for (; d[(L = (A + O << 2) + r | 0) >> 2] = C + d[L >> 2], A = A + 1 | 0, (0 | y) != (0 | (t = t + 1 | 0)););
									}
									if ((0 | s) == (0 | (z = z + 1 | 0))) break;
								}
								Me = 0, Y = K, O = 1;
							}
							Pe(c, Y, X, I, s, U, R, b[Z + 28 >> 2]);
							r: {
								A: {
									if ((C = d[I >> 2]) == C) {
										if (1 == (0 | s)) break A;
										if (ne = 0, (C = d[(ie << 2) + I >> 2]) == C) break r;
									}
									Cr(11310, 3621, 1732), l();
								}
								ne = 0, 2 == (0 | U) && (b[v + 12 >> 2] = 0, ne = 1);
							}
							if (ur(c, I, e, M, s, R), !(!b[Z + 64 >> 2] | (0 | o) < 3)) {
								if (C = P(d[e >> 2] * P(9999999747378752e-20)), A = 2, 3 != (0 | o)) for (t = (-2 & o) - 4 | 0, y = 0; D = C > (D = d[(j = (z = A << 2) + e | 0) >> 2]) ? D : C, d[j >> 2] = D > P(10000000036274937e-31) ? D : P(10000000036274937e-31), D = C > (D = d[(z = (4 | z) + e | 0) >> 2]) ? D : C, d[z >> 2] = D > P(10000000036274937e-31) ? D : P(10000000036274937e-31), A = A + 2 | 0, z = (0 | t) != (0 | y), y = y + 2 | 0, z;);
								1 & o && (C = C > (D = d[(A = (A << 2) + e | 0) >> 2]) ? D : C, d[A >> 2] = C > P(10000000036274937e-31) ? C : P(10000000036274937e-31));
							}
							fr(c, M, o, e, i, s), q = A = r - (15 + (me << 2) & -16) | 0, S = A, j = wr(A, 0, Ye = o << 2), ae = P(0);
							r: {
								if (!u && (F = b[Z + 236 >> 2], ae = P(0), F)) {
									if (ae = P(0), T = P(0), A = b[Z + 64 >> 2]) break r;
									A: {
										i: {
											if (!((0 | s) <= 0)) {
												for (H = (0 | (A = b[Z + 92 >> 2])) <= 2 ? 2 : A, y = g[oe >> 1], z = 0, L = 0, E = P(0), C = P(0);;) {
													for (we = w(z, h), t = y, A = 0; D = (D = (D = (D = d[F + (A + we << 2) >> 2]) < P(.25) ? D : P(.25)) > P(-2) ? D : P(-2)) > P(0) ? P(D * P(.5)) : D, E = P(P(D * P(1 + ((A << 1) - H | 0) | 0)) + E), W = a[oe + ((A = A + 1 | 0) << 1) >> 1], C = P(P(D * P(0 | (t = W - (t << 16 >> 16) | 0))) + C), L = t + L | 0, t = W, (0 | A) != (0 | H););
													if ((0 | s) == (0 | (z = z + 1 | 0))) break;
												}
												if (A = 0, !((0 | L) <= 0)) {
													for (D = (D = P(P(P(E * P(6)) / P(0 | w(H + 1 | 0, w(H - 1 | 0, w(s, H))))) * P(.5))) < P(.03099999949336052) ? D : P(.03099999949336052), C = P(C / P(0 | L)), t = a[oe + (H << 1) >> 1] / 2 << 16 >> 16; z = A, (0 | t) > a[oe + ((A = A + 1 | 0) << 1) >> 1];);
													for (E = D > P(-.03099999949336052) ? D : P(-.03099999949336052), C = P(C + P(.20000000298023224)), A = 0, t = 0; T = d[(y = A << 2) + F >> 2], 2 == (0 | s) && (T = (D = d[F + (A + h << 2) >> 2]) < T ? T : D), (D = P((T < P(0) ? T : P(0)) - P(P(E * P(A - z | 0)) + C))) > P(.25) && (d[y + j >> 2] = D + P(-.25), t = t + 1 | 0), (0 | H) != (0 | (A = A + 1 | 0)););
													if ((0 | t) < 3) break A;
													if (D = P(C + P(.25)), C = P(0), D > P(0)) break i;
													if (t = 0, A = 0, H - 1 >>> 0 >= 3) for (y = 2147483644 & H, L = 0; C = P(d[(W = (z = A << 2) + j | 0) >> 2] + P(-.25)), d[W >> 2] = C < P(0) ? P(0) : C, C = P(d[(W = j + (4 | z) | 0) >> 2] + P(-.25)), d[W >> 2] = C < P(0) ? P(0) : C, C = P(d[(W = j + (8 | z) | 0) >> 2] + P(-.25)), d[W >> 2] = C < P(0) ? P(0) : C, C = P(d[(z = j + (12 | z) | 0) >> 2] + P(-.25)), d[z >> 2] = C < P(0) ? P(0) : C, A = A + 4 | 0, (0 | y) != (0 | (L = L + 4 | 0)););
													if (z = 3 & H) for (; C = P(d[(y = j + (A << 2) | 0) >> 2] + P(-.25)), d[y >> 2] = C < P(0) ? P(0) : C, A = A + 1 | 0, (0 | z) != (0 | (t = t + 1 | 0)););
													C = D;
													break A;
												}
											}
											Cr(8853, 3621, 1773), l();
										}
										wr(j, 0, H << 2), E = P(0);
									}
									sr = P(C + P(.20000000298023224)), ae = P(E * P(64));
								}
								if (A = b[Z + 64 >> 2]) T = P(0);
								else {
									if (E = P(0), (0 | o) > (0 | u)) for (C = P(G ? 0 : P(0 | R) * P(.5)), T = P(-10), A = u; T = (D = P(T + P(-1))) > (T = P(d[(A << 2) + i >> 2] - C)) ? D : T, 2 == (0 | s) && (T = (D = P(d[(A + h << 2) + i >> 2] - C)) < T ? T : D), E = P(E + T), (0 | o) != (0 | (A = A + 1 | 0)););
									C = d[Z + 240 >> 2], T = (D = (D = P(P(E / P(o - u | 0)) - C)) < P(-1.5) ? P(-1.5) : D) > P(3) ? P(3) : D, d[Z + 240 >> 2] = P(T * P(.019999999552965164)) + C, A = 0;
								}
							}
							if (J || Ke(r, i, me << 2), Re = (Ie = (t = Ee << 2) + (we = (H = ve + (w(U, Fe) << 2) | 0) + t | 0) | 0) + t | 0, R) {
								if (!((0 | $) < (0 | (y = (b[f + 20 >> 2] + m(b[f + 28 >> 2]) | 0) - 29 | 0)) | x || (O = 0, u | A | b[Z + 24 >> 2] < 5))) {
									t = S - 112 | 0, C = d[H >> 2];
									r: {
										A: if (1 != (0 | s)) {
											if (C = C > (D = d[H + (h << 2) >> 2]) ? C : D, d[t >> 2] = C, (0 | o) < 2) break r;
											if (A = 1, L = 1 & (z = o - 1 | 0), 2 != (0 | o)) for (z &= -2, W = 0; C = (C = P(C + P(-1))) > (D = (D = d[(G = A << 2) + H >> 2]) > (E = d[H + (A + h << 2) >> 2]) ? D : E) ? C : D, d[t + G >> 2] = C, D = d[(F = (G = A + 1 | 0) << 2) + H >> 2], C = (C = P(C + P(-1))) > (D = D > (E = d[H + (G + h << 2) >> 2]) ? D : E) ? C : D, d[t + F >> 2] = C, A = A + 2 | 0, (0 | z) != (0 | (W = W + 2 | 0)););
											L && (D = (D = d[(z = A << 2) + H >> 2]) > (E = d[H + (A + h << 2) >> 2]) ? D : E, C = P(C + P(-1)), d[t + z >> 2] = C > D ? C : D);
										} else {
											if (d[t >> 2] = C, (0 | o) < 2) break r;
											if (A = 1, L = 1 & (z = o - 1 | 0), 2 != (0 | o)) for (G = -2 & z, W = 0; C = (C = P(C + P(-1))) > (D = d[(z = A << 2) + H >> 2]) ? C : D, d[t + z >> 2] = C, C = (C = P(C + P(-1))) > (D = d[(z = z + 4 | 0) + H >> 2]) ? C : D, d[t + z >> 2] = C, A = A + 2 | 0, (0 | G) != (0 | (W = W + 2 | 0)););
											if (!L) break A;
											D = d[(A <<= 2) + H >> 2], C = P(C + P(-1)), d[A + t >> 2] = C > D ? C : D;
										}
										if (!((0 | o) < 2) && (z = A = o - 2 | 0, 1 & o || (C = d[(z = t + (A << 2) | 0) >> 2], D = P(d[(t + (o << 2) | 0) - 4 >> 2] + P(-1)), d[z >> 2] = C > D ? C : D, z = o - 3 | 0), A)) for (; D = (C = d[(A = t + (z << 2) | 0) >> 2]) > (D = P(d[A + 4 >> 2] + P(-1))) ? C : D, d[A >> 2] = D, C = d[(W = t + ((A = z - 1 | 0) << 2) | 0) >> 2], D = P(D + P(-1)), d[W >> 2] = C > D ? C : D, z = z - 2 | 0, A;);
									}
									for (G = (0 | s) <= 1 ? 1 : s, F = -2 & (A = o - 3 | 0), x = 1 & A, A = 0, ve = (0 | o) < 4, C = P(0);;) {
										if (!ve) {
											if (L = w(A, h), W = 0, z = 2, 4 != (0 | o)) for (; D = C, E = (C = d[(z + L << 2) + i >> 2]) < P(0) ? P(0) : C, C = d[t + (z << 2) >> 2], C = P(E - (C < P(0) ? P(0) : C)), D = P(D + (C < P(0) ? P(0) : C)), E = (C = d[((J = 1 | z) + L << 2) + i >> 2]) < P(0) ? P(0) : C, C = d[t + (J << 2) >> 2], C = P(E - (C < P(0) ? P(0) : C)), C = P(D + (C < P(0) ? P(0) : C)), z = z + 2 | 0, (0 | F) != (0 | (W = W + 2 | 0)););
											x && (D = C, E = (C = d[(z + L << 2) + i >> 2]) < P(0) ? P(0) : C, C = d[t + (z << 2) >> 2], C = P(E - (C < P(0) ? P(0) : C)), C = P(D + (C < P(0) ? P(0) : C)));
										}
										if ((0 | G) == (0 | (A = A + 1 | 0))) break;
									}
									if (P(C / P(0 | w(o - 3 | 0, s))) > P(1)) {
										if (Pe(c, K, X, I, s, U, R, b[Z + 28 >> 2]), ur(c, I, e, M, s, R), fr(c, M, o, e, i, s), O = 1, (0 | s) > 0) for (W = -4 & o, Y = 3 & o, z = 0, U = (0 | o) <= 0, X = o - 1 >>> 0 < 3, C = P(P(0 | R) * P(.5));;) {
											if (!U) {
												if (y = w(z, h), t = 0, A = 0, L = 0, !X) for (; d[(G = (A + y << 2) + r | 0) >> 2] = C + d[G >> 2], d[(G = (y + (1 | A) << 2) + r | 0) >> 2] = C + d[G >> 2], d[(G = (y + (2 | A) << 2) + r | 0) >> 2] = C + d[G >> 2], d[(G = (y + (3 | A) << 2) + r | 0) >> 2] = C + d[G >> 2], A = A + 4 | 0, (0 | W) != (0 | (L = L + 4 | 0)););
												if (Y) for (; d[(L = (A + y << 2) + r | 0) >> 2] = C + d[L >> 2], A = A + 1 | 0, (0 | Y) != (0 | (t = t + 1 | 0)););
											}
											if ((0 | s) == (0 | (z = z + 1 | 0))) break;
										}
										b[v + 8 >> 2] = 1045220557, y = (b[f + 20 >> 2] + m(b[f + 28 >> 2]) | 0) - 29 | 0, Y = K;
									}
								}
								(0 | y) > (0 | $) || hr(f, O, 3);
							}
							for (ve = q - (15 + (w(s, ie) << 2) & -16) | 0, S = ve, L = e, z = 0, X = (0 | s) <= 1 ? 1 : s, G = w(K, b[c + 44 >> 2]), y = b[c + 32 >> 2];;) {
								if ((0 | M) > 0) for (U = w(z, G), F = w(b[c + 8 >> 2], z), W = g[y >> 1], e = 0;;) {
									if (A = e, t = w(x = W << 16 >> 16, K), W = a[y + ((e = e + 1 | 0) << 1) >> 1], !((0 | t) >= (0 | (q = w(K, W))))) {
										if (C = P(P(1) / P(d[L + (A + F << 2) >> 2] + P(10000000272452012e-43))), A = 0, J = 0 - (x = w(K, x - W | 0)) & 3) for (; d[(Ae = t + U << 2) + ve >> 2] = C * d[I + Ae >> 2], t = t + 1 | 0, (0 | J) != (0 | (A = A + 1 | 0)););
										if (!(x >>> 0 > 4294967292)) for (; d[(A = t + U << 2) + ve >> 2] = C * d[A + I >> 2], d[(x = A + 4 | 0) + ve >> 2] = C * d[I + x >> 2], d[(x = A + 8 | 0) + ve >> 2] = C * d[I + x >> 2], d[(A = A + 12 | 0) + ve >> 2] = C * d[A + I >> 2], (0 | q) != (0 | (t = t + 4 | 0)););
									}
									if ((0 | e) == (0 | M)) break;
								}
								if ((0 | X) == (0 | (z = z + 1 | 0))) break;
							}
							if (t = 0, u | (0 | w(s, 15)) > (0 | N) | b[Z + 24 >> 2] < 2 || (t = !b[Z + 64 >> 2]), S = A = W = ve - (de = 15 + (e = h << 2) & -16) | 0, S = z = A - de | 0, S = Fe = z - de | 0, I = r, r = u, U = b[Z + 60 >> 2], X = b[c + 56 >> 2], ue = b[Z + 44 >> 2], qe = b[Z + 52 >> 2], q = b[Z + 64 >> 2], ye = S, A = 15 + (w(s, h) << 2) & -16, S = x = ye - A | 0, S = y = J = x - A | 0, A = 0, pe = wr(W, 0, e), !(F = (0 | o) <= 0)) for (C = P(9 - U | 0), e = 0; G = e + 5 | 0, d[(U = e << 2) + J >> 2] = P(P(0 | w(G, G)) * P(.006200000178068876)) + P(P(P(P(P(a[X + (e << 1) >> 1]) * P(.0625)) + P(.5)) + C) - d[U + 33520 >> 2]), (0 | o) != (0 | (e = e + 1 | 0)););
							U = oe, oe = N, N = z, ge = (0 | s) <= 1 ? 1 : s, Ae = -2 & o, re = 1 & o, X = o - 1 | 0, fe = P(-31.899999618530273);
							r: {
								A: {
									i: {
										t: {
											for (;;) {
												if (!F) {
													if (z = w(A, h), e = 0, G = 0, X) for (; fe = (C = (C = P(d[(e + z << 2) + i >> 2] - d[J + (e << 2) >> 2])) < fe ? fe : C) > (D = P(d[((se = 1 | e) + z << 2) + i >> 2] - d[J + (se << 2) >> 2])) ? C : D, e = e + 2 | 0, (0 | Ae) != (0 | (G = G + 2 | 0)););
													if (re && (fe = (C = P(d[(e + z << 2) + i >> 2] - d[J + (e << 2) >> 2])) < fe ? fe : C), (0 | ge) != (0 | (A = A + 1 | 0))) continue;
													if (S = e = y - (A = 15 + (h << 2) & -16) | 0, S = A = e - A | 0, (0 | o) <= 0) break t;
													if (G = 1 & o, X) break i;
													F = 0;
													break A;
												}
												if ((0 | ge) == (0 | (A = A + 1 | 0))) break;
											}
											S = e = y - (A = 15 + (h << 2) & -16) | 0, S = A = e - A | 0;
										}
										Ke(A, e, o << 2), y = o - 2 | 0, Ae = 2 == (0 | s), X = 0;
										break r;
									}
									for (Ae = -2 & o, F = 0, z = 0; d[(y = F << 2) + e >> 2] = d[i + y >> 2] - d[y + J >> 2], d[(y |= 4) + e >> 2] = d[i + y >> 2] - d[y + J >> 2], F = F + 2 | 0, (0 | Ae) != (0 | (z = z + 2 | 0)););
								}
								if (G && (d[(z = F << 2) + e >> 2] = d[i + z >> 2] - d[z + J >> 2]), !(2 != (0 | s) | (0 | o) <= 0)) {
									if (z = 1 & o, X) for (y = -2 & o, G = 0, F = 0; C = d[(re = (Ae = G << 2) + e | 0) >> 2], D = P(d[(G + h << 2) + i >> 2] - d[J + Ae >> 2]), d[re >> 2] = C > D ? C : D, C = d[(se = (re = (Ae = 1 | G) << 2) + e | 0) >> 2], D = P(d[(h + Ae << 2) + i >> 2] - d[J + re >> 2]), d[se >> 2] = C > D ? C : D, G = G + 2 | 0, (0 | y) != (0 | (F = F + 2 | 0)););
									else G = 0;
									z && (C = d[(y = (z = G << 2) + e | 0) >> 2], D = P(d[(G + h << 2) + i >> 2] - d[z + J >> 2]), d[y >> 2] = C > D ? C : D);
								}
								if (re = Ke(A, e, o << 2), A = 1, z = (0 | o) > 1) {
									if (C = d[e >> 2], o - 2 >>> 0 >= 3) for (G = -4 & X, F = 0; D = d[(y = (A << 2) + e | 0) >> 2], C = (C = P(C + P(-2))) < D ? D : C, d[y >> 2] = C, D = d[y + 4 >> 2], C = (C = P(C + P(-2))) < D ? D : C, d[y + 4 >> 2] = C, D = d[y + 8 >> 2], C = (C = P(C + P(-2))) < D ? D : C, d[y + 8 >> 2] = C, D = d[y + 12 >> 2], C = (C = P(C + P(-2))) < D ? D : C, d[y + 12 >> 2] = C, A = A + 4 | 0, (0 | G) != (0 | (F = F + 4 | 0)););
									if (y = 3 & X) for (G = 0; D = d[(F = (A << 2) + e | 0) >> 2], C = (C = P(C + P(-2))) < D ? D : C, d[F >> 2] = C, A = A + 1 | 0, (0 | y) != (0 | (G = G + 1 | 0)););
									if (y = o - 2 | 0, A = 0, !((0 | o) < 2)) {
										if (A = y, 1 & X && (C = d[(A = (y << 2) + e | 0) >> 2], D = P(d[((o << 2) + e | 0) - 4 >> 2] + P(-3)), d[A >> 2] = C > D ? C : D, A = o - 3 | 0), y) for (; D = (C = d[(X = (A << 2) + e | 0) >> 2]) > (D = P(d[X + 4 >> 2] + P(-3))) ? C : D, d[X >> 2] = D, C = d[(X = X - 4 | 0) >> 2], D = P(D + P(-3)), d[X >> 2] = C > D ? C : D, X = (0 | A) > 1, A = A - 2 | 0, X;);
										A = z;
									}
								} else y = o - 2 | 0, A = 0;
								if (X = A, Ae = 2 == (0 | s), !((0 | o) <= 0)) for (C = (C = P(fe + P(-12))) < P(0) ? P(0) : C, A = 0; D = d[(G = A << 2) + e >> 2], D = P(B(P(P(d[G + re >> 2] - (C > D ? C : D)) + P(.5)))), se = G + Fe | 0, G = 0 - (z = P(p(D)) < P(2147483648) ? ~~D : -2147483648) | 0, b[se >> 2] = (0 | z) > 0 ? 32 : 32 >>> ((0 | G) >= 5 ? 5 : G) | 0, (0 | o) != (0 | (A = A + 1 | 0)););
							}
							r: if (q | (0 | oe) < 51 | (0 | R) <= 0) {
								if (A = 0, !((0 | r) >= (0 | o))) {
									if (z = (-1 ^ r) + o | 0, I = o - r & 7) for (e = 0; b[N + (r << 2) >> 2] = 13, r = r + 1 | 0, (0 | I) != (0 | (e = e + 1 | 0)););
									if (!(z >>> 0 < 7)) for (; b[(e = N + (r << 2) | 0) >> 2] = 13, b[e + 4 >> 2] = 13, b[e + 24 >> 2] = 13, b[e + 28 >> 2] = 13, b[e + 16 >> 2] = 13, b[e + 20 >> 2] = 13, b[e + 8 >> 2] = 13, b[e + 12 >> 2] = 13, (0 | o) != (0 | (r = r + 8 | 0)););
								}
							} else {
								for (Se = -2 & o, $e = 1 & o, se = o - 1 | 0, er = o - 3 | 0, z = 0, lr = (0 | o) > 4, F = 0;;) {
									if (q = (e = (G = w(F, h)) << 2) + x | 0, D = d[(Qe = e + I | 0) >> 2], d[q >> 2] = D, C = D, A = 1, X) for (; V = d[(e = I + (A + G << 2) | 0) - 4 >> 2], C = (C = P(C + P(1.5))) < (E = d[e >> 2]) ? C : E, d[q + (A << 2) >> 2] = C, z = E > P(V + P(.5)) ? A : z, (0 | o) != (0 | (A = A + 1 | 0)););
									if (!((0 | z) <= 0) && (C = d[q + (z << 2) >> 2], 1 & z ? (E = d[(e = q + ((A = z - 1 | 0) << 2) | 0) >> 2], C = (C = (C = P(C + P(2))) < (V = d[I + (A + G << 2) >> 2]) ? C : V) > E ? E : C, d[e >> 2] = C) : A = z, 1 != (0 | z))) for (; E = d[(re = q + ((e = A - 1 | 0) << 2) | 0) >> 2], E = (C = (C = P(C + P(2))) < (V = d[I + (e + G << 2) >> 2]) ? C : V) > E ? E : C, d[re >> 2] = E, C = (C = d[(re = q + ((A = A - 2 | 0) << 2) | 0) >> 2]) < (E = (E = P(E + P(2))) < (V = d[I + (A + G << 2) >> 2]) ? E : V) ? C : E, d[re >> 2] = C, e >>> 0 > 1;);
									if (A = 2, lr) for (;;) {
										Be = (e = (C = d[(e = (re = I + (A + G << 2) | 0) - 8 | 0) >> 2]) > (E = d[e + 4 >> 2])) ? C : E, Xe = (Ze = (V = d[re + 4 >> 2]) > (_ = d[re + 8 >> 2])) ? V : _, be = (Ze = (C = e ? E : C) > (E = Ze ? _ : V)) ? Be : Xe, E = Ze ? C : E, C = d[(e = q + (A << 2) | 0) >> 2];
										A: if (re = (V = d[re >> 2]) > (_ = Ze ? Xe : Be)) {
											if (Be = E > V ? V : E, E > _) break A;
											Be = _ > be ? be : _;
										} else Be = E > _ ? _ : E, E > V || (Be = V < be ? V : be);
										if (!(C > P(Be + P(-1)))) {
											A: if (re) {
												if (C = E > V ? V : E, E > _) break A;
												C = _ > be ? be : _;
											} else C = E > _ ? _ : E, E > V || (C = V < be ? V : be);
											C = P(C + P(-1));
										}
										if (d[e >> 2] = C, (0 | y) == (0 | (A = A + 1 | 0))) break;
									}
									if (e = (C = d[Qe + 4 >> 2]) < D, V = d[q >> 2], _ = e ? D : C, E = d[Qe + 8 >> 2], C = e ? C : D, C = P((E > _ ? _ : C < E ? E : C) + P(-1)), d[q >> 2] = C < V ? V : C, D = d[q + 4 >> 2], d[q + 4 >> 2] = C < D ? D : C, D = d[(re = q + (y << 2) | 0) >> 2], _ = (A = (C = d[(e = I + (G + er << 2) | 0) >> 2]) > (E = d[e + 4 >> 2])) ? C : E, V = d[e + 8 >> 2], C = A ? E : C, C = P((V > _ ? _ : C < V ? V : C) + P(-1)), d[re >> 2] = C < D ? D : C, D = d[(e = q + (se << 2) | 0) >> 2], d[e >> 2] = C < D ? D : C, !((0 | o) <= 0)) {
										if (A = 0, G = 0, se) for (; C = d[(re = (e = A << 2) + q | 0) >> 2], D = d[e + J >> 2], d[re >> 2] = C > D ? C : D, C = d[(re = (e |= 4) + q | 0) >> 2], D = d[e + J >> 2], d[re >> 2] = C > D ? C : D, A = A + 2 | 0, (0 | Se) != (0 | (G = G + 2 | 0)););
										$e && (C = d[(A = (e = A << 2) + q | 0) >> 2], D = d[e + J >> 2], d[A >> 2] = C > D ? C : D);
									}
									if ((0 | ge) == (0 | (F = F + 1 | 0))) break;
								}
								A: if (Ae) {
									if (!((0 | r) >= (0 | o))) for (e = r; C = (C = d[(z = (I = e + h << 2) + x | 0) >> 2]) > (D = P(d[(A = (y = e << 2) + x | 0) >> 2] + P(-4))) ? C : D, d[z >> 2] = C, D = d[A >> 2], C = (C = P(C + P(-4))) < D ? D : C, d[A >> 2] = C, D = (C = P(d[i + y >> 2] - C)) < P(0) ? P(0) : C, C = P(d[i + I >> 2] - d[z >> 2]), d[A >> 2] = P(D + (C < P(0) ? P(0) : C)) * P(.5), (0 | o) != (0 | (e = e + 1 | 0)););
								} else {
									if ((0 | r) >= (0 | o)) break A;
									if (o - (e = r) & 1 && (A = (e = r << 2) + x | 0, C = P(d[e + i >> 2] - d[A >> 2]), d[A >> 2] = C < P(0) ? P(0) : C, e = r + 1 | 0), (0 - o | 0) == (-1 ^ r)) break A;
									for (; z = (A = e << 2) + x | 0, C = P(d[A + i >> 2] - d[z >> 2]), d[z >> 2] = C < P(0) ? P(0) : C, z = (A = A + 4 | 0) + x | 0, C = P(d[A + i >> 2] - d[z >> 2]), d[z >> 2] = C < P(0) ? P(0) : C, (0 | o) != (0 | (e = e + 2 | 0)););
								}
								if (!(z = (0 | r) >= (0 | o))) {
									if (o - (e = r) & 1 && (C = d[(A = (e = r << 2) + x | 0) >> 2], D = d[e + j >> 2], d[A >> 2] = C > D ? C : D, e = r + 1 | 0), (0 - o | 0) != (-1 ^ r)) for (; C = d[(I = (A = e << 2) + x | 0) >> 2], D = d[A + j >> 2], d[I >> 2] = C > D ? C : D, C = d[(I = (A = A + 4 | 0) + x | 0) >> 2], D = d[A + j >> 2], d[I >> 2] = C > D ? C : D, (0 | o) != (0 | (e = e + 2 | 0)););
									if (!((0 | r) >= (0 | o))) for (e = r; C = d[(I = e << 2) + x >> 2], C = P(B(P(P(P(_e(.6931471805599453 * +(C < P(4) ? C : P(4)))) * P(13)) + P(.5)))), A = P(p(C)) < P(2147483648) ? ~~C : -2147483648, b[I + N >> 2] = A, (0 | o) != (0 | (e = e + 1 | 0)););
								}
								if (!(O | z | (y = !qe) & !!(0 | ue))) {
									if (I = o - (e = r) & 3) for (A = 0; d[(j = x + (e << 2) | 0) >> 2] = d[j >> 2] * P(.5), e = e + 1 | 0, (0 | I) != (0 | (A = A + 1 | 0)););
									if (!((-1 ^ r) + o >>> 0 < 3)) for (; d[(A = x + (e << 2) | 0) >> 2] = d[A >> 2] * P(.5), d[A + 4 >> 2] = d[A + 4 >> 2] * P(.5), d[A + 8 >> 2] = d[A + 8 >> 2] * P(.5), d[A + 12 >> 2] = d[A + 12 >> 2] * P(.5), (0 | o) != (0 | (e = e + 4 | 0)););
								}
								if (!z && (o - (e = r) & 1 && (C = P(2), (0 | r) >= 8 && (C = P(.5), r >>> 0 < 12) || (d[(e = x + (r << 2) | 0) >> 2] = d[e >> 2] * C), e = r + 1 | 0), (0 - o | 0) != (-1 ^ r))) for (; C = P(2), (0 | e) >= 8 && (C = P(.5), e >>> 0 < 12) || (d[(A = x + (e << 2) | 0) >> 2] = d[A >> 2] * C), A = e + 1 | 0, C = P(2), (0 | e) >= 7 && (C = P(.5), A >>> 0 < 12) || (d[(A = x + (A << 2) | 0) >> 2] = d[A >> 2] * C), (0 | o) != (0 | (e = e + 2 | 0)););
								if (b[ze >> 2] && !((0 | (I = (0 | o) >= 19 ? 19 : o)) <= (0 | r)) && (A = r + 1 | 0, I - (e = r) & 1 && (d[(e = x + (r << 2) | 0) >> 2] = P(P(k[44 + (r + ze | 0) | 0]) * P(.015625)) + d[e >> 2], e = A), (0 | A) != (0 | I))) for (A = ze + 44 | 0; d[(j = x + (e << 2) | 0) >> 2] = P(P(k[e + A | 0]) * P(.015625)) + d[j >> 2], d[(X = x + ((j = e + 1 | 0) << 2) | 0) >> 2] = P(P(k[A + j | 0]) * P(.015625)) + d[X >> 2], (0 | I) != (0 | (e = e + 2 | 0)););
								if (A = 0, z) break r;
								for (z = 0, I = (y | !!(0 | O)) & !!(0 | ue), X = (oe << 1) / 3 | 0, e = g[U + (r << 1) >> 1];;) {
									if (C = (C = d[(A = (G = r << 2) + x | 0) >> 2]) < P(4) ? C : P(4), d[A >> 2] = C, j = a[U + ((y = r + 1 | 0) << 1) >> 1], (0 | (e = w(j - (e << 16 >> 16) | 0, s) << R)) <= 5 ? (A = e, e = P(p(C)) < P(2147483648) ? ~~C : -2147483648, A = w(A, e) << 3) : e >>> 0 >= 49 ? (A = e, C = P(C * P(8)), e = P(p(C)) < P(2147483648) ? ~~C : -2147483648, A = w(A, e) << 3 >> 3) : (C = P(P(C * P(0 | e)) / P(6)), e = P(p(C)) < P(2147483648) ? ~~C : -2147483648, A = w(e, 48)), !((0 | X) >= (A = A + z | 0) >> 6 | I)) {
										A = X << 6, b[pe + (r << 2) >> 2] = A - z;
										break r;
									}
									if (b[G + pe >> 2] = e, e = j, z = A, (0 | o) == (0 | (r = y))) break;
								}
							}
							b[v + 4 >> 2] = A, S = ye, S = j = Fe - de | 0;
							r: if (t) {
								if (X = (0 | (e = 20480 / (0 | oe) | 0)) < 78 ? 80 : e + 2 | 0, C = d[v + 8 >> 2], r = b[v + 12 >> 2], t = 0, q = 1, S = x = (re = S) - (e = 15 + (M << 2) & -16) | 0, A = b[c + 32 >> 2], ge = M - 1 | 0, A = 15 + (a[A + (M << 1) >> 1] - a[A + (ge << 1) >> 1] << R << 2) & -16, S = z = se = x - A | 0, S = A = Qe = z - A | 0, S = A = Ae = A - e | 0, S = de = A - e | 0, (0 | M) > 0) {
									for (V = (C = P(P(.5) - C)) < P(-.25) ? P(-.009999999776482582) : P(C * P(.03999999910593033)), _ = P(V * P(0 | (O ? R : 0))), Ze = 1 << R, Ye = w(r, ie), qe = 0 - (R << 1) | 0, be = P(V * P(R + 1 | 0));;) {
										if (e = b[c + 32 >> 2], y = Ke(se, J = ve + (Ye + ((A = a[e + ((r = t) << 1) >> 1]) << R) << 2) | 0, ye = (z = (ue = a[e + ((t = r + 1 | 0) << 1) >> 1] - A | 0) << R) << 2), pe = (0 | z) <= 0) E = P(0);
										else {
											if (I = 0, E = P(0), e = 0, z >>> 0 >= 4) for (F = -4 & z, A = 0; E = P(P(P(P(E + P(p(d[(G = e << 2) + y >> 2]))) + P(p(d[y + (4 | G) >> 2]))) + P(p(d[y + (8 | G) >> 2]))) + P(p(d[y + (12 | G) >> 2]))), e = e + 4 | 0, (0 | F) != (0 | (A = A + 4 | 0)););
											if (A = 3 & z) for (; E = P(E + P(p(d[y + (e << 2) >> 2]))), e = e + 1 | 0, (0 | A) != (0 | (I = I + 1 | 0)););
										}
										if (C = P(P(_ * E) + E), F = 0, !(!O | 1 == (0 | ue))) {
											if ($r(I = Ke(Qe, J, ye), z >> R, Ze), pe) E = P(0);
											else {
												if (A = 0, E = P(0), e = 0, z >>> 0 >= 4) for (ye = -4 & z, J = 0; E = P(P(P(P(E + P(p(d[(G = e << 2) + I >> 2]))) + P(p(d[I + (4 | G) >> 2]))) + P(p(d[I + (8 | G) >> 2]))) + P(p(d[I + (12 | G) >> 2]))), e = e + 4 | 0, (0 | ye) != (0 | (J = J + 4 | 0)););
												if (G = 3 & z) for (; E = P(E + P(p(d[I + (e << 2) >> 2]))), e = e + 1 | 0, (0 | G) != (0 | (A = A + 1 | 0)););
											}
											(D = P(P(be * E) + E)) < C && (F = -1, C = D);
										}
										if ((0 | (Se = ((ye = 1 != (0 | ue)) & !O) + R | 0)) > 0) for ($e = -4 & z, ue = 3 & z, G = 0;;) {
											if ($r(y, z >> G, 1 << G), e = (-1 ^ G) + R | 0, G = G + 1 | 0, er = O ? e : G, pe) E = P(0);
											else {
												if (I = 0, E = P(0), e = 0, A = 0, z >>> 0 >= 4) for (; E = P(P(P(P(E + P(p(d[(J = e << 2) + y >> 2]))) + P(p(d[y + (4 | J) >> 2]))) + P(p(d[y + (8 | J) >> 2]))) + P(p(d[y + (12 | J) >> 2]))), e = e + 4 | 0, (0 | $e) != (0 | (A = A + 4 | 0)););
												if (ue) for (; E = P(E + P(p(d[y + (e << 2) >> 2]))), e = e + 1 | 0, (0 | ue) != (0 | (I = I + 1 | 0)););
											}
											if (C = (e = (D = P(P(P(V * P(0 | er)) * E) + E)) < C) ? D : C, F = e ? G : F, (0 | G) == (0 | Se)) break;
										}
										if (e = F << 1, e = O ? e : 0 - e | 0, b[(r = x + (r << 2) | 0) >> 2] = e, ((0 | e) != (0 | qe) ? e : 0) | ye || (b[r >> 2] = e - 1), (0 | t) == (0 | M)) break;
									}
									t = b[x >> 2];
								}
								if (e = (A = t - (I = n[0 | (r = (F = 11840 + (R << 3) | 0) + (G = O << 2) | 0)] << 1) | 0) >> 31, y = b[(z = N) >> 2], e = w(y, (e ^ A) - e | 0), J = n[r + 1 | 0] << 1, r = (ue = O ? 0 : X) + w(y, ((r = (A = t - J | 0) >> 31) ^ A) - r | 0) | 0, (0 | M) <= 1) A = r;
								else for (; A = e + X | 0, N = (Qe = (se = b[(pe = q << 2) + x >> 2]) - I | 0) >> 31, pe = b[z + pe >> 2], e = (Qe = w(pe, (N ^ Qe) - N | 0)) + ((0 | e) < (0 | (N = r + X | 0)) ? e : N) | 0, r = A = w(pe, ((N = (se = se - J | 0) >> 31) ^ se) - N | 0) + ((0 | r) > (0 | A) ? A : r) | 0, (0 | M) != (0 | (q = q + 1 | 0)););
								if (I = 1, q = n[F + (2 | G) | 0] << 1, r = w(y, ((r = (N = t - q | 0) >> 31) ^ N) - r | 0), F = n[F + (3 | G) | 0] << 1, N = ue + w(y, ((N = (J = t - F | 0) >> 31) ^ J) - N | 0) | 0, J = (0 | e) < (0 | A) ? e : A, (0 | M) < 2) e = N;
								else for (; e = r + X | 0, A = (se = (pe = b[(ue = I << 2) + x >> 2]) - q | 0) >> 31, ue = b[z + ue >> 2], r = (se = w(ue, (A ^ se) - A | 0)) + ((0 | r) < (0 | (A = N + X | 0)) ? r : A) | 0, N = e = w(ue, ((A = (pe = pe - F | 0) >> 31) ^ pe) - A | 0) + ((0 | e) < (0 | N) ? e : N) | 0, (0 | M) != (0 | (I = I + 1 | 0)););
								if (I = 1, F = n[(N = 11840 + (R << 3) | 0) + (r = G | ((A = !!(0 | O) & (0 | J) > (0 | ((0 | e) > (0 | r) ? r : e))) ? 2 : 0)) | 0] << 1, e = w(y, ((e = (G = t - F | 0) >> 31) ^ G) - e | 0), q = n[N + (1 | r) | 0] << 1, r = w(y, ((r = (t = t - q | 0) >> 31) ^ t) - r | 0) + (O ? 0 : X) | 0, (0 | M) > 1) {
									for (; N = r + X | 0, b[(t = I << 2) + Ae >> 2] = (0 | N) <= (0 | e), y = e + X | 0, b[t + de >> 2] = (0 | y) >= (0 | r), se = ((G = (ue = (J = b[t + x >> 2]) - q | 0) >> 31) ^ ue) - G | 0, G = b[t + z >> 2], r = w(se, G) + ((0 | r) > (0 | y) ? y : r) | 0, e = w(G, ((t = (y = J - F | 0) >> 31) ^ y) - t | 0) + ((0 | e) < (0 | N) ? e : N) | 0, (0 | M) != (0 | (I = I + 1 | 0)););
									if (I = (0 | e) >= (0 | r), b[j + (ge << 2) >> 2] = I, !((0 | M) < 2) && (N = t = M - 2 | 0, 1 & ge && (I = b[((M << 2) + ((0 | e) >= (0 | r) ? de : Ae) | 0) - 4 >> 2], b[j + (t << 2) >> 2] = I, N = M - 3 | 0), t)) for (; r = (e = N << 2) + j | 0, t = b[4 + (e + (1 == (0 | I) ? de : Ae) | 0) >> 2], b[r >> 2] = t, I = b[e + (1 == (0 | t) ? de : Ae) >> 2], b[r - 4 >> 2] = I, e = (0 | N) > 1, N = N - 2 | 0, e;);
									S = re;
								} else b[j + (ge << 2) >> 2] = (0 | e) >= (0 | r), S = re;
								if (t = A, (0 | o) <= (0 | Le)) break r;
								if (e = (j + (M << 2) | 0) - 4 | 0, r = o - (A = M) & 3) for (y = 0; b[j + (A << 2) >> 2] = b[e >> 2], A = A + 1 | 0, (0 | r) != (0 | (y = y + 1 | 0)););
								if ((-1 ^ M) + o >>> 0 < 3) break r;
								for (; b[(r = j + (A << 2) | 0) >> 2] = b[e >> 2], b[r + 4 >> 2] = b[e >> 2], b[r + 8 >> 2] = b[e >> 2], b[r + 12 >> 2] = b[e >> 2], (0 | o) != (0 | (A = A + 4 | 0)););
							} else if (!u | !b[v >> 2]) if (!u | (0 | oe) > 14 | 2 == b[Z + 184 >> 2]) if ((0 | o) <= 0) t = 0;
							else {
								if (t = 0, r = 0, o - 1 >>> 0 >= 7) for (A = -8 & o, y = 0; b[(e = r << 2) + j >> 2] = O, b[j + (4 | e) >> 2] = O, b[j + (8 | e) >> 2] = O, b[j + (12 | e) >> 2] = O, b[j + (16 | e) >> 2] = O, b[j + (20 | e) >> 2] = O, b[j + (24 | e) >> 2] = O, b[j + (28 | e) >> 2] = O, r = r + 8 | 0, (0 | A) != (0 | (y = y + 8 | 0)););
								if (e = 7 & o) for (A = 0; b[j + (r << 2) >> 2] = O, r = r + 1 | 0, (0 | e) != (0 | (A = A + 1 | 0)););
							}
							else {
								if (t = O, (0 | o) <= 0) break r;
								wr(j, 0, Ye);
							}
							else {
								if ((0 | o) <= 0) {
									t = 0;
									break r;
								}
								if (t = 0, r = 0, o - 1 >>> 0 >= 7) for (A = -8 & o, y = 0; b[(e = r << 2) + j >> 2] = 1, b[j + (4 | e) >> 2] = 1, b[j + (8 | e) >> 2] = 1, b[j + (12 | e) >> 2] = 1, b[j + (16 | e) >> 2] = 1, b[j + (20 | e) >> 2] = 1, b[j + (24 | e) >> 2] = 1, b[j + (28 | e) >> 2] = 1, r = r + 8 | 0, (0 | A) != (0 | (y = y + 8 | 0)););
								if (!(e = 7 & o)) break r;
								for (A = 0; b[j + (r << 2) >> 2] = 1, r = r + 1 | 0, (0 | e) != (0 | (A = A + 1 | 0)););
							}
							for (Le = (0 | s) <= 1 ? 1 : s, S = X = j - (15 + (me << 2) & -16) | 0, z = 0;;) {
								if (!(q = (0 | o) <= (0 | u))) for (r = w(z, h), A = u; C = d[(N = (e = r + A << 2) + i | 0) >> 2], P(p(P(C - d[e + H >> 2]))) < P(2) && (d[N >> 2] = C + P(d[e + Re >> 2] * P(-.25))), (0 | o) != (0 | (A = A + 1 | 0)););
								if ((0 | Le) == (0 | (z = z + 1 | 0))) break;
							}
							for (F = b[Z + 24 >> 2] > 3, e = b[Z + 56 >> 2], z = b[Z + 64 >> 2], C = P(0), N = 0, S = A = S - 96 | 0, I = 1, b[Z + 12 >> 2] || (I = 0, F || (r = w(o - u | 0, s), d[Z + 84 >> 2] > P(r << 1) && (I = (0 | r) < (0 | ee)))), D = P(P(P(d[Z + 84 >> 2] * P($ >>> 0)) * P(0 | e)) / P(s << 9)), J = (0 | s) <= 1 ? 1 : s, e = u + 1 | 0, Ae = M - u & 1, y = b[c + 8 >> 2], de = (0 - M | 0) == (-1 ^ u);;) {
								if (!((0 | M) <= (0 | u) || (G = w(y, N), Ae ? (E = P(d[(r = G + u << 2) + i >> 2] - d[r + H >> 2]), C = P(P(E * E) + C), r = e) : r = u, de))) for (; E = P(d[(ge = 4 + (x = r + G << 2) | 0) + i >> 2] - d[H + ge >> 2]), _ = P(E * E), E = P(d[i + x >> 2] - d[H + x >> 2]), C = P(_ + P(P(E * E) + C)), (0 | M) != (0 | (r = r + 2 | 0)););
								if ((0 | J) == (0 | (N = N + 1 | 0))) break;
							}
							e = b[f + 20 >> 2], x = b[f + 28 >> 2], r = b[f + 20 >> 2], b[A + 88 >> 2] = b[f + 16 >> 2], b[A + 92 >> 2] = r, r = b[f + 12 >> 2], b[A + 80 >> 2] = b[f + 8 >> 2], b[A + 84 >> 2] = r, r = b[f + 4 >> 2], b[A + 72 >> 2] = b[f >> 2], b[A + 76 >> 2] = r, r = b[f + 24 >> 2], N = b[f + 40 >> 2], b[A + 56 >> 2] = b[f + 36 >> 2], b[A + 60 >> 2] = N, b[A - -64 >> 2] = b[f + 44 >> 2], N = b[f + 32 >> 2], b[A + 48 >> 2] = b[f + 28 >> 2], b[A + 52 >> 2] = N, y = A - (15 + (w(y, s) << 2) & -16) | 0, S = y, G = w(b[c + 8 >> 2], s) << 2, S = N = y - (G + 15 & -16) | 0, G = Ke(y, H, G), E = P(P(0 | ee) * P(.125)), E = (o - u | 0) > 10 ? E > P(16) ? P(16) : E : P(16), y = 0, F &= J = (x = e + m(x) | 0) - 29 >>> 0 <= $ >>> 0, Ae = C > P(200), e = P(p(D)) < P(2147483648) ? ~~D : -2147483648, D = z ? P(3) : E, x = x - 32 | 0, C = Ae ? P(200) : C;
							r: if ((I &= J) | F && (y = Ce(c, u, o, i, G, $, x, w(R, 84) + 33674 | 0, N, f, s, R, 1, D, z), I)) Ke(H, G, w(e = s << 2, b[c + 8 >> 2])), Ke(X, N, w(e, b[c + 8 >> 2]));
							else {
								de = ZA(f), J = b[f >> 2], b[A + 40 >> 2] = b[f + 20 >> 2], I = b[f + 16 >> 2], b[A + 32 >> 2] = b[f + 12 >> 2], b[A + 36 >> 2] = I, I = b[f + 8 >> 2], b[A + 24 >> 2] = b[f + 4 >> 2], b[A + 28 >> 2] = I, I = b[f + 24 >> 2], Ae = b[f + 40 >> 2], b[A + 8 >> 2] = b[f + 36 >> 2], b[A + 12 >> 2] = Ae, b[A + 16 >> 2] = b[f + 44 >> 2], Ae = b[f + 32 >> 2], b[A >> 2] = b[f + 28 >> 2], b[A + 4 >> 2] = Ae, Ae = I - r | 0, S = ge = N - (((0 | r) == (0 | I) ? 1 : Ae) + 15 & -16) | 0, re = Ke(se = ge, ge = r + J | 0, Ae), ue = b[A + 92 >> 2], b[f + 16 >> 2] = b[A + 88 >> 2], b[f + 20 >> 2] = ue, ue = b[A + 84 >> 2], b[f + 8 >> 2] = b[A + 80 >> 2], b[f + 12 >> 2] = ue, ue = b[A + 76 >> 2], b[f >> 2] = b[A + 72 >> 2], b[f + 4 >> 2] = ue, b[f + 24 >> 2] = r, b[f + 44 >> 2] = b[A - -64 >> 2], r = b[A + 60 >> 2], b[f + 36 >> 2] = b[A + 56 >> 2], b[f + 40 >> 2] = r, r = b[A + 52 >> 2], b[f + 28 >> 2] = b[A + 48 >> 2], b[f + 32 >> 2] = r, r = Ce(c, u, o, i, H, $, x, w(R, 84) + 33632 | 0, X, f, s, R, 0, D, z);
								A: if (F) {
									if ((0 | r) <= (0 | y)) {
										if ((0 | r) != (0 | y)) break A;
										if ((0 | de) >= (ZA(f) + e | 0)) break A;
									}
									b[f >> 2] = J, b[f + 20 >> 2] = b[A + 40 >> 2], e = b[A + 36 >> 2], b[f + 12 >> 2] = b[A + 32 >> 2], b[f + 16 >> 2] = e, e = b[A + 28 >> 2], b[f + 4 >> 2] = b[A + 24 >> 2], b[f + 8 >> 2] = e, b[f + 24 >> 2] = I, b[f + 44 >> 2] = b[A + 16 >> 2], e = b[A + 12 >> 2], b[f + 36 >> 2] = b[A + 8 >> 2], b[f + 40 >> 2] = e, e = b[A + 4 >> 2], b[f + 28 >> 2] = b[A >> 2], b[f + 32 >> 2] = e, Ke(ge, re, Ae), Ke(H, G, w(e = s << 2, b[c + 8 >> 2])), Ke(X, N, w(e, b[c + 8 >> 2]));
									break r;
								}
								D = d[33968 + (R << 2) >> 2], C = P(P(P(D * D) * d[Z + 84 >> 2]) + C);
							}
							if (d[Z + 84 >> 2] = C, S = A + 96 | 0, G = 0, r = !!(0 | R) & (z = b[f + 4 >> 2] << 3) >>> 0 >= 1 + (N = (y = (b[f + 20 >> 2] + m(b[f + 28 >> 2]) | 0) - 32 | 0) + (A = O ? 2 : 4) | 0) >>> 0, I = 0, !q && (e = j + (u << 2) | 0, (F = z - r | 0) >>> 0 >= N >>> 0 ? (hr(f, b[e >> 2], A), y = (b[f + 20 >> 2] + m(b[f + 28 >> 2]) | 0) - 32 | 0, I = b[e >> 2]) : (b[e >> 2] = 0, I = 0), (0 | o) != (0 | (A = u + 1 | 0)))) for (N = O ? 4 : 5, z = I; e = j + (A << 2) | 0, F >>> 0 >= y + N >>> 0 ? (hr(f, b[e >> 2] ^ z, N), y = (b[f + 20 >> 2] + m(b[f + 28 >> 2]) | 0) - 32 | 0, I |= z = b[e >> 2]) : b[e >> 2] = z, (0 | o) != (0 | (A = A + 1 | 0)););
							if (r && k[0 | (e = 11840 + (R << 3) + ((O << 2) + I) | 0)] != k[e + 2 | 0] && (hr(f, t, 1), G = t << 1), !q) {
								if (r = O << 2 | G, e = o - (A = u) & 3) for (y = 0, t = 11840 + (R << 3) | 0; b[(N = j + (A << 2) | 0) >> 2] = n[t + (r + b[N >> 2] | 0) | 0], A = A + 1 | 0, (0 | e) != (0 | (y = y + 1 | 0)););
								if (!((-1 ^ u) + o >>> 0 < 3)) for (t = 11840 + (R << 3) | 0; b[(e = j + (A << 2) | 0) >> 2] = n[t + (r + b[e >> 2] | 0) | 0], b[e + 4 >> 2] = n[t + (r + b[e + 4 >> 2] | 0) | 0], b[e + 8 >> 2] = n[t + (r + b[e + 8 >> 2] | 0) | 0], b[e + 12 >> 2] = n[t + (r + b[e + 12 >> 2] | 0) | 0], (0 | o) != (0 | (A = A + 4 | 0)););
							}
							if (((b[f + 20 >> 2] + m(b[f + 28 >> 2]) | 0) - 28 | 0) <= (0 | $)) {
								if (b[Z + 64 >> 2]) A = 2, b[Z + 80 >> 2] = 2, b[Z + 100 >> 2] = 0;
								else {
									r: {
										A: {
											i: {
												if (u) {
													if (!b[Z + 24 >> 2]) break A;
													if (O) break i;
													A = 3;
													break r;
												}
												if (!((0 | (e = b[Z + 24 >> 2])) < 3 | Y) & (0 | ee) >= (0 | w(s, 10))) {
													re = b[Z + 80 >> 2], I = 0, x = 0, ee = 0, F = 0, J = 0;
													t: {
														f: {
															n: {
																if ((0 | M) > 0) {
																	if (ge = b[c + 32 >> 2], !((0 | w(K, a[(e = ge + (M << 1) | 0) >> 1] - a[e - 2 >> 1] | 0)) < 9)) {
																		for (ue = w(K, b[c + 44 >> 2]), pe = (0 | s) <= 1 ? 1 : s, e = g[ge >> 1];;) {
																			for (se = ve + (w(J, ue) << 2) | 0, t = e, r = 0;;) {
																				if (N = t << 16 >> 16, t = a[ge + ((A = r + 1 | 0) << 1) >> 1], (0 | (z = w(K, t - N | 0))) >= 9) {
																					for (de = se + (w(N, K) << 2) | 0, Qe = -2 & z, Ze = 1 & z, C = P(0 | z), G = 0, N = 0, y = 0, I = 0, Ae = 0; ye = G, D = d[(G = I << 2) + de >> 2], D = P(P(D * D) * C), E = d[de + (4 | G) >> 2], E = P(P(E * E) * C), G = (ye + (D < P(.015625)) | 0) + (E < P(.015625)) | 0, N = ((D < P(.0625)) + N | 0) + (E < P(.0625)) | 0, y = ((D < P(.25)) + y | 0) + (E < P(.25)) | 0, I = I + 2 | 0, (0 | Qe) != (0 | (Ae = Ae + 2 | 0)););
																					Ze && (D = d[de + (I << 2) >> 2], G = ((C = P(P(D * D) * C)) < P(.015625)) + G | 0, y = (C < P(.25)) + y | 0, N = (C < P(.0625)) + N | 0), ee = (b[c + 8 >> 2] - 4 | 0) < (0 | r) ? ((y + N << 5 >>> 0) / (z >>> 0) | 0) + ee | 0 : ee, r = b[Fe + (r << 2) >> 2], F = w(r, (((0 | z) <= N << 1) + ((0 | z) <= y << 1) | 0) + ((0 | z) <= G << 1) | 0) + F | 0, x = r + x | 0;
																				}
																				if (r = A, (0 | A) == (0 | M)) break;
																			}
																			if ((0 | pe) == (0 | (J = J + 1 | 0))) break;
																		}
																		if (le) {
																			I = b[Z + 96 >> 2] + (ee ? (ee >>> 0) / (w(4 + (M - b[c + 8 >> 2] | 0) | 0, s) >>> 0) | 0 : 0) >> 1, b[Z + 96 >> 2] = I;
																			a: {
																				o: switch (b[Z + 100 >> 2]) {
																					case 2:
																						I = I + 4 | 0;
																						break a;
																					case 0: break o;
																					default: break a;
																				}
																				I = I - 4 | 0;
																			}
																			b[Z + 100 >> 2] = (0 | I) > 22 ? 2 : (0 | I) > 18;
																		}
																		if ((0 | x) <= 0) break n;
																		if ((0 | F) < 0) break f;
																		e = b[Z + 88 >> 2] + ((F << 8 >>> 0) / (x >>> 0) | 0) >> 1, b[Z + 88 >> 2] = e, I = 3, (0 | (e = 450 + (w(e, 3) - (re << 7) | 0) | 0)) < 320 || (I = 2, e >>> 0 < 1024 || (I = e >>> 0 < 1536));
																	}
																	A = I;
																	break t;
																}
																Cr(9082, 3543, 489), l();
															}
															Cr(8928, 3543, 545), l();
														}
														Cr(9135, 3543, 546), l();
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
									b[Z + 80 >> 2] = A;
								}
								cr(f, A, 40066, 5);
							}
							if (b[Z + 64 >> 2] && (b[W >> 2] = (0 | oe) > 26 ? 8 : (0 | oe) / 3 | 0), S = K = X - (15 + (h << 2) & -16) | 0, oA(c, K, R, s), M = $ << 3, z = 0, t = ZA(f), !q) for (N = 6, r = u;;) {
								if (r = (e = r) + 1 | 0, y = (I = e << 2) + W | 0, A = 0, !(((N << 3) + t | 0) >= (M - z | 0) || b[($ = I + K | 0) >> 2] <= 0 || (e = a[U + (e << 1) >> 1], I = a[U + (r << 1) >> 1], hr(f, (0 | (oe = b[y >> 2])) > 0, N), t = ZA(f), (0 | oe) <= 0))) {
									A = (e = w(I - e | 0, s) << R) << 3;
									r: if ((t + 8 | 0) >= (M - (z = (e = (0 | (e = (0 | e) <= 48 ? 48 : e)) > (0 | A) ? A : e) + z | 0) | 0)) A = e;
									else if (I = 1, A = e, !((0 | e) >= b[$ >> 2])) for (;;) {
										if (hr(f, (0 | (oe = b[y >> 2])) > (0 | I), 1), t = ZA(f), (0 | I) >= (0 | oe)) break r;
										if (A = e + A | 0, (t + 8 | 0) >= (M - (z = e + z | 0) | 0)) break r;
										if (I = I + 1 | 0, !(b[$ >> 2] > (0 | A))) break;
									}
									N = ((0 | N) <= 3 ? 3 : N) - 1 | 0;
								}
								if (b[y >> 2] = A, (0 | r) == (0 | o)) break;
							}
							if (le = w(s, 40) + 20 | 0, oe = (or ? Ue : ar) - w(le, (400 >>> R | 0) - 50 | 0) | 0, 2 == (0 | s)) {
								if (R) {
									for (e = b[c + 32 >> 2], N = g[e >> 1], C = P(10000000036274937e-31), y = 0, E = P(10000000036274937e-31);;) {
										if ((0 | (A = N << 16 >> 16 << R)) < (0 | (r = (N = a[e + ((y = y + 1 | 0) << 1) >> 1]) << R))) for (; D = d[ve + (A << 2) >> 2], V = d[ve + (A + ie << 2) >> 2], E = P(E + P(P(p(P(D + V))) + P(p(P(D - V))))), C = P(C + P(P(p(D)) + P(p(V)))), (0 | r) != (0 | (A = A + 1 | 0)););
										if (13 == (0 | y)) break;
									}
									e = a[e + 26 >> 1] << R + 1, b[v + 20 >> 2] = P(P(E * P(.7071070075035095)) * P(e + (R >>> 0 < 2 ? 5 : 13) | 0)) > P(C * P(0 | e));
								}
								C = P((0 | oe) / 1e3 | 0), e = b[Z + 232 >> 2], r = 0;
								r: {
									for (;;) {
										if (C < d[40080 + (r << 2) >> 2]) break r;
										if (21 == (0 | (r = r + 1 | 0))) break;
									}
									r = 21;
								}
								r: {
									if (!((0 | e) < (0 | r) && C < P(d[40080 + (A = e << 2) >> 2] + d[A + 40176 >> 2]))) {
										if ((0 | e) <= (0 | r)) break r;
										if (!(C > P(d[40080 + (A = (e << 2) - 4 | 0) >> 2] - d[A + 40176 >> 2]))) break r;
									}
									r = e;
								}
								e = (0 | r) < (0 | u) ? u : r, b[Z + 232 >> 2] = (0 | e) > (0 | o) ? o : e;
							}
							if (y = 5, (t + 48 | 0) <= (M - z | 0)) {
								if (!b[Z + 64 >> 2] & (0 | u) <= 0) {
									if (V = d[v + 8 >> 2], ee = b[Z + 232 >> 2], E = P(0), t = 0, D = P(4), (0 | oe) < 64e3 || (D = P(5), oe >>> 0 > 79999 || (D = P(P(P(oe - 64e3 >>> 10 | 0) * P(.0625)) + P(4)))), 2 == (0 | s)) {
										for (M = b[c + 32 >> 2], N = g[M >> 1];;) {
											if (e = N << 16 >> 16, C = P(0), !((0 | (U = (N = a[M + ((t = t + 1 | 0) << 1) >> 1]) - e << R)) <= 0)) {
												if (e = ve + ((r = e << R) << 2) | 0, I = ve + (r + ie << 2) | 0, $ = 0, r = 0, U >>> 0 >= 4) for (G = -4 & U, A = 0; _ = P(d[(F = 12 | (y = r << 2)) + e >> 2] * d[I + F >> 2]), be = P(d[(F = 8 | y) + e >> 2] * d[I + F >> 2]), C = P(_ + P(be + P(P(d[(F = 4 | y) + e >> 2] * d[I + F >> 2]) + P(P(d[e + y >> 2] * d[y + I >> 2]) + C)))), r = r + 4 | 0, (0 | G) != (0 | (A = A + 4 | 0)););
												if (A = 3 & U) for (; C = P(P(d[(y = r << 2) + e >> 2] * d[y + I >> 2]) + C), r = r + 1 | 0, (0 | A) != (0 | ($ = $ + 1 | 0)););
											}
											if (E = P(E + C), 8 == (0 | t)) break;
										}
										if (E = _ = (C = P(p(P(E * P(.125))))) > P(1) ? P(1) : C, (0 | ee) >= 9) for (N = g[M + 16 >> 1], t = 8;;) {
											if (e = N << 16 >> 16, (0 | (U = (N = a[M + ((t = t + 1 | 0) << 1) >> 1]) - e << R)) <= 0) C = P(0);
											else {
												if (e = ve + ((r = e << R) << 2) | 0, I = ve + (r + ie << 2) | 0, $ = 0, C = P(0), r = 0, U >>> 0 >= 4) for (G = -4 & U, A = 0; be = P(d[(F = 12 | (y = r << 2)) + e >> 2] * d[I + F >> 2]), Be = P(d[(F = 8 | y) + e >> 2] * d[I + F >> 2]), C = P(be + P(Be + P(P(d[(F = 4 | y) + e >> 2] * d[I + F >> 2]) + P(P(d[e + y >> 2] * d[y + I >> 2]) + C)))), r = r + 4 | 0, (0 | G) != (0 | (A = A + 4 | 0)););
												if (A = 3 & U) for (; C = P(P(d[(y = r << 2) + e >> 2] * d[y + I >> 2]) + C), r = r + 1 | 0, (0 | A) != (0 | ($ = $ + 1 | 0)););
											}
											if (E = (C = P(p(C))) > E ? E : C, (0 | t) == (0 | ee)) break;
										}
										Ne = tr(+P(P(1.0010000467300415) - P(_ * _))), C = (C = P(p(E))) > P(1) ? P(1) : C, xe = tr(+P(P(1.0010000467300415) - P(C * C))), C = P(d[Z + 228 >> 2] + P(.25)), E = P(1.4426950408889634 * Ne), _ = P(E * P(.5)), be = P(1.4426950408889634 * xe), _ = P((_ > be ? _ : be) * P(-.5)), d[Z + 228 >> 2] = C < _ ? C : _, C = P(E * P(.75)), D = P(D + (C < P(-4) ? P(-4) : C));
									}
									for (N = (0 | s) <= 1 ? 1 : s, y = -2 & (t = o - 1 | 0), M = 1 & t, C = P(0), A = 0, $ = (0 | o) < 2;;) {
										if (!$) {
											if (e = w(b[c + 8 >> 2], A), r = 0, I = 0, 2 != (0 | o)) for (; C = P(P(d[((U = 1 | r) + e << 2) + i >> 2] * P(2 + ((U << 1) - o | 0) | 0)) + P(P(d[(e + r << 2) + i >> 2] * P(2 + ((r << 1) - o | 0) | 0)) + C)), r = r + 2 | 0, (0 | y) != (0 | (I = I + 2 | 0)););
											M && (C = P(P(d[(e + r << 2) + i >> 2] * P(2 + ((r << 1) - o | 0) | 0)) + C));
										}
										if ((0 | N) == (0 | (A = A + 1 | 0))) break;
									}
									E = D, e = (C = P(P(P(C / P(0 | w(t, s))) + P(1)) / P(6))) > P(2), r = C < P(-2), D = P(r ? e ? 2 : -2 : 2), C = P(P(P(E - (r || e ? D : C)) - ae) - P(V + V)), b[ze >> 2] && (E = C, C = P(d[ze + 8 >> 2] + P(.05000000074505806)), e = (C = P(C + C)) > P(2), r = C < P(-2), D = P(r ? e ? 2 : -2 : 2), C = P(E - (r || e ? D : C))), C = P(B(P(C + P(.5)))), y = (0 | (e = (0 | (e = P(p(C)) < P(2147483648) ? ~~C : -2147483648)) >= 10 ? 10 : e)) > 0 ? e : 0;
								} else b[Z + 228 >> 2] = 0, y = 5;
								cr(f, y, 40260, 7), t = ZA(f);
							}
							if ((0 | Ge) > 0) {
								e = b[c + 36 >> 2], r = u ? (0 | (r = (w(s, -72) + Ge | 0) - 32 | 0)) > 0 ? r : 0 : Ge - (le << 3) | 0, $ = e - R | 0, r = (U = b[Z + 52 >> 2]) ? (b[Z + 216 >> 2] >> $) + r | 0 : r, I = (0 | (e = 1275 >>> je | 0)) > (0 | ke) ? ke : e;
								r: {
									A: {
										i: {
											if (!u) {
												if (M = b[c + 32 >> 2], e = b[Z + 92 >> 2], le = b[c + 8 >> 2], e = a[M + ((A = e || le) << 1) >> 1], i = b[Z + 232 >> 2], ke = b[Z + 236 >> 2], ee = b[Z + 64 >> 2], C = d[Z + 228 >> 2], D = d[v + 8 >> 2], G = b[v + 4 >> 2], 2 == (0 | s) && (e = e + a[M + (((0 | A) < (0 | i) ? A : i) << 1) >> 1] | 0), N = e << R, e = r, (F = b[ze >> 2]) && (e = r, +(E = d[Z + 136 >> 2]) < .4 && (E = P(P(P(.4000000059604645) - E) * P(N << 3)), e = r - (e = P(p(E)) < P(2147483648) ? ~~E : -2147483648) | 0)), E = P(D + P(-.04399999976158142)), 2 == (0 | s) && (A = (a[M + ((A = (0 | A) < (0 | i) ? A : i) << 1) >> 1] << R) - A | 0, ae = P(P(P(P(0 | A) * P(.800000011920929)) / P(0 | N)) * P(0 | e)), C = P((C < P(1) ? P(C + P(-.10000000149011612)) : P(.8999999761581421)) * P(A << 3)), e = e - (A = P(p(C = C > ae ? ae : C)) < P(2147483648) ? ~~C : -2147483648) | 0), C = P(E * P(0 | (A = (G + (-19 << R) | 0) + e | 0))), i = (e = P(p(C)) < P(2147483648) ? ~~C : -2147483648) + A | 0, !F | ee || (C = P(N << 3), E = P(d[Z + 124 >> 2] + P(-.15000000596046448)), E = P(P(C * P(1.2000000476837158)) * (E < P(0) ? P(-.11999999731779099) : P(E + P(-.11999999731779099)))), e = P(p(E)) < P(2147483648) ? ~~E : -2147483648, C = P(C * P(.800000011920929)), A = P(p(C)) < P(2147483648) ? ~~C : -2147483648, i = e + ((De ? A : 0) + i | 0) | 0), (A = !ke | !!(0 | ee)) || (ee = (0 | i) / 4 | 0, C = P(sr * P(N << 3)), i = (0 | (e = (e = P(p(C)) < P(2147483648) ? ~~C : -2147483648) + i | 0)) < (0 | ee) ? ee : e), N = i >> 2, C = P(fe * P(w(a[(M + (le << 1) | 0) - 4 >> 1] << R, s) << 3)), i = (0 | (e = (0 | (e = P(p(C)) < P(2147483648) ? ~~C : -2147483648)) < (0 | N) ? N : e)) > (0 | i) ? i : e, !U | !A || (C = P(P(i - r | 0) * P(.6700000166893005)), i = (e = P(p(C)) < P(2147483648) ? ~~C : -2147483648) + r | 0), ke | !(D < P(.20000000298023224))) break A;
												if (C = P(P(P((0 | (e = (0 | (e = 96e3 - oe | 0)) >= 32e3 ? 32e3 : e)) < 0 ? 0 : P(0 | e) * P(3099999958067201e-21)) * T) * P(0 | i)), !(P(p(C)) < P(2147483648))) break i;
												i = ~~C + i | 0;
												break A;
											}
											r = (((0 | (e = b[Z + 188 >> 2])) < 100 ? 96 >>> je | 0 : 0) + r | 0) - ((0 | e) > 100 ? 144 >>> je | 0 : 0) | 0, C = d[v + 8 >> 2], D = P(P(C + P(-.25)) * P(400)), e = (e = P(p(D)) < P(2147483648) ? ~~D : -2147483648) + r | 0, i = C > P(.699999988079071) && (0 | e) <= 400 ? 400 : e, e = (0 | (e = 2 + (63 + (t + z | 0) >> 6) | 0)) > (0 | (r = 359 + (z + rr | 0) >> 6)) ? e : r;
											break r;
										}
										i = i - -2147483648 | 0;
									}
									i = (0 | (e = r << 1)) < (0 | i) ? e : i, e = 2 + (63 + (t + z | 0) >> 6) | 0;
								}
								e = (0 | (e = (0 | e) > (0 | (r = 32 + (A = i + t | 0) >> 6)) ? e : r)) > (0 | I) ? I : e, T = P(.0010000000474974513), (0 | (r = b[Z + 220 >> 2])) <= 969 && (b[Z + 220 >> 2] = r + 1, T = P(P(1) / P(r + 21 | 0))), r = We ? e : 2, U && (e = b[Z + 208 >> 2] + ((We ? e << 6 : 128) - Ge | 0) | 0, b[Z + 208 >> 2] = e, i = b[Z + 212 >> 2], C = P(T * P(((We ? A - Ge | 0 : 0) << $) - (i + b[Z + 216 >> 2] | 0) | 0)), A = (A = P(p(C)) < P(2147483648) ? ~~C : -2147483648) + i | 0, b[Z + 212 >> 2] = A, b[Z + 216 >> 2] = 0 - A, (0 | e) >= 0 || (b[Z + 208 >> 2] = 0, r = (We ? 0 - e >>> 6 | 0 : 0) + r | 0)), GA(f, ke = (0 | r) > (0 | I) ? I : r);
							}
							if (S = e = K - (r = 15 + (h << 2) & -16) | 0, S = A = I = e - r | 0, S = N = A - r | 0, z = 0, A = Z + 232 | 0, i = v + 20 | 0, t = (U = ke << 6) + (-1 ^ ZA(f)) | 0, M = 0, O && (M = 0, R >>> 0 < 2 || (M = (z = (0 | t) >= (16 + (R << 3) | 0)) ? 8 : 0)), t = t - M | 0, $ = v + 16 | 0, ee = b[Z + 92 >> 2], b[ze >> 2] ? (le = b[Z + 152 >> 2], r = 13, (0 | oe) < (0 | w(s, 32e3)) || (r = 16, (0 | oe) < (0 | w(s, 48e3)) || (r = 18, (0 | oe) < (0 | w(s, 6e4)) || (r = (0 | oe) < (0 | w(s, 8e4)) ? 19 : 20))), r = (0 | r) < (0 | le) ? le : r) : r = o - 1 | 0, r = ce(c, u, o, W, K, y, A, i, t, $, I, e, N, s, R, f, 1, ee, b[Z + 64 >> 2] ? 1 : r), (A = b[Z + 92 >> 2]) ? (i = A + 1 | 0, A = (0 | (A = (0 | r) < (0 | (A = A - 1 | 0)) ? A : r)) > (0 | i) ? i : A) : A = r, b[Z + 92 >> 2] = A, (0 | o) > (0 | (A = u))) for (oe = (0 | s) <= 1 ? 1 : s;;) {
								if ((0 | (t = b[(W = e + (A << 2) | 0) >> 2])) > 0) for (ee = (y = 65536 << t >> 16) - 1 | 0, C = P(0 | y), $ = b[c + 8 >> 2], i = 0; D = P(B(P(P(d[X + (w(i, $) + A << 2) >> 2] + P(.5)) * C))), qr(f, K = (0 | (K = (0 | y) > (0 | (K = P(p(D)) < P(2147483648) ? ~~D : -2147483648)) ? K : ee)) > 0 ? K : 0, t), $ = b[c + 8 >> 2], G = t = (le = w($, i) + A << 2) + H | 0, E = d[t >> 2], t = b[W >> 2], D = P(P(P(P(P(0 | K) + P(.5)) * P(1 << 14 - t)) * P(6103515625e-14)) + P(-.5)), d[G >> 2] = E + D, d[(K = X + le | 0) >> 2] = d[K >> 2] - D, (0 | oe) != (0 | (i = i + 1 | 0)););
								if ((0 | o) == (0 | (A = A + 1 | 0))) break;
							}
							i = 0, S = A = N - (me + 15 & -16) | 0, te(1, c, u, o, ve, 2 == (0 | s) ? ve + (ie << 2) | 0 : 0, A, L, I, Y, b[Z + 80 >> 2], b[v + 20 >> 2], b[Z + 232 >> 2], j, U - M | 0, b[v + 16 >> 2], f, R, r, Z + 76 | 0, b[Z + 24 >> 2], b[Z + 72 >> 2], b[Z + 68 >> 2]), 1 & z && qr(f, b[Z + 116 >> 2] < 2, 1), A = e, z = (0 | s) <= 1 ? 1 : s;
							r: if (!((I = (0 | o) <= (0 | (e = u))) | (0 | s) > (0 | (t = 32 + ((ke << 3) - (b[f + 20 >> 2] + m(b[f + 28 >> 2]) | 0) | 0) | 0)))) for (r = e;;) {
								if (!(b[(y = (K = r << 2) + A | 0) >> 2] > 7 | b[N + K >> 2])) {
									for (K = b[c + 8 >> 2], R = 0; qr(f, !(Y = d[X + (w(R, K) + r << 2) >> 2] < P(0)), 1), K = b[c + 8 >> 2], $ = (M = w(K, R) + r << 2) + H | 0, C = P(P(P(Y ? -.5 : .5) * P(1 << 13 - b[y >> 2])) * P(6103515625e-14)), d[$ >> 2] = d[$ >> 2] + C, d[(Y = M + X | 0) >> 2] = d[Y >> 2] - C, (0 | z) != (0 | (R = R + 1 | 0)););
									t = t - z | 0;
								}
								if ((0 | o) <= (0 | (r = r + 1 | 0))) break r;
								if (!((0 | t) >= (0 | s))) break;
							}
							r: if (!((0 | t) < (0 | s) | I)) for (;;) {
								if (!(b[(I = (r = e << 2) + A | 0) >> 2] > 7 | 1 != b[r + N >> 2])) {
									for (r = b[c + 8 >> 2], R = 0; qr(f, !(K = d[X + (w(r, R) + e << 2) >> 2] < P(0)), 1), r = b[c + 8 >> 2], Y = (y = w(R, r) + e << 2) + H | 0, C = P(P(P(K ? -.5 : .5) * P(1 << 13 - b[I >> 2])) * P(6103515625e-14)), d[Y >> 2] = d[Y >> 2] + C, d[(K = y + X | 0) >> 2] = d[K >> 2] - C, (0 | z) != (0 | (R = R + 1 | 0)););
									t = t - z | 0;
								}
								if ((0 | o) <= (0 | (e = e + 1 | 0))) break r;
								if (!((0 | t) >= (0 | s))) break;
							}
							for (r = wr(Re, 0, N = Ee << 2), I = o - u & 1, K = (0 | (e = u + 1 | 0)) == (0 | o);;) {
								if (!q && (t = w(i, h), A = u, I && (C = (C = d[(A = t + u << 2) + X >> 2]) > P(.5) ? P(.5) : C, d[r + A >> 2] = C < P(-.5) ? P(-.5) : C, A = e), !K)) for (; C = (C = d[(z = A + t << 2) + X >> 2]) > P(.5) ? P(.5) : C, d[r + z >> 2] = C < P(-.5) ? P(-.5) : C, C = (C = d[(z = z + 4 | 0) + X >> 2]) > P(.5) ? P(.5) : C, d[r + z >> 2] = C < P(-.5) ? P(-.5) : C, (0 | o) != (0 | (A = A + 2 | 0)););
								if ((0 | Le) == (0 | (i = i + 1 | 0))) break;
							}
							if (!((0 | me) <= 0 | We)) {
								if (y = 0, r = 0, me - 1 >>> 0 >= 7) for (A = -8 & me, t = 0; b[(e = r << 2) + H >> 2] = -1042284544, b[H + (4 | e) >> 2] = -1042284544, b[H + (8 | e) >> 2] = -1042284544, b[H + (12 | e) >> 2] = -1042284544, b[H + (16 | e) >> 2] = -1042284544, b[H + (20 | e) >> 2] = -1042284544, b[H + (24 | e) >> 2] = -1042284544, b[H + (28 | e) >> 2] = -1042284544, r = r + 8 | 0, (0 | A) != (0 | (t = t + 8 | 0)););
								if (e = 7 & me) for (; b[H + (r << 2) >> 2] = -1042284544, r = r + 1 | 0, (0 | e) != (0 | (y = y + 1 | 0)););
							}
							e = b[v + 28 >> 2], b[Z + 112 >> 2] = Je, d[Z + 108 >> 2] = Ve, b[Z + 104 >> 2] = e, ne && Ke((e = h << 2) + H | 0, H, e);
							r: if (O) {
								if ((0 | Ee) <= 0) break r;
								if (A = 0, 1 != (0 | Ee)) for (r = -2 & Ee, y = 0; C = d[(i = (e = A << 2) + we | 0) >> 2], D = d[e + H >> 2], d[i >> 2] = C < D ? C : D, C = d[(i = (e |= 4) + we | 0) >> 2], D = d[e + H >> 2], d[i >> 2] = C < D ? C : D, A = A + 2 | 0, (0 | r) != (0 | (y = y + 2 | 0)););
								if (!(1 & Ee)) break r;
								C = d[(r = (e = A << 2) + we | 0) >> 2], D = d[e + H >> 2], d[r >> 2] = C < D ? C : D;
							} else Ke(Ie, we, N), Ke(we, H, N);
							for (N = -2 & u, z = 1 & u, I = h - o & 1, K = (0 | (e = o + 1 | 0)) == (0 | h), L = 0;;) {
								if (!((0 | u) <= 0)) {
									if (r = w(L, h), A = 0, t = 0, 1 != (0 | u)) for (; b[(i = r + A << 2) + H >> 2] = 0, b[i + Ie >> 2] = -1042284544, b[i + we >> 2] = -1042284544, b[(i = r + (1 | A) << 2) + H >> 2] = 0, b[i + Ie >> 2] = -1042284544, b[i + we >> 2] = -1042284544, A = A + 2 | 0, (0 | N) != (0 | (t = t + 2 | 0)););
									z && (b[(r = r + A << 2) + H >> 2] = 0, b[r + Ie >> 2] = -1042284544, b[r + we >> 2] = -1042284544);
								}
								if (!((0 | o) >= (0 | h) || (i = w(L, h), r = o, I && (b[(r = i + o << 2) + H >> 2] = 0, b[r + Ie >> 2] = -1042284544, b[r + we >> 2] = -1042284544, r = e), K))) for (; b[(A = r + i << 2) + H >> 2] = 0, b[A + Ie >> 2] = -1042284544, b[A + we >> 2] = -1042284544, b[(A = A + 4 | 0) + H >> 2] = 0, b[A + Ie >> 2] = -1042284544, b[A + we >> 2] = -1042284544, (0 | h) != (0 | (r = r + 2 | 0)););
								if ((0 | Ar) == (0 | (L = L + 1 | 0))) break;
							}
							b[Z + 116 >> 2] = !O & (-1 ^ Me) ? 0 : b[Z + 116 >> 2] + 1 | 0, b[Z + 76 >> 2] = b[f + 28 >> 2], He(f), y = b[f + 44 >> 2] ? -3 : ke;
						}
						return S = v + 80 | 0, y;
					}
					function q(e, r, A, i, t, f) {
						var o, s = 0, c = 0, u = 0, v = 0, h = 0, B = 0, C = P(0), Q = 0, D = 0, y = 0, I = 0, E = 0, z = 0, Z = 0, G = 0, N = 0, W = 0, M = 0, T = 0, F = 0, H = 0, L = 0, j = 0, R = 0, V = 0, X = 0, x = 0, Y = 0, U = 0, J = 0, K = 0, q = 0, _ = 0, $ = 0, ee = 0, re = 0, Ae = 0, ie = 0, te = 0, fe = 0, ne = 0, ae = 0, oe = 0, se = 0, ce = 0, ue = 0, le = 0, be = 0, ke = 0, ge = 0, ve = 0, de = 0, he = 0, we = 0, Pe = 0, pe = 0, me = 0, Be = 0, Ce = 0, Qe = 0, De = 0, ye = 0, Ie = 0, Ee = 0, ze = 0, Ze = 0, Ge = 0, Ne = 0, We = 0, Me = 0, Te = 0, Fe = 0, He = 0, Le = 0, je = 0, Re = 0, Ve = 0, Xe = 0, xe = 0, Ye = 0, Se = 0, Oe = 0, Ue = 0, Je = 0, qe = 0, _e = 0, $e = 0, er = 0, rr = 0, Ar = 0, ir = 0, tr = 0, fr = 0, nr = 0, ar = 0, or = 0, sr = 0, cr = 0;
						S = o = S - 1008 | 0;
						e: {
							if (!((0 | (B = b[e + 4580 >> 2])) <= 0)) {
								for (z = -2 & (u = b[e + 4636 >> 2]), Q = 1 & u;;) {
									if (!((0 | u) <= 0)) {
										if (s = w(h, 24), c = 0, D = 0, 1 != (0 | u)) for (; v = (L = o + 48 | 0) + ((y = c + s | 0) << 1) | 0, C = NA(P(d[(I = r + 244 | 0) + (y << 2) >> 2] * P(8192))), y = P(p(C)) < P(2147483648) ? ~~C : -2147483648, a[v >> 1] = y, v = ((y = s + (1 | c) | 0) << 1) + L | 0, C = NA(P(d[I + (y << 2) >> 2] * P(8192))), y = P(p(C)) < P(2147483648) ? ~~C : -2147483648, a[v >> 1] = y, c = c + 2 | 0, (0 | z) != (0 | (D = D + 2 | 0)););
										Q && (s = (o + 48 | 0) + ((D = c + s | 0) << 1) | 0, C = NA(P(d[244 + ((D << 2) + r | 0) >> 2] * P(8192))), c = P(p(C)) < P(2147483648) ? ~~C : -2147483648, a[s >> 1] = c);
									}
									if ((0 | B) == (0 | (h = h + 1 | 0))) break;
								}
								if (D = 0, !((0 | B) <= 0)) {
									for (; C = NA(P(d[644 + (h = (c = D << 2) + r | 0) >> 2] * P(16384))), u = P(p(C)) < P(2147483648) ? ~~C : -2147483648, y = c + (o + 32 | 0) | 0, C = NA(P(d[h + 628 >> 2] * P(16384))), s = P(p(C)) < P(2147483648) ? ~~C : -2147483648, b[y >> 2] = 65535 & s | u << 16, s = c + (o + 16 | 0) | 0, C = NA(P(d[h + 660 >> 2] * P(16384))), u = P(p(C)) < P(2147483648) ? ~~C : -2147483648, b[s >> 2] = u, c = c + o | 0, C = NA(P(d[h + 676 >> 2] * P(16384))), u = P(p(C)) < P(2147483648) ? ~~C : -2147483648, b[c >> 2] = u, (0 | B) != (0 | (D = D + 1 | 0)););
									if (C = NA(P(d[r + 692 >> 2] * P(1024))), u = P(p(C)) < P(2147483648) ? ~~C : -2147483648, (0 | B) <= 0) break e;
									if (z = 3 & (h = (0 | (D = w(B, 5))) <= 1 ? 1 : D), D = 0, c = 0, h - 1 >>> 0 >= 3) for (L = 2147483644 & h, s = r + 144 | 0, h = 0; Q = (y = o + 240 | 0) + (c << 1) | 0, C = NA(P(d[s + (c << 2) >> 2] * P(16384))), v = P(p(C)) < P(2147483648) ? ~~C : -2147483648, a[Q >> 1] = v, I = y + ((Q = 1 | c) << 1) | 0, C = NA(P(d[s + (Q << 2) >> 2] * P(16384))), v = P(p(C)) < P(2147483648) ? ~~C : -2147483648, a[I >> 1] = v, I = y + ((Q = 2 | c) << 1) | 0, C = NA(P(d[s + (Q << 2) >> 2] * P(16384))), v = P(p(C)) < P(2147483648) ? ~~C : -2147483648, a[I >> 1] = v, v = (v = y) + ((y = 3 | c) << 1) | 0, C = NA(P(d[s + (y << 2) >> 2] * P(16384))), y = P(p(C)) < P(2147483648) ? ~~C : -2147483648, a[v >> 1] = y, c = c + 4 | 0, (0 | L) != (0 | (h = h + 4 | 0)););
									if (!z) break e;
									for (; h = (o + 240 | 0) + (c << 1) | 0, C = NA(P(d[144 + ((c << 2) + r | 0) >> 2] * P(16384))), s = P(p(C)) < P(2147483648) ? ~~C : -2147483648, a[h >> 1] = s, c = c + 1 | 0, (0 | z) != (0 | (D = D + 1 | 0)););
									break e;
								}
							}
							C = NA(P(d[r + 692 >> 2] * P(1024))), u = P(p(C)) < P(2147483648) ? ~~C : -2147483648;
						}
						if (!((0 | (s = b[e + 4640 >> 2])) <= 0)) {
							if (D = 0, c = 0, s >>> 0 >= 4) for (L = -4 & s, y = r + 16 | 0, h = 0; Q = (z = o + 288 | 0) + (c << 1) | 0, C = NA(P(d[y + (c << 2) >> 2] * P(4096))), v = P(p(C)) < P(2147483648) ? ~~C : -2147483648, a[Q >> 1] = v, I = z + ((Q = 1 | c) << 1) | 0, C = NA(P(d[y + (Q << 2) >> 2] * P(4096))), v = P(p(C)) < P(2147483648) ? ~~C : -2147483648, a[I >> 1] = v, I = z + ((Q = 2 | c) << 1) | 0, C = NA(P(d[y + (Q << 2) >> 2] * P(4096))), v = P(p(C)) < P(2147483648) ? ~~C : -2147483648, a[I >> 1] = v, v = (v = z) + ((z = 3 | c) << 1) | 0, C = NA(P(d[y + (z << 2) >> 2] * P(4096))), z = P(p(C)) < P(2147483648) ? ~~C : -2147483648, a[v >> 1] = z, c = c + 4 | 0, (0 | L) != (0 | (h = h + 4 | 0)););
							if (y = 3 & s) for (; z = (o + 288 | 0) + (c << 1) | 0, C = NA(P(d[16 + ((c << 2) + r | 0) >> 2] * P(4096))), h = P(p(C)) < P(2147483648) ? ~~C : -2147483648, a[z >> 1] = h, c = c + 1 | 0, (0 | y) != (0 | (D = D + 1 | 0)););
							if (!((0 | s) <= 0)) {
								if (h = 0, c = 0, s >>> 0 >= 4) for (L = -4 & s, D = r + 80 | 0, y = o + 320 | 0, z = 0; Q = y + (c << 1) | 0, C = NA(P(d[D + (c << 2) >> 2] * P(4096))), v = P(p(C)) < P(2147483648) ? ~~C : -2147483648, a[Q >> 1] = v, I = y + ((Q = 1 | c) << 1) | 0, C = NA(P(d[D + (Q << 2) >> 2] * P(4096))), v = P(p(C)) < P(2147483648) ? ~~C : -2147483648, a[I >> 1] = v, I = y + ((Q = 2 | c) << 1) | 0, C = NA(P(d[D + (Q << 2) >> 2] * P(4096))), v = P(p(C)) < P(2147483648) ? ~~C : -2147483648, a[I >> 1] = v, I = y + ((Q = 3 | c) << 1) | 0, C = NA(P(d[D + (Q << 2) >> 2] * P(4096))), v = P(p(C)) < P(2147483648) ? ~~C : -2147483648, a[I >> 1] = v, c = c + 4 | 0, (0 | L) != (0 | (z = z + 4 | 0)););
								if (s &= 3) for (; y = (c << 1) + o | 0, C = NA(P(d[80 + ((c << 2) + r | 0) >> 2] * P(4096))), D = P(p(C)) < P(2147483648) ? ~~C : -2147483648, a[y + 320 >> 1] = D, c = c + 1 | 0, (0 | s) != (0 | (h = h + 1 | 0)););
							}
						}
						if (!((0 | B) <= 0)) {
							if (D = 0, c = 0, B >>> 0 >= 4) for (Q = -4 & B, h = 0; v = (s = c << 2) + (y = o + 352 | 0) | 0, C = NA(P(d[r + s >> 2] * P(65536))), z = P(p(C)) < P(2147483648) ? ~~C : -2147483648, b[v >> 2] = z, v = (z = 4 | s) + y | 0, C = NA(P(d[r + z >> 2] * P(65536))), z = P(p(C)) < P(2147483648) ? ~~C : -2147483648, b[v >> 2] = z, v = (z = 8 | s) + y | 0, C = NA(P(d[r + z >> 2] * P(65536))), z = P(p(C)) < P(2147483648) ? ~~C : -2147483648, b[v >> 2] = z, y = (s |= 12) + y | 0, C = NA(P(d[r + s >> 2] * P(65536))), s = P(p(C)) < P(2147483648) ? ~~C : -2147483648, b[y >> 2] = s, c = c + 4 | 0, (0 | Q) != (0 | (h = h + 4 | 0)););
							if (h = 3 & B) for (; y = (B = c << 2) + (o + 352 | 0) | 0, C = NA(P(d[r + B >> 2] * P(65536))), s = P(p(C)) < P(2147483648) ? ~~C : -2147483648, b[y >> 2] = s, c = c + 1 | 0, (0 | h) != (0 | (D = D + 1 | 0)););
						}
						if (h = 0, h = 2 == k[A + 29 | 0] ? a[16456 + (n[A + 33 | 0] << 1) >> 1] : h, !((0 | (B = b[e + 4584 >> 2])) <= 0)) {
							if (z = 0, c = 0, B >>> 0 >= 4) for (Q = -4 & B, D = 0; v = (s = o + 368 | 0) + (c << 1) | 0, C = NA(d[(c << 2) + f >> 2]), y = P(p(C)) < P(2147483648) ? ~~C : -2147483648, a[v >> 1] = y, v = s + ((y = 1 | c) << 1) | 0, C = NA(d[(y << 2) + f >> 2]), y = P(p(C)) < P(2147483648) ? ~~C : -2147483648, a[v >> 1] = y, v = s + ((y = 2 | c) << 1) | 0, C = NA(d[(y << 2) + f >> 2]), y = P(p(C)) < P(2147483648) ? ~~C : -2147483648, a[v >> 1] = y, y = (y = s) + ((s = 3 | c) << 1) | 0, C = NA(d[(s << 2) + f >> 2]), s = P(p(C)) < P(2147483648) ? ~~C : -2147483648, a[y >> 1] = s, c = c + 4 | 0, (0 | Q) != (0 | (D = D + 4 | 0)););
							if (B &= 3) for (; D = (o + 368 | 0) + (c << 1) | 0, C = NA(d[(c << 2) + f >> 2]), s = P(p(C)) < P(2147483648) ? ~~C : -2147483648, a[D >> 1] = s, c = c + 1 | 0, (0 | B) != (0 | (z = z + 1 | 0)););
						}
						if (b[e + 4628 >> 2] <= 1 & b[e + 4672 >> 2] <= 0) {
							N = o + 368 | 0, z = t, ke = o + 288 | 0, ve = o + 240 | 0, we = o + 48 | 0, Be = o + 16 | 0, Ce = o + 32 | 0, Qe = o + 352 | 0, Ae = r + 228 | 0, de = r = S, b[(B = i) + 4340 >> 2] = n[A + 34 | 0], j = b[B + 4328 >> 2], i = k[A + 31 | 0], Q = A, D = n[A + 29 | 0], A = n[A + 30 | 0], t = b[e + 4584 >> 2], f = b[e + 4592 >> 2], S = c = W = de - (15 + ((r = t + f | 0) << 2) & -16) | 0, S = r = Y = c - (15 + (r << 1) & -16) | 0, y = e, v = b[e + 4588 >> 2], S = F = r - (15 + (v << 2) & -16) | 0, b[B + 4332 >> 2] = f, b[B + 4336 >> 2] = f;
							e: {
								r: {
									A: {
										i: {
											if ((0 | (e = b[e + 4580 >> 2])) > 0) {
												for (De = (he = 4 == (0 | i)) ? 3 : 1, ye = (r = a[(16448 + (D << 1 & -4) | 0) + (A << 1) >> 1]) - 80 | 0, L = r - 944 | 0, ie = B + 4224 | 0, R = B + 3900 | 0, i = w(T = u << 16 >> 16, r), Ie = 512 - (e = u >>> 1 | 0) | 0, ne = e - 512 | 0, fe = B + (f << 1) | 0, c = w(T, (D = r + 944 | 0) << 16 >> 16), I = w(T, 61865984 - (r << 16) >> 16), ce = h << 16 >> 16, Ee = (0 | u) < 2049, E = B + 3840 | 0;;) {
													if (U = b[(f = H << 2) + o >> 2], b[B + 4348 >> 2] = 0, Z = 1, G = ke + ((he | H >>> 1) << 5) | 0, 2 == (0 | (h = k[Q + 29 | 0])) && (h = 2, j = b[Ae + (H << 2) >> 2], !(H & De))) {
														if ((0 | (e = (A = b[y + 4592 >> 2]) - ((t = b[y + 4640 >> 2]) + j | 0) | 0)) <= 2) break i;
														mr(Y + ((e = e - 2 | 0) << 1) | 0, B + (e + w(v, H) << 1) | 0, G, A - e | 0, t), b[B + 4348 >> 2] = 1, b[B + 4332 >> 2] = b[y + 4592 >> 2], h = k[Q + 29 | 0], Z = 0;
													}
													if (t = b[(_ = f + Qe | 0) >> 2], A = m(s = (0 | t) <= 1 ? 1 : t), v = 0 - (w(e = (u = 536870911 / (0 | (M = (v = s << A - 1) >> 16)) | 0) << 16 >> 16, M) + (w(e, 65535 & v) >> 16) << 3) | 0, e = ((w(v, 1 + (u >> 15) >> 1) + (u << 16) | 0) + w(e, v >> 16) | 0) + (w(e, 65528 & v) >> 16) | 0, u = b[f + Ae >> 2], s >>> 0 <= 131071 ? (v = -2147483648 >> (A = A - 15 | 0), s = ((0 | e) > (0 | (s = 2147483647 >>> A | 0)) ? s : (0 | e) > (0 | v) ? e : v) << A) : s = e >> 15 - A, !((0 | (M = b[y + 4588 >> 2])) <= 0)) {
														if (e = (A = 1 + (s >> 4) | 0) << 15 >> 16, x = 1 + (A >> 16) >> 1, v = 0, 1 != (0 | M)) for (q = -2 & M, A = 0; K = (X = g[(v << 1) + N >> 1]) << 16 >> 16, b[F + (v << 2) >> 2] = (w(e, K >> 16) + w(x, K) | 0) + (w(e, X) >> 16), X = ($ = g[((K = 1 | v) << 1) + N >> 1]) << 16 >> 16, b[F + (K << 2) >> 2] = (w(e, X >> 16) + w(x, X) | 0) + (w(e, $) >> 16), v = v + 2 | 0, (0 | q) != (0 | (A = A + 2 | 0)););
														1 & M && ($ = F + (v << 2) | 0, v = (A = g[(v << 1) + N >> 1]) << 16 >> 16, b[$ >> 2] = (w(e, v >> 16) + w(v, x) | 0) + (w(e, A) >> 16));
													}
													if (!(Z || (s = H ? s : w(ce, s >> 16) + (w(ce, 65535 & s) >> 16) << 2, (0 | (v = (x = (Z = b[B + 4332 >> 2]) - u | 0) - 2 | 0)) >= (0 | Z) || (e = 65535 & s, A = s >> 16, 1 & u && (s = a[Y + (v << 1) >> 1], b[W + (v << 2) >> 2] = (w(s, e) >> 16) + w(A, s), v = x - 1 | 0), -1 == (0 | u))))) for (; s = a[Y + (v << 1) >> 1], b[W + (v << 2) >> 2] = (w(s, e) >> 16) + w(A, s), s = a[Y + ((x = v + 1 | 0) << 1) >> 1], b[W + (x << 2) >> 2] = w(A, s) + (w(e, s) >> 16), (0 | Z) != (0 | (v = v + 2 | 0)););
													if ((0 | (e = b[B + 4344 >> 2])) != (0 | t)) {
														if (A = e, v = A <<= (s = m((A ^ (e >>= 31)) - e | 0)) - 1, Z = m(((e = t >> 31) ^ t) - e | 0), t = dA(A = (w(e = 536870911 / ((t <<= Z - 1) >> 16) << 16 >> 16, 65535 & A) >> 16) + w(e, A >> 16) | 0, A >> 31, t, t >> 31), e = (A + w(e, (t = v - (-8 & ((536870911 & O) << 3 | t >>> 29)) | 0) >> 16) | 0) + (w(e, 65535 & t) >> 16) | 0, (0 | (A = s - Z | 0)) <= -14 ? (s = -2147483648 >> (A = -13 - A | 0), A = ((0 | e) > (0 | (t = 2147483647 >>> A | 0)) ? t : (0 | e) > (0 | s) ? e : s) << A) : A = A + 29 >>> 0 < 48 ? e >> A + 13 : 0, (0 | (e = b[y + 4592 >> 2])) > 0) for (t = 65535 & A, s = A >> 16, v = b[B + 4336 >> 2] - e | 0; e = (M = b[(Z = 1280 + (B + (v << 2) | 0) | 0) >> 2]) << 16 >> 16, b[Z >> 2] = (w(e, s) + (w(e, t) >> 16) | 0) + w(A, 1 + (M >> 15) >> 1), (0 | (v = v + 1 | 0)) < b[B + 4336 >> 2];);
														if (!(b[B + 4348 >> 2] | 2 != (0 | h) || (0 | (v = ((e = b[B + 4332 >> 2]) - u | 0) - 2 | 0)) >= (0 | e))) for (u = 65535 & A, s = A >> 16; t = (M = b[(Z = W + (v << 2) | 0) >> 2]) << 16 >> 16, b[Z >> 2] = (w(t, s) + (w(t, u) >> 16) | 0) + w(A, 1 + (M >> 15) >> 1), (0 | e) != (0 | (v = v + 1 | 0)););
														for (e = b[B + 4320 >> 2], v = w(u = e << 16 >> 16, t = 65535 & A) >> 16, s = u, u = A >> 16, b[B + 4320 >> 2] = (v + w(s, u) | 0) + w(A, 1 + (e >> 15) >> 1), s = (e = b[B + 4324 >> 2]) << 16 >> 16, b[B + 4324 >> 2] = ((w(s, t) >> 16) + w(s, u) | 0) + w(A, 1 + (e >> 15) >> 1), v = 0, e = 0; s = (M = b[(Z = 3840 + (B + (e << 2) | 0) | 0) >> 2]) << 16 >> 16, b[Z >> 2] = (w(s, u) + (w(t, s) >> 16) | 0) + w(A, 1 + (M >> 15) >> 1), 16 != (0 | (e = e + 1 | 0)););
														for (; e = (Z = b[(s = 4224 + (B + (v << 2) | 0) | 0) >> 2]) << 16 >> 16, b[s >> 2] = (w(e, u) + (w(e, t) >> 16) | 0) + w(A, 1 + (Z >> 15) >> 1), 24 != (0 | (v = v + 1 | 0)););
														b[B + 4344 >> 2] = b[_ >> 2], M = b[y + 4588 >> 2];
													}
													if ((0 | M) > 0) for (X = ve + w(H, 10) | 0, s = 0, re = (ee = 2 != (0 | h)) | (0 | j) > 0, $ = ((e = U >> 2) | U << 15) >> 16, te = (q = b[y + 4636 >> 2]) >> 1, ze = 1 & q, Ze = (Pe = b[y + 4640 >> 2]) >> 1, oe = (A = b[_ >> 2]) << 10 >> 16, Ge = (_ = we + w(H, 48) | 0) + ((t = q - 1 | 0) << 1) | 0, Ne = ie + (t << 2) | 0, We = 1 + (A >> 21) >> 1, be = (A = b[f + Ce >> 2]) >> 16, U = 1284 + (B + (b[B + 4336 >> 2] - j << 2) | 0) | 0, Z = 8 + (W + (b[B + 4332 >> 2] - j << 2) | 0) | 0, se = a[f + Be >> 1], V = A << 16 >> 16, v = b[B + 4340 >> 2], J = e << 16 >> 16, h = R;;) {
														if (b[B + 4340 >> 2] = w(v, 196314165) + 907633515, A = a[G >> 1], e = b[h >> 2], t = (Ze + w(A, e >> 16) | 0) + (w(A, 65535 & e) >> 16) | 0, A = a[G + 2 >> 1], e = b[h - 4 >> 2], t = (t + w(A, e >> 16) | 0) + (w(A, 65535 & e) >> 16) | 0, A = a[G + 4 >> 1], e = b[h - 8 >> 2], t = (t + w(A, e >> 16) | 0) + (w(A, 65535 & e) >> 16) | 0, A = a[G + 6 >> 1], e = b[h - 12 >> 2], t = (t + w(A, e >> 16) | 0) + (w(A, 65535 & e) >> 16) | 0, A = a[G + 8 >> 1], e = b[h - 16 >> 2], t = (t + w(A, e >> 16) | 0) + (w(A, 65535 & e) >> 16) | 0, A = a[G + 10 >> 1], e = b[h - 20 >> 2], t = (t + w(A, e >> 16) | 0) + (w(A, 65535 & e) >> 16) | 0, A = a[G + 12 >> 1], e = b[h - 24 >> 2], t = (t + w(A, e >> 16) | 0) + (w(A, 65535 & e) >> 16) | 0, A = a[G + 14 >> 1], e = b[h - 28 >> 2], t = (t + w(A, e >> 16) | 0) + (w(A, 65535 & e) >> 16) | 0, A = a[G + 16 >> 1], e = b[h - 32 >> 2], t = (t + w(A, e >> 16) | 0) + (w(A, 65535 & e) >> 16) | 0, A = a[G + 18 >> 1], e = b[h - 36 >> 2], x = (t + w(A, e >> 16) | 0) + (w(A, 65535 & e) >> 16) | 0, 16 == (0 | Pe) && (A = a[G + 20 >> 1], e = b[h - 40 >> 2], t = (w(A, e >> 16) + x | 0) + (w(A, 65535 & e) >> 16) | 0, A = a[G + 22 >> 1], e = b[h - 44 >> 2], t = (t + w(A, e >> 16) | 0) + (w(A, 65535 & e) >> 16) | 0, A = a[G + 24 >> 1], e = b[h - 48 >> 2], t = (t + w(A, e >> 16) | 0) + (w(A, 65535 & e) >> 16) | 0, A = a[G + 26 >> 1], e = b[h - 52 >> 2], t = (t + w(A, e >> 16) | 0) + (w(A, 65535 & e) >> 16) | 0, A = a[G + 28 >> 1], e = b[h - 56 >> 2], t = (t + w(A, e >> 16) | 0) + (w(A, 65535 & e) >> 16) | 0, A = a[G + 30 >> 1], e = b[h - 60 >> 2], x = (t + w(A, e >> 16) | 0) + (w(A, 65535 & e) >> 16) | 0), K = 0, ee || (A = a[X >> 1], e = b[Z >> 2], t = w(A, e >> 16) + (w(A, 65535 & e) >> 16) | 0, A = a[X + 2 >> 1], e = b[Z - 4 >> 2], t = (t + w(A, e >> 16) | 0) + (w(A, 65535 & e) >> 16) | 0, A = a[X + 4 >> 1], e = b[Z - 8 >> 2], t = (t + w(A, e >> 16) | 0) + (w(A, 65535 & e) >> 16) | 0, A = a[X + 6 >> 1], e = b[Z - 12 >> 2], t = (t + w(A, e >> 16) | 0) + (w(A, 65535 & e) >> 16) | 0, A = a[X + 8 >> 1], e = b[Z - 16 >> 2], K = 2 + ((t + w(A, e >> 16) | 0) + (w(A, 65535 & e) >> 16) | 0) | 0, Z = Z + 4 | 0), ze) break A;
														if (e = b[B + 4224 >> 2], A = b[B + 4324 >> 2], b[B + 4224 >> 2] = A, t = a[_ >> 1], t = (te + w(t, A >> 16) | 0) + (w(t, 65535 & A) >> 16) | 0, v = 2, (0 | q) >= 3) for (; f = b[(A = ie + ((u = v - 1 | 0) << 2) | 0) >> 2], b[A >> 2] = e, A = b[(ue = ie + (v << 2) | 0) >> 2], u = a[_ + (u << 1) >> 1], b[ue >> 2] = f, t = (w(u, e >> 16) + t | 0) + (w(u, 65535 & e) >> 16) | 0, e = a[_ + (v << 1) >> 1], t = (t + w(e, f >> 16) | 0) + (w(e, 65535 & f) >> 16) | 0, e = A, (0 | q) > (0 | (v = v + 2 | 0)););
														if (b[Ne >> 2] = e, !re) break r;
														f = 65535 & (A = b[B + 4320 >> 2]), A >>= 16, u = t, t = a[Ge >> 1], ue = ((w(f, se) >> 16) + w(A, se) | 0) + ((u + w(t, e >> 16) | 0) + (w(t, 65535 & e) >> 16) << 1) | 0, e = b[1276 + (B + (b[B + 4336 >> 2] << 2) | 0) >> 2], A = (x << 2) - (ue + (pe = ((w(A, be) + (w(f, be) >> 16) | 0) + w(V, e >> 16) | 0) + (w(V, 65535 & e) >> 16) | 0) | 0) | 0, (0 | j) > 0 ? ((0 | (e = (t = b[U - 8 >> 2]) + (f = b[U >> 2]) | 0)) >= 0 ? (f = (t = (t & f) >= 0) ? e >>> 16 | 0 : -32768, e = t ? e : -2147483648) : (f = (t = (t | f) >= 0) ? 32767 : e >> 16, e = t ? 2147483647 : e), t = w(f, J) + (w(J, 65535 & e) >> 16) | 0, e = b[U - 4 >> 2], v = ((A << 1) + K | 0) - ((t + w($, e >> 16) | 0) + (w($, 65535 & e) >> 16) << 1) >> 2, U = U + 4 | 0) : v = A >> 1;
														t: {
															f: {
																n: {
																	a: {
																		if (e = (le = b[F + (s << 2) >> 2]) - (v + 1 >> 1) | 0, e = u = (v = (0 | (e = (0 | (e = b[B + 4340 >> 2] < 0 ? 0 - e | 0 : e)) <= -31744 ? -31744 : e)) >= 30720 ? 30720 : e) - r | 0, !(Ee || (e = u - ne | 0, (0 | u) > (0 | ne)))) {
																			if ((0 | u) >= (0 | Ie)) break a;
																			e = u + ne | 0;
																		}
																		if ((0 | (u = e)) >= 1024) {
																			t = w(T, (e = ye + (-1024 & u) | 0) << 16 >> 16), A = w(T, (f = e + 1024 | 0) << 16 >> 16);
																			break t;
																		}
																		switch (e = r, f = D, t = i, A = c, 1 + (u >> 10) | 0) {
																			case 1: break t;
																			case 0: break n;
																			default: break f;
																		}
																	}
																	if (e = r, f = D, t = i, A = c, (0 | u) >= 0) break t;
																}
																e = L, f = r, t = I, A = i;
																break t;
															}
															f = 1104 + (e = r + (-1024 & u) | 0) | 0, A = w(T, -67108864 - (t = (e = e + 80 | 0) << 16) >> 16), t = w(T, 0 - t >> 16);
														}
														if (u = s + z | 0, Me = e, e = v - e << 16 >> 16, e = ((Te = A) + w(A = v - f << 16 >> 16, A) | 0) < (w(e, e) + t | 0) ? f : Me, n[0 | u] = 1 + (e >>> 9 | 0) >>> 1, e <<= 4, t = (K << 1) + (b[B + 4340 >> 2] < 0 ? 0 - e | 0 : e) | 0, A = (w(oe, (e = t + (x << 4) | 0) >> 16) + w(e, We) | 0) + (w(oe, 65534 & e) >> 16) | 0, a[(s << 1) + fe >> 1] = (0 | A) > 8388479 ? 32767 : (0 | A) < -8388736 ? -32768 : 1 + (A >>> 7 | 0) >>> 1 | 0, b[h + 4 >> 2] = e, A = (e = e - (le << 4) | 0) - (ue << 2) | 0, b[B + 4320 >> 2] = A, b[B + 4324 >> 2] = e, b[1280 + (B + (b[B + 4336 >> 2] << 2) | 0) >> 2] = A - (pe << 2), e = b[B + 4332 >> 2], b[W + (e << 2) >> 2] = t << 1, b[B + 4332 >> 2] = e + 1, b[B + 4336 >> 2] = b[B + 4336 >> 2] + 1, v = b[B + 4340 >> 2] + n[0 | u] | 0, b[B + 4340 >> 2] = v, h = h + 4 | 0, (0 | M) == (0 | (s = s + 1 | 0))) break;
													}
													if (t = b[4 + (A = 3896 + (e = B + (M << 2) | 0) | 0) >> 2], b[E + 56 >> 2] = b[A >> 2], b[E + 60 >> 2] = t, t = b[4 + (A = e + 3888 | 0) >> 2], b[E + 48 >> 2] = b[A >> 2], b[E + 52 >> 2] = t, t = b[4 + (A = e + 3880 | 0) >> 2], b[E + 40 >> 2] = b[A >> 2], b[E + 44 >> 2] = t, t = b[4 + (A = e + 3872 | 0) >> 2], b[E + 32 >> 2] = b[A >> 2], b[E + 36 >> 2] = t, t = b[4 + (A = e + 3864 | 0) >> 2], b[E + 24 >> 2] = b[A >> 2], b[E + 28 >> 2] = t, t = b[4 + (A = e + 3856 | 0) >> 2], b[E + 16 >> 2] = b[A >> 2], b[E + 20 >> 2] = t, t = b[4 + (A = e + 3848 | 0) >> 2], b[E + 8 >> 2] = b[A >> 2], b[E + 12 >> 2] = t, A = b[4 + (e = e + 3840 | 0) >> 2], b[E >> 2] = b[e >> 2], b[E + 4 >> 2] = A, z = z + (v = b[y + 4588 >> 2]) | 0, fe = (e = v << 1) + fe | 0, N = e + N | 0, !((0 | (e = b[y + 4580 >> 2])) > (0 | (H = H + 1 | 0)))) break;
												}
												f = b[y + 4592 >> 2], t = b[y + 4584 >> 2];
											}
											b[B + 4328 >> 2] = b[(Ae + (e << 2) | 0) - 4 >> 2], e = vr(B, B + (t << 1) | 0, f << 1) + 1280 | 0, vr(e, e + (b[y + 4584 >> 2] << 2) | 0, b[y + 4592 >> 2] << 2), S = de;
											break e;
										}
										Cr(10026, 4035, 146), l();
									}
									Cr(11018, 4035, 250), l();
								}
								Cr(6165, 4035, 258), l();
							}
						} else {
							if (y = A, fe = o + 368 | 0, f = t, Re = o + 288 | 0, Ve = o + 240 | 0, Xe = o + 48 | 0, xe = o + 16 | 0, Ye = o + 32 | 0, ve = o + 352 | 0, U = r + 228 | 0, z = u, u = 0, Q = 0, M = r = S - 176 | 0, S = r, x = b[(D = i) + 4328 >> 2], B = e, t = b[e + 4628 >> 2], A = e = r - (w(t, 1300) + 15 & -16) | 0, S = e, G = wr(e, 0, w(t, 1300)), (0 | t) > 0) for (i = D + 4224 | 0, r = D + 3840 | 0, c = b[1276 + (D + (b[B + 4592 >> 2] << 2) | 0) >> 2], s = b[D + 4324 >> 2], L = b[D + 4320 >> 2], R = k[y + 34 | 0]; e = G + w(u, 1300) | 0, b[e + 1296 >> 2] = 0, I = u + R & 3, b[e + 1292 >> 2] = I, b[e + 1288 >> 2] = I, b[e + 1284 >> 2] = s, b[e + 1280 >> 2] = L, b[e + 1024 >> 2] = c, I = b[r + 4 >> 2], b[e >> 2] = b[r >> 2], b[e + 4 >> 2] = I, I = b[r + 12 >> 2], b[e + 8 >> 2] = b[r + 8 >> 2], b[e + 12 >> 2] = I, I = b[r + 20 >> 2], b[e + 16 >> 2] = b[r + 16 >> 2], b[e + 20 >> 2] = I, I = b[r + 28 >> 2], b[e + 24 >> 2] = b[r + 24 >> 2], b[e + 28 >> 2] = I, I = b[r + 36 >> 2], b[e + 32 >> 2] = b[r + 32 >> 2], b[e + 36 >> 2] = I, I = b[r + 44 >> 2], b[e + 40 >> 2] = b[r + 40 >> 2], b[e + 44 >> 2] = I, I = b[r + 52 >> 2], b[e + 48 >> 2] = b[r + 48 >> 2], b[e + 52 >> 2] = I, I = b[r + 60 >> 2], b[e + 56 >> 2] = b[r + 56 >> 2], b[e + 60 >> 2] = I, Ke(e + 1184 | 0, i, 96), (0 | (u = u + 1 | 0)) != (0 | t););
							e = k[y + 29 | 0], r = n[y + 30 | 0], b[M + 172 >> 2] = 0, i = (16448 + (e << 24 >> 24 << 1 & -4) | 0) + (r << 1) | 0, H = (0 | (u = b[B + 4588 >> 2])) >= 40 ? 40 : u;
							e: if (2 != (0 | e)) (0 | x) <= 0 || (H = (0 | (e = x - 3 | 0)) > (0 | H) ? H : e);
							else {
								if ((0 | (e = b[B + 4580 >> 2])) <= 0) break e;
								if (r = 3 & e, e >>> 0 < 4) c = 0;
								else for (L = -4 & e, c = 0, s = 0; R = (0 | H) < (0 | (R = b[(e = c << 2) + U >> 2] - 3 | 0)) ? H : R, R = (0 | (I = b[U + (4 | e) >> 2] - 3 | 0)) > (0 | R) ? R : I, R = (0 | (I = b[U + (8 | e) >> 2] - 3 | 0)) > (0 | R) ? R : I, H = (0 | (e = b[U + (12 | e) >> 2] - 3 | 0)) > (0 | R) ? R : e, c = c + 4 | 0, (0 | L) != (0 | (s = s + 4 | 0)););
								if (!r) break e;
								for (; H = (0 | (e = b[U + (c << 2) >> 2] - 3 | 0)) > (0 | H) ? H : e, c = c + 1 | 0, (0 | r) != (0 | (Q = Q + 1 | 0)););
							}
							i = a[i >> 1], c = k[y + 31 | 0], r = (e = b[B + 4592 >> 2]) + b[B + 4584 >> 2] | 0, S = A = Ae = A - (15 + (r << 2) & -16) | 0, S = r = $ = A - (15 + (r << 1) & -16) | 0, S = oe = r - (15 + (u << 2) & -16) | 0, b[D + 4332 >> 2] = e, b[D + 4336 >> 2] = e, r = D + (e << 1) | 0;
							e: {
								r: {
									if ((0 | (s = b[B + 4580 >> 2])) > 0) {
										for (Se = (Fe = 4 == (0 | c)) ? 3 : 1, Be = h << 16 >> 16, A = 0;;) {
											if (N = b[(R = X << 2) + o >> 2], b[D + 4348 >> 2] = 0, s = 1, Z = ((X >>> 1 | Fe) << 5) + Re | 0, 2 == (0 | (L = k[y + 29 | 0])) && (L = 2, x = b[U + (X << 2) >> 2], !(X & Se))) {
												if (2 == (0 | X)) {
													if (e = 0, !((0 | (A = b[B + 4628 >> 2])) < 2)) {
														if (Q = 3 & (e = A - 1 | 0), u = b[G + 1296 >> 2], t = 0, c = 1, A - 2 >>> 0 < 3) e = 0;
														else for (E = -4 & e, e = 0, s = 0; h = G + w(c, 1300) | 0, L = b[h + 5196 >> 2], I = (0 | (v = b[h + 1296 >> 2])) < (0 | u), v = (0 | (j = b[h + 2596 >> 2])) < (0 | (u = I ? v : u)), u = (j = (0 | (u = (h = (0 | (W = b[h + 3896 >> 2])) < (0 | (u = v ? j : u))) ? W : u)) > (0 | L)) ? L : u, e = j ? c + 3 | 0 : h ? c + 2 | 0 : v ? c + 1 | 0 : I ? c : e, c = c + 4 | 0, (0 | E) != (0 | (s = s + 4 | 0)););
														if (Q) for (; u = (h = (0 | (s = b[1296 + (G + w(c, 1300) | 0) >> 2])) < (0 | u)) ? s : u, e = h ? c : e, c = c + 1 | 0, (0 | Q) != (0 | (t = t + 1 | 0)););
													}
													if (!((0 | A) <= 0)) {
														if (c = 0, 1 != (0 | A)) for (t = -2 & A, u = 0; (0 | e) != (0 | c) && (h = G + w(c, 1300) | 0, b[h + 1296 >> 2] = b[h + 1296 >> 2] + 134217727), (0 | (h = 1 | c)) != (0 | e) && (h = G + w(h, 1300) | 0, b[h + 1296 >> 2] = b[h + 1296 >> 2] + 134217727), c = c + 2 | 0, (0 | t) != (0 | (u = u + 2 | 0)););
														!(1 & A) | (0 | e) == (0 | c) || (A = G + w(c, 1300) | 0, b[A + 1296 >> 2] = b[A + 1296 >> 2] + 134217727);
													}
													if ((0 | H) <= 0) A = 0;
													else for (s = b[M + 172 >> 2] + H | 0, A = 0, c = 0; t = c - H | 0, s = (0 | (u = (s - 1 | 0) % 40 | 0)) < 0 ? u + 40 | 0 : u, u = (G + w(e, 1300) | 0) + (s << 2) | 0, n[t + f | 0] = 1 + (b[u + 544 >> 2] >>> 9 | 0) >>> 1, L = (Q = b[ve + 4 >> 2]) << 16 >> 16, h = b[u + 704 >> 2], h = ((w(L, 65535 & h) >> 16) + w(L, h >> 16) | 0) + w(h, 1 + (Q >> 15) >> 1) | 0, a[(t << 1) + r >> 1] = (0 | h) > 536862719 ? 32767 : (0 | h) < -536879104 ? -32768 : 1 + (h >>> 13 | 0) >>> 1 | 0, b[1280 + (D + (t + b[D + 4336 >> 2] << 2) | 0) >> 2] = b[u + 1024 >> 2], (0 | H) != (0 | (c = c + 1 | 0)););
												}
												if ((0 | (e = (t = b[B + 4592 >> 2]) - ((u = b[B + 4640 >> 2]) + x | 0) | 0)) <= 2) break r;
												mr($ + ((e = e - 2 | 0) << 1) | 0, D + (e + w(b[B + 4588 >> 2], X) << 1) | 0, Z, t - e | 0, u), e = b[B + 4592 >> 2], b[D + 4348 >> 2] = 1, b[D + 4332 >> 2] = e, L = k[y + 29 | 0], s = 0;
											}
											if (t = b[(E = R + ve | 0) >> 2], u = m(c = (0 | t) <= 1 ? 1 : t), Q = 0 - (w(e = (h = 536870911 / (0 | (I = (Q = c << u - 1) >> 16)) | 0) << 16 >> 16, I) + (w(e, 65535 & Q) >> 16) << 3) | 0, e = ((w(Q, 1 + (h >> 15) >> 1) + (h << 16) | 0) + w(e, Q >> 16) | 0) + (w(e, 65528 & Q) >> 16) | 0, I = b[R + U >> 2], j = b[B + 4628 >> 2], c >>> 0 <= 131071 ? (h = -2147483648 >> (u = u - 15 | 0), u = ((0 | e) > (0 | (c = 2147483647 >>> u | 0)) ? c : (0 | e) > (0 | h) ? e : h) << u) : u = e >> 15 - u, !((0 | (e = b[B + 4588 >> 2])) <= 0)) {
												if (h = (c = 1 + (u >> 4) | 0) << 15 >> 16, v = 1 + (c >> 16) >> 1, c = 0, 1 != (0 | e)) for (T = -2 & e, Q = 0; Y = (W = g[(c << 1) + fe >> 1]) << 16 >> 16, b[oe + (c << 2) >> 2] = (w(h, Y >> 16) + w(v, Y) | 0) + (w(h, W) >> 16), W = (F = g[((Y = 1 | c) << 1) + fe >> 1]) << 16 >> 16, b[oe + (Y << 2) >> 2] = (w(h, W >> 16) + w(v, W) | 0) + (w(h, F) >> 16), c = c + 2 | 0, (0 | T) != (0 | (Q = Q + 2 | 0)););
												1 & e && (W = oe + (c << 2) | 0, Q = (c = g[(c << 1) + fe >> 1]) << 16 >> 16, b[W >> 2] = (w(h, Q >> 16) + w(v, Q) | 0) + (w(c, h) >> 16));
											}
											if (!(s || (u = X ? u : w(Be, u >> 16) + (w(Be, 65535 & u) >> 16) << 2, (0 | (c = (Q = (s = b[D + 4332 >> 2]) - I | 0) - 2 | 0)) >= (0 | s) || (h = 65535 & u, u >>= 16, 1 & I && (v = Ae + (c << 2) | 0, c = a[$ + (c << 1) >> 1], b[v >> 2] = (w(c, h) >> 16) + w(c, u), c = Q - 1 | 0), -1 == (0 | I))))) for (; Q = a[$ + (c << 1) >> 1], b[Ae + (c << 2) >> 2] = (w(Q, h) >> 16) + w(u, Q), Q = a[$ + ((v = c + 1 | 0) << 1) >> 1], b[Ae + (v << 2) >> 2] = w(u, Q) + (w(h, Q) >> 16), (0 | s) != (0 | (c = c + 2 | 0)););
											if ((0 | (u = b[D + 4344 >> 2])) != (0 | t)) {
												if (h = u <<= (c = m(((e = u >> 31) ^ u) - e | 0)) - 1, s = m(((e = t >> 31) ^ t) - e | 0), t = dA(u = (w(e = 536870911 / ((t <<= s - 1) >> 16) << 16 >> 16, 65535 & u) >> 16) + w(e, u >> 16) | 0, u >> 31, t, t >> 31), e = (u + w(e, (t = h - (-8 & ((536870911 & O) << 3 | t >>> 29)) | 0) >> 16) | 0) + (w(e, 65535 & t) >> 16) | 0, (0 | (t = c - s | 0)) <= -14 ? (c = -2147483648 >> (t = -13 - t | 0), t = ((0 | e) > (0 | (u = 2147483647 >>> t | 0)) ? u : (0 | e) > (0 | c) ? e : c) << t) : t = t + 29 >>> 0 < 48 ? e >> t + 13 : 0, (0 | (e = b[B + 4592 >> 2])) > 0) for (c = 65535 & t, h = t >> 16, e = b[D + 4336 >> 2] - e | 0; u = (Q = b[(s = 1280 + (D + (e << 2) | 0) | 0) >> 2]) << 16 >> 16, b[s >> 2] = (w(u, h) + (w(c, u) >> 16) | 0) + w(t, 1 + (Q >> 15) >> 1), (0 | (e = e + 1 | 0)) < b[D + 4336 >> 2];);
												if (!(b[D + 4348 >> 2] | 2 != (0 | L) || (0 | (e = ((u = b[D + 4332 >> 2]) - I | 0) - 2 | 0)) >= (0 | (c = u - H | 0)))) for (h = 65535 & t, s = t >> 16; u = (I = b[(Q = Ae + (e << 2) | 0) >> 2]) << 16 >> 16, b[Q >> 2] = (w(s, u) + (w(u, h) >> 16) | 0) + w(t, 1 + (I >> 15) >> 1), (0 | c) != (0 | (e = e + 1 | 0)););
												if ((0 | j) > 0) for (u = 65535 & t, c = t >> 16, e = 0;;) {
													for (h = G + w(e, 1300) | 0, s = (Q = b[h + 1280 >> 2]) << 16 >> 16, b[h + 1280 >> 2] = (w(c, s) + (w(s, u) >> 16) | 0) + w(t, 1 + (Q >> 15) >> 1), Q = (s = b[h + 1284 >> 2]) << 16 >> 16, b[h + 1284 >> 2] = ((w(Q, u) >> 16) + w(c, Q) | 0) + w(t, 1 + (s >> 15) >> 1), s = 0; Q = (v = b[(I = h + (s << 2) | 0) >> 2]) << 16 >> 16, b[I >> 2] = (w(c, Q) + (w(u, Q) >> 16) | 0) + w(t, 1 + (v >> 15) >> 1), Q = 0, 16 != (0 | (s = s + 1 | 0)););
													for (s = 0; I = (W = b[(v = 1184 + (h + (s << 2) | 0) | 0) >> 2]) << 16 >> 16, b[v >> 2] = (w(c, I) + (w(u, I) >> 16) | 0) + w(t, 1 + (W >> 15) >> 1), 24 != (0 | (s = s + 1 | 0)););
													for (; I = (v = b[864 + (s = h + (Q << 2) | 0) >> 2]) << 16 >> 16, b[s + 864 >> 2] = (w(c, I) + (w(u, I) >> 16) | 0) + w(t, 1 + (v >> 15) >> 1), s = (v = b[(I = s + 1024 | 0) >> 2]) << 16 >> 16, b[I >> 2] = (w(c, s) + (w(s, u) >> 16) | 0) + w(t, 1 + (v >> 15) >> 1), 40 != (0 | (Q = Q + 1 | 0)););
													if ((0 | j) == (0 | (e = e + 1 | 0))) break;
												}
												b[D + 4344 >> 2] = b[E >> 2], j = b[B + 4628 >> 2], t = b[E >> 2], e = b[B + 4588 >> 2];
											}
											E = L << 24 >> 24, Q = f, L = r, ne = w(X, 10) + Ve | 0, be = w(X, 48) + Xe | 0, r = N << 15 & -65536 | N >> 2, N = b[R + xe >> 2], s = b[R + Ye >> 2], h = e, R = A, _ = b[B + 4636 >> 2], Ce = b[B + 4640 >> 2], e = b[B + 4672 >> 2], K = 0, Te = A = S;
											A: {
												i: {
													if ((0 | j) > 0) {
														if (W = A - (w(j, 56) + 15 & -16) | 0, S = W, (0 | h) > 0) for (Oe = t >> 6, Ue = -2 & j, Je = 1 & j, Qe = j - 2 | 0, qe = i - 80 | 0, I = i - 944 | 0, de = s >> 16, _e = _ >> 1, $e = 1 & _, er = Ce >> 1, he = r >> 16, rr = -2 & (se = j - 1 | 0), Ar = 1 & se, ir = -4 & se, De = 3 & se, f = w(ie = z << 16 >> 16, i << 16 >> 16), tr = 512 - (A = z >>> 1 | 0) | 0, we = A - 512 | 0, c = w(ie, (u = i + 944 | 0) << 16 >> 16), fr = be + ((He = _ - 1 | 0) << 1) | 0, v = w(ie, 61865984 - (i << 16) >> 16), ce = 1284 + (D + (b[D + 4336 >> 2] - x << 2) | 0) | 0, q = 8 + (Ae + (b[D + 4332 >> 2] - x << 2) | 0) | 0, ye = s << 16 >> 16, Ie = N << 16 >> 16, Y = e << 16 >> 16, Ee = r << 16 >> 16, nr = 2 != (0 | E), ar = (0 | z) < 2049, or = (0 | R) > 0;;) {
															for (nr ? V = 0 : (r = a[ne >> 1], e = b[q >> 2], A = w(r, e >> 16) + (w(r, 65535 & e) >> 16) | 0, r = a[ne + 2 >> 1], e = b[q - 4 >> 2], A = (A + w(r, e >> 16) | 0) + (w(r, 65535 & e) >> 16) | 0, r = a[ne + 4 >> 1], e = b[q - 8 >> 2], A = (A + w(r, e >> 16) | 0) + (w(r, 65535 & e) >> 16) | 0, r = a[ne + 6 >> 1], e = b[q - 12 >> 2], A = (A + w(r, e >> 16) | 0) + (w(r, 65535 & e) >> 16) | 0, r = a[ne + 8 >> 1], e = b[q - 16 >> 2], V = 4 + ((A + w(r, e >> 16) | 0) + (w(r, 65535 & e) >> 16) << 1) | 0, q = q + 4 | 0), J = 0, (0 | x) <= 0 ? ee = 0 : ((0 | (e = (r = b[ce - 8 >> 2]) + (A = b[ce >> 2]) | 0)) >= 0 ? (t = (r = (r & A) >= 0) ? e >>> 16 | 0 : -32768, e = r ? e : -2147483648) : (t = (r = (r | A) >= 0) ? 32767 : e >> 16, e = r ? 2147483647 : e), r = w(t, Ee) + (w(Ee, 65535 & e) >> 16) | 0, e = b[ce - 4 >> 2], ee = V - ((r + w(he, e >> 16) | 0) + (w(he, 65535 & e) >> 16) << 2) | 0, ce = ce + 4 | 0), sr = (ke = K << 2) + oe | 0, cr = 60 + (Le = G + ke | 0) | 0, re = a[Z + 18 >> 1], te = a[Z + 16 >> 1], ze = a[Z + 14 >> 1], Pe = a[Z + 12 >> 1], Ze = a[Z + 10 >> 1], Ge = a[Z + 8 >> 1], Ne = a[Z + 6 >> 1], We = a[Z + 4 >> 1], ue = a[Z + 2 >> 1], pe = a[Z >> 1];;) {
																if (e = w(J, 1300), b[1288 + (T = e + G | 0) >> 2] = w(b[T + 1288 >> 2], 196314165) + 907633515, r = b[(e = e + cr | 0) >> 2], A = (w(pe, r >> 16) + er | 0) + (w(pe, 65535 & r) >> 16) | 0, r = b[e - 4 >> 2], A = (A + w(ue, r >> 16) | 0) + (w(ue, 65535 & r) >> 16) | 0, r = b[e - 8 >> 2], A = (A + w(We, r >> 16) | 0) + (w(We, 65535 & r) >> 16) | 0, r = b[e - 12 >> 2], A = (A + w(Ne, r >> 16) | 0) + (w(Ne, 65535 & r) >> 16) | 0, r = b[e - 16 >> 2], A = (A + w(Ge, r >> 16) | 0) + (w(Ge, 65535 & r) >> 16) | 0, r = b[e - 20 >> 2], A = (A + w(Ze, r >> 16) | 0) + (w(Ze, 65535 & r) >> 16) | 0, r = b[e - 24 >> 2], A = (A + w(Pe, r >> 16) | 0) + (w(Pe, 65535 & r) >> 16) | 0, r = b[e - 28 >> 2], A = (A + w(ze, r >> 16) | 0) + (w(ze, 65535 & r) >> 16) | 0, r = b[e - 32 >> 2], A = (A + w(te, r >> 16) | 0) + (w(te, 65535 & r) >> 16) | 0, r = b[e - 36 >> 2], A = (A + w(re, r >> 16) | 0) + (w(re, 65535 & r) >> 16) | 0, 16 == (0 | Ce) && (t = A, A = a[Z + 20 >> 1], r = b[e - 40 >> 2], t = (t + w(A, r >> 16) | 0) + (w(A, 65535 & r) >> 16) | 0, A = a[Z + 22 >> 1], r = b[e - 44 >> 2], t = (t + w(A, r >> 16) | 0) + (w(A, 65535 & r) >> 16) | 0, A = a[Z + 24 >> 1], r = b[e - 48 >> 2], t = (t + w(A, r >> 16) | 0) + (w(A, 65535 & r) >> 16) | 0, A = a[Z + 26 >> 1], r = b[e - 52 >> 2], t = (t + w(A, r >> 16) | 0) + (w(A, 65535 & r) >> 16) | 0, A = a[Z + 28 >> 1], r = b[e - 56 >> 2], A = (t + w(A, r >> 16) | 0) + (w(A, 65535 & r) >> 16) | 0, r = a[Z + 30 >> 1], e = b[e - 60 >> 2], A = (A + w(r, e >> 16) | 0) + (w(r, 65535 & e) >> 16) | 0), $e) break i;
																if (r = b[T + 1184 >> 2], e = (b[T + 1284 >> 2] + w(Y, r >> 16) | 0) + (w(Y, 65535 & r) >> 16) | 0, b[T + 1184 >> 2] = e, t = a[be >> 1], N = (w(t, e >> 16) + _e | 0) + (w(t, 65535 & e) >> 16) | 0, e = b[T + 1188 >> 2] - e | 0, s = (r + w(Y, e >> 16) | 0) + (w(Y, 65535 & e) >> 16) | 0, t = 2, (0 | _) >= 3) for (; le = b[(F = (e = T + 1184 | 0) + ((E = t - 1 | 0) << 2) | 0) >> 2], r = b[(ae = (ge = t << 2) + e | 0) >> 2], b[F >> 2] = s, F = b[e + (4 | ge) >> 2], E = a[be + (E << 1) >> 1], e = (le + w(Y, (e = r - s | 0) >> 16) | 0) + (w(Y, 65535 & e) >> 16) | 0, b[ae >> 2] = e, N = (w(E, s >> 16) + N | 0) + (w(E, 65535 & s) >> 16) | 0, s = a[be + (t << 1) >> 1], N = (N + w(s, e >> 16) | 0) + (w(s, 65535 & e) >> 16) | 0, s = (r + w(Y, (e = F - e | 0) >> 16) | 0) + (w(Y, 65535 & e) >> 16) | 0, (0 | _) > (0 | (t = t + 2 | 0)););
																t = T + 1288 | 0, b[1184 + (T + (He << 2) | 0) >> 2] = s, E = W + w(J, 56) | 0;
																t: {
																	f: {
																		n: {
																			a: {
																				if (Me = b[sr >> 2], r = (le = A << 4) + ee | 0, A = 65535 & (e = b[T + 1280 >> 2]), e >>= 16, je = b[M + 172 >> 2], F = b[1024 + (T + (je << 2) | 0) >> 2], F = (((w(A, de) >> 16) + w(e, de) | 0) + w(ye, F >> 16) | 0) + (w(ye, 65535 & F) >> 16) << 2, me = N, N = a[fr >> 1], e = Me - (1 + ((((-1 ^ ((A = (0 | (s = r - (e = (0 | (e = F + (N = ((me + w(N, s >> 16) | 0) + (w(N, 65535 & s) >> 16) << 3) + (w(e, Ie) + (w(A, Ie) >> 16) << 2) | 0) | 0)) >= 0 ? (N & F) < 0 ? -2147483648 : e : (N | F) >= 0 ? 2147483647 : e) | 0)) >= 0) ? e : r)) & (A ? r : e)) < 0 ? A ? -2147483648 : 2147483640 : s) >> 3) >> 1) | 0, e = s = (ae = (0 | (e = (0 | (e = (ge = b[t >> 2] < 0) ? 0 - e | 0 : e)) <= -31744 ? -31744 : e)) >= 30720 ? 30720 : e) - i | 0, !(ar || (e = s - we | 0, (0 | s) > (0 | we)))) {
																					if ((0 | s) >= (0 | tr)) break a;
																					e = s + we | 0;
																				}
																				if ((0 | (s = e)) >= 1024) {
																					A = w(ie, (e = (-1024 & s) + qe | 0) << 16 >> 16), r = w(ie, (t = e + 1024 | 0) << 16 >> 16);
																					break t;
																				}
																				switch (A = f, r = c, e = i, t = u, 1 + (s >> 10) | 0) {
																					case 1: break t;
																					case 0: break n;
																					default: break f;
																				}
																			}
																			if (A = f, r = c, e = i, t = u, (0 | s) >= 0) break t;
																		}
																		A = v, r = f, e = I, t = i;
																		break t;
																	}
																	t = 1104 + (e = i + (-1024 & s) | 0) | 0, r = w(ie, -67108864 - (A = (e = e + 80 | 0) << 16) >> 16), A = w(ie, 0 - A >> 16);
																}
																if (s = b[T + 1296 >> 2], ae = (T = (0 | (A = (me = A) + w(A = ae - e << 16 >> 16, A) >> 10)) < (0 | (r = (me = r) + w(r = ae - t << 16 >> 16, r) >> 10))) ? t : e, b[E + 28 >> 2] = ae, e = T ? e : t, b[E >> 2] = e, b[E + 32 >> 2] = s + ((0 | r) < (0 | A) ? A : r), b[E + 4 >> 2] = s + (T ? A : r), e <<= 4, e = (ge ? 0 - e | 0 : e) + V | 0, b[E + 24 >> 2] = e, r = ae << 4, r = (ge ? 0 - r | 0 : r) + V | 0, b[E + 52 >> 2] = r, e = e + le | 0, b[E + 8 >> 2] = e, r = r + le | 0, b[E + 36 >> 2] = r, A = (A = e) - (e = Me << 4) | 0, b[E + 16 >> 2] = A, r = r - e | 0, b[E + 44 >> 2] = r, e = A - N | 0, b[E + 12 >> 2] = e, r = r - N | 0, b[E + 40 >> 2] = r, t = (0 | (A = e - F | 0)) >= 0, b[E + 20 >> 2] = ((-1 ^ (t ? F : e)) & (t ? e : F)) < 0 ? A >> 31 ^ -2147483648 : A, A = (0 | (e = r - F | 0)) >= 0, b[E + 48 >> 2] = ((-1 ^ (A ? F : r)) & (A ? r : F)) < 0 ? e >> 31 ^ -2147483648 : e, (0 | (J = J + 1 | 0)) == (0 | j)) break;
															}
															if (t = 0, e = (0 | (e = (je - 1 | 0) % 40 | 0)) < 0 ? e + 40 | 0 : e, b[M + 172 >> 2] = e, ee = (e + H | 0) % 40 | 0, E = 0, !(re = j >>> 0 < 2)) {
																if (e = b[W + 4 >> 2], N = 0, s = 1, r = 0, Qe >>> 0 >= 3) for (; A = W + w(s, 56) | 0, T = b[A + 172 >> 2], F = (0 | (V = b[A + 4 >> 2])) < (0 | e), V = (0 | (J = b[A + 60 >> 2])) < (0 | (e = F ? V : e)), e = (J = (0 | (e = (A = (0 | (te = b[A + 116 >> 2])) < (0 | (e = V ? J : e))) ? te : e)) > (0 | T)) ? T : e, E = J ? s + 3 | 0 : A ? s + 2 | 0 : V ? s + 1 | 0 : F ? s : E, s = s + 4 | 0, (0 | ir) != (0 | (r = r + 4 | 0)););
																if (De) for (; e = (r = (0 | (A = b[4 + (W + w(s, 56) | 0) >> 2])) < (0 | e)) ? A : e, E = r ? s : E, s = s + 1 | 0, (0 | De) != (0 | (N = N + 1 | 0)););
															}
															if (F = (T = ee << 2) + (G + w(E, 1300) | 0) | 0, e = b[F + 384 >> 2], E = 0, se) for (; (0 | e) != b[384 + (T + (G + w(t, 1300) | 0) | 0) >> 2] && (r = W + w(t, 56) | 0, b[r + 4 >> 2] = b[r + 4 >> 2] + 134217727, b[r + 32 >> 2] = b[r + 32 >> 2] + 134217727), (0 | e) != b[384 + (T + (G + w(r = 1 | t, 1300) | 0) | 0) >> 2] && (r = W + w(r, 56) | 0, b[r + 4 >> 2] = b[r + 4 >> 2] + 134217727, b[r + 32 >> 2] = b[r + 32 >> 2] + 134217727), t = t + 2 | 0, (0 | Ue) != (0 | (E = E + 2 | 0)););
															if (!Je | (0 | e) == b[384 + (T + (G + w(t, 1300) | 0) | 0) >> 2] || (e = W + w(t, 56) | 0, b[e + 4 >> 2] = b[e + 4 >> 2] + 134217727, b[e + 32 >> 2] = b[e + 32 >> 2] + 134217727), E = b[W + 32 >> 2], t = b[W + 4 >> 2], N = 0, re) r = 0;
															else {
																if (r = 0, s = 1, A = 0, Qe) for (; e = W + w(s, 56) | 0, V = b[e + 60 >> 2], t = (ee = (0 | (t = (J = (0 | (ee = b[e + 4 >> 2])) > (0 | t)) ? ee : t)) < (0 | V)) ? V : t, V = (0 | (re = b[e + 32 >> 2])) < (0 | E), E = (e = (0 | (te = b[e + 88 >> 2])) < (0 | (E = V ? re : E))) ? te : E, re = s + 1 | 0, N = ee ? re : J ? s : N, r = e ? re : V ? s : r, s = s + 2 | 0, (0 | rr) != (0 | (A = A + 2 | 0)););
																Ar && (A = W + w(s, 56) | 0, t = (e = (0 | (V = b[A + 4 >> 2])) > (0 | t)) ? V : t, E = (A = (0 | (V = b[A + 32 >> 2])) < (0 | E)) ? V : E, N = e ? s : N, r = A ? s : r);
															}
															for ((0 | t) > (0 | E) && (Ke(ke + (G + w(N, 1300) | 0) | 0, ke + (G + w(r, 1300) | 0) | 0, 1300 - ke | 0), e = W + w(N, 56) | 0, r = W + w(r, 56) | 0, b[e + 24 >> 2] = b[r + 52 >> 2], A = b[r + 48 >> 2], b[e + 16 >> 2] = b[r + 44 >> 2], b[e + 20 >> 2] = A, A = b[r + 40 >> 2], b[e + 8 >> 2] = b[r + 36 >> 2], b[e + 12 >> 2] = A, A = b[r + 32 >> 2], b[e >> 2] = b[r + 28 >> 2], b[e + 4 >> 2] = A), !or & (0 | H) > (0 | K) || (n[(e = K - H | 0) + Q | 0] = 1 + (b[F + 544 >> 2] >>> 9 | 0) >>> 1, t = L + (e << 1) | 0, A = (r = b[T + M >> 2]) << 16 >> 16, e = b[F + 704 >> 2], e = ((w(A, 65535 & e) >> 16) + w(A, e >> 16) | 0) + w(e, 1 + (r >> 15) >> 1) | 0, a[t >> 1] = (0 | e) > 8388479 ? 32767 : (0 | e) < -8388736 ? -32768 : 1 + (e >>> 7 | 0) >>> 1 | 0, b[1280 + (D + (b[D + 4336 >> 2] - H << 2) | 0) >> 2] = b[F + 1024 >> 2], b[Ae + (b[D + 4332 >> 2] - H << 2) >> 2] = b[F + 864 >> 2]), b[D + 4336 >> 2] = b[D + 4336 >> 2] + 1, b[D + 4332 >> 2] = b[D + 4332 >> 2] + 1, t = Le - -64 | 0, e = 0; r = (s = w(e, 1300)) + G | 0, A = W + w(e, 56) | 0, b[r + 1280 >> 2] = b[A + 12 >> 2], b[r + 1284 >> 2] = b[A + 16 >> 2], N = t + s | 0, s = b[A + 8 >> 2], b[N >> 2] = s, b[704 + (r + (b[M + 172 >> 2] << 2) | 0) >> 2] = s, s = b[A >> 2], b[544 + (r + (b[M + 172 >> 2] << 2) | 0) >> 2] = s, b[864 + (r + (b[M + 172 >> 2] << 2) | 0) >> 2] = b[A + 24 >> 2] << 1, b[1024 + (r + (b[M + 172 >> 2] << 2) | 0) >> 2] = b[A + 20 >> 2], s = b[r + 1288 >> 2] + (1 + (s >> 9) >> 1) | 0, b[r + 1288 >> 2] = s, b[384 + (r + (b[M + 172 >> 2] << 2) | 0) >> 2] = s, b[r + 1296 >> 2] = b[A + 4 >> 2], (0 | j) != (0 | (e = e + 1 | 0)););
															if (b[M + (b[M + 172 >> 2] << 2) >> 2] = Oe, (0 | h) == (0 | (K = K + 1 | 0))) break;
														}
														if (E = 0, f = 0, j >>> 0 >= 4) for (u = -4 & j, t = 0; e = G + w(f, 1300) | 0, c = b[4 + (r = e + (A = h << 2) | 0) >> 2], b[e >> 2] = b[r >> 2], b[e + 4 >> 2] = c, c = b[r + 60 >> 2], b[e + 56 >> 2] = b[r + 56 >> 2], b[e + 60 >> 2] = c, c = b[r + 52 >> 2], b[e + 48 >> 2] = b[r + 48 >> 2], b[e + 52 >> 2] = c, c = b[r + 44 >> 2], b[e + 40 >> 2] = b[r + 40 >> 2], b[e + 44 >> 2] = c, c = b[r + 36 >> 2], b[e + 32 >> 2] = b[r + 32 >> 2], b[e + 36 >> 2] = c, c = b[r + 28 >> 2], b[e + 24 >> 2] = b[r + 24 >> 2], b[e + 28 >> 2] = c, c = b[r + 20 >> 2], b[e + 16 >> 2] = b[r + 16 >> 2], b[e + 20 >> 2] = c, c = b[r + 12 >> 2], b[e + 8 >> 2] = b[r + 8 >> 2], b[e + 12 >> 2] = c, e = G + w(1 | f, 1300) | 0, c = b[60 + (r = e + A | 0) >> 2], b[e + 56 >> 2] = b[r + 56 >> 2], b[e + 60 >> 2] = c, c = b[r + 52 >> 2], b[e + 48 >> 2] = b[r + 48 >> 2], b[e + 52 >> 2] = c, c = b[r + 44 >> 2], b[e + 40 >> 2] = b[r + 40 >> 2], b[e + 44 >> 2] = c, c = b[r + 36 >> 2], b[e + 32 >> 2] = b[r + 32 >> 2], b[e + 36 >> 2] = c, c = b[r + 28 >> 2], b[e + 24 >> 2] = b[r + 24 >> 2], b[e + 28 >> 2] = c, c = b[r + 20 >> 2], b[e + 16 >> 2] = b[r + 16 >> 2], b[e + 20 >> 2] = c, c = b[r + 12 >> 2], b[e + 8 >> 2] = b[r + 8 >> 2], b[e + 12 >> 2] = c, c = b[r + 4 >> 2], b[e >> 2] = b[r >> 2], b[e + 4 >> 2] = c, e = G + w(2 | f, 1300) | 0, c = b[60 + (r = e + A | 0) >> 2], b[e + 56 >> 2] = b[r + 56 >> 2], b[e + 60 >> 2] = c, c = b[r + 52 >> 2], b[e + 48 >> 2] = b[r + 48 >> 2], b[e + 52 >> 2] = c, c = b[r + 44 >> 2], b[e + 40 >> 2] = b[r + 40 >> 2], b[e + 44 >> 2] = c, c = b[r + 36 >> 2], b[e + 32 >> 2] = b[r + 32 >> 2], b[e + 36 >> 2] = c, c = b[r + 28 >> 2], b[e + 24 >> 2] = b[r + 24 >> 2], b[e + 28 >> 2] = c, c = b[r + 20 >> 2], b[e + 16 >> 2] = b[r + 16 >> 2], b[e + 20 >> 2] = c, c = b[r + 12 >> 2], b[e + 8 >> 2] = b[r + 8 >> 2], b[e + 12 >> 2] = c, c = b[r + 4 >> 2], b[e >> 2] = b[r >> 2], b[e + 4 >> 2] = c, e = G + w(3 | f, 1300) | 0, A = b[60 + (r = e + A | 0) >> 2], b[e + 56 >> 2] = b[r + 56 >> 2], b[e + 60 >> 2] = A, A = b[r + 52 >> 2], b[e + 48 >> 2] = b[r + 48 >> 2], b[e + 52 >> 2] = A, A = b[r + 44 >> 2], b[e + 40 >> 2] = b[r + 40 >> 2], b[e + 44 >> 2] = A, A = b[r + 36 >> 2], b[e + 32 >> 2] = b[r + 32 >> 2], b[e + 36 >> 2] = A, A = b[r + 28 >> 2], b[e + 24 >> 2] = b[r + 24 >> 2], b[e + 28 >> 2] = A, A = b[r + 20 >> 2], b[e + 16 >> 2] = b[r + 16 >> 2], b[e + 20 >> 2] = A, A = b[r + 12 >> 2], b[e + 8 >> 2] = b[r + 8 >> 2], b[e + 12 >> 2] = A, A = b[r + 4 >> 2], b[e >> 2] = b[r >> 2], b[e + 4 >> 2] = A, f = f + 4 | 0, (0 | u) != (0 | (t = t + 4 | 0)););
														if (A = 3 & j) for (t = h << 2; e = G + w(f, 1300) | 0, u = b[4 + (r = e + t | 0) >> 2], b[e >> 2] = b[r >> 2], b[e + 4 >> 2] = u, u = b[r + 60 >> 2], b[e + 56 >> 2] = b[r + 56 >> 2], b[e + 60 >> 2] = u, u = b[r + 52 >> 2], b[e + 48 >> 2] = b[r + 48 >> 2], b[e + 52 >> 2] = u, u = b[r + 44 >> 2], b[e + 40 >> 2] = b[r + 40 >> 2], b[e + 44 >> 2] = u, u = b[r + 36 >> 2], b[e + 32 >> 2] = b[r + 32 >> 2], b[e + 36 >> 2] = u, u = b[r + 28 >> 2], b[e + 24 >> 2] = b[r + 24 >> 2], b[e + 28 >> 2] = u, u = b[r + 20 >> 2], b[e + 16 >> 2] = b[r + 16 >> 2], b[e + 20 >> 2] = u, u = b[r + 12 >> 2], b[e + 8 >> 2] = b[r + 8 >> 2], b[e + 12 >> 2] = u, f = f + 1 | 0, (0 | A) != (0 | (E = E + 1 | 0)););
														S = Te;
														break A;
													}
													Cr(10084, 3937, 364), l();
												}
												Cr(11018, 3937, 422), l();
											}
											if (A = R + 1 | 0, f = Q + (u = b[B + 4588 >> 2]) | 0, r = (e = u << 1) + L | 0, fe = e + fe | 0, !((0 | (s = b[B + 4580 >> 2])) > (0 | (X = X + 1 | 0)))) break;
										}
										t = b[B + 4628 >> 2];
									}
									if (Q = 0, !((0 | t) < 2)) {
										if (i = 3 & (A = t - 1 | 0), e = b[G + 1296 >> 2], h = 0, t - 2 >>> 0 < 3) c = 1;
										else for (v = -4 & A, c = 1, t = 0; A = G + w(c, 1300) | 0, z = b[A + 5196 >> 2], L = (0 | (R = b[A + 1296 >> 2])) < (0 | e), R = (0 | (I = b[A + 2596 >> 2])) < (0 | (e = L ? R : e)), e = (I = (0 | (e = (A = (0 | (j = b[A + 3896 >> 2])) < (0 | (e = R ? I : e))) ? j : e)) > (0 | z)) ? z : e, Q = I ? c + 3 | 0 : A ? c + 2 | 0 : R ? c + 1 | 0 : L ? c : Q, c = c + 4 | 0, (0 | v) != (0 | (t = t + 4 | 0)););
										if (i) for (; e = (A = (0 | (t = b[1296 + (G + w(c, 1300) | 0) >> 2])) < (0 | e)) ? t : e, Q = A ? c : Q, c = c + 1 | 0, (0 | i) != (0 | (h = h + 1 | 0)););
									}
									if (e = G + w(Q, 1300) | 0, n[y + 34 | 0] = b[e + 1292 >> 2], (0 | H) > 0) {
										for (t = b[M + 172 >> 2] + H | 0, A = (i = b[(ve + (s << 2) | 0) - 4 >> 2]) << 10 >> 16, s = 1 + (i >> 21) >> 1, c = 0; u = e + ((t = (0 | (t = (t - 1 | 0) % 40 | 0)) < 0 ? t + 40 | 0 : t) << 2) | 0, n[(i = c - H | 0) + f | 0] = 1 + (b[u + 544 >> 2] >>> 9 | 0) >>> 1, h = b[u + 704 >> 2], h = (w(A, h >> 16) + w(s, h) | 0) + (w(A, 65535 & h) >> 16) | 0, a[(i << 1) + r >> 1] = (0 | h) > 8388479 ? 32767 : (0 | h) < -8388736 ? -32768 : 1 + (h >>> 7 | 0) >>> 1 | 0, b[1280 + (D + (i + b[D + 4336 >> 2] << 2) | 0) >> 2] = b[u + 1024 >> 2], (0 | H) != (0 | (c = c + 1 | 0)););
										u = b[B + 4588 >> 2];
									}
									A = b[4 + (r = (u << 2) + e | 0) >> 2], b[D + 3840 >> 2] = b[r >> 2], b[D + 3844 >> 2] = A, i = b[r + 60 >> 2], b[(A = D + 3896 | 0) >> 2] = b[r + 56 >> 2], b[A + 4 >> 2] = i, i = b[r + 52 >> 2], b[(A = D + 3888 | 0) >> 2] = b[r + 48 >> 2], b[A + 4 >> 2] = i, i = b[r + 44 >> 2], b[(A = D + 3880 | 0) >> 2] = b[r + 40 >> 2], b[A + 4 >> 2] = i, i = b[r + 36 >> 2], b[(A = D + 3872 | 0) >> 2] = b[r + 32 >> 2], b[A + 4 >> 2] = i, i = b[r + 28 >> 2], b[(A = D + 3864 | 0) >> 2] = b[r + 24 >> 2], b[A + 4 >> 2] = i, i = b[r + 20 >> 2], b[(A = D + 3856 | 0) >> 2] = b[r + 16 >> 2], b[A + 4 >> 2] = i, i = b[r + 12 >> 2], b[(A = D + 3848 | 0) >> 2] = b[r + 8 >> 2], b[A + 4 >> 2] = i, Ke(D + 4224 | 0, e + 1184 | 0, 96), b[D + 4320 >> 2] = b[e + 1280 >> 2], b[D + 4324 >> 2] = b[e + 1284 >> 2], b[D + 4328 >> 2] = b[(U + (b[B + 4580 >> 2] << 2) | 0) - 4 >> 2], e = vr(D, D + (b[B + 4584 >> 2] << 1) | 0, b[B + 4592 >> 2] << 1) + 1280 | 0, vr(e, e + (b[B + 4584 >> 2] << 2) | 0, b[B + 4592 >> 2] << 2), S = M + 176 | 0;
									break e;
								}
								Cr(10026, 3937, 253), l();
							}
						}
						S = o + 1008 | 0;
					}
					function _(e, r, A, i, t, f) {
						var o, s, c, u = 0, g = 0, h = P(0), p = 0, B = 0, C = 0, D = P(0), y = 0, I = 0, E = 0, z = 0, Z = 0, G = 0, N = P(0), W = 0, M = 0, T = 0, F = 0, H = 0, L = 0, j = 0, R = 0, V = 0, X = 0, x = P(0), Y = 0, O = 0, U = 0, J = 0, K = 0, q = 0, _ = 0, $ = P(0), ee = P(0), re = 0, Ae = 0, ie = 0, fe = P(0), ne = 0, ae = P(0), oe = P(0), se = P(0), ue = P(0), le = P(0), be = P(0), ke = 0, ge = P(0), ve = P(0), de = 0, we = 0, Pe = 0, pe = 0, me = 0, Be = P(0), Ce = 0, Qe = 0, De = 0, ye = 0, Ie = 0, Ee = 0, ze = P(0), Ze = 0, Ge = 0, Ne = 0, We = 0;
						S = s = S - 80 | 0, c = b[e + 8 >> 2], b[s + 12 >> 2] = 0, b[s + 8 >> 2] = 0, H = b[e + 12 >> 2];
						e: {
							r: {
								A: {
									i: {
										t: {
											f: {
												n: {
													a: {
														o: {
															s: {
																c: {
																	u: {
																		l: {
																			b: {
																				k: {
																					g: {
																						v: {
																							d: {
																								h: {
																									if (I = e, 18664 == b[e >> 2]) {
																										if (120 != b[I + 4 >> 2]) break h;
																										if ((0 | (e = b[I + 24 >> 2])) >= 22) break d;
																										if (b[I + 8 >> 2] - 1 >>> 0 >= 2) break v;
																										if (b[I + 12 >> 2] - 1 >>> 0 >= 2) break g;
																										if (b[I + 16 >> 2] <= 0) break k;
																										if (!(B = b[I + 20 >> 2]) | 17 == (0 | B) || (Cr(7043, 3660, 131), l()), (0 | e) <= (0 | B)) break b;
																										if ((0 | (e = b[I + 36 >> 2])) < 0) break l;
																										if (e) break u;
																										if ((0 | (e = b[I + 48 >> 2])) >= 721) break c;
																										if (e && (0 | e) <= 99) break s;
																										if ((0 | (e = b[I + 60 >> 2])) >= 1024) break o;
																										if (e && (0 | e) <= 14) break a;
																										if ((0 | (e = b[I + 64 >> 2])) >= 1024) break n;
																										if (e && (0 | e) <= 14) break f;
																										if ((0 | (e = b[I + 76 >> 2])) >= 3) break t;
																										if ((0 | e) < 0) break i;
																										if ((0 | (e = b[I + 80 >> 2])) >= 3) break A;
																										if ((0 | e) < 0) break r;
																										break e;
																									}
																									Cr(11199, 3660, 118), l();
																								}
																								Cr(9489, 3660, 119), l();
																							}
																							Cr(8684, 3660, 120), l();
																						}
																						Cr(7963, 3660, 128), l();
																					}
																					Cr(7892, 3660, 129), l();
																				}
																				Cr(10165, 3660, 130), l();
																			}
																			Cr(3176, 3660, 132), l();
																		}
																		Cr(10410, 3660, 134), l();
																	}
																	Cr(4872, 3660, 135), l();
																}
																Cr(4622, 3660, 137), l();
															}
															Cr(10586, 3660, 138), l();
														}
														Cr(5968, 3660, 139), l();
													}
													Cr(10675, 3660, 140), l();
												}
												Cr(6021, 3660, 141), l();
											}
											Cr(10769, 3660, 142), l();
										}
										Cr(8298, 3660, 143), l();
									}
									Cr(10365, 3660, 144), l();
								}
								Cr(8471, 3660, 145), l();
							}
							Cr(10442, 3660, 146), l();
						}
						y = -1, o = b[I >> 2];
						e: if (!((0 | (e = b[o + 36 >> 2])) < 0)) {
							for (j = w(b[I + 16 >> 2], t), B = b[I + 24 >> 2], t = b[o + 44 >> 2];;) {
								if (t << Z != (0 | j)) {
									if (g = (0 | e) == (0 | Z), Z = Z + 1 | 0, !g) continue;
									break e;
								}
								break;
							}
							if (!(!i | A >>> 0 > 1275)) {
								if (C = I + 92 | 0, q = b[o + 4 >> 2], z = (C + (w(g = q + 2048 | 0, c) << 2) | 0) + w(c, 96) | 0, _ = (F = (e = (W = b[o + 8 >> 2]) << 3) + (T = z + e | 0) | 0) + e | 0, e = b[I + 20 >> 2], L = b[o + 32 >> 2], t = 0, p = 0 - j | 0, M = 1 & (K = (0 | c) <= 1 ? 1 : c), re = K - 1 | 0) for (E = 2147483646 & K; G = t << 2, R = s + 24 | 0, y = C + (w(t, g) << 2) | 0, b[G + R >> 2] = y, Y = y, y = p << 2, b[(X = G) + (G = s + 16 | 0) >> 2] = (Y + y | 0) - -8192, Y = R, O = (R = 1 | t) << 2, R = C + (w(g, R) << 2) | 0, b[Y + O >> 2] = R, b[G + O >> 2] = (y + R | 0) - -8192, t = t + 2 | 0, (0 | E) != (0 | (u = u + 2 | 0)););
								if (M && (u = t << 2, t = C + (w(t, g) << 2) | 0, b[u + (s + 24 | 0) >> 2] = t, b[u + (s + 16 | 0) >> 2] = (t + (p << 2) | 0) - -8192), (0 | A) > 1 && r) {
									if (pe = b[o + 12 >> 2], b[I + 56 >> 2] = 0 != b[I + 52 >> 2], f || Br(f = s + 32 | 0, r, A), ne = 1, !(1 != (0 | H) | (0 | W) <= 0)) {
										if (t = 0, 1 != (0 | W)) for (r = -2 & W, u = 0; h = d[(g = z + (t << 2) | 0) >> 2], N = d[z + (t + W << 2) >> 2], d[g >> 2] = h > N ? h : N, h = d[(C = z + ((g = 1 | t) << 2) | 0) >> 2], N = d[z + (g + W << 2) >> 2], d[C >> 2] = h > N ? h : N, t = t + 2 | 0, (0 | r) != (0 | (u = u + 2 | 0)););
										1 & W && (h = d[(r = z + (t << 2) | 0) >> 2], N = d[z + (t + W << 2) >> 2], d[r >> 2] = h > N ? h : N);
									}
									r: {
										if ((0 | (t = ((u = b[f + 20 >> 2]) + (p = m(b[f + 28 >> 2])) | 0) - 32 | 0)) < (0 | (M = A << 3))) {
											if (ne = 0, R = 0, 1 != (0 | t)) break r;
											if (!(ne = xr(f, 15))) {
												ne = 0, t = 1, R = 0;
												break r;
											}
											p = m(b[f + 28 >> 2]), u = b[f + 20 >> 2];
										}
										b[f + 20 >> 2] = 32 + ((M - (u + p | 0) | 0) + u | 0), t = M, R = 1;
									}
									if (e ? r = 0 : (r = 0, (0 | M) < (t + 16 | 0) || (xr(f, 1) ? (r = aA(f, (r = Ve(f, 6)) + 4 | 0) + (16 << r) | 0, t = aA(f, 3), (0 | M) >= ((b[f + 20 >> 2] + m(b[f + 28 >> 2]) | 0) - 30 | 0) && (de = Fr(f, 39456, 2)), D = P(P(t + 1 | 0) * P(.09375)), r = r - 1 | 0) : r = 0, t = (b[f + 20 >> 2] + m(b[f + 28 >> 2]) | 0) - 32 | 0)), C = e, !Z | (0 | M) < (0 | (t = t + 3 | 0)) || (J = xr(f, 3), t = (b[f + 20 >> 2] + m(b[f + 28 >> 2]) | 0) - 29 | 0), t = (0 | t) <= (0 | M) ? xr(f, 3) : 0, h = P(0), S = G = S - 16 | 0, b[G + 8 >> 2] = 0, b[G + 12 >> 2] = 0, t ? N = P(.149993896484375) : (h = d[33968 + (u = Z << 2) >> 2], N = d[u + 33984 >> 2]), (0 | B) > (0 | C)) for (V = 33632 + (w(Z, 84) + w(t, 42) | 0) | 0, U = (0 | H) <= 1 ? 1 : H, Ae = 32 + (b[f + 4 >> 2] << 3) | 0, ee = P(-N);;) {
										for (O = V + (((0 | C) >= 20 ? 20 : C) << 1) | 0, t = 0;;) {
											if ((0 | (g = Ae - (b[f + 20 >> 2] + m(b[f + 28 >> 2]) | 0) | 0)) >= 15) {
												g = k[0 | O] << 7, X = k[O + 1 | 0] << 6, u = 0;
												r: {
													A: {
														i: {
															t: {
																if (p = b[f + 28 >> 2] >>> 15 | 0, b[f + 36 >> 2] = p, (E = (p = 32768 + (v[f + 32 >> 2] / (p >>> 0) ^ -1) | 0) >>> 0 <= 32768 ? p : 0) >>> 0 < g >>> 0) p = g, g = 0;
																else {
																	p = 1 + ((u = w(16384 - X | 0, 32736 - g | 0)) >>> 15 | 0) | 0;
																	f: {
																		if (u >>> 0 < 32768) u = g, y = 1;
																		else for (y = 1;;) {
																			if (E >>> 0 < (u = (ie = p << 1) + g | 0) >>> 0) break f;
																			if (y = y + 1 | 0, p = 1 + ((ie = w(X, ie - 2 | 0)) >>> 15 | 0) | 0, g = u, !(ie >>> 0 > 32767)) break;
																		}
																		g = (g = u) + (-2 & (u = E - u | 0)) | 0, y = (u >>> 1 | 0) + y | 0;
																	}
																	if ((u = (X = (u = g + p | 0) >>> 0 > E >>> 0) ? g : u) >>> 0 >= 32768) break t;
																	if (u >>> 0 > E >>> 0) break i;
																	g = X ? 0 - y | 0 : y;
																}
																if ((p = (p = u + p | 0) >>> 0 >= 32768 ? 32768 : p) >>> 0 <= E >>> 0) break A;
																Sr(f, u, p, 32768), u = g;
																break r;
															}
															Cr(6986, 3831, 128), l();
														}
														Cr(2089, 3831, 130), l();
													}
													Cr(11271, 3831, 131), l();
												}
											} else (0 | g) >= 2 ? u = (u = Fr(f, 34e3, 2)) >> 1 ^ 0 - (1 & u) : (u = -1, 1 == (0 | g) && (u = 0 - xr(f, 1) | 0));
											if (g = z + (w(b[o + 8 >> 2], t) + C << 2) | 0, N = d[g >> 2], E = g, $ = d[(g = (G + 8 | 0) + (t << 2) | 0) >> 2], ae = P(P(h * (N < P(-9) ? P(-9) : N)) + $), N = P(0 | u), d[E >> 2] = ae + N, d[g >> 2] = P(ee * N) + P($ + N), (0 | U) == (0 | (t = t + 1 | 0))) break;
										}
										if ((0 | B) == (0 | (C = C + 1 | 0))) break;
									}
									if (S = G + 16 | 0, S = O = s - (15 + (W << 2) & -16) | 0, g = !!(0 | Z) & (E = b[f + 4 >> 2] << 3) >>> 0 >= 1 + (u = (p = (b[f + 20 >> 2] + m(b[f + 28 >> 2]) | 0) - 32 | 0) + (t = J ? 2 : 4) | 0) >>> 0, C = 0, !(G = (0 | e) >= (0 | B)) && ((y = E - g | 0) >>> 0 >= u >>> 0 && (C = xr(f, t), p = (b[f + 20 >> 2] + m(b[f + 28 >> 2]) | 0) - 32 | 0), b[O + (e << 2) >> 2] = C, (0 | B) != (0 | (t = e + 1 | 0)))) for (E = J ? 4 : 5, u = C; y >>> 0 >= p + E >>> 0 && (X = xr(f, E), p = (b[f + 20 >> 2] + m(b[f + 28 >> 2]) | 0) - 32 | 0, C |= u ^= X), b[O + (t << 2) >> 2] = u, (0 | B) != (0 | (t = t + 1 | 0)););
									if (t = 0, g && k[0 | (u = 11840 + (Z << 3) + ((J << 2) + C) | 0)] != k[u + 2 | 0] && (t = xr(f, 1) << 1), !G) {
										if (g = (J << 2) + t | 0, t = e, u = B - e & 3) for (p = 0, C = 11840 + (Z << 3) | 0; b[(E = O + (t << 2) | 0) >> 2] = n[C + (g + b[E >> 2] | 0) | 0], t = t + 1 | 0, (0 | u) != (0 | (p = p + 1 | 0)););
										if (!((-1 ^ e) + B >>> 0 < 3)) for (C = 11840 + (Z << 3) | 0; b[(u = O + (t << 2) | 0) >> 2] = n[C + (g + b[u >> 2] | 0) | 0], b[u + 4 >> 2] = n[C + (g + b[u + 4 >> 2] | 0) | 0], b[u + 8 >> 2] = n[C + (g + b[u + 8 >> 2] | 0) | 0], b[u + 12 >> 2] = n[C + (g + b[u + 12 >> 2] | 0) | 0], (0 | B) != (0 | (t = t + 4 | 0)););
									}
									if (Ae = 2, (0 | M) >= ((b[f + 20 >> 2] + m(b[f + 28 >> 2]) | 0) - 28 | 0) && (Ae = Fr(f, 39459, 5)), S = t = E = O - (u = 15 + (W << 2) & -16) | 0, oA(o, t, Z, H), y = 6, g = A << 6, S = C = t - u | 0, p = ZA(f), G) A = g;
									else for (t = e, A = g;;) {
										if (G = t + 1 | 0, X = t << 2, ((y << 3) + p | 0) >= (0 | A) || b[(V = E + X | 0) >> 2] <= 0 || (t = a[L + (t << 1) >> 1], u = a[L + (G << 1) >> 1], U = xr(f, y), p = ZA(f), !U)) b[C + X >> 2] = 0;
										else {
											Y = A, t = (A = w(H, u - t | 0) << Z) << 3;
											r: if ((0 | (A = Y - (u = (0 | (A = (0 | A) <= 48 ? 48 : A)) > (0 | t) ? t : A) | 0)) <= (p + 8 | 0)) t = u;
											else if (t = u, !((0 | u) >= b[V >> 2])) for (;;) {
												if (U = xr(f, 1), p = ZA(f), !U) break r;
												if (t = t + u | 0, (0 | (A = A - u | 0)) <= (p + 8 | 0)) break r;
												if (!(b[V >> 2] > (0 | t))) break;
											}
											b[C + X >> 2] = t, y = (0 | t) > 0 ? ((0 | y) <= 3 ? 3 : y) - 1 | 0 : y;
										}
										if ((0 | B) == (0 | (t = G))) break;
									}
									if (S = G = C - (15 + (W << 2) & -16) | 0, u = 5, (p + 48 | 0) <= (0 | A) && (u = Fr(f, 39463, 7)), p = g + (-1 ^ ZA(f)) | 0, t = 0, S = X = G - (A = 15 + (W << 2) & -16) | 0, S = L = X - A | 0, A = E, J ? (y = 0, E = 0, Z >>> 0 < 2 || (E = (y = (0 | p) >= (16 + (Z << 3) | 0)) ? 8 : 0)) : (y = 0, E = 0), ie = ce(Y = o, e, B, C, A, u, Ee = s + 12 | 0, V = s + 8 | 0, p - E | 0, s + 4 | 0, X, G, L, H, Z, f, 0, 0, 0), (0 | (A = e)) < (0 | B)) for (p = (0 | H) <= 1 ? 1 : H;;) {
										if (C = 0, (0 | (u = b[(V = G + (A << 2) | 0) >> 2])) > 0) for (; u = aA(f, u), U = z + (w(b[o + 8 >> 2], C) + A << 2) | 0, N = P(P(0 | u) + P(.5)), u = b[V >> 2], d[U >> 2] = d[U >> 2] + P(P(P(N * P(1 << 14 - u)) * P(6103515625e-14)) + P(-.5)), (0 | p) != (0 | (C = C + 1 | 0)););
										if ((0 | B) == (0 | (A = A + 1 | 0))) break;
									}
									if (A = (((0 | q) / 2 | 0) - j << 2) - -8192 | 0, re >>> 0 >= 3) for (re = 2147483644 & K, C = 0; vr(Y = V = b[(u = t << 2) + (p = s + 24 | 0) >> 2], Y + (V = j << 2) | 0, A), vr(U = b[p + (4 | u) >> 2], V + U | 0, A), vr(U = b[p + (8 | u) >> 2], V + U | 0, A), vr(u = b[p + (12 | u) >> 2], u + V | 0, A), t = t + 4 | 0, (0 | re) != (0 | (C = C + 4 | 0)););
									if (u = 3 & K) for (p = 0; vr(C = b[(s + 24 | 0) + (t << 2) >> 2], C + (j << 2) | 0, A), t = t + 1 | 0, (0 | u) != (0 | (p = p + 1 | 0)););
									V = w(W, H), S = U = L - (V + 15 & -16) | 0, p = 0, re = U - (15 + (w(H, j) << 2) & -16) | 0, S = re, me = 1 << Z, te(0, o, e, B, re, 2 == (0 | H) ? re + (j << 2) | 0 : 0, U, 0, X, J ? me : 0, Ae, b[s + 8 >> 2], b[s + 12 >> 2], O, g - E | 0, b[s + 4 >> 2], f, Z, ie, I + 40 | 0, 0, b[I + 36 >> 2], b[I + 32 >> 2]), y && (p = aA(f, 1)), g = (0 | H) <= 1 ? 1 : H;
									r: if (!((E = (0 | (A = e)) >= (0 | B)) | (0 | H) > (0 | (C = 32 + (M - (b[f + 20 >> 2] + m(b[f + 28 >> 2]) | 0) | 0) | 0)))) for (t = A;;) {
										if (!(b[(y = (u = t << 2) + G | 0) >> 2] > 7 | b[u + L >> 2])) {
											for (u = 0; O = aA(f, 1), Ae = z + (w(b[o + 8 >> 2], u) + t << 2) | 0, d[Ae >> 2] = d[Ae >> 2] + P(P(P(P(0 | O) + P(-.5)) * P(1 << 13 - b[y >> 2])) * P(6103515625e-14)), (0 | g) != (0 | (u = u + 1 | 0)););
											C = C - g | 0;
										}
										if ((0 | B) <= (0 | (t = t + 1 | 0))) break r;
										if (!((0 | C) >= (0 | H))) break;
									}
									r: if (!((0 | C) < (0 | H) | E)) for (;;) {
										if (!(b[(E = (t = A << 2) + G | 0) >> 2] > 7) && (u = 0, 1 == b[t + L >> 2])) {
											for (; t = aA(f, 1), y = z + (w(b[o + 8 >> 2], u) + A << 2) | 0, d[y >> 2] = d[y >> 2] + P(P(P(P(0 | t) + P(-.5)) * P(1 << 13 - b[E >> 2])) * P(6103515625e-14)), (0 | g) != (0 | (u = u + 1 | 0)););
											C = C - g | 0;
										}
										if ((0 | B) <= (0 | (A = A + 1 | 0))) break r;
										if (!((0 | C) >= (0 | H))) break;
									}
									if (p && (p = b[I + 40 >> 2], (0 | (A = e)) < (0 | B))) for (L = (0 | (t = 1 << Z)) <= 1 ? 1 : t, Ae = (0 | H) <= 1 ? 1 : H, ie = 3 == (0 | Z), Ce = 31 == (0 | Z);;) {
										for (u = b[o + 32 >> 2], Qe = -2 & (E = (g = a[u + ((t = A + 1 | 0) << 1) >> 1]) - (u = a[(we = A << 1) + u >> 1]) | 0), De = 1 & E, Pe = E << Z, $ = P(P(1) / P(Q(+(0 | Pe)))), ee = P(P(_e(.6931471805599453 * +P(P((b[X + (A << 2) >> 2] + 1 >>> 0) / (E >>> 0) >>> Z | 0) * P(-.125)))) * P(.5)), ye = w(A, H), Ie = -1 ^ u, u = 0, ke = 0 - g | 0;;) {
											if (C = b[o + 8 >> 2], g = w(C, u) + A << 2, h = d[g + F >> 2], x = d[g + T >> 2], 1 == (0 | H) && (h = h > (N = d[(C = A + C << 2) + F >> 2]) ? h : N, x = (N = d[C + T >> 2]) < x ? x : N), We = _e(-.6931471805599453 * +((h = P(d[g + z >> 2] - (h > x ? x : h))) < P(0) ? P(0) : h)), !Ce) {
												for (G = (re + (w(u, j) << 2) | 0) + (a[we + b[o + 32 >> 2] >> 1] << Z << 2) | 0, Y = U + (u + ye | 0) | 0, h = P(We), h = P(h + h), h = ie ? P(h * P(1.4142135381698608)) : h, h = P($ * (h > ee ? ee : h)), N = P(-h), C = 0, g = 0;;) {
													if (C = (y = k[0 | Y] >>> g & 1) ? C : 1, !((0 | E) <= 0 | y)) {
														if (y = 0, C = 0, (0 | ke) != (0 | Ie)) for (; p = w(p, 1664525) + 1013904223 | 0, d[G + ((y << Z) + g << 2) >> 2] = 32768 & p ? h : N, p = w(p, 1664525) + 1013904223 | 0, d[G + (((1 | y) << Z) + g << 2) >> 2] = 32768 & p ? h : N, y = y + 2 | 0, (0 | Qe) != (0 | (C = C + 2 | 0)););
														C = 1, De && (p = w(p, 1664525) + 1013904223 | 0, d[G + ((y << Z) + g << 2) >> 2] = 32768 & p ? h : N);
													}
													if ((0 | L) == (0 | (g = g + 1 | 0))) break;
												}
												C && kr(G, Pe, P(1));
											}
											if ((0 | Ae) == (0 | (u = u + 1 | 0))) break;
										}
										if ((0 | B) == (0 | (A = t))) break;
									}
									if (g = (0 | B) < (0 | pe) ? B : pe, t = 0, R & (0 | V) > 0) {
										if (A = 0, p = 0, V >>> 0 >= 8) for (E = -8 & V, C = 0; b[(u = p << 2) + z >> 2] = -1042284544, b[z + (4 | u) >> 2] = -1042284544, b[z + (8 | u) >> 2] = -1042284544, b[z + (12 | u) >> 2] = -1042284544, b[z + (16 | u) >> 2] = -1042284544, b[z + (20 | u) >> 2] = -1042284544, b[z + (24 | u) >> 2] = -1042284544, b[z + (28 | u) >> 2] = -1042284544, p = p + 8 | 0, (0 | E) != (0 | (C = C + 8 | 0)););
										if (u = 7 & V) for (; b[z + (p << 2) >> 2] = -1042284544, p = p + 1 | 0, (0 | u) != (0 | (A = A + 1 | 0)););
									}
									for (xe(o, re, s + 16 | 0, z, e, g, H, c, J, Z, b[I + 16 >> 2], ne); u = (0 | (A = b[I + 60 >> 2])) <= 15 ? 15 : A, b[I + 60 >> 2] = u, g = (0 | (A = b[I + 64 >> 2])) <= 15 ? 15 : A, b[I + 64 >> 2] = g, Oe(A = b[(s + 16 | 0) + (t << 2) >> 2], A, g, u, b[o + 44 >> 2], d[I + 72 >> 2], d[I + 68 >> 2], b[I + 80 >> 2], b[I + 76 >> 2], b[o + 60 >> 2], q), Z && Oe(A = A + ((u = b[o + 44 >> 2]) << 2) | 0, A, b[I + 60 >> 2], r, j - u | 0, d[I + 68 >> 2], D, b[I + 76 >> 2], de, b[o + 60 >> 2], q), (0 | K) != (0 | (t = t + 1 | 0)););
									b[I + 64 >> 2] = b[I + 60 >> 2], h = d[I + 68 >> 2], d[I + 68 >> 2] = D, d[I + 72 >> 2] = h, A = b[I + 76 >> 2], b[I + 76 >> 2] = de, b[I + 80 >> 2] = A, b[I + 60 >> 2] = r, Z && (b[I + 80 >> 2] = de, d[I + 72 >> 2] = D, b[I + 64 >> 2] = r), 1 == (0 | H) && Ke((r = W << 2) + z | 0, z, r), r = W << 1;
									r: {
										A: if (J) {
											if ((0 | W) <= 0) break r;
											if (t = 1 & (A = (0 | r) <= 1 ? 1 : r), Z = 0, (0 | r) >= 2) for (g = 2147483646 & A, u = 0; h = d[(C = (A = Z << 2) + T | 0) >> 2], D = d[A + z >> 2], d[C >> 2] = h < D ? h : D, h = d[(C = (A |= 4) + T | 0) >> 2], D = d[A + z >> 2], d[C >> 2] = h < D ? h : D, Z = Z + 2 | 0, (0 | g) != (0 | (u = u + 2 | 0)););
											if (!t) break A;
											h = d[(t = (A = Z << 2) + T | 0) >> 2], D = d[A + z >> 2], d[t >> 2] = h < D ? h : D;
										} else Ke(F, T, A = W << 3), Ke(T, z, A);
										if (!((0 | W) <= 0)) {
											if (A = me + b[I + 52 >> 2] | 0, h = P((0 | A) > 160 ? .1600000113248825 : P(0 | A) * P(.0010000000474974513)), t = 1 & (A = (0 | r) <= 1 ? 1 : r), Z = 0, (0 | r) >= 2) for (A &= 2147483646, u = 0; D = P(h + d[(g = (r = Z << 2) + _ | 0) >> 2]), N = d[r + z >> 2], d[g >> 2] = D < N ? D : N, D = P(h + d[(g = (r |= 4) + _ | 0) >> 2]), N = d[r + z >> 2], d[g >> 2] = D < N ? D : N, Z = Z + 2 | 0, (0 | A) != (0 | (u = u + 2 | 0)););
											t && (h = P(h + d[(A = (r = Z << 2) + _ | 0) >> 2]), D = d[r + z >> 2], d[A >> 2] = h < D ? h : D);
										}
									}
									if (!((0 | e) <= 0)) {
										if (p = 0, Z = 0, e >>> 0 >= 4) for (u = -4 & e, A = 0; b[(r = Z << 2) + z >> 2] = 0, b[r + F >> 2] = -1042284544, b[r + T >> 2] = -1042284544, b[(t = 4 | r) + z >> 2] = 0, b[t + F >> 2] = -1042284544, b[t + T >> 2] = -1042284544, b[(t = 8 | r) + z >> 2] = 0, b[t + F >> 2] = -1042284544, b[t + T >> 2] = -1042284544, b[(r |= 12) + z >> 2] = 0, b[r + F >> 2] = -1042284544, b[r + T >> 2] = -1042284544, Z = Z + 4 | 0, (0 | u) != (0 | (A = A + 4 | 0)););
										if (A = 3 & e) for (; b[(r = Z << 2) + z >> 2] = 0, b[r + F >> 2] = -1042284544, b[r + T >> 2] = -1042284544, Z = Z + 1 | 0, (0 | A) != (0 | (p = p + 1 | 0)););
									}
									if (!(t = (0 | B) >= (0 | W))) {
										if (Z = B, A = W - B & 3) for (u = 0; b[(r = Z << 2) + z >> 2] = 0, b[r + F >> 2] = -1042284544, b[r + T >> 2] = -1042284544, Z = Z + 1 | 0, (0 | A) != (0 | (u = u + 1 | 0)););
										if (!(W + (-1 ^ B) >>> 0 < 3)) for (; b[(r = Z << 2) + z >> 2] = 0, b[r + F >> 2] = -1042284544, b[r + T >> 2] = -1042284544, b[(A = r + 4 | 0) + z >> 2] = 0, b[A + F >> 2] = -1042284544, b[A + T >> 2] = -1042284544, b[(A = r + 8 | 0) + z >> 2] = 0, b[A + F >> 2] = -1042284544, b[A + T >> 2] = -1042284544, b[(r = r + 12 | 0) + z >> 2] = 0, b[r + F >> 2] = -1042284544, b[r + T >> 2] = -1042284544, (0 | W) != (0 | (Z = Z + 4 | 0)););
									}
									if (!((0 | e) <= 0)) {
										if (Z = 0, 1 != (0 | e)) for (A = -2 & e, u = 0; b[(r = Z + W << 2) + z >> 2] = 0, b[r + F >> 2] = -1042284544, b[r + T >> 2] = -1042284544, b[(r = W + (1 | Z) << 2) + z >> 2] = 0, b[r + F >> 2] = -1042284544, b[r + T >> 2] = -1042284544, Z = Z + 2 | 0, (0 | A) != (0 | (u = u + 2 | 0)););
										1 & e && (b[(e = Z + W << 2) + z >> 2] = 0, b[e + F >> 2] = -1042284544, b[e + T >> 2] = -1042284544);
									}
									if (!t && (e = B + 1 | 0, W - B & 1 && (b[(r = B + W << 2) + z >> 2] = 0, b[r + F >> 2] = -1042284544, b[r + T >> 2] = -1042284544, B = e), (0 | e) != (0 | W))) for (; b[(e = B + W << 2) + z >> 2] = 0, b[e + F >> 2] = -1042284544, b[e + T >> 2] = -1042284544, b[(e = e + 4 | 0) + z >> 2] = 0, b[e + F >> 2] = -1042284544, b[e + T >> 2] = -1042284544, (0 | W) != (0 | (B = B + 2 | 0)););
									b[I + 40 >> 2] = b[f + 28 >> 2], Me(s + 16 | 0, i, j, c, b[I + 16 >> 2], o + 16 | 0, I + 84 | 0), b[I + 52 >> 2] = 0, y = -3, (0 | M) >= ((b[f + 20 >> 2] + m(b[f + 28 >> 2]) | 0) - 32 | 0) && (b[f + 44 >> 2] && (b[I + 44 >> 2] = 1), y = (0 | j) / b[I + 16 >> 2] | 0);
								} else {
									if (r = 0, B = 0, S = g = S - 4320 | 0, e = I + 92 | 0, K = 0 - j | 0, f = 1 & (H = (0 | (u = b[I + 8 >> 2])) <= 1 ? 1 : u), C = b[I >> 2], A = (t = b[C + 4 >> 2]) + 2048 | 0, R = b[C + 32 >> 2], z = b[C + 8 >> 2], M = H - 1 | 0) for (p = 2147483646 & H; E = r << 2, G = g + 4312 | 0, y = e + (w(r, A) << 2) | 0, b[E + G >> 2] = y, Y = y, y = K << 2, b[(X = E) + (E = g + 4304 | 0) >> 2] = (Y + y | 0) - -8192, Y = G, W = (G = 1 | r) << 2, G = e + (w(A, G) << 2) | 0, b[Y + W >> 2] = G, b[E + W >> 2] = (y + G | 0) - -8192, r = r + 2 | 0, (0 | p) != (0 | (B = B + 2 | 0)););
									if (f && (f = r << 2, r = e + (w(r, A) << 2) | 0, b[f + (g + 4312 | 0) >> 2] = r, b[f + (g + 4304 | 0) >> 2] = (r + (K << 2) | 0) - -8192), ne = e + (w(A, u) << 2) | 0, (e = b[I + 20 >> 2]) | (0 | (O = b[I + 52 >> 2])) > 39 | b[I + 56 >> 2]) {
										if (T = (p = ne + w(u, 96) | 0) + (y = z << 3) | 0, W = b[C + 12 >> 2], B = b[I + 24 >> 2], A = ((t >>> 1 | 0) - j << 2) - -8192 | 0, t = g - (15 + (w(u, j) << 2) & -16) | 0, S = t, r = 0, M >>> 0 >= 3) for (F = 2147483644 & H, f = 0; vr(Y = G = b[(M = r << 2) + (E = g + 4312 | 0) >> 2], Y + (G = j << 2) | 0, A), vr(K = b[E + (4 | M) >> 2], G + K | 0, A), vr(K = b[E + (8 | M) >> 2], G + K | 0, A), vr(M = b[E + (12 | M) >> 2], G + M | 0, A), r = r + 4 | 0, (0 | F) != (0 | (f = f + 4 | 0)););
										if (f = 3 & H) for (; vr(M = b[(g + 4312 | 0) + (r << 2) >> 2], M + (j << 2) | 0, A), r = r + 1 | 0, (0 | f) != (0 | (J = J + 1 | 0)););
										for (M = y + (y + T | 0) | 0, E = (0 | B) < (0 | W) ? B : W, h = P(O ? .5 : 1.5), W = B - e & 1, f = 0, T = (0 | (A = e + 1 | 0)) == (0 | B);;) {
											if (!((0 | e) >= (0 | B) || (G = w(f, z), r = e, W && (y = (r = e + G << 2) + p | 0, D = d[r + M >> 2], N = P(d[y >> 2] - h), d[y >> 2] = D > N ? D : N, r = A), T))) for (; F = (y = r + G << 2) + p | 0, D = d[y + M >> 2], N = P(d[F >> 2] - h), d[F >> 2] = D > N ? D : N, F = (y = y + 4 | 0) + p | 0, D = d[y + M >> 2], N = P(d[F >> 2] - h), d[F >> 2] = D > N ? D : N, (0 | B) != (0 | (r = r + 2 | 0)););
											if ((0 | H) == (0 | (f = f + 1 | 0))) break;
										}
										if (M = (0 | e) > (0 | E) ? e : E, A = b[I + 40 >> 2], (0 | u) > 0) for (f = 0;;) {
											if ((0 | e) < (0 | E)) for (y = w(f, j), B = e;;) {
												if (G = y + ((z = a[R + (B << 1) >> 1]) << Z) | 0, r = 0, (0 | (z = a[R + ((B = B + 1 | 0) << 1) >> 1] - z << Z)) > 0) for (; A = w(A, 1664525) + 1013904223 | 0, d[t + (r + G << 2) >> 2] = A >> 20, (0 | z) != (0 | (r = r + 1 | 0)););
												if (kr(t + (G << 2) | 0, z, P(1)), (0 | B) == (0 | M)) break;
											}
											if ((0 | u) == (0 | (f = f + 1 | 0))) break;
										}
										b[I + 40 >> 2] = A, xe(C, t, g + 4304 | 0, p, e, M, u, u, 0, Z, b[I + 16 >> 2], 0);
									} else for (O ? (u = b[I + 48 >> 2], ze = P(.800000011920929)) : (Te(g + 4312 | 0, e = g + 112 | 0, 2048, u, r = b[I + 36 >> 2]), he(g + 1552 | 0, e, 1328, 620, g), u = 720 - b[g >> 2] | 0, b[I + 48 >> 2] = u, ze = P(1)), de = 1073741822 & (e = (0 | (J = (R = (0 | (e = u << 1)) >= 1024 ? 1024 : e) >> 1)) <= 1 ? 1 : J), U = 1 & e, S = e = X = g - (15 + (t << 2) & -16) | 0, z = 4304 + (g - (V = R << 2) | 0) | 0, pe = -2 & t, Ae = 1 & t, ie = (0 | t) / 2 | 0, me = -4 & (M = t + j | 0), re = 3 & M, Ce = M << 2, Qe = 8192 - (we = j << 2) | 0, De = (G = 2048 - j | 0) << 2, ye = 1024 + ((Pe = 1024 - u | 0) - j | 0) | 0, S = T = e - (V + 15 & -16) | 0, y = g + 208 | 0, F = b[C + 60 >> 2], Ie = M - 1 >>> 0 < 3, C = 0;;) {
										for (E = b[(g + 4312 | 0) + (C << 2) >> 2], r = 0; A = (e = r << 2) + E | 0, d[(f = g + 112 | 0) + e >> 2] = d[A + 4e3 >> 2], d[f + (4 | e) >> 2] = d[A + 4004 >> 2], d[f + (8 | e) >> 2] = d[A + 4008 >> 2], d[f + (12 | e) >> 2] = d[A + 4012 >> 2], 1048 != (0 | (r = r + 4 | 0)););
										if (O) r = w(C, 24);
										else {
											for (gr(y, g, F, t, 24, 1024), d[g >> 2] = d[g >> 2] * P(1.000100016593933), r = 1; h = d[(e = g + (r << 2) | 0) >> 2], D = P(0 | r), d[e >> 2] = P(P(P(h * P(-6400000711437315e-20)) * D) * D) + h, h = d[(A = g + ((e = r + 1 | 0) << 2) | 0) >> 2], D = P(0 | e), d[A >> 2] = P(P(P(h * P(-6400000711437315e-20)) * D) * D) + h, h = d[(A = g + ((e = r + 2 | 0) << 2) | 0) >> 2], D = P(0 | e), d[A >> 2] = P(P(P(h * P(-6400000711437315e-20)) * D) * D) + h, 25 != (0 | (r = r + 3 | 0)););
											qe(ne + ((r = w(C, 24)) << 2) | 0, g, 24);
										}
										f = ne + (r << 2) | 0, A = 0, B = 0, W = e = S;
										r: if ((0 | z) == (0 | T)) Cr(1440, 3872, 150), l();
										else {
											for (S = e = e - 96 | 0; d[(r = A << 2) + e >> 2] = d[f + (24 + (-1 ^ A) << 2) >> 2], p = f + (24 - A << 2) | 0, d[e + (4 | r) >> 2] = d[p - 8 >> 2], d[e + (8 | r) >> 2] = d[p - 12 >> 2], d[e + (12 | r) >> 2] = d[p - 16 >> 2], A = A + 4 | 0, 24 != (0 | (B = B + 4 | 0)););
											if (B = 0, (0 | R) < 4) break r;
											for (L = R - 3 | 0;;) {
												for (A = 12 + (r = (p = (q = B << 2) + z | 0) - 96 | 0) | 0, h = d[r + 8 >> 2], D = d[r + 4 >> 2], N = d[r >> 2], x = d[p >> 2], fe = d[(_ = (3 | B) << 2) + z >> 2], ge = d[(ke = (2 | B) << 2) + z >> 2], ve = d[(Y = (1 | B) << 2) + z >> 2], r = e, p = 0; be = d[r + 12 >> 2], ae = d[A + 12 >> 2], oe = d[r + 8 >> 2], $ = d[A + 8 >> 2], se = d[r + 4 >> 2], ee = d[A + 4 >> 2], ue = d[r >> 2], le = d[A >> 2], fe = P(P(be * ae) + P(P(oe * $) + P(P(se * ee) + P(P(ue * le) + fe)))), ge = P(P(be * $) + P(P(oe * ee) + P(P(se * le) + P(P(ue * h) + ge)))), ve = P(P(be * ee) + P(P(oe * le) + P(P(se * h) + P(P(ue * D) + ve)))), x = P(P(be * le) + P(P(oe * h) + P(P(se * D) + P(P(ue * N) + x)))), A = A + 16 | 0, r = r + 16 | 0, N = ee, h = ae, D = $, (0 | (p = p + 4 | 0)) < 21;);
												if (d[T + q >> 2] = x, d[T + Y >> 2] = ve, d[T + ke >> 2] = ge, d[T + _ >> 2] = fe, !((0 | L) > (0 | (B = B + 4 | 0)))) break;
											}
										}
										if ((0 | B) < (0 | R)) for (;;) {
											for (h = d[(L = B << 2) + z >> 2], A = 0, p = 0, r = B - 24 | 0; h = P(P(d[e + ((q = 1 | A) << 2) >> 2] * d[z + (r + q << 2) >> 2]) + P(P(d[e + (A << 2) >> 2] * d[z + (r + A << 2) >> 2]) + h)), A = A + 2 | 0, 24 != (0 | (p = p + 2 | 0)););
											if (d[T + L >> 2] = h, (0 | R) == (0 | (B = B + 1 | 0))) break;
										}
										if (S = W, Ke(z, T, V), (0 | u) <= 0) x = P(1), h = P(1);
										else {
											if (h = P(1), r = 0, x = P(1), A = 0, (0 | R) >= 4) for (; D = d[4096 + (y + ((e = 1 | r) - R << 2) | 0) >> 2], N = P(D * D), D = d[4096 + (y + (r - R << 2) | 0) >> 2], h = P(N + P(P(D * D) + h)), D = d[4096 + (y + (e - J << 2) | 0) >> 2], N = P(D * D), D = d[4096 + (y + (r - J << 2) | 0) >> 2], x = P(N + P(P(D * D) + x)), r = r + 2 | 0, (0 | de) != (0 | (A = A + 2 | 0)););
											U && (D = d[4096 + (y + (r - R << 2) | 0) >> 2], h = P(P(D * D) + h), D = d[4096 + (y + (r - J << 2) | 0) >> 2], x = P(P(D * D) + x));
										}
										if (p = vr(E, E + we | 0, De), q = (0 | M) <= 0) x = P(0);
										else for (D = P(Q(P((h > x ? x : h) / h))), h = P(ze * D), x = P(0), A = 0, r = 0; h = P(h * ((e = (0 | r) < (0 | u)) ? P(1) : D)), e = r - (e ? 0 : u) | 0, d[p + (A + G << 2) >> 2] = h * d[y + (e + Pe << 2) >> 2], r = e + 1 | 0, N = d[p + (e + ye << 2) >> 2], x = P(P(N * N) + x), (0 | M) != (0 | (A = A + 1 | 0)););
										for (A = 0; d[g + (A << 2) >> 2] = d[p + (2047 - (A + j | 0) << 2) >> 2], d[g + ((e = 1 | A) << 2) >> 2] = d[p + (2047 - (e + j | 0) << 2) >> 2], d[g + ((e = 2 | A) << 2) >> 2] = d[p + (2047 - (e + j | 0) << 2) >> 2], d[g + ((e = 3 | A) << 2) >> 2] = d[p + (2047 - (e + j | 0) << 2) >> 2], 24 != (0 | (A = A + 4 | 0)););
										for (E = (ke = p - -8192 | 0) + (K << 2) | 0, r = f, f = 0, Y = e = S, S = A = e - 96 | 0, S = W = A - (15 + ((e = M + 24 | 0) << 2) & -16) | 0, B = 0; d[(L = B << 2) + A >> 2] = d[r + (24 + (-1 ^ B) << 2) >> 2], _ = r + (24 - B << 2) | 0, d[A + (4 | L) >> 2] = d[_ - 8 >> 2], d[A + (8 | L) >> 2] = d[_ - 12 >> 2], d[A + (12 | L) >> 2] = d[_ - 16 >> 2], 24 != (0 | (B = B + 4 | 0)););
										for (B = 0; d[(L = B << 2) + W >> 2] = -d[g + (24 + (-1 ^ B) << 2) >> 2], d[W + (4 | L) >> 2] = -d[88 + (g + (0 - B << 2) | 0) >> 2], 24 != (0 | (B = B + 2 | 0)););
										if ((0 | e) > 24 && wr(W + 96 | 0, 0, e - 24 << 2), (0 | M) >= 4) for (Ee = M - 3 | 0;;) {
											for (B = 12 + (e = (L = f << 2) + W | 0) | 0, h = d[e + 8 >> 2], D = d[e + 4 >> 2], N = d[e >> 2], fe = d[E + L >> 2], ge = d[E + (Ze = (3 | f) << 2) >> 2], ve = d[E + (Ge = (2 | f) << 2) >> 2], be = d[E + (Ne = (1 | f) << 2) >> 2], e = A, _ = 0; oe = d[e + 12 >> 2], ae = d[B + 12 >> 2], se = d[e + 8 >> 2], $ = d[B + 8 >> 2], ue = d[e + 4 >> 2], ee = d[B + 4 >> 2], le = d[e >> 2], Be = d[B >> 2], ge = P(P(oe * ae) + P(P(se * $) + P(P(ue * ee) + P(P(le * Be) + ge)))), ve = P(P(oe * $) + P(P(se * ee) + P(P(ue * Be) + P(P(le * h) + ve)))), be = P(P(oe * ee) + P(P(se * Be) + P(P(ue * h) + P(P(le * D) + be)))), fe = P(P(oe * Be) + P(P(se * h) + P(P(ue * D) + P(P(le * N) + fe)))), B = B + 16 | 0, e = e + 16 | 0, N = ee, h = ae, D = $, (0 | (_ = _ + 4 | 0)) < 21;);
											if (d[(e = W + (f + 24 << 2) | 0) >> 2] = -fe, d[E + L >> 2] = fe, h = P(be - P(fe * d[r >> 2])), d[e + 4 >> 2] = -h, d[E + Ne >> 2] = h, D = P(P(ve - P(h * d[r >> 2])) - P(fe * d[r + 4 >> 2])), d[e + 8 >> 2] = -D, d[E + Ge >> 2] = D, h = P(P(P(ge - P(D * d[r >> 2])) - P(h * d[r + 4 >> 2])) - P(fe * d[r + 8 >> 2])), d[e + 12 >> 2] = -h, d[E + Ze >> 2] = h, !((0 | Ee) > (0 | (f = f + 4 | 0)))) break;
										}
										if ((0 | f) < (0 | M)) for (;;) {
											for (h = d[(r = f << 2) + E >> 2], B = 0, e = 0; L = 1 | B, h = P(P(h - P(d[A + (B << 2) >> 2] * d[W + (f + B << 2) >> 2])) - P(d[A + (L << 2) >> 2] * d[W + (f + L << 2) >> 2])), B = B + 2 | 0, 24 != (0 | (e = e + 2 | 0)););
											if (d[W + (f + 24 << 2) >> 2] = h, d[r + E >> 2] = h, (0 | M) == (0 | (f = f + 1 | 0))) break;
										}
										for (B = 0, r = 0; d[(e = B << 2) + g >> 2] = d[E + (M + (-1 ^ B) << 2) >> 2], A = E + (M - B << 2) | 0, d[g + (4 | e) >> 2] = d[A - 8 >> 2], d[g + (8 | e) >> 2] = d[A - 12 >> 2], d[g + (12 | e) >> 2] = d[A - 16 >> 2], B = B + 4 | 0, 24 != (0 | (r = r + 4 | 0)););
										S = Y;
										r: {
											A: {
												if (!q) {
													if (h = P(0), r = 0, A = 0, B = 0, !Ie) for (; D = d[p + (G + (3 | A) << 2) >> 2], $ = P(D * D), D = d[p + (G + (2 | A) << 2) >> 2], ae = P(D * D), D = d[p + (G + (1 | A) << 2) >> 2], N = P(D * D), D = d[p + (A + G << 2) >> 2], h = P($ + P(ae + P(N + P(P(D * D) + h)))), A = A + 4 | 0, (0 | me) != (0 | (B = B + 4 | 0)););
													if (re) for (; D = d[p + (A + G << 2) >> 2], h = P(P(D * D) + h), A = A + 1 | 0, (0 | re) != (0 | (r = r + 1 | 0)););
													if (P(h * P(.20000000298023224)) < x) break A;
													if (q) break r;
													wr(p + Qe | 0, 0, Ce);
													break r;
												}
												if (h = P(0), !(x > P(0))) break r;
											}
											if (h > x) {
												if (D = P(Q(P(P(x + P(1)) / P(h + P(1))))), !((0 | t) <= 0)) {
													if (h = P(P(1) - D), A = 0, r = 0, 1 != (0 | t)) for (; d[(e = p + (A + G << 2) | 0) >> 2] = P(P(1) - P(d[F + (A << 2) >> 2] * h)) * d[e >> 2], d[(f = p + ((e = 1 | A) + G << 2) | 0) >> 2] = P(P(1) - P(d[F + (e << 2) >> 2] * h)) * d[f >> 2], A = A + 2 | 0, (0 | pe) != (0 | (r = r + 2 | 0)););
													Ae && (d[(e = p + (A + G << 2) | 0) >> 2] = P(P(1) - P(d[F + (A << 2) >> 2] * h)) * d[e >> 2]);
												}
												if (A = t, !((0 | j) <= 0)) for (; d[(e = p + (A + G << 2) | 0) >> 2] = D * d[e >> 2], (0 | M) > (0 | (A = A + 1 | 0)););
											}
										}
										if (A = 0, Oe(X, ke, r = e = b[I + 60 >> 2], r, t, h = P(-d[I + 68 >> 2]), h, e = b[I + 76 >> 2], e, 0, 0), (0 | t) >= 2) for (; r = t + (-1 ^ A) << 2, d[((e = A << 2) + p | 0) - -8192 >> 2] = P(d[e + F >> 2] * d[r + X >> 2]) + P(d[r + F >> 2] * d[e + X >> 2]), (0 | ie) != (0 | (A = A + 1 | 0)););
										if ((0 | H) == (0 | (C = C + 1 | 0))) break;
									}
									e = O + (1 << Z) | 0, b[I + 52 >> 2] = (0 | e) >= 1e4 ? 1e4 : e, S = g + 4320 | 0, Me(s + 16 | 0, i, j, c, b[I + 16 >> 2], o + 16 | 0, I + 84 | 0), y = (0 | j) / b[I + 16 >> 2] | 0;
								}
							}
						}
						return S = s + 80 | 0, y;
					}
					function $(e, r, A, i, t, f, o, s) {
						var c, u, d = 0, h = 0, P = 0, p = 0, B = 0, C = 0, Q = 0, D = 0, y = 0, I = 0, E = 0, z = 0, Z = 0, G = 0, N = 0, W = 0, M = 0, T = 0, F = 0, H = 0, L = 0, j = 0, R = 0, V = 0, X = 0, x = 0, Y = 0, J = 0, K = 0, q = 0, _ = 0, $ = 0, ee = 0, re = 0, Ae = 0, ie = 0, te = 0, fe = 0, ne = 0, oe = 0, se = 0, ce = 0, le = 0, be = 0;
						S = c = S - 32 | 0, b[r + 68 >> 2] && (b[e + 4664 >> 2] = 1, b[e + 14728 >> 2] = 1), b[e + 5748 >> 2] = 0, b[e + 15812 >> 2] = 0;
						e: {
							r: {
								A: {
									i: {
										t: {
											f: {
												n: {
													a: {
														o: {
															s: {
																c: {
																	if (B = r, r) {
																		u: if ((0 | (r = b[B + 8 >> 2])) <= 23999) {
																			if (8e3 == (0 | r) | 12e3 == (0 | r)) break u;
																			if (16e3 != (0 | r)) break r;
																		} else {
																			if ((0 | r) <= 44099) {
																				if (24e3 == (0 | r) | 32e3 == (0 | r)) break u;
																				break r;
																			}
																			if (48e3 != (0 | r) && 44100 != (0 | r)) break r;
																		}
																		if (!(8e3 == (0 | (r = b[B + 20 >> 2])) | 16e3 == (0 | r)) & 12e3 != (0 | r)) break r;
																		if (!(8e3 == (0 | (h = b[B + 12 >> 2])) | 16e3 == (0 | h)) & 12e3 != (0 | h)) break r;
																		if (!(8e3 == (0 | (P = b[B + 16 >> 2])) | 16e3 == (0 | P)) & 12e3 != (0 | P) | r >>> 0 < P >>> 0 | r >>> 0 > h >>> 0) break r;
																		if (P >>> 0 > h >>> 0) break r;
																		u: {
																			l: switch ((r = b[B + 24 >> 2]) - 10 | 0) {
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
																		if (v[B + 32 >> 2] >= 101) break s;
																		if (v[B + 48 >> 2] >= 2) break o;
																		if (v[B + 52 >> 2] >= 2) break a;
																		if (v[B + 40 >> 2] >= 2) break n;
																		if ((r = b[B >> 2]) - 3 >>> 0 <= 4294967293) break f;
																		if ((h = b[B + 4 >> 2]) - 3 >>> 0 <= 4294967293) break t;
																		if (r >>> 0 < h >>> 0) break i;
																		if (v[B + 36 >> 2] >= 11) break A;
																		break e;
																	}
																	Cr(4835, 3356, 41), l();
																}
																Cr(11098, 3356, 69), l();
															}
															Cr(11098, 3356, 73), l();
														}
														Cr(11098, 3356, 77), l();
													}
													Cr(11098, 3356, 81), l();
												}
												Cr(11098, 3356, 85), l();
											}
											Cr(11098, 3356, 89), l();
										}
										Cr(11098, 3356, 93), l();
									}
									Cr(11098, 3356, 97), l();
								}
								Cr(11098, 3356, 101), l();
							}
							Cr(11098, 3356, 62), l();
						}
						u = e + 10064 | 0, b[B + 88 >> 2] = 0, b[B + 4 >> 2] <= b[e + 20196 >> 2] || (Q = Gr(u, b[e + 5092 >> 2]), b[(r = e + 20144 | 0) >> 2] = 1, b[r + 4 >> 2] = 0, b[(r = e + 20136 | 0) >> 2] = 0, b[r + 4 >> 2] = 0, b[e + 20128 >> 2] = 0, b[(r = e + 20152 | 0) >> 2] = 1, b[r + 4 >> 2] = 16384, 2 == b[e + 20192 >> 2] && (Ke(e + 15840 | 0, e + 5776 | 0, 300), r = b[e + 4 >> 2], b[e + 10064 >> 2] = b[e >> 2], b[e + 10068 >> 2] = r)), (0 | (Y = b[B + 24 >> 2])) == b[e + 4612 >> 2] ? q = (0 | (h = b[B + 4 >> 2])) != b[e + 20196 >> 2] : (h = b[B + 4 >> 2], q = 1), r = b[B >> 2], b[e + 20196 >> 2] = h, b[e + 20192 >> 2] = r, D = (0 | (P = w(i, 100))) / (0 | (r = b[B + 8 >> 2])) | 0;
						e: {
							r: {
								A: {
									i: if (o) {
										if (1 != (0 | D)) break e;
										if (2 == (0 | o) && (r = b[e + 28 >> 2], b[c + 24 >> 2] = b[e + 24 >> 2], b[c + 28 >> 2] = r, r = b[e + 20 >> 2], b[c + 16 >> 2] = b[e + 16 >> 2], b[c + 20 >> 2] = r, d = b[e + 4576 >> 2]), r = 0, !((0 | h) > 0)) {
											b[B + 24 >> 2] = 10, fe = b[B + 36 >> 2], b[B + 36 >> 2] = 0;
											break i;
										}
										P = 2 != (0 | o);
										t: {
											for (; C = Gr(h = w(r, 10064) + e | 0, b[h + 5092 >> 2]), P || (Q = b[c + 20 >> 2], b[h + 16 >> 2] = b[c + 16 >> 2], b[h + 20 >> 2] = Q, Q = b[c + 28 >> 2], b[h + 24 >> 2] = b[c + 24 >> 2], b[h + 28 >> 2] = Q, b[h + 32 >> 2] = d), !C;) if ((0 | (r = r + 1 | 0)) >= (0 | (h = b[B + 4 >> 2]))) break t;
											Cr(1557, 4393, 222), l();
										}
										if (Y = b[B + 24 >> 2], b[B + 24 >> 2] = 10, fe = b[B + 36 >> 2], Q = 0, b[B + 36 >> 2] = 0, (0 | h) <= 0) break i;
										if (P = 0, h >>> 0 >= 4) for (d = -4 & h, r = 0; C = w(P, 10064) + e | 0, b[C + 4680 >> 2] = 1, b[C + 4668 >> 2] = 0, C = w(1 | P, 10064) + e | 0, b[C + 4680 >> 2] = 1, b[C + 4668 >> 2] = 0, C = w(2 | P, 10064) + e | 0, b[C + 4680 >> 2] = 1, b[C + 4668 >> 2] = 0, C = w(3 | P, 10064) + e | 0, b[C + 4680 >> 2] = 1, b[C + 4668 >> 2] = 0, P = P + 4 | 0, (0 | d) != (0 | (r = r + 4 | 0)););
										if (!(r = 3 & h)) break i;
										for (; d = w(P, 10064) + e | 0, b[d + 4680 >> 2] = 1, b[d + 4668 >> 2] = 0, P = P + 1 | 0, (0 | r) != (0 | (Q = Q + 1 | 0)););
										Q = 0;
									} else {
										if ((0 | P) != (0 | w(r, D)) | (0 | i) < 0) break r;
										if (r = w(r, Y), Y = 0, (0 | r) < (0 | w(i, 1e3))) break A;
									}
									i: {
										t: {
											f: {
												if (!((0 | h) <= 0)) {
													for (h = 0;;) {
														P = 0, r = w(h, 10064) + e | 0, d = b[e + 20208 >> 2], C = 1 == (0 | h) ? b[e + 4576 >> 2] : 0, G = 0, b[r + 6076 >> 2] = b[B + 48 >> 2], b[r + 4676 >> 2] = b[B + 52 >> 2], Q = b[B + 8 >> 2], b[r + 4556 >> 2] = Q, b[r + 4564 >> 2] = b[B + 12 >> 2], b[r + 4568 >> 2] = b[B + 16 >> 2], b[r + 4572 >> 2] = b[B + 20 >> 2], b[r + 6088 >> 2] = b[B + 40 >> 2], b[r + 5752 >> 2] = b[B >> 2], p = b[B + 4 >> 2], b[r + 5760 >> 2] = h, b[r + 4536 >> 2] = d, b[r + 5756 >> 2] = p;
														n: a: {
															if (!(b[r + 4680 >> 2] | !b[r + 4668 >> 2])) {
																if (C = 0, (0 | Q) == b[r + 4560 >> 2]) break a;
																if ((0 | (d = b[r + 4576 >> 2])) <= 0) break a;
																C = Xe(r, d);
																break n;
															}
															(d = b[r + 4576 >> 2]) || (d = b[r + 32 >> 2]);
															o: if (d << 16) if (!((0 | (Q = w(d << 16 >> 16, 1e3))) > (0 | (y = b[r + 4556 >> 2])) | (0 | Q) > (0 | (p = b[r + 4564 >> 2]))) & (0 | Q) >= b[r + 4568 >> 2]) {
																if ((0 | (p = b[r + 24 >> 2])) >= 256 && (b[r + 28 >> 2] = 0), b[r + 4536 >> 2] | b[B + 64 >> 2]) {
																	s: {
																		if ((0 | (y = b[r + 4572 >> 2])) < (0 | Q)) {
																			c: {
																				u: {
																					if (b[r + 28 >> 2]) {
																						if (b[B + 64 >> 2]) break u;
																						if ((0 | p) > 0) break c;
																						break s;
																					}
																					if (b[r + 16 >> 2] = 0, b[r + 20 >> 2] = 0, b[r + 24 >> 2] = 256, !b[B + 64 >> 2]) break c;
																				}
																				b[r + 28 >> 2] = 0, d = 16 == (0 | d) ? 12 : 8;
																				break o;
																			}
																			b[r + 28 >> 2] = -2;
																			break o;
																		}
																		if ((0 | Q) < (0 | y)) {
																			if (b[B + 64 >> 2]) {
																				b[r + 16 >> 2] = 0, b[r + 20 >> 2] = 0, b[r + 24 >> 2] = 0, b[r + 28 >> 2] = 1, d = 8 == (0 | d) ? 12 : 16;
																				break o;
																			}
																			if (!b[r + 28 >> 2]) break s;
																			b[r + 28 >> 2] = 1;
																			break o;
																		}
																		if (b[r + 28 >> 2] >= 0) break o;
																		b[r + 28 >> 2] = 1;
																		break o;
																	}
																	b[B + 88 >> 2] = 1, Q = b[B + 56 >> 2], b[B + 56 >> 2] = Q - ((0 | w(Q, 5)) / (b[B + 24 >> 2] + 5 | 0) | 0);
																}
															} else d = (0 | ((0 | (d = (0 | p) > (0 | y) ? y : p)) > (0 | (Q = b[r + 4568 >> 2])) ? d : Q)) / 1e3 | 0;
															else d = (0 | ((0 | (d = b[r + 4572 >> 2])) < (0 | (Q = b[r + 4556 >> 2])) ? d : Q)) / 1e3 | 0;
															if (M = Xe(r, C = C || d), (0 | (d = b[B + 24 >> 2])) != b[r + 4612 >> 2]) {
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
																	if (b[r + 5744 >> 2] = 1, Q = C << 16 >> 16, b[r + 4584 >> 2] = w(Q, d << 16 >> 16), b[r + 4580 >> 2] = 10 == (0 | d) ? 2 : 1, b[r + 4548 >> 2] = w(Q, 14), 8 == b[r + 4576 >> 2]) {
																		b[r + 4688 >> 2] = 12777;
																		break o;
																	}
																	b[r + 4688 >> 2] = 12765;
																} else b[r + 4580 >> 2] = 4, b[r + 5744 >> 2] = (d >>> 0) / 20, Q = C << 16 >> 16, b[r + 4584 >> 2] = w(Q, 20), b[r + 4548 >> 2] = w(Q, 24), 8 != b[r + 4576 >> 2] ? b[r + 4688 >> 2] = 12720 : b[r + 4688 >> 2] = 12754;
																b[r + 4608 >> 2] = 0, b[r + 4612 >> 2] = d;
															}
															o: {
																s: {
																	c: {
																		u: {
																			l: {
																				if (!(!(1 << C & 69888) | C >>> 0 > 16)) {
																					b: {
																						k: switch ((Q = b[r + 4580 >> 2]) - 2 | 0) {
																							case 0:
																							case 2: break b;
																						}
																						Cr(7562, 3916, 242), l();
																					}
																					if ((0 | C) == b[r + 4576 >> 2]) {
																						if (b[r + 4584 >> 2] != (0 | w(Q, b[r + 4588 >> 2]))) break l;
																					} else b[r + 7168 >> 2] = 0, b[r + 7172 >> 2] = 0, b[r + 5748 >> 2] = 0, b[r + 5740 >> 2] = 0, b[r + 16 >> 2] = 0, b[r + 20 >> 2] = 0, b[r + 4608 >> 2] = 0, b[r + 7176 >> 2] = 0, wr(r + 148 | 0, 0, 4384), d = 10, n[r + 7168 | 0] = 10, b[r + 4664 >> 2] = 1, b[r + 4544 >> 2] = 100, b[r + 4576 >> 2] = C, n[r + 4541 | 0] = 0, b[r + 4492 >> 2] = 65536, b[r + 4476 >> 2] = 100, 8 != (0 | C) ? (p = (d = 12 == (0 | C)) ? 14184 : 16308, d = d ? 10 : 16, y = 4 == (0 | Q) ? 12720 : 12765) : (p = 14184, y = 4 == (0 | Q) ? 12754 : 12777), b[r + 4692 >> 2] = p, b[r + 4640 >> 2] = d, b[r + 4688 >> 2] = y, d = w(C, 5), b[r + 4588 >> 2] = d, b[r + 4596 >> 2] = C << 1, b[r + 4592 >> 2] = w(C, 20), b[r + 4552 >> 2] = w(C, 18), b[r + 4584 >> 2] = w(d, Q), b[r + 4684 >> 2] = 16 == (0 | C) ? 16480 : 12 == (0 | C) ? 16474 : 16465, b[r + 4548 >> 2] = w(C, 4 == (0 | Q) ? 24 : 14);
																					if ((y = b[B + 36 >> 2]) >>> 0 >= 11) break u;
																					switch (0 | y) {
																						case 0:
																							b[r + 4652 >> 2] = 52429, b[r + 4644 >> 2] = 0, b[r + 4648 >> 2] = 6, b[r + 4636 >> 2] = 12, b[r + 4660 >> 2] = 2, b[r + 4628 >> 2] = 1, b[r + 4632 >> 2] = 0;
																							break s;
																						case 1:
																							b[r + 4652 >> 2] = 49807, b[r + 4644 >> 2] = 1, b[r + 4648 >> 2] = 8, b[r + 4636 >> 2] = 14, b[r + 4660 >> 2] = 3, b[r + 4628 >> 2] = 1, b[r + 4632 >> 2] = 0;
																							break c;
																						case 2:
																							b[r + 4652 >> 2] = 52429, b[r + 4644 >> 2] = 0, b[r + 4648 >> 2] = 6, b[r + 4636 >> 2] = 12, b[r + 4660 >> 2] = 2, b[r + 4628 >> 2] = 2, b[r + 4632 >> 2] = 0;
																							break s;
																					}
																					if (y >>> 0 <= 3) {
																						b[r + 4652 >> 2] = 49807, b[r + 4644 >> 2] = 1, b[r + 4636 >> 2] = 14, b[r + 4660 >> 2] = 4, b[r + 4628 >> 2] = 2, b[r + 4632 >> 2] = 0;
																						break c;
																					}
																					if (y >>> 0 <= 5) {
																						b[r + 4652 >> 2] = 48497, b[r + 4644 >> 2] = 1, b[r + 4636 >> 2] = 16, b[r + 4660 >> 2] = 6, b[r + 4628 >> 2] = 2, b[r + 4632 >> 2] = 1, d = w(C, 5), b[r + 4600 >> 2] = d, p = w(C, 983), Q = 10;
																						break o;
																					}
																					if (d = w(C, 5), y >>> 0 <= 7) {
																						b[r + 4652 >> 2] = 47186, b[r + 4644 >> 2] = 1, b[r + 4648 >> 2] = 12, b[r + 4636 >> 2] = 20, b[r + 4660 >> 2] = 8, b[r + 4628 >> 2] = 3, b[r + 4632 >> 2] = 1, b[r + 4600 >> 2] = d, p = w(C, 983), Q = 12;
																						break o;
																					}
																					b[r + 4652 >> 2] = 45875, b[r + 4644 >> 2] = 2, b[r + 4648 >> 2] = 16, b[r + 4636 >> 2] = 24, b[r + 4660 >> 2] = 16, b[r + 4628 >> 2] = 4, b[r + 4632 >> 2] = 1, b[r + 4600 >> 2] = d, p = w(C, 983), Q = 16;
																					break o;
																				}
																				Cr(7156, 3916, 241), l();
																			}
																			Cr(2379, 3916, 302), l();
																		}
																		Cr(9567, 3916, 315), l();
																	}
																	d = w(C, 5), b[r + 4600 >> 2] = d, p = 0, Q = 8;
																	break o;
																}
																d = w(C, 3), b[r + 4600 >> 2] = d, p = 0, Q = 6;
															}
															b[r + 4672 >> 2] = p, b[r + 4624 >> 2] = y, b[r + 4604 >> 2] = w(C, 5) + (d << 1), d = b[r + 4640 >> 2], b[r + 4648 >> 2] = (0 | d) > (0 | Q) ? Q : d, d = b[B + 32 >> 2], b[r + 4616 >> 2] = d, C = b[r + 6092 >> 2], Q = b[B + 44 >> 2], b[r + 6092 >> 2] = Q, Q && (d = C ? (0 | (d = 7 + (w(d >> 16, -13107) - (w(65535 & d, 13107) >>> 16 | 0) | 0) | 0)) <= 3 ? 3 : d : 7, b[r + 6096 >> 2] = d), C = G + M | 0, b[r + 4668 >> 2] = 1;
														}
														if (Q = C) break t;
														if (!(1 != (q | 0 != b[r + 4664 >> 2]) | b[e + 5744 >> 2] <= 0)) for (; b[4724 + (r + (P << 2) | 0) >> 2] = 0, (0 | (P = P + 1 | 0)) < b[e + 5744 >> 2];);
														if (b[r + 6080 >> 2] = b[r + 6076 >> 2], !((0 | (h = h + 1 | 0)) < (0 | (r = b[B + 4 >> 2])))) break;
													}
													if (Q = 0, 1 == (0 | r)) {
														P = b[e + 4576 >> 2];
														break f;
													}
												}
												if ((0 | (P = b[e + 4576 >> 2])) != b[e + 14640 >> 2]) break i;
											}
											se = (J = (0 | D) <= 1 ? 1 : D >>> 1 | 0) << 1, ce = J - 1 | 0, le = e + 10212 | 0, q = e + 17232 | 0, $ = e + 15164 | 0, K = e + 5100 | 0, y = e + 20128 | 0, ee = e + 15840 | 0, _ = e + 5776 | 0, ne = w(D, 10), re = w(ne, P), M = c - (15 + ((0 | w(re, b[e + 4556 >> 2])) / (0 | w(P, 1e3)) << 1) & -16) | 0, S = M, oe = e + 20180 | 0, Ae = e + 5096 | 0;
											f: {
												for (;;) {
													d = b[e + 5740 >> 2], r = b[e + 4584 >> 2] - d | 0, G = (0 | w(C = (0 | r) < (0 | re) ? r : re, b[e + 4556 >> 2])) / (0 | w(b[e + 4576 >> 2], 1e3)) | 0;
													n: {
														a: {
															o: {
																s: {
																	c: switch (b[B >> 2] - 1 | 0) {
																		case 1:
																			u: switch (b[B + 4 >> 2] - 1 | 0) {
																				case 1:
																					if (!(p = (0 | G) <= 0)) {
																						if (r = 0, P = 0, G >>> 0 >= 4) for (D = -4 & G, h = 0; a[M + (P << 1) >> 1] = g[(P << 2) + A >> 1], a[M + ((I = 1 | P) << 1) >> 1] = g[(I << 2) + A >> 1], a[M + ((I = 2 | P) << 1) >> 1] = g[(I << 2) + A >> 1], a[M + ((I = 3 | P) << 1) >> 1] = g[(I << 2) + A >> 1], P = P + 4 | 0, (0 | D) != (0 | (h = h + 4 | 0)););
																						if (h = 3 & G) for (; a[M + (P << 1) >> 1] = g[(P << 2) + A >> 1], P = P + 1 | 0, (0 | h) != (0 | (r = r + 1 | 0)););
																					}
																					if (b[e + 5748 >> 2] | 1 != b[e + 20200 >> 2] || Ke(ee, _, 300), r = Ir(_, 5100 + ((d << 1) + e | 0) | 0, M, G), b[e + 5740 >> 2] = C + b[e + 5740 >> 2], d = b[e + 15804 >> 2], h = b[e + 14648 >> 2] - d | 0, C = (0 | (P = w(b[e + 14640 >> 2], ne))) > (0 | h) ? h : P, Q = r + Q | 0, !p) {
																						if (r = 0, P = 0, G >>> 0 >= 4) for (p = -4 & G, h = 0; a[M + (P << 1) >> 1] = g[2 + ((P << 2) + A | 0) >> 1], a[M + ((D = 1 | P) << 1) >> 1] = g[2 + ((D << 2) + A | 0) >> 1], a[M + ((D = 2 | P) << 1) >> 1] = g[2 + ((D << 2) + A | 0) >> 1], a[M + ((D = 3 | P) << 1) >> 1] = g[2 + ((D << 2) + A | 0) >> 1], P = P + 4 | 0, (0 | p) != (0 | (h = h + 4 | 0)););
																						if (h = 3 & G) for (; a[M + (P << 1) >> 1] = g[2 + ((P << 2) + A | 0) >> 1], P = P + 1 | 0, (0 | h) != (0 | (r = r + 1 | 0)););
																					}
																					r = Ir(ee, 15164 + ((d << 1) + e | 0) | 0, M, G), b[e + 15804 >> 2] = C + b[e + 15804 >> 2], Q = r + Q | 0, P = b[e + 5740 >> 2];
																					break s;
																				case 0: break u;
																				default: break o;
																			}
																			if (!((0 | G) <= 0)) {
																				if (P = 0, 1 != (0 | G)) for (p = -2 & G, r = 0; h = a[2 + (h = (P << 2) + A | 0) >> 1] + a[h >> 1] | 0, a[M + (P << 1) >> 1] = (h >>> 1 | 0) + (1 & h), h = a[2 + (h = ((D = 1 | P) << 2) + A | 0) >> 1] + a[h >> 1] | 0, a[M + (D << 1) >> 1] = (1 & h) + (h >>> 1 | 0), P = P + 2 | 0, (0 | p) != (0 | (r = r + 2 | 0)););
																				1 & G && (r = a[2 + (r = (P << 2) + A | 0) >> 1] + a[r >> 1] | 0, a[M + (P << 1) >> 1] = (r >>> 1 | 0) + (1 & r));
																			}
																			if (Q = Ir(_, 5100 + ((d << 1) + e | 0) | 0, M, G) + Q | 0, !(b[e + 5748 >> 2] | 2 != b[e + 20200 >> 2] || (Q = Ir(ee, 15164 + ((b[e + 15804 >> 2] << 1) + e | 0) | 0, M, G) + Q | 0, (0 | (d = b[e + 4584 >> 2])) <= 0))) {
																				if (h = b[e + 15804 >> 2], p = b[e + 5740 >> 2], P = 0, 1 != (0 | d)) for (D = -2 & d, r = 0, z = 0; E = e + 15160 | 0, a[(I = (p + (P = r + 2 | 0) << 1) + Ae | 0) >> 1] = a[E + (P + h << 1) >> 1] + a[I >> 1] >>> 1, a[(I = ((r = r + 3 | 0) + p << 1) + Ae | 0) >> 1] = a[E + (r + h << 1) >> 1] + a[I >> 1] >>> 1, r = P, (0 | D) != (0 | (z = z + 2 | 0)););
																				1 & d && (a[(d = 5096 + (((r = P + 2 | 0) + p << 1) + e | 0) | 0) >> 1] = a[15160 + ((r + h << 1) + e | 0) >> 1] + a[d >> 1] >>> 1);
																			}
																			P = C + b[e + 5740 >> 2] | 0, b[e + 5740 >> 2] = P;
																			break s;
																		case 0: break c;
																		default: break o;
																	}
																	if (1 != b[B + 4 >> 2]) break o;
																	r = Ir(_, 5100 + ((d << 1) + e | 0) | 0, Ke(M, A, G << 1), G), P = C + b[e + 5740 >> 2] | 0, b[e + 5740 >> 2] = P, Q = r + Q | 0;
																}
																if (be = b[B >> 2], b[e + 20208 >> 2] = 0, r = 0, (0 | (d = b[e + 4584 >> 2])) > (0 | P)) break f;
																if ((0 | d) == (0 | P)) {
																	if (!(1 != (0 | (d = b[B + 4 >> 2])) & b[e + 15804 >> 2] != b[e + 14648 >> 2])) {
																		if (r = 0, b[e + 5748 >> 2] | o) break n;
																		if (p = 0, a[c + 14 >> 1] = 0, n[c + 14 | 0] = 0 - (256 >>> w(d, b[e + 5744 >> 2] + 1 | 0) | 0), cr(t, 0, c + 14 | 0, 8), I = b[t + 20 >> 2], j = b[t + 28 >> 2], (0 | (E = b[B + 4 >> 2])) <= 0) break a;
																		for (;;) {
																			C = w(p, 10064) + e | 0;
																			s: if ((0 | (d = b[C + 5744 >> 2])) > 0) {
																				if (z = 0, P = 0, r = 0, d >>> 0 >= 4) for (Z = -4 & d, h = 0; V = 3 | P, N = b[(D = C + 4724 | 0) + (P << 2) >> 2] << P | r, N |= b[D + ((r = 1 | P) << 2) >> 2] << r, r = 2 | P, r = b[D + (V << 2) >> 2] << V | N | b[D + (r << 2) >> 2] << r, P = P + 4 | 0, (0 | Z) != (0 | (h = h + 4 | 0)););
																				if (h = 3 & d) for (; r = b[4724 + (C + (P << 2) | 0) >> 2] << P | r, P = P + 1 | 0, (0 | h) != (0 | (z = z + 1 | 0)););
																				if (n[C + 4723 | 0] = (0 | r) > 0, !r | (0 | d) < 2) break s;
																				cr(t, r - 1 | 0, b[16416 + (d << 2) >> 2], 8), E = b[B + 4 >> 2];
																			} else n[C + 4723 | 0] = 0;
																			if (!((0 | E) > (0 | (p = p + 1 | 0)))) break;
																		}
																		break a;
																	}
																	Cr(2477, 4393, 338), l();
																}
																Cr(2614, 4393, 337), l();
															}
															Cr(8767, 4393, 321), l();
														}
														if (h = 0, (0 | (P = b[e + 5744 >> 2])) > 0) for (;;) {
															if ((0 | E) > 0) {
																for (C = 34 + (y + w(h, 6) | 0) | 0, p = h - 1 | 0, D = h + y | 0, Z = 14788 + ((z = h << 2) + e | 0) | 0, r = 0; d = w(r, 10064) + e | 0, b[4724 + (d + z | 0) >> 2] && (r | 2 != (0 | E) || (iA(t, C), b[Z >> 2] || YA(t, n[D + 52 | 0])), h && (P = 2, b[4724 + (d + (p << 2) | 0) >> 2]) || (P = 0), Le(d, t, h, 1, P), P = d + w(h, 36) | 0, ue(t, n[P + 6129 | 0], n[P + 6130 | 0], 6208 + (d + w(h, 320) | 0) | 0, b[d + 4584 >> 2]), E = b[B + 4 >> 2]), (0 | E) > (0 | (r = r + 1 | 0)););
																P = b[e + 5744 >> 2];
															}
															if (!((0 | (h = h + 1 | 0)) < (0 | P))) break;
														}
														if (P = 0, (0 | E) > 0) for (; r = w(P, 10064) + e | 0, b[r + 4724 >> 2] = 0, b[r + 4728 >> 2] = 0, b[r + 4732 >> 2] = 0, (0 | (P = P + 1 | 0)) < b[B + 4 >> 2];);
														r = m(b[t + 28 >> 2]) + (b[t + 20 >> 2] - (I + m(j) | 0) | 0) | 0;
													}
													if (2 == k[e + 4541 | 0]) {
														d = zA((0 | w(b[e + 4576 >> 2], 65536e3)) / b[e + 4544 >> 2] | 0), h = b[e + 4696 >> 2], P = zA(3932160), C = zA(3932160), p = b[e + 8 >> 2], D = d - P << 16 >> 16, h = (w(65532 & (P = 0 - (h << 2) | 0), h = h << 16 >> 16) >> 16) + w(h, P >> 16) | 0, d = (0 | (d = (0 | (d = (((d - (p >> 8) | 0) + w(D, h >> 16) | 0) + (w(d - C << 16 >> 16, 65535 & h) >> 16) | 0) - 2048 | 0)) < 0 ? w(d, 3) : d)) <= -51 ? -51 : d, d = w(a[e + 4532 >> 1], (0 | d) >= 51 ? 51 : d), b[e + 8 >> 2] = w(d >> 16, 6554) + p + (w(65535 & d, 6554) >>> 16), h = zA(60), P = zA(100), d = b[e + 8 >> 2];
														n: {
															a: {
																if (h << 8 > P << 8) {
																	if ((0 | d) > zA(60) << 8) {
																		d = zA(60) << 8;
																		break n;
																	}
																	if (b[e + 8 >> 2] >= zA(100) << 8) break a;
																	d = zA(100) << 8;
																	break n;
																}
																if ((0 | d) > zA(100) << 8) {
																	d = zA(100) << 8;
																	break n;
																}
																if (!(b[e + 8 >> 2] >= zA(60) << 8)) {
																	d = zA(60) << 8;
																	break n;
																}
															}
															d = b[e + 8 >> 2];
														}
														b[e + 8 >> 2] = d;
													}
													C = b[B + 24 >> 2], P = b[B + 28 >> 2], h = (0 | w(C, P)) / 1e3 | 0, o || (d = 0, (0 | r) < 10 || (d = r, (0 | (p = b[e + 20184 >> 2])) < 10 || (d = r + p >>> 1 | 0)), b[e + 20184 >> 2] = d, h = h - d | 0), d = (0 | h) / b[e + 5744 >> 2] | 0, r = w(d << 16 >> 16, 10 == (0 | C) ? 100 : 50) - (b[e + 20188 >> 2] << 1) | 0, o || (0 | (h = b[e + 5748 >> 2])) <= 0 || (r = ((b[e + 20184 >> 2] + w(d, h) - (b[t + 20 >> 2] + m(b[t + 28 >> 2])) << 1) + r | 0) - -64 | 0), h = (0 | P) >= 5e3 ? 5e3 : P, C = (0 | r) > (0 | (d = (0 | P) <= 5e3 ? 5e3 : P)) ? d : (0 | r) > (0 | h) ? r : h;
													n: if (2 != b[B + 4 >> 2]) b[e + 5096 >> 2] = b[e + 20132 >> 2], r = (b[e + 4584 >> 2] << 1) + Ae | 0, b[e + 20132 >> 2] = g[r >> 1] | g[r + 2 >> 1] << 16;
													else {
														if (h = b[e + 5748 >> 2], z = 20162 + (w(h, 6) + e | 0) | 0, W = b[e + 4532 >> 2], ie = b[B + 60 >> 2], E = b[e + 4576 >> 2], p = 0, D = r = S - 16 | 0, S = r, j = K - 4 | 0, I = b[e + 4584 >> 2], S = Z = V = D - (15 + ((r = I + 2 | 0) << 1) & -16) | 0, (0 | I) >= -1) for (P = (0 | r) <= 1 ? 1 : r; d = a[(H = (r = p << 1) - 4 | 0) + $ >> 1], T = (H = a[H + K >> 1]) + d | 0, a[r + j >> 1] = (T >>> 1 | 0) + (1 & T), N = r + V | 0, r = ((r = H - d | 0) >> 1) + (1 & r) | 0, a[N >> 1] = (0 | r) >= 32767 ? 32767 : r, (0 | P) != (0 | (p = p + 1 | 0)););
														if (H = h + oe | 0, r = b[y + 4 >> 2], a[j >> 1] = r, a[j + 2 >> 1] = r >>> 16, P = b[y + 8 >> 2], b[V >> 2] = P, d = (r = I << 1) + j | 0, b[y + 4 >> 2] = g[d >> 1] | g[d + 2 >> 1] << 16, d = r + V | 0, b[y + 8 >> 2] = g[d >> 1] | g[d + 2 >> 1] << 16, S = d = N = Z - (r = r + 15 & -16) | 0, p = 0, S = T = d - r | 0, (0 | I) <= 0) S = d = h = T - (r = 15 + (I << 1) & -16) | 0, S = Z = d - r | 0;
														else {
															for (d = P >>> 16 | 0, h = g[j >> 1]; Z = h << 16 >> 16, r = p << 1, Z = 1 + ((h = a[j + ((p = p + 1 | 0) << 1) >> 1]) + (Z + a[r + K >> 1] >>> 1 | 0) | 0) >>> 1 | 0, a[r + N >> 1] = Z, a[r + T >> 1] = h - Z, (0 | p) != (0 | I););
															if (S = h = T - (r = 15 + (I << 1) & -16) | 0, S = Z = h - r | 0, !((0 | I) <= 0)) for (p = 0; P = 1 + (((r = d) << 16 >> 16) + ((d = a[4 + ((F = p << 1) + V | 0) >> 1]) + (P << 16 >> 16) >>> 1 | 0) | 0) >>> 1 | 0, a[h + F >> 1] = P, a[Z + F >> 1] = r - P, P = r, (0 | I) != (0 | (p = p + 1 | 0)););
														}
														p = h, h = (d = (0 | I) == (0 | w(E, 10))) ? 328 : 655, r = w(r = W << 16 >> 16, r), N = Ie(D + 4 | 0, N, p, y + 12 | 0, I, P = (w(h, 65535 & r) >>> 16 | 0) + w(h, r >>> 16 | 0) | 0), b[D + 8 >> 2] = N, T = Ie(D, T, Z, y + 20 | 0, I, P), b[D + 12 >> 2] = T, L = p = (h = (0 | (F = C + (d ? -1200 : -600) | 0)) <= 1 ? 1 : F) << (W = m(h)) - 1, r = b[D >> 2] + w(a[D + 4 >> 1], 3) | 0, r = (R = w(Z = (0 | r) >= 65536 ? 65536 : r, 3)) + 851968 | 0, r = dA(r <<= (x = m((r ^ (d = r >> 31)) - d | 0)) - 1, r >> 31, p = (w(d = 536870911 / (r >> 16) << 16 >> 16, 65535 & p) >> 16) + w(d, p >> 16) | 0, p >> 31), r = (p + w(d, (r = L - (-8 & ((536870911 & O) << 3 | r >>> 29)) | 0) >> 16) | 0) + (w(d, 65535 & r) >> 16) | 0, d = w(E << 16 >> 16, 600) + 2e3 | 0, (0 | (p = W - x | 0)) <= -11 ? (L = -2147483648 >> (p = -10 - p | 0), r = ((0 | r) > (0 | (W = 2147483647 >>> p | 0)) ? W : (0 | r) > (0 | L) ? r : L) << p) : (L = r, r = (r = p + 10 | 0) >>> 0 < 32 ? L >> r : 0), b[c + 16 >> 2] = r, te = P << 16 >> 16, (0 | r) < (0 | d) ? (b[c + 16 >> 2] = d, r = h - d | 0, b[c + 20 >> 2] = r, x = p = (r = (r << 1) - d | 0) << (L = m((r ^ (p = r >> 31)) - p | 0)) - 1, r = w(r = d << 16 >> 16, R + 65536 >> 16) + (w(r, 65535 & R) >> 16) | 0, R = m((r ^ (W = r >> 31)) - W | 0), W = dA(p = (w(r = 536870911 / ((W = r << R - 1) >> 16) << 16 >> 16, 65535 & p) >> 16) + w(r, p >> 16) | 0, p >> 31, W, W >> 31), r = (p + w(r, (W = x - (-8 & ((536870911 & O) << 3 | W >>> 29)) | 0) >> 16) | 0) + (w(r, 65535 & W) >> 16) | 0, (0 | (p = L - R | 0)) <= -14 ? (R = -2147483648 >> (p = -13 - p | 0), r = ((0 | r) > (0 | (W = 2147483647 >>> p | 0)) ? W : (0 | r) > (0 | R) ? r : R) << p) : (L = r, r = (r = p + 13 | 0) >>> 0 < 32 ? L >> r : 0), p = (0 | (r = (0 | r) > 0 ? r : 0)) >= 16384 ? 16384 : r) : (b[c + 20 >> 2] = h - r, p = 16384), p = p - (r = a[y + 28 >> 1]) | 0, a[y + 28 >> 1] = ((w(te, 65535 & p) >>> 16 | 0) + w(P, p >>> 16 | 0) | 0) + r, P = 0, n[0 | H] = 0;
														a: {
															o: {
																s: {
																	c: {
																		u: {
																			l: if (ie) b[D + 8 >> 2] = 0, b[D + 12 >> 2] = 0, nr(D + 8 | 0, z);
																			else {
																				r = h << 3;
																				b: {
																					if (!g[y + 30 >> 1]) {
																						if ((0 | r) < (0 | w(d, 13))) p = a[y + 28 >> 1];
																						else if (p = a[y + 28 >> 1], ((w(p, 65535 & Z) >> 16) + w(Z >> 16, p) | 0) > 818) break b;
																						b[D + 12 >> 2] = w(T << 16 >> 16, p) >> 14, b[D + 8 >> 2] = w(N << 16 >> 16, p) >> 14, nr(D + 8 | 0, z), b[D + 8 >> 2] = 0, b[D + 12 >> 2] = 0, b[c + 20 >> 2] = 0, b[c + 16 >> 2] = h, n[0 | H] = 1;
																						break u;
																					}
																					if ((0 | r) < (0 | w(d, 11))) p = a[y + 28 >> 1];
																					else if (p = a[y + 28 >> 1], ((w(p, 65535 & Z) >> 16) + w(Z >> 16, p) | 0) > 327) break b;
																					b[D + 12 >> 2] = w(T << 16 >> 16, p) >> 14, b[D + 8 >> 2] = w(N << 16 >> 16, p) >> 14, nr(D + 8 | 0, z), b[D + 8 >> 2] = 0, b[D + 12 >> 2] = 0;
																					break l;
																				}
																				(0 | p) >= 15566 ? (nr(D + 8 | 0, z), P = 16384) : (b[D + 12 >> 2] = w(T << 16 >> 16, p) >> 14, b[D + 8 >> 2] = w(N << 16 >> 16, p) >> 14, nr(D + 8 | 0, z), P = a[y + 28 >> 1]);
																			}
																			if (1 != k[0 | H]) break c;
																		}
																		if (r = g[y + 32 >> 1] + (I - (E << 3) | 0) | 0, a[y + 32 >> 1] = r, r << 16 >> 16 < (0 | w(E, 5))) {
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
															b[c + 20 >> 2] > 0 || (b[c + 20 >> 2] = 1, b[c + 16 >> 2] = ((0 | F) <= 2 ? 2 : F) - 1);
														}
														if (r = 65536 / (0 | (p = E << 3)) | 0, H = b[D + 12 >> 2], T = b[D + 8 >> 2], (0 | E) > 0) for (r = r << 16 >> 16, d = a[y + 30 >> 1], R = (w(r, 65535 & (h = P - d | 0)) >> 16) + w(r, h >> 16) << 10, z = g[y + 2 >> 1], ie = 1 + (w(r, H - z << 16 >> 16) >> 15) >> 1, E = g[y >> 1], L = 1 + (w(r, T - E << 16 >> 16) >> 15) >> 1, x = (0 | p) <= 1 ? 1 : p, h = 0, E = 0 - E | 0, z = 0 - z | 0, Z = d << 10; d = 32767, N = a[(F = (r = h + 1 | 0) << 1) + V >> 1], W = ((F = a[F + j >> 1]) << 10) + (a[(h <<= 1) + K >> 1] + a[h + j >> 1] << 9) | 0, te = (h + $ | 0) - 2 | 0, h = (z = z - ie | 0) << 16 >> 16, (0 | (N = ((h = ((w(N, (Z = Z + R | 0) >> 16) + w(h, F >> 5) | 0) + (w(N, 65535 & Z) >> 16) | 0) + (w(F << 11 & 63488, h) >> 16) | 0) + w(N = (E = E - L | 0) << 16 >> 16, W >> 16) | 0) + (w(N, 65024 & W) >> 16) | 0)) <= 8388479 && (d = (0 | (d = 1 + (N >> 7) >> 1)) <= -32768 ? -32768 : d), a[te >> 1] = d, h = r, (0 | r) != (0 | x););
														if ((0 | p) < (0 | I)) for (Z = P >> 6, N = P << 10 & 64512, r = 0 - (H << 16) >> 16, d = 0 - (T << 16) >> 16; F = ((h = p << 1) + $ | 0) - 2 | 0, E = a[(z = (p = p + 1 | 0) << 1) + V >> 1], h = ((z = a[z + j >> 1]) << 10) + (a[h + K >> 1] + a[h + j >> 1] << 9) | 0, h = (0 | (h = ((((w(E, Z) + w(r, z >> 5) | 0) + (w(E, N) >> 16) | 0) + (w(r, z << 11 & 63488) >> 16) | 0) + w(d, h >> 16) | 0) + (w(d, 65024 & h) >> 16) | 0)) <= 8388479 ? (0 | (h = 1 + (h >> 7) >> 1)) <= -32768 ? -32768 : h : 32767, a[F >> 1] = h, (0 | p) != (0 | I););
														if (a[y + 30 >> 1] = P, a[y + 2 >> 1] = H, a[y >> 1] = T, S = D + 16 | 0, r = b[e + 5748 >> 2], k[r + oe | 0] ? n[14784 + (e + r | 0) | 0] = 0 : (1 == b[e + 20212 >> 2] && (b[(r = q) >> 2] = 0, b[r + 4 >> 2] = 0, b[r + 8 >> 2] = 0, b[e + 10080 >> 2] = 0, b[e + 10084 >> 2] = 0, wr(le, 0, 4384), n[e + 17232 | 0] = 10, b[e + 14540 >> 2] = 100, b[e + 14608 >> 2] = 100, n[e + 14605 | 0] = 0, b[e + 14728 >> 2] = 1, b[e + 14556 >> 2] = 65536), ae(u, s)), o) break n;
														if (iA(t, 20162 + (w(b[e + 5748 >> 2], 6) + e | 0) | 0), r = b[e + 5748 >> 2] + e | 0, k[r + 14784 | 0]) break n;
														YA(t, n[r + 20180 | 0]);
													}
													if (p = w(G, be), ae(e, s), !((0 | (d = b[B + 4 >> 2])) <= 0)) {
														P = b[B + 56 >> 2];
														n: if (D = !X & 2 == (0 | J)) h = (0 | w(P, 3)) / 5 | 0;
														else {
															if (h = P, 3 != (0 | J)) break n;
															if (X) {
																if (h = P, 1 != (0 | X)) break n;
																h = (0 | w(P, 3)) / 4 | 0;
																break n;
															}
															h = (P << 1) / 5 | 0;
														}
														if (E = (I = (0 | X) == (0 | ce)) & 0 != b[B + 52 >> 2], 1 != (0 | d) ? (r = b[c + 16 >> 2], b[c + 20 >> 2] <= 0 || (h = h - ((0 | P) / (0 | se) | 0) | 0, E = 0)) : r = C, (0 | r) > 0 && (nA(e, r), Q = U(e, f, t, (b[e + 5748 >> 2] > 0) << 1, h, E), d = b[B + 4 >> 2]), b[e + 5740 >> 2] = 0, b[e + 4668 >> 2] = 0, P = 1, b[e + 5748 >> 2] = b[e + 5748 >> 2] + 1, !((0 | d) < 2)) for (; h = b[B + 56 >> 2], D ? h = (0 | w(h, 3)) / 5 | 0 : 3 == (0 | J) && (X ? 1 == (0 | X) && (h = (0 | w(h, 3)) / 4 | 0) : h = (h << 1) / 5 | 0), E = b[B + 52 >> 2], r = C, (0 | (r = 1 != (0 | d) ? b[(c + 16 | 0) + (P << 2) >> 2] : r)) > 0 && (nA(d = w(P, 10064) + e | 0, r), Q = U(d, f, t, b[e + 5748 >> 2] > (0 | P) ? b[e + 20212 >> 2] ? 1 : 2 : 0, h, I & !!(0 | E)), d = b[B + 4 >> 2]), r = w(P, 10064) + e | 0, b[r + 5740 >> 2] = 0, b[r + 4668 >> 2] = 0, b[r + 5748 >> 2] = b[r + 5748 >> 2] + 1, (0 | d) > (0 | (P = P + 1 | 0)););
													}
													if (I = p << 1, i = i - G | 0, D = b[e + 5748 >> 2], b[e + 20212 >> 2] = n[20179 + (D + e | 0) | 0], !((0 | D) != b[e + 5744 >> 2] | b[f >> 2] <= 0)) {
														if (C = 0, r = 0, (0 | d) > 0) for (;;) {
															if (p = w(C, 10064) + e | 0, !((0 | (P = b[p + 5744 >> 2])) <= 0)) {
																if (G = 3 & P, h = 0, P >>> 0 < 4) P = 0;
																else for (E = -4 & P, P = 0, z = 0; r = ((Z = r << 2) | n[(r = p + 4720 | 0) + P | 0] << 1 | n[r + (1 | P) | 0]) << 2 | n[r + (2 | P) | 0] << 1 | n[r + (3 | P) | 0], P = P + 4 | 0, (0 | E) != (0 | (z = z + 4 | 0)););
																if (G) for (; r = n[4720 + (P + p | 0) | 0] | r << 1, P = P + 1 | 0, (0 | G) != (0 | (h = h + 1 | 0)););
															}
															if (r = n[p + 4723 | 0] | r << 1, (0 | (C = C + 1 | 0)) == (0 | d)) break;
														}
														if (!o) n: if ((d = w(D + 1 | 0, d)) >>> 0 < 9) {
															if (h = ~(-1 << d) << (P = 8 - d | 0), b[t + 24 >> 2]) {
																d = b[t >> 2], n[0 | d] = k[0 | d] & (-1 ^ h) | r << P;
																break n;
															}
															if ((0 | (C = b[t + 40 >> 2])) >= 0) {
																b[t + 40 >> 2] = C & (-1 ^ h) | r << P;
																break n;
															}
															if (v[t + 28 >> 2] <= -2147483648 >>> d >>> 0) {
																b[t + 32 >> 2] = b[t + 32 >> 2] & ~(h << 23) | r << 31 - d;
																break n;
															}
															b[t + 44 >> 2] = -1;
														} else Cr(4682, 3888, 217), l();
														!b[e + 6080 >> 2] | !b[e + 16144 >> 2] & 1 != b[B + 4 >> 2] || (b[f >> 2] = 0), r = b[B + 24 >> 2], d = (0 | (d = (b[e + 20188 >> 2] + (b[f >> 2] << 3) | 0) + ((0 | w(r, b[B + 28 >> 2])) / -1e3 | 0) | 0)) > 0 ? d : 0, b[e + 20188 >> 2] = (0 | d) >= 1e4 ? 1e4 : d, d = b[e + 20204 >> 2], b[e + 4532 >> 2] < (13 + (w(d << 16 >> 16, 3188) >> 16) | 0) ? (b[e + 20208 >> 2] = 1, r = 0) : (b[e + 20208 >> 2] = 0, r = r + d | 0), b[e + 20204 >> 2] = r;
													}
													if (A = A + I | 0, X = X + 1 | 0, !i) break;
												}
												r = b[e + 20208 >> 2];
											}
											if (A = b[B + 4 >> 2], b[e + 20200 >> 2] = A, b[B + 76 >> 2] = r, i = b[e + 4576 >> 2], b[B + 80 >> 2] = !(16 != (0 | i) || b[e + 28 >> 2]), b[B + 72 >> 2] = w(i << 16 >> 16, 1e3), P = 0, b[B + 84 >> 2] = b[B + 60 >> 2] ? 0 : a[e + 20156 >> 1], o && (b[B + 36 >> 2] = fe, b[B + 24 >> 2] = Y, !((0 | A) <= 0))) {
												if (r = 0, A >>> 0 >= 4) for (i = -4 & A, h = 0; t = w(P, 10064) + e | 0, b[t + 4680 >> 2] = 0, b[t + 4668 >> 2] = 0, t = w(1 | P, 10064) + e | 0, b[t + 4680 >> 2] = 0, b[t + 4668 >> 2] = 0, t = w(2 | P, 10064) + e | 0, b[t + 4680 >> 2] = 0, b[t + 4668 >> 2] = 0, t = w(3 | P, 10064) + e | 0, b[t + 4680 >> 2] = 0, b[t + 4668 >> 2] = 0, P = P + 4 | 0, (0 | i) != (0 | (h = h + 4 | 0)););
												if (A &= 3) for (; i = w(P, 10064) + e | 0, b[i + 4680 >> 2] = 0, b[i + 4668 >> 2] = 0, P = P + 1 | 0, (0 | A) != (0 | (r = r + 1 | 0)););
											}
											r = n[e + 4765 | 0], b[B + 92 >> 2] = r, b[B + 96 >> 2] = a[(16448 + (r << 1 & -4) | 0) + (n[e + 4766 | 0] << 1) >> 1];
										}
										return S = c + 32 | 0, Q;
									}
									Cr(1024, 4393, 262), l();
								}
								Cr(11098, 4393, 241), l();
							}
							Cr(11098, 4393, 235), l();
						}
						Cr(11098, 4393, 206), l();
					}
					function ee(e, r, A, i, t) {
						var f, o = 0, s = 0, c = 0, u = 0, k = 0, v = 0, h = 0, p = 0, B = 0, C = 0, Q = 0, D = 0, y = 0, I = 0, E = P(0), z = 0, Z = 0, G = 0, N = 0, W = 0, M = 0, T = 0, F = 0, H = 0, L = 0, j = 0, R = 0, V = 0, X = 0, x = 0, Y = 0, O = 0, U = 0, J = 0, K = 0, q = 0, $ = 0, Ae = 0, ie = 0, te = 0, fe = 0, ne = 0, ae = 0, oe = 0, se = 0, ce = 0;
						S = f = S - 192 | 0, b[f + 136 >> 2] = 0, p = -2;
						e: {
							r: {
								A: {
									i: {
										t: {
											f: {
												n: {
													a: {
														o: {
															s: {
																c: {
																	u: if (!((0 | (F = (V = (0 | (O = b[e + 12 >> 2])) / 50 | 0) >> 3)) > (0 | t))) {
																		ie = b[e >> 2], Q = b[e + 4 >> 2], H = V >> 2, o = V >> 1, p = (0 | t) > (0 | (p = w((0 | O) / 25 | 0, 3))) ? p : t;
																		l: {
																			b: {
																				k: {
																					g: {
																						v: {
																							d: {
																								h: {
																									w: {
																										P: {
																											p: {
																												m: {
																													B: {
																														C: {
																															if ((0 | A) <= 1) p = (0 | (r = b[e + 64 >> 2])) > (0 | p) ? p : r;
																															else if (r) break C;
																															if (t = 1002, !b[e + 68 >> 2] && !(t = b[e + 60 >> 2])) {
																																if ((0 | (e = w(b[e + 8 >> 2], p))) <= 0) break u;
																																wr(i, 0, e << 2);
																																break u;
																															}
																															if ((0 | p) > (0 | V)) {
																																for (t = p;;) {
																																	if ((0 | (r = ee(e, 0, 0, i, (0 | t) < (0 | V) ? t : V))) < 0) {
																																		p = r;
																																		break u;
																																	}
																																	if (i = (w(r, b[e + 8 >> 2]) << 2) + i | 0, !((0 | (t = t - r | 0)) > 0)) break;
																																}
																																break u;
																															}
																															if ((0 | p) >= (0 | V)) break B;
																															if (T = 1, (0 | o) < (0 | p)) {
																																z = o;
																																break P;
																															}
																															if (1e3 == (0 | t)) {
																																r = 0, t = 1e3, z = p;
																																break h;
																															}
																															z = (0 | p) > (0 | H) && (0 | o) > (0 | p) ? H : p;
																															break P;
																														}
																														if (x = b[e + 52 >> 2], t = b[e + 56 >> 2], z = b[e + 64 >> 2], Br(f + 144 | 0, r, A), L = 1, (0 | (k = b[e + 60 >> 2])) <= 0) {
																															T = 1;
																															break w;
																														}
																														C: {
																															if (1002 == (0 | k) | 1002 != (0 | t)) {
																																if (1002 != (0 | t)) break C;
																															} else if (!b[e + 68 >> 2]) break p;
																															t = 1002, T = 1;
																															break w;
																														}
																														if (1002 == (0 | k)) break m;
																														T = 1;
																														break w;
																													}
																													if (1002 != (0 | t)) {
																														T = 1, r = 0, z = p;
																														break h;
																													}
																													S = I = f - 16 | 0, T = 1, z = p, r = 0, U = 1;
																													break v;
																												}
																												T = w(b[e + 8 >> 2], H), q = 1;
																												break w;
																											}
																											if (k = f - (15 + (w(b[e + 8 >> 2], H) << 2) & -16) | 0, S = t = k, ee(e, 0, 0, t, (0 | z) > (0 | H) ? H : z), u = -1, (0 | p) < (0 | z)) break l;
																											S = I = t - 16 | 0, q = 1, T = 1, U = 1;
																											break v;
																										}
																										r = 0;
																									}
																									if (u = -1, (0 | p) < (0 | z)) break l;
																									if (R = 1002, U = 1, p = 1, 1002 == (0 | t)) break d;
																								}
																								U = 0, R = t, p = w(b[e + 8 >> 2], (0 | o) > (0 | z) ? o : z);
																							}
																							if (S = I = f - (15 + (p << 1) & -16) | 0, k = 0, J = 1002 != (0 | R)) break g;
																						}
																						J = 0, R = 1002;
																						break k;
																					}
																					v = e + Q | 0, 1002 == b[e + 60 >> 2] && TA(v), t = (0 | w(z, 1e3)) / b[e + 12 >> 2] | 0, b[e + 32 >> 2] = (0 | t) <= 10 ? 10 : t;
																					g: {
																						if (L) {
																							if (b[e + 20 >> 2] = b[e + 48 >> 2], 1e3 == (0 | R)) {
																								if ((t = x - 1101 | 0) >>> 0 >= 3) break g;
																								t = w(t, 4e3) + 8e3 | 0;
																							} else t = 16e3;
																							b[e + 28 >> 2] = t;
																						}
																						for (B = e + 16 | 0, W = !r, te = z << 1, p = 0, t = I;;) {
																							o = !p, u = f + 144 | 0, Y = b[e + 44 >> 2], y = 0, $ = 0, S = D = S - 656 | 0, b[(Q = D) + 652 >> 2] = 0, b[Q + 640 >> 2] = 0, b[Q + 644 >> 2] = 0;
																							v: {
																								d: {
																									h: {
																										w: {
																											P: {
																												if ((s = b[B + 4 >> 2]) - 1 >>> 0 < 2) {
																													o && (b[v + 2388 >> 2] = 0, 1 != (0 | s) && (b[v + 6652 >> 2] = 0)), b[v + 8544 >> 2] < (0 | s) && (y = Er(v + 4264 | 0), s = b[B + 4 >> 2]), 1 != (0 | s) | 2 != b[v + 8544 >> 2] || ($ = b[B + 12 >> 2] == (0 | w(b[v + 2316 >> 2], 1e3)));
																													p: {
																														if (!(b[v + 2388 >> 2] | (0 | s) <= 0)) for (o = 0;;) {
																															h = 2, c = 1;
																															m: {
																																B: {
																																	C: {
																																		Q: {
																																			D: switch (0 | (k = b[B + 16 >> 2])) {
																																				case 0:
																																				case 10: break m;
																																				case 20: break C;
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
																																			if (40 == (0 | k)) break B;
																																			if (60 == (0 | k)) {
																																				h = 4, c = 3;
																																				break m;
																																			}
																																		}
																																		Cr(11098, 4408, 146), l();
																																	}
																																	h = 4;
																																	break m;
																																}
																																h = 4, c = 2;
																															}
																															if (s = v + w(o, 4264) | 0, b[s + 2324 >> 2] = h, b[s + 2392 >> 2] = c, (c = b[B + 12 >> 2] >> 10) >>> 0 > 15 | !(1 << c & 34944)) break p;
																															if (k = b[B + 8 >> 2], h = 0, (C = c + 1 | 0) >>> 0 > 16 | !(1 << C & 69888)) Cr(7156, 3435, 43), l();
																															else {
																																m: {
																																	B: switch ((c = b[s + 2324 >> 2]) - 2 | 0) {
																																		case 0:
																																		case 2: break m;
																																	}
																																	Cr(7751, 3435, 44), l();
																																}
																																if (Z = w(C, 5), b[s + 2332 >> 2] = Z, Z = w(c, Z), !((0 | C) == b[s + 2316 >> 2] & (0 | k) == b[s + 2320 >> 2] || (c = 0, h = Re(s + 2432 | 0, w(C, 1e3), k, 0), b[s + 2320 >> 2] = k, (0 | C) == b[s + 2316 >> 2])) || (c = 1, (0 | Z) != b[s + 2328 >> 2])) {
																																	if (k = 4 == b[s + 2324 >> 2], b[s + 2384 >> 2] = 8 == (0 | C) ? k ? 12754 : 12777 : k ? 12720 : 12765, !c) {
																																		switch (b[s + 2336 >> 2] = w(C, 20), k = 14184, c = 10, C - 8 | 0) {
																																			default: k = 16308, c = 16;
																																			case 0:
																																			case 4:
																																		}
																																		b[s + 2732 >> 2] = k, b[s + 2340 >> 2] = c, k = 16480;
																																		m: {
																																			switch (C - 12 | 0) {
																																				default:
																																					if (k = 16465, 8 == (0 | C)) break m;
																																					Cr(11098, 3435, 89), l();
																																				case 4: break m;
																																				case 0:
																																			}
																																			k = 16474;
																																		}
																																		b[s + 2376 >> 2] = 1, b[s + 2380 >> 2] = k, b[s + 4164 >> 2] = 0, n[s + 2312 | 0] = 10, b[s + 2308 >> 2] = 100, wr(s + 1284 | 0, 0, 1024);
																																	}
																																	b[s + 2328 >> 2] = Z, b[s + 2316 >> 2] = C;
																																}
																															}
																															if (y = h + y | 0, !((0 | (o = o + 1 | 0)) < (0 | (s = b[B + 4 >> 2])))) break;
																														}
																														if (o = 2, 2 == (0 | (k = b[B >> 2])) ? 2 == (0 | s) && (1 != b[v + 8540 >> 2] && (s = 2, 1 != b[v + 8544 >> 2]) || (b[v + 8528 >> 2] = 0, b[v + 8536 >> 2] = 0, Ke(v + 6696 | 0, v + 2432 | 0, 300), s = b[B + 4 >> 2], o = b[B >> 2])) : o = k, b[v + 8544 >> 2] = s, b[v + 8540 >> 2] = o, o = -200, b[B + 8 >> 2] - 48001 >>> 0 < 4294927295) break v;
																														if (!(b[v + 2388 >> 2] | W)) {
																															if (!((0 | s) <= 0)) {
																																for (c = 0;;) {
																																	if (s = 0, o = v + w(c, 4264) | 0, b[o + 2392 >> 2] > 0) for (k = o + 2392 | 0; se = 2404 + (o + (s << 2) | 0) | 0, ce = xr(u, 1), b[se >> 2] = ce, (0 | (s = s + 1 | 0)) < b[k >> 2];);
																																	if (se = o, ce = xr(u, 1), b[se + 2416 >> 2] = ce, !((0 | (s = b[B + 4 >> 2])) > (0 | (c = c + 1 | 0)))) break;
																																}
																																if (k = 0, !((0 | s) <= 0)) for (;;) {
																																	if (c = v + w(k, 4264) | 0, b[c + 2420 >> 2] = 0, b[c + 2424 >> 2] = 0, b[c + 2428 >> 2] = 0, b[c + 2416 >> 2]) if (C = c + 2420 | 0, 1 != (0 | (o = b[c + 2392 >> 2]))) {
																																		if (o = Fr(u, b[16416 + (o << 2) >> 2], 8), !((0 | (M = b[c + 2392 >> 2])) <= 0)) {
																																			if (Z = o + 1 | 0, o = 0, s = 0, M >>> 0 >= 4) for (j = -4 & M, h = 0; b[C + (s << 2) >> 2] = Z >>> s & 1, b[C + ((G = 1 | s) << 2) >> 2] = Z >>> G & 1, b[C + ((G = 2 | s) << 2) >> 2] = Z >>> G & 1, b[C + ((G = 3 | s) << 2) >> 2] = Z >>> G & 1, s = s + 4 | 0, (0 | j) != (0 | (h = h + 4 | 0)););
																																			if (h = 3 & M) for (; b[2420 + (c + (s << 2) | 0) >> 2] = Z >>> s & 1, s = s + 1 | 0, (0 | h) != (0 | (o = o + 1 | 0)););
																																		}
																																	} else b[C >> 2] = 1;
																																	if (!((0 | (s = b[B + 4 >> 2])) > (0 | (k = k + 1 | 0)))) break;
																																}
																															}
																															if (!(W || (0 | (o = b[v + 2392 >> 2])) <= 0)) for (c = 0;;) {
																																if ((0 | s) > 0) {
																																	for (C = c - 1 | 0, M = 6684 + ((Z = c << 2) + v | 0) | 0, h = 0; o = v + w(h, 4264) | 0, b[2420 + (o + Z | 0) >> 2] && (h | 2 != (0 | s) || (Jr(u, Q + 640 | 0), b[M >> 2] || RA(u, Q + 652 | 0)), c && (k = 2, b[2420 + (o + (C << 2) | 0) >> 2]) || (k = 0), je(o, u, c, 1, k), me(u, Q, n[o + 2765 | 0], n[o + 2766 | 0], b[o + 2328 >> 2]), s = b[B + 4 >> 2]), (0 | (h = h + 1 | 0)) < (0 | s););
																																	o = b[v + 2392 >> 2];
																																}
																																if (!((0 | (c = c + 1 | 0)) < (0 | o))) break;
																															}
																														}
																														if (2 != (0 | s)) break d;
																														switch (0 | W) {
																															case 0:
																																if (Jr(u, Q + 640 | 0), !b[6668 + (v + (b[v + 2388 >> 2] << 2) | 0) >> 2]) break w;
																																break h;
																															case 2: if (1 == b[2420 + (v + (b[v + 2388 >> 2] << 2) | 0) >> 2]) break P;
																														}
																														b[Q + 640 >> 2] = a[v + 8528 >> 1], b[Q + 644 >> 2] = a[v + 8530 >> 1];
																														break d;
																													}
																													Cr(11098, 4408, 152), l();
																												}
																												Cr(8020, 4408, 107), l();
																											}
																											if (Jr(u, Q + 640 | 0), b[6684 + (v + (b[v + 2388 >> 2] << 2) | 0) >> 2]) break h;
																										}
																										RA(u, Q + 652 | 0);
																										break d;
																									}
																									b[Q + 652 >> 2] = 0;
																								}
																								s = b[B + 4 >> 2], b[Q + 652 >> 2] | 2 != (0 | s) || (s = 2, 1 == b[v + 8548 >> 2] && (wr(v + 5548 | 0, 0, 1024), b[v + 8428 >> 2] = 0, n[v + 6576 | 0] = 10, b[v + 6572 >> 2] = 100, b[v + 6640 >> 2] = 1, s = b[B + 4 >> 2])), (Ae = (0 | w(b[B + 12 >> 2], s)) >= (0 | w(b[B >> 2], b[B + 8 >> 2]))) ? (D = k = Q - (15 + (w(b[v + 2328 >> 2] + 2 | 0, s) << 1) & -16) | 0, S = k, o = v + 2328 | 0) : (k = t, o = v + 2328 | 0), o = b[o >> 2], h = 1, b[Q >> 2] = k, Z = 4 + ((o << 1) + k | 0) | 0, b[Q + 4 >> 2] = Z;
																								d: {
																									if (W) {
																										if (b[v + 8548 >> 2]) {
																											if (h = 0, 2 != (0 | (s = b[B + 4 >> 2])) | 1) break d;
																											h = 1 == b[6684 + (v + (b[v + 6652 >> 2] << 2) | 0) >> 2];
																										}
																									} else h = !b[Q + 652 >> 2];
																									s = b[B + 4 >> 2];
																								}
																								d: {
																									if (!((0 | s) <= 0 || (o = re(v, u, k + 4 | 0, Q + 648 | 0, W, o = ((0 | (c = b[v + 2388 >> 2])) > 0) << 1, Y), s = 1, c = b[B + 4 >> 2], b[v + 2388 >> 2] = b[v + 2388 >> 2] + 1, y = o + y | 0, (0 | c) < 2))) {
																										for (; h ? y = re(c = v + w(s, 4264) | 0, u, N = b[Q + (s << 2) >> 2] + 4 | 0, K = Q + 648 | 0, W, o = (b[v + 2388 >> 2] - s | 0) <= 0 ? 0 : b[v + 8548 >> 2] ? 1 : 2, Y) + y | 0 : wr(b[Q + (s << 2) >> 2] + 4 | 0, 0, b[Q + 648 >> 2] << 1), o = v + w(s, 4264) | 0, b[o + 2388 >> 2] = b[o + 2388 >> 2] + 1, (0 | (s = s + 1 | 0)) < (0 | (o = b[B + 4 >> 2])););
																										if (!(2 != b[B >> 2] | 2 != (0 | o))) {
																											if (o = b[v + 2316 >> 2], M = b[Q + 648 >> 2], u = g[4 + (c = v + 8528 | 0) >> 1] | g[c + 6 >> 1] << 16, a[k >> 1] = u, a[k + 2 >> 1] = u >>> 16, u = g[c + 8 >> 1] | g[c + 10 >> 1] << 16, a[Z >> 1] = u, a[Z + 2 >> 1] = u >>> 16, h = g[(h = (u = M << 1) + k | 0) >> 1] | g[h + 2 >> 1] << 16, a[c + 4 >> 1] = h, a[c + 6 >> 1] = h >>> 16, u = g[(u = u + Z | 0) >> 1] | g[u + 2 >> 1] << 16, a[c + 8 >> 1] = u, a[c + 10 >> 1] = u >>> 16, u = 65536 / (0 | (C = o << 3)) | 0, Y = b[Q + 644 >> 2], j = b[Q + 640 >> 2], (0 | o) > 0) for (o = u << 16 >> 16, h = g[c + 2 >> 1], fe = 1 + (w(o, Y - h << 16 >> 16) >> 15) >> 1, G = g[c >> 1], ne = 1 + (w(o, j - G << 16 >> 16) >> 15) >> 1, ae = (0 | C) <= 1 ? 1 : C, u = 0; s = 32767, N = (X = (o = u + 1 | 0) << 1) + Z | 0, u = ((X = a[k + X >> 1]) << 10) + (a[4 + (u = (u << 1) + k | 0) >> 1] + a[u >> 1] << 9) | 0, K = N, (0 | (u = ((N = ((a[N >> 1] << 8) + w(N = (h = h + fe | 0) << 16 >> 16, X >> 5) | 0) + (w(N, X << 11 & 63488) >> 16) | 0) + w(X = (G = G + ne | 0) << 16 >> 16, u >> 16) | 0) + (w(X, 65024 & u) >> 16) | 0)) <= 8388479 && (s = (0 | (u = 1 + (u >> 7) >> 1)) <= -32768 ? -32768 : u), a[K >> 1] = s, u = o, (0 | o) != (0 | ae););
																											if ((0 | C) < (0 | M)) for (o = Y << 16 >> 16, u = j << 16 >> 16; N = C << 1, h = 32767, s = (G = (C = C + 1 | 0) << 1) + Z | 0, N = ((G = a[k + G >> 1]) << 10) + (a[4 + (N = k + N | 0) >> 1] + a[N >> 1] << 9) | 0, (0 | (G = (((w(o, G >> 5) + (a[s >> 1] << 8) | 0) + (w(o, G << 11 & 63488) >> 16) | 0) + w(u, N >> 16) | 0) + (w(u, 65024 & N) >> 16) | 0)) <= 8388479 && (h = (0 | (h = 1 + (G >> 7) >> 1)) <= -32768 ? -32768 : h), a[s >> 1] = h, (0 | C) != (0 | M););
																											if (a[c + 2 >> 1] = Y, a[c >> 1] = j, (0 | M) > 0) for (C = 0; o = a[(h = (u = (C = C + 1 | 0) << 1) + k | 0) >> 1], s = h, c = (0 | (c = (h = a[(u = u + Z | 0) >> 1]) + o | 0)) >= 32767 ? 32767 : c, a[s >> 1] = (0 | c) <= -32768 ? -32768 : c, o = (0 | (o = o - h | 0)) >= 32767 ? 32767 : o, a[u >> 1] = (0 | o) <= -32768 ? -32768 : o, (0 | C) != (0 | M););
																											s = b[Q + 648 >> 2];
																											break d;
																										}
																									}
																									u = b[(o = v + 8532 | 0) >> 2], a[k >> 1] = u, a[k + 2 >> 1] = u >>> 16, u = o, o = ((s = b[Q + 648 >> 2]) << 1) + k | 0, b[u >> 2] = g[o >> 1] | g[o + 2 >> 1] << 16;
																								}
																								if (o = (0 | w(b[B + 8 >> 2], s)) / (0 | w(a[v + 2316 >> 1], 1e3)) | 0, b[f + 140 >> 2] = o, h = b[B >> 2], S = o = D - (15 + (((u = 2 == (0 | h)) ? o : 1) << 1) & -16) | 0, s = b[B + 4 >> 2], Ae || (c = b[v + 2328 >> 2], D = w(c + 2 | 0, s) << 1, S = k = o - (D + 15 & -16) | 0, N = c << 1, c = Ke(k, t, D), b[Q + 4 >> 2] = 4 + (N + c | 0), b[Q >> 2] = c), D = u ? o : t, (0 | ((0 | s) > (0 | h) ? h : s)) > 0) for (u = 0;;) {
																									if (M = Ir(2432 + (v + w(u, 4264) | 0) | 0, D, b[Q + (u << 2) >> 2] + 2 | 0, b[Q + 648 >> 2]), 2 == (0 | (h = b[B >> 2])) && !((0 | (Z = b[f + 140 >> 2])) <= 0)) {
																										if (c = 0, s = 0, Z >>> 0 >= 4) for (Y = -4 & Z, o = 0; a[((C = s << 1) + u << 1) + t >> 1] = g[C + D >> 1], a[((j = 2 | C) + u << 1) + t >> 1] = g[D + j >> 1], a[((j = 4 | C) + u << 1) + t >> 1] = g[D + j >> 1], a[((C |= 6) + u << 1) + t >> 1] = g[C + D >> 1], s = s + 4 | 0, (0 | Y) != (0 | (o = o + 4 | 0)););
																										if (o = 3 & Z) for (; a[((C = s << 1) + u << 1) + t >> 1] = g[C + D >> 1], s = s + 1 | 0, (0 | o) != (0 | (c = c + 1 | 0)););
																									}
																									if (y = y + M | 0, !((0 | (u = u + 1 | 0)) < (0 | ((0 | (s = b[B + 4 >> 2])) > (0 | h) ? h : s)))) break;
																								}
																								d: {
																									h: {
																										if (!(2 != (0 | h) | 1 != (0 | s))) {
																											if ($) break h;
																											if (!((0 | (c = b[f + 140 >> 2])) <= 0)) {
																												if (o = 0, u = 0, c >>> 0 >= 4) for (D = -4 & c, h = 0; a[2 + (s = (k = u << 2) + t | 0) >> 1] = g[s >> 1], a[(6 | k) + t >> 1] = g[(4 | k) + t >> 1], a[(10 | k) + t >> 1] = g[(8 | k) + t >> 1], a[(14 | k) + t >> 1] = g[(12 | k) + t >> 1], u = u + 4 | 0, (0 | D) != (0 | (h = h + 4 | 0)););
																												if (k = 3 & c) for (; a[2 + (h = (u << 2) + t | 0) >> 1] = g[h >> 1], u = u + 1 | 0, (0 | k) != (0 | (o = o + 1 | 0)););
																											}
																										}
																										o = y;
																										break d;
																									}
																									if (o = Ir(v + 6696 | 0, D, k + 2 | 0, b[Q + 648 >> 2]) + y | 0, !((0 | (k = b[f + 140 >> 2])) <= 0)) {
																										if (u = 0, s = 0, k >>> 0 >= 4) for (c = -4 & k, h = 0; a[2 + ((s << 2) + t | 0) >> 1] = g[D + (s << 1) >> 1], a[2 + (((y = 1 | s) << 2) + t | 0) >> 1] = g[D + (y << 1) >> 1], a[2 + (((y = 2 | s) << 2) + t | 0) >> 1] = g[D + (y << 1) >> 1], a[2 + (((y = 3 | s) << 2) + t | 0) >> 1] = g[D + (y << 1) >> 1], s = s + 4 | 0, (0 | c) != (0 | (h = h + 4 | 0)););
																										if (k &= 3) for (; a[2 + ((s << 2) + t | 0) >> 1] = g[D + (s << 1) >> 1], s = s + 1 | 0, (0 | k) != (0 | (u = u + 1 | 0)););
																									}
																								}
																								s = 0, b[B + 20 >> 2] = 2 == b[v + 4164 >> 2] ? w(b[18652 + (b[v + 2316 >> 2] - 8 & -4) >> 2], b[v + 2308 >> 2]) : 0;
																								d: if (W) {
																									if ((0 | (k = b[v + 8544 >> 2])) <= 0) break d;
																									if (u = 0, k >>> 0 >= 8) for (h = -8 & k, D = 0; n[2312 + (v + w(s, 4264) | 0) | 0] = 10, n[2312 + (v + w(1 | s, 4264) | 0) | 0] = 10, n[2312 + (v + w(2 | s, 4264) | 0) | 0] = 10, n[2312 + (v + w(3 | s, 4264) | 0) | 0] = 10, n[2312 + (v + w(4 | s, 4264) | 0) | 0] = 10, n[2312 + (v + w(5 | s, 4264) | 0) | 0] = 10, n[2312 + (v + w(6 | s, 4264) | 0) | 0] = 10, n[2312 + (v + w(7 | s, 4264) | 0) | 0] = 10, s = s + 8 | 0, (0 | h) != (0 | (D = D + 8 | 0)););
																									if (!(k &= 7)) break d;
																									for (; n[2312 + (v + w(s, 4264) | 0) | 0] = 10, s = s + 1 | 0, (0 | k) != (0 | (u = u + 1 | 0)););
																								} else b[v + 8548 >> 2] = b[Q + 652 >> 2];
																							}
																							if (S = Q + 656 | 0, o) {
																								if (u = -3, !W) break l;
																								b[f + 140 >> 2] = z, o = b[e + 8 >> 2], (0 | (c = w(o, z))) > 0 && wr(t, 0, w(o, te)), o = z;
																							} else o = b[f + 140 >> 2], c = w(o, b[e + 8 >> 2]);
																							if (t = (c << 1) + t | 0, !((0 | z) > (0 | (p = o + p | 0)))) break;
																						}
																						if (k = 0, h = 17, !(1 & L) | (m(b[f + 172 >> 2]) + (b[f + 164 >> 2] + (1001 == (0 | R) ? 5 : -15) | 0) | 0) > A << 3) break k;
																						if (1001 != (0 | R)) c = 1, p = xr(f + 144 | 0, 1), o = A - (((t = m(b[f + 172 >> 2])) + (L = b[f + 164 >> 2]) | 0) - 25 >> 3) | 0;
																						else {
																							if (!(c = xr(f + 144 | 0, 12))) {
																								R = 1001;
																								break k;
																							}
																							p = xr(t = f + 144 | 0, 1), o = Ve(t, 256) + 2 | 0, t = m(b[f + 172 >> 2]), L = b[f + 164 >> 2];
																						}
																						L = (t = ((t + L | 0) - 32 | 0) > (A = A - o | 0) << 3) ? 0 : o, b[f + 148 >> 2] = b[f + 148 >> 2] - L, A = t ? 0 : A, u = t ? 0 : c;
																						break b;
																					}
																					b[e + 28 >> 2] = 16e3, Cr(11098, 3680, 390), l();
																				}
																				L = 0, p = 0, u = 0;
																			}
																			o = t = I - (15 + ((u ? 1 : T) << 2) & -16) | 0, S = t, !J | !(y = (W = !u) & q) || (ee(e, 0, 0, t, (0 | z) > (0 | H) ? H : z), k = t), B = e + ie | 0, t = 13;
																			b: {
																				k: {
																					g: {
																						v: switch (x - 1101 | 0) {
																							case 3:
																								t = 19;
																								break g;
																							case 4:
																								t = 21;
																								break g;
																							case 0: break g;
																							case 1:
																							case 2: break v;
																							default: break k;
																						}
																						t = 17;
																					}
																					if (b[f + 128 >> 2] = t, !Ze(B, 10012, f + 128 | 0)) break b;
																					Cr(5146, 3680, 492), l();
																				}
																				if (x) break e;
																			}
																			if (b[f + 112 >> 2] = b[e + 48 >> 2], Ze(B, 10008, f + 112 | 0)) break c;
																			if (u) if (c = o - (15 + (w(b[e + 8 >> 2], H) << 2) & -16) | 0, S = c, p) {
																				if (b[f + 96 >> 2] = 0, Ze(B, 10010, f + 96 | 0)) break s;
																				if (_(B, r + A | 0, L, c, H, 0), b[f + 80 >> 2] = f + 136, T = 1, x = 1, Ze(B, 4031, f + 80 | 0)) break o;
																			} else T = 0, x = 0;
																			else T = 0, x = !!(0 | p), S = c = o - 16 | 0;
																			if (b[f + 64 >> 2] = h, Ze(B, 10010, f - -64 | 0)) break a;
																			if (1e3 == (0 | R)) {
																				if (a[f + 132 >> 1] = 65535, (0 | (t = w(b[e + 8 >> 2], z))) > 0 && wr(i, 0, t << 2), !(1001 != b[e + 60 >> 2] | (b[e + 68 >> 2] ? T : 0))) {
																					if (b[f + 48 >> 2] = 0, Ze(B, 10010, f + 48 | 0)) break f;
																					_(B, f + 132 | 0, 2, i, F, 0);
																				}
																				o = 0;
																			} else {
																				if (t = b[e + 60 >> 2], !(b[e + 68 >> 2] | (0 | t) == (0 | R) | (0 | t) <= 0) && Ze(B, 4028, 0)) break n;
																				o = _(B, r, A, i, (0 | z) > (0 | V) ? V : z, f + 144 | 0);
																			}
																			if (!(U || (0 | (Q = w(b[e + 8 >> 2], z))) <= 0)) {
																				if (t = 0, 1 != (0 | Q)) for (h = -2 & Q, p = 0; d[(D = (t << 2) + i | 0) >> 2] = P(P(a[(t << 1) + I >> 1]) * P(30517578125e-15)) + d[D >> 2], d[(s = ((D = 1 | t) << 2) + i | 0) >> 2] = P(P(a[(D << 1) + I >> 1]) * P(30517578125e-15)) + d[s >> 2], t = t + 2 | 0, (0 | h) != (0 | (p = p + 2 | 0)););
																				1 & Q && (d[(p = (t << 2) + i | 0) >> 2] = P(P(a[(t << 1) + I >> 1]) * P(30517578125e-15)) + d[p >> 2]);
																			}
																			if (b[f + 32 >> 2] = f + 132, Ze(B, 10015, f + 32 | 0)) break t;
																			if (Q = o, h = b[b[f + 132 >> 2] + 60 >> 2], !(W | x)) {
																				if (Ze(B, 4028, 0)) break i;
																				if (b[f + 16 >> 2] = 0, Ze(B, 10010, f + 16 | 0)) break A;
																				if (_(B, r + A | 0, L, c, H, 0), b[f >> 2] = f + 136, Ze(B, 4031, f)) break r;
																				if (!((0 | (p = b[e + 8 >> 2])) <= 0)) for (o = 48e3 / b[e + 12 >> 2] | 0, B = (w(p, F) << 2) + c | 0, I = (w(p, z - F | 0) << 2) + i | 0, r = 0, W = (0 | O) < 400;;) {
																					if (t = 0, !W) for (; s = (D = w(t, p) + r << 2) + I | 0, E = d[h + (w(t, o) << 2) >> 2], E = P(E * E), d[s >> 2] = P(E * d[B + D >> 2]) + P(P(P(1) - E) * d[s >> 2]), (0 | F) != (0 | (t = t + 1 | 0)););
																					if ((0 | p) == (0 | (r = r + 1 | 0))) break;
																				}
																			}
																			if (!(!T | !b[e + 68 >> 2] & 1e3 == b[e + 60 >> 2] || (0 | (p = b[e + 8 >> 2])) <= 0)) {
																				for (W = 268435452 & (r = (0 | F) <= 1 ? 1 : F), B = 3 & r, o = 0, D = (0 | O) < 400, s = r - 1 >>> 0 < 3;;) {
																					if (!D) {
																						if (r = 0, t = 0, I = 0, !s) for (; v = w(t, p) + o << 2, d[v + i >> 2] = d[c + v >> 2], v = w(p, 1 | t) + o << 2, d[v + i >> 2] = d[c + v >> 2], v = w(p, 2 | t) + o << 2, d[v + i >> 2] = d[c + v >> 2], v = w(p, 3 | t) + o << 2, d[v + i >> 2] = d[c + v >> 2], t = t + 4 | 0, (0 | W) != (0 | (I = I + 4 | 0)););
																						if (B) for (; I = w(t, p) + o << 2, d[I + i >> 2] = d[c + I >> 2], t = t + 1 | 0, (0 | B) != (0 | (r = r + 1 | 0)););
																					}
																					if ((0 | p) == (0 | (o = o + 1 | 0))) break;
																				}
																				if (!((0 | p) <= 0)) for (o = 48e3 / b[e + 12 >> 2] | 0, B = (r = w(p, F) << 2) + i | 0, c = r + c | 0, r = 0, I = (0 | O) < 400;;) {
																					if (t = 0, !I) for (; D = (W = w(t, p) + r << 2) + B | 0, E = d[h + (w(t, o) << 2) >> 2], E = P(E * E), d[D >> 2] = P(E * d[D >> 2]) + P(P(P(1) - E) * d[c + W >> 2]), (0 | F) != (0 | (t = t + 1 | 0)););
																					if ((0 | p) == (0 | (r = r + 1 | 0))) break;
																				}
																			}
																			b: if (y) {
																				if (p = b[e + 8 >> 2], (0 | z) >= (0 | H)) {
																					if (!((0 | (o = w(p, F))) <= 0)) {
																						if (c = 0, t = 0, o >>> 0 >= 4) for (y = -4 & o, r = 0; d[(B = t << 2) + i >> 2] = d[k + B >> 2], d[(I = 4 | B) + i >> 2] = d[k + I >> 2], d[(I = 8 | B) + i >> 2] = d[k + I >> 2], d[(B |= 12) + i >> 2] = d[k + B >> 2], t = t + 4 | 0, (0 | y) != (0 | (r = r + 4 | 0)););
																						if (r = 3 & o) for (; d[(B = t << 2) + i >> 2] = d[k + B >> 2], t = t + 1 | 0, (0 | r) != (0 | (c = c + 1 | 0)););
																					}
																					if ((0 | p) <= 0) break b;
																					for (B = 48e3 / b[e + 12 >> 2] | 0, o = (r = o << 2) + i | 0, k = r + k | 0, r = 0, c = (0 | O) < 400;;) {
																						if (t = 0, !c) for (; I = (y = w(t, p) + r << 2) + o | 0, E = d[h + (w(t, B) << 2) >> 2], E = P(E * E), d[I >> 2] = P(E * d[I >> 2]) + P(P(P(1) - E) * d[k + y >> 2]), (0 | F) != (0 | (t = t + 1 | 0)););
																						if ((0 | p) == (0 | (r = r + 1 | 0))) break;
																					}
																				} else if (!((0 | p) <= 0)) for (o = 48e3 / b[e + 12 >> 2] | 0, r = 0, B = (0 | O) < 400;;) {
																					if (t = 0, !B) for (; y = (c = w(t, p) + r << 2) + i | 0, E = d[h + (w(t, o) << 2) >> 2], E = P(E * E), d[y >> 2] = P(E * d[y >> 2]) + P(P(P(1) - E) * d[c + k >> 2]), (0 | F) != (0 | (t = t + 1 | 0)););
																					if ((0 | p) == (0 | (r = r + 1 | 0))) break;
																				}
																			}
																			if ((r = b[e + 40 >> 2]) && (t = b[e + 8 >> 2], oe = _e(.6931471805599453 * +P(P(0 | r) * P(.0006488140788860619))), !((0 | (r = w(t, z))) <= 0))) {
																				if (E = P(oe), h = 0, t = 0, r >>> 0 >= 4) for (k = -4 & r, p = 0; d[(B = (o = t << 2) + i | 0) >> 2] = d[B >> 2] * E, d[(B = (4 | o) + i | 0) >> 2] = d[B >> 2] * E, d[(B = (8 | o) + i | 0) >> 2] = d[B >> 2] * E, d[(o = (12 | o) + i | 0) >> 2] = d[o >> 2] * E, t = t + 4 | 0, (0 | k) != (0 | (p = p + 4 | 0)););
																				if (r &= 3) for (; d[(p = (t << 2) + i | 0) >> 2] = d[p >> 2] * E, t = t + 1 | 0, (0 | r) != (0 | (h = h + 1 | 0)););
																			}
																			r = b[f + 136 >> 2], i = b[f + 172 >> 2], b[e + 60 >> 2] = R, b[e + 68 >> 2] = (1 ^ x) & !!(0 | u), b[e + 84 >> 2] = (0 | A) >= 2 ? r ^ i : 0, u = (0 | Q) < 0 ? Q : z;
																		}
																		p = u;
																	}
																	return S = f + 192 | 0, p;
																}
																Cr(4987, 3680, 494), l();
															}
															Cr(5422, 3680, 508), l();
														}
														Cr(5545, 3680, 511), l();
													}
													Cr(5281, 3680, 515), l();
												}
												Cr(4916, 3680, 522), l();
											}
											Cr(5422, 3680, 537), l();
										}
										Cr(5690, 3680, 555), l();
									}
									Cr(4916, 3680, 562), l();
								}
								Cr(5422, 3680, 563), l();
							}
							Cr(5545, 3680, 566), l();
						}
						Cr(11098, 3680, 489), l();
					}
					function re(e, r, A, i, t, f, o) {
						var s = 0, c = 0, u = 0, v = 0, d = 0, h = 0, P = 0, p = 0, B = 0, C = 0, Q = 0, D = 0, y = 0, I = 0, E = 0, z = 0, Z = 0, G = 0, N = 0, W = 0, M = 0, T = 0, F = 0, H = 0, L = 0, j = 0, R = 0, V = 0, X = 0, x = 0, Y = 0, U = 0, J = 0, K = 0, q = 0, _ = 0, $ = 0, ee = 0, re = 0, Ae = 0, ie = 0;
						S = Q = S - 144 | 0, p = b[e + 2328 >> 2], b[Q + 136 >> 2] = 0;
						e: {
							r: {
								if (p - 1 >>> 0 < 320) {
									A: {
										i: {
											t: switch (0 | t) {
												case 2:
													if (1 != b[2420 + ((b[e + 2388 >> 2] << 2) + e | 0) >> 2]) break i;
													break;
												case 0: break t;
												default: break i;
											}
											S = v = Q - ((p + 15 & 2147483632) << 1) | 0, je(e, r, b[e + 2388 >> 2], t, f), me(r, v, n[0 | (U = e + 2765 | 0)], n[e + 2766 | 0], b[e + 2328 >> 2]), S = t = S + -64 | 0, _r(Q + 16 | 0, e + 2736 | 0, e + 2312 | 0, 2 == (0 | f), b[e + 2324 >> 2]), yr(r = t + 32 | 0, e + 2744 | 0, b[e + 2732 >> 2]), ge(y = Q - -64 | 0, r, b[e + 2340 >> 2]), c = Q + 32 | 0;
											t: {
												if (1 != b[e + 2376 >> 2]) {
													if (!((0 | (h = n[e + 2767 | 0])) > 3)) {
														if (!((0 | (f = b[e + 2340 >> 2])) <= 0)) {
															if (r = 0, 1 != (0 | f)) for (u = -2 & f, d = e + 2344 | 0; B = a[(P = r << 1) + d >> 1], a[t + P >> 1] = B + (w(h, a[P + (t + 32 | 0) >> 1] - B | 0) >>> 2 | 0), B = a[(P |= 2) + d >> 1], a[t + P >> 1] = B + (w(h, a[P + (t + 32 | 0) >> 1] - B | 0) >>> 2 | 0), r = r + 2 | 0, (0 | u) != (0 | (C = C + 2 | 0)););
															1 & f && (P = a[2344 + ((r <<= 1) + e | 0) >> 1], a[r + t >> 1] = P + (w(h, a[r + (t + 32 | 0) >> 1] - P | 0) >>> 2 | 0));
														}
														ge(c, t, f);
														break t;
													}
												} else n[e + 2767 | 0] = 4;
												Ke(c, y, b[e + 2340 >> 2] << 1);
											}
											if (Ke(e + 2344 | 0, t + 32 | 0, (r = b[e + 2340 >> 2]) << 1), b[e + 4160 >> 2] && (jr(c, r, 63570), jr(y, b[e + 2340 >> 2], 63570)), 2 != k[e + 2765 | 0]) wr(wr(Q, 0, b[e + 2324 >> 2] << 2) + 96 | 0, 0, w(b[e + 2324 >> 2], 10)), n[e + 2768 | 0] = 0, r = 0;
											else {
												d = a[e + 2762 >> 1], B = n[e + 2764 | 0], h = b[e + 2324 >> 2];
												t: if (8 != (0 | (P = b[e + 2316 >> 2]))) {
													switch (r = 18480, f = 34, h - 2 | 0) {
														default: Cr(8716, 3709, 63), l();
														case 2: break t;
														case 0:
													}
													r = 18400, f = 12;
												} else {
													switch (r = 18432, f = 11, h - 2 | 0) {
														default: Cr(8716, 3709, 54), l();
														case 2: break t;
														case 0:
													}
													r = 18394, f = 3;
												}
												for (y = (0 | (c = P << 16 >> 15)) < (0 | (P = w(P << 16 >> 16, 18))) ? c : P, P = (0 | c) > (0 | P) ? c : P, u = c + d | 0, c = 0; d = u + n[(B + w(f, c) | 0) + r | 0] | 0, b[Q + (c << 2) >> 2] = (0 | d) > (0 | P) ? P : (0 | d) > (0 | y) ? d : y, (0 | h) != (0 | (c = c + 1 | 0)););
												if ((0 | (h = b[e + 2324 >> 2])) > 0) for (P = b[17136 + (n[e + 2768 | 0] << 2) >> 2], r = 0; f = Q + w(r, 10) | 0, c = P + w(n[2740 + (e + r | 0) | 0], 5) | 0, a[f + 96 >> 1] = n[0 | c] << 7, a[f + 98 >> 1] = n[c + 1 | 0] << 7, a[f + 100 >> 1] = n[c + 2 | 0] << 7, a[f + 102 >> 1] = n[c + 3 | 0] << 7, a[f + 104 >> 1] = n[c + 4 | 0] << 7, (0 | h) != (0 | (r = r + 1 | 0)););
												r = a[16456 + (n[e + 2769 | 0] << 1) >> 1];
											}
											if (b[Q + 136 >> 2] = r, T = r = (S = t - -64 | 0) - 32 | 0, S = r, r = b[e + 2336 >> 2], S = M = T - (15 + (r << 1) & -16) | 0, t = r, r = b[e + 2328 >> 2], S = G = M - (15 + (t + r << 2) & -16) | 0, t = b[e + 2332 >> 2] << 2, S = f = y = G - (t + 15 & -16) | 0, S = u = f - (t + 79 & -16) | 0, c = n[e + 2767 | 0], (0 | r) > 0) for (h = a[(16448 + (n[e + 2765 | 0] << 1 & -4) | 0) + (n[e + 2766 | 0] << 1) >> 1] << 4, r = n[e + 2770 | 0]; f = (t = a[v + (s << 1) >> 1]) << 14, f = h + ((0 | t) > 0 ? f - 1280 | 0 : (0 | t) < 0 ? 1280 | f : f) | 0, r = w(r, 196314165) + 907633515 | 0, b[4 + ((s << 2) + e | 0) >> 2] = (0 | r) < 0 ? 0 - f | 0 : f, r = r + t | 0, (0 | (s = s + 1 | 0)) < b[e + 2328 >> 2];);
											r = b[e + 1288 >> 2], b[u >> 2] = b[e + 1284 >> 2], b[u + 4 >> 2] = r, t = b[4 + (r = e + 1340 | 0) >> 2], b[u + 56 >> 2] = b[r >> 2], b[u + 60 >> 2] = t, t = b[4 + (r = e + 1332 | 0) >> 2], b[u + 48 >> 2] = b[r >> 2], b[u + 52 >> 2] = t, t = b[4 + (r = e + 1324 | 0) >> 2], b[u + 40 >> 2] = b[r >> 2], b[u + 44 >> 2] = t, t = b[4 + (r = e + 1316 | 0) >> 2], b[u + 32 >> 2] = b[r >> 2], b[u + 36 >> 2] = t, t = b[4 + (r = e + 1308 | 0) >> 2], b[u + 24 >> 2] = b[r >> 2], b[u + 28 >> 2] = t, t = b[4 + (r = e + 1300 | 0) >> 2], b[u + 16 >> 2] = b[r >> 2], b[u + 20 >> 2] = t, t = b[4 + (r = e + 1292 | 0) >> 2], b[u + 8 >> 2] = b[r >> 2], b[u + 12 >> 2] = t;
											t: {
												f: {
													n: {
														if (b[e + 2324 >> 2] > 0) for (P = e + 4 | 0, N = b[e + 2336 >> 2], ee = (0 | c) < 4, f = A;;) {
															if (o = Ke(T, D = 32 + (Q + (z << 4 & -32) | 0) | 0, b[e + 2340 >> 2] << 1), Z = b[16 + (B = Q + (z << 2) | 0) >> 2], c = m(d = ((r = Z >> 31) ^ Z) - r | 0), h = 0 - (w(t = (r = 536870911 / (0 | (h = (s = Z << c - 1) >> 16)) | 0) << 16 >> 16, h) + (w(t, 65535 & s) >> 16) << 3) | 0, r = ((w(h, 1 + (r >> 15) >> 1) + (r << 16) | 0) + w(t, h >> 16) | 0) + (w(t, 65528 & h) >> 16) | 0, d >>> 0 <= 131071 ? (C = -2147483648 >> (h = c - 15 | 0), h = ((0 | r) > (0 | (d = 2147483647 >>> h | 0)) ? d : (0 | r) > (0 | C) ? r : C) << h) : h = r >> 15 - c, C = k[e + 2765 | 0], r = 65536, (0 | (d = b[e >> 2])) != (0 | Z)) for (E = r = (v = d) << (d = m(((r = d >> 31) ^ d) - r | 0)) - 1, s = dA(r = w(t, r >> 16) + (w(t, 65535 & r) >> 16) | 0, r >> 31, s, s >> 31), r = (r + w(t, (s = E - (-8 & ((536870911 & O) << 3 | s >>> 29)) | 0) >> 16) | 0) + (w(t, 65535 & s) >> 16) | 0, (0 | (t = d - c | 0)) <= -14 ? (s = -2147483648 >> (t = -13 - t | 0), r = ((0 | r) > (0 | (c = 2147483647 >>> t | 0)) ? c : (0 | r) > (0 | s) ? r : s) << t) : r = t + 29 >>> 0 < 48 ? r >> t + 13 : 0, c = 65535 & r, d = r >> 16, s = 0; t = (W = b[(E = u + (s << 2) | 0) >> 2]) << 16 >> 16, b[E >> 2] = (w(t, d) + (w(t, c) >> 16) | 0) + w(1 + (W >> 15) >> 1, r), 16 != (0 | (s = s + 1 | 0)););
															d = Q + w(z, 10) | 0, b[e >> 2] = Z;
															a: {
																o: {
																	if (!b[e + 4160 >> 2] | 2 != b[e + 4164 >> 2] | 2 == (0 | C) | z >>> 0 > 1) {
																		if (2 != (0 | C)) {
																			h = b[e + 2332 >> 2], r = P;
																			break o;
																		}
																		c = b[B >> 2];
																	} else a[d + 96 >> 1] = 0, a[d + 98 >> 1] = 0, a[d + 100 >> 1] = 0, a[d + 102 >> 1] = 0, a[d + 104 >> 1] = 0, a[d + 100 >> 1] = 4096, c = b[e + 2308 >> 2], b[B >> 2] = c;
																	s: if (2 == (0 | z) & ee || !z) {
																		if ((0 | (r = (C = b[e + 2336 >> 2]) - (c + (t = b[e + 2340 >> 2]) | 0) | 0)) <= 2) break n;
																		if (2 == (0 | z) && (Ke(1348 + ((C << 1) + e | 0) | 0, A, b[e + 2332 >> 2] << 2), C = b[e + 2336 >> 2], t = b[e + 2340 >> 2]), mr(M + ((r = r - 2 | 0) << 1) | 0, 1348 + ((r + w(b[e + 2332 >> 2], z) << 1) + e | 0) | 0, D, C - r | 0, t), z || (r = a[Q + 136 >> 1], h = (w(r, 65535 & h) >> 16) + w(r, h >> 16) << 2), (0 | c) < -1) break s;
																		if (D = 1 & c, r = 65535 & h, t = h >> 16, h = b[e + 2336 >> 2], -1 != (0 | c)) for (E = -2 & c, s = 0, C = 0; B = a[M + ((W = -1 ^ s) + h << 1) >> 1], b[G + (N + W << 2) >> 2] = w(t, B) + (w(r, B) >> 16), B = a[M + ((W = -2 - s | 0) + h << 1) >> 1], b[G + (N + W << 2) >> 2] = w(t, B) + (w(r, B) >> 16), s = s + 2 | 0, B = (0 | C) == (0 | E), C = C + 2 | 0, !B;);
																		else s = 0;
																		if (!D) break s;
																		s = a[M + ((v = h) + (h = -1 ^ s) << 1) >> 1], b[G + (h + N << 2) >> 2] = w(t, s) + (w(r, s) >> 16);
																	} else if (!(65536 == (0 | r) | (0 | c) < -1)) for (h = c + 1 | 0, B = 65535 & r, C = r >> 16, s = 0; t = (E = b[(D = G + ((-1 ^ s) + N << 2) | 0) >> 2]) << 16 >> 16, b[D >> 2] = (w(t, C) + (w(t, B) >> 16) | 0) + w(1 + (E >> 15) >> 1, r), t = (0 | s) == (0 | h), s = s + 1 | 0, !t;);
																	if ((0 | (h = b[e + 2332 >> 2])) <= 0) break a;
																	for (s = 8 + (G + (N - c << 2) | 0) | 0, r = a[d + 104 >> 1], t = a[d + 102 >> 1], c = a[d + 100 >> 1], B = a[d + 98 >> 1], d = a[d + 96 >> 1], C = 0; E = C << 2, D = b[s >> 2], v = w(d, D >> 16) + (w(d, 65535 & D) >> 16) | 0, D = b[s - 4 >> 2], v = (v + w(B, D >> 16) | 0) + (w(B, 65535 & D) >> 16) | 0, D = b[s - 8 >> 2], v = (v + w(c, D >> 16) | 0) + (w(c, 65535 & D) >> 16) | 0, D = b[s - 12 >> 2], v = (v + w(t, D >> 16) | 0) + (w(t, 65535 & D) >> 16) | 0, D = b[s - 16 >> 2], D = 4 + (b[E + P >> 2] + ((v + w(r, D >> 16) | 0) + (w(r, 65535 & D) >> 16) << 1) | 0) | 0, b[y + E >> 2] = D, b[G + (N << 2) >> 2] = D << 1, N = N + 1 | 0, s = s + 4 | 0, (0 | h) != (0 | (C = C + 1 | 0)););
																	r = y;
																}
																if (!((0 | h) <= 0)) {
																	B = r;
																	o: switch ((D = b[e + 2340 >> 2]) - 10 | 0) {
																		case 0:
																		case 6: break o;
																		default: break f;
																	}
																	for (E = Z << 10 >> 16, re = D >>> 1 | 0, Ae = 1 + (Z >> 21) >> 1, Z = a[o + 30 >> 1], W = a[o + 28 >> 1], H = a[o + 26 >> 1], L = a[o + 24 >> 1], j = a[o + 22 >> 1], R = a[o + 20 >> 1], V = a[o + 18 >> 1], I = a[o + 16 >> 1], x = a[o + 14 >> 1], Y = a[o + 12 >> 1], X = a[o + 10 >> 1], J = a[o + 8 >> 1], K = a[o + 6 >> 1], q = a[o + 4 >> 1], _ = a[o + 2 >> 1], $ = a[o >> 1], t = b[u + 28 >> 2], r = b[u + 36 >> 2], o = b[u + 44 >> 2], c = b[u + 52 >> 2], s = b[u + 60 >> 2], C = 0; v = (w(s >> 16, $) + re | 0) + (w(65535 & s, $) >> 16) | 0, d = b[56 + (s = (F = C << 2) + u | 0) >> 2], v = (((v + w(d >> 16, _) | 0) + (w(65535 & d, _) >> 16) | 0) + w(c >> 16, q) | 0) + (w(65535 & c, q) >> 16) | 0, c = b[s + 48 >> 2], v = (((v + w(c >> 16, K) | 0) + (w(65535 & c, K) >> 16) | 0) + w(J, o >> 16) | 0) + (w(J, 65535 & o) >> 16) | 0, o = b[s + 40 >> 2], v = (((v + w(X, o >> 16) | 0) + (w(X, 65535 & o) >> 16) | 0) + w(Y, r >> 16) | 0) + (w(Y, 65535 & r) >> 16) | 0, r = b[s + 32 >> 2], v = (((v + w(x, r >> 16) | 0) + (w(x, 65535 & r) >> 16) | 0) + w(I, t >> 16) | 0) + (w(I, 65535 & t) >> 16) | 0, t = b[s + 24 >> 2], t = (v + w(V, t >> 16) | 0) + (w(V, 65535 & t) >> 16) | 0, ie = u + (C + 16 << 2) | 0, 16 == (0 | D) && (v = t, t = b[s + 20 >> 2], v = (v + w(R, t >> 16) | 0) + (w(R, 65535 & t) >> 16) | 0, t = b[s + 16 >> 2], v = (v + w(j, t >> 16) | 0) + (w(j, 65535 & t) >> 16) | 0, t = b[s + 12 >> 2], v = (v + w(L, t >> 16) | 0) + (w(L, 65535 & t) >> 16) | 0, t = b[s + 8 >> 2], v = (v + w(H, t >> 16) | 0) + (w(H, 65535 & t) >> 16) | 0, t = b[s + 4 >> 2], v = (v + w(W, t >> 16) | 0) + (w(W, 65535 & t) >> 16) | 0, t = b[s >> 2], t = (v + w(Z, t >> 16) | 0) + (w(Z, 65535 & t) >> 16) | 0), s = (0 | (F = (t = ((0 | (t = (0 | t) <= -134217728 ? -134217728 : t)) >= 134217727 ? 134217727 : t) << 4) + (s = b[B + F >> 2]) | 0)) >= 0 ? (t & s) < 0 ? -2147483648 : F : (t | s) >= 0 ? 2147483647 : F, b[ie >> 2] = s, t = (w(E, s >> 16) + w(s, Ae) | 0) + (w(E, 65535 & s) >> 16) | 0, a[(C << 1) + f >> 1] = (0 | t) > 8388479 ? 32767 : (0 | t) < -8388736 ? -32768 : 1 + (t >>> 7 | 0) >>> 1 | 0, t = r, r = o, o = c, c = d, (0 | h) != (0 | (C = C + 1 | 0)););
																}
															}
															if (o = b[4 + (r = (t = h << 2) + u | 0) >> 2], b[u >> 2] = b[r >> 2], b[u + 4 >> 2] = o, o = b[r + 60 >> 2], b[u + 56 >> 2] = b[r + 56 >> 2], b[u + 60 >> 2] = o, o = b[r + 52 >> 2], b[u + 48 >> 2] = b[r + 48 >> 2], b[u + 52 >> 2] = o, o = b[r + 44 >> 2], b[u + 40 >> 2] = b[r + 40 >> 2], b[u + 44 >> 2] = o, o = b[r + 36 >> 2], b[u + 32 >> 2] = b[r + 32 >> 2], b[u + 36 >> 2] = o, o = b[r + 28 >> 2], b[u + 24 >> 2] = b[r + 24 >> 2], b[u + 28 >> 2] = o, o = b[r + 20 >> 2], b[u + 16 >> 2] = b[r + 16 >> 2], b[u + 20 >> 2] = o, o = b[r + 12 >> 2], b[u + 8 >> 2] = b[r + 8 >> 2], b[u + 12 >> 2] = o, f = (h << 1) + f | 0, P = t + P | 0, !((0 | (z = z + 1 | 0)) < b[e + 2324 >> 2])) break;
														}
														t = b[u + 4 >> 2], b[(r = e + 1284 | 0) >> 2] = b[u >> 2], b[r + 4 >> 2] = t, t = b[u + 60 >> 2], b[r + 56 >> 2] = b[u + 56 >> 2], b[r + 60 >> 2] = t, t = b[u + 52 >> 2], b[r + 48 >> 2] = b[u + 48 >> 2], b[r + 52 >> 2] = t, t = b[u + 44 >> 2], b[r + 40 >> 2] = b[u + 40 >> 2], b[r + 44 >> 2] = t, t = b[u + 36 >> 2], b[r + 32 >> 2] = b[u + 32 >> 2], b[r + 36 >> 2] = t, t = b[u + 28 >> 2], b[r + 24 >> 2] = b[u + 24 >> 2], b[r + 28 >> 2] = t, t = b[u + 20 >> 2], b[r + 16 >> 2] = b[u + 16 >> 2], b[r + 20 >> 2] = t, t = b[u + 12 >> 2], b[r + 8 >> 2] = b[u + 8 >> 2], b[r + 12 >> 2] = t, S = T + 32 | 0;
														break t;
													}
													Cr(10026, 3773, 144), l();
												}
												Cr(7280, 3773, 199), l();
											}
											if (fe(e, Q, A, 0), b[e + 4160 >> 2] = 0, r = n[0 | U], b[e + 4164 >> 2] = r, r >>> 0 >= 3) break r;
											b[e + 2376 >> 2] = 0;
											break A;
										}
										fe(e, Q, A, 1);
									}
									if ((0 | (t = b[e + 2336 >> 2])) < (0 | (r = b[e + 2328 >> 2]))) break e;
									if (Ke(vr(f = e + 1348 | 0, o = f + (r << 1) | 0, r = t - r << 1) + r | 0, A, b[e + 2328 >> 2] << 1), t = 0, o = 0, c = 0, r = 0, S = y = S - 32 | 0, (0 | (v = b[e + 2316 >> 2])) != b[e + 4156 >> 2]) {
										if (f = 32767 / ((s = b[e + 2340 >> 2]) + 1 | 0) | 0, !((0 | s) <= 0)) {
											if (s >>> 0 >= 4) for (d = -4 & s, h = e + 4052 | 0; o = f + o | 0, a[(P = t << 1) + h >> 1] = o, o = f + o | 0, a[h + (2 | P) >> 1] = o, o = f + o | 0, a[h + (4 | P) >> 1] = o, o = f + o | 0, a[h + (6 | P) >> 1] = o, t = t + 4 | 0, (0 | d) != (0 | (c = c + 4 | 0)););
											if (c = 3 & s) for (; o = f + o | 0, a[4052 + ((t << 1) + e | 0) >> 1] = o, t = t + 1 | 0, (0 | c) != (0 | (r = r + 1 | 0)););
										}
										b[e + 4156 >> 2] = v, b[(r = e + 4148 | 0) >> 2] = 0, b[r + 4 >> 2] = 3176576;
									}
									h = Q, Q = p, s = e + 2772 | 0;
									A: {
										i: {
											if (!b[e + 4160 >> 2]) {
												if (!b[e + 4164 >> 2]) {
													if (!((0 | (f = b[e + 2340 >> 2])) <= 0)) {
														if (t = 0, 1 != (0 | f)) for (v = -2 & f, o = e + 4052 | 0, c = e + 2344 | 0, r = 0; B = p = a[(d = (P = t << 1) + o | 0) >> 1], p = a[c + P >> 1] - p | 0, a[d >> 1] = B + ((w(65535 & p, 16348) >>> 16 | 0) + w(p >>> 16 | 0, 16348) | 0), P = a[(d = (p = 2 | P) + o | 0) >> 1], p = a[c + p >> 1] - P | 0, a[d >> 1] = P + ((w(65535 & p, 16348) >>> 16 | 0) + w(p >>> 16 | 0, 16348) | 0), t = t + 2 | 0, (0 | v) != (0 | (r = r + 2 | 0)););
														1 & f && (r = a[(f = 4052 + (t = (t << 1) + e | 0) | 0) >> 1], t = a[t + 2344 >> 1] - r | 0, a[f >> 1] = r + ((w(65535 & t, 16348) >>> 16 | 0) + w(t >>> 16 | 0, 16348) | 0));
													}
													if ((0 | (P = b[e + 2324 >> 2])) <= 0) o = 0;
													else {
														if (r = 0, t = 0, o = 0, f = 0, P >>> 0 >= 4) for (C = -4 & P, p = h + 16 | 0, c = 0; v = (0 | (d = b[p + (t << 2) >> 2])) > (0 | f), d = (0 | (B = b[p + ((z = 1 | t) << 2) >> 2])) > (0 | (f = v ? d : f)), B = (0 | (u = b[p + ((N = 2 | t) << 2) >> 2])) > (0 | (f = d ? B : f)), f = (u = (0 | (Z = b[p + ((G = 3 | t) << 2) >> 2])) > (0 | (f = B ? u : f))) ? Z : f, o = u ? G : B ? N : d ? z : v ? t : o, t = t + 4 | 0, (0 | C) != (0 | (c = c + 4 | 0)););
														if (p = 3 & P) for (; f = (c = (0 | (v = b[16 + (h + (t << 2) | 0) >> 2])) > (0 | f)) ? v : f, o = c ? t : o, t = t + 1 | 0, (0 | p) != (0 | (r = r + 1 | 0)););
													}
													if (vr(s + ((r = b[e + 2332 >> 2]) << 2) | 0, s, w(r, (P << 2) - 4 | 0)), r = b[e + 2332 >> 2], Ke(s, 4 + ((w(r, o) << 2) + e | 0) | 0, r << 2), !((0 | (o = b[e + 2324 >> 2])) <= 0)) for (t = b[e + 4148 >> 2], f = 0; c = t, t = b[16 + (r = h + (f << 2) | 0) >> 2] - t | 0, t = c + w(t >> 16, 4634) + (w(65535 & t, 4634) >>> 16) | 0, b[e + 4148 >> 2] = t, (0 | (r = b[r + 16 >> 2])) < ((w(t >> 16, -19140) + t | 0) + (w(65535 & t, -19140) >> 16) | 0) && (b[e + 4148 >> 2] = r, t = r), (0 | o) != (0 | (f = f + 1 | 0)););
												}
												if (!b[e + 4160 >> 2]) break i;
											}
											S = p = y - (79 + (Q << 2) & -16) | 0, r = (t = g[e + 4228 >> 1]) << 16 >> 16, f = b[e + 4248 >> 2], o = (f = ((w(t, o = f << 16 >> 16) >> 16) + w(o, r >> 16) | 0) + w(r, 1 + (f >> 15) >> 1) | 0) >> 16;
											t: if ((0 | (t = b[e + 4148 >> 2])) < 8388609 & (0 | f) <= 2097151) P = f << 16 >> 16, t = ((w(c = t << 16 >> 16, t >> 16) - (((w(P, 65535 & f) >> 16) + w(o, P) | 0) + w(f, 1 + (f >> 15) >>> 1 | 0) << 5) | 0) + (w(c, 65535 & t) >> 16) | 0) + w(t, 1 + (t >> 15) >> 1) | 0, c = 0, (0 | t) <= 0 || (24 != (0 | (r = m(t))) && (t = t >>> 0 <= 127 ? t << r - 24 | t >>> 56 - r : t << r + 8 | t >>> 24 - r), c = (w(w(r = (1 & r ? 32768 : 46214) >>> (r >>> 1) | 0, 127 & t), 213) >>> 16 | 0) + r << 8);
											else {
												if (c = 0, (0 | (t = w(t >>= 16, t) - (w(o, o) << 5) | 0)) <= 0) break t;
												24 != (0 | (r = m(t))) && (t = t >>> 0 <= 127 ? t << r - 24 | t >>> 56 - r : t << r + 8 | t >>> 24 - r), c = -65536 & w(65536 | w(127 & t, 213), (1 & r ? 32768 : 46214) >>> (r >>> 1) | 0);
											}
											for (P = p - -64 | 0, f = 255; f = (t = f) >>> 1 | 0, (0 | t) > (0 | Q););
											if (o = b[e + 4152 >> 2], !((0 | Q) <= 0)) {
												if (v = 1 & Q, 1 != (0 | Q)) for (d = -2 & Q, f = 0, r = 0; B = f << 2, o = w(o, 196314165) + 907633515 | 0, b[B + P >> 2] = b[s + ((t & o >>> 24) << 2) >> 2], o = w(o, 196314165) + 907633515 | 0, b[P + (4 | B) >> 2] = b[s + ((t & o >>> 24) << 2) >> 2], f = f + 2 | 0, (0 | d) != (0 | (r = r + 2 | 0)););
												else f = 0;
												v && (o = w(o, 196314165) + 907633515 | 0, b[P + (f << 2) >> 2] = b[s + ((t & o >>> 24) << 2) >> 2]);
											}
											b[e + 4152 >> 2] = o, ge(y, e + 4052 | 0, b[e + 2340 >> 2]), t = b[4 + (r = e + 4140 | 0) >> 2], b[p + 56 >> 2] = b[r >> 2], b[p + 60 >> 2] = t, t = b[4 + (r = e + 4132 | 0) >> 2], b[p + 48 >> 2] = b[r >> 2], b[p + 52 >> 2] = t, t = b[4 + (r = e + 4124 | 0) >> 2], b[p + 40 >> 2] = b[r >> 2], b[p + 44 >> 2] = t, t = b[4 + (r = e + 4116 | 0) >> 2], b[p + 32 >> 2] = b[r >> 2], b[p + 36 >> 2] = t, t = b[4 + (r = e + 4108 | 0) >> 2], b[p + 24 >> 2] = b[r >> 2], b[p + 28 >> 2] = t, t = b[4 + (r = e + 4100 | 0) >> 2], b[p + 16 >> 2] = b[r >> 2], b[p + 20 >> 2] = t, t = b[4 + (r = e + 4092 | 0) >> 2], b[p + 8 >> 2] = b[r >> 2], b[p + 12 >> 2] = t, t = b[4 + (r = v = e + 4084 | 0) >> 2], b[p >> 2] = b[r >> 2], b[p + 4 >> 2] = t;
											t: {
												f: switch ((d = b[e + 2340 >> 2]) - 10 | 0) {
													case 0:
													case 6: break t;
												}
												Cr(7280, 4423, 153), l();
											}
											if ((0 | Q) > 0) for (x = d >>> 1 | 0, B = c << 10 >> 16, Y = 1 + (c >> 21) >> 1, s = b[p + 28 >> 2], o = b[p + 36 >> 2], c = b[p + 44 >> 2], r = b[p + 52 >> 2], t = b[p + 60 >> 2], u = a[y + 30 >> 1], C = a[y + 28 >> 1], z = a[y + 26 >> 1], N = a[y + 24 >> 1], G = a[y + 22 >> 1], Z = a[y + 20 >> 1], M = a[y + 18 >> 1], T = a[y + 16 >> 1], D = a[y + 14 >> 1], E = a[y + 12 >> 1], W = a[y + 10 >> 1], H = a[y + 8 >> 1], L = a[y + 6 >> 1], j = a[y + 4 >> 1], R = a[y + 2 >> 1], V = a[y >> 1], f = 0; I = (x + w(V, t >> 16) | 0) + (w(V, 65535 & t) >> 16) | 0, P = b[56 + (t = p + (f << 2) | 0) >> 2], I = (((I + w(R, P >> 16) | 0) + (w(R, 65535 & P) >> 16) | 0) + w(j, r >> 16) | 0) + (w(j, 65535 & r) >> 16) | 0, r = b[t + 48 >> 2], I = (((I + w(L, r >> 16) | 0) + (w(L, 65535 & r) >> 16) | 0) + w(H, c >> 16) | 0) + (w(H, 65535 & c) >> 16) | 0, c = b[t + 40 >> 2], I = (((I + w(W, c >> 16) | 0) + (w(W, 65535 & c) >> 16) | 0) + w(E, o >> 16) | 0) + (w(E, 65535 & o) >> 16) | 0, o = b[t + 32 >> 2], I = (((I + w(D, o >> 16) | 0) + (w(D, 65535 & o) >> 16) | 0) + w(T, s >> 16) | 0) + (w(T, 65535 & s) >> 16) | 0, s = b[t + 24 >> 2], s = (I + w(M, s >> 16) | 0) + (w(M, 65535 & s) >> 16) | 0, 16 == (0 | d) && (I = s, s = b[t + 20 >> 2], I = (I + w(Z, s >> 16) | 0) + (w(Z, 65535 & s) >> 16) | 0, s = b[t + 16 >> 2], I = (I + w(G, s >> 16) | 0) + (w(G, 65535 & s) >> 16) | 0, s = b[t + 12 >> 2], I = (I + w(N, s >> 16) | 0) + (w(N, 65535 & s) >> 16) | 0, s = b[t + 8 >> 2], I = (I + w(z, s >> 16) | 0) + (w(z, 65535 & s) >> 16) | 0, s = b[t + 4 >> 2], t = b[t >> 2], s = (((I + w(C, s >> 16) | 0) + (w(C, 65535 & s) >> 16) | 0) + w(u, t >> 16) | 0) + (w(u, 65535 & t) >> 16) | 0), t = (0 | (I = (t = ((0 | (t = (0 | s) <= -134217728 ? -134217728 : s)) >= 134217727 ? 134217727 : t) << 4) + (s = b[(X = p + (f + 16 << 2) | 0) >> 2]) | 0)) >= 0 ? (t & s) < 0 ? -2147483648 : I : (t | s) >= 0 ? 2147483647 : I, b[X >> 2] = t, I = (f << 1) + A | 0, s = (w(B, t >> 16) + w(t, Y) | 0) + (w(B, 65535 & t) >> 16) | 0, s = (0 | (s = a[I >> 1] + ((0 | s) > 8388479 ? 32767 : (0 | s) < -8388736 ? -32768 : 1 + (s >> 7) >> 1) | 0)) <= -32768 ? -32768 : s, a[I >> 1] = (0 | s) >= 32767 ? 32767 : s, s = o, o = c, c = r, r = P, (0 | Q) != (0 | (f = f + 1 | 0)););
											t = b[4 + (r = p + (Q << 2) | 0) >> 2], b[v >> 2] = b[r >> 2], b[v + 4 >> 2] = t, t = b[r + 60 >> 2], b[v + 56 >> 2] = b[r + 56 >> 2], b[v + 60 >> 2] = t, t = b[r + 52 >> 2], b[v + 48 >> 2] = b[r + 48 >> 2], b[v + 52 >> 2] = t, t = b[r + 44 >> 2], b[v + 40 >> 2] = b[r + 40 >> 2], b[v + 44 >> 2] = t, t = b[r + 36 >> 2], b[v + 32 >> 2] = b[r + 32 >> 2], b[v + 36 >> 2] = t, t = b[r + 28 >> 2], b[v + 24 >> 2] = b[r + 24 >> 2], b[v + 28 >> 2] = t, t = b[r + 20 >> 2], b[v + 16 >> 2] = b[r + 16 >> 2], b[v + 20 >> 2] = t, t = b[r + 12 >> 2], b[v + 8 >> 2] = b[r + 8 >> 2], b[v + 12 >> 2] = t;
											break A;
										}
										wr(e + 4084 | 0, 0, b[e + 2340 >> 2] << 2);
									}
									if (S = f = (S = y + 32 | 0) - 16 | 0, b[e + 4160 >> 2]) er(e + 4232 | 0, e + 4236 | 0, A, Q), b[e + 4220 >> 2] = 1;
									else {
										A: if (b[e + 4220 >> 2] && (er(f + 8 | 0, f + 12 | 0, A, Q), (0 | (r = b[f + 12 >> 2])) > (0 | (t = b[e + 4236 >> 2])) ? b[(o = e + 4232 | 0) >> 2] = b[o >> 2] >> r - t : (0 | r) >= (0 | t) || (b[f + 8 >> 2] = b[f + 8 >> 2] >> t - r), !((0 | (t = b[f + 8 >> 2])) <= (0 | (r = b[e + 4232 >> 2])) || (s = r << (c = m(r)) - 1, b[e + 4232 >> 2] = s, r = 0, o = 0, (0 | (t = (0 | s) / (0 | ((0 | (t = (d = t) >> ((0 | (t = 25 - c | 0)) > 0 ? t : 0))) <= 1 ? 1 : t)) | 0)) > 0 && (24 != (0 | (o = m(t))) && (t = t >>> 0 <= 127 ? t << o - 24 | t >>> 56 - o : t << o + 8 | t >>> 24 - o), o = (w(w(c = 127 & t, t = (1 & o ? 32768 : 46214) >>> (o >>> 1) | 0), 213) >>> 16 | 0) + t << 4), (0 | Q) <= 0)))) for (c = (65536 - o | 0) / (0 | Q) << 2;;) {
											if (t = a[(s = (r << 1) + A | 0) >> 1], a[s >> 1] = w(t, o >>> 16 | 0) + (w(t, 65532 & o) >>> 16 | 0), (0 | (o = o + c | 0)) > 65536) break A;
											if ((0 | Q) == (0 | (r = r + 1 | 0))) break;
										}
										b[e + 4220 >> 2] = 0;
									}
									return S = f + 16 | 0, b[e + 2308 >> 2] = b[(h + (b[e + 2324 >> 2] << 2) | 0) - 4 >> 2], b[i >> 2] = Q, S = h + 144 | 0, 0;
								}
								Cr(5859, 3792, 58), l();
							}
							Cr(8396, 3792, 94), l();
						}
						Cr(2257, 3792, 106), l();
					}
					function Ae(e) {
						var r, A = 0, i = 0, t = 0, f = 0, n = 0, a = 0, o = 0, s = 0, c = 0, u = 0, l = 0, g = 0;
						S = r = S - 16 | 0;
						e: {
							r: {
								A: {
									i: {
										t: {
											f: {
												n: {
													a: {
														o: {
															if ((e |= 0) >>> 0 <= 244) {
																if (3 & (A = (a = b[14985]) >>> (i = (o = e >>> 0 < 11 ? 16 : e + 11 & -8) >>> 3 | 0) | 0)) {
																	A = 59980 + (e = (i = i + (1 & ~A) | 0) << 3) | 0, t = b[e + 59988 >> 2], (0 | A) != (0 | (e = b[t + 8 >> 2])) ? (b[e + 12 >> 2] = A, b[A + 8 >> 2] = e) : (l = 59940, g = LA(i) & a, b[l >> 2] = g), e = t + 8 | 0, A = i << 3, b[t + 4 >> 2] = 3 | A, b[4 + (A = A + t | 0) >> 2] = 1 | b[A + 4 >> 2];
																	break e;
																}
																if ((u = b[14987]) >>> 0 >= o >>> 0) break o;
																if (A) {
																	A = 59980 + (e = (t = VA(0 - (e = (0 - (e = 2 << i) | e) & A << i) & e)) << 3) | 0, f = b[e + 59988 >> 2], (0 | A) != (0 | (e = b[f + 8 >> 2])) ? (b[e + 12 >> 2] = A, b[A + 8 >> 2] = e) : (a = LA(t) & a, b[14985] = a), b[f + 4 >> 2] = 3 | o, t = (e = t << 3) - o | 0, b[4 + (i = f + o | 0) >> 2] = 1 | t, b[e + f >> 2] = t, u && (A = 59980 + (-8 & u) | 0, n = b[14990], (e = 1 << (u >>> 3)) & a ? e = b[A + 8 >> 2] : (b[14985] = e | a, e = A), b[A + 8 >> 2] = n, b[e + 12 >> 2] = n, b[n + 12 >> 2] = A, b[n + 8 >> 2] = e), e = f + 8 | 0, b[14990] = i, b[14987] = t;
																	break e;
																}
																if (!(c = b[14986])) break o;
																for (i = b[60244 + (VA(0 - c & c) << 2) >> 2], n = (-8 & b[i + 4 >> 2]) - o | 0, A = i; (e = b[A + 16 >> 2]) || (e = b[A + 20 >> 2]);) n = (t = (A = (-8 & b[e + 4 >> 2]) - o | 0) >>> 0 < n >>> 0) ? A : n, i = t ? e : i, A = e;
																if (s = b[i + 24 >> 2], (0 | (t = b[i + 12 >> 2])) != (0 | i)) {
																	e = b[i + 8 >> 2], b[e + 12 >> 2] = t, b[t + 8 >> 2] = e;
																	break r;
																}
																if (!(e = b[(A = i + 20 | 0) >> 2])) {
																	if (!(e = b[i + 16 >> 2])) break a;
																	A = i + 16 | 0;
																}
																for (; f = A, t = e, (e = b[(A = e + 20 | 0) >> 2]) || (A = t + 16 | 0, e = b[t + 16 >> 2]););
																b[f >> 2] = 0;
																break r;
															}
															if (o = -1, !(e >>> 0 > 4294967231) && (o = -8 & (e = e + 11 | 0), c = b[14986])) {
																n = 0 - o | 0, a = 0, o >>> 0 < 256 || (a = 31, o >>> 0 > 16777215 || (a = 62 + ((o >>> 38 - (e = m(e >>> 8 | 0)) & 1) - (e << 1) | 0) | 0));
																s: {
																	c: {
																		if (A = b[60244 + (a << 2) >> 2]) for (e = 0, i = o << (31 != (0 | a) ? 25 - (a >>> 1 | 0) | 0 : 0);;) {
																			if (!((f = (-8 & b[A + 4 >> 2]) - o | 0) >>> 0 >= n >>> 0 || (t = A, n = f, f))) {
																				n = 0, e = A;
																				break c;
																			}
																			if (f = b[A + 20 >> 2], A = b[16 + ((i >>> 29 & 4) + A | 0) >> 2], e = f ? (0 | f) == (0 | A) ? e : f : e, i <<= 1, !A) break;
																		}
																		else e = 0;
																		if (!(e | t)) {
																			if (t = 0, !(e = (0 - (e = 2 << a) | e) & c)) break o;
																			e = b[60244 + (VA(e & 0 - e) << 2) >> 2];
																		}
																		if (!e) break s;
																	}
																	for (; n = (i = (A = (-8 & b[e + 4 >> 2]) - o | 0) >>> 0 < n >>> 0) ? A : n, t = i ? e : t, e = (A = b[e + 16 >> 2]) || b[e + 20 >> 2];);
																}
																if (!(!t | b[14987] - o >>> 0 <= n >>> 0)) {
																	if (a = b[t + 24 >> 2], (0 | t) != (0 | (i = b[t + 12 >> 2]))) {
																		e = b[t + 8 >> 2], b[e + 12 >> 2] = i, b[i + 8 >> 2] = e;
																		break A;
																	}
																	if (!(e = b[(A = t + 20 | 0) >> 2])) {
																		if (!(e = b[t + 16 >> 2])) break n;
																		A = t + 16 | 0;
																	}
																	for (; f = A, i = e, (e = b[(A = e + 20 | 0) >> 2]) || (A = i + 16 | 0, e = b[i + 16 >> 2]););
																	b[f >> 2] = 0;
																	break A;
																}
															}
														}
														if ((e = b[14987]) >>> 0 >= o >>> 0) {
															t = b[14990], (A = e - o | 0) >>> 0 >= 16 ? (b[4 + (i = t + o | 0) >> 2] = 1 | A, b[e + t >> 2] = A, b[t + 4 >> 2] = 3 | o) : (b[t + 4 >> 2] = 3 | e, b[4 + (e = e + t | 0) >> 2] = 1 | b[e + 4 >> 2], i = 0, A = 0), b[14987] = A, b[14990] = i, e = t + 8 | 0;
															break e;
														}
														if ((s = b[14988]) >>> 0 > o >>> 0) {
															A = s - o | 0, b[14988] = A, e = (i = b[14991]) + o | 0, b[14991] = e, b[e + 4 >> 2] = 1 | A, b[i + 4 >> 2] = 3 | o, e = i + 8 | 0;
															break e;
														}
														if (e = 0, c = o + 47 | 0, b[15103] ? i = b[15105] : (b[15106] = -1, b[15107] = -1, b[15104] = 4096, b[15105] = 4096, b[15103] = r + 12 & -16 ^ 1431655768, b[15108] = 0, b[15096] = 0, i = 4096), (A = (f = c + i | 0) & (n = 0 - i | 0)) >>> 0 <= o >>> 0) break e;
														if ((t = b[15095]) && t >>> 0 < (a = (i = b[15093]) + A | 0) >>> 0 | i >>> 0 >= a >>> 0) break e;
														o: {
															if (!(4 & k[60384])) {
																s: {
																	c: {
																		u: {
																			l: {
																				if (t = b[14991]) for (e = 60388;;) {
																					if ((i = b[e >> 2]) >>> 0 <= t >>> 0 & t >>> 0 < i + b[e + 4 >> 2] >>> 0) break l;
																					if (!(e = b[e + 8 >> 2])) break;
																				}
																				if (-1 == (0 | (i = yA(0)))) break s;
																				if (a = A, (e = (t = b[15104]) - 1 | 0) & i && (a = (A - i | 0) + (e + i & 0 - t) | 0), a >>> 0 <= o >>> 0) break s;
																				if ((t = b[15095]) && t >>> 0 < (n = (e = b[15093]) + a | 0) >>> 0 | e >>> 0 >= n >>> 0) break s;
																				if ((0 | i) != (0 | (e = yA(a)))) break u;
																				break o;
																			}
																			if ((0 | (i = yA(a = n & f - s))) == (b[e >> 2] + b[e + 4 >> 2] | 0)) break c;
																			e = i;
																		}
																		if (-1 == (0 | e)) break s;
																		if (o + 48 >>> 0 <= a >>> 0) {
																			i = e;
																			break o;
																		}
																		if (-1 == (0 | yA(i = (i = b[15105]) + (c - a | 0) & 0 - i))) break s;
																		a = i + a | 0, i = e;
																		break o;
																	}
																	if (-1 != (0 | i)) break o;
																}
																b[15096] = 4 | b[15096];
															}
															if (-1 == (0 | (i = yA(A))) | -1 == (0 | (e = yA(0))) | e >>> 0 <= i >>> 0) break i;
															if ((a = e - i | 0) >>> 0 <= o + 40 >>> 0) break i;
														}
														e = b[15093] + a | 0, b[15093] = e, e >>> 0 > v[15094] && (b[15094] = e);
														o: {
															if (f = b[14991]) {
																for (e = 60388;;) {
																	if (((t = b[e >> 2]) + (A = b[e + 4 >> 2]) | 0) == (0 | i)) break o;
																	if (!(e = b[e + 8 >> 2])) break;
																}
																break f;
															}
															for ((e = b[14989]) >>> 0 <= i >>> 0 && e || (b[14989] = i), e = 0, b[15098] = a, b[15097] = i, b[14993] = -1, b[14994] = b[15103], b[15100] = 0; A = 59980 + (t = e << 3) | 0, b[t + 59988 >> 2] = A, b[t + 59992 >> 2] = A, 32 != (0 | (e = e + 1 | 0)););
															A = (t = a - 40 | 0) - (e = i + 8 & 7 ? -8 - i & 7 : 0) | 0, b[14988] = A, e = e + i | 0, b[14991] = e, b[e + 4 >> 2] = 1 | A, b[4 + (i + t | 0) >> 2] = 40, b[14992] = b[15107];
															break t;
														}
														if (8 & k[e + 12 | 0] | t >>> 0 > f >>> 0 | i >>> 0 <= f >>> 0) break f;
														b[e + 4 >> 2] = A + a, i = (e = f + 8 & 7 ? -8 - f & 7 : 0) + f | 0, b[14991] = i, e = (A = b[14988] + a | 0) - e | 0, b[14988] = e, b[i + 4 >> 2] = 1 | e, b[4 + (A + f | 0) >> 2] = 40, b[14992] = b[15107];
														break t;
													}
													t = 0;
													break r;
												}
												i = 0;
												break A;
											}
											v[14989] > i >>> 0 && (b[14989] = i), A = i + a | 0, e = 60388;
											f: {
												n: {
													a: {
														o: {
															s: {
																c: {
																	for (;;) {
																		if ((0 | A) != b[e >> 2]) {
																			if (e = b[e + 8 >> 2]) continue;
																			break c;
																		}
																		break;
																	}
																	if (!(8 & k[e + 12 | 0])) break s;
																}
																for (e = 60388;;) {
																	if ((A = b[e >> 2]) >>> 0 <= f >>> 0 && (n = A + b[e + 4 >> 2] | 0) >>> 0 > f >>> 0) break o;
																	e = b[e + 8 >> 2];
																}
															}
															if (b[e >> 2] = i, b[e + 4 >> 2] = b[e + 4 >> 2] + a, b[4 + (c = (i + 8 & 7 ? -8 - i & 7 : 0) + i | 0) >> 2] = 3 | o, e = (a = A + (A + 8 & 7 ? -8 - A & 7 : 0) | 0) - (s = o + c | 0) | 0, (0 | f) == (0 | a)) {
																b[14991] = s, e = b[14988] + e | 0, b[14988] = e, b[s + 4 >> 2] = 1 | e;
																break n;
															}
															if (b[14990] == (0 | a)) {
																b[14990] = s, e = b[14987] + e | 0, b[14987] = e, b[s + 4 >> 2] = 1 | e, b[e + s >> 2] = e;
																break n;
															}
															if (1 == (3 & (n = b[a + 4 >> 2]))) {
																f = -8 & n;
																s: if (n >>> 0 <= 255) {
																	if ((0 | (i = b[a + 12 >> 2])) == (0 | (A = b[a + 8 >> 2]))) {
																		l = 59940, g = b[14985] & LA(n >>> 3 | 0), b[l >> 2] = g;
																		break s;
																	}
																	b[A + 12 >> 2] = i, b[i + 8 >> 2] = A;
																} else {
																	if (o = b[a + 24 >> 2], (0 | a) == (0 | (i = b[a + 12 >> 2]))) if ((A = b[(n = a + 20 | 0) >> 2]) || (A = b[(n = a + 16 | 0) >> 2])) {
																		for (; t = n, (A = b[(n = (i = A) + 20 | 0) >> 2]) || (n = i + 16 | 0, A = b[i + 16 >> 2]););
																		b[t >> 2] = 0;
																	} else i = 0;
																	else A = b[a + 8 >> 2], b[A + 12 >> 2] = i, b[i + 8 >> 2] = A;
																	if (o) {
																		t = b[a + 28 >> 2];
																		c: {
																			if (b[(A = 60244 + (t << 2) | 0) >> 2] == (0 | a)) {
																				if (b[A >> 2] = i, i) break c;
																				l = 59944, g = b[14986] & LA(t), b[l >> 2] = g;
																				break s;
																			}
																			if (b[o + (b[o + 16 >> 2] == (0 | a) ? 16 : 20) >> 2] = i, !i) break s;
																		}
																		b[i + 24 >> 2] = o, (A = b[a + 16 >> 2]) && (b[i + 16 >> 2] = A, b[A + 24 >> 2] = i), (A = b[a + 20 >> 2]) && (b[i + 20 >> 2] = A, b[A + 24 >> 2] = i);
																	}
																}
																n = b[4 + (a = f + a | 0) >> 2], e = e + f | 0;
															}
															if (b[a + 4 >> 2] = -2 & n, b[s + 4 >> 2] = 1 | e, b[e + s >> 2] = e, e >>> 0 <= 255) {
																A = 59980 + (-8 & e) | 0, (i = b[14985]) & (e = 1 << (e >>> 3)) ? e = b[A + 8 >> 2] : (b[14985] = e | i, e = A), b[A + 8 >> 2] = s, b[e + 12 >> 2] = s, b[s + 12 >> 2] = A, b[s + 8 >> 2] = e;
																break n;
															}
															if (n = 31, e >>> 0 <= 16777215 && (n = 62 + ((e >>> 38 - (A = m(e >>> 8 | 0)) & 1) - (A << 1) | 0) | 0), b[s + 28 >> 2] = n, b[s + 16 >> 2] = 0, b[s + 20 >> 2] = 0, A = 60244 + (n << 2) | 0, (t = b[14986]) & (i = 1 << n)) {
																for (n = e << (31 != (0 | n) ? 25 - (n >>> 1 | 0) | 0 : 0), i = b[A >> 2];;) {
																	if (A = i, (-8 & b[i + 4 >> 2]) == (0 | e)) break a;
																	if (i = n >>> 29 | 0, n <<= 1, !(i = b[16 + (t = (4 & i) + A | 0) >> 2])) break;
																}
																b[t + 16 >> 2] = s;
															} else b[14986] = i | t, b[A >> 2] = s;
															b[s + 24 >> 2] = A, b[s + 12 >> 2] = s, b[s + 8 >> 2] = s;
															break n;
														}
														for (A = (t = a - 40 | 0) - (e = i + 8 & 7 ? -8 - i & 7 : 0) | 0, b[14988] = A, e = e + i | 0, b[14991] = e, b[e + 4 >> 2] = 1 | A, b[4 + (i + t | 0) >> 2] = 40, b[14992] = b[15107], b[(t = (e = (n + (n - 39 & 7 ? 39 - n & 7 : 0) | 0) - 47 | 0) >>> 0 < f + 16 >>> 0 ? f : e) + 4 >> 2] = 27, e = b[15100], b[t + 16 >> 2] = b[15099], b[t + 20 >> 2] = e, e = b[15098], b[t + 8 >> 2] = b[15097], b[t + 12 >> 2] = e, b[15099] = t + 8, b[15098] = a, b[15097] = i, b[15100] = 0, e = t + 24 | 0; b[e + 4 >> 2] = 7, A = e + 8 | 0, e = e + 4 | 0, A >>> 0 < n >>> 0;);
														if ((0 | t) == (0 | f)) break t;
														if (b[t + 4 >> 2] = -2 & b[t + 4 >> 2], n = t - f | 0, b[f + 4 >> 2] = 1 | n, b[t >> 2] = n, n >>> 0 <= 255) {
															A = 59980 + (-8 & n) | 0, (i = b[14985]) & (e = 1 << (n >>> 3)) ? e = b[A + 8 >> 2] : (b[14985] = e | i, e = A), b[A + 8 >> 2] = f, b[e + 12 >> 2] = f, b[f + 12 >> 2] = A, b[f + 8 >> 2] = e;
															break t;
														}
														if (e = 31, n >>> 0 <= 16777215 && (e = 62 + ((n >>> 38 - (e = m(n >>> 8 | 0)) & 1) - (e << 1) | 0) | 0), b[f + 28 >> 2] = e, b[f + 16 >> 2] = 0, b[f + 20 >> 2] = 0, A = 60244 + (e << 2) | 0, (t = b[14986]) & (i = 1 << e)) {
															for (e = n << (31 != (0 | e) ? 25 - (e >>> 1 | 0) | 0 : 0), t = b[A >> 2];;) {
																if ((0 | n) == (-8 & b[(A = t) + 4 >> 2])) break f;
																if (i = e >>> 29 | 0, e <<= 1, !(t = b[16 + (i = (4 & i) + A | 0) >> 2])) break;
															}
															b[i + 16 >> 2] = f;
														} else b[14986] = i | t, b[A >> 2] = f;
														b[f + 24 >> 2] = A, b[f + 12 >> 2] = f, b[f + 8 >> 2] = f;
														break t;
													}
													e = b[A + 8 >> 2], b[e + 12 >> 2] = s, b[A + 8 >> 2] = s, b[s + 24 >> 2] = 0, b[s + 12 >> 2] = A, b[s + 8 >> 2] = e;
												}
												e = c + 8 | 0;
												break e;
											}
											e = b[A + 8 >> 2], b[e + 12 >> 2] = f, b[A + 8 >> 2] = f, b[f + 24 >> 2] = 0, b[f + 12 >> 2] = A, b[f + 8 >> 2] = e;
										}
										if (!((e = b[14988]) >>> 0 <= o >>> 0)) {
											A = e - o | 0, b[14988] = A, e = (i = b[14991]) + o | 0, b[14991] = e, b[e + 4 >> 2] = 1 | A, b[i + 4 >> 2] = 3 | o, e = i + 8 | 0;
											break e;
										}
									}
									b[14984] = 48, e = 0;
									break e;
								}
								A: if (a) {
									A = b[t + 28 >> 2];
									i: {
										if (b[(e = 60244 + (A << 2) | 0) >> 2] == (0 | t)) {
											if (b[e >> 2] = i, i) break i;
											c = LA(A) & c, b[14986] = c;
											break A;
										}
										if (b[a + (b[a + 16 >> 2] == (0 | t) ? 16 : 20) >> 2] = i, !i) break A;
									}
									b[i + 24 >> 2] = a, (e = b[t + 16 >> 2]) && (b[i + 16 >> 2] = e, b[e + 24 >> 2] = i), (e = b[t + 20 >> 2]) && (b[i + 20 >> 2] = e, b[e + 24 >> 2] = i);
								}
								A: if (n >>> 0 <= 15) e = n + o | 0, b[t + 4 >> 2] = 3 | e, b[4 + (e = e + t | 0) >> 2] = 1 | b[e + 4 >> 2];
								else if (b[t + 4 >> 2] = 3 | o, b[4 + (f = t + o | 0) >> 2] = 1 | n, b[f + n >> 2] = n, n >>> 0 <= 255) A = 59980 + (-8 & n) | 0, (i = b[14985]) & (e = 1 << (n >>> 3)) ? e = b[A + 8 >> 2] : (b[14985] = e | i, e = A), b[A + 8 >> 2] = f, b[e + 12 >> 2] = f, b[f + 12 >> 2] = A, b[f + 8 >> 2] = e;
								else {
									e = 31, n >>> 0 <= 16777215 && (e = 62 + ((n >>> 38 - (e = m(n >>> 8 | 0)) & 1) - (e << 1) | 0) | 0), b[f + 28 >> 2] = e, b[f + 16 >> 2] = 0, b[f + 20 >> 2] = 0, A = 60244 + (e << 2) | 0;
									i: {
										if ((i = 1 << e) & c) {
											for (e = n << (31 != (0 | e) ? 25 - (e >>> 1 | 0) | 0 : 0), o = b[A >> 2];;) {
												if ((-8 & b[(A = o) + 4 >> 2]) == (0 | n)) break i;
												if (i = e >>> 29 | 0, e <<= 1, !(o = b[16 + (i = (4 & i) + A | 0) >> 2])) break;
											}
											b[i + 16 >> 2] = f;
										} else b[14986] = i | c, b[A >> 2] = f;
										b[f + 24 >> 2] = A, b[f + 12 >> 2] = f, b[f + 8 >> 2] = f;
										break A;
									}
									e = b[A + 8 >> 2], b[e + 12 >> 2] = f, b[A + 8 >> 2] = f, b[f + 24 >> 2] = 0, b[f + 12 >> 2] = A, b[f + 8 >> 2] = e;
								}
								e = t + 8 | 0;
								break e;
							}
							r: if (s) {
								A = b[i + 28 >> 2];
								A: {
									if (b[(e = 60244 + (A << 2) | 0) >> 2] == (0 | i)) {
										if (b[e >> 2] = t, t) break A;
										l = 59944, g = LA(A) & c, b[l >> 2] = g;
										break r;
									}
									if (b[s + (b[s + 16 >> 2] == (0 | i) ? 16 : 20) >> 2] = t, !t) break r;
								}
								b[t + 24 >> 2] = s, (e = b[i + 16 >> 2]) && (b[t + 16 >> 2] = e, b[e + 24 >> 2] = t), (e = b[i + 20 >> 2]) && (b[t + 20 >> 2] = e, b[e + 24 >> 2] = t);
							}
							n >>> 0 <= 15 ? (e = n + o | 0, b[i + 4 >> 2] = 3 | e, b[4 + (e = e + i | 0) >> 2] = 1 | b[e + 4 >> 2]) : (b[i + 4 >> 2] = 3 | o, b[4 + (t = i + o | 0) >> 2] = 1 | n, b[t + n >> 2] = n, u && (A = 59980 + (-8 & u) | 0, f = b[14990], (e = 1 << (u >>> 3)) & a ? e = b[A + 8 >> 2] : (b[14985] = e | a, e = A), b[A + 8 >> 2] = f, b[e + 12 >> 2] = f, b[f + 12 >> 2] = A, b[f + 8 >> 2] = e), b[14990] = t, b[14987] = n), e = i + 8 | 0;
						}
						return S = r + 16 | 0, 0 | e;
					}
					function ie(e, r, A, i, t, f, n, o, s) {
						var c, u, g = 0, h = 0, m = 0, C = 0, D = 0, y = 0, I = P(0), E = 0, z = P(0), Z = P(0), G = 0, N = 0, W = 0, M = P(0), T = 0, F = 0, H = P(0), L = 0, j = 0, R = 0, V = P(0), X = 0, x = P(0), Y = 0;
						S = c = S - 32 | 0, b[c + 24 >> 2] = s, b[c + 28 >> 2] = i, h = b[e + 8 >> 2], g = b[h + 96 >> 2], m = b[h + 100 >> 2], F = b[e + 28 >> 2], u = b[e + 20 >> 2], y = b[e + 12 >> 2], N = b[e >> 2];
						e: {
							if (-1 != (0 | n)) {
								if (h = y + w(b[h + 8 >> 2], n + 1 | 0) | 0, !((0 | A) < 3 || (y = m + a[g + (h << 1) >> 1] | 0, (k[k[0 | y] + y | 0] + 12 | 0) >= (0 | i)))) {
									if (C = ((i = A >>> 1 | 0) << 2) + r | 0, 1 == (0 | t) && (b[c + 24 >> 2] = 1 & s | s << 1), ne(e, c, r, C, i, c + 28 | 0, s = t + 1 >> 1, t, D = n - 1 | 0, 0, c + 24 | 0), z = P(b[c + 8 >> 2]), I = P(b[c + 4 >> 2]), g = b[c + 20 >> 2], E = A = b[c + 12 >> 2], !(16383 & (h = b[c + 16 >> 2])) | (0 | t) < 2 || (E = A - (A >> 5 - n) | 0, (0 | h) >= 8193 || (E = (A = (i << 3 >> 6 - n) + A | 0) >> 31 & A)), A = E, z = P(z * P(30517578125e-15)), I = P(I * P(30517578125e-15)), n = b[c + 28 >> 2], m = b[e + 32 >> 2] - g | 0, b[e + 32 >> 2] = m, y = f ? (i << 2) + f | 0 : 0, g = b[c + 24 >> 2], (0 | (A = (0 | (A = (0 | (A = (n - A | 0) / 2 | 0)) > (0 | n) ? n : A)) > 0 ? A : 0)) >= (0 | (n = n - A | 0))) {
										i = (f = ie(e, r, i, A, s, f, D, P(I * o), g)) | ie(r = e, C, i, n + ((0 | (e = A + (b[e + 32 >> 2] - m | 0) | 0)) > 24 && h ? e - 24 | 0 : 0) | 0, s, y, D, P(z * o), g >> s) << (t >> 1);
										break e;
									}
									C = ie(e, C, i, n, s, y, D, P(z * o), g >> s), i = ie(E = e, r, i, A + ((0 | (e = n + (b[e + 32 >> 2] - m | 0) | 0)) > 24 && 16384 != (0 | h) ? e - 24 | 0 : 0) | 0, s, f, D, P(I * o), g) | C << (t >> 1);
									break e;
								}
							} else h = y + w(b[h + 8 >> 2], n + 1 | 0) | 0;
							n = -1, h = m + a[g + (h << 1) >> 1] | 0, y = k[0 | h], m = (E = (0 | (i = i - 1 | 0)) > k[(g = y + 1 >>> 1 | 0) + h | 0]) ? g : 0, y = (0 | i) > k[(g = 1 + ((E = E ? y : g) + m | 0) >>> 1 | 0) + h | 0], m = (0 | i) > k[(g = 1 + ((T = y ? g : m) + (y = y ? E : g) | 0) >>> 1 | 0) + h | 0], m = (0 | i) > k[(g = 1 + ((E = m ? g : T) + (y = m ? y : g) | 0) >>> 1 | 0) + h | 0], m = (0 | i) > k[(g = 1 + ((E = m ? g : E) + (y = m ? y : g) | 0) >>> 1 | 0) + h | 0], (y = (m = (0 | i) > k[(g = 1 + ((E = m ? g : E) + (T = m ? y : g) | 0) >>> 1 | 0) + h | 0]) ? g : E) && (n = k[h + y | 0]);
							r: if (n = (i - n | 0) > (k[(g = m ? T : g) + h | 0] - i | 0) ? g : y) {
								if (g = k[n + h | 0] + 1 | 0, i = b[e + 32 >> 2] - g | 0, b[e + 32 >> 2] = i, (0 | i) < 0) for (;;) {
									if (i = i + g | 0, b[e + 32 >> 2] = i, !(n = n - 1 | 0)) break r;
									if (i = i - (g = k[n + h | 0] + 1 | 0) | 0, b[e + 32 >> 2] = i, !((0 | i) < 0)) break;
								}
								if (n = n >>> 0 >= 8 ? (7 & n | 8) << (n >>> 3 | 0) - 1 : n, N) {
									V = o, T = b[e + 4 >> 2], s = 0, g = 0, X = e = S;
									A: {
										i: {
											if ((0 | n) > 0) {
												if ((0 | A) <= 1) break i;
												if (S = h = (i = e) - (27 + (e = A << 2) & -16) | 0, we(r, A, 1, t, n, u), i = r, f = n, S = e = (L = S) - (r = e + 15 & -16) | 0, S = N = e - r | 0, y = wr(e, 0, (m = (0 | A) <= 1 ? 1 : A) << 2), E = m - 1 | 0) for (r = 2147483646 & m; o = d[(W = (e = C << 2) + i | 0) >> 2], b[e + N >> 2] = o < P(0), d[W >> 2] = p(o), b[e + h >> 2] = 0, o = d[(W = (e |= 4) + i | 0) >> 2], b[e + N >> 2] = o < P(0), d[W >> 2] = p(o), b[e + h >> 2] = 0, C = C + 2 | 0, (0 | r) != (0 | (s = s + 2 | 0)););
												if (1 & m && (o = d[(r = (e = C << 2) + i | 0) >> 2], b[e + N >> 2] = o < P(0), d[r >> 2] = p(o), b[e + h >> 2] = 0), A >> 1 < (0 | f)) {
													if (C = 3 & m, s = 0, E >>> 0 < 3) r = 0;
													else for (W = 2147483644 & m, r = 0; I = P(P(P(P(I + d[(e = r << 2) + i >> 2]) + d[i + (4 | e) >> 2]) + d[i + (8 | e) >> 2]) + d[i + (12 | e) >> 2]), r = r + 4 | 0, (0 | W) != (0 | (g = g + 4 | 0)););
													if (C) for (; I = P(I + d[i + (r << 2) >> 2]), r = r + 1 | 0, (0 | C) != (0 | (s = s + 1 | 0)););
													for (o = P(P(0 | f) + P(.800000011920929)), I < P(64) & I > P(10000000036274937e-31) || (b[i >> 2] = 1065353216, wr(i + 4 | 0, 0, (((0 | A) <= 2 ? 2 : A) << 2) - 4 | 0), I = P(1)), Z = P(o * P(P(1) / I)), C = 0, I = P(0); s = (r = C << 2) + h | 0, M = d[r + i >> 2], o = P(B(P(Z * M))), e = P(p(o)) < P(2147483648) ? ~~o : -2147483648, b[s >> 2] = e, o = P(0 | e), d[r + y >> 2] = o + o, I = P(P(M * o) + I), f = f - e | 0, z = P(P(o * o) + z), (0 | m) != (0 | (C = C + 1 | 0)););
												}
												if ((A + 3 | 0) < (0 | f)) o = d[y >> 2], b[h >> 2] = b[h >> 2] + f, Z = o, o = P(0 | f), z = P(P(Z * o) + P(P(o * o) + z));
												else if (!((0 | f) <= 0)) for (g = -2 & (e = ((0 | A) <= 2 ? 2 : A) - 1 | 0), W = 1 & e, x = d[i >> 2], Y = (0 | A) < 3;;) {
													if (H = P(z + P(1)), z = P(H + d[y >> 2]), o = P(I + x), o = P(o * o), r = 1, e = 0, C = 0, !Y) for (; Z = P(I + d[(s = r << 2) + i >> 2]), Z = P(Z * Z), M = P(H + d[s + y >> 2]), P(z * Z) > P(o * M) && (o = Z, z = M, e = r), Z = P(I + d[(j = (s = r + 1 | 0) << 2) + i >> 2]), Z = P(Z * Z), M = P(H + d[y + j >> 2]), P(z * Z) > P(o * M) && (o = Z, z = M, e = s), r = r + 2 | 0, (0 | g) != (0 | (C = C + 2 | 0)););
													if (W && (Z = z, z = P(I + d[(s = r << 2) + i >> 2]), P(Z * P(z * z)) > P(o * P(H + d[s + y >> 2])) && (e = r)), Z = d[(e <<= 2) + i >> 2], o = d[(r = e + y | 0) >> 2], d[r >> 2] = o + P(2), b[(e = e + h | 0) >> 2] = b[e >> 2] + 1, z = P(H + o), I = P(I + Z), (0 | (R = R + 1 | 0)) == (0 | f)) break;
												}
												if (f = 1 & m, E) for (s = 2147483646 & m, r = 0, g = 0; E = C = (e = r << 2) + h | 0, m = b[C >> 2], C = b[e + N >> 2], b[E >> 2] = (m ^ 0 - C) + C, C = (e |= 4) + h | 0, e = b[e + N >> 2], b[C >> 2] = (b[C >> 2] ^ 0 - e) + e, r = r + 2 | 0, (0 | s) != (0 | (g = g + 2 | 0)););
												else r = 0;
												f && (r = (e = r << 2) + h | 0, e = b[e + N >> 2], b[r >> 2] = (b[r >> 2] ^ 0 - e) + e), S = L;
												t: {
													f: {
														if ((0 | n) > 0) {
															if ((0 | A) <= 1) break f;
															for (s = ((e = b[((r = A - 1 | 0) << 2) + h >> 2]) ^ (f = e >> 31)) - f | 0, f = e >>> 31 | 0; f = b[b[34048 + (((0 | s) > (0 | (g = A - (e = r - 1 | 0) | 0)) ? g : s) << 2) >> 2] + (((0 | s) < (0 | g) ? g : s) << 2) >> 2] + f | 0, s = (((m = (C = b[(e << 2) + h >> 2]) >> 31) ^ C) - m | 0) + s | 0, (0 | C) < 0 && (E = f, f = s + 1 | 0, f = E + b[b[34048 + (((0 | s) < (0 | g) ? f : g) << 2) >> 2] + (((0 | f) < (0 | g) ? g : f) << 2) >> 2] | 0), g = r >>> 0 > 1, r = e, g;);
															Hr(F, f, b[b[34048 + (((0 | (e = n + 1 | 0)) < (0 | A) ? e : A) << 2) >> 2] + (((0 | e) > (0 | A) ? e : A) << 2) >> 2] + b[b[34048 + (((0 | A) < (0 | n) ? A : n) << 2) >> 2] + (((0 | A) > (0 | n) ? A : n) << 2) >> 2] | 0);
															break t;
														}
														Cr(9002, 3423, 459), l();
													}
													Cr(7727, 3423, 444), l();
												}
												if (T) {
													if (o = P(P(P(1) / P(Q(z))) * V), e = 0, A >>> 0 >= 4) for (f = -4 & A; d[(r = e << 2) + i >> 2] = o * P(b[r + h >> 2]), d[(s = 4 | r) + i >> 2] = o * P(b[s + h >> 2]), d[(s = 8 | r) + i >> 2] = o * P(b[s + h >> 2]), d[(r |= 12) + i >> 2] = o * P(b[r + h >> 2]), e = e + 4 | 0, (0 | f) != (0 | (D = D + 4 | 0)););
													if (r = 3 & A) for (; d[(f = e << 2) + i >> 2] = o * P(b[f + h >> 2]), e = e + 1 | 0, (0 | r) != (0 | (G = G + 1 | 0)););
													we(i, A, -1, t, n, u);
												}
												if (n = 1, (0 | t) >= 2) for (D = 2147483644 & (e = (0 | (i = (A >>> 0) / (t >>> 0) | 0)) <= 1 ? 1 : i), f = 3 & e, g = e - 1 >>> 0 < 3, n = 0, r = 0;;) {
													if (A = w(r, i), e = 0, s = 0, G = 0, !g) for (; s = b[(A + (3 | e) << 2) + h >> 2] | b[(A + (2 | e) << 2) + h >> 2] | b[(A + (1 | e) << 2) + h >> 2] | b[(e + A << 2) + h >> 2] | s, e = e + 4 | 0, (0 | D) != (0 | (G = G + 4 | 0)););
													if (G = 0, f) for (; s = b[(e + A << 2) + h >> 2] | s, e = e + 1 | 0, (0 | f) != (0 | (G = G + 1 | 0)););
													if (n |= !!(0 | s) << r, (0 | t) == (0 | (r = r + 1 | 0))) break;
												}
												S = X, i = n;
												break A;
											}
											Cr(3094, 3699, 338), l();
										}
										Cr(1669, 3699, 339), l();
									}
									break e;
								}
								s = r, i = A, h = t, y = 0, E = e = S;
								A: {
									i: {
										if ((0 | n) > 0) {
											if ((0 | i) <= 1) break i;
											S = t = e - (15 + (i << 2) & -16) | 0, f = t, D = Ve(F, b[b[34048 + (((0 | (e = i)) > (0 | (A = (r = n) + 1 | 0)) ? A : e) << 2) >> 2] + (((0 | e) < (0 | A) ? A : e) << 2) >> 2] + b[b[34048 + (((0 | e) < (0 | r) ? e : r) << 2) >> 2] + (((0 | e) > (0 | r) ? e : r) << 2) >> 2] | 0);
											t: {
												f: {
													if ((0 | r) > 0) {
														if ((0 | e) < 2) break f;
														if (2 != (0 | e)) for (;;) {
															if (g = e, (0 | e) <= (0 | r)) {
																A = r, N = b[34048 + (G = g << 2) >> 2];
																n: {
																	if ((m = D - ((F = (m = b[4 + (N + (r << 2) | 0) >> 2]) >>> 0 > D >>> 0) ? 0 : m) | 0) >>> 0 < v[G + N >> 2]) {
																		for (;;) if (!(m >>> 0 < (D = b[G + b[34048 + ((e = e - 1 | 0) << 2) >> 2] >> 2]) >>> 0)) break n;
																	}
																	for (; A = (e = A) - 1 | 0, m >>> 0 < (D = b[N + (e << 2) >> 2]) >>> 0;);
																}
																r = r - e | 0, r = (F ? r : 0 - r) << 16 >> 16, b[f >> 2] = r, I = P(0 | r), z = P(P(I * I) + z), r = e, D = m - D | 0;
															} else if ((e = b[(A = g << 2) + b[34052 + (m = r << 2) >> 2] >> 2]) >>> 0 <= D >>> 0 | (m = b[A + b[m + 34048 >> 2] >> 2]) >>> 0 > D >>> 0) {
																for (D = D - ((m = e >>> 0 > D >>> 0) ? 0 : e) | 0, e = r; (G = b[A + b[34048 + ((e = e - 1 | 0) << 2) >> 2] >> 2]) >>> 0 > D >>> 0;);
																r = r - e | 0, r = (m ? r : 0 - r) << 16 >> 16, b[f >> 2] = r, I = P(0 | r), z = P(P(I * I) + z), r = e, D = D - G | 0;
															} else b[f >> 2] = 0, D = D - m | 0;
															if (e = g - 1 | 0, f = f + 4 | 0, !((0 | g) > 3)) break;
														}
														g = (g = r) - (D = (r = 1 + (A = D - ((e = (A = r << 1 | 1) >>> 0 > D >>> 0) ? 0 : A) | 0) | 0) >>> 1 | 0) | 0, e = (e ? g : 0 - g) << 16 >> 16, b[f >> 2] = e, r = (D - (r = A - (r >>> 0 >= 2 ? (-2 & r) - 1 | 0 : 0) | 0) ^ 0 - r) << 16 >> 16, b[f + 4 >> 2] = r, I = P(0 | r), Z = P(I * I), I = P(0 | e), z = P(Z + P(P(I * I) + z));
														break t;
													}
													Cr(9002, 3423, 469), l();
												}
												Cr(8661, 3423, 470), l();
											}
											if (o = P(P(P(1) / P(Q(z))) * o), e = 0, i >>> 0 >= 4) for (A = -4 & i; d[(r = e << 2) + s >> 2] = o * P(b[r + t >> 2]), d[(f = 4 | r) + s >> 2] = o * P(b[t + f >> 2]), d[(f = 8 | r) + s >> 2] = o * P(b[t + f >> 2]), d[(r |= 12) + s >> 2] = o * P(b[r + t >> 2]), e = e + 4 | 0, (0 | A) != (0 | (y = y + 4 | 0)););
											if (r = 3 & i) for (; d[(A = e << 2) + s >> 2] = o * P(b[A + t >> 2]), e = e + 1 | 0, (0 | r) != (0 | (C = C + 1 | 0)););
											if (we(s, i, -1, h, n, u), s = 1, (0 | h) >= 2) for (D = 2147483644 & (e = (0 | (i = (i >>> 0) / (h >>> 0) | 0)) <= 1 ? 1 : i), f = 3 & e, g = e - 1 >>> 0 < 3, s = 0, n = 0;;) {
												if (r = w(i, n), e = 0, A = 0, C = 0, !g) for (; A = b[t + (r + (3 | e) << 2) >> 2] | b[t + (r + (2 | e) << 2) >> 2] | b[t + (r + (1 | e) << 2) >> 2] | b[t + (e + r << 2) >> 2] | A, e = e + 4 | 0, (0 | D) != (0 | (C = C + 4 | 0)););
												if (C = 0, f) for (; A = b[t + (e + r << 2) >> 2] | A, e = e + 1 | 0, (0 | f) != (0 | (C = C + 1 | 0)););
												if (s |= !!(0 | A) << n, (0 | h) == (0 | (n = n + 1 | 0))) break;
											}
											S = E, i = s;
											break A;
										}
										Cr(3033, 3699, 371), l();
									}
									Cr(1603, 3699, 372), l();
								}
								break e;
							}
							if (b[e + 4 >> 2]) if (t = s & (i = ~(-1 << t))) {
								r: {
									A: {
										i: {
											t: {
												if (f) {
													if ((0 | A) <= 0) break A;
													if (D = 1 & A, i = b[e + 40 >> 2], 1 != (0 | A)) break t;
													n = 0;
													break i;
												}
												if ((0 | A) <= 0) break r;
												if (D = 3 & A, h = b[e + 40 >> 2], f = 0, A >>> 0 < 4) n = 0;
												else for (g = -4 & A, n = 0, t = 0; s = n << 2, h = w(h, 1664525) + 1013904223 | 0, d[s + r >> 2] = h >> 20, h = w(h, 1664525) + 1013904223 | 0, d[(4 | s) + r >> 2] = h >> 20, h = w(h, 1664525) + 1013904223 | 0, d[(8 | s) + r >> 2] = h >> 20, h = w(h, 1664525) + 1013904223 | 0, d[(12 | s) + r >> 2] = h >> 20, n = n + 4 | 0, (0 | g) != (0 | (t = t + 4 | 0)););
												if (D) for (; h = w(h, 1664525) + 1013904223 | 0, d[(n << 2) + r >> 2] = h >> 20, n = n + 1 | 0, (0 | D) != (0 | (f = f + 1 | 0)););
												b[e + 40 >> 2] = h;
												break r;
											}
											for (h = -2 & A, n = 0, g = 0; s = n << 2, i = w(i, 1664525) + 1013904223 | 0, d[s + r >> 2] = d[f + s >> 2] + P(32768 & i ? .00390625 : -.00390625), s |= 4, i = w(i, 1664525) + 1013904223 | 0, d[s + r >> 2] = d[f + s >> 2] + P(32768 & i ? .00390625 : -.00390625), n = n + 2 | 0, (0 | h) != (0 | (g = g + 2 | 0)););
										}
										D && (n <<= 2, i = w(i, 1664525) + 1013904223 | 0, d[n + r >> 2] = d[f + n >> 2] + P(32768 & i ? .00390625 : -.00390625)), b[e + 40 >> 2] = i;
									}
									i = t;
								}
								kr(r, A, o);
							} else i = 0, wr(r, 0, A << 2);
							else i = 0;
						}
						return S = c + 32 | 0, i;
					}
					function te(e, r, A, i, t, f, o, s, c, u, g, v, h, w, p, m, B, C, Q, D, y, I, E) {
						var z, Z, G, N, W, M, T, F, H, L, j, R, V, X, x, Y = 0, O = 0, U = 0, J = 0, K = 0, q = 0, _ = 0, $ = 0, ee = 0, re = 0, Ae = 0, ie = P(0), te = 0, fe = P(0), ne = 0, ae = P(0), oe = 0, se = 0, ce = 0, ue = 0, le = 0, be = 0, ge = 0, ve = 0, de = 0, he = P(0), we = P(0), Pe = 0, me = 0, Be = 0, Ce = 0, Qe = 0, De = 0, ye = 0, Ie = 0, Ee = 0, ze = P(0), Ze = 0, Ge = 0, Ne = 0, We = 0, Me = 0, Te = 0, Fe = 0, He = 0, Le = 0, je = 0, Re = 0, Ve = 0, Xe = 0, xe = 0, Ye = 0, Se = 0, Oe = 0, Ue = 0, Je = 0, qe = P(0), _e = 0, $e = 0, er = 0, rr = 0, Ar = 0, ir = 0, tr = 0, fr = 0, nr = 0, ar = 0, or = 0, sr = 0, cr = 0, ur = 0, lr = 0, br = 0, kr = P(0), gr = P(0);
						if (S = z = S - 1568 | 0, O = 1, G = b[r + 32 >> 2], W = a[(L = G + (A << 1) | 0) >> 1], J = b[r + 8 >> 2], M = !!(0 | f), Z = z - (15 + (a[((J << 1) + G | 0) - 2 >> 1] - W << C << M << 2) & -16) | 0, S = Y = Z, Pe = (U = a[((J << 1) + G | 0) - 2 >> 1]) << C << 2, T = (y = !v & (0 | y) > 7 & M) | !e, N = u ? 1 << C : 1, (F = y & !!(0 | e)) ? (O = a[(J << 1) + G >> 1] - U << C, S = Y = _ = Y - (15 + (O << 2) & -16) | 0) : _ = t + Pe | 0, S = y = j = Y - (u = 15 + (O << 2) & -16) | 0, S = y = R = y - u | 0, S = y = V = y - u | 0, S = y = X = y - u | 0, S = H = y - u | 0, b[z + 1532 >> 2] = B, b[z + 1540 >> 2] = s, b[z + 1520 >> 2] = h, b[z + 1504 >> 2] = e, b[z + 1512 >> 2] = r, e = b[D >> 2], b[z + 1556 >> 2] = E, b[z + 1548 >> 2] = I, b[z + 1524 >> 2] = g, b[z + 1544 >> 2] = e, u = (0 | N) > 1, b[z + 1560 >> 2] = u, b[z + 1552 >> 2] = 0, b[z + 1508 >> 2] = T, x = D, (0 | A) < (0 | i)) {
							for (sr = (oe = (Z + Pe | 0) - ((ye = W << C) << 2) | 0) + (e = 0 - ye << 2) | 0, ue = e + Z | 0, cr = f ? Z : 0, ur = u | 3 != (0 | g), te = B + 28 | 0, ee = B + 8 | 0, _e = !!(0 | f), $e = A + 2 | 0, Be = A + 1 | 0, Ce = i - 1 | 0, Pe = ~(-1 << N), E = A, Y = 1;;) {
								U = E, b[z + 1516 >> 2] = U;
								e: {
									r: {
										if (E = U + 1 | 0, g = a[(Ae = (U << 1) + G | 0) >> 1], (0 | (J = (u = a[(E << 1) + G >> 1] - g | 0) << C)) > 0) {
											if (e = p - (Ie = ZA(B)) | 0, b[z + 1536 >> 2] = e - 1, D = 0, er = m - ((0 | A) != (0 | U) ? Ie : 0) | 0, (0 | Q) > (0 | U) && (m = Q - U | 0, D = (0 | (e = (0 | (e = (0 | e) < (0 | (m = b[(U << 2) + c >> 2] + ((0 | er) / (0 | ((0 | m) >= 3 ? 3 : m)) | 0) | 0)) ? e : m)) > 0 ? e : 0)) >= 16383 ? 16383 : e), e = g << C << 2, ne = !T | (0 | U) != (0 | Be) & a[Ae >> 1] - u << C < a[L >> 1] << C ? ne : Y ? U : ne || U, y = e + f | 0, (rr = (0 | U) != (0 | Be)) || (g = b[r + 32 >> 2], Ke((O = (m = (I = a[g + (Be << 1) >> 1]) - a[g + (A << 1) >> 1] << C) << 2) + Z | 0, (I = (m << 1) - (g = a[g + ($e << 1) >> 1] - I << C) << 2) + Z | 0, g = g - m << 2), v && Ke(O + oe | 0, I + oe | 0, g)), me = f ? y : 0, y = e + t | 0, g = b[(Ee = U << 2) + w >> 2], b[z + 1528 >> 2] = g, q = (O = (0 | U) < b[r + 12 >> 2]) ? _ : 0, _ = ($ = (0 | U) != (0 | Ce)) ? q : 0, I = -1, ne) {
												if (Y = e = Pe, (0 | g) < 0 | ur) {
													for (e = ye + (I = (0 | (e = a[(ne << 1) + G >> 1] - (u + W | 0) << C)) > 0 ? e : 0) | 0, m = ne; (0 | e) < a[((m = m - 1 | 0) << 1) + G >> 1] << C;);
													for (Y = e + J | 0, e = ne - 1 | 0, g = ((0 | U) < (0 | ne) ? ne : U) - 1 | 0;;) {
														if (u = e, (0 | e) != (0 | g)) {
															if ((0 | Y) > a[((e = u + 1 | 0) << 1) + G >> 1] << C) continue;
														} else u = g;
														break;
													}
													for (e = 0, Y = 0; e = k[(g = m << M) + o | 0] | e, Y = k[(g + _e | 0) + o | 0] | Y, g = (0 | u) > (0 | m), m = m + 1 | 0, g;);
												}
											} else Y = e = Pe;
											if (_ = F ? q : _, y = O ? y : Z, O = O ? me : cr, !v) break r;
											if (!(!T | (0 | h) != (0 | U))) {
												if ((0 | (u = a[Ae >> 1] - W << C)) <= 0) break r;
												if (m = 0, 1 != (0 | u)) for (me = -2 & u, g = 0; d[(q = (v = m << 2) + Z | 0) >> 2] = P(d[q >> 2] + d[v + oe >> 2]) * P(.5), d[(q = (v |= 4) + Z | 0) >> 2] = P(d[q >> 2] + d[v + oe >> 2]) * P(.5), m = m + 2 | 0, (0 | me) != (0 | (g = g + 2 | 0)););
												if (!(1 & u)) break r;
												d[(g = (u = m << 2) + Z | 0) >> 2] = P(d[g >> 2] + d[u + oe >> 2]) * P(.5);
												break r;
											}
											if ((0 | h) == (0 | U)) break r;
											u = I << 2, I = (g = -1 == (0 | I)) ? 0 : u + Z | 0, m = D >>> 1 | 0, $ ? (u = g ? 0 : u + oe | 0, g = ke(z + 1504 | 0, y, J, m, N, I, C, (a[Ae >> 1] << C << 2) + ue | 0, P(1), _, e), e = (a[Ae >> 1] << C << 2) + sr | 0) : (u = g ? 0 : u + oe | 0, g = ke(z + 1504 | 0, y, J, m, N, I, C, 0, P(1), _, e), e = 0), e = ke(z + 1504 | 0, O, J, m, N, u, C, e, P(1), _, Y);
											break e;
										}
										Cr(10202, 3543, 1496), l();
									}
									r: if (O) {
										if ((0 | h) > (0 | U) & F) {
											if (ae = d[s + Ee >> 2], ze = d[(U + b[r + 8 >> 2] << 2) + s >> 2], Ar = b[B + 4 >> 2], ir = b[B >> 2], g = b[ee + 12 >> 2], b[(u = Ze = z + 1496 | 0) >> 2] = b[ee + 8 >> 2], b[u + 4 >> 2] = g, u = b[ee + 4 >> 2], b[z + 1488 >> 2] = b[ee >> 2], b[z + 1492 >> 2] = u, K = b[B + 24 >> 2], b[(tr = z + 1480 | 0) >> 2] = b[te + 16 >> 2], g = b[te + 12 >> 2], b[(u = Ge = z + 1472 | 0) >> 2] = b[te + 8 >> 2], b[u + 4 >> 2] = g, u = b[te + 4 >> 2], b[z + 1464 >> 2] = b[te >> 2], b[z + 1468 >> 2] = u, Ne = z + 1560 | 0, b[(fr = z + 1408 | 0) >> 2] = b[Ne >> 2], v = b[4 + (g = se = z + 1552 | 0) >> 2], b[(u = We = z + 1400 | 0) >> 2] = b[g >> 2], b[u + 4 >> 2] = v, v = b[4 + (g = le = z + 1544 | 0) >> 2], b[(u = Me = z + 1392 | 0) >> 2] = b[g >> 2], b[u + 4 >> 2] = v, v = b[4 + (g = be = z + 1536 | 0) >> 2], b[(u = Te = z + 1384 | 0) >> 2] = b[g >> 2], b[u + 4 >> 2] = v, v = b[4 + (g = ge = z + 1528 | 0) >> 2], b[(u = Fe = z + 1376 | 0) >> 2] = b[g >> 2], b[u + 4 >> 2] = v, v = b[4 + (g = ve = z + 1520 | 0) >> 2], b[(u = He = z + 1368 | 0) >> 2] = b[g >> 2], b[u + 4 >> 2] = v, v = b[4 + (g = de = z + 1512 | 0) >> 2], b[(u = Le = z + 1360 | 0) >> 2] = b[g >> 2], b[u + 4 >> 2] = v, u = b[z + 1508 >> 2], b[z + 1352 >> 2] = b[z + 1504 >> 2], b[z + 1356 >> 2] = u, m = Ke(j, y, $ = J << 2), q = Ke(R, O, $), b[se >> 2] = -1, g = 0, nr = e | Y, ie = P(0), me = pe(z + 1504 | 0, y, O, J, D, N, v = -1 != (0 | I) ? (I << 2) + Z | 0 : 0, C, (Qe = (0 | U) == (0 | Ce)) ? 0 : (a[Ae >> 1] << C << 2) + ue | 0, _, nr), !(De = J >>> 0 < 4)) for (u = -4 & J, Y = 0; fe = P(d[(I = 12 | (e = g << 2)) + m >> 2] * d[y + I >> 2]), he = P(d[(I = 8 | e) + m >> 2] * d[y + I >> 2]), ie = P(fe + P(he + P(P(d[(I = 4 | e) + m >> 2] * d[y + I >> 2]) + P(P(d[e + m >> 2] * d[e + y >> 2]) + ie)))), g = g + 4 | 0, (0 | u) != (0 | (Y = Y + 4 | 0)););
											if (e = 0, ce = 3 & J) for (; ie = P(P(d[(u = g << 2) + m >> 2] * d[u + y >> 2]) + ie), g = g + 1 | 0, (0 | ce) != (0 | (e = e + 1 | 0)););
											if (g = 0, he = P(0), e = 0, !De) for (Y = -4 & J, I = 0; fe = P(d[(re = 12 | (u = e << 2)) + q >> 2] * d[O + re >> 2]), we = P(d[(re = 8 | u) + q >> 2] * d[O + re >> 2]), he = P(fe + P(we + P(P(d[(re = 4 | u) + q >> 2] * d[O + re >> 2]) + P(P(d[u + q >> 2] * d[u + O >> 2]) + he)))), e = e + 4 | 0, (0 | Y) != (0 | (I = I + 4 | 0)););
											if (ce) for (; he = P(P(d[(u = e << 2) + q >> 2] * d[u + O >> 2]) + he), e = e + 1 | 0, (0 | ce) != (0 | (g = g + 1 | 0)););
											if (u = b[B + 44 >> 2], b[(e = re = z + 1456 | 0) >> 2] = b[B + 40 >> 2], b[e + 4 >> 2] = u, u = b[B + 36 >> 2], b[(e = je = z + 1448 | 0) >> 2] = b[B + 32 >> 2], b[e + 4 >> 2] = u, u = b[B + 28 >> 2], b[(e = Re = z + 1440 | 0) >> 2] = b[B + 24 >> 2], b[e + 4 >> 2] = u, u = b[B + 20 >> 2], b[(e = Ve = z + 1432 | 0) >> 2] = b[B + 16 >> 2], b[e + 4 >> 2] = u, u = b[ee + 4 >> 2], b[(e = Xe = z + 1424 | 0) >> 2] = b[ee >> 2], b[e + 4 >> 2] = u, e = b[B >> 2], u = b[B + 4 >> 2], I = b[de + 4 >> 2], b[(g = xe = z + 1296 | 0) >> 2] = b[de >> 2], b[g + 4 >> 2] = I, I = b[ve + 4 >> 2], b[(g = Ye = z + 1304 | 0) >> 2] = b[ve >> 2], b[g + 4 >> 2] = I, I = b[ge + 4 >> 2], b[(g = Se = z + 1312 | 0) >> 2] = b[ge >> 2], b[g + 4 >> 2] = I, I = b[be + 4 >> 2], b[(g = Oe = z + 1320 | 0) >> 2] = b[be >> 2], b[g + 4 >> 2] = I, I = b[le + 4 >> 2], b[(g = Ue = z + 1328 | 0) >> 2] = b[le >> 2], b[g + 4 >> 2] = I, I = b[se + 4 >> 2], b[(g = Je = z + 1336 | 0) >> 2] = b[se >> 2], b[g + 4 >> 2] = I, b[z + 1344 >> 2] = b[Ne >> 2], b[z + 1416 >> 2] = e, b[z + 1420 >> 2] = u, e = b[z + 1508 >> 2], b[z + 1288 >> 2] = b[z + 1504 >> 2], b[z + 1292 >> 2] = e, lr = Ke(V, y, $), br = Ke(X, O, $), Qe || Ke(H, (a[Ae >> 1] << C << 2) + ue | 0, $), Y = Ke(z, ar = K + ir | 0, or = Ar - K | 0), b[B + 4 >> 2] = Ar, b[B >> 2] = ir, e = b[Ze + 4 >> 2], b[ee + 8 >> 2] = b[Ze >> 2], b[ee + 12 >> 2] = e, e = b[Y + 1492 >> 2], b[ee >> 2] = b[Y + 1488 >> 2], b[ee + 4 >> 2] = e, b[B + 24 >> 2] = K, b[te + 16 >> 2] = b[tr >> 2], e = b[Ge + 4 >> 2], b[te + 8 >> 2] = b[Ge >> 2], b[te + 12 >> 2] = e, e = b[Y + 1468 >> 2], b[te >> 2] = b[Y + 1464 >> 2], b[te + 4 >> 2] = e, e = b[Le + 4 >> 2], b[de >> 2] = b[Le >> 2], b[de + 4 >> 2] = e, e = b[He + 4 >> 2], b[ve >> 2] = b[He >> 2], b[ve + 4 >> 2] = e, e = b[Fe + 4 >> 2], b[ge >> 2] = b[Fe >> 2], b[ge + 4 >> 2] = e, e = b[Te + 4 >> 2], b[be >> 2] = b[Te >> 2], b[be + 4 >> 2] = e, e = b[Me + 4 >> 2], b[le >> 2] = b[Me >> 2], b[le + 4 >> 2] = e, e = b[We + 4 >> 2], b[se >> 2] = b[We >> 2], b[se + 4 >> 2] = e, b[Ne >> 2] = b[fr >> 2], e = b[Y + 1356 >> 2], b[Y + 1504 >> 2] = b[Y + 1352 >> 2], b[Y + 1508 >> 2] = e, u = Ke(y, m, $), g = Ke(O, q, $), rr || (e = b[r + 32 >> 2], Ke(((y = (I = a[e + (Be << 1) >> 1]) - a[e + (A << 1) >> 1] << C) << 2) + Z | 0, ((y << 1) - (e = a[e + ($e << 1) >> 1] - I << C) << 2) + Z | 0, e - y << 2)), b[Y + 1552 >> 2] = 1, e = 0, we = P(0), I = pe(Y + 1504 | 0, u, g, J, D, N, v, C, Qe ? 0 : (a[Ae >> 1] << C << 2) + ue | 0, _, nr), !De) for (O = -4 & J, y = 0; fe = P(d[(K = 12 | (v = e << 2)) + m >> 2] * d[u + K >> 2]), qe = P(d[(K = 8 | v) + m >> 2] * d[u + K >> 2]), we = P(fe + P(qe + P(P(d[(K = 4 | v) + m >> 2] * d[u + K >> 2]) + P(P(d[v + m >> 2] * d[u + v >> 2]) + we)))), e = e + 4 | 0, (0 | O) != (0 | (y = y + 4 | 0)););
											if (O = 0, ce) for (; we = P(P(d[(v = e << 2) + m >> 2] * d[u + v >> 2]) + we), e = e + 1 | 0, (0 | ce) != (0 | (O = O + 1 | 0)););
											if (fe = ae, ae = P((ae < ze ? ae : ze) / P(3)), fe = P(fe + ae), qe = P(fe * ie), O = 0, ie = P(0), m = 0, !De) for (v = -4 & J, y = 0; kr = P(d[(K = 12 | (e = m << 2)) + q >> 2] * d[g + K >> 2]), gr = P(d[(K = 8 | e) + q >> 2] * d[g + K >> 2]), ie = P(kr + P(gr + P(P(d[(K = 4 | e) + q >> 2] * d[g + K >> 2]) + P(P(d[e + q >> 2] * d[e + g >> 2]) + ie)))), m = m + 4 | 0, (0 | v) != (0 | (y = y + 4 | 0)););
											if (ce) for (; ie = P(P(d[(e = m << 2) + q >> 2] * d[e + g >> 2]) + ie), m = m + 1 | 0, (0 | ce) != (0 | (O = O + 1 | 0)););
											v = 0, ae = P(ze + ae), P(qe + P(ae * he)) >= P(P(fe * we) + P(ae * ie)) && (e = b[Y + 1420 >> 2], b[B >> 2] = b[Y + 1416 >> 2], b[B + 4 >> 2] = e, e = b[re + 4 >> 2], b[B + 40 >> 2] = b[re >> 2], b[B + 44 >> 2] = e, e = b[je + 4 >> 2], b[B + 32 >> 2] = b[je >> 2], b[B + 36 >> 2] = e, e = b[Re + 4 >> 2], b[B + 24 >> 2] = b[Re >> 2], b[B + 28 >> 2] = e, e = b[Ve + 4 >> 2], b[B + 16 >> 2] = b[Ve >> 2], b[B + 20 >> 2] = e, e = b[Xe + 4 >> 2], b[ee >> 2] = b[Xe >> 2], b[ee + 4 >> 2] = e, e = b[xe + 4 >> 2], b[de >> 2] = b[xe >> 2], b[de + 4 >> 2] = e, e = b[Ye + 4 >> 2], b[ve >> 2] = b[Ye >> 2], b[ve + 4 >> 2] = e, e = b[Se + 4 >> 2], b[ge >> 2] = b[Se >> 2], b[ge + 4 >> 2] = e, e = b[Oe + 4 >> 2], b[be >> 2] = b[Oe >> 2], b[be + 4 >> 2] = e, e = b[Ue + 4 >> 2], b[le >> 2] = b[Ue >> 2], b[le + 4 >> 2] = e, e = b[Je + 4 >> 2], b[se >> 2] = b[Je >> 2], b[se + 4 >> 2] = e, e = b[Y + 1292 >> 2], b[Y + 1504 >> 2] = b[Y + 1288 >> 2], b[Y + 1508 >> 2] = e, Ke(u, lr, $), Ke(g, br, $), Qe || Ke((a[Ae >> 1] << C << 2) + ue | 0, H, $), Ke(ar, Y, or), I = me), g = I;
											break r;
										}
										v = 0, b[z + 1552 >> 2] = 0, g = pe(z + 1504 | 0, y, O, J, D, N, -1 != (0 | I) ? (I << 2) + Z | 0 : 0, C, (0 | U) != (0 | Ce) ? (a[Ae >> 1] << C << 2) + ue | 0 : 0, _, e | Y);
									} else v = 0, g = ke(z + 1504 | 0, y, J, D, N, -1 != (0 | I) ? (I << 2) + Z | 0 : 0, C, (0 | U) != (0 | Ce) ? (a[Ae >> 1] << C << 2) + ue | 0 : 0, P(1), _, e | Y);
									e = g;
								}
								if (n[(u = U << M) + o | 0] = g, n[(u + _e | 0) + o | 0] = e, e = b[c + Ee >> 2], b[z + 1560 >> 2] = 0, m = e + (Ie + er | 0) | 0, Y = J << 3 < (0 | D), (0 | i) == (0 | E)) break;
							}
							e = b[z + 1544 >> 2];
						}
						b[x >> 2] = e, S = z + 1568 | 0;
					}
					function fe(e, r, A, i) {
						var t = 0, f = 0, o = 0, s = 0, c = 0, u = 0, k = 0, v = 0, d = 0, h = 0, P = 0, p = 0, B = 0, C = 0, Q = 0, D = 0, y = 0, I = 0, E = 0, z = 0, Z = 0, G = 0, N = 0, W = 0, M = 0, T = 0, F = 0, H = 0, L = 0, j = 0, R = 0, V = 0, X = 0, x = 0, Y = 0;
						if ((0 | (o = b[e + 2316 >> 2])) != b[e + 4252 >> 2] && (b[e + 4252 >> 2] = o, b[(v = e + 4244 | 0) >> 2] = 65536, b[v + 4 >> 2] = 65536, b[(v = e + 4256 | 0) >> 2] = 2, b[v + 4 >> 2] = 20, b[e + 4172 >> 2] = b[e + 2328 >> 2] << 7), i) {
							if (S = s = S + -64 | 0, Q = s - (15 + ((i = b[e + 2336 >> 2]) + b[e + 2328 >> 2] << 2) & -16) | 0, S = o = Q, S = o = o - (15 + (i << 1) & -16) | 0, b[s + 8 >> 2] = b[e + 4244 >> 2] >> 6, z = (E = b[e + 4248 >> 2]) >> 6, b[s + 12 >> 2] = z, b[e + 2376 >> 2] && (a[(i = e + 4210 | 0) >> 1] = 0, a[i + 2 >> 1] = 0, a[i + 4 >> 1] = 0, a[i + 6 >> 1] = 0, a[(i = e + 4202 | 0) >> 1] = 0, a[i + 2 >> 1] = 0, a[i + 4 >> 1] = 0, a[i + 6 >> 1] = 0, a[(i = e + 4194 | 0) >> 1] = 0, a[i + 2 >> 1] = 0, a[i + 4 >> 1] = 0, a[i + 6 >> 1] = 0, a[(i = e + 4186 | 0) >> 1] = 0, a[i + 2 >> 1] = 0, a[i + 4 >> 1] = 0, a[i + 6 >> 1] = 0), v = r, D = A, P = s + 52 | 0, k = s + 60 | 0, d = s + 48 | 0, h = s + 56 | 0, u = e + 4 | 0, t = b[e + 2324 >> 2], A = 0, p = S, r = b[e + 2332 >> 2], S = i = p - (15 + (r << 2) & -16) | 0, (0 | r) <= 0) c = i + (r << 1) | 0;
							else {
								for (B = w(r, t - 2 | 0), y = 1 + ((c = b[s + 8 >> 2]) >> 15) >> 1, c = c << 16 >> 16; f = b[u + (A + B << 2) >> 2], f = ((w(c, 65535 & f) >> 16) + w(c, f >> 16) | 0) + w(f, y) | 0, a[i + (A << 1) >> 1] = (0 | f) > 8388607 ? 32767 : (0 | f) < -8388608 ? -32768 : f >>> 8 | 0, (0 | r) != (0 | (A = A + 1 | 0)););
								if (c = i + (r << 1) | 0, !((0 | r) <= 0)) for (B = w(r, t - 1 | 0), y = 1 + ((A = b[s + 12 >> 2]) >> 15) >> 1, t = A << 16 >> 16, A = 0; f = b[u + (A + B << 2) >> 2], f = ((w(t, 65535 & f) >> 16) + w(t, f >> 16) | 0) + w(f, y) | 0, a[(A << 1) + c >> 1] = (0 | f) > 8388607 ? 32767 : (0 | f) < -8388608 ? -32768 : f >>> 8 | 0, (0 | r) != (0 | (A = A + 1 | 0)););
							}
							er(P, k, i, r), er(d, h, c, r), S = p, c = b[e + 4256 >> 2], b[s + 52 >> 2] >> b[s + 56 >> 2] < b[s + 48 >> 2] >> b[s + 60 >> 2] ? (u = c - 1 | 0, c = b[e + 4260 >> 2]) : u = b[e + 4260 >> 2], k = g[e + 4228 >> 1], r = b[e + 4160 >> 2], i = b[e + 4164 >> 2], jr(A = e + 4186 | 0, b[e + 2340 >> 2], 64881), Ke(s + 16 | 0, A, (t = b[e + 2340 >> 2]) << 1), P = a[(r = ((0 | r) > 0 ? 1 : r) << 1) + (2 == (0 | i) ? 12206 : 12210) >> 1], p = a[r + 12202 >> 1], b[e + 4160 >> 2] || (2 != b[e + 4164 >> 2] ? (r = Qe(A, t), P = (w((r = (0 | (r = (0 | r) >= 134217728 ? 134217728 : r)) <= 4194304 ? 4194304 : r) << 3 & 65528, P) >> 16) + w(r >>> 13 | 0, P) >>> 14 | 0, t = b[e + 2340 >> 2], k = 16384) : (r = 16384 - (g[e + 4184 >> 1] + (g[e + 4182 >> 1] + (g[e + 4180 >> 1] + (g[e + 4176 >> 1] + g[e + 4178 >> 1] | 0) | 0) | 0) | 0) << 16 >> 16, k = w(a[e + 4240 >> 1], (0 | r) <= 3277 ? 3277 : r) >>> 14 | 0));
							e: {
								if ((0 | (r = (A = b[e + 2336 >> 2]) - ((d = 1 + (b[e + 4172 >> 2] >> 7) >> 1) + t | 0) | 0)) > 2) {
									if (y = b[e + 4224 >> 2], mr((r = (i = r - 2 | 0) << 1) + o | 0, 1348 + (e + r | 0) | 0, s + 16 | 0, A - i | 0, t), r = b[e + 4248 >> 2], t = m(B = (r ^ (t = r >> 31)) - t | 0), h = 0 - (w(r = (f = 536870911 / (0 | (C = (h = r << t - 1) >> 16)) | 0) << 16 >> 16, C) + (w(r, 65535 & h) >> 16) << 3) | 0, r = ((w(h, 1 + (f >> 15) >> 1) + (f << 16) | 0) + w(r, h >> 16) | 0) + (w(r, 65528 & h) >> 16) | 0, B >>> 0 <= 65535 ? (h = -2147483648 >> (t = t - 16 | 0), r = ((0 | r) > (0 | (f = 2147483647 >>> t | 0)) ? f : (0 | r) > (0 | h) ? r : h) << t) : r >>= 16 - t, (0 | (t = (h = b[e + 2340 >> 2]) + i | 0)) < (0 | (C = b[e + 2336 >> 2]))) for (i = 65535 & (r = (0 | r) >= 1073741823 ? 1073741823 : r), r >>= 16; f = a[o + (t << 1) >> 1], b[Q + (t << 2) >> 2] = (w(f, i) >> 16) + w(r, f), (0 | C) > (0 | (t = t + 1 | 0)););
									if ((0 | (Z = b[e + 2324 >> 2])) > 0) {
										for (T = ((((0 | (r = w(c, u))) <= 128 ? 128 : r) << 2) + e | 0) - 508 | 0, G = w(a[e + 2316 >> 1], 4608), u = g[e + 4184 >> 1], i = g[e + 4182 >> 1], o = g[e + 4180 >> 1], c = g[e + 4178 >> 1], f = g[e + 4176 >> 1], B = b[e + 4172 >> 2], F = P << 16 >> 16, N = b[e + 2332 >> 2];;) {
											if ((0 | N) <= 0) r = k << 16 >> 16, u = u << 16 >> 16, i = i << 16 >> 16, o = o << 16 >> 16, c = c << 16 >> 16, f = f << 16 >> 16;
											else for (t = 8 + (Q + (A - d << 2) | 0) | 0, r = k << 16 >> 16, u = u << 16 >> 16, i = i << 16 >> 16, o = o << 16 >> 16, c = c << 16 >> 16, f = f << 16 >> 16, P = 0; k = b[t >> 2], d = w(k >> 16, f) + (w(65535 & k, f) >> 16) | 0, k = b[t - 4 >> 2], d = (d + w(k >> 16, c) | 0) + (w(65535 & k, c) >> 16) | 0, k = b[t - 8 >> 2], d = (d + w(k >> 16, o) | 0) + (w(65535 & k, o) >> 16) | 0, k = b[t - 12 >> 2], d = (d + w(k >> 16, i) | 0) + (w(65535 & k, i) >> 16) | 0, k = b[t - 16 >> 2], d = (d + w(k >> 16, u) | 0) + (w(65535 & k, u) >> 16) | 0, y = w(y, 196314165) + 907633515 | 0, k = b[T + (y >>> 23 & 508) >> 2], b[Q + (A << 2) >> 2] = 8 + ((d + w(k >> 16, r) | 0) + (w(65535 & k, r) >> 16) << 2), A = A + 1 | 0, t = t + 4 | 0, (0 | N) != (0 | (P = P + 1 | 0)););
											if (B = (0 | (t = w(B >> 16, 655) + B + (w(65535 & B, 655) >>> 16) | 0)) < (0 | G) ? t : G, b[e + 4172 >> 2] = B, d = 1 + (B >> 7) >> 1, k = w(r, F) >>> 15 | 0, u = w(u, p) >>> 15 | 0, i = w(i, p) >>> 15 | 0, o = w(o, p) >>> 15 | 0, c = w(c, p) >>> 15 | 0, f = w(f, p) >>> 15 | 0, (0 | Z) == (0 | (W = W + 1 | 0))) break;
										}
										a[e + 4184 >> 1] = u, a[e + 4182 >> 1] = i, a[e + 4180 >> 1] = o, a[e + 4178 >> 1] = c, a[e + 4176 >> 1] = f;
									}
									if (r = b[e + 1288 >> 2], b[(A = f = (Q + (C << 2) | 0) - 64 | 0) >> 2] = b[e + 1284 >> 2], b[A + 4 >> 2] = r, A = b[4 + (r = e + 1340 | 0) >> 2], b[f + 56 >> 2] = b[r >> 2], b[f + 60 >> 2] = A, A = b[4 + (r = e + 1332 | 0) >> 2], b[f + 48 >> 2] = b[r >> 2], b[f + 52 >> 2] = A, A = b[4 + (r = e + 1324 | 0) >> 2], b[f + 40 >> 2] = b[r >> 2], b[f + 44 >> 2] = A, A = b[4 + (r = e + 1316 | 0) >> 2], b[f + 32 >> 2] = b[r >> 2], b[f + 36 >> 2] = A, A = b[4 + (r = e + 1308 | 0) >> 2], b[f + 24 >> 2] = b[r >> 2], b[f + 28 >> 2] = A, A = b[4 + (r = e + 1300 | 0) >> 2], b[f + 16 >> 2] = b[r >> 2], b[f + 20 >> 2] = A, A = b[4 + (r = e + 1292 | 0) >> 2], b[f + 8 >> 2] = b[r >> 2], b[f + 12 >> 2] = A, (0 | h) >= 10) {
										if ((0 | (B = b[e + 2328 >> 2])) > 0) for (R = 1 & h, V = h >>> 1 | 0, X = (-2 & h) - 12 | 0, x = 1 + (E >> 21) >> 1, A = b[f + 28 >> 2], r = b[f + 36 >> 2], i = b[f + 44 >> 2], o = b[f + 52 >> 2], t = b[f + 60 >> 2], Q = z << 16 >> 16, C = a[s + 34 >> 1], G = a[s + 32 >> 1], N = a[s + 30 >> 1], E = a[s + 28 >> 1], z = a[s + 26 >> 1], Z = a[s + 24 >> 1], T = a[s + 22 >> 1], F = a[s + 20 >> 1], W = a[s + 18 >> 1], H = a[s + 16 >> 1], Y = h >>> 0 < 11, P = 0;;) {
											if (u = (w(t >> 16, H) + V | 0) + (w(65535 & t, H) >> 16) | 0, c = b[56 + (t = f + (P << 2) | 0) >> 2], u = (((u + w(W, c >> 16) | 0) + (w(W, 65535 & c) >> 16) | 0) + w(F, o >> 16) | 0) + (w(F, 65535 & o) >> 16) | 0, o = b[t + 48 >> 2], p = (((u + w(T, o >> 16) | 0) + (w(T, 65535 & o) >> 16) | 0) + w(Z, i >> 16) | 0) + (w(Z, 65535 & i) >> 16) | 0, i = b[t + 40 >> 2], u = b[t + 32 >> 2], A = (((((((p + w(z, i >> 16) | 0) + (w(z, 65535 & i) >> 16) | 0) + w(E, r >> 16) | 0) + (w(E, 65535 & r) >> 16) | 0) + w(N, u >> 16) | 0) + (w(N, 65535 & u) >> 16) | 0) + w(G, A >> 16) | 0) + (w(G, 65535 & A) >> 16) | 0, r = b[t + 24 >> 2], r = (A + w(C, r >> 16) | 0) + (w(C, 65535 & r) >> 16) | 0, p = P + 16 | 0, !Y) {
												if (A = 0, t = 10, 11 != (0 | h)) for (; L = a[(I = s + 16 | 0) + (2 | (M = t << 1)) >> 1], j = b[56 + (f + (P - t << 2) | 0) >> 2], I = a[I + M >> 1], M = b[f + (p + (-1 ^ t) << 2) >> 2], r = (w(L, j >> 16) + ((r + w(I, M >> 16) | 0) + (w(I, 65535 & M) >> 16) | 0) | 0) + (w(65535 & j, L) >> 16) | 0, t = t + 2 | 0, I = (0 | A) != (0 | X), A = A + 2 | 0, I;);
												R && (A = a[(s + 16 | 0) + (t << 1) >> 1], t = b[f + (p + (-1 ^ t) << 2) >> 2], r = (r + w(A, t >> 16) | 0) + (w(A, 65535 & t) >> 16) | 0);
											}
											if (t = (0 | (t = (A = b[(p = f + (p << 2) | 0) >> 2]) + (r = ((0 | (r = (0 | r) <= -134217728 ? -134217728 : r)) >= 134217727 ? 134217727 : r) << 4) | 0)) >= 0 ? (r & A) < 0 ? -2147483648 : t : (r | A) >= 0 ? 2147483647 : t, b[p >> 2] = t, r = (w(Q, t >> 16) + w(t, x) | 0) + (w(Q, 65535 & t) >> 16) | 0, a[D + (P << 1) >> 1] = (0 | r) > 8388479 ? 32767 : (0 | r) < -8388736 ? -32768 : 1 + (r >>> 7 | 0) >>> 1 | 0, A = u, r = i, i = o, o = c, (0 | B) == (0 | (P = P + 1 | 0))) break;
										}
										i = b[4 + (r = f + (B << 2) | 0) >> 2], b[(A = e + 1284 | 0) >> 2] = b[r >> 2], b[A + 4 >> 2] = i, i = b[r + 60 >> 2], b[A + 56 >> 2] = b[r + 56 >> 2], b[A + 60 >> 2] = i, i = b[r + 52 >> 2], b[A + 48 >> 2] = b[r + 48 >> 2], b[A + 52 >> 2] = i, i = b[r + 44 >> 2], b[A + 40 >> 2] = b[r + 40 >> 2], b[A + 44 >> 2] = i, i = b[r + 36 >> 2], b[A + 32 >> 2] = b[r + 32 >> 2], b[A + 36 >> 2] = i, i = b[r + 28 >> 2], b[A + 24 >> 2] = b[r + 24 >> 2], b[A + 28 >> 2] = i, i = b[r + 20 >> 2], b[A + 16 >> 2] = b[r + 16 >> 2], b[A + 20 >> 2] = i, i = b[r + 12 >> 2], b[A + 8 >> 2] = b[r + 8 >> 2], b[A + 12 >> 2] = i, a[e + 4228 >> 1] = k, b[e + 4224 >> 2] = y, b[v + 12 >> 2] = d, b[v + 8 >> 2] = d, b[v + 4 >> 2] = d, b[v >> 2] = d, S = s - -64 | 0;
										break e;
									}
									Cr(9526, 4445, 348), l();
								}
								Cr(10058, 4445, 294), l();
							}
							b[e + 4160 >> 2] = b[e + 4160 >> 2] + 1;
						} else {
							A = n[e + 2765 | 0], b[e + 4164 >> 2] = A;
							e: {
								r: {
									A: {
										if (2 == (0 | A)) {
											if (c = b[e + 2332 >> 2], o = b[e + 2324 >> 2], (0 | (D = b[(s = ((o << 2) + r | 0) - 4 | 0) >> 2])) <= 0 | !o) break A;
											for (v = e + 4176 | 0, A = 0; i = w(t = (-1 ^ u) + o | 0, 10) + r | 0, (0 | (i = (((a[i + 98 >> 1] + a[i + 96 >> 1] | 0) + a[i + 100 >> 1] | 0) + a[i + 102 >> 1] | 0) + a[i + 104 >> 1] | 0)) > (0 | A) && (A = w(t << 16 >> 16, 10) + r | 0, a[v + 8 >> 1] = g[A + 104 >> 1], D = g[A + 100 >> 1] | g[A + 102 >> 1] << 16, A = g[A + 96 >> 1] | g[A + 98 >> 1] << 16, a[v >> 1] = A, a[v + 2 >> 1] = A >>> 16, a[v + 4 >> 1] = D, a[v + 6 >> 1] = D >>> 16, b[e + 4172 >> 2] = b[(t << 2) + r >> 2] << 8, D = b[s >> 2], A = i), (0 | w(u = u + 1 | 0, c)) < (0 | D) & (0 | o) != (0 | u););
											if (b[v >> 2] = 0, b[v + 4 >> 2] = 0, a[v + 8 >> 1] = 0, a[e + 4180 >> 1] = A, (0 | A) <= 11468) break r;
											if (A >>> 0 < 15566) break e;
											a[e + 4180 >> 1] = w(A << 16 >> 16, 255016960 / (A >>> 0) | 0) >>> 14;
											break e;
										}
										b[(A = e + 4176 | 0) >> 2] = 0, b[A + 4 >> 2] = 0, a[e + 4184 >> 1] = 0, b[e + 4172 >> 2] = w(o << 16 >> 16, 4608), c = b[e + 2332 >> 2], o = b[e + 2324 >> 2];
										break e;
									}
									b[e + 4176 >> 2] = 0, b[e + 4180 >> 2] = 0, A = 0;
								}
								a[e + 4176 >> 1] = 0, a[e + 4178 >> 1] = 0, a[(i = e + 4182 | 0) >> 1] = 0, a[i + 2 >> 1] = 0, a[e + 4180 >> 1] = w(11744256 / (((0 | A) <= 1 ? 1 : A) >>> 0) << 16 >> 16, A << 16 >> 16) >>> 10;
							}
							Ke(e + 4186 | 0, r - -64 | 0, b[e + 2340 >> 2] << 1), a[e + 4240 >> 1] = b[r + 136 >> 2], A = b[8 + (r = (o << 2) + r | 0) >> 2], r = b[r + 12 >> 2], b[e + 4260 >> 2] = c, b[(i = e + 4244 | 0) >> 2] = A, b[i + 4 >> 2] = r, b[e + 4256 >> 2] = o;
						}
					}
					function ne(e, r, A, i, t, f, n, o, s, c, u) {
						var k, g, v = P(0), h = 0, C = P(0), D = 0, y = 0, I = 0, E = P(0), z = 0, Z = 0, G = P(0), N = P(0), W = 0, M = 0, T = P(0), F = 0, H = P(0), L = P(0);
						M = b[e + 36 >> 2], k = b[e + 28 >> 2], h = b[e + 16 >> 2], g = b[e >> 2], D = 1, Z = (t << 1) + ((y = 2 == (0 | t) & !!(0 | c)) ? -2 : -1) | 0;
						e: {
							r: {
								A: {
									i: {
										t: {
											f: {
												n: {
													a: {
														o: {
															s: {
																c: {
																	if (I = b[f >> 2], F = b[e + 8 >> 2], z = b[e + 12 >> 2], W = (I - (s = a[b[F + 56 >> 2] + (z << 1) >> 1] + (s << 3) | 0) | 0) - 32 | 0, !((0 | (s = (0 | (s = (0 | (s = (I + w(Z, (s >> 1) + (y ? -16 : -4) | 0) | 0) / (0 | Z) | 0)) > (0 | W) ? W : s)) >= 64 ? 64 : s)) >= 4 && (0 | (D = 1 + (a[39376 + ((7 & s) << 1) >> 1] >> 14 - (s >>> 3 | 0)) & -2)) >= 257)) {
																		D = c && (0 | h) <= (0 | z) ? 1 : D;
																		u: {
																			l: {
																				b: {
																					if (g) {
																						y = 0;
																						k: {
																							g: {
																								if (c) {
																									if ((0 | t) <= 0) break g;
																									if (y = 1 & t, 1 != (0 | t)) for (I = -2 & t, v = P(10000000036274937e-31), s = 0, C = P(10000000036274937e-31), Z = 0; E = d[(W = 4 | (h = s << 2)) + A >> 2], N = d[i + W >> 2], G = P(E - N), L = P(G * G), G = d[A + h >> 2], T = d[i + h >> 2], H = P(G - T), C = P(L + P(P(H * H) + C)), E = P(E + N), N = P(E * E), E = P(G + T), v = P(N + P(P(E * E) + v)), s = s + 2 | 0, (0 | I) != (0 | (Z = Z + 2 | 0)););
																									else v = P(10000000036274937e-31), s = 0, C = P(10000000036274937e-31);
																									if (!y) break k;
																									E = d[(s <<= 2) + A >> 2], N = d[i + s >> 2], G = P(E - N), C = P(P(G * G) + C), E = P(E + N), v = P(P(E * E) + v);
																									break k;
																								}
																								if (!((0 | t) <= 0)) {
																									if (I = 3 & t, Z = 0, t >>> 0 < 4) s = 0;
																									else for (W = -4 & t, s = 0; v = d[(12 | (h = s << 2)) + A >> 2], G = P(v * v), v = d[(8 | h) + A >> 2], N = P(v * v), v = d[(4 | h) + A >> 2], T = P(v * v), v = d[A + h >> 2], C = P(G + P(N + P(T + P(P(v * v) + C)))), s = s + 4 | 0, (0 | W) != (0 | (y = y + 4 | 0)););
																									if (I) for (; v = d[(s << 2) + A >> 2], C = P(P(v * v) + C), s = s + 1 | 0, (0 | I) != (0 | (Z = Z + 1 | 0)););
																									if (y = 3 & t, I = 0, t >>> 0 < 4) s = 0;
																									else for (W = -4 & t, s = 0, Z = 0; v = d[(12 | (h = s << 2)) + i >> 2], G = P(v * v), v = d[(8 | h) + i >> 2], N = P(v * v), v = d[(4 | h) + i >> 2], T = P(v * v), v = d[i + h >> 2], E = P(G + P(N + P(T + P(P(v * v) + E)))), s = s + 4 | 0, (0 | W) != (0 | (Z = Z + 4 | 0)););
																									if (y) for (; v = d[(s << 2) + i >> 2], E = P(P(v * v) + E), s = s + 1 | 0, (0 | y) != (0 | (I = I + 1 | 0)););
																									v = P(C + P(10000000036274937e-31)), C = P(E + P(10000000036274937e-31));
																									break k;
																								}
																							}
																							C = P(10000000036274937e-31), v = P(10000000036274937e-31);
																						}
																						if (N = P(Q(C)), C = P(N * N), G = P(Q(v)), v = P(G * G), E = P(0), P(C + v) < P(1000000045813705e-33) || (E = P(P(1.5707963705062866) - P(P(P(N * G) * P(P(v * P(.43157973885536194)) + C)) / P(P(P(v * P(.6784840226173401)) + C) * P(P(v * P(.0859554186463356)) + C)))), v < C || (E = P(P(P(P(P(N * G) * P(P(C * P(.43157973885536194)) + v)) / P(P(P(C * P(.6784840226173401)) + v) * P(P(C * P(.0859554186463356)) + v))) + P(1.5707963705062866)) + P(-1.5707963705062866)))), C = P(B(P(P(E * P(10430.3818359375)) + P(.5)))), s = P(p(C)) < P(2147483648) ? ~~C : -2147483648, Z = ZA(k), 1 == (0 | D)) break u;
																						k: {
																							g: {
																								if (c) {
																									if (e = b[e + 48 >> 2]) break g;
																									e = w(s, D) - -8192 >> 14;
																									break k;
																								}
																								if (s = (y = (h = w(s, D)) - -8192 | 0) >> 14, b[e + 56 >> 2] ? (0 | h) < 8192 || (0 | s) >= (0 | D) ? e = s : (h = w((y = (h = ((-16384 & y) >>> 0) / ((e = D) >>> 0) | 0) << 16) >> 13, h << 16 >> 16) + 32768 >> 16, I = (w((w(8277 + (w(h, 2147483022) + 16384 >>> 15 | 0) & 65535, h) << 1) - 501383168 >> 16, h) + 16384 >>> 15 | 0) - h << 16 >> 16 ^ -32768, W = m(I), h = w((h = 1073741824 - y | 0) >> 13, h >> 16) + 32768 >> 16, h = (h = (w((w(8277 + (w(h, 2147483022) + 16384 >>> 15 | 0) & 65535, h) << 1) - 501383168 >> 16, h) + 16384 >>> 15 | 0) - h << 16 >> 16 ^ -32768) << (y = m(h)) - 17 << 16 >> 16, (0 | (h = w((W - y << 11) - (w(7932 + (w(I = I << W - 17 << 16 >> 16, 2147481051) + 16384 >>> 15 | 0) & 65535, I) + 16384 >>> 15 | 0) + (w(7932 + (w(h, 2147481051) + 16384 >>> 15 | 0) & 65535, h) + 16384 >>> 15) << 16 >> 16, (t << 7) - 128 << 16 >> 16) + 16384 >> 15)) > (0 | (y = b[f >> 2])) || (e = (0 | h) >= (0 - y | 0) ? s : 0)) : e = s, (0 | o) < 2) break b;
																								break o;
																							}
																							e = (o = (-1 ^ e) >>> 31 | 0) + ((0 | (e = (0 | (e = w(s, D) + ((0 | ((0 | s) > 8192 ? 32767 : -32767)) / (0 | D) | 0) | 0)) >= 0 ? e >>> 14 | 0 : 0)) < (0 | D) ? e : D - 1 | 0) | 0;
																						}
																						if ((0 | t) <= 2) break o;
																						s = w(o = (0 | D) / 2 | 0, 3) + 3 | 0, h = w(e, 3), br(k, (y = (0 | e) > (0 | o)) ? (s + (-1 ^ o) | 0) + e | 0 : h, y ? (s - o | 0) + e | 0 : h + 3 | 0, o + s | 0);
																						break a;
																					}
																					if (Z = ZA(k), 1 == (0 | D)) break c;
																					if (!(!c | (0 | t) < 3)) {
																						e = MA(k, y = (o = (0 | D) / 2 | 0) + (s = w(h = o + 1 | 0, 3)) | 0), h = w(e = (0 | s) > (0 | e) ? (0 | e) / 3 | 0 : e - (h << 1) | 0, 3), Sr(k, (I = (0 | e) > (0 | o)) ? e + (s + (-1 ^ o) | 0) | 0 : h, I ? (s - o | 0) + e | 0 : h + 3 | 0, y);
																						break a;
																					}
																					if (!c & (0 | o) <= 1) break l;
																					e = Ve(k, D + 1 | 0);
																					break a;
																				}
																				h = 1 + (o = D - e | 0) | 0, y = e + 1 | 0, W = (I = (0 | (s = D >> 1)) < (0 | e)) ? h : y, s = w(s = s + 1 | 0, s), br(k, o = I ? s - (w(h, o + 2 | 0) >> 1) | 0 : w(e, y) >> 1, o + W | 0, s);
																				break a;
																			}
																			(0 | (e = MA(k, A = w(i = 1 + (o = D >> 1) | 0, i)))) < w(i, o) >> 1 ? (e = QA(e << 3 | 1) - 1 >>> 1 | 0, i = w(e, c = e + 1 | 0) >>> 1 | 0) : (e = ((i = D + 1 | 0) << 1) - QA(A + (-1 ^ e) << 3 | 1) >>> 1 | 0, i = A - (w(c = i - e | 0, 2 + (D - e | 0) | 0) >> 1) | 0), Sr(k, i, i + c | 0, A), s = (e << 14 >>> 0) / (D >>> 0) | 0;
																			break t;
																		}
																		if (!c) break t;
																		if (o = 0, !(b[e + 52 >> 2] | (0 | s) < 8193 || (o = 1, (0 | t) <= 0))) {
																			if (s = 0, c = 0, t >>> 0 >= 4) for (y = -4 & t, h = 0; d[(I = (D = c << 2) + i | 0) >> 2] = -d[I >> 2], d[(I = (4 | D) + i | 0) >> 2] = -d[I >> 2], d[(I = (8 | D) + i | 0) >> 2] = -d[I >> 2], d[(D = (12 | D) + i | 0) >> 2] = -d[D >> 2], c = c + 4 | 0, (0 | y) != (0 | (h = h + 4 | 0)););
																			if (D = 3 & t) for (; d[(o = (c << 2) + i | 0) >> 2] = -d[o >> 2], o = 1, c = c + 1 | 0, (0 | D) != (0 | (s = s + 1 | 0)););
																		}
																		if ((0 | t) <= 0) break s;
																		if (C = d[M + (z + b[F + 8 >> 2] << 2) >> 2], v = d[M + (z << 2) >> 2], E = P(P(Q(P(P(C * C) + P(P(v * v) + P(10000000036274937e-31))))) + P(10000000036274937e-31)), C = P(C / E), v = P(v / E), c = 0, 1 != (0 | t)) for (z = -2 & t, D = 0; d[(M = (s = c << 2) + A | 0) >> 2] = P(v * d[M >> 2]) + P(C * d[i + s >> 2]), d[(M = (s |= 4) + A | 0) >> 2] = P(v * d[M >> 2]) + P(C * d[i + s >> 2]), c = c + 2 | 0, (0 | z) != (0 | (D = D + 2 | 0)););
																		if (!(1 & t)) break s;
																		d[(t = (t = A) + (A = c << 2) | 0) >> 2] = P(v * d[t >> 2]) + P(C * d[A + i >> 2]);
																		break s;
																	}
																	Cr(7095, 3543, 669), l();
																}
																if (o = 0, !c) break n;
															}
															A = 0, b[f >> 2] < 17 || (A = 0, b[e + 32 >> 2] < 17 || (g ? (hr(k, o, 2), A = o) : A = xr(k, 2))), o = b[e + 52 >> 2] ? 0 : A;
															break n;
														}
														Hr(k, e, D + 1 | 0);
													}
													if ((0 | e) < 0) break f;
													if (s = ((e <<= 14) >>> 0) / (D >>> 0) | 0, !c | !g) break t;
													if (!(e >>> 0 < D >>> 0)) {
														if ((0 | t) <= 0) break t;
														if (e = 0, 1 != (0 | t)) for (c = -2 & t, D = 0; C = P(d[(z = (o = e << 2) + A | 0) >> 2] * P(.7071067690849304)), h = z, v = P(d[(z = i + o | 0) >> 2] * P(.7071067690849304)), d[h >> 2] = C + v, d[z >> 2] = v - C, C = P(d[(z = (o |= 4) + A | 0) >> 2] * P(.7071067690849304)), v = P(d[(o = i + o | 0) >> 2] * P(.7071067690849304)), d[z >> 2] = C + v, d[o >> 2] = v - C, e = e + 2 | 0, (0 | c) != (0 | (D = D + 2 | 0)););
														if (!(1 & t)) break t;
														C = P(d[(A = (e <<= 2) + A | 0) >> 2] * P(.7071067690849304)), v = P(d[(e = e + i | 0) >> 2] * P(.7071067690849304)), d[A >> 2] = C + v, d[e >> 2] = v - C;
														break t;
													}
													if ((0 | t) <= 0) o = 0;
													else {
														if (C = d[M + (z + b[F + 8 >> 2] << 2) >> 2], v = d[M + (z << 2) >> 2], E = P(P(Q(P(P(C * C) + P(P(v * v) + P(10000000036274937e-31))))) + P(10000000036274937e-31)), C = P(C / E), v = P(v / E), c = 1 & t, o = 0, e = 0, 1 != (0 | t)) for (D = -2 & t, t = 0; d[(z = (s = e << 2) + A | 0) >> 2] = P(v * d[z >> 2]) + P(C * d[i + s >> 2]), d[(z = (s |= 4) + A | 0) >> 2] = P(v * d[z >> 2]) + P(C * d[i + s >> 2]), e = e + 2 | 0, (0 | D) != (0 | (t = t + 2 | 0)););
														c && (d[(A = (e <<= 2) + A | 0) >> 2] = P(v * d[A >> 2]) + P(C * d[e + i >> 2]));
													}
												}
												c = ZA(k) - Z | 0, b[f >> 2] = b[f >> 2] - c;
												break i;
											}
											Cr(9160, 3543, 838), l();
										}
										if (c = ZA(k) - Z | 0, b[f >> 2] = b[f >> 2] - c, i = 16384, 16384 == (0 | s)) break A;
										if (s) break r;
										o = s;
									}
									b[u >> 2] = b[u >> 2] & ~(-1 << n), t = -16384, A = 32767, i = 0, e = 0;
									break e;
								}
								b[u >> 2] = b[u >> 2] & ~(-1 << n) << n, e = 32767, o = 0, A = 0, t = 16384;
								break e;
							}
							e = w(s << 16 >> 16, (i = s << 16) >> 13) + 32768 >> 16, A = (w((w(8277 + (w(e, 2147483022) + 16384 >>> 15 | 0) & 65535, e) << 1) - 501383168 >> 16, e) + 16384 >>> 15 | 0) - e << 16 >> 16 ^ -32768, f = m(A), e = w((e = 1073741824 - i | 0) >> 13, e >> 16) + 32768 >> 16, e = (w((w(8277 + (w(e, 2147483022) + 16384 >>> 15 | 0) & 65535, e) << 1) - 501383168 >> 16, e) + 16384 >>> 15 | 0) - e << 16 >> 16 ^ -32768, n = f - (i = m(e)) << 11, i = e << i - 17 << 16 >> 16, t = w(n - (w(7932 + (w(f = A << f - 17 << 16 >> 16, 2147481051) + 16384 >>> 15 | 0) & 65535, f) + 16384 >>> 15 | 0) + (w(7932 + (w(i, 2147481051) + 16384 >>> 15 | 0) & 65535, i) + 16384 >>> 15) << 16 >> 16, (t << 7) - 128 << 16 >> 16) + 16384 >> 15, o = 0, i = s;
						}
						b[r + 20 >> 2] = c, b[r + 16 >> 2] = i, b[r + 12 >> 2] = t, b[r + 8 >> 2] = e, b[r + 4 >> 2] = A, b[r >> 2] = o;
					}
					function ae(e, r) {
						var A, i = 0, t = 0, f = 0, o = 0, s = 0, c = 0, u = 0, k = 0, v = 0, d = 0, h = 0, P = 0, p = 0, B = 0, C = 0, Q = 0, D = 0, y = 0, I = 0, E = 0;
						v = e + 5098 | 0, A = o = S - 48 | 0, S = o;
						e: {
							r: {
								if (s = e, (0 | (e = b[e + 4584 >> 2])) < 321) {
									if ((0 | e) != (-8 & e)) break r;
									if (b[A >> 2] = 0, t = (c = e >> 3) + (i = e >> 2) | 0, b[A + 4 >> 2] = t, f = t + c | 0, b[A + 8 >> 2] = f, u = i + f | 0, b[A + 12 >> 2] = u, S = o = o - (15 + ((P = e >> 1) + u << 1) & -16) | 0, Tr(v, s + 36 | 0, o, (u << 1) + o | 0, b[s + 4584 >> 2]), Tr(o, s + 44 | 0, o, (f << 1) + o | 0, P), Tr(o, s + 52 | 0, o, (t << 1) + o | 0, i), f = a[(i = ((t = c - 1 | 0) << 1) + o | 0) >> 1] >> 1, a[i >> 1] = f, !((0 | e) < 16) && (u = (e = (0 | t) > 0 ? 1 : t) + 1 | 0, c - e & 1 ? (i = a[(v = ((e = c - 2 | 0) << 1) + o | 0) >> 1] >> 1, a[v >> 1] = i, a[(t << 1) + o >> 1] = f - i) : (i = f, e = t), (0 | c) != (0 | u))) for (; c = a[(u = (t = (e << 1) + o | 0) - 2 | 0) >> 1] >> 1, a[u >> 1] = c, a[t >> 1] = i - c, i = a[(v = ((t = e - 2 | 0) << 1) + o | 0) >> 1] >> 1, a[v >> 1] = i, a[u >> 1] = c - i, c = (0 | e) > 2, e = t, c;);
									for (a[o >> 1] = g[o >> 1] - g[s + 92 >> 1], a[s + 92 >> 1] = f;;) {
										if (D = (e = k << 2) + (A + 32 | 0) | 0, t = b[60 + (C = e + s | 0) >> 2], i = 4 - k | 0, (0 | (p = b[s + 4584 >> 2] >> ((0 | i) >= 3 ? 3 : i))) <= 3) t = (0 | t) < 0 ? 2147483647 : t, e = 0;
										else {
											if (v = 1 & (u = (0 | (c = p >> 2)) <= 1 ? 1 : c), d = b[(P = e + A | 0) >> 2], Q = u - 1 | 0) for (B = 2147483646 & u, e = 0, i = 0, f = 0; h = i, i = a[(e + d << 1) + o >> 1] >> 3, h = h + w(i, i) | 0, i = a[(d + (1 | e) << 1) + o >> 1] >> 3, i = h + w(i, i) | 0, e = e + 2 | 0, (0 | B) != (0 | (f = f + 2 | 0)););
											else e = 0, i = 0;
											if (v && (e = a[(e + d << 1) + o >> 1] >> 3, i = w(e, e) + i | 0), t = (0 | (e = i + t | 0)) < 0 ? 2147483647 : e, e = 0, !(B = (0 | p) < 4)) {
												if (d = b[P >> 2], Q) for (p = 2147483646 & u, i = 0, f = 0; h = i, i = a[(d + (e + c | 0) << 1) + o >> 1] >> 3, h = h + w(i, i) | 0, i = a[(d + (c + (1 | e) | 0) << 1) + o >> 1] >> 3, i = h + w(i, i) | 0, e = e + 2 | 0, (0 | p) != (0 | (f = f + 2 | 0)););
												else i = 0;
												if (v && (e = a[(d + (e + c | 0) << 1) + o >> 1] >> 3, i = w(e, e) + i | 0), t = (0 | (e = i + t | 0)) < 0 ? 2147483647 : e, e = 0, !B) {
													if (d = c << 1, p = b[P >> 2], Q) for (y = 2147483646 & u, i = 0, f = 0; h = i, i = a[(p + (e + d | 0) << 1) + o >> 1] >> 3, h = h + w(i, i) | 0, i = a[(p + (d + (1 | e) | 0) << 1) + o >> 1] >> 3, i = h + w(i, i) | 0, e = e + 2 | 0, (0 | y) != (0 | (f = f + 2 | 0)););
													else i = 0;
													if (v && (e = a[(p + (e + d | 0) << 1) + o >> 1] >> 3, i = w(e, e) + i | 0), t = (0 | (e = i + t | 0)) < 0 ? 2147483647 : e, e = 0, !B) {
														if (c = w(c, 3), P = b[P >> 2], Q) for (u &= 2147483646, i = 0, f = 0; h = e, e = a[(P + (i + c | 0) << 1) + o >> 1] >> 3, h = h + w(e, e) | 0, e = a[(P + (c + (1 | i) | 0) << 1) + o >> 1] >> 3, e = h + w(e, e) | 0, i = i + 2 | 0, (0 | u) != (0 | (f = f + 2 | 0)););
														else i = 0;
														v && (f = e, e = a[(P + (i + c | 0) << 1) + o >> 1] >> 3, e = f + w(e, e) | 0);
													}
												}
											}
										}
										if (i = (e >>> 1 | 0) + t | 0, b[D >> 2] = (0 | i) < 0 ? 2147483647 : i, b[C + 60 >> 2] = e, 4 == (0 | (k = k + 1 | 0))) break;
									}
									for (e = 0, (0 | (i = b[s + 144 >> 2])) <= 999 && (b[s + 144 >> 2] = i + 1, e = 32767 / (1 + (i >> 4) | 0) | 0), i = 128, t = 2147483647 / ((k = (0 | (t = (Q = b[A + 32 >> 2]) + b[s + 128 >> 2] | 0)) < 0 ? 2147483647 : t) >>> 0) | 0, f = 128, (0 | k) > (o = b[s + 96 >> 2]) << 3 || (f = 1024, (0 | o) > (0 | k) || (f = (f = (w(f = o << 16 >> 16, t >>> 16 | 0) + w(t, 1 + (o >> 15) >> 1) | 0) + (w(f, 65535 & t) >> 16) | 0) >> 5 & -2048 | f >>> 5 & 2047)), f = ((0 | e) < (0 | f) ? f : e) << 16 >> 16, o = t, t = b[s + 112 >> 2], t = (w(f, (o = o - t | 0) >> 16) + t | 0) + (w(f, 65535 & o) >> 16) | 0, b[s + 112 >> 2] = t, t = 2147483647 / (0 | t) | 0, b[s + 96 >> 2] = (0 | t) >= 16777215 ? 16777215 : t, t = 2147483647 / ((o = (0 | (t = (p = b[A + 36 >> 2]) + b[s + 132 >> 2] | 0)) < 0 ? 2147483647 : t) >>> 0) | 0, (0 | o) > (f = b[s + 100 >> 2]) << 3 || (i = 1024, (0 | o) < (0 | f) || (i = (i = (w(i = f << 16 >> 16, t >>> 16 | 0) + w(t, 1 + (f >> 15) >> 1) | 0) + (w(i, 65535 & t) >> 16) | 0) >> 5 & -2048 | i >>> 5 & 2047)), i = ((0 | e) < (0 | i) ? i : e) << 16 >> 16, f = t, t = b[s + 116 >> 2], i = (w(i, (f = f - t | 0) >> 16) + t | 0) + (w(i, 65535 & f) >> 16) | 0, b[s + 116 >> 2] = i, i = 2147483647 / (0 | i) | 0, b[s + 100 >> 2] = (0 | i) >= 16777215 ? 16777215 : i, t = 2147483647 / ((k = (0 | (i = (B = b[A + 40 >> 2]) + b[s + 136 >> 2] | 0)) < 0 ? 2147483647 : i) >>> 0) | 0, i = 128, f = 128, (0 | k) > (o = b[s + 104 >> 2]) << 3 || (f = 1024, (0 | o) > (0 | k) || (f = (f = (w(f = o << 16 >> 16, t >>> 16 | 0) + w(t, 1 + (o >> 15) >> 1) | 0) + (w(f, 65535 & t) >> 16) | 0) >> 5 & -2048 | f >>> 5 & 2047)), f = ((0 | e) < (0 | f) ? f : e) << 16 >> 16, o = t, t = b[s + 120 >> 2], t = (w(f, (o = o - t | 0) >> 16) + t | 0) + (w(f, 65535 & o) >> 16) | 0, b[s + 120 >> 2] = t, t = 2147483647 / (0 | t) | 0, b[s + 104 >> 2] = (0 | t) >= 16777215 ? 16777215 : t, t = 2147483647 / ((o = (0 | (t = (D = b[A + 44 >> 2]) + b[s + 140 >> 2] | 0)) < 0 ? 2147483647 : t) >>> 0) | 0, (0 | o) > (f = b[s + 108 >> 2]) << 3 || (i = 1024, (0 | o) < (0 | f) || (i = (i = (w(i = f << 16 >> 16, t >>> 16 | 0) + w(t, 1 + (f >> 15) >> 1) | 0) + (w(i, 65535 & t) >> 16) | 0) >> 5 & -2048 | i >>> 5 & 2047)), e = ((0 | e) < (0 | i) ? i : e) << 16 >> 16, i = t, t = b[s + 124 >> 2], e = (w(e, (f = i - t | 0) >> 16) + t | 0) + (w(e, 65535 & f) >> 16) | 0, b[s + 124 >> 2] = e, e = 2147483647 / (0 | e) | 0, b[s + 108 >> 2] = (0 | e) >= 16777215 ? 16777215 : e, u = 0, f = 0, k = 0; (0 | (e = (i = b[(c = k << 2) + (A + 32 | 0) >> 2]) - (t = b[96 + (s + c | 0) >> 2]) | 0)) > 0 ? (C = i << 8, o = i, i = (0 | ((i = i >>> 0 < 8388608) ? C : o)) / ((i ? t : t >> 8) + 1 | 0) | 0, b[c + (A + 16 | 0) >> 2] = i, i = (zA(i) << 16) - 67108864 >> 16, f = w(i, i) + f | 0, e >>> 0 <= 1048575 && (v = 24 - (o = m(e)) | 0, P = o - 24 | 0, C = w(d = (1 & o ? 32768 : 46214) >>> (o >>> 1) | 0, 213), t = e, (y = 24 == (0 | o)) || (t = e << P | e >>> 56 - o, e >>> 0 <= 127 || (t = e << o + 8 | e >>> v)), t = w((w(C, 127 & t) >>> 16 | 0) + d >>> 10 | 0, i), y || (e = e >>> 0 <= 127 ? e << P | e >>> 56 - o : e << o + 8 | e >>> v), i = w(d + (w(C, 127 & e) >>> 16 | 0) << 6 & 65472, i) + (t << 16) >> 16), e = b[c + 39584 >> 2], u = (w(e >> 16, i) + u | 0) + (w(65535 & e, i) >> 16) | 0) : b[c + (A + 16 | 0) >> 2] = 256, 4 != (0 | (k = k + 1 | 0)););
									e = (0 | f) / 4 | 0, (0 | f) >= 4 ? (24 != (0 | (i = m(e))) && (e = e >>> 0 <= 127 ? e << i - 24 | e >>> 56 - i : e << i + 8 | e >>> 24 - i), e = (w(w((w(w(t = 127 & e, e = (1 & i ? 32768 : 46214) >>> (i >>> 1) | 0), 213) >>> 16 | 0) + e | 0, 196608) >> 16, 45e3) >> 16) - 128 | 0) : e = -128, e = kA(e), I = s, E = (kA(u) << 1) - 32768 | 0, b[I + 4712 >> 2] = E, o = b[s + 4584 >> 2], f = b[s + 4576 >> 2], (0 | (i = (((p - b[s + 100 >> 2] >> 3 & -2) + (Q - b[s + 96 >> 2] >> 4) | 0) + w(B - b[s + 104 >> 2] >> 4, 3) | 0) + (D - b[s + 108 >> 2] >> 2 & -4) >> ((0 | o) == (0 | w(f, 20))))) <= 0 ? e >>= 1 : i >>> 0 > 16383 || (e = e << 16 >> 16, i = 32768 + ((t = (1 & (i = m(k = i << 16)) ? 32768 : 46214) >>> (i >>> 1) | 0) + (w(w(t, k >>> 24 - i & 127), 213) >>> 16 | 0) | 0) | 0, e = w(e, i >>> 16 | 0) + (w(e, i) >> 16) | 0), i = e >> 7, b[s + 4532 >> 2] = (0 | i) >= 255 ? 255 : i, e = w(e << 16 >> 16, 65535 & e) + (w(e >>> 16 | 0, e) << 16) >> ((0 | o) == (0 | w(f, 10)) ? 21 : 20), i = b[s + 76 >> 2], t = b[A + 16 >> 2] - i | 0, i = (w(e, t >> 16) + i | 0) + (w(e, 65535 & t) >> 16) | 0, b[s + 76 >> 2] = i, I = s, E = kA(w(zA(i), 3) - 5120 >> 4), b[I + 4696 >> 2] = E, i = b[s + 80 >> 2], t = b[A + 20 >> 2] - i | 0, i = (w(e, t >> 16) + i | 0) + (w(e, 65535 & t) >> 16) | 0, b[s + 80 >> 2] = i, I = s + 4700 | 0, E = kA(w(zA(i), 3) - 5120 >> 4), b[I >> 2] = E, i = b[s + 84 >> 2], t = b[A + 24 >> 2] - i | 0, i = (w(e, t >> 16) + i | 0) + (w(e, 65535 & t) >> 16) | 0, b[s + 84 >> 2] = i, I = s + 4704 | 0, E = kA(w(zA(i), 3) - 5120 >> 4), b[I >> 2] = E, i = b[s + 88 >> 2], t = b[A + 28 >> 2] - i | 0, e = (w(e, t >> 16) + i | 0) + (w(e, 65535 & t) >> 16) | 0, b[s + 88 >> 2] = e, I = s + 4708 | 0, E = kA(w(zA(e), 3) - 5120 >> 4), b[I >> 2] = E, S = A + 48 | 0;
									break e;
								}
								Cr(2320, 4434, 104), l();
							}
							Cr(11548, 4434, 106), l();
						}
						e = b[s + 4532 >> 2];
						e: {
							r: {
								A: if (r) {
									if ((0 | e) > 12) break r;
								} else {
									if ((0 | e) < 13) break A;
									b[s + 4532 >> 2] = 12;
								}
								if (r = 0, n[s + 4765 | 0] = 0, e = b[s + 6084 >> 2], b[s + 6084 >> 2] = e + 1, (0 | e) >= 10) {
									if (e >>> 0 < 30) break e;
									b[s + 6084 >> 2] = 10;
								}
								b[s + 6080 >> 2] = 0;
								break e;
							}
							b[s + 6080 >> 2] = 0, b[s + 6084 >> 2] = 0, r = 1, n[s + 4765 | 0] = 1;
						}
						n[4720 + (b[s + 5748 >> 2] + s | 0) | 0] = r;
					}
					function oe(e, r, A, i) {
						var t, f, o, s = 0, c = 0, u = 0, l = 0, g = 0, v = 0, d = 0, h = 0, P = 0, p = 0, B = 0, C = 0, Q = 0, D = 0, y = 0, I = 0, E = 0, z = 0, Z = 0, G = 0, N = 0, W = 0, M = 0, T = 0, F = 0, H = 0, L = 0;
						P = 11736, S = t = S - 80 | 0, b[t + 76 >> 2] = 11736, o = t + 55 | 0, f = t + 56 | 0;
						e: {
							r: {
								A: {
									i: for (;;) {
										t: {
											c = P;
											f: {
												n: if (!((2147483647 ^ B) < (0 | s))) {
													B = s + B | 0;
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
																			if (s = s + 1 | 0, l = k[u + 2 | 0], u = P = u + 2 | 0, 37 != (0 | l)) break;
																		}
																	} else P = s;
																	if ((0 | (s = s - c | 0)) > (0 | (T = 2147483647 ^ B))) break n;
																	if (e && Kr(e, c, s), s) continue i;
																	b[t + 76 >> 2] = P, s = P + 1 | 0, C = -1, u = n[P + 1 | 0], 36 != k[P + 2 | 0] | u - 48 >>> 0 >= 10 || (C = u - 48 | 0, z = 1, s = P + 3 | 0), b[t + 76 >> 2] = s, d = 0;
																	c: if ((P = (g = n[0 | s]) - 32 | 0) >>> 0 > 31) u = s;
																	else if (u = s, 75913 & (P = 1 << P)) for (;;) {
																		if (u = s + 1 | 0, b[t + 76 >> 2] = u, d |= P, (P = (g = n[s + 1 | 0]) - 32 | 0) >>> 0 >= 32) break c;
																		if (s = u, !(75913 & (P = 1 << P))) break;
																	}
																	c: if (42 != (0 | g)) {
																		if ((0 | (Q = BA(t + 76 | 0))) < 0) break n;
																		g = b[t + 76 >> 2];
																	} else {
																		if (s = n[u + 1 | 0], 36 != k[u + 2 | 0] | s - 48 >>> 0 >= 10) {
																			if (z) break o;
																			if (g = u + 1 | 0, !e) {
																				b[t + 76 >> 2] = g, z = 0, Q = 0;
																				break c;
																			}
																			s = b[r >> 2], b[r >> 2] = s + 4, z = 0, Q = b[s >> 2];
																		} else b[((s << 2) + i | 0) - 192 >> 2] = 10, g = u + 3 | 0, z = 1, Q = b[((n[u + 1 | 0] << 3) + A | 0) - 384 >> 2];
																		if (b[t + 76 >> 2] = g, (0 | Q) >= 0) break c;
																		Q = 0 - Q | 0, d |= 8192;
																	}
																	if (s = 0, h = -1, 46 == k[0 | g]) if (42 != k[g + 1 | 0]) b[t + 76 >> 2] = g + 1, h = BA(t + 76 | 0), P = b[t + 76 >> 2], M = 1;
																	else {
																		if (u = n[g + 2 | 0], 36 != k[g + 3 | 0] | u - 48 >>> 0 >= 10) {
																			if (z) break o;
																			P = g + 2 | 0, h = 0, e && (u = b[r >> 2], b[r >> 2] = u + 4, h = b[u >> 2]);
																		} else b[((u << 2) + i | 0) - 192 >> 2] = 10, P = g + 4 | 0, h = b[((n[g + 2 | 0] << 3) + A | 0) - 384 >> 2];
																		b[t + 76 >> 2] = P, M = (-1 ^ h) >>> 31 | 0;
																	}
																	else P = g, M = 0;
																	for (;;) {
																		if (v = s, u = 28, (s = n[0 | (g = P)]) - 123 >>> 0 < 4294967238) break t;
																		if (P = g + 1 | 0, !((s = k[58479 + (s + w(v, 58) | 0) | 0]) - 1 >>> 0 < 8)) break;
																	}
																	b[t + 76 >> 2] = P;
																	c: {
																		u: {
																			if (27 != (0 | s)) {
																				if (!s) break t;
																				if ((0 | C) >= 0) {
																					b[(C << 2) + i >> 2] = s, s = b[4 + (u = (C << 3) + A | 0) >> 2], b[t + 64 >> 2] = b[u >> 2], b[t + 68 >> 2] = s;
																					break u;
																				}
																				if (!e) break r;
																				Pr(t - -64 | 0, s, r);
																				break c;
																			}
																			if ((0 | C) >= 0) break t;
																		}
																		if (s = 0, !e) continue i;
																	}
																	l = -65537 & d, d = 8192 & d ? l : d, C = 0, Z = 1465, u = f;
																	c: {
																		u: {
																			l: {
																				b: {
																					k: {
																						g: {
																							v: {
																								d: {
																									h: {
																										w: {
																											P: {
																												p: {
																													m: {
																														B: {
																															C: switch (s = n[0 | g], (s = v && 3 == (15 & s) ? -33 & s : s) - 88 | 0) {
																																case 11: break c;
																																case 27: break g;
																																case 12:
																																case 17: break h;
																																case 23: break w;
																																case 0:
																																case 32: break P;
																																case 24: break p;
																																case 22: break m;
																																case 29: break B;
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
																																case 2: break b;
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
																														p = b[t + 64 >> 2], y = b[t + 68 >> 2], Z = 1465;
																														break d;
																													}
																													s = 0;
																													m: switch (255 & v) {
																														case 0:
																														case 1:
																														case 6:
																															b[b[t + 64 >> 2] >> 2] = B;
																															continue i;
																														case 2:
																															c = b[t + 64 >> 2], b[c >> 2] = B, b[c + 4 >> 2] = B >> 31;
																															continue i;
																														case 3:
																															a[b[t + 64 >> 2] >> 1] = B;
																															continue i;
																														case 4:
																															n[b[t + 64 >> 2]] = B;
																															continue i;
																														case 7: break m;
																														default: continue i;
																													}
																													c = b[t + 64 >> 2], b[c >> 2] = B, b[c + 4 >> 2] = B >> 31;
																													continue i;
																												}
																												h = h >>> 0 <= 8 ? 8 : h, d |= 8, s = 120;
																											}
																											if (c = f, y = l = b[t + 68 >> 2], l | (v = p = b[t + 64 >> 2])) for (I = 32 & s; n[0 | (c = c - 1 | 0)] = I | k[59008 + (15 & v) | 0], D = !l & v >>> 0 > 15 | !!(0 | l), g = l, l = l >>> 4 | 0, v = (15 & g) << 28 | v >>> 4, D;);
																											if (!(p | y) | !(8 & d)) break v;
																											Z = 1465 + (s >>> 4 | 0) | 0, C = 2;
																											break v;
																										}
																										if (s = f, y = l = b[t + 68 >> 2], l | (v = p = b[t + 64 >> 2])) for (; n[0 | (s = s - 1 | 0)] = 7 & v | 48, g = !l & v >>> 0 > 7 | !!(0 | l), l = (c = l) >>> 3 | 0, v = (7 & c) << 29 | v >>> 3, g;);
																										if (c = s, !(8 & d)) break v;
																										h = (0 | (s = f - c | 0)) < (0 | h) ? h : s + 1 | 0;
																										break v;
																									}
																									p = b[t + 64 >> 2], y = c = b[t + 68 >> 2], (0 | c) < 0 ? (y = c = 0 - (y + !!(0 | p) | 0) | 0, p = 0 - p | 0, b[t + 64 >> 2] = p, b[t + 68 >> 2] = c, C = 1, Z = 1465) : 2048 & d ? (C = 1, Z = 1466) : Z = (C = 1 & d) ? 1467 : 1465;
																								}
																								if (g = f, v = p, l = y) for (;;) {
																									if (g = g - 1 | 0, D = 0, F = 0, l) {
																										if (E = 31 & (c = 63 & (G = 61 - m(l) | 0)), c >>> 0 >= 32 ? (I = 0, c = l >>> E | 0) : (I = l >>> E | 0, c = ((1 << E) - 1 & l) << 32 - E | v >>> E), E = c, s = 31 & (c = 63 & (s = 0 - G | 0)), c >>> 0 >= 32 ? (N = v << s, c = 0) : (N = (1 << s) - 1 & v >>> 32 - s | l << s, c = v << s), W = c, G) for (; s = I << 1 | E >>> 31, E = (I = E << 1 | N >>> 31) - (c = 10 & (D = 0 - (s + (I >>> 0 > 9) | 0) >> 31)) | 0, I = s - (c >>> 0 > I >>> 0) | 0, N = N << 1 | W >>> 31, W = F | W << 1, F = D &= 1, G = G - 1 | 0;);
																										O = N << 1 | W >>> 31, c = D | W << 1;
																									} else O = 0, c = (v >>> 0) / 10 | 0;
																									if (H = g, L = dA(c, s = O, 246, 0) + v | 48, n[0 | H] = L, D = l >>> 0 > 9, v = c, l = s, !D) break;
																								}
																								else c = v;
																								if (c) for (; s = (c >>> 0) / 10 | 0, n[0 | (g = g - 1 | 0)] = w(s, 246) + c | 48, l = c >>> 0 > 9, c = s, l;);
																								c = g;
																							}
																							if ((0 | h) < 0 && M) break n;
																							if (d = M ? -65537 & d : d, !(h | 0 != (p | y))) {
																								c = f, h = 0;
																								break a;
																							}
																							h = (0 | (s = !(p | y) + (f - c | 0) | 0)) < (0 | h) ? h : s;
																							break a;
																						}
																						d = 0, v = u = h >>> 0 >= 2147483647 ? 2147483647 : h, s = !!(0 | u);
																						g: {
																							v: {
																								p = c = (c = b[t + 64 >> 2]) || 11154;
																								d: {
																									h: {
																										w: if (!(!(3 & c) | !u)) for (;;) {
																											if (!(d = k[0 | p])) break h;
																											if (s = !!(0 | (v = v - 1 | 0)), !(3 & (p = p + 1 | 0))) break w;
																											if (!v) break;
																										}
																										if (!s) break v;
																										w: {
																											if (!(!k[0 | p] | v >>> 0 < 4)) for (;;) {
																												if (~(s = b[p >> 2]) & s - 16843009 & -2139062144) break w;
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
																						if (u = (s = s ? s - c | 0 : u) + c | 0, (0 | h) >= 0) {
																							d = l, h = s;
																							break a;
																						}
																						if (d = l, h = s, !k[0 | u]) break a;
																						break n;
																					}
																					if (h) {
																						c = b[t + 64 >> 2];
																						break l;
																					}
																					mA(e, 32, Q, 0, d), l = 0;
																					break u;
																				}
																				b[t + 12 >> 2] = 0, b[t + 8 >> 2] = b[t + 64 >> 2], c = t + 8 | 0, b[t + 64 >> 2] = c, h = -1;
																			}
																			s = 0, u = c;
																			l: {
																				for (;;) {
																					if (!(l = b[u >> 2])) break l;
																					if (!((l = (0 | (g = WA(t + 4 | 0, l))) < 0) | g >>> 0 > h - s >>> 0)) {
																						if (u = u + 4 | 0, h >>> 0 > (s = s + g | 0) >>> 0) continue;
																						break l;
																					}
																					break;
																				}
																				if (l) break A;
																			}
																			if (u = 61, (0 | s) < 0) break t;
																			if (mA(e, 32, Q, s, d), u = 0, l = 0, s) {
																				for (; (l = b[c >> 2]) && !((u = (l = WA(t + 4 | 0, l)) + u | 0) >>> 0 > s >>> 0) && (Kr(e, t + 4 | 0, l), c = c + 4 | 0, s >>> 0 > u >>> 0););
																				l = s;
																			}
																		}
																		mA(e, 32, Q, c = l, 8192 ^ d), s = (0 | c) < (0 | Q) ? Q : c;
																		continue i;
																	}
																	n[t + 55 | 0] = b[t + 64 >> 2], h = 1, c = o, d = l;
																	break a;
																}
																u = k[s + 1 | 0], s = s + 1 | 0;
															}
															if (e) break e;
															if (!z) break r;
															for (s = 1;;) {
																if (e = b[(s << 2) + i >> 2]) {
																	if (Pr((s << 3) + A | 0, e, r), B = 1, 10 != (0 | (s = s + 1 | 0))) continue;
																	break e;
																}
																break;
															}
															if (B = 1, s >>> 0 >= 10) break e;
															for (;;) {
																if (b[(s << 2) + i >> 2]) break o;
																if (10 == (0 | (s = s + 1 | 0))) break;
															}
															break e;
														}
														u = 28;
														break t;
													}
													if ((0 | (l = (0 | (g = u - c | 0)) < (0 | h) ? h : g)) <= (2147483647 ^ C)) break f;
												}
												u = 61;
												break t;
											}
											if (u = 61, !((0 | T) < (0 | (s = (0 | (v = l + C | 0)) < (0 | Q) ? Q : v)))) {
												mA(e, 32, s, v, d), Kr(e, Z, C), mA(e, 48, s, v, 65536 ^ d), mA(e, 48, l, g, 0), Kr(e, c, g), mA(e, 32, s, v, 8192 ^ d);
												continue;
											}
										}
										break;
									}
									b[14984] = u;
								}
								B = -1;
								break e;
							}
							B = 0;
						}
						return S = t + 80 | 0, B;
					}
					function se(e) {
						var r, A = 0, i = 0, t = 0, f = 0, n = 0, a = 0, l = 0, k = 0, g = 0, v = 0, d = 0, P = 0, m = 0, C = 0, Q = 0, D = 0, y = 0, I = 0, E = 0, z = 0, Z = 0, G = 0, N = 0, W = 0, M = 0;
						S = r = S - 16 | 0, u(+e), t = 0 | o(1), o(0);
						e: if ((t &= 2147483647) >>> 0 <= 1072243195) {
							if (f = 1, t >>> 0 < 1044816030) break e;
							f = bA(e, 0);
						} else if (f = e - e, !(t >>> 0 >= 2146435072)) {
							S = d = S - 48 | 0, u(+e), t = 0 | o(1), A = 0 | o(0), m = t;
							r: {
								A: {
									i: {
										if ((n = 2147483647 & t) >>> 0 <= 1074752122) {
											if (598523 == (1048575 & t)) break i;
											if (n >>> 0 <= 1073928572) {
												if ((0 | m) > 0 | (0 | m) >= 0) {
													f = (e += -1.5707963267341256) + -6077100506506192e-26, h[r >> 3] = f, h[r + 8 >> 3] = e - f - 6077100506506192e-26, i = 1;
													break r;
												}
												f = (e += 1.5707963267341256) + 6077100506506192e-26, h[r >> 3] = f, h[r + 8 >> 3] = e - f + 6077100506506192e-26, i = -1;
												break r;
											}
											if ((0 | m) > 0 | (0 | m) >= 0) {
												f = (e += -3.1415926534682512) + -12154201013012384e-26, h[r >> 3] = f, h[r + 8 >> 3] = e - f - 12154201013012384e-26, i = 2;
												break r;
											}
											f = (e += 3.1415926534682512) + 12154201013012384e-26, h[r >> 3] = f, h[r + 8 >> 3] = e - f + 12154201013012384e-26, i = -2;
											break r;
										}
										if (n >>> 0 <= 1075594811) {
											if (n >>> 0 <= 1075183036) {
												if (1074977148 == (0 | n)) break i;
												if ((0 | m) > 0 | (0 | m) >= 0) {
													f = (e += -4.712388980202377) + -18231301519518578e-26, h[r >> 3] = f, h[r + 8 >> 3] = e - f - 18231301519518578e-26, i = 3;
													break r;
												}
												f = (e += 4.712388980202377) + 18231301519518578e-26, h[r >> 3] = f, h[r + 8 >> 3] = e - f + 18231301519518578e-26, i = -3;
												break r;
											}
											if (1075388923 == (0 | n)) break i;
											if ((0 | m) > 0 | (0 | m) >= 0) {
												f = (e += -6.2831853069365025) + -2430840202602477e-25, h[r >> 3] = f, h[r + 8 >> 3] = e - f - 2430840202602477e-25, i = 4;
												break r;
											}
											f = (e += 6.2831853069365025) + 2430840202602477e-25, h[r >> 3] = f, h[r + 8 >> 3] = e - f + 2430840202602477e-25, i = -4;
											break r;
										}
										if (n >>> 0 > 1094263290) break A;
									}
									t = (E = (f = e + -1.5707963267341256 * (k = .6366197723675814 * e + 6755399441055744 - 6755399441055744)) - (v = 6077100506506192e-26 * k)) < -.7853981633974483, i = p(k) < 2147483648 ? ~~k : -2147483648, t ? (i = i - 1 | 0, v = 6077100506506192e-26 * (k += -1), f = e + -1.5707963267341256 * k) : E > .7853981633974483 && (i = i + 1 | 0, v = 6077100506506192e-26 * (k += 1), f = e + -1.5707963267341256 * k), e = f - v, h[r >> 3] = e, u(+e), t = 0 | o(1), o(0), ((A = n >>> 20 | 0) - (t >>> 20 & 2047) | 0) < 17 || (v = f, e = (f -= e = 6077100506303966e-26 * k) - (v = 20222662487959506e-37 * k - (v - f - e)), h[r >> 3] = e, u(+e), t = 0 | o(1), o(0), (A - (t >>> 20 & 2047) | 0) < 50 || (v = f, e = (f -= e = 20222662487111665e-37 * k) - (v = 84784276603689e-45 * k - (v - f - e)), h[r >> 3] = e)), h[r + 8 >> 3] = f - e - v;
									break r;
								}
								if (n >>> 0 >= 2146435072) e -= e, h[r >> 3] = e, h[r + 8 >> 3] = e;
								else {
									for (s(0, 0 | A), s(1, 1048575 & m | 1096810496), e = +c(), t = 1; A = (d + 16 | 0) + (i << 3) | 0, f = +(0 | (i = p(e) < 2147483648 ? ~~e : -2147483648)), h[A >> 3] = f, e = 16777216 * (e - f), i = 1, A = t, t = 0, A;);
									for (h[d + 32 >> 3] = e, i = 2; i = (A = i) - 1 | 0, 0 == h[(d + 16 | 0) + (A << 3) >> 3];);
									if (z = d + 16 | 0, S = a = S - 560 | 0, n = w(I = (0 | (n = ((i = (n >>> 20 | 0) - 1046 | 0) - 3 | 0) / 24 | 0)) > 0 ? n : 0, -24) + i | 0, ((C = b[13921]) + (l = (D = A + 1 | 0) - 1 | 0) | 0) >= 0) for (i = C + D | 0, A = I - l | 0; h[(a + 320 | 0) + (t << 3) >> 3] = (0 | A) < 0 ? 0 : +b[55696 + (A << 2) >> 2], A = A + 1 | 0, (0 | i) != (0 | (t = t + 1 | 0)););
									for (Q = n - 24 | 0, i = 0, t = (0 | C) > 0 ? C : 0, P = (0 | D) <= 0;;) {
										if (P) e = 0;
										else for (g = i + l | 0, A = 0, e = 0; e = h[(A << 3) + z >> 3] * h[(a + 320 | 0) + (g - A << 3) >> 3] + e, (0 | D) != (0 | (A = A + 1 | 0)););
										if (h[(i << 3) + a >> 3] = e, A = (0 | i) == (0 | t), i = i + 1 | 0, A) break;
									}
									W = 47 - n | 0, Z = 48 - n | 0, G = (0 | n) < 25, M = n - 25 | 0, i = C;
									A: {
										for (;;) {
											if (e = h[(i << 3) + a >> 3], A = 0, t = i, !(g = (0 | i) <= 0)) for (; P = (a + 480 | 0) + (A << 2) | 0, l = p(f = 5.960464477539063e-8 * e) < 2147483648 ? ~~f : -2147483648, l = p(e = -16777216 * (f = +(0 | l)) + e) < 2147483648 ? ~~e : -2147483648, b[P >> 2] = l, e = h[((t = t - 1 | 0) << 3) + a >> 3] + f, (0 | (A = A + 1 | 0)) != (0 | i););
											e = tA(e, Q), e += -8 * B(.125 * e), e -= +(0 | (P = p(e) < 2147483648 ? ~~e : -2147483648));
											i: {
												t: {
													f: {
														if (G) {
															if (Q) break f;
															l = b[476 + ((i << 2) + a | 0) >> 2] >> 23;
														} else y = A = (i << 2) + a | 0, A = (l = b[A + 476 >> 2]) - ((t = l >> Z) << Z) | 0, b[y + 476 >> 2] = A, P = t + P | 0, l = A >> W;
														if ((0 | l) <= 0) break i;
														break t;
													}
													if (l = 2, !(e >= .5)) {
														l = 0;
														break i;
													}
												}
												if (A = 0, t = 0, !g) for (; N = b[(y = (a + 480 | 0) + (A << 2) | 0) >> 2], g = 16777215, t || (g = 16777216, N) ? (b[y >> 2] = g - N, t = 1) : t = 0, (0 | (A = A + 1 | 0)) != (0 | i););
												t: if (!G) {
													A = 8388607;
													f: switch (0 | M) {
														case 1:
															A = 4194303;
															break;
														case 0: break f;
														default: break t;
													}
													b[476 + (g = (i << 2) + a | 0) >> 2] = b[g + 476 >> 2] & A;
												}
												P = P + 1 | 0, 2 == (0 | l) && (e = 1 - e, l = 2, t && (e -= tA(1, Q)));
											}
											if (0 != e) break;
											if (A = 1, g = 0, t = i, !((0 | i) <= (0 | C))) {
												for (; g = b[(a + 480 | 0) + ((t = t - 1 | 0) << 2) >> 2] | g, (0 | t) > (0 | C););
												if (g) {
													for (n = Q; n = n - 24 | 0, !b[(a + 480 | 0) + ((i = i - 1 | 0) << 2) >> 2];);
													break A;
												}
											}
											for (; t = A, A = A + 1 | 0, !b[(a + 480 | 0) + (C - t << 2) >> 2];);
											for (t = i + t | 0;;) {
												if (l = i + D | 0, i = i + 1 | 0, h[(a + 320 | 0) + (l << 3) >> 3] = b[55696 + (I + i << 2) >> 2], A = 0, e = 0, (0 | D) > 0) for (; e = h[(A << 3) + z >> 3] * h[(a + 320 | 0) + (l - A << 3) >> 3] + e, (0 | D) != (0 | (A = A + 1 | 0)););
												if (h[(i << 3) + a >> 3] = e, !((0 | i) < (0 | t))) break;
											}
											i = t;
										}
										(e = tA(e, 24 - n | 0)) >= 16777216 ? (Q = (a + 480 | 0) + (i << 2) | 0, A = p(f = 5.960464477539063e-8 * e) < 2147483648 ? ~~f : -2147483648, t = p(e = -16777216 * +(0 | A) + e) < 2147483648 ? ~~e : -2147483648, b[Q >> 2] = t, i = i + 1 | 0) : (A = p(e) < 2147483648 ? ~~e : -2147483648, n = Q), b[(a + 480 | 0) + (i << 2) >> 2] = A;
									}
									if (e = tA(1, n), (0 | i) >= 0) {
										for (t = i; h[((A = t) << 3) + a >> 3] = e * +b[(a + 480 | 0) + (A << 2) >> 2], t = A - 1 | 0, e *= 5.960464477539063e-8, A;);
										for (t = i;;) {
											if (e = 0, A = 0, (0 | (Q = (0 | (n = i - t | 0)) > (0 | C) ? C : n)) >= 0) for (; e = h[58464 + (A << 3) >> 3] * h[(A + t << 3) + a >> 3] + e, D = (0 | A) != (0 | Q), A = A + 1 | 0, D;);
											if (h[(a + 160 | 0) + (n << 3) >> 3] = e, A = (0 | t) > 0, t = t - 1 | 0, !A) break;
										}
									}
									if (e = 0, (0 | i) >= 0) for (t = i; t = (A = t) - 1 | 0, e += h[(a + 160 | 0) + (A << 3) >> 3], A;);
									if (h[d >> 3] = l ? -e : e, e = h[a + 160 >> 3] - e, A = 1, (0 | i) > 0) for (; e += h[(a + 160 | 0) + (A << 3) >> 3], t = (0 | A) != (0 | i), A = A + 1 | 0, t;);
									h[d + 8 >> 3] = l ? -e : e, S = a + 560 | 0, i = 7 & P, e = h[d >> 3], (0 | m) < 0 ? (h[r >> 3] = -e, h[r + 8 >> 3] = -h[d + 8 >> 3], i = 0 - i | 0) : (h[r >> 3] = e, h[r + 8 >> 3] = h[d + 8 >> 3]);
								}
							}
							switch (S = d + 48 | 0, 3 & i) {
								case 0:
									f = bA(h[r >> 3], h[r + 8 >> 3]);
									break e;
								case 1:
									f = -hA(h[r >> 3], h[r + 8 >> 3]);
									break e;
								case 2:
									f = -bA(h[r >> 3], h[r + 8 >> 3]);
									break e;
							}
							f = hA(h[r >> 3], h[r + 8 >> 3]);
						}
						return S = r + 16 | 0, f;
					}
					function ce(e, r, A, i, t, f, n, o, s, c, u, v, d, h, P, p, m, B, C) {
						var Q, D, y, I = 0, E = 0, z = 0, Z = 0, G = 0, N = 0, W = 0, M = 0, T = 0, F = 0, H = 0, L = 0, j = 0, R = 0, V = 0, X = 0, x = 0, Y = 0, O = 0, U = 0, J = 0, K = 0, q = 0;
						if (y = I = S, T = (s = (0 | s) > 0 ? s : 0) - (D = (s >>> 0 > 7) << 3) | 0, F = b[e + 8 >> 2], 2 == (0 | h) && ((0 | T) < (0 | (N = k[34016 + (A - r | 0) | 0])) ? N = 0 : T = (s = T - N | 0) - (H = ((0 | s) > 7) << 3) | 0), S = I = R = I - (s = 15 + (F << 2) & -16) | 0, S = I = V = I - s | 0, S = I = L = I - s | 0, Q = h << 3, S = j = I - s | 0, !(X = (0 | r) >= (0 | A))) for (E = P + 3 | 0, W = w((f - P | 0) - 5 | 0, h), G = b[e + 32 >> 2], f = g[G + (r << 1) >> 1], s = r; Z = s << 2, z = a[G + ((I = s + 1 | 0) << 1) >> 1], M = w(f = z - (f << 16 >> 16) | 0, 3) << P << 3 >> 4, b[Z + L >> 2] = (0 | M) < (0 | Q) ? Q : M, b[Z + j >> 2] = (w(f, w(W, (-1 ^ s) + A | 0)) << E >> 6) - (f << P == 1 ? Q : 0), f = z, s = I, (0 | I) != (0 | A););
						W = (x = b[e + 48 >> 2]) - 1 | 0, Z = 1;
						e: {
							for (;;) {
								if (M = Z + W >> 1, !X) {
									for (U = w(M, F), Y = b[e + 32 >> 2], E = g[Y + (A << 1) >> 1], O = b[e + 52 >> 2], z = 0, I = 0, s = A; G = a[Y + ((s = s - 1 | 0) << 1) >> 1], f = (E = w(w((E << 16 >> 16) - G | 0, h), k[O + (s + U | 0) | 0]) << P) >> 2, (0 | E) >= 4 && (f = (0 | (f = f + b[j + (s << 2) >> 2] | 0)) > 0 ? f : 0), !I & (0 | (f = b[(E = s << 2) + i >> 2] + f | 0)) < b[E + L >> 2] ? (E = (0 | f) >= (0 | Q) ? Q : 0, I = 0) : (E = (0 | f) < (0 | (I = b[t + E >> 2])) ? f : I, I = 1), z = E + z | 0, E = G, (0 | r) < (0 | s););
									if ((0 | (Z = (f = (0 | z) > (0 | T)) ? Z : M + 1 | 0)) <= (0 | (W = f ? M - 1 | 0 : W))) continue;
									if (W = r, X) break e;
									for (U = w(Z, F), Y = w(F, Z - 1 | 0), O = b[e + 32 >> 2], E = g[O + (r << 1) >> 1], G = b[e + 52 >> 2], s = r; z = a[O + ((f = s + 1 | 0) << 1) >> 1], I = w(z - (E << 16 >> 16) | 0, h), M = w(I, k[G + (s + Y | 0) | 0]) << P, E = (0 | Z) >= (0 | x) ? b[(s << 2) + t >> 2] : w(I, k[G + (s + U | 0) | 0]) << P >> 2, I = M >> 2, (0 | M) >= 4 && (I = (0 | (I = b[j + (s << 2) >> 2] + I | 0)) > 0 ? I : 0), (0 | E) > 0 && (E = (0 | (E = b[j + (s << 2) >> 2] + E | 0)) > 0 ? E : 0), F = I, M = b[(I = s << 2) + i >> 2], F = F + ((0 | Z) > 1 ? M : 0) | 0, b[I + R >> 2] = F, J = I + V | 0, I = M + (E - F | 0) | 0, b[J >> 2] = (0 | I) > 0 ? I : 0, W = (0 | M) > 0 ? s : W, E = z, s = f, (0 | f) != (0 | A););
									break e;
								}
								if (!((0 | (Z = (f = (0 | T) < 0) ? Z : M + 1 | 0)) <= (0 | (W = f ? M - 1 | 0 : W)))) break;
							}
							W = r;
						}
						for (F = (0 | h) > 1, E = 64, i = 0, Z = 0;;) {
							if (G = i + E >> 1, f = A, z = 0, I = 0, X) {
								if (s = 0, i = (f = (0 | T) < 0) ? i : G, E = f ? G : E, 6 != (0 | (Z = Z + 1 | 0))) continue;
							} else {
								for (; !I & (0 | (s = (w(G, b[(M = (f = f - 1 | 0) << 2) + V >> 2]) >> 6) + b[M + R >> 2] | 0)) < b[M + L >> 2] ? (s = (0 | s) >= (0 | Q) ? Q : 0, I = 0) : (s = (0 | s) < (0 | (I = b[t + M >> 2])) ? s : I, I = 1), z = s + z | 0, (0 | r) < (0 | f););
								if (i = (f = (0 | z) > (0 | T)) ? i : G, E = f ? G : E, 6 != (0 | (Z = Z + 1 | 0))) continue;
								for (s = 0, f = A, I = 0; G = u + (z = (f = f - 1 | 0) << 2) | 0, z = (0 | (E = 1 & (I = (0 | (E = b[z + R >> 2] + (w(b[z + V >> 2], i) >> 6) | 0)) >= b[z + L >> 2] | I) ? E : (0 | E) >= (0 | Q) ? Q : 0)) < (0 | (z = b[t + z >> 2])) ? E : z, b[G >> 2] = z, s = s + z | 0, (0 | r) < (0 | f););
							}
							break;
						}
						e: {
							if ((0 | W) >= (0 | (I = A - 1 | 0))) i = A, f = N;
							else for (M = r + 2 | 0, G = Q + 8 | 0, z = A;;) {
								if (i = I, Z = b[(I = (j = I << 2) + u | 0) >> 2], f = b[e + 32 >> 2], V = (E = a[f + (z << 1) >> 1]) - (R = a[f + (i << 1) >> 1]) | 0, X = T - s | 0, f = (((f = a[f + (r << 1) >> 1]) + X | 0) - R | 0) + w(x = (X >>> 0) / (E - f >>> 0) | 0, f - E | 0) | 0, (0 | (E = (Z + w(V, x) | 0) + ((0 | f) > 0 ? f : 0) | 0)) >= (0 | ((0 | (f = b[L + j >> 2])) > (0 | G) ? f : G))) {
									r: {
										if (m) {
											if (!(w(V, (0 | z) > 17 ? (0 | B) < (0 | z) ? 9 : 7 : 0) << P << 3 >> 4 < (0 | E) & (0 | i) <= (0 | C) | (0 | z) <= (0 | M))) {
												hr(p, 0, 1);
												break r;
											}
											hr(p, 1, 1);
										} else if (!xr(p, 1)) break r;
										i = z, f = N;
										break e;
									}
									E = E - 8 | 0, Z = b[I >> 2], s = s + 8 | 0;
								}
								if (f = N ? k[34016 + (i - r | 0) | 0] : 0, z = I, I = (0 | E) >= (0 | Q) ? Q : 0, b[z >> 2] = I, s = (I + (s - (Z + N | 0) | 0) | 0) + f | 0, N = f, !((0 | W) < (0 | (I = (z = i) - 1 | 0)))) break;
							}
							T = T + D | 0;
						}
						e: {
							r: {
								A: {
									if (B = (0 | r) < (0 | i)) {
										i: {
											t: {
												f: {
													n: {
														if ((0 | f) > 0) {
															if (!m) break n;
															f = (0 | i) > (0 | (f = b[n >> 2])) ? f : i, b[n >> 2] = f, Hr(p, f - r | 0, 1 + (i - r | 0) | 0), f = b[n >> 2];
														} else b[n >> 2] = 0, f = 0;
														if (f = (C = (0 | f) > (0 | r)) ? 0 : H, !H | !C) break t;
														if (!m) break f;
														hr(p, b[o >> 2], 1);
														break i;
													}
													if (f = Ve(p, 1 + (i - r | 0) | 0) + r | 0, b[n >> 2] = f, f = (m = (0 | r) < (0 | f)) ? 0 : H, !H | !m) break t;
												}
												K = o, q = xr(p, 1), b[K >> 2] = q;
												break i;
											}
											b[o >> 2] = 0;
										}
										if (p = b[e + 32 >> 2], C = (I = a[p + (r << 1) >> 1]) - (m = a[p + (i << 1) >> 1]) | 0, m = ((z = (T - s | 0) + f | 0) >>> 0) / (m - I >>> 0) | 0, f = I, 1 & (N = i - (s = r) | 0) && (E = f = (r << 2) + u | 0, W = b[f >> 2], f = a[p + ((s = r + 1 | 0) << 1) >> 1], b[E >> 2] = W + w(m, f - I | 0)), W = (-1 ^ r) + i | 0) for (; G = E = (s << 2) + u | 0, L = b[E >> 2], H = a[p + ((E = s + 1 | 0) << 1) >> 1], b[G >> 2] = L + w(m, H - (f << 16 >> 16) | 0), E = f = (E << 2) + u | 0, G = b[f >> 2], f = a[p + ((s = s + 2 | 0) << 1) >> 1], b[E >> 2] = G + w(m, f - H | 0), (0 | i) != (0 | s););
										if (E = z + w(m, C) | 0, 1 & N ? (C = f = (r << 2) + u | 0, z = b[f >> 2], m = (0 | (m = (f = a[p + ((s = r + 1 | 0) << 1) >> 1]) - I | 0)) > (0 | E) ? E : m, b[C >> 2] = z + m, E = E - m | 0) : (f = I, s = r), W) for (; z = m = (s << 2) + u | 0, N = b[m >> 2], f = (0 | (f = (C = a[p + ((m = s + 1 | 0) << 1) >> 1]) - (f << 16 >> 16) | 0)) > (0 | E) ? E : f, b[z >> 2] = N + f, z = m = (m << 2) + u | 0, N = b[m >> 2], C = (0 | (m = E - f | 0)) < (0 | (C = (f = a[p + ((s = s + 2 | 0) << 1) >> 1]) - C | 0)) ? m : C, b[z >> 2] = N + C, E = m - C | 0, (0 | i) != (0 | s););
										W = P << 3, Z = B ? i : r, H = (0 | h) > 1 ? 4 : 3, z = 0;
										i: {
											for (;;) {
												if ((0 | r) == (0 | Z)) break i;
												if ((0 | (f = b[(B = (m = r << 2) + u | 0) >> 2])) < 0) break A;
												if (C = f + z | 0, (0 | (I = (s = a[p + ((f = r + 1 | 0) << 1) >> 1]) - (I << 16 >> 16) << P)) >= 2 ? (N = (0 | C) < (0 | (E = b[t + m >> 2])) ? C : E, b[B >> 2] = N, G = w(h, I), L = (0 | (T = C - E | 0)) > 0, C = 0, 2 == (0 | h) && (C = 0, 2 != (0 | I) && (C = 0, b[o >> 2] || (C = b[n >> 2] > (0 | r)))), E = (C = C + G | 0) << 3, (0 | (G = N + (r = (G = w(C, -21) + (2 == (0 | I) ? E >> 2 : 0) | 0) + ((I = w(C, W + a[b[e + 56 >> 2] + (r << 1) >> 1] | 0)) >> 1) | 0) | 0)) < C << 4 ? r = (I >> 2) + r | 0 : (0 | G) >= (0 | w(C, 24)) || (r = (I >> 3) + r | 0), C = (((0 | (N = (N + (C << 2) | 0) + r | 0)) > 0 ? N : 0) >>> 0) / (C >>> 0) >>> 3 | 0, b[(I = v + m | 0) >> 2] = C, N = b[B >> 2], C = (0 | (C = (0 | w(h, C)) > N >> 3 ? N >> F >> 3 : C)) >= 8 ? 8 : C, b[I >> 2] = C, b[d + m >> 2] = (b[B >> 2] + r | 0) <= (0 | w(C, E)), b[B >> 2] = b[B >> 2] - w(b[I >> 2], Q), r = L ? T : 0) : (b[B >> 2] = (0 | C) < (0 | Q) ? C : Q, b[v + m >> 2] = 0, b[d + m >> 2] = 1, r = (0 | (r = C - Q | 0)) > 0 ? r : 0), r ? (C = (0 | (C = r >>> H | 0)) < (0 | (N = 8 - (E = b[(I = v + m | 0) >> 2]) | 0)) ? C : N, b[I >> 2] = C + E, C = w(C, Q), b[d + m >> 2] = (0 | C) >= (r - z | 0), z = r - C | 0) : z = 0, b[B >> 2] < 0) break r;
												if (I = s, r = f, !(b[v + m >> 2] >= 0)) break;
											}
											Cr(10491, 3742, 516), l();
										}
										if (b[c >> 2] = z, (0 | A) > (0 | Z)) for (;;) {
											if (t = (e = Z << 2) + v | 0, f = b[(r = e + u | 0) >> 2] >> F >> 3, b[t >> 2] = f, b[r >> 2] != (0 | w(f, Q))) break e;
											if (b[r >> 2] = 0, b[e + d >> 2] = b[t >> 2] <= 0, (0 | (Z = Z + 1 | 0)) == (0 | A)) break;
										}
										return S = y, i;
									}
									Cr(1490, 3742, 393), l();
								}
								Cr(10523, 3742, 444), l();
							}
							Cr(10523, 3742, 515), l();
						}
						Cr(4470, 3742, 526), l();
					}
					function ue(e, r, A, i, t) {
						var f, a = 0, o = 0, s = 0, c = 0, u = 0, g = 0, v = 0, d = 0, h = 0, P = 0, p = 0, m = 0, B = 0, C = 0, Q = 0, D = 0, y = 0, I = 0, E = 0, z = 0, Z = 0, G = 0, N = 0, W = 0, M = 0, T = 0, F = 0, H = 0, L = 0;
						f = a = S;
						e: {
							r: {
								A: {
									if ((0 | (g = -16 & t)) < (0 | t)) {
										if (120 != (0 | t)) break A;
										n[i + 120 | 0] = 0, n[i + 121 | 0] = 0, n[i + 122 | 0] = 0, n[i + 123 | 0] = 0, n[i + 124 | 0] = 0, n[i + 125 | 0] = 0, n[i + 126 | 0] = 0, n[i + 127 | 0] = 0, g = 128, n[i + 128 | 0] = 0, n[i + 129 | 0] = 0, n[i + 130 | 0] = 0, n[i + 131 | 0] = 0, n[i + 132 | 0] = 0, n[i + 133 | 0] = 0, n[i + 134 | 0] = 0, n[i + 135 | 0] = 0, S = u = Q = a - 512 | 0, B = 8;
										break r;
									}
									if (B = t >> 4, S = u = Q = a - (g << 2) | 0, (0 | t) > 15) break r;
									S = s = C = u - (a = 15 + (B << 2) & -16) | 0, S = D = s - a | 0;
									break e;
								}
								Cr(9621, 3457, 89), l();
							}
							for (; a = (s = n[i + o | 0]) >> 31, b[(o << 2) + Q >> 2] = (a ^ s) - a, a = (c = n[(s = 1 | o) + i | 0]) >> 31, b[(s << 2) + Q >> 2] = (a ^ c) - a, a = (c = n[(s = 2 | o) + i | 0]) >> 31, b[(s << 2) + Q >> 2] = (a ^ c) - a, a = (c = n[(s = 3 | o) + i | 0]) >> 31, b[(s << 2) + Q >> 2] = (a ^ c) - a, (0 | g) > (0 | (o = o + 4 | 0)););
							for (S = s = C = u - (a = 15 + (B << 2) & -16) | 0, S = D = s - a | 0, F = k[17234], W = k[17233], m = k[17232], P = k[17231], g = 0, s = 0, u = 0, o = Q;;) {
								for (b[(M = (a = N << 2) + D | 0) >> 2] = 0, H = a + C | 0, y = b[o + 4 >> 2], I = b[o >> 2], E = 0;;) {
									G = 1;
									r: {
										A: {
											if ((0 | P) < (0 | (a = y + I | 0))) a = g, c = s, s = u;
											else if ((0 | P) < (0 | (c = b[o + 12 >> 2] + b[o + 8 >> 2] | 0))) c = s, s = u;
											else if ((0 | P) < (0 | (s = b[o + 20 >> 2] + b[o + 16 >> 2] | 0))) s = u;
											else if ((0 | P) >= (0 | (v = b[o + 28 >> 2] + b[o + 24 >> 2] | 0))) break A;
											v = d, p = 1;
											break r;
										}
										(0 | (u = b[o + 36 >> 2] + b[o + 32 >> 2] | 0)) > (0 | P) ? p = 1 : (0 | (g = b[o + 44 >> 2] + b[o + 40 >> 2] | 0)) > (0 | P) ? (h = u, p = 1) : (0 | (d = b[o + 52 >> 2] + b[o + 48 >> 2] | 0)) > (0 | P) ? (h = u, z = g, p = 1) : (T = (p = (0 | (h = b[o + 60 >> 2] + b[o + 56 >> 2] | 0)) > (0 | P)) ? T : h, h = u, z = g, Z = d);
									}
									r: {
										A: {
											if ((0 | m) < (0 | (g = a + c | 0))) g = a, a = c;
											else if ((0 | m) < (0 | (a = s + v | 0))) a = c;
											else if ((0 | m) >= (0 | (u = h + z | 0))) break A;
											u = s;
											break r;
										}
										v = (G = (0 | (s = Z + T | 0)) > (0 | m)) ? v : s;
									}
									if (d = v, L = a, s = (c = (0 | (s = v + u | 0)) > (0 | W)) ? a : s, (0 | (v = (s = (a = (0 | (v = a + g | 0)) > (0 | W)) ? L : s) + (g = a ? g : v) | 0)) <= (0 | F) && (b[H >> 2] = v, (p + G | 0) == (0 - (a | c) | 0))) break;
									E = E + 1 | 0, b[M >> 2] = E, y >>= 1, b[o + 4 >> 2] = y, I >>= 1, b[o >> 2] = I, b[o + 8 >> 2] = b[o + 8 >> 2] >> 1, b[o + 12 >> 2] = b[o + 12 >> 2] >> 1, b[o + 16 >> 2] = b[o + 16 >> 2] >> 1, b[o + 20 >> 2] = b[o + 20 >> 2] >> 1, b[o + 24 >> 2] = b[o + 24 >> 2] >> 1, b[o + 28 >> 2] = b[o + 28 >> 2] >> 1, b[o + 32 >> 2] = b[o + 32 >> 2] >> 1, b[o + 36 >> 2] = b[o + 36 >> 2] >> 1, b[o + 40 >> 2] = b[o + 40 >> 2] >> 1, b[o + 44 >> 2] = b[o + 44 >> 2] >> 1, b[o + 48 >> 2] = b[o + 48 >> 2] >> 1, b[o + 52 >> 2] = b[o + 52 >> 2] >> 1, b[o + 56 >> 2] = b[o + 56 >> 2] >> 1, b[o + 60 >> 2] = b[o + 60 >> 2] >> 1;
								}
								if (o = o - -64 | 0, E = 1, (0 | (N = N + 1 | 0)) == (0 | B)) break;
							}
						}
						for (z = -2 & B, Z = 1 & B, s = 2147483647, p = w(P = r >> 1, 9) + 17648 | 0, v = 0, g = 0;;) {
							if (a = k[v + p | 0], E) {
								if (u = 17 + (d = w(v, 18) + 17440 | 0) | 0, o = 0, c = 0, 1 != (0 | B)) for (; h = a, a = b[(a = o << 2) + D >> 2] <= 0 ? d + b[a + C >> 2] | 0 : u, h = h + k[0 | a] | 0, a = u, b[(m = (1 | o) << 2) + D >> 2] <= 0 && (a = d + b[m + C >> 2] | 0), o = o + 2 | 0, a = h + k[0 | a] | 0, (0 | z) != (0 | (c = c + 2 | 0)););
								Z && (b[(c = o << 2) + D >> 2] <= 0 && (u = d + b[c + C >> 2] | 0), a = k[0 | u] + a | 0);
							}
							if (g = (c = (0 | a) < (0 | s)) ? v : g, s = c ? a : s, 9 == (0 | (v = v + 1 | 0))) break;
						}
						if (cr(e, g, w(P, 9) + 17616 | 0, 8), E) {
							for (a = w(g, 18) + 17248 | 0, c = 0;;) {
								if (g = a, (s = b[(u = c << 2) + D >> 2]) && (cr(e, 17, a, 8), g = 17410, !((0 | s) < 2))) for (s = s - 2 | 0, o = 0; cr(e, 17, 17410, 8), h = (0 | o) != (0 | s), o = o + 1 | 0, h;);
								if (cr(e, b[u + C >> 2], g, 8), (0 | B) == (0 | (c = c + 1 | 0))) break;
							}
							if (E) {
								for (o = 0; b[(o << 2) + C >> 2] > 0 && ((0 | (G = (p = (Z = (z = b[60 + (a = (o << 6) + Q | 0) >> 2] + b[a + 56 >> 2] | 0) + (s = b[a + 52 >> 2] + b[a + 48 >> 2] | 0) | 0) + (u = (P = b[a + 44 >> 2] + b[a + 40 >> 2] | 0) + (c = b[a + 36 >> 2] + b[a + 32 >> 2] | 0) | 0) | 0) + (d = (y = (m = b[a + 28 >> 2] + b[a + 24 >> 2] | 0) + (g = b[a + 20 >> 2] + b[a + 16 >> 2] | 0) | 0) + (v = (I = b[a + 12 >> 2] + b[a + 8 >> 2] | 0) + (h = b[a + 4 >> 2] + b[a >> 2] | 0) | 0) | 0) | 0)) > 0 && cr(e, d, k[G + 18320 | 0] + 18160 | 0, 8), (0 | d) > 0 && cr(e, v, k[d + 18320 | 0] + 18e3 | 0, 8), (0 | v) > 0 && cr(e, h, k[v + 18320 | 0] + 17840 | 0, 8), (0 | h) > 0 && cr(e, b[a >> 2], k[h + 18320 | 0] + 17680 | 0, 8), (0 | I) > 0 && cr(e, b[a + 8 >> 2], k[I + 18320 | 0] + 17680 | 0, 8), (0 | y) > 0 && cr(e, g, k[y + 18320 | 0] + 17840 | 0, 8), (0 | g) > 0 && cr(e, b[a + 16 >> 2], k[g + 18320 | 0] + 17680 | 0, 8), (0 | m) > 0 && cr(e, b[a + 24 >> 2], k[m + 18320 | 0] + 17680 | 0, 8), (0 | p) > 0 && cr(e, u, k[p + 18320 | 0] + 18e3 | 0, 8), (0 | u) > 0 && cr(e, c, k[u + 18320 | 0] + 17840 | 0, 8), (0 | c) > 0 && cr(e, b[a + 32 >> 2], k[c + 18320 | 0] + 17680 | 0, 8), (0 | P) > 0 && cr(e, b[a + 40 >> 2], k[P + 18320 | 0] + 17680 | 0, 8), (0 | Z) > 0 && cr(e, s, k[Z + 18320 | 0] + 17840 | 0, 8), (0 | s) > 0 && cr(e, b[a + 48 >> 2], k[s + 18320 | 0] + 17680 | 0, 8), (0 | z) > 0 && cr(e, b[a + 56 >> 2], k[z + 18320 | 0] + 17680 | 0, 8)), (0 | B) != (0 | (o = o + 1 | 0)););
								if (E) for (d = 0;;) {
									if ((0 | (a = b[(d << 2) + D >> 2])) > 0) for (g = (d << 4) + i | 0, c = 0;;) {
										if (u = ((s = (u = k[c + g | 0]) << 24 >> 24 >> 7) ^ u) - s << 24 >> 24, 1 != (0 | (o = a))) for (; cr(e, u >>> (s = o - 1 | 0) & 1, 16432, 8), h = (0 | o) > 2, o = s, h;);
										if (cr(e, 1 & u, 16432, 8), 16 == (0 | (c = c + 1 | 0))) break;
									}
									if ((0 | B) == (0 | (d = d + 1 | 0))) break;
								}
							}
						}
						if (a = 0, S = s = S - 16 | 0, n[s + 15 | 0] = 0, (0 | t) >= 8) for (A = w((A << 16) + (r << 17) >> 16, 7) + 18352 | 0, t = t + 8 >>> 4 | 0;;) {
							if ((0 | (r = b[(a << 2) + C >> 2])) > 0) for (r &= 31, n[s + 14 | 0] = k[A + (r >>> 0 >= 6 ? 6 : r) | 0], r = 0; (c = n[r + i | 0]) && cr(e, (0 | c) >= 0, s + 14 | 0, 8), 16 != (0 | (r = r + 1 | 0)););
							if (i = i + 16 | 0, (0 | t) == (0 | (a = a + 1 | 0))) break;
						}
						S = s + 16 | 0, S = f;
					}
					function le(e, r, A, i) {
						var t, f, n, o, s, c = 0, u = 0, k = 0, g = 0, v = 0, d = 0, h = 0, P = 0, p = 0, m = 0, B = 0, C = 0, Q = 0;
						for (s = h = S, c = b[e + 268 >> 2], v = b[e + 276 >> 2], S = h = h - (15 + (c + v << 2) & -16) | 0, t = Ke(h, n = e + 24 | 0, v << 2), o = (h = b[e + 296 >> 2]) + 4 | 0, f = b[e + 272 >> 2], k = h;;) {
							sA(e, (v << 2) + t | 0, A, k, m = (0 | i) < (0 | c) ? i : c), B = m << 16;
							e: {
								r: {
									A: {
										i: {
											t: switch ((C = b[e + 276 >> 2]) - 18 | 0) {
												case 18: break r;
												case 6: break i;
												case 0: break t;
												default: break A;
											}
											if ((0 | B) <= 0) break e;
											for (Q = (g = b[e + 280 >> 2]) << 16 >> 16, k = 0; P = w(65535 & k, Q) >> 16, c = w(P, 18) + o | 0, d = a[c >> 1], u = b[(v = (k >> 16 << 2) + t | 0) >> 2], p = (w(d, 65535 & u) >> 16) + w(d, u >> 16) | 0, d = a[c + 2 >> 1], u = b[v + 4 >> 2], p = (p + w(d, u >> 16) | 0) + (w(d, 65535 & u) >> 16) | 0, d = a[c + 4 >> 1], u = b[v + 8 >> 2], p = (p + w(d, u >> 16) | 0) + (w(d, 65535 & u) >> 16) | 0, d = a[c + 6 >> 1], u = b[v + 12 >> 2], p = (p + w(d, u >> 16) | 0) + (w(d, 65535 & u) >> 16) | 0, d = a[c + 8 >> 1], u = b[v + 16 >> 2], p = (p + w(d, u >> 16) | 0) + (w(d, 65535 & u) >> 16) | 0, d = a[c + 10 >> 1], u = b[v + 20 >> 2], p = (p + w(d, u >> 16) | 0) + (w(d, 65535 & u) >> 16) | 0, d = a[c + 12 >> 1], u = b[v + 24 >> 2], p = (p + w(d, u >> 16) | 0) + (w(d, 65535 & u) >> 16) | 0, d = a[c + 14 >> 1], u = b[v + 28 >> 2], d = (p + w(d, u >> 16) | 0) + (w(d, 65535 & u) >> 16) | 0, c = a[c + 16 >> 1], u = b[v + 32 >> 2], d = (d + w(c, u >> 16) | 0) + (w(c, 65535 & u) >> 16) | 0, c = w(g + (-1 ^ P) | 0, 18) + o | 0, P = a[c >> 1], u = b[v + 68 >> 2], d = (d + w(P, u >> 16) | 0) + (w(P, 65535 & u) >> 16) | 0, P = a[c + 2 >> 1], u = b[v + 64 >> 2], d = (d + w(P, u >> 16) | 0) + (w(P, 65535 & u) >> 16) | 0, P = a[c + 4 >> 1], u = b[v + 60 >> 2], d = (d + w(P, u >> 16) | 0) + (w(P, 65535 & u) >> 16) | 0, P = a[c + 6 >> 1], u = b[v + 56 >> 2], d = (d + w(P, u >> 16) | 0) + (w(P, 65535 & u) >> 16) | 0, P = a[c + 8 >> 1], u = b[v + 52 >> 2], d = (d + w(P, u >> 16) | 0) + (w(P, 65535 & u) >> 16) | 0, P = a[c + 10 >> 1], u = b[v + 48 >> 2], d = (d + w(P, u >> 16) | 0) + (w(P, 65535 & u) >> 16) | 0, P = a[c + 12 >> 1], u = b[v + 44 >> 2], d = (d + w(P, u >> 16) | 0) + (w(P, 65535 & u) >> 16) | 0, P = a[c + 14 >> 1], u = b[v + 40 >> 2], c = a[c + 16 >> 1], v = b[v + 36 >> 2], c = (0 | (v = (((d + w(P, u >> 16) | 0) + (w(P, 65535 & u) >> 16) | 0) + w(c, v >> 16) | 0) + (w(c, 65535 & v) >> 16) | 0)) <= 2097119 ? (0 | (v = 1 + (v >> 5) >> 1)) <= -32768 ? -32768 : v : 32767, a[r >> 1] = c, r = r + 2 | 0, (0 | B) > (0 | (k = k + f | 0)););
											break e;
										}
										if (v = 0, (0 | B) <= 0) break e;
										for (; g = a[h + 4 >> 1], c = b[92 + (k = (v >> 16 << 2) + t | 0) >> 2] + b[k >> 2] | 0, u = (w(g, 65535 & c) >> 16) + w(g, c >> 16) | 0, g = a[h + 6 >> 1], c = b[k + 88 >> 2] + b[k + 4 >> 2] | 0, u = (u + w(g, c >> 16) | 0) + (w(g, 65535 & c) >> 16) | 0, g = a[h + 8 >> 1], c = b[k + 84 >> 2] + b[k + 8 >> 2] | 0, u = (u + w(g, c >> 16) | 0) + (w(g, 65535 & c) >> 16) | 0, g = a[h + 10 >> 1], c = b[k + 80 >> 2] + b[k + 12 >> 2] | 0, u = (u + w(g, c >> 16) | 0) + (w(g, 65535 & c) >> 16) | 0, g = a[h + 12 >> 1], c = b[k + 76 >> 2] + b[k + 16 >> 2] | 0, u = (u + w(g, c >> 16) | 0) + (w(g, 65535 & c) >> 16) | 0, g = a[h + 14 >> 1], c = b[k + 72 >> 2] + b[k + 20 >> 2] | 0, u = (u + w(g, c >> 16) | 0) + (w(g, 65535 & c) >> 16) | 0, g = a[h + 16 >> 1], c = b[k + 68 >> 2] + b[k + 24 >> 2] | 0, u = (u + w(g, c >> 16) | 0) + (w(g, 65535 & c) >> 16) | 0, g = a[h + 18 >> 1], c = b[k + 64 >> 2] + b[k + 28 >> 2] | 0, u = (u + w(g, c >> 16) | 0) + (w(g, 65535 & c) >> 16) | 0, g = a[h + 20 >> 1], c = b[k + 60 >> 2] + b[k + 32 >> 2] | 0, u = (u + w(g, c >> 16) | 0) + (w(g, 65535 & c) >> 16) | 0, g = a[h + 22 >> 1], c = b[k + 56 >> 2] + b[k + 36 >> 2] | 0, u = (u + w(g, c >> 16) | 0) + (w(g, 65535 & c) >> 16) | 0, g = a[h + 24 >> 1], c = b[k + 52 >> 2] + b[k + 40 >> 2] | 0, g = (u + w(g, c >> 16) | 0) + (w(g, 65535 & c) >> 16) | 0, c = a[h + 26 >> 1], k = b[k + 48 >> 2] + b[k + 44 >> 2] | 0, k = (0 | (k = (g + w(c, k >> 16) | 0) + (w(c, 65535 & k) >> 16) | 0)) <= 2097119 ? (0 | (k = 1 + (k >> 5) >> 1)) <= -32768 ? -32768 : k : 32767, a[r >> 1] = k, r = r + 2 | 0, (0 | B) > (0 | (v = v + f | 0)););
										break e;
									}
									Cr(11098, 3986, 139), l();
								}
								if (v = 0, !((0 | B) <= 0)) for (; g = a[h + 4 >> 1], c = b[140 + (k = (v >> 16 << 2) + t | 0) >> 2] + b[k >> 2] | 0, u = (w(g, 65535 & c) >> 16) + w(g, c >> 16) | 0, g = a[h + 6 >> 1], c = b[k + 136 >> 2] + b[k + 4 >> 2] | 0, u = (u + w(g, c >> 16) | 0) + (w(g, 65535 & c) >> 16) | 0, g = a[h + 8 >> 1], c = b[k + 132 >> 2] + b[k + 8 >> 2] | 0, u = (u + w(g, c >> 16) | 0) + (w(g, 65535 & c) >> 16) | 0, g = a[h + 10 >> 1], c = b[k + 128 >> 2] + b[k + 12 >> 2] | 0, u = (u + w(g, c >> 16) | 0) + (w(g, 65535 & c) >> 16) | 0, g = a[h + 12 >> 1], c = b[k + 124 >> 2] + b[k + 16 >> 2] | 0, u = (u + w(g, c >> 16) | 0) + (w(g, 65535 & c) >> 16) | 0, g = a[h + 14 >> 1], c = b[k + 120 >> 2] + b[k + 20 >> 2] | 0, u = (u + w(g, c >> 16) | 0) + (w(g, 65535 & c) >> 16) | 0, g = a[h + 16 >> 1], c = b[k + 116 >> 2] + b[k + 24 >> 2] | 0, u = (u + w(g, c >> 16) | 0) + (w(g, 65535 & c) >> 16) | 0, g = a[h + 18 >> 1], c = b[k + 112 >> 2] + b[k + 28 >> 2] | 0, u = (u + w(g, c >> 16) | 0) + (w(g, 65535 & c) >> 16) | 0, g = a[h + 20 >> 1], c = b[k + 108 >> 2] + b[k + 32 >> 2] | 0, u = (u + w(g, c >> 16) | 0) + (w(g, 65535 & c) >> 16) | 0, g = a[h + 22 >> 1], c = b[k + 104 >> 2] + b[k + 36 >> 2] | 0, u = (u + w(g, c >> 16) | 0) + (w(g, 65535 & c) >> 16) | 0, g = a[h + 24 >> 1], c = b[k + 100 >> 2] + b[k + 40 >> 2] | 0, u = (u + w(g, c >> 16) | 0) + (w(g, 65535 & c) >> 16) | 0, g = a[h + 26 >> 1], c = b[k + 96 >> 2] + b[k + 44 >> 2] | 0, u = (u + w(g, c >> 16) | 0) + (w(g, 65535 & c) >> 16) | 0, g = a[h + 28 >> 1], c = b[k + 92 >> 2] + b[k + 48 >> 2] | 0, u = (u + w(g, c >> 16) | 0) + (w(g, 65535 & c) >> 16) | 0, g = a[h + 30 >> 1], c = b[k + 88 >> 2] + b[k + 52 >> 2] | 0, u = (u + w(g, c >> 16) | 0) + (w(g, 65535 & c) >> 16) | 0, g = a[h + 32 >> 1], c = b[k + 84 >> 2] + b[k + 56 >> 2] | 0, u = (u + w(g, c >> 16) | 0) + (w(g, 65535 & c) >> 16) | 0, g = a[h + 34 >> 1], c = b[k + 80 >> 2] + b[k + 60 >> 2] | 0, u = (u + w(g, c >> 16) | 0) + (w(g, 65535 & c) >> 16) | 0, g = a[h + 36 >> 1], c = b[k + 76 >> 2] + b[k + 64 >> 2] | 0, g = (u + w(g, c >> 16) | 0) + (w(g, 65535 & c) >> 16) | 0, c = a[h + 38 >> 1], k = b[k + 72 >> 2] + b[k + 68 >> 2] | 0, k = (0 | (k = (g + w(c, k >> 16) | 0) + (w(c, 65535 & k) >> 16) | 0)) <= 2097119 ? (0 | (k = 1 + (k >> 5) >> 1)) <= -32768 ? -32768 : k : 32767, a[r >> 1] = k, r = r + 2 | 0, (0 | B) > (0 | (v = v + f | 0)););
							}
							if (!((0 | (i = i - m | 0)) >= 2)) break;
							Ke(t, (m << 2) + t | 0, C << 2), A = (m << 1) + A | 0, k = b[e + 296 >> 2], v = b[e + 276 >> 2], c = b[e + 268 >> 2];
						}
						Ke(n, (m << 2) + t | 0, C << 2), S = s;
					}
					function be(e, r) {
						var A, i, t = 0, f = P(0), n = P(0), o = P(0), s = P(0), c = 0, u = 0, k = P(0), v = 0, h = 0, p = 0, m = 0, B = P(0), C = P(0), Q = P(0), D = P(0), y = 0, I = 0, E = P(0), z = P(0), Z = 0, G = 0, N = 0, W = 0, M = P(0), T = 0, F = 0, H = 0, L = P(0), j = 0, R = 0, V = 0, X = P(0), x = P(0), Y = P(0), O = P(0), U = P(0), J = P(0), K = P(0), q = P(0), _ = P(0), $ = P(0), ee = P(0), re = P(0), Ae = P(0), ie = P(0), te = P(0);
						for (S = A = S - 32 | 0, N = b[e + 8 >> 2], b[A >> 2] = 1, v = 1; u = g[14 + (p = ((t = c) << 2) + e | 0) >> 1], c = t + 1 | 0, v = w(a[p + 12 >> 1], v), b[(c << 2) + A >> 2] = v, 1 != (0 | u););
						i = (0 | N) > 0 ? N : 0, N = a[10 + ((c << 2) + e | 0) >> 1];
						e: {
							for (;;) {
								u = N, c = 0, N = 1, T = t;
								r: {
									A: {
										i: {
											t: {
												f: switch (t ? (N = a[10 + ((T << 2) + e | 0) >> 1], t = T << 1) : t = 0, a[12 + ((t << 1) + e | 0) >> 1] - 2 | 0) {
													case 3: break A;
													case 1: break i;
													case 2: break t;
													case 0: break f;
													default: break r;
												}
												if (4 != (0 | u)) break e;
												if (t = r, (0 | (u = b[(T << 2) + A >> 2])) <= 0) break r;
												for (; n = d[t >> 2], f = d[t + 32 >> 2], d[t + 32 >> 2] = n - f, d[t >> 2] = f + n, n = d[t + 36 >> 2], f = d[t + 4 >> 2], d[t + 4 >> 2] = n + f, d[t + 36 >> 2] = f - n, k = d[t + 8 >> 2], s = d[t + 40 >> 2], f = d[t + 44 >> 2], o = P(P(s + f) * P(.7071067690849304)), d[t + 40 >> 2] = k - o, n = d[t + 12 >> 2], f = P(P(f - s) * P(.7071067690849304)), d[t + 44 >> 2] = n - f, d[t + 8 >> 2] = k + o, d[t + 12 >> 2] = f + n, s = d[t + 48 >> 2], o = d[t + 16 >> 2], n = d[t + 52 >> 2], d[t + 48 >> 2] = o - n, f = d[t + 20 >> 2], d[t + 52 >> 2] = s + f, d[t + 20 >> 2] = f - s, d[t + 16 >> 2] = n + o, k = d[t + 24 >> 2], s = d[t + 60 >> 2], f = d[t + 56 >> 2], o = P(P(s - f) * P(.7071067690849304)), d[t + 56 >> 2] = k - o, n = d[t + 28 >> 2], f = P(P(s + f) * P(-.7071067690849304)), d[t + 60 >> 2] = n - f, d[t + 28 >> 2] = f + n, d[t + 24 >> 2] = k + o, t = t - -64 | 0, (0 | u) != (0 | (c = c + 1 | 0)););
												break r;
											}
											if (j = b[(T << 2) + A >> 2], 1 == (0 | u)) {
												if (t = r, (0 | j) <= 0) break r;
												for (; E = d[t >> 2], B = d[t + 16 >> 2], n = P(E + B), z = d[t + 8 >> 2], C = d[t + 24 >> 2], f = P(z + C), d[t + 16 >> 2] = n - f, d[t >> 2] = n + f, o = d[t + 4 >> 2], n = d[t + 20 >> 2], Q = P(o + n), D = d[t + 12 >> 2], f = d[t + 28 >> 2], k = P(D + f), d[t + 20 >> 2] = Q - k, s = P(o - n), o = P(z - C), d[t + 28 >> 2] = s + o, n = P(E - B), f = P(D - f), d[t + 24 >> 2] = n - f, d[t + 12 >> 2] = s - o, d[t + 8 >> 2] = n + f, d[t + 4 >> 2] = Q + k, t = t + 32 | 0, (0 | j) != (0 | (c = c + 1 | 0)););
												break r;
											}
											if ((0 | j) <= 0) break r;
											for (W = w(u, 3), F = u << 1, R = w(I = j << i, 3), V = I << 1, p = b[e + 48 >> 2], Z = 0;;) {
												if ((0 | u) > 0) for (t = (w(Z, N) << 3) + r | 0, H = 0, v = c = p, m = c; X = d[t >> 2], x = d[(G = (F << 3) + t | 0) >> 2], Y = d[v + 4 >> 2], k = d[v >> 2], s = d[G + 4 >> 2], O = P(P(x * Y) + P(k * s)), U = d[t + 4 >> 2], M = P(O + U), J = d[(h = (u << 3) + t | 0) >> 2], L = d[m + 4 >> 2], E = d[m >> 2], o = d[h + 4 >> 2], B = P(P(J * L) + P(E * o)), z = d[(y = (W << 3) + t | 0) >> 2], C = d[c + 4 >> 2], n = d[c >> 2], f = d[y + 4 >> 2], Q = P(P(z * C) + P(n * f)), D = P(B + Q), d[G + 4 >> 2] = M - D, k = P(P(x * k) - P(Y * s)), s = P(X + k), o = P(P(J * E) - P(L * o)), n = P(P(z * n) - P(C * f)), f = P(o + n), d[G >> 2] = s - f, d[t + 4 >> 2] = D + M, d[t >> 2] = s + f, s = P(U - O), o = P(o - n), d[h + 4 >> 2] = s - o, n = P(X - k), f = P(B - Q), d[h >> 2] = n + f, d[y + 4 >> 2] = s + o, d[y >> 2] = n - f, t = t + 8 | 0, c = (R << 3) + c | 0, v = (V << 3) + v | 0, m = (I << 3) + m | 0, (0 | u) != (0 | (H = H + 1 | 0)););
												if ((0 | j) == (0 | (Z = Z + 1 | 0))) break;
											}
											break r;
										}
										if ((0 | (W = b[(T << 2) + A >> 2])) <= 0) break r;
										for (p = b[e + 48 >> 2], L = d[4 + (p + (w(F = W << i, u) << 3) | 0) >> 2], R = u << 1, V = F << 1, y = 0;;) {
											for (t = (w(y, N) << 3) + r | 0, m = v = p, c = u; E = d[(h = (u << 3) + t | 0) >> 2], B = d[m >> 2], z = d[m + 4 >> 2], o = d[h + 4 >> 2], C = P(P(E * B) - P(z * o)), Q = d[(I = (R << 3) + t | 0) >> 2], D = d[v >> 2], n = d[v + 4 >> 2], f = d[I + 4 >> 2], k = P(P(Q * D) - P(n * f)), s = P(C + k), d[h >> 2] = d[t >> 2] - P(s * P(.5)), o = P(P(E * z) + P(B * o)), n = P(P(Q * n) + P(D * f)), f = P(o + n), d[h + 4 >> 2] = d[t + 4 >> 2] - P(f * P(.5)), d[t >> 2] = s + d[t >> 2], d[t + 4 >> 2] = f + d[t + 4 >> 2], n = P(L * P(o - n)), d[I >> 2] = n + d[h >> 2], f = P(L * P(C - k)), d[I + 4 >> 2] = d[h + 4 >> 2] - f, d[h >> 2] = d[h >> 2] - n, d[h + 4 >> 2] = f + d[h + 4 >> 2], t = t + 8 | 0, v = (V << 3) + v | 0, m = (F << 3) + m | 0, c = c - 1 | 0;);
											if ((0 | W) == (0 | (y = y + 1 | 0))) break;
										}
										break r;
									}
									if (!((0 | (I = b[(T << 2) + A >> 2])) <= 0)) for (c = (G = b[e + 48 >> 2]) + (w(F = u << 1, W = I << i) << 3) | 0, K = d[c + 4 >> 2], q = d[c >> 2], c = G + (w(u, W) << 3) | 0, _ = d[c + 4 >> 2], $ = d[c >> 2], R = u << 2, V = w(u, 3), h = 0;;) {
										if ((0 | u) > 0) for (c = (t = (w(h, N) << 3) + r | 0) + (u << 3) | 0, v = (F << 3) + t | 0, m = (V << 3) + t | 0, Z = (R << 3) + t | 0, H = 0; ee = d[t >> 2], re = d[t + 4 >> 2], te = d[v >> 2], y = w(W, H), X = d[4 + (p = G + (y << 4) | 0) >> 2], x = d[p >> 2], s = d[v + 4 >> 2], Y = P(P(te * X) + P(x * s)), O = d[m >> 2], p = G + w(y, 24) | 0, U = d[p + 4 >> 2], M = d[p >> 2], o = d[m + 4 >> 2], J = P(P(O * U) + P(M * o)), Ae = P(Y + J), L = d[c >> 2], E = d[4 + (p = G + (y << 3) | 0) >> 2], B = d[p >> 2], n = d[c + 4 >> 2], z = P(P(L * E) + P(B * n)), C = d[Z >> 2], Q = d[4 + (p = G + (y << 5) | 0) >> 2], D = d[p >> 2], f = d[Z + 4 >> 2], k = P(P(C * Q) + P(D * f)), ie = P(z + k), d[t + 4 >> 2] = re + P(Ae + ie), s = P(P(te * x) - P(X * s)), o = P(P(O * M) - P(U * o)), M = P(s + o), n = P(P(L * B) - P(E * n)), f = P(P(C * D) - P(Q * f)), B = P(n + f), d[t >> 2] = ee + P(M + B), C = P(re + P(P(ie * $) + P(q * Ae))), Q = P(n - f), D = P(s - o), s = P(P(Q * _) + P(K * D)), d[c + 4 >> 2] = C + s, o = P(ee + P(P(B * $) + P(q * M))), k = P(z - k), n = P(Y - J), f = P(P(k * _) + P(K * n)), d[c >> 2] = o - f, d[Z + 4 >> 2] = C - s, d[Z >> 2] = f + o, s = P(re + P(P(ie * q) + P($ * Ae))), o = P(P(Q * K) - P(_ * D)), d[v + 4 >> 2] = s + o, n = P(P(n * _) - P(K * k)), f = P(ee + P(P(B * q) + P($ * M))), d[v >> 2] = n + f, d[m + 4 >> 2] = s - o, d[m >> 2] = f - n, Z = Z + 8 | 0, m = m + 8 | 0, v = v + 8 | 0, c = c + 8 | 0, t = t + 8 | 0, (0 | u) != (0 | (H = H + 1 | 0)););
										if ((0 | I) == (0 | (h = h + 1 | 0))) break;
									}
								}
								if (t = T - 1 | 0, !((0 | T) > 0)) break;
							}
							S = A + 32 | 0;
							return;
						}
						Cr(7539, 3407, 76), l();
					}
					function ke(e, r, A, i, t, f, n, a, o, s, c) {
						var u = 0, l = 0, g = 0, v = 0, h = 0, p = 0, m = P(0), B = 0, C = 0, D = 0, y = P(0), I = 0, E = 0, z = 0, Z = 0;
						g = (A >>> 0) / (t >>> 0) | 0, I = b[e >> 2];
						e: {
							r: {
								if (1 == (0 | A)) {
									if (f = 0, b[e + 32 >> 2] >= 8 && (A = b[e + 28 >> 2], I ? qr(A, f = d[r >> 2] < P(0), 1) : f = aA(A, 1), b[e + 32 >> 2] = b[e + 32 >> 2] - 8), b[e + 4 >> 2] && (d[r >> 2] = P(f ? -1 : 1)), c = 1, !a) break r;
									return d[a >> 2] = d[r >> 2], 1;
								}
								D = (0 | (C = b[e + 24 >> 2])) > 0 ? C : 0;
								A: {
									if (f) if (s) {
										if (!((0 | C) > 0 || (Z = 1, !(1 & g) & !!(0 | C) | (0 | t) > 1))) {
											s = f;
											break A;
										}
										Ke(s, f, A << 2);
									} else s = f;
									else s = f;
									if (Z = (0 | C) <= 0) Z = 1;
									else for (;;) {
										i: {
											if (I) {
												if (31 == (0 | l)) break i;
												for (v = 1 << l, E = (0 | (f = (p = A >>> l | 0) >> 1)) <= 1 ? 1 : f, B = l + 1 | 0, u = 0;;) {
													if (f = 0, (0 | p) >= 2) for (; m = P(d[(h = ((f << B) + u << 2) + r | 0) >> 2] * P(.7071067690849304)), z = h, y = P(d[(h = (((f << 1 | 1) << l) + u << 2) + r | 0) >> 2] * P(.7071067690849304)), d[z >> 2] = m + y, d[h >> 2] = m - y, (0 | E) != (0 | (f = f + 1 | 0)););
													if ((0 | v) == (0 | (u = u + 1 | 0))) break;
												}
											}
											if (!(!s | 31 == (0 | l))) for (v = 1 << l, E = (0 | (f = (p = A >>> l | 0) >> 1)) <= 1 ? 1 : f, B = l + 1 | 0, u = 0;;) {
												if (f = 0, (0 | p) >= 2) for (; m = P(d[(h = ((f << B) + u << 2) + s | 0) >> 2] * P(.7071067690849304)), z = h, y = P(d[(h = (((f << 1 | 1) << l) + u << 2) + s | 0) >> 2] * P(.7071067690849304)), d[z >> 2] = m + y, d[h >> 2] = m - y, (0 | E) != (0 | (f = f + 1 | 0)););
												if ((0 | v) == (0 | (u = u + 1 | 0))) break;
											}
										}
										if (c = k[39216 + (15 & c) | 0] | k[39216 + (c >> 4) | 0] << 2, (0 | D) == (0 | (l = l + 1 | 0))) break;
									}
								}
								u = t >> D, E = 0;
								A: if (1 & (p = g << D) | (0 | C) >= 0) l = p, g = u;
								else for (;;) {
									if (!(!I | (0 | u) <= 0)) for (g = (0 | (f = p >> 1)) <= 1 ? 1 : f, l = u << 1, v = 0;;) {
										if (f = 0, (0 | p) >= 2) for (; B = (w(f, l) + v << 2) + r | 0, m = P(d[B >> 2] * P(.7071067690849304)), h = B, B = (w(f << 1 | 1, u) + v << 2) + r | 0, y = P(d[B >> 2] * P(.7071067690849304)), d[h >> 2] = m + y, d[B >> 2] = m - y, (0 | g) != (0 | (f = f + 1 | 0)););
										if ((0 | (v = v + 1 | 0)) == (0 | u)) break;
									}
									if ((0 | u) > 0 && s) for (B = (0 | (l = p >> 1)) <= 1 ? 1 : l, g = u << 1, v = 0;;) {
										if (f = 0, (0 | p) >= 2) for (; h = (w(f, g) + v << 2) + s | 0, m = P(d[h >> 2] * P(.7071067690849304)), z = h, h = (w(f << 1 | 1, u) + v << 2) + s | 0, y = P(d[h >> 2] * P(.7071067690849304)), d[z >> 2] = m + y, d[h >> 2] = m - y, (0 | B) != (0 | (f = f + 1 | 0)););
										if ((0 | (v = v + 1 | 0)) == (0 | u)) break;
									}
									else l = p >> 1, g = u << 1;
									if (E = E + 1 | 0, c |= c << u, 2 & p) break A;
									if (f = (0 | C) < -1, C = C + 1 | 0, u = g, p = l, !f) break;
								}
								if ((0 | g) >= 2) {
									if (u = 1 == (0 | t), I && sr(r, l >> D, g << D, u), s && sr(s, l >> D, g << D, u), c = ie(e, r, A, i, g, s, n, o, c), !b[e + 4 >> 2]) break r;
									v = e = S, p = w(f = l >> D, t = g << D), S = n = e - (15 + (p << 2) & -16) | 0;
									A: if (u) {
										if (!((0 | t) <= 0)) for (C = 39240 + (t << 2) | 0, I = -2 & f, B = 1 & f, i = 0;;) {
											if (!((0 | f) <= 0)) {
												if (u = w(f, b[C + (i << 2) >> 2]), e = 0, s = 0, 1 != (0 | f)) for (; d[n + (w(e, t) + i << 2) >> 2] = d[(e + u << 2) + r >> 2], d[n + (w(h = 1 | e, t) + i << 2) >> 2] = d[(u + h << 2) + r >> 2], e = e + 2 | 0, (0 | I) != (0 | (s = s + 2 | 0)););
												B && (d[n + (w(e, t) + i << 2) >> 2] = d[(e + u << 2) + r >> 2]);
											}
											if ((0 | t) == (0 | (i = i + 1 | 0))) break;
										}
									} else {
										if ((0 | t) <= 0) break A;
										for (C = -2 & f, I = 1 & f, i = 0;;) {
											if (!((0 | f) <= 0)) {
												if (u = w(i, f), e = 0, s = 0, 1 != (0 | f)) for (; d[n + (w(e, t) + i << 2) >> 2] = d[(e + u << 2) + r >> 2], d[n + (w(B = 1 | e, t) + i << 2) >> 2] = d[(u + B << 2) + r >> 2], e = e + 2 | 0, (0 | C) != (0 | (s = s + 2 | 0)););
												I && (d[n + (w(e, t) + i << 2) >> 2] = d[(e + u << 2) + r >> 2]);
											}
											if ((0 | t) == (0 | (i = i + 1 | 0))) break;
										}
									}
									Ke(r, n, p << 2), S = v;
									break e;
								}
								if (c = ie(e, r, A, i, g, s, n, o, c), b[e + 4 >> 2]) break e;
							}
							return c;
						}
						if (E) for (e = 0;;) {
							if (l <<= 1, i = c >>> (v = g >> 1) | 0, (0 | g) >= 2) for (t = (0 | (t = l >> 1)) <= 1 ? 1 : t, n = -2 & g, s = 0;;) {
								if (f = 0, (0 | l) >= 2) for (; g = (w(f, n) + s << 2) + r | 0, o = P(d[g >> 2] * P(.7071067690849304)), h = g, g = (w(f << 1 | 1, v) + s << 2) + r | 0, m = P(d[g >> 2] * P(.7071067690849304)), d[h >> 2] = o + m, d[g >> 2] = o - m, (0 | t) != (0 | (f = f + 1 | 0)););
								if ((0 | v) == (0 | (s = s + 1 | 0))) break;
							}
							if (c |= i, g = v, (0 | E) == (0 | (e = e + 1 | 0))) break;
						}
						else v = g;
						if (!Z) for (l = 0;;) {
							if (c = k[c + 39232 | 0], g = 32, 31 != (0 | l)) for (e = 1 << l, t = (0 | (t = (i = A >>> l | 0) >> 1)) <= 1 ? 1 : t, g = l + 1 | 0, s = 0;;) {
								if (f = 0, (0 | i) >= 2) for (; o = P(d[(n = ((f << g) + s << 2) + r | 0) >> 2] * P(.7071067690849304)), h = n, m = P(d[(n = (((f << 1 | 1) << l) + s << 2) + r | 0) >> 2] * P(.7071067690849304)), d[h >> 2] = o + m, d[n >> 2] = o - m, (0 | t) != (0 | (f = f + 1 | 0)););
								if ((0 | e) == (0 | (s = s + 1 | 0))) break;
							}
							if ((0 | D) == (0 | (l = g))) break;
						}
						if (i = v << D, !(!a | (0 | A) <= 0)) {
							if (o = P(Q(+(0 | A))), u = 0, f = 0, A >>> 0 >= 4) for (t = -4 & A, v = 0; d[(e = f << 2) + a >> 2] = d[e + r >> 2] * o, d[(n = 4 | e) + a >> 2] = d[r + n >> 2] * o, d[(n = 8 | e) + a >> 2] = d[r + n >> 2] * o, d[(e |= 12) + a >> 2] = d[e + r >> 2] * o, f = f + 4 | 0, (0 | t) != (0 | (v = v + 4 | 0)););
							if (e = 3 & A) for (; d[(A = f << 2) + a >> 2] = d[r + A >> 2] * o, f = f + 1 | 0, (0 | e) != (0 | (u = u + 1 | 0)););
						}
						return ~(-1 << i) & c;
					}
					function ge(e, r, A) {
						var i, t = 0, f = 0, n = 0, o = 0, s = 0, c = 0, u = 0, g = 0, v = 0, d = 0, h = 0, P = 0, p = 0;
						switch (S = i = S - 320 | 0, A - 10 | 0) {
							default: Cr(7123, 4456, 89), l();
							case 0:
							case 6:
						}
						for (o = 16 == (0 | A) ? 12176 : 12192; c = a[(f << 1) + r >> 1], t = a[(g = 11904 + (c >> 8 << 1) | 0) >> 1], b[(i + 224 | 0) + (k[f + o | 0] << 2) >> 2] = 1 + (w(a[g + 2 >> 1] - t | 0, 255 & c) + (t << 8) >> 3) >> 1, (0 | (f = f + 1 | 0)) != (0 | A););
						if (b[i + 160 >> 2] = 65536, b[i + 164 >> 2] = 0 - b[i + 224 >> 2], r = 1, g = A >> 1, (0 | A) > 3) {
							for (;;) {
								if (s = (t = i + 160 | 0) + ((r = (f = r) + 1 | 0) << 2) | 0, t = (o = b[(n = t + (f << 2) | 0) - 4 >> 2]) << 1, d = dA(c = b[(i + 224 | 0) + (f << 3) >> 2], h = c >> 31, d = b[n >> 2], d >> 31), P = s, u = t, s = (t = O) >>> 15 | 0, t = 1 + ((32767 & t) << 17 | d >>> 15) | 0, b[P >> 2] = u - ((1 & (t ? s : s + 1)) << 31 | t >>> 1), !(f >>> 0 < 2) && (1 & v ? (s = (t = b[n - 8 >> 2]) + b[n >> 2] | 0, o = dA(o, o >> 31, c, h), u = n, d = s, s = (n = O) >>> 15 | 0, o = 1 + ((32767 & n) << 17 | o >>> 15) | 0, b[u >> 2] = d - ((1 & (o ? s : s + 1)) << 31 | o >>> 1), f = f - 1 | 0) : t = o, 1 != (0 | v))) for (; n = (s = i + 160 | 0) + (f << 2) | 0, s = b[s + ((o = f - 2 | 0) << 2) >> 2], d = b[n >> 2] + s | 0, t = dA(t, t >> 31, c, h), P = d, u = (d = O) >>> 15 | 0, t = 1 + ((32767 & d) << 17 | t >>> 15) | 0, b[n >> 2] = P - ((1 & (t ? u : u + 1)) << 31 | t >>> 1), n = (t = b[n - 12 >> 2]) + b[(d = n - 4 | 0) >> 2] | 0, s = dA(s, s >> 31, c, h), P = d, u = n, d = (n = O) >>> 15 | 0, n = 1 + ((32767 & n) << 17 | s >>> 15) | 0, b[P >> 2] = u - ((1 & (n ? d : d + 1)) << 31 | n >>> 1), n = (0 | f) > 3, f = o, n;);
								if (b[i + 164 >> 2] = b[i + 164 >> 2] - c, v = v + 1 | 0, (0 | r) == (0 | g)) break;
							}
							for (b[i + 96 >> 2] = 65536, v = 0, b[i + 100 >> 2] = 0 - b[i + 228 >> 2], d = i + 224 | 4, r = 1;;) {
								if (s = (t = i + 96 | 0) + ((r = (f = r) + 1 | 0) << 2) | 0, t = (o = b[(n = t + (f << 2) | 0) - 4 >> 2]) << 1, u = dA(c = b[d + (f << 3) >> 2], h = c >> 31, u = b[n >> 2], u >> 31), p = s, P = t, s = (t = O) >>> 15 | 0, t = 1 + ((32767 & t) << 17 | u >>> 15) | 0, b[p >> 2] = P - ((1 & (t ? s : s + 1)) << 31 | t >>> 1), !(f >>> 0 < 2) && (1 & v ? (s = (t = b[n - 8 >> 2]) + b[n >> 2] | 0, o = dA(o, o >> 31, c, h), P = n, u = s, s = (n = O) >>> 15 | 0, o = 1 + ((32767 & n) << 17 | o >>> 15) | 0, b[P >> 2] = u - ((1 & (o ? s : s + 1)) << 31 | o >>> 1), f = f - 1 | 0) : t = o, 1 != (0 | v))) for (; n = (s = i + 96 | 0) + (f << 2) | 0, s = b[s + ((o = f - 2 | 0) << 2) >> 2], u = b[n >> 2] + s | 0, t = dA(t, t >> 31, c, h), P = u, p = (u = O) >>> 15 | 0, t = 1 + ((32767 & u) << 17 | t >>> 15) | 0, b[n >> 2] = P - ((1 & (t ? p : p + 1)) << 31 | t >>> 1), n = (t = b[n - 12 >> 2]) + b[(u = n - 4 | 0) >> 2] | 0, s = dA(s, s >> 31, c, h), p = u, P = n, u = (n = O) >>> 15 | 0, n = 1 + ((32767 & n) << 17 | s >>> 15) | 0, b[p >> 2] = P - ((1 & (n ? u : u + 1)) << 31 | n >>> 1), n = (0 | f) > 3, f = o, n;);
								if (b[i + 100 >> 2] = b[i + 100 >> 2] - c, v = v + 1 | 0, (0 | r) == (0 | g)) break;
							}
						} else b[i + 96 >> 2] = 65536, b[i + 100 >> 2] = 0 - b[i + 228 >> 2];
						if ((0 | A) >= 2) for (c = (0 | g) <= 1 ? 1 : g, t = b[i + 96 >> 2], r = b[i + 160 >> 2], f = 0; g = (s = r) + (r = b[(v = (o = f + 1 | 0) << 2) + (i + 160 | 0) >> 2]) | 0, t = (v = b[v + (i + 96 | 0) >> 2]) - t | 0, b[(f << 2) + i >> 2] = 0 - (g + t | 0), b[((-1 ^ f) + A << 2) + i >> 2] = t - g, t = v, (0 | c) != (0 | (f = o)););
						t = 0, o = 0, s = -2 & A, d = 1 & A, v = A - 1 | 0;
						e: {
							r: {
								for (;;) {
									if ((0 | A) <= 0) f = 0;
									else {
										if (r = 0, f = 0, c = 0, v) for (; f = (0 | (g = ((g = (h = b[((u = 1 | r) << 2) + i >> 2]) >> 31) ^ h) - g | 0)) > (0 | (h = (n = (0 | (p = ((n = (p = b[(r << 2) + i >> 2]) >> 31) ^ p) - n | 0)) > (0 | f)) ? p : f)) ? g : h, t = g >>> 0 > h >>> 0 ? u : n ? r : t, r = r + 2 | 0, (0 | s) != (0 | (c = c + 2 | 0)););
										d && (f = (c = (0 | (g = ((c = (g = b[(r << 2) + i >> 2]) >> 31) ^ g) - c | 0)) > (0 | f)) ? g : f, t = c ? r : t);
									}
									if ((r = 1 + (f >>> 4 | 0) >>> 1 | 0) >>> 0 >= 32768) {
										if (rA(i, A, 65470 - ((((r = r >>> 0 >= 163838 ? 163838 : r) << 14) - 536854528 | 0) / (w(r, t + 1 | 0) >> 2) | 0) | 0), 10 != (0 | (o = o + 1 | 0))) continue;
										break r;
									}
									break;
								}
								if (10 != (0 | o)) {
									if ((0 | A) <= 0) break e;
									if (t = 1 & A, v) for (o = -2 & A, r = 0, f = 0; a[(r << 1) + e >> 1] = 1 + (b[(r << 2) + i >> 2] >> 4) >> 1, a[((v = 1 | r) << 1) + e >> 1] = 1 + (b[(v << 2) + i >> 2] >> 4) >> 1, r = r + 2 | 0, (0 | o) != (0 | (f = f + 2 | 0)););
									else r = 0;
									if (!t) break e;
									a[(r << 1) + e >> 1] = 1 + (b[(r << 2) + i >> 2] >> 4) >> 1;
									break e;
								}
							}
							if (!((0 | A) <= 0)) for (r = 0; s = (r << 1) + e | 0, o = 32767, (0 | (f = b[(t = (r << 2) + i | 0) >> 2] >> 4)) > 65534 || (o = -32768, (0 | f) < -65537 || (o = f + 1 >> 1)), f = o, a[s >> 1] = f, b[t >> 2] = f << 5, (0 | A) != (0 | (r = r + 1 | 0)););
						}
						e: if (!Qe(e, A)) for (o = -2 & A, v = 1 & A, r = 0;;) {
							if (rA(i, A, 65536 + (-2 << r) | 0), f = 0, t = 0, 1 != (0 | A)) for (; a[(f << 1) + e >> 1] = 1 + (b[(f << 2) + i >> 2] >>> 4 | 0) >>> 1, a[((c = 1 | f) << 1) + e >> 1] = 1 + (b[(c << 2) + i >> 2] >>> 4 | 0) >>> 1, f = f + 2 | 0, (0 | o) != (0 | (t = t + 2 | 0)););
							if (v && (a[(f << 1) + e >> 1] = 1 + (b[(f << 2) + i >> 2] >>> 4 | 0) >>> 1), Qe(e, A)) break e;
							if (f = r >>> 0 < 15, r = r + 1 | 0, !f) break;
						}
						S = i + 320 | 0;
					}
					function ve(e, r, A, i, t, f) {
						var n, a = 0, o = 0, s = 0, c = 0, u = 0, b = 0, k = 0, g = 0, v = 0, p = 0, m = 0, B = 0, C = 0, D = 0, y = 0, I = 0, E = 0, z = 0, Z = 0, G = 0, N = 0, W = P(0), M = P(0), T = P(0), F = 0, H = 0, L = 0;
						if (S = n = S - 992 | 0, (0 | (a = w(i, t))) < 385) {
							if (z = Zr(r, a), wr(n + 800 | 0, 0, 192), (0 | t) > 0) for (;;) {
								if (a = 1, (0 | f) > 0) for (s = (w(i, g) << 2) + r | 0; H = 792 + (c = (a << 3) + n | 0) | 0, L = Lr(s, s + (a << 2) | 0, i - a | 0) + h[c + 792 >> 3], h[H >> 3] = L, c = (0 | f) != (0 | a), a = a + 1 | 0, c;);
								if ((0 | (g = g + 1 | 0)) == (0 | t)) break;
							}
							Ke(n + 608 | 0, n + 800 | 0, 192), C = 9999999747378752e-21 * z + z + 9999999717180685e-25, h[n + 192 >> 3] = C, h[n + 400 >> 3] = C;
							e: {
								if ((0 | f) <= 0) o = 1;
								else {
									I = +A, c = 0, G = 2, m = 1, N = 1, v = 1;
									r: {
										for (;;) {
											if (s = c, (0 | t) > 0) for (y = (p = i - s | 0) - 1 | 0, g = 0;;) {
												if (c = (w(i, g) << 2) + r | 0, u = +(A = d[c + (y << 2) >> 2]), b = +(W = d[c + (s << 2) >> 2]), a = 0, s) for (; D = (k = a << 3) + (n + 800 | 0) | 0, M = d[c + (s + (-1 ^ a) << 2) >> 2], h[D >> 3] = h[D >> 3] - +P(W * M), D = k + (n + 608 | 0) | 0, T = d[c + (a + p << 2) >> 2], h[D >> 3] = h[D >> 3] - +P(A * T), b = +M * (o = h[n + k >> 3]) + b, u = +T * o + u, (0 | s) != (0 | (a = a + 1 | 0)););
												for (o = -u, u = -b, a = 0; h[(D = (k = a << 3) + (n + 400 | 0) | 0) >> 3] = u * +d[c + (s - a << 2) >> 2] + h[D >> 3], h[(k = k + (n + 192 | 0) | 0) >> 3] = o * +d[c + (a + y << 2) >> 2] + h[k >> 3], (0 | m) != (0 | (a = a + 1 | 0)););
												if ((0 | (g = g + 1 | 0)) == (0 | t)) break;
											}
											if (b = h[(y = s << 3) + (n + 608 | 0) >> 3], u = h[y + (n + 800 | 0) >> 3], s) {
												if (a = 0, 1 != (0 | s)) for (g = 2147483646 & s, c = 0; k = (s - a << 3) - 16 | 0, p = n + 800 | 0, o = h[(8 | (D = a << 3)) + n >> 3], Z = h[k + p >> 3] * o, B = p, p = s + (-1 ^ a) << 3, C = h[n + D >> 3], b = Z + (h[B + p >> 3] * C + b), u = h[(B = k) + (k = n + 608 | 0) >> 3] * o + (h[k + p >> 3] * C + u), a = a + 2 | 0, (0 | g) != (0 | (c = c + 2 | 0)););
												1 & s && (c = s + (-1 ^ a) << 3, o = h[(a << 3) + n >> 3], b = h[c + (n + 800 | 0) >> 3] * o + b, u = h[c + (n + 608 | 0) >> 3] * o + u);
											}
											if (h[(a = (c = s + 1 | 0) << 3) + (n + 400 | 0) >> 3] = u, h[a + (n + 192 | 0) >> 3] = b, a = 0, o = h[n + 192 >> 3], u = C = h[n + 400 >> 3], s) for (; k = (g = a + 1 | 0) << 3, Z = h[(a << 3) + n >> 3], u = h[k + (n + 400 | 0) >> 3] * Z + u, o = h[(p = k) + (k = n + 192 | 0) >> 3] * Z + o, b = h[k + (s - a << 3) >> 3] * Z + b, (0 | s) != (0 | (a = g)););
											if ((k = (o = v * (1 - (u = -2 * b / (u + o)) * u)) <= I) ? (v = Q(1 - I / v), u = b > 0 ? -v : v, v = I) : v = o, s) {
												if (p = 1 & (g = (a = m >>> 1 | 0) >>> 0 <= 1 ? 1 : a), a = 0, m >>> 0 >= 4) for (D = 2147483646 & g, g = 0; o = h[(E = (B = a << 3) + n | 0) >> 3], F = E, b = h[(E = (s + (-1 ^ a) << 3) + n | 0) >> 3], h[F >> 3] = u * b + o, h[E >> 3] = b + u * o, o = h[(B = (8 | B) + n | 0) >> 3], E = B, b = h[(B = ((s - a << 3) + n | 0) - 16 | 0) >> 3], h[E >> 3] = u * b + o, h[B >> 3] = b + u * o, a = a + 2 | 0, (0 | D) != (0 | (g = g + 2 | 0)););
												p && (o = h[(g = (a << 3) + n | 0) >> 3], b = h[(a = (s + (-1 ^ a) << 3) + n | 0) >> 3], h[g >> 3] = u * b + o, h[a >> 3] = b + u * o);
											}
											if (h[n + y >> 3] = u, k) {
												if ((0 | f) > (0 | c) && wr(8 + ((a = s << 3) + n | 0) | 0, 0, ((f << 3) - a | 0) - 8 | 0), !N) break r;
												if (c = 0, a = 0, f >>> 0 >= 4) for (g = -4 & f, s = 0; d[(a << 2) + e >> 2] = -P(h[(a << 3) + n >> 3]), d[((m = 1 | a) << 2) + e >> 2] = -P(h[(m << 3) + n >> 3]), d[((m = 2 | a) << 2) + e >> 2] = -P(h[(m << 3) + n >> 3]), d[((m = 3 | a) << 2) + e >> 2] = -P(h[(m << 3) + n >> 3]), a = a + 4 | 0, (0 | g) != (0 | (s = s + 4 | 0)););
												if (s = 3 & f) for (; d[(a << 2) + e >> 2] = -P(h[(a << 3) + n >> 3]), a = a + 1 | 0, (0 | s) != (0 | (c = c + 1 | 0)););
												if (a = 0, (0 | t) > 0) for (; z -= Zr((w(i, a) << 2) + r | 0, f), (0 | (a = a + 1 | 0)) != (0 | t););
												v *= z;
												break e;
											}
											for (g = -2 & G, N = 1 & G, a = 0, s = 0; o = h[(k = (y = n + 192 | 0) + (c - a << 3) | 0) >> 3], B = k, b = h[(p = (k = n + 400 | 0) + (a << 3) | 0) >> 3], h[B >> 3] = u * b + o, h[p >> 3] = b + u * o, k = k + ((p = 1 | a) << 3) | 0, o = h[(y = y + (c - p << 3) | 0) >> 3], b = h[k >> 3], h[k >> 3] = u * o + b, h[y >> 3] = o + u * b, a = a + 2 | 0, (0 | g) != (0 | (s = s + 2 | 0)););
											if (N && (o = h[(s = (n + 192 | 0) + (c - a << 3) | 0) >> 3], b = h[(a = (n + 400 | 0) + (a << 3) | 0) >> 3], h[s >> 3] = u * b + o, h[a >> 3] = b + u * o), G = G + 1 | 0, m = m + 1 | 0, N = (0 | f) > (0 | c), (0 | f) == (0 | c)) break;
										}
										C = h[n + 400 >> 3];
									}
									if ((0 | f) <= 0) o = 1;
									else {
										if (r = 1 & f, 1 != (0 | f)) for (i = -2 & f, a = 0, o = 1, c = 0; u = h[(f = (t = 1 | a) << 3) + (s = n + 400 | 0) >> 3], v = h[(a << 3) + n >> 3], d[(a << 2) + e >> 2] = -P(v), b = h[s + ((a = a + 2 | 0) << 3) >> 3], I = h[f + n >> 3], d[(t << 2) + e >> 2] = -P(I), C = b * I + (u * v + C), o = I * I + (v * v + o), (0 | i) != (0 | (c = c + 2 | 0)););
										else a = 0, o = 1;
										r && (I = h[408 + ((r = a << 3) + n | 0) >> 3], v = h[r + n >> 3], d[(a << 2) + e >> 2] = -P(v), C = I * v + C, o = v * v + o);
									}
								}
								v = -9999999747378752e-21 * z * o + C;
							}
							return S = n + 992 | 0, P(v);
						}
						Cr(5908, 4336, 55), l();
					}
					function de(e, r, A) {
						var i, t = 0, f = 0, n = 0, a = 0, o = 0, s = 0, c = 0, u = 0;
						S = i = S - 16 | 0, b[i + 12 >> 2] = A, A = -5;
						e: {
							r: {
								A: {
									i: {
										t: {
											f: {
												n: {
													a: {
														o: {
															s: {
																c: {
																	u: {
																		l: {
																			b: {
																				k: {
																					g: {
																						v: {
																							d: {
																								h: {
																									w: {
																										P: {
																											p: {
																												m: switch (r - 4002 | 0) {
																													default: switch (r - 10002 | 0) {
																														case 6: break k;
																														case 0: break w;
																														case 10: break P;
																														case 8: break p;
																														case 24: break A;
																														case 22: break i;
																														case 13: break f;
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
																													case 35: break l;
																													case 34: break b;
																													case 0: break g;
																													case 4: break v;
																													case 18: break d;
																													case 12: break h;
																													case 8: break m;
																													case 29: break t;
																												}
																												if (r = b[i + 12 >> 2], b[i + 12 >> 2] = r + 4, A = -1, (r = b[r >> 2]) >>> 0 > 10) break e;
																												b[e + 24 >> 2] = r;
																												break r;
																											}
																											if (r = b[i + 12 >> 2], b[i + 12 >> 2] = r + 4, A = -1, (0 | (r = b[r >> 2])) < 0 | (0 | r) >= b[b[e >> 2] + 8 >> 2]) break e;
																											b[e + 32 >> 2] = r;
																											break r;
																										}
																										if (r = b[i + 12 >> 2], b[i + 12 >> 2] = r + 4, A = -1, (0 | (r = b[r >> 2])) <= 0 | (0 | r) > b[b[e >> 2] + 8 >> 2]) break e;
																										b[e + 36 >> 2] = r;
																										break r;
																									}
																									if (r = b[i + 12 >> 2], b[i + 12 >> 2] = r + 4, A = -1, (r = b[r >> 2]) >>> 0 > 2) break e;
																									b[e + 12 >> 2] = !r, b[e + 20 >> 2] = 2 != (0 | r);
																									break r;
																								}
																								if (r = b[i + 12 >> 2], b[i + 12 >> 2] = r + 4, A = -1, (r = b[r >> 2]) >>> 0 > 100) break e;
																								b[e + 56 >> 2] = r;
																								break r;
																							}
																							r = b[i + 12 >> 2], b[i + 12 >> 2] = r + 4, b[e + 52 >> 2] = b[r >> 2];
																							break r;
																						}
																						r = b[i + 12 >> 2], b[i + 12 >> 2] = r + 4, b[e + 44 >> 2] = b[r >> 2];
																						break r;
																					}
																					if (r = b[i + 12 >> 2], b[i + 12 >> 2] = r + 4, (0 | (r = b[r >> 2])) <= 500 && (A = -1, -1 != (0 | r))) break e;
																					A = e, e = w(b[e + 4 >> 2], 26e4), b[A + 40 >> 2] = (0 | e) > (0 | r) ? r : e;
																					break r;
																				}
																				if (r = b[i + 12 >> 2], b[i + 12 >> 2] = r + 4, A = -1, (r = b[r >> 2]) - 3 >>> 0 < 4294967294) break e;
																				b[e + 8 >> 2] = r;
																				break r;
																			}
																			if (r = b[i + 12 >> 2], b[i + 12 >> 2] = r + 4, A = -1, (r = b[r >> 2]) - 25 >>> 0 < 4294967279) break e;
																			b[e + 60 >> 2] = r;
																			break r;
																		}
																		r = b[i + 12 >> 2], b[i + 12 >> 2] = r + 4, b[b[r >> 2] >> 2] = b[e + 60 >> 2];
																		break r;
																	}
																	if (r = b[i + 12 >> 2], b[i + 12 >> 2] = r + 4, A = -1, (r = b[r >> 2]) >>> 0 > 1) break e;
																	b[e + 68 >> 2] = r;
																	break r;
																}
																if (r = b[i + 12 >> 2], b[i + 12 >> 2] = r + 4, !(r = b[r >> 2])) {
																	A = -1;
																	break e;
																}
																b[r >> 2] = b[e + 68 >> 2];
																break r;
															}
															if (A = 0, r = b[e >> 2], t = b[r + 4 >> 2], n = b[r + 8 >> 2], r = b[e + 4 >> 2], wr(e + 76 | 0, 0, w(4096 + ((t << 2) + (n << 4) | 0) | 0, r) + 168 | 0), !((0 | (a = w(r, n))) <= 0)) {
																if (t = (w(r, t + 1024 | 0) << 2) + e | 0, n = (r = a << 2) + (t = 244 + (t + r | 0) | 0) | 0, r = 0, a >>> 0 >= 4) for (u = -4 & a; b[(f = r << 2) + n >> 2] = -1042284544, b[t + f >> 2] = -1042284544, b[(o = 4 | f) + n >> 2] = -1042284544, b[t + o >> 2] = -1042284544, b[(o = 8 | f) + n >> 2] = -1042284544, b[t + o >> 2] = -1042284544, b[(f |= 12) + n >> 2] = -1042284544, b[t + f >> 2] = -1042284544, r = r + 4 | 0, (0 | u) != (0 | (s = s + 4 | 0)););
																if (a &= 3) for (; b[(f = r << 2) + n >> 2] = -1042284544, b[t + f >> 2] = -1042284544, r = r + 1 | 0, (0 | a) != (0 | (c = c + 1 | 0)););
															}
															b[e + 216 >> 2] = 0, b[e + 96 >> 2] = 0, b[e + 100 >> 2] = 0, b[e + 88 >> 2] = 256, b[e + 80 >> 2] = 2, b[e + 84 >> 2] = 1065353216;
															break e;
														}
														r = b[i + 12 >> 2], b[i + 12 >> 2] = r + 4, b[e + 48 >> 2] = b[r >> 2];
														break r;
													}
													if (r = b[i + 12 >> 2], b[i + 12 >> 2] = r + 4, A = 0, !(r = b[r >> 2])) break e;
													t = b[r + 4 >> 2], b[e + 120 >> 2] = b[r >> 2], b[e + 124 >> 2] = t, t = b[r + 60 >> 2], b[e + 176 >> 2] = b[r + 56 >> 2], b[e + 180 >> 2] = t, t = b[r + 52 >> 2], b[e + 168 >> 2] = b[r + 48 >> 2], b[e + 172 >> 2] = t, t = b[r + 44 >> 2], b[e + 160 >> 2] = b[r + 40 >> 2], b[e + 164 >> 2] = t, t = b[r + 36 >> 2], b[e + 152 >> 2] = b[r + 32 >> 2], b[e + 156 >> 2] = t, t = b[r + 28 >> 2], b[e + 144 >> 2] = b[r + 24 >> 2], b[e + 148 >> 2] = t, t = b[r + 20 >> 2], b[e + 136 >> 2] = b[r + 16 >> 2], b[e + 140 >> 2] = t, t = b[r + 12 >> 2], b[e + 128 >> 2] = b[r + 8 >> 2], b[e + 132 >> 2] = t;
													break e;
												}
												if (r = b[i + 12 >> 2], b[i + 12 >> 2] = r + 4, A = 0, !(r = b[r >> 2])) break e;
												t = b[r + 4 >> 2], b[e + 184 >> 2] = b[r >> 2], b[e + 188 >> 2] = t;
												break e;
											}
											if (r = b[i + 12 >> 2], b[i + 12 >> 2] = r + 4, !(r = b[r >> 2])) {
												A = -1;
												break e;
											}
											b[r >> 2] = b[e >> 2];
											break r;
										}
										if (r = b[i + 12 >> 2], b[i + 12 >> 2] = r + 4, !(r = b[r >> 2])) {
											A = -1;
											break e;
										}
										b[r >> 2] = b[e + 76 >> 2];
										break r;
									}
									r = b[i + 12 >> 2], b[i + 12 >> 2] = r + 4, b[e + 64 >> 2] = b[r >> 2];
									break r;
								}
								r = b[i + 12 >> 2], b[i + 12 >> 2] = r + 4, b[e + 236 >> 2] = b[r >> 2];
							}
							A = 0;
						}
						return S = i + 16 | 0, A;
					}
					function he(e, r, A, i, t) {
						var f, n = 0, a = 0, o = P(0), s = P(0), c = P(0), u = 0, k = P(0), g = 0, v = 0, h = 0, w = P(0), p = 0, m = 0, B = 0, C = 0, Q = 0, D = P(0), y = 0, I = 0, E = 0, z = P(0), Z = 0, G = 0, N = 0;
						f = n = S - 16 | 0, S = n;
						e: {
							r: {
								A: {
									if ((0 | A) > 0) {
										if ((0 | i) <= 0) break A;
										if (S = n = C = n - (15 + (-4 & A) & -16) | 0, S = n = u = n - (15 + (-4 & (p = A + i | 0)) & -16) | 0, Q = A >>> 2 | 0, S = I = n - (15 + ((E = i >>> 1 | 0) << 2) & -16) | 0, !(A >>> 0 < 4)) {
											if (m = 3 & (n = Q >>> 0 <= 1 ? 1 : Q), n - 1 >>> 0 >= 3) for (v = 1073741820 & n; d[C + (a << 2) >> 2] = d[(a << 3) + e >> 2], d[C + ((n = 1 | a) << 2) >> 2] = d[(n << 3) + e >> 2], d[C + ((n = 2 | a) << 2) >> 2] = d[(n << 3) + e >> 2], d[C + ((n = 3 | a) << 2) >> 2] = d[(n << 3) + e >> 2], a = a + 4 | 0, (0 | v) != (0 | (h = h + 4 | 0)););
											if (m) for (; d[C + (a << 2) >> 2] = d[(a << 3) + e >> 2], a = a + 1 | 0, (0 | m) != (0 | (B = B + 1 | 0)););
										}
										if (!(p >>> 0 < 4)) {
											if (m = 3 & (n = (n = p >>> 2 | 0) >>> 0 <= 1 ? 1 : n), B = 0, a = 0, n - 1 >>> 0 >= 3) for (v = 1073741820 & n, h = 0; d[u + (a << 2) >> 2] = d[(a << 3) + r >> 2], d[u + ((n = 1 | a) << 2) >> 2] = d[(n << 3) + r >> 2], d[u + ((n = 2 | a) << 2) >> 2] = d[(n << 3) + r >> 2], d[u + ((n = 3 | a) << 2) >> 2] = d[(n << 3) + r >> 2], a = a + 4 | 0, (0 | v) != (0 | (h = h + 4 | 0)););
											if (m) for (; d[u + (a << 2) >> 2] = d[(a << 3) + r >> 2], a = a + 1 | 0, (0 | m) != (0 | (B = B + 1 | 0)););
										}
										if (Fe(C, u, I, Q, m = i >>> 2 | 0), b[f + 4 >> 2] = 1, a = 0, b[f + 8 >> 2] = 0, o = P(1), A >>> 0 < 4) break e;
										if (v = 3 & Q, Q - 1 >>> 0 < 3) break r;
										for (n = 1073741820 & Q, h = 0; s = d[u + (12 | (p = a << 2)) >> 2], c = P(s * s), s = d[u + (8 | p) >> 2], D = P(s * s), s = d[u + (4 | p) >> 2], z = P(s * s), s = d[u + p >> 2], o = P(c + P(D + P(z + P(P(s * s) + o)))), a = a + 4 | 0, (0 | n) != (0 | (h = h + 4 | 0)););
										break r;
									}
									Cr(8956, 3729, 311), l();
								}
								Cr(9025, 3729, 312), l();
							}
							if (v) for (n = 0; s = d[u + (a << 2) >> 2], o = P(P(s * s) + o), a = a + 1 | 0, (0 | v) != (0 | (n = n + 1 | 0)););
						}
						if (i >>> 0 >= 4) for (D = P(-1), n = 0, a = 0, s = P(-1); (c = d[(v = a << 2) + I >> 2]) > P(0) && (c = P(c * P(9999999960041972e-28)), c = P(c * c), P(w * c) > P(s * o) && (h = f + 4 | 0, P(k * c) > P(D * o) ? (b[f + 4 >> 2] = n, h = f + 8 | 0, n = a, s = D, D = c, w = k, k = o) : (s = c, w = o), b[h >> 2] = a)), c = o, o = d[u + (a + Q << 2) >> 2], z = P(o * o), o = d[u + v >> 2], o = (o = P(c + P(z - P(o * o)))) < P(1) ? P(1) : o, (0 | m) != (0 | (a = a + 1 | 0)););
						if (i >>> 0 <= 1) y = A >>> 1 | 0;
						else for (h = E >>> 0 <= 1 ? 1 : E, Q = b[f + 4 >> 2] << 1, C = b[f + 8 >> 2] << 1, p = 2147483644 & (y = A >>> 1 | 0), N = 3 & y, m = y - 1 >>> 0 < 3;;) {
							if (b[(a = (v = Z << 2) + I | 0) >> 2] = 0, !(((n = Z - C | 0) ^ (u = n >> 31)) - u >>> 0 >= 3 && ((n = Z - Q | 0) ^ (u = n >> 31)) - u >>> 0 > 2)) {
								if (o = P(0), !(A >>> 0 < 2)) {
									if (G = r + v | 0, B = 0, g = 0, v = 0, !m) for (; s = P(d[(n = 12 | (u = g << 2)) + e >> 2] * d[n + G >> 2]), k = P(d[(n = 8 | u) + e >> 2] * d[n + G >> 2]), o = P(s + P(k + P(P(d[(n = 4 | u) + e >> 2] * d[n + G >> 2]) + P(P(d[e + u >> 2] * d[u + G >> 2]) + o)))), g = g + 4 | 0, (0 | p) != (0 | (v = v + 4 | 0)););
									if (N) for (; o = P(P(d[(n = g << 2) + e >> 2] * d[n + G >> 2]) + o), g = g + 1 | 0, (0 | N) != (0 | (B = B + 1 | 0)););
								}
								d[a >> 2] = o < P(-1) ? P(-1) : o;
							}
							if ((0 | h) == (0 | (Z = Z + 1 | 0))) break;
						}
						if (g = 0, b[f + 8 >> 2] = 0, o = P(1), !(A >>> 0 < 2)) {
							if (y - 1 >>> 0 >= 3) for (e = 2147483644 & y, a = 0; k = d[(12 | (A = g << 2)) + r >> 2], s = P(k * k), k = d[(8 | A) + r >> 2], c = P(k * k), k = d[(4 | A) + r >> 2], w = P(k * k), k = d[r + A >> 2], o = P(s + P(c + P(w + P(P(k * k) + o)))), g = g + 4 | 0, (0 | e) != (0 | (a = a + 4 | 0)););
							if (A = 3 & y) for (e = 0; k = d[(g << 2) + r >> 2], o = P(P(k * k) + o), g = g + 1 | 0, (0 | A) != (0 | (e = e + 1 | 0)););
						}
						if (n = 0, i >>> 0 < 2) g = 0;
						else {
							for (D = P(-1), k = P(0), g = 0, w = P(0), s = P(-1); (c = d[(e = g << 2) + I >> 2]) > P(0) && (c = P(c * P(9999999960041972e-28)), c = P(c * c), P(w * c) > P(s * o) && (a = f + 4 | 0, P(k * c) > P(D * o) ? (a = f + 8 | 0, s = D, D = c, w = k, k = o) : (s = c, w = o), b[a >> 2] = g)), c = o, o = d[(g + y << 2) + r >> 2], z = P(o * o), o = d[e + r >> 2], o = (o = P(c + P(z - P(o * o)))) < P(1) ? P(1) : o, (0 | E) != (0 | (g = g + 1 | 0)););
							(0 | (g = b[f + 8 >> 2])) <= 0 | (E - 1 | 0) <= (0 | g) || (n = -1, s = d[4 + (e = (g << 2) + I | 0) >> 2], w = d[e - 4 >> 2], k = d[e >> 2], P(s - w) > P(P(k - w) * P(.699999988079071)) || (n = P(w - s) > P(P(k - s) * P(.699999988079071))));
						}
						b[t >> 2] = (g << 1) + n, S = f + 16 | 0;
					}
					function we(e, r, A, i, t, f) {
						var n = P(0), a = P(0), o = P(0), s = P(0), c = 0, u = 0, l = P(0), k = P(0), g = 0, v = 0, h = 0, p = P(0), m = 0, B = 0, C = 0, Q = 0, D = 0, y = 0, I = 0, E = 0, z = 0, Z = 0, G = 0, N = 0, W = 0, M = 0, T = 0;
						if (!(!f | t << 1 >= (0 | r))) {
							if (o = P(P(0 | r) / P(w(b[39196 + (f << 2) >> 2], t) + r | 0)), o = P(P(o * o) * P(.5)), W = se(+P(o * P(1.5707963705062866))), M = se(+P(P(P(1) - o) * P(1.5707963705062866))), f = 0, i << 3 <= (0 | r)) for (h = i >> 2, t = 1; f = t, g = w(i, t), (h + w(g, t = t + 1 | 0) | 0) < (0 | r););
							if (!((0 | i) <= 0)) for (Q = (v = (r >>> 0) / (i >>> 0) | 0) - 4 | 0, m = 1 & v, h = v - 3 | 0, D = v - 2 | 0, y = -2 & (r = v - 1 | 0), I = 1 & r, E = -2 & (B = v - f | 0), z = 1 & B, Z = (-1 ^ f) + v | 0, G = (g = ~(f << 1) + v | 0) - 1 | 0, o = P(W), l = P(-o), s = P(M), k = P(-s), T = (0 | A) >= 0;;) {
								c = w(v, C);
								e: if (T) {
									if (A = (c << 2) + e | 0, !((0 | v) < 2)) {
										if (a = d[A >> 2], r = 0, t = A, D) for (; n = d[t + 4 >> 2], d[t >> 2] = P(o * a) + P(n * s), p = d[t + 8 >> 2], n = P(P(o * n) + P(a * k)), a = P(P(o * p) + P(n * k)), d[t + 8 >> 2] = a, d[t + 4 >> 2] = P(o * n) + P(p * s), t = t + 8 | 0, (0 | y) != (0 | (r = r + 2 | 0)););
										I && (n = d[t + 4 >> 2], d[t >> 2] = P(o * a) + P(n * s), d[t + 4 >> 2] = P(o * n) + P(a * k));
									}
									if (!((0 | h) < 0) && (t = A + (h << 2) | 0, m ? (a = d[t + 4 >> 2], n = d[t >> 2], d[t + 4 >> 2] = P(o * a) + P(n * k), d[t >> 2] = P(o * n) + P(a * s), t = t - 4 | 0, r = Q) : r = h, h)) for (; a = d[t + 4 >> 2], n = d[t >> 2], d[t + 4 >> 2] = P(o * a) + P(n * k), a = P(P(o * n) + P(a * s)), n = d[(c = t - 4 | 0) >> 2], d[t >> 2] = P(o * a) + P(n * k), d[c >> 2] = P(o * n) + P(a * s), t = t - 8 | 0, c = 1 != (0 | r), r = r - 2 | 0, c;);
									if (f) {
										if (!((0 | B) <= 0)) {
											if (r = 0, t = A, Z) for (; a = d[(u = (c = f << 2) + t | 0) >> 2], n = d[t >> 2], d[u >> 2] = P(s * a) + P(n * l), d[t >> 2] = P(s * n) + P(a * o), a = d[(c = c + (t + 4 | 0) | 0) >> 2], n = d[t + 4 >> 2], d[c >> 2] = P(s * a) + P(n * l), d[t + 4 >> 2] = P(s * n) + P(a * o), t = t + 8 | 0, (0 | E) != (0 | (r = r + 2 | 0)););
											z && (a = d[(r = (f << 2) + t | 0) >> 2], n = d[t >> 2], d[r >> 2] = P(s * a) + P(n * l), d[t >> 2] = P(s * n) + P(a * o));
										}
										if (!((0 | g) < 0) && (t = A + (g << 2) | 0, m ? (a = d[(r = (f << 2) + t | 0) >> 2], n = d[t >> 2], d[r >> 2] = P(s * a) + P(n * l), d[t >> 2] = P(s * n) + P(a * o), t = t - 4 | 0, r = G) : r = g, g)) for (; a = d[(c = (A = f << 2) + t | 0) >> 2], n = d[t >> 2], d[c >> 2] = P(s * a) + P(n * l), d[t >> 2] = P(s * n) + P(a * o), a = d[(c = (u = A) + (A = t - 4 | 0) | 0) >> 2], n = d[A >> 2], d[c >> 2] = P(s * a) + P(n * l), d[A >> 2] = P(s * n) + P(a * o), t = t - 8 | 0, A = 1 != (0 | r), r = r - 2 | 0, A;);
									}
								} else {
									if (f) {
										if (A = (c << 2) + e | 0, !((0 | B) <= 0)) {
											if (r = 0, t = A, Z) for (; a = d[(N = (u = f << 2) + t | 0) >> 2], n = d[t >> 2], d[N >> 2] = P(s * a) + P(n * o), d[t >> 2] = P(s * n) + P(a * l), a = d[(u = u + (t + 4 | 0) | 0) >> 2], n = d[t + 4 >> 2], d[u >> 2] = P(s * a) + P(n * o), d[t + 4 >> 2] = P(s * n) + P(a * l), t = t + 8 | 0, (0 | E) != (0 | (r = r + 2 | 0)););
											z && (a = d[(r = (f << 2) + t | 0) >> 2], n = d[t >> 2], d[r >> 2] = P(s * a) + P(n * o), d[t >> 2] = P(s * n) + P(a * l));
										}
										if (!((0 | g) < 0) && (t = A + (g << 2) | 0, m ? (a = d[(r = (f << 2) + t | 0) >> 2], n = d[t >> 2], d[r >> 2] = P(s * a) + P(n * o), d[t >> 2] = P(s * n) + P(a * l), t = t - 4 | 0, r = G) : r = g, g)) for (; a = d[(u = (A = f << 2) + t | 0) >> 2], n = d[t >> 2], d[u >> 2] = P(s * a) + P(n * o), d[t >> 2] = P(s * n) + P(a * l), a = d[(u = (u = A) + (A = t - 4 | 0) | 0) >> 2], n = d[A >> 2], d[u >> 2] = P(s * a) + P(n * o), d[A >> 2] = P(s * n) + P(a * l), t = t - 8 | 0, A = 1 != (0 | r), r = r - 2 | 0, A;);
									}
									if (A = (c << 2) + e | 0, !((0 | v) < 2)) {
										if (a = d[A >> 2], r = 0, t = A, D) for (; n = d[t + 4 >> 2], d[t >> 2] = P(o * a) + P(n * k), p = d[t + 8 >> 2], n = P(P(o * n) + P(a * s)), a = P(P(o * p) + P(n * s)), d[t + 8 >> 2] = a, d[t + 4 >> 2] = P(o * n) + P(p * k), t = t + 8 | 0, (0 | y) != (0 | (r = r + 2 | 0)););
										I && (n = d[t + 4 >> 2], d[t >> 2] = P(o * a) + P(n * k), d[t + 4 >> 2] = P(o * n) + P(a * s));
									}
									if ((0 | h) < 0) break e;
									if (t = A + (h << 2) | 0, m ? (a = d[t + 4 >> 2], n = d[t >> 2], d[t + 4 >> 2] = P(o * a) + P(n * s), d[t >> 2] = P(o * n) + P(a * k), t = t - 4 | 0, r = Q) : r = h, !h) break e;
									for (; a = d[t + 4 >> 2], n = d[t >> 2], d[t + 4 >> 2] = P(o * a) + P(n * s), a = P(P(o * n) + P(a * k)), n = d[(A = t - 4 | 0) >> 2], d[t >> 2] = P(o * a) + P(n * s), d[A >> 2] = P(o * n) + P(a * k), t = t - 8 | 0, A = 1 == (0 | r), r = r - 2 | 0, !A;);
								}
								if ((0 | (C = C + 1 | 0)) == (0 | i)) break;
							}
						}
					}
					function Pe(e, r, A, i, t, f, n, o) {
						var s, c, u, l, k, g, v = 0, h = 0, p = 0, m = 0, B = 0, C = 0, Q = 0, D = P(0), y = 0, I = 0, E = 0, z = P(0), Z = 0, G = 0, N = 0, W = 0, M = 0, T = 0, F = 0, H = P(0), L = P(0), j = 0, R = 0, V = 0, X = P(0), x = 0, Y = 0, O = 0;
						for (j = b[e + 44 >> 2], c = b[e + 4 >> 2], r ? n = b[e + 36 >> 2] : (j <<= n, r = 1, n = b[e + 36 >> 2] - n | 0), u = n, k = (0 | f) <= 1 ? 1 : f, l = e - -64 | 0, g = c + (s = w(r, j)) | 0;;) {
							if ((0 | r) > 0) for (x = w(s, R), Y = (w(R, g) << 2) + A | 0, n = 0;;) {
								if (y = (w(n, j) << 2) + Y | 0, V = (n + x << 2) + i | 0, M = b[e + 60 >> 2], T = 0, O = h = S, B = l + (u << 2) | 0, Z = b[l + 24 >> 2], C = b[l >> 2], !((0 | u) <= 0)) {
									if (u >>> 0 >= 8) for (p = -8 & u, v = 0; Z = (N = (((((((C << 1 & -4) + Z | 0) + (-4 & C) | 0) + (C >> 3 << 2) | 0) + (C >> 4 << 2) | 0) + (C >> 5 << 2) | 0) + (C >> 6 << 2) | 0) + (C >> 7 << 2) | 0) + ((C >>= 8) << 2) | 0, (0 | p) != (0 | (v = v + 8 | 0)););
									if (p = 7 & u) for (v = 0; Z = ((C >>= 1) << 2) + Z | 0, (0 | p) != (0 | (v = v + 1 | 0)););
								}
								if (N = b[B + 8 >> 2], Q = ((m = y + ((v = c >> 1) << 2) | 0) + (p = (W = C >> 1) << 2) | 0) - 4 | 0, S = p = h - (p + 15 & -16) | 0, F = c + 3 >> 2, S = G = p - (15 + ((I = C >> 2) << 3) & -16) | 0, (0 | c) <= 0) h = 0, v = p;
								else for (h = (0 | F) <= 1 ? 1 : F, y = (E = (v << 2) + M | 0) - 4 | 0, B = 0 - W << 2, v = p; z = d[y >> 2], D = d[E >> 2], d[v >> 2] = P(z * d[(W << 2) + m >> 2]) + P(D * d[Q >> 2]), d[v + 4 >> 2] = P(D * d[m >> 2]) - P(z * d[Q + B >> 2]), y = y - 8 | 0, E = E + 8 | 0, Q = Q - 8 | 0, m = m + 8 | 0, v = v + 8 | 0, (0 | (T = T + 1 | 0)) != (0 | h););
								if (X = d[N + 4 >> 2], (0 | (B = I - F | 0)) > (0 | h)) {
									if (T = ((-1 ^ h) + I | 0) - F | 0, y = I - (h + F | 0) & 3) for (E = 0; d[v >> 2] = d[Q >> 2], d[v + 4 >> 2] = d[m >> 2], h = h + 1 | 0, Q = Q - 8 | 0, m = m + 8 | 0, v = v + 8 | 0, (0 | y) != (0 | (E = E + 1 | 0)););
									if (T >>> 0 > 2) for (; d[v >> 2] = d[Q >> 2], d[v + 4 >> 2] = d[m >> 2], d[v + 8 >> 2] = d[Q - 8 >> 2], d[v + 12 >> 2] = d[m + 8 >> 2], d[v + 16 >> 2] = d[Q - 16 >> 2], d[v + 20 >> 2] = d[m + 16 >> 2], d[v + 24 >> 2] = d[Q - 24 >> 2], d[v + 28 >> 2] = d[m + 24 >> 2], Q = Q - 32 | 0, m = m + 32 | 0, v = v + 32 | 0, (0 | B) > (0 | (h = h + 4 | 0)););
									h = B;
								}
								if ((0 | h) < (0 | I)) for (E = ((c << 2) + M | 0) - 4 | 0, B = 0 - W << 2; z = d[E >> 2], D = d[M >> 2], d[v >> 2] = P(z * d[Q >> 2]) - P(D * d[m + B >> 2]), d[v + 4 >> 2] = P(z * d[m >> 2]) + P(D * d[(W << 2) + Q >> 2]), E = E - 8 | 0, M = M + 8 | 0, Q = Q - 8 | 0, m = m + 8 | 0, v = v + 8 | 0, (0 | I) != (0 | (h = h + 1 | 0)););
								if ((0 | C) <= 3) be(N, G);
								else {
									for (h = (0 | I) <= 1 ? 1 : I, v = 0; B = (a[b[N + 44 >> 2] + (v << 1) >> 1] << 3) + G | 0, H = d[p + 4 >> 2], L = d[(v << 2) + Z >> 2], z = d[(v + I << 2) + Z >> 2], D = d[p >> 2], d[B + 4 >> 2] = X * P(P(H * L) + P(z * D)), d[B >> 2] = X * P(P(D * L) - P(z * H)), p = p + 8 | 0, (0 | h) != (0 | (v = v + 1 | 0)););
									if (be(N, G), (0 | C) >= 4) for (h = (0 | I) <= 1 ? 1 : I, v = 0, m = (w(W - 1 | 0, r) << 2) + V | 0, p = 0 - (B = r << 1) << 2; H = d[G + 4 >> 2], L = d[(v + I << 2) + Z >> 2], z = d[(v << 2) + Z >> 2], D = d[G >> 2], d[V >> 2] = P(H * L) - P(z * D), d[m >> 2] = P(D * L) + P(H * z), G = G + 8 | 0, m = m + p | 0, V = (B << 2) + V | 0, (0 | h) != (0 | (v = v + 1 | 0)););
								}
								if (S = O, (0 | (n = n + 1 | 0)) == (0 | r)) break;
							}
							if ((0 | k) == (0 | (R = R + 1 | 0))) break;
						}
						if (!(1 != (0 | t) | 2 != (0 | f) | (0 | s) <= 0)) {
							if (n = 0, 1 != (0 | s)) for (f = -2 & s, r = 0; d[(e = (n << 2) + i | 0) >> 2] = P(d[e >> 2] * P(.5)) + P(d[(n + s << 2) + i >> 2] * P(.5)), d[(e = ((A = 1 | n) << 2) + i | 0) >> 2] = P(d[e >> 2] * P(.5)) + P(d[(A + s << 2) + i >> 2] * P(.5)), n = n + 2 | 0, (0 | f) != (0 | (r = r + 2 | 0)););
							1 & s && (d[(e = (n << 2) + i | 0) >> 2] = P(d[e >> 2] * P(.5)) + P(d[(n + s << 2) + i >> 2] * P(.5)));
						}
						if (1 != (0 | o)) for (B = (0 | t) <= 1 ? 1 : t, v = -4 & (y = (0 | s) / (0 | o) | 0), h = 3 & y, A = s - y << 2, D = P(0 | o), r = y >>> 0 < 4, p = 0;;) {
							if (o = w(p, s), !((0 | y) <= 0)) {
								if (t = 0, n = 0, f = 0, !r) for (; d[(e = (n + o << 2) + i | 0) >> 2] = d[e >> 2] * D, d[(e = (o + (1 | n) << 2) + i | 0) >> 2] = d[e >> 2] * D, d[(e = (o + (2 | n) << 2) + i | 0) >> 2] = d[e >> 2] * D, d[(e = (o + (3 | n) << 2) + i | 0) >> 2] = d[e >> 2] * D, n = n + 4 | 0, (0 | v) != (0 | (f = f + 4 | 0)););
								if (h) for (; d[(e = (n + o << 2) + i | 0) >> 2] = d[e >> 2] * D, n = n + 1 | 0, (0 | h) != (0 | (t = t + 1 | 0)););
							}
							if (wr((o + y << 2) + i | 0, 0, A), (0 | B) == (0 | (p = p + 1 | 0))) break;
						}
					}
					function pe(e, r, A, i, t, f, n, a, o, s, c) {
						var u, l, k, g = P(0), v = P(0), h = 0, w = 0, p = P(0), m = 0, B = P(0), C = P(0), D = 0, y = 0, I = 0, E = 0;
						S = u = S - 32 | 0, b[u + 24 >> 2] = c, b[u + 28 >> 2] = t, l = b[e + 28 >> 2], k = b[e >> 2];
						e: if (1 != (0 | i)) {
							ne(e, u, r, A, i, u + 28 | 0, f, f, a, 1, u + 24 | 0), g = P(P(b[u + 8 >> 2]) * P(30517578125e-15)), B = P(P(b[u + 4 >> 2]) * P(30517578125e-15)), w = b[u + 20 >> 2], m = b[u + 16 >> 2], I = b[u >> 2];
							r: if (2 != (0 | i)) h = b[u + 28 >> 2], t = b[u + 12 >> 2], c = b[e + 32 >> 2] - w | 0, b[e + 32 >> 2] = c, D = b[u + 24 >> 2], t = (0 | (t = (w = h) - (h = (0 | (t = (0 | (t = (h - t | 0) / 2 | 0)) > (0 | h) ? h : t)) > 0 ? t : 0) | 0)) <= (0 | h) ? (o = ke(e, r, i, h, f, n, a, o, P(1), s, D)) | ke(e, A, i, (n = t) + ((0 | (t = h + (b[e + 32 >> 2] - c | 0) | 0)) > 24 && m ? t - 24 | 0 : 0) | 0, f, 0, a, 0, g, 0, D >> f) : (w = ke(e, A, i, t, f, 0, a, 0, g, 0, D >> f)) | ke(e, r, i, h + ((0 | (t = t + (b[e + 32 >> 2] - c | 0) | 0)) > 24 && 16384 != (0 | m) ? t - 24 | 0 : 0) | 0, f, n, a, o, P(1), s, D);
							else {
								if (E = b[u + 28 >> 2], h = (D = -16385 & m) ? -8 : 0, b[e + 32 >> 2] = b[e + 32 >> 2] + (h - w | 0), w = (t = (0 | m) > 8192) ? r : A, m = t ? A : r, t = h + E | 0, D && (k ? qr(l, y = P(P(d[m >> 2] * d[w + 4 >> 2]) - P(d[w >> 2] * d[m + 4 >> 2])) < P(0), 1) : y = aA(l, 1)), t = ke(e, m, 2, t, f, n, a, o, P(1), s, c), f = y << 1, d[w >> 2] = d[m + 4 >> 2] * P(f - 1 | 0), d[w + 4 >> 2] = d[m >> 2] * P(1 - f | 0), !b[e + 4 >> 2]) break r;
								d[r >> 2] = B * d[r >> 2], d[r + 4 >> 2] = B * d[r + 4 >> 2], v = P(g * d[A >> 2]), d[A >> 2] = v, d[A + 4 >> 2] = g * d[A + 4 >> 2], g = d[r >> 2], d[r >> 2] = g - v, d[A >> 2] = g + d[A >> 2], g = d[r + 4 >> 2], d[r + 4 >> 2] = g - d[A + 4 >> 2], d[A + 4 >> 2] = g + d[A + 4 >> 2];
							}
							if (b[e + 4 >> 2]) {
								if (2 != (0 | i)) {
									if (!((0 | i) <= 0)) {
										if (a = 1 & i, 1 != (0 | i)) for (n = -2 & i, e = 0, o = 0; v = d[(f = 4 | (s = e << 2)) + A >> 2], g = d[A + s >> 2], p = P(P(v * d[r + f >> 2]) + P(P(g * d[r + s >> 2]) + p)), C = P(P(v * v) + P(P(g * g) + C)), e = e + 2 | 0, (0 | n) != (0 | (o = o + 2 | 0)););
										else e = 0;
										a && (g = d[(e <<= 2) + A >> 2], p = P(P(g * d[e + r >> 2]) + p), C = P(P(g * g) + C));
									}
									if (g = P(B * p), p = P(g + g), g = P(P(B * B) + C), (v = P(p + g)) < P(.0006000000284984708) || (g = P(g - p)) < P(.0006000000284984708)) Ke(A, r, i << 2);
									else {
										if ((0 | i) <= 0) break e;
										if (C = P(P(1) / P(Q(v))), p = P(P(1) / P(Q(g))), e = 0, 1 != (0 | i)) for (a = -2 & i, o = 0; v = P(B * d[(f = (n = e << 2) + r | 0) >> 2]), s = f, g = d[(f = A + n | 0) >> 2], d[s >> 2] = p * P(v - g), d[f >> 2] = C * P(v + g), v = P(B * d[(f = (n |= 4) + r | 0) >> 2]), s = f, g = d[(f = A + n | 0) >> 2], d[s >> 2] = p * P(v - g), d[f >> 2] = C * P(v + g), e = e + 2 | 0, (0 | a) != (0 | (o = o + 2 | 0)););
										1 & i && (v = P(B * d[(e = (f = r) + (r = e << 2) | 0) >> 2]), f = e, g = d[(e = r + A | 0) >> 2], d[f >> 2] = p * P(v - g), d[e >> 2] = C * P(v + g));
									}
								}
								if (!(!I | (0 | i) <= 0)) {
									if (a = 3 & i, f = 0, r = 0, i >>> 0 >= 4) for (n = -4 & i, i = 0; d[(e = (o = r << 2) + A | 0) >> 2] = -d[e >> 2], d[(e = (4 | o) + A | 0) >> 2] = -d[e >> 2], d[(e = (8 | o) + A | 0) >> 2] = -d[e >> 2], d[(e = (12 | o) + A | 0) >> 2] = -d[e >> 2], r = r + 4 | 0, (0 | n) != (0 | (i = i + 4 | 0)););
									if (a) for (; d[(e = (r << 2) + A | 0) >> 2] = -d[e >> 2], r = r + 1 | 0, (0 | a) != (0 | (f = f + 1 | 0)););
								}
							}
						} else {
							if (f = 0, (0 | (i = b[e + 32 >> 2])) >= 8 && (k ? qr(l, f = d[r >> 2] < P(0), 1) : f = aA(l, 1), i = b[e + 32 >> 2] - 8 | 0, b[e + 32 >> 2] = i), (t = b[e + 4 >> 2]) && (d[r >> 2] = P(f ? -1 : 1)), A && (f = 0, (0 | i) >= 8 && (k ? qr(l, f = d[A >> 2] < P(0), 1) : f = aA(l, 1), b[e + 32 >> 2] = b[e + 32 >> 2] - 8, t = b[e + 4 >> 2]), t && (d[A >> 2] = P(f ? -1 : 1))), t = 1, !o) break e;
							d[o >> 2] = d[r >> 2];
						}
						return S = u + 32 | 0, t;
					}
					function me(e, r, A, i, t) {
						var f, o = 0, s = 0, c = 0, u = 0, v = 0, d = 0, h = 0, P = 0, p = 0, m = 0, B = 0, C = 0;
						S = f = S - 160 | 0, p = 8, s = Fr(e, w(A >> 1, 9) + 17616 | 0, 8);
						e: {
							r: {
								if ((-16 & t) < (0 | t)) {
									if (120 == (0 | t)) break r;
									Cr(9621, 3478, 59), l();
								}
								if ((0 | t) < 16) break e;
								p = t >> 4;
							}
							for (s = w(s, 18) + 17248 | 0;;) {
								if (b[(v = (u = o << 2) + f | 0) >> 2] = 0, d = 0, 17 == (0 | (c = Fr(e, s, 8)))) {
									for (; 17 == (0 | (c = Fr(e, (10 == (0 | (d = d + 1 | 0))) + 17410 | 0, 8))););
									b[v >> 2] = d;
								}
								if (b[u + (f + 80 | 0) >> 2] = c, (0 | p) == (0 | (o = o + 1 | 0))) break;
							}
							for (d = 0; o = (d << 16 >> 11) + r | 0, (0 | (s = b[(f + 80 | 0) + (d << 2) >> 2])) > 0 ? (u = 0, v = 0, m = 0, h = 0, (0 | s) <= 0 || (h = (c = s) - (s = Fr(e, k[s + 18320 | 0] + 18160 | 0, 8)) | 0, s << 16 <= 0 || (u = (c = 65535 & s) - (s = Fr(e, k[c + 18320 | 0] + 18e3 | 0, 8)) | 0, !(s << 16 > 0))) ? (a[o >> 1] = 0, a[o + 2 >> 1] = 0, s = 0) : (P = s - (c = Fr(e, k[18320 + (65535 & s) | 0] + 17840 | 0, 8)) | 0, s = o, c = c << 16 > 0 ? c - (m = Fr(e, k[18320 + (65535 & c) | 0] + 17680 | 0, 8)) | 0 : 0, a[s + 2 >> 1] = c, a[o >> 1] = m, s = 0, P << 16 <= 0 || (s = P - (v = Fr(e, k[18320 + (65535 & P) | 0] + 17680 | 0, 8)) | 0)), a[o + 6 >> 1] = s, a[o + 4 >> 1] = v, c = 0, u << 16 <= 0 ? (a[o + 8 >> 1] = 0, a[o + 10 >> 1] = 0, s = 0) : (P = u - (v = Fr(e, k[18320 + (65535 & u) | 0] + 17840 | 0, 8)) | 0, u = 0, s = o, v = v << 16 > 0 ? v - (u = Fr(e, k[18320 + (65535 & v) | 0] + 17680 | 0, 8)) | 0 : 0, a[s + 10 >> 1] = v, a[o + 8 >> 1] = u, s = 0, P << 16 <= 0 || (s = P - (c = Fr(e, k[18320 + (65535 & P) | 0] + 17680 | 0, 8)) | 0)), a[o + 14 >> 1] = s, a[o + 12 >> 1] = c, c = 0, u = 0, h << 16 > 0 && (u = (u = 65535 & h) - (s = Fr(e, k[u + 18320 | 0] + 18e3 | 0, 8)) | 0, v = 0, s << 16 > 0) ? (h = s - (c = Fr(e, k[18320 + (65535 & s) | 0] + 17840 | 0, 8)) | 0, s = o, c = c << 16 > 0 ? c - (v = Fr(e, k[18320 + (65535 & c) | 0] + 17680 | 0, 8)) | 0 : 0, a[s + 18 >> 1] = c, a[o + 16 >> 1] = v, h << 16 <= 0 ? (c = 0, s = 0) : s = h - (c = Fr(e, k[18320 + (65535 & h) | 0] + 17680 | 0, 8)) | 0) : (a[o + 16 >> 1] = 0, a[o + 18 >> 1] = 0, s = 0), a[o + 22 >> 1] = s, a[o + 20 >> 1] = c, c = 0, u << 16 <= 0 ? (a[o + 24 >> 1] = 0, a[o + 26 >> 1] = 0, s = 0) : (h = u - (v = Fr(e, k[18320 + (65535 & u) | 0] + 17840 | 0, 8)) | 0, u = 0, s = o, v = v << 16 > 0 ? v - (u = Fr(e, k[18320 + (65535 & v) | 0] + 17680 | 0, 8)) | 0 : 0, a[s + 26 >> 1] = v, a[o + 24 >> 1] = u, s = 0, h << 16 <= 0 || (s = h - (c = Fr(e, k[18320 + (65535 & h) | 0] + 17680 | 0, 8)) | 0)), a[o + 30 >> 1] = s, a[o + 28 >> 1] = c) : (a[o >> 1] = 0, a[o + 2 >> 1] = 0, a[o + 4 >> 1] = 0, a[o + 6 >> 1] = 0, a[o + 24 >> 1] = 0, a[o + 26 >> 1] = 0, a[o + 28 >> 1] = 0, a[o + 30 >> 1] = 0, a[o + 16 >> 1] = 0, a[o + 18 >> 1] = 0, a[o + 20 >> 1] = 0, a[o + 22 >> 1] = 0, a[o + 8 >> 1] = 0, a[o + 10 >> 1] = 0, a[o + 12 >> 1] = 0, a[o + 14 >> 1] = 0), (0 | p) != (0 | (d = d + 1 | 0)););
							for (o = 0;;) {
								if ((0 | (s = b[(v = o << 2) + f >> 2])) > 0) {
									for (h = (o << 16 >> 11) + r | 0, u = 0;;) {
										for (d = g[(P = h + (u << 1) | 0) >> 1], c = 0; d = Fr(e, 16432, 8) + (d << 1) | 0, (0 | s) != (0 | (c = c + 1 | 0)););
										if (a[P >> 1] = d, 16 == (0 | (u = u + 1 | 0))) break;
									}
									b[(c = v + (f + 80 | 0) | 0) >> 2] = b[c >> 2] | s << 5;
								}
								if ((0 | p) == (0 | (o = o + 1 | 0))) break;
							}
						}
						if (s = f + 80 | 0, c = 0, S = o = S - 16 | 0, n[o + 15 | 0] = 0, (0 | t) >= 8) for (u = w((i << 16) + (A << 17) >> 16, 7) + 18352 | 0, t = t + 8 >>> 4 | 0;;) {
							if ((0 | (A = b[s + (c << 2) >> 2])) > 0) for (A &= 31, n[o + 14 | 0] = k[u + (A >>> 0 >= 6 ? 6 : A) | 0], A = 0; a[(i = (A << 1) + r | 0) >> 1] > 0 && (B = i, C = w((Fr(e, o + 14 | 0, 8) << 1) - 1 | 0, g[i >> 1]), a[B >> 1] = C), 16 != (0 | (A = A + 1 | 0)););
							if (r = r + 32 | 0, (0 | t) == (0 | (c = c + 1 | 0))) break;
						}
						S = o + 16 | 0, S = f + 160 | 0;
					}
					function Be(e) {
						var r = 0, A = 0, i = 0, t = 0, f = 0, n = 0, a = 0, o = 0, s = 0;
						e: if (e |= 0) {
							f = (i = e - 8 | 0) + (e = -8 & (r = b[e - 4 >> 2])) | 0;
							r: if (!(1 & r)) {
								if (!(3 & r)) break e;
								if ((i = i - (r = b[i >> 2]) | 0) >>> 0 < v[14989]) break e;
								if (e = e + r | 0, b[14990] == (0 | i)) {
									if (!(3 & ~(r = b[f + 4 >> 2]))) return b[14987] = e, b[f + 4 >> 2] = -2 & r, b[i + 4 >> 2] = 1 | e, void (b[e + i >> 2] = e);
								} else {
									if (r >>> 0 <= 255) {
										if (r = r >>> 3 | 0, (0 | (t = b[i + 12 >> 2])) == (0 | (A = b[i + 8 >> 2]))) {
											o = 59940, s = b[14985] & LA(r), b[o >> 2] = s;
											break r;
										}
										b[A + 12 >> 2] = t, b[t + 8 >> 2] = A;
										break r;
									}
									if (a = b[i + 24 >> 2], (0 | i) == (0 | (r = b[i + 12 >> 2]))) if ((A = b[(t = i + 20 | 0) >> 2]) || (A = b[(t = i + 16 | 0) >> 2])) {
										for (; n = t, (A = b[(t = (r = A) + 20 | 0) >> 2]) || (t = r + 16 | 0, A = b[r + 16 >> 2]););
										b[n >> 2] = 0;
									} else r = 0;
									else A = b[i + 8 >> 2], b[A + 12 >> 2] = r, b[r + 8 >> 2] = A;
									if (!a) break r;
									t = b[i + 28 >> 2];
									A: {
										if (b[(A = 60244 + (t << 2) | 0) >> 2] == (0 | i)) {
											if (b[A >> 2] = r, r) break A;
											o = 59944, s = b[14986] & LA(t), b[o >> 2] = s;
											break r;
										}
										if (b[a + (b[a + 16 >> 2] == (0 | i) ? 16 : 20) >> 2] = r, !r) break r;
									}
									if (b[r + 24 >> 2] = a, (A = b[i + 16 >> 2]) && (b[r + 16 >> 2] = A, b[A + 24 >> 2] = r), !(A = b[i + 20 >> 2])) break r;
									b[r + 20 >> 2] = A, b[A + 24 >> 2] = r;
								}
							}
							if (!(i >>> 0 >= f >>> 0) && 1 & (r = b[f + 4 >> 2])) {
								r: {
									if (!(2 & r)) {
										if (b[14991] == (0 | f)) {
											if (b[14991] = i, e = b[14988] + e | 0, b[14988] = e, b[i + 4 >> 2] = 1 | e, b[14990] != (0 | i)) break e;
											b[14987] = 0, b[14990] = 0;
											return;
										}
										if (b[14990] == (0 | f)) return b[14990] = i, e = b[14987] + e | 0, b[14987] = e, b[i + 4 >> 2] = 1 | e, void (b[e + i >> 2] = e);
										e = (-8 & r) + e | 0;
										A: if (r >>> 0 <= 255) {
											if (r = r >>> 3 | 0, (0 | (t = b[f + 12 >> 2])) == (0 | (A = b[f + 8 >> 2]))) {
												o = 59940, s = b[14985] & LA(r), b[o >> 2] = s;
												break A;
											}
											b[A + 12 >> 2] = t, b[t + 8 >> 2] = A;
										} else {
											if (a = b[f + 24 >> 2], (0 | f) == (0 | (r = b[f + 12 >> 2]))) if ((A = b[(t = f + 20 | 0) >> 2]) || (A = b[(t = f + 16 | 0) >> 2])) {
												for (; n = t, (A = b[(t = (r = A) + 20 | 0) >> 2]) || (t = r + 16 | 0, A = b[r + 16 >> 2]););
												b[n >> 2] = 0;
											} else r = 0;
											else A = b[f + 8 >> 2], b[A + 12 >> 2] = r, b[r + 8 >> 2] = A;
											if (a) {
												t = b[f + 28 >> 2];
												i: {
													if (b[(A = 60244 + (t << 2) | 0) >> 2] == (0 | f)) {
														if (b[A >> 2] = r, r) break i;
														o = 59944, s = b[14986] & LA(t), b[o >> 2] = s;
														break A;
													}
													if (b[a + (b[a + 16 >> 2] == (0 | f) ? 16 : 20) >> 2] = r, !r) break A;
												}
												b[r + 24 >> 2] = a, (A = b[f + 16 >> 2]) && (b[r + 16 >> 2] = A, b[A + 24 >> 2] = r), (A = b[f + 20 >> 2]) && (b[r + 20 >> 2] = A, b[A + 24 >> 2] = r);
											}
										}
										if (b[i + 4 >> 2] = 1 | e, b[e + i >> 2] = e, b[14990] != (0 | i)) break r;
										b[14987] = e;
										return;
									}
									b[f + 4 >> 2] = -2 & r, b[i + 4 >> 2] = 1 | e, b[e + i >> 2] = e;
								}
								if (e >>> 0 <= 255) return r = 59980 + (-8 & e) | 0, (A = b[14985]) & (e = 1 << (e >>> 3)) ? e = b[r + 8 >> 2] : (b[14985] = e | A, e = r), b[r + 8 >> 2] = i, b[e + 12 >> 2] = i, b[i + 12 >> 2] = r, void (b[i + 8 >> 2] = e);
								t = 31, e >>> 0 <= 16777215 && (t = 62 + ((e >>> 38 - (r = m(e >>> 8 | 0)) & 1) - (r << 1) | 0) | 0), b[i + 28 >> 2] = t, b[i + 16 >> 2] = 0, b[i + 20 >> 2] = 0, n = 60244 + (t << 2) | 0;
								r: {
									A: {
										if ((A = b[14986]) & (r = 1 << t)) {
											for (t = e << (31 != (0 | t) ? 25 - (t >>> 1 | 0) | 0 : 0), r = b[n >> 2];;) {
												if (A = r, (-8 & b[r + 4 >> 2]) == (0 | e)) break A;
												if (r = t >>> 29 | 0, t <<= 1, !(r = b[16 + (n = A + (4 & r) | 0) >> 2])) break;
											}
											b[n + 16 >> 2] = i, b[i + 24 >> 2] = A;
										} else b[14986] = r | A, b[n >> 2] = i, b[i + 24 >> 2] = n;
										b[i + 12 >> 2] = i, b[i + 8 >> 2] = i;
										break r;
									}
									e = b[A + 8 >> 2], b[e + 12 >> 2] = i, b[A + 8 >> 2] = i, b[i + 24 >> 2] = 0, b[i + 12 >> 2] = A, b[i + 8 >> 2] = e;
								}
								e = b[14993] - 1 | 0, b[14993] = e || -1;
							}
						}
					}
					function Ce(e, r, A, i, t, f, a, o, s, c, u, g, h, C, Q) {
						var D, y = 0, I = 0, E = P(0), z = 0, Z = 0, G = P(0), N = P(0), W = 0, M = 0, T = P(0), F = 0, H = P(0), L = 0, j = P(0), R = P(0), V = 0, X = 0, x = 0, Y = 0, O = 0, U = P(0), J = P(0), K = 0, q = 0;
						if (S = D = S - 16 | 0, b[D + 8 >> 2] = 0, b[D + 12 >> 2] = 0, (a + 3 | 0) <= (0 | f) && hr(c, h, 3), h ? E = P(.149993896484375) : (T = d[33968 + (a = g << 2) >> 2], E = d[a + 33984 >> 2]), a = 0, (0 | r) < (0 | A)) for (x = (0 | u) <= 1 ? 1 : u, Y = w(u, 3), O = f + 32 | 0, h = b[e + 8 >> 2], U = P(-E), J = P(-T), g = r;;) {
							for (K = !!(0 | Q) & (0 | g) > 1, q = w(g - A | 0, Y), F = (((0 | g) >= 20 ? 20 : g) << 1) + o | 0, u = 0;;) {
								f = w(u, h) + g << 2, H = (E = d[f + t >> 2]) < P(-9) ? P(-9) : E, G = d[i + f >> 2], N = d[(L = (D + 8 | 0) + (u << 2) | 0) >> 2], j = P(P(P(J * H) + G) - N), R = P(B(P(j + P(.5)))), (0 | (f = P(p(R)) < P(2147483648) ? ~~R : -2147483648)) >= 0 || (E = P((E < P(-28) ? P(-28) : E) - C)) > G && (E = P(E - G), f = (h = P(p(E)) < P(2147483648) ? ~~E : -2147483648) + f | 0, f &= f >> 31), b[D + 4 >> 2] = f, y = O - (b[c + 20 >> 2] + m(b[c + 28 >> 2]) | 0) | 0, h = f, (0 | r) != (0 | g) && ((0 | (I = y + q | 0)) > 29 | (0 | I) > 23 || (h = (0 | f) > 0 ? 1 : f, b[D + 4 >> 2] = h, (0 | I) > 15 || (h = (0 | h) < 0 ? -1 : h, b[D + 4 >> 2] = h))), K && (h &= h >> 31, b[D + 4 >> 2] = h);
								e: {
									if ((0 | y) >= 15) {
										h = k[0 | F] << 7, V = k[F + 1 | 0] << 6, y = 0;
										r: {
											A: {
												if (I = b[D + 4 >> 2]) {
													W = (z = w(16384 - V | 0, 32736 - h | 0)) >>> 15 | 0, y = 1;
													i: if (!((0 | (M = (Z = I >> 31) + I ^ Z)) < 2 | z >>> 0 < 32768)) for (;;) {
														if (y = y + 1 | 0, W = (z = w(X = W << 1, V)) >>> 15 | 0, h = 2 + (h + X | 0) | 0, z >>> 0 < 32768) break i;
														if (!((0 | y) < (0 | M))) break;
													}
													if (z >>> 0 <= 32767 ? (z = y + Z | 0, y = (0 | (y = M - y | 0)) < (0 | (I = ((I >>> 31 | 32768) - h >> 1) - 1 | 0)) ? y : I, b[D + 4 >> 2] = Z ^ z + y, h = 32768 != (0 | (y = 1 + ((h + Z | 0) + (y << 1) | 0) | 0))) : (y = h, h = W + 1 | 0, y = y + ((0 | I) >= 0 ? h : 0) | 0), h + y >>> 0 >= 32769) break A;
													if (!h) break r;
												}
												if (I = h + y | 0, h = (z = b[c + 28 >> 2]) >>> 15 | 0, y ? (b[c + 32 >> 2] = b[c + 32 >> 2] + (z + w(h, y - 32768 | 0) | 0), h = w(h, I - y | 0)) : h = z + w(h, I - 32768 | 0) | 0, b[c + 28 >> 2] = h, h >>> 0 <= 8388608) for (y = b[c + 32 >> 2];;) {
													if (255 == (0 | (z = y >>> 23 | 0))) b[c + 36 >> 2] = b[c + 36 >> 2] + 1;
													else {
														if (h = y >>> 31 | 0, (0 | (I = b[c + 40 >> 2])) >= 0 && (y = b[c + 24 >> 2], v[c + 4 >> 2] > y + b[c + 8 >> 2] >>> 0 ? (b[c + 24 >> 2] = y + 1, n[y + b[c >> 2] | 0] = h + I, y = 0) : y = -1, b[c + 44 >> 2] = y | b[c + 44 >> 2]), y = b[c + 36 >> 2]) for (Z = h - 1 | 0; h = -1, I = b[c + 24 >> 2], v[c + 4 >> 2] > I + b[c + 8 >> 2] >>> 0 && (b[c + 24 >> 2] = I + 1, n[I + b[c >> 2] | 0] = Z, h = 0, y = b[c + 36 >> 2]), y = y - 1 | 0, b[c + 36 >> 2] = y, b[c + 44 >> 2] = b[c + 44 >> 2] | h, y;);
														b[c + 40 >> 2] = 255 & z, h = b[c + 28 >> 2], y = b[c + 32 >> 2];
													}
													if (h <<= 8, b[c + 28 >> 2] = h, y = y << 8 & 2147483392, b[c + 32 >> 2] = y, b[c + 20 >> 2] = b[c + 20 >> 2] + 8, !(h >>> 0 < 8388609)) break;
												}
												break e;
											}
											Cr(6955, 3831, 88), l();
										}
										Cr(8905, 3831, 89), l();
									}
									(0 | y) >= 2 ? (h = (0 | (h = (0 | h) > 0 ? 1 : h)) < 0 ? -1 : h, b[D + 4 >> 2] = h, cr(c, h << 1 ^ h >> 31, 34e3, 2)) : 1 != (0 | y) ? b[D + 4 >> 2] = -1 : (h &= h >> 31, b[D + 4 >> 2] = h, hr(c, 0 - h | 0, 1));
								}
								if (h = b[e + 8 >> 2], y = w(h, u) + g << 2, I = b[D + 4 >> 2], E = P(0 | I), d[y + s >> 2] = j - E, d[t + y >> 2] = P(P(T * H) + N) + E, d[L >> 2] = P(U * E) + P(N + E), a = (((f = (y = f - I | 0) >> 31) ^ y) - f | 0) + a | 0, (0 | x) == (0 | (u = u + 1 | 0))) break;
							}
							if ((0 | (g = g + 1 | 0)) == (0 | A)) break;
						}
						return S = D + 16 | 0, Q ? 0 : a;
					}
					function Qe(e, r) {
						var A, i = 0, t = 0, f = 0, n = 0, o = 0, s = 0, c = 0, u = 0, l = 0, k = 0, g = 0, v = 0, d = 0, h = 0, P = 0, p = 0, B = 0, C = 0;
						A = S - 96 | 0;
						e: {
							r: if ((0 | r) > 0) {
								if (r >>> 0 >= 4) for (u = -4 & r; l = a[(t << 1) + e >> 1], b[(t << 2) + A >> 2] = l << 12, i = a[((n = 1 | t) << 1) + e >> 1], b[(n << 2) + A >> 2] = i << 12, n = a[((s = 2 | t) << 1) + e >> 1], b[(s << 2) + A >> 2] = n << 12, s = a[((f = 3 | t) << 1) + e >> 1], b[(f << 2) + A >> 2] = s << 12, c = s + (n + (i + (c + l | 0) | 0) | 0) | 0, t = t + 4 | 0, (0 | u) != (0 | (k = k + 4 | 0)););
								if (i = 3 & r) for (; n = a[(t << 1) + e >> 1], b[(t << 2) + A >> 2] = n << 12, t = t + 1 | 0, c = n + c | 0, (0 | i) != (0 | (o = o + 1 | 0)););
								if (e = 0, (0 | c) > 4095) break e;
								if (c = 0, i = e = r - 1 | 0, t = 1073741824, (0 | r) <= 1) break r;
								k = 1073741824;
								A: {
									for (;;) {
										if (c = e, (e = b[(e << 2) + A >> 2]) - 16773023 >>> 0 < 4261421251) return 0;
										if (dA(l = 0 - (e << 7) | 0, s = l >> 31, l, s), n = dA(t = 1073741824 - O | 0, t >> 31, k, 0), e = 0, (0 | (k = -4 & (P = (1073741823 & (i = O)) << 2 | n >>> 30))) < 107374) break e;
										e = 0, d = m(((i = t) ^ (t >>= 31)) - t | 0), n = 0 - (w(t = (i = 536870911 / (0 | (u = (n = i << d - 1) >> 16)) | 0) << 16 >> 16, u) + (w(t, 65535 & n) >> 16) << 3) | 0, v = (n = ((w(n, 1 + (i >> 15) >> 1) + (i << 16) | 0) + w(t, n >> 16) | 0) + (w(t, 65528 & n) >> 16) | 0) >> 31, u = 31 - d | 0, B = r >>> 1 | 0;
										i: {
											for (;;) {
												f = o = b[(h = (e << 2) + A | 0) >> 2], g = dA(r = t = b[(p = (c + (-1 ^ e) << 2) + A | 0) >> 2], r >> 31, l, s), r = (i = O) >>> 30 | 0, f = dA(i = ((-1 ^ ((f = (0 | (i = f - (r = (1 & ((i = 1 + ((1073741823 & i) << 2 | g >>> 30) | 0) ? r : r + 1)) << 31 | i >>> 1) | 0)) >= 0) ? r : o)) & (f ? o : r)) < 0 ? i >> 31 ^ -2147483648 : i, i >> 31, n, v), r = O;
												t: {
													f: {
														n: {
															if (31 == (0 | d)) {
																if (C = 1 & dA(i, 0, n, v), g = (1 & (i = r)) << 31 | f >>> 1, i = r = i >> 1, -1 == (((f = C + g | 0) >>> 0 < g >>> 0 ? i + 1 | 0 : i) - (f >>> 0 < 2147483648) | 0)) break n;
																return 0;
															}
															if (i = r, g = f, f = 31 & u, (63 & u) >>> 0 >= 32 ? (r = i >> 31, i >>= f) : (r = i >> f, i = ((1 << f) - 1 & i) << 32 - f | g >>> f), (f = i + 1 | 0) || (r = r + 1 | 0), -1 == ((i = r >> 1) - ((r = (1 & r) << 31 | f >>> 1) >>> 0 < 2147483648) | 0)) break f;
															return 0;
														}
														b[h >> 2] = f, f = dA(o, o >> 31, l, s), r = (i = O) >>> 30 | 0, i = dA(r = ((-1 ^ ((f = (0 | (i = t - (r = (1 & ((i = 1 + ((1073741823 & i) << 2 | f >>> 30) | 0) ? r : r + 1)) << 31 | i >>> 1) | 0)) >= 0) ? r : t)) & (f ? t : r)) < 0 ? i >> 31 ^ -2147483648 : i, 0, n, v), o = dA(r, r >> 31, n, v), r = (t = O) >> 1, f = 1 & i, r = (i = (1 & t) << 31 | o >>> 1) >>> 0 > (t = f + i | 0) >>> 0 ? r + 1 | 0 : r;
														break t;
													}
													b[h >> 2] = r, f = dA(o, o >> 31, l, s), r = (i = O) >>> 30 | 0, r = dA(r = ((-1 ^ ((f = (0 | (i = t - (r = (1 & ((i = 1 + ((1073741823 & i) << 2 | f >>> 30) | 0) ? r : r + 1)) << 31 | i >>> 1) | 0)) >= 0) ? r : t)) & (f ? t : r)) < 0 ? i >> 31 ^ -2147483648 : i, r >> 31, n, v), i = O, f = r, t = 31 & u, (63 & u) >>> 0 >= 32 ? (r = i >> 31, i >>= t) : (r = i >> t, i = ((1 << t) - 1 & i) << 32 - t | f >>> t), t = i + 1 | 0, i = r, r = (i = t ? i : i + 1 | 0) >> 1, t = (1 & i) << 31 | t >>> 1;
												}
												if (-1 != (r - (t >>> 0 < 2147483648) | 0)) break i;
												if (b[p >> 2] = t, (0 | B) == (0 | (e = e + 1 | 0))) break;
											}
											if (e = c - 1 | 0, (0 | (r = c)) < 2) break A;
											continue;
										}
										break;
									}
									return 0;
								}
								c = 0, i = 0, t = -4 & P;
							} else i = r - 1 | 0, t = 1073741824;
							e = 0, b[(i << 2) + A >> 2] - 16773023 >>> 0 < 4261421251 || (dA(e = 0 - (b[A >> 2] << 7) | 0, r = e >> 31, e, r), e = dA(t, c, e = 1073741824 - ((2147483647 & O) + !!(0 | (e = 0)) | 0) | 0, r = e >> 31), e = (0 | (e = -4 & ((1073741823 & O) << 2 | e >>> 30))) >= 107374 ? e : 0);
						}
						return e;
					}
					function De(e, r, A) {
						var i, t, f, n, o, s, c = 0, u = 0, b = 0, k = 0, v = 0, d = 0, h = 0, w = 0, P = 0, p = 0, m = 0, B = 0, C = 0;
						f = A - 2 | 0, n = -2 & (i = A - 1 | 0), o = 1 & i, t = (A << 1) + r | 0, P = (i << 1) + e | 0, s = (0 | A) < 2;
						e: {
							r: {
								for (;;) {
									if (c = (k = a[e >> 1]) - (m = a[r >> 1]) | 0, s) b = 0;
									else {
										if (b = 0, u = 1, v = 0, f) for (; w = k << 16 >> 16, d = (k = a[(d = (p = u + 1 | 0) << 1) + e >> 1]) - ((B = a[(h = u << 1) + e >> 1]) + a[r + d >> 1] | 0) | 0, c = (h = (0 | (c = (w = (0 | (h = B - (w + a[r + h >> 1] | 0) | 0)) < (0 | c)) ? h : c)) > (0 | d)) ? d : c, b = h ? p : w ? u : b, u = u + 2 | 0, (0 | n) != (0 | (v = v + 2 | 0)););
										o && (c = (k = (0 | (v = a[(v = u << 1) + e >> 1] - (a[r + v >> 1] + k | 0) | 0)) < (0 | c)) ? v : c, b = k ? u : b);
									}
									if ((0 | ((u = (0 | (v = 32768 - ((k = a[t >> 1]) + a[P >> 1] | 0) | 0)) < (0 | c)) ? v : c)) >= 0) break r;
									if (b = u ? A : b) if ((0 | A) == (0 | b)) a[P >> 1] = -32768 - k;
									else {
										if ((0 | b) <= 0) c = 0;
										else {
											if (k = 0, c = 0, u = 0, b >>> 0 >= 4) for (d = -4 & b, v = 0; c = ((((p = c) + a[(c = u << 1) + r >> 1] | 0) + a[(2 | c) + r >> 1] | 0) + a[(4 | c) + r >> 1] | 0) + a[(6 | c) + r >> 1] | 0, u = u + 4 | 0, (0 | d) != (0 | (v = v + 4 | 0)););
											if (v = 3 & b) for (; c = a[(u << 1) + r >> 1] + c | 0, u = u + 1 | 0, (0 | v) != (0 | (k = k + 1 | 0)););
										}
										if (v = (d = a[(m = (h = b << 1) + r | 0) >> 1] >> 1) + c | 0, c = 32768, !((0 | A) <= (0 | b))) {
											if (w = 3 & (k = A - b | 0), (u = A) + (-1 ^ b) >>> 0 >= 3) for (b = -4 & k, k = 0; c = (p = c) - (((a[(c = (u << 1) + r | 0) >> 1] + a[c - 2 >> 1] | 0) + a[c - 4 >> 1] | 0) + a[c - 6 >> 1] | 0) | 0, u = u - 4 | 0, (0 | b) != (0 | (k = k + 4 | 0)););
											if (b = 0, w) for (; c = c - a[(u << 1) + r >> 1] | 0, u = u - 1 | 0, (0 | w) != (0 | (b = b + 1 | 0)););
										}
										b = (k = e + h | 0) - 2 | 0, w = (0 | (u = c - d | 0)) < (0 | v) ? v : u, u = (0 | u) > (0 | v) ? v : u, u = ((0 | (c = ((c = a[k >> 1] + a[b >> 1] | 0) >> 1) + (1 & c) | 0)) > (0 | w) ? w : (0 | c) > (0 | u) ? c : u) - d | 0, a[b >> 1] = u, a[k >> 1] = u + g[m >> 1];
									}
									else a[e >> 1] = m;
									if (20 == (0 | (C = C + 1 | 0))) break;
								}
								if (k = e, u = 1, (0 | A) > 0) {
									if (1 != (0 | A)) for (;;) {
										b = a[k + (u << 1) >> 1], e = u;
										A: {
											for (;;) {
												if ((0 | (v = a[k + ((c = e - 1 | 0) << 1) >> 1])) <= (0 | b)) break A;
												if (a[k + (e << 1) >> 1] = v, v = (0 | e) > 1, e = c, !v) break;
											}
											e = 0;
										}
										if (a[k + (e << 1) >> 1] = b, (0 | (u = u + 1 | 0)) == (0 | A)) break;
									}
								} else Cr(10226, 3383, 144), l();
								if (c = (0 | (e = a[k >> 1])) > (0 | (u = a[r >> 1])) ? e : u, a[k >> 1] = c, u = 1, (0 | A) <= 1) break e;
								for (; c = (0 | (e = a[(v = (b = u << 1) + k | 0) >> 1])) > (0 | (c = (0 | (c = (0 | (c = a[r + b >> 1] + (c << 16 >> 16) | 0)) >= 32767 ? 32767 : c)) <= -32768 ? -32768 : c)) ? e : c, a[v >> 1] = c, (0 | (u = u + 1 | 0)) != (0 | A););
								if (c = (0 | (e = a[P >> 1])) < (0 | (u = 32768 - a[t >> 1] | 0)) ? e : u, a[P >> 1] = c, !((0 | A) < 2) && (u = A - 2 | 0, 1 & i && (u = a[(e = k + (u << 1) | 0) >> 1], c = (0 | (c = (c << 16 >> 16) - a[((A << 1) + r | 0) - 2 >> 1] | 0)) > (0 | u) ? u : c, a[e >> 1] = c, u = A - 3 | 0), f)) for (; e = (0 | (e = a[(b = (A = u << 1) + k | 0) >> 1])) < (0 | (c = (c << 16 >> 16) - a[2 + (A = r + A | 0) >> 1] | 0)) ? e : c, a[b >> 1] = e, c = a[(P = k + ((b = u - 1 | 0) << 1) | 0) >> 1], c = (0 | (e = (e << 16 >> 16) - a[A >> 1] | 0)) > (0 | c) ? c : e, a[P >> 1] = c, u = u - 2 | 0, b;);
							}
							return;
						}
						e = a[P >> 1], r = 32768 - a[t >> 1] | 0, a[P >> 1] = (0 | e) < (0 | r) ? e : r;
					}
					function ye(e, r, A) {
						var i, t, f, n, o, s = 0, c = 0, u = 0, l = 0, k = P(0), g = 0, v = 0, h = 0, w = 0, m = 0, B = 0;
						if (S = f = S + -64 | 0, !((0 | A) <= 0)) {
							if (A >>> 0 >= 4) for (m = -4 & A; c = (h = l << 2) + f | 0, k = NA(P(d[r + h >> 2] * P(65536))), u = P(p(k)) < P(2147483648) ? ~~k : -2147483648, b[c >> 2] = u, c = (u = 4 | h) + f | 0, k = NA(P(d[r + u >> 2] * P(65536))), u = P(p(k)) < P(2147483648) ? ~~k : -2147483648, b[c >> 2] = u, c = (u = 8 | h) + f | 0, k = NA(P(d[r + u >> 2] * P(65536))), u = P(p(k)) < P(2147483648) ? ~~k : -2147483648, b[c >> 2] = u, c = (u = 12 | h) + f | 0, k = NA(P(d[r + u >> 2] * P(65536))), u = P(p(k)) < P(2147483648) ? ~~k : -2147483648, b[c >> 2] = u, l = l + 4 | 0, (0 | m) != (0 | (s = s + 4 | 0)););
							if (u = 3 & A) for (; s = (c = l << 2) + f | 0, k = NA(P(d[r + c >> 2] * P(65536))), c = P(p(k)) < P(2147483648) ? ~~k : -2147483648, b[s >> 2] = c, l = l + 1 | 0, (0 | u) != (0 | (g = g + 1 | 0)););
						}
						n = e, S = i = S - 144 | 0, e = i + 16 | 0, b[i + 12 >> 2] = e, v = i + 80 | 0, b[i + 8 >> 2] = v, o = A, Ye(f, v, e, t = A >> 1), (0 | (s = ir(v, h = a[5952], t))) < 0 && (a[n >> 1] = 0, v = e = i + 16 | 0, w = 1, s = ir(e, h, t));
						e: for (;;) {
							for (A = 1, r = 0, g = h;;) {
								r: {
									A: {
										if (!((0 | s) <= 0 & (0 | r) <= (0 | (e = ir(v, c = a[11904 + (A << 1) >> 1], t))) | (0 - r | 0) >= (0 | e) & (0 | s) >= 0)) {
											if ((0 | A) <= 127) for (;;) {
												if (!(!((0 | e) <= 0 & (0 | (u = ir(v, r = a[11904 + ((l = A + 1 | 0) << 1) >> 1], t))) >= 0) & ((0 | e) < 0 | (0 | u) > 0))) {
													g = c, s = e;
													break A;
												}
												if (g = (0 | A) < 127, c = r, e = u, A = l, !g) break;
											}
											if (B >>> 0 >= 16) {
												if (s = 1, e = 32768 / (o + 1 | 0) | 0, a[n >> 1] = e, (0 | o) < 2) break r;
												if (l = 3 & (r = o - 1 | 0), A = e, o - 2 >>> 0 >= 3) for (g = -4 & r, u = 0; r = e + A | 0, a[(c = (s << 1) + n | 0) >> 1] = r, r = (A = e + r | 0) + e | 0, a[c + 4 >> 1] = r, a[c + 2 >> 1] = A, A = e + r | 0, a[c + 6 >> 1] = A, s = s + 4 | 0, (0 | g) != (0 | (u = u + 4 | 0)););
												if (!l) break r;
												for (r = 0; A = e + A | 0, a[(s << 1) + n >> 1] = A, s = s + 1 | 0, (0 | l) != (0 | (r = r + 1 | 0)););
												break r;
											}
											if (rA(f, o, 65536 + (-2 << B) | 0), Ye(f, v = i + 80 | 0, i + 16 | 0, t), w = 0, B = B + 1 | 0, (0 | (s = ir(v, h, t))) >= 0) continue e;
											a[n >> 1] = 0, v = e = i + 16 | 0, w = 1, s = ir(e, h, t);
											continue e;
										}
										l = A, r = c, u = e;
									}
									A = -256, (0 | (e = ir(v, c = ((e = r + g | 0) >> 1) + (1 & e) | 0, t))) < 0 | (0 | s) > 0 && (0 | s) < 0 | (0 | e) > 0 ? (A = -128, g = c, s = e, e = u) : r = c, (0 | s) <= 0 & (0 | (m = ir(v, c = ((c = r + g | 0) >> 1) + (1 & c) | 0, t))) >= 0 | (0 | m) <= 0 & (0 | s) >= 0 ? (r = c, e = m) : (A |= 64, g = c, s = m), (0 | (r = ir(v, ((r = r + g | 0) >> 1) + (1 & r) | 0, t))) < 0 | (0 | s) > 0 && (0 | s) < 0 | (0 | r) > 0 ? (A = A + 32 | 0, s = r) : e = r;
									A: if (((r = s >> 31) ^ s) - r >>> 0 <= 65535) {
										if ((0 | e) == (0 | s)) break A;
										A = (((s << 5) + ((e = s - e | 0) >> 1) | 0) / (0 | e) | 0) + A | 0;
									} else A = ((0 | s) / (s - e >> 5) | 0) + A | 0;
									if (e = (l << 8) + A | 0, a[(w << 1) + n >> 1] = (0 | e) >= 32767 ? 32767 : e, !((0 | o) <= (0 | (w = w + 1 | 0)))) {
										r = !u, s = 4096 - (w << 12 & 8192) | 0, g = a[11902 + (l << 1) >> 1], v = b[(i + 8 | 0) + ((1 & w) << 2) >> 2], A = l;
										continue;
									}
								}
								break;
							}
							break;
						}
						S = i + 144 | 0, S = f - -64 | 0;
					}
					function Ie(e, r, A, i, t, f) {
						var n, o = 0, s = 0, c = 0, u = 0, l = 0, k = 0, g = 0, v = 0, d = 0, h = 0, P = 0;
						if (S = n = S - 16 | 0, er(n + 4 | 0, n + 12 | 0, r, t), er(n, n + 8 | 0, A, t), c = b[n + 12 >> 2], s = (1 & (s = (0 | (o = b[n + 8 >> 2])) < (0 | c) ? c : o)) + s | 0, b[n >> 2] = b[n >> 2] >> s - o, c = b[n + 4 >> 2] >> s - c, b[n + 4 >> 2] = (0 | c) <= 1 ? 1 : c, o = 0, c = 0, (0 | t) > 0) {
							if (u = 1 & t, 1 != (0 | t)) for (k = -2 & t, t = 0; c = (w(a[(v = 2 | (l = t << 1)) + A >> 1], a[r + v >> 1]) >> s) + ((w(a[A + l >> 1], a[r + l >> 1]) >> s) + c | 0) | 0, t = t + 2 | 0, (0 | k) != (0 | (o = o + 2 | 0)););
							else t = 0;
							u && (c = (w(a[(u = A) + (A = t << 1) >> 1], a[r + A >> 1]) >> s) + c | 0);
						}
						return u = t = c << (l = m(((r = c >> 31) ^ c) - r | 0)) - 1, A = b[n + 4 >> 2], k = m(((r = A >> 31) ^ A) - r | 0), o = dA(t = (w(r = 536870911 / ((o = A << k - 1) >> 16) << 16 >> 16, 65535 & t) >> 16) + w(r, t >> 16) | 0, t >> 31, o, o >> 31), r = (t + w(r, (o = u - (-8 & ((536870911 & O) << 3 | o >>> 29)) | 0) >> 16) | 0) + (w(r, 65535 & o) >> 16) | 0, (0 | (t = l - k | 0)) <= -17 ? (l = -2147483648 >> (t = -16 - t | 0), r = ((0 | r) > (0 | (o = 2147483647 >>> t | 0)) ? o : (0 | r) > (0 | l) ? r : l) << t) : (u = r, r = (r = t + 16 | 0) >>> 0 < 32 ? u >> r : 0), f = (0 | (r = ((r = (k = (w(65535 & (o = (0 | (r = (0 | r) <= -16384 ? -16384 : r)) >= 16384 ? 16384 : r), o) >> 16) + w(o, o >> 16) | 0) >> 31) ^ k) - r | 0)) < (0 | f) ? f : r, l = s >> 1, r = 0, u = b[i >> 2], (0 | A) <= 0 ? t = w(f = f << 16 >> 16, 0 - u >> 16) : (v = 24 - (s = m(A)) | 0, h = s - 24 | 0, t = w(g = (1 & s ? 32768 : 46214) >>> (s >>> 1) | 0, 213), d = A, (r = 24 == (0 | s)) || (d = A << h | A >>> 56 - s, A >>> 0 <= 127 || (d = A << s + 8 | A >>> v)), P = ((w(t, 127 & d) >>> 16 | 0) + g << l) - u >> 16, f = f << 16 >> 16, d = g, g = A, r || (g = A << h | A >>> 56 - s, A >>> 0 <= 127 || (g = A << s + 8 | A >>> v)), r = d + (w(127 & g, t) >>> 16 | 0) | 0, t = w(f, P)), s = (t + u | 0) + (w((r << l) - u & 65535, f) >> 16) | 0, b[i >> 2] = s, u = b[i + 4 >> 2], (0 | (t = (b[n >> 2] - (w(o, c >> 16) + (w(o, 65535 & c) >> 16) << 4) | 0) + (w(k, A >> 16) + (w(k, 65535 & A) >> 16) << 6) | 0)) <= 0 ? (t = 0, r = 0) : (c = 24 - (A = m(t)) | 0, k = A - 24 | 0, h = w(v = (1 & A ? 32768 : 46214) >>> (A >>> 1) | 0, 213), r = t, (g = 24 == (0 | A)) || (r = t << k | t >>> 56 - A, t >>> 0 <= 127 || (r = t << A + 8 | t >>> c)), r = (w(h, 127 & r) >>> 16 | 0) + v | 0, g || (t = t >>> 0 <= 127 ? t << k | t >>> 56 - A : t << A + 8 | t >>> c), t = v + (w(h, 127 & t) >>> 16 | 0) | 0, r <<= l), r = (u + w(r - u >> 16, f) | 0) + (w((t << l) - u & 65535, f) >> 16) | 0, b[i + 4 >> 2] = r, A = r, c = A <<= (f = m((A ^ (r >>= 31)) - r | 0)) - 1, i = m(r = (0 | s) <= 1 ? 1 : s), t = dA(A = (w(r = 536870911 / ((t = r << i - 1) >> 16) << 16 >> 16, 65535 & A) >> 16) + w(r, A >> 16) | 0, A >> 31, t, t >> 31), r = (A + w(r, (t = c - (-8 & ((536870911 & O) << 3 | t >>> 29)) | 0) >> 16) | 0) + (w(r, 65535 & t) >> 16) | 0, u = e, (0 | (A = f - i | 0)) <= -16 ? (t = -2147483648 >> (A = -15 - A | 0), r = ((0 | r) > (0 | (i = 2147483647 >>> A | 0)) ? i : (0 | r) > (0 | t) ? r : t) << A) : (e = r, r = (r = A + 15 | 0) >>> 0 < 32 ? e >> r : 0), e = (0 | r) > 0 ? r : 0, b[u >> 2] = (0 | e) >= 32767 ? 32767 : e, S = n + 16 | 0, o;
					}
					function Ee(e, r, A, i, t) {
						var f = 0, n = 0, a = 0;
						e: {
							if ((0 | i) >= (0 | t)) {
								r: {
									A: switch (t - 6 | 0) {
										case 0:
											if ((0 | i) < 7) break r;
											for (n = 6; f = (a = n << 2) + A | 0, d[e + a >> 2] = d[f >> 2] - P(P(d[f - 24 >> 2] * d[r + 20 >> 2]) + P(P(d[f - 20 >> 2] * d[r + 16 >> 2]) + P(P(d[f - 16 >> 2] * d[r + 12 >> 2]) + P(P(d[f - 12 >> 2] * d[r + 8 >> 2]) + P(P(d[f - 4 >> 2] * d[r >> 2]) + P(d[f - 8 >> 2] * d[r + 4 >> 2])))))), (0 | (n = n + 1 | 0)) != (0 | i););
											break r;
										case 2:
											if ((0 | i) < 9) break r;
											for (n = 8; f = (a = n << 2) + A | 0, d[e + a >> 2] = d[f >> 2] - P(P(d[f - 32 >> 2] * d[r + 28 >> 2]) + P(P(d[f - 28 >> 2] * d[r + 24 >> 2]) + P(P(d[f - 24 >> 2] * d[r + 20 >> 2]) + P(P(d[f - 20 >> 2] * d[r + 16 >> 2]) + P(P(d[f - 16 >> 2] * d[r + 12 >> 2]) + P(P(d[f - 12 >> 2] * d[r + 8 >> 2]) + P(P(d[f - 4 >> 2] * d[r >> 2]) + P(d[f - 8 >> 2] * d[r + 4 >> 2])))))))), (0 | (n = n + 1 | 0)) != (0 | i););
											break r;
										case 4:
											if ((0 | i) < 11) break r;
											for (n = 10; f = (a = n << 2) + A | 0, d[e + a >> 2] = d[f >> 2] - P(P(d[f - 40 >> 2] * d[r + 36 >> 2]) + P(P(d[f - 36 >> 2] * d[r + 32 >> 2]) + P(P(d[f - 32 >> 2] * d[r + 28 >> 2]) + P(P(d[f - 28 >> 2] * d[r + 24 >> 2]) + P(P(d[f - 24 >> 2] * d[r + 20 >> 2]) + P(P(d[f - 20 >> 2] * d[r + 16 >> 2]) + P(P(d[f - 16 >> 2] * d[r + 12 >> 2]) + P(P(d[f - 12 >> 2] * d[r + 8 >> 2]) + P(P(d[f - 4 >> 2] * d[r >> 2]) + P(d[f - 8 >> 2] * d[r + 4 >> 2])))))))))), (0 | (n = n + 1 | 0)) != (0 | i););
											break r;
										case 6:
											if ((0 | i) < 13) break r;
											for (n = 12; f = (a = n << 2) + A | 0, d[e + a >> 2] = d[f >> 2] - P(P(d[f - 48 >> 2] * d[r + 44 >> 2]) + P(P(d[f - 44 >> 2] * d[r + 40 >> 2]) + P(P(d[f - 40 >> 2] * d[r + 36 >> 2]) + P(P(d[f - 36 >> 2] * d[r + 32 >> 2]) + P(P(d[f - 32 >> 2] * d[r + 28 >> 2]) + P(P(d[f - 28 >> 2] * d[r + 24 >> 2]) + P(P(d[f - 24 >> 2] * d[r + 20 >> 2]) + P(P(d[f - 20 >> 2] * d[r + 16 >> 2]) + P(P(d[f - 16 >> 2] * d[r + 12 >> 2]) + P(P(d[f - 12 >> 2] * d[r + 8 >> 2]) + P(P(d[f - 4 >> 2] * d[r >> 2]) + P(d[f - 8 >> 2] * d[r + 4 >> 2])))))))))))), (0 | (n = n + 1 | 0)) != (0 | i););
											break r;
										case 10: break A;
										default: break e;
									}
									if (!((0 | i) < 17)) for (n = 16; f = (a = n << 2) + A | 0, d[e + a >> 2] = d[f >> 2] - P(P(d[f + -64 >> 2] * d[r + 60 >> 2]) + P(P(d[f - 60 >> 2] * d[r + 56 >> 2]) + P(P(d[f - 56 >> 2] * d[r + 52 >> 2]) + P(P(d[f - 52 >> 2] * d[r + 48 >> 2]) + P(P(d[f - 48 >> 2] * d[r + 44 >> 2]) + P(P(d[f - 44 >> 2] * d[r + 40 >> 2]) + P(P(d[f - 40 >> 2] * d[r + 36 >> 2]) + P(P(d[f - 36 >> 2] * d[r + 32 >> 2]) + P(P(d[f - 32 >> 2] * d[r + 28 >> 2]) + P(P(d[f - 28 >> 2] * d[r + 24 >> 2]) + P(P(d[f - 24 >> 2] * d[r + 20 >> 2]) + P(P(d[f - 20 >> 2] * d[r + 16 >> 2]) + P(P(d[f - 16 >> 2] * d[r + 12 >> 2]) + P(P(d[f - 12 >> 2] * d[r + 8 >> 2]) + P(P(d[f - 4 >> 2] * d[r >> 2]) + P(d[f - 8 >> 2] * d[r + 4 >> 2])))))))))))))))), (0 | (n = n + 1 | 0)) != (0 | i););
								}
								wr(e, 0, t << 2);
								return;
							}
							Cr(2713, 4192, 218), l();
						}
						Cr(11098, 4192, 242), l();
					}
					function ze(e, r, A) {
						var i, t = P(0), f = 0, a = P(0), o = 0, s = 0, c = 0, u = 0, l = 0, k = 0, g = 0, v = 0;
						if (!((0 | (i = b[e + 12 >> 2])) <= 0)) {
							if (c = b[e + 8 >> 2], u = b[e >> 2], i >>> 0 >= 4) for (k = -4 & i; d[(f << 2) + r >> 2] = n[f + u | 0], d[((l = 1 | f) << 2) + r >> 2] = n[u + l | 0], d[((l = 2 | f) << 2) + r >> 2] = n[u + l | 0], d[((l = 3 | f) << 2) + r >> 2] = n[u + l | 0], f = f + 4 | 0, (0 | k) != (0 | (s = s + 4 | 0)););
							if (s = 3 & i) for (; d[(f << 2) + r >> 2] = n[f + u | 0], f = f + 1 | 0, (0 | s) != (0 | (o = o + 1 | 0)););
							if (!((0 | i) <= 0)) {
								for (u = b[e + 4 >> 2], l = -2 & c, v = 1 & c, o = 0;;) {
									if (!((0 | c) <= 0)) {
										if (t = d[(k = (o << 2) + r | 0) >> 2], f = 0, s = 0, 1 != (0 | c)) for (; t = P(P(P(n[u + (w(f, i) + o | 0) | 0]) * d[(f << 2) + A >> 2]) + t), d[k >> 2] = t, t = P(P(P(n[u + (w(g = 1 | f, i) + o | 0) | 0]) * d[(g << 2) + A >> 2]) + t), d[k >> 2] = t, f = f + 2 | 0, (0 | l) != (0 | (s = s + 2 | 0)););
										v && (d[k >> 2] = P(P(n[u + (w(f, i) + o | 0) | 0]) * d[(f << 2) + A >> 2]) + t);
									}
									if ((0 | (o = o + 1 | 0)) == (0 | i)) break;
								}
								if (!((0 | i) <= 0)) {
									if (o = 0, f = 0, i >>> 0 >= 4) for (u = -4 & i, s = 0; d[(c = (A = f << 2) + r | 0) >> 2] = d[c >> 2] * P(.0078125), d[(c = (4 | A) + r | 0) >> 2] = d[c >> 2] * P(.0078125), d[(c = (8 | A) + r | 0) >> 2] = d[c >> 2] * P(.0078125), d[(A = (12 | A) + r | 0) >> 2] = d[A >> 2] * P(.0078125), f = f + 4 | 0, (0 | u) != (0 | (s = s + 4 | 0)););
									if (A = 3 & i) for (; d[(s = (f << 2) + r | 0) >> 2] = d[s >> 2] * P(.0078125), f = f + 1 | 0, (0 | A) != (0 | (o = o + 1 | 0)););
								}
							}
						}
						e: if (b[e + 16 >> 2]) {
							if (f = 0, (0 | i) <= 0) break e;
							for (; t = P(d[(A = (f << 2) + r | 0) >> 2] * P(.5)), a = P(1), t < P(8) && (a = P(-1), t > P(-8) && (a = P(0), t == t && (t = (o = t < P(0)) ? P(-t) : t, a = P(B(P(P(t * P(25)) + P(.5)))), e = P(p(a)) < P(2147483648) ? ~~a : -2147483648, a = P(P(P(0 | e) * P(-.03999999910593033)) + t), t = d[42224 + (e << 2) >> 2], t = P(P(P(a * P(P(1) - P(t * t))) * P(P(1) - P(t * a))) + t), a = o ? P(-t) : t))), d[A >> 2] = P(a * P(.5)) + P(.5), (0 | i) != (0 | (f = f + 1 | 0)););
						} else if (f = 0, !((0 | i) <= 0)) for (; t = d[(A = (f << 2) + r | 0) >> 2], a = P(1), t < P(8) && (a = P(-1), t > P(-8) && (a = P(0), t == t && (t = (o = t < P(0)) ? P(-t) : t, a = P(B(P(P(t * P(25)) + P(.5)))), e = P(p(a)) < P(2147483648) ? ~~a : -2147483648, a = P(P(P(0 | e) * P(-.03999999910593033)) + t), t = d[42224 + (e << 2) >> 2], t = P(P(P(a * P(P(1) - P(t * t))) * P(P(1) - P(t * a))) + t), a = o ? P(-t) : t))), d[A >> 2] = a, (0 | i) != (0 | (f = f + 1 | 0)););
					}
					function Ze(e, r, A) {
						var i, t = 0, f = 0, n = 0, a = 0, o = 0, s = 0, c = 0, u = 0;
						S = i = S - 16 | 0, b[i + 12 >> 2] = A, A = -5;
						e: {
							r: {
								A: {
									i: {
										t: {
											f: {
												n: {
													switch (r - 4027 | 0) {
														default:
															a: switch (r - 10007 | 0) {
																case 3:
																	if (r = b[i + 12 >> 2], b[i + 12 >> 2] = r + 4, A = -1, (0 | (r = b[r >> 2])) < 0 | (0 | r) >= b[b[e >> 2] + 8 >> 2]) break e;
																	b[e + 20 >> 2] = r;
																	break r;
																case 5:
																	if (r = b[i + 12 >> 2], b[i + 12 >> 2] = r + 4, A = -1, (0 | (r = b[r >> 2])) <= 0 | (0 | r) > b[b[e >> 2] + 8 >> 2]) break e;
																	b[e + 24 >> 2] = r;
																	break r;
																case 1:
																	if (r = b[i + 12 >> 2], b[i + 12 >> 2] = r + 4, A = -1, (r = b[r >> 2]) - 3 >>> 0 < 4294967294) break e;
																	b[e + 12 >> 2] = r;
																	break r;
																case 0: break a;
																case 9: break f;
																case 8: break n;
																default: break e;
															}
															if (r = b[i + 12 >> 2], b[i + 12 >> 2] = r + 4, !(r = b[r >> 2])) {
																A = -1;
																break e;
															}
															b[r >> 2] = b[e + 44 >> 2], A = 0, b[e + 44 >> 2] = 0;
															break e;
														case 0:
															if (r = b[i + 12 >> 2], b[i + 12 >> 2] = r + 4, !(r = b[r >> 2])) {
																A = -1;
																break e;
															}
															b[r >> 2] = b[e + 4 >> 2] / b[e + 16 >> 2];
															break r;
														case 1:
															if (n = b[e + 4 >> 2], A = 0, f = b[e >> 2], r = b[f + 8 >> 2], t = 8288 + (b[f + 4 >> 2] << 2) | 0, f = b[e + 8 >> 2], wr(e + 40 | 0, 0, 52 + ((r << 5) + w(t, f) | 0) | 0), !((0 | r) <= 0)) {
																if (n = (f = 92 + ((t = ((w(f, n + 2048 | 0) << 2) + e | 0) + w(f, 96) | 0) + (n = r << 3) | 0) | 0) + n | 0, o = 3 & (t = (0 | (r <<= 1)) <= 1 ? 1 : r), r = 0, t - 1 >>> 0 >= 3) for (u = 2147483644 & t; b[(t = r << 2) + n >> 2] = -1042284544, b[f + t >> 2] = -1042284544, b[(a = 4 | t) + n >> 2] = -1042284544, b[f + a >> 2] = -1042284544, b[(a = 8 | t) + n >> 2] = -1042284544, b[f + a >> 2] = -1042284544, b[(t |= 12) + n >> 2] = -1042284544, b[f + t >> 2] = -1042284544, r = r + 4 | 0, (0 | u) != (0 | (s = s + 4 | 0)););
																if (o) for (; b[(t = r << 2) + n >> 2] = -1042284544, b[f + t >> 2] = -1042284544, r = r + 1 | 0, (0 | (c = c + 1 | 0)) != (0 | o););
															}
															b[e + 56 >> 2] = 1;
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
														case 4: break t;
														case 6:
													}
													if (r = b[i + 12 >> 2], b[i + 12 >> 2] = r + 4, !(r = b[r >> 2])) {
														A = -1;
														break e;
													}
													b[r >> 2] = b[e + 60 >> 2];
													break r;
												}
												if (r = b[i + 12 >> 2], b[i + 12 >> 2] = r + 4, !(r = b[r >> 2])) {
													A = -1;
													break e;
												}
												b[r >> 2] = b[e >> 2];
												break r;
											}
											r = b[i + 12 >> 2], b[i + 12 >> 2] = r + 4, b[e + 28 >> 2] = b[r >> 2];
											break r;
										}
										if (r = b[i + 12 >> 2], b[i + 12 >> 2] = r + 4, !(r = b[r >> 2])) {
											A = -1;
											break e;
										}
										b[r >> 2] = b[e + 40 >> 2];
										break r;
									}
									if (r = b[i + 12 >> 2], b[i + 12 >> 2] = r + 4, A = -1, (r = b[r >> 2]) >>> 0 > 1) break e;
									b[e + 32 >> 2] = r;
									break r;
								}
								if (r = b[i + 12 >> 2], b[i + 12 >> 2] = r + 4, !(r = b[r >> 2])) {
									A = -1;
									break e;
								}
								b[r >> 2] = b[e + 32 >> 2];
							}
							A = 0;
						}
						return S = i + 16 | 0, A;
					}
					function Ge(e, r, A, i, t) {
						var f = 0, o = 0, s = 0, c = 0, u = 0, l = 0, v = 0, d = 0, h = 0, P = 0;
						f = -1;
						e: if (!(b[e + 4 >> 2] < (0 | r) | (0 | r) <= 0)) {
							c = e + 200 | 0;
							r: {
								A: {
									i: {
										switch (r - 1 | 0) {
											case 0:
												if (f = -2, (0 | (s = a[c >> 1] + 1 | 0)) > (0 | i)) break e;
												n[0 | A] = 252 & k[0 | e], f = A + 1 | 0;
												break i;
											case 1:
												if (f = (s = g[c >> 1]) << 16 >> 16, (0 | (o = s)) == (0 | (s = g[c + 2 >> 1]))) {
													if (s = 1 + (f << 1) | 0, f = -2, (0 | s) > (0 | i)) break e;
													n[0 | A] = 252 & k[0 | e] | 1, f = A + 1 | 0;
													break i;
												}
												if (s = 2 + ((f + (s << 16 >> 16) | 0) + ((0 | f) > 251) | 0) | 0, f = -2, (0 | s) > (0 | i)) break e;
												n[0 | A] = 252 & k[0 | e] | 2, o = A + 1 | 0, f = FA(a[c >> 1], o) + o | 0;
												break i;
										}
										if (f = A, (0 | r) > 2) break A;
									}
									if (!t | (0 | i) <= (0 | s)) break r;
								}
								f = 2, l = a[c >> 1];
								A: {
									i: if (!((0 | r) < 2)) {
										if (P = 1, (0 | (s = 65535 & l)) == g[c + 2 >> 1]) {
											for (o = 1;;) {
												if ((0 | (o = o + 1 | 0)) == (0 | r)) break i;
												if ((0 | s) != g[(o << 1) + c >> 1]) break;
											}
											P = (0 | r) > (0 | o);
										}
										if (h = 3 & (o = (0 | (d = r - 1 | 0)) <= 1 ? 1 : d), s = 0, o - 1 >>> 0 < 3) o = 0;
										else for (l = 2147483644 & o, o = 0; f = (((((((f + (f = a[(v = o << 1) + c >> 1]) | 0) + ((0 | f) > 251 ? 2 : 1) | 0) + (f = a[(2 | v) + c >> 1]) | 0) + ((0 | f) > 251 ? 2 : 1) | 0) + (f = a[(4 | v) + c >> 1]) | 0) + ((0 | f) > 251 ? 2 : 1) | 0) + (f = a[(6 | v) + c >> 1]) | 0) + ((0 | f) > 251 ? 2 : 1) | 0, o = o + 4 | 0, (0 | l) != (0 | (u = u + 4 | 0)););
										if (h) for (; f = (f + (f = a[(o << 1) + c >> 1]) | 0) + ((0 | f) > 251 ? 2 : 1) | 0, o = o + 1 | 0, (0 | h) != (0 | (s = s + 1 | 0)););
										if (s = a[(d << 1) + c >> 1] + f | 0, f = -2, (0 | s) > (0 | i)) break e;
										f = k[0 | e], o = -128 | r, n[A + 1 | 0] = o, n[0 | A] = 3 | f;
										break A;
									}
									if (f = -2, (0 | (s = w(r, l) + 2 | 0)) > (0 | i)) break e;
									o = k[0 | e], n[A + 1 | 0] = r, n[0 | A] = 3 | o, P = 0, o = r;
								}
								if (f = A + 2 | 0, !t | (0 | i) == (0 | s) || (n[A + 1 | 0] = 64 | o, u = ((o = i - s | 0) - 1 | 0) / 255 | 0, (0 | o) >= 256 && (wr(f, 255, s = (0 | u) <= 1 ? 1 : u), f = 2 + (A + s | 0) | 0), n[0 | f] = (o + u | 0) - 1, f = f + 1 | 0, s = i), !(!P | (0 | r) < 2)) for (l = r - 2 | 0, o = 0; f = FA(a[(o << 1) + c >> 1], f) + f | 0, u = (0 | o) != (0 | l), o = o + 1 | 0, u;);
							}
							if (!((0 | r) <= 0)) {
								if (v = e + 8 | 0, o = 0, -1 != (0 - r | 0)) for (l = -2 & r, d = 0; h = ((u = 1 | o) << 1) + c | 0, e = (o << 1) + c | 0, f = vr(vr(f, b[v + (o << 2) >> 2], a[e >> 1]) + a[e >> 1] | 0, b[v + (u << 2) >> 2], a[h >> 1]) + a[h >> 1] | 0, o = o + 2 | 0, (0 | l) != (0 | (d = d + 2 | 0)););
								1 & r && (e = (o << 1) + c | 0, f = vr(f, b[v + (o << 2) >> 2], a[e >> 1]) + a[e >> 1] | 0);
							}
							t && ((e = A + i | 0) >>> 0 <= f >>> 0 || wr(f, 0, e - f | 0)), f = s;
						}
						return f;
					}
					function Ne(e, r, A, i, t, f) {
						var o = 0, s = 0, c = 0, u = 0, l = 0, g = 0, v = 0, d = 0, h = 0, P = 0, p = 0;
						P = -1;
						e: if (!(!t | (0 | r) < 0) && (P = -4, r)) {
							(0 | (p = (o = k[0 | e]) << 24 >> 24)) < 0 ? c = (48e3 << (o >>> 3 & 3) >>> 0) / 400 | 0 : (c = 8 & o ? 960 : 480, 96 & ~o && (c = 2880, 3 != (0 | (o = o >>> 3 & 3)) && (c = (48e3 << o >>> 0) / 100 | 0))), s = 1, u = e + 1 | 0, o = r - 1 | 0;
							r: {
								A: {
									i: {
										switch (3 & p) {
											case 1:
												if (1 & o) break e;
												o = o >>> 1 | 0, a[t >> 1] = o, s = 2;
												break r;
											case 2:
												if (!o) break i;
												if (g = 1, (s = k[0 | u]) >>> 0 >= 252) {
													if (r >>> 0 < 3) break i;
													g = 2, s = (k[e + 2 | 0] << 2) + s | 0;
												}
												if (a[t >> 1] = s, (0 | (r = o - g | 0)) < (0 | s)) break e;
												o = r - s | 0, u = u + g | 0, s = 2;
												break r;
											case 0: break r;
										}
										if (r >>> 0 < 2) break e;
										if (!(s = 63 & (v = k[0 | u])) | w(s, c) >>> 0 > 5760) break e;
										if (r = r - 2 | 0, o = e + 2 | 0, 64 & v) {
											for (;;) {
												if ((0 | r) <= 0) break e;
												if (g = (c = (l = k[0 | o]) >>> 0 >= 254 ? 254 : l) + g | 0, r = (-1 ^ c) + r | 0, o = u = o + 1 | 0, 255 != (0 | l)) break;
											}
											if ((0 | r) < 0) break e;
										} else u = o;
										if (v << 24 >> 24 < 0) {
											if (s >>> 0 < 2) {
												o = r;
												break r;
											}
											for (c = s - 2 | 0, v = o = r;;) {
												if (l = (d << 1) + t | 0, (0 | v) <= 0) break A;
												if (g = 1, (r = k[0 | u]) >>> 0 >= 252) {
													if (v >>> 0 < 2) break A;
													g = 2, r = (k[u + 1 | 0] << 2) + r | 0;
												}
												if (a[l >> 1] = r, (0 | (v = v - g | 0)) < (0 | r)) break e;
												if (u = u + g | 0, o = o - (r + g | 0) | 0, r = (0 | c) != (0 | d), d = d + 1 | 0, !r) break;
											}
											if ((0 | o) >= 0) break r;
											break e;
										}
										if ((0 | w(s, o = (r >>> 0) / (s >>> 0) | 0)) != (0 | r)) break e;
										if (s >>> 0 < 2) break r;
										if (c = 7 & (r = s - 1 | 0), s - 2 >>> 0 >= 7) for (r &= -8, g = 0; a[(l = d << 1) + t >> 1] = o, a[(2 | l) + t >> 1] = o, a[(4 | l) + t >> 1] = o, a[(6 | l) + t >> 1] = o, a[(8 | l) + t >> 1] = o, a[(10 | l) + t >> 1] = o, a[(12 | l) + t >> 1] = o, a[(14 | l) + t >> 1] = o, d = d + 8 | 0, (0 | r) != (0 | (g = g + 8 | 0)););
										if (c) for (; a[(d << 1) + t >> 1] = o, d = d + 1 | 0, (0 | c) != (0 | (h = h + 1 | 0)););
										break r;
									}
									return a[t >> 1] = 65535, -4;
								}
								return a[l >> 1] = 65535, -4;
							}
							if (!((0 | o) > 1275)) {
								if (a[((s << 1) + t | 0) - 2 >> 1] = o, f && (b[f >> 2] = u - e), s) {
									if (f = 1 & s, 1 != (0 | s)) for (e = 62 & s, r = 0, h = 0; i && (b[(r << 2) + i >> 2] = u), c = 1 | r, o = a[(r << 1) + t >> 1] + u | 0, i && (b[(c << 2) + i >> 2] = o), r = r + 2 | 0, u = o + a[(c << 1) + t >> 1] | 0, (0 | e) != (0 | (h = h + 2 | 0)););
									else r = 0;
									f && i && (b[(r << 2) + i >> 2] = u);
								}
								A && (n[0 | A] = p), P = s;
							}
						}
						return P;
					}
					function We(e, r, A, i, t, f, n, a, o) {
						var s, c = P(0), u = 0, l = 0, b = P(0), k = P(0), g = P(0), v = P(0), h = P(0), p = P(0), m = P(0);
						if (s = u = S, !t) return S = s, P(0);
						if (48e3 != (0 | o) ? 16e3 == (0 | o) && (f = (f << 1) / 3 | 0, t = (t << 1) / 3 | 0) : (f <<= 1, t <<= 1), S = u = u - (15 + (t << 2) & -16) | 0, KA[0 | e](r, u, t, f, 0, n, a), b = P(-2 == (0 | n) ? P(30517578125e-15) / P(0 | a) : (0 | n) >= 0 ? 152587890625e-16 : 30517578125e-15), !((0 | t) <= 0)) {
							if (a = 0, n = 0, t >>> 0 >= 4) for (f = -4 & t, e = 0; d[(l = (r = n << 2) + u | 0) >> 2] = b * d[l >> 2], d[(l = u + (4 | r) | 0) >> 2] = b * d[l >> 2], d[(l = u + (8 | r) | 0) >> 2] = b * d[l >> 2], d[(r = u + (12 | r) | 0) >> 2] = b * d[r >> 2], n = n + 4 | 0, (0 | f) != (0 | (e = e + 4 | 0)););
							if (e = 3 & t) for (; d[(r = u + (n << 2) | 0) >> 2] = b * d[r >> 2], n = n + 1 | 0, (0 | e) != (0 | (a = a + 1 | 0)););
						}
						e: if (48e3 != (0 | o)) if (b = P(0), 16e3 == (0 | o)) {
							if (a = w(t, 3), S = r = u - (15 + (a << 2) & -16) | 0, !((0 | t) <= 0)) {
								if (n = 0, 1 != (0 | t)) for (o = -2 & t, e = 0; l = (f = w(n, 12)) + r | 0, c = d[u + (n << 2) >> 2], d[l >> 2] = c, d[r + (4 | f) >> 2] = c, d[l + 8 >> 2] = c, f = r + w(l = 1 | n, 12) | 0, c = d[u + (l << 2) >> 2], d[f + 8 >> 2] = c, d[f + 4 >> 2] = c, d[f >> 2] = c, n = n + 2 | 0, (0 | o) != (0 | (e = e + 2 | 0)););
								if (1 & t && (e = r + w(n, 12) | 0, c = d[u + (n << 2) >> 2], d[e + 8 >> 2] = c, d[e + 4 >> 2] = c, d[e >> 2] = c), !((0 | t) <= 0)) for (e = (0 | a) / 2 | 0, n = 0; c = d[(t = r + (n << 3) | 0) >> 2], k = d[i >> 2], g = P(P(c - k) * P(.6074370741844177)), d[i >> 2] = c + g, c = d[t + 4 >> 2], v = d[i + 4 >> 2], h = P(P(c - v) * P(.15062999725341797)), d[i + 4 >> 2] = c + h, d[i + 8 >> 2] = P(P(P(-c) - d[i + 8 >> 2]) * P(.15062999725341797)) - c, d[(n << 2) + A >> 2] = P(P(v + P(k + g)) + h) * P(.5), (0 | e) != (0 | (n = n + 1 | 0)););
							}
						} else {
							if (24e3 != (0 | o)) break e;
							Ke(A, u, t << 2);
						}
						else {
							if (b = P(0), (0 | t) < 2) break e;
							for (e = (0 | t) / 2 | 0, n = 0; c = d[(r = u + (n << 3) | 0) >> 2], k = d[i >> 2], g = P(P(c - k) * P(.6074370741844177)), d[i >> 2] = c + g, c = d[r + 4 >> 2], v = d[i + 4 >> 2], h = P(P(c - v) * P(.15062999725341797)), d[i + 4 >> 2] = c + h, p = d[i + 8 >> 2], m = P(P(P(-c) - p) * P(.15062999725341797)), d[i + 8 >> 2] = m - c, c = P(k + g), d[(n << 2) + A >> 2] = P(P(v + c) + h) * P(.5), c = P(P(c + p) + m), b = P(P(c * c) + b), (0 | e) != (0 | (n = n + 1 | 0)););
						}
						return S = s, b;
					}
					function Me(e, r, A, i, t, f, n) {
						var a, o, s, c, u, l, k, g, v, h = P(0), p = 0, m = P(0), B = 0, C = 0, Q = 0, D = 0, y = P(0), I = 0, E = P(0), z = 0;
						if (s = p = S, !(2 != (0 | i) | 1 != (0 | t))) {
							if (h = d[n + 4 >> 2], m = d[n >> 2], (0 | A) > 0) for (i = b[e + 4 >> 2], e = b[e >> 2], y = d[f >> 2], p = 0; E = d[(t = p << 2) + e >> 2], f = (p << 3) + r | 0, h = P(h + P(d[i + t >> 2] + P(10000000031710769e-46))), d[f + 4 >> 2] = h * P(30517578125e-15), m = P(m + P(E + P(10000000031710769e-46))), d[f >> 2] = m * P(30517578125e-15), h = P(y * h), m = P(y * m), (0 | (p = p + 1 | 0)) != (0 | A););
							d[n + 4 >> 2] = h, d[n >> 2] = m, S = s;
							return;
						}
						for (k = (0 | i) <= 1 ? 1 : i, c = -2 & A, u = 1 & A, l = A - 1 | 0, g = -2 & (o = (0 | A) / (0 | t) | 0), v = 1 & o, S = a = p - (15 + (A << 2) & -16) | 0, m = d[f >> 2];;) {
							Q = (f = D << 2) + r | 0, B = b[e + f >> 2], h = d[(I = f + n | 0) >> 2];
							e: if ((0 | t) <= 1) {
								if ((0 | A) <= 0) break e;
								if (p = 0, f = 0, l) for (; h = P(h + P(d[B + (p << 2) >> 2] + P(10000000031710769e-46))), d[(w(i, p) << 2) + Q >> 2] = h * P(30517578125e-15), C = 1 | p, h = P(P(m * h) + P(d[B + (C << 2) >> 2] + P(10000000031710769e-46))), d[(w(i, C) << 2) + Q >> 2] = h * P(30517578125e-15), h = P(m * h), p = p + 2 | 0, (0 | c) != (0 | (f = f + 2 | 0)););
								if (!u) break e;
								h = P(h + P(d[B + (p << 2) >> 2] + P(10000000031710769e-46))), d[(w(i, p) << 2) + Q >> 2] = h * P(30517578125e-15), h = P(m * h);
							} else if (z = 1, !((0 | A) <= 0)) {
								if (p = 0, f = 0, l) for (; h = P(h + P(d[(C = p << 2) + B >> 2] + P(10000000031710769e-46))), d[a + C >> 2] = h, C |= 4, h = P(P(m * h) + P(d[C + B >> 2] + P(10000000031710769e-46))), d[a + C >> 2] = h, h = P(m * h), p = p + 2 | 0, (0 | c) != (0 | (f = f + 2 | 0)););
								u && (h = P(h + P(d[(f = p << 2) + B >> 2] + P(10000000031710769e-46))), d[f + a >> 2] = h, h = P(m * h));
							}
							if (d[I >> 2] = h, !(!z | (0 | o) <= 0)) {
								if (p = 0, f = 0, 1 != (0 | o)) for (; d[(w(i, p) << 2) + Q >> 2] = d[(w(t, p) << 2) + a >> 2] * P(30517578125e-15), d[(w(B = 1 | p, i) << 2) + Q >> 2] = d[(w(t, B) << 2) + a >> 2] * P(30517578125e-15), p = p + 2 | 0, (0 | g) != (0 | (f = f + 2 | 0)););
								v && (d[(w(i, p) << 2) + Q >> 2] = d[(w(t, p) << 2) + a >> 2] * P(30517578125e-15));
							}
							if ((0 | k) == (0 | (D = D + 1 | 0))) break;
						}
						S = s;
					}
					function Te(e, r, A, i, t) {
						var f, n = P(0), a = 0, o = 0, s = P(0), c = P(0), u = 0, l = P(0), k = P(0), g = P(0), v = P(0), h = P(0), w = P(0), p = P(0), m = P(0), B = 0, C = P(0);
						if (S = f = S - 48 | 0, o = A >> 1, u = b[e >> 2], (0 | A) >= 4) for (B = (0 | o) <= 2 ? 2 : o, a = 1; t = u + (a << 3) | 0, d[(a << 2) + r >> 2] = P(d[t >> 2] * P(.5)) + P(P(d[t - 4 >> 2] * P(.25)) + P(d[t + 4 >> 2] * P(.25))), (0 | B) != (0 | (a = a + 1 | 0)););
						if (n = P(P(d[u + 4 >> 2] * P(.25)) + P(d[u >> 2] * P(.5))), d[r >> 2] = n, 2 == (0 | i)) {
							if (e = b[e + 4 >> 2], (0 | A) >= 4) for (u = (0 | o) <= 2 ? 2 : o, a = 1; t = i = (a << 2) + r | 0, s = d[i >> 2], i = e + (a << 3) | 0, d[t >> 2] = s + P(P(d[i >> 2] * P(.5)) + P(P(d[i - 4 >> 2] * P(.25)) + P(d[i + 4 >> 2] * P(.25)))), (0 | u) != (0 | (a = a + 1 | 0)););
							d[r >> 2] = n + P(P(d[e + 4 >> 2] * P(.25)) + P(d[e >> 2] * P(.5)));
						}
						if (a = 0, gr(r, e = f + 16 | 0, 0, 0, 4, o), d[f + 16 >> 2] = d[f + 16 >> 2] * P(1.000100016593933), n = d[f + 20 >> 2], d[f + 20 >> 2] = P(P(n * P(-.00800000037997961)) * P(.00800000037997961)) + n, n = d[f + 24 >> 2], d[f + 24 >> 2] = P(P(n * P(-.01600000075995922)) * P(.01600000075995922)) + n, n = d[f + 28 >> 2], d[f + 28 >> 2] = P(P(n * P(-.024000000208616257)) * P(.024000000208616257)) + n, n = d[f + 32 >> 2], d[f + 32 >> 2] = P(P(n * P(-.03200000151991844)) * P(.03200000151991844)) + n, qe(f, e, 4), !((0 | A) < 2)) {
							if (n = P(d[f + 8 >> 2] * P(.7289999127388)), s = P(d[f + 12 >> 2] * P(.6560999155044556)), k = P(P(n * P(.800000011920929)) + s), c = P(d[f + 4 >> 2] * P(.809999942779541)), g = P(P(c * P(.800000011920929)) + n), n = P(d[f >> 2] * P(.8999999761581421)), v = P(P(n * P(.800000011920929)) + c), h = P(s * P(.800000011920929)), w = P(n + P(.800000011920929)), c = P(0), n = P(0), s = P(0), 1 != (0 | o)) for (i = -2 & o, e = 0; n = l, l = d[(o = (t = a << 2) + r | 0) >> 2], C = P(h * c), c = s, s = p, d[o >> 2] = C + P(P(k * m) + P(P(g * c) + P(P(v * n) + P(P(w * s) + l)))), p = d[(t = (4 | t) + r | 0) >> 2], d[t >> 2] = P(h * m) + P(P(k * c) + P(P(g * n) + P(P(v * s) + P(P(w * l) + p)))), a = a + 2 | 0, m = n, (0 | i) != (0 | (e = e + 2 | 0)););
							2 & A && (d[(e = (a << 2) + r | 0) >> 2] = P(h * c) + P(P(k * n) + P(P(g * s) + P(P(v * l) + P(P(w * p) + d[e >> 2])))));
						}
						S = f + 48 | 0;
					}
					function Fe(e, r, A, i, t) {
						var f = 0, n = 0, a = P(0), o = P(0), s = 0, c = 0, u = P(0), b = P(0), k = P(0), g = P(0), v = P(0), h = P(0), w = 0, p = 0, m = 0, B = P(0), C = 0, Q = P(0), D = P(0), y = P(0), I = P(0), E = P(0), z = P(0), Z = 0, G = 0, N = 0;
						if ((0 | t) > 0) {
							if (!(t >>> 0 < 4)) if ((0 | i) >= 3) for (C = t - 3 | 0, Z = i - 3 | 0, G = 3 == (0 | i), N = (1 | (m = -4 & i)) >= (0 | i), c = (2 | m) >= (0 | i);;) {
								if (n = 12 + (f = (p = w << 2) + r | 0) | 0, a = d[f + 8 >> 2], u = d[f + 4 >> 2], B = d[f >> 2], b = P(0), k = P(0), g = P(0), v = P(0), f = e, s = 0, h = P(0), !G) for (; D = d[f + 12 >> 2], y = d[n + 12 >> 2], I = d[f + 8 >> 2], Q = d[n + 8 >> 2], E = d[f + 4 >> 2], o = d[n + 4 >> 2], z = d[f >> 2], h = d[n >> 2], b = P(P(D * y) + P(P(I * Q) + P(P(E * o) + P(P(z * h) + b)))), k = P(P(D * Q) + P(P(I * o) + P(P(E * h) + P(P(z * a) + k)))), g = P(P(D * o) + P(P(I * h) + P(P(E * a) + P(P(z * u) + g)))), v = P(P(D * h) + P(P(I * a) + P(P(E * u) + P(P(z * B) + v)))), n = n + 16 | 0, f = f + 16 | 0, B = o, a = y, u = Q, (0 | Z) > (0 | (s = s + 4 | 0)););
								if ((0 | i) <= (0 | m) || (o = d[f >> 2], h = d[n >> 2], b = P(P(o * h) + b), k = P(P(o * a) + k), g = P(P(o * u) + g), v = P(P(o * B) + v), n = n + 4 | 0, f = f + 4 | 0), s = f, f = n, N || (o = d[s >> 2], B = d[f >> 2], b = P(P(o * B) + b), k = P(P(o * h) + k), g = P(P(o * a) + g), v = P(P(o * u) + v), s = s + 4 | 0, f = f + 4 | 0), n = f, f = A + p | 0, c || (u = d[s >> 2], b = P(P(u * d[n >> 2]) + b), g = P(P(u * h) + g), k = P(P(u * B) + k), v = P(P(u * a) + v)), d[f >> 2] = v, d[(4 | p) + A >> 2] = g, d[(8 | p) + A >> 2] = k, d[(12 | p) + A >> 2] = b, !((0 | C) > (0 | (w = w + 4 | 0)))) break;
							}
							else Cr(7667, 2747, 69), l();
							if ((0 | t) > (0 | w)) for (Z = -4 & i, s = 3 & i, G = (0 | i) <= 0, N = i >>> 0 < 4;;) {
								if (p = w << 2, G) a = P(0);
								else {
									if (i = r + p | 0, m = 0, a = P(0), n = 0, C = 0, !N) for (; Q = P(d[(c = 12 | (f = n << 2)) + e >> 2] * d[i + c >> 2]), y = P(d[(c = 8 | f) + e >> 2] * d[i + c >> 2]), a = P(Q + P(y + P(P(d[(c = 4 | f) + e >> 2] * d[i + c >> 2]) + P(P(d[e + f >> 2] * d[i + f >> 2]) + a)))), n = n + 4 | 0, (0 | Z) != (0 | (C = C + 4 | 0)););
									if (s) for (; a = P(P(d[(f = n << 2) + e >> 2] * d[i + f >> 2]) + a), n = n + 1 | 0, (0 | s) != (0 | (m = m + 1 | 0)););
								}
								if (d[A + p >> 2] = a, (0 | (w = w + 1 | 0)) == (0 | t)) break;
							}
						} else Cr(9025, 3729, 260), l();
					}
					function He(e) {
						var r = 0, A = 0, i = 0, t = 0, f = 0, a = 0, o = 0;
						e: {
							if (t = b[e + 28 >> 2], ((A = (f = 2147483647 >>> (i = m(t)) | 0) + (r = b[e + 32 >> 2]) & -2147483648 >> i) | f) >>> 0 >= r + t >>> 0) A = r + (1073741823 >>> i | 0) & -1073741824 >> i, i = i + 1 | 0;
							else if (!i) break e;
							for (;;) {
								if (255 == (0 | (a = A >>> 23 | 0))) b[e + 36 >> 2] = b[e + 36 >> 2] + 1;
								else {
									if (t = A >>> 31 | 0, (0 | (f = b[e + 40 >> 2])) >= 0 && (r = b[e + 24 >> 2], v[e + 4 >> 2] > r + b[e + 8 >> 2] >>> 0 ? (b[e + 24 >> 2] = r + 1, n[r + b[e >> 2] | 0] = t + f, r = 0) : r = -1, b[e + 44 >> 2] = r | b[e + 44 >> 2]), r = b[e + 36 >> 2]) for (o = t - 1 | 0; t = -1, f = b[e + 24 >> 2], v[e + 4 >> 2] > f + b[e + 8 >> 2] >>> 0 && (b[e + 24 >> 2] = f + 1, n[f + b[e >> 2] | 0] = o, t = 0, r = b[e + 36 >> 2]), r = r - 1 | 0, b[e + 36 >> 2] = r, b[e + 44 >> 2] = b[e + 44 >> 2] | t, r;);
									b[e + 40 >> 2] = 255 & a;
								}
								if (A = A << 8 & 2147483392, r = (0 | i) > 8, i = a = i - 8 | 0, !r) break;
							}
						}
						e: {
							r: {
								A: {
									if ((0 | (A = b[e + 40 >> 2])) < 0) {
										if (r = b[e + 36 >> 2]) break A;
										break e;
									}
									if (r = b[e + 24 >> 2], v[e + 4 >> 2] > r + b[e + 8 >> 2] >>> 0 ? (b[e + 24 >> 2] = r + 1, n[r + b[e >> 2] | 0] = A, A = 0) : A = -1, b[e + 44 >> 2] = A | b[e + 44 >> 2], !(r = b[e + 36 >> 2])) break r;
								}
								for (; t = -1, A = b[e + 24 >> 2], v[e + 4 >> 2] > A + b[e + 8 >> 2] >>> 0 && (b[e + 24 >> 2] = A + 1, n[A + b[e >> 2] | 0] = 255, t = 0, r = b[e + 36 >> 2]), r = r - 1 | 0, b[e + 36 >> 2] = r, b[e + 44 >> 2] = b[e + 44 >> 2] | t, r;);
							}
							b[e + 40 >> 2] = 0;
						}
						if (t = b[e + 12 >> 2], (0 | (A = b[e + 16 >> 2])) <= 7) i = b[e + 44 >> 2];
						else for (r = A; (i = b[e + 4 >> 2]) >>> 0 > (A = b[e + 8 >> 2]) + b[e + 24 >> 2] >>> 0 ? (A = A + 1 | 0, b[e + 8 >> 2] = A, n[b[e >> 2] + (i - A | 0) | 0] = t, A = 0) : A = -1, i = A | b[e + 44 >> 2], b[e + 44 >> 2] = i, t = t >>> 8 | 0, f = (0 | r) > 15, r = A = r - 8 | 0, f;);
						if (!(i || (wr((r = b[e + 24 >> 2]) + b[e >> 2] | 0, 0, b[e + 4 >> 2] - (r + b[e + 8 >> 2] | 0) | 0), (0 | A) <= 0))) {
							if ((r = b[e + 8 >> 2]) >>> 0 >= (i = b[e + 4 >> 2]) >>> 0) return void (b[e + 44 >> 2] = -1);
							i >>> 0 > r + b[e + 24 >> 2] >>> 0 || (0 | (f = A)) <= (0 | (A = 0 - a | 0)) || (b[e + 44 >> 2] = -1, t &= ~(-1 << A)), e = b[e >> 2] + (i + (-1 ^ r) | 0) | 0, n[0 | e] = k[0 | e] | t;
						}
					}
					function Le(e, r, A, i, t) {
						var f, o = 0, s = 0, c = 0, u = 0;
						S = f = S - 48 | 0;
						e: {
							r: {
								if (o = i ? 6100 + (w(A, 36) + e | 0) | 0 : e + 4736 | 0, (A = (n[o + 29 | 0] << 1) + n[o + 30 | 0] | 0) >>> 0 < 6) {
									if (A >>> 0 <= 1 && i) break r;
									if (!i & A >>> 0 < 2 ? cr(r, A, 16441, 8) : cr(r, A - 2 | 0, 16437, 8), A = n[0 | o], 2 != (0 | t) ? (cr(r, A >> 3, 16608 + (n[o + 29 | 0] << 3) | 0, 8), cr(r, 7 & k[0 | o], 16480, 8)) : cr(r, A, 16640, 8), b[e + 4580 >> 2] >= 2) for (i = 1; cr(r, n[i + o | 0], 16640, 8), (0 | (i = i + 1 | 0)) < b[e + 4580 >> 2];);
									if (A = b[e + 4692 >> 2], cr(r, n[o + 8 | 0], b[A + 16 >> 2] + w(a[A >> 1], n[o + 29 | 0] >> 1) | 0, 8), AA(f + 16 | 0, f, b[e + 4692 >> 2], n[o + 8 | 0]), s = b[e + 4692 >> 2], (0 | (A = a[s + 2 >> 1])) != b[e + 4640 >> 2]) break e;
									if (i = 0, (0 | A) > 0) for (; (0 | (u = n[8 + (c = o + (i = (A = i) + 1 | 0) | 0) | 0])) >= 4 ? (cr(r, 8, b[s + 28 >> 2] + a[(f + 16 | 0) + (A << 1) >> 1] | 0, 8), cr(r, n[c + 8 | 0] - 4 | 0, 16488, 8)) : (0 | u) <= -4 ? (cr(r, 0, b[s + 28 >> 2] + a[(f + 16 | 0) + (A << 1) >> 1] | 0, 8), cr(r, -4 - n[c + 8 | 0] | 0, 16488, 8)) : cr(r, u + 4 | 0, b[s + 28 >> 2] + a[(f + 16 | 0) + (A << 1) >> 1] | 0, 8), s = b[e + 4692 >> 2], a[s + 2 >> 1] > (0 | i););
									if (4 == b[e + 4580 >> 2] && cr(r, n[o + 31 | 0], 16443, 8), 2 == k[o + 29 | 0]) {
										if (!(2 != (0 | t) | 2 != b[e + 5768 >> 2]) && (cr(r, (A = (i = a[o + 26 >> 1] - a[e + 5772 >> 1] | 0) - 12 | 0) >>> 0 >= 4294967276 ? i + 9 | 0 : 0, 12688, 8), A >>> 0 > 4294967275) || (cr(r, s = (0 | (A = a[o + 26 >> 1])) / (0 | (i = b[e + 4576 >> 2] >> 1)) | 0, 12656, 8), cr(r, A - w(s << 16 >> 16, i << 16 >> 16) | 0, b[e + 4684 >> 2], 8)), a[e + 5772 >> 1] = g[o + 26 >> 1], cr(r, n[o + 28 | 0], b[e + 4688 >> 2], 8), cr(r, n[o + 32 | 0], 16681, 8), b[e + 4580 >> 2] > 0) for (i = 0; cr(r, n[4 + (i + o | 0) | 0], b[16752 + (n[o + 32 | 0] << 2) >> 2], 8), (0 | (i = i + 1 | 0)) < b[e + 4580 >> 2];);
										t || cr(r, n[o + 33 | 0], 16434, 8);
									}
									b[e + 5768 >> 2] = n[o + 29 | 0], cr(r, n[o + 34 | 0], 16465, 8), S = f + 48 | 0;
									return;
								}
								Cr(7372, 3499, 59), l();
							}
							Cr(7838, 3499, 60), l();
						}
						Cr(1978, 3499, 93), l();
					}
					function je(e, r, A, i, t) {
						var f, o = 0, s = 0, c = 0;
						if (S = f = S - 48 | 0, o = e + 2766 | 0, A = i | b[2404 + ((A << 2) + e | 0) >> 2] ? Fr(r, 16437, 8) + 2 | 0 : Fr(r, 16441, 8), n[0 | o] = 1 & A, i = A >>> 1 | 0, n[e + 2765 | 0] = i, A = e + 2736 | 0, 2 != (0 | t) ? (s = A, c = Fr(r, 16608 + (i << 24 >> 21) | 0, 8) << 3, n[0 | s] = c, i = Fr(r, 16480, 8) + k[0 | A] | 0) : i = Fr(r, 16640, 8), n[e + 2736 | 0] = i, b[e + 2324 >> 2] >= 2) for (i = 1; s = A + i | 0, c = Fr(r, 16640, 8), n[0 | s] = c, (0 | (i = i + 1 | 0)) < b[e + 2324 >> 2];);
						if (A = b[e + 2732 >> 2], A = Fr(r, b[A + 16 >> 2] + w(a[A >> 1], n[e + 2765 | 0] >> 1) | 0, 8), n[e + 2744 | 0] = A, AA(f + 16 | 0, f, b[e + 2732 >> 2], A << 24 >> 24), A = b[e + 2732 >> 2], (0 | (o = a[A + 2 >> 1])) == b[e + 2340 >> 2]) {
							if (i = 0, (0 | o) > 0) for (;;) {
								e: {
									r: {
										A: switch (0 | (A = Fr(r, b[A + 28 >> 2] + a[(f + 16 | 0) + (i << 1) >> 1] | 0, 8))) {
											case 8: break r;
											case 0: break A;
											default: break e;
										}
										A = 0 - Fr(r, 16488, 8) | 0;
										break e;
									}
									A = Fr(r, 16488, 8) + 8 | 0;
								}
								if (n[2744 + ((i = i + 1 | 0) + e | 0) | 0] = A - 4, A = b[e + 2732 >> 2], !(a[A + 2 >> 1] > (0 | i))) break;
							}
							if (i = e + 2767 | 0, A = 4 == b[e + 2324 >> 2] ? Fr(r, 16443, 8) : 4, n[0 | i] = A, 2 == k[e + 2765 | 0]) {
								if (2 != (0 | t) | 2 != b[e + 2396 >> 2] || (A = Fr(r, 12688, 8)) << 16 <= 0 ? (s = A = e + 2762 | 0, c = w(Fr(r, 12656, 8), b[e + 2316 >> 2] >>> 1 | 0), a[s >> 1] = c, i = A, A = Fr(r, b[e + 2380 >> 2], 8) + g[A >> 1] | 0, a[i >> 1] = A) : (A = (A + g[e + 2400 >> 1] | 0) - 9 | 0, a[e + 2762 >> 1] = A), a[e + 2400 >> 1] = A, s = e + 2764 | 0, c = Fr(r, b[e + 2384 >> 2], 8), n[0 | s] = c, s = e + 2768 | 0, c = Fr(r, 16681, 8), n[0 | s] = c, b[e + 2324 >> 2] > 0) for (i = 0; s = 2740 + (e + i | 0) | 0, c = Fr(r, b[16752 + (n[e + 2768 | 0] << 2) >> 2], 8), n[0 | s] = c, (0 | (i = i + 1 | 0)) < b[e + 2324 >> 2];);
								i = e + 2769 | 0, A = t ? 0 : Fr(r, 16434, 8), n[0 | i] = A;
							}
							b[e + 2396 >> 2] = n[e + 2765 | 0], s = e + 2770 | 0, c = Fr(r, 16465, 8), n[0 | s] = c, S = f + 48 | 0;
							return;
						}
						Cr(1916, 3521, 82), l();
					}
					function Re(e, r, A, i) {
						var t = 0, f = 0;
						e: {
							r: {
								if (t = wr(e, 0, 300), i) {
									A: {
										if ((0 | r) <= 15999) {
											if (8e3 == (0 | r) | 12e3 == (0 | r)) break A;
											break e;
										}
										if (!(16e3 == (0 | r) | 48e3 == (0 | r)) && 24e3 != (0 | r)) break e;
									}
									if (!(8e3 == (0 | A) | 12e3 == (0 | A)) & 16e3 != (0 | A)) break e;
									e = 12620 + (w((r >>> 12 | 0) - (r >>> 0 > 16e3) >>> (r >>> 0 > 24e3) | 0, 3) + (A >>> 12 | 0) | 0) | 0;
								} else {
									if (!(8e3 == (0 | r) | 16e3 == (0 | r)) & 12e3 != (0 | r)) break r;
									A: {
										if ((0 | A) <= 15999) {
											if (8e3 == (0 | A) | 12e3 == (0 | A)) break A;
											break r;
										}
										if (!(16e3 == (0 | A) | 24e3 == (0 | A)) && 48e3 != (0 | A)) break r;
									}
									e = 12633 + (w(r >>> 12 | 0, 5) + ((A >>> 12 | 0) - (A >>> 0 > 16e3) >>> (A >>> 0 > 24e3) | 0) | 0) | 0;
								}
								b[t + 292 >> 2] = n[0 | e], b[t + 288 >> 2] = ((65535 & A) >>> 0) / 1e3, e = ((65535 & r) >>> 0) / 1e3 | 0, b[t + 284 >> 2] = e, b[t + 268 >> 2] = w(e, 10);
								A: if (r >>> 0 < A >>> 0) {
									if (e = 1, r << 1 == (0 | A)) {
										b[t + 264 >> 2] = 1, e = 0;
										break A;
									}
									b[t + 264 >> 2] = 2;
								} else {
									if (r >>> 0 > A >>> 0) {
										if (b[t + 264 >> 2] = 3, (0 | (e = A << 2)) == (0 | w(r, 3))) {
											b[t + 296 >> 2] = 12224, b[t + 276 >> 2] = 18, b[t + 280 >> 2] = 3, e = 0;
											break A;
										}
										if ((0 | (i = w(A, 3))) == r << 1) {
											b[t + 296 >> 2] = 12288, b[t + 276 >> 2] = 18, b[t + 280 >> 2] = 2, e = 0;
											break A;
										}
										if (A << 1 == (0 | r)) {
											b[t + 296 >> 2] = 12336, b[t + 276 >> 2] = 24, b[t + 280 >> 2] = 1, e = 0;
											break A;
										}
										if ((0 | r) == (0 | i)) {
											b[t + 296 >> 2] = 12368, b[t + 276 >> 2] = 36, b[t + 280 >> 2] = 1, e = 0;
											break A;
										}
										if ((0 | e) == (0 | r)) {
											b[t + 296 >> 2] = 12416, b[t + 276 >> 2] = 36, b[t + 280 >> 2] = 1, e = 0;
											break A;
										}
										if ((0 | w(A, 6)) == (0 | r)) {
											b[t + 296 >> 2] = 12464, b[t + 276 >> 2] = 36, b[t + 280 >> 2] = 1, e = 0;
											break A;
										}
										Cr(11098, 3604, 154), l();
									}
									e = 0, b[t + 264 >> 2] = 0;
								}
								for (i = r << e, f = 1 + (A >>> 15 | 0) >>> 1 | 0, r = (r << (14 | e) >>> 0) / (A >>> 0) << 2, A = A << 16 >> 16; e = r, r = r + 1 | 0, (0 | i) > ((w(A, e >> 16) + w(e, f) | 0) + (w(A, 65535 & e) >> 16) | 0););
								return b[t + 272 >> 2] = e, 0;
							}
							Cr(11098, 3604, 101), l();
						}
						Cr(11098, 3604, 94), l();
					}
					function Ve(e, r) {
						var A = 0, i = 0, t = 0, f = 0, n = 0, a = 0, o = 0, s = 0, c = 0, u = 0, g = 0;
						if (r >>> 0 > 1) {
							e: {
								if ((c = r - 1 | 0) >>> 0 >= 256) {
									if (r = ((a = b[e + 28 >> 2]) >>> 0) / ((i = 1 + (A = c >>> (s = 24 - m(c) | 0) | 0) | 0) >>> 0) | 0, b[e + 36 >> 2] = r, n = (t = b[e + 32 >> 2]) - (i = w(r, A - (u = i >>> 0 >= (f = i - (o = 1 + ((t >>> 0) / (r >>> 0) | 0) | 0) | 0) >>> 0 ? f : 0) | 0)) | 0, b[e + 32 >> 2] = n, A = A >>> 0 < o >>> 0 ? a - i | 0 : r, b[e + 28 >> 2] = A, A >>> 0 <= 8388608) for (i = b[e + 24 >> 2], a = b[e + 40 >> 2], t = b[e + 20 >> 2], g = b[e + 4 >> 2]; o = A << 8, b[e + 28 >> 2] = o, t = t + 8 | 0, b[e + 20 >> 2] = t, r = 0, i >>> 0 < g >>> 0 && (f = i + 1 | 0, b[e + 24 >> 2] = f, r = k[b[e >> 2] + i | 0], i = f), b[e + 40 >> 2] = r, n = 255 ^ ((a << 8 | r) >>> 1 & 255 | n << 8 & 2147483392), b[e + 32 >> 2] = n, f = A >>> 0 < 32769, a = r, A = o, f;);
									if (o = u << s, n = b[e + 12 >> 2], s >>> 0 <= (r = b[e + 16 >> 2]) >>> 0) t = r;
									else for (A = b[e + 8 >> 2], i = b[e + 4 >> 2]; i >>> 0 > A >>> 0 ? (A = A + 1 | 0, b[e + 8 >> 2] = A, f = k[b[e >> 2] + (i - A | 0) | 0]) : f = 0, n |= f << r, a = (0 | r) < 17, r = t = r + 8 | 0, a;);
									if (b[e + 16 >> 2] = t - s, b[e + 12 >> 2] = n >>> s, b[e + 20 >> 2] = s + b[e + 20 >> 2], c >>> 0 >= (s = o | ~(-1 << s) & n) >>> 0) break e;
									return b[e + 44 >> 2] = 1, c;
								}
								if (A = ((a = b[e + 28 >> 2]) >>> 0) / (r >>> 0) | 0, b[e + 36 >> 2] = A, n = (t = b[e + 32 >> 2]) - (i = w(A, (-1 ^ (s = r >>> 0 >= (i = r - (o = 1 + ((t >>> 0) / (A >>> 0) | 0) | 0) | 0) >>> 0 ? i : 0)) + r | 0)) | 0, b[e + 32 >> 2] = n, A = r >>> 0 > o >>> 0 ? A : a - i | 0, b[e + 28 >> 2] = A, !(A >>> 0 > 8388608)) for (i = b[e + 24 >> 2], a = b[e + 40 >> 2], t = b[e + 20 >> 2], c = b[e + 4 >> 2]; o = A << 8, b[e + 28 >> 2] = o, t = t + 8 | 0, b[e + 20 >> 2] = t, r = 0, i >>> 0 < c >>> 0 && (f = i + 1 | 0, b[e + 24 >> 2] = f, r = k[b[e >> 2] + i | 0], i = f), b[e + 40 >> 2] = r, n = 255 ^ ((a << 8 | r) >>> 1 & 255 | n << 8 & 2147483392), b[e + 32 >> 2] = n, f = A >>> 0 < 32769, a = r, A = o, f;);
							}
							return s;
						}
						Cr(8637, 3902, 203), l();
					}
					function Xe(e, r) {
						var A, i = 0, t = 0, f = 0, n = 0, o = 0, s = 0, c = P(0), u = 0, l = 0, k = 0;
						if (A = f = S - 304 | 0, S = f, (0 | (o = b[e + 4576 >> 2])) != (0 | r) || (i = 0, b[e + 4560 >> 2] != b[e + 4556 >> 2])) if (o) {
							if (s = e + 7180 | 0, t = f, k = w(b[e + 4580 >> 2], 10) + 5 | 0, f = w(k, o), o = w(r, k), S = n = t - (15 + (((0 | f) > (0 | o) ? f : o) << 1) & -16) | 0, !((0 | f) <= 0) && (1 & (i = f) && (u = ((i = f - 1 | 0) << 1) + n | 0, c = NA(d[(i << 2) + s >> 2]), t = (0 | (t = P(p(c)) < P(2147483648) ? ~~c : -2147483648)) <= -32768 ? -32768 : t, a[u >> 1] = (0 | t) >= 32767 ? 32767 : t), 1 != (0 | f))) for (; u = ((l = i - 1 | 0) << 1) + n | 0, c = NA(d[(l << 2) + s >> 2]), t = (0 | (t = P(p(c)) < P(2147483648) ? ~~c : -2147483648)) <= -32768 ? -32768 : t, a[u >> 1] = (0 | t) >= 32767 ? 32767 : t, u = ((i = i - 2 | 0) << 1) + n | 0, c = NA(d[(i << 2) + s >> 2]), t = (0 | (t = P(p(c)) < P(2147483648) ? ~~c : -2147483648)) <= -32768 ? -32768 : t, a[u >> 1] = (0 | t) >= 32767 ? 32767 : t, l >>> 0 > 1;);
							if (t = 0, l = Re(A, w(a[e + 4576 >> 1], 1e3), b[e + 4556 >> 2], 0), k = w(k, b[e + 4556 >> 2] / 1e3 | 0), S = i = n - (15 + (k << 1) & -16) | 0, l = (u = Ir(A, i, n, f) + l | 0) + Re(f = e + 5776 | 0, b[e + 4556 >> 2], w(r << 16 >> 16, 1e3), 1) | 0, f = Ir(f, n, i, k), !((0 | o) <= 0)) {
								if (r = 3 & (i = o)) for (; d[((i = i - 1 | 0) << 2) + s >> 2] = a[(i << 1) + n >> 1], (0 | r) != (0 | (t = t + 1 | 0)););
								if (!(o >>> 0 < 4)) for (; d[((r = i - 1 | 0) << 2) + s >> 2] = a[(r << 1) + n >> 1], d[((r = i - 2 | 0) << 2) + s >> 2] = a[(r << 1) + n >> 1], d[((r = i - 3 | 0) << 2) + s >> 2] = a[(r << 1) + n >> 1], d[((i = i - 4 | 0) << 2) + s >> 2] = a[(i << 1) + n >> 1], r >>> 0 > 1;);
							}
							i = f + l | 0;
						} else i = Re(e + 5776 | 0, b[e + 4556 >> 2], w(r, 1e3), 1);
						return b[e + 4560 >> 2] = b[e + 4556 >> 2], S = A + 304 | 0, i;
					}
					function xe(e, r, A, i, t, f, n, a, o, s, c, u) {
						var l, k, g, v, h, p, m = 0, B = 0, C = 0, Q = 0;
						p = m = S, h = b[e + 8 >> 2], k = b[e + 4 >> 2], B = b[e + 44 >> 2], S = m = m - (15 + ((l = B << s) << 2) & -16) | 0, v = b[e + 36 >> 2] - (o ? 0 : s) | 0, g = 1 << s, s = o ? g : 1, B = o ? B : l;
						e: if (1 != (0 | n) | 2 != (0 | a)) if (2 == (0 | n) & 1 == (0 | a)) {
							if (n = b[A >> 2], zr(e, r, m, i, t, f, g, c, u), zr(e, a = (l << 2) + r | 0, r = n + ((0 | k) / 2 << 2) | 0, (h << 2) + i | 0, t, f, g, c, u), !((0 | l) <= 0)) {
								if (o = 0, 1 != (0 | l)) for (t = -2 & l, n = 0; d[(f = (i = o << 2) + m | 0) >> 2] = P(d[f >> 2] * P(.5)) + P(d[r + i >> 2] * P(.5)), d[(f = (i |= 4) + m | 0) >> 2] = P(d[f >> 2] * P(.5)) + P(d[r + i >> 2] * P(.5)), o = o + 2 | 0, (0 | t) != (0 | (n = n + 2 | 0)););
								1 & l && (d[(t = (i = o << 2) + m | 0) >> 2] = P(d[t >> 2] * P(.5)) + P(d[r + i >> 2] * P(.5)));
							}
							if (!((0 | s) <= 0)) for (r = e - -64 | 0, o = 0; Se(r, m + (o << 2) | 0, b[A >> 2] + (w(o, B) << 2) | 0, b[e + 60 >> 2], k, v, s), (0 | s) != (0 | (o = o + 1 | 0)););
						} else for (a = (0 | a) <= 1 ? 1 : a, C = e - -64 | 0, n = 0;;) {
							if (zr(e, (w(n, l) << 2) + r | 0, m, (w(n, h) << 2) + i | 0, t, f, g, c, u), (0 | s) > 0) for (Q = (n << 2) + A | 0, o = 0; Se(C, m + (o << 2) | 0, b[Q >> 2] + (w(o, B) << 2) | 0, b[e + 60 >> 2], k, v, s), (0 | s) != (0 | (o = o + 1 | 0)););
							if ((0 | a) == (0 | (n = n + 1 | 0))) break;
						}
						else {
							if (zr(e, r, m, i, t, f, g, c, u), r = Ke(b[A + 4 >> 2] + ((0 | k) / 2 << 2) | 0, m, l << 2), (0 | s) <= 0) break e;
							for (i = e - -64 | 0, o = 0; Se(i, r + (o << 2) | 0, b[A >> 2] + (w(o, B) << 2) | 0, b[e + 60 >> 2], k, v, s), (0 | s) != (0 | (o = o + 1 | 0)););
							if ((0 | s) <= 0) break e;
							for (r = e - -64 | 0, o = 0; Se(r, m + (o << 2) | 0, b[A + 4 >> 2] + (w(o, B) << 2) | 0, b[e + 60 >> 2], k, v, s), (0 | s) != (0 | (o = o + 1 | 0)););
						}
						S = p;
					}
					function Ye(e, r, A, i) {
						var t = 0, f = 0, n = 0, a = 0, o = 0, s = 0, c = 0, u = 0;
						if (b[(t = i << 2) + r >> 2] = 65536, b[A + t >> 2] = 65536, t = 0, !((0 | i) <= 0)) {
							for (; a = ((-1 ^ t) + i << 2) + e | 0, n = (i + t << 2) + e | 0, b[(f = t << 2) + r >> 2] = 0 - (b[a >> 2] + b[n >> 2] | 0), b[A + f >> 2] = b[n >> 2] - b[a >> 2], (0 | (t = t + 1 | 0)) != (0 | i););
							if (!((0 | i) <= 0)) {
								if (1 & (t = i) && (n = f = (e = (t = i - 1 | 0) << 2) + r | 0, a = b[f >> 2], f = i << 2, b[n >> 2] = a - b[f + r >> 2], b[(e = e + A | 0) >> 2] = b[e >> 2] + b[A + f >> 2]), 1 != (0 | i)) for (; n = t << 2, b[(e = (f = (a = t - 1 | 0) << 2) + r | 0) >> 2] = b[e >> 2] - b[n + r >> 2], b[(f = A + f | 0) >> 2] = b[f >> 2] + b[A + n >> 2], b[(o = (n = (t = t - 2 | 0) << 2) + r | 0) >> 2] = b[o >> 2] - b[e >> 2], b[(e = A + n | 0) >> 2] = b[e >> 2] + b[f >> 2], a >>> 0 > 1;);
								if (!((0 | i) < 2)) {
									for (f = i - 1 | 0, u = i - 3 | 0, n = (s = (i << 2) + r | 0) - 8 | 0, a = 0, t = 2;;) {
										if (e = t, !((0 | i) <= (0 | t)) && ((t = i) - a & 1 && (b[n >> 2] = b[n >> 2] - b[s >> 2], t = f), (0 | a) != (0 | u))) for (; o = r + (o = t << 2) | 0, b[(c = ((t = t - 2 | 0) << 2) + r | 0) >> 2] = b[c >> 2] - b[o >> 2], b[(c = o - 12 | 0) >> 2] = b[c >> 2] - b[o - 4 >> 2], (0 | e) < (0 | t););
										if (b[(o = (t = (e << 2) + r | 0) - 8 | 0) >> 2] = b[o >> 2] - (b[t >> 2] << 1), a = a + 1 | 0, t = e + 1 | 0, (0 | e) == (0 | i)) break;
									}
									for (r = i - 1 | 0, o = i - 3 | 0, a = (u = (i << 2) + A | 0) - 8 | 0, f = 0, t = 2;;) {
										if (e = t, !((0 | i) <= (0 | t)) && ((t = i) - f & 1 && (b[a >> 2] = b[a >> 2] - b[u >> 2], t = r), (0 | f) != (0 | o))) for (; n = A + (n = t << 2) | 0, b[(s = ((t = t - 2 | 0) << 2) + A | 0) >> 2] = b[s >> 2] - b[n >> 2], b[(s = n - 12 | 0) >> 2] = b[s >> 2] - b[n - 4 >> 2], (0 | e) < (0 | t););
										if (b[(n = (t = (e << 2) + A | 0) - 8 | 0) >> 2] = b[n >> 2] - (b[t >> 2] << 1), f = f + 1 | 0, t = e + 1 | 0, (0 | e) == (0 | i)) break;
									}
								}
							}
						}
					}
					function Se(e, r, A, i, t, f, n) {
						var o, s = 0, c = 0, u = 0, l = 0, k = P(0), g = P(0), v = P(0), h = P(0), p = 0, m = 0, B = 0, C = P(0), Q = P(0), D = 0, y = 0;
						if (u = b[e + 24 >> 2], s = b[e >> 2], !((0 | f) <= 0)) {
							if (f >>> 0 >= 8) for (l = -8 & f; u = (u = (((((((s << 1 & -4) + u | 0) + (-4 & s) | 0) + (s >> 3 << 2) | 0) + (s >> 4 << 2) | 0) + (s >> 5 << 2) | 0) + (s >> 6 << 2) | 0) + (s >> 7 << 2) | 0) + ((s >>= 8) << 2) | 0, (0 | l) != (0 | (c = c + 8 | 0)););
							if (l = 7 & f) for (c = 0; u = ((s >>= 1) << 2) + u | 0, (0 | l) != (0 | (c = c + 1 | 0)););
						}
						if (c = (t << 1 & -4) + A | 0, o = b[8 + ((f << 2) + e | 0) >> 2], (0 | s) <= 3) be(o, c);
						else {
							for (D = (0 | (l = s >> 2)) <= 1 ? 1 : l, e = 0, m = (w((p = s >> 1) - 1 | 0, n) << 2) + r | 0, f = b[o + 44 >> 2], y = 0 - (n <<= 1) << 2; B = (a[f >> 1] << 3) + c | 0, v = d[r >> 2], h = d[(e << 2) + u >> 2], k = d[(e + l << 2) + u >> 2], g = d[m >> 2], d[B >> 2] = P(v * h) - P(k * g), d[B + 4 >> 2] = P(g * h) + P(v * k), f = f + 2 | 0, m = m + y | 0, r = (n << 2) + r | 0, (0 | D) != (0 | (e = e + 1 | 0)););
							if (be(o, c), !((0 | s) < 4)) for (r = (0 | (e = l + 1 >> 1)) <= 1 ? 1 : e, e = (p << 2) + c | 0, s = 0; v = d[(f = e - 4 | 0) >> 2], h = d[(e = e - 8 | 0) >> 2], k = d[c + 4 >> 2], g = d[(s << 2) + u >> 2], C = d[c >> 2], Q = d[(s + l << 2) + u >> 2], d[c >> 2] = P(k * g) + P(C * Q), d[f >> 2] = P(k * Q) - P(g * C), k = d[((f = -1 ^ s) + l << 2) + u >> 2], g = d[(f + p << 2) + u >> 2], d[e >> 2] = P(v * k) + P(h * g), d[c + 4 >> 2] = P(v * g) - P(k * h), c = c + 8 | 0, (0 | r) != (0 | (s = s + 1 | 0)););
						}
						if ((0 | t) >= 2) for (e = (0 | t) / 2 | 0, s = (r = t << 2) + A | 0, u = r + i | 0, c = 0; v = d[(u = u - 4 | 0) >> 2], h = d[A >> 2], k = d[(s = s - 4 | 0) >> 2], g = d[i >> 2], d[A >> 2] = P(v * h) - P(k * g), d[s >> 2] = P(g * h) + P(k * v), i = i + 4 | 0, A = A + 4 | 0, (0 | e) != (0 | (c = c + 1 | 0)););
					}
					function Oe(e, r, A, i, t, f, n, a, o, s, c) {
						var u = 0, l = P(0), b = P(0), k = P(0), g = P(0), v = P(0), h = 0, p = 0, m = 0, B = 0, C = P(0), Q = P(0), D = P(0), y = P(0), I = 0, E = P(0), z = P(0), Z = P(0);
						e: {
							if (!(f != P(0) | n != P(0))) {
								if ((0 | e) == (0 | r)) break e;
								vr(e, r, t << 2);
								return;
							}
							if (h = -2 - (u = (0 | i) <= 15 ? 15 : i) | 0, p = -1 ^ u, m = 1 - u | 0, B = 0 - u | 0, i = w(o, 12), C = P(d[i + 11800 >> 2] * n), Q = P(d[i + 11796 >> 2] * n), D = P(d[i + 11792 >> 2] * n), (0 | (A = (0 | (i = (0 | A) <= 15 ? 15 : A)) == (0 | u) && f == n ? (0 | a) != (0 | o) ? c : 0 : c)) > 0) {
								for (a = w(a, 12), E = P(d[a + 11800 >> 2] * f), z = P(d[a + 11796 >> 2] * f), Z = P(d[a + 11792 >> 2] * f), l = d[(m << 2) + r >> 2], b = d[(B << 2) + r >> 2], k = d[(p << 2) + r >> 2], y = d[(h << 2) + r >> 2], c = 0; f = d[(a = c << 2) + s >> 2], g = P(f * f), v = P(P(1) - g), f = d[8 + ((c - u << 2) + r | 0) >> 2], o = (c - i << 2) + r | 0, d[e + a >> 2] = P(P(C * g) * P(y + f)) + P(P(P(Q * g) * P(l + k)) + P(P(P(D * g) * b) + P(P(P(E * v) * P(d[o + 8 >> 2] + d[o - 8 >> 2])) + P(P(P(z * v) * P(d[o + 4 >> 2] + d[o - 4 >> 2])) + P(P(P(Z * v) * d[o >> 2]) + d[r + a >> 2]))))), y = k, k = b, b = l, l = f, (0 | A) != (0 | (c = c + 1 | 0)););
								I = A;
							}
							if (n == P(0)) {
								if ((0 | e) == (0 | r)) break e;
								vr(e + (i = A << 2) | 0, r + i | 0, t - A << 2);
								return;
							}
							if (!((0 | (t = t - I | 0)) <= 0)) for (A = e + (i = I << 2) | 0, k = d[(r = r + i | 0) + (h << 2) >> 2], f = d[r + (p << 2) >> 2], l = d[r + (B << 2) >> 2], b = d[r + (m << 2) >> 2], c = 0; e = c << 2, n = d[8 + (r + (c - u << 2) | 0) >> 2], d[e + A >> 2] = P(C * P(k + n)) + P(P(Q * P(f + b)) + P(P(D * l) + d[e + r >> 2])), k = f, f = l, l = b, b = n, (0 | t) != (0 | (c = c + 1 | 0)););
						}
					}
					function Ue(e, r, A, i) {
						var t = 0, f = 0, n = 0, a = 0, o = 0, s = 0, c = 0, u = 0;
						e: {
							r: {
								if ((0 | i) > 0) {
									if ((0 | A) <= 0) break r;
									if (A >>> 0 < i >>> 0) break e;
									if (i >>> 0 >= 8) for (s = -8 & i; b[(t << 2) + r >> 2] = t, b[((f = 1 | t) << 2) + r >> 2] = f, b[((f = 2 | t) << 2) + r >> 2] = f, b[((f = 3 | t) << 2) + r >> 2] = f, b[((f = 4 | t) << 2) + r >> 2] = f, b[((f = 5 | t) << 2) + r >> 2] = f, b[((f = 6 | t) << 2) + r >> 2] = f, b[((f = 7 | t) << 2) + r >> 2] = f, t = t + 8 | 0, (0 | s) != (0 | (n = n + 8 | 0)););
									if (n = 7 & i) for (; b[(t << 2) + r >> 2] = t, t = t + 1 | 0, (0 | n) != (0 | (a = a + 1 | 0)););
									if (n = 1, (0 | i) > 1) for (;;) {
										s = b[(n << 2) + e >> 2], t = n;
										A: {
											for (;;) {
												if ((0 | (c = b[(f = (a = t - 1 | 0) << 2) + e >> 2])) <= (0 | s)) break A;
												if (b[(o = t << 2) + e >> 2] = c, b[r + o >> 2] = b[r + f >> 2], f = (0 | t) > 1, t = a, !f) break;
											}
											t = 0;
										}
										if (b[(t <<= 2) + e >> 2] = s, b[r + t >> 2] = n, (0 | (n = n + 1 | 0)) == (0 | i)) break;
									}
									if ((0 | A) > (0 | i)) for (s = i - 2 | 0, c = ((i << 2) + e | 0) - 4 | 0, a = i;;) {
										if ((0 | (f = b[(a << 2) + e >> 2])) < b[c >> 2]) {
											n = t = s;
											A: if (!((0 | i) < 2)) for (;;) {
												if ((0 | (o = b[(n = t << 2) + e >> 2])) <= (0 | f)) {
													n = t;
													break A;
												}
												if (b[(u = n + 4 | 0) + e >> 2] = o, b[r + u >> 2] = b[r + n >> 2], n = -1, o = (0 | t) > 0, t = t - 1 | 0, !o) break;
											}
											b[(t = 4 + (n << 2) | 0) + e >> 2] = f, b[r + t >> 2] = a;
										}
										if ((0 | (a = a + 1 | 0)) == (0 | A)) break;
									}
									return;
								}
								Cr(10250, 3383, 51), l();
							}
							Cr(10226, 3383, 52), l();
						}
						Cr(5834, 3383, 53), l();
					}
					function Je(e) {
						var r = 0, A = 0, i = 0, t = 0, f = 0, n = 0, a = 0, l = 0;
						u(+e), r = 0 | o(1), o(0);
						e: {
							if ((t = r >>> 20 & 2047) - 969 >>> 0 >= 63) {
								if (t >>> 0 < 969) return e + 1;
								if (u(+e), r = 0 | o(1), i = 0 | o(0), !(t >>> 0 < 1033)) {
									if (A = 0, !i & -1048576 == (0 | r)) break e;
									if (t >>> 0 >= 2047) return e + 1;
									if ((0 | r) > 0 | (0 | r) >= 0) return h[8 + (r = S - 16 | 0) >> 3] = 3105036184601418e216, 3105036184601418e216 * h[r + 8 >> 3];
									if (!(r >>> 0 < 3230714880)) return h[8 + (r = S - 16 | 0) >> 3] = 12882297539194267e-247, 12882297539194267e-247 * h[r + 8 >> 3];
								}
								t = !(i << 1) & -2129002496 == (0 | (r = r << 1 | i >>> 31)) | r >>> 0 < 2165964800 ? t : 0;
							}
							if (n = (A = (e -= (f = (A = h[6023]) + e) - A) * e) * A * (e * h[6028] + h[6027]), A *= e * h[6026] + h[6025], e *= h[6024], u(+f), o(1), l = 0 | o(0), e = n + (A + (e + h[48232 + (i = l << 4 & 2032) >> 3])), a = b[(i = i + 48240 | 0) >> 2], r = (l << 13) + (r = b[i + 4 >> 2]) | 0, r = (i = (i = a) + (a = 0) | 0) >>> 0 < a >>> 0 ? r + 1 | 0 : r, !t) return -2147483648 & l ? (s(0, 0 | i), s(1, r + 1071644672 | 0), (e = (f = (A = +c()) * e) + A) < 1 && (b[8 + (r = S - 16 | 0) >> 2] = 0, b[r + 12 >> 2] = 1048576, h[r + 8 >> 3] = 22250738585072014e-324 * h[r + 8 >> 3], e = 0 == (e = (n = e + 1) + (f + (A - e) + (e + (1 - n))) + -1) ? 0 : e), e *= 22250738585072014e-324) : (s(0, 0 | i), s(1, r + -1048576 | 0), e = (A = +c()) * e + A, e += e), e;
							s(0, 0 | i), s(1, 0 | r), A = (A = +c()) * e + A;
						}
						return A;
					}
					function Ke(e, r, A) {
						var i, t = 0, f = 0;
						if (A >>> 0 >= 512) return V(0 | e, 0 | r, 0 | A), e;
						i = e + A | 0;
						e: if (3 & (e ^ r)) if (i >>> 0 < 4) A = e;
						else if ((t = i - 4 | 0) >>> 0 < e >>> 0) A = e;
						else for (A = e; n[0 | A] = k[0 | r], n[A + 1 | 0] = k[r + 1 | 0], n[A + 2 | 0] = k[r + 2 | 0], n[A + 3 | 0] = k[r + 3 | 0], r = r + 4 | 0, t >>> 0 >= (A = A + 4 | 0) >>> 0;);
						else {
							r: if (3 & e) if (A) for (A = e;;) {
								if (n[0 | A] = k[0 | r], r = r + 1 | 0, !(3 & (A = A + 1 | 0))) break r;
								if (!(A >>> 0 < i >>> 0)) break;
							}
							else A = e;
							else A = e;
							if (!((t = -4 & i) >>> 0 < 64 || (f = t + -64 | 0) >>> 0 < A >>> 0)) for (; b[A >> 2] = b[r >> 2], b[A + 4 >> 2] = b[r + 4 >> 2], b[A + 8 >> 2] = b[r + 8 >> 2], b[A + 12 >> 2] = b[r + 12 >> 2], b[A + 16 >> 2] = b[r + 16 >> 2], b[A + 20 >> 2] = b[r + 20 >> 2], b[A + 24 >> 2] = b[r + 24 >> 2], b[A + 28 >> 2] = b[r + 28 >> 2], b[A + 32 >> 2] = b[r + 32 >> 2], b[A + 36 >> 2] = b[r + 36 >> 2], b[A + 40 >> 2] = b[r + 40 >> 2], b[A + 44 >> 2] = b[r + 44 >> 2], b[A + 48 >> 2] = b[r + 48 >> 2], b[A + 52 >> 2] = b[r + 52 >> 2], b[A + 56 >> 2] = b[r + 56 >> 2], b[A + 60 >> 2] = b[r + 60 >> 2], r = r - -64 | 0, f >>> 0 >= (A = A - -64 | 0) >>> 0;);
							if (A >>> 0 >= t >>> 0) break e;
							for (; b[A >> 2] = b[r >> 2], r = r + 4 | 0, t >>> 0 > (A = A + 4 | 0) >>> 0;);
						}
						if (A >>> 0 < i >>> 0) for (; n[0 | A] = k[0 | r], r = r + 1 | 0, (0 | i) != (0 | (A = A + 1 | 0)););
						return e;
					}
					function qe(e, r, A) {
						var i, t = P(0), f = 0, n = 0, a = P(0), o = P(0), s = 0, c = P(0), u = 0, l = 0, b = 0, k = 0, g = 0, v = 0;
						c = d[r >> 2], i = wr(e, 0, A << 2);
						e: if (d[r >> 2] > P(1000000013351432e-25)) for (g = (0 | A) > 0 ? A : 0, u = 1;;) {
							if ((0 | (e = l)) == (0 | g)) break e;
							if (e) {
								if (l = 1 & e, 1 != (0 | e)) for (k = -2 & e, t = P(0), A = 0, f = 0; t = P(P(d[((b = 1 | A) << 2) + i >> 2] * d[(e - b << 2) + r >> 2]) + P(P(d[(A << 2) + i >> 2] * d[(e - A << 2) + r >> 2]) + t)), A = A + 2 | 0, (0 | k) != (0 | (f = f + 2 | 0)););
								else t = P(0), A = 0;
								l && (t = P(P(d[(A << 2) + i >> 2] * d[(e - A << 2) + r >> 2]) + t));
							} else t = P(0);
							if (t = P(P(-P(t + d[((l = e + 1 | 0) << 2) + r >> 2])) / c), d[(e << 2) + i >> 2] = t, e) {
								if (k = 1 & (f = (A = u >>> 1 | 0) >>> 0 <= 1 ? 1 : A), A = 0, u >>> 0 >= 4) for (b = 2147483646 & f, f = 0; a = d[(s = (n = A << 2) + i | 0) >> 2], v = s, o = d[(s = (e + (-1 ^ A) << 2) + i | 0) >> 2], d[v >> 2] = P(t * o) + a, d[s >> 2] = o + P(t * a), a = d[(n = (4 | n) + i | 0) >> 2], s = n, o = d[(n = ((e - A << 2) + i | 0) - 8 | 0) >> 2], d[s >> 2] = P(t * o) + a, d[n >> 2] = o + P(t * a), A = A + 2 | 0, (0 | b) != (0 | (f = f + 2 | 0)););
								k && (a = d[(f = (A << 2) + i | 0) >> 2], o = d[(e = (e + (-1 ^ A) << 2) + i | 0) >> 2], d[f >> 2] = P(t * o) + a, d[e >> 2] = o + P(t * a));
							}
							if (u = u + 1 | 0, (c = P(c - P(P(t * t) * c))) <= P(d[r >> 2] * P(.0010000000474974513))) break;
						}
					}
					function _e(e) {
						var r = 0, A = 0, i = 0, t = 0, f = 0, n = 0, a = 0, l = 0;
						u(+e), r = 0 | o(1), o(0);
						e: {
							if ((r = r >>> 20 & 2047) - 969 >>> 0 < 63) l = r;
							else {
								if (r >>> 0 < 969) return e + 1;
								if (!(r >>> 0 < 1033)) {
									if (u(+e), i = 0 | o(1), A = 0, !(0 | o(0)) & -1048576 == (0 | i)) break e;
									return r >>> 0 >= 2047 ? e + 1 : (0 | i) < 0 ? (h[8 + (r = S - 16 | 0) >> 3] = 12882297539194267e-247, 12882297539194267e-247 * h[r + 8 >> 3]) : (h[8 + (r = S - 16 | 0) >> 3] = 3105036184601418e216, 3105036184601418e216 * h[r + 8 >> 3]);
								}
							}
							if (A = h[6016], f = (A = (e = (A = (t = h[6015] * e + A) - A) * h[6018] + (A * h[6017] + e)) * e) * A * (e * h[6022] + h[6021]), A *= e * h[6020] + h[6019], u(+t), o(1), a = 0 | o(0), e = f + (A + (h[48232 + (i = a << 4 & 2032) >> 3] + e)), n = b[(i = i + 48240 | 0) >> 2], r = (a << 13) + (r = b[i + 4 >> 2]) | 0, r = (i = (i = n) + (n = 0) | 0) >>> 0 < n >>> 0 ? r + 1 | 0 : r, !l) return -2147483648 & a ? (s(0, 0 | i), s(1, r + 1071644672 | 0), (e = (t = (A = +c()) * e) + A) < 1 && (b[8 + (r = S - 16 | 0) >> 2] = 0, b[r + 12 >> 2] = 1048576, h[r + 8 >> 3] = 22250738585072014e-324 * h[r + 8 >> 3], e = 0 == (e = (f = e + 1) + (t + (A - e) + (e + (1 - f))) + -1) ? 0 : e), e *= 22250738585072014e-324) : (s(0, 0 | i), s(1, r - 1058013184 | 0), e = 5486124068793689e288 * ((A = +c()) * e + A)), e;
							s(0, 0 | i), s(1, 0 | r), A = (A = +c()) * e + A;
						}
						return A;
					}
					function $e(e, r, A, i, t, f, n, a, o) {
						var s, c = P(0), u = 0, l = 0, b = 0, k = 0, g = 0;
						s = (0 | t) / (0 | (u = 48e3 / (0 | o) | 0)) | 0;
						e: if (1 == (0 | n)) {
							if (!((0 | s) <= 0)) {
								if (o = 0, 1 != (0 | s)) for (g = -2 & s, t = 0; l = o << 2, c = d[(w(o, u) << 2) + a >> 2], c = P(c * c), d[l + r >> 2] = d[e + l >> 2] * P(P(c * i) + P(P(P(1) - c) * A)), k = (l = 1 | o) << 2, c = d[(w(u, l) << 2) + a >> 2], c = P(c * c), d[k + r >> 2] = d[e + k >> 2] * P(P(c * i) + P(P(P(1) - c) * A)), o = o + 2 | 0, (0 | g) != (0 | (t = t + 2 | 0)););
								1 & s && (t = o << 2, c = d[(w(o, u) << 2) + a >> 2], c = P(c * c), d[t + r >> 2] = d[e + t >> 2] * P(P(c * i) + P(P(P(1) - c) * A)));
							}
						} else {
							if (o = 0, (0 | s) <= 0) break e;
							for (; t = o << 3, c = d[(w(o, u) << 2) + a >> 2], c = P(c * c), c = P(P(c * i) + P(P(P(1) - c) * A)), d[t + r >> 2] = d[e + t >> 2] * c, d[(t |= 4) + r >> 2] = d[e + t >> 2] * c, (0 | s) != (0 | (o = o + 1 | 0)););
						}
						for (u = (0 | n) <= 1 ? 1 : n, t = 0, a = s + 1 | 0, g = w(n, s), l = f - s & 1, k = (0 - f | 0) == (-1 ^ s);;) {
							if (!((0 | f) <= (0 | s) || (o = s, l && (d[(o = t + g << 2) + r >> 2] = d[e + o >> 2] * i, o = a), k))) for (; b = w(n, o) + t << 2, d[b + r >> 2] = d[e + b >> 2] * i, b = w(o + 1 | 0, n) + t << 2, d[b + r >> 2] = d[e + b >> 2] * i, (0 | (o = o + 2 | 0)) != (0 | f););
							if ((0 | u) == (0 | (t = t + 1 | 0))) break;
						}
					}
					function er(e, r, A, i) {
						var t = 0, f = 0, n = 0, o = 0, s = 0, c = 0, u = 0, l = 0, k = 0, g = 0, v = 0, d = 0;
						if (o = 31 - (k = m(i)) | 0, !((0 | (t = i)) < 2)) {
							if (g = 1 & (f = 1 + ((t = i - 2 | 0) >>> 1 | 0) | 0), t >>> 0 < 2) f = 0, t = i;
							else for (u = -2 & f, f = 0, t = i; l = a[(6 | (s = f << 1)) + A >> 1], v = w(l, l), l = a[(4 | s) + A >> 1], c = t, t = a[(2 | s) + A >> 1], d = w(t, t), t = a[A + s >> 1], t = (v + w(l, l) >>> o) + (c + (d + w(t, t) >>> o | 0)) | 0, f = f + 4 | 0, (0 | u) != (0 | (n = n + 2 | 0)););
							n = -2 & i, g && (c = t, f = a[(2 | (t = f << 1)) + A >> 1], t = a[A + t >> 1], t = c + (w(f, f) + w(t, t) >>> o | 0) | 0);
						}
						if ((0 | i) > (0 | n) && (c = t, t = a[(n << 1) + A >> 1], t = c + (w(t, t) >>> o | 0) | 0), n = 0, o = (0 | (t = 34 - (k + m(t) | 0) | 0)) > 0 ? t : 0, t = 0, !((0 | i) < 2)) {
							if (k = 1 & (f = 1 + ((t = i - 2 | 0) >>> 1 | 0) | 0), t >>> 0 < 2) t = 0, f = 0;
							else for (g = -2 & f, t = 0, f = 0; u = a[(6 | (s = f << 1)) + A >> 1], l = w(u, u), u = a[(4 | s) + A >> 1], c = t, t = a[(2 | s) + A >> 1], v = w(t, t), t = a[A + s >> 1], t = (l + w(u, u) >>> o) + (c + (v + w(t, t) >>> o | 0)) | 0, f = f + 4 | 0, (0 | g) != (0 | (n = n + 2 | 0)););
							n = -2 & i, k && (c = t, f = a[(2 | (t = f << 1)) + A >> 1], t = a[A + t >> 1], t = c + (w(f, f) + w(t, t) >>> o | 0) | 0);
						}
						(0 | i) > (0 | n) && (A = a[(n << 1) + A >> 1], t = (w(A, A) >>> o | 0) + t | 0), b[r >> 2] = o, b[e >> 2] = t;
					}
					function rr(e, r, A) {
						var i, t = 0, f = 0, n = 0, a = 0, o = 0, s = 0, c = 0, u = 0, b = 0, k = 0;
						S = i = S - 400 | 0;
						e: {
							r: {
								if (A >>> 0 <= 24) {
									if (k = 1 & (o = A + 1 | 0), A) break r;
									break e;
								}
								Cr(6220, 4169, 44), l();
							}
							for (o &= -2; b = (n << 4) + i | 0, t = +d[(n << 2) + r >> 2], h[b >> 3] = t, h[b + 8 >> 3] = t, a = ((b = 1 | n) << 4) + i | 0, t = +d[(b << 2) + r >> 2], h[a >> 3] = t, h[a + 8 >> 3] = t, n = n + 2 | 0, (0 | o) != (0 | (f = f + 2 | 0)););
						}
						if (k && (o = (n << 4) + i | 0, t = +d[(n << 2) + r >> 2], h[o >> 3] = t, h[o + 8 >> 3] = t), (0 | A) > 0) for (r = 0, k = 0 - A | 0, o = A;;) {
							if (f = r, s = (r << 2) + e | 0, r = r + 1 | 0, t = h[i + 8 >> 3], t = -h[(r << 4) + i >> 3] / (t > 9999999717180685e-25 ? t : 9999999717180685e-25), d[s >> 2] = t, !((0 | A) <= (0 | f))) {
								if (n = 0, (0 | k) != (-1 ^ f)) for (b = -2 & o, f = 0; c = h[(a = (r + n << 4) + i | 0) >> 3], s = a, u = h[8 + (a = (n << 4) + i | 0) >> 3], h[s >> 3] = u * t + c, h[a + 8 >> 3] = u + c * t, s = ((a = 1 | n) + r << 4) + i | 0, c = h[8 + (a = (a << 4) + i | 0) >> 3], u = h[s >> 3], h[s >> 3] = c * t + u, h[a + 8 >> 3] = c + u * t, n = n + 2 | 0, (0 | b) != (0 | (f = f + 2 | 0)););
								1 & o && (c = h[(f = (r + n << 4) + i | 0) >> 3], s = f, u = h[8 + (f = (n << 4) + i | 0) >> 3], h[s >> 3] = u * t + c, h[f + 8 >> 3] = u + c * t);
							}
							if (o = o - 1 | 0, (0 | r) == (0 | A)) break;
						}
						return S = i + 400 | 0, P(h[i + 8 >> 3]);
					}
					function Ar(e, r, A, i) {
						var t, f, n, o = 0, s = 0, c = 0, u = 0, l = 0, k = 0, g = 0;
						for (t = s = S, o = b[e + 268 >> 2], S = s = s - (31 + (o << 2) & -16) | 0, c = b[e + 36 >> 2], b[s + 8 >> 2] = b[e + 32 >> 2], b[s + 12 >> 2] = c, c = b[e + 28 >> 2], b[s >> 2] = b[e + 24 >> 2], b[s + 4 >> 2] = c, f = s + 16 | 0, n = b[e + 272 >> 2];;) {
							if (ar(e, f, A, c = (0 | i) < (0 | o) ? i : o), u = 0, (0 | (k = c << 17)) > 0) for (; g = w(65535 & u, 12) >>> 16 | 0, o = s + (u >> 16 << 1) | 0, o = (0 | (o = ((((((w(a[2 + (l = 12528 + (g << 3) | 0) >> 1], a[o + 2 >> 1]) + w(a[l >> 1], a[o >> 1]) | 0) + w(a[l + 4 >> 1], a[o + 4 >> 1]) | 0) + w(a[l + 6 >> 1], a[o + 6 >> 1]) | 0) + w(a[6 + (l = 12616 + (0 - g << 3) | 0) >> 1], a[o + 8 >> 1]) | 0) + w(a[l + 4 >> 1], a[o + 10 >> 1]) | 0) + w(a[l + 2 >> 1], a[o + 12 >> 1]) | 0) + w(a[l >> 1], a[o + 14 >> 1]) | 0)) <= 1073725439 ? (0 | (o = 1 + (o >> 14) >> 1)) <= -32768 ? -32768 : o : 32767, a[r >> 1] = o, r = r + 2 | 0, (0 | k) > (0 | (u = u + n | 0)););
							if (!((0 | (i = i - c | 0)) > 0)) break;
							u = b[4 + (o = s + (c << 2) | 0) >> 2], b[s >> 2] = b[o >> 2], b[s + 4 >> 2] = u, u = b[o + 12 >> 2], b[s + 8 >> 2] = b[o + 8 >> 2], b[s + 12 >> 2] = u, A = (c << 1) + A | 0, o = b[e + 268 >> 2];
						}
						A = b[4 + (r = s + (c << 2) | 0) >> 2], b[e + 24 >> 2] = b[r >> 2], b[e + 28 >> 2] = A, A = b[r + 12 >> 2], b[e + 32 >> 2] = b[r + 8 >> 2], b[e + 36 >> 2] = A, S = t;
					}
					function ir(e, r, A) {
						var i, t, f, n = 0, a = 0, o = 0, s = 0;
						if (a = r << 4, n = b[(A << 2) + e >> 2], 8 != (0 | A)) {
							if (!((0 | A) <= 0) && (o = r << 20 >> 16, a = 1 + (a >> 15) >> 1, 1 & A ? n = b[((r = A - 1 | 0) << 2) + e >> 2] + ((w(n >> 16, o) + w(n, a) | 0) + (w(65535 & n, o) >> 16) | 0) | 0 : r = A, 1 != (0 | A))) for (; A = b[((s = r - 1 | 0) << 2) + e >> 2] + ((w(n >> 16, o) + w(n, a) | 0) + (w(65535 & n, o) >> 16) | 0) | 0, r = r - 2 | 0, n = ((w(A >> 16, o) + w(A, a) | 0) + (w(65535 & A, o) >> 16) | 0) + b[(r << 2) + e >> 2] | 0, s >>> 0 > 1;);
							return n;
						}
						return r = r << 20 >> 16, A = 1 + (a >> 15) >> 1, n = b[e + 28 >> 2] + ((w(r, n >> 16) + w(A, n) | 0) + (w(r, 65535 & n) >> 16) | 0) | 0, a = b[e >> 2], o = b[e + 4 >> 2], s = b[e + 8 >> 2], i = b[e + 12 >> 2], t = b[e + 16 >> 2], f = b[e + 20 >> 2], e = ((b[e + 24 >> 2] + w(A, n) | 0) + w(r, n >> 16) | 0) + (w(r, 65535 & n) >> 16) | 0, e = ((f + w(e, A) | 0) + w(r, e >> 16) | 0) + (w(r, 65535 & e) >> 16) | 0, e = ((t + w(e, A) | 0) + w(r, e >> 16) | 0) + (w(r, 65535 & e) >> 16) | 0, e = ((i + w(e, A) | 0) + w(r, e >> 16) | 0) + (w(r, 65535 & e) >> 16) | 0, e = ((s + w(e, A) | 0) + w(r, e >> 16) | 0) + (w(r, 65535 & e) >> 16) | 0, e = ((o + w(e, A) | 0) + w(r, e >> 16) | 0) + (w(r, 65535 & e) >> 16) | 0, ((a + w(e, A) | 0) + w(r, e >> 16) | 0) + (w(r, 65535 & e) >> 16) | 0;
					}
					function tr(e) {
						var r = 0, A = 0, i = 0, t = 0, f = 0, n = 0, a = 0, l = 0, b = 0, k = 0;
						if (u(+e), i = 0 | o(1), t = 0 | o(0), r = i >>> 16 | 0, 198911 == (0 | (l = i - 1072562176 | 0)) | l >>> 0 < 198911) return !t & 1072693248 == (0 | i) ? 0 : (k = (e += -1) + (b = (A = e + (A = 134217728 * e) - A) * A * (a = h[6292]))) + ((n = e * (f = e * e)) * (n * (n * (n * h[6302] + (f * h[6301] + (e * h[6300] + h[6299]))) + (f * h[6298] + (e * h[6297] + h[6296]))) + (f * h[6295] + (e * h[6294] + h[6293]))) + ((e - A) * a * (e + A) + (b + (e - k))));
						e: {
							if (r - 32752 >>> 0 <= 4294934559) {
								if (!(2147483647 & i | t)) return h[8 + (t = S - 16 | 0) >> 3] = -1, h[t + 8 >> 3] / 0;
								if (!t & 2146435072 == (0 | i)) break e;
								if (!(!!(32752 & ~r) & r >>> 0 <= 32767)) return (e -= e) / e;
								u(4503599627370496 * e), i = 0 | o(1), t = 0 | o(0), i = i - 54525952 | 0;
							}
							l = r = i - 1072037888 | 0, f = +(r >> 20), r = (r >>> 13 & 127) << 4, n = f * h[6285] + h[r + 50432 >> 3], e = h[r + 50424 >> 3], s(0, t - 0 | 0), s(1, i - ((-1048576 & l) + (t >>> 0 < 0) | 0) | 0), e = (a = n + (e *= +c() - h[r + 52472 >> 3] - h[r + 52480 >> 3])) + (e * (A = e * e) * (A * (e * h[6291] + h[6290]) + (e * h[6289] + h[6288])) + (A * h[6287] + (f * h[6286] + (e + (n - a)))));
						}
						return e;
					}
					function fr(e, r, A, i, t, f) {
						var n, a, o, s, c, u = 0, l = 0, k = 0, g = P(0), v = 0, h = 0, p = P(0);
						for (a = (0 | f) <= 1 ? 1 : f, o = -2 & r, s = 1 & r, n = A - r & 3, c = (-1 ^ r) + A >>> 0 < 3;;) {
							if (!((0 | r) <= 0)) {
								if (k = w(b[e + 8 >> 2], v), f = 0, u = 0, 1 != (0 | r)) for (; g = d[33520 + (f << 2) >> 2], h = (l = f + k << 2) + t | 0, p = P(P(1.4426950408889634 * tr(+d[i + l >> 2])) - g), d[h >> 2] = p, g = d[33520 + ((l = 1 | f) << 2) >> 2], h = (l = k + l << 2) + t | 0, p = P(P(1.4426950408889634 * tr(+d[i + l >> 2])) - g), d[h >> 2] = p, f = f + 2 | 0, (0 | o) != (0 | (u = u + 2 | 0)););
								s && (g = d[33520 + (f << 2) >> 2], h = (f = f + k << 2) + t | 0, p = P(P(1.4426950408889634 * tr(+d[i + f >> 2])) - g), d[h >> 2] = p);
							}
							if (!((0 | r) >= (0 | A))) {
								if (k = w(b[e + 8 >> 2], v), u = 0, f = r, n) for (; b[(f + k << 2) + t >> 2] = -1050673152, f = f + 1 | 0, (0 | n) != (0 | (u = u + 1 | 0)););
								if (!c) for (; b[(u = (f + k << 2) + t | 0) >> 2] = -1050673152, b[u + 4 >> 2] = -1050673152, b[u + 8 >> 2] = -1050673152, b[u + 12 >> 2] = -1050673152, (0 | (f = f + 4 | 0)) != (0 | A););
							}
							if ((0 | a) == (0 | (v = v + 1 | 0))) break;
						}
					}
					function nr(e, r) {
						var A = 0, i = 0, t = 0, f = 0, o = 0, s = 0, c = 0, u = 0, l = 0, g = 0, v = 0, d = 0;
						for (d = 1;;) {
							g = (A << 2) + e | 0, t = w(A, 3) + r | 0, f = 2147483647, A = 0;
							e: {
								r: {
									A: {
										i: {
											for (;;) {
												if (l = A + 1 | 0, u = a[16352 + (A << 1) >> 1], o = a[16352 + (l << 1) >> 1] - u | 0, o = u + (v = (w(65535 & o, 6554) >>> 16 | 0) + w(o >> 16, 6554) | 0) | 0, (i = ((i = (s = b[g >> 2] - o | 0) >> 31) ^ s) - i | 0) >>> 0 >= f >>> 0) {
													A = k[0 | t];
													break e;
												}
												if (n[0 | t] = A, n[t + 1 | 0] = 0, f = w(v, 3) + u | 0, i >>> 0 <= (i = ((c = (s = b[g >> 2] - f | 0) >> 31) ^ s) - c | 0) >>> 0) break r;
												if (n[0 | t] = A, n[t + 1 | 0] = 1, c = w(v, 5) + u | 0, i >>> 0 <= (i = ((o = (s = b[g >> 2] - c | 0) >> 31) ^ s) - o | 0) >>> 0) break A;
												if (n[0 | t] = A, n[t + 1 | 0] = 2, o = w(v, 7) + u | 0, i >>> 0 <= (i = ((f = (s = b[g >> 2] - o | 0) >> 31) ^ s) - f | 0) >>> 0) break e;
												if (n[0 | t] = A, n[t + 1 | 0] = 3, c = w(v, 9) + u | 0, i >>> 0 <= (f = ((f = (u = b[g >> 2] - c | 0) >> 31) ^ u) - f | 0) >>> 0) break i;
												if (n[0 | t] = A, n[t + 1 | 0] = 4, 15 == (0 | (A = l))) break;
											}
											A = 14;
											break e;
										}
										c = o;
										break e;
									}
									c = f;
									break e;
								}
								c = o;
							}
							if (l = (A << 24 >> 24) / 3 | 0, n[t + 2 | 0] = l, n[0 | t] = w(l, -3) + A, b[g >> 2] = c, A = 1, l = d, d = 0, !l) break;
						}
						b[e >> 2] = b[e >> 2] - b[e + 4 >> 2];
					}
					function ar(e, r, A, i) {
						var t = 0, f = 0, n = 0, o = 0, s = 0, c = 0, u = 0, l = 0, k = 0, g = 0, v = 0, d = 0, h = 0, P = 0, p = 0;
						if ((0 | i) > 0) {
							for (o = b[e + 20 >> 2], f = b[e + 16 >> 2], s = b[e + 12 >> 2], c = b[e + 8 >> 2], n = b[e + 4 >> 2], u = b[e >> 2]; v = 32767, k = (l << 2) + r | 0, g = a[(d = l << 1) + A >> 1] << 10, h = (w(65535 & (t = g - u | 0), 1746) >>> 16 | 0) + w(t >> 16, 1746) | 0, u = (w(65535 & (t = (P = u + h | 0) - n | 0), 14986) >>> 16 | 0) + w(t >> 16, 14986) | 0, t = (0 | (c = ((w(65535 & (n = (t = u + n | 0) - c | 0), -26453) >> 16) + w(n >> 16, -26453) | 0) + t | 0)) <= 33553919 ? (0 | (t = 1 + (c >> 9) >> 1)) <= -32768 ? -32768 : t : 32767, a[k >> 1] = t, k = (w(65535 & (t = g - s | 0), 6854) >>> 16 | 0) + w(t >> 16, 6854) | 0, p = (w(65535 & (t = (s = k + s | 0) - f | 0), 25769) >>> 16 | 0) + w(t >> 16, 25769) | 0, (0 | (o = ((w(65535 & (f = (t = p + f | 0) - o | 0), -9994) >> 16) + w(f >> 16, -9994) | 0) + t | 0)) <= 33553919 && (v = (0 | (t = 1 + (o >> 9) >> 1)) <= -32768 ? -32768 : t), c = n + c | 0, n = u + P | 0, u = g + h | 0, o = f + o | 0, f = s + p | 0, s = g + k | 0, a[(d << 1 | 2) + r >> 1] = v, (0 | (l = l + 1 | 0)) != (0 | i););
							b[e + 20 >> 2] = o, b[e + 16 >> 2] = f, b[e + 12 >> 2] = s, b[e + 8 >> 2] = c, b[e + 4 >> 2] = n, b[e >> 2] = u;
						}
					}
					function or(e) {
						var r = 0, A = 0, i = 0, t = 0, f = 0, n = 0, a = 0, l = 0, b = 0, k = 0, g = 0, v = 0, d = 0;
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
									if (t = 1072693248, k = -1023, 1072693248 != (0 | r)) {
										t = r;
										break r;
									}
									if (i) break r;
									return 0;
								}
								u(0x40000000000000 * e), r = 0 | o(1), i = 0 | o(0), t = r, k = -1077;
							}
							f = .30102999566361177 * (g = +(((r = t + 614242 | 0) >>> 20 | 0) + k | 0)), s(0, 0 | i), s(1, 1072079006 + (1048575 & r) | 0), e = (l = (a = (A = +c() - 1) / (A + 2)) * a) * l, u(+(A - (n = A * (.5 * A)))), r = 0 | o(1), o(0), s(0, 0), s(1, 0 | r), e = (d = f + (v = .4342944818781689 * (b = +c()))) + (v + (f - d) + (.4342944818781689 * (e = a * (n + (e * (e * (.15313837699209373 * e + .22222198432149784) + .3999999999940942) + l * (e * (e * (.14798198605116586 * e + .1818357216161805) + .2857142874366239) + .6666666666666735))) + (A - b - n)) + (3694239077158931e-28 * g + 25082946711645275e-27 * (e + b))));
						}
						return e;
					}
					function sr(e, r, A, i) {
						var t, f, n, a = 0, o = 0, s = 0, c = 0, u = 0, k = 0, g = 0;
						if (n = a = S, f = w(r, A), S = t = a - (15 + (f << 2) & -16) | 0, (0 | A) > 0) {
							if (i) for (u = -2 & r, k = 1 & r, c = 39240 + (A << 2) | 0, i = 0;;) {
								if (!((0 | r) <= 0)) {
									if (o = w(b[c + (i << 2) >> 2], r), a = 0, s = 0, 1 != (0 | r)) for (; d[(a + o << 2) + t >> 2] = d[(w(A, a) + i << 2) + e >> 2], d[(o + (g = 1 | a) << 2) + t >> 2] = d[(w(A, g) + i << 2) + e >> 2], a = a + 2 | 0, (0 | u) != (0 | (s = s + 2 | 0)););
									k && (d[(a + o << 2) + t >> 2] = d[(w(A, a) + i << 2) + e >> 2]);
								}
								if ((0 | (i = i + 1 | 0)) == (0 | A)) break;
							}
							else for (u = -2 & r, k = 1 & r, i = 0;;) {
								if (!((0 | r) <= 0)) {
									if (o = w(r, i), a = 0, s = 0, 1 != (0 | r)) for (; d[(a + o << 2) + t >> 2] = d[(w(A, a) + i << 2) + e >> 2], d[((c = 1 | a) + o << 2) + t >> 2] = d[(w(A, c) + i << 2) + e >> 2], a = a + 2 | 0, (0 | u) != (0 | (s = s + 2 | 0)););
									k && (d[(a + o << 2) + t >> 2] = d[(w(A, a) + i << 2) + e >> 2]);
								}
								if ((0 | (i = i + 1 | 0)) == (0 | A)) break;
							}
							Ke(e, t, f << 2), S = n;
							return;
						}
						Cr(9055, 3543, 591), l();
					}
					function cr(e, r, A, i) {
						var t = 0, f = 0;
						if (i = (t = b[e + 28 >> 2]) >>> i | 0, (0 | r) > 0 ? (A = (r = r + A | 0) - 1 | 0, b[e + 32 >> 2] = (t + b[e + 32 >> 2] | 0) - w(i, k[0 | A]), i = w(i, k[0 | A] - k[0 | r] | 0)) : i = t - w(i, k[r + A | 0]) | 0, b[e + 28 >> 2] = i, i >>> 0 <= 8388608) for (r = b[e + 32 >> 2];;) {
							if (255 == (0 | (t = r >>> 23 | 0))) b[e + 36 >> 2] = b[e + 36 >> 2] + 1;
							else {
								if (A = r >>> 31 | 0, (0 | (i = b[e + 40 >> 2])) >= 0 && (r = b[e + 24 >> 2], v[e + 4 >> 2] > r + b[e + 8 >> 2] >>> 0 ? (b[e + 24 >> 2] = r + 1, n[r + b[e >> 2] | 0] = A + i, r = 0) : r = -1, b[e + 44 >> 2] = r | b[e + 44 >> 2]), r = b[e + 36 >> 2]) for (f = A - 1 | 0; i = -1, A = b[e + 24 >> 2], v[e + 4 >> 2] > A + b[e + 8 >> 2] >>> 0 && (b[e + 24 >> 2] = A + 1, n[A + b[e >> 2] | 0] = f, i = 0, r = b[e + 36 >> 2]), r = r - 1 | 0, b[e + 36 >> 2] = r, b[e + 44 >> 2] = b[e + 44 >> 2] | i, r;);
								b[e + 40 >> 2] = 255 & t, i = b[e + 28 >> 2], r = b[e + 32 >> 2];
							}
							if (i <<= 8, b[e + 28 >> 2] = i, r = r << 8 & 2147483392, b[e + 32 >> 2] = r, b[e + 20 >> 2] = b[e + 20 >> 2] + 8, !(i >>> 0 < 8388609)) break;
						}
					}
					function ur(e, r, A, i, t, f) {
						var n, o, s, c = P(0), u = 0, l = P(0), k = 0, v = 0, h = 0, p = 0, m = 0, B = 0, C = 0, D = 0, y = 0, I = 0, E = 0, z = P(0), Z = P(0), G = P(0);
						for (o = (0 | t) <= 1 ? 1 : t, s = b[e + 44 >> 2] << f, n = b[e + 32 >> 2];;) {
							if ((0 | i) > 0) for (D = w(h, s), y = w(b[e + 8 >> 2], h), m = g[n >> 1], k = 0;;) {
								if (t = m << 16 >> 16, I = k, (0 | (u = (m = a[((k = k + 1 | 0) << 1) + n >> 1]) - t << f)) <= 0) l = P(0);
								else {
									if (v = ((t << f) + D << 2) + r | 0, B = 0, l = P(0), t = 0, u >>> 0 >= 4) for (E = -4 & u, C = 0; c = d[(12 | (p = t << 2)) + v >> 2], z = P(c * c), c = d[(8 | p) + v >> 2], Z = P(c * c), c = d[(4 | p) + v >> 2], G = P(c * c), c = d[v + p >> 2], l = P(z + P(Z + P(G + P(P(c * c) + l)))), t = t + 4 | 0, (0 | E) != (0 | (C = C + 4 | 0)););
									if (u &= 3) for (; c = d[(t << 2) + v >> 2], l = P(P(c * c) + l), t = t + 1 | 0, (0 | u) != (0 | (B = B + 1 | 0)););
								}
								if (d[(y + I << 2) + A >> 2] = Q(P(l + P(10000000272452012e-43))), (0 | i) == (0 | k)) break;
							}
							if ((0 | o) == (0 | (h = h + 1 | 0))) break;
						}
					}
					function lr() {
						M(59412, 3245), W(59436, 2157, 1, 1, 0), y(59448, 2057, 1, -128, 127), y(59472, 2050, 1, -128, 127), y(59460, 2048, 1, 0, 255), y(59484, 1484, 2, -32768, 32767), y(59496, 1475, 2, 0, 65535), y(59508, 1536, 4, -2147483648, 2147483647), y(59520, 1527, 4, 0, -1), y(59532, 2771, 4, -2147483648, 2147483647), y(59544, 2762, 4, 0, -1), XA(59556, 1587, -2147483648, 2147483647), XA(59568, 1586, 0, -1), N(59580, 1580, 4), N(59592, 3153, 8), z(54828, 2789), z(54900, 6784), E(54972, 4, 2776), E(55048, 2, 2801), E(55124, 4, 2816), X(55152, 2179), D(55192, 0, 6715), D(55232, 0, 6817), D(55272, 1, 6745), D(55312, 2, 6280), D(55352, 3, 6311), D(55392, 4, 6351), D(55432, 5, 6380), D(55472, 4, 6854), D(55512, 5, 6884), D(55232, 0, 6482), D(55272, 1, 6449), D(55312, 2, 6548), D(55352, 3, 6514), D(55392, 4, 6682), D(55432, 5, 6648), D(55552, 8, 6615), D(55592, 9, 6581), D(55632, 6, 6418), D(55672, 7, 6923);
					}
					function br(e, r, A, i) {
						var t = 0, f = 0;
						if (t = ((f = b[e + 28 >> 2]) >>> 0) / (i >>> 0) | 0, r ? (b[e + 32 >> 2] = b[e + 32 >> 2] + (f + w(t, r - i | 0) | 0), i = w(t, A - r | 0)) : i = f + w(t, A - i | 0) | 0, b[e + 28 >> 2] = i, i >>> 0 <= 8388608) for (r = b[e + 32 >> 2];;) {
							if (255 == (0 | (t = r >>> 23 | 0))) b[e + 36 >> 2] = b[e + 36 >> 2] + 1;
							else {
								if (A = r >>> 31 | 0, (0 | (i = b[e + 40 >> 2])) >= 0 && (r = b[e + 24 >> 2], v[e + 4 >> 2] > r + b[e + 8 >> 2] >>> 0 ? (b[e + 24 >> 2] = r + 1, n[r + b[e >> 2] | 0] = A + i, r = 0) : r = -1, b[e + 44 >> 2] = r | b[e + 44 >> 2]), r = b[e + 36 >> 2]) for (f = A - 1 | 0; i = -1, A = b[e + 24 >> 2], v[e + 4 >> 2] > A + b[e + 8 >> 2] >>> 0 && (b[e + 24 >> 2] = A + 1, n[A + b[e >> 2] | 0] = f, i = 0, r = b[e + 36 >> 2]), r = r - 1 | 0, b[e + 36 >> 2] = r, b[e + 44 >> 2] = b[e + 44 >> 2] | i, r;);
								b[e + 40 >> 2] = 255 & t, i = b[e + 28 >> 2], r = b[e + 32 >> 2];
							}
							if (i <<= 8, b[e + 28 >> 2] = i, r = r << 8 & 2147483392, b[e + 32 >> 2] = r, b[e + 20 >> 2] = b[e + 20 >> 2] + 8, !(i >>> 0 < 8388609)) break;
						}
					}
					function kr(e, r, A) {
						var i = P(0), t = 0, f = 0, n = P(0), a = 0, o = 0, s = 0, c = 0, u = P(0), l = P(0), b = P(0);
						if (!((0 | r) <= 0)) {
							if (a = 3 & r, !(r >>> 0 < 4)) for (c = -4 & r; i = d[(12 | (f = t << 2)) + e >> 2], u = P(i * i), i = d[(8 | f) + e >> 2], l = P(i * i), i = d[(4 | f) + e >> 2], b = P(i * i), i = d[e + f >> 2], n = P(u + P(l + P(b + P(P(i * i) + n)))), t = t + 4 | 0, (0 | c) != (0 | (o = o + 4 | 0)););
							if (a) for (; i = d[(t << 2) + e >> 2], n = P(P(i * i) + n), t = t + 1 | 0, (0 | (s = s + 1 | 0)) != (0 | a););
							if (!((0 | r) <= 0)) {
								if (A = P(P(P(1) / P(Q(P(n + P(10000000036274937e-31))))) * A), r >>> 0 >= 4) for (f = -4 & r, t = 0; d[e >> 2] = A * d[e >> 2], d[e + 4 >> 2] = A * d[e + 4 >> 2], d[e + 8 >> 2] = A * d[e + 8 >> 2], d[e + 12 >> 2] = A * d[e + 12 >> 2], e = e + 16 | 0, (0 | f) != (0 | (t = t + 4 | 0)););
								if (r &= 3) for (t = 0; d[e >> 2] = A * d[e >> 2], e = e + 4 | 0, (0 | r) != (0 | (t = t + 1 | 0)););
							}
						}
					}
					function gr(e, r, A, i, t, f) {
						var n, a = 0, o = 0, s = 0, c = P(0), u = 0;
						n = o = S, S = o = o - (15 + (f << 2) & -16) | 0;
						e: {
							if ((0 | f) > 0) {
								if ((0 | i) < 0) break e;
								if (i) {
									for (o = Ke(o, e, f << 2); c = d[(s = a << 2) + A >> 2], d[o + s >> 2] = d[e + s >> 2] * c, d[(s = (-1 ^ a) + f << 2) + o >> 2] = c * d[e + s >> 2], (0 | (a = a + 1 | 0)) != (0 | i););
									e = o;
								}
								if (Fe(e, e, r, u = f - t | 0, t + 1 | 0), a = 0, (0 | t) >= 0) for (s = 0 - t | 0, o = (u << 2) + e | 0;;) {
									if (c = P(0), A = a, !((0 | (a = a + u | 0)) >= (0 | f)) && (t - A & 1 && (c = P(P(d[(a << 2) + e >> 2] * d[o >> 2]) + P(0)), a = a + 1 | 0), (-1 ^ A) != (0 | s))) for (; c = P(P(d[((i = a + 1 | 0) << 2) + e >> 2] * d[(i - A << 2) + e >> 2]) + P(P(d[(a << 2) + e >> 2] * d[(a - A << 2) + e >> 2]) + c)), (0 | (a = a + 2 | 0)) != (0 | f););
									if (d[(i = (A << 2) + r | 0) >> 2] = c + d[i >> 2], a = A + 1 | 0, (0 | A) == (0 | t)) break;
								}
								S = n;
								return;
							}
							Cr(8980, 3872, 276), l();
						}
						Cr(9106, 3872, 277), l();
					}
					function vr(e, r, A) {
						var i = 0, t = 0;
						e: if ((0 | e) != (0 | r)) {
							if (r - (t = e + A | 0) >>> 0 <= 0 - (A << 1) >>> 0) return Ke(e, r, A);
							if (i = 3 & (e ^ r), e >>> 0 < r >>> 0) {
								if (i) i = e;
								else {
									if (3 & e) for (i = e;;) {
										if (!A) break e;
										if (n[0 | i] = k[0 | r], r = r + 1 | 0, A = A - 1 | 0, !(3 & (i = i + 1 | 0))) break;
									}
									else i = e;
									if (!(A >>> 0 <= 3)) for (; b[i >> 2] = b[r >> 2], r = r + 4 | 0, i = i + 4 | 0, (A = A - 4 | 0) >>> 0 > 3;);
								}
								if (A) for (; n[0 | i] = k[0 | r], i = i + 1 | 0, r = r + 1 | 0, A = A - 1 | 0;);
							} else {
								if (!i) {
									if (3 & t) for (;;) {
										if (!A) break e;
										if (n[0 | (i = (A = A - 1 | 0) + e | 0)] = k[r + A | 0], !(3 & i)) break;
									}
									if (!(A >>> 0 <= 3)) for (; b[(A = A - 4 | 0) + e >> 2] = b[r + A >> 2], A >>> 0 > 3;);
								}
								if (!A) break e;
								for (; n[(A = A - 1 | 0) + e | 0] = k[r + A | 0], A;);
							}
						}
						return e;
					}
					function dr(e, r, A, i, t) {
						var f = 0, a = 0, o = 0, s = 0, c = 0, u = 0, l = 0, g = 0, v = 0;
						if ((0 | t) > 0) for (; zA(b[(u = (c << 2) + r | 0) >> 2]), f = e + c | 0, a = w((zA(b[u >> 2]) << 16) - 136970240 >> 16, 2251) >>> 16 | 0, n[0 | f] = a, o = (0 | (a = (0 | (a = a + (n[0 | A] > a << 24 >> 24) << 24 >> 24)) > 0 ? a : 0)) >= 63 ? 63 : a, n[0 | f] = o, a = n[0 | A], i | c ? (o = o - a | 0, n[0 | f] = o, o = (0 | (o = (0 | (o = ((0 | (a = (l = n[0 | A]) + 8 | 0)) < (0 | (s = o << 24 >> 24)) ? a + (505 + (s - l | 0) >>> 1 | 0) : o) << 24 >> 24)) <= -4 ? -4 : o)) >= 36 ? 36 : o, n[0 | f] = o, s = (0 | a) < (0 | o) ? (0 | (a = k[0 | A] + ((o << 1) - a | 0) << 24 >> 24)) >= 63 ? 63 : a : o + k[0 | A] | 0, n[0 | A] = s, n[0 | f] = k[0 | f] + 4, f = k[0 | A]) : (s = f, f = a - 4 | 0, o &= 255, f = (0 | a) > 67 ? 63 : (0 | f) > (0 | o) ? f : o, n[0 | s] = f, n[0 | A] = f), g = u, v = vA(((0 | (f = (w(f = f << 24 >> 24, 7281) >> 16) + w(f, 29) | 0)) >= 1877 ? 1877 : f) + 2090 | 0), b[g >> 2] = v, (0 | (c = c + 1 | 0)) != (0 | t););
					}
					function hr(e, r, A) {
						var i = 0, t = 0, f = 0;
						if (A = (t = b[e + 28 >> 2]) - (i = t >>> A | 0) | 0, r ? b[e + 32 >> 2] = A + b[e + 32 >> 2] : i = A, b[e + 28 >> 2] = i, i >>> 0 <= 8388608) for (A = b[e + 32 >> 2];;) {
							if (255 == (0 | (t = A >>> 23 | 0))) b[e + 36 >> 2] = b[e + 36 >> 2] + 1;
							else {
								if (r = A >>> 31 | 0, (0 | (i = b[e + 40 >> 2])) >= 0 && (A = b[e + 24 >> 2], v[e + 4 >> 2] > A + b[e + 8 >> 2] >>> 0 ? (b[e + 24 >> 2] = A + 1, n[A + b[e >> 2] | 0] = r + i, A = 0) : A = -1, b[e + 44 >> 2] = A | b[e + 44 >> 2]), A = b[e + 36 >> 2]) for (f = r - 1 | 0; i = -1, r = b[e + 24 >> 2], v[e + 4 >> 2] > r + b[e + 8 >> 2] >>> 0 && (b[e + 24 >> 2] = r + 1, n[r + b[e >> 2] | 0] = f, i = 0, A = b[e + 36 >> 2]), A = A - 1 | 0, b[e + 36 >> 2] = A, b[e + 44 >> 2] = b[e + 44 >> 2] | i, A;);
								b[e + 40 >> 2] = 255 & t, i = b[e + 28 >> 2], A = b[e + 32 >> 2];
							}
							if (i <<= 8, b[e + 28 >> 2] = i, A = A << 8 & 2147483392, b[e + 32 >> 2] = A, b[e + 20 >> 2] = b[e + 20 >> 2] + 8, !(i >>> 0 < 8388609)) break;
						}
					}
					function wr(e, r, A) {
						var i = 0, t = 0, f = 0, a = 0;
						if (A && (n[0 | e] = r, n[(i = e + A | 0) - 1 | 0] = r, !(A >>> 0 < 3 || (n[e + 2 | 0] = r, n[e + 1 | 0] = r, n[i - 3 | 0] = r, n[i - 2 | 0] = r, A >>> 0 < 7 || (n[e + 3 | 0] = r, n[i - 4 | 0] = r, A >>> 0 < 9 || (t = (i = 0 - e & 3) + e | 0, r = w(255 & r, 16843009), b[t >> 2] = r, b[(A = (i = A - i & -4) + t | 0) - 4 >> 2] = r, i >>> 0 < 9 || (b[t + 8 >> 2] = r, b[t + 4 >> 2] = r, b[A - 8 >> 2] = r, b[A - 12 >> 2] = r, i >>> 0 < 25 || (b[t + 24 >> 2] = r, b[t + 20 >> 2] = r, b[t + 16 >> 2] = r, b[t + 12 >> 2] = r, b[A - 16 >> 2] = r, b[A - 20 >> 2] = r, b[A - 24 >> 2] = r, b[A - 28 >> 2] = r, (A = i - (a = 4 & t | 24) | 0) >>> 0 < 32)))))))) for (i = dA(r, 0, 1, 1), f = O, r = t + a | 0; b[r + 24 >> 2] = i, b[r + 28 >> 2] = f, b[r + 16 >> 2] = i, b[r + 20 >> 2] = f, b[r + 8 >> 2] = i, b[r + 12 >> 2] = f, b[r >> 2] = i, b[r + 4 >> 2] = f, r = r + 32 | 0, (A = A - 32 | 0) >>> 0 > 31;);
						return e;
					}
					function Pr(e, r, A) {
						switch (r - 9 | 0) {
							case 0:
								r = b[A >> 2], b[A >> 2] = r + 4, b[e >> 2] = b[r >> 2];
								return;
							case 6:
								r = b[A >> 2], b[A >> 2] = r + 4, r = a[r >> 1], b[e >> 2] = r, b[e + 4 >> 2] = r >> 31;
								return;
							case 7:
								r = b[A >> 2], b[A >> 2] = r + 4, b[e >> 2] = g[r >> 1], b[e + 4 >> 2] = 0;
								return;
							case 8:
								r = b[A >> 2], b[A >> 2] = r + 4, r = n[0 | r], b[e >> 2] = r, b[e + 4 >> 2] = r >> 31;
								return;
							case 9:
								r = b[A >> 2], b[A >> 2] = r + 4, b[e >> 2] = k[0 | r], b[e + 4 >> 2] = 0;
								return;
							case 16: r = b[A >> 2] + 7 & -8, b[A >> 2] = r + 8, h[e >> 3] = h[r >> 3];
							default: return;
							case 1:
							case 4:
							case 14:
								r = b[A >> 2], b[A >> 2] = r + 4, r = b[r >> 2], b[e >> 2] = r, b[e + 4 >> 2] = r >> 31;
								return;
							case 2:
							case 5:
							case 11:
							case 15:
								r = b[A >> 2], b[A >> 2] = r + 4, b[e >> 2] = b[r >> 2], b[e + 4 >> 2] = 0;
								return;
							case 3:
							case 10:
							case 12:
							case 13:
						}
						r = b[A >> 2] + 7 & -8, b[A >> 2] = r + 8, A = b[r + 4 >> 2], b[e >> 2] = b[r >> 2], b[e + 4 >> 2] = A;
					}
					function pr(e, r) {
						var A, i, t, f = 0;
						S = A = S + -64 | 0, f = b[e >> 2], i = b[f - 4 >> 2], t = b[f - 8 >> 2], b[A + 28 >> 2] = 0, b[A + 32 >> 2] = 0, b[A + 36 >> 2] = 0, b[A + 40 >> 2] = 0, b[A + 44 >> 2] = 0, b[A + 48 >> 2] = 0, b[A + 52 >> 2] = 0, b[A + 56 >> 2] = 0, f = 0, n[A + 59 | 0] = 0, n[A + 60 | 0] = 0, n[A + 61 | 0] = 0, n[A + 62 | 0] = 0, b[A + 20 >> 2] = 0, b[A + 24 >> 2] = 0, b[A + 16 >> 2] = 59060, b[A + 12 >> 2] = e, b[A + 8 >> 2] = r, e = e + t | 0;
						e: if (uA(i, r, 0)) b[A + 56 >> 2] = 1, KA[b[b[i >> 2] + 20 >> 2]](i, A + 8 | 0, e, e, 1, 0), f = 1 == b[A + 32 >> 2] ? e : 0;
						else {
							KA[b[b[i >> 2] + 24 >> 2]](i, A + 8 | 0, e, 1, 0);
							r: switch (b[A + 44 >> 2]) {
								case 0:
									f = 1 == b[A + 48 >> 2] && 1 == b[A + 36 >> 2] && 1 == b[A + 40 >> 2] ? b[A + 28 >> 2] : 0;
									break e;
								case 1: break r;
								default: break e;
							}
							1 != b[A + 32 >> 2] && b[A + 48 >> 2] | 1 != b[A + 36 >> 2] | 1 != b[A + 40 >> 2] || (f = b[A + 24 >> 2]);
						}
						return S = A - -64 | 0, f;
					}
					function mr(e, r, A, i, t) {
						var f = 0, n = 0, o = 0, s = 0, c = 0, u = 0, b = 0, k = 0;
						e: {
							r: {
								if ((0 | t) > 5) {
									if (1 & t) break r;
									if ((0 | i) < (0 | t)) break e;
									if ((0 | i) > (0 | t)) for (k = t >>> 0 < 7, o = t;;) {
										if (s = (f = (b = o << 1) + r | 0) - 2 | 0, c = ((((w(a[A + 2 >> 1], a[f - 4 >> 1]) + w(a[A >> 1], a[s >> 1]) | 0) + w(a[A + 4 >> 1], a[f - 6 >> 1]) | 0) + w(a[A + 6 >> 1], a[f - 8 >> 1]) | 0) + w(a[A + 8 >> 1], a[f - 10 >> 1]) | 0) + w(a[A + 10 >> 1], a[f - 12 >> 1]) | 0, n = 6, !k) for (; c = (c + w(a[(u = n << 1) + A >> 1], a[s - u >> 1]) | 0) + w(a[(2 | u) + A >> 1], a[(~n << 1) + s >> 1]) | 0, (0 | (n = n + 2 | 0)) < (0 | t););
										if (f = (0 | (f = 1 + ((a[f >> 1] << 12) - c >> 11) >> 1)) <= -32768 ? -32768 : f, a[e + b >> 1] = (0 | f) >= 32767 ? 32767 : f, (0 | (o = o + 1 | 0)) == (0 | i)) break;
									}
									wr(e, 0, t << 1);
									return;
								}
								Cr(7347, 3577, 67), l();
							}
							Cr(10871, 3577, 68), l();
						}
						Cr(2062, 3577, 69), l();
					}
					function Br(e, r, A) {
						var i = 0, t = 0, f = 0, n = 0, a = 0;
						b[e + 24 >> 2] = 0, b[e + 28 >> 2] = 128, b[e + 16 >> 2] = 0, b[e + 20 >> 2] = 9, b[e + 8 >> 2] = 0, b[e + 12 >> 2] = 0, b[e + 4 >> 2] = A, b[e >> 2] = r, A && (b[e + 24 >> 2] = 1, t = k[0 | r], f = 1), b[e + 44 >> 2] = 0, b[e + 40 >> 2] = t, b[e + 28 >> 2] = 32768, b[e + 20 >> 2] = 17, a = t >>> 1 ^ 127, b[e + 32 >> 2] = a, A >>> 0 <= f >>> 0 ? i = f : (i = f + 1 | 0, b[e + 24 >> 2] = i, n = k[r + f | 0]), b[e + 40 >> 2] = n, b[e + 28 >> 2] = 8388608, b[e + 20 >> 2] = 25, a = 255 ^ ((t << 8 | n) >>> 1 & 255 | a << 8), b[e + 32 >> 2] = a, f = 0, A >>> 0 <= i >>> 0 ? (t = i, i = 0) : (t = i + 1 | 0, b[e + 24 >> 2] = t, i = k[r + i | 0]), b[e + 40 >> 2] = i, b[e + 28 >> 2] = -2147483648, b[e + 20 >> 2] = 33, n = 255 ^ ((i | n << 8) >>> 1 & 255 | a << 8), b[e + 32 >> 2] = n, A >>> 0 > t >>> 0 && (b[e + 24 >> 2] = t + 1, f = k[r + t | 0]), b[e + 40 >> 2] = f, b[e + 32 >> 2] = 255 ^ ((i << 8 | f) >>> 1 & 255 | n << 8);
					}
					function Cr(e, r, A) {
						var i, t, f = 0;
						if (S = f = S - 16 | 0, b[f + 8 >> 2] = e, b[f + 4 >> 2] = A, b[f >> 2] = r, r = b[14632], S = t = S - 16 | 0, b[t + 12 >> 2] = f, A = 0, S = i = S - 208 | 0, b[i + 204 >> 2] = f, wr(e = i + 160 | 0, 0, 40), b[i + 200 >> 2] = b[i + 204 >> 2], !((0 | oe(0, i + 200 | 0, i + 80 | 0, e)) < 0)) {
							e = b[r + 76 >> 2] >= 0, f = b[r >> 2], b[r + 72 >> 2] <= 0 && (b[r >> 2] = -33 & f);
							e: {
								r: {
									if (b[r + 48 >> 2]) {
										if (b[r + 16 >> 2]) break r;
									} else b[r + 48 >> 2] = 80, b[r + 28 >> 2] = 0, b[r + 16 >> 2] = 0, b[r + 20 >> 2] = 0, A = b[r + 44 >> 2], b[r + 44 >> 2] = i;
									if (CA(r)) break e;
								}
								oe(r, i + 200 | 0, i + 80 | 0, i + 160 | 0);
							}
							A && (KA[b[r + 36 >> 2]](r, 0, 0), b[r + 48 >> 2] = 0, b[r + 44 >> 2] = A, b[r + 28 >> 2] = 0, b[r + 16 >> 2] = 0, b[r + 20 >> 2] = 0), b[r >> 2] = b[r >> 2] | 32 & f;
						}
						S = i + 208 | 0, S = t + 16 | 0, Z(), l();
					}
					function Qr(e, r, A) {
						var i = 0, t = 0, f = 0, n = 0, a = P(0), o = P(0), s = P(0), c = 0, u = 0, l = 0, b = 0, k = 0, g = 0, v = 0;
						if (u = 1, (0 | A) > 0) for (;;) {
							if (b = (t = b) + 1 | 0, s = d[(k = t << 2) + r >> 2], t) {
								if (g = 1 & (f = (i = u >>> 1 | 0) >>> 0 <= 1 ? 1 : i), i = 0, u >>> 0 >= 4) for (v = 2147483646 & f, f = 0; a = d[(c = (n = i << 2) + e | 0) >> 2], l = c, o = d[(c = (t + (-1 ^ i) << 2) + e | 0) >> 2], d[l >> 2] = P(o * s) + a, d[c >> 2] = o + P(a * s), a = d[(n = (4 | n) + e | 0) >> 2], l = n, o = d[(n = ((t - i << 2) + e | 0) - 8 | 0) >> 2], d[l >> 2] = P(o * s) + a, d[n >> 2] = o + P(a * s), i = i + 2 | 0, (0 | v) != (0 | (f = f + 2 | 0)););
								g && (a = d[(f = (i << 2) + e | 0) >> 2], o = d[(t = (t + (-1 ^ i) << 2) + e | 0) >> 2], d[f >> 2] = P(o * s) + a, d[t >> 2] = o + P(a * s));
							}
							if (d[e + k >> 2] = -s, u = u + 1 | 0, (0 | A) == (0 | b)) break;
						}
					}
					function Dr(e, r, A) {
						var i = 0, t = 0, f = 0, n = 0, o = 0, s = 0;
						e: {
							if ((0 | A) > 0) {
								if (f = 1, 1 & A) break e;
								if (t = a[r >> 1], t = (i = 131072 / (((0 | (i = a[r + 2 >> 1] - t | 0)) <= 1 ? 1 : i) >>> 0) | 0) + (131072 / (((0 | t) <= 1 ? 1 : t) >>> 0) | 0) | 0, a[e >> 1] = t >>> 0 >= 32767 ? 32767 : t, t = A - 1 | 0, A >>> 0 >= 3) for (; i = i + (s = 131072 / (((0 | (i = a[(o = (n = 2 + (A = f << 1) | 0) + r | 0) >> 1] - a[r + A >> 1] | 0)) <= 1 ? 1 : i) >>> 0) | 0) | 0, a[e + A >> 1] = (0 | i) >= 32767 ? 32767 : i, A = s + (i = 131072 / (((0 | (A = a[((f = f + 2 | 0) << 1) + r >> 1] - a[o >> 1] | 0)) <= 1 ? 1 : A) >>> 0) | 0) | 0, a[e + n >> 1] = (0 | A) >= 32767 ? 32767 : A, (0 | t) > (0 | f););
								r = (131072 / (32768 - a[(A = t << 1) + r >> 1] >>> 0) | 0) + i | 0, a[e + A >> 1] = (0 | r) >= 32767 ? 32767 : r;
								return;
							}
							Cr(10274, 3956, 51), l();
						}
						Cr(11065, 3956, 52), l();
					}
					function yr(e, r, A) {
						var i, t = 0, f = 0, o = 0, s = 0, c = 0, u = 0;
						if (S = i = S - 80 | 0, AA(i + 32 | 0, i - -64 | 0, A, n[0 | r]), !((0 | (s = (t = g[A + 2 >> 1]) << 16 >> 16)) <= 0)) {
							for (u = a[A + 4 >> 1]; o = (f = n[r + t | 0]) << 10, f = (0 | f) > 0 ? o - 102 | 0 : (102 | o) & f >> 31, o = t - 1 | 0, c = (w(f >> 16, u) + (w(k[o + (i - -64 | 0) | 0], c << 16 >> 16) >> 8) | 0) + (w(65534 & f, u) >> 16) | 0, a[(o << 1) + i >> 1] = c, f = t >>> 0 > 1, t = o, f;);
							if (!((0 | s) <= 0)) for (f = (r = w(n[0 | r], s)) + b[A + 8 >> 2] | 0, o = b[A + 12 >> 2] + (r << 1) | 0, t = 0; r = (0 | (r = ((a[(c = t << 1) + i >> 1] << 14) / a[o + c >> 1] | 0) + (k[t + f | 0] << 7) | 0)) > 0 ? r : 0, a[e + c >> 1] = (0 | r) >= 32767 ? 32767 : r, (0 | (t = t + 1 | 0)) < (0 | (s = a[A + 2 >> 1])););
						}
						De(e, b[A + 36 >> 2], s), S = i + 80 | 0;
					}
					function Ir(e, r, A, i) {
						var t = 0, f = 0, n = 0;
						e: {
							if ((0 | (t = b[e + 284 >> 2])) <= (0 | i)) {
								if ((0 | t) < (0 | (n = b[e + 292 >> 2]))) break e;
								Ke((f = e + 168 | 0) + (n << 1) | 0, A, t = t - n << 1);
								r: {
									switch (b[e + 264 >> 2] - 1 | 0) {
										case 0:
											SA(e, r, f, b[e + 284 >> 2]), SA(e, (b[e + 288 >> 2] << 1) + r | 0, A + t | 0, i - b[e + 284 >> 2] | 0);
											break r;
										case 1:
											Ar(e, r, f, b[e + 284 >> 2]), Ar(e, (b[e + 288 >> 2] << 1) + r | 0, A + t | 0, i - b[e + 284 >> 2] | 0);
											break r;
										case 2:
											le(e, r, f, b[e + 284 >> 2]), le(e, (b[e + 288 >> 2] << 1) + r | 0, A + t | 0, i - b[e + 284 >> 2] | 0);
											break r;
									}
									Ke(Ke(r, f, b[e + 284 >> 2] << 1) + (b[e + 288 >> 2] << 1) | 0, A + t | 0, i - b[e + 284 >> 2] << 1);
								}
								return Ke(f, (i - (e = b[e + 292 >> 2]) << 1) + A | 0, e << 1), 0;
							}
							Cr(1151, 3604, 184), l();
						}
						Cr(1191, 3604, 186), l();
					}
					function Er(e) {
						var r = 0, A = 0, i = 0, t = 0, f = 0, n = 0, o = 0, s = 0, c = 0;
						if (wr(e + 4 | 0, 0, 4260), b[e >> 2] = 65536, b[e + 2376 >> 2] = 1, r = 32767 / ((i = b[e + 2340 >> 2]) + 1 | 0) | 0, !((0 | i) <= 0)) {
							if (i >>> 0 >= 4) for (c = -4 & i, f = e + 4052 | 0; A = r + A | 0, a[(n = t << 1) + f >> 1] = A, A = r + A | 0, a[(2 | n) + f >> 1] = A, A = r + A | 0, a[(4 | n) + f >> 1] = A, A = r + A | 0, a[(6 | n) + f >> 1] = A, t = t + 4 | 0, (0 | c) != (0 | (o = o + 4 | 0)););
							if (i &= 3) for (; A = r + A | 0, a[4052 + ((t << 1) + e | 0) >> 1] = A, t = t + 1 | 0, (0 | i) != (0 | (s = s + 1 | 0)););
						}
						return b[(r = e + 4148 | 0) >> 2] = 0, b[r + 4 >> 2] = 3176576, b[(r = e + 4244 | 0) >> 2] = 65536, b[r + 4 >> 2] = 65536, b[(r = e + 4256 | 0) >> 2] = 2, b[r + 4 >> 2] = 20, b[e + 4172 >> 2] = b[e + 2328 >> 2] << 7, 0;
					}
					function zr(e, r, A, i, t, f, n, o, s) {
						var c, u, k = 0, g = 0, v = 0, h = P(0), p = 0;
						if (u = w(b[e + 44 >> 2], n), c = b[e + 32 >> 2], g = w(a[c + (f << 1) >> 1], n), 1 != (0 | o) && (g = (0 | (e = (0 | u) / (0 | o) | 0)) > (0 | g) ? g : e), v = a[((t = s ? 0 : t) << 1) + c >> 1], o = (k = w(v, n)) << 2, e = A, (0 | k) > 0 && (e = wr(A, 0, o) + o | 0), (0 | (k = s ? 0 : f)) > (0 | t)) for (f = r + o | 0, r = t;;) {
							for (h = P(d[(o = r << 2) + i >> 2] + d[o + 33520 >> 2]), h = P(_e(.6931471805599453 * +(h > P(32) ? P(32) : h))), o = w(v << 16 >> 16, n), v = a[((r = r + 1 | 0) << 1) + c >> 1], p = w(v, n); d[e >> 2] = d[f >> 2] * h, e = e + 4 | 0, f = f + 4 | 0, (0 | p) > (0 | (o = o + 1 | 0)););
							if ((0 | r) == (0 | k)) break;
						}
						(0 | t) > (0 | k) && (Cr(3214, 3543, 263), l()), wr(((e = s ? 0 : g) << 2) + A | 0, 0, u - e << 2);
					}
					function Zr(e, r) {
						var A = 0, i = 0, t = 0, f = 0, n = 0, a = 0;
						if ((0 | r) >= 4) for (a = r - 3 | 0, f = -4 & r; A += (i = (A = +d[(12 | (n = t << 2)) + e >> 2]) * A) + ((A = +d[(8 | n) + e >> 2]) * A + ((A = +d[e + n >> 2]) * A + (A = +d[(4 | n) + e >> 2]) * A)), (0 | a) > (0 | (t = t + 4 | 0)););
						if (!((0 | r) <= (0 | f))) {
							if (n = (-1 ^ f) + r | 0, a = 3 & r) for (t = 0; A = (i = +d[(f << 2) + e >> 2]) * i + A, f = f + 1 | 0, (0 | a) != (0 | (t = t + 1 | 0)););
							if (!(n >>> 0 < 3)) for (; A = (i = +d[12 + (t = (f << 2) + e | 0) >> 2]) * i + ((i = +d[t + 8 >> 2]) * i + ((i = +d[t + 4 >> 2]) * i + ((i = +d[t >> 2]) * i + A))), (0 | (f = f + 4 | 0)) != (0 | r););
						}
						return A;
					}
					function Gr(e, r) {
						return e = wr(e, 0, 10064), b[e + 5092 >> 2] = r, r = zA(3932160), b[e + 4664 >> 2] = 1, r = (r << 8) - 524288 | 0, b[e + 12 >> 2] = r, b[e + 8 >> 2] = r, b[(e = e + 36 | 0) >> 2] = 0, b[e + 4 >> 2] = 0, b[e + 56 >> 2] = 0, b[e + 60 >> 2] = 5e3, b[e + 32 >> 2] = 0, b[e + 36 >> 2] = 0, b[e + 24 >> 2] = 0, b[e + 28 >> 2] = 0, b[e + 16 >> 2] = 0, b[e + 20 >> 2] = 0, b[e + 8 >> 2] = 0, b[e + 12 >> 2] = 0, b[e + 96 >> 2] = 25, b[e + 100 >> 2] = 16, b[e + 80 >> 2] = 858993, b[e + 84 >> 2] = 1342177, b[(r = e - -64 | 0) >> 2] = 2500, b[r + 4 >> 2] = 1600, b[e + 104 >> 2] = 12, b[e + 108 >> 2] = 15, b[e + 88 >> 2] = 1789569, b[e + 92 >> 2] = 50, b[e + 72 >> 2] = 1200, b[e + 76 >> 2] = 429496, b[e + 40 >> 2] = 25600, b[e + 44 >> 2] = 25600, b[e + 48 >> 2] = 25600, b[e + 52 >> 2] = 25600, 0;
					}
					function Nr(e, r, A) {
						var i = 0, t = 0, f = 0, n = 0, a = 0;
						if (n = 65532 & A) for (; d[(f = (i = t << 2) + e | 0) >> 2] = d[f >> 2] * r, d[(f = (4 | i) + e | 0) >> 2] = d[f >> 2] * r, d[(f = (8 | i) + e | 0) >> 2] = d[f >> 2] * r, d[(i = (12 | i) + e | 0) >> 2] = d[i >> 2] * r, n >>> 0 > (t = t + 4 | 0) >>> 0;);
						if (!((0 | A) <= (0 | t))) {
							if (n = (-1 ^ t) + A | 0, f = A - t & 3) for (i = 0; d[(a = (t << 2) + e | 0) >> 2] = d[a >> 2] * r, t = t + 1 | 0, (0 | f) != (0 | (i = i + 1 | 0)););
							if (!(n >>> 0 < 3)) for (; d[(i = (t << 2) + e | 0) >> 2] = d[i >> 2] * r, d[i + 4 >> 2] = d[i + 4 >> 2] * r, d[i + 8 >> 2] = d[i + 8 >> 2] * r, d[i + 12 >> 2] = d[i + 12 >> 2] * r, (0 | (t = t + 4 | 0)) != (0 | A););
						}
					}
					function Wr(e, r, A) {
						var i, t = 0, f = 0, a = 0, o = 0, s = 0;
						S = i = S - 16 | 0, a = -4;
						e: if (!((0 | A) <= 0)) {
							if (b[e + 4 >> 2]) {
								if ((k[0 | r] ^ k[0 | e]) >>> 0 > 3) break e;
							} else n[0 | e] = k[0 | r], o = e, s = pA(r, 8e3), b[o + 296 >> 2] = s;
							t = 1, f = -1;
							r: if (!((0 | A) <= 0)) {
								A: {
									switch (3 & k[0 | r]) {
										default:
											f = 2;
											break r;
										case 0: break A;
										case 3:
									}
									t = -4, A >>> 0 < 2 || (t = 63 & k[r + 1 | 0]);
								}
								f = t;
							}
							(0 | f) <= 0 || (t = b[e + 4 >> 2], (0 | w(b[e + 296 >> 2], f + t | 0)) > 960 || (0 | (a = Ne(r, A, i + 15 | 0, 8 + ((t << 2) + e | 0) | 0, 200 + ((t << 1) + e | 0) | 0, 0))) <= 0 || (b[e + 4 >> 2] = f + b[e + 4 >> 2], a = 0));
						}
						return S = i + 16 | 0, a;
					}
					function Mr(e, r, A) {
						if (!Gr(e = wr(e, 0, 20216), r) && !Gr(e + 10064 | 0, r)) return b[e + 20192 >> 2] = 1, b[e + 20196 >> 2] = 1, b[A >> 2] = 1, b[A + 4 >> 2] = 1, b[A + 8 >> 2] = b[e + 4556 >> 2], b[A + 12 >> 2] = b[e + 4564 >> 2], b[A + 16 >> 2] = b[e + 4568 >> 2], b[A + 20 >> 2] = b[e + 4572 >> 2], b[A + 24 >> 2] = b[e + 4612 >> 2], b[A + 28 >> 2] = b[e + 4608 >> 2], b[A + 32 >> 2] = b[e + 4616 >> 2], b[A + 36 >> 2] = b[e + 4624 >> 2], b[A + 40 >> 2] = b[e + 6088 >> 2], b[A + 48 >> 2] = b[e + 6076 >> 2], b[A + 52 >> 2] = b[e + 4676 >> 2], r = b[e + 4576 >> 2], b[A + 72 >> 2] = w(r << 16 >> 16, 1e3), b[A + 76 >> 2] = b[e + 4536 >> 2], b[A + 80 >> 2] = !(16 != (0 | r) || b[e + 28 >> 2]), 0;
						Cr(11098, 4393, 85), l();
					}
					function Tr(e, r, A, i, t) {
						var f = 0, n = 0, o = 0, s = 0, c = 0, u = 0, l = 0, k = 0;
						if ((0 | t) >= 2) {
							for (k = t >>> 1 | 0, f = b[r + 4 >> 2], n = b[r >> 2], t = 0; c = t << 1, u = a[2 + (o = (t << 2) + e | 0) >> 1] << 10, l = f + (s = (w(65535 & (s = u - f | 0), 10788) >>> 16 | 0) + w(s >> 16, 10788) | 0) | 0, f = a[o >> 1] << 10, f = l + (o = ((w(65535 & (n = f - n | 0), -24290) >> 16) + w(n >> 16, -24290) | 0) + f | 0) | 0, a[c + A >> 1] = (0 | f) > 67107839 ? 32767 : (0 | f) < -67109888 ? -32768 : 1 + (f >>> 10 | 0) >>> 1 | 0, f = l - o | 0, a[i + c >> 1] = (0 | f) > 67107839 ? 32767 : (0 | f) < -67109888 ? -32768 : 1 + (f >>> 10 | 0) >>> 1 | 0, f = s + u | 0, n = n + o | 0, (0 | k) != (0 | (t = t + 1 | 0)););
							b[r + 4 >> 2] = f, b[r >> 2] = n;
						}
					}
					function Fr(e, r, A) {
						var i = 0, t = 0, f = 0, n = 0, a = 0, o = 0, s = 0, c = 0;
						for (n = (i = b[e + 28 >> 2]) >>> A | 0, f = b[e + 32 >> 2], A = -1; t = i, f >>> 0 < (i = w(n, k[(A = A + 1 | 0) + r | 0])) >>> 0;);
						if (r = t - i | 0, b[e + 28 >> 2] = r, a = f - i | 0, b[e + 32 >> 2] = a, r >>> 0 <= 8388608) for (o = b[e + 24 >> 2], f = b[e + 40 >> 2], s = b[e + 20 >> 2], c = b[e + 4 >> 2]; n = r << 8, b[e + 28 >> 2] = n, s = s + 8 | 0, b[e + 20 >> 2] = s, i = 0, o >>> 0 < c >>> 0 && (t = o + 1 | 0, b[e + 24 >> 2] = t, i = k[b[e >> 2] + o | 0], o = t), b[e + 40 >> 2] = i, a = 255 ^ ((f << 8 | i) >>> 1 & 255 | a << 8 & 2147483392), b[e + 32 >> 2] = a, t = r >>> 0 < 32769, f = i, r = n, t;);
						return A;
					}
					function Hr(e, r, A) {
						var i = 0, t = 0, f = 0, a = 0, o = 0;
						if (A >>> 0 > 1) {
							if ((i = A - 1 | 0) >>> 0 >= 256) {
								if (br(e, A = r >>> (t = 24 - m(i) | 0) | 0, A + 1 | 0, 1 + (i >>> t | 0) | 0), a = ~(-1 << t) & r, r = b[e + 12 >> 2], (i = t + (A = b[e + 16 >> 2]) | 0) >>> 0 >= 33) {
									for (; o = e, (i = b[e + 4 >> 2]) >>> 0 > (f = b[e + 8 >> 2]) + b[e + 24 >> 2] >>> 0 ? (f = f + 1 | 0, b[e + 8 >> 2] = f, n[b[e >> 2] + (i - f | 0) | 0] = r, i = 0) : i = -1, b[o + 44 >> 2] = i | b[e + 44 >> 2], r = r >>> 8 | 0, i = (0 | A) > 15, A = A - 8 | 0, i;);
									i = A + t | 0;
								}
								b[e + 16 >> 2] = i, b[e + 12 >> 2] = a << A | r, b[e + 20 >> 2] = b[e + 20 >> 2] + t;
								return;
							}
							br(e, r, r + 1 | 0, A);
						} else Cr(8637, 3888, 180), l();
					}
					function Lr(e, r, A) {
						var i = 0, t = 0, f = 0, n = 0, a = 0, o = 0, s = 0, c = 0;
						if ((0 | A) >= 4) for (o = A - 3 | 0, t = -4 & A; s = +d[(a = 12 | (i = f << 2)) + e >> 2] * +d[r + a >> 2], a = 8 | i, c = +d[e + i >> 2] * +d[r + i >> 2], i |= 4, n += s + (+d[a + e >> 2] * +d[r + a >> 2] + (c + +d[i + e >> 2] * +d[r + i >> 2])), (0 | o) > (0 | (f = f + 4 | 0)););
						if (!((0 | A) <= (0 | t)) && (i = -1 ^ t, 1 & A && (n = +d[(f = t << 2) + e >> 2] * +d[r + f >> 2] + n, t |= 1), (0 | i) != (0 - A | 0))) for (; n = +d[(f = 4 + (i = t << 2) | 0) + e >> 2] * +d[r + f >> 2] + (+d[e + i >> 2] * +d[r + i >> 2] + n), (0 | (t = t + 2 | 0)) != (0 | A););
						return n;
					}
					function jr(e, r, A) {
						var i, t = 0, f = 0, n = 0, o = 0, s = 0, c = 0;
						if (i = r - 1 | 0, !((0 | r) < 2)) {
							if (f = A - 65536 | 0, s = 1 & i, 2 != (0 | r)) for (c = -2 & i, r = 0; a[(n = (t = r << 1) + e | 0) >> 1] = 1 + (w(a[n >> 1], A) >>> 15 | 0) >>> 1, t = (2 | t) + e | 0, A = (1 + (w(A, f) >> 15) >> 1) + A | 0, a[t >> 1] = 1 + (w(A, a[t >> 1]) >>> 15 | 0) >>> 1, A = A + (1 + (w(A, f) >> 15) >> 1) | 0, r = r + 2 | 0, (0 | c) != (0 | (o = o + 2 | 0)););
							else r = 0;
							s && (a[(r = (r << 1) + e | 0) >> 1] = 1 + (w(a[r >> 1], A) >>> 15 | 0) >>> 1, A = (1 + (w(A, f) >> 15) >> 1) + A | 0);
						}
						a[(e = (i << 1) + e | 0) >> 1] = 1 + (w(a[e >> 1], A) >>> 15 | 0) >>> 1;
					}
					function Rr(e, r, A, i, t, f) {
						var n = 0, a = 0, o = 0;
						return n = 1, A = 1 + ((t << 1) + A | 0) | 0, (0 | (e = (0 | e) / (0 | f) | 0)) < 12e3 || (n = 2, e >>> 0 < 16e3 || (n = 3, e >>> 0 < 2e4 || (n = 4, e >>> 0 < 24e3 || (n = 5, e >>> 0 < 32e3 || (n = 6, e >>> 0 < 64e3))))) ? (n = w(n, 20), t = b[(a = n + 40512 | 0) >> 2], n = b[(o = n + 40492 | 0) >> 2], A = (w(b[(A <<= 2) + o >> 2], t - e | 0) + w(b[A + a >> 2], e - n | 0) | 0) / (t - n | 0) | 0) : A = b[40632 + (A << 2) >> 2] + (e - 64e3 >>> 1 | 0) | 0, A = i ? A : A + 100 | 0, r = w(1104 == (0 | r) ? A + 300 | 0 : A, f), 2 == (0 | f) && (0 | e) > 11999 ? r - 1e3 | 0 : r;
					}
					function Vr(e, r, A) {
						var i, t = P(0), f = 0, n = 0, a = 0, o = 0, s = 0;
						if (i = r - 1 | 0, (0 | r) < 2) t = A;
						else {
							if (t = A, r - 2 >>> 0 >= 3) for (a = -4 & i; d[(f = (r = n << 2) + e | 0) >> 2] = t * d[f >> 2], f = (4 | r) + e | 0, t = P(t * A), d[f >> 2] = t * d[f >> 2], f = (8 | r) + e | 0, t = P(t * A), d[f >> 2] = t * d[f >> 2], r = (12 | r) + e | 0, t = P(t * A), d[r >> 2] = t * d[r >> 2], n = n + 4 | 0, t = P(t * A), (0 | a) != (0 | (o = o + 4 | 0)););
							if (r = 3 & i) for (; d[(a = (n << 2) + e | 0) >> 2] = t * d[a >> 2], n = n + 1 | 0, t = P(t * A), (0 | r) != (0 | (s = s + 1 | 0)););
						}
						d[(e = (i << 2) + e | 0) >> 2] = t * d[e >> 2];
					}
					function Xr(e, r, A, i) {
						var t = P(0), f = P(0), n = 0, a = P(0), o = 0;
						e: {
							if (A - 1 >>> 0 < 2) {
								if (3 & i) break e;
								if ((0 | i) > 0) for (t = P(P(3.1415927410125732) / P(i + 1 | 0)), a = P(P(2) - P(t * t)), t = (A = A >>> 0 < 2) ? t : P(a * P(.5)), f = P(A ? 0 : 1); d[(A = o << 2) + e >> 2] = P(f + t) * P(d[r + A >> 2] * P(.5)), d[(n = 4 | A) + e >> 2] = t * d[r + n >> 2], n = 8 | A, f = P(P(a * t) - f), d[n + e >> 2] = P(t + f) * P(d[r + n >> 2] * P(.5)), d[(A |= 12) + e >> 2] = f * d[r + A >> 2], t = P(P(a * f) - t), (0 | (o = o + 4 | 0)) < (0 | i););
								return;
							}
							Cr(8249, 4046, 48), l();
						}
						Cr(10902, 4046, 51), l();
					}
					function xr(e, r) {
						var A, i = 0, t = 0, f = 0, n = 0, a = 0, o = 0, s = 0, c = 0;
						if ((A = (i = b[e + 32 >> 2]) >>> 0 < (r = (t = b[e + 28 >> 2]) >>> r | 0) >>> 0) || (i = i - r | 0, b[e + 32 >> 2] = i), f = A ? r : t - r | 0, b[e + 28 >> 2] = f, f >>> 0 <= 8388608) for (n = b[e + 24 >> 2], o = b[e + 40 >> 2], a = b[e + 20 >> 2], c = b[e + 4 >> 2]; s = f << 8, b[e + 28 >> 2] = s, a = a + 8 | 0, b[e + 20 >> 2] = a, r = 0, n >>> 0 < c >>> 0 && (t = n + 1 | 0, b[e + 24 >> 2] = t, r = k[b[e >> 2] + n | 0], n = t), b[e + 40 >> 2] = r, i = 255 ^ ((o << 8 | r) >>> 1 & 255 | i << 8 & 2147483392), b[e + 32 >> 2] = i, t = f >>> 0 < 32769, o = r, f = s, t;);
						return A;
					}
					function Yr(e, r, A, i, t) {
						var f = 0, n = 0, o = 0, s = 0, c = 0;
						e: {
							if ((0 | i) >= 0) {
								if (i >>> 0 > 4) break e;
								if (!((0 | t) <= 0)) {
									if (1 != (0 | t)) for (c = -2 & t; n = g[(f = o << 1) + r >> 1], a[e + f >> 1] = n + (w(g[A + f >> 1] - n << 16 >> 16, i) >>> 2 | 0), n = g[(f |= 2) + r >> 1], a[e + f >> 1] = n + (w(g[A + f >> 1] - n << 16 >> 16, i) >>> 2 | 0), o = o + 2 | 0, (0 | c) != (0 | (s = s + 2 | 0)););
									1 & t && (t = g[(t = r) + (r = o << 1) >> 1], a[e + r >> 1] = t + (w(g[r + A >> 1] - t << 16 >> 16, i) >>> 2 | 0));
								}
								return;
							}
							Cr(10554, 3754, 45), l();
						}
						Cr(7635, 3754, 46), l();
					}
					function Sr(e, r, A, i) {
						var t = 0, f = 0, n = 0, a = 0, o = 0, s = 0;
						if (t = i - A | 0, i = b[e + 36 >> 2], t = w(t, i), f = b[e + 32 >> 2] - t | 0, b[e + 32 >> 2] = f, r = r ? w(i, A - r | 0) : b[e + 28 >> 2] - t | 0, b[e + 28 >> 2] = r, r >>> 0 <= 8388608) for (i = b[e + 24 >> 2], t = b[e + 40 >> 2], a = b[e + 20 >> 2], s = b[e + 4 >> 2]; o = r << 8, b[e + 28 >> 2] = o, a = a + 8 | 0, b[e + 20 >> 2] = a, A = 0, i >>> 0 < s >>> 0 && (n = i + 1 | 0, b[e + 24 >> 2] = n, A = k[b[e >> 2] + i | 0], i = n), b[e + 40 >> 2] = A, f = 255 ^ ((t << 8 | A) >>> 1 & 255 | f << 8 & 2147483392), b[e + 32 >> 2] = f, n = r >>> 0 < 32769, t = A, r = o, n;);
					}
					function Or(e, r, A, i) {
						var t = 0, f = 0, n = 0, o = 0, s = 0, c = 0, u = 0;
						if ((0 | i) >= 2) {
							for (u = i >>> 1 | 0, t = b[e + 4 >> 2], f = b[e >> 2], i = 0; n = 32767, s = a[(o = (i << 2) + A | 0) >> 1] << 10, c = (s = ((w(65535 & (f = s - f | 0), -25727) >> 16) + w(f >> 16, -25727) | 0) + s | 0) + t | 0, o = a[o + 2 >> 1] << 10, (0 | (c = c + (t = (w(65535 & (t = o - t | 0), 9872) >>> 16 | 0) + w(t >> 16, 9872) | 0) | 0)) <= 67107839 && (n = (0 | (n = 1 + (c >> 10) >> 1)) <= -32768 ? -32768 : n), t = t + o | 0, f = f + s | 0, a[(i << 1) + r >> 1] = n, (0 | u) != (0 | (i = i + 1 | 0)););
							b[e + 4 >> 2] = t, b[e >> 2] = f;
						}
					}
					function Ur() {
						var e = 0;
						Y(54540, 54572, 54612, 0, 54628, 3, 54631, 0, 54631, 0, 1898, 54633, 4), x(54540, 4, 54640, 54656, 5, 6), e = jA(8), b[e + 4 >> 2] = 0, b[e >> 2] = 7, I(54540, 3160, 6, 54672, 54696, 8, 0 | e, 0, 0), e = jA(8), b[e + 4 >> 2] = 0, b[e >> 2] = 9, I(54540, 3168, 5, 54704, 54724, 10, 0 | e, 0, 0), e = jA(8), b[e + 4 >> 2] = 0, b[e >> 2] = 11, I(54540, 2131, 4, 54736, 54656, 12, 0 | e, 0, 0), e = jA(8), b[e + 4 >> 2] = 0, b[e >> 2] = 13, I(54540, 2144, 4, 54736, 54656, 12, 0 | e, 0, 0), T(54540, 1882, 2, 54752, 54760, 14, 15, 0);
					}
					function Jr(e, r) {
						var A, i, t = 0, f = 0, n = 0;
						t = Fr(e, 16384, 8), f = Fr(e, 16462, 8), i = Fr(e, 16469, 8), n = (0 | t) / 5 | 0, t = 16352 + (Fr(e, 16462, 8) + w(t + w(n, -5) | 0, 3) << 1) | 0, A = a[t >> 1], t = a[t + 2 >> 1] - A | 0, t = A + w((w(65535 & t, 6554) >>> 16 | 0) + w(t >> 16, 6554) | 0, (Fr(e, 16469, 8) << 1 | 1) << 16 >> 16) | 0, b[r + 4 >> 2] = t, f = 16352 + (w(n, 3) + f << 1) | 0, e = a[f >> 1], n = r, r = a[f + 2 >> 1] - e | 0, b[n >> 2] = (e + w((i << 1 | 1) << 16 >> 16, (w(65535 & r, 6554) >>> 16 | 0) + w(r >> 16, 6554) | 0) | 0) - t;
					}
					function Kr(e, r, A) {
						var i = 0, t = 0, f = 0;
						if (!(32 & k[0 | e])) e: {
							i = r;
							r: {
								if (!(e = b[(r = e) + 16 >> 2])) {
									if (CA(r)) break r;
									e = b[r + 16 >> 2];
								}
								if (e - (f = b[r + 20 >> 2]) >>> 0 < A >>> 0) {
									KA[b[r + 36 >> 2]](r, i, A);
									break e;
								}
								A: if (!(b[r + 80 >> 2] < 0)) {
									for (e = A;;) {
										if (t = e, !e) break A;
										if (10 == k[i + (e = t - 1 | 0) | 0]) break;
									}
									if (KA[b[r + 36 >> 2]](r, i, t) >>> 0 < t >>> 0) break r;
									i = i + t | 0, A = A - t | 0, f = b[r + 20 >> 2];
								}
								Ke(f, i, A), b[r + 20 >> 2] = b[r + 20 >> 2] + A;
							}
						}
					}
					function qr(e, r, A) {
						var i = 0, t = 0, f = 0, a = 0, o = 0;
						if (A) {
							if (a = b[e + 12 >> 2], (i = (t = b[e + 16 >> 2]) + A | 0) >>> 0 >= 33) {
								for (; o = e, (i = b[e + 4 >> 2]) >>> 0 > (f = b[e + 8 >> 2]) + b[e + 24 >> 2] >>> 0 ? (f = f + 1 | 0, b[e + 8 >> 2] = f, n[b[e >> 2] + (i - f | 0) | 0] = a, i = 0) : i = -1, b[o + 44 >> 2] = i | b[e + 44 >> 2], a = a >>> 8 | 0, i = (0 | t) > 15, t = t - 8 | 0, i;);
								i = A + t | 0;
							}
							b[e + 16 >> 2] = i, b[e + 12 >> 2] = r << t | a, b[e + 20 >> 2] = b[e + 20 >> 2] + A;
							return;
						}
						Cr(8879, 3888, 198), l();
					}
					function _r(e, r, A, i, t) {
						var f = 0, a = 0, o = 0, s = 0, c = 0, u = 0;
						if ((0 | t) > 0) for (; f = (0 | (f = (0 | (f = (f = i | o ? (0 | (s = (f = n[0 | A]) + 8 | 0)) < (0 | (a = n[r + o | 0] - 4 | 0)) ? f + ((a << 1) - s | 0) | 0 : f + a | 0 : (0 | (f = n[0 | r])) > (0 | (a = n[0 | A] - 16 | 0)) ? f : a) << 24 >> 24)) > 0 ? f : 0)) >= 63 ? 63 : f, n[0 | A] = f, c = (o << 2) + e | 0, u = vA(2090 + (w(f, 29) + (w(f, 7281) >>> 16 | 0) | 0) | 0), b[c >> 2] = u, (0 | (o = o + 1 | 0)) != (0 | t););
					}
					function $r(e, r, A) {
						var i = 0, t = 0, f = P(0), n = P(0), a = 0, o = 0, s = 0, c = 0;
						if ((0 | A) > 0) for (a = (0 | (i = r >> 1)) <= 1 ? 1 : i, o = A << 1, i = 0, s = (0 | r) < 2;;) {
							if (r = 0, !s) for (; t = (w(r, o) + i << 2) + e | 0, f = P(d[t >> 2] * P(.7071067690849304)), c = t, t = (w(r << 1 | 1, A) + i << 2) + e | 0, n = P(d[t >> 2] * P(.7071067690849304)), d[c >> 2] = f + n, d[t >> 2] = f - n, (0 | a) != (0 | (r = r + 1 | 0)););
							if ((0 | (i = i + 1 | 0)) == (0 | A)) break;
						}
					}
					function eA(e, r, A, i) {
						n[e + 53 | 0] = 1;
						e: if (b[e + 4 >> 2] == (0 | A)) {
							n[e + 52 | 0] = 1;
							r: {
								if (!(A = b[e + 16 >> 2])) {
									if (b[e + 36 >> 2] = 1, b[e + 24 >> 2] = i, b[e + 16 >> 2] = r, 1 != (0 | i)) break e;
									if (1 == b[e + 48 >> 2]) break r;
									break e;
								}
								if ((0 | r) == (0 | A)) {
									if (2 == (0 | (A = b[e + 24 >> 2])) && (b[e + 24 >> 2] = i, A = i), 1 != b[e + 48 >> 2]) break e;
									if (1 == (0 | A)) break r;
									break e;
								}
								b[e + 36 >> 2] = b[e + 36 >> 2] + 1;
							}
							n[e + 54 | 0] = 1;
						}
					}
					function rA(e, r, A) {
						var i = 0, t = 0, f = 0, n = 0, a = 0;
						if (i = r - 1 | 0, (0 | r) >= 2) for (a = A - 65536 | 0, r = 0; n = (f = b[(t = (r << 2) + e | 0) >> 2]) << 16 >> 16, b[t >> 2] = (w(A >> 16, n) + (w(65535 & A, n) >> 16) | 0) + w(1 + (f >> 15) >> 1, A), A = (1 + (w(A, a) >> 15) >> 1) + A | 0, (0 | i) != (0 | (r = r + 1 | 0)););
						e = (i = b[(r = (i << 2) + e | 0) >> 2]) << 16 >> 16, b[r >> 2] = (w(e, A >> 16) + (w(e, 65535 & A) >> 16) | 0) + w(1 + (i >> 15) >> 1, A);
					}
					function AA(e, r, A, i) {
						var t = 0, f = 0, o = 0;
						if ((0 | (t = a[A + 2 >> 1])) > 0) for (t = b[A + 24 >> 2] + ((0 | w(65535 & t, i)) / 2 | 0) | 0, i = 0; f = k[0 | t], a[(i << 1) + e >> 1] = w(f >>> 1 & 7, 9), n[r + i | 0] = k[b[A + 20 >> 2] + ((a[A + 2 >> 1] - 1 & 0 - (1 & f)) + i | 0) | 0], a[((o = 1 | i) << 1) + e >> 1] = w(f >>> 5 | 0, 9), n[r + o | 0] = k[b[A + 20 >> 2] + ((a[A + 2 >> 1] - 1 & f << 27 >> 31) + o | 0) | 0], t = t + 1 | 0, (0 | (i = i + 2 | 0)) < a[A + 2 >> 1];);
					}
					function iA(e, r) {
						var A = 0;
						e: {
							r: {
								if ((0 | (A = n[r + 5 | 0] + w(n[r + 2 | 0], 5) | 0)) < 25) {
									if (cr(e, A, 16384, 8), (0 | (A = n[0 | r])) >= 3) break r;
									if (n[r + 1 | 0] >= 5) break e;
									if (cr(e, A, 16462, 8), cr(e, n[r + 1 | 0], 16469, 8), (0 | (A = n[r + 3 | 0])) > 2) break r;
									if (n[r + 4 | 0] > 4) break e;
									cr(e, A, 16462, 8), cr(e, n[r + 4 | 0], 16469, 8);
									return;
								}
								Cr(7514, 3846, 44), l();
							}
							Cr(7692, 3846, 47), l();
						}
						Cr(4720, 3846, 48), l();
					}
					function tA(e, r) {
						e: if ((0 | r) >= 1024) {
							if (e *= 898846567431158e293, r >>> 0 < 2047) {
								r = r - 1023 | 0;
								break e;
							}
							e *= 898846567431158e293, r = ((0 | r) >= 3069 ? 3069 : r) - 2046 | 0;
						} else (0 | r) > -1023 || (e *= 2004168360008973e-307, r >>> 0 > 4294965304 ? r = r + 969 | 0 : (e *= 2004168360008973e-307, r = ((0 | r) <= -2960 ? -2960 : r) + 1938 | 0));
						return s(0, 0), s(1, r + 1023 << 20), e * +c();
					}
					function fA(e, r) {
						var A = 0, i = 0, t = 0, f = 0, a = 0;
						if ((0 | r) <= 0) return 0;
						if (r >>> 0 >= 4) {
							for (a = -4 & r; t = (i = t) + 4 | 0, (0 | a) != (0 | (A = A + 4 | 0)););
							A = n[(3 | i) + e | 0] + (n[(2 | i) + e | 0] + ((k[e + i | 0] << 16) + (n[(1 | i) + e | 0] << 8) | 0) << 8) | 0;
						}
						if (r &= 3) for (; A = n[e + t | 0] + (A << 8) | 0, t = t + 1 | 0, (0 | r) != (0 | (f = f + 1 | 0)););
						return A;
					}
					function nA(e, r) {
						var A, i = 0, t = 0;
						b[e + 4608 >> 2] = r, i = b[e + 4576 >> 2], A = 2 == b[e + 4580 >> 2] ? (((0 | i) / -16 | 0) + r | 0) - 2e3 | 0 : r, t = 39600, r = 106;
						e: {
							switch (i - 8 | 0) {
								case 4:
									t = 39712, r = 154;
									break e;
								case 0: break e;
							}
							t = 39872, r = 190;
						}
						r = (0 | (r = (0 | r) > (0 | (i = ((A + 200 | 0) / 400 | 0) - 10 | 0)) ? i : r)) > 0 ? w(k[r + t | 0], 21) : 0, b[e + 4716 >> 2] = r;
					}
					function aA(e, r) {
						var A = 0, i = 0, t = 0, f = 0, n = 0;
						if (t = b[e + 12 >> 2], (A = b[e + 16 >> 2]) >>> 0 < r >>> 0) for (i = b[e + 8 >> 2], n = b[e + 4 >> 2]; i >>> 0 < n >>> 0 ? (i = i + 1 | 0, b[e + 8 >> 2] = i, f = k[b[e >> 2] + (n - i | 0) | 0]) : f = 0, t |= f << A, f = (0 | A) < 17, A = A + 8 | 0, f;);
						return b[e + 16 >> 2] = A - r, b[e + 12 >> 2] = t >>> r, b[e + 20 >> 2] = b[e + 20 >> 2] + r, ~(-1 << r) & t;
					}
					function oA(e, r, A, i) {
						var t = 0, f = 0, n = 0, o = 0, s = 0, c = 0, u = 0, l = 0;
						if ((0 | (t = b[e + 8 >> 2])) > 0) for (s = ((A << 1) + i | 0) - 1 | 0, c = b[e + 104 >> 2], n = b[e + 32 >> 2], o = g[n >> 1]; u = (f << 2) + r | 0, l = k[(w(t, s) + f | 0) + c | 0] - -64 | 0, t = a[((f = f + 1 | 0) << 1) + n >> 1], b[u >> 2] = w(l, w(t - (o << 16 >> 16) << A, i)) >> 2, o = t, (0 | (t = b[e + 8 >> 2])) > (0 | f););
					}
					function sA(e, r, A, i, t) {
						var f = 0, n = 0, o = 0, s = 0, c = 0;
						if ((0 | t) > 0) for (f = b[e >> 2], n = a[i + 2 >> 1], o = a[i >> 1], i = 0; f = (a[(i << 1) + A >> 1] << 8) + f | 0, b[(i << 2) + r >> 2] = f, c = b[e + 4 >> 2], s = 65532 & (f <<= 2), f >>= 16, b[e + 4 >> 2] = (w(s, n) >> 16) + w(f, n), f = (w(f, o) + c | 0) + (w(o, s) >> 16) | 0, b[e >> 2] = f, (0 | t) != (0 | (i = i + 1 | 0)););
					}
					function cA(e, r, A, i) {
						var t = 0;
						if ((0 | r) <= 399) {
							for (; t = t + 1 | 0, (0 | (r <<= 1)) < 400;);
							t <<= 3;
						}
						e: {
							switch (e - 1e3 | 0) {
								case 0:
									e = t - 16 | 96 + (A << 5) & 224;
									break e;
								case 2:
									e = (((0 | A) <= 1102 ? 1102 : A) << 5) - -64 & 96 | t | 128;
									break e;
							}
							e = t + 240 | A << 4 | 96;
						}
						return 255 & (e | (2 == (0 | i)) << 2);
					}
					function uA(e, r, A) {
						var i = 0;
						if (!A) return b[e + 4 >> 2] == b[r + 4 >> 2];
						if ((0 | e) == (0 | r)) return 1;
						i = b[e + 4 >> 2], e = k[0 | i], A = b[r + 4 >> 2];
						e: if (!(!e | (0 | (r = k[0 | A])) != (0 | e))) for (;;) {
							if (r = k[A + 1 | 0], !(e = k[i + 1 | 0])) break e;
							if (A = A + 1 | 0, i = i + 1 | 0, (0 | e) != (0 | r)) break;
						}
						return (0 | e) == (0 | r);
					}
					function lA(e, r, A) {
						var i, t = 0;
						return S = i = S - 304 | 0, t = -1, (0 | r) <= 0 || (t = 0, (0 | r) != (0 | A) && (t = -1, (0 | r) > (0 | A) || (b[i + 8 >> 2] = 0, (t = Wr(i + 4 | 0, vr((e + A | 0) - r | 0, e, r), r)) || (t = (e = Ge(i + 4 | 0, b[i + 8 >> 2], e, A, 1)) >> 31 & e)))), S = i + 304 | 0, t;
					}
					function bA(e, r) {
						var A, i, t = 0;
						return (i = 1 - (t = .5 * (A = e * e))) + (1 - i - t + (A * (A * (A * (2480158728947673e-20 * A - .001388888888887411) + .0416666666666666) + (t = A * A) * t * (A * (-11359647557788195e-27 * A + 2.087572321298175e-9) - 2.7557314351390663e-7)) - e * r));
					}
					function kA(e) {
						var r = 0;
						e: {
							if ((0 | e) < 0) {
								if (r = 0, e >>> 0 < 4294967105) break e;
								return b[39488 + (r = (e = 0 - e | 0) >>> 3 & 536870908) >> 2] - w(a[r + 39520 >> 1], 31 & e) | 0;
							}
							r = 32767, e >>> 0 > 191 || (r = w(a[39520 + (r = e >>> 3 & 536870908) >> 1], 31 & e) + b[r + 39552 >> 2] | 0);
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
								Cr(11098, 3395, 84), l();
							}
							r = 3;
						}
						return r;
					}
					function vA(e) {
						var r = 0, A = 0, i = 0;
						return r = 0, (0 | e) < 0 || (r = 2147483647, e >>> 0 > 3966 || (r = 127 & e, r = (i = 1 << (A = e >>> 7 | 0)) + (e >>> 0 <= 2047 ? (w(w(128 - r | 0, r), -174) >> 16) + r << A >> 7 : w((w(w(128 - r | 0, r), -174) >> 16) + r | 0, i >>> 7 | 0)) | 0)), r;
					}
					function dA(e, r, A, i) {
						var t, f, n, a, o = 0, s = 0;
						return a = w(o = A >>> 16 | 0, s = e >>> 16 | 0), o = (65535 & (s = ((n = w(t = 65535 & A, f = 65535 & e)) >>> 16 | 0) + w(s, t) | 0)) + w(o, f) | 0, O = (w(r, A) + a | 0) + w(e, i) + (s >>> 16) + (o >>> 16) | 0, 65535 & n | o << 16;
					}
					function hA(e, r) {
						var A, i;
						return e - ((A = e * e) * (.5 * r - (A * (A * A) * (158969099521155e-24 * A - 2.5050760253406863e-8) + (A * (27557313707070068e-22 * A - .0001984126982985795) + .00833333333332249)) * (i = A * e)) - r + .16666666666666632 * i);
					}
					function wA(e, r, A) {
						var i;
						if (!(i = b[e + 16 >> 2])) return b[e + 36 >> 2] = 1, b[e + 24 >> 2] = A, void (b[e + 16 >> 2] = r);
						e: {
							if ((0 | r) == (0 | i)) {
								if (2 != b[e + 24 >> 2]) break e;
								b[e + 24 >> 2] = A;
								return;
							}
							n[e + 54 | 0] = 1, b[e + 24 >> 2] = 2, b[e + 36 >> 2] = b[e + 36 >> 2] + 1;
						}
					}
					function PA(e, r, A, i) {
						var t = 0;
						return t = r, r = w(i, 40) + 20 | 0, t = (0 | w(t + w(r, 200 - A | 0) | 0, 3)) / 3200 | 0, (0 | (e = (0 | (e = (r + ((0 | w((e << 3) - (r << 1) | 0, 240)) / (240 + (48e3 / (0 | A) | 0) | 0) | 0) | 0) / 8 | 0)) > (0 | t) ? t : e)) > (i << 3 | 4) ? (0 | e) >= 257 ? 257 : e : 0;
					}
					function pA(e, r) {
						var A;
						return e = 255 & (A = n[0 | e]), (0 | A) < 0 ? (r << (e >>> 3 & 3)) / 400 | 0 : 96 & ~e ? 3 == (0 | (e = e >>> 3 & 3)) ? (0 | w(r, 60)) / 1e3 | 0 : (r << e) / 100 | 0 : 8 & e ? (0 | r) / 50 | 0 : (0 | r) / 100 | 0;
					}
					function mA(e, r, A, i, t) {
						var f;
						if (S = f = S - 256 | 0, !(73728 & t | (0 | A) <= (0 | i))) {
							if (wr(f, 255 & r, (A = (i = A - i | 0) >>> 0 < 256) ? i : 256), !A) for (; Kr(e, f, 256), (i = i - 256 | 0) >>> 0 > 255;);
							Kr(e, f, i);
						}
						S = f + 256 | 0;
					}
					function BA(e) {
						var r = 0, A = 0, i = 0;
						for (i = b[e >> 2]; (A = n[0 | i]) - 48 >>> 0 < 10;) i = i + 1 | 0, b[e >> 2] = i, r = r >>> 0 <= 214748364 ? (0 | (A = A - 48 | 0)) > (2147483647 ^ (r = w(r, 10))) ? -1 : A + r | 0 : -1;
						return r;
					}
					function CA(e) {
						var r = 0;
						return r = b[e + 72 >> 2], b[e + 72 >> 2] = r - 1 | r, 8 & (r = b[e >> 2]) ? (b[e >> 2] = 32 | r, -1) : (b[e + 4 >> 2] = 0, b[e + 8 >> 2] = 0, r = b[e + 44 >> 2], b[e + 28 >> 2] = r, b[e + 20 >> 2] = r, b[e + 16 >> 2] = r + b[e + 48 >> 2], 0);
					}
					function QA(e) {
						var r = 0, A = 0, i = 0, t = 0, f = 0;
						for (A = 1 << (r = 31 - m(e) >> 1); e = e - ((i = (f = (t << 1) + A << r) >>> 0 > e >>> 0) ? 0 : f) | 0, t = (i ? 0 : A) + t | 0, i = (0 | r) > 0, A = A >>> 1 | 0, r = r - 1 | 0, i;);
						return t;
					}
					function DA(e, r, A) {
						b[e + 24 >> 2] = 0, b[e + 28 >> 2] = -2147483648, b[e + 16 >> 2] = 0, b[e + 20 >> 2] = 33, b[e + 8 >> 2] = 0, b[e + 12 >> 2] = 0, b[e >> 2] = r, b[e + 32 >> 2] = 0, b[e + 36 >> 2] = 0, b[e + 40 >> 2] = -1, b[e + 44 >> 2] = 0, b[e + 4 >> 2] = A;
					}
					function yA(e) {
						var r, A;
						return (e = (r = b[14946]) + (A = e + 7 & -8) | 0) >>> 0 <= r >>> 0 && A || e >>> 0 > qA() << 16 >>> 0 && !(0 | L(0 | e)) ? (b[14984] = 48, -1) : (b[14946] = e, r);
					}
					function IA(e, r, A, i) {
						var t, f = 0, n = 0, a = P(0);
						if ((0 | (t = (0 | A) > (0 | i) ? i : A)) > 0) for (i = 0; n = (f = i << 2) + e | 0, a = P(Lr(r, r + f | 0, A - i | 0)), d[n >> 2] = a, (0 | t) != (0 | (i = i + 1 | 0)););
					}
					function EA(e, r) {
						var A = 0;
						return r && (!(r = pr(r, 59316)) | b[r + 8 >> 2] & (-1 ^ b[e + 8 >> 2]) || uA(b[e + 12 >> 2], b[r + 12 >> 2], 0) && (A = uA(b[e + 16 >> 2], b[r + 16 >> 2], 0))), A;
					}
					function zA(e) {
						var r;
						return 24 != (0 | (r = m(e))) && (e = e >>> 0 <= 127 ? e << r - 24 | e >>> 56 - r : e << r + 8 | e >>> 24 - r), 3968 + ((e &= 127) - (r << 7) + (w(w(e, 128 - e | 0), 179) >>> 16) | 0) | 0;
					}
					function ZA(e) {
						var r, A, i = 0;
						return i = (A = (i = b[e + 28 >> 2]) >>> 16 - (r = m(i)) | 0) >>> 12 | 0, ((((b[e + 20 >> 2] << 3) + (r << 3) | 0) - (v[33456 + (i << 2) >> 2] < A >>> 0) | 0) - i | 0) - 248 | 0;
					}
					function GA(e, r) {
						var A, i;
						(A = b[e + 8 >> 2]) + b[e + 24 >> 2] >>> 0 > r >>> 0 && (Cr(2966, 3888, 238), l()), vr(((i = b[e >> 2]) + r | 0) - A | 0, (b[e + 4 >> 2] + i | 0) - A | 0, A), b[e + 4 >> 2] = r;
					}
					function NA(e) {
						var r = P(0), A = P(0);
						if (r = P(B(e)), !((A = P(e - r)) < P(.5))) {
							if (e = P(C(e)), A > P(.5)) return e;
							A = e, e = P(r * P(.5)), r = P(e - P(B(e))) == P(0) ? r : A;
						}
						return r;
					}
					function WA(e, r) {
						return e ? (57216 == (-128 & r) | r >>> 0 <= 127 ? (n[0 | e] = r, e = 1) : (b[14984] = 25, e = -1), e) : 0;
					}
					function MA(e, r) {
						var A;
						return A = v[e + 28 >> 2] / (r >>> 0) | 0, b[e + 36 >> 2] = A, (e = (v[e + 32 >> 2] / (A >>> 0) ^ -1) + r | 0) >>> 0 <= r >>> 0 ? e : 0;
					}
					function TA(e) {
						var r;
						return Er(e), r = Er(e + 4264 | 0), b[e + 8536 >> 2] = 0, b[e + 8528 >> 2] = 0, b[e + 8532 >> 2] = 0, b[e + 8548 >> 2] = 0, r;
					}
					function FA(e, r) {
						var A;
						return (0 | e) < 252 ? (n[0 | r] = e, 1) : (A = e, e |= -4, n[r + 1 | 0] = A - (255 & e) >>> 2, n[0 | r] = e, 2);
					}
					function HA(e) {
						var r = 0;
						(e |= 0) && (Be(b[e + 4 >> 2]), Be(b[e + 8 >> 2]), (r = b[e + 12 >> 2]) && Be(r), Be(e));
					}
					function LA(e) {
						var r;
						return (-1 >>> (r = 31 & e) & -2) << r | (-1 << (e = 0 - e & 31) & -2) >>> e;
					}
					function jA(e) {
						return (e = Ae(e >>> 0 <= 1 ? 1 : e)) || (Z(), l()), e;
					}
					function RA(e, r) {
						var A = r, i = Fr(e, 16409, 8);
						b[A >> 2] = i;
					}
					function VA(e) {
						return e ? 31 - m(e - 1 ^ e) | 0 : 32;
					}
					function XA(e, r, A, i) {
						H(0 | e, 0 | r, 8, 0, 0 | A, -1, 0 | i);
					}
					function xA(e) {
						wr(e + 12 | 0, 0, 13992);
					}
					function YA(e, r) {
						cr(e, r, 16409, 8);
					}
					function SA(e, r, A, i) {
						ar(e, r, A, i);
					}
					function OA(e) {
						Be(e |= 0);
					}
					function UA(e) {}
					t(r = k, 1024, "YXNzZXJ0aW9uIGZhaWxlZDogZW5jQ29udHJvbC0+bkNoYW5uZWxzSW50ZXJuYWwgPT0gMSB8fCBwc0VuYy0+c3RhdGVfRnh4WyAwIF0uc0Ntbi5mc19rSHogPT0gcHNFbmMtPnN0YXRlX0Z4eFsgMSBdLnNDbW4uZnNfa0h6AGFzc2VydGlvbiBmYWlsZWQ6IGluTGVuID49IFMtPkZzX2luX2tIegBhc3NlcnRpb24gZmFpbGVkOiBTLT5pbnB1dERlbGF5IDw9IFMtPkZzX2luX2tIegBhc3NlcnRpb24gZmFpbGVkOiB0YXJnZXRfcHRyICsgc2ZfbGVuZ3RoXzhrSHogPD0gZnJhbWVfNGtIeiArIGZyYW1lX2xlbmd0aF80a0h6AGFzc2VydGlvbiBmYWlsZWQ6IGJhc2lzX3B0ciArIHNmX2xlbmd0aF84a0h6IDw9IGZyYW1lXzRrSHogKyBmcmFtZV9sZW5ndGhfNGtIegBhc3NlcnRpb24gZmFpbGVkOiBiYXNpc19wdHIgPj0gZnJhbWVfNGtIegBhc3NlcnRpb24gZmFpbGVkOiB4ICE9IHkALSsgICAwWDB4AHVuc2lnbmVkIHNob3J0AGFzc2VydGlvbiBmYWlsZWQ6IGNvZGVkQmFuZHMgPiBzdGFydAB1bnNpZ25lZCBpbnQAaW52YWxpZCBhcmd1bWVudABhc3NlcnRpb24gZmFpbGVkOiAhcmV0AGZsb2F0AHVpbnQ2NF90AHN1Y2Nlc3MAYXNzZXJ0aW9uIGZhaWxlZDogTj4xCmFsZ191bnF1YW50KCkgbmVlZHMgYXQgbGVhc3QgdHdvIGRpbWVuc2lvbnMAYXNzZXJ0aW9uIGZhaWxlZDogTj4xCmFsZ19xdWFudCgpIG5lZWRzIGF0IGxlYXN0IHR3byBkaW1lbnNpb25zAGFzc2VydGlvbiBmYWlsZWQ6IHN0LT5EZWNDb250cm9sLm5DaGFubmVsc0FQSSA9PSBzdC0+Y2hhbm5lbHMAYXNzZXJ0aW9uIGZhaWxlZDogc3QtPkRlY0NvbnRyb2wuQVBJX3NhbXBsZVJhdGUgPT0gc3QtPkZzAHVua25vd24gZXJyb3IAaW50ZXJuYWwgZXJyb3IAZGVzdHJveV9oYW5kbGVyAE9wdXNTY3JpcHRIYW5kbGVyAGFzc2VydGlvbiBmYWlsZWQ6IHBzRGVjLT5wc05MU0ZfQ0ItPm9yZGVyID09IHBzRGVjLT5MUENfb3JkZXIAYXNzZXJ0aW9uIGZhaWxlZDogcHNFbmNDLT5wc05MU0ZfQ0ItPm9yZGVyID09IHBzRW5jQy0+cHJlZGljdExQQ09yZGVyAHVuc2lnbmVkIGNoYXIAYXNzZXJ0aW9uIGZhaWxlZDogZCA8PSBsZW4AYXNzZXJ0aW9uIGZhaWxlZDogZmw8PWZtAGNvcnJ1cHRlZCBzdHJlYW0AX2VuY29kZXJfY3RsAF9kZWNvZGVyX2N0bABib29sAGJ1ZmZlciB0b28gc21hbGwAZW1zY3JpcHRlbjo6dmFsAGFzc2VydGlvbiBmYWlsZWQ6IGJ1Zl9sZW4gPj0gcHNFbmMtPnNDbW4ucGl0Y2hfTFBDX3dpbl9sZW5ndGgAYXNzZXJ0aW9uIGZhaWxlZDogcHNEZWMtPmx0cF9tZW1fbGVuZ3RoID49IHBzRGVjLT5mcmFtZV9sZW5ndGgAYXNzZXJ0aW9uIGZhaWxlZDogTUFYX0ZSQU1FX0xFTkdUSCA+PSBwc0VuY0MtPmZyYW1lX2xlbmd0aABhc3NlcnRpb24gZmFpbGVkOiAoIHBzRW5jLT5zQ21uLnN1YmZyX2xlbmd0aCAqIHBzRW5jLT5zQ21uLm5iX3N1YmZyICkgPT0gcHNFbmMtPnNDbW4uZnJhbWVfbGVuZ3RoAGFzc2VydGlvbiBmYWlsZWQ6IGVuY0NvbnRyb2wtPm5DaGFubmVsc0ludGVybmFsID09IDEgfHwgcHNFbmMtPnN0YXRlX0Z4eFsgMSBdLnNDbW4uaW5wdXRCdWZJeCA9PSBwc0VuYy0+c3RhdGVfRnh4WyAxIF0uc0Ntbi5mcmFtZV9sZW5ndGgAYXNzZXJ0aW9uIGZhaWxlZDogcHNFbmMtPnN0YXRlX0Z4eFsgMCBdLnNDbW4uaW5wdXRCdWZJeCA9PSBwc0VuYy0+c3RhdGVfRnh4WyAwIF0uc0Ntbi5mcmFtZV9sZW5ndGgAYXNzZXJ0aW9uIGZhaWxlZDogT3JkZXIgPD0gbGVuZ3RoAC4vY2VsdC9waXRjaC5oAHVuc2lnbmVkIGxvbmcAc3RkOjp3c3RyaW5nAHN0ZDo6c3RyaW5nAHN0ZDo6dTE2c3RyaW5nAHN0ZDo6dTMyc3RyaW5nAGFzc2VydGlvbiBmYWlsZWQ6IHJldD09cGFja2V0X2ZyYW1lX3NpemUAYXNzZXJ0aW9uIGZhaWxlZDogcmV0PT1mcmFtZV9zaXplLXBhY2tldF9mcmFtZV9zaXplAGFzc2VydGlvbiBmYWlsZWQ6IHBjbV9jb3VudCA9PSBmcmFtZV9zaXplAGFzc2VydGlvbiBmYWlsZWQ6IF90aGlzLT5vZmZzK190aGlzLT5lbmRfb2Zmczw9X3NpemUAaW52YWxpZCBzdGF0ZQBhc3NlcnRpb24gZmFpbGVkOiBLPjAKYWxnX3VucXVhbnQoKSBuZWVkcyBhdCBsZWFzdCBvbmUgcHVsc2UAYXNzZXJ0aW9uIGZhaWxlZDogSz4wCmFsZ19xdWFudCgpIG5lZWRzIGF0IGxlYXN0IG9uZSBwdWxzZQBkb3VibGUAX2VuY29kZQBfZGVjb2RlAGFzc2VydGlvbiBmYWlsZWQ6IHN0LT5zdGFydCA8IHN0LT5lbmQAYXNzZXJ0aW9uIGZhaWxlZDogc3RhcnQgPD0gZW5kAHZvaWQAYXNzZXJ0aW9uIGZhaWxlZDogZmluICE9IGZvdXQKSW4tcGxhY2UgRkZUIG5vdCBzdXBwb3J0ZWQAcmVxdWVzdCBub3QgaW1wbGVtZW50ZWQAbWVtb3J5IGFsbG9jYXRpb24gZmFpbGVkAHNpbGsvY2hlY2tfY29udHJvbF9pbnB1dC5jAHNpbGsvc29ydC5jAGNlbHQvY2VsdC5jAGNlbHQva2lzc19mZnQuYwBjZWx0L2N3cnMuYwBzaWxrL2RlY29kZXJfc2V0X2ZzLmMAc2lsay9lbmNvZGVfcHVsc2VzLmMAc2lsay9kZWNvZGVfcHVsc2VzLmMAc2lsay9lbmNvZGVfaW5kaWNlcy5jAHNpbGsvZGVjb2RlX2luZGljZXMuYwBjZWx0L2JhbmRzLmMAc2lsay9wcm9jZXNzX05MU0ZzLmMAc2lsay9MUENfYW5hbHlzaXNfZmlsdGVyLmMAc2lsay9yZXNhbXBsZXIuYwBjZWx0L2NlbHRfZW5jb2Rlci5jAHNyYy9vcHVzX2VuY29kZXIuYwBjZWx0L2NlbHRfZGVjb2Rlci5jAHNyYy9vcHVzX2RlY29kZXIuYwBjZWx0L3ZxLmMAc2lsay9kZWNvZGVfcGl0Y2guYwBjZWx0L3BpdGNoLmMAY2VsdC9yYXRlLmMAc2lsay9pbnRlcnBvbGF0ZS5jAHNpbGsvZGVjb2RlX2NvcmUuYwBzaWxrL2RlY29kZV9mcmFtZS5jAHNpbGsvTkxTRl9lbmNvZGUuYwBjZWx0L2xhcGxhY2UuYwBzaWxrL3N0ZXJlb19lbmNvZGVfcHJlZC5jAGNlbHQvY2VsdF9scGMuYwBjZWx0L2VudGVuYy5jAGNlbHQvZW50ZGVjLmMAc2lsay9jb250cm9sX2NvZGVjLmMAc2lsay9OU1FfZGVsX2RlYy5jAHNpbGsvTkxTRl9WUV93ZWlnaHRzX2xhcm9pYS5jAHNpbGsvcmVzYW1wbGVyX3ByaXZhdGVfZG93bl9GSVIuYwBzaWxrL05MU0ZfVlEuYwBzaWxrL05TUS5jAHNpbGsvZmxvYXQvYXBwbHlfc2luZV93aW5kb3dfRkxQLmMAc2lsay9mbG9hdC9zb3J0X0ZMUC5jAHNpbGsvZmxvYXQvZmluZF9waXRjaF9sYWdzX0ZMUC5jAHNpbGsvZmxvYXQvZmluZF9wcmVkX2NvZWZzX0ZMUC5jAHNpbGsvZmxvYXQvc2NodXJfRkxQLmMAc2lsay9mbG9hdC9MUENfYW5hbHlzaXNfZmlsdGVyX0ZMUC5jAHNpbGsvZmxvYXQvd2FycGVkX2F1dG9jb3JyZWxhdGlvbl9GTFAuYwBzaWxrL2Zsb2F0L3BpdGNoX2FuYWx5c2lzX2NvcmVfRkxQLmMAc2lsay9mbG9hdC9lbmNvZGVfZnJhbWVfRkxQLmMAc2lsay9mbG9hdC9idXJnX21vZGlmaWVkX0ZMUC5jAHNpbGsvZmxvYXQvZmluZF9MUENfRkxQLmMAc2lsay9lbmNfQVBJLmMAc2lsay9kZWNfQVBJLmMAc2lsay9DTkcuYwBzaWxrL1ZBRC5jAHNpbGsvUExDLmMAc2lsay9OTFNGMkEuYwBhc3NlcnRpb24gZmFpbGVkOiBDKmViaXRzW2pdPDxCSVRSRVMgPT0gYml0c1tqXQBhc3NlcnRpb24gZmFpbGVkOiBjb21wbGV4aXR5IDw9IFNJTEtfUEVfTUFYX0NPTVBMRVgAYXNzZXJ0aW9uIGZhaWxlZDogY29tcGxleGl0eSA+PSBTSUxLX1BFX01JTl9DT01QTEVYAGFzc2VydGlvbiBmYWlsZWQ6IHN0LT5sYXN0X3BpdGNoX2luZGV4IDw9IFBMQ19QSVRDSF9MQUdfTUFYAGFzc2VydGlvbiBmYWlsZWQ6IF9uYml0czw9RUNfU1lNX0JJVFMAYXNzZXJ0aW9uIGZhaWxlZDogaXhbIG4gXVsgMSBdIDwgU1RFUkVPX1FVQU5UX1NVQl9TVEVQUwBhc3NlcnRpb24gZmFpbGVkOiBwc0VuY0MtPnByZWRpY3RMUENPcmRlciA8PSBNQVhfTFBDX09SREVSAGFzc2VydGlvbiBmYWlsZWQ6IGVuY0NvbnRyb2wgIT0gTlVMTABhc3NlcnRpb24gZmFpbGVkOiBzdC0+YXJjaCA8PSBPUFVTX0FSQ0hNQVNLAGFzc2VydGlvbiBmYWlsZWQ6IChvcHVzX2N1c3RvbV9kZWNvZGVyX2N0bChjZWx0X2RlYywgNDAyOCkpID09IE9QVVNfT0sAYXNzZXJ0aW9uIGZhaWxlZDogKG9wdXNfY3VzdG9tX2RlY29kZXJfY3RsKGNlbHRfZGVjLCAxMDAwOCwgKCgodm9pZCkoKHN0LT5zdHJlYW1fY2hhbm5lbHMpID09IChvcHVzX2ludDMyKTApKSwgKG9wdXNfaW50MzIpKHN0LT5zdHJlYW1fY2hhbm5lbHMpKSkpID09IE9QVVNfT0sAYXNzZXJ0aW9uIGZhaWxlZDogKG9wdXNfY3VzdG9tX2RlY29kZXJfY3RsKGNlbHRfZGVjLCAxMDAxMiwgKCgodm9pZCkoKGVuZGJhbmQpID09IChvcHVzX2ludDMyKTApKSwgKG9wdXNfaW50MzIpKGVuZGJhbmQpKSkpID09IE9QVVNfT0sAYXNzZXJ0aW9uIGZhaWxlZDogKG9wdXNfY3VzdG9tX2RlY29kZXJfY3RsKGNlbHRfZGVjLCAxMDAxMCwgKCgodm9pZCkoKHN0YXJ0X2JhbmQpID09IChvcHVzX2ludDMyKTApKSwgKG9wdXNfaW50MzIpKHN0YXJ0X2JhbmQpKSkpID09IE9QVVNfT0sAYXNzZXJ0aW9uIGZhaWxlZDogKG9wdXNfY3VzdG9tX2RlY29kZXJfY3RsKGNlbHRfZGVjLCAxMDAxMCwgKCgodm9pZCkoKDApID09IChvcHVzX2ludDMyKTApKSwgKG9wdXNfaW50MzIpKDApKSkpID09IE9QVVNfT0sAYXNzZXJ0aW9uIGZhaWxlZDogKG9wdXNfY3VzdG9tX2RlY29kZXJfY3RsKGNlbHRfZGVjLCA0MDMxLCAoKCZyZWR1bmRhbnRfcm5nKSArICgoJnJlZHVuZGFudF9ybmcpIC0gKG9wdXNfdWludDMyKikoJnJlZHVuZGFudF9ybmcpKSkpKSA9PSBPUFVTX09LAGFzc2VydGlvbiBmYWlsZWQ6IChvcHVzX2N1c3RvbV9kZWNvZGVyX2N0bChjZWx0X2RlYywgMTAwMTUsICgoJmNlbHRfbW9kZSkgKyAoKCZjZWx0X21vZGUpIC0gKGNvbnN0IE9wdXNDdXN0b21Nb2RlKiopKCZjZWx0X21vZGUpKSkpKSA9PSBPUFVTX09LAGFzc2VydGlvbiBmYWlsZWQ6IEwgPj0gSwBhc3NlcnRpb24gZmFpbGVkOiBMID4gMCAmJiBMIDw9IE1BWF9GUkFNRV9MRU5HVEgAYXNzZXJ0aW9uIGZhaWxlZDogc3ViZnJfbGVuZ3RoICogbmJfc3ViZnIgPD0gTUFYX0ZSQU1FX1NJWkUAYXNzZXJ0aW9uIGZhaWxlZDogc3QtPnBvc3RmaWx0ZXJfcGVyaW9kIDwgTUFYX1BFUklPRABhc3NlcnRpb24gZmFpbGVkOiBzdC0+cG9zdGZpbHRlcl9wZXJpb2Rfb2xkIDwgTUFYX1BFUklPRABhc3NlcnRpb24gZmFpbGVkOiBzdC0+bW9kZSA9PSBNT0RFX0hZQlJJRCB8fCBjdXJyX2JhbmR3aWR0aCA9PSBPUFVTX0JBTkRXSURUSF9XSURFQkFORABhc3NlcnRpb24gZmFpbGVkOiBsYWcgPiAwIHx8IHNpZ25hbFR5cGUgIT0gVFlQRV9WT0lDRUQAYXNzZXJ0aW9uIGZhaWxlZDogb3JkZXIgPj0gMCAmJiBvcmRlciA8PSBTSUxLX01BWF9PUkRFUl9MUEMAZW1zY3JpcHRlbjo6bWVtb3J5X3ZpZXc8c2hvcnQ+AGVtc2NyaXB0ZW46Om1lbW9yeV92aWV3PHVuc2lnbmVkIHNob3J0PgBlbXNjcmlwdGVuOjptZW1vcnlfdmlldzxpbnQ+AGVtc2NyaXB0ZW46Om1lbW9yeV92aWV3PHVuc2lnbmVkIGludD4AZW1zY3JpcHRlbjo6bWVtb3J5X3ZpZXc8ZmxvYXQ+AGVtc2NyaXB0ZW46Om1lbW9yeV92aWV3PHVpbnQ4X3Q+AGVtc2NyaXB0ZW46Om1lbW9yeV92aWV3PGludDhfdD4AZW1zY3JpcHRlbjo6bWVtb3J5X3ZpZXc8dWludDE2X3Q+AGVtc2NyaXB0ZW46Om1lbW9yeV92aWV3PGludDE2X3Q+AGVtc2NyaXB0ZW46Om1lbW9yeV92aWV3PHVpbnQ2NF90PgBlbXNjcmlwdGVuOjptZW1vcnlfdmlldzxpbnQ2NF90PgBlbXNjcmlwdGVuOjptZW1vcnlfdmlldzx1aW50MzJfdD4AZW1zY3JpcHRlbjo6bWVtb3J5X3ZpZXc8aW50MzJfdD4AZW1zY3JpcHRlbjo6bWVtb3J5X3ZpZXc8Y2hhcj4AZW1zY3JpcHRlbjo6bWVtb3J5X3ZpZXc8dW5zaWduZWQgY2hhcj4Ac3RkOjpiYXNpY19zdHJpbmc8dW5zaWduZWQgY2hhcj4AZW1zY3JpcHRlbjo6bWVtb3J5X3ZpZXc8c2lnbmVkIGNoYXI+AGVtc2NyaXB0ZW46Om1lbW9yeV92aWV3PGxvbmc+AGVtc2NyaXB0ZW46Om1lbW9yeV92aWV3PHVuc2lnbmVkIGxvbmc+AGVtc2NyaXB0ZW46Om1lbW9yeV92aWV3PGRvdWJsZT4AYXNzZXJ0aW9uIGZhaWxlZDogZmwrZnM8PTMyNzY4AGFzc2VydGlvbiBmYWlsZWQ6IGZsPDMyNzY4AGFzc2VydGlvbiBmYWlsZWQ6IEZzX2tIeiA9PSA4AGFzc2VydGlvbiBmYWlsZWQ6IHN0LT5zdGFydCA9PSAwIHx8IHN0LT5zdGFydCA9PSAxNwBhc3NlcnRpb24gZmFpbGVkOiBxbiA8PSAyNTYAYXNzZXJ0aW9uIGZhaWxlZDogZD09MTAgfHwgZD09MTYAYXNzZXJ0aW9uIGZhaWxlZDogZnNfa0h6ID09IDggfHwgZnNfa0h6ID09IDEyIHx8IGZzX2tIeiA9PSAxNgBhc3NlcnRpb24gZmFpbGVkOiBGc19rSHogPT0gOCB8fCBGc19rSHogPT0gMTIgfHwgRnNfa0h6ID09IDE2AGFzc2VydGlvbiBmYWlsZWQ6IHBzRGVjLT5MUENfb3JkZXIgPT0gMTAgfHwgcHNEZWMtPkxQQ19vcmRlciA9PSAxNgBhc3NlcnRpb24gZmFpbGVkOiBkID49IDYAYXNzZXJ0aW9uIGZhaWxlZDogdHlwZU9mZnNldCA+PSAwICYmIHR5cGVPZmZzZXQgPCA2AGFzc2VydGlvbiBmYWlsZWQ6IHBzUmFuZ2VFbmMtPm9mZnMgPD0gMTI3NQBhc3NlcnRpb24gZmFpbGVkOiBzUmFuZ2VFbmNfY29weTIub2ZmcyA8PSAxMjc1AGFzc2VydGlvbiBmYWlsZWQ6IG4gPCAyNQBhc3NlcnRpb24gZmFpbGVkOiBtPT00AGFzc2VydGlvbiBmYWlsZWQ6IHBzRW5jLT5zQ21uLm5iX3N1YmZyID09IDIgfHwgcHNFbmMtPnNDbW4ubmJfc3ViZnIgPT0gNABhc3NlcnRpb24gZmFpbGVkOiBpZmFjdF9RMiA8PSA0AGFzc2VydGlvbiBmYWlsZWQ6IGxlbj49MwBhc3NlcnRpb24gZmFpbGVkOiBpeFsgbiBdWyAwIF0gPCAzAGFzc2VydGlvbiBmYWlsZWQ6IF9uPj0yAGFzc2VydGlvbiBmYWlsZWQ6IHBzRGVjLT5uYl9zdWJmciA9PSBNQVhfTkJfU1VCRlIgfHwgcHNEZWMtPm5iX3N1YmZyID09IE1BWF9OQl9TVUJGUi8yAGFzc2VydGlvbiBmYWlsZWQ6IGVuY29kZV9MQlJSID09IDAgfHwgdHlwZU9mZnNldCA+PSAyAGFzc2VydGlvbiBmYWlsZWQ6IHN0LT5zdHJlYW1fY2hhbm5lbHMgPT0gMSB8fCBzdC0+c3RyZWFtX2NoYW5uZWxzID09IDIAYXNzZXJ0aW9uIGZhaWxlZDogc3QtPmNoYW5uZWxzID09IDEgfHwgc3QtPmNoYW5uZWxzID09IDIAYXNzZXJ0aW9uIGZhaWxlZDogZGVjQ29udHJvbC0+bkNoYW5uZWxzSW50ZXJuYWwgPT0gMSB8fCBkZWNDb250cm9sLT5uQ2hhbm5lbHNJbnRlcm5hbCA9PSAyAGFzc2VydGlvbiBmYWlsZWQ6IHN0LT5EZWNDb250cm9sLm5DaGFubmVsc0ludGVybmFsID09IDAgfHwgc3QtPkRlY0NvbnRyb2wubkNoYW5uZWxzSW50ZXJuYWwgPT0gMSB8fCBzdC0+RGVjQ29udHJvbC5uQ2hhbm5lbHNJbnRlcm5hbCA9PSAyAGFzc2VydGlvbiBmYWlsZWQ6IHdpbl90eXBlID09IDEgfHwgd2luX3R5cGUgPT0gMgBhc3NlcnRpb24gZmFpbGVkOiBzdC0+cG9zdGZpbHRlcl90YXBzZXQgPD0gMgBhc3NlcnRpb24gZmFpbGVkOiBzaWduYWxUeXBlID49IDAgJiYgc2lnbmFsVHlwZSA8PSAyAGFzc2VydGlvbiBmYWlsZWQ6IHBzRGVjLT5wcmV2U2lnbmFsVHlwZSA+PSAwICYmIHBzRGVjLT5wcmV2U2lnbmFsVHlwZSA8PSAyAGFzc2VydGlvbiBmYWlsZWQ6IHN0LT5wb3N0ZmlsdGVyX3RhcHNldF9vbGQgPD0gMgBhc3NlcnRpb24gZmFpbGVkOiBwc0VuYy0+c0Ntbi5sdHBfbWVtX2xlbmd0aCAtIHBzRW5jLT5zQ21uLnByZWRpY3RMUENPcmRlciA+PSBwc0VuY0N0cmwtPnBpdGNoTFsgMCBdICsgTFRQX09SREVSIC8gMgBhc3NlcnRpb24gZmFpbGVkOiBfZnQ+MQBhc3NlcnRpb24gZmFpbGVkOiBfbj4xAGFzc2VydGlvbiBmYWlsZWQ6IHN0LT5lbmQgPD0gMjEAYXNzZXJ0aW9uIGZhaWxlZDogbmJfc3ViZnIgPT0gUEVfTUFYX05CX1NVQkZSID4+IDEAYXNzZXJ0aW9uIGZhaWxlZDogZW5jQ29udHJvbC0+bkNoYW5uZWxzQVBJID09IDEgJiYgZW5jQ29udHJvbC0+bkNoYW5uZWxzSW50ZXJuYWwgPT0gMQBhc3NlcnRpb24gZmFpbGVkOiBjb3VudD4wAGFzc2VydGlvbiBmYWlsZWQ6IF9iaXRzPjAAYXNzZXJ0aW9uIGZhaWxlZDogZnM+MABhc3NlcnRpb24gZmFpbGVkOiBuYkJhbmRzPjAAYXNzZXJ0aW9uIGZhaWxlZDogbGVuPjAAYXNzZXJ0aW9uIGZhaWxlZDogbj4wAGFzc2VydGlvbiBmYWlsZWQ6IF9rPjAAYXNzZXJ0aW9uIGZhaWxlZDogbWF4X3BpdGNoPjAAYXNzZXJ0aW9uIGZhaWxlZDogc3RyaWRlPjAAYXNzZXJ0aW9uIGZhaWxlZDogZW5kPjAAYXNzZXJ0aW9uIGZhaWxlZDogb3ZlcmxhcD49MABhc3NlcnRpb24gZmFpbGVkOiBzdW0+PTAAYXNzZXJ0aW9uIGZhaWxlZDogaXRoZXRhPj0wAGFzc2VydGlvbiBmYWlsZWQ6IGFjY3VtPT0wAGFzc2VydGlvbiBmYWlsZWQ6IHN0LT5zaWduYWxsaW5nPT0wAGFzc2VydGlvbiBmYWlsZWQ6IChvcmQmMyk9PTAAYXNzZXJ0aW9uIGZhaWxlZDogc3QtPkRlY0NvbnRyb2wucGF5bG9hZFNpemVfbXMgPT0gMCB8fCBzdC0+RGVjQ29udHJvbC5wYXlsb2FkU2l6ZV9tcyA9PSAxMCB8fCBzdC0+RGVjQ29udHJvbC5wYXlsb2FkU2l6ZV9tcyA9PSAyMCB8fCBzdC0+RGVjQ29udHJvbC5wYXlsb2FkU2l6ZV9tcyA9PSA0MCB8fCBzdC0+RGVjQ29udHJvbC5wYXlsb2FkU2l6ZV9tcyA9PSA2MABhc3NlcnRpb24gZmFpbGVkOiBzdC0+b3ZlcmxhcCA9PSAxMjAAYXNzZXJ0aW9uIGZhaWxlZDogcHNEZWMtPkxQQ19vcmRlciA+PSAxMABhc3NlcnRpb24gZmFpbGVkOiBDb21wbGV4aXR5ID49IDAgJiYgQ29tcGxleGl0eSA8PSAxMABhc3NlcnRpb24gZmFpbGVkOiBmcmFtZV9sZW5ndGggPT0gMTIgKiAxMABhc3NlcnRpb24gZmFpbGVkOiBzdC0+RnMgPT0gNDgwMDAgfHwgc3QtPkZzID09IDI0MDAwIHx8IHN0LT5GcyA9PSAxNjAwMCB8fCBzdC0+RnMgPT0gMTIwMDAgfHwgc3QtPkZzID09IDgwMDAAYXNzZXJ0aW9uIGZhaWxlZDogc3QtPkRlY0NvbnRyb2wuaW50ZXJuYWxTYW1wbGVSYXRlID09IDAgfHwgc3QtPkRlY0NvbnRyb2wuaW50ZXJuYWxTYW1wbGVSYXRlID09IDE2MDAwIHx8IHN0LT5EZWNDb250cm9sLmludGVybmFsU2FtcGxlUmF0ZSA9PSAxMjAwMCB8fCBzdC0+RGVjQ29udHJvbC5pbnRlcm5hbFNhbXBsZVJhdGUgPT0gODAwMABhc3NlcnRpb24gZmFpbGVkOiBzdC0+c2lsa19tb2RlLmludGVybmFsU2FtcGxlUmF0ZSA9PSAxNjAwMABhc3NlcnRpb24gZmFpbGVkOiBzdGFydF9pZHggPiAwAGFzc2VydGlvbiBmYWlsZWQ6IGlkeCA+IDAAYXNzZXJ0aW9uIGZhaWxlZDogblN0YXRlc0RlbGF5ZWREZWNpc2lvbiA+IDAAYXNzZXJ0aW9uIGZhaWxlZDogbGVuZ3RoX2Rfc3JjaCA+IDAAYXNzZXJ0aW9uIGZhaWxlZDogc3QtPmRvd25zYW1wbGUgPiAwAGFzc2VydGlvbiBmYWlsZWQ6IE4gPiAwAGFzc2VydGlvbiBmYWlsZWQ6IEwgPiAwAGFzc2VydGlvbiBmYWlsZWQ6IEsgPiAwAGFzc2VydGlvbiBmYWlsZWQ6IEQgPiAwAGFzc2VydGlvbiBmYWlsZWQ6IE5MU0ZfbXVfUTIwID4gMABhc3NlcnRpb24gZmFpbGVkOiAqbGFnSW5kZXggPj0gMABhc3NlcnRpb24gZmFpbGVkOiBzdC0+cG9zdGZpbHRlcl90YXBzZXQgPj0gMABhc3NlcnRpb24gZmFpbGVkOiBzdC0+YXJjaCA+PSAwAGFzc2VydGlvbiBmYWlsZWQ6IHN0LT5wb3N0ZmlsdGVyX3RhcHNldF9vbGQgPj0gMABhc3NlcnRpb24gZmFpbGVkOiBlYml0c1tqXSA+PSAwAGFzc2VydGlvbiBmYWlsZWQ6IGJpdHNbal0gPj0gMABhc3NlcnRpb24gZmFpbGVkOiBpZmFjdF9RMiA+PSAwAGFzc2VydGlvbiBmYWlsZWQ6IHN0LT5sYXN0X3BpdGNoX2luZGV4ID49IFBMQ19QSVRDSF9MQUdfTUlOIHx8IHN0LT5sYXN0X3BpdGNoX2luZGV4ID09IDAAYXNzZXJ0aW9uIGZhaWxlZDogc3QtPnBvc3RmaWx0ZXJfcGVyaW9kID49IENPTUJGSUxURVJfTUlOUEVSSU9EIHx8IHN0LT5wb3N0ZmlsdGVyX3BlcmlvZCA9PSAwAGFzc2VydGlvbiBmYWlsZWQ6IHN0LT5wb3N0ZmlsdGVyX3BlcmlvZF9vbGQgPj0gQ09NQkZJTFRFUl9NSU5QRVJJT0QgfHwgc3QtPnBvc3RmaWx0ZXJfcGVyaW9kX29sZCA9PSAwAGFzc2VydGlvbiBmYWlsZWQ6IChkICYgMSkgPT0gMABhc3NlcnRpb24gZmFpbGVkOiAoIGxlbmd0aCAmIDMgKSA9PSAwAGFzc2VydGlvbiBmYWlsZWQ6ICggTFBDX29yZGVyICYgMSApID09IDAAYXNzZXJ0aW9uIGZhaWxlZDogKCBvcmRlciAmIDEgKSA9PSAwAGFzc2VydGlvbiBmYWlsZWQ6ICggc2hhcGluZ0xQQ09yZGVyICYgMSApID09IDAAYXNzZXJ0aW9uIGZhaWxlZDogKCBEICYgMSApID09IDAAYXNzZXJ0aW9uIGZhaWxlZDogMABhc3NlcnRpb24gZmFpbGVkOiAhY2VsdF9pc25hbihub3JtKQAobnVsbCkAYXNzZXJ0aW9uIGZhaWxlZDogIWNlbHRfaXNuYW4odG1wWzBdKQBhc3NlcnRpb24gZmFpbGVkOiBzdC0+bW9kZSA9PSBvcHVzX2N1c3RvbV9tb2RlX2NyZWF0ZSg0ODAwMCwgOTYwLCBOVUxMKQBhc3NlcnRpb24gZmFpbGVkOiBmbTxJTUlOKGZsK2ZzLDMyNzY4KQBhc3NlcnRpb24gZmFpbGVkOiAhY2VsdF9pc25hbihmcmVxWzBdKSAmJiAoQz09MSB8fCAhY2VsdF9pc25hbihmcmVxW05dKSkAYXNzZXJ0aW9uIGZhaWxlZDogcHNFbmNDLT5pbmRpY2VzLk5MU0ZJbnRlcnBDb2VmX1EyID09IDQgfHwgKCBwc0VuY0MtPnVzZUludGVycG9sYXRlZE5MU0ZzICYmICFwc0VuY0MtPmZpcnN0X2ZyYW1lX2FmdGVyX3Jlc2V0ICYmIHBzRW5jQy0+bmJfc3ViZnIgPT0gTUFYX05CX1NVQkZSICkAYXNzZXJ0aW9uIGZhaWxlZDogcHNFbmNDLT5mcmFtZV9sZW5ndGggPT0gOCAqIHNpbGtfUlNISUZUKCBwc0VuY0MtPmZyYW1lX2xlbmd0aCwgMyApAGFzc2VydGlvbiBmYWlsZWQ6IHBzRW5jQy0+dXNlSW50ZXJwb2xhdGVkTkxTRnMgPT0gMSB8fCBwc0VuY0MtPmluZGljZXMuTkxTRkludGVycENvZWZfUTIgPT0gKCAxIDw8IDIgKQBGYXRhbCAoaW50ZXJuYWwpIGVycm9yIGluICVzLCBsaW5lICVkOiAlcwo="), t(r, 11794, "nT4AQF4+AMAEPgCA7T4AQIk+AAAAAADATD8AAM09"), t(r, 11841, "/wD/AP8A/wD/AP4BAAH/AP4A/QIAAf8A/gD9AwAB/zsGAAAEBgAAcggAAEsHAABCCAAA6wwAAMsLAAADDQAAACD+H/Yf6h/YH8IfqB+IH2IfOh8KH9geoB5iHiIe3B2QHUId7hyWHDoc2BtyGwobnBoqGrQZOhm8GDwYthcuF6AWEBZ+FegUThSwExATbhLIER4RdBDGDxYPZA6uDfgMQAyEC8gKCgpKCYoIxgcCBz4GeAWyBOoDIgNaApIBygAAADb/bv6m/d78FvxO+4j6wvn++Dr4dve29vb1OPV89MDzCPNS8pzx6vA68Izv4u447pLt8OxQ7LLrGOuC6vDpYOnS6EroxOdE58bmTObW5WTl9uSO5CjkxuNq4xLjvuJw4iTi3uGe4WDhKOH24MbgnuB44FjgPuAo4BbgCuAC4ADg"), t(r, 12177, "DwgHBAsMAwINCgUGCQ4BAAkGAwQFCAECB7h+mnmaeWZmuH4zcw=="), t(r, 12224, "Kq/Vyc//QAARAGP/YQEQ/qMAJyu9Vtn/BgBbAFb/ugAXAID8wBjYTe3/3P9mAKf/6P9IAUn8CAolPgAAAAAAAIfHPclAAIAAhv8kADYBAP1IAjMkRUUMAIAAEgBy/yABi/+f/BsQezgAAAAAAAAAAGgCDcj2/ycAOgDS/6z/eAC4AMX+4/0EBQQVQCMAAAAA5j7GxPP/AAAUABoABQDh/9X//P9BAFoABwBj/wj/1P9RAi8GNArHDAAAAAAAAAAA5FcFxQMA8v/s//H/AgAZACUAGQDw/7n/lf+x/zIAJAFvAtYDCAW4BQAAAAAAAAAAlGtnxBEADAAIAAEA9v/q/+L/4P/q/wMALABkAKgA8wA9AX0BrQHHARP1leZZEvMpHwZUIA=="), t(r, 12528, "vQCo/WkCZ3d1AGH/0vsIdDQA3QCo9nRu/P8RAury5WbQ//YCjPClXbD/iQN17wZTnf/MA4LvZkeV/8cDi/AnO5n/gANh8q4upf8FA8/0XiK5/2MCofeYFtL/qQGh+rQLBgADAAcDAAEKAAIGEgoMBAACAAAACQQHBAADDAcHAAD9+vTp1LaWg3huYlVIPDEoIBkTDw0LCQgHBgUEAwIBANLQzsvHwbeojmhKNCUbFA4KBgQC"), t(r, 12720, "38m3p5iKfG9iWE9GPjgyLCcjHxsYFRIQDgwKCAYEAwIBALywm4p3YUMrGgoApXdQPS8jGxQOCQQAcT8AAAAAAAwjPFNshJ20zuQPIDdNZX2Xr8nhEypCWXKJorjR5gwZMkhheJOsyN8aLEVacoeftM3hDRY1UGqCnLTN5A8ZLEBac46oxN4TGD5SZHiRqL7WFh8yT2d4l6rL4xUdLUFqfJarxOAeMUtheY6lutHlExk0Rl10j6bA2xoiPkthdpGnwtkZIThGW3GPpcTfFSIzSGF1kavE3hQdMkNadZCoxd0WHzBCX3WSqMTeGCEzTXSGnrTI4BUcRldqfJWqwtkaITVAU3WYrczhGyJBX2yBm67S4RQaSGNxg5qwyNsiKz1OXXKbsc3lFx02YXyKo7PR5R4mOFl2gZ6yyOcVHTE/VW+Oo8HeGzBNZ4Wes8TX6B0vSmN8l7DG3O0hKj1MXXmbrs/hHTVXcIiaqrzQ4xgeNFSDlqa6y+UlMEBUaHacscnmUQsKCQoJCgnvCO8ICgn8CBcJ7whICxQKWgk/CQoJ4gjiCOII4giSCLcJJAkkCQoJCgkKCSQJJAk/CTIJkAzOCiQJJAkKCeIIrQifCNUIkgicCaoJPwlaCVoJWglaCT8JZwkKCZcN8AtPCJ8I4gjiCOII7wgKCdUI0gxFDBQKWgnHCK0InwiSCJIIQggAEAUPrQg8CjwKZwkKCVoJPwkaCGoMrAw/Ca0I+QmCCSQJCgl3CK0ICg2gDaYKkgjVCJwJMgk/CZ8INQgyCXQJFwk/CVoJdAl0CXQJnAk/CcMOLQ6CCd8JPwniCOII/AifCAAItgyZDJkKHguPCRcJ/Aj8COIITwi/DOQMwQr2Co8J1QjVCMcITwg1CDkLpQtJCj8JZwkyCZIIxwjHCEIImQx9DEkKFAriCIUIxwitCK0IXQhqDO4MtApnCeII4gjiCO8IkghCCEUMyAycCQ0I7wjECT8JtwmCCYUIsw3SDAoJjApXCqoJPwlaCSQJTwhfDc8N3gvwC/wIngetCOII4gjiCEwNJg0nCH8KOQsyCXQJ4giqCewJsA6gDZ4HZApRC98JWgk/CZwJ1QjUC8gMtApIC7QKaghPCO8IugjHCG8OSQ7pB7EHZAqMChQKxAkXCT8JhwxVDTIJGghIC0gLJAm3CccIdwgKDSYNHgvcChcJagjiCO8IQggNCBcJ/AiFCHcIhQg/CUkKjAqMCvkJZwmCCa0I1QitCK0IJAl0CS8KjAreC6wM9gpIC6oJGgj8CAoJMglMCa0IaghPCO8IxAnpCukKPAoUCj8JXA6BDroILgeFCMEKpgpxCtEJnwjpClgMpgr5CR4L0QmFCFoJrQiFCNSylIFsYFVST009Ozk4MzEwLSopKCYkIh8eFQwKAwEA//X07Onh2cu+sK+hlYh9cmZbUUc8NCsjHBQTEgwLBQCzioyUl5WZl6N0Q1I7XEhkWVw="), t(r, 13840, "EAAAAABjQiQkIiQiIiIiU0UkNCJ0ZkZERLBmREQiQVVEVCR0jZiLqoS7uNiJhPmouYtoZmRERLLaubmq9Ni7u6r0u7vbimebuLmJdLebmIiE2bi4qqTZq5uL9Km4uaqk2N/aitaPvNqo9I2Im6qoitzbi6TbytiJqLr2uYt0udu5imRkhmRmIkREZESoy93aqKeaiGhGpPariYuJm9rbi//+/e4OAwIBAP/+/NojAwIBAP/++tA7BAIBAP/+9sJHCgIBAP/87LdSCAIBAP/867RaEQIBAP/44KthHgQBAP/+7K1fJQcB"), t(r, 14080, "////gwaR///////sXQ9g///////CUxlH3f////+iSSJCov///9J+SSs5rf///8l9RzA6gv///6ZuSTk+aNL///t7QTdEZKv/AAAAAAAAAAD6AAMABgADAAMAAwAEAAMAAwADAM0BAAAgAAoAFC5kAfAxAAAwMwAAsDUAAPA1AAAQNgAAsDYAAAA3AABQNwAABxcmNkVVZHSDk6KywdDf7w0ZKTdFU2Jwf46dq7vL3OwPFSIzPU5can6ImKe5zeHwChUkMj9PX25+jZ2tvc3d7REUJTM7Tllre4aWpLjN4PAKDyAzQ1FgcIGOnq29zNzsCBUlM0FPYnF+ipuos8DR2gwPIjc/TldsdoOUp7nL2+wQEyAkOE9bbHaImqu6zNztCxwrOkpZaXiHlqW0xNPi8QYQIS48S1xre4mcqbnH1uELEx4sOUpZaXmHmKm6ytrqDBMdLjlHWGR4hJSltsfY6REXIy44TVxqe4aYp7nM3u0OES01P0tZa3OEl6u8zt3wCRAdKDhHWGd3iZqrvc3e7RATJDA5TFdpdoSWp7nK2uwMER02R1FeaH6IlaS2yd3tDxwvPk9hc4GOm6i0wtDf7ggOHi0+Tl5vf4+fr8DP3+8RHjE+T1xrd4SRoK6+zNzrDhMkLT1MW2x5ipqsvc3e7gwSHy08TFtre4qaq7vM3ewNER8rNUZTZ3KDlae5y9ztERYjKjpOXW59i5uqvM7g8AgPIjJDU2Nzg5KissHR4O8NEClCSVZfb4CJlqO3zuHxERklND9LXGZ3hJCgr7/U5xMfMUFTZHWFk6Guu8jV4/ISHzREWGd1foqVo7HAz9/vEB0vPUxaaneFk6GwwdHg8A8VIzI9SVZhbneBja/G2u1JDm0LbQttC20LbQttC20LbQttC20LbQuTC5MLbQseC5AMDQycC/AL8AvCC8ILwguTC5MLwgucC0gLHgseC6YKUA+uD6ULhwyHDHYL8AseCzIMrAxtCx4LPAr5CdwKbQu8DX0MwgsfDMsLSAttC20LbQttC0gLSAtIC0gLSAvBCr4TvhN2C/UNOQ3wCw0M6QpYDFgMnAseC9EJ7AnBCkgLTBE1EIwKwQqcC8ILbQseC6ULywttC20LbQttC0gLpgokDssLnAvwC/ALOQv2CvALkAznC6UL2wzbDKUL7gyvC2sUlhPsCQoNxg05DX0MFgwwDaULjApXCn8K6QoeC3EK2RM2FAcSTBGcCVEL5wuHDGEMfwq0CkgLHgvpCh4LjAoyDEgLkwttC20LbQttC5MLkwuTC5MLbQttC5MLkwuTC2oQhwylCx8MwgtIC0gLbQucCzkLZAvLC5wLwgt9DDkLsA6wDqwMHwylC0gLbQtIC5wLdgvpCukKHgtIC0gLZAoOD64PhwwyDKwMdgvnC5MLkwsNDB4L6QrpCukK6QoUCgUP8A8dDbwNFgy0CsILdgsyDA0MHgseC1cKVwoeC/YKGxQeE5kMBQ9xDWEMUQtVDXsNjAoUCnEKtAoeC/YKwQoNEM0O2wxYDG0LSAtIC20L6Qq0CukKtArpCh4LSAv2CtkTvhPnC9kNrAzwCw0MgAsfDFELtAq0CrQKHgvpCjwK1RDVECwL3wmHDDANMA0DDAMMMA3wCx4LVwoUCqYKwQrwC2QL9gpIC7QKfwpRCx8MTgxODJAMYQzwC8ILkwseCxcRKg9tC0gLHgtICx4LHgtIC0gLSAseC0gLbQtICx4LpQtkC2QLpQulC/ALMgyQDE4M8AvCC5wLnAucC20LtAqFEDUQ7gwTDW0LkwtIC6ULpQseC+kKtAoeCx4LHgvpCvAPrg8fDMILbQttC20LSAttC20LHgseCx4L6QpIC9wKBxLfEWEMcQ2HDKULUQveCzIMtAp/Cn8Kfwq0CukKjAo1EK0QzQ5JDqYK3ApIC0gLwgucC20LHgt/Cn8K6QpIC3cQ4g3BCh4LHgtIC0gLSAttC20LSAttC20LbQuTC0gLNhQ5E9UIaA3NDpcNEw0eC+4Mlw1ODFELnAm3CcEKbQt7DWUOMgx9DB0N5wuHDIcMpQuQDA0MbQttC38K7AmCCaULwgvpCukKtArpCh4LnAvwCx8MTgxODE4MHwzCC8ILgAs5C38KpgrcCsILaA3ZDR0NrAzwC8ILkwttC0gLHgvLC4ALUQvCC8ILnAvLCx8M8AvwC8ILSAseC20LbQtIC1APfw/CC30MHQ2QDNsM2wyXDXgOcQ2mCoUInAkUCi8K4czJuLevnpqZh3dzcW5tY2JfT0Q0MjAtKyAfGxIKAwD/++vm1MnEtqemo5eKfG5oWk5MRkU5LSIYFQsGBQQDAK+UoLCyra6ksa7EtsbAtkQ+QjxIdVVadoiXjqCOmw=="), t(r, 15863, "AWRmZkREJCJgpGueubS5i2ZAQiQiIgABINCLjb+YuZtoYKtopmZmZoQBAAAAABAQAFBtTmu5i2dl0NSNi62Ze2ckAAAAAAAAATAAAAAAAAAgRId7d3dnRWJEZ3h2dmZHYoaInbi2mYuG0Kj4S72PeWsgMSIiIgARAtLri3u5iWmGYodotmS3q4ZkRkRGQkIig0CmZkQkAgEAhqZmRCIiQoTU9p6La2tXZmTbfXqJdmeEcoeJaatqMiKk1o2PuZd5Z8AiAAAAAAAB0G1Ku4b5n4lmbpp2V2V3ZQACACQkQkQjYKRmZCQAAiGniq5mZFQCAmRreHckxRgA//799AwDAgEA//784CYDAgEA//770TkEAgEA//70w0UEAgEA//vouFQHAgEA//7wulYOAgEA//7vslseBQEA//jjsWQTAgE="), t(r, 16192, "////nASa///////jZg9c///////VUxhI7P////+WTCE/1v///755TSs3uf////WJRys7i/////+DQjJCa8L//6Z0TDc1ff//AAAAAAAAAABkAAMAKAADAAMAAwAFAA4ADgAKAAsAAwAIAAkABwADAFsBAAAgABAAZiarAZA3AACQOQAAkD0AANA9AADwPQAA8D4AAEA/AACQPwAAAAAAAFzKvti235rinOZ47Hr0zPw0A4YLiBNkGWYdSiBCJ6Q1+ff29fTq0srJyMWuUjs4NzYuFgwLCgkHAEAAy5YA18OmfW5SAAAAABtAAAAeQAAAeACAQADongoA5gDz3cC1AGQA8AAgAGQAzTwAMAAgq1UAwIBAAM2aZjMA1auAVSsA4MCggGBAIABkKBAHAwEAAApn8g5WzeQdCmfyDnVSggxZmgQZdVKCDEYRMQrtA2IURhExCtoC1wf5xq0P2gLXByK2UgXa+qQKIrZSBQAAAABG8y4eK+NLDh9mgBgcLB0K2mFIEu2c9AbsMBML45ClBO2kHQIK32sDAAAAAAAAAADgcCwPAwIBAP7twIRGFwQA//zimz0LAg=="), t(r, 16640, "+vXqy0cyKiYjIR8dHBsaGRgXFhUUExIREA8ODQwLCgkIBwYFBAMCAQCzYwBHOCseFQwG"), t(r, 16704, "x6WQfG1gVEc9MyogFw8IAPHh08e7r6SZjoR7cmlgWFBIQDkyLCYhHRgUEAwJBQIALEEAAEBBAABQQQAAD4OKipubra0="), t(r, 16784, "RV1zdoOKjYqWlpuWm6CmoIOAho2NjZGRkZabm5uboKCgoKamra22wLbAwMDNwM3gfEEAAJBBAACgQQAAAAAAAAQGGAcFAAACAAAMHCkN/PcPKhkOAf4+Kff2JUH8A/oEQgf4EA4m/SEAAAAAAAAAAA0WJxcM/yRAG/r5CjcrEQEBCAEBBvVKNff0N0z0CP0DXRv8Gic7A/gCAE0LCfgWLPoHKAkaAwn5FGX5BAP4KhoA8SFEAhf+Ny7+DwP/FRAp+hs9JwX1KlgEAf48QQb8//tJOAH3E14d9wAMYwYECO1mLvMDAg0DAgnrVEju9S5o6ggSJjAXAPBGU+sLBfV1Fvj6F3X0AwP4XxwE9g9NPPH/BHwC/AMmVBjnAg0qDR8V/Dgu//8jT/MT+UFY9/IUBFEx4xQASwPvBfcsXPgB/RZFH/pfKfQFJ0MQ/AEA+ng33PMsegToUQULAwcCAAkKWNBBAAAAQgAAUEIAAC4CWlddW1Ji"), t(r, 17168, "bXh2DHFzdXdjO1dvP29wUH58fXyBeX4XhH9/f35/eoWChmV2d5F+Vnx4e3eqrWtt/EIAABBDAAAgQwAACBAgCAoMEA=="), t(r, 17248, "fTMaEg8MCwoJCAcGBQQDAgEAxmktFg8MCwoJCAcGBQQDAgEA1aJ0UzsrIBgSDwwJBwYFAwIA77t0OxwQCwoJCAcGBQQDAgEA+uW8h1YzHhMNCggGBQQDAgEA+evVuZyAZ1NCNSohGhURDQoA/vnrzqR2TS4bEAoHBQQDAgEA//3579y/nHdVOSUXDwoGBAIA//379u3fy7OYfGJLNygdFQ8A//7999yiakMqHBIMCQYEAwI="), t(r, 17440, "HzlroM3N////////////////RS9Db6bN////////////////UkpPX22AkaCtzc3N4P//4P/gfUo7RWGNtv//////////////rXNVSUxcc5GtzeDg////////poZxZmVma3Z9ipGbprbAwM2W4LaGZVNPVWF4ka3N4P///////+DAlnhlXFldZnaGoLbA4ODg/+DgtpuGdm1oZmpvdoORoK2D"), t(r, 17616, "8b6yhFdKKQ4A38GdjGo5JxI="), t(r, 17648, "g0qNT1CKX2iGX2NbfV1Me3N7"), t(r, 17680, "gADWKgDrgBUA9LhICwD41oAqBwD44apQGQUA++zGfjYSAwD67tOfUiMPBQD658uogFg1GQYA/O7YuZRsRygSBAD98+HHpoBaOR8NAwD+9unUt5NtSSwXCgIA//rw38amgFo6IRAGAQD/+/Tn0rWSbksuGQwFAQD//fju3cSkgFw8IxIIAwEA//358uXQtJJuTDAbDgcDAQ=="), t(r, 17840, "gQDPMgDsgRQA9blICgD51YEqBgD64qlXGwQA++nCgj4UBAD67M+gYy8RAwD/8Nm2g1EpCwEA//7pyZ9rPRQCAQD/+enOqoBWMhcHAQD/+u7ZupRsRicSBgEA//zz4simgFo4Hg0EAQD//PXn0bSSbkwvGQsEAQD//fjt28KjgF0+JRMIAwEA//768eLNsZFvTzMeDwYCAQ=="), t(r, 18e3, "gQDLNgDqgRcA9bhJCgD614EpBQD86K1WGAMA/fDIgTgPAgD99NmkXiYKAQD99eK9hEcbBwEA/fbny59pOBcGAQD/+OvVs4VVLxMFAQD//vPdwp91RiUMAgEA//746tCrgFUwFggCAQD//vrw3L2Va0MkEAYCAQD//vvz48mmgFo3HQ0FAgEA//789urVt5NtSSsWCgQCAQ=="), t(r, 18160, "ggDIOgDnghoA9LhMDAD51oIrBgD86K1XGAMA/fHLgzgOAgD+9t2nXiMIAQD++ejBgkEXBQEA//vv06JjLQ8EAQD/+/PfuoNKIQsDAQD//PXmyp5pORgIAgEA//3369azhFQsEwcCAQD//vrw38SfcEUkDwYCAQD//v3159GwiF03GwsDAgEA//79/O/dwp51TCoSBAMCAQ=="), t(r, 18322, "AgUJDhQbIyw2QU1aaHeH"), t(r, 18352, "/jFDTVJdY8YLEhgfJC3/LkJOV15o0A4VICozQv9eaG1wc3b4NUVQWF9mAAEAAAABAAAB/wH/Av4C/gP9AAEAAf8C/wL+A/4D/Qf+BwAAAAAAAv///wAAAQEAAQABAAAAAAABAAAAAAABAAAAAQAAAAAA/wIBAAEBAAD//wAAAAAAAAH/AAH/AP8B/gL+/gL9AgP9/AP8BAT7Bfr7BvkGBQj3AAABAAAAAAAAAP8BAAAB/wAB//8B/wIB/wL+/gL+AgID/QABAAAAAAAAAQABAAAB/wEAAAIB/wL//wL/AgL/A/7+/gMAAQAAAQAB/wL/Av8CA/4D/v4EBP0F/fwG/AYF+wj6+/kJAAAAAAAAAAD7CP8G/wb8CvoK/gb/BvsK9wz9B/4H+Q0QGCIABgAAAAQAAAADAAAAgLsAAHgAAAAVAAAAFQAAAACaWT8AAAAAAACAPwAAgD9gSQAAAwAAAAgAAAB4AAAACwAAAJBJAACASgAAsEoAAIAHAAADAAAAkEwAALCAAADggQAAmIIAANBMAACIAQAA8GgAANBpAABgaw=="), t(r, 18786, "AQACAAMABAAFAAYABwAIAAoADAAOABAAFAAYABwAIgAoADAAPABOAGQ="), t(r, 18853, "WlBLRT84MSgiHRQSCgAAAAAAAAAAbmRaVE5HQTozLScgGhQMAAAAAAAAdm5nXVZQS0ZBOzUvKB8XDwQAAAAAfndwaF9ZU05IQjw2LycgGREMAQAAhn94cmdhW1VOSEI8Ni8pIx0XEAoBkImCfHFrZV9YUkxGQDkzLSchGg8BmJGKhHt1b2liXFZQSkM9NzErJBQBopuUjoV/eXNsZmBaVE1HQTs1Lh4BrKWemI+Jg312cGpkXldRS0U/OC0UyMjIyMjIyMjGwby3sq2oo56ZlIFo"), t(r, 19088, "CAAIAAgACAAQABAAEAAVABUAGAAdACIAJAAAAAAAAABqHI04UrseOghp3DqC7Vc7iWOyOwMqBTww3Dk8tD53PByjnjzR8sU8/obxPJurED0FrSo9hMJGPVPmZD0RiYI9h5+TPcuypT3Rvrg9Or/MPVSv4T0Uivc9DiUHPtn0Ej5fMR8+aNcrPorjOD4wUkY+lB9UPr9HYj6OxnA+sJd/PlJbhz5gD48+mOWWPnnbnj5w7qY+2BuvPvtgtz4Ru78+RifIPrei0D54Ktk+lLvhPgxT6j7e7fI+Bon7Pr4QAj8fWgY/JJ8KP1DeDj8rFhM/QUUXPyVqGz9zgx8/zo8jP+aNJz90fCs/P1ovPxkmMz/n3jY/mYM6PzMTPj/FjEE/d+9EP386SD8nbUs/zoZOP+WGUT/xbFQ/jjhXP2npWT9Ff1w/+vleP3NZYT+vnWM/wcZlP8/UZz8RyGk/0qBrP25fbT9QBG8/9I9wP+YCcj+9XXM/H6F0P7/NdT9X5HY/sOV3P5fSeD/jq3k/c3J6Pycnez/nyns/nV58PzXjfD+cWX0/vcJ9P4Yffj/ecH4/q7d+P8/0fj8mKX8/hlV/P756fz+WmX8/zLJ/PxTHfz8c138/guN/P93sfz+2838/ivh/P8j7fz/W/X8/B/9/P6X/fz/o/38//f9/PwAAgD/gAQAAh4gIO/////8FAGAAAwAgAAQACAACAAQABAAB"), t(r, 19644, "EGwAANBv"), t(r, 19664, "//9/P47/fz9q/n8/k/x/Pwf6fz/I9n8/1vJ/PzDufz/W6H8/yOJ/Pwfcfz+T1H8/a8x/P4/Dfz8Aun8/va9/P8ekfz8dmX8/wIx/P7B/fz/scX8/dmN/P0tUfz9uRH8/3jN/P5oifz+jEH8/+v1+P53qfj+N1n4/y8F+P1asfj8uln4/U39+P8Znfj+GT34/lDZ+P+8cfj+YAn4/j+d9P9PLfT9mr30/RpJ9P3R0fT/xVX0/vDZ9P9UWfT889nw/8tR8P/ayfD9JkHw/62x8P9tIfD8bJHw/qf57P4fYez+0sXs/MIp7P/xhez8XOXs/gg97Pz3lej9Iuno/oo56P01iej9INXo/lAd6PzDZeT8dqnk/Wnp5P+lJeT/IGHk/+eZ4P3u0eD9OgXg/c014P+oYeD+y43c/za13Pzp3dz/5P3c/Cgh3P27Pdj8llnY/L1x2P4whdj885nU/QKp1P5dtdT9CMHU/QfJ0P5SzdD87dHQ/NzR0P4fzcz8ssnM/JnBzP3Ytcz8a6nI/FKZyP2Rhcj8KHHI/BdZxP1ePcT8ASHE///9wP1W3cD8CbnA/BiRwP2LZbz8Vjm8/IEJvP4T1bj8/qG4/U1puP8ALbj+GvG0/pWxtPx0cbT/vymw/G3lsP6EmbD+A02s/u39rP1Araz9A1mo/jIBqPzIqaj8102k/k3tpP00jaT9kymg/2HBoP6gWaD/Vu2c/YGBnP0gEZz+Pp2Y/M0pmPzbsZT+XjWU/Vy5lP3fOZD/1bWQ/1AxkPxKrYz+xSGM/sOViPxCCYj/RHWI/87hhP3dTYT9c7WA/pIZgP04fYD9bt18/y05fP57lXj/Ve14/cBFeP26mXT/SOl0/ms5cP8ZhXD9Z9Fs/UYZbP64XWz9yqFo/nThaPy7IWT8nV1k/h+VYP09zWD9/AFg/F41XPxgZVz+CpFY/Vi9WP5O5VT86Q1U/S8xUP8dUVD+u3FM/AWRTP7/qUj/pcFI/f/ZRP4J7UT/y/1A/z4NQPxoHUD/SiU8/+gtPP5CNTj+UDk4/CY9NP+0OTT9Bjkw/BQ1MPzuLSz/hCEs/+YVKP4MCSj9/fkk/7vlIP890SD8k70c/7WhHPyniRj/aWkY/ANNFP5tKRT+swUQ/MjhEPy+uQz+iI0M/jZhCP+8MQj/IgEE/GvRAP+VmQD8o2T8/5Uo/Pxu8Pj/MLD4/95w9P50MPT++ezw/XOo7P3VYOz8Kxjo/HTM6P62fOT+7Czk/R3c4P1HiNz/aTDc/47Y2P2sgNj90iTU//fE0PwdaND+TwTM/oCgzPzCPMj9C9TE/2FoxP/G/MD+OJDA/r4gvP1XsLj+BTy4/MrItP2kULT8ndiw/a9crPzc4Kz+LmCo/Z/gpP8xXKT+6tig/MhUoPzNzJz+/0CY/1i0mP3mKJT+n5iQ/YUIkP6mdIz99+CI/31IiP8+sIT9NBiE/W18gP/i3Hz8lEB8/4mcePzC/HT8QFh0/gWwcP4TCGz8aGBs/Q20aPwDCGT9RFhk/NmoYP7G9Fz/BEBc/Z2MWP6O1FT92BxU/4VgUP+SpEz9/+hI/s0oSP4CaET/n6RA/6DgQP4SHDz+71Q4/jiMOP/5wDT8Kvgw/swoMP/pWCz/fogo/Y+4JP4Y5CT9JhAg/rM4HP68YBz9UYgY/m6sFP4P0BD8PPQQ/PYUDPw/NAj+GFAI/oVsBP2GiAD+P0f8+p13+Pg7p/D7Cc/s+xv35PhuH+D7BD/c+upf1PgYf9D6opfI+nivxPuyw7z6RNe4+kLnsPug86z6av+k+qUHoPhXD5j7fQ+U+CMTjPpFD4j58wuA+yEDfPni+3T6MO9w+BrjaPuYz2T4ur9c+3ynWPvmj1D59HdM+bpbRPswO0D6Xhs4+0v3MPn10yz6Z6sk+J2DIPijVxj6fScU+ir3DPuwwwj7Go8A+GRa/PuaHvT4t+bs+8Wm6PjLauD7xSbc+L7m1Pu4ntD4vlrI+8gOxPjlxrz4E3q0+VkqsPi+2qj6QIak+eoynPu/2pT7vYKQ+fMqiPpczoT5AnJ8+egSePkRsnD6h05o+kTqZPhahlz4wB5Y+4WyUPinSkj4LN5E+h5uPPp7/jT5RY4w+osaKPpEpiT4gjIc+UO6FPiJQhD6XsYI+sBKBPt7mfj6pp3s+w2d4Pi8ndT7u5XE+BKRuPnNhaz48Hmg+YtpkPuiVYT7PUF4+GgtbPszEVz7mfVQ+azZRPl3uTT6/pUo+klxHPtoSRD6XyEA+zn09PoAyOj6u5jY+XZozPo1NMD5CAC0+fbIpPkJkJj6RFSM+bsYfPtt2HD7aJhk+bdYVPpiFEj5bNA8+uuILPreQCD5UPgU+lOsBPvAw/T0GivY9ceLvPTM66T1PkeI9z+fbPbU91T0Dk849wOfHPfI7wT2cj7o9w+KzPWw1rT2bh6Y9VdmfPZ8qmT1+e5I99suLPQschT2H13w9RnZvPV0UYj3WsVQ9uU5HPRDrOT3lhiw9QCIfPSy9ET2yVwQ9tePtPGAX0zx2Srg8C32dPDKvgjz6wU88/iQaPCoPyTuZpzs7Ln3WudJGcbur3uO7pownvIEpXbzhYom8oDCkvOz9vryzytm84Jb0vDGxB72TFhW9jHsivRPgL70eRD29padKvZ0KWL3+bGW9vs5yveoXgL0byIa97XeNvVwnlL1j1pq9/YShvSYzqL3Z4K69EY61vco6vL3+5sK9qpLJvcg90L1U6Na9SpLdvaQ75L1d5Oq9cozxvd0z+L2a2v69UsACvvwSBr5HZQm+MrcMvroIEL7dWRO+mKoWvur6Gb7QSh2+R5ogvk7pI77hNye+AIYqvqbTLb7TIDG+g200vrW5N75lBTu+k1A+vjqbQb5a5US+8C5Ivvl3S750wE6+XQhSvrNPVb5zlli+nNxbvioiX74bZ2K+batlvh/vaL4sMmy+lHRvvlS2cr5q93W+0zd5vo13fL6Wtn++dXqBvkUZg765t4S+0FWGvojzh77hkIm+2i2LvnDKjL6kZo6+dAKQvt+dkb7kOJO+gdOUvrZtlr6BB5i+4qCZvtc5m75f0py+eWqeviMCoL5emaG+JjCjvn3GpL5gXKa+zvGnvsaGqb5HG6u+UK+svuBCrr711a++j2ixvq36sr5NjLS+bh22vhCut74wPrm+z826vupcvL6C672+lHm/vh8Hwb4jlMK+nyDEvpGsxb74N8e+08LIviJNyr7i1su+E2DNvrXozr7FcNC+QvjRvi1/076DBdW+Q4vWvm0Q2L7/lNm++Rjbvlmc3L4dH96+RqHfvtMi4b7Bo+K+ECTkvr6j5b7MIue+OKHovgAf6r4knOu+ohjtvnqU7r6rD/C+M4rxvhIE875GffS+z/X1vqpt977Z5Pi+WFv6vijR+75HRv2+tbr+vjgXAL+70AC/5IkBv7JCAr8l+wK/O7MDv/ZqBL9TIgW/U9kFv/WPBr84Rge/HfwHv6KxCL/HZgm/jBsKv/DPCr/zgwu/kzcMv9HqDL+snQ2/JFAOvzgCD7/osw+/MmUQvxgWEb+XxhG/sHYSv2MmE7+u1RO/kYQUvw0zFb8f4RW/yI4Wvwg8F7/d6Be/SJUYv0hBGb/c7Bm/BJgav8BCG78P7Ru/8JYcv2NAHb9o6R2//pEevyU6H7/c4R+/I4kgv/ovIb9f1iG/Unwiv9QhI7/jxiO/f2skv6cPJb9csyW/nVYmv2j5Jr+/mye/oD0ovwvfKL//fym/fSAqv4PAKr8RYCu/J/8rv8SdLL/oOy2/ktktv8N2Lr95Ey+/tK8vv3NLML+35jC/f4Exv8sbMr+ZtTK/6k4zv73nM78SgDS/6Bc1vz+vNb8WRja/btw2v0VyN7+cBzi/cZw4v8UwOb+WxDm/5lc6v7LqOr/8fDu/wg48vwOgPL/BMD2/+sA9v61QPr/b3z6/g24/v6X8P79AikC/UxdBv+CjQb/kL0K/YLtCv1NGQ7++0EO/nlpEv/bjRL/CbEW/BfVFv7x8Rr/oA0e/iYpHv50QSL8llki/IBtJv46fSb9vI0q/waZKv4YpS7+8q0u/Yy1Mv3quTL8CL02/+q5Nv2IuTr85rU6/fitPvzOpT79VJlC/5qJQv+QeUb9QmlG/KBVSv22PUr8eCVO/O4JTv8P6U7+3clS/FupUv99gVb8S11W/sExWv7fBVr8nNle/AKpXv0IdWL/sj1i//gFZv3hzWb9Z5Fm/olRav1HEWr9mM1u/4qFbv8MPXL8KfVy/t+lcv8hVXb8+wV2/GCxev1eWXr/5/16//2hfv2jRX78zOWC/YqBgv/MGYb/lbGG/OtJhv/A2Yr8Im2K/gP5iv1lhY7+Sw2O/LCVkvyWGZL9+5mS/N0Zlv06lZb/FA2a/mmFmv82+Zr9eG2e/TXdnv5rSZ79ELWi/S4dov67gaL9vOWm/i5FpvwTpab/ZP2q/CZZqv5Trar97QGu/vJRrv1noa79PO2y/oI1sv0vfbL9PMG2/rYBtv2XQbb91H26/321uv6G7br+7CG+/LlVvv/igb78b7G+/lTZwv2eAcL+QyXC/DxJxv+ZZcb8ToXG/l+dxv3Etcr+gcnK/JrdyvwH7cr8yPnO/uIBzv5TCc7/EA3S/SUR0vyKEdL9Qw3S/0gF1v6g/db/SfHW/ULl1vyH1db9FMHa/vWp2v4ikdr+m3Xa/FhZ3v9lNd7/vhHe/V7t3vxHxd78dJni/elp4vyqOeL8rwXi/ffN4vyEleb8WVnm/XIZ5v/K1eb/a5Hm/EhN6v5pAer9zbXq/nZl6vxbFer/f73q/+Bl7v2FDe78abHu/IpR7v3q7e78g4nu/Fwh8v1wtfL/wUXy/03V8vwWZfL+Gu3y/Vd18v3P+fL/fHn2/mj59v6Ndfb/6e32/n5l9v5K2fb/T0n2/Yu59vz8Jfr9pI36/4Tx+v6dVfr+6bX6/G4V+v8mbfr/EsX6/Dcd+v6Lbfr+F736/tQJ/vzIVf7/8Jn+/Ezh/v3ZIf78nWH+/JGd/v251f78Fg3+/6I9/vxmcf7+Vp3+/X7J/v3S8f7/XxX+/hc5/v4HWf7/I3X+/XeR/vz3qf79q73+/4/N/v6n3f7+7+n+/Gf1/v8T+f7+7/3+/+v9/Pzn+fz+p+X8/S/J/Px7ofz8j238/Wct/P8G4fz9bo38/KIt/Pydwfz9aUn8/vzF/P1gOfz8l6H4/Jr9+P1yTfj/IZH4/aTN+P0H/fT9PyH0/lo59PxRSfT/LEn0/vNB8P+eLfD9NRHw/7/l7P82sez/pXHs/Qwp7P920ej+2XHo/0QF6Py6keT/OQ3k/suB4P9x6eD9MEng/BKd3PwQ5dz9PyHY/5FR2P8bedT/2ZXU/dep0P0RsdD9l63M/2mdzP6Phcj/CWHI/Oc1xPwk/cT80rnA/uxpwP6CEbz/k624/ilBuP5OybT8BEm0/1W5sPxHJaz+3IGs/yXVqP0nIaT85GGk/m2VoP2+wZz+6+GY/fD5mP7iBZT9vwmQ/pABkP1o8Yz+RdWI/TKxhP47gYD9ZEmA/rkFfP5FuXj8DmV0/CMFcP6DmWz/PCVs/mCpaP/tIWT/9ZFg/n35XP+WVVj/QqlU/Y71UP6HNUz+M21I/J+dRP3XwUD95908/NPxOP6v+TT/f/kw/1PxLP4z4Sj8K8kk/UulIP2XeRz9H0UY/+8FFP4SwRD/lnEM/IIdCPzpvQT80VUA/Ezk/P9gaPj+I+jw/Jtg7P7SzOj82jTk/r2Q4PyI6Nz+TDTY/Bd80P3yuMz/5ezI/gkcxPxkRMD/C2C4/f54tP1ZiLD9IJCs/WuQpP5CiKD/rXic/cRkmPyXSJD8JiSM/Iz4iP3XxID8Eox8/0lIeP+QAHT89rRs/4VcaP9MAGT8ZqBc/tE0WP6rxFD/9kxM/sjQSP8zTED9QcQ8/Qg0OP6SnDD98QAs/zdcJP5ptCD/pAQc/vZQFPxkmBD8DtgI/fkQBPxyj/z5uuvw++s75Psrg9j7k7/M+UfzwPhoG7j5HDes+4BHoPu0T5T53E+I+hxDfPiQL3D5YA9k+KvnVPqTs0j7N3c8+r8zMPlK5yT6/o8Y+/ovDPhhywD4WVr0+ADi6PuAXtz699bM+odGwPpWrrT6ig6o+z1mnPicupD6yAKE+edGdPoWgmj7fbZc+jzmUPqADkT4azI0+BZOKPmtYhz5WHIQ+zd6APrY/ez4Qv3Q+uztuPsm1Zz5NLWE+WaJaPv8UVD5RhU0+Y/NGPkZfQD4NyTk+yjAzPpCWLD5y+iU+glwfPtK8GD52GxI+f3gLPgHUBD4dXPw9cg3vPSm84T1maNQ9ThLHPQi6uT24X6w9hAOfPZKlkT0HRoQ9EsptPXoFUz2RPjg9pHUdPfyqAj3Kvc88ViOaPGEOSTzFp7s7PXpWuglG8bsS3WO8UIqnvEEk3bzjXQm9IygkvZbwPr3ytlm96np0vRqeh71C/ZS9yFqivYa2r71XEL29FmjKvZu9173DEOW9aWHyvWWv/71KfQa+aCENvvrDE77tZBq+LgQhvqyhJ75TPS6+ENc0vtJuO76GBEK+GZhIvnkpT76UuFW+VkVcvq7PYr6JV2m+1txvvoBfdr5433y+VK6BvoHrhL44J4i+cmGLviSajr5F0ZG+zQaVvrM6mL7ubJu+dJ2evj3Mob5A+aS+cySovs9Nq75Jda6+2pqxvni+tL4b4Le+uv+6vksdvr7HOMG+JVLEvltpx75hfsq+MJHNvryh0L4AsNO+8bvWvofF2b66zNy+gdHfvtPT4r6p0+W++tDovr3L677qw+6+eLnxvmCs9L6anPe+HIr6vt90/b5tLgC/A6EBvy0SA7/mgQS/LPAFv/pcB79MyAi/HjIKv2yaC78yAQ2/bGYOvxfKD78tLBG/rIwSv5DrE7/VSBW/dqQWv3H+F7/AVhm/Yq0av1ECHL+KVR2/Cacev8v2H7/MRCG/CZEiv3zbI78kJCW//WomvwKwJ78w8yi/hDQqv/pzK7+PsSy/P+0tvwcnL7/jXjC/0JQxv8rIMr/O+jO/2io1v+hYNr/3hDe/Aq84vwfXOb8D/Tq/8SA8v89CPb+aYj6/T4A/v+mbQL9otUG/xsxCvwHiQ78X9US/AwZGv8QUR79WIUi/titJv+EzSr/UOUu/jT1Mvwk/Tb9EPk6/PTtPv/A1UL9aLlG/eSRSv0oYU7/KCVS/9/hUv87lVb9N0Fa/cLhXvzeeWL+cgVm/oGJavz5BW791HVy/Qfdcv6LOXb+Uo16/FHZfvyJGYL+6E2G/2d5hv3+nYr+pbWO/VDFkv37yZL8msWW/SW1mv+UmZ7/43We/gJJov3tEab/o82m/w6BqvwxLa7/A8mu/3pdsv2Q6bb9Q2m2/oHduv1MSb79mqm+/2T9wv6nScL/VYnG/W/Bxvzp7cr9xA3O//Yhzv94LdL8RjHS/lgl1v2uEdb+P/HW/AHJ2v73kdr/GVHe/GMJ3v7IseL+TlHi/u/l4vyhceb/Zu3m/zRh6vwJzer95ynq/Lx97vyRxe79YwHu/yQx8v3ZWfL9fnXy/guF8v+Aifb93YX2/R519v0/Wfb+ODH6/BEB+v7Bwfr+Snn6/qcl+v/Xxfr91F3+/KTp/vxBaf78rd3+/eJF/v/iof7+qvX+/j89/v6Xef7/t6n+/ZvR/vxH7f7/t/n+/6v9/P+X4fz+m5n8/Lcl/P3ygfz+VbH8/eS1/Pyzjfj+xjX4/Cy1+Pz/BfT9SSn0/SMh8Pyg7fD/3ons/vf96P4BRej9ImHk/HtR4PwkFeD8TK3c/RkZ2P6xWdT9OXHQ/OFdzP3ZHcj8TLXE/HAhwP57Ybj+lnm0/QFpsP34Laz9rsmk/GU9oP5bhZj/yaWU/PuhjP4tcYj/qxmA/bSdfPyZ+XT8oy1s/hQ5aP1NIWD+jeFY/i59UPyC9Uj920VA/o9xOP73eTD/b10o/E8hIP3yvRj8ujkQ/QWRCP84xQD/s9j0/tLM7P0JoOT+tFDc/ELk0P4ZVMj8p6i8/FXctP2X8Kj81eig/ofAlP8ZfIz/AxyA/rCgeP6mCGz/U1Rg/SiIWPypoEz+TpxA/pOANP3sTCz85QAg//WYFP+eHAj8tRv8+W3H5PpeR8z4kp+0+RbLnPjyz4T5Mqts+upfVPsl7zz6+Vsk+3yjDPnDyvD63s7Y++2ywPoEeqj6SyKM+c2udPmwHlz7FnJA+xyuKPrm0gz7Hb3o+IWttPhFcYD4pQ1M+/SBGPiD2OD4mwys+pIgePi1HET5X/wM+bmPtPcK90j3aDrg93ledPfuZgj28rE89ZRwaPZkKyTwqpzs8wXjWui1EcbxX1+O8TIEnvZQPXb0VSom9WgakvW27vr0iaNm9Tgv0veNRB74vmBS+99chvqUQL76mQTy+ZGpJvk2KVr7NoGO+UK1wvkWvfb4NU4W+nsiLvg04kr4SoZi+ZgOfvr9epb7Ysqu+af+xvitEuL7YgL6+KrXEvtvgyr6lA9G+RR3XvnUt3b7xM+O+djDpvsAi776NCvW+m+f6vtNcAL84QAO/2x0Gv5v1CL9axwu/95IOv1RYEb9QFxS/zc8Wv6yBGb/QLBy/GtEev21uIb+rBCS/t5Mmv3QbKb/Hmyu/kxQuv7uFML8m7zK/t1A1v1WqN7/j+zm/SkU8v26GPr83v0C/i+9Cv1MXRb91Nke/2kxJv2taS78QX02/s1pPvz5NUb+aNlO/sxZVv3LtVr/Fuli/lX5av9A4XL9i6V2/OJBfv0AtYb9nwGK/nElkv87IZb/rPWe/46hov6cJar8nYGu/VKxsvx/ubb96JW+/WFJwv6t0cb9njHK/f5lzv+ebdL+Vk3W/foB2v5Zid7/UOXi/LwZ5v57Heb8Xfnq/lCl7vw3Ke796X3y/1el8vxhpfb8+3X2/QEZ+vxykfr/M9n6/TT5/v5x6f7+2q3+/mdF/v0Psf7+0+3+/pv9/P5Tjfz+cmn8/zCR/PziCfj/9sn0/P7d8PyqPez/zOno/1Lp4PxEPdz/2N3U/1TVzPwgJcT/xsW4/+TBsP5CGaT8vs2Y/U7djP4STYD9OSF0/RdZZPwM+Vj8rgFI/ZZ1OP16WSj/Ma0Y/ah5CP/muPT9AHjk/DW00PzKcLz+HrCo/654lPz90ID9tLRs/YcsVPw1PED9ouQo/awsFPy6M/j7d1PI+8fLmPn/o2j6mt84+iGLCPk7rtT4qVKk+UZ+cPv3Ojz5t5YI+zslrPmKfUT4wUDc+0+AcPvFVAj5iaM89fACaPST7SD0bpLs883dWu2Q98by7wGO9Z12nvRS93L0D+wi+c38jvjTnPb6kLVi+Jk5yvhIihr6JBZO+NM+fvtV8rL4zDLm+GnvFvlvH0b7N7t2+UO/pvsfG9b6QuQC/JnkGvyQhDL+NsBG/ZiYXv7qBHL+YwSG/FeUmv0rrK79W0zC/W5w1v4NFOr/9zT6//DRDv7x5R799m0u/hJlPvx9zU7+hJ1e/Y7Zav8YeXr8wYGG/D3pkv9hrZ78HNWq/H9Vsv6lLb783mHG/Yrpzv8mxdb8Wfne/9h55vyGUer9V3Xu/Wfp8v/rqfb8Or36/dEZ/vw+xf7/O7n+//////////////////////wAAAAAAAAAAKQApACkAUgBSAHsApADIAN4="), t(r, 26922, "KQApACkAKQB7AHsAewCkAKQA8AAKARsBJwEpACkAKQApACkAKQApACkAewB7AHsAewDwAPAA8AAKAQoBMQE+AUgBUAF7AHsAewB7AHsAewB7AHsA8ADwAPAA8AAxATEBMQE+AT4BVwFfAWYBbAHwAPAA8ADwAPAA8ADwAPAAMQExATEBMQFXAVcBVwFfAV8BcgF4AX4BgwE="), t(r, 27088, "KAcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcoDxccHyIkJicpKissLS4vLzEyMzQ1Njc3OTo7PD0+Pz9BQkNERUZHRygUISkwNTk9QEJFR0lLTE5QUlVXWVtcXmBiZWdpa2xucHJ1d3l7fH6AKBcnMzxDSU9TV1teYWRmaWtvc3Z5fH6Bg4eLjpGUlpmbn6OmqayusbMjHDFBTllja3J4foSIjZGVmZ+lq7C0ub3Ax83T2Nzh5ejv9fsVITpPYXB9iZSdpq62vcPJz9nj6/P7ESM/Vmp7i5ilsbvFztbe5u36GR83S1tpdYCKkpqhqK60ub7I0Nfe5evw9f8QJEFZboCQn625xM/Z4ury+gspSmeAl6y/0eHx/wkrT26Ko7rP4/YMJ0dje5CktsbW5PH9CSxRcY6owNbr/wcxWn+gv9z3BjNfhqrL6gcvV3ubuNTtBjRhia7Q8AU5apfA5wU7b57K8wU3Z5O74AU8caHO+ARBeq/gBEN/tuoAAAAAAAAAAODg4ODg4ODgoKCgoLm5ubKyqIY9JeDg4ODg4ODg8PDw8M/Pz8bGt5BCKKCgoKCgoKCgubm5ucHBwbe3rIpAJvDw8PDw8PDwz8/Pz8zMzMHBtI9CKLm5ubm5ubm5wcHBwcHBwbe3rIpBJ8/Pz8/Pz8/PzMzMzMnJyby8sI1CKMHBwcHBwcHBwcHBwcLCwri4rYtBJ8zMzMzMzMzMycnJycbGxru7r4xCKA=="), t(r, 27666, "YADAACABgAEgAIAA4ABAAaABQACgAAABYAHAAQgAaADIACgBiAEoAIgA6ABIAagBSACoAAgBaAHIARAAcADQADABkAEwAJAA8ABQAbABUACwABABcAHQARgAeADYADgBmAE4AJgA+ABYAbgBWAC4ABgBeAHYAQQAZADEACQBhAEkAIQA5ABEAaQBRACkAAQBZAHEAQwAbADMACwBjAEsAIwA7ABMAawBTACsAAwBbAHMARQAdADUADQBlAE0AJQA9ABUAbQBVAC0ABQBdAHUARwAfADcADwBnAE8AJwA/ABcAbwBXAC8ABwBfAHcAQEAYQDBACEBgQEhAIEA4QBBAaEBQQChAAEBYQHBAQkAaQDJACkBiQEpAIkA6QBJAakBSQCpAAkBaQHJAREAcQDRADEBkQExAJEA8QBRAbEBUQCxABEBcQHRARkAeQDZADkBmQE5AJkA+QBZAbkBWQC5ABkBeQHZAQUAZQDFACUBhQElAIUA5QBFAaUBRQClAAUBZQHFAQ0AbQDNAC0BjQEtAI0A7QBNAa0BTQCtAA0BbQHNARUAdQDVADUBlQE1AJUA9QBVAbUBVQC1ABUBdQHVAR0AfQDdAD0BnQE9AJ0A/QBdAb0BXQC9AB0BfQHdAQIAYgDCACIBggEiAIIA4gBCAaIBQgCiAAIBYgHCAQoAagDKACoBigEqAIoA6gBKAaoBSgCqAAoBagHKARIAcgDSADIBkgEyAJIA8gBSAbIBUgCyABIBcgHSARoAegDaADoBmgE6AJoA+gBaAboBWgC6ABoBegHaAQYAZgDGACYBhgEmAIYA5gBGAaYBRgCmAAYBZgHGAQ4AbgDOAC4BjgEuAI4A7gBOAa4BTgCuAA4BbgHOARYAdgDWADYBlgE2AJYA9gBWAbYBVgC2ABYBdgHWAR4AfgDeAD4BngE+AJ4A/gBeAb4BXgC+AB4BfgHeAQMAYwDDACMBgwEjAIMA4wBDAaMBQwCjAAMBYwHDAQsAawDLACsBiwErAIsA6wBLAasBSwCrAAsBawHLARMAcwDTADMBkwEzAJMA8wBTAbMBUwCzABMBcwHTARsAewDbADsBmwE7AJsA+wBbAbsBWwC7ABsBewHbAQcAZwDHACcBhwEnAIcA5wBHAacBRwCnAAcBZwHHAQ8AbwDPAC8BjwEvAI8A7wBPAa8BTwCvAA8BbwHPARcAdwDXADcBlwE3AJcA9wBXAbcBVwC3ABcBdwHXAR8AfwDfAD8BnwE/AJ8A/wBfAb8BXwC/AB8BfwHfAQAAgD8AAACAY/p/P791VryL6X8/CnHWvHnNfz/nziC9L6Z/PzpeVr2vc38/E/KFvfk1fz8qr6C9Eu1+PzNlu739mH4/BBPWvbw5fj9zt/C9Vc99P6ioBb7LWX0/u+8SviXZfD9cMCC+Z018P/VpLb6Ytns/85s6vr4Uez/CxUe+4md6P83mVL4JsHk/gv5hvjzteD9NDG++hB94P5wPfL7qRnc/7oOEvndjdj8++oq+NnV1P3Vqkb4wfHQ/TNSXvnF4cz96N56+A2pyP7eTpL70UHE/vOiqvk8tcD9BNrG+If9uPwF8t752xm0/tLm9vl6DbD8V78O+5zVrP94byr4e3mk/yT/QvhJ8aD+SWta+1A9nP/Nr3L50mWU/qnPivgEZZD9xcei+jY5iPwdl7r4o+mA/J070vuZbXz+QLPq+17NdPwAAAL8PAlw/G+QCv6BGWj93wgW/noFYP/aaCL8ds1Y/d20LvzHbVD/aOQ6/7/lSPwAAEb9sD1E/yr8Tv70bTz8YeRa/+B5NP80rGb80GUs/ytcbv4gKST/xfB6/CvNGPyQbIb/R0kQ/RrIjv/epQj86Qia/k3hAP+PKKL+9Pj4/JUwrv4/8Oz/jxS2/IrI5PwE4ML+QXzc/ZaIyv/MENT/zBDW/ZaIyP5BfN78BODA/IrI5v+PFLT+P/Du/JUwrP70+Pr/jyig/k3hAvzpCJj/3qUK/RrIjP9HSRL8kGyE/CvNGv/F8Hj+ICkm/ytcbPzQZS7/NKxk/+B5Nvxh5Fj+9G0+/yr8TP2wPUb8AABE/7/lSv9o5Dj8x21S/d20LPx2zVr/2mgg/noFYv3fCBT+gRlq/G+QCPw8CXL8AAAA/17Ndv5As+j7mW1+/J070Pij6YL8HZe4+jY5iv3Fx6D4BGWS/qnPiPnSZZb/za9w+1A9nv5Ja1j4SfGi/yT/QPh7eab/eG8o+5zVrvxXvwz5eg2y/tLm9PnbGbb8BfLc+If9uv0E2sT5PLXC/vOiqPvRQcb+3k6Q+A2pyv3o3nj5xeHO/TNSXPjB8dL91apE+NnV1vz76ij53Y3a/7oOEPupGd7+cD3w+hB94v00Mbz487Xi/gv5hPgmweb/N5lQ+4md6v8LFRz6+FHu/85s6Ppi2e7/1aS0+Z018v1wwID4l2Xy/u+8SPstZfb+oqAU+Vc99v3O38D28OX6/BBPWPf2Yfr8zZbs9Eu1+vyqvoD35NX+/E/KFPa9zf786XlY9L6Z/v+fOID15zX+/CnHWPIvpf7+/dVY8Y/p/vwAwjSQAAIC/v3VWvGP6f78Kcda8i+l/v+fOIL15zX+/Ol5WvS+mf78T8oW9r3N/vyqvoL35NX+/M2W7vRLtfr8EE9a9/Zh+v3O38L28OX6/qKgFvlXPfb+77xK+y1l9v1wwIL4l2Xy/9WktvmdNfL/zmzq+mLZ7v8LFR76+FHu/zeZUvuJner+C/mG+CbB5v00Mb7487Xi/nA98voQfeL/ug4S+6kZ3vz76ir53Y3a/dWqRvjZ1db9M1Je+MHx0v3o3nr5xeHO/t5OkvgNqcr+86Kq+9FBxv0E2sb5PLXC/AXy3viH/br+0ub2+dsZtvxXvw75eg2y/3hvKvuc1a7/JP9C+Ht5pv5Ja1r4SfGi/82vcvtQPZ7+qc+K+dJllv3Fx6L4BGWS/B2Xuvo2OYr8nTvS+KPpgv5As+r7mW1+/AAAAv9ezXb8b5AK/DwJcv3fCBb+gRlq/9poIv56BWL93bQu/HbNWv9o5Dr8x21S/AAARv+/5Ur/KvxO/bA9Rvxh5Fr+9G0+/zSsZv/geTb/K1xu/NBlLv/F8Hr+ICkm/JBshvwrzRr9GsiO/0dJEvzpCJr/3qUK/48oov5N4QL8lTCu/vT4+v+PFLb+P/Du/ATgwvyKyOb9lojK/kF83v/MENb/zBDW/kF83v2WiMr8isjm/ATgwv4/8O7/jxS2/vT4+vyVMK7+TeEC/48oov/epQr86Qia/0dJEv0ayI78K80a/JBshv4gKSb/xfB6/NBlLv8rXG7/4Hk2/zSsZv70bT78YeRa/bA9Rv8q/E7/v+VK/AAARvzHbVL/aOQ6/HbNWv3dtC7+egVi/9poIv6BGWr93wgW/DwJcvxvkAr/Xs12/AAAAv+ZbX7+QLPq+KPpgvydO9L6NjmK/B2XuvgEZZL9xcei+dJllv6pz4r7UD2e/82vcvhJ8aL+SWta+Ht5pv8k/0L7nNWu/3hvKvl6DbL8V78O+dsZtv7S5vb4h/26/AXy3vk8tcL9BNrG+9FBxv7zoqr4DanK/t5OkvnF4c796N56+MHx0v0zUl742dXW/dWqRvndjdr8++oq+6kZ3v+6DhL6EH3i/nA98vjzteL9NDG++CbB5v4L+Yb7iZ3q/zeZUvr4Ue7/CxUe+mLZ7v/ObOr5nTXy/9WktviXZfL9cMCC+y1l9v7vvEr5Vz32/qKgFvrw5fr9zt/C9/Zh+vwQT1r0S7X6/M2W7vfk1f78qr6C9r3N/vxPyhb0vpn+/Ol5WvXnNf7/nziC9i+l/vwpx1rxj+n+/v3VWvAAAgL8AMA2lY/p/v791VjyL6X+/CnHWPHnNf7/nziA9L6Z/vzpeVj2vc3+/E/KFPfk1f78qr6A9Eu1+vzNluz39mH6/BBPWPbw5fr9zt/A9Vc99v6ioBT7LWX2/u+8SPiXZfL9cMCA+Z018v/VpLT6Ytnu/85s6Pr4Ue7/CxUc+4md6v83mVD4JsHm/gv5hPjzteL9NDG8+hB94v5wPfD7qRne/7oOEPndjdr8++oo+NnV1v3VqkT4wfHS/TNSXPnF4c796N54+A2pyv7eTpD70UHG/vOiqPk8tcL9BNrE+If9uvwF8tz52xm2/tLm9Pl6DbL8V78M+5zVrv94byj4e3mm/yT/QPhJ8aL+SWtY+1A9nv/Nr3D50mWW/qnPiPgEZZL9xceg+jY5ivwdl7j4o+mC/J070PuZbX7+QLPo+17NdvwAAAD8PAly/G+QCP6BGWr93wgU/noFYv/aaCD8ds1a/d20LPzHbVL/aOQ4/7/lSvwAAET9sD1G/yr8TP70bT78YeRY/+B5Nv80rGT80GUu/ytcbP4gKSb/xfB4/CvNGvyQbIT/R0kS/RrIjP/epQr86QiY/k3hAv+PKKD+9Pj6/JUwrP4/8O7/jxS0/IrI5vwE4MD+QXze/ZaIyP/MENb/zBDU/ZaIyv5BfNz8BODC/IrI5P+PFLb+P/Ds/JUwrv70+Pj/jyii/k3hAPzpCJr/3qUI/RrIjv9HSRD8kGyG/CvNGP/F8Hr+ICkk/ytcbvzQZSz/NKxm/+B5NPxh5Fr+9G08/yr8Tv2wPUT8AABG/7/lSP9o5Dr8x21Q/d20Lvx2zVj/2mgi/noFYP3fCBb+gRlo/G+QCvw8CXD8AAAC/17NdP5As+r7mW18/J070vij6YD8HZe6+jY5iP3Fx6L4BGWQ/qnPivnSZZT/za9y+1A9nP5Ja1r4SfGg/yT/Qvh7eaT/eG8q+5zVrPxXvw75eg2w/tLm9vnbGbT8BfLe+If9uP0E2sb5PLXA/vOiqvvRQcT+3k6S+A2pyP3o3nr5xeHM/TNSXvjB8dD91apG+NnV1Pz76ir53Y3Y/7oOEvupGdz+cD3y+hB94P00Mb7487Xg/gv5hvgmweT/N5lS+4md6P8LFR76+FHs/85s6vpi2ez/1aS2+Z018P1wwIL4l2Xw/u+8SvstZfT+oqAW+Vc99P3O38L28OX4/BBPWvf2Yfj8zZbu9Eu1+PyqvoL35NX8/E/KFva9zfz86Xla9L6Z/P+fOIL15zX8/CnHWvIvpfz+/dVa8Y/p/PwDIU6UAAIA/v3VWPGP6fz8KcdY8i+l/P+fOID15zX8/Ol5WPS+mfz8T8oU9r3N/PyqvoD35NX8/M2W7PRLtfj8EE9Y9/Zh+P3O38D28OX4/qKgFPlXPfT+77xI+y1l9P1wwID4l2Xw/9WktPmdNfD/zmzo+mLZ7P8LFRz6+FHs/zeZUPuJnej+C/mE+CbB5P00Mbz487Xg/nA98PoQfeD/ug4Q+6kZ3Pz76ij53Y3Y/dWqRPjZ1dT9M1Jc+MHx0P3o3nj5xeHM/t5OkPgNqcj+86Ko+9FBxP0E2sT5PLXA/AXy3PiH/bj+0ub0+dsZtPxXvwz5eg2w/3hvKPuc1az/JP9A+Ht5pP5Ja1j4SfGg/82vcPtQPZz+qc+I+dJllP3Fx6D4BGWQ/B2XuPo2OYj8nTvQ+KPpgP5As+j7mW18/AAAAP9ezXT8b5AI/DwJcP3fCBT+gRlo/9poIP56BWD93bQs/HbNWP9o5Dj8x21Q/AAARP+/5Uj/KvxM/bA9RPxh5Fj+9G08/zSsZP/geTT/K1xs/NBlLP/F8Hj+ICkk/JBshPwrzRj9GsiM/0dJEPzpCJj/3qUI/48ooP5N4QD8lTCs/vT4+P+PFLT+P/Ds/ATgwPyKyOT9lojI/kF83P/MENT/zBDU/kF83P2WiMj8isjk/ATgwP4/8Oz/jxS0/vT4+PyVMKz+TeEA/48ooP/epQj86QiY/0dJEP0ayIz8K80Y/JBshP4gKST/xfB4/NBlLP8rXGz/4Hk0/zSsZP70bTz8YeRY/bA9RP8q/Ez/v+VI/AAARPzHbVD/aOQ4/HbNWP3dtCz+egVg/9poIP6BGWj93wgU/DwJcPxvkAj/Xs10/AAAAP+ZbXz+QLPo+KPpgPydO9D6NjmI/B2XuPgEZZD9xceg+dJllP6pz4j7UD2c/82vcPhJ8aD+SWtY+Ht5pP8k/0D7nNWs/3hvKPl6DbD8V78M+dsZtP7S5vT4h/24/AXy3Pk8tcD9BNrE+9FBxP7zoqj4DanI/t5OkPnF4cz96N54+MHx0P0zUlz42dXU/dWqRPndjdj8++oo+6kZ3P+6DhD6EH3g/nA98PjzteD9NDG8+CbB5P4L+YT7iZ3o/zeZUPr4Uez/CxUc+mLZ7P/ObOj5nTXw/9WktPiXZfD9cMCA+y1l9P7vvEj5Vz30/qKgFPrw5fj9zt/A9/Zh+PwQT1j0S7X4/M2W7Pfk1fz8qr6A9r3N/PxPyhT0vpn8/Ol5WPXnNfz/nziA9i+l/Pwpx1jxj+n8/v3VWPAAAMABgAJAAwAAQAEAAcACgANAAIABQAIAAsADgAAQANABkAJQAxAAUAEQAdACkANQAJABUAIQAtADkAAgAOABoAJgAyAAYAEgAeACoANgAKABYAIgAuADoAAwAPABsAJwAzAAcAEwAfACsANwALABcAIwAvADsAAEAMQBhAJEAwQARAEEAcQChANEAIQBRAIEAsQDhAAUANQBlAJUAxQAVAEUAdQClANUAJQBVAIUAtQDlAAkAOQBpAJkAyQAZAEkAeQCpANkAKQBZAIkAuQDpAA0APQBtAJ0AzQAdAE0AfQCtAN0ALQBdAI0AvQDtAAIAMgBiAJIAwgASAEIAcgCiANIAIgBSAIIAsgDiAAYANgBmAJYAxgAWAEYAdgCmANYAJgBWAIYAtgDmAAoAOgBqAJoAygAaAEoAegCqANoAKgBaAIoAugDqAA4APgBuAJ4AzgAeAE4AfgCuAN4ALgBeAI4AvgDuAAMAMwBjAJMAwwATAEMAcwCjANMAIwBTAIMAswDjAAcANwBnAJcAxwAXAEcAdwCnANcAJwBXAIcAtwDnAAsAOwBrAJsAywAbAEsAewCrANsAKwBbAIsAuwDrAA8APwBvAJ8AzwAfAE8AfwCvAN8ALwBfAI8AvwDvAPAAAACJiIg7AQAAAAUAMAADABAABAAEAAQAAQ=="), t(r, 32988, "0H4AANBv"), t(r, 33010, "GAAwAEgAYAAIACAAOABQAGgAEAAoAEAAWABwAAQAHAA0AEwAZAAMACQAPABUAGwAFAAsAEQAXAB0AAEAGQAxAEkAYQAJACEAOQBRAGkAEQApAEEAWQBxAAUAHQA1AE0AZQANACUAPQBVAG0AFQAtAEUAXQB1AAIAGgAyAEoAYgAKACIAOgBSAGoAEgAqAEIAWgByAAYAHgA2AE4AZgAOACYAPgBWAG4AFgAuAEYAXgB2AAMAGwAzAEsAYwALACMAOwBTAGsAEwArAEMAWwBzAAcAHwA3AE8AZwAPACcAPwBXAG8AFwAvAEcAXwB3AHgAAACIiAg8AgAAAAUAGAADAAgAAgAEAAQAAQ=="), t(r, 33292, "8IAAANBv"), t(r, 33314, "DAAYACQAMAAEABAAHAAoADQACAAUACAALAA4AAEADQAZACUAMQAFABEAHQApADUACQAVACEALQA5AAIADgAaACYAMgAGABIAHgAqADYACgAWACIALgA6AAMADwAbACcAMwAHABMAHwArADcACwAXACMALwA7ADwAAACJiIg8AwAAAAUADAADAAQABAAB"), t(r, 33476, "IIIAANBvAAAAAAAAlYsAADeYAAD/pQAABLUAAGfFAABF1wAAweoAAP//AAAAAM5AAADIQAAAuEAAAKpAAACiQAAAmkAAAJBAAACMQAAAnEAAAJZAAACSQAAAjkAAAJxAAACUQAAAikAAAJBAAACMQAAAlEAAAJhAAACOQAAAcEAAAHBAAABwQAAAcEAAAHBA"), t(r, 33632, "SH9BgUKAQYBAgD6AQIBAgFxOXE9cTlpPdClzKHIohBqEGpERoQywCrELGLMwijaHNoQ1hjiFN4Q3hD1yRmBKWEtYV0pZQltDZDtsMngoeiVhK04yU05UUVhLVkpXR1pJXUpdSm0ociR1InUijxGREpITogylCrIHvQa+CLEJF7I2cz9mQmJFY0pZR1tJW05ZVlBcQl1AZjtnPGg8dTR7LIojhR9hJk0tPVpdPGkqayluLXQmcSZwJnwahBuIE4wUmw6fEJ4Sqg2xCrsIwAavCZ8KFbI7bkdWS1VUU1tCWElXSFxLYkhpOms2czRyN3A4gTOEKJYhjB1iI00qKnlgQmwrbyh1LHsgeCR3IX8hhiKLFZMXmBSeGZoaphWtELgNuAqWDYsPFrI/ckpSVFNcUmc+YEhgQ2VJa0hxN3Y0fTR2NHU3hzGJJ50gkR1hIU0oAABmPwAATD8AACY/AAAAPwCGaz8AFC4/AHC9PgDQTD4CAQ=="), t(r, 34017, "CA0QExUXGBobHB0eHyAgISIiIyQkJSUAAAAAAAAAAECFAAAAiAAAvIoAAHSNAAAokAAA2JIAAISVAADslgAAqJcAAByYAABomAAAoJgAAMCYAADYmAAA5JgAAAAAAAAB"), t(r, 34820, "AQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAADAAAABQAAAAcAAAAJAAAACwAAAA0AAAAPAAAAEQAAABMAAAAVAAAAFwAAABkAAAAbAAAAHQAAAB8AAAAhAAAAIwAAACUAAAAnAAAAKQAAACsAAAAtAAAALwAAADEAAAAzAAAANQAAADcAAAA5AAAAOwAAAD0AAAA/AAAAQQAAAEMAAABFAAAARwAAAEkAAABLAAAATQAAAE8AAABRAAAAUwAAAFUAAABXAAAAWQAAAFsAAABdAAAAXwAAAGEAAABjAAAAZQAAAGcAAABpAAAAawAAAG0AAABvAAAAcQAAAHMAAAB1AAAAdwAAAHkAAAB7AAAAfQAAAH8AAACBAAAAgwAAAIUAAACHAAAAiQAAAIsAAACNAAAAjwAAAJEAAACTAAAAlQAAAJcAAACZAAAAmwAAAJ0AAACfAAAAoQAAAKMAAAClAAAApwAAAKkAAACrAAAArQAAAK8AAACxAAAAswAAALUAAAC3AAAAuQAAALsAAAC9AAAAvwAAAMEAAADDAAAAxQAAAMcAAADJAAAAywAAAM0AAADPAAAA0QAAANMAAADVAAAA1wAAANkAAADbAAAA3QAAAN8AAADhAAAA4wAAAOUAAADnAAAA6QAAAOsAAADtAAAA7wAAAPEAAADzAAAA9QAAAPcAAAD5AAAA+wAAAP0AAAD/AAAAAQEAAAMBAAAFAQAABwEAAAkBAAALAQAADQEAAA8BAAARAQAAEwEAABUBAAAXAQAAGQEAABsBAAAdAQAAHwEAACEBAAAjAQAAJQEAACcBAAApAQAAKwEAAC0BAAAvAQAAMQEAADMBAAA1AQAANwEAADkBAAA7AQAAPQEAAD8BAABBAQAAQwEAAEUBAABHAQAASQEAAEsBAABNAQAATwEAAFEBAABTAQAAVQEAAFcBAABZAQAAWwEAAF0BAABfAQAADQAAABkAAAApAAAAPQAAAFUAAABxAAAAkQAAALUAAADdAAAACQEAADkBAABtAQAApQEAAOEBAAAhAgAAZQIAAK0CAAD5AgAASQMAAJ0DAAD1AwAAUQQAALEEAAAVBQAAfQUAAOkFAABZBgAAzQYAAEUHAADBBwAAQQgAAMUIAABNCQAA2QkAAGkKAAD9CgAAlQsAADEMAADRDAAAdQ0AAB0OAADJDgAAeQ8AAC0QAADlEAAAoREAAGESAAAlEwAA7RMAALkUAACJFQAAXRYAADUXAAARGAAA8RgAANUZAAC9GgAAqRsAAJkcAACNHQAAhR4AAIEfAACBIAAAhSEAAI0iAACZIwAAqSQAAL0lAADVJgAA8ScAABEpAAA1KgAAXSsAAIksAAC5LQAA7S4AACUwAABhMQAAoTIAAOUzAAAtNQAAeTYAAMk3AAAdOQAAdToAANE7AAAxPQAAlT4AAP0/AABpQQAA2UIAAE1EAADFRQAAQUcAAMFIAABFSgAAzUsAAFlNAADpTgAAfVAAABVSAACxUwAAUVUAAPVWAACdWAAASVoAAPlbAACtXQAAZV8AACFhAADhYgAApWQAAG1mAAA5aAAACWoAAN1rAAC1bQAAkW8AAHFxAABVcwAAPXUAACl3AAAZeQAADXsAAAV9AAABfwAAAYEAAAWDAAANhQAAGYcAACmJAAA9iwAAVY0AAHGPAACRkQAAtZMAAN2VAAAJmAAAOZoAAG2cAAClngAA4aAAACGjAABlpQAAracAAPmpAABJrAAAna4AAPWwAABRswAAsbUAABW4AAB9ugAA6bwAAFm/AADNwQAARcQAAMHGAABByQAAxcsAAE3OAADZ0AAAadMAAP3VAACV2AAAMdsAANHdAAB14AAAHeMAAMnlAAB56AAALesAAOXtAACh8AAAPwAAAIEAAADnAAAAeQEAAD8CAABBAwAAhwQAABkGAAD/BwAAQQoAAOcMAAD5DwAAfxMAAIEXAAAHHAAAGSEAAL8mAAABLQAA5zMAAHk7AAC/QwAAwUwAAIdWAAAZYQAAf2wAAMF4AADnhQAA+ZMAAP+iAAABswAAB8QAABnWAAA/6QAAgf0AAOcSAQB5KQEAP0EBAEFaAQCHdAEAGZABAP+sAQBBywEA5+oBAPkLAgB/LgIAgVICAAd4AgAZnwIAv8cCAAHyAgDnHQMAeUsDAL96AwDBqwMAh94DABkTBAB/SQQAwYEEAOe7BAD59wQA/zUFAAF2BQAHuAUAGfwFAD9CBgCBigYA59QGAHkhBwA/cAcAQcEHAIcUCAAZaggA/8EIAEEcCQDneAkA+dcJAH85CgCBnQoABwQLABltCwC/2AsAAUcMAOe3DAB5Kw0Av6ENAMEaDgCHlg4AGRUPAH+WDwDBGhAA56EQAPkrEQD/uBEAAUkSAAfcEgAZchMAPwsUAIGnFADnRhUAeekVAD+PFgBBOBcAh+QXABmUGAD/RhkAQf0ZAOe2GgD5cxsAfzQcAIH4HAAHwB0AGYseAL9ZHwABLCAA5wEhAHnbIQC/uCIAwZkjAId+JAAZZyUAf1MmAMFDJwDnNygA+S8pAP8rKgABLCsABzAsABk4LQA/RC4AgVQvAOdoMAB5gTEAP54yAEG/MwCH5DQAGQ42AP87NwBBbjgA56Q5APnfOgB/HzwAgWM9AAesPgAZ+T8Av0pBAAGhQgDn+0MAeVtFAL+/RgDBKEgAh5ZJABkJSwB/gEwAwfxNAOd9TwD5A1EA/45SAAEfVAAHtFUAGU5XAD/tWACBkVoA5zpcAHnpXQA/nV8AQVZhAIcUYwAZ2GQA/6BmAEFvaADnQmoA+RtsAH/6bQBBAQAAqQIAAAkFAADBCAAAQQ4AAAkWAACpIAAAwS4AAAFBAAApWAAACXUAAIGYAACBwwAACfcAACk0AQABfAEAwc8BAKkwAgAJoAIAQR8DAMGvAwAJUwQAqQoFAEHYBQCBvQYAKbwHAAnWCAABDQoAAWMLAAnaDAApdA4AgTMQAEEaEgCpKhQACWcWAMHRGABBbRsACTweAKlAIQDBfSQAAfYnACmsKwAJoy8Agd0zAIFeOAAJKT0AKUBCAAGnRwDBYE0AqXBTAAnaWQBBoGAAwcZnAAlRbwCpQncAQZ9/AIFqiAApqJEACVybAAGKpQABNrAACWS7ACkYxwCBVtMAQSPgAKmC7QAJefsAwQoKAUE8GQEJEikBqZA5AcG8SgEBm1wBKTBvAQmBggGBkpYBgWmrAQkLwQEpfNcBAcLuAcHhBgKp4B8CCcQ5AkGRVALBTXACCf+MAqmqqgJBVskCgQfpAinECQMJkisDAXdOAwF5cgMJnpcDKey9A4Fp5QNBHA4EqQo4BAk7YwTBs48EQXu9BAmY7ASpEB0FwetOBQEwggUp5LYFCQ/tBYG3JAaB5F0GCZ2YBino1AYBzRIHwVJSB6mAkwcJXtYHQfIaCMFEYQgJXakIqULzCEH9PgmBlIwJKRDcCQl4LQoB1IAKASzWCgmILQsp8IYLgWziC0EFQAypwp8MCa0BDcHMZQ1BKswNCc40DqnAnw7BCg0PAbV8DynI7g8JTWMQgUzaEIHPUxEJ388RKYROEgHIzxLBs1MTqVDaEwmoYxRBw+8Uwat+FQlrEBapCqUWQZQ8F4ER1xcpjHQYCQ4VGQGhuBkBT18aCSIJGykkthuBX2YcQd4ZHamq0B0Jz4oewVVIH0FJCSAJtM0gqaCVIcEZYSIBKjAjKdwCJAk72SSBUbMlkwYAAEUOAAAPHAAAETMAAFtXAAANjgAAd90AADlNAQBj5gEAlbMCAB/BAwAhHQUAq9cGAN0CCQAHswsAyf4OADP/EgDlzxcAL48dADFeJAD7YCwArb41AJehQABZN00AA7FbADVDbAA/Jn8AQZaUAEvTrAB9IcgAJ8nmAOkWCQHTWy8Bhe1ZAU8miQFRZb0Bmw73AU2LNgK3SXwCeb3IAqNfHAPVrncDXy/bA2FrRwTr8rwEHVw8BUdDxgUJS1sGcxz8BiVnqQdv4WMIcUgsCTtgAwrt8+kK19XgC5nf6AxD8gIOdfYvD3/ccBCBnMYRizYyE72ytBRnIU8WKZsCGBNB0BnFPLkbj8C+HZEH4h/bVSQijfiGJPdFCye5nbIp42h+LBUacC+fLYkyoSnLNSueNzldJdA8h2OWQEkHjESzybJIZW4MTa/DmlGxol9We+9cWy2ZlGAXmghm2fe6a4PDrXG1GeN3vyJdfh0jAABxTQAAkZwAAP0mAQBlDAIA6XcDAJmiBQA11ggALXANAOHkEwAhwxwA7bcoAHWSOABZSE0AKfpnACX4iQA9x7QAUSbqALETLAHd0nwBhfLeAclSVQK5K+MCFRSMA00IVATBcT8FQS5TBs2XlAeVjAkJOXe4CklXqAwFyuAOXRNqETEnTRTRspMXvSZIG6XAdR+plSgk2ZxtKfW5Ui9tyOY1oaY5PWFBXEWtn2BOte5ZWBmOXGNpHH5v5YPVfP+9AAABqAEAj2sDAPGeBgA/IwwAwT0VAI+2IwDx/DkA/1FbAAH6iwAPddEAcb8yAT+auAHB3G0CD89fA3GOngT/ez0GAbZTCI+c/ArxYVgOP6eMEsElxRePZTQe8YEUJv/7py8BnDo7D2IiSXGGwFk/ioJtwVjjhAEOBACRIQkAESwTAEHuJQBBT0cAkUOAABH33QABRnMBAZJaAhEBuAORNbwFQY+nCEEGzgwRspsSkQ+aGgEadiUBTAc0kZ5XRxGdrGBBppGBI1EWAMWeMgAXuWsAmfbYAGuJoAENxP4CHwFQBSHZHQkzbDAP1aKkGKdnCCcp/X08e7XnWx13HYmvoC3JrY57AInmGQE5ll4CPRbYBLVjdwnhKMYRIQM0IHVIgjh9V1dgv1uvAoHYJwb3hF4N6f6tG3+L6zaBt+VoFwOcwcEM/w45aoUiGe6RS4F4K54z4QlUDwAAAAoAAAAFAAAAAAAAAAABAQECAwMDAgMDAwIDAwMAAwwPMDM8P8DDzM/w8/z/AQAAAAAAAAADAAAAAAAAAAIAAAABAAAABwAAAAAAAAAEAAAAAwAAAAYAAAABAAAABQAAAAIAAAAPAAAAAAAAAAgAAAAHAAAADAAAAAMAAAALAAAABAAAAA4AAAABAAAACQAAAAYAAAANAAAAAgAAAAoAAAAF"), t(r, 39377, "QMpFG0z/UoJas2Kia2B1AAAAAAAAAAADAAAAAgAAAAMAAAACAAAABQAAAAIAAAADAAAAAgAAAAMAAAACAAAABQAAAAIAAAADAAAAAgAAAAIBABkXAgB+fHdtVykTCQQC"), t(r, 39489, "QAAAbCIAAEIPAAASBgAATQIAANs="), t(r, 39520, "7QAAAJkAAABJAAAAHgAAAAwAAAAH"), t(r, 39553, "QAAAk10AAL1wAADteQAAsn0AACR/"), t(r, 39584, "MHUAAHAXAAAg0f//INH//wAPJzQ9REpPVFhcX2NmaWxvcnV3enx+gYOFh4mLjo+Rk5WXmZudnqCio6WnqKqrra6wsbO0tre5uru9vsDBwsTFx8jJy8zNz9DR09TV19jZ29zd3+Dh4+Tm5+jq6+zu7/Hy8/X2+Pn6/P3/AAAAAAAAABwrNDtBRkpOUVVXWl1fYmRmaWttb3FzdHZ4ent9f4CCg4WGiImKjI2PkJGTlJWXmJmanJ2en6Cio6Slpqeoqausra6vsLGys7S1tre4ubq7vLy9vr/AwcLDxMXGx8jJysvLzM3Oz9DR0tPU1dbW19jZ2tvc3d7f4ODh4uPk5ebn6Onq6+zs7e7v8PHy8/T19vf4+fr7/P3+/wAAAAAAAAAACB0pMTg+QkZKTVBTVlhbXV9hY2VnaWtsbnBxc3R2d3l6e31+f4GCg4SGh4iJioyNjo+QkZKTlJWWl5iZmpydnp+foKGio6Slpqeoqaqrq6ytrq+wsbGys7S1tba3uLm5uru8vb2+v8DAwcLDw8TFxsbHyMjJysvLzM3Ozs/Q0dHS09PU1dbW19jY2drb29zd3d7f4ODh4uLj5OXl5ufo6Onq6uvs7e3u7/Dw8fLz8/T19vb3+Pn5+vv8/f8CAQAZFwI="), t(r, 40082, "gD8AAABAAABAQAAAgEAAAKBAAADAQAAA4EAAAABBAACAQQAAwEEAABBCAAAwQgAASEIAAGBCAAB4QgAAhkIAAJBCAACeQgAAsEIAANRCAAAGQw=="), t(r, 40178, "gD8AAIA/AACAPwAAgD8AAIA/AACAPwAAgD8AAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAABAQAAAQEAAAIBAAACgQAAAwEAAAABBAAAAQX58d21XKRMJBAIAAP//nG5WRjszLSglIR8cGhkXFhUUExIREBAPDw4NDQwMDAwLCwsKCgoJCQkJCQkICAgICAcHBwcHBwYGBgYGBgYGBgYGBgYGBgYFBQUFBQUFBQUFBQUEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEAwMDAwMDAwMDAwMDAwMDAwMCKCMAALwCAAAoIwAAvAIAALw0AADoAwAAsDYAANAHAAAoIwAAvAIAACgjAAC8AgAA+CoAAOgDAADgLgAA0AcAAOAuAADoAwAAsDYAAOgDAACAPgAA6AMAACBOAADoAwAA8FUAAOgD"), t(r, 40532, "4C4AABAnAAAQJwAA+CoAAPgqAACAPgAAvDQAALw0AACYOgAAmDoAACBOAACAPgAAgD4AAFBGAABQRgAAwF0AAFBGAABQRgAACFIAAAhSAAAAfQAA8FUAAPBVAABgbQAAYG0AAAD6AABwlAAAcJQAAFDDAABQwwAADQAAABEAAAARAAAAEwAAAAAAAADmWjQ4d04zOdPZyTmSkTM6zGCMOmH7yTqZfgk7y4AzO9UlYzt3Low7qIqpO0W4yTuHpuw76C4JPK5mHTz3AjM8k/9JPE9YYjxeEXw8LpGLPL3HmTxcrKg88zy4PIF5yDzuX9k8OfDqPGMq/Tw1Bwg9EMwRPc3kGz1hUCY9yw4xPQAfPD3+gEc9xjRTPT84Xz1pi2s9RS54PWmQgj17MIk94PePPYrllj17+Z09sTOlPSGTrD1QGLQ9M8K7PU+Rwz0ShMs9ApvTPR/W2z3XM+Q9r7TsPSFY9T2oHf49oYIDPvIGCD7Hmww+3UARPjT2FT5Fuxo+EZAfPlR0JD7LZyk+M2ouPo17Mz5Smzg+xck9PhwGQz5ZUEg+eqhNPrcNUz5SgFg+CABePlSMYz7yJGk+JcpuPiR7dD6sN3o+AACAPqvpgj752IU+hc2IPlDHiz43xo4+98mRPrPSlD4m4Jc+D/KaPmwInj4cI6E+/0GkPtBkpz6xi6o+HLatPlTksD7TFbQ+ukq3PuiCuj75vb0+DfzAPuI8xD5WgMc+R8bKPpUOzj77WNE+eqXUPvHz1z4cRNs+2ZXePgjp4T6nPeU+U5PoPgzq6z6vQe8+HJryPg7z9T6ITPk+Iqb8PgAAAD/vrAE/vFkDP3kGBT/ysgY/KV8IP/oKCj9Wtgs/LGENP3wLDz8TtRA/8l0SPwgGFD9DrRU/glMXP7b4GD/cnBo/1T8cP4/hHT/5gR8/BCEhP4y+Ij+jWiQ/F/UlP9aNJz/yJCk/KLoqP5hNLD8B3y0/cm4vP8r7MD/5hjI/7Q80P6eWNT8EGzc/5Zw4P1gcOj89mTs/gxM9PyqLPj8AAEA/FXJBPzfhQj93TUQ/w7ZFP+scRz/+f0g/7N9JP5I8Sz/hlUw/6utNP3k+Tz+PjVA/K9lRPx0hUz9zZVQ/DaZVP+viVj/8G1g/L1FZP3OCWj/Jr1s/DtlcP0P+XT9YH18/SzxgP/xUYT9qaWI/hXljPzyFZD+gjGU/fo9mP9aNZz+6h2g/9nxpP5xtaj+KWWs/0UBsP08jbT8EAW4/8dluP/Otbz8cfXA/SUdxP3wMcj+0zHI/8IdzPxA+dD8T73Q/+pp1P7NBdj8/43Y/jX93P60WeD9+qHg/ATV5PzS8eT8YPno/nbp6P8Ixez93o3s/uw98P592fD8C2Hw/9DN9P2WKfT9E230/syZ+P49sfj/rrH4/o+d+P9ocfz9/TH8/gXZ/PwKbfz/QuX8/HNN/P8Xmfz/L9H8/L/1/PwAAgD8EAAAACAAAAAwAAAAQAAAAFAAAABgAAAAcAAAAIAAAACgAAAAwAAAAOAAAAEAAAABQAAAAYAAAAHAAAACIAAAAoAAAAMAAAADw"), t(r, 41714, "gD4AAIA+AACAPgAAgD4AAIA+AACAPgAAgD4AAIA+AACAPgAAgD4AAIA+AACAPgAAgD4AAIA+AACAPgAAgD7QJbQ+lzmtPgmlnz767Ys+zaxlPvipKj40MNI9WvENPVrxDb00MNK9+Kkqvs2sZb767Yu+CaWfvpc5rb7QJbS+h4qxPhuDlj5gI0k+xEKNPcRCjb1gI0m+G4OWvoeKsb6HirG+G4OWvmAjSb7EQo29xEKNPWAjST4bg5Y+h4qxPpc5rT7NrGU+WvENPfipKr4JpZ++0CW0vvrti740MNK9NDDSPfrtiz7QJbQ+CaWfPvipKj5a8Q29zaxlvpc5rb59Pac+0osKPtKLCr59Pae+fT2nvtKLCr7Siwo+fT2nPn09pz7Siwo+0osKvn09p759Pae+0osKvtKLCj59Pac+CaWfPlrxDT367Yu+lzmtvjQw0r3NrGU+0CW0PvipKj74qSq+0CW0vs2sZb40MNI9lzmtPvrtiz5a8Q29CaWfvhuDlj7EQo29h4qxvmAjSb5gI0k+h4qxPsRCjT0bg5a+G4OWvsRCjT2HirE+YCNJPmAjSb6HirG+xEKNvRuDlj767Ys++Kkqvpc5rb5a8Q090CW0PjQw0j0JpZ++zaxlvs2sZT4JpZ8+NDDSvdAltL5a8Q29lzmtPvipKj767Yu+AAAAAAXBIz3pfaM9JZb0PeJ0Ij6sHEo+3SVxPjS6iz60d54+5L+wPq2Iwj4lydM+GHrkPhiV9D7ICgI/HHwJP0mdED/KbRc/wO0dP58dJD9U/ik/LpEvP+DXND9j1Dk/8Ig+P9P3Qj+rI0c/Fw9LP9i8Tj+tL1I/ampVP85vWD+aQls/juVdP0tbYD9upmI/ZMlkP5vGZj9voGg/91hqP4Dyaz/fbm0/C9BuP8oXcD/gR3E/4WFyP01ncz+WWXQ/DDp1P/8Jdj+KynY/u3x3P8AheD9iung/nUd5P0vKeT8kQ3o/8rJ6Pzsaez/IeXs/INJ7P8gjfD83b3w/8rR8P171fD/gMH0/7Gd9P7eafT+0yX0/BvV9PxEdfj8YQn4/TmR+P9ODfj/9oH4/7bt+P8PUfj+z634/7wB/P4cUfz+NJn8/Qzd/P6pGfz/jVH8/D2J/Py9ufz9keX8/voN/Pz+Nfz8Yln8/OJ5/P8Klfz+jrH8/ELN/P/W4fz93vn8/csN/PxnIfz9szH8/W9B/PwbUfz9v138/g9p/P2bdfz8V4H8/guJ/P83kfz/m5n8/zeh/P5Lqfz9G7H8/yO1/Pyjvfz948H8/pvF/P8Pyfz+/838/uvR/P5T1fz9e9n8/J/d/P8/3fz93+H8//fh/P5T5fz8J+n8/f/p/P/T6fz9Z+38/rft/PwH8fz9U/H8/mPx/P9v8fz8e/X8/UP1/P4L9fz+1/X8/5/1/Pwn+fz87/n8/Xf5/P37+fz+P/n8/sP5/P9L+fz/j/n8/9P5/PxX/fz8m/38/N/9/P0f/fz9Y/38/WP9/P2n/fz96/38/ev9/P4v/fz+b/38/m/9/P5v/fz+s/38/rP9/P73/fz+9/38/vf9/P87/fz/O/38/zv9/P87/fz/O/38/3v9/P97/fz/e/38/3v9/P97/fz/e/38/7/9/P+//fz/v/38/7/9/P+//fz/v/38/7/9/P+//fz/v/38/7/9/P+//fz/v/38/7/9/PwAAgD8AAIA/AACAPwAAgD8AAIA/AACAPwAAgD8AAIA/AACAPwAAgD8AAIA/"), t(r, 43040, "M/ABDfv68PkL+moaHPIV4wcS7u8V7/cU5/3eMAvz4ezi9wL0Bf8ICQkI8xLv3vsR9QD8CgIKD/gC/wAFDf3wAfsDB+TzBiT9E8Tv5Af14vkC1uv9Buoh9wfiFfIY9ezu+/QMz87PEAnb/wki8+HhDBAs1gL3CO76CSQTCw0M6wPk9AMhGfILAaLZEvT18fkxNArVCTkIFfoO8Sz4B+Lz/vcZ/oES9cwa5RsK9gcrBugpCu7lChEJCu/2FPoWNyOwJBno3A8J7VgTQM3dEQD5KfAbBA//EvAv2cr4DefsZu77LAvkRwLN+wUCrffjCBXLOtv5DSYJIv/XFQTo3N/rIEv+Abz/L+MgFAy/qQUQ9BgoDwcT5u8RBv7b4vcggdkA4eUE6hf6syPDINvoDfX/2P0R+Q0LO+0KBu4ADQP66RML7w3/sCjLRePKAPwh5/4mIyTxLgLz8Pj4DOj3yfv3IAsHDO72qto2JecS1Qfl5coNCRZGBiP5F/HU+ge+qyAo7ff5DPEHAgbdCxwAGg4BAQQMEiMW7v0O/wcO+PL9BP3t+f/n5Rnm/iHq5ecE9wcVGuIK9+wLGwoF7g78Au/7+ffzDx0B9vD2IyT56tQRHhYV/xb1IPj5BfYFHuwd7N4M/PoG8wr7vP8YCRPowB8TG+ZL0ykn1ggGF+IQ5x4iCNr9EhDhFvz3ARQJJuAA0wD68wvn4Oof6PX1/PwU3hYUCecb+xzjHQYV+u42BNIXFfLhJNfoBBYKCwck4PPM7xgc29z/GAnaIzASAv8tCicY2g0I8AgZCwfj9QcU4trTDu7k90E9Fsva8CQuFNkgw/r63N/u5DhlLQvk6ePDFNECMBvvASgBA80PIxwWIzXD4wz66woD7ALnAfofC/0B9swGfpd6f4B/f4B/bAx/MIDcgH9/gIB/WYB/gICAf3+AgKOuFH1Brn8mtlFYqE8z0ZHmDlOokBgjm2Kd0NMuU8SxLezXCQQ0Nl32BA0DewZekbvy4QoMNbH16/7UuFxBxzjaf8iAf3+AVnW1gH/tnZB/gH/QcnaAgHXv+nmAf4BSNpZ/f99k2ekSst7j/+J/5n+AfoAb6bGIgX9IQh0HvsiLgCCoAABAqAAAGQAAACA="), t(r, 43904, "1hQQAGk8AZ8YPBINPhl/Ik83dn9fH/xXFQwC8hIXCBH/+AUEGCUVDSQNERIlHiEBCPD1++H9+wAGAzr5//AF8xAK/vIL/AP1AAAAAAAAAAAW//kHHeXh7/MhLPgLIRhODxMe/ugFMQUkHfL10N8V1tr0N9s2+AEkEQAzHzsH9DUEIPIwBfbw+AHwyOj6Ev4XBi769hQj1PHPJBAF+bG9DEb9scqr6C/qIRVF/wsWDvDw6uT1C9cf5t/t/BsgzgX22ur4I+EB1/H1LBzv1+kRAunm8/PvBg7h5wntJ/gEH//T9eSk0vEVduotzQvs7PEN65/j4OnWXgEX+D/90hPmINi25hr88x7s4ufy4dPVBMTQ9N4CAgMNDwsQBS73yfDHHQ4mzv7U9fg05dr5FC8RxQAvLsEj7xMhRO0CD/Ac8Jka3S/ZxB4f6czzdC/nHige6gIM5e4f9hv4vgwOBObk8wMN5s0lBQLrLwMNGdfl+PwFtN8cCgnSthMcGR82yUQm6OACBEQL/2MFEP62KBrmIR//vA76GQkdPD0H+QDoB00E/xD5DfHtHOHo8CUYDR4K4gsL9hY8HC392ML7mgng5coVD/sl1fUl7S/AgOWOFb47Lv30qfcEE4/cTjnm2rP2Bga1GZ/1IdIBDevf7BD6/fX85SYI1/7fEhPmAePq/PLJ9bD9CyJaMwsRKyR/4B1nCRsNQDhG8gP0CiUDDOr2LhwKFBroEgkHDiL7+R/yyAvu+O/59tgK3+DVBQkL/Aoy9PsuCQcBCw9b7wfOFwbinQDvDgj25+K7wh9/cull+8r66gfIJxLjAC4IsQTrEuA+9Pj0xh/gEQboGRgJ/O0tBhHyBeUQ/NcZ3AUPDDIbGRfUu/ft0PgEDPoN7eLcGiX//eLW8vbsGsrl1ARJ5logu+PwA2cP7yUY6eEh28AZDa/k4BsF3ekP6hP5CR4T6RvzKx3j+gnY39/gCQvQ+OnMLhHq1iPx1xAiH9bt9TcH2Vn13xTyFiAD7/oOIgE366b4EhsN4xUP38339QTw7hf8/DABBx3y9PARIwgA+f4JCBH6NeDrzgVjxPvLCuEM+wdQJBLhCWIkwd0E8+ToHPMSEP/u3goUBwQdCxn5JA4tGAHwHgYj+vXoDf8bJxQw9fzzHAvh7h/jFv7s8AUe9OT9XfAXEuMGytsc/f3R/dzJ/Sn2L/4XKvm55VPAB+gIGu8PDB/i2vPfyATvFBIB4vv64fLbABYK4iXvEgYFF9zgDhLzw8y7LOIQEvznDlEa+OnFNJgRd+AaEQEXLR3Ax/JJFfPzCbz5zAMY2SzxGw4T9+T1BQPe/gIW+ukEAw3q8/buHQYs8+j4Ah4OKwYRt/r5FLD5+eQPu9r7nN0PsRcd7uUVvtsI6tkwBPMB9wvjFgbPIPIv7vwszLYrHhfyBQDlBPkK/AoB8Avu/vsC9QDs/CZKOydA9hr92LwD4s0I7eXSMzQ2JFpcDg37ABDCEAvR2/r7FTbHICr6PvcQFRgJ9vwhMg3xAd3QEvXvvfMVJtQk8B0RBfYSEeACCBbI8eAoKxMu+ZygEzUYFebQm649Jqvk3v8/+/snJ9og9OQUKPgCHwzd8xTnHggD8/fsAvMYJfYhBhTw6Pr67fsWFQoL/Nn/BjEp8ccVwk278wC2Afna+AY/HAQazFI/DS3fLMy/69LPQO8gGETZ8PvmHAXD5AIYC/TfCdv95Bbb9BMA7v4OAQQI9/4r7/6+4TjYqdz+/NbT/x/V8Rs/9SD23xvtBA/m3h382b8O7Ovv3A07L9rfDdv42/n6tOH00gcY6+LyCQ/08y/l5//ZABT3BgcEAwcnMhb5DuwBRuQd1wrw++T+2yDuET717M4kFcL0yDQyEQMwLNfnAxD9ACH6Dxsi5xYJEfUkEP4MFcwt/vYuFe5D5PMeJSoQ9wtLB8DY9h056QU1swPv+y/J3dzzNMu5NJHp5uQd1TftK+029N/U2e324fYVJsfsAucI+jIMDxnnD+L6CRklE/wf6gIEAiQHA96wJPb++x/cMboU3BUYGdLNJMbQ2PY3Ry8K/wEC0rwQDQC240nM7vUH1K7guuT/2bz61wzq8Cj15zP3FQQE3geyEAba4v7UIAAWQAW4/vL28PjnDGbGJfbpDzEH+QLs4C36MBweIf8W+h5B7x1KJeb2D+gTvhb24f/u9wsl/C0FKREBARjGKQXNDggrEPb/LSDAA9/n/eW8DBf189vYBOv0IOntTCnp6NS///EBRz8FFP0V6R/gEv4bHy772fvdEu7Y9gMMAv7qKAX6PCQDHeUKGcoFGicj6NsepRz86+XZ+gUMgCbwHaHjUv4jAgwI6gpQ0QLnt7EQ4uC+MBXT9dEO5e/5D9Ty1ObgGukR+eQa+hwG5gIN8unyEy4QAt/rHO/WLNsB2RxU0g8KDdRI5hog5PStAgri1PbkNS1BAOc5JN8GHSzLCxP+5SMgMQQXJiQYCjPZBPkaJd0L0e4cEN0qEevXHA70C9MH1fES+ybYzuLrCZ4NDBdLyPn9/P/eDM8LGu7k7yEN8igYuNsKEfoWEBD69OLyCijpDA/98Q3I/OIB/e8bMvtA3O0HHRYZCfDGu9jDufIqXRoL+sb1RswTCeLfC9vR6+rYCi8E6REwKdAOCg8i6f7RF+Dz9ubm/BAm8gD0+fkULP/g5fAE+u4OBQTjHAf5D/Xs09wQVCLF4hZ+CERP7xW8JQUPPzF/plUrBxAJBtPH1TkL6fXjPOYAByroChfnCPnYE+8jBBvZpRvcIgIQ6BkH6wURCuriCe/D5iEVOs3yRdoUB1D8v/rlNfQv//EBPGax/AwJFiX4/CUC/fHw9fsT+tUU5+4K5QDk5fUK7v788BoO+gf6ATX+4xcJ4vr8+jhGAN/s7/foLvuXL9LNFBTLr//5S/vrvwzMFs70MTZMrwot18US7RkO4cv7DB9U6QIHAgrgJ/70AfcA9vUJD/j+Av8KDvvYE/n5GvwCAeUjIBXhGiv3BOAowswkFiYWJKAG9unPD9/u/QApFe0VF9np+gYvOARKAJ4d0fLcFeoWEA0MEPsNEfPxAd7mGgwgGw29GwIIChIQFO/vOcAFDhMf7tTS8ATnEYLoJwQIN+feJ/ADCUdI4ckGCucgq+sS+A8M5fkB6/77MPASAermEA7hG/rx6wTyEtwUQ50MKecx1CNRbi8ivvIOxCIdtwopI1kH3RYHG+z6OBpCBiHJNQHrDhFENzsAEvcF1wb7jvQdKukKUeUUy+LCKF8Z/AMS+PHjrgLH/cPj4zECyQW7nc/NBucMWSzfBSkBF9vb5NADBNfix93Z//PI+zIxKfz8Ier/ISISKNYMAfr+EhEnLAtBxNMKWxUJwvUIRSUY4hUa5QHkGEL4BrkiGCw6su05EcQBDP3/2BYL+xkMAUhPB84XEg0V9ewFTaIYDznNAyQ1/wQOHuEWKCD13tzFOhkVyukoLhIADDagncUFd9oyNwzwQwAiIycj/0UYG+Ld/LoC1Pn6E/c8LOv2JSvw/R7xvx/JEp5MQBkY7vm89iYbxCQhEB4i2dsfDDXKDubPgPP76vWrN/jN9d/24bTXFyzYyoGbE+nxDxs6xAgO3wEw9/WFAzUXBOQWAuO9JAwHN+tYFP/r7wMpIPby+8dDORUX/uW36HgVEt0q+QPT50zeMgvKpQOP7PsvD9ERG/3m+QoHSthA+fvoz+j99hvv+P0O5SENJxz52h0QLBM3/QnzxysrHwCj7xPIBPTnJavziiHvOEew/Ab17i/MGQkwlQEVFP0K8PwYER/D7s4Y9gxHGgv9BAEA+dgSJt4mEQjeAhV74OYrDt7/9yXwBu/CRBYRC7UhsD73tUwk1/jY9bko2T7PrxD3zDQ9EZnl9vjKxxUX8MwkEgr7CA/jBe3bCMsGE9sm7zAKAFEuRuNlCyzU/RgLAw73Cw7TDS79x0QsP2IZ5OkPIPY1+v73+hCV9fXkOznqJipTGwUd4gzr8x8m6zr29vH++wsMt+TaFgLnScz0ySDBFTMhNOY35uY54PzMwxXfpc1Fpsva1Ay07E3T+VYrk9+X2If2ALgtzbXP2v/CEv8e1PL2vSj23i7A4B3zIQPg+xzl510YRNg5F/3rxhHZ7+qnCxLSGxgufz1XH3/cL+kvf+hueh5kAGD0BjIs80kEN/XxMSr6FN06EiYqSBPrCwnbBx0fEO8NzhMF6TPw+wToTArL5Pm/Sijw4yDwz939O6DO1dXD8fjc3t/yC/3ZBI6F9c/rDsgBK8EaKBL25vLx3d31INS9AhYHA/fizeQcBuoQIufMyvj6BQgU8O/UGwMf+9D//XQLR+HRbTLq9McgQgjno8r2E7TeYTDc7uLZ5vQcDgz04SYCCgTYFBDDAkAnBQ8hKMPPXfYhHPXl7ifC+vo+C/gmvQwbJ+V77vq/U8AUE/UhGBE4TgfxNpv3c6AyMyMiGyXY9QjcKtMC6QBD+PfzMvLlBAD48h73HQ8J2iX4MtI2KfX49eYnLQ7m7+VFJidiQgAqe5vtrXXgOAoMqE/LOD9fwgkk87HwJdIj3g4RygUV+Qc/OA8btOcE5sEcvcwr0boo9Ci+2wAjJcsE780LFQ7e/BjWHRYHHAwlJ9ntQcTO/gFSJxPp1eq93d4gZlF/JEPTAb3M/CMUHEdW3fet3gwJ6QIOHOkH5y0HEdsA7R8aKOXwEQXrFxhgyTTt8voBMt5WyyYCzNzzPKuIIAf0Fkb5oia04ewP5AcGKDVYAyYS+OrpMyX3DeAZ6xsfFBL38wEV6PMnD/Xj3BIPCBsVov/qMUL/Bv3Y7gYcDCHFPjzQWv9sCRL+G02/UtDa7fV/MkIS8+o82ijy5vMmQzkeIRokJu8b5BQMwBIF3+UN5iAj+9DyXCvR8igLM0IWwfDDBOQbFN/i6+PLH9gYK/ztFUMUZPCjTvruzNv3QuH4GhIEGOoR/vMbAAju5wXr6PkSoxUHArVFMvvx7zzWNwH8AwouEPMt+fbUlDEC8cD0uCDa0wrKDfPl3MA6wptYqrnZ94AgD/w28Nnm3C4wwPYTHvMi+DI86vr14gUyIDgAGQZEC+Mt9/QEARLPANrtWh0jMwjQYP/09+DBv/kmWRyr5OnngDhP3GP62wfzu9LjGUDrEQEqvgFQGuAVDw8GBvYPfwUmG1fH5wtI6/sL875OJP0p6wjfF0kcOef7BOrRDwTHuCEBEgI1uZ3r/ZFsR/JSGT3QBQnN7Of9Dt8O/d4WDO3a8AIVEBrhSyzhEBpCEffq6hbUFhsCOvIKt9Y358NI/x7G5z8a0Nga4jwI7//u7Cvs/OR/lh1GQOUn3/uo2MwaLO8XAs8W9/hWMdXEAQotJMv8ISYwuAETFb8E+8Ib5xH6BtPZ0gQaf/cS3+79IQL7D+bqi8HvxT22B9HGgL0P8IAMAhQJ0NgrA9jw2vrq5PDF6gb7C/S+2BvC1O0m/Sf4KOgNFTLE6jXj+gEWxQAR2XOAqwAA0KsAANC0AAAgAAAAGAAAAA51"), t(r, 48048, "j6gfgILDVd12gMN/gO+Af2j3gCEtfwVTVICrgNMwy4Auf+99ddeLpYG8/6ewIGoHpLsAALC7AAAYAAAAAgAAAAEAAAAAAAAA/oIrZUcVZ0AAAAAAAAA4QwAA+v5CLna/OjuevJr3DL29/f/////fPzxUVVVVVcU/kSsXz1VVpT8X0KRnERGBPwAAAAAAAMhC7zn6/kIu5j8kxIL/vb/OP7X0DNcIa6w/zFBG0quygz+EOk6b4NdVPw=="), t(r, 48246, "8D9uv4gaTzubPDUz+6k99u8/XdzYnBNgcbxhgHc+muzvP9FmhxB6XpC8hX9u6BXj7z8T9mc1UtKMPHSFFdOw2e8/+o75I4DOi7ze9t0pa9DvP2HI5mFO92A8yJt1GEXH7z+Z0zNb5KOQPIPzxso+vu8/bXuDXaaalzwPiflsWLXvP/zv/ZIatY4890dyK5Ks7z/RnC9wPb4+PKLR0zLso+8/C26QiTQDarwb0/6vZpvvPw69LypSVpW8UVsS0AGT7z9V6k6M74BQvMwxbMC9iu8/FvTVuSPJkbzgLamumoLvP69VXOnj04A8UY6lyJh67z9Ik6XqFRuAvHtRfTy4cu8/PTLeVfAfj7zqjYw4+WrvP79TEz+MiYs8dctv61tj7z8m6xF2nNmWvNRcBITgW+8/YC86PvfsmjyquWgxh1TvP504hsuC54+8Hdn8IlBN7z+Nw6ZEQW+KPNaMYog7Ru8/fQTksAV6gDyW3H2RST/vP5SoqOP9jpY8OGJ1bno47z99SHTyGF6HPD+msk/OMe8/8ucfmCtHgDzdfOJlRSvvP14IcT97uJa8gWP14d8k7z8xqwlt4feCPOHeH/WdHu8/+r9vGpshPbyQ2drQfxjvP7QKDHKCN4s8CwPkpoUS7z+Py86JkhRuPFYvPqmvDO8/tquwTXVNgzwVtzEK/gbvP0x0rOIBQoY8MdhM/HAB7z9K+NNdOd2PPP8WZLII/O4/BFuOO4Cjhrzxn5JfxfbuP2hQS8ztSpK8y6k6N6fx7j+OLVEb+AeZvGbYBW2u7O4/0jaUPujRcbz3n+U02+fuPxUbzrMZGZm85agTwy3j7j9tTCqnSJ+FPCI0Ekym3u4/imkoemASk7wcgKwERdruP1uJF0iPp1i8Ki73IQrW7j8bmklnmyx8vJeoUNn10e4/EazCYO1jQzwtiWFgCM7uP+9kBjsJZpY8VwAd7UHK7j95A6Ha4cxuPNA8wbWixu4/MBIPP47/kzze09fwKsPuP7CvervOkHY8Jyo21dq/7j934FTrvR2TPA3d/ZmyvO4/jqNxADSUj7ynLJ12srnuP0mjk9zM3oe8QmbPotq27j9fOA+9xt54vIJPnVYrtO4/9lx77EYShrwPkl3KpLHuP47X/RgFNZM82ie1Nkev7j8Fm4ovt5h7PP3Hl9QSre4/CVQc4uFjkDwpVEjdB6vuP+rGGVCFxzQ8t0ZZiiap7j81wGQr5jKUPEghrRVvp+4/n3aZYUrkjLwJ3Ha54aXuP6hN7zvFM4y8hVU6sH6k7j+u6SuJeFOEvCDDzDRGo+4/WFhWeN3Ok7wlIlWCOKLuP2QZfoCqEFc8c6lM1FWh7j8oIl6/77OTvM07f2aeoO4/grk0h60Sary/2gt1EqDuP+6pbbjvZ2O8LxplPLKf7j9RiOBUPdyAvISUUfl9n+4/zz5afmQfeLx0X+zodZ/uP7B9i8BK7oa8dIGlSJqf7j+K5lUeMhmGvMlnQlbrn+4/09QJXsuckDw/Xd5PaaDuPx2lTbncMnu8hwHrcxSh7j9rwGdU/eyUPDLBMAHtoe4/VWzWq+HrZTxiTs8286LuP0LPsy/FoYi8Eho+VCek7j80NzvxtmmTvBPOTJmJpe4/Hv8ZOoRegLytxyNGGqfuP25XcthQ1JS87ZJEm9mo7j8Aig5bZ62QPJlmitnHqu4/tOrwwS+3jTzboCpC5azuP//nxZxgtmW8jES1FjKv7j9EX/NZg/Z7PDZ3FZmuse4/gz0epx8Jk7zG/5ELW7TuPykebIu4qV285cXNsDe37j9ZuZB8+SNsvA9SyMtEuu4/qvn0IkNDkrxQTt6fgr3uP0uOZtdsyoW8ugfKcPHA7j8nzpEr/K9xPJDwo4KRxO4/u3MK4TXSbTwjI+MZY8juP2MiYiIExYe8ZeVde2bM7j/VMeLjhhyLPDMtSuyb0O4/Fbu809G7kbxdJT6yA9XuP9Ix7pwxzJA8WLMwE57Z7j+zWnNuhGmEPL/9eVVr3u4/tJ2Ol83fgrx689O/a+PuP4czy5J3Gow8rdNamZ/o7j/62dFKj3uQvGa2jSkH7u4/uq7cVtnDVbz7FU+4ovPuP0D2pj0OpJC8OlnljXL57j80k6049NZovEde+/J2/+4/NYpYa+LukbxKBqEwsAXvP83dXwrX/3Q80sFLkB4M7z+smJL6+72RvAke11vCEu8/swyvMK5uczycUoXdmxnvP5T9n1wy4448etD/X6sg7z+sWQnRj+CEPEvRVy7xJ+8/ZxpOOK/NYzy15waUbS/vP2gZkmwsa2c8aZDv3CA37z/StcyDGIqAvPrDXVULP+8/b/r/P12tj7x8iQdKLUfvP0mpdTiuDZC88okNCIdP7z+nBz2mhaN0PIek+9wYWO8/DyJAIJ6RgryYg8kW42DvP6ySwdVQWo48hTLbA+Zp7z9LawGsWTqEPGC0AfMhc+8/Hz60ByHVgrxfm3szl3zvP8kNRzu5Kom8KaH1FEaG7z/TiDpgBLZ0PPY/i+cukO8/cXKdUezFgzyDTMf7UZrvP/CR048S94+82pCkoq+k7z99dCPimK6NvPFnji1Ir+8/CCCqQbzDjjwnWmHuG7rvPzLrqcOUK4Q8l7prNyvF7z/uhdExqWSKPEBFblt20O8/7eM75Lo3jrwUvpyt/dvvP53NkU07iXc82JCegcHn7z+JzGBBwQVTPPFxjyvC8+8/ADj6/kIu5j8wZ8eTV/MuPQEAAAAAAOC/WzBRVVVV1T+QRev////PvxEB8SSzmck/n8gG5XVVxb8AAAAAAADgv3dVVVVVVdU/y/3/////z78M3ZWZmZnJP6dFZ1VVVcW/MN5EoyRJwj9lPUKk//+/v8rWKiiEcbw//2iwQ+uZub+F0K/3goG3P81F0XUTUrW/n97gw/A09z8AkOZ5f8zXvx/pLGp4E/c/AAANwu5v17+gtfoIYPL2PwDgURPjE9e/fYwTH6bR9j8AeCg4W7jWv9G0xQtJsfY/AHiAkFVd1r+6DC8zR5H2PwAAGHbQAta/I0IiGJ9x9j8AkJCGyqjVv9kepZlPUvY/AFADVkNP1b/EJI+qVjP2PwBAa8M39tS/FNyda7MU9j8AUKj9p53Uv0xcxlJk9vU/AKiJOZJF1L9PLJG1Z9j1PwC4sDn07dO/3pBby7y69T8AcI9EzpbTv3ga2fJhnfU/AKC9Fx5A07+HVkYSVoD1PwCARu/i6dK/02vnzpdj9T8A4DA4G5TSv5N/p+IlR/U/AIjajMU+0r+DRQZC/yr1PwCQJynh6dG/372y2yIP9T8A+EgrbZXRv9feNEeP8/Q/APi5mmdB0b9AKN7PQ9j0PwCY75TQ7dC/yKN4wD699D8AENsYpZrQv4ol4MN/ovQ/ALhjUuZH0L80hNQkBYj0PwDwhkUi68+/Cy0ZG85t9D8AsBd1SkfPv1QYOdPZU/Q/ADAQPUSkzr9ahLREJzr0PwCw6UQNAs6/+/gVQbUg9D8A8HcpomDNv7H0PtqCB/Q/AJCVBAHAzL+P/lddj+7zPwAQiVYpIMy/6UwLoNnV8z8AEIGNF4HLvyvBEMBgvfM/ANDTzMniyr+42nUrJKXzPwCQEi5ARcq/AtCfzSKN8z8A8B1od6jJvxx6hMVbdfM/ADBIaW0Myb/iNq1Jzl3zPwDARaYgcci/QNRNmHlG8z8AMBS0j9bHvyTL/85cL/M/AHBiPLg8x79JDaF1dxjzPwBgN5uao8a/kDk+N8gB8z8AoLdUMQvGv0H4lbtO6/I/ADAkdn1zxb/RqRkCCtXyPwAwwo973MS/Kv23qPm+8j8AANJRLEbEv6sbDHocqfI/AACDvIqww78wtRRgcpPyPwAASWuZG8O/9aFXV/p98j8AQKSQVIfCv787HZuzaPI/AKB5+Lnzwb+99Y+DnVPyPwCgLCXIYMG/OwjJqrc+8j8AIPdXf87Av7ZAqSsBKvI/AKD+Sdw8wL8yQcyWeRXyPwCAS7y9V7+/m/zSHSAB8j8AQECWCDe+vwtITUn07PE/AED5PpgXvb9pZY9S9djxPwCg2E5n+bu/fH5XESPF8T8AYC8gedy6v+kmy3R8sfE/AIAo58PAub+2GiwMAZ7xPwDAcrNGpri/vXC2e7CK8T8AAKyzAY23v7a87yWKd/E/AAA4RfF0tr/aMUw1jWTxPwCAh20OXrW/3V8nkLlR8T8A4KHeXEi0v0zSMqQOP/E/AKBqTdkzs7/a+RByiyzxPwBgxfh5ILK/MbXsKDAa8T8AIGKYRg6xv680hNr7B/E/AADSamz6r7+za04P7vXwPwBAd0qN2q2/zp8qXQbk8D8AAIXk7LyrvyGlLGNE0vA/AMASQImhqb8amOJ8p8DwPwDAAjNYiKe/0TbGgy+v8D8AgNZnXnGlvzkToJjbnfA/AIBlSYpco7/f51Kvq4zwPwBAFWTjSaG/+yhOL5978D8AgOuCwHKevxmPNYy1avA/AIBSUvFVmr8s+eyl7lnwPwCAgc9iPZa/kCzRzUlJ8D8AAKqM+yiSv6mt8MbGOPA/AAD5IHsxjL+pMnkTZSjwPwAAql01GYS/SHPqJyQY8D8AAOzCAxJ4v5WxFAYECPA/AAAkeQkEYL8a+ib3H+DvPwAAkITz728/dOphwhyh7z8AAD01QdyHPy6ZgbAQY+8/AIDCxKPOkz/Nre489iXvPwAAiRTBn5s/5xORA8jp7j8AABHO2LChP6uxy3iAru4/AMAB0FuKpT+bDJ2iGnTuPwCA2ECDXKk/tZkKg5E67j8AgFfvaietP1aaYAngAe4/AMCY5Zh1sD+Yu3flAcrtPwAgDeP1U7I/A5F8C/KS7T8AADiL3S60P85c+2asXO0/AMBXh1kGtj+d3l6qLCftPwAAajV22rc/zSxrPm7y7D8AYBxOQ6u5PwJ5p6Jtvuw/AGANu8d4uz9tCDdtJovsPwAg5zITQ70/BFhdvZRY7D8AYN5xMQq/P4yfuzO1Juw/AECRKxVnwD8/5+zug/XrPwCwkoKFR8E/wZbbdf3E6z8AMMrNbibCPyhKhgweles/AFDFptcDwz8sPu/F4mXrPwAQMzzD38M/i4jJZ0g36z8AgHprNrrEP0owHSFLCes/APDRKDmTxT9+7/KF6NvqPwDwGCTNasY/oj1gMR2v6j8AkGbs+EDHP6dY0z/mguo/APAa9cAVyD+LcwnvQFfqPwCA9lQp6cg/J0urkCos6j8AQPgCNrvJP9HykxOgAeo/AAAsHO2Lyj8bPNskn9fpPwDQAVxRW8s/kLHHBSWu6T8AwLzMZynMPy/Ol/Iuhek/AGBI1TX2zD91S6TuulzpPwDARjS9wc0/OEjnncY06T8A4M+4AYzOP+ZSZy9PDek/AJAXwAlVzz+d1/+OUuboPwC4HxJsDtA/fADMn86/6D8A0JMOuHHQPw7DvtrAmeg/AHCGnmvU0D/7FyOqJ3ToPwDQSzOHNtE/CJqzrABP6D8ASCNnDZjRP1U+ZehJKug/AIDM4P/40T9gAvSVAQboPwBoY9dfWdI/KaPgYyXi5z8AqBQJMLnSP6213Hezvuc/AGBDEHIY0z/CJZdnqpvnPwAY7G0md9M/VwYX8gd55z8AMK/7T9XTPwwT1tvKVuc/AOAv4+4y1D9rtk8BABDmPzxbQpFsAn48lbRNAwAw5j9BXQBI6r+NPHjUlA0AUOY/t6XWhqd/jjytb04HAHDmP0wlVGvq/GE8rg/f/v+P5j/9DllMJ358vLzFYwcAsOY/AdrcSGjBirz2wVweANDmPxGTSZ0cP4M8PvYF6//v5j9TLeIaBIB+vICXhg4AEOc/UnkJcWb/ezwS6Wf8/y/nPySHvSbiAIw8ahGB3/9P5z/SAfFukQJuvJCcZw8AcOc/dJxUzXH8Z7w1yH76/4/nP4ME9Z7BvoE85sIg/v+v5z9lZMwpF35wvADJP+3/z+c/HIt7CHKAgLx2Gibp/+/nP675nW0owI086KOcBAAQ6D8zTOVR0n+JPI8skxcAMOg/gfMwtun+irycczMGAFDoP7w1ZWu/v4k8xolCIABw6D91exHzZb+LvAR59ev/j+g/V8s9om4AibzfBLwiALDoPwpL4DjfAH28ihsM5f/P6D8Fn/9GcQCIvEOOkfz/7+g/OHB60HuBgzzHX/oeABDpPwO033aRPok8uXtGEwAw6T92AphLToB/PG8H7ub/T+k/LmL/2fB+j7zREjze/2/pP7o4JpaqgnC8DYpF9P+P6T/vqGSRG4CHvD4umN3/r+k/N5NaiuBAh7xm+0nt/8/pPwDgm8EIzj88UZzxIADw6T8KW4gnqj+KvAawRREAEOo/VtpYmUj/dDz69rsHADDqPxhtK4qrvow8eR2XEABQ6j8weXjdyv6IPEgu9R0AcOo/26vYPXZBj7xSM1kcAJDqPxJ2woQCv468Sz5PKgCw6j9fP/88BP1pvNEertf/z+o/tHCQEuc+grx4BFHu/+/qP6PeDuA+Bmo8Ww1l2/8P6z+5Ch84yAZaPFfKqv7/L+s/HTwjdB4BebzcupXZ/0/rP58qhmgQ/3m8nGWeJABw6z8+T4bQRf+KPEAWh/n/j+s/+cPClnf+fDxPywTS/6/rP8Qr8u4n/2O8RVxB0v/P6z8h6jvut/9svN8JY/j/7+s/XAsulwNBgbxTdrXh/w/sPxlqt5RkwYs841f68f8v7D/txjCN7/5kvCTkv9z/T+w/dUfsvGg/hLz3uVTt/2/sP+zgU/CjfoQ81Y+Z6/+P7D/xkvmNBoNzPJohJSEAsOw/BA4YZI79aLycRpTd/8/sP3Lqxxy+fo48dsT96v/v7D/+iJ+tOb6OPCv4mhYAEO0/cVq5qJF9dTwd9w8NADDtP9rHcGmQwYk8xA956v9P7T8M/ljFNw5YvOWH3C4AcO0/RA/BTdaAf7yqgtwhAJDtP1xc/ZSPfHS8gwJr2P+v7T9+YSHFHX+MPDlHbCkA0O0/U7H/sp4BiDz1kETl/+/tP4nMUsbSAG48lParzf8P7j/SaS0gQIN/vN3IUtv/L+4/ZAgbysEAezzvFkLy/0/uP1GrlLCo/3I8EV6K6P9v7j9Zvu+xc/ZXvA3/nhEAkO4/AcgLXo2AhLxEF6Xf/6/uP7UgQ9UGAHg8oX8SGgDQ7j+SXFZg+AJQvMS8ugcA8O4/EeY1XURAhbwCjXr1/w/vPwWR7zkx+0+8x4rlHgAw7z9VEXPyrIGKPJQ0gvX/T+8/Q8fX1EE/ijxrTKn8/2/vP3V4mBz0AmK8QcT54f+P7z9L53f00X13PH7j4NL/r+8/MaN8mhkBb7ye5HccANDvP7GszkvugXE8McPg9//v7z9ah3ABNwVuvG5gZfT/D/A/2gocSa1+irxYeobz/y/wP+Cy/MNpf5e8Fw38/f9P8D9blMs0/r+XPIJNzQMAcPA/y1bkwIMAgjzoy/L5/4/wPxp1N77f/228ZdoMAQCw8D/rJuaufz+RvDjTpAEA0PA/959Iefp9gDz9/dr6/+/wP8Br1nAFBHe8lv26CwAQ8T9iC22E1ICOPF305fr/L/E/7zb9ZPq/nTzZmtUNAFDxP65QEnB3AJo8mlUhDwBw8T/u3uPi+f2NPCZUJ/z/j/E/c3I73DAAkTxZPD0SALDxP4gBA4B5f5k8t54p+P/P8T9njJ+rMvllvADUivT/7/E/61unnb9/kzykhosMABDyPyJb/ZFrgJ88A0OFAwAw8j8zv5/rwv+TPIT2vP//T/I/ci4ufucBdjzZISn1/2/yP2EMf3a7/H88PDqTFACQ8j8rQQI8ygJyvBNjVRQAsPI/Ah/yM4KAkrw7Uv7r/8/yP/LcTzh+/4i8lq24CwDw8j/FQTBQUf+FvK/ievv/D/M/nSheiHEAgbx/X6z+/y/zPxW3tz9d/5G8VmemDABQ8z+9gosign+VPCH3+xEAcPM/zNUNxLoAgDy5L1n5/4/zP1Gnsi2dP5S8QtLdBACw8z/hOHZwa3+FPFfJsvX/z/M/MRK/EDoCejwYtLDq/+/zP7BSsWZtf5g89K8yFQAQ9D8khRlfN/hnPCmLRxcAMPQ/Q1HccuYBgzxjtJXn/0/0P1qJsrhp/4k84HUE6P9v9D9U8sKbscCVvOfBb+//j/Q/cio68glAmzwEp77l/6/0P0V9Db+3/5S83icQFwDQ9D89atxxZMCZvOI+8A8A8PQ/HFOFC4l/lzzRS9wSABD1PzakZnFlBGA8eicFFgAw9T8JMiPOzr+WvExw2+z/T/U/16EFBXICibypVF/v/2/1PxJkyQ7mv5s8EhDmFwCQ9T+Q76+BxX6IPJI+yQMAsPU/wAy/CghBn7y8GUkdAND1PylHJfsqgZi8iXq45//v9T8Eae2At36UvDE3T3B1c1NjcmlwdEhhbmRsZXIAKOkAAPjUAABQMTdPcHVzU2NyaXB0SGFuZGxlcgAAAAAM6QAAFNUAAAAAAAAM1QAAUEsxN09wdXNTY3JpcHRIYW5kbGVyAAAADOkAADzVAAABAAAADNUAAGlpAHYAdmkAAAAAACzVAAB06AAAdOgAAHToAABpaWlpaQ=="), t(r, 54672, "dOgAACzVAAB06AAAdOgAAHToAAB06AAAaWlpaWlpaQB06AAALNUAAHToAAB06AAAdOgAAGlpaWlpaQAAAAAAAHToAAAs1QAAdOgAAHToAAAU6AAALNUAAHZpaQBOU3QzX18yMTJiYXNpY19zdHJpbmdJY05TXzExY2hhcl90cmFpdHNJY0VFTlNfOWFsbG9jYXRvckljRUVFRQAAKOkAAOzVAABOU3QzX18yMTJiYXNpY19zdHJpbmdJaE5TXzExY2hhcl90cmFpdHNJaEVFTlNfOWFsbG9jYXRvckloRUVFRQAAKOkAADTWAABOU3QzX18yMTJiYXNpY19zdHJpbmdJd05TXzExY2hhcl90cmFpdHNJd0VFTlNfOWFsbG9jYXRvckl3RUVFRQAAKOkAAHzWAABOU3QzX18yMTJiYXNpY19zdHJpbmdJRHNOU18xMWNoYXJfdHJhaXRzSURzRUVOU185YWxsb2NhdG9ySURzRUVFRQAAACjpAADE1gAATlN0M19fMjEyYmFzaWNfc3RyaW5nSURpTlNfMTFjaGFyX3RyYWl0c0lEaUVFTlNfOWFsbG9jYXRvcklEaUVFRUUAAAAo6QAAENcAAE4xMGVtc2NyaXB0ZW4zdmFsRQAAKOkAAFzXAABOMTBlbXNjcmlwdGVuMTFtZW1vcnlfdmlld0ljRUUAACjpAAB41wAATjEwZW1zY3JpcHRlbjExbWVtb3J5X3ZpZXdJYUVFAAAo6QAAoNcAAE4xMGVtc2NyaXB0ZW4xMW1lbW9yeV92aWV3SWhFRQAAKOkAAMjXAABOMTBlbXNjcmlwdGVuMTFtZW1vcnlfdmlld0lzRUUAACjpAADw1wAATjEwZW1zY3JpcHRlbjExbWVtb3J5X3ZpZXdJdEVFAAAo6QAAGNgAAE4xMGVtc2NyaXB0ZW4xMW1lbW9yeV92aWV3SWlFRQAAKOkAAEDYAABOMTBlbXNjcmlwdGVuMTFtZW1vcnlfdmlld0lqRUUAACjpAABo2AAATjEwZW1zY3JpcHRlbjExbWVtb3J5X3ZpZXdJbEVFAAAo6QAAkNgAAE4xMGVtc2NyaXB0ZW4xMW1lbW9yeV92aWV3SW1FRQAAKOkAALjYAABOMTBlbXNjcmlwdGVuMTFtZW1vcnlfdmlld0l4RUUAACjpAADg2AAATjEwZW1zY3JpcHRlbjExbWVtb3J5X3ZpZXdJeUVFAAAo6QAACNkAAE4xMGVtc2NyaXB0ZW4xMW1lbW9yeV92aWV3SWZFRQAAKOkAADDZAABOMTBlbXNjcmlwdGVuMTFtZW1vcnlfdmlld0lkRUUAACjpAABY2QAAAwAAAAQAAAAEAAAABgAAAIP5ogBETm4A/CkVANFXJwDdNPUAYtvAADyZlQBBkEMAY1H+ALveqwC3YcUAOm4kANJNQgBJBuAACeouAByS0QDrHf4AKbEcAOg+pwD1NYIARLsuAJzphAC0JnAAQX5fANaROQBTgzkAnPQ5AItfhAAo+b0A+B87AN7/lwAPmAUAES/vAApaiwBtH20Az342AAnLJwBGT7cAnmY/AC3qXwC6J3UA5evHAD178QD3OQcAklKKAPtr6gAfsV8ACF2NADADVgB7/EYA8KtrACC8zwA29JoA46kdAF5hkQAIG+YAhZllAKAUXwCNQGgAgNj/ACdzTQAGBjEAylYVAMmocwB74mAAa4zAABnERwDNZ8MACejcAFmDKgCLdsQAphyWAESv3QAZV9EApT4FAAUH/wAzfj8AwjLoAJhP3gC7fTIAJj3DAB5r7wCf+F4ANR86AH/yygDxhx0AfJAhAGokfADVbvoAMC13ABU7QwC1FMYAwxmdAK3EwgAsTUEADABdAIZ9RgDjcS0Am8aaADNiAAC00nwAtKeXADdV1QDXPvYAoxAYAE12/ABknSoAcNerAGN8+AB6sFcAFxXnAMBJVgA71tkAp4Q4ACQjywDWincAWlQjAAAfuQDxChsAGc7fAJ8x/wBmHmoAmVdhAKz7RwB+f9gAImW3ADLoiQDmv2AA78TNAGw2CQBdP9QAFt7XAFg73gDem5IA0iIoACiG6ADiWE0AxsoyAAjjFgDgfcsAF8BQAPMdpwAY4FsALhM0AIMSYgCDSAEA9Y5bAK2wfwAe6fIASEpDABBn0wCq3dgArl9CAGphzgAKKKQA05m0AAam8gBcd38Ao8KDAGE8iACKc3gAr4xaAG/XvQAtpmMA9L/LAI2B7wAmwWcAVcpFAMrZNgAoqNIAwmGNABLJdwAEJhQAEkabAMRZxADIxUQATbKRAAAX8wDUQ60AKUnlAP3VEAAAvvwAHpTMAHDO7gATPvUA7PGAALPnwwDH+CgAkwWUAMFxPgAuCbMAC0XzAIgSnACrIHsALrWfAEeSwgB7Mi8ADFVtAHKnkABr5x8AMcuWAHkWSgBBeeIA9N+JAOiUlwDi5oQAmTGXAIjtawBfXzYAu/0OAEiatABnpGwAcXJCAI1dMgCfFbgAvOUJAI0xJQD3dDkAMAUcAA0MAQBLCGgALO5YAEeqkAB05wIAvdYkAPd9pgBuSHIAnxbvAI6UpgC0kfYA0VNRAM8K8gAgmDMA9Ut+ALJjaADdPl8AQF0DAIWJfwBVUikAN2TAAG3YEAAySDIAW0x1AE5x1ABFVG4ACwnBACr1aQAUZtUAJwedAF0EUAC0O9sA6nbFAIf5FwBJa30AHSe6AJZpKQDGzKwArRRUAJDiagCI2YkALHJQAASkvgB3B5QA8zBwAAD8JwDqcagAZsJJAGTgPQCX3YMAoz+XAEOU/QANhowAMUHeAJI5nQDdcIwAF7fnAAjfOwAVNysAXICgAFqAkwAQEZIAD+jYAGyArwDb/0sAOJAPAFkYdgBipRUAYcu7AMeJuQAQQL0A0vIEAEl1JwDrtvYA2yK7AAoUqgCJJi8AZIN2AAk7MwAOlBoAUTqqAB2jwgCv7a4AXCYSAG3CTQAtepwAwFaXAAM/gwAJ8PYAK0CMAG0xmQA5tAcADCAVANjDWwD1ksQAxq1LAE7KpQCnN80A5qk2AKuSlADdQmgAGWPeAHaM7wBoi1IA/Ns3AK6hqwDfFTEAAK6hAAz72gBkTWYA7QW3ACllMABXVr8AR/86AGr5uQB1vvMAKJPfAKuAMABmjPYABMsVAPoiBgDZ5B0APbOkAFcbjwA2zQkATkLpABO+pAAzI7UA8KoaAE9lqADSwaUACz8PAFt4zQAj+XYAe4sEAIkXcgDGplMAb27iAO/rAACbSlgAxNq3AKpmugB2z88A0QIdALHxLQCMmcEAw613AIZI2gD3XaAAxoD0AKzwLwDd7JoAP1y8ANDebQCQxx8AKtu2AKMlOgAAr5oArVOTALZXBAApLbQAS4B+ANoHpwB2qg4Ae1mhABYSKgDcty0A+uX9AInb/gCJvv0A5HZsAAap/AA+gHAAhW4VAP2H/wAoPgcAYWczACoYhgBNveoAs+evAI9tbgCVZzkAMb9bAITXSAAw3xYAxy1DACVhNQDJcM4AMMu4AL9s/QCkAKIABWzkAFrdoAAhb0cAYhLSALlchABwYUkAa1bgAJlSAQBQVTcAHtW3ADPxxAATbl8AXTDkAIUuqQAdssMAoTI2AAi3pADqsdQAFvchAI9p5AAn/3cADAOAAI1ALQBPzaAAIKWZALOi0wAvXQoAtPlCABHaywB9vtAAm9vBAKsXvQDKooEACGpcAC5VFwAnAFUAfxTwAOEHhgAUC2QAlkGNAIe+3gDa/SoAayW2AHuJNAAF8/4Aub+eAGhqTwBKKqgAT8RaAC34vADXWpgA9MeVAA1NjQAgOqYApFdfABQ/sQCAOJUAzCABAHHdhgDJ3rYAv2D1AE1lEQABB2sAjLCsALLA0ABRVUgAHvsOAJVywwCjBjsAwEA1AAbcewDgRcwATin6ANbKyADo80EAfGTeAJtk2ADZvjEApJfDAHdY1ABp48UA8NoTALo6PABGGEYAVXVfANK99QBuksYArC5dAA5E7QAcPkIAYcSHACn96QDn1vMAInzKAG+RNQAI4MUA/9eNAG5q4gCw/cYAkwjBAHxddABrrbIAzW6dAD5yewDGEWoA98+pAClz3wC1yboAtwBRAOKyDQB0uiQA5X1gAHTYigANFSwAgRgMAH5mlAABKRYAn3p2AP39vgBWRe8A2X42AOzZEwCLurkAxJf8ADGoJwDxbsMAlMU2ANioVgC0qLUAz8wOABKJLQBvVzQALFaJAJnO4wDWILkAa16qAD4qnAARX8wA/QtKAOH0+wCOO20A4oYsAOnUhAD8tKkA7+7RAC41yQAvOWEAOCFEABvZyACB/AoA+0pqAC8c2ABTtIQATpmMAFQizAAqVdwAwMbWAAsZlgAacLgAaZVkACZaYAA/Uu4AfxEPAPS1EQD8y/UANLwtADS87gDoXcwA3V5gAGeOmwCSM+8AyRe4AGFYmwDhV7wAUYPGANg+EADdcUgALRzdAK8YoQAhLEYAWfPXANl6mACeVMAAT4b6AFYG/ADlea4AiSI2ADitIgBnk9wAVeiqAIImOADK55sAUQ2kAJkzsQCp1w4AaQVIAGWy8AB/iKcAiEyXAPnRNgAhkrMAe4JKAJjPIQBAn9wA3EdVAOF0OgBn60IA/p3fAF7UXwB7Z6QAuqx6AFX2ogAriCMAQbpVAFluCAAhKoYAOUeDAInj5gDlntQASftAAP9W6QAcD8oAxVmKAJT6KwDTwcUAD8XPANtargBHxYYAhUNiACGGOwAseZQAEGGHACpMewCALBoAQ78SAIgmkAB4PIkAqMTkAOXbewDEOsIAJvTqAPdnigANkr8AZaMrAD2TsQC9fAsApFHcACfdYwBp4d0AmpQZAKgplQBozigACe20AESfIABOmMoAcIJjAH58IwAPuTIAp/WOABRW5wAh8QgAtZ0qAG9+TQClGVEAtfmrAILf1gCW3WEAFjYCAMQ6nwCDoqEAcu1tADmNegCCuKkAazJcAEYnWwAANO0A0gB3APz0VQABWU0A4HGA"), t(r, 58467, "QPsh+T8AAAAALUR0PgAAAICYRvg8AAAAYFHMeDsAAACAgxvwOQAAAEAgJXo4AAAAgCKC4zYAAAAAHfNpNZDp"), t(r, 58544, "GQAKABkZGQAAAAAFAAAAAAAACQAAAAALAAAAAAAAAAAZABEKGRkZAwoHAAEACQsYAAAJBgsAAAsABhkAAAAZGRk="), t(r, 58625, "DgAAAAAAAAAAGQAKDRkZGQANAAACAAkOAAAACQAOAAAO"), t(r, 58683, "DA=="), t(r, 58695, "EwAAAAATAAAAAAkMAAAAAAAMAAAM"), t(r, 58741, "EA=="), t(r, 58753, "DwAAAAQPAAAAAAkQAAAAAAAQAAAQ"), t(r, 58799, "Eg=="), t(r, 58811, "EQAAAAARAAAAAAkSAAAAAAASAAASAAAaAAAAGhoa"), t(r, 58866, "GgAAABoaGgAAAAAAAAk="), t(r, 58915, "FA=="), t(r, 58927, "FwAAAAAXAAAAAAkUAAAAAAAUAAAU"), t(r, 58973, "Fg=="), t(r, 58985, "FQAAAAAVAAAAAAkWAAAAAAAWAAAWAAAwMTIzNDU2Nzg5QUJDREVGTjEwX19jeHhhYml2MTE2X19zaGltX3R5cGVfaW5mb0UAAAAAaOkAAJDmAABY6QAATjEwX19jeHhhYml2MTE3X19jbGFzc190eXBlX2luZm9FAAAAaOkAAMDmAAC05gAATjEwX19jeHhhYml2MTE3X19wYmFzZV90eXBlX2luZm9FAAAAaOkAAPDmAAC05gAATjEwX19jeHhhYml2MTE5X19wb2ludGVyX3R5cGVfaW5mb0UAaOkAACDnAAAU5wAATjEwX19jeHhhYml2MTIwX19mdW5jdGlvbl90eXBlX2luZm9FAAAAAGjpAABQ5wAAtOYAAE4xMF9fY3h4YWJpdjEyOV9fcG9pbnRlcl90b19tZW1iZXJfdHlwZV9pbmZvRQAAAGjpAACE5wAAFOcAAAAAAAAE6AAAFAAAABUAAAAWAAAAFwAAABgAAABOMTBfX2N4eGFiaXYxMjNfX2Z1bmRhbWVudGFsX3R5cGVfaW5mb0UAaOkAANznAAC05gAAdgAAAMjnAAAQ6AAARG4AAMjnAAAc6AAAYgAAAMjnAAAo6AAAYwAAAMjnAAA06AAAaAAAAMjnAABA6AAAYQAAAMjnAABM6AAAcwAAAMjnAABY6AAAdAAAAMjnAABk6AAAaQAAAMjnAABw6AAAagAAAMjnAAB86AAAbAAAAMjnAACI6AAAbQAAAMjnAACU6AAAeAAAAMjnAACg6AAAeQAAAMjnAACs6AAAZgAAAMjnAAC46AAAZAAAAMjnAADE6AAATjEwX19jeHhhYml2MTIwX19zaV9jbGFzc190eXBlX2luZm9FAAAAAGjpAADQ6AAA5OYAAAAAAABE5wAAFAAAABkAAAAWAAAAFwAAABoAAAAAAAAA5OYAABQAAAAbAAAAFgAAABcAAAAcAAAAHQAAAB4AAAAfAAAAU3Q5dHlwZV9pbmZvAAAAACjpAABI6QAAAAAAAPjoAAAUAAAAIAAAABYAAAAXAAAAHAAAACEAAAAiAAAAIw=="), t(r, 59784, "MOwBAAAAAAAF"), t(r, 59804, "EQ=="), t(r, 59828, "EgAAABMAAAAw7A=="), t(r, 59852, "Ag=="), t(r, 59868, "//////////8=");
					var JA, KA = (JA = [
						null,
						function(e, r, A, i, t, f, n) {
							e |= 0, r |= 0, i |= 0, t |= 0, f |= 0, n |= 0;
							var o = 0, s = 0, c = 0, u = 0, l = 0, b = 0;
							e: {
								r: {
									if ((0 | (A |= 0)) > 0) {
										if (u = 1 & A, s = A - 1 | 0) for (l = -2 & A; d[(o << 2) + r >> 2] = a[(w(i + o | 0, n) + t << 1) + e >> 1], d[((b = 1 | o) << 2) + r >> 2] = a[(w(i + b | 0, n) + t << 1) + e >> 1], o = o + 2 | 0, (0 | l) != (0 | (c = c + 2 | 0)););
										if (u && (d[(o << 2) + r >> 2] = a[(w(i + o | 0, n) + t << 1) + e >> 1]), (0 | f) < 0) break r;
										if ((0 | A) <= 0) break e;
										if (c = 1 & A, s) for (A &= -2, o = 0, t = 0; d[(u = (o << 2) + r | 0) >> 2] = d[u >> 2] + P(a[(w(i + o | 0, n) + f << 1) + e >> 1]), d[(s = ((u = 1 | o) << 2) + r | 0) >> 2] = d[s >> 2] + P(a[(w(i + u | 0, n) + f << 1) + e >> 1]), o = o + 2 | 0, (0 | A) != (0 | (t = t + 2 | 0)););
										else o = 0;
										if (!c) break e;
										d[(r = (o << 2) + r | 0) >> 2] = d[r >> 2] + P(a[(w(i + o | 0, n) + f << 1) + e >> 1]);
										return;
									}
									if ((0 | f) >= 0) break e;
								}
								if (!(-2 != (0 | f) | (0 | n) < 2)) for (f = -2 & A, u = 1 & A, t = 1;;) {
									if (!((0 | A) <= 0)) {
										if (o = 0, c = 0, 1 != (0 | A)) for (; d[(s = (o << 2) + r | 0) >> 2] = d[s >> 2] + P(a[(w(i + o | 0, n) + t << 1) + e >> 1]), d[(l = ((s = 1 | o) << 2) + r | 0) >> 2] = d[l >> 2] + P(a[(w(i + s | 0, n) + t << 1) + e >> 1]), o = o + 2 | 0, (0 | f) != (0 | (c = c + 2 | 0)););
										u && (d[(c = (o << 2) + r | 0) >> 2] = d[c >> 2] + P(a[(w(i + o | 0, n) + t << 1) + e >> 1]));
									}
									if ((0 | n) == (0 | (t = t + 1 | 0))) break;
								}
							}
						},
						Ur,
						function(e) {
							return 54540;
						},
						HA,
						function(e, r, A, i) {
							var t;
							return e |= 0, r |= 0, A |= 0, i |= 0, S = t = S - 16 | 0, b[t + 12 >> 2] = r, b[t + 8 >> 2] = A, b[t + 4 >> 2] = i, e = 0 | KA[0 | e](t + 12 | 0, t + 8 | 0, t + 4 | 0), S = t + 16 | 0, 0 | e;
						},
						function(e, r, A) {
							e |= 0, r |= 0, A |= 0;
							var i, t, f, n = 0, o = 0, s = 0, c = 0, u = 0, k = 0, g = 0, v = 0, d = 0, h = 0, P = 0;
							S = t = S - 16 | 0, f = jA(16), g = b[A >> 2], i = b[e >> 2], r = b[r >> 2], b[f >> 2] = r, h = f, P = jA((0 | w(r, 11520)) < 0 ? -1 : w(r, 23040)), b[h + 12 >> 2] = P, o = t + 12 | 0, S = c = S - 16 | 0;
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
									b[o >> 2] = -1;
									break e;
								}
								if (b[c + 12 >> 2] = 20216, b[c + 12 >> 2] = b[c + 12 >> 2] + 3 & -4, s = Ae(18388 + (b[c + 12 >> 2] + w(r, 4096 + ((b[4667] << 2) + (b[4668] << 4) | 0) | 0) | 0) | 0)) {
									S = n = S - 32 | 0, u = -1;
									r: {
										A: {
											if ((0 | i) <= 15999) {
												if (8e3 == (0 | i) | 12e3 == (0 | i)) break A;
												break r;
											}
											if (!(16e3 == (0 | i) | 48e3 == (0 | i)) && 24e3 != (0 | i)) break r;
										}
										r - 3 >>> 0 < 4294967294 || (e = g - 2048 | 0) >>> 0 > 3 | 2 == (0 | e) || (b[n + 28 >> 2] = 20216, b[n + 28 >> 2] = b[n + 28 >> 2] + 3 & -4, e = wr(s, 0, 18388 + (b[n + 28 >> 2] + w(r, 4096 + ((b[4667] << 2) + (b[4668] << 4) | 0) | 0) | 0) | 0), b[n + 28 >> 2] = 20216, A = b[n + 28 >> 2] + 3 & -4, b[n + 28 >> 2] = A, b[e + 14196 >> 2] = r, b[e + 112 >> 2] = r, b[e + 4 >> 2] = 18144, b[e + 180 >> 2] = 0, b[e + 144 >> 2] = i, A = A + 18144 | 0, b[e >> 2] = A, u = -3, Mr(e + 18144 | 0, 0, e + 8 | 0) || (b[e + 8 >> 2] = r, b[e + 12 >> 2] = r, b[e + 76 >> 2] = 0, b[e + 56 >> 2] = 0, b[e + 60 >> 2] = 0, b[e + 44 >> 2] = 9, b[e + 48 >> 2] = 0, b[e + 36 >> 2] = 25e3, b[e + 40 >> 2] = 0, b[e + 28 >> 2] = 16e3, b[e + 32 >> 2] = 20, b[e + 20 >> 2] = 16e3, b[e + 24 >> 2] = 8e3, b[e + 16 >> 2] = b[e + 144 >> 2], k = e + A | 0, v = b[e + 180 >> 2], A = -1, r >>> 0 > 2 || (A = -7, k && (A = wr(k, 0, w(r, 4096 + ((b[4667] << 2) + (b[4668] << 4) | 0) | 0) + 244 | 0), b[A + 28 >> 2] = 1, b[A + 32 >> 2] = 0, b[A + 8 >> 2] = r, b[A + 4 >> 2] = r, b[A >> 2] = 18664, d = b[4669], b[A + 72 >> 2] = v, b[A + 36 >> 2] = d, b[A + 48 >> 2] = 1, b[A + 52 >> 2] = 1, b[A + 40 >> 2] = -1, b[A + 44 >> 2] = 0, b[A + 60 >> 2] = 24, b[A + 24 >> 2] = 5, b[A + 12 >> 2] = 0, b[A + 16 >> 2] = 1, de(A, 4028, 0), h = A, P = gA(i), b[h + 28 >> 2] = P, A = 0)), A || (u = 0, b[n + 16 >> 2] = 0, de(k, 10016, n + 16 | 0), b[n >> 2] = b[e + 44 >> 2], de(k, 4010, n), b[e + 148 >> 2] = 1, b[e + 152 >> 2] = 1, b[e + 160 >> 2] = w(r, i) + 3e3, b[e + 128 >> 2] = -1e3, b[e + 132 >> 2] = 1105, b[e + 108 >> 2] = g, b[e + 136 >> 2] = -1e3, b[e + 140 >> 2] = -1, b[e + 120 >> 2] = -1e3, b[e + 124 >> 2] = -1e3, b[e + 164 >> 2] = -1e3, b[e + 168 >> 2] = 24, b[e + 156 >> 2] = 5e3, b[e + 14208 >> 2] = 1065353216, a[e + 14200 >> 1] = 16384, A = b[e + 144 >> 2], b[e + 172 >> 2] = (0 | A) / 100, b[e + 116 >> 2] = (0 | A) / 250, A = zA(60), b[e + 14256 >> 2] = 1, b[e + 14244 >> 2] = 1105, b[e + 14228 >> 2] = 1001, b[e + 14204 >> 2] = A << 8, b[8 + (A = e + 192 | 0) >> 2] = b[e + 144 >> 2], b[A >> 2] = 0, wr(A + 12 | 0, 0, 13992), b[e + 196 >> 2] = b[e + 108 >> 2])));
									}
									S = n + 32 | 0, o && (b[o >> 2] = u), u && (Be(s), s = 0);
								} else {
									if (s = 0, !o) break e;
									b[o >> 2] = -7;
								}
							}
							if (S = c + 16 | 0, b[f + 4 >> 2] = s, (0 | (e = b[t + 12 >> 2])) >= 0) {
								c = t + 8 | 0, s = 0, S = u = S - 16 | 0;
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
										b[c >> 2] = -1;
										break e;
									}
									if (b[u + 12 >> 2] = 8552, b[u + 12 >> 2] = b[u + 12 >> 2] + 3 & -4, s = Ae(180 + (b[u + 12 >> 2] + (w(r, 8288 + (b[4667] << 2) | 0) + (b[4668] << 5) | 0) | 0) | 0)) {
										S = o = S - 16 | 0, A = -1;
										r: {
											A: {
												if ((0 | i) <= 15999) {
													if (8e3 == (0 | i) | 12e3 == (0 | i)) break A;
													break r;
												}
												if (!(16e3 == (0 | i) | 48e3 == (0 | i)) && 24e3 != (0 | i)) break r;
											}
											if (!(r - 3 >>> 0 < 4294967294 || (b[o + 12 >> 2] = 8552, b[o + 12 >> 2] = b[o + 12 >> 2] + 3 & -4, e = wr(s, 0, 180 + (b[o + 12 >> 2] + (w(r, 8288 + (b[4667] << 2) | 0) + (b[4668] << 5) | 0) | 0) | 0), A = -3, b[o + 8 >> 2] = 8552, n = b[o + 8 >> 2] + 3 & -4, b[o + 8 >> 2] = n, b[e + 48 >> 2] = r, b[e + 8 >> 2] = r, b[e + 4 >> 2] = 88, b[e + 24 >> 2] = i, b[e + 12 >> 2] = i, b[e + 16 >> 2] = r, n = n + 88 | 0, b[e >> 2] = n, TA(e + 88 | 0)))) {
												k = e + n | 0;
												A: if (r >>> 0 <= 2) {
													if (n = -7, !k) break A;
													n = wr(k, 0, 92 + (w(r, 8288 + (b[4667] << 2) | 0) + (b[4668] << 5) | 0) | 0), b[n >> 2] = 18664, g = b[4667], b[n + 16 >> 2] = 1, b[n + 20 >> 2] = 0, b[n + 12 >> 2] = r, b[n + 8 >> 2] = r, b[n + 4 >> 2] = g, g = b[4669], b[n + 36 >> 2] = 0, b[n + 32 >> 2] = 1 == (0 | r), b[n + 28 >> 2] = 1, b[n + 24 >> 2] = g, Ze(n, 4028, 0), r = gA(i), b[n + 16 >> 2] = r, n = r ? 0 : -1;
												} else n = -1;
												n || (A = 0, b[o >> 2] = 0, Ze(k, 10016, o), b[e + 64 >> 2] = ((65535 & i) >>> 0) / 400, b[e + 60 >> 2] = 0, b[e + 44 >> 2] = 0);
											}
										}
										S = o + 16 | 0, c && (b[c >> 2] = A), A && (Be(s), s = 0);
									} else {
										if (s = 0, !c) break e;
										b[c >> 2] = -7;
									}
								}
								if (S = u + 16 | 0, b[f + 8 >> 2] = s, !((0 | (e = b[t + 8 >> 2])) < 0)) return S = t + 16 | 0, 0 | f;
							}
							r = Ae(84) + 80 | 0, b[r >> 2] = e, G(0 | r, 59508, 0), l();
						},
						function(e, r, A, i, t) {
							e |= 0, r |= 0, i |= 0, t |= 0;
							var f, n = 0, o = 0, s = 0, c = 0, u = 0, l = 0, k = 0, v = 0;
							e: if (!((0 | (A |= 0)) <= 0)) {
								if (1 != (0 | A)) {
									for (s = 1 & A, u = -2 & A; A = (n << 2) + r | 0, a[(n << 1) + r >> 1] = g[A + 2 >> 1] << 8 | g[A >> 1], A = ((o = 1 | n) << 2) + r | 0, a[(o << 1) + r >> 1] = g[A >> 1] | g[A + 2 >> 1] << 8, (0 | u) != (0 | (n = n + 2 | 0)););
									if (!s) break e;
								}
								A = (n << 2) + r | 0, a[(n << 1) + r >> 1] = g[A + 2 >> 1] << 8 | g[A >> 1];
							}
							f = o = S, s = -1, u = b[e + 4 >> 2];
							e: if (!((0 | (l = (0 | (A = b[u + 144 >> 2])) / 400 | 0)) > (0 | t))) {
								if (e = t, 5e3 != (0 | (n = b[u + 156 >> 2]))) {
									if ((e = n - 5001 | 0) >>> 0 > 8) break e;
									if ((0 | t) < (0 | (e = n >>> 0 <= 5005 ? l << e : (0 | w(A, n - 5003 | 0)) / 50 | 0))) break e;
								}
								r: {
									if (!((0 | A) == (0 | w(e, 400)) | (0 | A) == (0 | w(e, 200)) | (0 | A) == (0 | w(e, 100)))) {
										if ((0 | (n = w(e, 50))) != (0 | A) & (0 | A) != (0 | w(e, 25)) & (0 | n) != (0 | w(A, 3)) & (0 | n) != A << 2 & (0 | n) != (0 | w(A, 5)) & (0 | n) != (0 | w(A, 6))) break e;
										if ((0 | e) > 0) break r;
										break e;
									}
									if ((0 | e) <= 0) break e;
								}
								if (l = b[u + 112 >> 2], n = o - (15 + (w(l, e) << 2) & -16) | 0, S = n, !((0 | (o = w(e, l))) <= 0)) {
									if (s = 0, A = 0, o >>> 0 >= 4) for (v = -4 & o; d[n + (A << 2) >> 2] = P(a[(A << 1) + r >> 1]) * P(30517578125e-15), d[n + ((c = 1 | A) << 2) >> 2] = P(a[(c << 1) + r >> 1]) * P(30517578125e-15), d[n + ((c = 2 | A) << 2) >> 2] = P(a[(c << 1) + r >> 1]) * P(30517578125e-15), d[n + ((c = 3 | A) << 2) >> 2] = P(a[(c << 1) + r >> 1]) * P(30517578125e-15), A = A + 4 | 0, (0 | v) != (0 | (k = k + 4 | 0)););
									if (o &= 3) for (; d[n + (A << 2) >> 2] = P(a[(A << 1) + r >> 1]) * P(30517578125e-15), A = A + 1 | 0, (0 | o) != (0 | (s = s + 1 | 0)););
								}
								s = J(u, n, e, i, 3828, 16, r, t, -2, l, 1, 0);
							}
							return S = f, 0 | s;
						},
						function(e, r, A, i, t, f) {
							r |= 0, A |= 0, i |= 0, t |= 0, f |= 0;
							var n = 0;
							return n = b[(e |= 0) >> 2], r = ((e = b[e + 4 >> 2]) >> 1) + r | 0, 1 & e && (n = b[n + b[r >> 2] >> 2]), 0 | KA[0 | n](r, A, i, t, f);
						},
						function(e, r, A, i) {
							e |= 0, r |= 0, A |= 0, i |= 0;
							var t, f, n = P(0), o = 0, s = 0, c = 0, u = 0, g = 0, h = 0, m = 0, B = 0, C = P(0), Q = P(0), D = P(0), y = 0, I = 0, E = 0, z = 0, Z = 0, G = 0, N = 0, W = P(0);
							h = b[e + 8 >> 2], t = b[e + 12 >> 2], o = 5760, f = S;
							e: {
								r: {
									A: {
										if (!(!r | (0 | A) <= 0)) {
											s = b[h + 12 >> 2], o = 1;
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
											if (c = -4, (0 | (o = w(pA(r, s), o))) <= 0 | (0 | w(o, 25)) > (0 | w(s, 3))) break A;
											o = (0 | o) >= 5760 ? 5760 : o;
										}
										if ((c = b[h + 8 >> 2]) - 1 >>> 0 >= 2) break r;
										z = f - (15 + (w(o, c) << 2) & -16) | 0, c = r, s = A, r = z, S = y = (S = z) - 112 | 0;
										i: {
											t: {
												f: {
													n: {
														a: {
															o: {
																s: {
																	c: {
																		if ((g = b[h + 8 >> 2]) - 1 >>> 0 < 2) {
																			u: {
																				if ((0 | (B = b[h + 12 >> 2])) <= 15999) {
																					if (8e3 == (0 | B) | 12e3 == (0 | B)) break u;
																					break t;
																				}
																				if (!(16e3 == (0 | B) | 24e3 == (0 | B)) && 48e3 != (0 | B)) break t;
																			}
																			if ((0 | B) != b[h + 24 >> 2]) break c;
																			u: {
																				if ((0 | (A = b[h + 28 >> 2])) <= 11999) {
																					if (!A | 8e3 == (0 | A)) break u;
																					break f;
																				}
																				if (12e3 != (0 | A) && 16e3 != (0 | A)) break f;
																			}
																			if ((0 | g) != b[h + 16 >> 2]) break s;
																			if (v[h + 20 >> 2] >= 3) break o;
																			if ((A = b[h + 32 >> 2]) >>> 0 > 20 | !(1 << A & 1049601)) break a;
																			break n;
																		}
																		Cr(7963, 3680, 84), l();
																	}
																	Cr(1795, 3680, 86), l();
																}
																Cr(1733, 3680, 88), l();
															}
															Cr(8111, 3680, 89), l();
														}
														40 == (0 | A) | 60 == (0 | A) || (Cr(9280, 3680, 90), l());
													}
													n: {
														a: {
															o: {
																s: {
																	c: {
																		u: {
																			if ((0 | (A = b[h + 44 >> 2])) >= 0) {
																				if (A) break u;
																				if (A = -1, b[h + 48 >> 2] - 1 >>> 0 >= 2) break c;
																				if (!c | !s && (0 | o) % (((65535 & B) >>> 0) / 400 | 0) | 0) break n;
																				if (!s || !c) {
																					for (;;) {
																						if ((0 | (A = ee(h, 0, 0, r + (w(b[h + 8 >> 2], u) << 2) | 0, o - u | 0))) < 0) break n;
																						if (!((0 | (u = A + u | 0)) < (0 | o))) break;
																					}
																					if ((0 | o) != (0 | u)) break s;
																					break a;
																				}
																				if ((0 | s) < 0) break n;
																				if (m = 96 & (A = k[0 | c]), (0 | (I = A << 24 >> 24)) < 0 ? g = (A = A >>> 5 & 3) ? A + 1102 | 0 : 1101 : (g = 16 & A ? 1105 : 1104, 96 != (0 | m) && (g = 1101 + (A >>> 5 & 3) | 0)), B = pA(c, B), Z = k[0 | c], (0 | (s = Ne(c, s, y + 107 | 0, 0, y, y + 108 | 0))) < 0) {
																					A = s;
																					break n;
																				}
																				if (u = c + b[y + 108 >> 2] | 0, A = -2, (0 | w(s, B)) > (0 | o)) break n;
																				if (b[h + 64 >> 2] = B, b[h + 52 >> 2] = g, b[h + 56 >> 2] = (0 | I) < 0 ? 1002 : 96 == (0 | m) ? 1001 : 1e3, b[h + 48 >> 2] = 4 & Z ? 2 : 1, g = 0, s) for (A = 0;;) {
																					if ((0 | (c = ee(h, u, a[(m = (g << 1) + y | 0) >> 1], r + (w(b[h + 8 >> 2], A) << 2) | 0, o - A | 0))) < 0) {
																						A = c;
																						break n;
																					}
																					if ((0 | c) != (0 | B)) break o;
																					if (A = A + B | 0, u = a[m >> 1] + u | 0, (0 | s) == (0 | (g = g + 1 | 0))) break;
																				}
																				else A = 0;
																				if (b[h + 72 >> 2] = A, B = r, o = 0, r = 0, I = 0, !(!(G = h + 76 | 0) | !B | (0 | A) <= 0 | (0 | (g = b[h + 8 >> 2])) <= 0)) {
																					if (!((0 | (c = w(A, g))) <= 0)) {
																						if (1 != (0 | c)) for (s = -2 & c; n = (n = d[(m = (u = r << 2) + B | 0) >> 2]) > P(2) ? P(2) : n, d[m >> 2] = n < P(-2) ? P(-2) : n, n = (n = d[(u = B + (4 | u) | 0) >> 2]) > P(2) ? P(2) : n, d[u >> 2] = n < P(-2) ? P(-2) : n, r = r + 2 | 0, (0 | s) != (0 | (o = o + 2 | 0)););
																						1 & c && (n = (n = d[(r = B + (r << 2) | 0) >> 2]) > P(2) ? P(2) : n, d[r >> 2] = n < P(-2) ? P(-2) : n);
																					}
																					for (;;) {
																						for (m = (r = I << 2) + B | 0, C = d[(N = r + G | 0) >> 2], o = 0; r = m + (w(o, g) << 2) | 0, n = d[r >> 2], !((D = P(C * n)) >= P(0) || (d[r >> 2] = P(D * n) + n, (0 | (o = o + 1 | 0)) == (0 | A))););
																						for (W = d[m >> 2], r = 0;;) {
																							l: {
																								s = r, c = r;
																								b: if (!((0 | r) >= (0 | A))) {
																									for (;;) {
																										if ((n = d[m + (w(c, g) << 2) >> 2]) > P(1) | n < P(-1)) break b;
																										if ((0 | (c = c + 1 | 0)) == (0 | A)) break;
																									}
																									C = P(0);
																									break l;
																								}
																								if ((0 | A) != (0 | c)) {
																									for (u = c >> 31 & c, C = d[m + (w(c, g) << 2) >> 2], n = P(p(C)), r = c;;) {
																										if ((0 | (o = r)) <= 0) o = u;
																										else if (P(C * d[m + (w(g, r = o - 1 | 0) << 2) >> 2]) >= P(0)) continue;
																										break;
																									}
																									b: if (!((0 | A) <= (0 | (r = c)))) {
																										for (;;) {
																											if (D = d[m + (w(r, g) << 2) >> 2], !(P(C * D) >= P(0))) break b;
																											if (c = (u = (D = P(p(D))) > n) ? r : c, n = u ? D : n, (0 | A) == (0 | (r = r + 1 | 0))) break;
																										}
																										r = A;
																									}
																									if (Z = 0, Z = o ? Z : P(C * d[m >> 2]) >= P(0), n = P(P(n + P(-1)) / P(n * n)), n = P(P(n * P(2.399999914359796e-7)) + n), C = C > P(0) ? P(-n) : n, !((0 | r) <= (0 | o)) && (u = o + 1 | 0, r - o & 1 && (o = m + (w(o, g) << 2) | 0, n = d[o >> 2], d[o >> 2] = P(P(C * n) * n) + n, o = u), (0 | r) != (0 | u))) for (; u = m + (w(o, g) << 2) | 0, n = d[u >> 2], d[u >> 2] = P(P(C * n) * n) + n, u = m + (w(o + 1 | 0, g) << 2) | 0, n = d[u >> 2], d[u >> 2] = P(P(C * n) * n) + n, (0 | (o = o + 2 | 0)) != (0 | r););
																									if (!(!((0 | c) > 1 & Z) | (0 | c) <= (0 | s)) && (n = P(W - d[m >> 2]), D = P(n / P(0 | c)), o = s + 1 | 0, c - s & 1 && (n = P(n - D), s = m + (w(s, g) << 2) | 0, Q = (Q = P(n + d[s >> 2])) > P(1) ? P(1) : Q, d[s >> 2] = Q < P(-1) ? P(-1) : Q, s = o), (0 | o) != (0 | c))) for (; Q = P(n - D), o = m + (w(s, g) << 2) | 0, n = (n = P(Q + d[o >> 2])) > P(1) ? P(1) : n, d[o >> 2] = n < P(-1) ? P(-1) : n, n = P(Q - D), o = m + (w(s + 1 | 0, g) << 2) | 0, Q = (Q = P(n + d[o >> 2])) > P(1) ? P(1) : Q, d[o >> 2] = Q < P(-1) ? P(-1) : Q, (0 | (s = s + 2 | 0)) != (0 | c););
																									if ((0 | r) != (0 | A)) continue;
																								} else C = P(0);
																							}
																							break;
																						}
																						if (d[N >> 2] = C, (0 | (I = I + 1 | 0)) == (0 | g)) break;
																					}
																				}
																				break n;
																			}
																			Cr(10410, 3680, 92), l();
																		}
																		Cr(4872, 3680, 93), l();
																	}
																	Cr(7892, 3680, 95), l();
																}
																Cr(2924, 3680, 661), l();
															}
															Cr(2831, 3680, 733), l();
														}
														b[h + 72 >> 2] = o, A = o;
													}
													S = y + 112 | 0;
													break i;
												}
												Cr(9772, 3680, 87), l();
											}
											Cr(9663, 3680, 85), l();
										}
										if (c = A, !((0 | A) <= 0 || (0 | (r = w(b[h + 8 >> 2], c))) <= 0)) {
											if (o = 0, 1 != (0 | r)) for (h = -2 & r, A = 0; u = (o << 1) + t | 0, n = NA((n = (n = P(d[(o << 2) + z >> 2] * P(32768))) > P(-32768) ? n : P(-32768)) < P(32767) ? n : P(32767)), s = P(p(n)) < P(2147483648) ? ~~n : -2147483648, a[u >> 1] = s, u = ((s = 1 | o) << 1) + t | 0, n = NA((n = (n = P(d[(s << 2) + z >> 2] * P(32768))) > P(-32768) ? n : P(-32768)) < P(32767) ? n : P(32767)), s = P(p(n)) < P(2147483648) ? ~~n : -2147483648, a[u >> 1] = s, o = o + 2 | 0, (0 | h) != (0 | (A = A + 2 | 0)););
											1 & r && (A = (o << 1) + t | 0, n = NA((n = (n = P(d[(o << 2) + z >> 2] * P(32768))) > P(-32768) ? n : P(-32768)) < P(32767) ? n : P(32767)), r = P(p(n)) < P(2147483648) ? ~~n : -2147483648, a[A >> 1] = r);
										}
									}
									S = f;
									break e;
								}
								Cr(7963, 3680, 819), l();
							}
							e: if (!((0 | (r = w(c, b[e >> 2]))) <= 0)) {
								if (e = b[e + 12 >> 2], 1 != (0 | r)) {
									for (A = 1 & r, r &= -2; s = e + (E << 1) | 0, a[(o = (E << 2) + i | 0) >> 1] = k[0 | s], a[o + 2 >> 1] = k[s + 1 | 0], s = ((o = 1 | E) << 2) + i | 0, o = e + (o << 1) | 0, a[s >> 1] = k[0 | o], a[s + 2 >> 1] = k[o + 1 | 0], (0 | r) != (0 | (E = E + 2 | 0)););
									if (!A) break e;
								}
								e = e + (E << 1) | 0, a[(r = (E << 2) + i | 0) >> 1] = k[0 | e], a[r + 2 >> 1] = k[e + 1 | 0];
							}
							return 0 | c;
						},
						function(e, r, A, i, t) {
							r |= 0, A |= 0, i |= 0, t |= 0;
							var f = 0;
							return f = b[(e |= 0) >> 2], r = ((e = b[e + 4 >> 2]) >> 1) + r | 0, 1 & e && (f = b[f + b[r >> 2] >> 2]), 0 | KA[0 | f](r, A, i, t);
						},
						function(e, r, A) {
							r |= 0, A |= 0;
							var i, t, f, n = 0, o = 0, s = 0;
							S = f = S - 16 | 0, t = b[4 + (e |= 0) >> 2], b[f >> 2] = A, S = i = S - 208 | 0, b[i + 204 >> 2] = f, e = t + b[t >> 2] | 0, A = -5;
							e: {
								r: {
									A: {
										i: {
											t: {
												f: {
													n: {
														a: {
															o: {
																s: {
																	c: {
																		u: {
																			l: {
																				b: {
																					k: {
																						g: {
																							v: {
																								d: {
																									h: {
																										w: {
																											P: {
																												p: {
																													m: {
																														B: {
																															C: switch (r - 4e3 | 0) {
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
																																		case 9: break t;
																																	}
																																	switch (r - 11002 | 0) {
																																		case 17: break m;
																																		case 16: break B;
																																		case 0: break f;
																																		default: break e;
																																	}
																																case 0:
																																	if (e = b[i + 204 >> 2], b[i + 204 >> 2] = e + 4, A = -1, (r = (e = b[e >> 2]) - 2048 | 0) >>> 0 > 3 | 2 == (0 | r) | !b[t + 14256 >> 2] & (0 | e) != b[t + 108 >> 2]) break e;
																																	b[t + 108 >> 2] = e, b[t + 196 >> 2] = e, A = 0;
																																	break e;
																																case 1:
																																	if (e = b[i + 204 >> 2], b[i + 204 >> 2] = e + 4, !(e = b[e >> 2])) {
																																		A = -1;
																																		break e;
																																	}
																																	b[e >> 2] = b[t + 108 >> 2], A = 0;
																																	break e;
																																case 2:
																																	if (e = b[i + 204 >> 2], b[i + 204 >> 2] = e + 4, -1e3 != (0 | (e = b[e >> 2]))) {
																																		if (A = -1, r = e, -1 != (0 | e)) {
																																			if ((0 | e) <= 0) break e;
																																			r = 500, e >>> 0 < 501 || (r = (0 | e) < (0 | (r = w(b[t + 112 >> 2], 3e5))) ? e : r);
																																		}
																																	} else r = e;
																																	b[t + 164 >> 2] = r, A = 0;
																																	break e;
																																case 3:
																																	if (e = b[i + 204 >> 2], b[i + 204 >> 2] = e + 4, !(e = b[e >> 2])) {
																																		A = -1;
																																		break e;
																																	}
																																	(r = b[t + 14240 >> 2]) || (r = b[t + 144 >> 2] / 400 | 0);
																																	Q: if (-1 == (0 | (A = b[t + 164 >> 2]))) A = (0 | w(b[t + 144 >> 2], 10208)) / (0 | r) | 0;
																																	else {
																																		if (-1e3 != (0 | A)) break Q;
																																		A = b[t + 144 >> 2], A = w(A, b[t + 112 >> 2]) + ((0 | w(A, 60)) / (0 | r) | 0) | 0;
																																	}
																																	b[e >> 2] = A, A = 0;
																																	break e;
																																case 22:
																																	e = b[i + 204 >> 2], b[i + 204 >> 2] = e + 4;
																																	Q: {
																																		if ((0 | (e = b[e >> 2])) > 0) {
																																			if (A = -1, (0 | e) <= b[t + 112 >> 2]) break Q;
																																			break e;
																																		}
																																		if (A = -1, -1e3 != (0 | e)) break e;
																																	}
																																	b[t + 120 >> 2] = e, A = 0;
																																	break e;
																																case 23:
																																	if (e = b[i + 204 >> 2], b[i + 204 >> 2] = e + 4, !(e = b[e >> 2])) {
																																		A = -1;
																																		break e;
																																	}
																																	b[e >> 2] = b[t + 120 >> 2], A = 0;
																																	break e;
																																case 4:
																																	if (e = b[i + 204 >> 2], b[i + 204 >> 2] = e + 4, A = -1, (e = b[e >> 2]) - 1106 >>> 0 < 4294967291) break e;
																																	switch (b[t + 132 >> 2] = e, e - 1101 | 0) {
																																		case 0:
																																			b[t + 20 >> 2] = 8e3, A = 0;
																																			break e;
																																		case 1:
																																			b[t + 20 >> 2] = 12e3, A = 0;
																																			break e;
																																	}
																																	b[t + 20 >> 2] = 16e3, A = 0;
																																	break e;
																																case 5:
																																	if (e = b[i + 204 >> 2], b[i + 204 >> 2] = e + 4, !(e = b[e >> 2])) {
																																		A = -1;
																																		break e;
																																	}
																																	b[e >> 2] = b[t + 132 >> 2], A = 0;
																																	break e;
																																case 8:
																																	if (e = b[i + 204 >> 2], b[i + 204 >> 2] = e + 4, (r = (e = b[e >> 2]) - 1101 | 0) >>> 0 >= 5 && (A = -1, -1e3 != (0 | e))) break e;
																																	switch (b[t + 128 >> 2] = e, 0 | r) {
																																		case 0:
																																			b[t + 20 >> 2] = 8e3, A = 0;
																																			break e;
																																		case 1:
																																			b[t + 20 >> 2] = 12e3, A = 0;
																																			break e;
																																	}
																																	b[t + 20 >> 2] = 16e3, A = 0;
																																	break e;
																																case 9:
																																	if (e = b[i + 204 >> 2], b[i + 204 >> 2] = e + 4, !(e = b[e >> 2])) {
																																		A = -1;
																																		break e;
																																	}
																																	b[e >> 2] = b[t + 14244 >> 2], A = 0;
																																	break e;
																																case 16:
																																	if (e = b[i + 204 >> 2], b[i + 204 >> 2] = e + 4, A = -1, (e = b[e >> 2]) >>> 0 > 1) break e;
																																	b[t + 184 >> 2] = e, A = 0;
																																	break e;
																																case 17:
																																	if (e = b[i + 204 >> 2], b[i + 204 >> 2] = e + 4, !(e = b[e >> 2])) {
																																		A = -1;
																																		break e;
																																	}
																																	b[e >> 2] = b[t + 184 >> 2], A = 0;
																																	break e;
																																case 10:
																																	if (r = b[i + 204 >> 2], b[i + 204 >> 2] = r + 4, A = -1, (r = b[r >> 2]) >>> 0 > 10) break e;
																																	b[t + 44 >> 2] = r, b[i >> 2] = r, de(e, 4010, i), A = 0;
																																	break e;
																																case 11:
																																	if (e = b[i + 204 >> 2], b[i + 204 >> 2] = e + 4, !(e = b[e >> 2])) {
																																		A = -1;
																																		break e;
																																	}
																																	b[e >> 2] = b[t + 44 >> 2], A = 0;
																																	break e;
																																case 12:
																																	if (e = b[i + 204 >> 2], b[i + 204 >> 2] = e + 4, A = -1, (e = b[e >> 2]) >>> 0 > 2) break e;
																																	b[t + 188 >> 2] = e, A = 0, b[t + 48 >> 2] = !!(0 | e);
																																	break e;
																																case 13:
																																	if (e = b[i + 204 >> 2], b[i + 204 >> 2] = e + 4, !(e = b[e >> 2])) {
																																		A = -1;
																																		break e;
																																	}
																																	b[e >> 2] = b[t + 188 >> 2], A = 0;
																																	break e;
																																case 14:
																																	if (r = b[i + 204 >> 2], b[i + 204 >> 2] = r + 4, A = -1, (r = b[r >> 2]) >>> 0 > 100) break e;
																																	b[t + 40 >> 2] = r, b[i + 16 >> 2] = r, de(e, 4014, i + 16 | 0), A = 0;
																																	break e;
																																case 15:
																																	if (e = b[i + 204 >> 2], b[i + 204 >> 2] = e + 4, !(e = b[e >> 2])) {
																																		A = -1;
																																		break e;
																																	}
																																	b[e >> 2] = b[t + 40 >> 2], A = 0;
																																	break e;
																																case 6:
																																	if (e = b[i + 204 >> 2], b[i + 204 >> 2] = e + 4, A = -1, (e = b[e >> 2]) >>> 0 > 1) break e;
																																	b[t + 148 >> 2] = e, b[t + 60 >> 2] = 1 - e, A = 0;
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
																																case 40: break l;
																																case 37: break b;
																																case 36: break k;
																																case 31: break g;
																																case 29: break v;
																																case 27: break d;
																																case 25: break h;
																																case 24: break w;
																																case 21: break P;
																																case 20: break p;
																																case 7: break C;
																																case 49: break A;
																																case 28: break n;
																																case 47: break a;
																																case 46: break o;
																															}
																															if (e = b[i + 204 >> 2], b[i + 204 >> 2] = e + 4, !(e = b[e >> 2])) {
																																A = -1;
																																break e;
																															}
																															b[e >> 2] = b[t + 148 >> 2], A = 0;
																															break e;
																														}
																														if (e = b[i + 204 >> 2], b[i + 204 >> 2] = e + 4, A = -1, (e = b[e >> 2]) - 101 >>> 0 < 4294967194) break e;
																														b[t + 140 >> 2] = e, A = 0;
																														break e;
																													}
																													if (e = b[i + 204 >> 2], b[i + 204 >> 2] = e + 4, !(e = b[e >> 2])) {
																														A = -1;
																														break e;
																													}
																													b[e >> 2] = b[t + 140 >> 2], A = 0;
																													break e;
																												}
																												if (e = b[i + 204 >> 2], b[i + 204 >> 2] = e + 4, A = -1, (e = b[e >> 2]) >>> 0 > 1) break e;
																												b[t + 152 >> 2] = e, A = 0;
																												break e;
																											}
																											if (e = b[i + 204 >> 2], b[i + 204 >> 2] = e + 4, !(e = b[e >> 2])) {
																												A = -1;
																												break e;
																											}
																											b[e >> 2] = b[t + 152 >> 2], A = 0;
																											break e;
																										}
																										if (e = b[i + 204 >> 2], b[i + 204 >> 2] = e + 4, (e = b[e >> 2]) - 3001 >>> 0 >= 2 && (A = -1, -1e3 != (0 | e))) break e;
																										b[t + 124 >> 2] = e, A = 0;
																										break e;
																									}
																									if (e = b[i + 204 >> 2], b[i + 204 >> 2] = e + 4, !(e = b[e >> 2])) {
																										A = -1;
																										break e;
																									}
																									b[e >> 2] = b[t + 124 >> 2], A = 0;
																									break e;
																								}
																								if (e = b[i + 204 >> 2], b[i + 204 >> 2] = e + 4, !(e = b[e >> 2])) {
																									A = -1;
																									break e;
																								}
																								if (r = b[t + 144 >> 2] / 400 | 0, b[e >> 2] = r, A = 0, 2051 == b[t + 108 >> 2]) break e;
																								b[e >> 2] = r + b[t + 116 >> 2];
																								break e;
																							}
																							if (e = b[i + 204 >> 2], b[i + 204 >> 2] = e + 4, !(e = b[e >> 2])) {
																								A = -1;
																								break e;
																							}
																							b[e >> 2] = b[t + 144 >> 2], A = 0;
																							break e;
																						}
																						if (e = b[i + 204 >> 2], b[i + 204 >> 2] = e + 4, !(e = b[e >> 2])) {
																							A = -1;
																							break e;
																						}
																						b[e >> 2] = b[t + 18140 >> 2], A = 0;
																						break e;
																					}
																					if (e = b[i + 204 >> 2], b[i + 204 >> 2] = e + 4, A = -1, (e = b[e >> 2]) - 25 >>> 0 < 4294967279) break e;
																					b[t + 168 >> 2] = e, A = 0;
																					break e;
																				}
																				if (e = b[i + 204 >> 2], b[i + 204 >> 2] = e + 4, !(e = b[e >> 2])) {
																					A = -1;
																					break e;
																				}
																				b[e >> 2] = b[t + 168 >> 2], A = 0;
																				break e;
																			}
																			if (e = b[i + 204 >> 2], b[i + 204 >> 2] = e + 4, A = -1, (e = b[e >> 2]) - 5010 >>> 0 < 4294967286) break e;
																			b[t + 156 >> 2] = e, A = 0;
																			break e;
																		}
																		if (e = b[i + 204 >> 2], b[i + 204 >> 2] = e + 4, !(e = b[e >> 2])) {
																			A = -1;
																			break e;
																		}
																		b[e >> 2] = b[t + 156 >> 2], A = 0;
																		break e;
																	}
																	if (e = b[i + 204 >> 2], b[i + 204 >> 2] = e + 4, A = -1, (e = b[e >> 2]) >>> 0 > 1) break e;
																	b[t + 76 >> 2] = e, A = 0;
																	break e;
																}
																if (e = b[i + 204 >> 2], b[i + 204 >> 2] = e + 4, !(e = b[e >> 2])) {
																	A = -1;
																	break e;
																}
																b[e >> 2] = b[t + 76 >> 2], A = 0;
																break e;
															}
															if (r = b[i + 204 >> 2], b[i + 204 >> 2] = r + 4, A = -1, (r = b[r >> 2]) >>> 0 > 1) break e;
															b[i + 32 >> 2] = r, de(e, 4046, i + 32 | 0), A = 0;
															break e;
														}
														if (r = b[i + 204 >> 2], b[i + 204 >> 2] = r + 4, !(r = b[r >> 2])) {
															A = -1;
															break e;
														}
														b[i + 48 >> 2] = r, de(e, 4047, i + 48 | 0), A = 0;
														break e;
													}
													r = b[t + 4 >> 2], xA(t + 192 | 0), A = 0, wr(t + 14196 | 0, 0, 3948), de(e, 4028, 0), Mr(r + t | 0, b[t + 180 >> 2], i + 104 | 0), b[t + 14256 >> 2] = 1, b[t + 14208 >> 2] = 1065353216, a[t + 14200 >> 1] = 16384, b[t + 14244 >> 2] = 1105, b[t + 14228 >> 2] = 1001, b[t + 14196 >> 2] = b[t + 112 >> 2], o = t, s = zA(60) << 8, b[o + 14204 >> 2] = s;
													break e;
												}
												if (e = b[i + 204 >> 2], b[i + 204 >> 2] = e + 4, (e = b[e >> 2]) - 1e3 >>> 0 >= 3 && (A = -1, -1e3 != (0 | e))) break e;
												b[t + 136 >> 2] = e, A = 0;
												break e;
											}
											r = b[i + 204 >> 2], b[i + 204 >> 2] = r + 4, r = b[r >> 2], b[t + 176 >> 2] = r, b[i + 64 >> 2] = r, A = de(e, 10024, i - -64 | 0);
											break e;
										}
										r = b[i + 204 >> 2], b[i + 204 >> 2] = r + 4, r = b[r >> 2], b[t + 14260 >> 2] = r, b[i + 80 >> 2] = r, A = de(e, 10026, i + 80 | 0);
										break e;
									}
									if (e = b[i + 204 >> 2], b[i + 204 >> 2] = e + 4, !(e = b[e >> 2])) {
										A = -1;
										break e;
									}
									if (!(!b[t + 56 >> 2] | 1e3 != (-2 & b[t + 14232 >> 2]))) {
										if (r = t + b[t + 4 >> 2] | 0, n = b[r + 6084 >> 2], b[e >> 2] = (0 | n) > 9, A = 0, b[r + 20212 >> 2] | 2 != b[t + 12 >> 2] | (0 | n) < 10) break e;
										b[e >> 2] = b[r + 16148 >> 2] > 9;
										break e;
									}
									if (b[t + 184 >> 2]) {
										b[e >> 2] = b[t + 18128 >> 2] > 399, A = 0;
										break e;
									}
									A = 0, b[e >> 2] = 0;
									break e;
								}
								r = b[i + 204 >> 2], b[i + 204 >> 2] = r + 4, (r = b[r >> 2]) ? (b[i + 96 >> 2] = r, A = de(e, 10015, i + 96 | 0)) : A = -1;
							}
							return S = i + 208 | 0, S = f + 16 | 0, 0 | A;
						},
						function(e, r, A, i) {
							r |= 0, A |= 0, i |= 0;
							var t = 0;
							return t = b[(e |= 0) >> 2], r = ((e = b[e + 4 >> 2]) >> 1) + r | 0, 1 & e && (t = b[t + b[r >> 2] >> 2]), 0 | KA[0 | t](r, A, i);
						},
						function(e, r, A) {
							var i, t, f, n;
							r |= 0, A |= 0, S = t = S - 16 | 0, i = b[8 + (e |= 0) >> 2], b[t >> 2] = A, S = e = S - 48 | 0, n = b[i + 4 >> 2], A = b[i >> 2], b[e + 44 >> 2] = t, f = A + i | 0, A = -5;
							e: {
								r: switch (r - 4009 | 0) {
									case 0:
										if (r = b[e + 44 >> 2], b[e + 44 >> 2] = r + 4, !(r = b[r >> 2])) {
											A = -1;
											break e;
										}
										b[r >> 2] = b[i + 52 >> 2], A = 0;
										break e;
									case 22:
										if (r = b[e + 44 >> 2], b[e + 44 >> 2] = r + 4, !(r = b[r >> 2])) {
											A = -1;
											break e;
										}
										b[r >> 2] = b[i + 84 >> 2], A = 0;
										break e;
									case 19:
										b[i + 48 >> 2] = 0, b[i + 52 >> 2] = 0, b[i + 80 >> 2] = 0, b[i + 84 >> 2] = 0, b[i + 72 >> 2] = 0, b[i + 76 >> 2] = 0, b[(r = i - -64 | 0) >> 2] = 0, b[r + 4 >> 2] = 0, b[i + 56 >> 2] = 0, b[i + 60 >> 2] = 0, A = 0, Ze(f, 4028, 0), TA(i + n | 0), b[i + 48 >> 2] = b[i + 8 >> 2], b[r >> 2] = b[i + 12 >> 2] / 400;
										break e;
									case 20:
										if (r = b[e + 44 >> 2], b[e + 44 >> 2] = r + 4, !(r = b[r >> 2])) {
											A = -1;
											break e;
										}
										b[r >> 2] = b[i + 12 >> 2], A = 0;
										break e;
									case 24:
										if (r = b[e + 44 >> 2], b[e + 44 >> 2] = r + 4, !(r = b[r >> 2])) {
											A = -1;
											break e;
										}
										if (1002 == b[i + 60 >> 2]) {
											b[e >> 2] = r, A = Ze(f, 4033, e);
											break e;
										}
										b[r >> 2] = b[i + 36 >> 2], A = 0;
										break e;
									case 36:
										if (r = b[e + 44 >> 2], b[e + 44 >> 2] = r + 4, !(r = b[r >> 2])) {
											A = -1;
											break e;
										}
										b[r >> 2] = b[i + 40 >> 2], A = 0;
										break e;
									case 25:
										if (r = b[e + 44 >> 2], b[e + 44 >> 2] = r + 4, A = -1, (r = b[r >> 2]) - 32768 >>> 0 < 4294901760) break e;
										b[i + 40 >> 2] = r, A = 0;
										break e;
									case 30:
										if (r = b[e + 44 >> 2], b[e + 44 >> 2] = r + 4, !(r = b[r >> 2])) {
											A = -1;
											break e;
										}
										b[r >> 2] = b[i + 72 >> 2], A = 0;
										break e;
									case 37:
										if (r = b[e + 44 >> 2], b[e + 44 >> 2] = r + 4, A = -1, (r = b[r >> 2]) >>> 0 > 1) break e;
										b[e + 16 >> 2] = r, A = Ze(f, 4046, e + 16 | 0);
										break e;
									case 38: break r;
									default: break e;
								}
								r = b[e + 44 >> 2], b[e + 44 >> 2] = r + 4, (r = b[r >> 2]) ? (b[e + 32 >> 2] = r, A = Ze(f, 4047, e + 32 | 0)) : A = -1;
							}
							return S = e + 48 | 0, S = t + 16 | 0, 0 | A;
						},
						function(e, r) {
							r |= 0, KA[0 | (e |= 0)](r);
						},
						HA,
						lr,
						function(e) {
							return 0 | R(b[60 + (e |= 0) >> 2]);
						},
						function(e, r, A) {
							r |= 0, A |= 0;
							var i, t = 0, f = 0, n = 0, a = 0, o = 0, s = 0;
							S = i = S - 32 | 0, t = b[28 + (e |= 0) >> 2], b[i + 16 >> 2] = t, f = b[e + 20 >> 2], b[i + 28 >> 2] = A, b[i + 24 >> 2] = r, r = f - t | 0, b[i + 20 >> 2] = r, f = r + A | 0, o = 2, r = i + 16 | 0;
							e: {
								for (;;) {
									r: {
										A: {
											(t = 0 | j(b[e + 60 >> 2], 0 | r, 0 | o, i + 12 | 0)) ? (b[14984] = t, t = -1) : t = 0;
											i: {
												if (!t) {
													if ((0 | (n = b[i + 12 >> 2])) == (0 | f)) break i;
													if ((0 | n) >= 0) break A;
													break r;
												}
												if (-1 != (0 | f)) break r;
											}
											r = b[e + 44 >> 2], b[e + 28 >> 2] = r, b[e + 20 >> 2] = r, b[e + 16 >> 2] = r + b[e + 48 >> 2], e = A;
											break e;
										}
										a = n - ((s = (a = b[r + 4 >> 2]) >>> 0 < n >>> 0) ? a : 0) | 0, b[(t = (s << 3) + r | 0) >> 2] = a + b[t >> 2], b[(r = (s ? 12 : 4) + r | 0) >> 2] = b[r >> 2] - a, f = f - n | 0, o = o - s | 0, r = t;
										continue;
									}
									break;
								}
								b[e + 28 >> 2] = 0, b[e + 16 >> 2] = 0, b[e + 20 >> 2] = 0, b[e >> 2] = 32 | b[e >> 2], e = 0, 2 != (0 | o) && (e = A - b[r + 4 >> 2] | 0);
							}
							return S = i + 32 | 0, 0 | e;
						},
						function(e, r, A, i) {
							var t;
							return r |= 0, A |= 0, i |= 0, S = t = S - 16 | 0, (e = 0 | F(b[60 + (e |= 0) >> 2], 0 | r, 0 | A, 255 & i, t + 8 | 0)) ? (b[14984] = e, e = -1) : e = 0, S = t + 16 | 0, O = e ? -1 : b[t + 12 >> 2], 0 | (e ? -1 : b[t + 8 >> 2]);
						},
						function(e) {
							return 0 | (e |= 0);
						},
						OA,
						UA,
						UA,
						function(e, r, A) {
							return 0 | uA(e |= 0, r |= 0, 0);
						},
						OA,
						function(e, r, A) {
							e |= 0, A |= 0;
							var i, t = 0, f = 0, n = 0, a = 0;
							S = i = S + -64 | 0;
							e: if (uA(r |= 0, 59424, 0)) b[A >> 2] = 0, f = 1;
							else if (24 & k[e + 8 | 0] ? t = uA(e, r, 1) : r && (n = pr(r, 59156)) && (t = uA(e, r, !!(24 & b[n + 8 >> 2]))), t) {
								if (f = 1, !(e = b[A >> 2])) break e;
								b[A >> 2] = b[e >> 2];
							} else if (r && (r = pr(r, 59204)) && ((t = b[A >> 2]) && (a = b[t >> 2], b[A >> 2] = a), !((t = b[r + 8 >> 2]) & (-1 ^ (n = b[e + 8 >> 2])) & 7 | n & (-1 ^ t) & 96 || (f = 1, uA(t = b[e + 12 >> 2], e = b[r + 12 >> 2], 0))))) {
								if (uA(t, 59412, 0)) {
									if (!e) break e;
									f = !pr(e, 59256);
								} else if (f = 0, t) if (r = pr(t, 59204)) {
									if (!(1 & n)) break e;
									r: {
										A: {
											for (;;) {
												if (!e) break A;
												if (!(e = pr(e, 59204))) break A;
												if (n = b[r + 8 >> 2], b[e + 8 >> 2] & (-1 ^ n)) break A;
												if (t = b[r + 12 >> 2], r = 1, uA(t, e = b[e + 12 >> 2], 0)) break r;
												if (!(1 & n) | !t) break A;
												if (!(r = pr(t, 59204))) break;
											}
											(r = pr(t, 59316)) && (f = EA(r, e));
										}
										r = f;
									}
									f = r;
								} else if (r = pr(t, 59316)) {
									if (!(1 & n)) break e;
									f = EA(r, e);
								} else !(r = pr(t, 59108)) | !e || (e = pr(e, 59108)) && (wr(i + 12 | 0, 0, 52), b[i + 56 >> 2] = 1, b[i + 20 >> 2] = -1, b[i + 16 >> 2] = r, b[i + 8 >> 2] = e, KA[b[b[e >> 2] + 28 >> 2]](e, i + 8 | 0, a, 1), e = b[i + 32 >> 2], !b[A >> 2] | 1 != (0 | e) || (b[A >> 2] = b[i + 24 >> 2]), f = 1 == (0 | e));
							}
							return S = i - -64 | 0, 0 | f;
						},
						OA,
						function(e, r, A) {
							A |= 0;
							var i, t = 0;
							return S = i = S + -64 | 0, t = 1, uA(e |= 0, r |= 0, 0) || (t = 0, r && (t = 0, (r = pr(r, 59108)) && (wr(i + 12 | 0, 0, 52), b[i + 56 >> 2] = 1, b[i + 20 >> 2] = -1, b[i + 16 >> 2] = e, b[i + 8 >> 2] = r, KA[b[b[r >> 2] + 28 >> 2]](r, i + 8 | 0, b[A >> 2], 1), 1 == (0 | (e = b[i + 32 >> 2])) && (b[A >> 2] = b[i + 24 >> 2]), t = 1 == (0 | e)))), S = i - -64 | 0, 0 | (e = t);
						},
						function(e, r, A, i, t, f) {
							A |= 0, i |= 0, t |= 0, f |= 0, uA(e |= 0, b[8 + (r |= 0) >> 2], f) && eA(r, A, i, t);
						},
						function(e, r, A, i, t) {
							if (A |= 0, i |= 0, t |= 0, uA(e |= 0, b[8 + (r |= 0) >> 2], t)) 1 == b[r + 28 >> 2] | b[r + 4 >> 2] != (0 | A) || (b[r + 28 >> 2] = i);
							else e: if (uA(e, b[r >> 2], t)) {
								if (!(b[r + 16 >> 2] != (0 | A) & b[r + 20 >> 2] != (0 | A))) {
									if (1 != (0 | i)) break e;
									b[r + 32 >> 2] = 1;
									return;
								}
								b[r + 20 >> 2] = A, b[r + 32 >> 2] = i, b[r + 40 >> 2] = b[r + 40 >> 2] + 1, 1 != b[r + 36 >> 2] | 2 != b[r + 24 >> 2] || (n[r + 54 | 0] = 1), b[r + 44 >> 2] = 4;
							}
						},
						function(e, r, A, i) {
							A |= 0, i |= 0, uA(e |= 0, b[8 + (r |= 0) >> 2], 0) && wA(r, A, i);
						},
						OA,
						function(e, r, A, i, t, f) {
							A |= 0, i |= 0, t |= 0, f |= 0, uA(e |= 0, b[8 + (r |= 0) >> 2], f) ? eA(r, A, i, t) : (e = b[e + 8 >> 2], KA[b[b[e >> 2] + 20 >> 2]](e, r, A, i, t, f));
						},
						function(e, r, A, i, t) {
							if (A |= 0, i |= 0, t |= 0, uA(e |= 0, b[8 + (r |= 0) >> 2], t)) 1 == b[r + 28 >> 2] | b[r + 4 >> 2] != (0 | A) || (b[r + 28 >> 2] = i);
							else e: {
								if (uA(e, b[r >> 2], t)) {
									if (!(b[r + 16 >> 2] != (0 | A) & b[r + 20 >> 2] != (0 | A))) {
										if (1 != (0 | i)) break e;
										b[r + 32 >> 2] = 1;
										return;
									}
									b[r + 32 >> 2] = i;
									r: if (4 != b[r + 44 >> 2]) {
										if (a[r + 52 >> 1] = 0, e = b[e + 8 >> 2], KA[b[b[e >> 2] + 20 >> 2]](e, r, A, A, 1, t), k[r + 53 | 0]) {
											if (b[r + 44 >> 2] = 3, !k[r + 52 | 0]) break r;
											break e;
										}
										b[r + 44 >> 2] = 4;
									}
									if (b[r + 20 >> 2] = A, b[r + 40 >> 2] = b[r + 40 >> 2] + 1, 1 != b[r + 36 >> 2] | 2 != b[r + 24 >> 2]) break e;
									n[r + 54 | 0] = 1;
									return;
								}
								e = b[e + 8 >> 2], KA[b[b[e >> 2] + 24 >> 2]](e, r, A, i, t);
							}
						},
						function(e, r, A, i) {
							A |= 0, i |= 0, uA(e |= 0, b[8 + (r |= 0) >> 2], 0) ? wA(r, A, i) : (e = b[e + 8 >> 2], KA[b[b[e >> 2] + 28 >> 2]](e, r, A, i));
						}
					], JA.set = function(e, r) {
						this[e] = r;
					}, JA.get = function(e) {
						return this[e];
					}, JA);
					function qA() {
						return f.byteLength / 65536 | 0;
					}
					return {
						v: function() {
							b[15109] = 2, b[15110] = 0, Ur(), b[15110] = b[15111], b[15111] = 60436, b[15112] = 16, b[15113] = 0, lr(), b[15113] = b[15111], b[15111] = 60448;
						},
						w: function(e) {
							return 0 | ((e |= 0) - 1 >>> 0 < 4294967288 ? 1853 : b[11872 - (e << 2) >> 2]);
						},
						x: Ae,
						y: Be,
						z: KA,
						A: function(e) {
							var r, A = 0, i = 0;
							r = b[4 + (e |= 0) >> 2];
							e: {
								if (3 & (e = r)) for (;;) {
									if (!k[0 | e]) break e;
									if (!(3 & (e = e + 1 | 0))) break;
								}
								for (; A = e, e = e + 4 | 0, !(~(i = b[A >> 2]) & i - 16843009 & -2139062144););
								for (; A = (e = A) + 1 | 0, k[0 | e];);
							}
							return 0 | (e = (A = Ae(e = 1 + (e - r | 0) | 0)) ? Ke(A, r, e) : 0);
						},
						B: function() {
							var e = 0;
							if (e = b[15111]) for (; KA[b[e >> 2]](), e = b[e + 4 >> 2];);
						},
						C: function(e) {
							return (e |= 0) ? 0 | !!(0 | pr(e, 59204)) : 0;
						},
						D: function(e, r, A, i, t) {
							return r |= 0, A |= 0, i |= 0, t |= 0, 0 | KA[0 | (e |= 0)](r, A, i, t);
						}
					};
				}(e);
			}(e);
		}
		Object.assign(r, a), a = null, r.wasmBinary && (g = r.wasmBinary), r.noExitRuntime;
		var P = Error;
		g = [];
		var p, m, B, C, Q, D, y, I, E, z = !1;
		function Z() {
			var e = p.buffer;
			r.HEAP8 = m = new Int8Array(e), r.HEAP16 = C = new Int16Array(e), r.HEAP32 = D = new Int32Array(e), r.HEAPU8 = B = new Uint8Array(e), r.HEAPU16 = Q = new Uint16Array(e), r.HEAPU32 = y = new Uint32Array(e), r.HEAPF32 = I = new Float32Array(e), r.HEAPF64 = E = new Float64Array(e);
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
		var H = 0, L = null, j = null;
		function R(e) {
			throw r.onAbort && r.onAbort(e), d(e = "Aborted(" + e + ")"), z = !0, e = new P(e + ". Build with -sASSERTIONS for more info."), t(e), e;
		}
		var V, X, x = "data:application/octet-stream;base64,", Y = "opusscript_native_nasm.wasm";
		if (!Y.startsWith(x)) {
			var S = Y;
			Y = r.locateFile ? r.locateFile(S, l) : l + S;
		}
		function O(e) {
			for (; 0 < e.length;) e.shift()(r);
		}
		function U(e) {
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
			for (var r = ""; B[e];) r += K[B[e++]];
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
		var te = void 0;
		function fe(e) {
			throw new te(e);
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
			var t = Array(r.length), f = [], n = 0;
			r.forEach((e, r) => {
				$.hasOwnProperty(e) ? t[r] = $[e] : (f.push(e), _.hasOwnProperty(e) || (_[e] = []), _[e].push(() => {
					t[r] = $[e], ++n === f.length && i(t);
				}));
			}), 0 === f.length && i(t);
		}
		function se(e, r, A = {}) {
			if (!("argPackAdvance" in r)) throw new TypeError("registerType registeredInstance requires argPackAdvance");
			var i = r.name;
			if (e || fe("type \"" + i + "\" must have a positive integer typeid pointer"), $.hasOwnProperty(e)) {
				if (A.ja) return;
				fe("Cannot register type '" + i + "' twice");
			}
			$[e] = r, delete ee[e], _.hasOwnProperty(e) && (r = _[e], delete _[e], r.forEach((e) => e()));
		}
		function ce(e) {
			fe(e.C.H.F.name + " instance already deleted");
		}
		var ue = !1;
		function le() {}
		function be(e) {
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
		var he = void 0, we = {};
		function Pe(e, r) {
			return r.H && r.G || ae("makeClassHandle requires ptr and ptrType"), !!r.K != !!r.J && ae("Both smartPtrType and smartPtr must be specified"), r.count = { value: 1 }, pe(Object.create(e, { C: { value: r } }));
		}
		function pe(e) {
			return "undefined" == typeof FinalizationRegistry ? (pe = (e) => e, e) : (ue = new FinalizationRegistry((e) => {
				be(e.C);
			}), le = (e) => {
				ue.unregister(e);
			}, (pe = (e) => {
				var r = e.C;
				return r.J && ue.register(e, { C: r }, e), e;
			})(e));
		}
		function me() {}
		function Be(e, r, A) {
			if (void 0 === e[r].I) {
				var i = e[r];
				e[r] = function() {
					return e[r].I.hasOwnProperty(arguments.length) || fe("Function '" + A + "' called with an invalid number of arguments (" + arguments.length + ") - expects one of (" + e[r].I + ")!"), e[r].I[arguments.length].apply(this, arguments);
				}, e[r].I = [], e[r].I[i.R] = i;
			}
		}
		function Ce(e, r, A, i, t, f, n, a) {
			this.name = e, this.constructor = r, this.T = A, this.P = i, this.M = t, this.ha = f, this.V = n, this.ga = a, this.la = [];
		}
		function Qe(e, r, A) {
			for (; r !== A;) r.V || fe("Expected null or instance of " + A.name + ", got an instance of " + r.name), e = r.V(e), r = r.M;
			return e;
		}
		function De(e, r) {
			return null === r ? (this.aa && fe("null is not a valid " + this.name), 0) : (r.C || fe("Cannot pass \"" + Ve(r) + "\" as a " + this.name), r.C.G || fe("Cannot pass deleted object as a pointer of type " + this.name), Qe(r.C.G, r.C.H.F, this.F));
		}
		function ye(e, r) {
			if (null === r) {
				if (this.aa && fe("null is not a valid " + this.name), this.Z) {
					var A = this.ma();
					return null !== e && e.push(this.P, A), A;
				}
				return 0;
			}
			if (r.C || fe("Cannot pass \"" + Ve(r) + "\" as a " + this.name), r.C.G || fe("Cannot pass deleted object as a pointer of type " + this.name), !this.Y && r.C.H.Y && fe("Cannot convert argument of type " + (r.C.K ? r.C.K.name : r.C.H.name) + " to parameter type " + this.name), A = Qe(r.C.G, r.C.H.F, this.F), this.Z) switch (void 0 === r.C.J && fe("Passing raw pointer to smart pointer is illegal"), this.pa) {
				case 0:
					r.C.K === this ? A = r.C.J : fe("Cannot convert argument of type " + (r.C.K ? r.C.K.name : r.C.H.name) + " to parameter type " + this.name);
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
				default: fe("Unsupporting sharing policy");
			}
			return A;
		}
		function Ie(e, r) {
			return null === r ? (this.aa && fe("null is not a valid " + this.name), 0) : (r.C || fe("Cannot pass \"" + Ve(r) + "\" as a " + this.name), r.C.G || fe("Cannot pass deleted object as a pointer of type " + this.name), r.C.H.Y && fe("Cannot convert argument of type " + r.C.H.name + " to parameter type " + this.name), Qe(r.C.G, r.C.H.F, this.F));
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
						var t = r["dynCall_" + e];
						t = i && i.length ? t.apply(null, [A].concat(i)) : t.call(null, A);
					} else t = Ge(A).apply(null, i);
					return t;
				};
			}(e, A) : Ge(A);
			return "function" != typeof i && fe("unknown function pointer with signature " + e + ": " + A), i;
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
		function He(e, r, A, i, t, f) {
			var n = r.length;
			2 > n && fe("argTypes array size mismatch! Must at least get return value and 'this' types!");
			var a = null !== r[1] && null !== A, o = !1;
			for (A = 1; A < r.length; ++A) if (null !== r[A] && void 0 === r[A].N) {
				o = !0;
				break;
			}
			var s = "void" !== r[0].name, c = "", u = "";
			for (A = 0; A < n - 2; ++A) c += (0 !== A ? ", " : "") + "arg" + A, u += (0 !== A ? ", " : "") + "arg" + A + "Wired";
			e = "return function " + re(e) + "(" + c + ") {\nif (arguments.length !== " + (n - 2) + ") {\nthrowBindingError('function " + e + " called with ' + arguments.length + ' arguments, expected " + (n - 2) + " args!');\n}\n", o && (e += "var destructors = [];\n");
			var l = o ? "destructors" : "null";
			for (c = "throwBindingError invoker fn runDestructors retType classParam".split(" "), i = [
				fe,
				i,
				t,
				Fe,
				r[0],
				r[1]
			], a && (e += "var thisWired = classParam.toWireType(" + l + ", this);\n"), A = 0; A < n - 2; ++A) e += "var arg" + A + "Wired = argType" + A + ".toWireType(" + l + ", arg" + A + "); // " + r[A + 2].name + "\n", c.push("argType" + A), i.push(r[A + 2]);
			if (a && (u = "thisWired" + (0 < u.length ? ", " : "") + u), e += (s || f ? "var rv = " : "") + "invoker(fn" + (0 < u.length ? ", " : "") + u + ");\n", o) e += "runDestructors(destructors);\n";
			else for (A = a ? 1 : 2; A < r.length; ++A) f = 1 === A ? "thisWired" : "arg" + (A - 2) + "Wired", null !== r[A].N && (e += f + "_dtor(" + f + "); // " + r[A].name + "\n", c.push(f + "_dtor"), i.push(r[A].N));
			return s && (e += "var ret = retType.fromWireType(rv);\nreturn ret;\n"), c.push(e + "}\n"), function(e) {
				var r = Function;
				if (!(r instanceof Function)) throw new TypeError("new_ called with constructor type " + typeof r + " which is not a function");
				var A = Ae(r.name || "unknownFunctionName", function() {});
				return A.prototype = r.prototype, A = new A(), (e = r.apply(A, e)) instanceof Object ? e : A;
			}(c).apply(null, i);
		}
		function Le(e, r) {
			for (var A = [], i = 0; i < e; i++) A.push(y[r + 4 * i >> 2]);
			return A;
		}
		var je = new function() {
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
				default: return je.$({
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
		function xe(e, r, A) {
			switch (r) {
				case 0: return A ? function(e) {
					return m[e];
				} : function(e) {
					return B[e];
				};
				case 1: return A ? function(e) {
					return C[e >> 1];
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
		var Ye = "undefined" != typeof TextDecoder ? new TextDecoder("utf8") : void 0;
		function Se(e, r, A) {
			var i = r + A;
			for (A = r; e[A] && !(A >= i);) ++A;
			if (16 < A - r && e.buffer && Ye) return Ye.decode(e.subarray(r, A));
			for (i = ""; r < A;) {
				var t = e[r++];
				if (128 & t) {
					var f = 63 & e[r++];
					if (192 == (224 & t)) i += String.fromCharCode((31 & t) << 6 | f);
					else {
						var n = 63 & e[r++];
						65536 > (t = 224 == (240 & t) ? (15 & t) << 12 | f << 6 | n : (7 & t) << 18 | f << 12 | n << 6 | 63 & e[r++]) ? i += String.fromCharCode(t) : (t -= 65536, i += String.fromCharCode(55296 | t >> 10, 56320 | 1023 & t));
					}
				} else i += String.fromCharCode(t);
			}
			return i;
		}
		var Oe = "undefined" != typeof TextDecoder ? new TextDecoder("utf-16le") : void 0;
		function Ue(e, r) {
			for (var A = e >> 1, i = A + r / 2; !(A >= i) && Q[A];) ++A;
			if (32 < (A <<= 1) - e && Oe) return Oe.decode(B.subarray(e, A));
			for (A = "", i = 0; !(i >= r / 2); ++i) {
				var t = C[e + 2 * i >> 1];
				if (0 == t) break;
				A += String.fromCharCode(t);
			}
			return A;
		}
		function Je(e, r, A) {
			if (void 0 === A && (A = 2147483647), 2 > A) return 0;
			var i = r;
			A = (A -= 2) < 2 * e.length ? A / 2 : e.length;
			for (var t = 0; t < A; ++t) C[r >> 1] = e.charCodeAt(t), r += 2;
			return C[r >> 1] = 0, r - i;
		}
		function Ke(e) {
			return 2 * e.length;
		}
		function qe(e, r) {
			for (var A = 0, i = ""; !(A >= r / 4);) {
				var t = D[e + 4 * A >> 2];
				if (0 == t) break;
				++A, 65536 <= t ? (t -= 65536, i += String.fromCharCode(55296 | t >> 10, 56320 | 1023 & t)) : i += String.fromCharCode(t);
			}
			return i;
		}
		function _e(e, r, A) {
			if (void 0 === A && (A = 2147483647), 4 > A) return 0;
			var i = r;
			A = i + A - 4;
			for (var t = 0; t < e.length; ++t) {
				var f = e.charCodeAt(t);
				if (55296 <= f && 57343 >= f && (f = 65536 + ((1023 & f) << 10) | 1023 & e.charCodeAt(++t)), D[r >> 2] = f, (r += 4) + 4 > A) break;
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
		K = rr, te = r.BindingError = ie("BindingError"), ne = r.InternalError = ie("InternalError"), me.prototype.isAliasOf = function(e) {
			if (!(this instanceof me && e instanceof me)) return !1;
			var r = this.C.H.F, A = this.C.G, i = e.C.H.F;
			for (e = e.C.G; r.M;) A = r.V(A), r = r.M;
			for (; i.M;) e = i.V(e), i = i.M;
			return r === i && A === e;
		}, me.prototype.clone = function() {
			if (this.C.G || ce(this), this.C.U) return this.C.count.value += 1, this;
			var e = pe, r = Object, A = r.create, i = Object.getPrototypeOf(this), t = this.C;
			return (e = e(A.call(r, i, { C: { value: {
				count: t.count,
				S: t.S,
				U: t.U,
				G: t.G,
				H: t.H,
				J: t.J,
				K: t.K
			} } }))).C.count.value += 1, e.C.S = !1, e;
		}, me.prototype.delete = function() {
			this.C.G || ce(this), this.C.S && !this.C.U && fe("Object already scheduled for deletion"), le(this), be(this.C), this.C.U || (this.C.J = void 0, this.C.G = void 0);
		}, me.prototype.isDeleted = function() {
			return !this.C.G;
		}, me.prototype.deleteLater = function() {
			return this.C.G || ce(this), this.C.S && !this.C.U && fe("Object already scheduled for deletion"), ve.push(this), 1 === ve.length && he && he(de), this.C.S = !0, this;
		}, r.getInheritedInstanceCount = function() {
			return Object.keys(we).length;
		}, r.getLiveInheritedInstances = function() {
			var e, r = [];
			for (e in we) we.hasOwnProperty(e) && r.push(we[e]);
			return r;
		}, r.flushPendingDeletes = de, r.setDelayFunction = function(e) {
			he = e, ve.length && he && he(de);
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
				for (void 0 === r && fe("ptr should not be undefined"); e.M;) r = e.V(r), e = e.M;
				return we[r];
			}(this.F, A);
			if (void 0 !== i) return 0 === i.C.count.value ? (i.C.G = A, i.C.J = e, i.clone()) : (i = i.clone(), this.ba(e), i);
			if (i = this.F.ha(A), !(i = ge[i])) return r.call(this);
			i = this.Y ? i.fa : i.pointerType;
			var t = ke(A, this.F, i.F);
			return null === t ? r.call(this) : this.Z ? Pe(i.F.T, {
				H: i,
				G: t,
				K: this,
				J: e
			}) : Pe(i.F.T, {
				H: i,
				G: t
			});
		}, We = r.UnboundTypeError = ie("UnboundTypeError"), je.L.push({ value: void 0 }, { value: null }, { value: !0 }, { value: !1 }), je.X = je.L.length, r.count_emval_handles = function() {
			for (var e = 0, r = je.X; r < je.L.length; ++r) void 0 !== je.L[r] && ++e;
			return e;
		};
		var ir = "function" == typeof atob ? atob : function(e) {
			var r = "", A = 0;
			e = e.replace(/[^A-Za-z0-9\+\/=]/g, "");
			do {
				var i = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=".indexOf(e.charAt(A++)), t = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=".indexOf(e.charAt(A++)), f = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=".indexOf(e.charAt(A++)), n = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=".indexOf(e.charAt(A++));
				i = i << 2 | t >> 4, t = (15 & t) << 4 | f >> 2;
				var a = (3 & f) << 6 | n;
				r += String.fromCharCode(i), 64 !== f && (r += String.fromCharCode(t)), 64 !== n && (r += String.fromCharCode(a));
			} while (A < e.length);
			return r;
		};
		function tr(e) {
			if (e.startsWith(x)) {
				if (e = e.slice(x.length), "boolean" == typeof u && u) {
					var r = Buffer.from(e, "base64");
					r = new Uint8Array(r.buffer, r.byteOffset, r.byteLength);
				} else try {
					var A = ir(e), i = new Uint8Array(A.length);
					for (e = 0; e < A.length; ++e) i[e] = A.charCodeAt(e);
					r = i;
				} catch (t) {
					throw Error("Converting base64 string to bytes failed.");
				}
				return r;
			}
		}
		var fr = {
			h: function(e, r, A) {
				throw new U(e).L(r, A), e;
			},
			n: function() {},
			j: function(e, r, A, i, t) {
				var f = J(A);
				se(e, {
					name: r = q(r),
					fromWireType: function(e) {
						return !!e;
					},
					toWireType: function(e, r) {
						return r ? i : t;
					},
					argPackAdvance: 8,
					readValueFromPointer: function(e) {
						if (1 === A) var i = m;
						else if (2 === A) i = C;
						else {
							if (4 !== A) throw new TypeError("Unknown boolean type size: " + r);
							i = D;
						}
						return this.fromWireType(i[e >> f]);
					},
					N: null
				});
			},
			u: function(e, A, i, t, f, n, a, o, s, c, u, l, b) {
				u = q(u), n = Ne(f, n), o && (o = Ne(a, o)), c && (c = Ne(s, c)), b = Ne(l, b);
				var k = re(u);
				(function(e, A) {
					r.hasOwnProperty(e) ? (fe("Cannot register public name '" + e + "' twice"), Be(r, e, e), r.hasOwnProperty(void 0) && fe("Cannot register multiple overloads of a function with the same number of arguments (undefined)!"), r[e].I[void 0] = A) : r[e] = A;
				})(k, function() {
					Te("Cannot construct " + u + " due to unbound types", [t]);
				}), oe([
					e,
					A,
					i
				], t ? [t] : [], function(A) {
					if (A = A[0], t) var i = A.F, f = i.T;
					else f = me.prototype;
					A = Ae(k, function() {
						if (Object.getPrototypeOf(this) !== a) throw new te("Use 'new' to construct " + u);
						if (void 0 === s.O) throw new te(u + " has no accessible constructor");
						var e = s.O[arguments.length];
						if (void 0 === e) throw new te("Tried to invoke ctor of " + u + " with invalid number of parameters (" + arguments.length + ") - expected (" + Object.keys(s.O).toString() + ") parameters instead!");
						return e.apply(this, arguments);
					});
					var a = Object.create(f, { constructor: { value: A } });
					A.prototype = a;
					var s = new Ce(u, A, a, b, i, n, o, c);
					i = new ze(u, s, !0, !1), f = new ze(u + "*", s, !1, !1);
					var l = new ze(u + " const*", s, !1, !0);
					return ge[e] = {
						pointerType: f,
						fa: l
					}, function(e, A) {
						r.hasOwnProperty(e) || ae("Replacing nonexistant public symbol"), r[e] = A, r[e].R = void 0;
					}(k, A), [
						i,
						f,
						l
					];
				});
			},
			l: function(e, r, A, i, t, f, n, a) {
				var o = Le(A, i);
				r = q(r), f = Ne(t, f), oe([], [e], function(e) {
					function i() {
						Te("Cannot call " + t + " due to unbound types", o);
					}
					var t = (e = e[0]).name + "." + r;
					r.startsWith("@@") && (r = Symbol[r.substring(2)]);
					var s = e.F.constructor;
					return void 0 === s[r] ? (i.R = A - 1, s[r] = i) : (Be(s, r, t), s[r].I[A - 1] = i), oe([], o, function(e) {
						return e = [e[0], null].concat(e.slice(1)), e = He(t, e, null, f, n, a), void 0 === s[r].I ? (e.R = A - 1, s[r] = e) : s[r].I[A - 1] = e, [];
					}), [];
				});
			},
			t: function(e, r, A, i, t, f) {
				0 < r || R();
				var n = Le(r, A);
				t = Ne(i, t), oe([], [e], function(e) {
					var A = "constructor " + (e = e[0]).name;
					if (void 0 === e.F.O && (e.F.O = []), void 0 !== e.F.O[r - 1]) throw new te("Cannot register multiple constructors with identical number of parameters (" + (r - 1) + ") for class '" + e.name + "'! Overload resolution is currently only performed using the parameter count, not actual type info!");
					return e.F.O[r - 1] = () => {
						Te("Cannot construct " + e.name + " due to unbound types", n);
					}, oe([], n, function(i) {
						return i.splice(1, 0, null), e.F.O[r - 1] = He(A, i, null, t, f), [];
					}), [];
				});
			},
			d: function(e, r, A, i, t, f, n, a, o) {
				var s = Le(A, i);
				r = q(r), f = Ne(t, f), oe([], [e], function(e) {
					function i() {
						Te("Cannot call " + t + " due to unbound types", s);
					}
					var t = (e = e[0]).name + "." + r;
					r.startsWith("@@") && (r = Symbol[r.substring(2)]), a && e.F.la.push(r);
					var c = e.F.T, u = c[r];
					return void 0 === u || void 0 === u.I && u.className !== e.name && u.R === A - 2 ? (i.R = A - 2, i.className = e.name, c[r] = i) : (Be(c, r, t), c[r].I[A - 2] = i), oe([], s, function(i) {
						return i = He(t, i, e, f, n, o), void 0 === c[r].I ? (i.R = A - 2, c[r] = i) : c[r].I[A - 2] = i, [];
					}), [];
				});
			},
			s: function(e, r) {
				se(e, {
					name: r = q(r),
					fromWireType: function(e) {
						e || fe("Cannot use deleted val. handle = " + e);
						var r = je.get(e).value;
						return e >= je.X && 0 === --je.get(e).oa && je.ea(e), r;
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
			c: function(e, r, A, i, t) {
				r = q(r), -1 === t && (t = 4294967295), t = J(A);
				var f = (e) => e;
				if (0 === i) {
					var n = 32 - 8 * A;
					f = (e) => e << n >>> n;
				}
				A = r.includes("unsigned") ? function(e, r) {
					return r >>> 0;
				} : function(e, r) {
					return r;
				}, se(e, {
					name: r,
					fromWireType: f,
					toWireType: A,
					argPackAdvance: 8,
					readValueFromPointer: xe(r, t, 0 !== i),
					N: null
				});
			},
			b: function(e, r, A) {
				function i(e) {
					e >>= 2;
					var r = y;
					return new t(r.buffer, r[e + 1], r[e]);
				}
				var t = [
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
						if (A) for (var t = i, f = 0; f <= r; ++f) {
							var n = i + f;
							if (f == r || 0 == B[n]) {
								if (t = t ? Se(B, t, n - t) : "", void 0 === a) var a = t;
								else a += String.fromCharCode(0), a += t;
								t = n + 1;
							}
						}
						else {
							for (a = Array(r), f = 0; f < r; ++f) a[f] = String.fromCharCode(B[i + f]);
							a = a.join("");
						}
						return sr(e), a;
					},
					toWireType: function(e, r) {
						r instanceof ArrayBuffer && (r = new Uint8Array(r));
						var i, t, f = "string" == typeof r;
						if (f || r instanceof Uint8Array || r instanceof Uint8ClampedArray || r instanceof Int8Array || fe("Cannot pass non-string to std::string"), A && f) for (i = t = 0; i < r.length; ++i) {
							var n = r.charCodeAt(i);
							127 >= n ? t++ : 2047 >= n ? t += 2 : 55296 <= n && 57343 >= n ? (t += 4, ++i) : t += 3;
						}
						else t = r.length;
						if (n = (t = or(4 + (i = t) + 1)) + 4, y[t >> 2] = i, A && f) {
							if (f = n, n = i + 1, i = B, 0 < n) {
								n = f + n - 1;
								for (var a = 0; a < r.length; ++a) {
									var o = r.charCodeAt(a);
									if (55296 <= o && 57343 >= o && (o = 65536 + ((1023 & o) << 10) | 1023 & r.charCodeAt(++a)), 127 >= o) {
										if (f >= n) break;
										i[f++] = o;
									} else {
										if (2047 >= o) {
											if (f + 1 >= n) break;
											i[f++] = 192 | o >> 6;
										} else {
											if (65535 >= o) {
												if (f + 2 >= n) break;
												i[f++] = 224 | o >> 12;
											} else {
												if (f + 3 >= n) break;
												i[f++] = 240 | o >> 18, i[f++] = 128 | o >> 12 & 63;
											}
											i[f++] = 128 | o >> 6 & 63;
										}
										i[f++] = 128 | 63 & o;
									}
								}
								i[f] = 0;
							}
						} else if (f) for (f = 0; f < i; ++f) 255 < (a = r.charCodeAt(f)) && (sr(n), fe("String has UTF-16 code units that do not fit in 8 bits")), B[n + f] = a;
						else for (f = 0; f < i; ++f) B[n + f] = r[f];
						return null !== e && e.push(sr, t), t;
					},
					argPackAdvance: 8,
					readValueFromPointer: Ee,
					N: function(e) {
						sr(e);
					}
				});
			},
			e: function(e, r, A) {
				if (A = q(A), 2 === r) var i = Ue, t = Je, f = Ke, n = () => Q, a = 1;
				else 4 === r && (i = qe, t = _e, f = $e, n = () => y, a = 2);
				se(e, {
					name: A,
					fromWireType: function(e) {
						for (var A, t = y[e >> 2], f = n(), o = e + 4, s = 0; s <= t; ++s) {
							var c = e + 4 + s * r;
							s != t && 0 != f[c >> a] || (o = i(o, c - o), void 0 === A ? A = o : (A += String.fromCharCode(0), A += o), o = c + r);
						}
						return sr(e), A;
					},
					toWireType: function(e, i) {
						"string" != typeof i && fe("Cannot pass non-string to C++ string type " + A);
						var n = f(i), o = or(4 + n + r);
						return y[o >> 2] = n >> a, t(i, o + 4, n + r), null !== e && e.push(sr, o), o;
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
				B.copyWithin(e, r, r + A);
			},
			o: function(e) {
				var r = B.length;
				if (2147483648 < (e >>>= 0)) return !1;
				for (var A = 1; 4 >= A; A *= 2) {
					var i = r * (1 + .2 / A);
					i = Math.min(i, e + 100663296);
					var t = Math, f = t.min;
					i = Math.max(e, i), i += (65536 - i % 65536) % 65536;
					e: {
						var n = p.buffer;
						try {
							p.grow(f.call(t, 2147483648, i) - n.byteLength + 65535 >>> 16), Z();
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
				for (var t = 0, f = 0; f < A; f++) {
					var n = y[r >> 2], a = y[r + 4 >> 2];
					r += 8;
					for (var o = 0; o < a; o++) {
						var s = B[n + o], c = er[e];
						0 === s || 10 === s ? ((1 === e ? v : d)(Se(c, 0)), c.length = 0) : c.push(s);
					}
					t += a;
				}
				return y[i >> 2] = t, 0;
			},
			a: p
		}, nr = function() {
			function e(e) {
				if (e = e.exports, r.asm = e, N = r.asm.z, M.unshift(r.asm.v), H--, r.monitorRunDependencies && r.monitorRunDependencies(H), 0 == H && (null !== L && (clearInterval(L), L = null), j)) {
					var A = j;
					j = null, A();
				}
				return e;
			}
			var A = { a: fr };
			if (H++, r.monitorRunDependencies && r.monitorRunDependencies(H), r.instantiateWasm) try {
				return r.instantiateWasm(A, e);
			} catch (i) {
				d("Module.instantiateWasm callback failed with error: " + i), t(i);
			}
			return A = function(e) {
				var r = Y;
				try {
					try {
						if (r == Y && g) new Uint8Array(g);
						else if (!tr(r)) {
							if (!n) throw "sync fetching of the wasm failed: you can preload it to Module['wasmBinary'] manually, or emcc.py will do that for you when generating HTML (but not JS)";
							n(r);
						}
					} catch (t) {
						R(t);
					}
					var A = new h(), i = new w(e);
				} catch (t) {
					throw e = t.toString(), d("failed to compile wasm module: " + e), (e.includes("imported Memory") || e.includes("memory import")) && d("Memory size incompatibility issues may be due to changing INITIAL_MEMORY at runtime to something too large. Use ALLOW_MEMORY_GROWTH to allow any size memory (and also make sure not to set INITIAL_MEMORY at runtime to something smaller than it was at compile time)."), t;
				}
				return [i, A];
			}(A), e(A[0]);
		}();
		r._opus_strerror = nr.w;
		var ar, or = r._malloc = nr.x, sr = r._free = nr.y, cr = r.___getTypeName = nr.A;
		function ur() {
			function e() {
				if (!ar && (ar = !0, r.calledRun = !0, !z)) {
					if (O(M), i(r), r.onRuntimeInitialized && r.onRuntimeInitialized(), r.postRun) for ("function" == typeof r.postRun && (r.postRun = [r.postRun]); r.postRun.length;) {
						var e = r.postRun.shift();
						T.unshift(e);
					}
					O(T);
				}
			}
			if (!(0 < H)) {
				if (r.preRun) for ("function" == typeof r.preRun && (r.preRun = [r.preRun]); r.preRun.length;) F();
				O(W), 0 < H || (r.setStatus ? (r.setStatus("Running..."), setTimeout(function() {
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
					m[0 | e] = r;
					break;
				case "i16":
					C[e >> 1] = r;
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
				case "i8": return m[0 | e];
				case "i16": return C[e >> 1];
				case "i32":
				case "i64": return D[e >> 2];
				case "float": return I[e >> 2];
				case "double": return E[e >> 3];
				case "*": return y[e >> 2];
				default: R("invalid type for getValue: " + r);
			}
		}, j = function e() {
			ar || ur(), ar || (j = e);
		}, r.preInit) for ("function" == typeof r.preInit && (r.preInit = [r.preInit]); 0 < r.preInit.length;) r.preInit.pop()();
		return ur(), e;
	});
	"object" == typeof e && "object" == typeof r ? r.exports = i : "function" == typeof define && define.amd ? define([], function() {
		return i;
	}) : "object" == typeof e && (e.Module = i);
}), u = /* @__PURE__ */ a(/* @__PURE__ */ n((e, r) => {
	let A = null, i = null;
	var t = {
		VOIP: 2048,
		AUDIO: 2049,
		RESTRICTED_LOWDELAY: 2051
	}, f = {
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
	function o(e, r, f, o) {
		if (!~n.indexOf(e)) throw new RangeError(`${e} is an invalid sampling rate.`);
		this.options = Object.assign({ wasm: !0 }, o), this.samplingRate = e, this.channels = r || 1, this.application = f || t.AUDIO;
		let u = null;
		this.options.wasm ? (i || (i = s()()), u = i) : (A || (A = c()()), u = A), this.handler = new u.OpusScriptHandler(this.samplingRate, this.channels, this.application), this.inPCMLength = 2880 * this.channels * 2, this.inPCMPointer = u._malloc(this.inPCMLength), this.inPCM = u.HEAPU16.subarray(this.inPCMPointer, this.inPCMPointer + this.inPCMLength), this.inOpusPointer = u._malloc(a), this.inOpus = u.HEAPU8.subarray(this.inOpusPointer, this.inOpusPointer + a), this.outOpusPointer = u._malloc(a), this.outOpus = u.HEAPU8.subarray(this.outOpusPointer, this.outOpusPointer + a), this.outPCMLength = 2880 * this.channels * 2, this.outPCMPointer = u._malloc(this.outPCMLength), this.outPCM = u.HEAPU16.subarray(this.outPCMPointer, this.outPCMPointer + this.outPCMLength);
	}
	o.prototype.encode = function(e, r) {
		this.inPCM.set(e);
		var A = this.handler._encode(this.inPCM.byteOffset, e.length, this.outOpusPointer, r);
		if (A < 0) throw new Error("Encode error: " + f["" + A]);
		return Buffer.from(this.outOpus.subarray(0, A));
	}, o.prototype.decode = function(e) {
		this.inOpus.set(e);
		var r = this.handler._decode(this.inOpusPointer, e.length, this.outPCM.byteOffset);
		if (r < 0) throw new Error("Decode error: " + f["" + r]);
		return Buffer.from(this.outPCM.subarray(0, r * this.channels * 2));
	}, o.prototype.encoderCTL = function(e, r) {
		var A = this.handler._encoder_ctl(e, r);
		if (A < 0) throw new Error("Encoder CTL error: " + f["" + A]);
	}, o.prototype.setBitrate = function(e) {
		this.encoderCTL(4002, e);
	}, o.prototype.decoderCTL = function(e, r) {
		var A = this.handler._decoder_ctl(e, r);
		if (A < 0) throw new Error("Decoder CTL error: " + f["" + A]);
	}, o.prototype.delete = function() {
		let e = this.options.wasm ? i : A;
		e.OpusScriptHandler.destroy_handler(this.handler), e._free(this.inPCMPointer), e._free(this.inOpusPointer), e._free(this.outOpusPointer), e._free(this.outPCMPointer);
	}, o.Application = t, o.Error = f, o.VALID_SAMPLING_RATES = n, o.MAX_PACKET_SIZE = a, r.exports = o;
})(), 1);
var l = /* @__PURE__ */ n((e, r) => {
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
		], i = ["columnNumber", "lineNumber"], t = [
			"fileName",
			"functionName",
			"source"
		], f = A.concat(i, t, ["args"], ["evalOrigin"]);
		function n(r) {
			if (r) for (var A = 0; A < f.length; A++) void 0 !== r[f[A]] && this["set" + e(f[A])](r[f[A]]);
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
			var r = e.indexOf("("), A = e.lastIndexOf(")"), i = e.substring(0, r), t = e.substring(r + 1, A).split(","), f = e.substring(A + 1);
			if (0 === f.indexOf("@")) var a = /@(.+?)(?::(\d+))?(?::(\d+))?$/.exec(f, ""), o = a[1], s = a[2], c = a[3];
			return new n({
				functionName: i,
				args: t || void 0,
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
		for (var s = 0; s < t.length; s++) n.prototype["get" + e(t[s])] = r(t[s]), n.prototype["set" + e(t[s])] = function(e) {
			return function(r) {
				this[e] = String(r);
			};
		}(t[s]);
		return n;
	};
	"function" == typeof define && define.amd ? define("stackframe", [], i) : "object" == typeof e ? r.exports = i() : A.StackFrame = i();
}), b = /* @__PURE__ */ a(/* @__PURE__ */ n((e, r) => {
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
					var t = this.extractLocation(i ? i[1] : A);
					return new e({
						functionName: i && A || void 0,
						fileName: ["eval", "<anonymous>"].indexOf(t[0]) > -1 ? void 0 : t[0],
						lineNumber: t[1],
						columnNumber: t[2],
						source: r
					});
				}, this);
			},
			parseFFOrSafari: function(r) {
				return r.stack.split("\n").filter(function(e) {
					return !e.match(i);
				}, this).map(function(r) {
					if (r.indexOf(" > eval") > -1 && (r = r.replace(/ line (\d+)(?: > eval line \d+)* > eval:\d+:\d+/g, ":$1")), -1 === r.indexOf("@") && -1 === r.indexOf(":")) return new e({ functionName: r });
					var A = /((.*".+"[^@]*)?[^@]*)(?:@)/, i = r.match(A), t = i && i[1] ? i[1] : void 0, f = this.extractLocation(r.replace(A, ""));
					return new e({
						functionName: t,
						fileName: f[0],
						lineNumber: f[1],
						columnNumber: f[2],
						source: r
					});
				}, this);
			},
			parseOpera: function(e) {
				return !e.stacktrace || e.message.indexOf("\n") > -1 && e.message.split("\n").length > e.stacktrace.split("\n").length ? this.parseOpera9(e) : e.stack ? this.parseOpera11(e) : this.parseOpera10(e);
			},
			parseOpera9: function(r) {
				for (var A = /Line (\d+).*script (?:in )?(\S+)/i, i = r.message.split("\n"), t = [], f = 2, n = i.length; f < n; f += 2) {
					var a = A.exec(i[f]);
					a && t.push(new e({
						fileName: a[2],
						lineNumber: a[1],
						source: i[f]
					}));
				}
				return t;
			},
			parseOpera10: function(r) {
				for (var A = /Line (\d+).*script (?:in )?(\S+)(?:: In function (\S+))?$/i, i = r.stacktrace.split("\n"), t = [], f = 0, n = i.length; f < n; f += 2) {
					var a = A.exec(i[f]);
					a && t.push(new e({
						functionName: a[3] || void 0,
						fileName: a[2],
						lineNumber: a[1],
						source: i[f]
					}));
				}
				return t;
			},
			parseOpera11: function(A) {
				return A.stack.split("\n").filter(function(e) {
					return !!e.match(r) && !e.match(/^Error created at/);
				}, this).map(function(r) {
					var A, i = r.split("@"), t = this.extractLocation(i.pop()), f = i.shift() || "", n = f.replace(/<anonymous function(: (\w+))?>/, "$2").replace(/\([^)]*\)/g, "") || void 0;
					return f.match(/\(([^)]*)\)/) && (A = f.replace(/^[^(]+\(([^)]*)\)$/, "$1")), new e({
						functionName: n,
						args: void 0 === A || "[arguments not available]" === A ? void 0 : A.split(","),
						fileName: t[0],
						lineNumber: t[1],
						columnNumber: t[2],
						source: r
					});
				}, this);
			}
		};
	};
	"function" == typeof define && define.amd ? define("error-stack-parser", ["stackframe"], i) : "object" == typeof e ? r.exports = i(l()) : A.ErrorStackParser = i(A.StackFrame);
})(), 1);
let k, g = () => {
	var e = (() => {
		var e = Object.defineProperty, r = Object.getOwnPropertyDescriptor, A = Object.getOwnPropertyNames, i = Object.prototype.hasOwnProperty, t = {};
		((r, A) => {
			for (var i in A) e(r, i, {
				get: A[i],
				enumerable: !0
			});
		})(t, { default: () => ae });
		var f, n = (e) => Array.isArray(e), a = (e) => "function" == typeof e, o = (e) => "string" == typeof e, s = (e) => void 0 === e, c = (e, r) => n(e) ? u(e, r) : o(e) ? b(e, r) : l(e, r), u = (e, r) => {
			const A = {};
			for (const i of e) {
				if (1 !== i.length) throw new Error(`Invalid character: "${i}"`);
				const e = i.charCodeAt(0);
				A[e] = !0;
			}
			return (e) => {
				const i = e.index, t = e.input;
				for (; e.index < t.length && t.charCodeAt(e.index) in A;) e.index += 1;
				const f = e.index;
				if (f > i) {
					if (!s(r) && !e.options.silent) {
						const A = e.input.slice(i, f), n = a(r) ? r(A, t, String(i)) : r;
						s(n) || e.output.push(n);
					}
					e.indexMax = Math.max(e.indexMax, e.index);
				}
				return !0;
			};
		}, l = (e, r) => {
			const A = e.source, i = e.flags.replace(/y|$/, "y"), t = new RegExp(A, i);
			return P((e) => {
				t.lastIndex = e.index;
				const A = t.exec(e.input);
				if (A) {
					if (!s(r) && !e.options.silent) {
						const i = a(r) ? r(...A, e.input, String(e.index)) : r;
						s(i) || e.output.push(i);
					}
					return e.index += A[0].length, e.indexMax = Math.max(e.indexMax, e.index), !0;
				}
				return !1;
			});
		}, b = (e, r) => (A) => {
			if (A.input.startsWith(e, A.index)) {
				if (!s(r) && !A.options.silent) {
					const i = a(r) ? r(e, A.input, String(A.index)) : r;
					s(i) || A.output.push(i);
				}
				return A.index += e.length, A.indexMax = Math.max(A.indexMax, A.index), !0;
			}
			return !1;
		}, k = (e, r, A, i) => {
			const t = m(e);
			return P(w(h((e) => {
				let i = 0;
				for (; i < A;) {
					const r = e.index;
					if (!t(e) || (i += 1, e.index === r)) break;
				}
				return i >= r;
			})));
		}, g = (e, r) => k(e, 0, Infinity), v = (e, r) => {
			const A = e.map(m);
			return P(w(h((e) => {
				for (let r = 0, i = A.length; r < i; r++) if (!A[r](e)) return !1;
				return !0;
			})));
		}, d = (e, r) => {
			const A = e.map(m);
			return P(w((e) => {
				for (let r = 0, i = A.length; r < i; r++) if (A[r](e)) return !0;
				return !1;
			}));
		}, h = (e, r = !1) => {
			const A = m(e);
			return (e) => {
				const i = e.index, t = e.output.length, f = A(e);
				return (!f || r) && (e.index = i, e.output.length !== t && (e.output.length = t)), f;
			};
		}, w = (e, r) => m(e), P = (() => {
			let e = 0;
			return (r) => {
				const A = m(r), i = e += 1;
				return (e) => {
					var r;
					if (!1 === e.options.memoization) return A(e);
					const t = e.index, f = (r = e.cache)[i] || (r[i] = /* @__PURE__ */ new Map()), n = f.get(t);
					if (!1 === n) return !1;
					if (((e) => "number" == typeof e)(n)) return e.index = n, !0;
					if (n) return e.index = n.index, n.output?.length && e.output.push(...n.output), !0;
					{
						const r = e.output.length;
						if (A(e)) {
							const A = e.index, i = e.output.length;
							if (i > r) {
								const n = e.output.slice(r, i);
								f.set(t, {
									index: A,
									output: n
								});
							} else f.set(t, A);
							return !0;
						}
						return f.set(t, !1), !1;
					}
				};
			};
		})(), p = (e) => {
			let r;
			return (A) => (r || (r = m(e())), r(A));
		}, m = ((e) => {
			const r = /* @__PURE__ */ new Map();
			return (A) => {
				const i = r.get(A);
				if (i) return i;
				const t = e(A);
				return r.set(A, t), t;
			};
		})((e) => {
			if (a(e)) return ((e) => 0 === e.length)(e) ? p(e) : e;
			if (o(e) || ((e) => e instanceof RegExp)(e)) return c(e);
			if (n(e)) return v(e);
			if (((e) => "object" == typeof e && null !== e)(e)) return d(Object.values(e));
			throw new Error("Invalid rule");
		}), B = "abcdefghijklmnopqrstuvwxyz", C = (e) => {
			let r = "";
			for (; e > 0;) r = B[(e - 1) % 26] + r, e = Math.floor((e - 1) / 26);
			return r;
		}, Q = (e) => {
			let r = 0;
			for (let A = 0, i = e.length; A < i; A++) r = 26 * r + B.indexOf(e[A]) + 1;
			return r;
		}, D = (e, r) => {
			if (r < e) return D(r, e);
			const A = [];
			for (; e <= r;) A.push(e++);
			return A;
		}, y = (e, r) => D(Q(e), Q(r)).map(C), I = (e) => e, E = (e) => z((r) => ((e, r, A = {}) => {
			const i = {
				cache: {},
				input: e,
				index: 0,
				indexMax: 0,
				options: A,
				output: []
			};
			if (m(r)(i) && i.index === e.length) return i.output;
			throw new Error(`Failed to parse at index ${i.indexMax}`);
		})(r, e, { memoization: !1 }).join("")), z = (e) => {
			const r = {};
			return (A) => r[A] ?? (r[A] = e(A));
		}, Z = c(/^\*\*\/\*$/, ".*"), G = c(/^\*\*\/(\*)?([ a-zA-Z0-9._-]+)$/, (e, r, A) => `.*${r ? "" : "(?:^|/)"}${A.replaceAll(".", "\\.")}`), N = c(/^\*\*\/(\*)?([ a-zA-Z0-9._-]*)\{([ a-zA-Z0-9._-]+(?:,[ a-zA-Z0-9._-]+)*)\}$/, (e, r, A, i) => `.*${r ? "" : "(?:^|/)"}${A.replaceAll(".", "\\.")}(?:${i.replaceAll(",", "|").replaceAll(".", "\\.")})`), W = c(/\\./, I), M = c(/[$.*+?^(){}[\]\|]/, (e) => `\\${e}`), T = c(/./, I), F = d([c(/^(?:!!)*!(.*)$/, (e, r) => `(?!^${Ae(r)}$).*?`), c(/^(!!)+/, "")]), H = d([
			c(/\/(\*\*\/)+/, "(?:/.+/|/)"),
			c(/^(\*\*\/)+/, "(?:^|.*/)"),
			c(/\/(\*\*)$/, "(?:/.*|$)"),
			c(/\*\*/, ".*")
		]), L = d([c(/\*\/(?!\*\*\/)/, "[^/]*/"), c(/\*/, "[^/]*")]), j = c("?", "[^/]"), R = c("[", I), V = c("]", I), X = c(/[!^]/, "^/"), x = c(/[a-z]-[a-z]|[0-9]-[0-9]/i, I), Y = d([
			W,
			c(/[$.*+?^(){}[\|]/, (e) => `\\${e}`),
			x,
			c(/[^\]]/, I)
		]), S = v([
			R,
			(f = X, k(f, 0, 1)),
			g(Y),
			V
		]), O = c("{", "(?:"), U = c("}", ")"), J = v([
			O,
			d([
				c(/(\d+)\.\.(\d+)/, (e, r, A) => ((e, r, A) => D(e, r).map((e) => String(e).padStart(A, "0")))(+r, +A, Math.min(r.length, A.length)).join("|")),
				c(/([a-z]+)\.\.([a-z]+)/, (e, r, A) => y(r, A).join("|")),
				c(/([A-Z]+)\.\.([A-Z]+)/, (e, r, A) => y(r.toLowerCase(), A.toLowerCase()).join("|").toUpperCase())
			]),
			U
		]), K = c("{", "(?:"), q = c("}", ")"), _ = c(",", "|"), $ = c(/[$.*+?^(){[\]\|]/, (e) => `\\${e}`), ee = c(/[^}]/, I), re = v([
			K,
			g(d([
				H,
				L,
				j,
				S,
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
			L,
			j,
			S,
			J,
			re,
			W,
			M,
			T
		]))), ie = c(/\\./, I), te = c(/./, I), fe = E(g(d([
			ie,
			c(/\*\*\*+/, "*"),
			c(/([^/{[(!])\*\*/, (e, r) => `${r}*`),
			c(/(^|.)\*\*(?=[^*/)\]}])/, (e, r) => `${r}*`),
			te
		]))), ne = (e, r) => {
			const A = Array.isArray(e) ? e : [e];
			if (!A.length) return !1;
			const i = A.map(ne.compile), t = A.every((e) => /(\/(?:\*\*)?|\[\/\])$/.test(e)), f = r.replace(/[\\\/]+/g, "/").replace(/\/$/, t ? "/" : "");
			return i.some((e) => e.test(f));
		};
		ne.compile = (e) => new RegExp(`^${Ae(fe(e))}$`, "s");
		var ae = ne;
		return ((t) => ((t, f, n, a) => {
			if (f && "object" == typeof f || "function" == typeof f) for (let o of A(f)) !i.call(t, o) && o !== n && e(t, o, {
				get: () => f[o],
				enumerable: !(a = r(f, o)) || a.enumerable
			});
			return t;
		})(e({}, "__esModule", { value: !0 }), t))(t);
	})();
	return e.default || e;
};
const v = /^[A-Za-z]:\//;
function d(e = "") {
	return e ? e.replace(/\\/g, "/").replace(v, (e) => e.toUpperCase()) : e;
}
const h = /^[/\\]{2}/, w = /^[/\\](?![/\\])|^[/\\]{2}(?!\.)|^[A-Za-z]:[/\\]/, P = /^[A-Za-z]:$/, p = /^\/([A-Za-z]:)?$/, m = /.(\.[^./]+|\.)$/, B = /^[/\\]|^[a-zA-Z]:[/\\]/, C = function(e) {
	if (0 === e.length) return ".";
	const r = (e = d(e)).match(h), A = I(e), i = "/" === e[e.length - 1];
	return 0 === (e = y(e, !A)).length ? A ? "/" : i ? "./" : "." : (i && (e += "/"), P.test(e) && (e += "/"), r ? A ? `//${e}` : `//./${e}` : A && !I(e) ? `/${e}` : e);
};
function Q() {
	return "undefined" != typeof process && "function" == typeof process.cwd ? process.cwd().replace(/\\/g, "/") : "/";
}
const D = function(...e) {
	let r = "", A = !1;
	for (let i = (e = e.map((e) => d(e))).length - 1; i >= -1 && !A; i--) {
		const t = i >= 0 ? e[i] : Q();
		t && 0 !== t.length && (r = `${t}/${r}`, A = I(t));
	}
	return r = y(r, !A), A && !I(r) ? `/${r}` : r.length > 0 ? r : ".";
};
function y(e, r) {
	let A = "", i = 0, t = -1, f = 0, n = null;
	for (let a = 0; a <= e.length; ++a) {
		if (a < e.length) n = e[a];
		else {
			if ("/" === n) break;
			n = "/";
		}
		if ("/" === n) {
			if (t === a - 1 || 1 === f);
			else if (2 === f) {
				if (A.length < 2 || 2 !== i || "." !== A[A.length - 1] || "." !== A[A.length - 2]) {
					if (A.length > 2) {
						const e = A.lastIndexOf("/");
						-1 === e ? (A = "", i = 0) : (A = A.slice(0, e), i = A.length - 1 - A.lastIndexOf("/")), t = a, f = 0;
						continue;
					}
					if (A.length > 0) {
						A = "", i = 0, t = a, f = 0;
						continue;
					}
				}
				r && (A += A.length > 0 ? "/.." : "..", i = 2);
			} else A.length > 0 ? A += `/${e.slice(t + 1, a)}` : A = e.slice(t + 1, a), i = a - t - 1;
			t = a, f = 0;
		} else "." === n && -1 !== f ? ++f : f = -1;
	}
	return A;
}
const I = function(e) {
	return w.test(e);
}, E = function(e) {
	if (".." === e) return "";
	const r = m.exec(d(e));
	return r && r[1] || "";
}, z = function(e) {
	const r = d(e).replace(/\/$/, "").split("/").slice(0, -1);
	return 1 === r.length && P.test(r[0]) && (r[0] += "/"), r.join("/") || (I(e) ? "/" : ".");
}, Z = function(e, r) {
	const A = d(e).split("/");
	let i = "";
	for (let t = A.length - 1; t >= 0; t--) {
		const e = A[t];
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
		return C(r);
	},
	matchesGlob: (e, r) => ((e, r) => (k || (k = g(), g = null), k(e, r)))(r, C(e)),
	normalize: C,
	normalizeString: y,
	parse: function(e) {
		const r = B.exec(e)?.[0]?.replace(/\\/g, "/") || "", A = Z(e), i = E(A);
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
		const t = [...A];
		for (const f of t) {
			if (i[0] !== f) break;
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
var H = /* @__PURE__ */ ((e) => (e[e.Error = 0] = "Error", e[e.Warning = 1] = "Warning", e[e.Log = 2] = "Log", e[e.Verbose = 3] = "Verbose", e[e.Debug = 4] = "Debug", e))(H || {}), L = /* @__PURE__ */ ((e) => (e.Error = "error", e.Warning = "warn", e.Log = "log", e.Verbose = "verbose", e.Debug = "debug", e))(L || {}), j = /* @__PURE__ */ ((e) => (e.JSON = "json", e.Pretty = "pretty", e))(j || {});
function R(e, r, A = e) {
	return (i) => {
		const t = `${i}`, f = t.indexOf(r, e.length);
		return ~f ? e + V(t, r, A, f) + r : e + t + r;
	};
}
function V(e, r, A, i) {
	const t = e.substring(0, i) + A, f = e.substring(i + r.length), n = f.indexOf(r);
	return ~n ? t + V(f, r, A, n) : t + f;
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
}(), x = {
	[L.Error]: H.Error,
	[L.Warning]: H.Warning,
	[L.Log]: H.Log,
	[L.Verbose]: H.Verbose,
	[L.Debug]: H.Debug
}, Y = {
	[H.Error]: L.Error,
	[H.Warning]: L.Warning,
	[H.Log]: L.Log,
	[H.Verbose]: L.Verbose,
	[H.Debug]: L.Debug
}, S = [
	L.Error,
	L.Warning,
	L.Log,
	L.Verbose,
	L.Debug
], O = {
	[H.Error]: X.red,
	[H.Warning]: X.yellow,
	[H.Log]: X.blue,
	[H.Verbose]: X.cyan,
	[H.Debug]: X.green
}, U = [
	H.Error,
	H.Warning,
	H.Log,
	H.Verbose,
	H.Debug
], J = [j.JSON, j.Pretty];
function K(e) {
	return null != e && e instanceof Error;
}
function q(e, r, A, i, t) {
	let f = { context: "" };
	null != A && (f = { ...A }), null != r && (f.context = r);
	const n = /* @__PURE__ */ new Date();
	return {
		"@timestamp": n.getTime(),
		"@localetime": t ? t(n) : n.toISOString(),
		level: e,
		fields: f,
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
	r.push(e["@localetime"]), r.push(O[x[e.level]](`[${e.level}]`));
	let A = "";
	null != e.fields.isNestSystemModule && (A = X.magenta(`[${e.fields.nestSystemModule}]`), delete e.fields.isNestSystemModule, delete e.fields.nestSystemModule), null != e.fields.context && (A = X.magenta(`[${e.fields.context}]`), delete e.fields.context), A.length > 0 && r.push(A), "module" in e.fields && null != e.fields.module && (r.push(X.magenta(`[${e.fields.module}]`)), delete e.fields.module), r.push(e.message);
	const i = Object.entries(e.fields);
	i.length > 0 && r.push(" {");
	for (const [f, n] of i) {
		let e = n;
		if (K(n)) {
			if (n.message && (e = _(n.message)), e || (e = ""), null != n.cause) try {
				e += JSON.stringify(n.cause);
			} catch {
				e += String(n.cause);
			}
		} else e = _(n);
		r.push(`${X.gray(f)}${X.gray("=")}${e}`);
	}
	i.length > 0 && r.push("}");
	let t = r.join(" ");
	return null != e.errored && e.errored && e.error && null != e.error.stack && e.error.stack && (t += `\n${e.error.stack}`), t;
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
function te() {
	return "undefined" != typeof window;
}
function fe(e, r) {
	return te() || oe() !== j.Pretty ? r : `]8;;file://${e}\\${r}]8;;\\`;
}
const ne = {
	configured: !1,
	logLevel: H.Debug,
	format: j.JSON,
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
		format: j.JSON,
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
			if (!U.includes(e)) throw new Error(`log level ${e} is not available. available log levels are: ${U.join(", ")}`);
			return A.logLevel = e, A.shouldUseGlobalConfig = !1, A.debug(`setting log level to ${Y[e]} (${e})`), A;
		},
		withLogLevelString: (e) => {
			const A = r.child();
			if (!S.includes(e)) throw new Error(`log level ${e} is not available. available log levels are: ${S.join(", ")}`);
			return A.logLevel = x[e], A.shouldUseGlobalConfig = !1, A.debug(`setting log level to ${e} (${x[e]})`), A;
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
	}, A = () => r.shouldUseGlobalConfig ? ae() : r.logLevel, i = () => r.shouldUseGlobalConfig ? ne.timeFormatter : r.timeFormatter ?? ((e) => e.toISOString()), t = (e) => null != e && e.length > 0 ? Object.keys(r.fields).length > 0 ? [r.fields, ...e] : e : r.fields, f = (e, A, i) => {
		const t = r.shouldUseGlobalConfig ? oe() : r.format;
		if (te() && t === j.Pretty) {
			e.fields = Object.fromEntries(Object.entries(e.fields).filter(([e, r]) => {
				if ("isNestSystemModule" === e || "nestSystemModule" === e || "context" === e) return [e, r];
			}));
			const t = i ?? r.fields;
			Array.isArray(t) && t.length > 0 ? console[A]($(e), ...t) : Object.keys(t).length > 0 ? console[A]($(e), t) : console[A]($(e));
			return;
		}
		const f = t === j.Pretty ? $(e) : JSON.stringify(e);
		console[A](f);
	}, n = {
		[L.Debug]: ee,
		[L.Verbose]: re,
		[L.Log]: Ae,
		[L.Warning]: ie
	}, a = {
		[L.Debug]: "debug",
		[L.Verbose]: "log",
		[L.Log]: "log",
		[L.Warning]: "warn"
	}, o = (e, o, s) => {
		const c = A();
		if (!(0, n[e])(c)) return;
		const u = t(s), l = q(e, r.context, u, o, i());
		f(l, a[e], u);
	};
	return r.debug = (e, ...r) => {
		o(L.Debug, e, r);
	}, r.verbose = (e, ...r) => {
		o(L.Verbose, e, r);
	}, r.log = (e, ...r) => {
		o(L.Log, e, r);
	}, r.warn = (e, ...r) => {
		o(L.Warning, e, r);
	}, r.error = (e, n, ...a) => {
		if (!(A() >= H.Error)) return;
		const o = t(a), s = function(e, r, A, i, t, f) {
			const n = q(e, r, A, i, f);
			return null != t && (n.errored = !0, n.error = { stack: t }), n;
		}(L.Error, r.context, o, e, n, i());
		f(s, "error", o);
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
				const t = r.add(e);
				t.onsuccess = () => A(), t.onerror = () => i(/* @__PURE__ */ new Error("Failed to add log"));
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
			const t = A.slice(0, A.length - i);
			for (const f of t) void 0 !== f.id && await new Promise((r, A) => {
				const i = e.delete(f.id);
				i.onsuccess = () => r(), i.onerror = () => A(/* @__PURE__ */ new Error("Failed to delete log"));
			});
		} catch (e) {}
	}
}.getInstance();
let le = (e) => crypto.getRandomValues(new Uint8Array(e)), be = (e, r = 21) => ((e, r, A) => {
	let i = (2 << Math.log2(e.length - 1)) - 1, t = -~(1.6 * i * r / e.length);
	return (f = r) => {
		let n = "";
		for (;;) {
			let r = A(t), a = 0 | t;
			for (; a--;) if (n += e[r[a] & i] || "", n.length >= f) return n;
		}
	};
})(e, 0 | r, le), ke = (e = 21) => {
	let r = "", A = crypto.getRandomValues(new Uint8Array(e |= 0));
	for (; e--;) r += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict"[63 & A[e]];
	return r;
};
const ge = "spavatar_client_id";
const ve = be("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789", 12);
function de() {
	const e = /* @__PURE__ */ new Date();
	return `${e.getUTCFullYear()}${String(e.getUTCMonth() + 1).padStart(2, "0")}${String(e.getUTCDate()).padStart(2, "0")}${String(e.getUTCHours()).padStart(2, "0")}${String(e.getUTCMinutes()).padStart(2, "0")}${String(e.getUTCSeconds()).padStart(2, "0")}_${ve()}`;
}
const he = be("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789", 12);
const we = new class {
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
		return this.ids.sessionId || (this.ids.sessionId = he()), this.ids.sessionId;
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
].join("|")})\\b`, "gi"), pe = /[\u4e00-\u9fff\u3400-\u4dbf\uf900-\ufaff]/, me = [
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
function Be(e) {
	let r = e;
	for (const { reg: A, replacement: i } of me) r = r.replace(A, i);
	return r;
}
function Ce(e) {
	return r = e, pe.test(r) || function(e) {
		return Pe.test(e);
	}(e) ? {
		shouldPersist: !1,
		sanitized: e
	} : {
		shouldPersist: !0,
		sanitized: Be(e)
	};
	var r;
}
(function(e) {
	if (!U.includes(e)) throw new Error(`log level ${e} is not available. available log levels are: ${U.join(", ")}`);
	ne.logLevel = e, ne.configured = !0;
})(H.Warning);
const Qe = (De = "Web", function(e) {
	const r = b.default.parse(/* @__PURE__ */ new Error())[1], A = r.fileName?.replace("async", "").trim() ?? "", i = T.join(...A.split(T.sep).slice(-2));
	return se(fe(A, e = e ?? `${i}:${r.lineNumber}`));
}(De).useGlobalConfig()).useGlobalConfig();
var De;
ue.initialize().catch(() => {});
let ye = ce.off;
async function Ie(e, r, A = {}) {
	try {
		const { shouldPersist: i, sanitized: t } = Ce(e);
		if (!i) return;
		const f = function() {
			throw new Error("[AvatarKit] AvatarSDK module has not been evaluated");
		}().version, n = we.getAppId(), a = we.getUserId(), o = {
			level: r,
			ts: Date.now(),
			msg: t,
			extra: {
				...A,
				_category: "Web",
				sdk_version: f || "",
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
var Le = class {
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
}, je = class {
	getLogger(e, r, A) {
		var i;
		return null !== (i = this._getDelegateLogger(e, r, A)) && void 0 !== i ? i : new Le(this, e, r, A);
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
		this._proxyLoggerProvider = new je();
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
		delete Fe[Te], this._proxyLoggerProvider = new je();
	}
}).getInstance();
const Ve = "1.9.1", Xe = /^(\d+)\.(\d+)\.(\d+)(-(.+))?$/;
const xe = function(e) {
	const r = /* @__PURE__ */ new Set([e]), A = /* @__PURE__ */ new Set(), i = e.match(Xe);
	if (!i) return () => !1;
	const t = +i[1], f = +i[2], n = +i[3];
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
		return null != i[4] || t !== s ? a(e) : 0 === t ? f === c && n <= u ? o(e) : a(e) : f <= c ? o(e) : a(e);
	};
}(Ve), Ye = Ve.split(".")[0], Se = Symbol.for(`opentelemetry.js.api.${Ye}`), Oe = "object" == typeof globalThis ? globalThis : "object" == typeof self ? self : "object" == typeof window ? window : "object" == typeof global ? global : {};
function Ue(e, r, A, i = !1) {
	var t;
	const f = Oe[Se] = null !== (t = Oe[Se]) && void 0 !== t ? t : { version: Ve };
	if (!i && f[e]) {
		const r = /* @__PURE__ */ new Error(`@opentelemetry/api: Attempted duplicate registration of API: ${e}`);
		return A.error(r.stack || r.message), !1;
	}
	if ("1.9.1" !== f.version) {
		const r = /* @__PURE__ */ new Error(`@opentelemetry/api: Registration of version v${f.version} for ${e} does not match previously registered API v${Ve}`);
		return A.error(r.stack || r.message), !1;
	}
	return f[e] = r, A.debug(`@opentelemetry/api: Registered a global for ${e} v${Ve}.`), !0;
}
function Je(e) {
	var r, A;
	const i = null === (r = Oe[Se]) || void 0 === r ? void 0 : r.version;
	if (i && xe(i)) return null === (A = Oe[Se]) || void 0 === A ? void 0 : A[e];
}
function Ke(e, r) {
	r.debug(`@opentelemetry/api: Unregistering a global for ${e} v${Ve}.`);
	const A = Oe[Se];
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
			var i, t, f;
			if (e === r) {
				const e = /* @__PURE__ */ new Error("Cannot use diag as the logger for itself. Please use a DiagLogger implementation like ConsoleDiagLogger or a custom implementation");
				return r.error(null !== (i = e.stack) && void 0 !== i ? i : e.message), !1;
			}
			"number" == typeof A && (A = { logLevel: A });
			const n = Je("diag"), a = function(e, r) {
				function A(A, i) {
					const t = r[A];
					return "function" == typeof t && e >= i ? t.bind(r) : function() {};
				}
				return e < qe.NONE ? e = qe.NONE : e > qe.ALL && (e = qe.ALL), r = r || {}, {
					error: A("error", qe.ERROR),
					warn: A("warn", qe.WARN),
					info: A("info", qe.INFO),
					debug: A("debug", qe.DEBUG),
					verbose: A("verbose", qe.VERBOSE)
				};
			}(null !== (t = A.logLevel) && void 0 !== t ? t : qe.INFO, e);
			if (n && !A.suppressOverrideMessage) {
				const e = null !== (f = (/* @__PURE__ */ new Error()).stack) && void 0 !== f ? f : "<failed to generate stacktrace>";
				n.warn(`Current logger will be overwritten from ${e}`), a.warn(`Current logger will overwrite one already registered from ${e}`);
			}
			return Ue("diag", a, r, !0);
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
		return fr;
	}
	createHistogram(e, r) {
		return nr;
	}
	createCounter(e, r) {
		return tr;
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
}(), tr = new class extends rr {
	add(e, r) {}
}(), fr = new class extends rr {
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
}(), lr = "metrics";
(class e {
	constructor() {}
	static getInstance() {
		return this._instance || (this._instance = new e()), this._instance;
	}
	setGlobalMeterProvider(e) {
		return Ue(lr, e, er.instance());
	}
	getMeterProvider() {
		return Je(lr) || ur;
	}
	getMeter(e, r, A) {
		return this.getMeterProvider().getMeter(e, r, A);
	}
	disable() {
		Ke(lr, er.instance());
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
			const i = this.db.transaction([vr], "readwrite"), t = i.objectStore(vr);
			let f = e.length;
			const n = () => {
				0 === --f && A(r);
			};
			for (const a of e) {
				const e = t.get(a);
				e.onsuccess = () => {
					void 0 !== e.result && (r.add(a), t.delete(a)), n();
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
async function hr(e, r, A) {
	const i = performance.now();
	let t, f, n = "transport_error";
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
		t = i.status, A?.(), n = "response_body_error";
		const f = await i.text();
		if (!i.ok) throw n = void 0, /* @__PURE__ */ new Error(`bootstrap HTTP ${i.status}`);
		return n = "response_decode_error", JSON.parse(f);
	} catch (a) {
		throw f = r?.aborted ? "cancelled" : n, a;
	} finally {
		(function(e) {
			const { operation: r, method: A, durationMs: i, statusCode: t, serverAddress: f, errorType: n } = e, a = {
				"http.request.method": A,
				operation: r || "_OTHER"
			};
			f && (a["server.address"] = f), "number" == typeof t ? a["http.response.status_code"] = t : a["error.type"] = "transport_error", n && (a["error.type"] = n);
		})({
			operation: "/bootstrap",
			method: "POST",
			durationMs: Math.round(performance.now() - i),
			statusCode: t,
			serverAddress: "global.spatialwalk.top",
			errorType: f
		});
	}
}
const wr = new class {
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
			const i = performance.now(), t = (await hr({
				appId: this.appId,
				sdkVersion: this.sdkVersion,
				region: "auto",
				platform: this.platform
			}, e.signal, () => {
				r = performance.now(), A = Date.now();
			}))?.time_sync;
			if (!t || "number" != typeof t.server_receive_ms || "number" != typeof t.server_send_ms) return null;
			const f = r - i - (t.server_send_ms - t.server_receive_ms), n = t.server_send_ms + f / 2;
			return {
				rttNet: Math.max(0, f),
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
	return mr(e);
}
function mr(e) {
	if ("object" == typeof (r = e) && null !== r && Pr in r) return function(e) {
		if ("mono" === e[Pr]) return wr.resolveMono(e.value);
	}(e);
	var r;
	if (Array.isArray(e)) {
		let r = null;
		for (let A = 0; A < e.length; A++) {
			const i = mr(e[A]);
			i !== e[A] && (r || (r = [...e]), r[A] = i);
		}
		return r ?? e;
	}
	if ("object" == typeof e && null !== e) {
		const r = e;
		let A = null;
		for (const [e, i] of Object.entries(r)) {
			const t = mr(i);
			t !== i && (A || (A = { ...r }), A[e] = t);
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
	wr.isReady() ? function(e, r, A, i) {
		A = pr(A);
		const t = wr.localAt(i), f = wr.serverAt(i);
		null !== f && (A = {
			...A,
			server_timestamp: f
		});
		dr.add({
			event: e,
			level: r,
			contents: A,
			timestamp: t
		}).then((i) => {
			({ ...A });
		}).catch((i) => {
			if (ze.warn("[OTel] event-store write failed, emitting without persistence:", i instanceof Error ? i.message : String(i)), Qr);
			else Dr.push({
				event: e,
				level: r,
				contents: A,
				timestamp: t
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
	}(A), t = we.getSessionToken() ?? "", f = {
		session_token_suffix: t ? t.slice(-8) : "",
		connection_id: we.getConnectionId() ?? "",
		...Gr(),
		...i
	}, n = Nr[r] ?? "log", a = Object.entries(i).map(([e, r]) => `${e}=${r}`).join(", ");
	return ze[n](`[Telemetry] ${e} [${a}]`), f;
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
function Fr(e) {
	let r = 2166136261;
	for (let A = 0; A < e.length; A++) r ^= e.charCodeAt(A), r = Math.imul(r, 16777619);
	return r >>> 0;
}
const Hr = (() => {
	const e = /* @__PURE__ */ new Uint32Array(256);
	for (let r = 0; r < 256; r++) {
		let A = r << 24;
		for (let e = 0; e < 8; e++) A = 2147483648 & A ? A << 1 ^ 79764919 : A << 1;
		e[r] = A >>> 0;
	}
	return e;
})();
var Lr = class {
	stream = null;
	currentReqId = null;
	inputSampleRate;
	constructor(e) {
		this.inputSampleRate = e;
	}
	isStreamOpen(e) {
		return this.currentReqId === e && null !== this.stream;
	}
	startStream(e) {
		return this.currentReqId = e, this.stream = {
			serial: Fr(e),
			pageSeq: 0,
			granulePos: 312
		}, [this.buildOpusHeadPage(this.stream), this.buildOpusTagsPage(this.stream)];
	}
	addPacket(e, r) {
		const A = this.requireStream();
		return A.granulePos += r, this.buildAudioPage(A, e, !1);
	}
	addPackets(e, r) {
		if (0 === e.length) return [];
		const A = this.requireStream(), i = [];
		for (let t = 0; t < e.length; t += 100) {
			const f = e.slice(t, t + 100);
			A.granulePos += r * f.length, i.push(this.buildPage(A, f, A.granulePos, !1, !1));
		}
		return i;
	}
	finishStream(e, r = 0) {
		const A = this.requireStream();
		let i;
		return e && e.length > 0 ? (A.granulePos += r, i = this.buildAudioPage(A, e, !0)) : i = this.buildAudioPage(A, /* @__PURE__ */ new Uint8Array(0), !0), this.stream = null, this.currentReqId = null, [i];
	}
	reset() {
		this.stream = null, this.currentReqId = null;
	}
	toGranule(e) {
		return Math.round(48e3 * e / this.inputSampleRate);
	}
	requireStream() {
		if (!this.stream) throw new Error("OggMuxer: no stream open — call startStream first");
		return this.stream;
	}
	buildOpusHeadPage(e) {
		const r = /* @__PURE__ */ new Uint8Array(19), A = new DataView(r.buffer);
		return r.set([
			79,
			112,
			117,
			115,
			72,
			101,
			97,
			100
		], 0), r[8] = 1, r[9] = 1, A.setUint16(10, 312, !0), A.setUint32(12, this.inputSampleRate, !0), A.setInt16(16, 0, !0), r[18] = 0, this.buildPage(e, [r], 0, !0, !1);
	}
	buildOpusTagsPage(e) {
		const r = new TextEncoder().encode("avatarkit-web"), A = new Uint8Array(12 + r.length + 4), i = new DataView(A.buffer);
		return A.set([
			79,
			112,
			117,
			115,
			84,
			97,
			103,
			115
		], 0), i.setUint32(8, r.length, !0), A.set(r, 12), i.setUint32(12 + r.length, 0, !0), this.buildPage(e, [A], 0, !1, !1);
	}
	buildAudioPage(e, r, A) {
		const i = r.length > 0 ? [r] : [];
		return this.buildPage(e, i, e.granulePos, !1, A);
	}
	buildPage(e, r, A, i, t) {
		const f = [];
		for (const u of r) {
			let e = u.length;
			for (; e >= 255;) f.push(255), e -= 255;
			f.push(e);
		}
		0 === f.length && f.push(0);
		const n = r.reduce((e, r) => e + r.length, 0), a = (i ? 2 : 0) | (t ? 4 : 0), o = new Uint8Array(27 + f.length + n), s = new DataView(o.buffer);
		o.set([
			79,
			103,
			103,
			83
		], 0), o[4] = 0, o[5] = a, s.setUint32(6, A >>> 0, !0), s.setUint32(10, Math.floor(A / 4294967296) >>> 0, !0), s.setUint32(14, e.serial >>> 0, !0), s.setUint32(18, e.pageSeq >>> 0, !0), s.setUint32(22, 0, !0), o[26] = f.length, o.set(f, 27);
		let c = 27 + f.length;
		for (const u of r) o.set(u, c), c += u.length;
		return s.setUint32(22, function(e) {
			let r = 0;
			for (let A = 0; A < e.length; A++) r = (r << 8 ^ Hr[255 & (r >>> 24 ^ e[A])]) >>> 0;
			return r >>> 0;
		}(o) >>> 0, !0), e.pageSeq++, o;
	}
};
var jr = class {
	sampleRate;
	frameSamples;
	opus;
	muxer;
	currentReqId = null;
	pcmRemainder = /* @__PURE__ */ new Int16Array(0);
	constructor(e, r = 24e3) {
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
		})(), this.sampleRate = e, this.frameSamples = Math.round(20 * e / 1e3), this.muxer = new Lr(e), this.opus = new u.default(e, 1, 2049, { wasm: !1 }), r > 0 && this.opus.setBitrate(r);
		try {
			this.opus.encoderCTL(4006, 1), this.opus.encoderCTL(4010, 10), this.opus.encoderCTL(4024, -1e3), this.opus.encoderCTL(4036, 16), this.opus.encoderCTL(4016, 0), this.opus.encoderCTL(4012, 0), this.opus.encoderCTL(4014, 0);
		} catch (A) {
			ze.warn("[Opus][Codec] Failed to apply encoder CTLs:", A instanceof Error ? A.message : String(A));
		}
	}
	encode(e, r, A, i, t) {
		const f = [], n = t ?? ((e) => {
			f.push(...e);
		});
		e !== this.currentReqId && (this.currentReqId = e, this.pcmRemainder = /* @__PURE__ */ new Int16Array(0), n(this.muxer.startStream(e)));
		const a = this.bytesToInt16(r);
		let o = a;
		this.pcmRemainder.length > 0 && (o = new Int16Array(this.pcmRemainder.length + a.length), o.set(this.pcmRemainder, 0), o.set(a, this.pcmRemainder.length));
		const s = this.muxer.toGranule(this.frameSamples), c = Math.round(50);
		let u = [], l = 0;
		const b = () => {
			if (0 === u.length) return;
			const e = this.muxer.addPackets(u, s);
			u = [], n(e);
		};
		for (; o.length - l >= this.frameSamples;) {
			const e = o.subarray(l, l + this.frameSamples);
			l += this.frameSamples;
			const r = this.encodeFrame(e);
			r && (u.push(r), i?.(2 * e.length)), t && u.length >= c && b();
		}
		return b(), this.pcmRemainder = o.slice(l), A && (n(this.flush()), this.currentReqId = null), f;
	}
	reset() {
		this.currentReqId = null, this.pcmRemainder = /* @__PURE__ */ new Int16Array(0), this.muxer.reset();
	}
	destroy() {
		this.reset();
		try {
			this.opus.delete();
		} catch (e) {
			ze.warn("[Opus][Codec] Failed to delete opus encoder:", e instanceof Error ? e.message : String(e));
		}
	}
	flush() {
		const e = this.pcmRemainder;
		if (e.length > 0) {
			const r = new Int16Array(this.frameSamples);
			r.set(e, 0);
			const A = this.encodeFrame(r);
			if (this.pcmRemainder = /* @__PURE__ */ new Int16Array(0), A) return this.muxer.finishStream(A, this.muxer.toGranule(e.length));
		}
		return this.muxer.finishStream();
	}
	encodeFrame(e) {
		try {
			const r = new Uint8Array(e.buffer, e.byteOffset, e.byteLength), A = this.opus.encode(r, this.frameSamples);
			return new Uint8Array(A);
		} catch (r) {
			return ze.error("[Opus][Codec] Opus encode failed:", r instanceof Error ? r.stack || r.message : String(r)), Tr("opus_codec_failed", "error", {
				direction: "encode",
				reason: r instanceof Error ? r.message : String(r)
			}, { rateLimit: !0 }), null;
		}
	}
	bytesToInt16(e) {
		const r = e.byteLength - e.byteLength % 2;
		return r <= 0 ? /* @__PURE__ */ new Int16Array(0) : new Int16Array(e.slice(0, r));
	}
};
let Rr = null;
const Vr = (e, r) => self.postMessage(e, r ?? []);
self.onmessage = (e) => {
	const r = e.data;
	try {
		switch (r.type) {
			case "init":
				Rr?.destroy(), Rr = new jr(r.sampleRate, r.bitrate), Vr({ type: "ready" });
				break;
			case "encode": {
				if (!Rr) return void Vr({
					type: "error",
					seq: r.seq,
					message: "encoder not initialized"
				});
				const e = [], A = [];
				Rr.encode(r.reqId, r.pcm, r.end, (r) => {
					e.push(r), A.push(performance.timeOrigin + performance.now());
				}, (e) => {
					const A = e.map((e) => e.buffer);
					Vr({
						type: "pages",
						reqId: r.reqId,
						seq: r.seq,
						end: r.end,
						pages: e,
						last: !1
					}, A);
				}), Vr({
					type: "pages",
					reqId: r.reqId,
					seq: r.seq,
					end: r.end,
					pages: [],
					frames: e,
					frameTs: A,
					last: !0
				});
				break;
			}
			case "destroy": Rr?.destroy(), Rr = null, Vr({ type: "destroyed" });
		}
	} catch (A) {
		const e = A instanceof Error ? A.message : String(A);
		Vr({
			type: "error",
			seq: r.seq ?? -1,
			message: e
		});
	}
};
