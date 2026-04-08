//1. Verificação de maioridade
//Crie uma variável idade.
//Exiba no console o resultado da expressão que verifica se a idade é maior ou igual a 18.
const idade = 10;
const maiorDeIdade = idade >= 18;

console.log("A pessoa é maior de idade? ", maiorDeIdade); // false

//2. Situação do aluno
//Crie duas variáveis com notas de um aluno.
//Calcule a média e exiba no console o resultado da expressão que verifica se a média é maior ou igual a 7.
const nota1 = 8;
const nota2 = 6;
const media = (nota1 + nota2) / 2;
const aprovado = media >= 7;

console.log("O aluno foi aprovado? ", aprovado); // true

//3. Simulação de troco
//Crie uma variável valorCompra com 35.90 e valorPago com 50. Calcule e mostre o troco a ser devolvido.

let valorCompra = 35.90; // valor da compra
let valorPago = 50; // valor pago pelo cliente

let troco = valorPago - valorCompra; // cálculo do troco

console.log("Valor da compra: R$ " + valorCompra);
console.log("Valor pago: R$ " + valorPago);
console.log("Troco a ser devolvido: R$ " + troco);

//4. Validação de senha
//Crie duas variáveis com senhas digitadas em momentos diferentes.
//Exiba no console o resultado da comparação que verifica se as senhas são iguais.

const senha1 = "minhaSenha123";
const senha2 = "minhaSenha123";

const senhasIguais = senha1 === senha2;

console.log("As senhas são iguais? ", senhasIguais); // true

//5. Controle de faltas
//Crie as variáveis totalAulas e faltas.
//Calcule o limite de faltas permitido (25% do total) e exiba no console o resultado da expressão que verifica se as faltas ultrapassam esse limite.

let totalAulas = 40;
let faltas = 12;

let limiteFaltas = totalAulas * 0.25; // cálculo do limite de faltas permitido

console.log(faltas > limiteFaltas); // true

//6. Verificação de login
//Crie duas variáveis booleanas: temLogin e temSenha.
//Exiba no console o resultado da expressão lógica que verifica se ambas são verdadeiras.

let temLogin = true;
let temSenha = false;

console.log(temLogin && temSenha); // false

//7. Valor negado
//Crie uma variável booleana chamada disponível. Mostre seu valor negado no console, ou seja, se estiver disponível, exiba que não está, e vice-versa.

let disponivel = true;
console.log("Disponível? ", + !disponivel); // false

//8. Condições compostas
//Crie duas variáveis numéricas.
//Exiba no console o resultado da expressão que verifica se:
//os dois números são pares e
//os dois números são iguais.

let numero1 = 4;
let numero2 = 4;

console.log(numero1 % 2 === 0 && numero2 % 2 === 0 && numero1 === numero2); // true

//9. Calculadora de porcentagem
//Calcule quanto é 15% de 120 usando operadores matemáticos. Mostre a frase: "15% de 120 é igual a X."

let total = 120;
let porcentagem = total * 0.15; // cálculo de 15% de 120
console.log("15% de 120 é igual a " + porcentagem)

//10. Ordem de operações
//Escreva a expressão 2 + 3 * 5. Mostre o resultado e explique por que a multiplicação foi feita antes da soma.

let resultado = 2 + 3 * 5; 

console.log("O resultado de 2 + 3 * 5 é: " + resultado); // 17