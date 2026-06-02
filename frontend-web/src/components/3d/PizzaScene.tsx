import { Canvas } from '@react-three/fiber';
import { OrbitControls, Html } from '@react-three/drei';
import { PizzaMesh } from './PizzaBase';
import { Toppings } from './Toppings';
import { Suspense, useState, useEffect } from 'react';

function ScreenLoader() {
  return (
    <Html center>
      <div style={{ color: '#fff', fontSize: '1.2rem', fontFamily: 'sans-serif', textAlign: 'center', backgroundColor: 'rgba(0,0,0,0.7)', padding: '10px 20px', borderRadius: '8px' }}>
        🔥 Aquecendo forno 3D...
      </div>
    </Html>
  );
}

// Animação automática de personalização
function AutomatedPizzaBuilder() {
  const [step, setStep] = useState(0);

  const dough = { name: 'Tradicional' };
  const sauce = step > 0 ? { name: 'Tomate Rústico' } : null;
  const border = step > 1 ? { name: 'Borda de Catupiry' } : null;

  const toppingsList = [
    { id: 't1', name: 'Mussarela' },
    { id: 't2', name: 'Pepperoni' },
    { id: 't3', name: 'Cebola Roxa' },
    { id: 't4', name: 'Manjericão Fresco' },
  ];

  const currentToppings = step > 2 ? toppingsList.slice(0, step - 2) : [];

  useEffect(() => {
    // Avança os passos da animação em loop
    const timer = setInterval(() => {
      setStep((prev) => (prev >= 7 ? 0 : prev + 1));
    }, 1500); // 1.5s por passo
    return () => clearInterval(timer);
  }, []);

  return (
    <group>
      <PizzaMesh
        dough={dough}
        sauce={sauce}
        border={border}
        toppings={[]} // Limpamos os toppings da textura 2D para renderizar eles em 3D
      />
      {currentToppings.length > 0 && <Toppings toppings={currentToppings} />}
    </group>
  );
}

export function PizzaScene() {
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

      {/* Environment for surface reflections commented out to avoid HDRI loading issues */}
      {/* <Environment preset="apartment" /> */}

      <Suspense fallback={<ScreenLoader />}>
        {/* Soft ground shadow removed for performance testing */}
        {/* <ContactShadows
          position={[0, -0.65, 0]}
          opacity={0.55}
          scale={8}
          blur={2.5}
          far={1}
          color="#000000"
        /> */}

        <AutomatedPizzaBuilder />
      </Suspense>

      <OrbitControls
        enablePan={false}
        enableZoom={false}
        minPolarAngle={0.15}
        maxPolarAngle={Math.PI / 2.1}
        rotateSpeed={0.55}
        autoRotate={true}
        autoRotateSpeed={1.5}
      />
    </Canvas>
  );
}
