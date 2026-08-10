/**
 * Search Service for Sambung Kata
 * Pure functions for searching prefix (AWALAN) and suffix (AKHIRAN).
 */

export const SEARCH_MODES = {
    AWALAN: 'AWALAN',
    AKHIRAN: 'AKHIRAN'
};

/**
 * Filter words strictly by prefix or suffix.
 * 
 * @param {string} rawQuery - The user input search query
 * @param {string} mode - 'AWALAN' or 'AKHIRAN'
 * @param {string[]} wordList - Array of words
 * @returns {string[]} Filtered matching words
 */
export function filterWords(rawQuery, mode = SEARCH_MODES.AWALAN, wordList = []) {
    if (!rawQuery) {
        return [];
    }

    const query = rawQuery.trim().toLowerCase();
    if (!query) {
        return [];
    }

    if (mode === SEARCH_MODES.AWALAN) {
        return wordList.filter(word => word.toLowerCase().startsWith(query));
    }

    if (mode === SEARCH_MODES.AKHIRAN) {
        return wordList.filter(word => word.toLowerCase().endsWith(query));
    }

    return [];
}
