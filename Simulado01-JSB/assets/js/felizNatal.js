window.addEventListener("DOMContentLoaded", function () {
  const btnFalasNoel = document.getElementById("btnFalasNoel");
  btnFalasNoel.addEventListener("click", function () {
    const qtdFalas = document.getElementById("qtdFalas").value;
    const resultadoDiv = document.getElementById("resultado");

    let mensagens = "";
    for (let i = 1; i <= qtdFalas; i++) {
      mensagens += "<p>Ho Ho Ho! Feliz Natal </p>";
    }

    resultadoDiv.innerHTML = mensagens;
  });
});
