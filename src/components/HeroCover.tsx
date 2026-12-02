import type { ParallaxView } from 'img-auto-parallax'
import { ArrowsOutSimple, SlidersHorizontal } from '@phosphor-icons/react'
import { motion } from 'motion/react'
import { useState } from 'react'
import { PHOTO_PLATES } from '../data/plates'
import { ParallaxImage } from './ParallaxImage'

interface HeroCoverProps {
  globalView: ParallaxView
  onInspectPlate: (plateId: string) => void
}

export function HeroCover({ globalView, onInspectPlate }: HeroCoverProps) {
  const heroPlate = PHOTO_PLATES[0]
  const [cutoff, setCutoff] = useState<number>(heroPlate.recommendedCutoff)
  const [showCutoffAdjust, setShowCutoffAdjust] = useState(false)

  return (
    <section
      id="top"
      className="relative flex min-h-[calc(100dvh-4rem)] items-center border-b border-white/10 pt-10 pb-12 lg:pt-12 lg:pb-16"
    >
      <div className="mx-auto grid w-full max-w-[1400px] grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-10">
        {/* Left column: strictly 4 text elements max (single eyebrow on page, headline, subtext, CTAs) */}
        <motion.div
          className="lg:col-span-5"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="mb-5 font-mono text-[11px] uppercase tracking-[0.22em] text-[#D93829]">
            PROVOKE · WEBGPU MONOGRAPH
          </p>

          <h1 className="font-display text-4xl font-semibold leading-[1.08] tracking-tight text-[#F4F4F5] md:text-5xl lg:text-[3.5rem]">
            粗粒子、摇晃与失焦
          </h1>

          <p className="mt-5 max-w-[42ch] text-base leading-relaxed text-[#A1A1AA]">
            在浏览器端以 WebGPU 还原单目景深，让黑白街头摄影随视线与重力重新呼吸。
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#folio"
              className="inline-flex h-11 items-center justify-center whitespace-nowrap bg-[#D93829] px-6 text-sm font-medium text-[#F4F4F5] transition-colors hover:bg-[#E84738] active:scale-[0.98]"
            >
              浏览图版
            </a>
            <a
              href="#darkroom"
              className="inline-flex h-11 items-center justify-center whitespace-nowrap border border-white/25 bg-[#111114] px-6 text-sm font-medium text-[#F4F4F5] transition-colors hover:border-white/50 hover:bg-[#16161A] active:scale-[0.98]"
            >
              暗房实验
            </a>
          </div>
        </motion.div>

        {/* Right column: 3-layer depth sandwich (background alley -> trapped typography -> foreground stray dog) */}
        <motion.div
          className="lg:col-span-7"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="mx-auto w-full max-w-[520px]">
            <figure className="m-0">
              <div className="relative aspect-[3/4] max-h-[74dvh] w-full overflow-hidden border border-white/15 bg-black">
                <ParallaxImage
                  src={heroPlate.src}
                  srcDepth={heroPlate.srcDepth}
                  alt={heroPlate.alt}
                  layer="background"
                  cutoff={cutoff}
                  strength={0.052}
                  focusDepth={0.5}
                  trigger="page-hover gyro"
                  idle="none"
                  view={globalView}
                  className="absolute inset-0 h-full w-full object-cover"
                />

                {/* Middle layer trapped between far alley background and near dog foreground */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-[36%] flex select-none flex-col items-center justify-center text-center"
                >
                  <span className="font-mono text-[11px] tracking-[0.42em] text-[#D93829]/95">
                    {heroPlate.sandboxRomanText}
                  </span>
                  <span className="mt-1 font-display text-[7.25rem] font-semibold leading-[0.86] tracking-[0.04em] text-[#F4F4F5]/92 sm:text-[9.5rem]">
                    {heroPlate.sandboxDisplayText}
                  </span>
                </div>

                <ParallaxImage
                  src={heroPlate.src}
                  srcDepth={heroPlate.srcDepth}
                  alt=""
                  ariaHidden
                  layer="foreground"
                  cutoff={cutoff}
                  strength={0.052}
                  focusDepth={0.5}
                  trigger="page-hover gyro"
                  idle="none"
                  view={globalView}
                  className="pointer-events-none absolute inset-0 h-full w-full object-cover"
                />
              </div>

              <figcaption className="mt-3.5 border-t border-white/10 pt-3">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#A1A1AA]">
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-[#F4F4F5]">{heroPlate.plateNumber}</span>
                    <span>{heroPlate.titleZh}</span>
                    <span className="text-[#71717A]">·</span>
                    <span className="text-[#71717A]">移动光标观察前景与排印交错</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setShowCutoffAdjust(v => !v)}
                      className="inline-flex items-center gap-1 border border-white/15 bg-[#111114] px-2.5 py-1 font-mono text-[11px] text-[#F4F4F5] transition-colors hover:border-white/35"
                    >
                      <SlidersHorizontal size={13} weight="regular" aria-hidden="true" />
                      <span>切面 {cutoff.toFixed(2)}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onInspectPlate(heroPlate.id)}
                      className="inline-flex items-center gap-1 border border-white/15 bg-[#111114] px-2.5 py-1 text-[11px] text-[#F4F4F5] transition-colors hover:border-[#D93829]"
                    >
                      <ArrowsOutSimple size={13} weight="regular" aria-hidden="true" />
                      <span>暗房检视</span>
                    </button>
                  </div>
                </div>

                {showCutoffAdjust && (
                  <div className="mt-3 flex items-center gap-3 border border-white/10 bg-[#111114] px-3 py-2">
                    <label
                      htmlFor="hero-cutoff-slider"
                      className="shrink-0 font-mono text-[11px] text-[#A1A1AA]"
                    >
                      景深切面 cutoff
                    </label>
                    <input
                      id="hero-cutoff-slider"
                      type="range"
                      min={0.3}
                      max={0.85}
                      step={0.01}
                      value={cutoff}
                      onChange={e => setCutoff(Number(e.target.value))}
                      className="darkroom-slider"
                    />
                    <span className="w-10 shrink-0 text-right font-mono text-[11px] text-[#F4F4F5]">
                      {cutoff.toFixed(2)}
                    </span>
                  </div>
                )}
              </figcaption>
            </figure>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
