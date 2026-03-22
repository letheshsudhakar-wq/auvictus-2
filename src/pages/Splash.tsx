import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export const Splash: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="auth-layout" style={{ justifyContent: 'center', alignItems: 'center', background: 'radial-gradient(circle at center, #1A4B8A 0%, #0A2445 100%)' }}>
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        style={{ textAlign: 'center', color: 'white' }}
      >
        <div style={{ display: 'inline-block', padding: '24px', background: 'rgba(255,255,255,0.05)', borderRadius: '24px', backdropFilter: 'blur(10px)', marginBottom: '32px' }}>
          <h1 style={{ fontSize: '64px', fontWeight: 800, letterSpacing: '-2px', margin: 0 }}>Auvictas</h1>
        </div>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          style={{ fontSize: '24px', color: '#9CA3AF', marginBottom: '48px', fontFamily: 'var(--font-head)' }}
        >
          Business at the Speed of Thought
        </motion.p>
        
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.6, delay: 0.6 }}
           style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}
        >
          <button 
            onClick={() => navigate('/login')}
            className="btn btn-outline" 
            style={{ fontSize: '18px', padding: '16px 40px', borderRadius: 'var(--radius-full)', color: 'white', borderColor: 'rgba(255,255,255,0.2)' }}
          >
            Sign In
          </button>
          <button 
            onClick={() => navigate('/register')}
            className="btn btn-accent" 
            style={{ fontSize: '18px', padding: '16px 40px', borderRadius: 'var(--radius-full)' }}
          >
            Get Started <ArrowRight size={20} />
          </button>
        </motion.div>
      </motion.div>
    </div>
  );
};
