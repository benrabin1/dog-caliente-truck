import { TruckMats } from "../FoodTruck";

const AXLE_POSITIONS: [number, number][] = [
  [-7.5, 4.35],  // front axle, driver z
  [-7.5, -4.35], // front axle, passenger z
  [7.5, 4.35],   // rear axle, driver z
  [7.5, -4.35],  // rear axle, passenger z
];

function Wheel({ x, z, m }: { x: number; z: number; m: TruckMats }) {
  return (
    <group position={[x, 1.5, z]}>
      {/* Tire — axis along Z via rotation.x = PI/2 */}
      <mesh castShadow rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[1.5, 1.5, 1.05, 32]} />
        <primitive object={m.tire} attach="material" />
      </mesh>
      {/* Rim */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[1.0, 1.0, 1.07, 20]} />
        <primitive object={m.rim} attach="material" />
      </mesh>
      {/* Hub cap */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.28, 0.28, 1.1, 10]} />
        <primitive object={m.chrome} attach="material" />
      </mesh>
      {/* Lug nut dots */}
      {[0, 1, 2, 3, 4].map((i) => {
        const angle = (i / 5) * Math.PI * 2;
        return (
          <mesh
            key={i}
            position={[Math.cos(angle) * 0.62, Math.sin(angle) * 0.62, z > 0 ? 0.56 : -0.56]}
          >
            <sphereGeometry args={[0.08, 6, 6]} />
            <primitive object={m.chrome} attach="material" />
          </mesh>
        );
      })}
    </group>
  );
}

export default function Wheels({ m }: { m: TruckMats }) {
  return (
    <group>
      {AXLE_POSITIONS.map(([x, z], i) => (
        <Wheel key={i} x={x} z={z} m={m} />
      ))}
    </group>
  );
}
