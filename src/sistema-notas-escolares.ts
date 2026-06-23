// Interface estudante com notas sendo um array de números
interface Estudante {
    nome: string;
    notas: number[];
}

// Função para calcular média e validar a situação do aluno
function calcularMedia(estudante: Estudante): void {
    // Soma todas as notas do array
    const soma = estudante.notas.reduce((total, nota) => total + nota, 0);
    
    // Divide pelo número de notas para achar a média
    const media = soma / estudante.notas.length;
    
    // Formata a média com uma casa decimal (ex: 7.5)
    const mediaFormatada = media.toFixed(1);
    
    // Valida a regra de aprovação (maior ou igual a 7)
    const status = media >= 7 ? "Aprovado" : "Reprovado"; // utilizei ternário para simplificar o if/else
    
    // Exibe as infomações no terminal/console
    console.log(`Aluno: ${estudante.nome} | Média: ${mediaFormatada} | Situação: ${status}`);
}

// Objetos teste para validar o funcionamento
const alunoTeste1: Estudante = {
    nome: "Filipe Augusto Reis",
    notas: [8.5, 9.5, 10.0, 9.0]
};
const alunoTeste2: Estudante = {
    nome: "Eduardo Lucas Garcia",
    notas: [9.5, 9.5, 10.0, 10.0]
};

calcularMedia(alunoTeste1);
calcularMedia(alunoTeste2);