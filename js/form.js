
//class contato

class contato {
    constructor(nome, sobrenome, email, cpf, telefone, contato) {
        this.nome = nome;
        this.sobrenome = sobrenome;
        this.email = email;
        this.cpf = cpf;
        this.telefone = telefone;
        this.contato = contato;
    }
}

function Post(form) {
    event.preventDefault();

    let nome = form.elements.namedItem("nome").value;
    let sobrenome = form.elements.namedItem("sobrenome").value;
    let email = form.elements.namedItem("email").value;
    let cpf = form.elements.namedItem("cpf").value;
    let telefone = form.elements.namedItem("telefone").value;
    let contato = form.elements.namedItem("contato").value;

    // Cria objeto com os dados do formulário
    let dadosUsuario = {
        nome: nome,
        sobrenome: sobrenome,
        email: email,
        cpf: cpf,
        telefone: telefone,
        contato: contato
    };

    console.log("=== Dados capturados do formulário ===");
    console.log(dadosUsuario);

    // Chama a função que mostra mensagem na tela
    Enviar(nome);

    // Limpa o formulário
    form.reset();
}


// Função que mostra a mensagem na tela
function Enviar(nome) {
    if (nome.trim() !== "") {
        alert("Obrigado sr(a) " + nome + ", seus dados foram enviados com sucesso!");
    } else {
        alert("Por favor, preencha o campo Nome antes de enviar.");
    }
}

// --- Ativar botão somente quando o usuário aceitar os termos ---
document.addEventListener("DOMContentLoaded", function () {
  const termos = document.getElementById("termos");
  const enviarBtn = document.getElementById("enviarBtn");

  // Garante que o botão começa desativado
  enviarBtn.disabled = true;

  termos.addEventListener("change", function () {
    enviarBtn.disabled = !this.checked;
  });
});
