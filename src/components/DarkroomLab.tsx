import type { DepthModelPreset, ParallaxIdle, ParallaxState, ParallaxView } from 'img-auto-parallax'
import { configure, hasWebGpu } from 'img-auto-parallax'
import { Cpu, Eye, UploadSimple, WarningCircle } from '@phosphor-icons/react'
import { useEffect, useRef, useState } from 'react'
import { ParallaxImage } from './ParallaxImage'

interface DarkroomLabProps {
  globalView: ParallaxView
}

const LIVE_SAMPLE_URL = '/photos/plate-05-yokocho-cat.jpg'

export function DarkroomLab({ globalView }: DarkroomLabProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null)
  const objectUrlRef = useRef<string | null>(null)

  const [labSrc, setLabSrc] = useState<string | null>(null)
  const [labFileName, setLabFileName] = useState<string>('')
  const [model, setModel] = useState<DepthModelPreset>('depth-anything')
  const [strength, setStrength] = useState(0.045)
  const [defocus, setDefocus] = useState(0.35)
  const [focusDepth, setFocusDepth] = useState(0.55)
  const [idle, setIdle] = useState<ParallaxIdle>('sway')
  const [localDepth, setLocalDepth] = useState(false)
  const [isDragging, setIsDragging] = useState(false)

  const [elementState, setElementState] = useState<ParallaxState>('static')
  const [downloadProgress, setDownloadProgress] = useState<{ loaded: number, total?: number } | null>(null)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  const gpuSupported = hasWebGpu()
  const activeView: ParallaxView = localDepth || globalView === 'depth' ? 'depth' : 'image'

  useEffect(() => {
    configure({
      onProgress: ({ loaded, total }) => {
        setDownloadProgress({ loaded, total })
      },
    })
    return () => {
      if (objectUrlRef.current)
        URL.revokeObjectURL(objectUrlRef.current)
    }
  }, [])

  const loadLocalFile = (file: File) => {
    if (!file.type.startsWith('image/')) {
      setErrorMessage('请选择 JPEG、PNG 或 WebP 格式的照片文件。')
      return
    }
    if (objectUrlRef.current)
      URL.revokeObjectURL(objectUrlRef.current)

    const nextUrl = URL.createObjectURL(file)
    objectUrlRef.current = nextUrl
    setErrorMessage(null)
    setDownloadProgress(null)
    setLabFileName(file.name)
    setLabSrc(nextUrl)
  }

  const loadLiveSample = () => {
    if (objectUrlRef.current) {
      URL.revokeObjectURL(objectUrlRef.current)
      objectUrlRef.current = null
    }
    setErrorMessage(null)
    setDownloadProgress(null)
    setLabFileName('plate-05-yokocho-cat.jpg（无预计算图 · 浏览器端实时推理）')
    setLabSrc(LIVE_SAMPLE_URL)
  }

  const stateLabel = (() => {
    switch (elementState) {
      case 'loading':
        return '正在下载模型并执行 WebGPU 推理…'
      case 'ready':
        return 'WebGPU 实时深度估计完成'
      case 'unsupported':
        return '当前环境不支持 WebGPU，保留静态影像'
      case 'error':
        return '图片读取或推理失败'
      default:
        return '等待载入照片'
    }
  })()

  const progressPct = downloadProgress?.total
    ? Math.min(100, Math.round((downloadProgress.loaded / downloadProgress.total) * 100))
    : null

  return (
    <section id="darkroom" className="border-b border-white/10 py-16 lg:py-24">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <div className="max-w-[65ch]">
          <h2 className="font-display text-3xl font-semibold leading-tight tracking-tight text-[#F4F4F5] sm:text-4xl">
            浏览器端实时暗房实验室
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#A1A1AA]">
            前几个展区为了瞬时首屏加载使用了构建期预计算深度图；在这里拖入任意一张平面照片（不附带 src-depth），体验 img-auto-parallax 在浏览器本地通过 WebGPU 与 ONNX Runtime 实时估算景深的原生能力。
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left 7 cols: Dropzone or Live WebGPU Canvas */}
          <div className="lg:col-span-7">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              className="sr-only"
              onChange={(event) => {
                const file = event.target.files?.[0]
                if (file)
                  loadLocalFile(file)
              }}
            />

            {!labSrc ? (
              <div
                onDragOver={(e) => {
                  e.preventDefault()
                  setIsDragging(true)
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={(e) => {
                  e.preventDefault()
                  setIsDragging(false)
                  const file = e.dataTransfer.files?.[0]
                  if (file)
                    loadLocalFile(file)
                }}
                className={`flex aspect-[4/3] w-full flex-col items-center justify-center border border-dashed p-6 text-center transition-colors ${
                  isDragging
                    ? 'border-[#D93829] bg-[#D93829]/10'
                    : 'border-white/25 bg-[#111114] hover:border-white/40'
                }`}
              >
                <UploadSimple size={32} weight="regular" className="text-[#D93829]" aria-hidden="true" />
                <p className="mt-4 font-sans text-xl font-semibold tracking-tight text-[#F4F4F5] sm:text-2xl">
                  拖入本地照片，实时生成立体视差
                </p>
                <p className="mt-2 max-w-[42ch] text-sm text-[#A1A1AA]">
                  图像完全在本地 GPU 内存中推理，不会上传到任何服务器。首次运行将自动加载量化深度模型。
                </p>

                <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex h-10 items-center gap-2 whitespace-nowrap bg-[#D93829] px-5 text-sm font-medium text-[#F4F4F5] transition-colors hover:bg-[#E84738] active:scale-[0.98]"
                  >
                    <UploadSimple size={16} weight="regular" aria-hidden="true" />
                    <span>选择本地照片</span>
                  </button>
                  <button
                    type="button"
                    onClick={loadLiveSample}
                    className="inline-flex h-10 items-center whitespace-nowrap border border-white/20 bg-[#09090B] px-5 text-sm text-[#F4F4F5] transition-colors hover:border-white/45 active:scale-[0.98]"
                  >
                    加载内置样片测试推理
                  </button>
                </div>
              </div>
            ) : (
              <div>
                <div className="relative aspect-[4/3] w-full overflow-hidden border border-white/15 bg-black">
                  <ParallaxImage
                    key={`${labSrc}-${model}`}
                    src={labSrc}
                    alt={`实时推理照片: ${labFileName}`}
                    model={model}
                    strength={strength}
                    focusDepth={focusDepth}
                    defocus={defocus}
                    refocus
                    idle={idle}
                    view={activeView}
                    trigger="self-hover gyro"
                    onStateChange={setElementState}
                    onParallaxError={({ state, error }) => {
                      if (state === 'error' || state === 'unsupported') {
                        const detail = error instanceof Error ? error.message : String(error ?? '')
                        setErrorMessage(detail || '无法在该环境中运行 WebGPU 深度模型。')
                      }
                    }}
                    className="parallax-contain h-full w-full"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-x border-b border-white/10 bg-[#111114] px-4 py-3 text-xs">
                  <span className="truncate font-mono text-[#A1A1AA]">{labFileName}</span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="border border-white/20 bg-[#09090B] px-3 py-1.5 text-[#F4F4F5] transition-colors hover:border-white/40"
                    >
                      更换照片
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setLabSrc(null)
                        setErrorMessage(null)
                        setElementState('static')
                      }}
                      className="border border-white/15 bg-[#09090B] px-3 py-1.5 text-[#A1A1AA] transition-colors hover:text-[#F4F4F5]"
                    >
                      清空
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Right 5 cols: Model & Telemetry Panel */}
          <div className="border border-white/10 bg-[#111114] p-5 sm:p-6 lg:col-span-5">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-2 text-xs font-mono text-[#F4F4F5]">
                {gpuSupported ? (
                  <Cpu size={16} weight="regular" className="text-[#D93829]" aria-hidden="true" />
                ) : (
                  <WarningCircle size={16} weight="regular" className="text-[#A1A1AA]" aria-hidden="true" />
                )}
                <span>{stateLabel}</span>
              </div>
              <span className="font-mono text-[11px] uppercase text-[#71717A]">{elementState}</span>
            </div>

            {elementState === 'loading' && progressPct !== null && (
              <div className="mt-4">
                <div className="mb-1.5 flex justify-between font-mono text-[11px] text-[#A1A1AA]">
                  <span>下载 ONNX 权重</span>
                  <span>{progressPct}%</span>
                </div>
                <div className="h-1.5 w-full bg-[#09090B]">
                  <div
                    className="h-full bg-[#D93829] transition-all duration-150"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
              </div>
            )}

            {errorMessage && (
              <p className="mt-4 border border-[#D93829]/40 bg-[#D93829]/10 p-3 text-xs leading-relaxed text-[#F4F4F5]">
                {errorMessage}
              </p>
            )}

            <div className="mt-5">
              <span className="font-mono text-xs text-[#A1A1AA]">推理模型 preset</span>
              <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => setModel('depth-anything')}
                  aria-pressed={model === 'depth-anything'}
                  className={`border p-3 text-left transition-colors ${
                    model === 'depth-anything'
                      ? 'border-[#D93829] bg-[#D93829]/15 text-[#F4F4F5]'
                      : 'border-white/15 bg-[#09090B] text-[#A1A1AA] hover:border-white/35'
                  }`}
                >
                  <div className="font-mono text-xs font-medium text-[#F4F4F5]">Depth Anything V2</div>
                  <div className="mt-1 text-[11px] text-[#A1A1AA]">内置 q4f16 量化 · 19 MB</div>
                </button>

                <button
                  type="button"
                  onClick={() => setModel('fastdepth')}
                  aria-pressed={model === 'fastdepth'}
                  className={`border p-3 text-left transition-colors ${
                    model === 'fastdepth'
                      ? 'border-[#D93829] bg-[#D93829]/15 text-[#F4F4F5]'
                      : 'border-white/15 bg-[#09090B] text-[#A1A1AA] hover:border-white/35'
                  }`}
                >
                  <div className="font-mono text-xs font-medium text-[#F4F4F5]">FastDepth</div>
                  <div className="mt-1 text-[11px] text-[#A1A1AA]">轻量极速 · 5 MB</div>
                </button>
              </div>
            </div>

            <div className="mt-6 space-y-4 border-t border-white/10 pt-5">
              <div>
                <div className="mb-1.5 flex justify-between font-mono text-xs">
                  <label htmlFor="lab-strength" className="text-[#A1A1AA]">视差强度 strength</label>
                  <span className="text-[#F4F4F5]">{strength.toFixed(3)}</span>
                </div>
                <input
                  id="lab-strength"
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
                <div className="mb-1.5 flex justify-between font-mono text-xs">
                  <label htmlFor="lab-focus" className="text-[#A1A1AA]">焦点深度 focus-depth</label>
                  <span className="text-[#F4F4F5]">{focusDepth.toFixed(2)}</span>
                </div>
                <input
                  id="lab-focus"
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
                <div className="mb-1.5 flex justify-between font-mono text-xs">
                  <label htmlFor="lab-defocus" className="text-[#A1A1AA]">光学虚化 defocus</label>
                  <span className="text-[#F4F4F5]">{defocus.toFixed(2)}</span>
                </div>
                <input
                  id="lab-defocus"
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
                  onClick={() => setLocalDepth(v => !v)}
                  aria-pressed={localDepth}
                  className={`inline-flex h-9 items-center justify-center gap-1.5 border text-xs transition-colors ${
                    localDepth
                      ? 'border-[#D93829] bg-[#D93829] text-[#F4F4F5]'
                      : 'border-white/15 bg-[#09090B] text-[#F4F4F5] hover:border-white/35'
                  }`}
                >
                  <Eye size={14} weight={localDepth ? 'fill' : 'regular'} aria-hidden="true" />
                  <span>{localDepth ? '查看原图' : '深度透视'}</span>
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
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
