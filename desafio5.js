//Tente realizar os seguintes exercícios:

//1. Contador de 1 a 10
//Use um for para mostrar no console os números de 1 até 10, um por linha.

for (let contador = 1; contador <= 10; contador++) {
    console.log("Numero atual: " , contador);
}

//2. Soma de 1 a 100
//Some todos os números de 1 a 100. Mostre o resultado no final com uma mensagem explicativa.

let soma = 0;

for (let contador = 1; contador <= 100; contador++) {
    soma += contador;
}

console.log("A soma de 1 a 100 é: " , soma);

//3. Tabuada personalizada
//Peça um número e mostre a tabuada desse número (de 1 a 10) usando um for.

let numeroTabuada = 8;

for (let contador = 1; contador <= 10; contador++) {
    console.log(numeroTabuada + " x " + contador + " = " + (numeroTabuada * contador));
}

//4. Contagem regressiva
//Use while para contar de 10 até 0 no console. Mostre uma mensagem no fim: "Contagem finalizada!".

let contagem = 10;

while (contagem >= 0) {
    console.log("Contagem atual: " , contagem);
    contagem--;
}

console.log("Contagem finalizada!");

//5. Receber números até digitar 0
//Simule a digitação de números usando uma variável numeroDigitado.
//Use um do...while para repetir a execução até que o valor seja 0.
//Conte quantos números diferentes de zero foram digitados e mostre o total no console ao final.

//📌 Observação:
//Considere que o valor de numeroDigitado é alterado manualmente a cada repetição.

let numeroDigitado;
let quantidade = 0;
let repeticoes = 0;

do {
    if (repeticoes === 0) {
        numeroDigitado = 5;
    } else if (repeticoes === 1){
        numeroDigitado = 10;
    }else {
        numeroDigitado = 0;
    }

    if (numeroDigitado !== 0) {
        quantidade++;
    }
    repeticoes++;
} while (numeroDigitado !== 0);

console.log("Quantidade de números diferentes de zero digitados: " , quantidade);

//6. Jogo do número secreto
//Crie uma variável numeroSecreto com valor fixo.
//Simule até 3 tentativas usando um for.
//Em cada tentativa, compare o valor tentado com o número secreto e mostre no console:

//"Acertou!" se for igual
//"Tente novamente" se for diferente
//📌 Observação:
//As tentativas devem ser simuladas por variáveis dentro do laço.

const numeroSecreto = 7;

for (let tentativa = 1; tentativa <= 3; tentativa++) {
    let numeroTentado;

    if (tentativa === 1) {
        numeroTentado = 5;
    } else if (tentativa === 2) {
        numeroTentado = 5;
    } else {
        numeroTentado = 7;
    }

    if (numeroTentado === numeroSecreto) {
        console.log("Acertou!");
    } else {
        console.log("Tente novamente");
    }
}

//7. Idade ao longo dos anos
//Crie uma variável anoNascimento e anoAtual. Use um for para listar a idade da pessoa ano a ano até o ano atual.

let anoNascimento = 1999;
let anoAtual = 2026;

for (let ano = anoNascimento; ano <= anoAtual; ano++) {
    console.log("Ano: " + ano + " - Idade: " + (ano - anoNascimento));
}

//8. Listando números pares
//Mostre todos os números pares entre 1 e 50 usando for.

for (let numero = 1; numero <= 50; numero++) {
    if (numero % 2 === 0) {
        console.log("Número par: " + numero);
    }
}

//9. Contar múltiplos de 3 entre 1 e 100
//Mostre no console quantos números entre 1 e 100 são divisíveis por 3.

let contadorMultiplos = 0;

for (let numero = 1; numero <= 100; numero++) {
    if (numero % 3 === 0) {
        contadorMultiplos++;
    }
}

console.log("Quantidade de números entre 1 e 100 que são divisíveis por 3: " , contadorMultiplos);

//10. Menu com repetição
//Crie uma variável opcao.
//Use um do...while para exibir repetidamente as opções:

//1 - Ver saldo
//2 - Fazer depósito
//3 - Sair
//O menu deve continuar sendo exibido até que a opção seja 3.
//Mostre no console a ação correspondente a cada opção.

//📌 Observação:
//A escolha da opção deve ser simulada por valores atribuídos à variável opcao.

let opcao;
let passo = 0;

do {
    if (passo === 0) {
        opcao = 1;
    } else if (passo === 1) {
        opcao = 2;
    } else {
        opcao = 3;
    }

    if (opcao === 1) {
        console.log("Saldo: R$ 1000");
    } else if (opcao === 2) {
        console.log("Depósito realizado com sucesso!");
    } else if (opcao === 3) {
        console.log("Saindo do menu...");
    }

    passo++;
} while (opcao !== 3);
