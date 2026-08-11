import { useEffect } from 'react'
import { isDev } from '../lib/env'
import { prismState } from './prismState'

export function DebugPanel() {
  useEffect(() => {
    if (!isDev) return

    let gui: import('lil-gui').GUI | undefined
    let cancelled = false

    import('lil-gui').then(({ default: GUI }) => {
      if (cancelled) return
      gui = new GUI({ title: 'MainLogo Material' })
      gui.add(prismState, 'roughness', 0, 1, 0.01)
      gui.add(prismState, 'noiseScale', 0, 20, 0.1)
      gui.add(prismState, 'fresnelPower', 0.5, 6, 0.1)
      gui.addColor(prismState, 'color')
    })

    return () => {
      cancelled = true
      gui?.destroy()
    }
  }, [])

  return null
}
