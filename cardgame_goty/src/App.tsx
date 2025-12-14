import { useState } from 'react';
import './App.css';
import { createDeck, type Card } from './utils/deck';
import { StartScreen } from './components/StartScreen';
import { GameScreen } from './components/GameScreen';
import { ResultScreen } from './components/ResultScreen';

type Screen = 'start' | 'game' | 'result';

export default function App() {
    const [screen, setScreen] = useState<Screen>('start');
    const [playerName, setPlayerName] = useState('');

    const [playerDeck, setPlayerDeck] = useState<Card[]>([]);
    const [computerDeck, setComputerDeck] = useState<Card[]>([]);

    const [round, setRound] = useState(0);
    const [playerWins, setPlayerWins] = useState(0);
    const [computerWins, setComputerWins] = useState(0);

    function startGame() {
        const deck = createDeck();
        setPlayerDeck(deck.slice(0, 26));
        setComputerDeck(deck.slice(26));
        setRound(0);
        setPlayerWins(0);
        setComputerWins(0);
        setScreen('game');
    }

    function nextRound() {
        const playerCard = playerDeck[round];
        const computerCard = computerDeck[round];

        if (playerCard.value > computerCard.value) setPlayerWins(w => w + 1);
        else if (computerCard.value > playerCard.value) setComputerWins(w => w + 1);

        if (round === 25) setScreen('result');
        else setRound(r => r + 1);
    }

    if (screen === 'start') return (
        <StartScreen playerName={playerName} setPlayerName={setPlayerName} startGame={startGame} />
    );

    if (screen === 'game') return (
        <GameScreen
            round={round}
            playerName={playerName}
            playerCard={playerDeck[round]}
            computerCard={computerDeck[round]}
            nextRound={nextRound}
        />
    );

    return (
        <ResultScreen
            playerWins={playerWins}
            computerWins={computerWins}
            startGame={startGame}
        />
    );
}
