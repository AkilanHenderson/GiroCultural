document.getElementById("loginForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = document.getElementById("email").value;
  const senha = document.getElementById("password").value;

  try {
    const response = await fetch(buildApiUrl("/auth/login"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: email, senha: senha }),
    });

    if (response.ok) {
      const data = await response.json();
      const normalizedRole = normalizeRole(data.role);

      localStorage.setItem("token", data.token);
      localStorage.setItem("role", normalizedRole);
      localStorage.setItem("userId", data.userId);
      alert("Login realizado com sucesso!");
      if (isAdminRole(normalizedRole)) {
        redirectToPage("/pages/admin.html");
      } else {
        redirectToPage("/pages/dashboard.html");
      }
    } else {
      alert("Erro: Usuario ou senha invalidos");
    }
  } catch (error) {
    console.error("Erro na conexao:", error);
    alert("Nao foi possivel conectar ao servidor.");
  }
});

function abrirModalCadastro() {
  const modal = document.getElementById("modal-cadastro");
  const form = modal.querySelector("form");
  if (form) form.reset();

  modal.classList.add("is-active");
}

function fecharModalCadastro() {
  document.getElementById("modal-cadastro").classList.remove("is-active");
}

async function realizarCadastro(event) {
  event.preventDefault();

  const nome = document.getElementById("cad-nome").value;
  const email = document.getElementById("cad-email").value;
  const senha = document.getElementById("cad-senha").value;

  const regexSenhaForte =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

  if (!regexSenhaForte.test(senha)) {
    alert("Erro: A senha nao atende aos requisitos de seguranca.");
    return;
  }

  try {
    const response = await fetch(buildApiUrl("/auth/register"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nome, email, senha }),
    });

    if (response.ok) {
      alert("Cadastro realizado com sucesso! Agora voce pode entrar.");
      fecharModalCadastro();
    } else {
      const erro = await response.text();
      alert("Erro ao cadastrar: " + erro);
    }
  } catch (error) {
    console.error("Erro na requisicao:", error);
    alert("Erro de conexao com o servidor.");
  }
}
