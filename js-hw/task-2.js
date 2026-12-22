/*
    Інвертувати рядок:
    "JavaScript" → "tpircSavaJ".
*/

const word = "JavaScript";

// Рядок -> масив символів -> розворот -> знову рядок
const reversed = word.split("").reverse().join("");

console.log(reversed); // "tpircSavaJ"