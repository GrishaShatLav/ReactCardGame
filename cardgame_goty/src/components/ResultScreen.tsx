import React from 'react';

type Props = {
    playerWins: number;
    computerWins: number;
    startGame: () => void;
};

export const ResultScreen: React.FC<Props> = ({ playerWins, computerWins, startGame }) => {
    const result = playerWins > computerWins ? 'win' : 'lose';
    return (
        <div>
            <h1>{result}</h1>
            <p>{playerWins} - {computerWins}</p>
            <button onClick={startGame}>Play again</button>
        </div>
    );
};
