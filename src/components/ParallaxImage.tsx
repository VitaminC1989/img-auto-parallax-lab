import 'img-auto-parallax/define'
import type { ImgAutoParallaxElement, ParallaxIdle, ParallaxLayer, ParallaxState, ParallaxView } from 'img-auto-parallax'
import { useReducedMotion } from 'motion/react'
import { useEffect, useRef } from 'react'

export interface ParallaxImageProps {
  src: string
  srcDepth?: string
  alt: string
  width?: number
  height?: number
  model?: string
  strength?: number
  focusDepth?: number
  smoothing?: number
  resolution?: number
  trigger?: string
  invert?: boolean
  idle?: ParallaxIdle
  view?: ParallaxView
  defocus?: number
  refocus?: boolean
  layer?: ParallaxLayer
  cutoff?: number
  disabled?: boolean
  ignoreReducedMotion?: boolean
  loading?: 'eager' | 'lazy'
  decoding?: 'sync' | 'async' | 'auto'
  className?: string
  ariaHidden?: boolean
  onStateChange?: (state: ParallaxState) => void
  onParallaxError?: (detail: { state: ParallaxState, error: unknown }) => void
}

function syncBooleanAttr(el: HTMLElement, attr: string, value: boolean): void {
  if (value)
    el.setAttribute(attr, '')
  else
    el.removeAttribute(attr)
}

function syncStringAttr(el: HTMLElement, attr: string, value: string | number | undefined): void {
  if (value === undefined || value === '')
    el.removeAttribute(attr)
  else
    el.setAttribute(attr, String(value))
}

export function ParallaxImage({
  src,
  srcDepth,
  alt,
  width,
  height,
  model,
  strength,
  focusDepth,
  smoothing,
  resolution,
  trigger,
  invert = false,
  idle,
  view,
  defocus,
  refocus = false,
  layer,
  cutoff,
  disabled = false,
  ignoreReducedMotion = false,
  loading,
  decoding = 'async',
  className,
  ariaHidden,
  onStateChange,
  onParallaxError,
}: ParallaxImageProps) {
  const elRef = useRef<ImgAutoParallaxElement | null>(null)
  const onStateChangeRef = useRef(onStateChange)
  const onParallaxErrorRef = useRef(onParallaxError)
  onStateChangeRef.current = onStateChange
  onParallaxErrorRef.current = onParallaxError

  const prefersReduced = useReducedMotion()
  const effectiveDisabled = disabled || (Boolean(prefersReduced) && !ignoreReducedMotion)

  useEffect(() => {
    const el = elRef.current
    if (!el)
      return

    syncStringAttr(el, 'src', src)
    syncStringAttr(el, 'src-depth', srcDepth)
    syncStringAttr(el, 'alt', alt)
    syncStringAttr(el, 'width', width)
    syncStringAttr(el, 'height', height)
    syncStringAttr(el, 'model', model)
    syncStringAttr(el, 'strength', strength)
    syncStringAttr(el, 'focus-depth', focusDepth)
    syncStringAttr(el, 'smoothing', smoothing)
    syncStringAttr(el, 'resolution', resolution)
    syncStringAttr(el, 'trigger', trigger)
    syncStringAttr(el, 'idle', idle)
    syncStringAttr(el, 'view', view)
    syncStringAttr(el, 'defocus', defocus)
    syncStringAttr(el, 'layer', layer)
    syncStringAttr(el, 'cutoff', cutoff)
    syncStringAttr(el, 'loading', loading)
    syncStringAttr(el, 'decoding', decoding)

    syncBooleanAttr(el, 'invert', invert)
    syncBooleanAttr(el, 'refocus', refocus)
    syncBooleanAttr(el, 'disabled', effectiveDisabled)
  }, [
    src,
    srcDepth,
    alt,
    width,
    height,
    model,
    strength,
    focusDepth,
    smoothing,
    resolution,
    trigger,
    invert,
    idle,
    view,
    defocus,
    refocus,
    layer,
    cutoff,
    effectiveDisabled,
    loading,
    decoding,
  ])

  useEffect(() => {
    const el = elRef.current
    if (!el)
      return

    const emitState = () => {
      onStateChangeRef.current?.((el.dataset.state as ParallaxState | undefined) ?? 'static')
    }

    emitState()

    const observer = new MutationObserver((records) => {
      for (const record of records) {
        if (record.attributeName === 'data-state') {
          emitState()
          break
        }
      }
    })
    observer.observe(el, { attributes: true, attributeFilter: ['data-state'] })

    const handleReady = () => emitState()
    const handleError = (event: Event) => {
      emitState()
      const custom = event as CustomEvent<{ state: ParallaxState, error: unknown }>
      if (custom.detail)
        onParallaxErrorRef.current?.(custom.detail)
    }

    el.addEventListener('parallax-ready', handleReady)
    el.addEventListener('parallax-error', handleError)

    return () => {
      observer.disconnect()
      el.removeEventListener('parallax-ready', handleReady)
      el.removeEventListener('parallax-error', handleError)
    }
  }, [])

  return (
    <img-auto-parallax
      ref={elRef}
      src={src}
      alt={alt}
      className={className}
      aria-hidden={ariaHidden || undefined}
    />
  )
}
