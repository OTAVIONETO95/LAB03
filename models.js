class Usuario {
    constructor(id, nome, email) {
        this.id = id;
        this.nome = nome;
        this.email = email;
        this.dataCadastro = new Date();
    }
}

class Curso {
    constructor(id, titulo, idInstrutor) {
        this.id = id;
        this.titulo = titulo;
        this.idInstrutor = idInstrutor;
    }
}

class Modulo {
    constructor(id, idCurso, titulo) {
        this.id = id;
        this.idCurso = idCurso;
        this.titulo = titulo;
    }
}

class Aula {
    constructor(id, idModulo, titulo) {
        this.id = id;
        this.idModulo = idModulo;
        this.titulo = titulo;
    }
}

class Matricula {
    constructor(id, idUsuario, idCurso) {
        this.id = id;
        this.idUsuario = idUsuario;
        this.idCurso = idCurso;
        this.dataMatricula = new Date();
    }
}