'use client'
import { useEffect, useMemo, useRef, useState } from "react";

const LIGHT_PAPER = "#D7FFE0";

const vertexShader = `
attribute vec2 a_position;
void main() { gl_Position = vec4(a_position, 0.0, 1.0); }
`;

function clamp(value, minimum, maximum) {
  return Math.min(maximum, Math.max(minimum, value));
}

/** WebGL1 GLSL ES requires float literals (10.0), not ints (10). */
function glslFloat(value, digits = 3) {
  const fixed = Number(value).toFixed(digits);
  return fixed.includes(".") ? fixed : `${fixed}.0`;
}

function fragmentShader({ mode, length, density }) {
  const light = mode === "light";
  // Light mode mixes paper (mint) toward ink (dark green) by line strength; dark mode adds white lines on black.
  const color = light
    ? `vec3 paper = vec3(0.843, 1.0, 0.878);
  vec3 ink = vec3(0.122, 0.169, 0.133);
  vec3 color = mix(paper, ink, clamp(gridLines + topoLines, 0.0, 1.0));`
    : "vec3 color = vec3(gridLines + topoLines);";

  return `
precision highp float;
uniform vec2 u_resolution;
uniform float u_time;
uniform float u_dpr;

vec3 permute(vec3 x) { return mod(((x*34.0)+1.0)*x, 289.0); }
float snoise(vec2 v){
  const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
  vec2 i  = floor(v + dot(v, C.yy) );
  vec2 x0 = v -   i + dot(i, C.xx);
  vec2 i1; i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz; x12.xy -= i1;
  i = mod(i, 289.0);
  vec3 p = permute( permute( i.y + vec3(0.0, i1.y, 1.0 )) + i.x + vec3(0.0, i1.x, 1.0 ));
  vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
  m = m*m; m = m*m;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5; vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox; m *= 1.79284291400159 - 0.85373472095314 * ( a0*a0 + h*h );
  vec3 g; g.x  = a0.x  * x0.x  + h.x  * x0.y; g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}

void main() {
  vec2 st = gl_FragCoord.xy / u_resolution.xy;
  st.x *= u_resolution.x / u_resolution.y;

  // 1px grid every 48 CSS pixels
  float gridSize = 48.0 * u_dpr;
  vec2 gridFract = fract(gl_FragCoord.xy / gridSize);
  float lineThickness = 1.0 / gridSize;
  float gridLines = step(1.0 - lineThickness, gridFract.x) + step(1.0 - lineThickness, gridFract.y);
  gridLines = clamp(gridLines, 0.0, 1.0) * ${light ? "0.55" : "0.12"};

  // Thin contour lines from drifting simplex noise
  vec2 noisePos = st * ${glslFloat(1.4 * length, 3)} + vec2(u_time * 0.015, u_time * 0.025);
  float n = snoise(noisePos) * 0.5 + 0.5;
  float triangleWave = abs(fract(n * ${glslFloat(10 * density, 2)}) - 0.5) * 2.0;
  float topoLines = smoothstep(${light ? "0.03" : "0.02"}, 0.00, triangleWave) * ${light ? "0.95" : "0.45"};

  ${color}
  gl_FragColor = vec4(color, 1.0);
}
`;
}

function buildDocument(knobs) {
  const background = knobs.mode === "light" ? LIGHT_PAPER : "#000000";
  return `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<style>
html, body { margin: 0; height: 100%; overflow: hidden; background: ${background}; }
canvas { position: fixed; inset: 0; display: block; width: 100%; height: 100%; }
</style>
</head>
<body>
<canvas id="topo-canvas"></canvas>
<script>
(function () {
  var controls = { speed: 1, opacity: 1 };
  var canvas = document.getElementById('topo-canvas');

  window.addEventListener('message', function (event) {
    if (!event.data || event.data.type !== 'threeui-controls') return;
    Object.assign(controls, event.data.controls);
    canvas.style.opacity = String(controls.opacity);
  });

  var gl = canvas.getContext('webgl', { alpha: false, antialias: false, depth: false });
  if (!gl) return;

  function createShader(type, source) {
    var shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    return shader;
  }

  var program = gl.createProgram();
  gl.attachShader(program, createShader(gl.VERTEX_SHADER, ${JSON.stringify(vertexShader)}));
  gl.attachShader(program, createShader(gl.FRAGMENT_SHADER, ${JSON.stringify(fragmentShader(knobs))}));
  gl.linkProgram(program);
  gl.useProgram(program);

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  var positionLocation = gl.getAttribLocation(program, 'a_position');
  gl.enableVertexAttribArray(positionLocation);
  gl.vertexAttribPointer(positionLocation, 2, gl.FLOAT, false, 0, 0);

  var resolutionLocation = gl.getUniformLocation(program, 'u_resolution');
  var timeLocation = gl.getUniformLocation(program, 'u_time');
  var dprLocation = gl.getUniformLocation(program, 'u_dpr');

  function resizeCanvas() {
    var dpr = window.devicePixelRatio || 1;
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(resolutionLocation, canvas.width, canvas.height);
    gl.uniform1f(dprLocation, dpr);
  }
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  // Elapsed time scaled by the speed control.
  var elapsed = 0;
  var last = null;
  function render(time) {
    if (last !== null) elapsed += (time - last) * controls.speed;
    last = time;
    gl.uniform1f(timeLocation, elapsed * 0.001);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    requestAnimationFrame(render);
  }
  requestAnimationFrame(render);
})();
</script>
</body>
</html>`;
}

function readAutomaticMode() {
  if (typeof document === "undefined") return "dark";
  const declared = document.documentElement.dataset.theme;
  if (declared === "light" || declared === "dark") return declared;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function useAutomaticMode(enabled) {
  const [autoMode, setAutoMode] = useState(readAutomaticMode);

  useEffect(() => {
    if (!enabled) return undefined;
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const update = () => setAutoMode(readAutomaticMode());
    const observer = new MutationObserver(update);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    media.addEventListener("change", update);
    update();
    return () => {
      observer.disconnect();
      media.removeEventListener("change", update);
    };
  }, [enabled]);

  return autoMode;
}

/**
 * TopoField — full-bleed animated WebGL background: a faint 48px grid plus thin contour lines
 * drawn from drifting 2D simplex noise. Rendered in a sandboxed iframe.
 *
 * Props:
 * - mode: "dark" | "light" | "auto" ("auto" follows the page's data-theme / color scheme).
 * - speed: animation speed multiplier.
 * - length: stretches/compresses the noise field driving the contour bands.
 * - density: multiplies the number of contour bands.
 * - opacity, hue, saturation, brightness, className, style.
 */
export default function TopoField({
  mode = "dark",
  speed = 1,
  length = 1,
  density = 1,
  opacity = 1,
  hue = 0,
  saturation = 1,
  brightness = 1,
  className,
  style,
}) {
  const iframeRef = useRef(null);
  const automaticMode = useAutomaticMode(mode === "auto");
  const resolvedMode = mode === "auto" ? automaticMode : mode === "light" ? "light" : "dark";
  const background = resolvedMode === "light" ? LIGHT_PAPER : "#000000";

  const safeSpeed = clamp(speed, 0, 3);
  const safeLength = clamp(length, 0.35, 2.5);
  const safeDensity = clamp(density, 0.25, 2.5);
  const safeOpacity = clamp(opacity, 0.05, 1);
  const safeHue = clamp(hue, -180, 180);
  const safeSaturation = clamp(saturation, 0, 2);
  const safeBrightness = clamp(brightness, 0.35, 1.65);

  // Mode/length/density are baked into the shader; speed/opacity are sent live.
  const source = useMemo(
    () => buildDocument({ mode: resolvedMode, length: safeLength, density: safeDensity }),
    [resolvedMode, safeLength, safeDensity],
  );

  const sendControls = () => {
    iframeRef.current?.contentWindow?.postMessage(
      { type: "threeui-controls", controls: { speed: safeSpeed, opacity: safeOpacity } },
      "*",
    );
  };

  useEffect(sendControls, [safeSpeed, safeOpacity, source]);

  const filter =
    safeHue === 0 && safeSaturation === 1 && safeBrightness === 1
      ? undefined
      : `hue-rotate(${safeHue}deg) saturate(${safeSaturation}) brightness(${safeBrightness})`;

  return (
    <iframe
      ref={iframeRef}
      className={className}
      title="Topo Field"
      srcDoc={source}
      sandbox="allow-scripts"
      onLoad={sendControls}
      style={{ display: "block", width: "100%", height: "100%", border: 0, background, filter, ...style }}
    />
  );
}
