import React, { Suspense, useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Preload } from "@react-three/drei";
import CanvasLoader from "../Loader";

// Lightweight procedural desktop model. The original GLTF asset was absent
// from the repository, so this keeps the hero canvas renderable without it.
const Computers = ({ isMobile }) => {
  const scale = isMobile ? 0.8 : 1.15;

  return (
    <group scale={scale} position={[0, -0.8, 0]} rotation={[0, -0.18, 0]}>
      {/* Monitor frame and screen */}
      <mesh position={[0, 0.35, 0]}>
        <boxGeometry args={[2.25, 1.45, 0.12]} />
        <meshStandardMaterial color="#222633" metalness={0.55} roughness={0.35} />
      </mesh>
      <mesh position={[0, 0.35, 0.071]}>
        <boxGeometry args={[2.08, 1.28, 0.018]} />
        <meshStandardMaterial color="#172554" emissive="#2563eb" emissiveIntensity={0.22} roughness={0.3} />
      </mesh>
      <mesh position={[0, -0.55, 0]}>
        <boxGeometry args={[0.18, 0.42, 0.16]} />
        <meshStandardMaterial color="#8b93a5" metalness={0.7} roughness={0.3} />
      </mesh>
      <mesh position={[0, -0.78, 0.02]}>
        <boxGeometry args={[0.8, 0.08, 0.42]} />
        <meshStandardMaterial color="#6b7280" metalness={0.7} roughness={0.3} />
      </mesh>
      {/* Keyboard */}
      <mesh position={[0, -0.88, 0.72]} rotation={[-0.08, 0, 0]}>
        <boxGeometry args={[1.55, 0.07, 0.48]} />
        <meshStandardMaterial color="#343a46" metalness={0.35} roughness={0.55} />
      </mesh>
      <mesh position={[1.02, -0.88, 0.72]}>
        <boxGeometry args={[0.28, 0.06, 0.42]} />
        <meshStandardMaterial color="#a1a1aa" metalness={0.35} roughness={0.45} />
      </mesh>
      <pointLight position={[0, 0.4, 1.4]} intensity={0.6} color="#60a5fa" />
    </group>
  );
};

const ComputersCanvas = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 500px)");
    setIsMobile(mediaQuery.matches);
    const handleChange = (event) => setIsMobile(event.matches);
    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  return (
    <Canvas
      frameloop="demand"
      shadows
      dpr={[1, 1.5]}
      camera={{ position: [4, 1.5, 7], fov: 35 }}
      gl={{ preserveDrawingBuffer: true, alpha: true }}
    >
      <ambientLight intensity={0.7} />
      <directionalLight position={[4, 6, 5]} intensity={1.4} castShadow />
      <Suspense fallback={<CanvasLoader />}>
        <OrbitControls enableZoom={false} maxPolarAngle={Math.PI / 2} minPolarAngle={Math.PI / 3} />
        <Computers isMobile={isMobile} />
      </Suspense>
      <Preload all />
    </Canvas>
  );
};

export default ComputersCanvas;
