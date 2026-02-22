import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const quotes = [
    "We don’t just play. We dominate.",
    "CST Thunders – Where passion meets power.",
    "One team. One roar. CST forever.",
    "Victory begins with belief."
];

interface HeroSectionProps {
    onReveal: () => void;
    hasRevealed: boolean;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onReveal, hasRevealed }) => {
    const [currentQuote, setCurrentQuote] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentQuote((prev) => (prev + 1) % quotes.length);
        }, 3500);
        return () => clearInterval(interval);
    }, []);

    return (
        <section className="relative w-full h-screen flex flex-col items-center justify-center overflow-hidden">
            {/* Background Image with Cinematic Overlay */}
            <div
                className="absolute inset-0 z-0 bg-cover bg-center"
                style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?q=80&w=2690&auto=format&fit=crop")' }}
            >
                <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-cst-dark"></div>
            </div>

            {/* Content */}
            <div className="relative z-10 flex flex-col items-center justify-center text-center px-4 w-full max-w-5xl">
                <motion.h1
                    initial={{ opacity: 0, y: -30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="text-5xl md:text-7xl font-extrabold text-white mb-6 tracking-tight drop-shadow-xl"
                >
                    For the Pride of Being a <span className="text-transparent bg-clip-text bg-gradient-to-r from-cst-primary to-cst-accent">CSTian!</span>
                </motion.h1>

                <div className="h-20 mb-10 overflow-hidden relative w-full flex justify-center">
                    <AnimatePresence mode="wait">
                        <motion.p
                            key={currentQuote}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.5 }}
                            className="text-xl md:text-3xl font-light text-gray-200 italic absolute"
                        >
                            "{quotes[currentQuote]}"
                        </motion.p>
                    </AnimatePresence>
                </div>

                {!hasRevealed && (
                    <motion.button
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        whileHover={{ scale: 1.05, boxShadow: "0px 0px 25px rgba(59, 130, 246, 0.6)" }}
                        whileTap={{ scale: 0.95 }}
                        onClick={onReveal}
                        className="group relative px-8 py-4 bg-cst-primary text-white font-bold text-xl md:text-2xl rounded-full overflow-hidden transition-all duration-300 transform ring-4 ring-cst-accent/30"
                    >
                        {/* Ripple/Glow effect on button */}
                        <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></span>
                        <span className="relative flex items-center gap-3">
                            Let’s Cheer for Our CST <span className="text-2xl">🏏🔥</span>
                        </span>
                    </motion.button>
                )}
            </div>

            {/* Particle/Dust Overlay Effect */}
            <div className="absolute inset-0 z-0 pointer-events-none opacity-40 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>
        </section>
    );
};
