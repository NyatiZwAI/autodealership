import { useRef } from "react";
import { useGLTF } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { Group } from "three";

const CarModel = () => {
  const groupRef = useRef<Group>(null);

  // Load the GLB model from public/models/
  const { scene } = useGLTF("/models/car.glb");

  // Auto-rotate
  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.002;
    }
  });

  return (
    <group ref={groupRef} scale={200} position={[0.0, -0.1, 0.0]}>
      <primitive object={scene} />
    </group>
  );
};

// Preload model for faster loading
useGLTF.preload("/models/car.glb");

export default CarModel;
