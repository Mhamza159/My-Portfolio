import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { HeroCenterpiece } from "./HeroCenterpiece";
import { StarField } from "./StarField";

export const SceneContainer = () => {
  return (
    <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        className="w-full h-full pointer-events-auto"
      >
        <ambientLight intensity={0.4} />
        {/* Electric Violet Key Light */}
        <pointLight position={[5, 5, 5]} intensity={2.5} color="#7c3aed" />
        {/* Vibrant Cyan Rim Light */}
        <pointLight position={[-5, -5, -2]} intensity={2} color="#06b6d4" />
        {/* Warm Amber Accent */}
        <pointLight position={[0, -3, 4]} intensity={0.8} color="#f97316" />

        <Suspense fallback={null}>
          <HeroCenterpiece />
          <StarField count={250} />
        </Suspense>
      </Canvas>
    </div>
  );
};
