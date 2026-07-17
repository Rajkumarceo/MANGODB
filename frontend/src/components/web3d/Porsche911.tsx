'use client';
import React from 'react';
import { RigidBody } from '@react-three/rapier';

export const Porsche911: React.FC = () => {
  return (
    <RigidBody type="fixed">
      <mesh position={[0, 0.5, -5]} castShadow receiveShadow>
        <boxGeometry args={[2, 1, 4]} />
        <meshStandardMaterial color="#00008B" metalness={0.9} roughness={0.1} />
      </mesh>
    </RigidBody>
  );
};
