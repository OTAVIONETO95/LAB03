class Curso {
    constructor(id, titulo, descricao, idInstrutor, idCategoria, nivel) {
        this.id = id;
        this.titulo = titulo;
        this.descricao = descricao;
        this.idInstrutor = idInstrutor; // FK Usuario
        this.idCategoria = idCategoria; // FK Categoria
        this.nivel = nivel; // Iniciante, Intermediário, Avançado
        this.dataPublicacao = new Date();
        this.totalAulas = 0;
        this.totalHoras = 0;
    }

    // Atualizar quantidade de aulas
    atualizarTotalAulas(quantidade) {
        this.totalAulas = quantidade;
    }

    // Atualizar total de horas
    atualizarTotalHoras(horas) {
        this.totalHoras = horas;
    }

    // Exibir resumo do curso
    resumo() {
        return `${this.titulo} - ${this.nivel} (${this.totalAulas} aulas)`;
    }
}