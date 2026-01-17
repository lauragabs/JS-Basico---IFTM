candidatos = document.querySelectorAll(".candidato");
total = document.getElementById("total");

totalVotos = 0;

candidatos.forEach((candidato) => {
  candidato.addEventListener("click", function () {
    numeroVotos = this.querySelector(".numero-votos");
    votos = parseInt(numeroVotos.textContent);
    numeroVotos.textContent = ++votos;

    total.textContent = ++totalVotos;
  });
});
