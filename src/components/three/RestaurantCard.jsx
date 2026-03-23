'use client';

import { Float, Text, RoundedBox, Billboard } from '@react-three/drei';

export default function RestaurantCard({ result, position = [0, 2, 0] }) {
  if (!result) return null;

  return (
    <Float position={position} speed={2} floatIntensity={1.5} rotationIntensity={0.5}>
      <Billboard>
        <group>
          {/* Card Background */}
          <RoundedBox args={[3.5, 2, 0.1]} radius={0.1} smoothness={4}>
            <meshPhysicalMaterial 
              color="#0d0d12" 
              transparent 
              opacity={0.8} 
              roughness={0.2} 
              metalness={0.8}
            />
          </RoundedBox>
          
          {/* Glowing Border effect */}
          <RoundedBox args={[3.55, 2.05, 0.05]} radius={0.12} smoothness={4} position={[0, 0, -0.05]}>
            <meshBasicMaterial color="#ffb703" />
          </RoundedBox>

          <Text position={[0, 0.5, 0.1]} fontSize={0.3} color="#ffffff" anchorX="center" outlineWidth={0.01}>
            {result.restaurantName}
          </Text>
          
          <Text position={[0, 0, 0.1]} fontSize={0.5} color="#d00000" anchorX="center" outlineWidth={0.02}>
            {result.dishName}
          </Text>
          
          <Text position={[-1, -0.6, 0.1]} fontSize={0.2} color="#aaaaaa" anchorX="left">
            ⭐ {result.rating}
          </Text>
          
          <Text position={[1, -0.6, 0.1]} fontSize={0.2} color="#00aa00" anchorX="right">
            {result.price}
          </Text>
        </group>
      </Billboard>
    </Float>
  );
}
