import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';

// Material configs per shape (no THREE import needed — use JSX materials)
const materialConfigs = [
  { color: '#4A2C17', roughness: 0.2, metalness: 0.1 }, // Chocolate
  { color: '#F5EFE6', roughness: 0.5, metalness: 0 },   // Cream
  { color: '#C4971A', roughness: 0.1, metalness: 0.8 }, // Gold
  { color: '#8B6241', roughness: 0.3, metalness: 0.2 }  // Mocha
];

const SHAPES = Array.from({ length: 15 }, (_, i) => ({
  position: [
    (Math.random() - 0.5) * 20,
    (Math.random() - 0.5) * 20,
    (Math.random() - 0.5) * 10 - 5,
  ] as [number, number, number],
  scale: Math.random() * 0.5 + 0.2,
  geoType: i % 3,
  mat: materialConfigs[i % materialConfigs.length],
}));

export function DessertUniverse() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const group = useRef<any>(null);

  useFrame((state) => {
    if (group.current) {
      group.current.rotation.y = state.clock.elapsedTime * 0.05;
      const mouseX = (state.pointer.x * Math.PI) / 10;
      const mouseY = (state.pointer.y * Math.PI) / 10;
      group.current.rotation.x += (mouseY - group.current.rotation.x) * 0.05;
      group.current.rotation.y += (mouseX - group.current.rotation.y) * 0.05;
    }
  });

  return (
    <group ref={group}>
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1} />

      {SHAPES.map((s, i) => (
        <Float key={i} speed={1.5} rotationIntensity={1} floatIntensity={2}>
          <mesh position={s.position} scale={s.scale}>
            {s.geoType === 0 && <sphereGeometry args={[1, 32, 32]} />}
            {s.geoType === 1 && <torusGeometry args={[1, 0.4, 16, 32]} />}
            {s.geoType === 2 && <cylinderGeometry args={[1, 1, 1, 32]} />}
            <meshStandardMaterial
              color={s.mat.color}
              roughness={s.mat.roughness}
              metalness={s.mat.metalness}
            />
          </mesh>
        </Float>
      ))}
    </group>
  );
}
