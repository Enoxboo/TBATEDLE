/**
 * Compare deux personnages et retourne le statut pour chaque catégorie
 * @returns {Object} - { gender: 'correct'|'wrong', elements: 'correct'|'partial'|'wrong', ... }
 */
export function compareCharacters(guess, target) {
    return {
        gender: guess.gender === target.gender ? 'correct' : 'wrong',
        elements: compareArrays(guess.elements, target.elements),
        race: guess.race === target.race ? 'correct' : 'wrong',
        affiliations: compareArrays(guess.affiliations, target.affiliations),
        mana_core: compareManaCore(guess.mana_core, target.mana_core),
        first_chapter: compareChapter(guess.first_chapter, target.first_chapter)
    };
}

function compareArrays(guessArray, targetArray) {
    const guessSet = new Set(guessArray);
    const targetSet = new Set(targetArray);

    if (guessSet.size === targetSet.size &&
        [...guessSet].every(item => targetSet.has(item))) {
        return 'correct';
    }

    const hasMatch = [...guessSet].some(item => targetSet.has(item));
    return hasMatch ? 'partial' : 'wrong';
}

function compareManaCore(guessCore, targetCore) {
    const order = ["Noir", "Rouge", "Orange", "Jaune", "Argent", "Blanc"];
    const guessIndex = order.indexOf(guessCore);
    const targetIndex = order.indexOf(targetCore);

    if (guessIndex === targetIndex) return 'correct';
    return guessIndex < targetIndex ? 'lower' : 'higher';
}

function compareChapter(guessChapter, targetChapter) {
    if (guessChapter === targetChapter) return 'correct';
    return guessChapter < targetChapter ? 'lower' : 'higher';
}