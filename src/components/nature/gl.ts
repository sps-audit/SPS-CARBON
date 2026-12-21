/* Small WebGL 1 helpers shared by the two living photographs. No dependency. */

export function openGl(canvas: HTMLCanvasElement, antialias: boolean): WebGLRenderingContext | null {
  try {
    return canvas.getContext("webgl", { alpha: false, antialias, depth: antialias, powerPreference: "low-power" });
  } catch {
    return null;
  }
}

export type Program = { use: () => void; at: (name: string) => WebGLUniformLocation | null; attribute: (name: string) => number };

export function program(gl: WebGLRenderingContext, vertex: string, fragment: string): Program | null {
  const compile = (type: number, source: string) => {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (gl.getShaderParameter(shader, gl.COMPILE_STATUS)) return shader;
    if (process.env.NODE_ENV !== "production") console.error(gl.getShaderInfoLog(shader));
    return null;
  };
  const [v, f] = [compile(gl.VERTEX_SHADER, vertex), compile(gl.FRAGMENT_SHADER, fragment)];
  const p = gl.createProgram();
  if (!v || !f || !p) return null;
  gl.attachShader(p, v);
  gl.attachShader(p, f);
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) return null;
  const places = new Map<string, WebGLUniformLocation | null>();
  return {
    use: () => gl.useProgram(p),
    at: (name) => {
      if (!places.has(name)) places.set(name, gl.getUniformLocation(p, name));
      return places.get(name) ?? null;
    },
    attribute: (name) => gl.getAttribLocation(p, name),
  };
}

export function buffer(gl: WebGLRenderingContext, target: number, data: Float32Array | Uint16Array) {
  const b = gl.createBuffer();
  gl.bindBuffer(target, b);
  gl.bufferData(target, data, gl.STATIC_DRAW);
  return b;
}

/** The photograph already on the page becomes the texture: nothing is loaded twice. */
export function photoTexture(gl: WebGLRenderingContext, image: HTMLImageElement | HTMLCanvasElement) {
  const texture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, image);
  return texture;
}

/** The same photograph, small: stretched over the glass it is out of focus, at no cost. */
export function softTexture(gl: WebGLRenderingContext, image: HTMLImageElement) {
  const half = document.createElement("canvas");
  [half.width, half.height] = [720, 480];
  const small = document.createElement("canvas");
  [small.width, small.height] = [240, 160];
  half.getContext("2d")?.drawImage(image, 0, 0, half.width, half.height);
  small.getContext("2d")?.drawImage(half, 0, 0, small.width, small.height);
  return photoTexture(gl, small);
}

/** Resolves once the image can be drawn; false when it failed. */
export function ready(image: HTMLImageElement): Promise<boolean> {
  const loaded = () =>
    new Promise<boolean>((resolve) => {
      image.addEventListener("load", () => resolve(true), { once: true });
      image.addEventListener("error", () => resolve(false), { once: true });
    });
  // A <picture> may change source while loading (a resize, a rotation): decode() then fails
  // and the image is incomplete again, so wait for the new source instead of giving up.
  const settle = (): Promise<boolean> => {
    if (!image.complete) return loaded().then((ok) => ok && settle());
    if (image.naturalWidth === 0) return Promise.resolve(false);
    return image.decode().then(
      () => true,
      () => (image.complete ? image.naturalWidth > 0 : loaded().then((ok) => ok && settle())),
    );
  };
  return settle();
}

/** Fits the canvas to its box, sharp without drawing more than `most` pixels. */
export function fit(canvas: HTMLCanvasElement, most: number) {
  const { clientWidth: w, clientHeight: h } = canvas;
  let ratio = Math.min(window.devicePixelRatio || 1, 2);
  if (w * h * ratio * ratio > most) ratio = Math.sqrt(most / (w * h));
  const [bw, bh] = [Math.max(1, Math.round(w * ratio)), Math.max(1, Math.round(h * ratio))];
  if (canvas.width !== bw || canvas.height !== bh) {
    canvas.width = bw;
    canvas.height = bh;
  }
  return { w, h };
}

/**
 * Runs `draw` while `element` is on screen and the tab is visible, and stops
 * otherwise. Returns the cleanup.
 */
export function whileSeen(element: Element, draw: (seconds: number) => void) {
  let frame = 0;
  let seen = false;
  const loop = (now: number) => {
    draw(now / 1000);
    frame = requestAnimationFrame(loop);
  };
  const sync = () => {
    const run = seen && !document.hidden;
    if (run && !frame) frame = requestAnimationFrame(loop);
    if (!run && frame) {
      cancelAnimationFrame(frame);
      frame = 0;
    }
  };
  const observer = new IntersectionObserver((entries) => {
    // Several crossings may arrive at once: the last one is the current state.
    seen = entries[entries.length - 1].isIntersecting;
    sync();
  });
  observer.observe(element);
  document.addEventListener("visibilitychange", sync);
  return () => {
    observer.disconnect();
    document.removeEventListener("visibilitychange", sync);
    cancelAnimationFrame(frame);
    frame = 0;
    seen = false;
  };
}

/** Value noise and two octaves of it: cloud shadows and gusts of wind. */
export const NOISE = `
float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
  return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y); }
float drift(vec2 p){ return noise(p)*0.66 + noise(p*2.13+7.7)*0.34; }
`;
