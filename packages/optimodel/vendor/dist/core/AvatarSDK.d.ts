import { AutoRenderQualityOptions, Configuration, RenderResolutionConfig, DeviceSupport, RenderQuality, RenderQualityChangeReason } from '../types';
/** PCM 输入 + Opus 上行时受支持的采样率（Opus 编码器可用的采样率）。 */
export declare class AvatarSDK {
    private static _initializationState;
    private static _initializingPromise;
    private static _configuration;
    private static readonly _version;
    private static _avatarCore;
    private static _coreGeneration;
    private static _slimTemplate;
    private static _legacyCore;
    private static _legacyCoreLoad;
    private static _cachedDeviceScore;
    private static _rendererBackend;
    /** Render backing-buffer height bounds. Enabled by default with a 600 physical-pixel
     *  minimum height and no maximum; when enabled the
     *  canvas backing height (css × DPR) is clamped into [minHeight, maxHeight]
     *  (aspect-preserving) and the browser scales it to the CSS box. Training
     *  material is 1080p: below that a raised floor keeps sub-pixel splats
     *  resolvable (scaled down afterwards), above it a cap saves GPU work. */
    private static _renderResolutionEnabled;
    private static _renderResolutionConfig;
    /**
     * Initialize SDK
     * @param appId Application ID to be included in both HTTP Headers and WebSocket Headers
     * @param configuration Configuration parameters
     */
    static initialize(appId: string, configuration: Configuration): Promise<void>;
    private static _initializeInternal;
    /**
     * Set sessionToken
     * Developer Client -> Developer Server -> AvatarKit Server -> return sessionToken (max 1 hour validity)
     * Include in WebSocket Headers for avatar WebSocket service authentication
     */
    static setSessionToken(token: string): void;
    /**
     * Set userId
     * Optional interface for developers, SDK includes this in telemetry logs
     */
    static setUserId(userId: string): void;
    static get appId(): string | null;
    static get configuration(): Configuration | null;
    /**
     * Update the global render quality tier. Takes effect on the next rendered
     * frame across all active AvatarView instances. Call after `initialize`; a call made
     * before that is ignored and an error is logged (pass the tier as
     * `Configuration.renderQuality` to `initialize` instead).
     */
    static setRenderQuality(quality: RenderQuality): void;
    /**
     * Let the SDK lower the render quality tier when the GPU cannot keep up, judged
     * from the frames the avatar renders while idle (speaking frames depend on the
     * network, so they are not used). Off by default.
     *
     * - Quality is lowered one step at a time when, over about 10 seconds of idle
     *   frames, the GPU render time (P90) exceeds `loadThreshold` of the 40 ms frame
     *   budget. Besides the three tiers the SDK also uses one intermediate step between
     *   each pair of tiers; the tier it reports is the highest tier not above the current
     *   step. On WebGL, which cannot measure GPU time, the idle frame rate is used
     *   instead: below 25 fps × `loadThreshold`, unless the SDK's own per-frame CPU
     *   work (core computation, sorting, submission) is what takes the time, in which
     *   case a lower tier would not help and nothing changes. Only the SDK's own work
     *   is measured: a page whose own scripts keep the main thread busy can lower the
     *   idle frame rate and cause the tier to be lowered.
     * - Quality stays between `minQuality` (default `standard`) and `maxQuality`
     *   (default `ultra`); it is raised again, up to `maxQuality`, only when
     *   `allowUpgrade` is set and the load drops. A current tier outside that range is
     *   moved into it immediately.
     * - Each change of the reported tier calls `onRenderQualityChanged`.
     * - Calling `setRenderQuality` turns automatic adjustment off; call this method
     *   again to turn it back on.
     *
     * Call after `initialize`; a call made before that is ignored and an error is logged.
     * `loadThreshold` must be within 0.6–1.0 and `minQuality` must not be above
     * `maxQuality`; otherwise the call is ignored (state unchanged) and an error is logged.
     *
     * @example
     * AvatarSDK.onRenderQualityChanged = (quality, reason) => console.log(quality, reason)
     * AvatarSDK.setAutoRenderQuality(true, { maxQuality: RenderQuality.high })
     */
    static setAutoRenderQuality(enabled: boolean, options?: AutoRenderQualityOptions): void;
    /** Whether automatic render quality adjustment is on (see `setAutoRenderQuality`). */
    static get autoRenderQualityEnabled(): boolean;
    /**
     * Called on the main thread each time automatic adjustment changes the reported
     * render quality tier (a step within the same tier does not call it). Not called
     * for `setRenderQuality`.
     */
    static onRenderQualityChanged: ((quality: RenderQuality, reason: RenderQualityChangeReason) => void) | null;
    /**
     * 自动调整的唯一出口：改对外档位、上报，档位变了才通知宿主。每一级都上报，用来校准阈值。
     * 不走 setRenderQuality（那会关掉自动调整）。
     */
    private static applyAutoRenderQuality;
    /**
     * Bound the render backing-buffer height of every AvatarView, in physical
     * pixels. The CSS size of the view is unchanged; the browser scales the
     * canvas to fit. Takes effect on the next layout pass across all active
     * AvatarView instances.
     *
     * - `minHeight`: views shorter than this render at `minHeight` and are scaled
     *   down, which keeps small avatars sharp (costs more GPU work).
     * - `maxHeight`: views taller than this render at `maxHeight` and are scaled
     *   up, which saves GPU work on high-DPI displays.
     *
     * Each bound given must be positive and `minHeight` must not exceed `maxHeight`;
     * otherwise the call is ignored (state unchanged) and an error is logged.
     *
     * @example
     * AvatarSDK.setRenderResolutionConfig(true, { minHeight: 1080, maxHeight: 1440 })
     */
    static setRenderResolutionConfig(enabled: boolean, config?: RenderResolutionConfig): void;
    /** Whether the bounds set by `setRenderResolutionConfig` are applied. */
    static get renderResolutionEnabled(): boolean;
    /** Bounds last passed to `setRenderResolutionConfig`. */
    static get renderResolutionConfig(): RenderResolutionConfig;
    /**
     * @deprecated Use `setRenderResolutionConfig(enabled, { maxHeight })` instead. Will be removed in the next GA release.
     */
    static setRenderResolutionCap(enabled: boolean, maxHeight?: number): void;
    /** @deprecated Use `renderResolutionEnabled` instead. Will be removed in the next GA release. */
    static get renderResolutionCapEnabled(): boolean;
    /** @deprecated Use `setRenderResolutionConfig` instead. Will be removed in the next GA release. */
    static set renderResolutionCapEnabled(enabled: boolean);
    /** @deprecated Use `renderResolutionConfig.maxHeight` instead. Will be removed in the next GA release. */
    static get renderResolutionMaxHeight(): number;
    /** @deprecated Use `setRenderResolutionConfig` instead. Will be removed in the next GA release. */
    static set renderResolutionMaxHeight(maxHeight: number);
    static get sessionToken(): string | null;
    static get userId(): string | null;
    static get version(): string;
    /**
     * Cleanup resources
     */
    private static onPageHide;
    /**
     * pagehide 时直发一条 `page_unload`：整页刷新 / 关闭是"数字人整个消失"的一种来源
     * （宿主自己 reload 切 region 就是实例），服务端只能看到一个 1001，客户端此前什么都
     * 不留。走 emitDirectLog（fetch keepalive）而不是 logEvent——后者先写 IndexedDB 再等
     * 批处理，页面卸载时发不出去。
     */
    private static installPageHideProbe;
    private static removePageHideProbe;
    static cleanup(): void;
    /**
     * Device performance score (CPU + GPU).
     * CPU: matrix multiply throughput in Web Worker (warmup 1s + measure 1s).
     * GPU: WebGPU compute shader throughput (warmup 1s + measure 1s).
     * Returns 0 for GPU if WebGPU is not available.
     */
    static deviceScore(): Promise<{
        cpuScore: number;
        gpuScore: number;
    }>;
    private static readonly CPU_SCORE_THRESHOLD;
    private static readonly GPU_SCORE_THRESHOLD;
    private static probeDeviceRendering;
    /**
     * Verify a built-in splat with the real WebGL/WebGPU pipeline and pixel readback.
     * No AvatarView, assets or benchmark required. Checks share an 8s deadline and
     * a per-origin/browser cache (24h, invalidated by SDK/browser changes).
     * If worker isolation is unavailable, skip drawing and use API presence only (not persisted).
     * Web does not infer hardware performance from browser model information.
     */
    static checkDeviceSupport(): Promise<DeviceSupport>;
    /**
     * @deprecated Use `checkDeviceSupport()` instead, which tells "cannot render" apart from
     * "not fast enough". Will be removed in the next GA release.
     */
    static isDeviceSupported(): Promise<boolean>;
}
