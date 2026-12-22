"use client";

import { useEffect, useRef } from "react";

type Vec = [number, number, number];
const add = (a: Vec, b: Vec): Vec => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const sub = (a: Vec, b: Vec): Vec => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const scale = (a: Vec, s: number): Vec => [a[0] * s, a[1] * s, a[2] * s];
const cross = (a: Vec, b: Vec): Vec => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const unit = (a: Vec): Vec => scale(a, 1 / Math.max(Math.hypot(...a), 0.0001));

function center(t: number): Vec {
  const r = 1.05 + 0.48 * Math.cos(3 * t);
  return [r * Math.cos(2 * t), r * Math.sin(2 * t), 0.48 * Math.sin(3 * t)];
}

function surface(t: number, v: number): Vec {
  const p = center(t);
  const tangent = unit(sub(center(t + 0.001), center(t - 0.001)));
  const radial = unit(cross(tangent, [0, 0, 1]));
  const binormal = unit(cross(tangent, radial));
  const twist = t * 2 + 0.6;
  const wide = add(scale(radial, Math.cos(twist)), scale(binormal, Math.sin(twist)));
  const thin = unit(cross(tangent, wide));
  return add(p, add(scale(wide, Math.cos(v) * 0.32), scale(thin, Math.sin(v) * 0.065)));
}

function mesh() {
  const vertices: number[] = [];
  const indices: number[] = [];
  const segments = 288, sides = 24;
  for (let i = 0; i <= segments; i++) {
    const t = i / segments * Math.PI * 2;
    for (let j = 0; j <= sides; j++) {
      const v = j / sides * Math.PI * 2;
      const p = surface(t, v);
      const normal = unit(cross(sub(surface(t, v + 0.001), surface(t, v - 0.001)), sub(surface(t + 0.001, v), surface(t - 0.001, v))));
      vertices.push(...p, ...normal, i / segments, j / sides);
      if (i < segments && j < sides) {
        const a = i * (sides + 1) + j, b = a + sides + 1;
        indices.push(a, a + 1, b, a + 1, b + 1, b);
      }
    }
  }
  return { vertices: new Float32Array(vertices), indices: new Uint16Array(indices) };
}

const vertexShader = `
attribute vec3 aPosition;
attribute vec3 aNormal;
attribute vec2 aUV;
uniform vec2 uRotation;
uniform float uAspect;
varying vec3 vNormal;
varying vec3 vPosition;
varying vec2 vUV;
vec3 rotate(vec3 p) {
  float cx=cos(uRotation.x), sx=sin(uRotation.x), cy=cos(uRotation.y), sy=sin(uRotation.y);
  p=vec3(p.x, cx*p.y-sx*p.z, sx*p.y+cx*p.z);
  return vec3(cy*p.x+sy*p.z,p.y,-sy*p.x+cy*p.z);
}
void main(){
  vec3 p=rotate(aPosition);
  vNormal=rotate(aNormal); vPosition=p; vUV=aUV;
  float perspective=1.0/(1.0-p.z*0.045);
  gl_Position=vec4(p.x*0.54*perspective/uAspect,p.y*0.54*perspective,-p.z*0.25,1.0);
}`;

const fragmentShader = `
precision mediump float;
varying vec3 vNormal;
varying vec3 vPosition;
varying vec2 vUV;
float panel(vec3 r,vec3 direction,float width) {
  return pow(max(dot(r,normalize(direction)),0.0),width);
}
void main(){
  vec3 n=normalize(vNormal); if(!gl_FrontFacing) n=-n;
  vec3 view=normalize(vec3(-vPosition.xy*0.07,1.0));
  vec3 r=reflect(-view,n);
  float soft=0.13+0.19*(r.y+1.0);
  float key=panel(r,vec3(-0.60,0.85,0.45),9.0);
  float rim=panel(r,vec3(0.92,0.10,0.25),30.0);
  float fill=panel(r,vec3(0.20,-0.72,0.48),6.0);
  float strip=exp(-pow((r.x+0.38)*5.0,2.0))*0.25;
  float grain=sin(vUV.y*3400.0+sin(vUV.x*180.0)*2.0)*0.025;
  float fresnel=pow(1.0-abs(dot(n,view)),3.0)*0.14;
  vec3 color=vec3(0.72,0.71,0.68)*(soft+strip+grain+fresnel)+vec3(1.0,0.96,0.88)*key*0.88+vec3(0.75,0.82,0.91)*rim*0.67+vec3(0.48,0.48,0.47)*fill*0.48;
  gl_FragColor=vec4(clamp(color,0.0,1.0),1.0);
}`;

export default function MetalSculpture({ selection = 0 }: { selection?: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const target = useRef({ x: 0, y: 0, selection });
  useEffect(() => { target.current.selection = selection; }, [selection]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl", { alpha: true, antialias: true, premultipliedAlpha: false });
    if (!gl) return;
    const compile = (kind: number, source: string) => {
      const shader = gl.createShader(kind);
      if (!shader) return null;
      gl.shaderSource(shader, source); gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) { gl.deleteShader(shader); return null; }
      return shader;
    };
    const vs = compile(gl.VERTEX_SHADER, vertexShader), fs = compile(gl.FRAGMENT_SHADER, fragmentShader);
    const program = gl.createProgram();
    if (!vs || !fs || !program) return;
    gl.attachShader(program, vs); gl.attachShader(program, fs); gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);
    const geometry = mesh();
    const vertexBuffer = gl.createBuffer(), indexBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, vertexBuffer); gl.bufferData(gl.ARRAY_BUFFER, geometry.vertices, gl.STATIC_DRAW);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indexBuffer); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, geometry.indices, gl.STATIC_DRAW);
    for (const [name, size, offset] of [["aPosition", 3, 0], ["aNormal", 3, 12], ["aUV", 2, 24]] as const) {
      const location = gl.getAttribLocation(program, name);
      if (location >= 0) { gl.enableVertexAttribArray(location); gl.vertexAttribPointer(location, size, gl.FLOAT, false, 32, offset); }
    }
    const rotation = gl.getUniformLocation(program, "uRotation"), aspect = gl.getUniformLocation(program, "uAspect");
    gl.enable(gl.DEPTH_TEST); gl.clearColor(0, 0, 0, 0);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0, visible = true, dirty = true, rx = -0.62, ry = 0.25;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.7);
      canvas.width = Math.max(1, Math.round(canvas.clientWidth * dpr));
      canvas.height = Math.max(1, Math.round(canvas.clientHeight * dpr));
      gl.viewport(0, 0, canvas.width, canvas.height);
      dirty = true;
    };
    resize();
    const observer = new ResizeObserver(resize); observer.observe(canvas);
    const intersection = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }); intersection.observe(canvas);
    const draw = () => {
      frame = requestAnimationFrame(draw);
      if (!visible || document.hidden) return;
      const x = -0.62 + (reduced.matches ? 0 : target.current.y * 0.24);
      const y = 0.25 + target.current.selection * 0.30 + (reduced.matches ? 0 : target.current.x * 0.33);
      if (!dirty && Math.abs(x - rx) < 0.0005 && Math.abs(y - ry) < 0.0005) return;
      rx += (x - rx) * 0.065; ry += (y - ry) * 0.065;
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.uniform2f(rotation, rx, ry); gl.uniform1f(aspect, Math.max(canvas.width / canvas.height, 0.8));
      gl.drawElements(gl.TRIANGLES, geometry.indices.length, gl.UNSIGNED_SHORT, 0);
      canvas.dataset.ready = "true";
      dirty = false;
    };
    frame = requestAnimationFrame(draw);
    const stage = canvas.parentElement;
    const move = (event: PointerEvent) => {
      if (!stage || event.pointerType === "touch") return;
      const box = stage.getBoundingClientRect();
      target.current.x = ((event.clientX - box.left) / box.width - 0.5) * 2;
      target.current.y = ((event.clientY - box.top) / box.height - 0.5) * 2;
    };
    const leave = () => { target.current.x = 0; target.current.y = 0; };
    stage?.addEventListener("pointermove", move); stage?.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(frame); observer.disconnect(); intersection.disconnect();
      stage?.removeEventListener("pointermove", move); stage?.removeEventListener("pointerleave", leave);
      gl.deleteBuffer(vertexBuffer); gl.deleteBuffer(indexBuffer); gl.deleteProgram(program); gl.deleteShader(vs); gl.deleteShader(fs);
    };
  }, []);

  return <div className="sculpture-stage"><canvas ref={canvasRef} aria-hidden="true" className="sculpture-canvas" /><div className="sculpture-fallback" aria-hidden="true"><i /><i /><i /></div></div>;
}
