'use client';

import { Suspense, useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import { Play, MapPin, Search } from 'lucide-react';
import Chatbot from '@/components/Chatbot';
import { FAMOUS_RESTAURANTS, GENERIC_DISHES } from '@/data/menus';
import { getRecommendation } from '@/utils/engine';

const MOODS = ['any', 'tired', 'comfort', 'party', 'happy', 'hungry', 'healthy', 'fancy', 'date'];

const Scene = dynamic(() => import('@/components/three/Scene'), { ssr: false });

export default function Home() {
  const [spinning, setSpinning] = useState(false);
  const [result, setResult] = useState(null);
  
  // Left Panel States
  const [restaurantQuery, setRestaurantQuery] = useState('');
  const [wheelItems, setWheelItems] = useState(GENERIC_DISHES);
  const [locationEnabled, setLocationEnabled] = useState(false);
  const [mood, setMood] = useState('any');
  
  
  // Gamification
  const [points, setPoints] = useState(0);
  const [streak, setStreak] = useState(1);
  const [congrats, setCongrats] = useState(false);

  useEffect(() => {
    // Initial welcome / milestone check
    const savedPoints = localStorage.getItem('food-points');
    if (savedPoints) setPoints(parseInt(savedPoints));
    
    // Congratulate specifically if it's the first time running
    if (!savedPoints || parseInt(savedPoints) < 10) {
      setTimeout(() => setCongrats(true), 1500);
    }
  }, []);

  const handleEnableLocation = () => {
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (pos) => { setLocationEnabled(true); alert("Location enabled! We can now suggest nearby branch options."); },
        (err) => { alert("Location access denied."); }
      );
    } else {
      alert("Geolocation is not supported by your browser.");
    }
  };

  const handleRestaurantSearch = () => {
    if (!restaurantQuery) return;
    const found = FAMOUS_RESTAURANTS.find(r => r.name.toLowerCase().includes(restaurantQuery.toLowerCase()));
    if (found) {
      setWheelItems(found.menu);
    } else {
      setWheelItems(['Sorry', 'No', 'Menu', 'Found']);
      setTimeout(() => setWheelItems(GENERIC_DISHES), 3000);
    }
  };

  const handleFindNearby = () => {
    if (!locationEnabled) {
      alert("Please grant Location Access at the top of the panel first.");
      return;
    }
    const nearby = ['Downtown Sushi', 'Local Pizzeria', 'Main St Diner', 'Bistro 24', 'Curry House', 'City Burger', 'Neon Tacos'];
    setRestaurantQuery('NEARBY RESTAURANTS');
    setWheelItems(nearby);
  };

  const handleSpin = () => {
    if (spinning) return;
    setSpinning(true);
    setResult(null);

    let finalResult;
    if (restaurantQuery === 'NEARBY RESTAURANTS') {
        const pickedRestaurant = wheelItems[Math.floor(Math.random() * wheelItems.length)];
        finalResult = {
            restaurantName: pickedRestaurant.toUpperCase(),
            dishName: 'Chef Special',
            rating: (Math.random() * 1 + 4).toFixed(1),
            price: '$$'
        };
    }
    else if (restaurantQuery && wheelItems !== GENERIC_DISHES && wheelItems.length > 0 && wheelItems[0] !== 'Sorry') {
        const randomDish = wheelItems[Math.floor(Math.random() * wheelItems.length)];
        finalResult = {
            restaurantName: restaurantQuery.toUpperCase(),
            dishName: randomDish,
            rating: (Math.random() * 1 + 4).toFixed(1),
            price: '$$'
        };
    } else {
        const recommended = getRecommendation(mood, []);
        finalResult = recommended; 
    }

    setTimeout(() => {
      setSpinning(false);
      setResult(finalResult);
      
      const newPoints = points + 10;
      setPoints(newPoints);
      localStorage.setItem('food-points', newPoints.toString());
    }, 4000); // 4s spin wait allowing user to enjoy the 3D speed up
  };

  return (
    <main className="app-layout">
      
      {/* LEFT PANEL */}
      <div className="left-panel">
        <h1 style={{ color: 'var(--accent-gold)', fontSize: '1.8rem', textTransform: 'uppercase', letterSpacing: '1px', marginTop: '10px' }}>
          What Should<br/>We Eat?
        </h1>
        
        {/* Location Box */}
        <div className="glass-panel" style={{ padding: '16px', background: 'rgba(0,0,0,0.6)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.15)' }}>
          <h3 style={{ color: '#fff', fontSize: '1.2rem', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <MapPin size={22} color="var(--accent-red)" /> 
            {locationEnabled ? "Location Active ✓" : "Enable Location"}
          </h3>
          <p style={{ color: '#fff', fontSize: '0.95rem', marginBottom: '12px', fontWeight: '600' }}>
            Allow access to find the exact branch of your chosen restaurant nearby.
          </p>
          {!locationEnabled && (
            <button onClick={handleEnableLocation} style={{ width: '100%', padding: '10px', background: 'var(--accent-gold)', border: 'none', borderRadius: '8px', color: '#000', fontWeight: 'bold', cursor: 'pointer', transition: 'background 0.2s' }}>
              Grant Access
            </button>
          )}
        </div>

        {/* Restaurant Input Box */}
        <div className="glass-panel" style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px', background: 'rgba(0,0,0,0.6)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.15)' }}>
          <h3 style={{ color: '#fff', fontSize: '1.2rem' }}>Enter a Restaurant</h3>
          <p style={{ color: '#fff', fontSize: '0.95rem', fontWeight: '600' }}>Check famous menus like McDonalds, KFC, Taco Bell...</p>
          <div style={{ display: 'flex', gap: '8px' }}>
            <input 
              value={restaurantQuery}
              onChange={(e) => setRestaurantQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleRestaurantSearch()}
              placeholder="e.g. McDonalds"
              style={{ flex: 1, padding: '10px', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'rgba(255,255,255,0.05)', color: '#fff', outline: 'none' }}
            />
            <button onClick={handleRestaurantSearch} style={{ background: 'var(--accent-red)', border: 'none', borderRadius: '8px', padding: '0 12px', cursor: 'pointer' }}>
              <Search size={18} color="#fff" />
            </button>
          </div>
          <button onClick={() => { setRestaurantQuery(''); setWheelItems(GENERIC_DISHES); }} style={{ background: 'transparent', color: 'var(--accent-gold)', border: 'none', cursor: 'pointer', fontSize: '0.8rem', marginTop: '4px', textAlign: 'left' }}>
            ↺ Reset to Generic Foods
          </button>
        </div>

        {/* Mood Selector Box */}
        <div className="glass-panel" style={{ padding: '16px', background: 'rgba(0,0,0,0.6)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.15)' }}>
          <h3 style={{ color: '#fff', fontSize: '1.2rem', marginBottom: '8px' }}>How are you feeling?</h3>
          <p style={{ color: '#fff', fontSize: '0.95rem', marginBottom: '12px', fontWeight: '600' }}>We'll pick based on mood if no restaurant is searched.</p>
          <select 
            value={mood} 
            onChange={(e) => setMood(e.target.value)}
            style={{
              width: '100%', padding: '10px', borderRadius: '8px', 
              border: '1px solid var(--glass-border)', background: 'rgba(255,255,255,0.05)', 
              color: '#fff', outline: 'none', cursor: 'pointer', textTransform: 'capitalize'
            }}
          >
            {MOODS.map(m => (
              <option key={m} value={m} style={{ background: '#0d0d12' }}>{m}</option>
            ))}
          </select>
        </div>

        {/* Nearby Restaurants Feature */}
        <div className="glass-panel" style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px', background: 'rgba(0,0,0,0.6)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.15)' }}>
          <h3 style={{ color: '#fff', fontSize: '1.2rem', display: 'flex', alignItems: 'center', gap: '6px' }}><MapPin size={22} color="var(--accent-gold)"/> Nearby Hotspots</h3>
          <p style={{ color: '#fff', fontSize: '0.95rem', fontWeight: '600' }}>Load a list of trending restaurants near your location!</p>
          <button onClick={handleFindNearby} style={{ background: 'var(--accent-gold)', color: '#000', border: 'none', borderRadius: '8px', padding: '10px', fontWeight: 'bold', cursor: 'pointer', marginTop: '4px', transition: 'all 0.2s', opacity: locationEnabled ? 1 : 0.6 }}>
            {locationEnabled ? "Load Nearby Places" : "Requires Location Access"}
          </button>
        </div>
        
        {/* Gamification Stats */}
        <div style={{ display: 'flex', gap: '16px', marginTop: 'auto' }}>
          <div className="glass-panel" style={{ flex: 1, textAlign: 'center', padding: '12px', background: 'rgba(0,0,0,0.4)', border: '1px solid rgba(255,255,255,0.05)' }}>
            <div style={{ fontSize: '0.7rem', color: '#aaa', textTransform: 'uppercase' }}>Points</div>
            <div style={{ fontSize: '1.5rem', color: 'var(--accent-gold)', fontWeight: 'bold' }}>{points}</div>
          </div>
          <div className="glass-panel" style={{ flex: 1, textAlign: 'center', padding: '12px', background: 'rgba(0,0,0,0.4)', border: '1px solid rgba(255,255,255,0.05)' }}>
            <div style={{ fontSize: '0.7rem', color: '#aaa', textTransform: 'uppercase' }}>Streak</div>
            <div style={{ fontSize: '1.5rem', color: 'var(--accent-red)', fontWeight: 'bold' }}>{streak}🔥</div>
          </div>
        </div>
      </div>

      {/* CENTER / RIGHT AREA */}
      <div className="canvas-container">
        
        {/* Congrats Toast Overlay */}
        {congrats && (
          <div className="glass-panel" style={{ position: 'absolute', top: '40px', left: '50%', transform: 'translateX(-50%)', zIndex: 100, background: 'rgba(255,183,3,0.2)', border: '1px solid var(--accent-gold)', textAlign: 'center', animation: 'slideDown 0.5s ease-out', minWidth: '400px' }}>
            <h2 style={{ color: '#fff', marginBottom: '8px', fontSize: '1.5rem' }}>🎉 Congratulations!</h2>
            <p style={{ color: '#fff', fontSize: '0.9rem' }}>You've taken the first wonderful step to your next great meal!</p>
            <button onClick={() => setCongrats(false)} style={{ marginTop: '16px', padding: '8px 24px', background: 'var(--accent-gold)', border: 'none', borderRadius: '20px', cursor: 'pointer', fontWeight: 'bold', textTransform: 'uppercase' }}>Let's Go!</button>
          </div>
        )}

        {/* Spin Actions */}
        <div style={{ zIndex: 10, position: 'absolute', bottom: '10%', left: '50%', transform: 'translateX(-50%)' }}>
          <button 
            onClick={handleSpin}
            disabled={spinning}
            className="glass-panel"
            style={{
              cursor: spinning ? 'not-allowed' : 'pointer',
              padding: '16px 48px', fontSize: '1.5rem', display: 'flex', alignItems: 'center', gap: '16px',
              background: spinning ? 'rgba(208,0,0, 0.4)' : 'rgba(25, 25, 35, 0.8)', color: '#fff',
              border: `2px solid ${spinning ? 'var(--accent-red)' : 'var(--accent-gold)'}`,
              transition: 'all 0.3s ease', textTransform: 'uppercase', fontWeight: 'bold', letterSpacing: '2px',
              boxShadow: spinning ? '0 0 30px rgba(208,0,0,0.6)' : '0 0 20px rgba(255,183,3,0.3)', borderRadius: '50px'
            }}
          >
            <Play fill="currentColor" size={24} />
            {spinning ? 'Deciding...' : 'Spin The Wheel!'}
          </button>
        </div>
        
        <Suspense fallback={<h2 style={{ zIndex: 0, opacity: 0.5, position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }}>Loading 3D...</h2>}>
          <Scene isSpinning={spinning} result={result} items={wheelItems} />
        </Suspense>

        <Chatbot />
      </div>
      <style>{`
        @keyframes slideDown { from { transform: translate(-50%, -50px); opacity: 0; } to { transform: translate(-50%, 0); opacity: 1; } }
      `}</style>
    </main>
  );
}
