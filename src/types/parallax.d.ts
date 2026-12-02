import type { ImgAutoParallaxElement } from 'img-auto-parallax'
import type { DetailedHTMLProps, HTMLAttributes } from 'react'

export interface ImgAutoParallaxAttributes extends HTMLAttributes<ImgAutoParallaxElement> {
  src?: string
  srcset?: string
  sizes?: string
  alt?: string
  width?: number | string
  height?: number | string
  loading?: 'eager' | 'lazy'
  decoding?: 'sync' | 'async' | 'auto'
  crossorigin?: 'anonymous' | 'use-credentials' | ''
  referrerpolicy?: string
  fetchpriority?: 'high' | 'low' | 'auto'
  disabled?: boolean
  model?: string
  'src-depth'?: string
  strength?: number | string
  'focus-depth'?: number | string
  smoothing?: number | string
  resolution?: number | string
  trigger?: string
  invert?: boolean
  idle?: 'none' | 'sway'
  view?: 'image' | 'depth'
  defocus?: number | string
  refocus?: boolean
  layer?: 'image' | 'foreground' | 'flat' | 'background'
  cutoff?: number | string
}

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      'img-auto-parallax': DetailedHTMLProps<ImgAutoParallaxAttributes, ImgAutoParallaxElement>
    }
  }
}
