// function saluta() {
//   return "Ciao";
// }

// Se nel corpo della funzione c'è una sola riga che è anche il return, possiamo omettere le graffe e la parola return - return implicito
// const saluta = (nome) => "Ciao " + nome;
//
// console.log(saluta("Gennaro"));
//
// function isPari(num) {
//   return num % 2 === 0;
// }

// const isPari = (num) => num % 2 === 0;
//
// const result = isPari(2);

function contaMaggiori(arr, limite) {
  let count = 0;
  for (let i = 0; i < arr.length; i++) {
    const curNum = arr[i];
    if (curNum > limite) {
      count++;
    }
  }
  return count;
}

const numeri = [2, 8, 5, 12, 7, 1];
console.log(contaMaggiori(numeri, 6)); // 3
