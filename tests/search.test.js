import assert from 'node:assert/strict';
import { filterWords, SEARCH_MODES } from '../resources/js/services/searchService.js';
import { WORDS } from '../resources/js/data/words.js';

console.log('==============================================');
console.log('🧪 RUNNING COMPREHENSIVE DATASET & SEARCH TESTS (PHASE 2.1)');
console.log('==============================================');

// Test 1: Total and Unique Word Count
console.log(`Total words loaded: ${WORDS.length}`);
assert.ok(WORDS.length > 500, `Word count (${WORDS.length}) should be expanded beyond 500`);

const uniqueWords = new Set(WORDS);
assert.equal(uniqueWords.size, WORDS.length, 'There must be NO duplicate entries in words.js');

// Test 2: Formatting & Normalization
const invalidFormatWords = WORDS.filter(w => !/^[a-z]+$/.test(w));
assert.deepEqual(invalidFormatWords, [], 'All words must be lowercase a-z with no spaces or punctuation');

// Test 3: Complete A-Z Letter Distribution
const alphabet = 'abcdefghijklmnopqrstuvwxyz'.split('');
const letterSummary = {};
const missingLetters = [];

alphabet.forEach(letter => {
    const matches = WORDS.filter(w => w.startsWith(letter));
    letterSummary[letter.toUpperCase()] = matches.length;
    if (matches.length === 0) {
        missingLetters.push(letter.toUpperCase());
    }
});

console.log('\n--- DISTRIBUSI HURUF AWALAN (A-Z) ---');
console.table(letterSummary);
assert.deepEqual(missingLetters, [], `Every letter A-Z must have at least 1 word! Missing: ${missingLetters.join(', ')}`);

// Test 4: Explicit Phase 2.1 Requirements
console.log('\n--- VERIFIKASI KHUSUS PHASE 2.1 (GAME-ACCEPTED) ---');

// 4a. NTT & NTB in AWALAN "nt"
const ntMatches = filterWords('nt', SEARCH_MODES.AWALAN, WORDS);
console.log('AWALAN "nt":', ntMatches);
assert.ok(ntMatches.includes('ntt'), 'Must include "ntt" for prefix "nt"');
assert.ok(ntMatches.includes('ntb'), 'Must include "ntb" for prefix "nt"');

// 4b. Qatar in AWALAN "qa"
const qaMatches = filterWords('qa', SEARCH_MODES.AWALAN, WORDS);
console.log('AWALAN "qa":', qaMatches);
assert.ok(qaMatches.includes('qatar'), 'Must include "qatar" for prefix "qa"');

// 4c. Zambia & Zimbabwe in AWALAN "z"
const zMatches = filterWords('z', SEARCH_MODES.AWALAN, WORDS);
console.log('AWALAN "z":', zMatches);
assert.ok(zMatches.includes('zambia'), 'Must include "zambia" for prefix "z"');
assert.ok(zMatches.includes('zimbabwe'), 'Must include "zimbabwe" for prefix "z"');

// 4d. Yaman in AWALAN "ya"
const yaMatches = filterWords('ya', SEARCH_MODES.AWALAN, WORDS);
console.log('AWALAN "ya":', yaMatches);
assert.ok(yaMatches.includes('yaman'), 'Must include "yaman" for prefix "ya"');

// 4e. Siprus in AWALAN "si"
const siMatches = filterWords('si', SEARCH_MODES.AWALAN, WORDS);
console.log('AWALAN "si":', siMatches);
assert.ok(siMatches.includes('siprus'), 'Must include "siprus" for prefix "si"');

// Test 5: Rare Prefixes
const testPrefixes = [
    { prefix: 'xe', min: 5 },
    { prefix: 'ia', min: 2 },
    { prefix: 'io', min: 2 },
    { prefix: 'ok', min: 3 },
    { prefix: 'sme', min: 2 },
    { prefix: 'nt', min: 2 }
];

console.log('\n--- PENGUJIAN AWALAN LANGKA ---');
testPrefixes.forEach(({ prefix, min }) => {
    const matches = filterWords(prefix, SEARCH_MODES.AWALAN, WORDS);
    console.log(`Awalan "${prefix}": ${matches.length} kata ditemukan (${matches.slice(0, 4).join(', ')}...)`);
    assert.ok(matches.length >= min, `Prefix "${prefix}" should return at least ${min} words`);
    assert.ok(matches.every(w => w.startsWith(prefix)), `All matches for "${prefix}" must strictly start with "${prefix}"`);
});

// Test 6: Strategic Suffixes
const testSuffixes = [
    { suffix: 'isme', min: 10 },
    { suffix: 'logi', min: 15 },
    { suffix: 'fobia', min: 3 },
    { suffix: 'filia', min: 2 },
    { suffix: 'osis', min: 4 },
    { suffix: 'itis', min: 6 },
    { suffix: 'emia', min: 3 },
    { suffix: 'ks', min: 3 },
    { suffix: 'u', min: 3 },
    { suffix: 'o', min: 2 }
];

console.log('\n--- PENGUJIAN AKHIRAN STRATEGIS ---');
testSuffixes.forEach(({ suffix, min }) => {
    const matches = filterWords(suffix, SEARCH_MODES.AKHIRAN, WORDS);
    console.log(`Akhiran "-${suffix}": ${matches.length} kata ditemukan (${matches.slice(0, 4).join(', ')}...)`);
    assert.ok(matches.length >= min, `Suffix "-${suffix}" should return at least ${min} words`);
    assert.ok(matches.every(w => w.endsWith(suffix)), `All matches for "-${suffix}" must strictly end with "${suffix}"`);
});

// Test 7: Case Insensitivity & Empty Search
assert.equal(
    filterWords('XENON', SEARCH_MODES.AWALAN, WORDS).length,
    filterWords('xenon', SEARCH_MODES.AWALAN, WORDS).length,
    'Search must be case-insensitive'
);
assert.deepEqual(filterWords('', SEARCH_MODES.AWALAN, WORDS), []);
assert.deepEqual(filterWords('   ', SEARCH_MODES.AKHIRAN, WORDS), []);

// Test 8: Strict No-Middle-Matching
const awalanIa = filterWords('ia', SEARCH_MODES.AWALAN, WORDS);
assert.ok(awalanIa.includes('ialah'), 'Should include "ialah"');
assert.ok(!awalanIa.includes('biologi'), 'Should NEVER match middle "ia" (e.g. biologi)');
assert.ok(!awalanIa.includes('italia'), 'Should NEVER match ending "ia" (e.g. italia)');

const akhiranIa = filterWords('ia', SEARCH_MODES.AKHIRAN, WORDS);
assert.ok(akhiranIa.includes('aleksitimia'), 'Should include "aleksitimia"');
assert.ok(akhiranIa.includes('italia'), 'Should include "italia"');
assert.ok(!akhiranIa.includes('biologi'), 'Should NEVER match word not ending in "ia"');

console.log('\n✅ SEMUA PENGUJIAN PHASE 2.1 BERHASIL 100%!');
