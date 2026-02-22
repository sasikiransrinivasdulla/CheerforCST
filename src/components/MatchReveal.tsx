import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, ExternalLink, MapPin } from 'lucide-react';

interface MatchRevealProps {
    isVisible: boolean;
}

export const MatchReveal: React.FC<MatchRevealProps> = ({ isVisible }) => {
    if (!isVisible) return null;

    const matchLink = "https://example.com/match-details"; // Placeholder for the actual external link

    return (
        <motion.section
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full py-20 px-4 bg-cst-dark flex justify-center items-center relative"
        >
            <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent pointer-events-none opacity-50"></div>

            <div className="max-w-4xl w-full bg-slate-900/80 backdrop-blur-md border border-slate-700 p-8 md:p-12 rounded-3xl shadow-[0_0_50px_rgba(59,130,246,0.15)] glow-hover relative z-10">
                <div className="text-center mb-10">
                    <motion.h2
                        initial={{ scale: 0.9 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 0.5, repeat: Infinity, repeatType: "reverse" }}
                        className="text-cst-primary uppercase tracking-widest font-bold text-sm mb-2"
                    >
                        Get Ready for the Roar
                    </motion.h2>
                    <h3 className="text-4xl md:text-5xl font-black text-white">Upcoming Match</h3>
                </div>

                <div className="flex flex-col md:flex-row items-center justify-between gap-8 bg-slate-800/50 p-6 rounded-2xl border border-slate-600/50">
                    <div className="flex items-center gap-4 text-gray-300 px-4 text-xl">
                        <Calendar className="w-8 h-8 text-cst-accent" />
                        <span className="font-bold text-white tracking-wide">24 FEBRUARY</span>
                    </div>

                    <div className="w-full md:w-px h-px md:h-16 bg-slate-600"></div>

                    <div className="flex items-center gap-4 text-gray-300">
                        <MapPin className="w-8 h-8 text-cst-accent" />
                        <div className="text-left">
                            <p className="font-semibold text-lg text-white">Main Ground</p>
                            <p className="text-sm">Time: TBD</p>
                        </div>
                    </div>

                    <div className="w-full md:w-px h-px md:h-16 bg-slate-600"></div>

                    <a
                        href={matchLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center gap-2 px-6 py-3 bg-white/10 hover:bg-white/20 text-white rounded-xl transition-all duration-300 outline-none focus:ring-2 focus:ring-cst-primary"
                    >
                        <span>Match Details</span>
                        <ExternalLink className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </a>
                </div>
            </div>
        </motion.section>
    );
};
