import { TruckMats } from "../FoodTruck";

export default function Bumpers({ m }: { m: TruckMats }) {
  return (
    <group>
      {/* Front bumper */}
      <mesh castShadow position={[-11.35, 1.9, 0]}>
        <boxGeometry args={[0.7, 1.1, 8.3]} />
        <primitive object={m.dark} attach="material" />
      </mesh>

      {/* Front bumper chrome strip */}
      <mesh position={[-11.36, 2.5, 0]}>
        <boxGeometry args={[0.06, 0.22, 8.3]} />
        <primitive object={m.chrome} attach="material" />
      </mesh>

      {/* Rear bumper */}
      <mesh castShadow position={[11.35, 1.9, 0]}>
        <boxGeometry args={[0.7, 1.1, 8.3]} />
        <primitive object={m.dark} attach="material" />
      </mesh>

      {/* Rear roll-up door panel horizontal ridges */}
      {[3.2, 4.6, 6.0, 7.4, 8.8, 10.2].map((y, i) => (
        <mesh key={i} position={[11.08, y, 0]}>
          <boxGeometry args={[0.1, 0.12, 7.0]} />
          <primitive object={m.dark} attach="material" />
        </mesh>
      ))}

      {/* License plate — rear */}
      <mesh position={[11.4, 2.6, 0]}>
        <boxGeometry args={[0.06, 0.65, 1.3]} />
        <meshStandardMaterial color="#FFFFFF" roughness={0.4} />
      </mesh>

      {/* Tail lights — driver side */}
      <mesh position={[11.07, 3.5, 3.2]}>
        <boxGeometry args={[0.1, 0.7, 0.9]} />
        <meshStandardMaterial color="#CC2222" emissive="#880000" emissiveIntensity={0.5} roughness={0.1} />
      </mesh>

      {/* Tail lights — passenger side */}
      <mesh position={[11.07, 3.5, -3.2]}>
        <boxGeometry args={[0.1, 0.7, 0.9]} />
        <meshStandardMaterial color="#CC2222" emissive="#880000" emissiveIntensity={0.5} roughness={0.1} />
      </mesh>
    </group>
  );
}
