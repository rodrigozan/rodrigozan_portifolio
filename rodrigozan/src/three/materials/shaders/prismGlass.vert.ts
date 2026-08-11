export const prismGlassVertex = /* glsl */ `
uniform float uTime;
uniform vec2 uMouse;
uniform float uHoverStrength;

varying vec3 vNormal;
varying vec3 vViewPosition;
varying vec3 vWorldPosition;

void main() {
  vNormal = normalize(normalMatrix * normal);

  vec3 displaced = position;
  float mouseInfluence = dot(normalize(position.xy + 0.0001), uMouse);
  float ripple = sin(mouseInfluence * 6.0 + uTime * 3.0) * uHoverStrength * 0.12;
  displaced += normal * ripple;

  vec4 worldPosition = modelMatrix * vec4(displaced, 1.0);
  vWorldPosition = worldPosition.xyz;

  vec4 mvPosition = viewMatrix * worldPosition;
  vViewPosition = -mvPosition.xyz;

  gl_Position = projectionMatrix * mvPosition;
}
`
