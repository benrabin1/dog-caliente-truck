import { useMemo } from "react";
import * as THREE from "three";
import Body from "./truck/Body";
import Cab from "./truck/Cab";
import ServiceWindow from "./truck/ServiceWindow";
import Awning from "./truck/Awning";
import Wheels from "./truck/Wheels";
import RoofVents from "./truck/RoofVents";
import Bumpers from "./truck/Bumpers";
import LogoPanel from "./truck/LogoPanel";
import TruckText from "./truck/TruckText";
import FoodDecals from "./truck/FoodDecals";

export type TruckMats = {
  cream: THREE.MeshStandardMaterial;
  red: THREE.MeshStandardMaterial;
  green: THREE.MeshStandardMaterial;
  blue: THREE.MeshStandardMaterial;
  glass: THREE.MeshStandardMaterial;
  tire: THREE.MeshStandardMaterial;
  rim: THREE.MeshStandardMaterial;
  chrome: THREE.MeshStandardMaterial;
  dark: THREE.MeshStandardMaterial;
  wood: THREE.MeshStandardMaterial;
  /** @deprecated alias kept for sub-components that reference m.teal */
  teal: THREE.MeshStandardMaterial;
};

export default function FoodTruck() {
  const m = useMemo<TruckMats>(
    () => {
      const green = new THREE.MeshStandardMaterial({ color: "#27AE60", roughness: 0.4, metalness: 0.05 });
      return {
        cream: new THREE.MeshStandardMaterial({ color: "#FAF6EC", roughness: 0.55, metalness: 0.1 }),
        red:   new THREE.MeshStandardMaterial({ color: "#E63946", roughness: 0.4, metalness: 0.05 }),
        green,
        blue:  new THREE.MeshStandardMaterial({ color: "#1565C0", roughness: 0.4, metalness: 0.1 }),
        glass: new THREE.MeshStandardMaterial({
          color: "#1a3040", roughness: 0.05, metalness: 0.45, transparent: true, opacity: 0.72,
        }),
        tire:   new THREE.MeshStandardMaterial({ color: "#1a1a1a", roughness: 0.95 }),
        rim:    new THREE.MeshStandardMaterial({ color: "#909090", roughness: 0.3, metalness: 0.85 }),
        chrome: new THREE.MeshStandardMaterial({ color: "#c8c8c8", roughness: 0.18, metalness: 0.92 }),
        dark:   new THREE.MeshStandardMaterial({ color: "#1f1f1f", roughness: 0.5, metalness: 0.35 }),
        wood:   new THREE.MeshStandardMaterial({ color: "#C8924A", roughness: 0.72 }),
        teal:   green, // alias — ServiceWindow etc. still reference m.teal
      };
    },
    []
  );

  return (
    <group>
      <Body m={m} />
      <Cab m={m} />
      <Bumpers m={m} />
      <Wheels m={m} />
      <ServiceWindow m={m} />
      <Awning m={m} />
      <RoofVents m={m} />
      <LogoPanel />
      <TruckText />
      <FoodDecals />

      {/* ── Blue lower panel (all four faces) ── */}
      <mesh position={[0, 2.27, 4.06]}>
        <boxGeometry args={[22, 1.54, 0.06]} />
        <primitive object={m.blue} attach="material" />
      </mesh>
      <mesh position={[0, 2.27, -4.06]}>
        <boxGeometry args={[22, 1.54, 0.06]} />
        <primitive object={m.blue} attach="material" />
      </mesh>
      <mesh position={[-11.06, 2.27, 0]}>
        <boxGeometry args={[0.06, 1.54, 8]} />
        <primitive object={m.blue} attach="material" />
      </mesh>
      <mesh position={[11.06, 2.27, 0]}>
        <boxGeometry args={[0.06, 1.54, 8]} />
        <primitive object={m.blue} attach="material" />
      </mesh>

      {/* ── Red belt stripe (sits just above blue) ── */}
      <mesh position={[0, 3.08, 4.07]}>
        <boxGeometry args={[22.1, 0.42, 0.06]} />
        <primitive object={m.red} attach="material" />
      </mesh>
      <mesh position={[0, 3.08, -4.07]}>
        <boxGeometry args={[22.1, 0.42, 0.06]} />
        <primitive object={m.red} attach="material" />
      </mesh>
      <mesh position={[-11.07, 3.08, 0]}>
        <boxGeometry args={[0.06, 0.42, 8.1]} />
        <primitive object={m.red} attach="material" />
      </mesh>
      <mesh position={[11.07, 3.08, 0]}>
        <boxGeometry args={[0.06, 0.42, 8.1]} />
        <primitive object={m.red} attach="material" />
      </mesh>

      {/* ── Green roof trim ── */}
      <mesh position={[0, 11.56, 0]}>
        <boxGeometry args={[22.1, 0.22, 8.15]} />
        <primitive object={m.green} attach="material" />
      </mesh>

      {/* ── Green cab separator ridge ── */}
      <mesh position={[-6, 6.5, 0]}>
        <boxGeometry args={[0.14, 10.1, 8.15]} />
        <primitive object={m.green} attach="material" />
      </mesh>
    </group>
  );
}
