import type { ParallaxView } from 'img-auto-parallax'
import { ArrowsOutSimple, Eye } from '@phosphor-icons/react'
import { motion } from 'motion/react'
import { useState } from 'react'
import { PHOTO_PLATES } from '../data/plates'
import { ParallaxImage } from './ParallaxImage'

interface EssayRackFocusProps {
  globalView: ParallaxView
  onInspectPlate: (plateId: string) => void
}

export function EssayRackFocus({ globalView, onInspectPlate }: EssayRackFocusProps) {
  const plate = PHOTO_PLATES[1]
  const [defocus, setDefocus] = useState<number>(plate.recommendedDefocus)
  const [refocus, setRefocus] = useState<boolean>(true)
  const [localDepthOnly, setLocalDepthOnly] = useState<boolean>(false)

  const activeView: ParallaxView = localDepthOnly || globalView === 'depth' ? 'depth' : 'image'

  return (
    <section id="essay" className="border-b border-white/10 py-16 lg:py-24">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        {/* Widescreen plate spread */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="relative aspect-[16/9] w-full overflow-hidden border border-white/15 bg-black">
            <ParallaxImage
              src={plate.src}
              srcDepth={plate.srcDepth}
              alt={plate.alt}
              strength={plate.recommendedStrength}
              focusDepth={plate.recommendedFocusDepth}
              defocus={defocus}
              refocus={refocus}
              trigger="self-hover gyro"
              idle="sway"
              view={activeView}
              className="h-full w-full object-cover"
            />
          </div>

          {/* Control bar strictly below image */}
          <div className="grid grid-cols-1 items-center gap-4 border-x border-b border-white/10 bg-[#111114] px-4 py-3.5 md:grid-cols-12">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#A1A1AA] md:col-span-5">
              <span className="font-mono text-[#F4F4F5]">{plate.plateNumber}</span>
              <span>{plate.titleZh}</span>
              <span className="text-[#71717A]">·</span>
              <span className="text-[#71717A]">将光标移到透明雨伞或远景街灯上，实时切换焦平面</span>
            </div>

            <div className="flex items-center gap-3 md:col-span-4">
              <label htmlFor="essay-defocus" className="shrink-0 font-mono text-xs text-[#A1A1AA]">
                光学虚化
              </label>
              <input
                id="essay-defocus"
                type="range"
                min={0}
                max={1}
                step={0.02}
                value={defocus}
                onChange={e => setDefocus(Number(e.target.value))}
                className="darkroom-slider"
              />
              <span className="w-9 shrink-0 text-right font-mono text-xs text-[#F4F4F5]">
                {defocus.toFixed(2)}
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-start gap-2 md:col-span-3 md:justify-end">
              <button
                type="button"
                onClick={() => setRefocus(v => !v)}
                aria-pressed={refocus}
                className={`h-8 whitespace-nowrap border px-2.5 text-xs transition-colors ${
                  refocus
                    ? 'border-[#D93829] bg-[#D93829]/15 text-[#F4F4F5]'
                    : 'border-white/15 bg-[#09090B] text-[#A1A1AA] hover:text-[#F4F4F5]'
                }`}
              >
                离开全清 {refocus ? '开' : '关'}
              </button>
              <button
                type="button"
                onClick={() => setLocalDepthOnly(v => !v)}
                aria-pressed={localDepthOnly}
                className={`inline-flex h-8 items-center gap-1 whitespace-nowrap border px-2.5 text-xs transition-colors ${
                  localDepthOnly
                    ? 'border-[#D93829] bg-[#D93829] text-[#F4F4F5]'
                    : 'border-white/15 bg-[#09090B] text-[#F4F4F5] hover:border-white/35'
                }`}
              >
                <Eye size={13} weight={localDepthOnly ? 'fill' : 'regular'} aria-hidden="true" />
                <span>深度图</span>
              </button>
              <button
                type="button"
                onClick={() => onInspectPlate(plate.id)}
                className="inline-flex h-8 items-center gap-1 whitespace-nowrap border border-white/15 bg-[#09090B] px-2.5 text-xs text-[#F4F4F5] transition-colors hover:border-[#D93829]"
              >
                <ArrowsOutSimple size={13} weight="regular" aria-hidden="true" />
                <span>检视</span>
              </button>
            </div>
          </div>
        </motion.div>

        {/* Vertical-stacked editorial heading + prose (no split-header, no eyebrow) */}
        <div className="mt-12 max-w-[960px]">
          <h2 className="font-display text-3xl font-semibold leading-tight tracking-tight text-[#F4F4F5] sm:text-4xl">
            在失焦与颗粒之间，重新触摸街道的纵深
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
            <p className="text-base leading-relaxed text-[#A1A1AA]">
              二十世纪六十年代末的东京街头摄影，用粗粝颗粒与不稳定的手持快门打破了优雅构图。平面照片凝固了瞬间，却把空气里的距离压成同一张银盐相纸。
            </p>
            <p className="text-base leading-relaxed text-[#A1A1AA]">
              通过浏览器端单目深度估计与 WebGPU 光线步进着色器，雨伞水珠、湿滑斑马线与远处霓虹重新获得各自的物理平面，焦点随着观看者的目光缓缓推拉。
            </p>
          </div>

          <blockquote className="mt-8 border-l-2 border-[#D93829] pl-5">
            <p className="font-display text-xl italic leading-[1.35] text-[#F4F4F5] sm:text-2xl">
              「街道本身就是一架庞大的摄影机，所有碎片都在移动之中彼此错位。」
            </p>
            <footer className="mt-2 font-mono text-xs text-[#71717A]">
              暗房手记 · 新宿与银盐颗粒
            </footer>
          </blockquote>
        </div>
      </div>
    </section>
  )
}
