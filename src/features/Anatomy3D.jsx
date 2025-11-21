import { Canvas } from "@react-three/fiber";
import { OrbitControls, useGLTF } from "@react-three/drei";

function AnatomyModel({ url }) {
  const { scene } = useGLTF(url); // Load the GLB/GLTF model
  return <primitive object={scene} scale={1.2} />;
}

export default function Anatomy3D() {
  return (
    <Canvas camera={{ position: [0, 1.5, 4] }}>
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 5, 5]} />
      <AnatomyModel url="/models/anatomy-muscles-lowpoly.glb" />
      <OrbitControls />
    </Canvas>
  );
}
