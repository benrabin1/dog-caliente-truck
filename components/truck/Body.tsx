import { TruckMats } from "../FoodTruck";

// Single unified box: 22L × 10H × 8W, centered at [0, 6.5, 0]
// X: front=-11, rear=+11 | Y: bottom=1.5, top=11.5 | Z: driver=+4, passenger=-4
export default function Body({ m }: { m: TruckMats }) {
  return (
    <mesh castShadow receiveShadow position={[0, 6.5, 0]}>
      <boxGeometry args={[22, 10, 8]} />
      <primitive object={m.cream} attach="material" />
    </mesh>
  );
}
