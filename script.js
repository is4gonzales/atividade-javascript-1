console.log("📚 Atividade Prática: Sistema de Gestão Conecta Saber")
console.log("====🧪 PARTE 2 - AQUECIMENTO====");


// Exercício 1: O Guarda de Dados

const nomeBiblioteca = "Conecta Saber";
let totalDeLivros = 150;

/*Se tentar alterar a const abaixo vai dar erro
nomeBiblioteca = "Outra Biblioteca";*/

totalDeLivros += 5;

console.log("Total de livros atualizado:", totalDeLivros);


// Exercicío 2: Comparador Seguro

let codigoDigitado = "10";
let codigoOriginal = 10;

console.log("Usando == :", codigoDigitado == codigoOriginal);
console.log("Usando === :", codigoDigitado === codigoOriginal);

/* == compara os valores 
 === compara os valores e tipo de dados*/



// Exercicío 3: Termostato

let temperatura = 28;

let mensagemAr = temperatura > 25 
    ? "Ligar Ar-condicionado" 
    : "Manter Desligado";

console.log("Status do Ar:", mensagemAr);



console.log("🚀 PARTE 3 - O GRANDE DESAFIO");


// 1: Dados do Livro (Objeto)

const livro = {
    titulo: "JavaScript Avançado",
    categoria: "Adulto",
    estoque: 5,
    isDisponivel: true
};

// 2️: Dados do Usuário

let nomeUsuario = "Carlos Oliveira";
let idadeUsuario = 20;
let temMultaPendente = false;
let quantidadeLivrosPossuidos = 2;


//3: Regras de Negócio (A Lógica)

let podeAlugar =
    livro.isDisponivel &&
    !temMultaPendente &&
    (livro.categoria !== "Adulto" || idadeUsuario >= 18) &&
    quantidadeLivrosPossuidos <= 3;

//Intrsuções de Codificação
//3. Cálculo de Multa
const diasAtraso = 7;
const valorDaMulta = diasAtraso * 2.50;


//4. Relátorio final

console.log(`
==== CHECKOUT BIBLIOTECA CONECTA SABER ====
Usuário: ${nomeUsuario}
Livro Requisitado: ${livro.titulo} (Categoria: ${livro.categoria})
===========================================
Análise:
- Idade: ${idadeUsuario} anos
- Multas pendentes: ${temMultaPendente ? "Sim" : "Não"}
- Estoque disponível: ${livro.isDisponivel ? "Sim" : "Não"}
- Livros emprestados: ${quantidadeLivrosPossuidos}
===========================================
STATUS DO EMPRÉSTIMO: ${podeAlugar ? "Aprovado ✅" : "Negado ❌"}
`);



console.log("🧠 DESAFIO EXTRA (Pensamento Analítico)");


{
    let mensagemSecreta = "Acesso ao Setor Raro";
    console.log("Dentro do bloco:", mensagemSecreta);
}

/* console.log(mensagemSecreta);
Erro: mensagemSecreta não está definida fora do bloco;
Acontece pois variáveis declaradas com let têm escopo de bloco*/