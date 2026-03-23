'use client';

import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, Stars } from '@react-three/drei';
import SpinWheel from './SpinWheel';
import RestaurantCard from './RestaurantCard';

export default function Scene({ isSpinning, result, items }) {
  return (
    <div style={{ width: '100vw', height: '100vh', position: 'absolute', top: 0, left: 0 }}>
      <Canvas camera={{ position: [0, 4, 12], fov: 45 }}>
        
        <ambientLight intensity={0.6} />
        <pointLight position={[10, 10, 10]} intensity={1.5} color="#ffb703" />
        <pointLight position={[-10, 5, -10]} intensity={1.5} color="#d00000" />
        
        <Stars radius={100} depth={50} count={3000} factor={4} saturation={1} fade speed={0.5} />
        
        <SpinWheel isSpinning={isSpinning} items={items} />
        {!isSpinning && result && <RestaurantCard result={result} position={[0, 1.5, 2]} />}
        
        <OrbitControls enablePan={false} maxPolarAngle={Math.PI / 2 + 0.1} minPolarAngle={Math.PI / 4} enableZoom={false} />
        
        <Environment preset="sunset" />
      </Canvas>
    </div>
  );
}
