'use client';

import React from 'react';
import { motion } from 'framer-motion';

export type CardColor = 'red' | 'blue' | 'green' | 'yellow' | 'black';
export type CardValue = string | number | 'Skip' | 'Reverse' | 'Draw 2' | 'Wild' | 'Draw 4';

export interface CardProps {
    color: CardColor;
    value: CardValue;
    isBack?: boolean;
    className?: string;
    style?: React.CSSProperties;
    onClick?: () => void;
    playable?: boolean;
    rotate?: number;
    zIndex?: number;
}

const CardIcon = ({ value }: { value: CardValue }) => {
    const isSpecial = ['Skip', 'Reverse', 'Draw 2', 'Wild', 'Draw 4'].includes(value.toString());

    if (!isSpecial) {
        return <span className="card-inner">{value}</span>;
    }

    switch (value) {
        case 'Skip':
            return (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-14 h-14 text-white drop-shadow-md">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="4.93" y1="4.93" x2="19.07" y2="19.07" />
                </svg>
            );
        case 'Reverse':
            return (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-14 h-14 text-white drop-shadow-md">
                    <polyline points="17 1 21 5 17 9" />
                    <path d="M3 11V9a4 4 0 0 1 4-4h14" />
                    <polyline points="7 23 3 19 7 15" />
                    <path d="M21 13v2a4 4 0 0 1-4 4H3" />
                </svg>
            );
        case 'Draw 2':
            return <span className="card-inner">+2</span>;
        case 'Draw 4':
            return <span className="card-inner text-4xl">+4</span>;
        case 'Wild':
            return (
                <div className="grid grid-cols-2 gap-1 w-12 h-12 rotate-45">
                    <div className="bg-[#c0392b] rounded-sm"></div>
                    <div className="bg-[#2980b9] rounded-sm"></div>
                    <div className="bg-[#f39c12] rounded-sm"></div>
                    <div className="bg-[#27ae60] rounded-sm"></div>
                </div>
            );
        default:
            return null;
    }
};

const Card: React.FC<CardProps> = ({
    color,
    value,
    isBack = false,
    className = "",
    style = {},
    onClick,
    playable = false,
    rotate = 0,
    zIndex = 0,
}) => {

    // Smooth, professional animation
    const cardVariants = {
        hidden: { opacity: 0, scale: 0.8, y: 20 },
        visible: {
            opacity: 1,
            scale: 1,
            y: 0,
            transition: { duration: 0.3, ease: [0.4, 0, 0.2, 1] }
        },
        hover: playable ? {
            y: -20,
            scale: 1.08,
            transition: { duration: 0.2, ease: [0.4, 0, 0.2, 1] }
        } : {},
        tap: playable ? { scale: 0.95 } : {},
    };

    if (isBack) {
        return (
            <motion.div
                layout
                initial="hidden"
                animate="visible"
                variants={cardVariants}
                className={`uno-card card-back ${className}`}
                style={{ ...style, rotate, zIndex }}
            />
        );
    }

    return (
        <motion.div
            layout
            initial="hidden"
            animate="visible"
            whileHover={playable ? "hover" : ""}
            whileTap={playable ? "tap" : ""}
            variants={cardVariants}
            className={`
                uno-card ${color}
                ${playable ? 'cursor-pointer hover:shadow-[0_12px_32px_rgba(0,0,0,0.7)]' : 'cursor-default'}
                ${className}
            `}
            style={{ ...style, rotate, zIndex }}
            onClick={playable ? onClick : undefined}
        >
            {/* Center Symbol */}
            <div className="relative z-10">
                <CardIcon value={value} />
            </div>

            {/* Corner Indices */}
            <div className="absolute top-2 left-2.5 text-white font-bold text-base leading-none drop-shadow-md">
                {typeof value === 'string' && value.startsWith('Draw') ? '+' : value === 'Wild' ? 'W' : value.toString().charAt(0)}
            </div>
            <div className="absolute bottom-2 right-2.5 text-white font-bold text-base leading-none drop-shadow-md rotate-180">
                {typeof value === 'string' && value.startsWith('Draw') ? '+' : value === 'Wild' ? 'W' : value.toString().charAt(0)}
            </div>

            {/* Subtle gloss */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-black/10 pointer-events-none rounded-xl"></div>
        </motion.div>
    );
};

export default Card;
