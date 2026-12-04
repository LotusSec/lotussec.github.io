"use client";

import { useEffect, useRef } from "react";

type Vec = [number, number, number];

const POINT_COUNT = 900;
const TILT = 0.38;
const SPEED = 0.00011; // radians per ms

// Evenly spread points over a sphere (Fibonacci lattice).
function spherePoints(n: number): Vec[] {
  const pts: Vec[] = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const theta = golden * i;
    pts.push([Math.cos(theta) * r, y, Math.sin(theta) * r]);
  }
  return pts;
}

function fromLatLon(lat: number, lon: number): Vec {
  const la = (lat * Math.PI) / 180;
  const lo = (lon * Math.PI) / 180;
  return [Math.cos(la) * Math.cos(lo), Math.sin(la), Math.cos(la) * Math.sin(lo)];
}

// Points of interest and the links drawn between them.
const NODES: Vec[] = [
  fromLatLon(-23.5, -46.6), // São Paulo
  fromLatLon(40.7, -74),
  fromLatLon(51.5, -0.1),
  fromLatLon(35.7, 139.7),
  fromLatLon(1.35, 103.8),
  fromLatLon(52.5, 13.4),
  fromLatLon(-33.9, 151.2),
  fromLatLon(19.4, -99.1),
];
const LINKS: [number, number][] = [[0, 1], [0, 2], [2, 5], [1, 3], [5, 4], [4, 6], [0, 7], [3, 4]];

function slerp(a: Vec, b: Vec, t: number): Vec {
  const dot = Math.min(1, Math.max(-1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]));
  const omega = Math.acos(dot);
  if (omega < 1e-4) return a;
  const s = Math.sin(omega);
  const k1 = Math.sin((1 - t) * omega) / s;
  const k2 = Math.sin(t * omega) / s;
  return [a[0] * k1 + b[0] * k2, a[1] * k1 + b[1] * k2, a[2] * k1 + b[2] * k2];
}

export default function Globe() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const points = spherePoints(POINT_COUNT);
    let width = 0;
    let height = 0;
    let dpr = 1;
    let frame = 0;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (time: number) => {
      const rot = time * SPEED;
      const cosR = Math.cos(rot), sinR = Math.sin(rot);
      const cosT = Math.cos(TILT), sinT = Math.sin(TILT);
      const radius = Math.min(width, height) * 0.42;
      const cx = width / 2;
      const cy = height / 2;

      // Rotate around Y, then tilt around X. Returns screen x, y and depth z (-1..1).
      const project = (p: Vec): Vec => {
        const x1 = p[0] * cosR - p[2] * sinR;
        const z1 = p[0] * sinR + p[2] * cosR;
        const y2 = p[1] * cosT - z1 * sinT;
        const z2 = p[1] * sinT + z1 * cosT;
        return [cx + x1 * radius, cy - y2 * radius, z2];
      };

      ctx.clearRect(0, 0, width, height);

      // Soft halo behind the sphere.
      const halo = ctx.createRadialGradient(cx, cy, radius * 0.6, cx, cy, radius * 1.35);
      halo.addColorStop(0, "rgba(255,255,255,0.035)");
      halo.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = halo;
      ctx.fillRect(0, 0, width, height);

      // Outline.
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(255,255,255,0.12)";
      ctx.lineWidth = 1;
      ctx.stroke();

      // Latitude and longitude lines (front half only).
      const strokeCurve = (sample: (s: number) => Vec, alpha: number) => {
        ctx.beginPath();
        let drawing = false;
        for (let i = 0; i <= 96; i++) {
          const [x, y, z] = project(sample(i / 96));
          if (z > 0) {
            if (drawing) ctx.lineTo(x, y);
            else ctx.moveTo(x, y);
            drawing = true;
          } else {
            drawing = false;
          }
        }
        ctx.strokeStyle = `rgba(255,255,255,${alpha})`;
        ctx.stroke();
      };
      for (let lat = -60; lat <= 60; lat += 30) {
        strokeCurve((s) => fromLatLon(lat, s * 360), lat === 0 ? 0.14 : 0.07);
      }
      for (let lon = 0; lon < 180; lon += 30) {
        strokeCurve((s) => fromLatLon(-90 + s * 360, lon), 0.07);
      }

      // Dot cloud.
      for (const p of points) {
        const [x, y, z] = project(p);
        const alpha = z > 0 ? 0.12 + z * 0.55 : 0.045;
        const size = z > 0 ? 1.1 + z * 0.6 : 0.9;
        ctx.fillStyle = `rgba(255,255,255,${alpha})`;
        ctx.fillRect(x - size / 2, y - size / 2, size, size);
      }

      // Links between nodes: a faint path plus a travelling pulse.
      LINKS.forEach(([a, b], i) => {
        const steps = 60;
        const path: Vec[] = [];
        for (let s = 0; s <= steps; s++) {
          const t = s / steps;
          const v = slerp(NODES[a], NODES[b], t);
          const lift = 1 + 0.18 * Math.sin(Math.PI * t);
          path.push(project([v[0] * lift, v[1] * lift, v[2] * lift]));
        }
        const head = ((time / 2600 + i * 0.37) % 1) * 1.4;
        for (let s = 1; s <= steps; s++) {
          const [x0, y0, z0] = path[s - 1];
          const [x1, y1, z1] = path[s];
          if (z0 < -0.05 || z1 < -0.05) continue;
          const t = s / steps;
          const trail = t <= head && t > head - 0.35 ? 1 - (head - t) / 0.35 : 0;
          ctx.beginPath();
          ctx.moveTo(x0, y0);
          ctx.lineTo(x1, y1);
          ctx.strokeStyle = `rgba(255,255,255,${0.08 + trail * 0.6})`;
          ctx.lineWidth = trail > 0 ? 1.4 : 1;
          ctx.stroke();
        }
      });

      // Nodes with a pulsing ring.
      NODES.forEach((n, i) => {
        const [x, y, z] = project(n);
        if (z <= 0) return;
        const phase = (time / 2200 + i * 0.29) % 1;
        ctx.beginPath();
        ctx.arc(x, y, 3 + phase * 14, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(255,255,255,${(1 - phase) * 0.45 * z})`;
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.fillStyle = `rgba(255,255,255,${0.5 + z * 0.5})`;
        ctx.fillRect(x - 2, y - 2, 4, 4);
      });
    };

    const loop = (time: number) => {
      draw(time);
      frame = requestAnimationFrame(loop);
    };

    resize();
    const observer = new ResizeObserver(() => {
      resize();
      if (reduceMotion) draw(4000);
    });
    observer.observe(canvas);

    if (reduceMotion) draw(4000);
    else frame = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, []);

  return <canvas ref={canvasRef} className="globe" aria-hidden="true" />;
}
