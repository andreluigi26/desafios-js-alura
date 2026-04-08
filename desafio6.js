//1. Lista de nomes
//Crie um array com 5 nomes. Use for para imprimir cada nome no console, um por linha.

const nomes = ["Alice", "Bob", "Charlie", "Diana", "Eve"];

for (let i = 0; i < nomes.length; i++) {
    console.log(nomes[i]);
}

//2. Adicionar e remover itens
//Comece com um array de frutas. Adicione uma nova fruta ao final com push() e remova a primeira com shift(). Mostre o array antes e depois.

const frutas = ["banana", "maçã", "laranja", "uva"];
console.log("Frutas antes:", frutas);

frutas.push("abacaxi");

frutas.shift(); // remove o primeiro item do array
console.log("Frutas após remover a primeira:", frutas);

//3. Contar itens do array
//Crie um array com nomes de cidades e exiba no console a quantidade total de itens usando .length.

const cidades = ["São Paulo", "Rio de Janeiro", "Belo Horizonte", "Curitiba"];
console.log("Cidades:", cidades);
console.log("Número de cidades:", cidades.length);

//4. Somar todos os números
//Crie um array com 10 números. Use for para somar todos os valores e mostrar o total no final.

const numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let soma = 0;

for (let i = 0; i < numeros.length; i++) {
    soma += numeros[i];
}
console.log("Soma dos números:", soma);

//5. Média de notas
//Crie um array com 4 notas. Some os valores e calcule a média, exibindo uma mensagem de "Aprovado" ou "Reprovado" com base na média >= 7.

const notas = [8, 6, 9, 7];
let totalNotas = 0;

for (let i = 0; i < notas.length; i++) {
    totalNotas += notas[i];
}

const media = totalNotas / notas.length;

if (media >= 7) {
    console.log("Média:", media, "- Aprovado");
} else {
    console.log("Média:", media, "- Reprovado");
}

//6. Mensagens personalizadas com forEach
//Crie um array com nomes de usuários. Use forEach para imprimir "Olá, [nome]!" para cada um.

const usuarios = ["Alice", "Bob", "Charlie"];
usuarios.forEach((usuario) => {
    console.log("Olá, " + usuario + "!");
});

//7. Descontos com map
//Crie um array com preços de produtos. Use map para aplicar 10% de desconto em cada um e mostre os preços com desconto.

const precos = [100, 200, 300, 400];
const precosComDesconto = precos.map((preco) => {
    return preco * 0.9; // Aplica um desconto de 10%
});

console.log("Preços originais:", precos);
console.log("Preços com desconto:", precosComDesconto);

//8. Filtrar valores altos
//Crie um array com idades. Use filter para retornar apenas as idades maiores ou iguais a 18 e exiba o resultado.

const idades = [15, 22, 17, 30, 12, 18];
const maioresDeIdade = idades.filter((idade) => {
    return idade >= 18;
});
console.log("Maiores de idade:", maioresDeIdade);


//9. Simulando carrinho de compras
//Crie um array com os preços de produtos em um carrinho de compras.
//Utilize um laço for ou for...of para calcular o valor total da compra.


//Em seguida, aplique um desconto de 20% sobre o total e exiba o valor final no console.

const carrinho = [50, 100, 150, 200];
let totalCompra = 0;

for (let preco of carrinho) {
    totalCompra += preco;
}

let totalComDesconto = totalCompra * 0.8; // Aplica um desconto de 20%

console.log("Valor final com desconto:", totalComDesconto);

//10. Lista de tarefas
//Crie dois arrays:

//um array com nomes de tarefas
//outro array com valores booleanos indicando se a tarefa foi concluída (true ou false)
//Utilize o método filter para criar um novo array contendo apenas as tarefas que não foram concluídas.
//Exiba a lista de tarefas pendentes no console.

let tarefas = ["Lavar a louça", "Fazer compras", "Limpar a casa", "Estudar JavaScript"];
let concluida = [true, false, true, false];

let tarefasPendentes = tarefas.filter((tarefa, index) => {
    return concluida[index] === false; // Retorna as tarefas que não foram concluídas
});

console.log("Tarefas pendentes:", tarefasPendentes);