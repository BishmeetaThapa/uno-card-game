export type CardColor = 'red' | 'blue' | 'green' | 'yellow' | 'black';
export type CardValue = string | number | 'Skip' | 'Reverse' | 'Draw 2' | 'Wild' | 'Draw 4';

export interface CardModel {
    id: string; // Unique ID for React keys
    color: CardColor;
    value: CardValue;
}

export type GameDirection = 1 | -1; // 1 = Clockwise, -1 = Counter-Clockwise

// Constants
const COLORS: CardColor[] = ['red', 'blue', 'green', 'yellow'];
const VALUES: CardValue[] = [
    '0', '1', '2', '3', '4', '5', '6', '7', '8', '9',
    'Skip', 'Reverse', 'Draw 2'
];

export const createDeck = (): CardModel[] => {
    let deck: CardModel[] = [];

    // Number cards & Action cards
    COLORS.forEach((color) => {
        // One '0'
        deck.push({ id: `${color}-0`, color, value: '0' });

        // Two of '1-9', 'Skip', 'Reverse', 'Draw 2'
        for (let i = 0; i < 2; i++) {
            VALUES.slice(1).forEach((value) => {
                deck.push({ id: `${color}-${value}-${i}`, color, value });
            });
        }
    });

    // Wild Cards & Wild Draw 4
    for (let i = 0; i < 4; i++) {
        deck.push({ id: `wild-${i}`, color: 'black', value: 'Wild' });
        deck.push({ id: `wild-draw4-${i}`, color: 'black', value: 'Draw 4' });
    }

    return shuffleDeck(deck);
};

export const shuffleDeck = (deck: CardModel[]): CardModel[] => {
    const newDeck = [...deck];
    for (let i = newDeck.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newDeck[i], newDeck[j]] = [newDeck[j], newDeck[i]];
    }
    return newDeck;
};

export const isValidMove = (card: CardModel, topCard: CardModel, activeColor?: CardColor): boolean => {
    // If card is wild, it's always playable
    if (card.color === 'black') return true;

    // If a wild was played, match the declared color
    if (topCard.color === 'black') {
        if (activeColor) return card.color === activeColor;
        return true; // Should ideally have an active color set
    }

    // Otherwise, match color or value
    return card.color === topCard.color || card.value === topCard.value;
};


export const calculateNextPlayer = (currentIndex: number, direction: GameDirection, playerCount: number): number => {
    let nextIndex = currentIndex + direction;
    if (nextIndex >= playerCount) nextIndex = 0;
    if (nextIndex < 0) nextIndex = playerCount - 1;
    return nextIndex;
};

export const getSmartMove = (hand: CardModel[], topCard: CardModel, activeColor?: CardColor): CardModel | null => {
    const validMoves = hand.filter(c => isValidMove(c, topCard, activeColor));
    if (validMoves.length === 0) return null;

    // 1. Separate moves into categories
    const numberCards = validMoves.filter(c => !isNaN(Number(c.value)));
    const actionCards = validMoves.filter(c => ['Skip', 'Reverse', 'Draw 2'].includes(c.value.toString()));
    const wildCards = validMoves.filter(c => c.color === 'black');

    // 2. Logic:
    // - If hand size is small, prioritize action/wild cards to finish fast.
    // - Otherwise, save action/wild cards and use number cards.

    if (hand.length <= 3) {
        // Near end: Use strongest cards first (+4, +2, etc)
        const priority = ['Draw 4', 'Draw 2', 'Wild', 'Skip', 'Reverse'];
        const sorted = [...validMoves].sort((a, b) => {
            const indexA = priority.indexOf(a.value.toString());
            const indexB = priority.indexOf(b.value.toString());
            return (indexA === -1 ? 99 : indexA) - (indexB === -1 ? 99 : indexB);
        });
        return sorted[0];
    } else {
        // Early/Mid game: Use number cards first to keep options open
        if (numberCards.length > 0) return numberCards[Math.floor(Math.random() * numberCards.length)];
        if (actionCards.length > 0) return actionCards[Math.floor(Math.random() * actionCards.length)];
        return wildCards[0];
    }
};

export const getBestColor = (hand: CardModel[]): CardColor => {
    const counts: Record<CardColor, number> = { red: 0, blue: 0, green: 0, yellow: 0, black: 0 };
    hand.forEach(c => {
        if (c.color !== 'black') counts[c.color]++;
    });

    let bestColor: CardColor = 'red';
    let maxCount = -1;

    (['red', 'blue', 'green', 'yellow'] as CardColor[]).forEach(color => {
        if (counts[color] > maxCount) {
            maxCount = counts[color];
            bestColor = color;
        }
    });

    return bestColor;
};

