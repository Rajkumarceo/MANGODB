'use client';
import React from 'react';
import { Physics } from '@react-three/rapier';

export const PhysicsWorld: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <Physics gravity={[0, -9.81, 0]}>
      {children}
    </Physics>
  );
};
