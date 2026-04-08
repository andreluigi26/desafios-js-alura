//1. Boas-vindas personalizadas
// Crie uma variável chamada nome e atribua seu nome completo. Depois, use console.log() para exibir a mensagem: "Olá, [nome]! Seja bem-vindo(a) ao curso de JavaScript!"

nome = "Andre Luigi";

console.log("Olá, " + nome + "! Seja bem-vindo(a) ao curso de JavaScript!");

//2. Cálculo de idade
//Crie duas variáveis: anoAtual e anoNascimento. Calcule a idade da pessoa subtraindo os valores e exiba no console: "Você tem [idade] anos."

anoAtual = 2026;
anoNascimento = 1999;

let idade = anoAtual - anoNascimento;

console.log("Você tem " + idade + " anos.");

//3. Mensagem de localização
//Crie três variáveis com os dados da sua localização: cidade, estado e pais. Em seguida, mostre no console: "Você está em Cidade - Estado, País."

let cidade = "São Paulo";
let estado = "SP";
let pais = "Brasil";

console.log("Você está em " + cidade + " - " + estado + ", " + pais + ".");

//4. Tipo da variável:
//Crie uma variável chamada temCarteira com valor true ou false. Use console.log(typeof temCarteira) para mostrar o tipo dessa variável.

let temCarteira = true;

console.log(typeof temCarteira);

//5. Simulação bancária simples:
//Crie uma variável saldo iniciando com 0. Depois, simule um depósito de 200 e um saque de 50. Mostre o saldo final no console com uma frase explicando.

let saldo = 0;
let deposito = 200;
let saque = 50;

let saldoAtual = saldo + deposito - saque;

console.log("O saldo final é: " + saldoAtual + " reais. Você fez um depósito de " + deposito + " reais e um saque de " + saque + " reais.");

//6. Média de notas:
//Crie variáveis para três disciplinas: matematica, portugues e ciencias, contendo suas respectivas notas. Calcule e mostre a média final com uma mensagem.

let matematica = 8;
let portugues = 7;
let ciencias = 9;

let media = (matematica + portugues + ciencias) / 3;
console.log("A média final é: " + media);

//7. Reajuste de salário:
//Crie uma variável chamada salario com valor 3000. Calcule um aumento de 10% e mostre o novo salário com uma frase explicando o motivo.

let salario = 3000;
let aumento = salario * 0.10;
let novoSalario = salario + aumento;

console.log("O novo salário é: " + novoSalario + " reais. Você recebeu um aumento de 10% devido ao seu excelente desempenho no trabalho.");

//8. Contador de cliques:
//Simule um contador de cliques em um botão. Crie uma variável cliques = 0 e incremente 1 a cada "simulação de clique". Mostre o total após 3 simulações.

let cliques = 0;
cliques++;
cliques++;
cliques++;

console.log("Total de cliques: " + cliques);

//9. Constantes não podem ser alteradas
//Crie uma constante chamada PI com o valor 3.14. Tente alterar seu valor e observe o erro gerado. Depois, explique por que isso acontece.

const PI = 3.14;

// PI = 3.14159; // Isso gerará um erro porque constantes não podem ser reatribuídas. O valor de PI permanece 3.14 durante toda a execução do programa, garantindo que ele seja imutável e confiável para cálculos matemáticos.

console.log("PI é uma constante e não pode ser alterada: " + PI); 

//10. Concatenando tipos diferentes
//Crie uma variável mensagem contendo uma string e outra numero contendo um número. Junte as duas em uma terceira variável e exiba o resultado e o tipo final no console usando typeof.

let mensagem = "O número é: ";
let numero = 42;
let resultado = mensagem + numero;
console.log(resultado);
console.log("O tipo da variável resultado é: " + typeof resultado); // O tipo será string, pois a concatenação de uma string com um número resulta em uma string.   