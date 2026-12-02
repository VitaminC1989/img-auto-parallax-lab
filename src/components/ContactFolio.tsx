import type { ParallaxView } from 'img-auto-parallax'
import { ArrowsOutSimple } from '@phosphor-icons/react'
import { motion } from 'motion/react'
import { FOLIO_PLATES } from '../data/plates'
import { ParallaxImage } from './ParallaxImage'

interface ContactFolioProps {
  globalView: ParallaxView
  onInspectPlate: (plateId: string) => void
}

// Asymmetric staggered editorial grid: 4 exact cells matching 4 plates
const COLUMN_SPANS = [
  'md:col-span-5',
  'md:col-span-7 md:mt-14',
  'md:col-span-7',
  'md:col-span-5 md:-mt-8',
] as const

export function ContactFolio({ globalView, onInspectPlate }: ContactFolioProps) {
  return (
    <section id="folio" className="border-b border-white/10 py-16 lg:py-24">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <div className="max-w-[65ch]">
          <h2 className="font-display text-3xl font-semibold leading-tight tracking-tight text-[#F4F4F5] sm:text-4xl">
            接触印相图版志
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#A1A1AA]">
            四组高反差黑白街头研究。悬停照片或倾斜移动设备，每张印相都将在浅幅微晃与指针牵引下展开立体视差；点击任一图版即可进入全屏暗房调整参数。
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 items-start gap-x-8 gap-y-12 md:grid-cols-12">
          {FOLIO_PLATES.map((plate, index) => (
            <motion.article
              key={plate.id}
              className={COLUMN_SPANS[index]}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.5, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="group border border-white/15 bg-[#111114] transition-colors hover:border-white/35">
                <button
                  type="button"
                  onClick={() => onInspectPlate(plate.id)}
                  aria-label={`在暗房中检视 ${plate.titleZh}`}
                  className="block w-full cursor-pointer text-left focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#D93829]"
                >
                  <div className={`relative w-full overflow-hidden bg-black ${plate.aspectClass}`}>
                    <ParallaxImage
                      src={plate.src}
                      srcDepth={plate.srcDepth}
                      alt={plate.alt}
                      strength={plate.recommendedStrength}
                      focusDepth={plate.recommendedFocusDepth}
                      defocus={plate.recommendedDefocus}
                      refocus
                      trigger="self-hover gyro"
                      idle="sway"
                      view={globalView}
                      className="parallax-card-tilt h-full w-full object-cover"
                    />
                  </div>
                </button>

                <div className="border-t border-white/10 p-4 sm:p-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-mono text-xs text-[#D93829]">{plate.plateNumber}</span>
                      <h3 className="font-display text-2xl font-medium tracking-tight text-[#F4F4F5]">
                        {plate.titleZh}
                      </h3>
                      <span className="font-mono text-xs text-[#71717A]">{plate.titleJa}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onInspectPlate(plate.id)}
                      className="inline-flex items-center gap-1 whitespace-nowrap border border-white/15 bg-[#09090B] px-2.5 py-1 text-xs text-[#F4F4F5] transition-colors hover:border-[#D93829] active:scale-[0.98]"
                    >
                      <ArrowsOutSimple size={13} weight="regular" aria-hidden="true" />
                      <span>暗房检视</span>
                    </button>
                  </div>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
                    {plate.note}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
