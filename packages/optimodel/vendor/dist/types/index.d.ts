/**
 * Unified public types & interfaces
 */
export declare enum DrivingServiceMode {
    /** Driven by SDK directly */
    direct = "direct",
    /** Driven by host application */
    backend = "backend",
    /**
     * Use this **only** when driving the avatar through the companion RTC SDK,
     * `@spatius/avatarkit-rtc`. If you are not using that package, stay on
     * `direct` / `backend` — do not switch to this because it looks newer.
     *
     * **Telemetry dimension only — it gates no behaviour.** Every session reports
     * `dsm`; without a value of its own, RTC traffic would be indistinguishable
     * from plain `backend` traffic on the dashboards.
     *
     * It deliberately does not unlock any API. RTC drives the avatar frame by
     * frame through `AvatarView.renderFrame` / `renderFromProtobuf`, which put the
     * view into pure-rendering mode on their own — it never calls the host-driven
     * feeding path (`yieldAudioData` / `yieldFramesData`) that `backend` exists
     * for. So the `=== backend` checks guarding those methods are left untouched:
     * loosening them for `rtc` would widen the reachable API surface without
     * enabling anything RTC actually uses.
     *
     * Note the two concepts sit at different levels and are not interchangeable:
     * pure-rendering mode is a per-frame runtime state of the render loop, while
     * this is a session-wide value declared once at `initialize`.
     */
    rtc = "rtc"
}
/**
 * Strategy for handling animation-frame starvation (animation frames can't keep up
 * with the audio clock).
 *
 * - `audioIndependent` (default): audio keeps playing, animation catches up; starvation
 *   is only reported as telemetry. This is the historical default behavior.
 * - `strictSync`: pause audio and wait when frames run out, resume once new frames
 *   arrive, notifying via `AvatarController.onPlaybackStall`.
 */
export declare enum FrameStarvationMode {
    audioIndependent = "audioIndependent",
    strictSync = "strictSync"
}
export declare enum LogLevel {
    /** Disable all logs */
    off = "off",
    /** Error logs only */
    error = "error",
    /** Warning and error logs */
    warning = "warning",
    /** All logs (info, warning, error), default value */
    all = "all"
}
export interface AudioFormat {
    /** Channel count, fixed to 1 (mono) */
    readonly channelCount: 1;
    /** Sample rate, supported: 8000, 16000, 22050, 24000, 32000, 44100, 48000, default: 16000 */
    readonly sampleRate: number;
    /**
     * Opus target bitrate in bits/sec, used when the SDK encodes the upstream to Opus.
     * Defaults to 48000. Higher = better quality but more upload; tune against the
     * bandwidth/quality tradeoff for your content.
     */
    readonly opusBitrate?: number;
    /**
     * Whether the SDK may compress the direct-mode uplink as Opus. Default false —
     * the uplink is raw PCM unless you opt in.
     *
     * Opus cuts the upload to roughly an eighth, at the cost of encoding on the
     * client. **On by default** — the uplink drops to roughly 1/8 the bytes, which
     * matters most on the mobile networks where playback stalls actually happen.
     * Set it to `false` to keep the raw PCM uplink (e.g. on low-end devices where
     * the encode cost is not worth the bandwidth saved).
     *
     * Only effective in direct mode: host mode has no uplink, and Opus input is
     * already Opus so there is nothing to encode. Independent of
     * `inputAudioFormat`, which describes what the host feeds in.
     *
     * Falls back to a raw PCM uplink (with a warning) when `sampleRate` is not one
     * of Opus's supported rates — see `AvatarSDK.initialize`.
     */
    readonly opusUplinkEnabled?: boolean;
    /**
     * Format of the audio the host feeds INTO the SDK (via `send` / `yieldAudioData`).
     * Fixed at SDK initialization for the whole session; do not change it per call.
     *
     * - 'pcm' (default): the host provides raw PCM16 mono.
     * - 'opus': the host provides Opus. The SDK decodes it back to PCM16 for local
     *   playback. Independent of the SDK's own upstream format to the driving
     *   service, which the SDK decides internally.
     *
     * Under 'opus', the SDK accepts either shape that TTS providers hand out, and
     * tells them apart from the bytes — it is not declared separately:
     *
     * - **Ogg Opus**, as file-style APIs return it (Azure
     *   `ogg-48khz-16bit-mono-opus`, Google `OGG_OPUS`). Any chunk boundary is fine.
     * - **Bare Opus packets, ONE PER CALL**, as streaming APIs push them over a
     *   WebSocket. The SDK wraps these into Ogg for you. They cannot be batched: an
     *   Opus packet carries no length of its own, so several concatenated into one
     *   buffer have no recoverable boundaries.
     *
     * Requirements, all reported via `onError` with
     * {@link ErrorCode.invalidAudioInput} rather than failing silently:
     *
     * - **Mono only.** The driving service's lip-sync model consumes mono; request
     *   it from your provider rather than relying on a downmix.
     * - **One shape per conversation.** Do not switch between Ogg and bare packets
     *   mid-round.
     * - **Ogg or bare packets only.** WebM, MP4, WAV and CAF are not demuxed, even
     *   when the Opus inside them would be valid.
     *
     * The configured {@link sampleRate} does not apply: Opus always decodes at
     * 48 kHz, and the SDK reports that rate for the session.
     */
    readonly inputAudioFormat?: 'pcm' | 'opus';
}
/** Options for creating an {@link AvatarView}. */
export interface AvatarViewOptions {
    /**
     * Audio format for THIS view. Defaults to `{ channelCount: 1, sampleRate: 16000 }`.
     *
     * Audio format is per-view, not global: two views in one page can run different
     * sample rates. Change any field later via `view.controller.setAudioFormat()`
     * (it lives on the controller, next to `initializeAudioContext` which you must
     * call after it).
     */
    readonly audioFormat?: AudioFormat;
}
/**
 * Height bounds for the render backing buffer, in physical pixels, used by
 * `AvatarSDK.setRenderResolutionConfig()`. Width follows the view's aspect
 * ratio. A bound left out is not applied.
 */
export interface RenderResolutionConfig {
    /**
     * Lower bound. A view shorter than this renders at `minHeight` and is scaled
     * down to fit, which keeps small avatars sharp at extra GPU cost.
     */
    readonly minHeight?: number;
    /**
     * Upper bound. A view taller than this renders at `maxHeight` and is scaled
     * up to fit, which saves GPU work on high-DPI displays.
     */
    readonly maxHeight?: number;
}
/**
 * Partial update for `controller.setAudioFormat()`: fields left out keep their
 * current value. `channelCount` is fixed at 1 and cannot be changed.
 */
export type AudioFormatPatch = Partial<Omit<AudioFormat, 'channelCount'>>;
export declare enum RenderQuality {
    standard = "standard",
    high = "high",
    ultra = "ultra"
}
/**
 * Result of `AvatarSDK.checkDeviceSupport()`.
 */
export declare enum DeviceSupport {
    /** The device can run the avatar. */
    supported = "supported",
    /**
     * Neither backend passed the real render/readback probe before its deadline.
     */
    renderNotSupported = "renderNotSupported",
    /**
     * The device can draw the avatar but is too slow for smooth playback. Never returned
     * by the web SDK, which does not judge performance; returned by the iOS and Android SDKs.
     */
    insufficientPerformance = "insufficientPerformance"
}
/**
 * Graphics API used to draw the avatar, set with `Configuration.renderBackend`.
 */
export declare enum RenderBackend {
    /** Let the SDK choose. Currently WebGPU when the browser provides it, otherwise WebGL2. */
    auto = "auto",
    /** Try WebGPU first; use WebGL2 if WebGPU is unavailable or fails to start. */
    webgpu = "webgpu",
    /** Try WebGL2 first; use WebGPU if WebGL2 is unavailable or fails to start. */
    webgl = "webgl"
}
/**
 * Options for `AvatarSDK.setAutoRenderQuality`.
 */
export interface AutoRenderQualityOptions {
    /**
     * Lowest tier the SDK may use. Default `standard`. Must not be above `maxQuality`. If
     * the current tier is lower when automatic adjustment is turned on, it is raised to
     * this tier immediately.
     */
    readonly minQuality?: RenderQuality;
    /**
     * Highest tier the SDK may use. Default `ultra`. If the current tier is higher when
     * automatic adjustment is turned on, it is lowered to this tier immediately.
     */
    readonly maxQuality?: RenderQuality;
    /** Raise the tier again, up to `maxQuality`, once the GPU load drops. Default `false`. */
    readonly allowUpgrade?: boolean;
    /**
     * How busy the GPU must be before the tier is lowered, as a fraction of one frame's
     * time budget (40 ms at 25 fps). Range 0.6 to 1.0. Default 0.8.
     */
    readonly loadThreshold?: number;
}
/** Why `AvatarSDK.onRenderQualityChanged` fired. */
export declare enum RenderQualityChangeReason {
    /** Automatic adjustment lowered the tier. */
    autoDowngrade = "auto_downgrade",
    /** Automatic adjustment raised the tier (only with `allowUpgrade`). */
    autoUpgrade = "auto_upgrade"
}
export interface Configuration {
    /** Region used to compose endpoint URLs (default 'us-west'). Not part of the public quickstart. */
    readonly region?: string;
    /** Driving service mode, default is direct */
    readonly drivingServiceMode?: DrivingServiceMode;
    /** Log level, default is off */
    readonly logLevel?: LogLevel;
    /** Custom endpoint overriding the region-derived host for both character API and driving WebSocket. */
    readonly customEndpoint?: string;
    /** Render quality tier, default is RenderQuality.ultra */
    readonly renderQuality?: RenderQuality;
    /**
     * Preferred graphics API, default is RenderBackend.auto. Applies to views created after
     * initialization. If the preferred API cannot start on this device, the other one is used;
     * the avatar fails to render only when neither WebGPU nor WebGL2 is available.
     */
    readonly renderBackend?: RenderBackend;
    /** Application-defined values sent unchanged in the initial driving-session handshake. */
    readonly extraParams?: Readonly<Record<string, string>>;
}
export declare enum LoadProgress {
    downloading = "downloading",
    completed = "completed",
    failed = "failed"
}
export interface LoadProgressInfo {
    type: LoadProgress;
    progress?: number;
    error?: Error;
}
export declare enum ConnectionState {
    disconnected = "disconnected",
    connecting = "connecting",
    connected = "connected",
    failed = "failed"
}
export declare enum AnimationType {
    idle = "idle",
    fallback = "fallback"
}
export declare enum TransitionType {
    none = "none",
    linear = "linear",
    bezier = "bezier"
}
export declare enum ConversationState {
    /** Idle state (breathing animation) */
    idle = "idle",
    /** Playing state */
    playing = "playing",
    /** Paused state */
    paused = "paused"
}
export declare enum ErrorCode {
    /** Session Token invalid (WebSocket close code 4010) */
    sessionTokenInvalid = "sessionTokenInvalid",
    /** Session Token expired (WebSocket close code 4010) */
    sessionTokenExpired = "sessionTokenExpired",
    /** Insufficient balance (WebSocket close code 4001) */
    insufficientBalance = "insufficientBalance",
    /** Concurrent connection limit exceeded (WebSocket close code 4003) */
    concurrentLimitExceeded = "concurrentLimitExceeded",
    /** AvatarID not recognized */
    avatarIDUnrecognized = "avatarIDUnrecognized",
    /** Failed to fetch avatar metadata */
    failedToFetchAvatarMetadata = "failedToFetchAvatarMetadata",
    /** Avatar metadata format invalid / failed to parse */
    invalidAvatarMetadata = "invalidAvatarMetadata",
    /** Failed to download avatar assets */
    failedToDownloadAvatarAssets = "failedToDownloadAvatarAssets",
    /** Avatar asset compatibility_flags not supported by this SDK version (upgrade SDK) */
    unsupportedAvatarAsset = "unsupportedAvatarAsset",
    /**
     * Neither WebGL2 nor WebGPU is available, so the avatar cannot be drawn at all.
     * Typically hardware acceleration is disabled in the browser, the GPU driver is
     * blocklisted, or the page runs in a restricted iframe. Deterministic — no point
     * retrying; tell the user to enable graphics acceleration.
     */
    renderNotSupported = "renderNotSupported",
    /** Render system failed to initialize for a reason other than missing WebGL2/WebGPU */
    renderInitFailed = "renderInitFailed",
    /**
     * The view reported its first frame, but one second later nothing visible had been drawn
     * (every sampled pixel fully transparent). Reported at most once per view. An avatar moved
     * entirely out of the view or scaled to nothing by `avatarTransform` is reported the same way.
     */
    renderBlankCanvas = "renderBlankCanvas",
    /** WebSocket connection error (handshake failure, network error) */
    websocketError = "websocketError",
    /** WebSocket closed with unexpected close code */
    websocketClosedUnexpected = "websocketClosedUnexpected",
    /** Session timeout (WebSocket close code 4002) */
    sessionTimeout = "sessionTimeout",
    /** Connection already in progress */
    connectionInProgress = "connectionInProgress",
    /** Network layer not available (SDK mode required) */
    networkLayerNotAvailable = "networkLayerNotAvailable",
    /** Failed to start playback */
    playbackStartFailed = "playbackStartFailed",
    /** Playback initialization failed */
    playbackInitFailed = "playbackInitFailed",
    /** No audio data to play */
    noAudio = "noAudio",
    /**
     * Audio handed to the SDK does not match `audioFormat.inputAudioFormat`.
     * Raised for Opus input that is neither Ogg Opus nor a bare Opus packet
     * (e.g. WebM or MP4, which the SDK does not demux), is stereo, or switches
     * shape mid-conversation. The error message names the specific problem.
     */
    invalidAudioInput = "invalidAudioInput",
    /** Audio context not initialized */
    audioContextNotInitialized = "audioContextNotInitialized",
    /** Animation player not initialized */
    animationPlayerNotInitialized = "animationPlayerNotInitialized",
    /** Server-side error */
    serverError = "serverError"
}
export declare class AvatarError extends Error {
    code: ErrorCode;
    /**
     * @param options.cause 原始原因（如 fetch 抛出的 TypeError 文本）。只进遥测，
     *   不进对外 message——对外文案保持稳定，排障信息走上报。
     */
    constructor(message: string, code: ErrorCode, options?: {
        cause?: unknown;
    });
}
export interface CameraConfig {
    position: [number, number, number];
    target: [number, number, number];
    fov: number;
    near: number;
    far: number;
    up?: [number, number, number];
    aspect?: number;
}
export interface CharacterInfo {
    pointCount: number;
    hasAnimation: boolean;
}
export * from './character';
export type { FrameRateInfo, FrameRenderInfo } from '../performance/FrameRateMonitor';
