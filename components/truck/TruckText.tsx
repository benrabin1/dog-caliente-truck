import { Text } from "@react-three/drei";

// "Dog Caliente" on both sides of the truck.
// Driver side  (+Z face): default Text orientation faces +Z — no rotation needed.
// Passenger side (-Z face): rotate Y 180° + flip X scale to mirror the text back to readable.
export default function TruckText() {
  const textProps = {
    anchorX: "center" as const,
    anchorY: "middle" as const,
    outlineWidth: 0.06,
    outlineColor: "#1a1a1a",
  };

  return (
    <group>
      {/* ── Driver side ── */}
      <Text
        position={[2, 6.0, 4.12]}
        fontSize={1.0}
        color="#27AE60"
        {...textProps}
      >
        Dog
      </Text>
      <Text
        position={[2, 4.6, 4.12]}
        fontSize={1.55}
        color="#FFD700"
        {...textProps}
      >
        Caliente
      </Text>

      {/* ── Passenger side — face outward (-Z); scale.x=-1 un-mirrors the text ── */}
      <group position={[2, 6.0, -4.12]} rotation={[0, Math.PI, 0]} scale={[-1, 1, 1]}>
        <Text fontSize={1.0} color="#27AE60" {...textProps}>
          Dog
        </Text>
      </group>
      <group position={[2, 4.6, -4.12]} rotation={[0, Math.PI, 0]} scale={[-1, 1, 1]}>
        <Text fontSize={1.55} color="#FFD700" {...textProps}>
          Caliente
        </Text>
      </group>
    </group>
  );
}
