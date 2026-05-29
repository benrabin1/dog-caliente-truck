import { useMemo } from "react";
import * as THREE from "three";

// Draw a single emoji onto a 256×256 canvas and return a CanvasTexture.
function makeEmojiTex(emoji: string): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  ctx.clearRect(0, 0, size, size);
  ctx.font = `${Math.round(size * 0.68)}px serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(emoji, size / 2, size / 2);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

type Key = "hotdog" | "cup" | "pepper" | "beer";

interface Decal {
  pos: [number, number, number];
  sz: number;  // square size in feet
  rot: number; // spin around the decal's outward normal
  key: Key;
  fy: number;  // rotation.y that makes the plane face outward for this truck face
}

// All decal positions in world space (1 unit = 1 ft).
// Driver side  face: z = +4, facing +Z → fy = 0
// Passenger side face: z = -4, facing -Z → fy = Math.PI
// Rear face: x = +11, facing +X → fy = Math.PI / 2
const DECALS: Decal[] = [
  // ── Driver side (z+) ──────────────────────────────────────────────────
  // Upper-left clear zone (x < -3, above the logo)
  { pos: [-5.0, 10.2,  4.13], sz: 2.0, rot:  0.40, key: "hotdog", fy: 0 },
  { pos: [-4.5,  7.8,  4.13], sz: 1.7, rot: -0.20, key: "cup",    fy: 0 },
  // Upper-right clear zone (x > 5.5, above belt stripe)
  { pos: [ 8.0, 10.5,  4.13], sz: 2.2, rot: -0.30, key: "hotdog", fy: 0 },
  { pos: [ 9.5,  8.0,  4.13], sz: 1.6, rot:  0.20, key: "pepper", fy: 0 },
  // Right column, lower half
  { pos: [ 7.5,  6.5,  4.13], sz: 1.8, rot:  0.15, key: "cup",    fy: 0 },
  { pos: [ 9.5,  4.6,  4.13], sz: 1.8, rot: -0.10, key: "hotdog", fy: 0 },
  // Left strip, lower half (well left of text which starts at x ≈ -1.4)
  { pos: [-4.5,  5.0,  4.13], sz: 1.5, rot:  0.50, key: "pepper", fy: 0 },
  { pos: [-4.0,  3.9,  4.13], sz: 1.4, rot:  0.20, key: "beer",   fy: 0 },

  // ── Passenger side (z−) ──────────────────────────────────────────────
  // Left cargo area (clear of service window x = -2..+8, y = 5.5..10)
  { pos: [-4.5, 10.2, -4.13], sz: 2.0, rot: -0.40, key: "hotdog", fy: Math.PI },
  { pos: [-4.0,  7.5, -4.13], sz: 1.7, rot:  0.30, key: "cup",    fy: Math.PI },
  { pos: [-4.8,  5.0, -4.13], sz: 1.5, rot: -0.20, key: "pepper", fy: Math.PI },
  { pos: [-3.5,  3.8, -4.13], sz: 1.4, rot:  0.40, key: "beer",   fy: Math.PI },
  // Right of service window (x > 8)
  { pos: [ 9.5,  9.5, -4.13], sz: 1.8, rot:  0.20, key: "hotdog", fy: Math.PI },
  { pos: [ 9.5,  6.5, -4.13], sz: 1.6, rot: -0.30, key: "cup",    fy: Math.PI },
  // Below service window (y < 5.3)
  { pos: [ 1.0,  4.0, -4.13], sz: 1.5, rot:  0.15, key: "pepper", fy: Math.PI },
  { pos: [ 5.5,  4.2, -4.13], sz: 1.6, rot: -0.20, key: "hotdog", fy: Math.PI },

  // ── Rear door (x+) ───────────────────────────────────────────────────
  { pos: [11.13,  9.5,  1.5], sz: 2.2, rot:  0.20, key: "hotdog", fy: Math.PI / 2 },
  { pos: [11.13,  9.5, -1.5], sz: 1.9, rot: -0.20, key: "cup",    fy: Math.PI / 2 },
  { pos: [11.13,  7.0,  2.5], sz: 1.7, rot:  0.30, key: "pepper", fy: Math.PI / 2 },
  { pos: [11.13,  7.0, -2.5], sz: 1.8, rot: -0.15, key: "beer",   fy: Math.PI / 2 },
  { pos: [11.13,  5.0,  0.0], sz: 2.0, rot:  0.10, key: "hotdog", fy: Math.PI / 2 },
];

export default function FoodDecals() {
  const tex = useMemo<Record<Key, THREE.CanvasTexture>>(
    () => ({
      hotdog: makeEmojiTex("🌭"),
      cup:    makeEmojiTex("🥤"),
      pepper: makeEmojiTex("🌶️"),
      beer:   makeEmojiTex("🍺"),
    }),
    []
  );

  return (
    <group>
      {DECALS.map((d, i) => (
        // Parent group faces the correct truck surface; child mesh adds the tilt.
        <group key={i} position={d.pos} rotation-y={d.fy}>
          <mesh rotation-z={d.rot}>
            <planeGeometry args={[d.sz, d.sz]} />
            <meshStandardMaterial
              map={tex[d.key]}
              transparent
              depthWrite={false}
              roughness={0.4}
              polygonOffset
              polygonOffsetFactor={-4}
              polygonOffsetUnits={-4}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
}
