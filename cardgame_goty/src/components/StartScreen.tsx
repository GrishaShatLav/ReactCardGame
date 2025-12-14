import React from 'react';

type Props = {
    playerName: string;
    setPlayerName: (name: string) => void;
    startGame: () => void;
};

export const StartScreen: React.FC<Props> = ({ playerName, setPlayerName, startGame }) => {
    return (
        <div>
            <h2>War Card Game</h2>
            <input
                placeholder="Your name"
                value={playerName}
                onChange={e => setPlayerName(e.target.value)}
            />
            <button onClick={startGame}>Start</button>
        </div>
    );
};
