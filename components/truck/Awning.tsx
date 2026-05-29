import { useMemo } from "react";
import * as THREE from "three";
import { TruckMats } from "../FoodTruck";

export default function Awning({ m }: { m: TruckMats }) {
  const stripeMat = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 256;
    canvas.height = 64;
    const ctx = canvas.getContext("2d")!;
    for (let i = 0; i < 8; i++) {
      ctx.fillStyle = i % 2 === 0 ? "#E63946" : "#FAF6EC";
      ctx.fillRect(i * 32, 0, 32, 64);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    return new THREE.MeshStandardMaterial({ map: tex, roughness: 0.6, side: THREE.DoubleSide });
  }, []);

  return (
    <group>
      {/* Main awning slab — slightly angled outward/downward */}
      <mesh castShadow position={[2, 10.65, -5.9]} rotation={[0.28, 0, 0]}>
        <boxGeometry args={[10.5, 0.22, 3.8]} />
        <primitive object={stripeMat} attach="material" />
      </mesh>

      {/* Awning valance (hanging front edge) */}
      <mesh position={[2, 9.55, -7.6]} rotation={[0.1, 0, 0]}>
        <boxGeometry args={[10.5, 0.8, 0.06]} />
        <primitive object={stripeMat} attach="material" />
      </mesh>

      {/* Support pole — front-left */}
      <mesh castShadow position={[-2.8, 8.0, -7.0]}>
        <cylinderGeometry args={[0.07, 0.07, 5.6, 8]} />
        <primitive object={m.chrome} attach="material" />
      </mesh>

      {/* Support pole — front-right */}
      <mesh castShadow position={[6.8, 8.0, -7.0]}>
        <cylinderGeometry args={[0.07, 0.07, 5.6, 8]} />
        <primitive object={m.chrome} attach="material" />
      </mesh>
    </group>
  );
}
