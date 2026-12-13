import { Attributes } from '@opentelemetry/api';
/**
 * Convert a `performance.now()` reading taken earlier into a timeline
 * timestamp (epoch ms), preferring the server-calibrated baseline and falling
 * back to the local clock until calibration completes.
 *
 * Collect marks on the monotonic clock and convert at report time: the wall
 * clock and `performance.now()` drift apart while the main thread is blocked,
 * and calibration may not have finished when the mark was taken.
 *
 * @param mono - the `performance.now()` value recorded at collection time
 */
export declare function resolveMonoTimestamp(mono: number): number;
/**
 * Handle for one round's trace.
 *
 * Declared here rather than re-exported from `utils/otel-trace`: the dts build
 * excludes `utils/**`, so a type imported from there resolves to a file absent
 * from the published package — which fails the whole module's type resolution,
 * not just that one name.
 *
 * Structurally identical to the internal `PlaybackTrace`; the compiler checks
 * the two match at `startPlaybackTrace`'s return below.
 */
export interface PlaybackTrace {
    /** Add one interval span under the round's root. */
    span(name: string, startMs: number, endMs: number, attrs?: Attributes, isError?: boolean): void;
    /** Open a container span; spans added to the returned handle nest under it. */
    group(name: string, startMs: number, attrs?: Attributes): SpanGroup;
    /** Close the round's root span. */
    end(ok?: boolean, endTimeMs?: number, attrs?: Attributes): void;
}
/** Sub-handle returned by {@link PlaybackTrace.group}. */
export interface SpanGroup {
    span(name: string, startMs: number, endMs: number, attrs?: Attributes, isError?: boolean): void;
    end(endTimeMs?: number, attrs?: Attributes): void;
}
/**
 * Open one round's trace: `driven.request` → `playback` → the caller's spans.
 *
 * Shared with the RTC SDK rather than reimplemented there, so both packages
 * emit the same tree. The root's ids derive from the conversation id, which is
 * what lets the backend's spans join a round without threading state through;
 * reproducing that separately would mean two definitions of one wire contract.
 */
export declare function startPlaybackTrace(conversationId: string, startTimeMs?: number, attrs?: Attributes, serverTraceparent?: string): PlaybackTrace;
/**
 * Read the W3C traceparent the driving service stamped on an animation
 * message, without decoding its frames. Undefined when the message carries
 * none, or is not parseable.
 *
 * For transports that hand the SDK an opaque animation payload and never see a
 * request id — RTC being the case this exists for. There the round's id is
 * minted locally and never travels upstream, so a trace_id derived from it has
 * nothing to do with the server's, and one round reports as two unrelated
 * traces. The traceparent riding the animation is what joins them; pass the
 * result to `startPlaybackTrace`.
 *
 * Kept separate from decoding rather than folded into it: callers need this
 * once per round while frames are decoded continuously.
 *
 * @param rawMessage the same bytes handed to the renderer — a serialized
 *   `driveningress.v2.Message`.
 */
export declare function peekTraceparent(rawMessage: Uint8Array): string | undefined;
/**
 * Record one measurement onto avatarkit's metric pipeline.
 *
 * Must go through here rather than the RTC SDK reaching for the global meter
 * itself: a metrics export is skipped entirely unless that round carried real
 * business data, and the flag saying so lives in this module. A histogram
 * written directly through the global provider lands in the same instrument but
 * leaves the flag clear, so the whole batch — RTC's readings included — is
 * dropped before it is sent.
 */
export declare function recordMetric(name: string, value: number, attributes?: Attributes): void;
/**
 * Emit one event onto avatarkit's OTel log channel.
 *
 * Must go through here rather than the RTC SDK calling `logs.getLogger().emit()`
 * itself. Sharing the global LoggerProvider only carries Resource-level
 * attributes (app_id / region / sdk.version); the record-level identity fields
 * — `user_id`, `client_id` — are stamped inside this SDK's emit path, so a
 * record emitted directly through the provider carries none of them. Routing
 * through here is what the Android / iOS RTC SDKs already do via their
 * `RTCTelemetry.track` entry, and it additionally picks up crash-replay
 * persistence and the pre-calibration queue.
 *
 * The timestamp is taken here rather than accepted from the caller: this path
 * resolves it against the calibrated clock and stamps `server_timestamp`
 * alongside, which a caller-supplied `Date.now()` cannot do.
 */
export declare function trackEvent(event: string, level?: 'debug' | 'info' | 'warning' | 'error', contents?: Record<string, unknown>): void;
/**
 * Declare which SDK these records come from, as the `sdk.package` and
 * `sdk.version` resource attributes.
 *
 * Without it every RTC record is attributed to the host SDK and carries the
 * host's version, so the backend — which splits RTC traffic by exactly these
 * fields — cannot tell an RTC session from a plain AvatarKit integration, and
 * this SDK's own version is absent from the data entirely. The native SDKs
 * declare the same pair, through a ContentProvider (Android) and a claim at
 * construction (iOS).
 *
 * Each field applies independently: passing only one leaves the other as it
 * was. The version overrides the Resource's `sdk.version`; instrumentation
 * scope versions come from elsewhere and are unaffected.
 *
 * Must be called before `AvatarSDK.initialize()`: the values are read when the
 * OTel Resource is built and are fixed from then on. Sharing a module graph
 * with the host makes that ordering straightforward here, so unlike the native
 * SDKs no rebuild of the signal providers is needed.
 *
 * @param identity - `sdkPackage` e.g. `spatius-web-rtc`; `sdkVersion` that
 *   package's own version. Empty values are ignored.
 */
export declare function setSdkIdentity(identity: {
    sdkPackage?: string;
    sdkVersion?: string;
}): void;
/**
 * The client environment fields this SDK stamps on every OTel log record —
 * `host`, `domain`, `url`, `pathname`, `referrer`, `user_agent`, `locale`,
 * screen/viewport size and `timezone`.
 *
 * **Kept only for `@spatius/avatarkit-rtc` ≤ 1.1.3**, which imports it from this
 * entry (RTC ≥ 1.1.4 routes through {@link trackEvent}, which stamps these fields
 * itself, and no longer calls this). RTC's peer range is `>=1.3.7`, so a host
 * still on 1.1.3 that upgrades this package would otherwise hit an undefined
 * import. Remove once no 1.1.3 hosts remain in telemetry.
 */
export declare function clientContextFields(): Record<string, string | number>;
