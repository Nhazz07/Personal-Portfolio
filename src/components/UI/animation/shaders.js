export const particleVertex = `
  attribute float aSize;
  attribute float aAlpha;
  attribute float aAngle;
  attribute float aKind;
  uniform float uPixelRatio;
  varying float vAlpha;
  varying float vAngle;
  varying float vKind;
  void main() {
    vAlpha = aAlpha;
    vAngle = aAngle;
    vKind = aKind;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = aSize * uPixelRatio;
  }
`

export const particleFragment = `
  uniform sampler2D uSmoke;
  varying float vAlpha;
  varying float vAngle;
  varying float vKind;
  void main() {
    vec2 p = gl_PointCoord - 0.5;
    float c = cos(vAngle), s = sin(vAngle);
    vec2 uv = mat2(c, -s, s, c) * p + 0.5;
    float cloud = texture2D(uSmoke, uv).a;
    float r = length(p) * 2.0;
    float spark = exp(-r * r * 7.0) * (1.0 - smoothstep(0.65, 1.0, r));
    float alpha = mix(cloud, spark, vKind) * vAlpha;
    if (alpha < 0.001) discard;
    vec3 color = mix(vec3(0.24, 0.64, 1.0), vec3(0.68, 0.96, 1.0), vKind);
    gl_FragColor = vec4(color, alpha);
  }
`

export const ribbonVertex = `
  attribute float aFade;
  varying vec2 vUv;
  varying float vFade;
  void main() {
    vUv = uv;
    vFade = aFade;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

export const ribbonFragment = `
  uniform float uTime;
  uniform float uStrand;
  varying vec2 vUv;
  varying float vFade;
  void main() {
    float edge = abs(vUv.y - 0.5) * 2.0;
    float veil = pow(max(0.0, 1.0 - edge), 2.5);
    float ridge = exp(-pow((vUv.y - 0.48) * 15.0, 2.0));
    float silk = 0.78 + 0.22 * sin(vUv.x * 36.0 - uTime * 2.0 + uStrand);
    float alpha = (veil * 0.18 + ridge * 0.85) * vFade * silk;
    vec3 blue = vec3(0.20, 0.46, 1.0);
    vec3 cyan = vec3(0.40, 0.91, 0.98);
    vec3 color = mix(blue, cyan, 0.5 + 0.5 * sin(vUv.x * 5.0 + uStrand));
    color = mix(color, vec3(0.88, 0.99, 1.0), ridge * 0.65);
    gl_FragColor = vec4(color, alpha);
  }
`
