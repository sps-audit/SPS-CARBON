"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { onScrollFrame, requestScrollFrame, trackBox } from "../scroll-store";
import { symbolMesh } from "@/lib/symbol";
import { NOISE, buffer, fit, openGl, photoTexture, program, ready, softTexture, whileSeen } from "./gl";

/*
 * The opening. A real plateau under snowy peaks, two riders on a donkey,
 * and beside them the volume of one tonne of CO2, at true scale, in glass:
 * the SPS-CARBON symbol, 10 m tall and 11.3 m deep. Scrolling walks up to it,
 * says what it is, then goes through it: its far side is the white page where
 * the platform begins (brief.tsx, laid over the end of the walk).
 *
 * Scale. In the photograph the riders and their mount (about 2.05 m) are
 * 3.82 % of its height, so 10 m are 18.7 % of it. Volume: the hexagon is
 * a face of about 47.35 m2, 11.32 m deep: 535 m3, one tonne of CO2 at 15 °C (1.87 kg/m3).
 *
 * The page works without any of this: the photograph is an ordinary image, the
 * texts are ordinary texts, and `is-still` lays them out one under the other
 * (no WebGL, no JavaScript, or reduced motion).
 */

const PHOTO = { ratio: 3 / 2, tonne: 0.187, at: { x: 0.7, y: 0.423 } };
const HEIGHT = 10;
// 10 m high, the symbol's face is 47.35 m²: 11.32 m deep, it holds 535 m³,
// one tonne of CO₂ at 15 °C and 1 atm (density 1.87 kg/m³).
const DEPTH = 11.32;
const FAR = 60; // metres from the camera to the tonne when the page opens
const NEAR = 2.2; // and once inside it
const END = 0.86; // where the walk stops: the page is white, the platform's steps are there
const HALF = (52 / 116) * HEIGHT; // half the width of the hexagon

type Spot = [number, number];
const seg = (a: Spot, b: Spot) => `M${a[0].toFixed(1)} ${a[1].toFixed(1)}L${b[0].toFixed(1)} ${b[1].toFixed(1)}`;
/** Short bars across both ends of a dimension line, as on a drawing. */
const ends = (a: Spot, b: Spot) => {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
  const [nx, ny] = [((a[1] - b[1]) / l) * 6, ((b[0] - a[0]) / l) * 6];
  return seg([a[0] - nx, a[1] - ny], [a[0] + nx, a[1] + ny]) + seg([b[0] - nx, b[1] - ny], [b[0] + nx, b[1] + ny]);
};

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const span = (v: number, a: number, b: number) => clamp((v - a) / (b - a));
const smooth = (t: number) => t * t * (3 - 2 * t);
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/**
 * Where the photograph and the tonne stand at a point of the walk, for a stage of w by h CSS pixels.
 * The drawing uses it every frame; the labels use it to know where the glass will be.
 */
const pose = (progress: number, w: number, h: number, tall: boolean, arrive: number, time: number) => {
  // The photograph covers the stage; the tonne keeps its place in it.
  const base = Math.max(w / PHOTO.ratio, h) * (tall ? 1.02 : 1.22);

  // Where the walk is: up to the tonne, then through it. Close up, the depth line reaches
  // 0.75 of the glass height above its centre and its label 44 px more; on wide, short
  // screens we step in less, so both stay clear of the menu (76 px + 16).
  const closer = tall ? 1.5 : clamp((h / 2 - 136) / 0.75 / (PHOTO.tonne * base), 0.85, 1.7);
  const near = smooth(span(progress, 0.08, 0.4));
  const pass = span(progress, 0.46, END);
  const swell = mix(1, closer, near) * Math.exp(Math.pow(pass, 1.35) * Math.log(FAR / NEAR / closer));
  const zoom = mix(1, closer, near) * mix(1, 1.9, smooth(pass));
  const [ph, pw] = [base * zoom, base * zoom * PHOTO.ratio];
  const open = { x: w * (tall ? 0.6 : 0.7), y: Math.max(h * (tall ? 0.4 : 0.47), 0) };
  const to = smooth(span(progress, 0.1, 0.62));
  let cx = mix(open.x, w / 2, to);
  // Tall screens: the glass rises a little while it is measured, above the words.
  const rise = tall ? h * 0.07 * smooth(span(progress, 0.12, 0.3)) * (1 - smooth(span(progress, 0.42, 0.6))) : 0;
  let cy = mix(open.y, h / 2, to) - rise;
  const left = clamp(cx - PHOTO.at.x * pw, w - pw, 0);
  const top = clamp(cy - PHOTO.at.y * ph, h - ph, 0);
  if (pass === 0) {
    cx = left + PHOTO.at.x * pw;
    cy = top + PHOTO.at.y * ph;
  }
  const size = PHOTO.tonne * base * swell; // pixels for 10 m at the tonne's distance
  const far = FAR / swell;
  const map: [number, number, number, number] = [w / 2 / pw, -h / 2 / ph, (w / 2 - left) / pw, (h / 2 - top) / ph];

  // It turns to show its depth while it is measured, then faces the walk.
  const sway = Math.sin(time * 0.33);
  const turned = mix(-0.24 + sway * 0.08 - (1 - arrive) * 1.5, (tall ? -0.36 : -0.46) + sway * 0.03, smooth(span(progress, 0.12, 0.3)));
  const yaw = mix(turned, 0, smooth(span(progress, 0.42, 0.62)));
  const lens: [number, number, number, number] = [
    (size / (w / 2)) * (far / HEIGHT),
    (size / (h / 2)) * (far / HEIGHT),
    (cx / w) * 2 - 1,
    1 - (cy / h) * 2,
  ];
  const lift = Math.sin(time * 0.6) * 0.1 * (1 - smooth(pass));

  // Labels follow the glass: the same projection as the vertex shader, in CSS pixels.
  const [cos, sin] = [Math.cos(yaw), Math.sin(yaw)];
  const project = (x: number, y: number, z: number): Spot => {
    const d = Math.max(far - (z * cos - x * sin), 0.001);
    return [((lens[0] * (x * cos + z * sin)) / d + lens[2] + 1) * (w / 2), (1 - (lens[1] * (y + lift)) / d - lens[3]) * (h / 2)];
  };
  return { pass, size, far, map, yaw, lens, lift, project };
};

const PHOTO_VERTEX = `
attribute vec2 p; uniform vec4 map; varying vec2 uv;
void main(){ uv = p * map.xy + map.zw; gl_Position = vec4(p, 0.9999, 1.0); }`;

/* Clouds pass over the plain: their shadows lie on the ground, in perspective. */
const LAND = `
precision highp float;
uniform sampler2D photo; uniform sampler2D soft; uniform float time;
${NOISE}
float daylight(vec2 uv){
  float ground = smoothstep(0.40, 0.56, uv.y);
  float away = 1.0 / max(uv.y - 0.26, 0.03);
  float cloud = smoothstep(0.42, 0.72, drift(vec2((uv.x - 0.5) * away * 0.9 - time * 0.045, away * 0.8 + time * 0.012)));
  float peak = (1.0 - smoothstep(0.2, 0.34, uv.y)) * smoothstep(0.05, 0.14, uv.y);
  float veil = smoothstep(0.4, 0.7, drift(vec2(uv.x * 5.0 - time * 0.03, uv.y * 7.0)));
  return (1.0 - 0.34 * cloud * ground) * (1.0 - 0.12 * peak * veil);
}
vec3 land(vec2 uv){ return texture2D(photo, uv).rgb * daylight(uv); }
/* The same land out of focus, as a thick glass shows it. */
vec3 haze(vec2 uv){
  vec2 d = vec2(0.0034, 0.0051);
  return (texture2D(soft, uv + d).rgb + texture2D(soft, uv - d).rgb + texture2D(soft, uv + vec2(d.x, -d.y)).rgb + texture2D(soft, uv + vec2(-d.x, d.y)).rgb) * 0.25;
}`;

const PHOTO_FRAGMENT = `
${LAND}
varying vec2 uv; uniform vec4 foot; uniform float seat;
void main(){
  vec3 c = land(uv);
  vec2 d = (uv - foot.xy) / foot.zw;
  float shade = exp(-dot(d, d) * 2.2);
  c *= 1.0 - 0.46 * shade * seat;
  vec2 shadow = (uv - foot.xy - vec2(foot.z * 0.85, foot.w * 0.7)) / (foot.zw * vec2(1.35, 1.5));
  c *= 1.0 - 0.3 * exp(-dot(shadow, shadow) * 1.6) * seat;
  vec2 e = (uv - foot.xy - vec2(foot.z * 0.35, 0.0)) / (foot.zw * vec2(0.5, 0.42));
  c += vec3(0.05, 0.22, 0.14) * exp(-dot(e, e) * 1.7) * seat;
  gl_FragColor = vec4(c, 1.0);
}`;

const GLASS_VERTEX = `
attribute vec3 p; attribute vec3 n;
uniform vec2 turn; uniform vec4 lens; uniform float far; uniform float lift;
varying vec3 vn; varying vec3 vp; varying vec2 screen; varying vec3 local;
void main(){
  local = p;
  vec3 q = vec3(p.x * turn.x + p.z * turn.y, p.y + lift, -p.x * turn.y + p.z * turn.x);
  vn = vec3(n.x * turn.x + n.z * turn.y, n.y, -n.x * turn.y + n.z * turn.x);
  float w = far - q.z;
  vp = vec3(q.xy, -w);
  vec4 clip = vec4(lens.x * q.x + lens.z * w, lens.y * q.y + lens.w * w, w * 1.004 - 0.4008, w);
  screen = clip.xy / max(w, 0.001);
  gl_Position = clip;
}`;

const GLASS_FRAGMENT = `
${LAND}
uniform vec4 map; uniform float bend; uniform float inner; uniform float shown; uniform float whiten;
varying vec3 vn; varying vec3 vp; varying vec2 screen; varying vec3 local;
vec2 place(vec2 push){ return clamp((screen + push) * map.xy + map.zw, 0.002, 0.998); }
void main(){
  vec3 n = normalize(vn); vec3 v = normalize(-vp);
  if (dot(n, v) < 0.0) n = -n;
  float facing = clamp(dot(n, v), 0.0, 1.0);
  float edge = pow(1.0 - facing, 3.0);
  float front = smoothstep(0.86, 0.985, facing);
  vec2 push = -n.xy * bend - local.xy * 0.012 * bend;
  vec3 c = vec3(haze(place(push * 0.9)).r, haze(place(push)).g, haze(place(push * 1.12)).b) * daylight(place(push));
  c = c * 1.16 + 0.05;
  vec3 viridian = vec3(0.145, 0.776, 0.569);
  vec3 ice = vec3(0.93, 1.0, 0.975);
  /* The sides take the green of thick glass, deeper towards the back; the face is clear ice. */
  float deep = clamp(0.5 - local.z / ${DEPTH.toFixed(2)}, 0.0, 1.0);
  vec3 side = mix(c * vec3(0.42, 0.86, 0.72), viridian * 0.8, 0.26 + 0.22 * deep);
  float high = clamp(local.y / 10.0 + 0.5, 0.0, 1.0);
  vec3 face = mix(c, ice, 0.36 + 0.26 * high);
  c = mix(side, face, front);
  vec3 r = reflect(-v, n);
  vec3 sky = mix(vec3(0.2, 0.32, 0.2), vec3(0.95, 0.99, 1.0), smoothstep(-0.1, 0.5, r.y));
  c = mix(c, sky, (1.0 - front) * (0.16 + 0.6 * edge));
  vec3 sun = normalize(vec3(-0.5, 0.72, 0.5));
  c += vec3(1.0, 0.98, 0.92) * pow(max(dot(r, sun), 0.0), 60.0) * 0.9;
  /* The rounded edge between face and side catches the light. */
  float rim = smoothstep(0.35, 0.75, facing) * (1.0 - smoothstep(0.9, 0.995, facing));
  c += vec3(0.95, 1.0, 0.98) * rim * (0.12 + 0.5 * max(n.y * 0.8 - n.x * 0.5, 0.0));
  float alpha = inner > 0.5 ? 1.0 : mix(0.86, 0.9, front);
  if (inner > 0.5) c = mix(c, viridian * 0.55, 0.28);
  c = mix(c, vec3(1.0), whiten);
  gl_FragColor = vec4(c, shown * alpha);
}`;

/* What the hexagon holds: the gas, barely there, then the white page. */
const GAS_FRAGMENT = `
${LAND}
uniform vec4 map; uniform float shown; uniform float page;
varying vec3 vn; varying vec3 vp; varying vec2 screen; varying vec3 local;
void main(){
  vec3 q = abs(local);
  float hex = max(q.x, q.x * 0.5 + q.y * 0.8660254);
  float inside = 1.0 - smoothstep(4.28, 4.42, hex);
  vec3 c = land((screen * vec2(0.985)) * map.xy + map.zw);
  float gas = 0.2 + 0.16 * drift(local.xy * 0.55 + vec2(time * 0.1, -time * 0.06));
  c = mix(c, vec3(0.9, 0.99, 0.96), gas);
  c = mix(c, vec3(1.0), page);
  gl_FragColor = vec4(c, inside * shown);
}`;

export function TonneScene({ copy, tag, fact }: { copy: ReactNode; tag: ReactNode; fact: ReactNode }) {
  const scene = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const photo = useRef<HTMLImageElement>(null);
  const measure = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const [root, box, surface, image, marks] = [scene.current, stage.current, canvas.current, photo.current, measure.current];
    if (!root || !box || !surface || !image || !marks) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    let stop = () => {};
    let gone = false;

    const still = () => {
      root.classList.add("is-still");
      root.classList.remove("is-live");
      // A context lost mid-scroll must not leave the texts faded or unclickable at the last scroll position.
      box.style.removeProperty("--p");
      root.dataset.step = "open";
    };
    // Reduced motion: the still layout from the start, not once the photo has loaded.
    if (calm.matches) still();

    const start = async () => {
      const drawable = await ready(image);
      if (gone) return;
      if (!drawable) return still();
      const gl = openGl(surface, true);
      if (!gl) return still();
      const ground = program(gl, PHOTO_VERTEX, PHOTO_FRAGMENT);
      const glass = program(gl, GLASS_VERTEX, GLASS_FRAGMENT);
      const gas = program(gl, GLASS_VERTEX, GAS_FRAGMENT);
      if (!ground || !glass || !gas) return still();
      gl.activeTexture(gl.TEXTURE1);
      softTexture(gl, image);
      gl.activeTexture(gl.TEXTURE0);
      photoTexture(gl, image);

      const quad = buffer(gl, gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]));
      const solid = symbolMesh(HEIGHT, DEPTH, 0.2);
      const body = buffer(gl, gl.ARRAY_BUFFER, solid.data);
      const faces = buffer(gl, gl.ELEMENT_ARRAY_BUFFER, solid.index);
      const pane = buffer(
        gl,
        gl.ARRAY_BUFFER,
        new Float32Array([-6, -6, 0, 0, 0, 1, 6, -6, 0, 0, 0, 1, -6, 6, 0, 0, 0, 1, 6, 6, 0, 0, 0, 1]),
      );
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

      const noMotion = calm.matches;
      if (noMotion) still();
      let progress = 0;
      let born = -1;

      // The tonne measured on itself: its height beside the front face, its depth above the ridge.
      const [heightLine, heightMarks, depthLine, depthMarks] = Array.from(marks.querySelectorAll("path"));
      const [heightLabel, depthLabel] = Array.from(marks.querySelectorAll("span"));
      let labelWidth = 0;
      const tag = box.querySelector<HTMLElement>(".scene-tag")!;
      const tagText = tag.querySelector("p");
      let tagWidth = 0;
      // Label widths change with the viewport and once the headline font arrives: measure again then.
      let [seenWidth, seenHeight] = [0, 0];
      void document.fonts.ready.then(() => {
        labelWidth = 0;
        tagWidth = 0;
        heightSide = null;
      });
      // The side that carries the height line, chosen once per stage size on the poses of the whole
      // measuring moment, so the line never jumps: beside the face on the side turned away; if the
      // readout is there, beyond the far side against the back edge; with no room at all, on the axis.
      type Side = { x: number; z: number; dir: -1 | 0 | 1 };
      let heightSide: Side | null = null;
      const readout = root.querySelector<HTMLElement>(".scene-fact");
      const chooseSide = (w: number, h: number, tall: boolean): Side => {
        const [front, away] = [DEPTH / 2, HALF + 1.5];
        if (tall) return { x: 0, z: front, dir: 0 };
        labelWidth ||= heightLabel.offsetWidth;
        const taken = readout ? readout.getBoundingClientRect().right - surface.getBoundingClientRect().left : 0;
        const moment = [0.26, 0.34, 0.42, 0.46].map((p) => pose(p, w, h, false, 1, 0).project);
        if (moment.every((at) => at(-away, 0, front)[0] - 18 - labelWidth >= taken + 24)) return { x: -away, z: front, dir: -1 };
        if (moment.every((at) => at(away, 0, -front)[0] + 14 + labelWidth <= w - 20)) return { x: away, z: -front, dir: 1 };
        return { x: 0, z: front, dir: 0 };
      };
      const measures = (at: (x: number, y: number, z: number) => Spot, p: number, w: number, h: number, tall: boolean) => {
        const front = DEPTH / 2;
        const fade = 1 - smooth(span(p, 0.41, 0.47));

        heightSide ??= chooseSide(w, h, tall);
        const { x: side, z, dir } = heightSide;
        const [low, high] = [at(side, -HEIGHT / 2, z), at(side, HEIGHT / 2, z)];
        const tallness = smooth(span(p, 0.17, 0.26));
        heightLine.setAttribute("d", seg(low, high));
        heightLine.style.strokeDashoffset = (1 - tallness).toFixed(3);
        heightLine.style.opacity = fade.toFixed(3);
        heightMarks.setAttribute(
          "d",
          ends(low, high) +
            (dir === 0
              ? ""
              : seg(at(dir * 0.6, HEIGHT / 2, z), at(side + dir * 0.7, HEIGHT / 2, z)) +
                seg(at(dir * 0.6, -HEIGHT / 2, z), at(side + dir * 0.7, -HEIGHT / 2, z))),
        );
        heightMarks.style.opacity = (tallness * fade).toFixed(3);
        labelWidth ||= heightLabel.offsetWidth;
        const mid: Spot = [(low[0] + high[0]) / 2, (low[1] + high[1]) / 2];
        const lx = dir < 0 ? Math.max(12, mid[0] - 18 - labelWidth) : mid[0] + 14;
        heightLabel.style.transform = `translate(${Math.min(lx, w - 12 - labelWidth).toFixed(1)}px, ${mid[1].toFixed(1)}px) translateY(-50%)`;
        heightLabel.style.opacity = (smooth(span(p, 0.23, 0.27)) * fade).toFixed(3);

        const above = HEIGHT / 2 + 1.6;
        const [near, back] = [at(0, above, front), at(0, above, -front)];
        const deep = smooth(span(p, 0.25, 0.34));
        depthLine.setAttribute("d", seg(near, back));
        depthLine.style.strokeDashoffset = (1 - deep).toFixed(3);
        depthLine.style.opacity = fade.toFixed(3);
        depthMarks.setAttribute(
          "d",
          ends(near, back) +
            seg(at(0, HEIGHT / 2 + 0.4, front), at(0, above + 0.8, front)) +
            seg(at(0, HEIGHT / 2 + 0.4, -front), at(0, above + 0.8, -front)),
        );
        depthMarks.style.opacity = (deep * fade).toFixed(3);
        let angle = Math.atan2(back[1] - near[1], back[0] - near[0]);
        if (angle > Math.PI / 2) angle -= Math.PI;
        else if (angle < -Math.PI / 2) angle += Math.PI;
        const middle: Spot = [(near[0] + back[0]) / 2, (near[1] + back[1]) / 2];
        depthLabel.style.transform = `translate(${middle[0].toFixed(1)}px, ${middle[1].toFixed(1)}px) rotate(${angle.toFixed(3)}rad) translate(-50%, -135%)`;
        depthLabel.style.opacity = (smooth(span(p, 0.31, 0.35)) * fade).toFixed(3);
      };

      const solidAttributes = (shader: typeof glass) => {
        const [p, n] = [shader.attribute("p"), shader.attribute("n")];
        gl.enableVertexAttribArray(p);
        gl.vertexAttribPointer(p, 3, gl.FLOAT, false, 24, 0);
        if (n >= 0) {
          gl.enableVertexAttribArray(n);
          gl.vertexAttribPointer(n, 3, gl.FLOAT, false, 24, 12);
        }
      };

      const draw = (now: number) => {
        if (born < 0) born = now;
        const { w, h } = fit(surface, 3_200_000);
        if (w !== seenWidth || h !== seenHeight) {
          [seenWidth, seenHeight] = [w, h];
          labelWidth = 0;
          tagWidth = 0;
          heightSide = null;
        }
        const tall = h > w * 1.05;
        const age = noMotion ? 9 : now - born;
        const time = noMotion ? 20 : now;

        const arrive = smooth(span(age, 0.25, 1.9));
        const { pass, size, far, map, yaw, lens, lift, project } = pose(progress, w, h, tall, arrive, time);

        gl.viewport(0, 0, surface.width, surface.height);
        gl.disable(gl.DEPTH_TEST);
        gl.clearColor(1, 1, 1, 1);
        gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

        ground.use();
        gl.bindBuffer(gl.ARRAY_BUFFER, quad);
        const at = ground.attribute("p");
        gl.enableVertexAttribArray(at);
        gl.vertexAttribPointer(at, 2, gl.FLOAT, false, 0, 0);
        gl.uniform4f(ground.at("map"), ...map);
        gl.uniform1f(ground.at("time"), time);
        const metre = PHOTO.tonne / HEIGHT;
        gl.uniform4f(ground.at("foot"), PHOTO.at.x - 0.004, PHOTO.at.y + 5.75 * metre, (5.2 * metre) / PHOTO.ratio, 0.75 * metre);
        gl.uniform1f(ground.at("seat"), arrive * (1 - smooth(span(pass, 0.05, 0.4))));
        gl.drawArrays(gl.TRIANGLES, 0, 3);

        const shared = (shader: typeof glass) => {
          shader.use();
          gl.uniform4f(shader.at("map"), ...map);
          gl.uniform4f(shader.at("lens"), ...lens);
          gl.uniform2f(shader.at("turn"), Math.cos(yaw), Math.sin(yaw));
          gl.uniform1f(shader.at("far"), far);
          gl.uniform1f(shader.at("lift"), lift);
          gl.uniform1f(shader.at("time"), time);
          gl.uniform1f(shader.at("shown"), arrive);
          gl.uniform1i(shader.at("soft"), 1);
        };

        gl.enable(gl.DEPTH_TEST);
        const whiten = smooth(span(pass, 0.74, 0.94));
        glass.use();
        shared(glass);
        gl.uniform1f(glass.at("bend"), Math.min(0.5, (size / h) * 0.95));
        gl.uniform1f(glass.at("whiten"), whiten);
        gl.bindBuffer(gl.ARRAY_BUFFER, body);
        gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, faces);
        solidAttributes(glass);
        gl.enable(gl.CULL_FACE);
        gl.depthMask(false);
        gl.cullFace(gl.FRONT);
        gl.uniform1f(glass.at("inner"), 1);
        gl.drawElements(gl.TRIANGLES, solid.index.length, gl.UNSIGNED_SHORT, 0);

        gl.disable(gl.CULL_FACE);
        shared(gas);
        gl.uniform1f(gas.at("page"), smooth(span(pass, 0.16, 0.7)));
        gl.bindBuffer(gl.ARRAY_BUFFER, pane);
        solidAttributes(gas);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

        shared(glass);
        gl.bindBuffer(gl.ARRAY_BUFFER, body);
        solidAttributes(glass);
        gl.enable(gl.CULL_FACE);
        gl.depthMask(true);
        gl.cullFace(gl.BACK);
        gl.uniform1f(glass.at("inner"), 0);
        gl.drawElements(gl.TRIANGLES, solid.index.length, gl.UNSIGNED_SHORT, 0);
        gl.disable(gl.CULL_FACE);

        // The pin follows the glass until it has faded out; only the pin reads these values.
        if (progress < 0.3) {
          const [tx, ty] = project(0, HEIGHT / 2, DEPTH / 2);
          tag.style.setProperty("--tx", `${tx.toFixed(1)}px`);
          tag.style.setProperty("--ty", `${ty.toFixed(1)}px`);
          if (progress < 0.14) {
            tagWidth ||= tagText?.offsetWidth ?? 0;
            const flip = tx + 56 + tagWidth > w - 16;
            if (tag.classList.contains("is-left") !== flip) tag.classList.toggle("is-left", flip);
          }
        }
        if (progress >= 0.14 && progress < 0.5) measures(project, progress, w, h, tall);
      };

      const lost = (event: Event) => {
        event.preventDefault();
        still();
        stop();
      };
      surface.addEventListener("webglcontextlost", lost);

      let unseen = () => {};
      let unscroll = () => {};
      if (noMotion) {
        const once = () => draw(0);
        once();
        window.addEventListener("resize", once);
        unseen = () => window.removeEventListener("resize", once);
      } else {
        const where = trackBox(root);
        const unwatch = onScrollFrame((y, vh) => {
          const length = where.height - vh;
          progress = length > 0 ? clamp((y - where.top) / length) * END : 0;
          box.style.setProperty("--p", progress.toFixed(4));
          const step = progress < 0.14 ? "open" : progress < 0.5 ? "fact" : progress < END - 0.002 ? "pass" : "page";
          if (root.dataset.step !== step) root.dataset.step = step;
        });
        unscroll = () => {
          unwatch();
          where.stop();
        };
        unseen = whileSeen(box, draw);
        requestScrollFrame();
      }
      root.classList.add("is-live");
      stop = () => {
        unseen();
        unscroll();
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
    <section className="scene" ref={scene} data-step="open" aria-label="SPS-CARBON">
      <div className="scene-stage" ref={stage}>
        <picture>
          {/* On a phone the height decides, and three screen pixels per point would fetch the 3000 px file: 2000 is enough, half the weight. */}
          <source
            media="(max-width: 900px)"
            type="image/avif"
            srcSet="/images/nature/plateau-1300.avif 1300w, /images/nature/plateau-2000.avif 2000w"
            sizes="max(125vw, 156vh)"
          />
          <source
            type="image/avif"
            srcSet="/images/nature/plateau-1300.avif 1300w, /images/nature/plateau-2000.avif 2000w, /images/nature/plateau-3000.avif 3000w"
            sizes="max(125vw, 156vh)"
          />
          <img
            ref={photo}
            className="scene-photo"
            src="/images/nature/plateau-2000.webp"
            srcSet="/images/nature/plateau-1300.webp 1300w, /images/nature/plateau-2000.webp 2000w, /images/nature/plateau-3000.webp 3000w"
            sizes="max(125vw, 156vh)"
            width={3000}
            height={2000}
            alt="Deux personnes à dos d’âne sur un plateau vert, devant des sommets enneigés"
            fetchPriority="high"
          />
        </picture>
        <canvas className="scene-glass" ref={canvas} aria-hidden="true" />
        <div className="scene-shade" aria-hidden="true" />
        <div className="scene-copy">{copy}</div>
        <div className="scene-tag">
          <svg viewBox="0 0 92 56" aria-hidden="true">
            <circle cx="46" cy="52" r="3.5" />
            <path d="M46 48.5V12" pathLength={1} />
            <path d="M46 12H80" pathLength={1} />
          </svg>
          {tag}
        </div>
        <div className="scene-measure" ref={measure} aria-hidden="true">
          <svg>
            <path pathLength={1} />
            <path />
            <path pathLength={1} />
            <path />
          </svg>
          <span>10 m</span>
          <span>11,3 m</span>
        </div>
        <div className="scene-fact">{fact}</div>
      </div>
    </section>
  );
}
