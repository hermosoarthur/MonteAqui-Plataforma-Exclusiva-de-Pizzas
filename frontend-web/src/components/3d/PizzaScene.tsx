import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, ContactShadows } from '@react-three/drei';
import { PizzaMesh } from './PizzaBase';
import { Suspense } from 'react';

export function PizzaScene({ selections }: { selections: any }) {
  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      camera={{ position: [0, 3.8, 5.2], fov: 38 }}
      gl={{ antialias: true, alpha: false }}
    >
      <color attach="background" args={['#0b1120']} />

      {/* Key light — warm overhead */}
      <directionalLight
        position={[4, 9, 4]}
        intensity={2.2}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-bias={-0.0005}
        color="#fff5e0"
      />
      {/* Fill light — cool side */}
      <directionalLight position={[-5, 4, -3]} intensity={0.5} color="#c5d8f0" />
      {/* Rim light — back highlight */}
      <directionalLight position={[0, 2, -6]} intensity={0.4} color="#ffe0b0" />
      <ambientLight intensity={0.35} />

      {/* Environment for surface reflections */}
      <Environment preset="apartment" />

      {/* Soft ground shadow */}
      <ContactShadows
        position={[0, -0.65, 0]}
        opacity={0.55}
        scale={8}
        blur={2.5}
        far={1}
        color="#000000"
      />

      <Suspense fallback={null}>
        <PizzaMesh
          dough={selections.dough}
          sauce={selections.sauce}
          border={selections.border}
          toppings={selections.toppings}
        />
      </Suspense>

      <OrbitControls
        enablePan={false}
        enableZoom={false}
        minPolarAngle={0.15}
        maxPolarAngle={Math.PI / 2.1}
        rotateSpeed={0.55}
      />
    </Canvas>
  );
}
