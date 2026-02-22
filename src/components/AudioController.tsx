import React, { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

interface AudioControllerProps {
    isPlaying: boolean;
}

export const AudioController: React.FC<AudioControllerProps> = ({ isPlaying }) => {
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const [isMuted, setIsMuted] = useState(false);
    const audioSrc = "/bg-audio.mp3"; // User placeholder, they need to supply this.

    useEffect(() => {
        if (audioRef.current && isPlaying && !isMuted) {
            audioRef.current.play().catch(e => console.error("Audio playback failed", e));
        } else if (audioRef.current && (!isPlaying || isMuted)) {
            audioRef.current.pause();
        }
    }, [isPlaying, isMuted]);

    if (!isPlaying) return null;

    return (
        <div className="fixed bottom-6 right-6 z-50">
            <audio ref={audioRef} src={audioSrc} loop />
            <button
                onClick={() => setIsMuted(prev => !prev)}
                className="p-3 rounded-full bg-slate-800/80 backdrop-blur-sm border border-slate-600 text-white hover:bg-slate-700 transition"
                aria-label="Toggle audio"
            >
                {isMuted ? <VolumeX className="w-6 h-6" /> : <Volume2 className="w-6 h-6" />}
            </button>
        </div>
    );
};
