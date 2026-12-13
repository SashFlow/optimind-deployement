/**
 * VoiceAI embed script v1
 *
 * Usage:
 *   <script src="https://app.example.com/embed/v1.js"></script>
 *   <script>
 *     VoiceAI.init({
 *       token: "...",
 *       agentId: "...",
 *       baseUrl: "https://app.example.com",
 *       metadata: { ... },
 *       ui: { theme: "light" }
 *     });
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
			"]{position:relative;width:100%;min-height:560px;border:0;border-radius:12px;overflow:hidden;background:#0b0b0c;font-family:ui-sans-serif,system-ui,-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif}" +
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
			"].voiceai-theme-light .voiceai-embed-status{color:#111}";
		document.head.appendChild(style);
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

	function createMount(container, theme, height) {
		ensureStyles();
		clearMount(container);
		var mount = document.createElement("div");
		mount.setAttribute(MOUNT_ATTR, "1");
		if (theme === "light") {
			mount.className = "voiceai-theme-light";
		}
		if (height) {
			mount.style.minHeight =
				typeof height === "number" ? height + "px" : String(height);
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
					detail:
						"The embed token or agent id is invalid. Check Access → Embed.",
				};
			case "domain_not_allowed":
				return {
					title: "Domain not allowed",
					detail:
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
					detail:
						"This agent has reached its trial usage limit.",
				};
			default:
				return {
					title: "Unable to start session",
					detail: fallbackMessage || "Something went wrong. Try again.",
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
		var message =
			typeof body.message === "string" ? body.message : null;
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

		var container = resolveContainer(options);
		var mount = createMount(container, theme, height);

		showStatus(mount, "Starting session…", "Please wait.");

		var payload = {
			token: token,
			agentId: agentId,
			metadata: options.metadata || undefined,
			name: options.name || undefined,
			externalId: options.externalId || options.id || undefined,
			participantName: options.participantName || undefined,
			ui: theme ? { theme: theme } : undefined,
		};

		var response;
		try {
			response = await fetch(baseUrl + "/api/sessions/embed/v1/init", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify(payload),
				credentials: "omit",
			});
		} catch (err) {
			var net = mapError("bad_request", "Network error contacting VoiceAI.");
			showStatus(mount, net.title, net.detail);
			return { ok: false, error: "network" };
		}

		var body = null;
		try {
			body = await response.json();
		} catch (e) {
			body = null;
		}

		if (!response.ok) {
			var parsed = parseErrorBody(body);
			var mapped = mapError(
				parsed.code,
				parsed.message || "Request failed (" + response.status + ").",
			);
			showStatus(mount, mapped.title, mapped.detail);
			return { ok: false, error: parsed.code || "bad_request" };
		}

		var joinLink =
			body && (body.join_room_link || body.joinRoomLink);
		if (!joinLink) {
			var missing = mapError(
				"bad_request",
				"Server did not return a join link.",
			);
			showStatus(mount, missing.title, missing.detail);
			return { ok: false, error: "bad_request" };
		}

		mount.innerHTML = "";
		var iframe = document.createElement("iframe");
		iframe.src = appendJoinParams(joinLink, theme);
		iframe.title = "VoiceAI session";
		iframe.allow = "microphone; camera; autoplay; clipboard-write";
		iframe.setAttribute("allowfullscreen", "true");
		mount.appendChild(iframe);

		return {
			ok: true,
			sessionId: body.session_id || body.sessionId || null,
			joinRoomLink: joinLink,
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
