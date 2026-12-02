# img-auto-parallax-lab

An interactive WebGPU depth-parallax photography demo and lab (**DAIDO / 景深志 · 森山大道风格 WebGPU 视差摄影集**), built on top of [`img-auto-parallax`](https://github.com/antfu/img-auto-parallax).

## Credits

- Based on the open-source project **[antfu/img-auto-parallax](https://github.com/antfu/img-auto-parallax)**.

## Tech Stack

- **React 19** + **TypeScript** + **Vite 6** + **Tailwind CSS v4**
- **[`img-auto-parallax`](https://github.com/antfu/img-auto-parallax)** (`depthMaps` Vite plugin + WebGPU parallax rendering & gyro support)
- **Motion** (`motion/react`)

## Getting Started

```bash
pnpm install
pnpm dev
```

### Scripts

- `pnpm dev` — Start the Vite dev server (`http://localhost:5178`)
- `pnpm build` — Type-check with `tsc --noEmit` and build for production
- `pnpm typecheck` — Run TypeScript type checking
- `pnpm precompute` — Precompute depth maps for `public/photos/*.jpg`
