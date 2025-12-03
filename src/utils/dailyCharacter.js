/**
 * Génère un index basé sur la date du jour (fuseau Paris)
 * Même seed = même perso pour tous les joueurs
 */
export function getTodayCharacterIndex(totalCharacters) {
    const today = new Date().toLocaleDateString('fr-FR', {
        timeZone: 'Europe/Paris'
    });

    const seed = today.split('/').reduce((acc, val) => acc + parseInt(val), 0);
    return seed % totalCharacters;
}