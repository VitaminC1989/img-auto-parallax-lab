import type { GyroPermission, ParallaxView } from 'img-auto-parallax'
import { getGyroPermission, hasWebGpu, onGyroPermissionChange, prefersGyro, requestGyroPermission } from 'img-auto-parallax'
import { MotionConfig } from 'motion/react'
import { useEffect, useState } from 'react'
import { Colophon } from './components/Colophon'
import { ContactFolio } from './components/ContactFolio'
import { DarkroomLab } from './components/DarkroomLab'
import { DarkroomLightbox } from './components/DarkroomLightbox'
import { EssayRackFocus } from './components/EssayRackFocus'
import { HeroCover } from './components/HeroCover'
import { LayerDissection } from './components/LayerDissection'
import { Navbar } from './components/Navbar'

export function App() {
  const [globalView, setGlobalView] = useState<ParallaxView>('image')
  const [activeLightboxPlateId, setActiveLightboxPlateId] = useState<string | null>(null)
  const [webGpuSupported, setWebGpuSupported] = useState<boolean | null>(null)
  const [gyroPermission, setGyroPermission] = useState<GyroPermission>(() => getGyroPermission())

  useEffect(() => {
    let active = true
    const checkGpu = async () => {
      if (!hasWebGpu()) {
        if (active)
          setWebGpuSupported(false)
        return
      }
      try {
        const navGpu = (navigator as Navigator & { gpu?: { requestAdapter: () => Promise<unknown> } }).gpu
        const adapter = await navGpu?.requestAdapter()
        if (active)
          setWebGpuSupported(Boolean(adapter))
      }
      catch {
        if (active)
          setWebGpuSupported(false)
      }
    }
    void checkGpu()

    const unsubscribeGyro = onGyroPermissionChange((permission) => {
      setGyroPermission(permission)
    })

    return () => {
      active = false
      unsubscribeGyro()
    }
  }, [])

  const handleRequestGyro = async () => {
    const result = await requestGyroPermission()
    setGyroPermission(result)
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-[100dvh] bg-[#09090B] text-[#F4F4F5]">
        <div aria-hidden="true" className="film-grain-overlay fixed inset-0 z-30" />

        <Navbar
          globalView={globalView}
          onToggleGlobalView={() => setGlobalView(v => (v === 'image' ? 'depth' : 'image'))}
          webGpuSupported={webGpuSupported}
          showGyroButton={gyroPermission === 'prompt' && prefersGyro()}
          onRequestGyro={handleRequestGyro}
        />

        <main>
          <HeroCover
            globalView={globalView}
            onInspectPlate={setActiveLightboxPlateId}
          />
          <EssayRackFocus
            globalView={globalView}
            onInspectPlate={setActiveLightboxPlateId}
          />
          <ContactFolio
            globalView={globalView}
            onInspectPlate={setActiveLightboxPlateId}
          />
          <LayerDissection globalView={globalView} />
          <DarkroomLab globalView={globalView} />
        </main>

        <Colophon />

        <DarkroomLightbox
          activePlateId={activeLightboxPlateId}
          onClose={() => setActiveLightboxPlateId(null)}
          onSelectPlate={setActiveLightboxPlateId}
        />
      </div>
    </MotionConfig>
  )
}

export default App
