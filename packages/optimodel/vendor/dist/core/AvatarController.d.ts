import { Avatar } from './Avatar';
import { ConnectionState, AvatarError, DrivingServiceMode, FrameStarvationMode, ConversationState, AnimationType, AudioFormat, AudioFormatPatch } from '../types';
import { FrameRateInfo } from '../performance/FrameRateMonitor';
export declare class AvatarController {
    private networkLayer?;
    private readonly playbackMode;
    /**
     * 宿主**要求**的音频格式：构造时传入的值，之后由 {@link setAudioFormat} 逐字段合并。
     * 与 `_audioFormat` 分开存，是为了让规范化可逆：22050 + Opus 上行会被规范化成
     * 「Opus 上行关」，之后把采样率改回 16000 时上行应当自动恢复——只存规范化后的值就找
     * 不回宿主原本要的 `opusUplinkEnabled: true` 了。唯一不可逆的一条：切到 Opus 输入时
     * 采样率写死 48000（与 Android / iOS 的 `AudioFormat` 构造语义一致，三端同形）。
     */
    private _requestedAudioFormat;
    /**
     * 本 view 生效的音频格式（已规范化）。**不是全局的**：同一页面里两个 view 可以跑不同
     * 采样率。构造时定下，之后任一字段都可经 {@link setAudioFormat} 改。
     */
    private _audioFormat;
    /**
     * 本 view 生效的音频格式（已规范化）。只读——改格式走 {@link setAudioFormat}。
     *
     * 对外可读，与 iOS `AvatarController.audioFormat` / Android `AvatarController.audioFormat`
     * 对齐：宿主传进去的值会被规范化（Opus 输入归一到 48 kHz、不兼容的 Opus 上行采样率会关掉
     * Opus 上行），读回来才能确认实际生效的是什么。
     */
    get audioFormat(): AudioFormat;
    private isStartingPlayback;
    private currentConversationId;
    private reqEnd;
    private inputOpusDecoderProxy;
    /**
     * Serializes the async decode→buffer path so PCM reaches the playback buffer in
     * FEED ORDER. Critical because OggOpusDecoder (inside the proxy) is stateful — it
     * carries a partial Ogg page across calls — so out-of-order decodes corrupt the
     * stream. Each send()/yieldAudioData() chains onto this; the worker is FIFO, but
     * awaiting also keeps addAudioChunkToBuffer(pcm) calls from interleaving.
     * Mirrors AnimationWebSocketClient.opusSendChain on the uplink.
     */
    private inputDecodeChain;
    /**
     * Brings host-provided Opus into the single shape the rest of the pipeline
     * expects: an Ogg stream. Streaming TTS providers hand over bare Opus packets
     * rather than Ogg, so those get muxed here — once, before the send path splits,
     * so local playback and the uplink both get valid Ogg.
     */
    private readonly opusInputNormalizer;
    /**
     * Current server-confirmed direct connection ID for this controller.
     * Available inside the connected callback; null before confirmation or after
     * disconnection/failure, and in backend mode. A reconnect receives a new ID.
     */
    getConnectionId(): string | null;
    onConnectionState: ((state: ConnectionState) => void) | null;
    onConversationState: ((state: ConversationState) => void) | null;
    private lastNotifiedConversationState;
    onError: ((error: AvatarError) => void) | null;
    /** Callback for animation type changes (e.g., idle → fallback in fallback mode). Aligned with iOS/Android AvatarController.onAnimationState. */
    onAnimationState: ((type: AnimationType) => void) | null;
    /**
     * 用户自定义动画状态回调：当自定义动画开始播放时触发，参数为该动画的 name（用户自定义）。
     * 与 onAnimationState（系统动画枚举）分开：系统动画走 onAnimationState，自定义动画走这里，
     * 后者返回的字符串 name 才带业务信息。
     */
    onCustomAnimationState: ((name: string) => void) | null;
    private customAnimationNames;
    /**
     * Strategy for handling animation-frame starvation. Default is
     * {@link FrameStarvationMode.audioIndependent} (audio keeps playing, starvation only
     * reported as telemetry — historical behavior). Set to {@link FrameStarvationMode.strictSync}
     * to pause audio when frames run out and resume on new frames, notified via {@link onPlaybackStall}.
     * Aligned with iOS/Android AvatarController.frameStarvationMode.
     */
    frameStarvationMode: FrameStarvationMode;
    /**
     * Fires when audio is paused/resumed due to frame starvation. Only invoked in
     * {@link FrameStarvationMode.strictSync}. `stalled=true` — frames ran out, audio paused;
     * `stalled=false` — new frames arrived, audio resumed (or conversation ended / fell back).
     * Aligned with iOS/Android AvatarController.onPlaybackStall.
     */
    onPlaybackStall: ((stalled: boolean) => void) | null;
    private eventListeners;
    private readonly frameRateMonitor;
    /** Frame rate monitoring callback. Fires with aggregated metrics from a 2-second sliding window. */
    get onFrameRateInfo(): ((info: FrameRateInfo) => void) | null;
    set onFrameRateInfo(value: ((info: FrameRateInfo) => void) | null);
    /** Whether frame rate monitoring is enabled. Default is false (zero overhead when disabled). */
    get frameRateMonitorEnabled(): boolean;
    set frameRateMonitorEnabled(value: boolean);
    private renderCallback?;
    private characterHandle;
    private lastRenderedFrameIndex;
    private keyframesOffset;
    private startTransitionFrameCount;
    private readonly MAX_KEYFRAMES;
    private readonly KEYFRAMES_CLEANUP_THRESHOLD;
    private lastSyncLogTime;
    private lastOutOfBoundsState;
    private isFallbackMode;
    /**
     * 本轮播放是否为本地自定义动画（上报维度，log 字段 / metric 标签 / trace 属性统一叫
     * is_custom_animation）。自定义动画的帧在加载阶段就预转好、音频是合成的静音，一次性灌入，
     * 因此 tap/anim 全落在同一瞬间、startup_buffering 近 0，**不代表任何延迟**。
     *
     * 与 dsm（direct/backend）是两个正交维度：自定义动画在两种模式下都可能发生。
     * 加这个标志是为了让看板能把它筛掉：混进去统计会用一堆 0ms 样本把驱动服务的
     * P50/P95 拉低，看起来比实际更快。
     */
    private isCustomAnimation;
    private frameStarvationEvents;
    private isFrameStarved;
    private audioStallEvents;
    private isAudioBufferStalled;
    private playbackEndReason;
    private receivedAudioBytes;
    private receivedAnimationFrames;
    private playbackStartedAt;
    /**
     * 新一轮起播时 SDK 自己打断上一轮走的也是 interrupt()；那不是宿主的动作，不记
     * lifecycle_api_called。内部调用经 interruptForNewRound() 置位后再进 interrupt()。
     */
    private suppressLifecycleEvent;
    private playbackEndedAt;
    /**
     * Whether this round's final animation batch (ServerResponseAnimation.end) has arrived.
     * Frame starvation is only possible BEFORE this — once all frames are in, any remaining
     * audio tail is normal end-of-round, not starvation, so audio must keep playing to idle
     * and must never be paused (matters most in strictSync). Reset per conversation.
     */
    private animationEnded;
    /**
     * Whether audio is currently paused because of frame starvation (strictSync only).
     * Orthogonal to user pause — user pause/resume does not change it; only frame arrival does.
     */
    private isAudioStalledForStarvation;
    private latencyMarks;
    /**
     * W3C `traceparent` the driving service stamped on this round's animation
     * packets (`ServerResponseAnimation.trace_context`), first one wins.
     *
     * Backend mode only, because only there is the SDK the FOLLOWER of the trace:
     * the conversation_id is minted locally and never reaches the server, so the
     * trace_id derived from it cannot match the server's and the round would
     * otherwise report as a trace unrelated to the upstream one. In direct mode the
     * SDK originates the trace (it sends buildTraceparent upstream on the first
     * audio packet), so the echoed value is by construction the derived one and is
     * not collected — see startPlaybackTrace.
     *
     * Read when the round's trace is built (at playback end), hence kept for the
     * round rather than used on the spot. Reset per conversation alongside
     * latencyMarks.
     */
    private serverTraceparent;
    /**
     * Per-call trace records for the current round, in call order. Unlike
     * latencyMarks (which aggregates arrival into per-second/per-group instants),
     * these are one entry per actual API action, so each becomes a short span:
     * how long the CALL itself took, plus what it carried (audio seconds sent /
     * frames received). Reset per conversation alongside latencyMarks.
     */
    private traceActions;
    /** 上行编码分段的接收钩子，构造时装上、dispose 时卸下（见 setOpusEncodeSegmentSink）。 */
    private readonly onEncodeSegment;
    /**
     * 解码 span 的聚合状态：累计满 1 秒 PCM 收一段。
     *
     * 跨 chunk 累计——宿主流式喂时一块可能远不足 1 秒，按块收段会碎成几百个 span。
     * `decodeSpanStart` 是上一段的收尾时刻（null = 用本次 decode 的发起时刻当起点）。
     */
    private decodeSpanStart;
    private decodeSpanBytes;
    /**
     * Highest Ogg granule forwarded so far this round, for Opus input. The granule
     * accumulates across a stream, so a send's audio seconds is its own end granule
     * minus this. Reset per conversation. -1 = nothing forwarded yet.
     */
    private lastOpusGranule;
    /**
     * 音频字节率（bytes/s），按 **实际配置的采样率** 动态计算，而不是写死 16kHz。
     * SDK 支持 8k/16k/22.05k/24k/32k/44.1k/48k，写死会让非 16k 的时长统计整体缩放出错。
     * Opus 输入已被 normalizeAudioFormat 归一化成 48000，正是解码后 PCM 的真实采样率。
     */
    private get audioBytesPerSecond();
    constructor(avatar: Avatar, options?: {
        playbackMode?: DrivingServiceMode;
        audioFormat?: AudioFormat;
    });
    private handleVisibilityChange;
    /**
     * Playback time of the current audio session, in seconds.
     * Resets to 0 on each new playback round. Returns 0 when not playing.
     */
    getAudioTime(): number;
    private shouldReportPlaybackStats;
    private _getDeviceScoreProps;
    /**
     * Initialize audio context (must be called in user gesture context)
     *
     * This method must be called before any audio operations (send, yieldAudioData, etc.)
     * to ensure AudioContext is created and initialized in a user gesture context.
     *
     * @example
     * // In user click handler
     * button.addEventListener('click', async () => {
     *   await avatarView.controller.initializeAudioContext()
     *   // Now you can safely use send() or yieldAudioData()
     * })
     */
    initializeAudioContext(): Promise<void>;
    /**
     * Create the input Opus decoder when the configured input format is 'opus'.
     * No-op for PCM input. Idempotent. The decoder turns host-provided Ogg Opus
     * into PCM16 for the local audio pipeline.
     */
    private ensureInputOpusDecoder;
    /**
     * Normalize host-provided audio into PCM16. If the SDK is configured for Opus
     * input, decode the Ogg Opus bytes; otherwise pass PCM through untouched. All
     * downstream code (playback buffer, byte/duration stats, upstream) then works
     * on PCM exactly as before.
     */
    private normalizeInputAudioToPcm;
    /**
     * 改本 view 的音频格式——**部分更新**：传什么改什么，没传的字段保持原状。
     *
     * 四个字段走同一条路，不区分「重」「轻」：**打断当前轮次 → 销毁音频上下文 → 写入新格式
     * → direct 模式断连**。之后喂入的音频按新格式解释；下次 `start()` 时编码器、输入解码器与
     * 会话配置都按新格式重建。
     *
     * - 不设 idle 门禁：「音频已喂进来、动画还在路上、尚未起播」这个中间态既不是 idle 也不在
     *   播，恰恰必须清干净；interrupt 本就是为此存在的，idle 且无音频时它是空操作。
     * - **只销毁音频上下文，不重建**：`AudioContext` 的采样率是构造参数、Web Audio 不允许改，
     *   而重建需要用户手势——那是 SDK 保证不了、只有宿主知道的前提。宿主在自己的手势回调里调
     *   {@link initializeAudioContext} 重建；在那之前 `send()` 会经 `onError` 报
     *   `audioContextNotInitialized` 并返回 null，不会静默无声。
     * - 断连而不自动重连：宿主接下来还要重建上下文，连接由它后续的 `start()` 带起。
     *
     * 规则：
     * - 切到 `inputAudioFormat: 'opus'` 时采样率写死 48000（Opus 解码固定值），传了别的值也
     *   会被改写。切回 `'pcm'` 时采样率**保持当前值**（可能是 48000）——要换就在同一次调用里
     *   一起传 `sampleRate`。
     * - 采样率不兼容 Opus 上行（不是 8k/16k/24k/48k）时 Opus 上行会被关掉；之后把采样率改回
     *   兼容值，上行按宿主原本的要求自动恢复。
     * - 传入的值与当前要求完全一致时什么都不做（不打断、不销毁、不断连）。
     *
     * **两种非法用法都只记一条 `logger.error` 后原样返回**，不抛异常也不进 `onError`：
     * 1. `sampleRate` 不在支持列表里（8000 / 16000 / 22050 / 24000 / 32000 / 44100 / 48000）
     * 2. 在 Opus 输入下传 `sampleRate`（无论是本来就是 Opus 输入，还是这一次一起切过去）
     *
     * 都是调用方把代码写错了，不是运行期可恢复的 SDK 故障。走 `onError` 并不更可靠：那是
     * 可选回调，宿主未必注册、注册了也未必打到控制台；为它们新增 ErrorCode 还会平白扩大
     * 三端公开错误码面。注释 + 日志 + 文档已经够让写代码的人当场发现。三端一致。
     */
    setAudioFormat(patch: AudioFormatPatch): void;
    /**
     * Start service (SDK mode only)
     */
    start(): Promise<void>;
    /**
     * Send audio to server (SDK mode only)
     * Also cache to data layer for playback
     * @returns conversationId - Conversation ID for this audio session
     */
    send(audioData: ArrayBuffer, end?: boolean): string | null;
    /**
     * Close service (SDK mode only)
     */
    close(): void;
    /**
     * Send audio data (host mode)
     * Stream additional audio data after playback()
     * @returns conversationId - Conversation ID for this audio session
     */
    yieldAudioData(data: Uint8Array, isLast?: boolean): string | null;
    /**
     * Send animation keyframes (host mode or SDK mode)
     * Stream additional animation data after playback()
     *
     * Public API: accepts binary data array (protobuf encoded Message array)
     * @param keyframesDataArray - Animation keyframes binary data array (each element is a protobuf encoded Message) or empty array to trigger audio-only mode
     * @param conversationId - Conversation ID (required). If conversationId doesn't match current conversationId, keyframes will be discarded.
     *                The conversationId is returned by yieldAudioData().
     * @returns `true` if the server has sent all animation data for this conversation (end signal received), `false` otherwise.
     */
    yieldFramesData(keyframesDataArray: (Uint8Array | ArrayBuffer)[], conversationId: string): boolean;
    /**
     * Pause playback (can be resumed later)
     * Pause audio playback and stop render loop, but preserve all state (keyframes, audio buffers, etc.)
     */
    pause(): void;
    /**
     * Resume playback (from paused state)
     * Resume audio playback and restart render loop
     * Animation will continue from paused frame (because animation time base comes from audio, will auto-sync)
     */
    resume(): Promise<void>;
    /**
     * 播放用户自定义动画。
     *
     * 对外唯一的动画主动播放入口——业务方只能播自定义动画，系统动画（idle/fallback）由 SDK 内部驱动。
     * 自定义动画走会话播放路径（与真实语音会话平级），复用整套 speaking 机制（音画同步 / pause /
     * interrupt / 结尾 bezier 回 idle）。后触发者打断先前者。
     *
     * 实现：帧由 AvatarView 预加载并持有，这里 emit 事件让 view 取出对应 name 的帧，
     * 再经 startCustomAnimationSession(frames) 回喂——与 backend 的 yieldAudioData + yieldKeyframes
     * 走完全相同的、验证过的起播路径。
     *
     * 播放开始时经 onCustomAnimationState(name) 通知；播放结束等价于会话结束（onConversationState → idle），
     * 需要循环时由业务方监听后自行重新起播。
     *
     * @param name 自定义动画名（须与 avatar metadata 中 customAnimations[].name 对应）
     */
    playCustomAnimation(name: string): void;
    /**
     * 获取当前 avatar 已加载成功的自定义动画名列表。
     * 仅包含下载 + 预处理成功、可直接 playCustomAnimation(name) 播放的动画；下载失败的不在其中。
     * @returns 自定义动画名数组（副本，外部修改不影响内部）
     */
    getCustomAnimationNames(): string[];
    /**
     * 宿主调了 close / interrupt（AvatarView.dispose 在 View 里记）。带调用栈：排查
     * "数字人中途消失"时，这条日志直接指出是宿主哪段代码在断连后多久做了什么。
     * 在播时记 warning，便于按级别筛出"播到一半被宿主打断"。
     */
    private logLifecycleCall;
    /** SDK 内部起新一轮时打断上一轮：走 interrupt() 但不记宿主生命周期事件。 */
    private interruptForNewRound;
    /**
     * Interrupt current playback
     */
    interrupt(): void;
    /**
     * The point count of current avatar, or null if avatar is not loaded.
     */
    get pointCount(): number | null;
    /**
     * Set audio playback volume
     * Note: This only controls the avatar audio player volume, not the system volume
     * @param volume Volume value, range from 0.0 to 1.0 (0.0 = mute, 1.0 = max volume)
     */
    setVolume(volume: number): void;
    /**
     * Get current audio playback volume
     * @returns Current volume value (0.0 - 1.0)
     */
    getVolume(): number;
    protected stopPlayback(): void;
}
