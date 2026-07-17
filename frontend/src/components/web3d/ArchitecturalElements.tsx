'use client';
import React from 'react';
import { RigidBody } from '@react-three/rapier';

export const ArchitecturalElements: React.FC = () => {
  return (
    <group>
      <RigidBody type="fixed">
        <mesh position={[-10, 20, -20]} castShadow receiveShadow>
          <cylinderGeometry args={[1, 5, 40, 16]} />
          <meshStandardMaterial color="#D4AF37" metalness={0.8} roughness={0.2} />
        </mesh>
      </RigidBody>
      <RigidBody type="fixed">
        <mesh position={[10, 2, -15]} castShadow receiveShadow>
          <boxGeometry args={[10, 4, 10]} />
          <meshStandardMaterial color="#ffffff" metalness={0.1} roughness={0.8} />
        </mesh>
        <mesh position={[10, 6, -15]} castShadow receiveShadow>
          <sphereGeometry args={[3, 32, 32]} />
          <meshStandardMaterial color="#ffffff" metalness={0.1} roughness={0.8} />
        </mesh>
      </RigidBody>
    </group>
  );
};
