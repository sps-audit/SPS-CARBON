"use client";

import { useEffect, useRef } from "react";
import { NOISE, buffer, fit, openGl, photoTexture, program, ready, whileSeen } from "./gl";

const VERTEX = `attribute vec2 p; uniform vec4 map; varying vec2 uv; void main(){ uv = p * map.xy + map.zw; gl_Position = vec4(p, 0.0, 1.0); }`;

/*
 * Haze over a valley, seen from the mountain. The clouds turn slowly as the air moves through them;
 * light passes through the pale mist below. The ridge and the ground never move.
 * uv is in the photograph, 0 at the top: sky above 0.35, ridge from 0.37, mist to about 0.8.
 */
const AIR = `
precision highp float;
varying vec2 uv; uniform sampler2D photo; uniform float time;
${NOISE}
void main(){
  float sky = 1.0 - smoothstep(0.24, 0.35, uv.y);
  vec2 q = uv * vec2(2.2, 6.0);
  vec2 bend = vec2(drift(q - vec2(time * 0.05, 0.0)), drift(q + vec2(3.1, 1.7) - vec2(time * 0.04, 0.0))) - 0.5;
  vec3 c = texture2D(photo, uv - bend * vec2(0.016, 0.005) * sky).rgb;
  c *= 1.0 + bend.x * 0.08 * sky;

  vec3 o = texture2D(photo, uv).rgb;
  float pale = (1.0 - smoothstep(0.04, 0.13, max(o.r, max(o.g, o.b)) - min(o.r, min(o.g, o.b))))
    * smoothstep(0.42, 0.62, dot(o, vec3(0.299, 0.587, 0.114)));
  float mist = smoothstep(0.38, 0.46, uv.y) * (1.0 - smoothstep(0.7, 0.86, uv.y)) * pale;
  float veil = drift(vec2(uv.x * 2.4 - time * 0.035, uv.y * 6.0 + time * 0.012));
  c = mix(c, vec3(0.94, 0.93, 0.91), (veil - 0.42) * 0.3 * mist);
  gl_FragColor = vec4(c, 1.0);
}`;

/** The platform's backdrop: a valley in haze, alive but calm. A photograph when the browser cannot or the visitor prefers stillness. */
export function Haze() {
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const photo = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const [frame, surface, image] = [box.current, canvas.current, photo.current];
    if (!frame || !surface || !image || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let gone = false;
    let stop = () => {};
    let shown = false;
    const start = async () => {
      if (!(await ready(image)) || gone) return;
      const gl = openGl(surface, false);
      const air = gl && program(gl, VERTEX, AIR);
      if (!gl || !air) return;
      photoTexture(gl, image);
      const quad = buffer(gl, gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]));
      air.use();
      const at = air.attribute("p");
      const unwatch = whileSeen(frame, (time) => {
        const { w, h } = fit(surface, 1_400_000);
        const pw = Math.max(w, h * 1.5) * 1.08;
        const ph = pw / 1.5;
        gl.viewport(0, 0, surface.width, surface.height);
        gl.bindBuffer(gl.ARRAY_BUFFER, quad);
        gl.enableVertexAttribArray(at);
        gl.vertexAttribPointer(at, 2, gl.FLOAT, false, 0, 0);
        gl.uniform4f(air.at("map"), w / 2 / pw, -h / 2 / ph, 0.5, 0.5);
        gl.uniform1f(air.at("time"), time);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        if (!shown) frame.classList.add("is-live");
        shown = true;
      });
      const lost = () => {
        unwatch();
        frame.classList.remove("is-live");
      };
      surface.addEventListener("webglcontextlost", lost);
      stop = () => {
        unwatch();
        surface.removeEventListener("webglcontextlost", lost);
        gl.getExtension("WEBGL_lose_context")?.loseContext();
      };
    };
    void start();
    return () => {
      gone = true;
      stop();
    };
  }, []);

  return (
    <div className="haze" ref={box} aria-hidden="true">
      <picture>
        <source type="image/avif" srcSet="/images/nature/brume-1300.avif 1300w, /images/nature/brume-2400.avif 2400w" sizes="(max-width: 900px) 150vw, 110vw" />
        <img
          ref={photo}
          src="/images/nature/brume-1300.webp"
          srcSet="/images/nature/brume-1300.webp 1300w, /images/nature/brume-2400.webp 2400w"
          sizes="(max-width: 900px) 150vw, 110vw"
          width={2400}
          height={1600}
          alt=""
          loading="lazy"
          decoding="async"
        />
      </picture>
      <canvas ref={canvas} />
    </div>
  );
}
