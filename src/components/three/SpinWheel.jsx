'use client';

import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text, Float, Billboard } from '@react-three/drei';

export default function SpinWheel({ isSpinning = false, items = [] }) {
  const groupRef = useRef();
  const [speed, setSpeed] = useState(0.01);
  const radius = 5.5; // Pushed out for larger text sizes
  
  useFrame((state, delta) => {
    if (groupRef.current) {
      if (isSpinning) {
        setSpeed((prev) => Math.min(prev + delta * 3, 12)); 
      } else {
        setSpeed((prev) => Math.max(prev - delta * 2, 0.08)); 
      }
      groupRef.current.rotation.y += speed * delta;
    }
  });

  const displayItems = items.length > 0 ? items : ['Loading'];

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {displayItems.map((item, index) => {
        const angle = (index / displayItems.length) * Math.PI * 2;
        const x = Math.sin(angle) * radius;
        const z = Math.cos(angle) * radius;
        
        return (
          <Float key={item + index} speed={2} rotationIntensity={0.5} floatIntensity={1} position={[x, (index % 2===0 ? 0.6 : -0.6), z]}>
            <Billboard>
              <Text
                fontSize={0.8}
                letterSpacing={0.05}
                color={index % 2 === 0 ? "#ffb703" : "#d00000"}
                anchorX="center"
                anchorY="middle"
                outlineWidth={0.06}
                outlineColor="#000000"
              >
                {item}
              </Text>
            </Billboard>
          </Float>
        );
      })}
      
      <mesh>
        <cylinderGeometry args={[1.2, 1.2, 0.2, 32]} />
        <meshStandardMaterial color="#3a1c15" emissive="#d00000" emissiveIntensity={0.6} />
      </mesh>
    </group>
  );
}
