import { snoise3 } from './snoise'

export const prismGlassFragment = /* glsl */ `
uniform float uTime;
uniform float uRoughness;
uniform float uNoiseScale;
uniform vec3 uColor;
uniform float uFresnelPower;
uniform float uOpacity;

varying vec3 vNormal;
varying vec3 vViewPosition;
varying vec3 vWorldPosition;

${snoise3}

void main() {
  vec3 viewDir = normalize(vViewPosition);
  float noise = snoise(vWorldPosition * uNoiseScale + uTime * 0.05);

  vec3 perturbedNormal = normalize(vNormal + noise * 0.15 * uRoughness);

  float fresnel = pow(1.0 - max(dot(perturbedNormal, viewDir), 0.0), uFresnelPower);

  vec3 lightDir = normalize(vec3(0.4, 0.6, 0.8));
  float specAngle = max(dot(reflect(-lightDir, perturbedNormal), viewDir), 0.0);
  float specular = pow(specAngle, mix(8.0, 64.0, 1.0 - uRoughness));

  vec3 glassColor = mix(uColor, vec3(1.0), fresnel * 0.8 + noise * 0.1);
  vec3 finalColor = glassColor + vec3(specular);

  float alpha = clamp(uOpacity + fresnel * 0.4, 0.0, 1.0);

  gl_FragColor = vec4(finalColor, alpha);
}
`
