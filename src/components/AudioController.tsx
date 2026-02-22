import React, { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

interface AudioControllerProps {
    hasRevealed: boolean;
}

export const AudioController: React.FC<AudioControllerProps> = ({ hasRevealed }) => {
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const audioCtxRef = useRef<AudioContext | null>(null);
    const gainNodeRef = useRef<GainNode | null>(null);
    const sourceRef = useRef<MediaElementAudioSourceNode | null>(null);

    const [isMuted, setIsMuted] = useState(false);
    const [isPlaying, setIsPlaying] = useState(false);

    // Initialize Web Audio API to bypass 1.0 volume limit
    const setupAudioContext = () => {
        if (!audioCtxRef.current && audioRef.current) {
            const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
            audioCtxRef.current = new AudioContextClass();
            gainNodeRef.current = audioCtxRef.current.createGain();

            // Connect audio element -> gain node -> destination
            sourceRef.current = audioCtxRef.current.createMediaElementSource(audioRef.current);
            sourceRef.current.connect(gainNodeRef.current);
            gainNodeRef.current.connect(audioCtxRef.current.destination);
        }
    };

    useEffect(() => {
        if (audioRef.current) {
            const targetSrc = hasRevealed ? "/audio/bgmforsite.mp3" : "/audio/bgmforsite1.mp3";

            // Update source if changed
            if (!audioRef.current.src.endsWith(targetSrc)) {
                audioRef.current.src = targetSrc;
                if (isPlaying || hasRevealed) {
                    audioRef.current.play().catch(e => console.log("Play interrupted", e));
                    setIsPlaying(true);
                }
            }

            // Ensure AudioContext is running if we are revealed
            if (hasRevealed && audioCtxRef.current?.state === 'suspended') {
                audioCtxRef.current.resume();
            }

            // Apply 150% volume (1.5x gain) when revealed, or normal volume (1.0x gain)
            if (gainNodeRef.current) {
                gainNodeRef.current.gain.value = hasRevealed ? 1.5 : 1.0;
            }
        }
    }, [hasRevealed, isPlaying]);

    // Attempt autoplay on mount
    useEffect(() => {
        const playInitial = async () => {
            if (audioRef.current && !hasRevealed && !isMuted) {
                try {
                    await audioRef.current.play();
                    setIsPlaying(true);
                } catch (e) {
                    console.log("Autoplay blocked, waiting for interaction.");
                }
            }
        };
        playInitial();

        // Setup audio context on first user interaction anywhere
        const handleFirstInteraction = () => {
            setupAudioContext();
            if (audioCtxRef.current?.state === 'suspended') {
                audioCtxRef.current.resume();
            }
            // If autoplay was blocked, try playing now
            if (audioRef.current && audioRef.current.paused && !isMuted) {
                audioRef.current.play().catch(console.error);
                setIsPlaying(true);
            }
            document.removeEventListener('click', handleFirstInteraction);
        };
        document.addEventListener('click', handleFirstInteraction);

        return () => document.removeEventListener('click', handleFirstInteraction);
    }, []);

    useEffect(() => {
        if (audioRef.current) {
            audioRef.current.muted = isMuted;
        }
    }, [isMuted]);

    return (
        <div className="fixed bottom-6 right-6 z-50">
            <audio ref={audioRef} loop />
            <button
                onClick={(e) => {
                    e.stopPropagation(); // Prevent bubbling up and triggering play if they just wanted to mute
                    setIsMuted(prev => !prev);
                }}
                className="p-4 rounded-full bg-slate-800/80 backdrop-blur-sm border border-slate-600 text-white hover:bg-slate-700 transition shadow-lg relative glow-hover"
                aria-label="Toggle audio"
            >
                {isMuted ? <VolumeX className="w-7 h-7" /> : <Volume2 className="w-7 h-7" />}
            </button>
        </div>
    );
};
