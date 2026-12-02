# img-auto-parallax-lab

> **DAIDO / 景深志** — 基于开源项目 **[antfu/img-auto-parallax](https://github.com/antfu/img-auto-parallax)** 构建的森山大道（Daido Moriyama）风格 WebGPU 单目景深视差摄影集与交互实验室。
>
> **在线预览（Vercel）**：https://img-auto-parallax-lab.vercel.app

![Hero 封面三层景深夹层效果](./docs/screenshots/hero.png)

## 项目简介

本项目展示了 [`img-auto-parallax`](https://github.com/antfu/img-auto-parallax) 在实际创意排版与交互式摄影展示中的多种玩法，结合「粗糙、摇晃、失焦（アレ・ブレ・ボケ）」的黑白高反差街头美学，演示了**构建期预计算深度图**与**浏览器端 WebGPU 实时深度估计**两种工作流。

### 主要特性

- **三层景深夹层排印（Hero & 景深夹层解剖台）**
  使用同一张照片的 `layer="background"` 与 `layer="foreground"` 两个图层，将标题文字夹在远景街巷与近景主体之间；支持实时拖动 `cutoff` 深度切面并独立开关各图层。
- **实时光学变焦（Rack Focus）**
  光标在画面近景与远景间移动时实时切换焦点平面，支持调节 `defocus`（光学虚化强度）与 `refocus`（移出恢复全清）开关。
- **接触印相图版志 & 全屏暗房灯箱**
  多组高反差黑白街头图版支持悬停微晃与移动端陀螺仪视差；点击任意图版可进入全屏暗房，实时调节 `strength`、`focusDepth`、`defocus`、`idle`、`invert` 及深度图视图（支持 `←` / `→` 切换与 `Esc` 退出）。
- **浏览器端实时暗房实验室（Zero Precompute）**
  支持拖入本地照片（JPEG / PNG / WebP）或加载内置无预计算样片，直接在浏览器端通过 WebGPU 与 ONNX Runtime 进行实时深度估计（支持 `Depth Anything V2` 与 `FastDepth` 预设），图像全程在本地 GPU 内存中推理。
- **渐进增强与无障碍支持**
  支持 WebGPU 环境检测与静态影像自动降级、全局一键切换黑白深度图透视、陀螺仪权限引导，以及遵循系统的 `prefers-reduced-motion` 动效减弱。

## 界面预览

### 接触印相图版志

![接触印相图版志](./docs/screenshots/folio.png)

### 景深夹层解剖台

![景深夹层解剖台](./docs/screenshots/dissection.png)

### 浏览器端实时暗房实验室

![浏览器端实时暗房实验室](./docs/screenshots/darkroom.png)

## 技术栈

- **核心视差引擎**：[`img-auto-parallax`](https://github.com/antfu/img-auto-parallax)（WebGPU 渲染 + `img-auto-parallax/vite` 构建期深度图插件）
- **前端框架**：React 19 + TypeScript 5.8 + Vite 6
- **样式与动效**：Tailwind CSS v4 + Motion (`motion/react`) + Phosphor Icons

## 快速开始

建议使用支持 WebGPU 的现代桌面或移动端浏览器（如 Chrome / Edge 最新版）以获得完整立体视差与实时推理体验；在不支持 WebGPU 的环境中将自动回退为静态影像。

```bash
# 安装依赖
pnpm install

# 启动开发服务器 (http://localhost:5178)
pnpm dev
```

### 可用脚本

| 命令 | 说明 |
| --- | --- |
| `pnpm dev` | 启动 Vite 开发服务器（`localhost:5178`） |
| `pnpm build` | 运行 `tsc --noEmit` 类型检查并构建生产产物 |
| `pnpm preview` | 本地预览生产构建产物 |
| `pnpm typecheck` | 仅执行 TypeScript 类型检查 |
| `pnpm precompute` | 为 `public/photos/*.jpg` 预计算 `*.depth.png` 深度图 |

## 目录结构

```text
.
├── docs/screenshots/          # README 展示截图
├── public/photos/             # 图版原图 (.jpg) 与预计算深度图 (.depth.png)
├── src/
│   ├── components/
│   │   ├── Navbar.tsx         # 顶部导航、全局深度图切换、WebGPU 与陀螺仪状态
│   │   ├── HeroCover.tsx      # 封面三层夹层视差展示
│   │   ├── EssayRackFocus.tsx # 宽幅图版与实时光学虚化/重对焦控制
│   │   ├── ContactFolio.tsx   # 非对称接触印相图版网格
│   │   ├── LayerDissection.tsx# 三层景深切面解剖台
│   │   ├── DarkroomLab.tsx    # 浏览器端 WebGPU 实时深度估计实验室
│   │   ├── DarkroomLightbox.tsx # 全屏暗房检视与参数调校弹窗
│   │   ├── ParallaxImage.tsx  # <img-auto-parallax> React 封装组件
│   │   └── Colophon.tsx       # 页脚版本志
│   ├── data/plates.ts         # 图版元数据与推荐视差参数
│   └── types/parallax.d.ts    # Web Component JSX 类型声明
├── index.html
├── package.json
└── vite.config.ts             # depthMaps() Vite 插件配置
```

## 致谢

- 核心能力与架构灵感来自 **[antfu/img-auto-parallax](https://github.com/antfu/img-auto-parallax)**。
