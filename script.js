document.addEventListener("DOMContentLoaded", function () {
  updateNav();
  protectPage();
  setupForm();
});

function updateNav() {
  const user = JSON.parse(localStorage.getItem("user"));
  const loginLink = document.querySelector('a[href="login.html"]');
  if (!loginLink) return;

  if (user) {
    loginLink.textContent = "Sair";
    loginLink.href = "#";
    loginLink.onclick = (e) => { e.preventDefault(); logout(); };
  }
}

function protectPage() {
  const page = window.location.pathname.split("/").pop();
  const protected = ["painel.html"];
  const user = JSON.parse(localStorage.getItem("user"));

  if (protected.includes(page) && !user) {
    alert("Acesso negado! Faça login.");
    window.location.href = "login.html";
  }
}

function logout() {
  if (confirm("Sair da conta?")) {
    localStorage.removeItem("user");
    window.location.href = "index.html";
  }
}

function resetPassword() {
  alert("Entre em contato no WhatsApp para redefinir sua senha.");
}

function openPixModal(plano, valor) {
  const user = JSON.parse(localStorage.getItem("user"));
  if (!user) {
    alert("Faça login para comprar.");
    window.location.href = "login.html";
    return;
  }

  document.getElementById("pix-plano").textContent = plano;
  document.getElementById("pix-valor").textContent = valor.toFixed(2);
  document.getElementById("pix-modal").style.display = "flex";
}

function closePixModal() {
  document.getElementById("pix-modal").style.display = "none";
}

function copyPix() {
  const chave = "centralcityrp@pix.com.br";
  navigator.clipboard.writeText(chave)
    .then(() => alert("Chave copiada: " + chave))
    .catch(() => alert("Erro ao copiar."));
}

function setupForm() {
  document.getElementById("login-form")?.addEventListener("submit", function (e) {
    e.preventDefault();
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    if (password === "123456") {
      const user = {
        username,
        coins: 0,
        lastPlan: "Nenhum",
        compras: []
      };
      localStorage.setItem("user", JSON.stringify(user));
      window.location.href = "painel.html";
    } else {
      alert("Senha inválida! Use 123456.");
    }
  });
}

// Fecha modal ao clicar fora
window.onclick = (e) => {
  const modal = document.getElementById("pix-modal");
  if (e.target === modal) closePixModal();
};

// 🔢 Calcula valor e abre Pix
function calcularEPagar() {
  const user = JSON.parse(localStorage.getItem("user"));
  if (!user) {
    alert("Faça login para comprar.");
    window.location.href = "login.html";
    return;
  }

  const coinsInput = document.getElementById("coins");
  const nickInput = document.getElementById("nick");

  const coins = parseInt(coinsInput.value);
  const nick = nickInput.value.trim();

  if (!coins || coins < 100) {
    alert("Escolha pelo menos 100 coins.");
    return;
  }

  if (!nick) {
    alert("Informe seu nick no SAMP.");
    return;
  }

  const valor = (coins * 0.5).toFixed(2);

  // Salva os dados temporários
  const compraTemp = {
    coins: coins,
    valor: parseFloat(valor),
    nick: nick,
    email: document.getElementById("email").value.trim(),
    data: new Date().toLocaleDateString("pt-BR")
  };
  localStorage.setItem("compraTemp", JSON.stringify(compraTemp));

  // Abre modal Pix
  openPixModal(`${coins} Coins`, valor);
}

// ✅ Abre modal Pix com verificação de elementos
function openPixModal(plano, valor) {
  const user = JSON.parse(localStorage.getItem("user"));
  if (!user) return;

  const compra = JSON.parse(localStorage.getItem("compraTemp"));
  if (!compra) return;

  // Atualiza os elementos SE existirem
  const planoEl = document.getElementById("pix-plano");
  const valorEl = document.getElementById("pix-valor");
  const nickEl = document.getElementById("pix-nick");
  const emailEl = document.getElementById("pix-email");
  const coinsEl = document.getElementById("pix-coins");

  if (planoEl) planoEl.textContent = plano;
  if (valorEl) valorEl.textContent = valor;
  if (nickEl) nickEl.textContent = compra.nick;
  if (emailEl) emailEl.textContent = compra.email || "Não informado";
  if (coinsEl) coinsEl.textContent = compra.coins;

  // Exibe o modal
  document.getElementById("pix-modal").style.display = "flex";
}