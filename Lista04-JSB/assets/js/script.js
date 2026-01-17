btnGerarResultado = document.getElementById("gerarResultado");
btnGerarResultado = addEventListener("click", gerarSorteio);

function gerarSorteio() {
  candidatos = [
    { nome: "Luiz Inácio Lula da Silva", partido: "PT", img: "candidato2.png" },
    { nome: "Jair Bolsonaro", partido: "PL", img: "candidato1.png" },
    { nome: "Simone Tebet", partido: "MDB", img: "candidato4.png" },
    { nome: "Ciro Gomes", partido: "PDT", img: "candidato3.png" },
  ];

  copiaCand = [...candidatos];

  numVotos = Math.round(Math.random() * 100);
  vetVotos = [numVotos, 100 - numVotos];
  indiceSorteados = [];

  for (i = 1; i <= 2; i++) {
    indiceCand = copiaCand.splice(
      Math.floor(Math.random() * copiaCand.length),
      1
    )[0];

    indiceSorteados[i - 1] = indiceCand;

    document.getElementById(`candSorteado${i}`).innerHTML = indiceCand.nome;
    document.getElementById(`pastCand${i}`).innerHTML = indiceCand.partido;
    document.getElementById(`imgCand${i}`).src = `assets/img/${indiceCand.img}`;
    document.getElementById(`votosCand${i}`).innerHTML =
      vetVotos[i - 1].toFixed(1);
  }

  if (vetVotos[0] == vetVotos[1]) {
    document.getElementById("candVencedor").innerHTML = "Empate";
  } else if (vetVotos[0] > vetVotos[1]) {
    document.getElementById("candVencedor").innerHTML = indiceSorteados[0].nome;
  } else {
    document.getElementById("candVencedor").innerHTML = indiceSorteados[1].nome;
  }
}

gerarSorteio();
