import { useState, useEffect } from 'react';
import { getTodayCharacterIndex } from './utils/dailyCharacter';
import { getTodayProgress, saveProgress } from './utils/storage';
import SearchBar from './components/SearchBar';
import { compareCharacters } from './utils/compareCharacters';

function App() {
    const [characters, setCharacters] = useState([]);
    const [targetCharacter, setTargetCharacter] = useState(null);
    const [guesses, setGuesses] = useState([]);
    const [isWon, setIsWon] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const loadGame = async () => {
            try {
                const response = await fetch('/data/characters.json');
                if (!response.ok) throw new Error('Impossible de charger les personnages');

                const data = await response.json();
                setCharacters(data.characters);

                const todayIndex = getTodayCharacterIndex(data.characters.length);
                setTargetCharacter(data.characters[todayIndex]);

                const savedProgress = getTodayProgress();
                if (savedProgress) {
                    setGuesses(savedProgress.guesses);
                    setIsWon(savedProgress.isWon);
                }

                setIsLoading(false);
            } catch (err) {
                setError(err.message);
                setIsLoading(false);
            }
        };

        loadGame();
    }, []);

    useEffect(() => {
        if (guesses.length > 0) {
            saveProgress(guesses, isWon);
        }
    }, [guesses, isWon]);

    if (isLoading) {
        return (
            <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">
                <p className="text-xl">Chargement...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">
                <div className="text-center">
                    <p className="text-xl text-red-500 mb-4">Erreur</p>
                    <p className="text-gray-400">{error}</p>
                </div>
            </div>
        );
    }

    const handleSelectCharacter = (character) => {
        const comparisonResults = compareCharacters(character, targetCharacter);

        const newGuess = {
            character,
            results: comparisonResults
        };

        const updatedGuesses = [...guesses, newGuess];
        setGuesses(updatedGuesses);

        if (character.id === targetCharacter.id) {
            setIsWon(true);
        }
    };

    return (
        <div className="min-h-screen bg-gray-900 text-white">
            <div className="container mx-auto px-4 py-8 max-w-4xl">
                {/* Header */}
                <header className="text-center mb-8">
                    <h1 className="text-4xl font-bold mb-2">TBATE-LDLE</h1>
                    <p className="text-gray-400">Devine le personnage du jour</p>
                </header>

                <SearchBar
                    characters={characters}
                    guesses={guesses}
                    onSelectCharacter={handleSelectCharacter}
                />

                {/* GuessHistory - TODO */}
                <div className="mb-8">
                    <p className="text-center text-gray-500">[GuessHistory à créer]</p>
                </div>

                {/* VictoryModal - TODO */}
                {isWon && (
                    <p className="text-center text-green-500">[VictoryModal à créer]</p>
                )}

                {/* Debug info (à retirer plus tard) */}
                <div className="mt-8 p-4 bg-gray-800 rounded text-xs">
                    <p>Debug:</p>
                    <p>Personnages chargés: {characters.length}</p>
                    <p>Perso du jour: {targetCharacter?.name}</p>
                    <p>Essais: {guesses.length}</p>
                </div>
            </div>
        </div>
    );
}

export default App;