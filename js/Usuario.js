class Usuario {
    constructor(id, nomeCompleto, email, senha) {
        this.id = id;
        this.nomeCompleto = nomeCompleto;
        this.email = email;
        this.senhaHash = this.gerarHash(senha);
        this.dataCadastro = new Date();
    }

    // Simulação de hash (simples para front-end)
    gerarHash(senha) {
        return btoa(senha); // codifica base64
    }

    // Validar senha
    validarSenha(senha) {
        return this.senhaHash === btoa(senha);
    }

    // Atualizar dados do usuário
    atualizarDados(nome, email) {
        if (nome) this.nomeCompleto = nome;
        if (email) this.email = email;
    }

    // Exibir resumo
    resumo() {
        return `${this.nomeCompleto} (${this.email})`;
    }
}