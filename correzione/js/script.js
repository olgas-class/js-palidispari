/**
 * FUNCTIONS
 * pane
 */

// presa una parola, ritorna la parola al contrario
// param: word
// return: string
function invertWord(word) {
  let reverseWord = "";
  for (let i = word.length - 1; i >= 0; i--) {
    const letter = word[i];
    reverseWord = reverseWord + letter;
  }
  return reverseWord;
}

// param: word
// return: boolean
// function isPalindrome(word) {
//   // let reverseWord = invertWord(word);
//   return invertWord(word) === word;
// }

const isPalindrom = (word) => invertWord(word) === word;

// function generateRandomNumber(max) {
//   return Math.floor(Math.random() * max) + 1;
// }

const generateRandomNumber = (max) => Math.floor(Math.random() * max) + 1;

function pariDispari(num) {
  let result = "dispari";
  if (num % 2 === 0) {
    result = "pari";
  }
  return result;
}

function toCapitalize(word) {
  // prendere la prima lettera e trasformarla in maiuscola
  const firstLetter = word[0].toUpperCase();
  // sostituire la prima lettera della parola
  const restOfString = word.slice(1).toLowerCase();
  const newWord = firstLetter + restOfString;
  // ritornare la prola risultante
  return newWord;
}

function toCapitalizeFrase(frase) {
  const array = frase.split(" ");
  const resutArray = [];
  for (let i = 0; i < array.length; i++) {
    const curWord = array[i];
    const curWordCap = toCapitalize(curWord);
    resutArray.push(curWordCap);
  }
  const result = resutArray.join(" ");
  return result;
}

/**
 * MAIN CODE
 */
// Palindroma
// const parola = "anna";
// const risposta = isPalindrome(parola);
// console.log(risposta);

/**
 * L’utente sceglie pari o dispari e inserisce un numero da 1 a 5.
Generiamo un numero random (sempre da 1 a 5) per il computer (usando una funzione).
Sommiamo i due numeri
Stabiliamo se la somma dei due numeri è pari o dispari (usando una funzione)
Dichiariamo chi ha vinto.
 * 
 */

// const sceltaUtente = "pari";
// const numUtente = 3;
// const numComputer = generateRandomNumber(5);
// const somma = numUtente + numComputer;
// const risultato = pariDispari(somma);
//
// let messaggio = "";
// if (sceltaUtente === risultato) {
//   messaggio = "Hai vinto!";
// } else {
//   messaggio = "Hai perso :(";
// }
//
// console.log(messaggio);

// const stringa = "pippo studia sviluppo web";
// const risultato = toCapitalizeFrase(stringa);
// console.log(risultato);
