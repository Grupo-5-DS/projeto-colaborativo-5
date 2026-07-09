function VerificarLogin() {
  const usuarioLogado = localStorage.getItem("usuarioLogado");

  if (usuarioLogado === "sim") {
    window.location.href = "area-do-usuario.html";
  } else {
    window.location.href = "login.html";
  }
}

function fazerCadastro() {
  const nome = document.getElementById("cadastroNome").value;
  const email = document.getElementById("cadastroEmail").value;
  const senha = document.getElementById("cadastroSenha").value;

  if (nome === "" || email === "" || senha === "") {
    alert("Preencha todos os campos.");
    return;
  }

  const usuario = {
    nome: nome,
    email: email,
    senha: senha
  };

  localStorage.setItem("usuarioCadastrado", JSON.stringify(usuario));

  alert("Cadastro feito com sucesso!");
  window.location.href = "login.html";
}

function fazerLogin() {
  const email = document.getElementById("loginEmail").value;
  const senha = document.getElementById("loginSenha").value;

  const usuarioSalvo = localStorage.getItem("usuarioCadastrado");

  if (usuarioSalvo === null) {
    alert("Nenhum usuário cadastrado ainda.");
    return;
  }

  const usuario = JSON.parse(usuarioSalvo);

  if (email === usuario.email && senha === usuario.senha) {
    localStorage.setItem("usuarioLogado", "sim");
    window.location.href = "area-do-usuario.html";
  } else {
    alert("Email ou senha incorretos.");
  }
}

function protegerPagina() {
  const usuarioLogado = localStorage.getItem("usuarioLogado");

  if (usuarioLogado !== "sim") {
    alert("Você precisa fazer login primeiro.");
    window.location.href = "login.html";
  }
}

function sairDaConta() {
  localStorage.removeItem("usuarioLogado");
  window.location.href = "index.html";
}

function irParaCadastro() {
  window.location.href = "cadastro.html";
}

function irParaLogin() {
  window.location.href = "login.html";
}

function alternarModoNoturno() {
  document.body.classList.toggle("dark-mode");
}