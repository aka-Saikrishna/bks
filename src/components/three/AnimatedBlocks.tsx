import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useTheme } from '@/context/ThemeContext';
import * as THREE from 'three';

interface BlockProps {
  position: [number, number, number];
  size: number;
  color: string;
  speed: number;
  delay: number;
}

function AnimatedBlock({ position, size, color, speed, delay }: BlockProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const initialY = position[1];
  
  useFrame((state) => {
    if (!meshRef.current) return;
    const time = state.clock.elapsedTime;
    meshRef.current.position.y = initialY + Math.sin(time * speed + delay) * 0.3;
    meshRef.current.rotation.x = Math.sin(time * speed * 0.5 + delay) * 0.1;
    meshRef.current.rotation.y = Math.sin(time * speed * 0.3 + delay) * 0.1;
  });

  return (
    <mesh ref={meshRef} position={position}>
      <boxGeometry args={[size, size, size]} />
      <meshStandardMaterial 
        color={color} 
        transparent 
        opacity={0.6}
        roughness={0.3}
        metalness={0.7}
      />
    </mesh>
  );
}

function BlocksScene() {
  const { isDark } = useTheme();
  
  const blocks = useMemo(() => {
    const colors = isDark 
      ? ['#f97316', '#fb923c', '#ea580c', '#fdba74']
      : ['#f97316', '#ea580c', '#c2410c', '#fdba74'];
    
    return Array.from({ length: 20 }, (_, i) => ({
      id: i,
      position: [
        (Math.random() - 0.5) * 12,
        (Math.random() - 0.5) * 8,
        (Math.random() - 0.5) * 6 - 4
      ] as [number, number, number],
      size: Math.random() * 0.3 + 0.15,
      color: colors[Math.floor(Math.random() * colors.length)],
      speed: Math.random() * 0.6 + 0.2,
      delay: Math.random() * Math.PI * 2
    }));
  }, [isDark]);

  return (
    <>
      <ambientLight intensity={isDark ? 0.5 : 0.7} />
      <pointLight position={[10, 10, 10]} intensity={1.2} color="#f97316" />
      <pointLight position={[-10, -10, -5]} intensity={0.6} color="#fb923c" />
      <directionalLight position={[0, 5, 5]} intensity={0.6} />
      
      {blocks.map((block) => (
        <AnimatedBlock
          key={block.id}
          position={block.position}
          size={block.size}
          color={block.color}
          speed={block.speed}
          delay={block.delay}
        />
      ))}
    </>
  );
}

export default function AnimatedBlocks() {
  return (
    <div className="absolute inset-0" style={{ zIndex: 0 }}>
      <Canvas
        camera={{ position: [0, 0, 8], fov: 60 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <BlocksScene />
      </Canvas>
    </div>
  );
}
