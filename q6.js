
let sentence = prompt("Enter a sentence:");

let characters = 0;
let vowels = 0;
let consonants = 0;
let spaces = 0;

let reverse = "";
let longestWord = "";
let currentWord = "";

// Count characters, vowels, consonants and spaces
for (let i = 0; i < sentence.length; i++) {

    let ch = sentence[i];

    if (ch === " ") {
        spaces++;
    }
    else {
        characters++;

        if (ch === 'a' || ch === 'e' || ch === 'i' ||
            ch === 'o' || ch === 'u' ||
            ch === 'A' || ch === 'E' || ch === 'I' ||
            ch === 'O' || ch === 'U') {

            vowels++;
        }
        else if ((ch >= 'a' && ch <= 'z') ||
                 (ch >= 'A' && ch <= 'Z')) {

            consonants++;
        }
    }
}

// Reverse the sentence
for (let i = sentence.length - 1; i >= 0; i--) {
    reverse = reverse + sentence[i];
}

// Find the longest word
for (let i = 0; i <= sentence.length; i++) {

    if (sentence[i] === " " || i === sentence.length) {

        if (currentWord.length > longestWord.length) {
            longestWord = currentWord;
        }

        currentWord = "";
    }
    else {
        currentWord = currentWord + sentence[i];
    }
}

// Display output
console.log("Total characters: " + characters);
console.log("Number of vowels: " + vowels);
console.log("Number of consonants: " + consonants);
console.log("Number of spaces: " + spaces);
console.log("Reverse sentence: " + reverse);
console.log("Longest word: " + longestWord);
