'use client';

import React from 'react';
import Card from './Card';
import { CardModel } from '../lib/game-logic';

interface HandProps {
    cards: CardModel[];
    isPlayer?: boolean;
    onCardClick?: (card: CardModel) => void;
    isTurn?: boolean;
}

const Hand: React.FC<HandProps> = ({ cards, isPlayer = false, onCardClick, isTurn = false }) => {
    return (
        <div className={`relative flex items-center justify-center w-full ${isPlayer ? 'h-64' : 'h-32'}`}>
            {cards.map((card, idx) => {
                const total = cards.length;

                // Calculate angle for arc
                const spreadAngle = total > 10 ? 90 : total * 6; // Max 90 degree spread
                const startAngle = -spreadAngle / 2;
                const step = total > 1 ? spreadAngle / (total - 1) : 0;
                const currentAngle = startAngle + idx * step;

                // Trignometry for circular arc
                const radius = isPlayer ? 400 : 200; // Player hand is flatter/wider
                const radian = (currentAngle * Math.PI) / 180;
                const x = Math.sin(radian) * radius;
                const y = Math.cos(radian) * radius - radius;

                return (
                    <div
                        key={card.id || idx}
                        className={`absolute transition-all duration-200 ease-out origin-bottom ${isPlayer && isTurn ? 'hover:-translate-y-6 hover:scale-105 hover:z-50 cursor-pointer' : ''}`}
                        style={{
                            transform: `translateX(${x}px) translateY(${y}px) rotate(${currentAngle}deg)`,
                            zIndex: idx,
                        }}
                        onClick={isPlayer && onCardClick ? () => onCardClick(card) : undefined}
                    >
                        <Card
                            color={card.color}
                            value={card.value}
                            isBack={!isPlayer}
                            playable={isPlayer && isTurn}
                            className={isPlayer ? '' : 'opacity-90'}
                        />
                    </div>
                );
            })}
        </div>
    );
};

export default Hand;
