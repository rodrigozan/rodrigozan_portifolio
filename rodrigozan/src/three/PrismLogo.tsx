import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Color, Vector2, type Mesh } from 'three'
import './materials/prismGlassMaterial'
import type { PrismGlassMaterial } from './materials/prismGlassMaterial'
import { prismState } from './prismState'
import { brandMarkState } from './brandMarkState'

const tmpColor = new Color()
const tmpMouse = new Vector2()

export function PrismLogo({
  scale = 1,
  interactive = false,
}: {
  scale?: number
  interactive?: boolean
}) {
  const meshRef = useRef<Mesh>(null)
  const materialRef = useRef<InstanceType<typeof PrismGlassMaterial>>(null)

  useFrame((state) => {
    const material = materialRef.current
    if (material) {
      material.uTime = state.clock.elapsedTime
      material.uRoughness = prismState.roughness
      material.uNoiseScale = prismState.noiseScale
      material.uFresnelPower = prismState.fresnelPower
      material.uColor = tmpColor.set(prismState.color)

      if (interactive) {
        material.uMouse = tmpMouse.set(
          brandMarkState.mouseX,
          brandMarkState.mouseY,
        )
        material.uHoverStrength = brandMarkState.hover
      }
    }

    if (meshRef.current) {
      const hoverTilt = interactive ? brandMarkState.hover : 0
      meshRef.current.rotation.y =
        state.clock.elapsedTime * 0.15 + hoverTilt * brandMarkState.mouseX * 0.5
      meshRef.current.rotation.x = hoverTilt * brandMarkState.mouseY * 0.25
    }
  })

  return (
    <mesh ref={meshRef} rotation={[0, 0, Math.PI]} scale={scale}>
      <cylinderGeometry args={[1.6, 1.6, 2.4, 3, 1]} />
      <prismGlassMaterial ref={materialRef} />
    </mesh>
  )
}
