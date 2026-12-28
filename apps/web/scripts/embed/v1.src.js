/**
 * VoiceAI embed script v1
 *
 * Usage:
 *   <div id="voiceai"></div>
 *   <script src="https://app.example.com/embed/v1.js"></script>
 *   <script>
 *     VoiceAI.init({
 *       token: "...",
 *       agentId: "...",
 *       baseUrl: "https://app.example.com",
 *       container: "#voiceai",
 *       metadata: { ... },
 *       ui: { theme: "light" },
 *       onSessionStart: function (event) { event.sessionId; }
 *     }).then(function (result) { result.sessionId; });
 *   </script>
 */
(function (global) {
	"use strict";

	var MOUNT_ATTR = "data-voiceai-embed";
	var STYLE_ID = "voiceai-embed-v1-styles";

	function resolveScriptBaseUrl() {
		try {
			var scripts = document.getElementsByTagName("script");
			for (var i = scripts.length - 1; i >= 0; i--) {
				var src = scripts[i].src || "";
				if (src.indexOf("/embed/v1.js") !== -1) {
					return new URL(src).origin;
				}
			}
		} catch (e) {
			/* ignore */
		}
		return "";
	}

	function ensureStyles() {
		if (document.getElementById(STYLE_ID)) {
			return;
		}
		var style = document.createElement("style");
		style.id = STYLE_ID;
		style.textContent =
			"[" +
			MOUNT_ATTR +
			"]{position:relative;box-sizing:border-box;width:100%;height:100%;min-height:100dvh;border:0;border-radius:0;overflow:hidden;background:#0b0b0c;font-family:ui-sans-serif,system-ui,-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif}" +
			"[" +
			MOUNT_ATTR +
			"] iframe{position:absolute;inset:0;width:100%;height:100%;border:0}" +
			"[" +
			MOUNT_ATTR +
			"] .voiceai-embed-status{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;padding:24px;text-align:center;color:#f5f5f5;box-sizing:border-box}" +
			"[" +
			MOUNT_ATTR +
			"] .voiceai-embed-status h2{margin:0;font-size:16px;font-weight:600}" +
			"[" +
			MOUNT_ATTR +
			"] .voiceai-embed-status p{margin:0;font-size:13px;opacity:0.75;max-width:28rem;line-height:1.45}" +
			"[" +
			MOUNT_ATTR +
			"].voiceai-theme-light{background:#f7f7f8}" +
			"[" +
			MOUNT_ATTR +
			"].voiceai-theme-light .voiceai-embed-status{color:#111}" +
			"[" +
			MOUNT_ATTR +
			"].voiceai-embed-sized{min-height:0;border-radius:12px}";
		document.head.appendChild(style);
	}

	function ensureBody() {
		return new Promise(function (resolve) {
			if (document.body) {
				resolve(document.body);
				return;
			}
			if (document.readyState === "loading") {
				document.addEventListener("DOMContentLoaded", function () {
					resolve(document.body);
				});
				return;
			}
			var tries = 0;
			var timer = setInterval(function () {
				tries += 1;
				if (document.body || tries > 50) {
					clearInterval(timer);
					resolve(document.body);
				}
			}, 20);
		});
	}

	function resolveContainer(options) {
		if (options.container) {
			if (typeof options.container === "string") {
				var el = document.querySelector(options.container);
				if (!el) {
					throw new Error(
						'VoiceAI.init: container "' +
							options.container +
							'" not found',
					);
				}
				return el;
			}
			return options.container;
		}
		var existing = document.querySelector("[" + MOUNT_ATTR + "]");
		if (existing && existing.parentNode) {
			return existing.parentNode;
		}
		if (!document.body) {
			throw new Error(
				"VoiceAI.init: document.body is not ready; pass container or wait for DOMContentLoaded",
			);
		}
		var wrap = document.createElement("div");
		document.body.appendChild(wrap);
		return wrap;
	}

	function clearMount(container) {
		var nodes = container.querySelectorAll("[" + MOUNT_ATTR + "]");
		for (var i = 0; i < nodes.length; i++) {
			nodes[i].parentNode && nodes[i].parentNode.removeChild(nodes[i]);
		}
	}

	function resolveHeight(height) {
		if (height == null || height === "") {
			return null;
		}
		if (typeof height === "number" && isFinite(height)) {
			return height + "px";
		}
		return String(height);
	}

	function isFillHeight(value) {
		if (!value) {
			return true;
		}
		var normalized = String(value).trim().toLowerCase();
		return (
			normalized === "100%" ||
			normalized === "100vh" ||
			normalized === "100dvh" ||
			normalized === "100svh" ||
			normalized === "fill" ||
			normalized === "fullscreen"
		);
	}

	function createMount(container, theme, height) {
		ensureStyles();
		clearMount(container);
		var mount = document.createElement("div");
		mount.setAttribute(MOUNT_ATTR, "1");
		var classes = [];
		if (theme === "light") {
			classes.push("voiceai-theme-light");
		}
		var resolved = resolveHeight(height);
		if (resolved && !isFillHeight(resolved)) {
			classes.push("voiceai-embed-sized");
			mount.style.height = resolved;
			mount.style.minHeight = resolved;
		} else if (resolved) {
			// Explicit viewport/parent fill — keep responsive full-bleed defaults.
			mount.style.height =
				resolved === "fill" || resolved === "fullscreen"
					? "100dvh"
					: resolved;
			mount.style.minHeight = mount.style.height;
		}
		if (classes.length) {
			mount.className = classes.join(" ");
		}
		container.appendChild(mount);
		return mount;
	}

	function showStatus(mount, title, detail) {
		mount.innerHTML = "";
		var box = document.createElement("div");
		box.className = "voiceai-embed-status";
		var h = document.createElement("h2");
		h.textContent = title;
		var p = document.createElement("p");
		p.textContent = detail;
		box.appendChild(h);
		box.appendChild(p);
		mount.appendChild(box);
	}

	function mapError(code, fallbackMessage) {
		switch (code) {
			case "invalid_token":
				return {
					title: "Invalid embed configuration",
					detail: "The embed token or agent id is invalid. Check Access → Embed.",
				};
			case "domain_not_allowed":
				return {
					title: "Domain not allowed",
					detail:
						fallbackMessage ||
						"This site is not on the agent's allowed domain list.",
				};
			case "unpublished":
				return {
					title: "Agent unavailable",
					detail: "This agent is not published yet.",
				};
			case "usage_limit":
				return {
					title: "Usage limit reached",
					detail: "This agent has reached its trial usage limit.",
				};
			default:
				return {
					title: "Unable to start session",
					detail:
						fallbackMessage || "Something went wrong. Try again.",
				};
		}
	}

	function parseErrorBody(body) {
		if (!body || typeof body !== "object") {
			return { code: null, message: null };
		}
		var code =
			(body.data && body.data.code) ||
			body.code ||
			(typeof body.message === "string" &&
			/^(invalid_token|domain_not_allowed|unpublished|usage_limit|bad_request)$/.test(
				body.message,
			)
				? body.message
				: null);
		var message = typeof body.message === "string" ? body.message : null;
		return { code: code, message: message };
	}

	function appendJoinParams(joinUrl, theme) {
		var url = new URL(joinUrl);
		url.searchParams.set("embed", "1");
		if (theme === "light" || theme === "dark") {
			url.searchParams.set("theme", theme);
		}
		return url.toString();
	}

	// UUID v4. crypto.randomUUID is missing on insecure origins and older browsers.
	function createSessionId() {
		var bytes = crypto.getRandomValues(new Uint8Array(16));
		bytes[6] = (bytes[6] & 0x0f) | 0x40;
		bytes[8] = (bytes[8] & 0x3f) | 0x80;
		var hex = "";
		for (var i = 0; i < bytes.length; i++) {
			hex += (bytes[i] + 0x100).toString(16).slice(1);
		}
		return hex.replace(/^(.{8})(.{4})(.{4})(.{4})/, "$1-$2-$3-$4-");
	}

	async function init(options) {
		options = options || {};
		var token = options.token;
		var agentId = options.agentId;
		var baseUrl = (options.baseUrl || resolveScriptBaseUrl() || "").replace(
			/\/$/,
			"",
		);
		var theme = (options.ui && options.ui.theme) || undefined;
		var height = options.height;

		if (!token || !agentId) {
			throw new Error("VoiceAI.init requires token and agentId");
		}
		if (!baseUrl) {
			throw new Error(
				"VoiceAI.init requires baseUrl (or load the script from the app origin)",
			);
		}

		await ensureBody();
		var container = resolveContainer(options);
		var mount = createMount(container, theme, height);

		showStatus(mount, "Loading…", "Preparing join page.");

		var lobbyUrl = new URL(baseUrl + "/join/embed");
		lobbyUrl.searchParams.set("token", token);
		lobbyUrl.searchParams.set("agentId", agentId);
		lobbyUrl.searchParams.set("embed", "1");
		if (theme === "light" || theme === "dark") {
			lobbyUrl.searchParams.set("theme", theme);
		}

		var sessionId = createSessionId();
		var embedConfig = {
			type: "voiceai-embed-config",
			sessionId: sessionId,
			metadata: options.metadata || undefined,
			name: options.name || undefined,
			externalId: options.externalId || options.id || undefined,
			participantName: options.participantName || undefined,
			ui: theme ? { theme: theme } : undefined,
		};

		mount.innerHTML = "";
		var iframe = document.createElement("iframe");
		iframe.src = lobbyUrl.toString();
		iframe.title = "VoiceAI session";
		// Explicit * so nested cross-origin join pages inherit mic/camera.
		iframe.allow =
			"microphone *; camera *; geolocation *; autoplay *; clipboard-write *; fullscreen *";
		iframe.setAttribute("allowfullscreen", "true");
		mount.appendChild(iframe);

		var appOrigin = lobbyUrl.origin;
		window.addEventListener("message", function (event) {
			if (
				event.source !== iframe.contentWindow ||
				event.origin !== appOrigin
			) {
				return;
			}
			var data = event.data || {};
			if (data.type === "voiceai-embed-ready") {
				announceParent();
			} else if (
				data.type === "voiceai-embed-session-started" &&
				typeof options.onSessionStart === "function"
			) {
				options.onSessionStart({ sessionId: data.sessionId });
			}
		});

		// document.referrer is dropped on https→http.
		// Announce so the join page can read event.origin, which the browser sets.
		function announceParent() {
			try {
				if (!iframe.contentWindow) {
					return;
				}
				iframe.contentWindow.postMessage(
					{ type: "voiceai-embed-parent" },
					"*",
				);
				iframe.contentWindow.postMessage(embedConfig, "*");
			} catch (e) {
				/* ignore */
			}
		}
		iframe.addEventListener("load", announceParent);
		var ticks = 0;
		var announcer = setInterval(function () {
			announceParent();
			ticks += 1;
			if (ticks >= 20) {
				clearInterval(announcer);
			}
		}, 250);

		return {
			ok: true,
			sessionId: sessionId,
			joinRoomLink: null,
			iframe: iframe,
			mount: mount,
		};
	}

	var api = {
		init: init,
		version: "1",
	};

	global.VoiceAI = api;
})(typeof window !== "undefined" ? window : globalThis);
