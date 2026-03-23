'use client';

import { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send } from 'lucide-react';

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'bot', text: 'Hi! I am your AI Food Guide. Ask me what to eat or for budget options!' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;
    const userText = input;
    setMessages(prev => [...prev, { role: 'user', text: userText }]);
    setInput('');
    setIsTyping(true);

    // Instant local mock brain (Zero latency logic!)
    setTimeout(() => {
      let response = "I'm your instant AI sidekick! Try searching a restaurant on the left, or spin the big wheel!";
      const lower = userText.toLowerCase();
      
      if (lower.includes('budget') || lower.includes('cheap')) response = "For a tight budget, Taco Bell and McDonalds are fully loaded in the system!";
      else if (lower.includes('healthy') || lower.includes('vegan')) response = "Looking for fresh? Subway and Green Matrix bowls are perfect. Try looking them up!";
      else if (lower.includes('spicy')) response = "Spice warning! Go for the Zinger Burger at KFC.";
      else if (lower.includes('what') || lower.includes('recommend')) response = "I highly recommend the classic pepperoni pizza from Dominos! Put Dominos in the search bar.";
      else if (lower.includes('hi') || lower.includes('hello')) response = "Hello there! I process food intents instantly with 0ms backend delay. Ask me anything!";

      setMessages(prev => [...prev, { role: 'bot', text: response }]);
      setIsTyping(false);
    }, 500); // 500ms aesthetic typing delay
  };

  return (
    <>
      {/* FAB */}
      <button 
        onClick={() => setIsOpen(true)}
        style={{
          position: 'fixed', bottom: '24px', right: '24px', zIndex: 50,
          background: 'var(--accent-gold)', color: '#000', border: 'none',
          borderRadius: '50%', width: '60px', height: '60px',
          display: isOpen ? 'none' : 'flex',
          justifyContent: 'center', alignItems: 'center',
          cursor: 'pointer', boxShadow: '0 4px 12px rgba(255,183,3,0.4)',
          transition: 'transform 0.2s ease',
        }}
        title="Open AI Food Guide"
      >
        <MessageSquare size={28} />
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="glass-panel" style={{
          position: 'fixed', bottom: '24px', right: '24px', zIndex: 50,
          width: 'calc(100vw - 48px)', maxWidth: '350px', height: '500px', maxHeight: '75vh', 
          display: 'flex', flexDirection: 'column',
          padding: 0, overflow: 'hidden', animation: 'slideUp 0.3s ease-out'
        }}>
          {/* Header */}
          <div style={{
            background: 'rgba(255,183,3,0.1)', borderBottom: '1px solid var(--glass-border)',
            padding: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center'
          }}>
            <h3 style={{ margin: 0, color: 'var(--accent-gold)' }}>AI Food Guide</h3>
            <button onClick={() => setIsOpen(false)} style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer' }}>
              <X size={20} />
            </button>
          </div>
          
          {/* Messages */}
          <div style={{ flex: 1, overflowY: 'auto', padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {messages.map((m, i) => (
              <div key={i} style={{
                alignSelf: m.role === 'user' ? 'flex-end' : 'flex-start',
                background: m.role === 'user' ? 'rgba(255,183,3,0.2)' : 'rgba(255,255,255,0.1)',
                padding: '10px 14px', borderRadius: '12px', maxWidth: '85%',
                fontSize: '0.9rem', lineHeight: '1.4',
                border: m.role === 'user' ? '1px solid rgba(255,183,3,0.3)' : '1px solid rgba(255,255,255,0.1)'
              }}>
                {m.text}
              </div>
            ))}
            {isTyping && (
              <div style={{ alignSelf: 'flex-start', color: '#aaa', fontSize: '0.8rem' }}>AI is typing...</div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div style={{
            padding: '16px', borderTop: '1px solid var(--glass-border)',
            display: 'flex', gap: '8px', background: 'rgba(0,0,0,0.3)'
          }}>
            <input 
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSend()}
              placeholder="Ask about food..."
              style={{
                flex: 1, background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)',
                color: '#fff', padding: '10px 14px', borderRadius: '20px', outline: 'none'
              }}
            />
            <button onClick={handleSend} style={{
              background: 'var(--accent-gold)', border: 'none', color: '#000', width: '40px', height: '40px',
              borderRadius: '50%', display: 'flex', justifyContent: 'center', alignItems: 'center', cursor: 'pointer'
            }}>
              <Send size={18} style={{position: 'relative', left: '-2px'}}/>
            </button>
          </div>
        </div>
      )}
      <style>{`
        @keyframes slideUp { from { transform: translateY(20px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
      `}</style>
    </>
  );
}
