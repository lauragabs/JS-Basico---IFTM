window.addEventListener("DOMContentLoaded", function () {
  let textoRecuperado = localStorage.getItem("textoSalvo");
  document.getElementById("txtHome").innerText = textoRecuperado;

  document
    .getElementById("btnPapaiNoel")
    .addEventListener("click", function () {
      window.open("felizNatal.html", "_self");
    });

  document.getElementById("btnAnalisar").addEventListener("click", function () {
    let txtAnalisar;
    let vetPalavrasAnalisar;

    // Verifica a opção selecionada
    if (document.getElementById("opcoes").selectedIndex == 0) {
      txtAnalisar = textoRecuperado;
    } else {
      txtAnalisar = document.getElementById("novoTexto").value;
    }

    // Divide o texto em palavras
    vetPalavrasAnalisar = txtAnalisar.split(" ");

    // Mostra quantidade de palavras
    document.getElementById("qtdPalavras").innerText =
      vetPalavrasAnalisar.length;

    // Filtra palavras que começam com "M" ou "m" e exibe
    let palavrasM = vetPalavrasAnalisar.filter(function (palavra) {
      return palavra.startsWith("M") || palavra.startsWith("m");
    });
    document.getElementById("palavrasM").value = palavrasM.join(", ");

    // Exibe a primeira, segunda e última palavra
    document.getElementById("primeiraPalavra").value =
      vetPalavrasAnalisar[0] || "";
    document.getElementById("segundaPalavra").value =
      vetPalavrasAnalisar[1] || "";
    document.getElementById("ultimaPalavra").value =
      vetPalavrasAnalisar[vetPalavrasAnalisar.length - 1] || "";
  });
});
