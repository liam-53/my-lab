# Inertial Calendar Drag

> 日历事件拖拽时切换为毛玻璃聚焦悬浮卡片，随鼠标/手指拖拽速度产生 3D 惯性倾斜拉伸，松手后通过弹簧物理精准归位。

- **日期**：2026-12-29
- **标签**：`HTML` `CSS` `Motion` `Drag & Drop`
- **预览**：https://liam-53.github.io/my-lab/web/2026-12-29-inertial-calendar-drag/

## 交互与亮点

- **速度驱动 3D 惯性**：按住任意日程卡片拖动，卡片实时跟随指针速度产生 `rotateX / rotateY / rotateZ` 倾斜与微放大。
- **聚焦态形变（Morphing）**：拖起瞬间原内容柔焦淡出，切换为带 `backdrop-filter: blur(16px)` 的悬浮聚焦卡片并实时显示目标星期与整点时间。
- **弹簧归位与连续打断**：松手后持续追踪目标 DOM 坐标并以弹簧阻尼回弹落入新格子；途中再次抓起卡片也能平滑打断不闪跳。
- **零构建单页 + React 源码保留**：根目录 `index.html` 可直接运行与在线预览，同时在 [`react/`](./react) 目录保留了原始的 React + Shadow DOM 封装源码。

## 整理时顺手修复的细节

- 修复拖到中午 12 点时误显示 `12:00 AM` 的问题（改为正确的 `12:00 PM`）。
- 将鼠标事件升级为 Pointer Events，支持触控板与移动端拖拽。
- 修复在卡片降落途中立刻重新抓取时，因重建 DOM 导致坐标归零的闪跳问题。
- 将空闲状态下的 60fps `requestAnimationFrame` 空转改为按需唤醒，降低静置 CPU 占用，并补充 `prefers-reduced-motion` 支持。

## 本地运行

单文件零依赖，直接双击 `index.html` 打开即可。
