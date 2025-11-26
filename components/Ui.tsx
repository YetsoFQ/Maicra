
import React from 'react';
import { motion } from 'framer-motion';

// Play XP Sound Effect
export const playXPSound = () => {
  try {
    const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContext) return;
    
    const audioCtx = new AudioContext();
    const oscillator = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();

    oscillator.type = 'triangle';
    oscillator.frequency.setValueAtTime(440, audioCtx.currentTime); // A4
    oscillator.frequency.exponentialRampToValueAtTime(880, audioCtx.currentTime + 0.1); // Slide up to A5

    gainNode.gain.setValueAtTime(0.1, audioCtx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.3);

    oscillator.connect(gainNode);
    gainNode.connect(audioCtx.destination);

    oscillator.start();
    oscillator.stop(audioCtx.currentTime + 0.3);
  } catch (e) {
    console.error("Audio play failed", e);
  }
};

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary';
  children: React.ReactNode;
}

export const PixelButton: React.FC<ButtonProps> = ({ onClick, children, className = '', variant = 'primary' }) => {
  const baseStyles = "font-pixel text-sm px-6 py-4 uppercase tracking-wider transition-transform active:scale-95 outline-none";
  
  const variants = {
    primary: "bg-[#7c7c7c] text-white border-b-4 border-r-4 border-black hover:bg-[#8c8c8c] border-t-4 border-l-4 border-t-[#aaaaaa] border-l-[#aaaaaa]",
    secondary: "bg-[#8b0000] text-white border-b-4 border-r-4 border-black hover:bg-[#a00000] border-t-4 border-l-4 border-t-[#ff4444] border-l-[#ff4444]"
  };

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    playXPSound();
    if (onClick) onClick(e);
  };

  return (
    <button onClick={handleClick} className={`${baseStyles} ${variants[variant]} ${className}`}>
      {children}
    </button>
  );
};

export const DialogBox: React.FC<{ children: React.ReactNode; title?: string }> = ({ children, title }) => (
  <motion.div 
    initial={{ opacity: 0, scale: 0.9 }}
    whileInView={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.5 }}
    // Added purple to the shadow mix
    className="relative bg-[#000000cc] border-4 border-double border-[#8b0000] p-6 max-w-2xl mx-auto shadow-[0_0_20px_rgba(147,51,234,0.4)]"
  >
    {title && (
      <h3 className="font-pixel text-[#ff4444] text-lg mb-4 text-center border-b-2 border-[#8b0000] pb-2">
        {title}
      </h3>
    )}
    <div className="text-white font-mono leading-relaxed text-lg">
      {children}
    </div>
  </motion.div>
);

export const PixelHeart: React.FC<{ size?: number; className?: string }> = ({ size = 24, className }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="currentColor" 
    className={`inline-block ${className}`}
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M4 4H8V8H4V4ZM8 4H12V8H8V4ZM12 4H16V8H12V4ZM16 4H20V8H16V4ZM4 8H0V12H4V8ZM20 8H24V12H20V8ZM0 12H4V16H0V12ZM24 12H20V16H24V12ZM4 16H8V20H4V16ZM20 16H16V20H20V16ZM8 20H12V24H8V20ZM16 20H12V24H16V20Z" />
  </svg>
);
