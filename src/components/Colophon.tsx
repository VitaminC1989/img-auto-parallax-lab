import { ArrowUpRight } from '@phosphor-icons/react'

export function Colophon() {
  return (
    <footer className="py-12">
      <div className="mx-auto flex max-w-[1400px] flex-col justify-between gap-6 px-4 text-xs text-[#A1A1AA] sm:px-6 md:flex-row md:items-end lg:px-10">
        <div className="max-w-[68ch] space-y-2">
          <p className="font-mono text-[#F4F4F5]">
            DAIDO / 景深志 · WebGPU 视差摄影集示范站点
          </p>
          <p className="leading-relaxed text-[#71717A]">
            本站黑白街头摄影作品为致敬森山大道「粗粒子、摇晃与失焦」美学的原创合成影像，非原作馆藏复刻。视差渲染与单目深度图生成由 antfu/img-auto-parallax、vgpu 与 Depth Anything V2 Small 驱动。
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-5">
          <a
            href="https://github.com/antfu/img-auto-parallax"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 whitespace-nowrap border border-white/15 bg-[#111114] px-3.5 py-2 text-[#F4F4F5] transition-colors hover:border-[#D93829]"
          >
            <span>antfu/img-auto-parallax</span>
            <ArrowUpRight size={14} weight="regular" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  )
}
