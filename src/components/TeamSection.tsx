import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

const players = [
    { name: "Harsha", isCaptain: true },
    { name: "J. Ravi Shankar", isCaptain: false },
    { name: "CH. Charan", isCaptain: false },
    { name: "K.L.K. Kasi", isCaptain: false },
    { name: "P. Kotayya", isCaptain: false },
    { name: "T. Venkat", isCaptain: false },
    { name: "T. Vamsi Krishna", isCaptain: false },
    { name: "U. Vara Prasad", isCaptain: false },
    { name: "V. Durga Kalyan", isCaptain: false },
    { name: "T. Satish", isCaptain: false },
    { name: "MD. Aseem Basha", isCaptain: false },
    { name: "P. Rajesh", isCaptain: false },
    { name: "R. Sukumar", isCaptain: false },
    { name: "B. Thanush", isCaptain: false },
    { name: "N. Muthyala Rao", isCaptain: false },
];

interface TeamSectionProps {
    isVisible: boolean;
}

const containerVariants: import('framer-motion').Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1
        }
    }
};

const itemVariants: import('framer-motion').Variants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1, transition: { type: "spring", stiffness: 100 } }
};

export const TeamSection: React.FC<TeamSectionProps> = ({ isVisible }) => {
    if (!isVisible) return null;

    return (
        <section className="w-full py-24 px-4 bg-gradient-to-b from-cst-dark to-black relative">
            <div className="max-w-6xl mx-auto z-10 relative">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4 drop-shadow-lg">Meet The <span className="text-cst-primary">Thunders</span></h2>
                    <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto">
                        The warriors who bring the storm to the pitch. Fearless, focused, and ready to dominate.
                    </p>
                </motion.div>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6"
                >
                    {players.map((player, idx) => (
                        <motion.div
                            key={idx}
                            variants={itemVariants}
                            whileHover={{ scale: 1.05, y: -5 }}
                            className={`
                relative p-6 rounded-2xl flex flex-col items-center justify-center text-center 
                transition-all duration-300 cursor-default group overflow-hidden
                ${player.isCaptain
                                    ? 'bg-gradient-to-br from-cst-primary/40 to-cst-accent/10 border-2 border-cst-primary/50 shadow-[0_0_30px_rgba(59,130,246,0.3)] lg:col-span-2 lg:row-span-2'
                                    : 'bg-slate-800/40 border border-slate-700/50 hover:border-cst-primary/30'}
              `}
                        >
                            {player.isCaptain && (
                                <div className="absolute top-0 right-0 p-4 opacity-50 text-white">
                                    <Sparkles className="w-8 h-8 animate-pulse text-yellow-400" />
                                </div>
                            )}

                            <div className={`
                ${player.isCaptain ? 'text-3xl md:text-4xl font-black mb-2 text-white' : 'text-xl font-bold text-gray-200'}
                group-hover:text-white transition-colors duration-300 drop-shadow-md z-10
              `}>
                                {player.name}
                            </div>

                            {player.isCaptain && (
                                <div className="mt-2 inline-flex items-center px-4 py-1 rounded-full bg-yellow-500/20 text-yellow-400 font-semibold border border-yellow-500/30 text-sm tracking-widest uppercase z-10">
                                    Captain
                                </div>
                            )}

                            {/* Hover effect background glow */}
                            <div className="absolute inset-0 bg-gradient-to-t from-cst-primary/20 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-500 rounded-2xl pointer-events-none"></div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};
