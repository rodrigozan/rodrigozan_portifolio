export const sceneColors = {
  bg: '#0a0d18',
  bgPanel: '#12162a',
  bgPanel2: '#171c33',
  text: '#edeae1',
  muted: '#8b90a8',
  techGold: '#c9a24b',
  techTeal: '#3fbfae',
} as const

export const prismDefaults: {
  roughness: number
  noiseScale: number
  color: string
  fresnelPower: number
} = {
  roughness: 0.1,
  noiseScale: 9.0,
  color: sceneColors.techGold,
  fresnelPower: 2.0,
}

export const holoDefaults = {
  colorA: sceneColors.techTeal,
  colorB: sceneColors.techGold,
  colorC: sceneColors.text,
} as const
