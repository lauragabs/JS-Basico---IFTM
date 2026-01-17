personagem = document.getElementById("personagem");
mensagem = document.getElementById("mensagem");

estados = {
  pensativo: {
    imagem: "assets/img/Pensativo.png",
    mensagem: "zzzzzzzzz!",
  },
  assustado: {
    imagem: "assets/img/Assustado.png",
    mensagem: "O que você quer?",
  },
  alegre: {
    imagem: "assets/img/alegre.png",
    mensagem: "seja bem-vindo(a)!",
  },
  nervoso: {
    imagem: "assets/img/Nervoso.png",
    mensagem: "Não me faça perder o meu tempo!",
  },
};

function alterarEstado(estado, nomeUsuario = "") {
  personagem.src = estados[estado].imagem;

  if (estado === "alegre" && nomeUsuario) {
    mensagem.textContent = `${nomeUsuario}, ${estados[estado].mensagem}`;
  } else {
    mensagem.textContent = estados[estado].mensagem;
  }
}

clicado = false;

alterarEstado("pensativo");

personagem.addEventListener("mouseover", function () {
  if (!clicado) {
    alterarEstado("assustado");
  }
});

personagem.addEventListener("mouseout", function () {
  if (!clicado) {
    alterarEstado("pensativo");
  }
});

personagem.addEventListener("click", function () {
  clicado = true;
  nome = prompt("Qual é o seu nome?");

  if (nome === null || nome.trim() === "") {
    alterarEstado("nervoso");
  } else {
    alterarEstado("alegre", nome.trim());
  }
});
