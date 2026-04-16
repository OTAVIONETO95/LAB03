let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

// CADASTRAR
document.getElementById("formUsuario").addEventListener("submit", function(e) {
    e.preventDefault();

    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;

    // valida email duplicado
    if (usuarios.some(u => u.email === email)) {
        alert("Email já cadastrado!");
        return;
    }

    const novoUsuario = new Usuario(Date.now(), nome, email);

    usuarios.push(novoUsuario);

    localStorage.setItem("usuarios", JSON.stringify(usuarios));

    listarUsuarios();
    this.reset();
});

// LISTAR
function listarUsuarios() {
    const tabela = document.getElementById("listaUsuarios");
    tabela.innerHTML = "";

    usuarios.forEach(u => {
        tabela.innerHTML += `
            <tr>
                <td>${u.nome}</td>
                <td>${u.email}</td>
            </tr>
        `;
    });
}

// CARREGAR AO ABRIR
window.onload = listarUsuarios;