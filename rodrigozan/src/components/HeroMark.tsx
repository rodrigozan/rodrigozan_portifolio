import {
  Suspense,
  lazy,
  useEffect,
  useRef,
  useState,
  type PointerEvent,
} from 'react'
import { gsap } from '../lib/gsap'
import { hasWebGL } from '../lib/webgl'
import { isDev } from '../lib/env'
import { brandMarkState } from '../three/brandMarkState'

const PrismLogo = lazy(() =>
  import('../three/PrismLogo').then((mod) => ({ default: mod.PrismLogo })),
)
const Canvas = lazy(() =>
  import('@react-three/fiber').then((mod) => ({ default: mod.Canvas })),
)
const DebugPanel = lazy(() =>
  import('../three/DebugPanel').then((mod) => ({ default: mod.DebugPanel })),
)

export function HeroMark({ fullName }: { fullName: string }) {
  const containerRef = useRef<HTMLDivElement>(null)
  const letterRef = useRef<HTMLSpanElement>(null)
  const quickX = useRef<gsap.QuickToFunc>(null)
  const quickSkew = useRef<gsap.QuickToFunc>(null)
  const [webglReady, setWebglReady] = useState(false)

  useEffect(() => {
    if (!hasWebGL()) return
    const id = window.requestIdleCallback
      ? window.requestIdleCallback(() => setWebglReady(true))
      : window.setTimeout(() => setWebglReady(true), 0)

    return () => {
      if (window.cancelIdleCallback) window.cancelIdleCallback(id as number)
      else window.clearTimeout(id as number)
    }
  }, [])

  useEffect(() => {
    if (!letterRef.current) return
    quickX.current = gsap.quickTo(letterRef.current, 'x', {
      duration: 0.5,
      ease: 'power3.out',
    })
    quickSkew.current = gsap.quickTo(letterRef.current, 'skewX', {
      duration: 0.5,
      ease: 'power3.out',
    })
  }, [])

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    const rect = containerRef.current?.getBoundingClientRect()
    if (!rect) return

    const relX = ((event.clientX - rect.left) / rect.width) * 2 - 1
    const relY = ((event.clientY - rect.top) / rect.height) * 2 - 1

    brandMarkState.mouseX = relX
    brandMarkState.mouseY = relY
    gsap.to(brandMarkState, { hover: 1, duration: 0.3, overwrite: true })

    quickX.current?.(relX * 20)
    quickSkew.current?.(relX * 6)
  }

  function handlePointerLeave() {
    gsap.to(brandMarkState, { hover: 0, duration: 0.6, overwrite: true })
    quickX.current?.(0)
    quickSkew.current?.(0)
  }

  return (
    <div
      ref={containerRef}
      className="hero-mark"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <h1 className="hero-mark__wordmark" aria-label={fullName}>
        <span ref={letterRef} className="hero-mark__letter" aria-hidden="true">
          R
        </span>
        <span className="hero-mark__prism" aria-hidden="true">
          {webglReady ? (
            <Suspense fallback={null}>
              <Canvas
                dpr={[1, 2]}
                camera={{ position: [0, 0, 4.6], fov: 42 }}
                gl={{ alpha: true, antialias: true }}
                onCreated={({ gl }) => {
                  gl.domElement.addEventListener(
                    'webglcontextlost',
                    (event) => event.preventDefault(),
                    false,
                  )
                }}
              >
                <PrismLogo scale={1.7} interactive />
              </Canvas>
            </Suspense>
          ) : (
            <span className="hero-mark__letter hero-mark__letter--fallback">
              Z
            </span>
          )}
        </span>
      </h1>

      {webglReady && isDev ? (
        <Suspense fallback={null}>
          <DebugPanel />
        </Suspense>
      ) : null}
    </div>
  )
}
