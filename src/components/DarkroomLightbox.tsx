import type { ParallaxIdle, ParallaxState, ParallaxView } from 'img-auto-parallax'
import {
  ArrowCounterClockwise,
  CaretLeft,
  CaretRight,
  Eye,
  X,
} from '@phosphor-icons/react'
import { useCallback, useEffect, useState } from 'react'
import { PHOTO_PLATES } from '../data/plates'
import { ParallaxImage } from './ParallaxImage'

interface DarkroomLightboxProps {
  activePlateId: string | null
  onClose: () => void
  onSelectPlate: (plateId: string) => void
}

export function DarkroomLightbox({
  activePlateId,
  onClose,
  onSelectPlate,
}: DarkroomLightboxProps) {
  const plateIndex = activePlateId
    ? PHOTO_PLATES.findIndex(p => p.id === activePlateId)
    : -1
  const plate = plateIndex >= 0 ? PHOTO_PLATES[plateIndex] : null

  const [strength, setStrength] = useState(0.045)
  const [focusDepth, setFocusDepth] = useState(0.55)
  const [defocus, setDefocus] = useState(0.3)
  const [view, setView] = useState<ParallaxView>('image')
  const [idle, setIdle] = useState<ParallaxIdle>('sway')
  const [invert, setInvert] = useState(false)
  const [parallaxState, setParallaxState] = useState<ParallaxState>('static')

  const resetToPlateDefaults = useCallback((targetPlateId: string) => {
    const found = PHOTO_PLATES.find(p => p.id === targetPlateId)
    if (!found)
      return
    setStrength(found.recommendedStrength)
    setFocusDepth(found.recommendedFocusDepth)
    setDefocus(found.recommendedDefocus)
    setView('image')
    setIdle('sway')
    setInvert(false)
  }, [])

  useEffect(() => {
    if (plate)
      resetToPlateDefaults(plate.id)
  }, [plate, resetToPlateDefaults])

  const stepPlate = useCallback((delta: number) => {
    if (plateIndex < 0)
      return
    const next = (plateIndex + delta + PHOTO_PLATES.length) % PHOTO_PLATES.length
    onSelectPlate(PHOTO_PLATES[next].id)
  }, [plateIndex, onSelectPlate])

  useEffect(() => {
    if (!plate)
      return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
      }
      else if (event.key === 'ArrowLeft') {
        event.preventDefault()
        stepPlate(-1)
      }
      else if (event.key === 'ArrowRight') {
        event.preventDefault()
        stepPlate(1)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [plate, onClose, stepPlate])

  if (!plate)
    return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-plate-title"
      className="fixed inset-0 z-50 flex flex-col bg-[#09090B]/95 backdrop-blur-md lg:flex-row"
    >
      {/* Top / Left Main Stage */}
      <div className="relative flex min-h-0 flex-1 flex-col">
        <div className="flex h-14 shrink-0 items-center justify-between border-b border-white/10 px-4 sm:px-6">
          <div className="flex items-center gap-3 font-mono text-xs text-[#A1A1AA]">
            <span className="text-[#D93829]">{plate.plateNumber}</span>
            <span className="text-[#F4F4F5]">{plate.titleZh}</span>
            <span className="hidden sm:inline text-[#71717A]">·</span>
            <span className="hidden sm:inline">{plate.location}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => stepPlate(-1)}
              aria-label="上一张图版"
              className="inline-flex h-9 w-9 items-center justify-center border border-white/15 bg-[#111114] text-[#F4F4F5] transition-colors hover:border-white/40"
            >
              <CaretLeft size={16} weight="regular" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => stepPlate(1)}
              aria-label="下一张图版"
              className="inline-flex h-9 w-9 items-center justify-center border border-white/15 bg-[#111114] text-[#F4F4F5] transition-colors hover:border-white/40"
            >
              <CaretRight size={16} weight="regular" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="关闭暗房检视"
              className="ml-1 inline-flex h-9 items-center gap-1.5 border border-white/20 bg-[#111114] px-3 text-xs text-[#F4F4F5] transition-colors hover:border-[#D93829]"
            >
              <X size={15} weight="regular" aria-hidden="true" />
              <span>关闭</span>
            </button>
          </div>
        </div>

        <div className="relative flex min-h-0 flex-1 items-center justify-center p-4 sm:p-8">
          <div className="relative h-full max-h-[75dvh] w-full max-w-[1000px] border border-white/10 bg-black lg:max-h-[82dvh]">
            <ParallaxImage
              key={plate.id}
              src={plate.src}
              srcDepth={plate.srcDepth}
              alt={plate.alt}
              strength={strength}
              focusDepth={focusDepth}
              defocus={defocus}
              refocus
              view={view}
              idle={idle}
              invert={invert}
              trigger="self-hover gyro"
              onStateChange={setParallaxState}
              className="parallax-contain h-full w-full"
            />
          </div>
        </div>
      </div>

      {/* Right Control Rail */}
      <aside className="w-full shrink-0 overflow-y-auto border-t border-white/10 bg-[#111114] p-5 lg:w-[340px] lg:border-t-0 lg:border-l lg:p-6">
        <div className="flex items-start justify-between gap-3 border-b border-white/10 pb-4">
          <div>
            <p className="font-mono text-xs text-[#D93829]">{plate.plateNumber}</p>
            <h2 id="lightbox-plate-title" className="mt-1 font-display text-2xl font-semibold text-[#F4F4F5]">
              {plate.titleZh}
            </h2>
            <p className="mt-0.5 font-mono text-xs text-[#71717A]">{plate.titleJa}</p>
          </div>
          <span className="border border-white/10 bg-[#09090B] px-2 py-1 font-mono text-[11px] text-[#A1A1AA]">
            {parallaxState === 'ready' ? 'GPU 就绪' : parallaxState}
          </span>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-[#A1A1AA]">
          {plate.note}
        </p>

        <div className="mt-6 space-y-5 border-t border-white/10 pt-5">
          <div>
            <div className="mb-2 flex items-center justify-between font-mono text-xs">
              <label htmlFor="lb-strength" className="text-[#A1A1AA]">视差强度 strength</label>
              <span className="text-[#F4F4F5]">{strength.toFixed(3)}</span>
            </div>
            <input
              id="lb-strength"
              type="range"
              min={0}
              max={0.12}
              step={0.002}
              value={strength}
              onChange={e => setStrength(Number(e.target.value))}
              className="darkroom-slider"
            />
          </div>

          <div>
            <div className="mb-2 flex items-center justify-between font-mono text-xs">
              <label htmlFor="lb-focus" className="text-[#A1A1AA]">焦点深度 focus-depth</label>
              <span className="text-[#F4F4F5]">{focusDepth.toFixed(2)}</span>
            </div>
            <input
              id="lb-focus"
              type="range"
              min={0}
              max={1}
              step={0.02}
              value={focusDepth}
              onChange={e => setFocusDepth(Number(e.target.value))}
              className="darkroom-slider"
            />
          </div>

          <div>
            <div className="mb-2 flex items-center justify-between font-mono text-xs">
              <label htmlFor="lb-defocus" className="text-[#A1A1AA]">光学虚化 defocus</label>
              <span className="text-[#F4F4F5]">{defocus.toFixed(2)}</span>
            </div>
            <input
              id="lb-defocus"
              type="range"
              min={0}
              max={1}
              step={0.02}
              value={defocus}
              onChange={e => setDefocus(Number(e.target.value))}
              className="darkroom-slider"
            />
          </div>

          <div className="grid grid-cols-2 gap-2 pt-1">
            <button
              type="button"
              onClick={() => setView(v => (v === 'image' ? 'depth' : 'image'))}
              aria-pressed={view === 'depth'}
              className={`inline-flex h-9 items-center justify-center gap-1.5 border text-xs transition-colors ${
                view === 'depth'
                  ? 'border-[#D93829] bg-[#D93829] text-[#F4F4F5]'
                  : 'border-white/15 bg-[#09090B] text-[#F4F4F5] hover:border-white/35'
              }`}
            >
              <Eye size={14} weight={view === 'depth' ? 'fill' : 'regular'} aria-hidden="true" />
              <span>{view === 'depth' ? '深度图谱' : '银盐影像'}</span>
            </button>

            <button
              type="button"
              onClick={() => setIdle(v => (v === 'sway' ? 'none' : 'sway'))}
              aria-pressed={idle === 'sway'}
              className={`inline-flex h-9 items-center justify-center border text-xs transition-colors ${
                idle === 'sway'
                  ? 'border-[#D93829] bg-[#D93829]/15 text-[#F4F4F5]'
                  : 'border-white/15 bg-[#09090B] text-[#A1A1AA] hover:text-[#F4F4F5]'
              }`}
            >
              <span>静止微晃 {idle === 'sway' ? '开' : '关'}</span>
            </button>

            <button
              type="button"
              onClick={() => setInvert(v => !v)}
              aria-pressed={invert}
              className={`inline-flex h-9 items-center justify-center border text-xs transition-colors ${
                invert
                  ? 'border-[#D93829] bg-[#D93829]/15 text-[#F4F4F5]'
                  : 'border-white/15 bg-[#09090B] text-[#A1A1AA] hover:text-[#F4F4F5]'
              }`}
            >
              <span>反向视差 {invert ? '开' : '关'}</span>
            </button>

            <button
              type="button"
              onClick={() => resetToPlateDefaults(plate.id)}
              className="inline-flex h-9 items-center justify-center gap-1.5 border border-white/15 bg-[#09090B] text-xs text-[#F4F4F5] transition-colors hover:border-white/35"
            >
              <ArrowCounterClockwise size={14} weight="regular" aria-hidden="true" />
              <span>重置参数</span>
            </button>
          </div>
        </div>
      </aside>
    </div>
  )
}
