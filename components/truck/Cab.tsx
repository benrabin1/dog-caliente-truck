import { TruckMats } from "../FoodTruck";

export default function Cab({ m }: { m: TruckMats }) {
  return (
    <group>
      {/* Windshield — front face (x=-11), upper portion */}
      <mesh position={[-11.07, 7.4, 0]}>
        <boxGeometry args={[0.14, 3.8, 6.6]} />
        <primitive object={m.glass} attach="material" />
      </mesh>

      {/* Windshield lower edge trim */}
      <mesh position={[-11.07, 5.45, 0]}>
        <boxGeometry args={[0.14, 0.28, 6.6]} />
        <primitive object={m.dark} attach="material" />
      </mesh>

      {/* Cab side window — driver side */}
      <mesh position={[-8.5, 7.4, 4.07]}>
        <boxGeometry args={[4.6, 2.6, 0.14]} />
        <primitive object={m.glass} attach="material" />
      </mesh>

      {/* Cab side window — passenger side */}
      <mesh position={[-8.5, 7.4, -4.07]}>
        <boxGeometry args={[4.6, 2.6, 0.14]} />
        <primitive object={m.glass} attach="material" />
      </mesh>

      {/* Cab door seam line — driver side */}
      <mesh position={[-8.5, 4.5, 4.07]}>
        <boxGeometry args={[0.08, 5.5, 0.06]} />
        <primitive object={m.dark} attach="material" />
      </mesh>

      {/* Cab door seam line — passenger side */}
      <mesh position={[-8.5, 4.5, -4.07]}>
        <boxGeometry args={[0.08, 5.5, 0.06]} />
        <primitive object={m.dark} attach="material" />
      </mesh>

      {/* Headlight — driver side */}
      <mesh position={[-11.07, 3.3, 2.6]}>
        <sphereGeometry args={[0.48, 16, 16]} />
        <meshStandardMaterial
          color="#FFF8E0"
          emissive="#FFE080"
          emissiveIntensity={0.9}
          roughness={0.08}
          metalness={0.1}
        />
      </mesh>

      {/* Headlight — passenger side */}
      <mesh position={[-11.07, 3.3, -2.6]}>
        <sphereGeometry args={[0.48, 16, 16]} />
        <meshStandardMaterial
          color="#FFF8E0"
          emissive="#FFE080"
          emissiveIntensity={0.9}
          roughness={0.08}
          metalness={0.1}
        />
      </mesh>

      {/* Grille */}
      <mesh position={[-11.07, 2.1, 0]}>
        <boxGeometry args={[0.1, 1.6, 4.2]} />
        <primitive object={m.dark} attach="material" />
      </mesh>

      {/* Grille horizontal bars */}
      {[1.5, 2.0, 2.5, 3.0].map((y, i) => (
        <mesh key={i} position={[-11.08, y, 0]}>
          <boxGeometry args={[0.06, 0.12, 4.0]} />
          <primitive object={m.chrome} attach="material" />
        </mesh>
      ))}
    </group>
  );
}
