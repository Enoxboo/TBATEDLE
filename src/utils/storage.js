const STORAGE_KEY = 'tbate-ldle-progress';

export function getTodayProgress() {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return null;

    const data = JSON.parse(stored);
    const today = new Date().toLocaleDateString('fr-FR', { timeZone: 'Europe/Paris' });

    if (data.date !== today) {
        localStorage.removeItem(STORAGE_KEY);
        return null;
    }

    return data;
}

export function saveProgress(guesses, isWon) {
    const today = new Date().toLocaleDateString('fr-FR', { timeZone: 'Europe/Paris' });
    const data = {
        date: today,
        guesses,
        isWon
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}