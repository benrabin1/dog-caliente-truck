import { useTexture } from "@react-three/drei";
import * as THREE from "three";

export default function LogoPanel() {
  const texture = useTexture("/textures/chihuahua-logo.jpeg");
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;

  return (
    // Driver side (z=+4), logo in upper cargo area — text fills lower strip
    // PlaneGeometry default orientation faces +Z — correct for driver side
    <mesh position={[1, 9.0, 4.08]}>
      <planeGeometry args={[8.0, 4.5]} />
      <meshStandardMaterial
        map={texture}
        roughness={0.45}
        polygonOffset
        polygonOffsetFactor={-2}
        polygonOffsetUnits={-2}
      />
    </mesh>
  );
}
