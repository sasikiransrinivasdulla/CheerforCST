import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, ExternalLink, MapPin, Trophy } from 'lucide-react';
import { CountdownTimer } from './CountdownTimer';

interface MatchRevealProps {
    isVisible: boolean;
}

export const MatchReveal: React.FC<MatchRevealProps> = ({ isVisible }) => {
    if (!isVisible) return null;

    const teamMatchesLink = "https://chshare.link/team/di5MB1";
    const upcomingMatchLink = "https://cricheroes.com/scorecard/22637923/Sri-Vasavi-Cricket-Championship--2026/Mech-11-Warriors-vs-Cst-Thunders";

    return (
        <motion.section
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full py-20 px-4 bg-cst-dark flex justify-center items-center relative"
        >
            <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent pointer-events-none opacity-50"></div>

            <div className="max-w-5xl w-full bg-slate-900/80 backdrop-blur-md border border-slate-700 p-8 md:p-12 rounded-3xl shadow-[0_0_50px_rgba(59,130,246,0.15)] relative z-10">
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
                    <CountdownTimer />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
                    <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-600/50 flex flex-col justify-center">
                        <h4 className="text-xl font-bold text-cst-accent mb-4 flex items-center gap-2">
                            <Trophy className="w-6 h-6" />
                            Match Information
                        </h4>
                        <ul className="space-y-3 text-gray-300">
                            <li><span className="font-semibold text-white">Tournament:</span> Sri Vasavi Cricket Championship - 2026</li>
                            <li><span className="font-semibold text-white">Round:</span> Round One</li>
                            <li><span className="font-semibold text-white">Format:</span> Limited Overs (10 Overs)</li>
                            <li><span className="font-semibold text-white">Ball Type:</span> Tennis</li>
                        </ul>
                    </div>

                    <div className="bg-slate-800/50 p-8 rounded-2xl border border-slate-600/50 flex flex-col justify-center">
                        <div className="mb-6 flex items-start gap-4 text-gray-300">
                            <Calendar className="w-7 h-7 text-cst-accent flex-shrink-0 mt-1" />
                            <div>
                                <p className="font-bold text-xl text-white">24-Feb-26</p>
                                <p className="text-md text-gray-400">04:30 PM</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4 text-gray-300">
                            <MapPin className="w-7 h-7 text-cst-accent flex-shrink-0 mt-1" />
                            <div>
                                <p className="font-bold text-lg text-white">Sri Lal Bahadur Shastri Auditorium Ground</p>
                                <p className="text-sm text-gray-400">Tadepalligudem</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
                    <a
                        href={upcomingMatchLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 bg-cst-primary hover:bg-blue-600 text-white font-bold rounded-xl transition-all duration-300 shadow-[0_0_20px_rgba(59,130,246,0.5)] hover:shadow-[0_0_30px_rgba(59,130,246,0.8)] hover:-translate-y-1"
                    >
                        <span>Live Match Center</span>
                        <ExternalLink className="w-5 h-5" />
                    </a>

                    <a
                        href={teamMatchesLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 bg-slate-800 hover:bg-slate-700 text-white font-bold rounded-xl transition-all duration-300 border border-slate-600 hover:border-slate-500 hover:-translate-y-1"
                    >
                        <span>All Team Matches</span>
                        <ExternalLink className="w-5 h-5" />
                    </a>
                </div>

            </div>
        </motion.section>
    );
};
