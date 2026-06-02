import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

type Topping = { id: string; name: string };

// Maps each topping to a 3D visual config
function getToppingConfig(name: string) {
  if (name.includes('Mussarela')) return { shape: 'sphere', color: '#fffde7', scale: 0.18, count: 14 };
  if (name.includes('Pepperoni')) return { shape: 'cylinder', color: '#b71c1c', scale: 0.22, count: 10 };
  if (name.includes('Cebola')) return { shape: 'ring', color: '#ce93d8', scale: 0.2, count: 12 };
  if (name.includes('Catupiry')) return { shape: 'sphere', color: '#fffcf0', scale: 0.2, count: 8 };
  if (name.includes('Bacon')) return { shape: 'box', color: '#bf360c', scale: 0.22, count: 10 };
  if (name.includes('Manjericão')) return { shape: 'sphere', color: '#388e3c', scale: 0.1, count: 16 };
  if (name.includes('Shitake')) return { shape: 'sphere', color: '#8d6e63', scale: 0.2, count: 10 };
  if (name.includes('Queijo Vegano')) return { shape: 'sphere', color: '#fff176', scale: 0.15, count: 12 };
  if (name.includes('Calabresa')) return { shape: 'cylinder', color: '#c62828', scale: 0.18, count: 12 };
  if (name.includes('Palmito')) return { shape: 'box', color: '#f9fbe7', scale: 0.14, count: 8 };
  return { shape: 'sphere', color: '#ffffff', scale: 0.15, count: 10 };
}

function ToppingPiece({ position, config }: { position: [number, number, number]; config: ReturnType<typeof getToppingConfig> }) {
  const { shape, color, scale } = config;
  const meshRef = useRef<THREE.Mesh>(null);

  // Drop animation
  useFrame((_state, delta) => {
    if (meshRef.current) {
      if (meshRef.current.position.y > position[1]) {
        meshRef.current.position.y -= delta * 2;
      } else {
        meshRef.current.position.y = position[1];
      }
    }
  });

  return (
    <mesh ref={meshRef} position={[position[0], 2, position[2]]} castShadow>
      {shape === 'sphere' && <sphereGeometry args={[scale, 8, 8]} />}
      {shape === 'cylinder' && <cylinderGeometry args={[scale, scale, scale * 0.5, 16]} />}
      {shape === 'box' && <boxGeometry args={[scale, scale * 0.3, scale * 1.5]} />}
      {shape === 'ring' && <torusGeometry args={[scale, scale * 0.2, 6, 12]} />}
      <meshStandardMaterial color={color} roughness={0.5} metalness={0.1} />
    </mesh>
  );
}

export function Toppings({ toppings }: { toppings: Topping[] }) {
  // Generate stable random positions for each topping using a seeded approach
  const toppingData = useMemo(() => {
    return toppings.flatMap((topping, tIdx) => {
      const config = getToppingConfig(topping.name);
      return Array.from({ length: config.count }).map((_, i) => {
        // Deterministic "random" using topping index and piece index
        const seed = (tIdx * 137 + i * 73) % 1000 / 1000;
        const seed2 = (tIdx * 53 + i * 191) % 1000 / 1000;
        const angle = seed * Math.PI * 2;
        const radius = 0.4 + seed2 * 1.75;
        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;
        return { id: `${topping.id}-${i}`, position: [x, 0.25, z] as [number, number, number], config };
      });
    });
  }, [toppings]);

  return (
    <group>
      {toppingData.map((item) => (
        <ToppingPiece key={item.id} position={item.position} config={item.config} />
      ))}
    </group>
  );
}
