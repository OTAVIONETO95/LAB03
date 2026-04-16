const usuarios = [];
const cursos = [];
const matriculas = [];

// USUÁRIO
document.getElementById("formUsuario").addEventListener("submit", function(e) {
    e.preventDefault();

    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;

    const usuario = new Usuario(Date.now(), nome, email);
    usuarios.push(usuario);

    alert("Usuário cadastrado!");
    console.log(usuarios);
    console.log("Sistema iniciado");
});

// CURSO
document.getElementById("formCurso").addEventListener("submit", function(e) {
    e.preventDefault();

    const titulo = document.getElementById("tituloCurso").value;
    const idInstrutor = document.getElementById("idInstrutor").value;

    const curso = new Curso(Date.now(), titulo, idInstrutor);
    cursos.push(curso);

    alert("Curso cadastrado!");
    console.log(cursos);
});

// MATRÍCULA
document.getElementById("formMatricula").addEventListener("submit", function(e) {
    e.preventDefault();

    const idUsuario = document.getElementById("idUsuarioMat").value;
    const idCurso = document.getElementById("idCursoMat").value;

    const matricula = new Matricula(Date.now(), idUsuario, idCurso);
    matriculas.push(matricula);

    alert("Matrícula realizada!");
    console.log(matriculas);

    let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
    localStorage.setItem("usuarios", JSON.stringify(usuarios));
});