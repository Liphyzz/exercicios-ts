// Interface usuario com a validação booleana "isAdmin"
interface Usuario {
    id: number;
    nome: string;
    email: string;
    isAdmin: boolean;
}

// Função que valida se é admin e exibe a mensagem personalizada
function verificaradm(usuario: Usuario): void {
    if (usuario.isAdmin) {
        console.log(`Usuário Administrador: ${usuario.nome} (${usuario.email})`);
    } else {
        console.log(`Usuário Comum: ${usuario.nome} (${usuario.email})`);
    }
}

// Objetos teste para validar o funcionamento
const usuario1: Usuario = { id: 1, nome: "Diogo Takamori", email: "diogotb@gmail.com", isAdmin: true };
const usuario2: Usuario = { id: 2, nome: "Jorge Carneiro", email: "jorgecarneiro@gmail.com", isAdmin: false };

verificaradm(usuario1);
verificaradm(usuario2);