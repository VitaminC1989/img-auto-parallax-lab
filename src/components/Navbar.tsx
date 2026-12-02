import type { ParallaxView } from 'img-auto-parallax'
import { Compass, Cpu, Eye, List, WarningCircle, X } from '@phosphor-icons/react'
import { useState } from 'react'

interface NavbarProps {
  globalView: ParallaxView
  onToggleGlobalView: () => void
  webGpuSupported: boolean | null
  showGyroButton: boolean
  onRequestGyro: () => void
}

const NAV_ITEMS = [
  { href: '#essay', label: '前言' },
  { href: '#folio', label: '图版志' },
  { href: '#dissection', label: '景深夹层' },
  { href: '#darkroom', label: '暗房实验' },
] as const

export function Navbar({
  globalView,
  onToggleGlobalView,
  webGpuSupported,
  showGyroButton,
  onRequestGyro,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const isDepthView = globalView === 'depth'

  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/10 bg-[#09090B]/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">
        <a
          href="#top"
          className="flex shrink-0 items-baseline gap-2.5 text-[#F4F4F5] transition-colors hover:text-white"
        >
          <span className="font-display text-xl font-semibold tracking-tight">DAIDO</span>
          <span className="font-mono text-xs tracking-widest text-[#A1A1AA]">/ 景深志</span>
        </a>

        <nav aria-label="主导航" className="hidden items-center gap-7 md:flex">
          {NAV_ITEMS.map(item => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap text-sm text-[#A1A1AA] transition-colors hover:text-[#F4F4F5]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          {showGyroButton && (
            <button
              type="button"
              onClick={onRequestGyro}
              className="inline-flex h-9 items-center gap-1.5 whitespace-nowrap border border-white/20 bg-[#111114] px-3 text-xs text-[#F4F4F5] transition-colors hover:border-white/40 active:scale-[0.98]"
            >
              <Compass size={15} weight="regular" aria-hidden="true" />
              <span>启用陀螺仪</span>
            </button>
          )}

          <button
            type="button"
            onClick={onToggleGlobalView}
            aria-pressed={isDepthView}
            className={`inline-flex h-9 items-center gap-1.5 whitespace-nowrap border px-3 text-xs font-medium transition-colors active:scale-[0.98] ${
              isDepthView
                ? 'border-[#D93829] bg-[#D93829] text-[#F4F4F5] hover:bg-[#E84738]'
                : 'border-white/20 bg-[#111114] text-[#F4F4F5] hover:border-white/40 hover:bg-[#16161A]'
            }`}
          >
            <Eye size={15} weight={isDepthView ? 'fill' : 'regular'} aria-hidden="true" />
            <span>{isDepthView ? '深度透视中' : '深度透视'}</span>
          </button>

          <div
            className="hidden h-9 items-center gap-1.5 border border-white/10 bg-[#111114] px-3 font-mono text-xs sm:inline-flex"
            title={
              webGpuSupported === false
                ? '当前浏览器环境未开启 WebGPU，自动回退至静态银盐影像'
                : 'WebGPU 视差渲染可用'
            }
          >
            {webGpuSupported === false ? (
              <>
                <WarningCircle size={15} weight="regular" className="text-[#A1A1AA]" aria-hidden="true" />
                <span className="text-[#A1A1AA]">静态降级</span>
              </>
            ) : (
              <>
                <Cpu size={15} weight="regular" className="text-[#D93829]" aria-hidden="true" />
                <span className="text-[#F4F4F5]">
                  {webGpuSupported === null ? '检测 GPU' : 'WebGPU 就绪'}
                </span>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(v => !v)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? '收起导航菜单' : '展开导航菜单'}
            className="inline-flex h-9 w-9 items-center justify-center border border-white/20 bg-[#111114] text-[#F4F4F5] md:hidden"
          >
            {mobileMenuOpen ? (
              <X size={16} weight="regular" aria-hidden="true" />
            ) : (
              <List size={16} weight="regular" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          aria-label="移动端导航"
          className="border-t border-white/10 bg-[#09090B] px-4 py-3 md:hidden"
        >
          <div className="flex flex-wrap gap-2">
            {NAV_ITEMS.map(item => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="border border-white/15 bg-[#111114] px-3 py-1.5 text-xs text-[#F4F4F5]"
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  )
}
