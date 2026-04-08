//1. Criando um objeto pessoal
//Crie um objeto com seu nome, idade e profissão.

const pessoa = {
    nome: 'Luigi',
    idade: 26,
    profissao: 'Analista Noc'
}

//2. Acessando propriedades
//Acesse e exiba o valor da propriedade "nome" no console.

console.log("Nome:", pessoa.nome);

//3. Atualizando valores
//Modifique a propriedade "idade" com um novo valor.

pessoa.idade = 27;
console.log("Idade atualizada:", pessoa.idade);

//4. Adicionando uma nova propriedade
//Adicione ao objeto uma nova propriedade chamada "cidade".

pessoa.cidade = "SP";
console.log("Cidade adicionada:", pessoa.cidade);

//5. Função com objeto
//Crie uma função que receba um objeto pessoa contendo as propriedades nome, idade e profissao.
//A função deve retornar uma frase montada com concatenação de strings, exibindo os dados da pessoa.

const outraPessoa = {
    nome: 'Mario',
    idade: 35,
    profissao: 'Encanador'
}

function apresentarPessoa(p) {
    return "Ola, meu nome é " + p.nome + 
    ", tenho " + p.idade + 
    " anos e sou " + p.profissao + ".";
}

console.log(apresentarPessoa(outraPessoa));


//6. Lista de pessoas
//Crie um array com 3 objetos, cada um representando uma pessoa com nome e idade.

const pessoas = [
    { nome: 'Luigi', idade: 26 },
    { nome: 'Mario', idade: 35 },
    { nome: 'Peach', idade: 30 }
];

//7. Filtrando maiores de idade
//Percorra o array e exiba apenas os nomes das pessoas com 18 anos ou mais.
for(let p of pessoas) {
    if(p.idade >= 18) {
        console.log("Pessoa maior de idade:", p.nome);
    }
}


//8. Objeto com método
//Crie um objeto chamado usuario com as propriedades nome e saudacao.
//A propriedade saudacao deve ser uma função que imprime no console uma mensagem fixa, utilizando o nome armazenado no objeto por acesso direto à propriedade.

const usuario = {
    nome: 'Luigi',
    saudacao: function() {
        console.log("Ola, eu sou " + usuario.nome);
    }
}
usuario.saudacao();

//9. Listando propriedades com for...in
//Use um laço for...in para listar todas as propriedades e seus valores do objeto pessoal criado no exercício

for (let chave in pessoa) {
    console.log("Propriedade:", chave, "Valor:", pessoa[chave]);
}

//10. Cálculo de compra
//Crie um objeto produto com preco e quantidade, e calcule o valor total da compra(preco * quantidade).

const produto = {
    preco: 50,
    quantidade: 3
}

const valorTotal = produto.preco * produto.quantidade;
console.log("Valor total da compra:", valorTotal);