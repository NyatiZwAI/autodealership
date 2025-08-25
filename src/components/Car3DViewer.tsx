import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment, ContactShadows } from "@react-three/drei";
import CarModel from "./CarModel";

const LoadingFallback = () => (
  <div className="flex items-center justify-center h-full">
    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
  </div>
);

export const Car3DViewer = () => {
  return (
    <div className="w-full h-[300px] sm:h-[400px] lg:h-[500px] rounded-xl overflow-hidden bg-card/50 backdrop-blur-sm border border-border">
      <Suspense fallback={<LoadingFallback />}>
        <Canvas camera={{ position: [6, 3, 6], fov: 50 }} shadows>
          {/* Lights */}
          <ambientLight intensity={0.4} />
          <directionalLight
            position={[10, 10, 5]}
            intensity={1}
            castShadow
            shadow-mapSize-width={2048}
            shadow-mapSize-height={2048}
          />
          <pointLight position={[-10, -10, -10]} intensity={0.3} color="#2563eb" />

          {/* Car Model */}
          <CarModel />

          {/* Controls */}
          <OrbitControls
            enablePan={false}
            enableZoom={true}
            maxDistance={12}
            minDistance={4}
            maxPolarAngle={Math.PI / 2}
            autoRotate={false}
          />

          {/* Environment + Shadows */}
          <Environment preset="city" />
          <ContactShadows
            position={[0, -1, 0]}
            opacity={0.4}
            scale={10}
            blur={2}
            far={8}
          />
        </Canvas>
      </Suspense>
    </div>
  );
};
