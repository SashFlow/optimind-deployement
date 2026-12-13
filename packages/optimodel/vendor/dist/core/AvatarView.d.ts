import { AvatarViewOptions, CameraConfig } from '../types';
import { Avatar } from './Avatar';
import { AvatarController } from './AvatarController';
export declare class AvatarView {
    private readonly avatarController;
    private readonly avatar;
    onFirstRendering?: () => void;
    private canvas;
    private renderSystem;
    private isInitialized;
    private cameraConfig;
    private renderLoopId;
    private presentKeepAliveId;
    private resizeObserver;
    private onWindowResize;
    private onVisibilityChange;
    private canvasSeenConnected;
    private canvasDetachedReported;
    private containerSeenSized;
    private containerHiddenReported;
    private frameCount;
    private lastFpsUpdate;
    private currentFPS;
    private currentFrame;
    private cachedIdleFirstFrame;
    private endTransition;
    private roundLeadInFrames;
    private rtcLatestRound;
    private characterHandle;
    private characterId;
    private transitionFrames;
    private transitionTarget;
    private isConversationActive;
    private lastRenderedFrameIndex;
    private animationHandleMap;
    private customAnimationFrames;
    private currentContent;
    private activeAnimationState;
    private isPureRenderingMode;
    private _renderingEnabled;
    /**
     * Constructor
     * Creates a unified AvatarController, internally composes network layer based on configuration
     * @param avatar - Avatar instance
     * @param container - Canvas container element (required)
     * @param options - Per-view options; see {@link AvatarViewOptions}
     */
    constructor(avatar: Avatar, container: HTMLElement, options?: AvatarViewOptions);
    /**
     * Get controller (public interface)
     */
    get controller(): AvatarController;
    /**
     * Current native render surface size in pixels (canvas backing buffer
     * size, post-DPR).
     *
     * Differs from the canvas CSS size (`offsetWidth / offsetHeight`): this
     * reflects the actual pixel buffer the WebGPU renderer is targeting after
     * the most recent resize has been applied.
     *
     * Returns `{ width: 0, height: 0 }` before the canvas has been initialized.
     */
    get renderSize(): {
        width: number;
        height: number;
    };
    /**
     * Set once the first-frame callback has fired; the render loop samples the
     * canvas on the first frame after this deadline and then clears it.
     *
     * The check exists because "the render loop is running" does not mean anything
     * reached the screen. Failures along the render path mostly log and return, so
     * a user seeing nothing produces no signal at all. This asks the only question
     * that matters at the end: did this layer draw anything?
     *
     * Sampling has to happen inside the loop, right after renderFrame() — the
     * context runs with preserveDrawingBuffer:false, so the buffer is only valid
     * there. Reading from a timer would find it already cleared and report every
     * healthy session as blank.
     */
    private _blankCheckDueAt;
    private _blankCheckDone;
    /** How long after the first frame to sample. Long enough for the pipeline to settle. */
    private static readonly BLANK_CHECK_DELAY_MS;
    /**
     * Sample size. The browser scales the full canvas into this, so it covers the
     * whole frame rather than a crop — the avatar is found wherever it sits. Kept
     * tiny because the question is only "any opaque pixel at all"; reading the
     * full canvas would copy megabytes for a yes/no answer.
     */
    private static readonly BLANK_CHECK_WIDTH;
    private static readonly BLANK_CHECK_HEIGHT;
    private scheduleBlankCanvasCheck;
    /**
     * Called from the render loop immediately after renderFrame(), while the
     * drawing buffer is still valid.
     */
    private runBlankCanvasCheckIfDue;
    /**
     * Count pixels that are not fully transparent. Null when the sample could not
     * be taken at all, which is not the same as a blank frame and must not be
     * reported as one.
     */
    private countOpaquePixels;
    private _exportBitmapResolve;
    /**
     * Exports the current rendering as a Blob (PNG).
     * Returns null if the canvas is not initialized or not rendering.
     * Aligned with iOS exportBitmap() / Android exportBitmap().
     *
     * The capture happens synchronously inside the render loop (after renderFrame)
     * to work correctly with WebGL preserveDrawingBuffer:false.
     */
    exportBitmap(): Promise<Blob | null>;
    /**
     * 当前初始化走到哪一步。供构造函数里的最终 catch 上报 `render_init_failed.stage`：
     * 各步骤抛的错误类型五花八门（Error / AvatarError / WASM 抛的字符串），只靠
     * message 没法聚合，stage 才是能按环节切分的低基数字段。
     */
    private selectedCore;
    private _initStage;
    /**
     * Render a specific idle frame by index for benchmark capture.
     * Bypasses animation loop and _renderingEnabled check.
     */
    renderIdleFrameForBenchmark(frameIndex: number): Promise<void>;
    /**
     * Render a single frame from FlameParams for benchmark capture (transition / speaking).
     * Bypasses animation loop and _renderingEnabled check.
     */
    renderFrameForBenchmark(flameParams: import('../wasm/avatarCoreAdapter').FlameParams): Promise<void>;
    /**
     * Cleanup view resources
     * Closes avatarController and cleans up all related resources
     */
    dispose(): void;
    /**
     * 获取相机配置。
     *
     * @deprecated 1.3.9 起弃用，下个版本移除。相机由角色自身的设置决定，渲染基线也按它校准；
     * 宿主侧改 fov / 位置会让画面偏离基线。没有替代接口——请删除宿主侧的相机覆盖逻辑。
     * SDK 自己的评测链路（web-iframe）仍可调用。
     */
    getCameraConfig(): CameraConfig | null;
    /**
     * 更新相机配置。
     *
     * @deprecated 1.3.9 起弃用，下个版本移除，理由见 {@link getCameraConfig}。
     */
    updateCameraConfig(cameraConfig: CameraConfig): void;
    /**
     * Render a single animation frame from raw protobuf data.
     *
     * Decodes the protobuf Message internally and renders the first keyframe.
     * This is the preferred method for RTC consumers that receive raw animation bytes.
     *
     * @param data - Raw protobuf bytes (a single Message containing ServerResponseAnimation)
     */
    renderFromProtobuf(data: ArrayBuffer | Uint8Array): Promise<void>;
    /**
     * Start idle animation (stop pure rendering mode, resume idle loop).
     */
    startIdle(): void;
    /**
     * Generate transition frames from protobuf data.
     *
     * Decodes the protobuf, extracts the target keyframe, and generates
     * transition frames from the current idle position to the target.
     * The caller is responsible for playing the returned frames at the desired cadence.
     *
     * @param data - Raw protobuf bytes containing the target frame
     * @param frameCount - Number of transition frames to generate
     * @param options - Additional options
     * @param options.useLinear - Use linear interpolation (default: true)
     * @returns Array of opaque keyframe data for sequential playback
     */
    generateTransitionToFrame(data: ArrayBuffer | Uint8Array, frameCount: number, options?: {
        useLinear?: boolean;
    }): Promise<unknown[]>;
    /**
     * RTC mode: hand over the speaking frames of a round that has finished
     * playing, so the speaking → idle transition can reuse real motion.
     *
     * Pass the protobuf payload of every inferred frame of the round in order
     * (the same payloads given to `renderFromProtobuf`), including frames that
     * were skipped to keep audio and video in sync, but not transition frames.
     * Call this for every round, however it ended, and before
     * `generateTransitionToIdle` when the round ends with one.
     */
    addSpeakingRound(frames: Array<ArrayBuffer | Uint8Array>): void;
    /**
     * RTC mode: generate `frameCount` frames from the most recently rendered
     * frame back to the idle loop start. Caller plays them at 25fps
     * via `renderFrame`, then hands control back with
     * `renderFrame(undefined, true)`. Used for speaking → idle and disconnect
     * soft transitions.
     *
     * When the frame on screen belongs to the round last passed to
     * `addSpeakingRound` and `frameCount` is the standard end-transition length
     * (40), the frames come from the speaking → idle end transition (real neck
     * motion from earlier rounds, blink and mouth completion). Otherwise they
     * are interpolated.
     */
    generateTransitionToIdle(frameCount: number, options?: {
        useLinear?: boolean;
    }): Promise<unknown[]>;
    /**
     * canvas 是否还挂在 DOM 上。宿主卸载父组件而没调 dispose() 时，canvas 会跟着容器
     * 一起被移除，SDK 却还在跑：没有任何现有埋点会响。渲染循环每 tick 查一次
     * `isConnected`（不触发 layout），脱离时记一条 error，重新挂回记一条 info。
     * 只在 canvas 曾经在 DOM 里之后才判，避免离屏构造的误报。
     */
    private probeCanvasAttachment;
    /**
     * 容器被缩成 0×0（display:none 或父级折叠）时 ResizeObserver 会回调一次 0 尺寸。
     * 画面还在 DOM 里但用户看不见，与 detach 是不同的消失方式，分开记。
     * 只在容器曾有过非零尺寸之后才判。
     */
    private probeContainerVisibility;
    private syncCanvasSize;
    /** 计算 canvas backing-store 像素尺寸. 默认 css × dpr;
     *  AvatarSDK.setRenderResolutionConfig 启用时, 高度按比例夹到 [minHeight, maxHeight],
     *  css 尺寸不变 (浏览器缩放到 css 盒). 低于 minHeight 时放大画布再由浏览器缩小,
     *  让小画布下亚像素高斯也有足够像素正确叠加; 高于 maxHeight 时缩小画布省 GPU. */
    private computeCappedBacking;
    /** Registry hook: AvatarSDK.setRenderResolutionConfig 调用时重算 backing size. */
    applyResolutionCapFromSdk(): void;
    /**
     * Pause rendering loop
     *
     * When called:
     * - Rendering loop stops (no GPU/canvas updates)
     * - Audio playback continues normally
     * - Animation state machine continues running
     *
     * Use `resumeRendering()` to resume rendering.
     *
     * @example
     * // Stop rendering to save GPU resources (audio continues)
     * avatarView.pauseRendering()
     */
    pauseRendering(): void;
    /**
     * Resume rendering loop
     *
     * When called:
     * - Rendering loop resumes from current state
     * - If in Idle state, immediately renders current frame to restore display
     *
     * @example
     * // Resume rendering
     * avatarView.resumeRendering()
     */
    resumeRendering(): void;
    /**
     * Check if rendering is currently enabled
     * @returns true if rendering is enabled, false if paused
     */
    isRenderingEnabled(): boolean;
    /**
     * Get or set avatar transform in canvas
     *
     * @example
     * // Get current transform
     * const current = avatarView.avatarTransform
     *
     * // Set transform
     * avatarView.avatarTransform = { x: 0.5, y: 0, scale: 2.0 }
     */
    get avatarTransform(): {
        x: number;
        y: number;
        scale: number;
    };
    set avatarTransform(value: {
        x: number;
        y: number;
        scale: number;
    });
    /**
     * Get the approximate bounding rectangle of the avatar in canvas pixel coordinates.
     * Projects idle first frame positions through current view/projection matrices and transform.
     * No caching is performed — each call recomputes from scratch.
     *
     * **Important:** The result depends on the current canvas size and `avatarTransform`.
     * You must call this method again after any of the following changes to get an up-to-date result:
     * - Canvas / container size changes (e.g. window resize)
     * - `avatarTransform` changes (offset or scale)
     *
     * **Performance note:** Each call iterates ~70k splat points. Avoid calling every frame;
     * call on-demand (e.g. after init, on resize, after transform change).
     *
     * @returns Bounding rectangle { x, y, width, height } in CSS pixels (top-left origin), or null if not ready
     *
     * @example
     * const rect = avatarView.getBoundingRect()
     * if (rect) {
     *   console.log(`Avatar at (${rect.x}, ${rect.y}), size ${rect.width}x${rect.height}`)
     * }
     */
    getBoundingRect(): {
        x: number;
        y: number;
        width: number;
        height: number;
    } | null;
}
