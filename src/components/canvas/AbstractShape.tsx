import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Preload, Icosahedron, MeshWobbleMaterial } from "@react-three/drei";

const Shape = () => {
  const meshRef = useRef<any>();

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.2;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.3;
    }
  });

  return (
    <Icosahedron ref={meshRef} args={[1, 1]} scale={2.2}>
      <MeshWobbleMaterial
        color="#915EFF"
        wireframe
        factor={0.4}
        speed={2}
      />
    </Icosahedron>
  );
};

const AbstractShapeCanvas = () => {
  return (
    <Canvas
      frameloop="always"
      dpr={[1, 2]}
      camera={{ position: [0, 0, 5], fov: 45 }}
      gl={{ preserveDrawingBuffer: true }}
    >
      <Suspense fallback={null}>
        <OrbitControls
          enableZoom={false}
          maxPolarAngle={Math.PI / 2}
          minPolarAngle={Math.PI / 2}
        />
        <Shape />
      </Suspense>
      <Preload all />
    </Canvas>
  );
};

export default AbstractShapeCanvas;
