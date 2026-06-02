import { useRef, useState, useEffect, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, ContactShadows, Float, Html } from '@react-three/drei';
import * as THREE from 'three';

// Animação de pop & drop para cada camada da pizza
function PopGroup({ active, targetY, children }: { active: boolean; targetY: number; children: React.ReactNode }) {
  const groupRef = useRef<THREE.Group>(null!);
  useFrame((_, delta) => {
    if (!groupRef.current) return;
    const targetScale = active ? 1 : 0.001;
    const currentY = groupRef.current.position.y;
    // O ingrediente cai se estiver ativo, caso contrário ele "sobe de volta para a nuvem"
    const ty = active ? targetY : targetY + 2;
    
    // Efeito elástico ("spring-like") para a escala e posição
    groupRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), delta * 12);
    groupRef.current.position.y = THREE.MathUtils.lerp(currentY, ty, delta * 10);
  });
  return (
    <group ref={groupRef} position={[0, targetY + 2, 0]}>
      {children}
    </group>
  );
}

function Loader() {
  return (
    <Html center>
      <div style={{ color: '#fff', fontSize: '1.2rem', fontFamily: 'sans-serif', textAlign: 'center', backgroundColor: 'rgba(0,0,0,0.7)', padding: '10px 20px', borderRadius: '8px' }}>
        🔥 Aquecendo o Forno 3D...
      </div>
    </Html>
  );
}

function StylizedPizzaAnimation() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    // Loop de montagem
    const timer = setInterval(() => {
      setStep((s) => (s >= 6 ? 0 : s + 1));
    }, 1200); // Rápido e dinâmico
    return () => clearInterval(timer);
  }, []);

  // Material cartoonish play-doh/clay
  const matProps = { roughness: 0.85, metalness: 0.05 };

  return (
    <group position={[0, -0.5, 0]}>
      {/* Wood Plate / Tábua */}
      <PopGroup active={step >= 0} targetY={-0.1}>
        <mesh receiveShadow castShadow>
          <cylinderGeometry args={[2.8, 2.6, 0.2, 32]} />
          <meshStandardMaterial color="#78350f" {...matProps} />
        </mesh>
        {/* Handle da tábua */}
        <mesh receiveShadow castShadow position={[2.8, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.3, 0.3, 1.2, 16]} />
          <meshStandardMaterial color="#78350f" {...matProps} />
        </mesh>
      </PopGroup>

      {/* Dough & Crust */}
      <PopGroup active={step >= 1} targetY={0.15}>
        <mesh receiveShadow castShadow position={[0, 0.05, 0]}>
          <cylinderGeometry args={[2.3, 2.3, 0.1, 32]} />
          <meshStandardMaterial color="#fcd34d" {...matProps} />
        </mesh>
        <mesh receiveShadow castShadow position={[0, 0.15, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[2.2, 0.25, 32, 32]} />
          <meshStandardMaterial color="#f59e0b" {...matProps} />
        </mesh>
      </PopGroup>

      {/* Sauce / Molho vermelho vivo */}
      <PopGroup active={step >= 2} targetY={0.25}>
        <mesh receiveShadow castShadow>
          <cylinderGeometry args={[2.1, 2.1, 0.1, 32]} />
          <meshStandardMaterial color="#dc2626" {...matProps} />
        </mesh>
      </PopGroup>

      {/* Cheese / Queijo irregular */}
      <PopGroup active={step >= 3} targetY={0.35}>
        <mesh receiveShadow castShadow>
          <cylinderGeometry args={[1.95, 1.95, 0.12, 32]} />
          <meshStandardMaterial color="#fef08a" {...matProps} />
        </mesh>
        {/* Bolhas derretidas de queijo para estilo cartoon */}
        {[
          [1.5, 0, 0.5], [-1.0, 0, 1.2], [0.5, 0, -1.6], [-0.8, 0, -1.2], [1.2, 0, -0.8]
        ].map((pos, i) => (
          <mesh key={`chz-${i}`} receiveShadow castShadow position={pos as [number,number,number]} scale={[1, 0.5, 1]}>
             <sphereGeometry args={[0.4, 16, 16]} />
             <meshStandardMaterial color="#fef08a" {...matProps} />
          </mesh>
        ))}
      </PopGroup>

      {/* Pepperoni / Calabresas grossas estilo Toy */}
      <PopGroup active={step >= 4} targetY={0.46}>
        {[
          [0.6, 0, 0.8], [-0.7, 0, 1.1], [1.3, 0, -0.3], 
          [-1.2, 0, -0.4], [-0.3, 0, -1.1], [0.1, 0, 0.1],
          [0.9, 0, 1.4], [-1.5, 0, 0.5], [0.8, 0, -1.1]
        ].map((p, i) => (
          <mesh key={`pep-${i}`} castShadow receiveShadow position={p as [number,number,number]}>
            <cylinderGeometry args={[0.3, 0.3, 0.1, 24]} />
            <meshStandardMaterial color="#b91c1c" {...matProps} />
          </mesh>
        ))}
      </PopGroup>

      {/* Basil / Manjericão - Esferas Verdes */}
      <PopGroup active={step >= 5} targetY={0.56}>
        {[
          [0.2, 0, 1.3], [-1.0, 0, 0.6], [1.5, 0, 0.3], 
          [-0.8, 0, -0.9], [0.6, 0, -1.3], [-0.1, 0.05, 0.7]
        ].map((p, i) => (
          <mesh key={`bsl-${i}`} castShadow receiveShadow position={p as [number,number,number]}>
            <sphereGeometry args={[0.18, 16, 16]} />
            <meshStandardMaterial color="#22c55e" {...matProps} />
          </mesh>
        ))}
      </PopGroup>
    </group>
  );
}

export function StylizedPizza() {
  return (
    <Canvas shadows camera={{ position: [0, 5, 8], fov: 42 }} dpr={[1, 2]}>
      <ambientLight intensity={0.7} />
      {/* Luz principal quente */}
      <directionalLight castShadow position={[5, 10, 3]} intensity={1.8} shadow-mapSize={[1024, 1024]} shadow-bias={-0.001} color="#fff5e0" />
      {/* Luz de preenchimento fria */}
      <directionalLight position={[-5, 5, -5]} intensity={0.9} color="#c5d8f0" />
      
      <Suspense fallback={<Loader />}>
        {/* Float adiciona aquela flutuação orgânica constante e fofa */}
        <Float speed={2.5} rotationIntensity={0.3} floatIntensity={0.6}>
          <StylizedPizzaAnimation />
        </Float>
        {/* Sombra de contato para aterrar a pizza voadora */}
        <ContactShadows position={[0, -1.8, 0]} opacity={0.65} scale={12} blur={3.5} far={4} color="#000000" />
      </Suspense>

      <OrbitControls enablePan={false} enableZoom={false} maxPolarAngle={Math.PI / 2.2} minPolarAngle={0.1} autoRotate autoRotateSpeed={3} />
    </Canvas>
  );
}