import { TruckMats } from "../FoodTruck";

// Service window on passenger side (z=-4), centered at x=+2
export default function ServiceWindow({ m }: { m: TruckMats }) {
  return (
    <group>
      {/* Dark recessed frame behind the glass */}
      <mesh position={[2, 7.8, -4.08]}>
        <boxGeometry args={[10, 5.0, 0.16]} />
        <primitive object={m.dark} attach="material" />
      </mesh>

      {/* Window glass */}
      <mesh position={[2, 7.8, -4.0]}>
        <boxGeometry args={[9.5, 4.5, 0.1]} />
        <primitive object={m.glass} attach="material" />
      </mesh>

      {/* Window frame rails */}
      <mesh position={[2, 10.1, -4.07]}>
        <boxGeometry args={[10.1, 0.3, 0.14]} />
        <primitive object={m.teal} attach="material" />
      </mesh>
      <mesh position={[2, 5.5, -4.07]}>
        <boxGeometry args={[10.1, 0.3, 0.14]} />
        <primitive object={m.teal} attach="material" />
      </mesh>

      {/* Serving counter / shelf extending from truck */}
      <mesh castShadow position={[2, 5.35, -5.5]}>
        <boxGeometry args={[11, 0.28, 3.0]} />
        <primitive object={m.wood} attach="material" />
      </mesh>

      {/* Counter edge lip */}
      <mesh position={[2, 5.2, -6.9]}>
        <boxGeometry args={[11, 0.3, 0.15]} />
        <primitive object={m.dark} attach="material" />
      </mesh>

      {/* Counter support brackets */}
      {[-3, 2, 7].map((x, i) => (
        <mesh key={i} castShadow position={[x, 3.8, -5.1]}>
          <boxGeometry args={[0.14, 3.0, 0.14]} />
          <primitive object={m.chrome} attach="material" />
        </mesh>
      ))}
    </group>
  );
}
