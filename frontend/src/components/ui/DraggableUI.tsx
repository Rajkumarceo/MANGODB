'use client';
import React, { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { RigidBody, RapierRigidBody } from '@react-three/rapier';
import { Html } from '@react-three/drei';
import { GlassPanel } from './GlassPanel';

interface DraggableUIProps {
  position: [number, number, number];
  content: React.ReactNode;
}

export const DraggableUI: React.FC<DraggableUIProps> = ({ position, content }) => {
  const rigidBodyRef = useRef<RapierRigidBody>(null);
  const [hovered, setHovered] = useState(false);

  useFrame(() => {
    if (rigidBodyRef.current && hovered) {
      rigidBodyRef.current.applyImpulse({ x: 0, y: 0.1, z: 0 }, true);
    }
  });

  return (
    <RigidBody ref={rigidBodyRef} position={position} colliders="cuboid" linearDamping={2} angularDamping={2}>
      <mesh
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <boxGeometry args={[4, 2, 0.1]} />
        <meshBasicMaterial transparent opacity={0} />
        <Html transform distanceFactor={10} position={[0, 0, 0.1]}>
          <div className="w-[400px]">
            <GlassPanel>
              {content}
            </GlassPanel>
          </div>
        </Html>
      </mesh>
    </RigidBody>
  );
};
