import React, { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Preload } from "@react-three/drei";

// Procedural globe: the original GLTF planet asset is not present in the repo.
const Earth = () => (
  <group>
    <mesh>
      <sphereGeometry args={[1.35, 48, 48]} />
      <meshStandardMaterial color="#2563eb" roughness={0.82} metalness={0.08} />
    </mesh>
    <mesh scale={1.012}>
      <sphereGeometry args={[1.35, 48, 48]} />
      <meshBasicMaterial color="#60a5fa" wireframe transparent opacity={0.16} />
    </mesh>
    <pointLight position={[2, 2, 3]} intensity={1.5} color="#93c5fd" />
  </group>
);

const EarthCanvas = () => (
  <Canvas
    shadows
    frameloop="demand"
    dpr={[1, 1.5]}
    gl={{ preserveDrawingBuffer: true, alpha: true }}
    camera={{ fov: 45, near: 0.1, far: 200, position: [-3, 2.5, 5] }}
  >
    <ambientLight intensity={0.65} />
    <directionalLight position={[4, 5, 4]} intensity={1.3} />
    <Suspense fallback={null}>
      <OrbitControls autoRotate enableZoom={false} maxPolarAngle={Math.PI / 2} minPolarAngle={Math.PI / 2} />
      <Earth />
      <Preload all />
    </Suspense>
  </Canvas>
);

export default EarthCanvas;
