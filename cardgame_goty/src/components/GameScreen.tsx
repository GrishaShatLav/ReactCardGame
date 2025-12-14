import React from 'react';
import {type Card, formatValue } from '../utils/deck';

type Props = {
    round: number;
    playerName: string;
    playerCard: Card;
    computerCard: Card;
    nextRound: () => void;
};

export const GameScreen: React.FC<Props> = ({
                                                round,
                                                playerName,
                                                playerCard,
                                                computerCard,
                                                nextRound,
                                            }) => {
    return (
        <div>
            <h3>Round {round + 1}</h3>
            <p>
                {playerName || 'Player'}: {formatValue(playerCard.value)} {playerCard.suit}
            </p>
            <p>
                Computer: {formatValue(computerCard.value)} {computerCard.suit}
            </p>
            <button onClick={nextRound}>Next</button>
        </div>
    );
};
