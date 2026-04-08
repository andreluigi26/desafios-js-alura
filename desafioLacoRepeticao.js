// contar quantos numeros pares e quantos numero impares nos temos de 0 e 100.

let totalNumeroPares = 0;
let totalNumeroImpares = 0;

// lacos de repeticao

for (let i = 0; i <= 100; i++) {
    if (i % 2 === 0) {
        totalNumeroPares++;
    } else {
        totalNumeroImpares++;
    }
}

console.log("Total de números pares: " , totalNumeroPares);
console.log("Total de números ímpares: " , totalNumeroImpares);