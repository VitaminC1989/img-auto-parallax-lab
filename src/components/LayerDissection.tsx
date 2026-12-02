import type { ParallaxView } from 'img-auto-parallax'
import { Eye, Stack } from '@phosphor-icons/react'
import { useState } from 'react'
import { DISSECTION_PLATE_IDS, PHOTO_PLATES } from '../data/plates'
import { ParallaxImage } from './ParallaxImage'

interface LayerDissectionProps {
  globalView: ParallaxView
}

const DISSECTION_PLATES = PHOTO_PLATES.filter(p =>
  (DISSECTION_PLATE_IDS as readonly string[]).includes(p.id),
)

function typographyPositionClass(plateId: string): string {
  switch (plateId) {
    case 'shibuya-overpass':
      return 'bottom-[34%] left-8 items-start text-left sm:left-14'
    case 'golden-gai':
      return 'right-[28%] top-[28%] items-end text-right sm:right-[30%]'
    default:
      return 'inset-x-0 top-[36%] items-center text-center'
  }
}

export function LayerDissection({ globalView }: LayerDissectionProps) {
  const [selectedId, setSelectedId] = useState<string>(DISSECTION_PLATES[0].id)
  const activePlate = DISSECTION_PLATES.find(p => p.id === selectedId) ?? DISSECTION_PLATES[0]

  const [cutoff, setCutoff] = useState<number>(activePlate.recommendedCutoff)
  const [showBackground, setShowBackground] = useState(true)
  const [showTypography, setShowTypography] = useState(true)
  const [showForeground, setShowForeground] = useState(true)
  const [localDepthMode, setLocalDepthMode] = useState(false)

  const effectiveView: ParallaxView = localDepthMode || globalView === 'depth' ? 'depth' : 'image'

  const handleSelectPlate = (plateId: string) => {
    setSelectedId(plateId)
    const next = DISSECTION_PLATES.find(p => p.id === plateId)
    if (next)
      setCutoff(next.recommendedCutoff)
  }

  return (
    <section id="dissection" className="border-b border-white/10 py-16 lg:py-24">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <div className="max-w-[65ch]">
          <h2 className="font-display text-3xl font-semibold leading-tight tracking-tight text-[#F4F4F5] sm:text-4xl">
            景深夹层解剖台
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#A1A1AA]">
            用同一张照片的两个图层（background 与 foreground）把文字夹在近景与远景之间。调节深度切面 cutoff，实时观察前景如何滑过排印表面。
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left 7 cols: Live 3-layer stack */}
          <div className="lg:col-span-7">
            <div className="relative aspect-[4/3] w-full overflow-hidden border border-white/15 bg-[#050507]">
              {showBackground && (
                <ParallaxImage
                  key={`bg-${activePlate.id}`}
                  src={activePlate.src}
                  srcDepth={activePlate.srcDepth}
                  alt={activePlate.alt}
                  layer="background"
                  cutoff={cutoff}
                  strength={0.055}
                  focusDepth={0.5}
                  trigger="page-hover gyro"
                  idle="none"
                  view={effectiveView}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              )}

              {showTypography && (
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute flex select-none flex-col justify-center ${typographyPositionClass(activePlate.id)}`}
                >
                  <span className="font-mono text-[11px] tracking-[0.42em] text-[#D93829]">
                    {activePlate.sandboxRomanText}
                  </span>
                  <span className="mt-1 font-display text-7xl font-semibold leading-[0.88] tracking-tight text-[#F4F4F5]/95 sm:text-[6.5rem]">
                    {activePlate.sandboxDisplayText}
                  </span>
                </div>
              )}

              {showForeground && (
                <ParallaxImage
                  key={`fg-${activePlate.id}`}
                  src={activePlate.src}
                  srcDepth={activePlate.srcDepth}
                  alt=""
                  ariaHidden
                  layer="foreground"
                  cutoff={cutoff}
                  strength={0.055}
                  focusDepth={0.5}
                  trigger="page-hover gyro"
                  idle="none"
                  view={effectiveView}
                  className="pointer-events-none absolute inset-0 h-full w-full object-cover"
                />
              )}
            </div>
          </div>

          {/* Right 5 cols: Workbench controls */}
          <div className="border border-white/10 bg-[#111114] p-5 sm:p-6 lg:col-span-5">
            <div>
              <span className="font-mono text-xs text-[#A1A1AA]">选择解剖图版</span>
              <div className="mt-2.5 grid grid-cols-3 gap-2">
                {DISSECTION_PLATES.map(item => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelectPlate(item.id)}
                    aria-pressed={item.id === activePlate.id}
                    className={`h-9 whitespace-nowrap border px-2 text-xs transition-colors ${
                      item.id === activePlate.id
                        ? 'border-[#D93829] bg-[#D93829] font-medium text-[#F4F4F5]'
                        : 'border-white/15 bg-[#09090B] text-[#A1A1AA] hover:border-white/35 hover:text-[#F4F4F5]'
                    }`}
                  >
                    {item.titleZh}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6 border-t border-white/10 pt-5">
              <div className="mb-2.5 flex items-center justify-between font-mono text-xs">
                <label htmlFor="dissect-cutoff" className="text-[#F4F4F5]">
                  深度切面 cutoff
                </label>
                <span className="text-[#D93829]">{cutoff.toFixed(2)}</span>
              </div>
              <input
                id="dissect-cutoff"
                type="range"
                min={0.25}
                max={0.85}
                step={0.01}
                value={cutoff}
                onChange={e => setCutoff(Number(e.target.value))}
                className="darkroom-slider"
              />
              <p className="mt-2.5 text-xs leading-relaxed text-[#71717A]">
                数值越大，被剥离进入前景层的像素越靠近镜头；调小则将更多中景建筑收入前景遮挡层。
              </p>
            </div>

            <div className="mt-6 border-t border-white/10 pt-5">
              <div className="mb-3 flex items-center gap-2 font-mono text-xs text-[#A1A1AA]">
                <Stack size={15} weight="regular" aria-hidden="true" />
                <span>图层开关（自下而上叠放）</span>
              </div>

              <div className="space-y-2">
                <button
                  type="button"
                  onClick={() => setShowForeground(v => !v)}
                  aria-pressed={showForeground}
                  className={`flex w-full items-center justify-between border px-3 py-2.5 text-left text-xs transition-colors ${
                    showForeground
                      ? 'border-white/25 bg-[#16161A] text-[#F4F4F5]'
                      : 'border-white/10 bg-[#09090B] text-[#71717A]'
                  }`}
                >
                  <span>03 前景剥离层 layer="foreground"</span>
                  <span className="font-mono">{showForeground ? '显示' : '隐藏'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setShowTypography(v => !v)}
                  aria-pressed={showTypography}
                  className={`flex w-full items-center justify-between border px-3 py-2.5 text-left text-xs transition-colors ${
                    showTypography
                      ? 'border-white/25 bg-[#16161A] text-[#F4F4F5]'
                      : 'border-white/10 bg-[#09090B] text-[#71717A]'
                  }`}
                >
                  <span>02 夹层排印文字 typography</span>
                  <span className="font-mono">{showTypography ? '显示' : '隐藏'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setShowBackground(v => !v)}
                  aria-pressed={showBackground}
                  className={`flex w-full items-center justify-between border px-3 py-2.5 text-left text-xs transition-colors ${
                    showBackground
                      ? 'border-white/25 bg-[#16161A] text-[#F4F4F5]'
                      : 'border-white/10 bg-[#09090B] text-[#71717A]'
                  }`}
                >
                  <span>01 远景填补层 layer="background"</span>
                  <span className="font-mono">{showBackground ? '显示' : '隐藏'}</span>
                </button>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
              <span className="text-xs text-[#71717A]">查看黑白深度图以校对切面位置</span>
              <button
                type="button"
                onClick={() => setLocalDepthMode(v => !v)}
                aria-pressed={localDepthMode}
                className={`inline-flex h-8 items-center gap-1.5 whitespace-nowrap border px-3 text-xs transition-colors ${
                  localDepthMode
                    ? 'border-[#D93829] bg-[#D93829] text-[#F4F4F5]'
                    : 'border-white/20 bg-[#09090B] text-[#F4F4F5] hover:border-white/40'
                }`}
              >
                <Eye size={14} weight={localDepthMode ? 'fill' : 'regular'} aria-hidden="true" />
                <span>{localDepthMode ? '关闭透视' : '深度透视'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
