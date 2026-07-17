'use client';
import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { SceneEnvironment } from './Environment';
import { ArchitecturalElements } from './ArchitecturalElements';
import { NatureElements } from './NatureElements';
import { Porsche911 } from './Porsche911';
import { AIGuardians } from './AIGuardians';
import { PhysicsWorld } from '../physics/PhysicsWorld';

export const SceneManager: React.FC = () => {
  return (
    <div className="fixed inset-0 z-0">
      <Canvas
        camera={{ position: [0, 2, 10], fov: 50 }}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
      >
        <Suspense fallback={null}>
          <SceneEnvironment />
          <PhysicsWorld>
            <ArchitecturalElements />
            <NatureElements />
            <Porsche911 />
            <AIGuardians />
          </PhysicsWorld>
        </Suspense>
      </Canvas>
    </div>
  );
};
