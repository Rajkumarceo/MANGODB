'use client';
import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export const AIGuardians: React.FC = () => {
  const guardianRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (guardianRef.current) {
      // Basic cursor tracking using the mouse position in normalized device coordinates
      const targetX = (state.pointer.x * state.viewport.width) / 2;
      const targetY = (state.pointer.y * state.viewport.height) / 2;
      
      // Smoothly interpolate position towards the target
      guardianRef.current.position.x = THREE.MathUtils.lerp(guardianRef.current.position.x, targetX, 0.1);
      guardianRef.current.position.y = THREE.MathUtils.lerp(guardianRef.current.position.y, targetY + 2, 0.1); // Add offset to hover above
      
      // Make it look at the camera
      guardianRef.current.lookAt(state.camera.position);
    }
  });

  return (
    <group ref={guardianRef}>
      <mesh castShadow>
        <octahedronGeometry args={[0.5, 0]} />
        <meshStandardMaterial color="#D4AF37" metalness={1} roughness={0.1} emissive="#D4AF37" emissiveIntensity={0.5} />
      </mesh>
      <pointLight color="#D4AF37" intensity={2} distance={5} />
    </group>
  );
};
