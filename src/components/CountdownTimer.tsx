import React, { useState, useEffect } from 'react';

export const CountdownTimer: React.FC = () => {
    const [timeLeft, setTimeLeft] = useState<{ days: number; hours: number; minutes: number; seconds: number }>({
        days: 0, hours: 0, minutes: 0, seconds: 0
    });

    useEffect(() => {
        // Target date: Feb 24, 2026, 4:30 PM (Local time of the device)
        const targetDate = new Date("2026-02-24T16:30:00").getTime();

        const updateTimer = () => {
            const now = new Date().getTime();
            const distance = targetDate - now;

            if (distance > 0) {
                setTimeLeft({
                    days: Math.floor(distance / (1000 * 60 * 60 * 24)),
                    hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
                    minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
                    seconds: Math.floor((distance % (1000 * 60)) / 1000)
                });
            } else {
                setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
            }
        };

        updateTimer(); // Initial call
        const interval = setInterval(updateTimer, 1000);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="flex items-center justify-center gap-2 md:gap-4 mt-6">
            <div className="flex flex-col items-center bg-slate-800/80 px-4 py-3 rounded-lg border border-slate-600/50 min-w-[70px]">
                <span className="text-3xl font-black text-white font-mono">{timeLeft.days.toString().padStart(2, '0')}</span>
                <span className="text-xs uppercase tracking-wider text-cst-accent font-bold mt-1">Days</span>
            </div>
            <span className="text-2xl font-bold text-white mb-6">:</span>
            <div className="flex flex-col items-center bg-slate-800/80 px-4 py-3 rounded-lg border border-slate-600/50 min-w-[70px]">
                <span className="text-3xl font-black text-white font-mono">{timeLeft.hours.toString().padStart(2, '0')}</span>
                <span className="text-xs uppercase tracking-wider text-cst-accent font-bold mt-1">Hours</span>
            </div>
            <span className="text-2xl font-bold text-white mb-6">:</span>
            <div className="flex flex-col items-center bg-slate-800/80 px-4 py-3 rounded-lg border border-slate-600/50 min-w-[70px]">
                <span className="text-3xl font-black text-white font-mono">{timeLeft.minutes.toString().padStart(2, '0')}</span>
                <span className="text-xs uppercase tracking-wider text-cst-accent font-bold mt-1">Mins</span>
            </div>
            <span className="text-2xl font-bold text-white mb-6">:</span>
            <div className="flex flex-col items-center bg-slate-800/80 px-4 py-3 rounded-lg border border-slate-600/50 min-w-[70px]">
                <span className="text-3xl font-black text-white font-mono">{timeLeft.seconds.toString().padStart(2, '0')}</span>
                <span className="text-xs uppercase tracking-wider text-cst-accent font-bold mt-1">Secs</span>
            </div>
        </div>
    );
};
