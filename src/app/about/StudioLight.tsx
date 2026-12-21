"use client";

import { useEffect, useRef } from "react";
import { afterHeroImage } from "@/components/motion/hero/afterHeroImage";
import styles from "./Studio.module.css";

const vertex = `
  attribute vec2 position;
  varying vec2 uv;
  void main() {
    uv = position * .5 + .5;
    gl_Position = vec4(position, 0., 1.);
  }
`;

const fragment = `
  precision mediump float;
  varying vec2 uv;
  uniform float t;
  void main() {
    float r = length((uv - vec2(.48, .52)) * vec2(1.75, 1.));
    float wave = .45 + .13 * sin(t * .52 + uv.y * 4.) + .085 * cos(t * .63 + uv.x * 8.);
    float d = uv.x - wave + uv.y * .16 - .08;
    float falloff = 1. - smoothstep(0., .82, r);
    float light = (.095 + .15 * exp(-38. * d * d) + .05 * exp(-95. * (d - .17) * (d - .17))) * falloff;
    gl_FragColor = vec4(vec3(.98, .315, .079) * light, 1.);
  }
`;

// A single full-screen triangle. The gradient underneath remains visible without WebGL.
function createLight(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext("webgl", { alpha: false, antialias: false, powerPreference: "low-power" });
  if (!gl) return;
  const program = gl.createProgram();
  if (!program) return;
  for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
    const shader = gl.createShader(type);
    if (!shader) {
      gl.deleteProgram(program);
      return;
    }
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return;
  }
  gl.useProgram(program);
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const pos = gl.getAttribLocation(program, "position");
  gl.enableVertexAttribArray(pos);
  gl.vertexAttribPointer(pos, 2, gl.FLOAT, false, 0, 0);
  const time = gl.getUniformLocation(program, "t");
  return {
    draw(seconds: number) {
      gl.uniform1f(time, seconds);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    dispose() {
      gl.deleteBuffer(buffer);
      gl.useProgram(null);
      gl.deleteProgram(program);
    },
  };
}

export function StudioLight() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => afterHeroImage(ref.current!, () => {
    const canvas = ref.current!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const light = createLight(canvas);
    let visible = false;
    let frame = 0;
    let last = -Infinity;

    function paint(now: number) {
      if (now - last >= 40) {
        light?.draw(now / 1000);
        last = now;
      }
      frame = requestAnimationFrame(paint);
    }

    function sync() {
      cancelAnimationFrame(frame);
      const paused = !visible || document.hidden || reduced.matches;
      canvas.toggleAttribute("data-paused", paused);
      if (reduced.matches) light?.draw(0);
      if (light && !paused) frame = requestAnimationFrame(paint);
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(canvas);
    reduced.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      reduced.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      light?.dispose();
    };
  }), []);

  return <canvas ref={ref} aria-hidden="true" className={styles.ambient} width={540} height={310} />;
}
