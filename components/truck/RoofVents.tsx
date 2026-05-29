import { TruckMats } from "../FoodTruck";

export default function RoofVents({ m }: { m: TruckMats }) {
  return (
    <group>
      {/* Rooftop AC unit */}
      <mesh castShadow position={[5, 12.4, 0]}>
        <boxGeometry args={[3.6, 1.3, 3.6]} />
        <meshStandardMaterial color="#DDDDDD" roughness={0.5} metalness={0.3} />
      </mesh>
      {/* AC unit top grate */}
      <mesh position={[5, 13.06, 0]}>
        <boxGeometry args={[3.4, 0.1, 3.4]} />
        <meshStandardMaterial color="#AAAAAA" roughness={0.6} metalness={0.5} />
      </mesh>

      {/* Mushroom vent 1 */}
      <mesh position={[-1.5, 11.85, 1.8]}>
        <cylinderGeometry args={[0.38, 0.48, 0.55, 16]} />
        <meshStandardMaterial color="#F0F0F0" roughness={0.5} />
      </mesh>
      <mesh position={[-1.5, 12.3, 1.8]}>
        <sphereGeometry args={[0.4, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color="#F0F0F0" roughness={0.5} />
      </mesh>

      {/* Mushroom vent 2 */}
      <mesh position={[1.0, 11.85, -1.8]}>
        <cylinderGeometry args={[0.38, 0.48, 0.55, 16]} />
        <meshStandardMaterial color="#F0F0F0" roughness={0.5} />
      </mesh>
      <mesh position={[1.0, 12.3, -1.8]}>
        <sphereGeometry args={[0.4, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color="#F0F0F0" roughness={0.5} />
      </mesh>

      {/* Exhaust stack — driver-side rear of cab */}
      <mesh castShadow position={[-7.5, 13.2, 3.5]}>
        <cylinderGeometry args={[0.2, 0.22, 3.5, 12]} />
        <primitive object={m.chrome} attach="material" />
      </mesh>
      {/* Exhaust cap */}
      <mesh position={[-7.5, 14.96, 3.5]}>
        <cylinderGeometry args={[0.32, 0.2, 0.25, 12]} />
        <primitive object={m.chrome} attach="material" />
      </mesh>
    </group>
  );
}
