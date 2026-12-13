import { AvatarView } from './AvatarView';
declare class AvatarViewRegistry {
    private entries;
    register(view: AvatarView): void;
    unregister(view: AvatarView): void;
    /** 遍历仍存活的 view（顺手清掉已被 GC 的弱引用）。 */
    forEachLive(fn: (view: AvatarView) => void): void;
    applyResolutionCapToAll(): void;
}
export declare const avatarViewRegistry: AvatarViewRegistry;
export {};
