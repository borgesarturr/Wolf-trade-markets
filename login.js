const login = document.getElementById("formLogin");
const inputSenha = document.getElementById("pass");
const btnToggleSenha = document.getElementById("toggleSenha");

// Lógica apenas do olhinho (não interfere no seu login)
btnToggleSenha.addEventListener("click", () => {
  const tipoAtual =
    inputSenha.getAttribute("type") === "password" ? "text" : "password";
  inputSenha.setAttribute("type", tipoAtual);
});

// Envio do formulário (exatamente com suas variáveis originais)
login.addEventListener("submit", async (event) => {
  event.preventDefault();

  const emailDigitado = document.getElementById("mail").value;
  const senhaDigitada = document.getElementById("pass").value;

  const resposta = await fetch(`${window.location.origin}/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      email: emailDigitado,
      senha: senhaDigitada,
    }),
  });

  const dados = await resposta.json();

  if (resposta.status === 200) {
    alert("Login Realizado com sucesso!");
    // Essa linha abaixo vai estar redirecionando o usuário caso a verificalçao di login for validada pelo banco de dados.
    window.location.href = "dashboard.html";
  } else {
    alert("Ops, email ou senha incorretos!");
  }
});
