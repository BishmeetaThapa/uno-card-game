'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface PlayerProfileProps {
    name: string;
    avatar?: string;
    cardCount: number;
    isCurrentTurn: boolean;
    position: 'top' | 'left' | 'right' | 'bottom';
    message?: string;
}

const PlayerProfile: React.FC<PlayerProfileProps> = ({ name, cardCount, isCurrentTurn, position, message }) => {
    return (
        <div className={`flex flex-col items-center relative ${position === 'left' || position === 'right' ? 'scale-90' : ''}`}>

            {/* Chat Bubble - Minimal & Elegant */}
            {message && (
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="absolute -top-14 z-50 px-4 py-2 rounded-lg glass-dark text-white text-sm font-medium shadow-lg whitespace-nowrap"
                >
                    {message}
                    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-2 h-2 bg-black/30 rotate-45"></div>
                </motion.div>
            )}

            {/* Profile Card - Glassmorphism */}
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className={`
          relative px-5 py-3 rounded-xl glass transition-all duration-300
          ${isCurrentTurn ? 'ring-2 ring-[#d4af37] shadow-[0_0_20px_rgba(212,175,55,0.3)]' : 'ring-1 ring-white/10'}
        `}
            >
                {/* Player Info */}
                <div className="flex items-center gap-3">
                    {/* Avatar Circle */}
                    <div className={`
            w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm
            bg-gradient-to-br from-gray-700 to-gray-900 text-white
            ${isCurrentTurn ? 'ring-2 ring-[#d4af37]' : 'ring-1 ring-white/20'}
          `}>
                        {name.charAt(0).toUpperCase()}
                    </div>

                    {/* Name & Card Count */}
                    <div className="flex flex-col">
                        <span className={`text-sm font-semibold tracking-wide ${isCurrentTurn ? 'text-[#d4af37]' : 'text-white'}`}>
                            {name}
                        </span>
                        <span className="text-xs text-gray-400 font-medium">
                            {cardCount} {cardCount === 1 ? 'card' : 'cards'}
                        </span>
                    </div>
                </div>

                {/* Active Turn Indicator */}
                {isCurrentTurn && (
                    <div className="absolute -right-1 -top-1 w-3 h-3 rounded-full bg-[#d4af37] animate-pulse-subtle shadow-lg"></div>
                )}

                {/* UNO Badge */}
                {cardCount === 1 && (
                    <div className="absolute -top-2 -right-2 px-2 py-0.5 bg-gradient-to-r from-red-600 to-red-700 text-white text-[10px] font-bold rounded-full shadow-md animate-pulse-subtle">
                        UNO!
                    </div>
                )}
            </motion.div>
        </div>
    );
};

export default PlayerProfile;
