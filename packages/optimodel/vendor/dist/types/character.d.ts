import { CameraSettings, CharacterSettings } from './character-settings';
export interface Resource {
    type: string;
    local: string;
    remote: string;
}
export interface ResourceHolder {
    resource?: Resource;
    /** Compressed model resource (~30% of original size, with minor quality degradation). */
    xrResource?: Resource;
}
export interface Models {
    shape?: ResourceHolder;
    gsStandard?: ResourceHolder;
    gsHigh?: ResourceHolder;
    gsUltra?: ResourceHolder;
}
export interface Animations {
    frameIdle?: ResourceHolder;
    frameFallback?: ResourceHolder;
    audioFallback?: ResourceHolder;
}
/**
 * 用户自定义动画（`/v2/avatar/{id}` runtime 契约，proto `AvatarCustomAnimation`）。
 *
 * 注意与 Character 侧的遗留类型 `common.v1.CustomAnimation`（`key`/`pbUrl`/`wavUrl`/`remark`）
 * 区分：那是 `/v2/character/{id}` 的形状，后端刻意保留不动，两者不通用。
 *
 * 动画文件与其它资源一样用 `Resource` 承载（`resource.remote` 取下载地址）。
 * 曾短暂存在过的 `url` / `startTime` / `endTime` 已在 proto 里 reserved：区间裁剪由
 * 后端完成，`resource` 指向的已是成品，SDK 全量播放即可。
 */
export interface CustomAnimation {
    /** 动画标识，对外即 playCustomAnimation(name) 的入参 */
    name: string;
    /** pb 类型动画文件资源 */
    resource?: Resource;
}
export interface CharacterAsset {
    characterId: string;
    version: string;
    /**
     * 资产兼容性标记。core 据此精确匹配渲染逻辑：
     * [] → 基础；["easy_body"] → 身体固定；其它组合 → 当前 SDK 不支持。
     */
    compatibilityFlags: string[];
    /** Selected template; absent means the original full template. */
    shapeTemplate?: string;
    originalShape?: ResourceHolder;
    createdAt?: string;
    updatedAt?: string;
    camera?: ResourceHolder;
    models?: Models;
    animations?: Animations;
    background?: ResourceHolder;
    characterSettings?: {
        [key: string]: any;
    };
    customAnimations: CustomAnimation[];
}
/**
 * Character metadata
 */
export type CharacterMeta = CharacterAsset & {
    characterSettings?: CharacterSettings;
};
export type PreloadResources<T> = {
    version: string;
} & T;
export type PreloadCameraSettings = PreloadResources<{
    camera: CameraSettings;
}>;
