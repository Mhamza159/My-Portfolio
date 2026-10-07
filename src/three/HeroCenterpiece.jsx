import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";

export const HeroCenterpiece = () => {
  const meshRef = useRef();
  const innerRingRef = useRef();
  const targetRotation = useRef({ x: 0, y: 0 });

  useFrame((state, delta) => {
    // Mouse interaction with smooth lerp
    const mouseX = state.pointer.x * 0.5;
    const mouseY = state.pointer.y * 0.5;

    targetRotation.current.x = mouseY;
    targetRotation.current.y = mouseX;

    if (meshRef.current) {
      meshRef.current.rotation.x = THREE.MathUtils.lerp(
        meshRef.current.rotation.x,
        targetRotation.current.x + state.clock.getElapsedTime() * 0.2,
        0.05
      );
      meshRef.current.rotation.y = THREE.MathUtils.lerp(
        meshRef.current.rotation.y,
        targetRotation.current.y + state.clock.getElapsedTime() * 0.3,
        0.05
      );
    }

    if (innerRingRef.current) {
      innerRingRef.current.rotation.z += delta * 0.4;
      innerRingRef.current.rotation.x -= delta * 0.2;
    }
  });

  return (
    <Float speed={2.5} rotationIntensity={0.6} floatIntensity={0.8}>
      <group>
        {/* Core Torus Knot with Glass/Metallic Physical Finish */}
        <mesh ref={meshRef} scale={1.25}>
          <torusKnotGeometry args={[1, 0.32, 128, 32, 2, 3]} />
          <meshPhysicalMaterial
            color="#7c3aed"
            emissive="#1a0b36"
            roughness={0.15}
            metalness={0.85}
            clearcoat={1}
            clearcoatRoughness={0.1}
            reflectivity={0.9}
            transmission={0.3}
            ior={1.5}
            thickness={1.2}
          />
        </mesh>

        {/* Orbiting Subtle Cyan Ring */}
        <mesh ref={innerRingRef} scale={1.9}>
          <torusGeometry args={[1.2, 0.02, 16, 64]} />
          <meshBasicMaterial color="#06b6d4" transparent opacity={0.6} />
        </mesh>
      </group>
    </Float>
  );
};
