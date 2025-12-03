import {useState, useEffect, useRef} from 'react';

function SearchBar({characters, guesses, onSelectCharacter}) {
    const [searchTerm, setSearchTerm] = useState('');
    const [isOpen, setIsOpen] = useState(false);
    const [filteredCharacters, setFilteredCharacters] = useState([]);

    const dropdownRef = useRef(null);

    const guessedIds = guesses.map(guess => guess.character.id);

    useEffect(() => {
        if (searchTerm.trim() === '') {
            setFilteredCharacters([]);
            setIsOpen(false);
            return;
        }

        const filtered = characters.filter(char => {
            if (guessedIds.includes(char.id)) return false;

            return char.name.toLowerCase().startsWith(searchTerm.toLowerCase());
        });

        setFilteredCharacters(filtered);
        setIsOpen(filtered.length > 0);
    }, [searchTerm, characters, guessedIds]);

    useEffect(() => {
        function handleClickOutside(event) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        }

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    // Gestion de la sélection d'un personnage
    const handleSelectCharacter = (character) => {
        onSelectCharacter(character);
        setSearchTerm('');
        setIsOpen(false);
    };

    return (
        <div className="relative w-full" ref={dropdownRef}>
            {/* Input de recherche */}
            <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Rechercher un personnage..."
                className="w-full px-4 py-3 bg-gray-800 text-white rounded-lg
                   border-2 border-gray-700 focus:border-blue-500
                   focus:outline-none transition-colors"
            />

            {/* Dropdown des résultats */}
            {isOpen && filteredCharacters.length > 0 && (
                <div className="absolute z-10 w-full mt-2 bg-gray-800 border-2
                        border-gray-700 rounded-lg shadow-xl max-h-60 overflow-y-auto">
                    {filteredCharacters.map((character) => (
                        <button
                            key={character.id}
                            onClick={() => handleSelectCharacter(character)}
                            className="w-full px-4 py-3 text-left hover:bg-gray-700
                         transition-colors flex items-center gap-3
                         border-b border-gray-700 last:border-b-0"
                        >
                            {/* Icône placeholder (tu pourras ajouter des vraies icônes plus tard) */}
                            <div className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center text-sm">
                                {character.name.charAt(0)}
                            </div>

                            {/* Nom du personnage */}
                            <span className="text-white">{character.name}</span>
                        </button>
                    ))}
                </div>
            )}

            {/* Message si aucun résultat */}
            {isOpen && searchTerm.trim() !== '' && filteredCharacters.length === 0 && (
                <div className="absolute z-10 w-full mt-2 bg-gray-800 border-2
                        border-gray-700 rounded-lg shadow-xl p-4 text-center text-gray-400">
                    Aucun personnage trouvé
                </div>
            )}
        </div>
    );
}

export default SearchBar;