"use client";
import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment, ContactShadows } from "@react-three/drei";
import FoodTruck from "./FoodTruck";

export default function Scene() {
  return (
    <Canvas
      shadows
      camera={{ position: [30, 14, 28], fov: 40 }}
      style={{ width: "100%", height: "100%" }}
    >
      <color attach="background" args={["#87CEEB"]} />

      <ambientLight intensity={0.45} />
      <directionalLight
        position={[15, 25, 10]}
        intensity={1.3}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-left={-25}
        shadow-camera-right={25}
        shadow-camera-top={25}
        shadow-camera-bottom={-25}
        shadow-camera-near={0.5}
        shadow-camera-far={90}
      />
      <directionalLight position={[-15, 8, -8]} intensity={0.35} />

      {/* Asphalt ground */}
      <mesh receiveShadow rotation-x={-Math.PI / 2}>
        <planeGeometry args={[300, 300]} />
        <meshStandardMaterial color="#4a4a4a" roughness={0.98} />
      </mesh>

      <ContactShadows
        position={[0, 0.02, 0]}
        opacity={0.55}
        blur={2.5}
        far={18}
        scale={60}
      />

      <Suspense fallback={null}>
        <FoodTruck />
        <Environment preset="city" />
      </Suspense>

      <OrbitControls
        makeDefault
        enableDamping
        dampingFactor={0.06}
        target={[0, 5, 0]}
        maxPolarAngle={Math.PI / 2 - 0.05}
        minDistance={12}
        maxDistance={90}
      />
    </Canvas>
  );
}
