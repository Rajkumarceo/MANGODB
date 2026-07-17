'use client';
import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export const NatureElements: React.FC = () => {
  const particlesRef = useRef<THREE.Points>(null);

  useFrame(({ clock }) => {
    if (particlesRef.current) {
      particlesRef.current.position.y = (Math.sin(clock.getElapsedTime()) * 0.5) - 2;
    }
  });

  return (
    <group>
      {Array.from({ length: 20 }).map((_, i) => (
        <mesh key={i} position={[(Math.random() - 0.5) * 40, 1, (Math.random() - 0.5) * 40 - 10]} castShadow>
          <cylinderGeometry args={[0.2, 0.5, 2, 8]} />
          <meshStandardMaterial color="#228B22" />
        </mesh>
      ))}
      <points ref={particlesRef} position={[0, 5, -10]}>
        <sphereGeometry args={[2, 16, 16]} />
        <pointsMaterial color="#00BFFF" size={0.1} transparent opacity={0.6} />
      </points>
    </group>
  );
};
