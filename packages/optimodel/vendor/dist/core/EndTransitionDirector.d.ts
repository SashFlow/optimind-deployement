/**
 * speaking→idle 收场过渡的调度
 *
 * 收场相关的状态和流程都集中在这里，AvatarView 只负责从 keyframes 取上下文、在说话结束 /
 * 本轮入库 / 销毁时调用。生成顺序：颈部（素材库，或 bezier）→ 闭嘴补完 → 眨眼补完 → 截住眨眼越界。
 *
 * 播放的过渡帧不含首尾（起点 = 屏幕上已有的说完那帧，终点 = 随后画的 idle 第 0 帧，见
 * transitionProgress）。各算法以首尾为锚（素材段首尾对齐到起点 / idle0、补完判定读首帧 / 末帧），
 * 所以内部在补上首尾的 n+2 帧上生成，返回前去掉首尾：留下的 n 帧进度正好是 (i+1)/(n+1)。
 * 各算法见 utils/neck-motion-library.ts、utils/mouth-close.ts、utils/blink-completion.ts；参数见
 * internal/constants.ts 的 MOTION_LIBRARY / MOUTH_CLOSE / BLINK_COMPLETION（三端共用）。
 *
 * @internal
 */
export {};
