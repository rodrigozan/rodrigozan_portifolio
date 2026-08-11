import { shaderMaterial } from '@react-three/drei'
import { extend, type ThreeElement } from '@react-three/fiber'
import { Color, DoubleSide, Vector2 } from 'three'
import { prismGlassVertex } from './shaders/prismGlass.vert'
import { prismGlassFragment } from './shaders/prismGlass.frag'
import { prismDefaults } from '../sceneConfig'

export const PrismGlassMaterial = shaderMaterial(
  {
    uTime: 0,
    uRoughness: prismDefaults.roughness,
    uNoiseScale: prismDefaults.noiseScale,
    uColor: new Color(prismDefaults.color),
    uFresnelPower: prismDefaults.fresnelPower,
    uOpacity: 0.85,
    uMouse: new Vector2(0, 0),
    uHoverStrength: 0,
  },
  prismGlassVertex,
  prismGlassFragment,
  (material) => {
    if (!material) return
    material.transparent = true
    material.side = DoubleSide
  },
)

extend({ PrismGlassMaterial })

declare module '@react-three/fiber' {
  interface ThreeElements {
    prismGlassMaterial: ThreeElement<typeof PrismGlassMaterial>
  }
}
