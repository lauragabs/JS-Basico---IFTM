window.addEventListener("DOMContentLoaded", function () {
  const btnEnviar = document.getElementById("btnEnviar");
  const txtHome = document.getElementById("txtHome");

  btnEnviar.addEventListener("click", function () {
    localStorage.setItem("textoSalvo", txtHome.value);
    window.open("analizarTxt.html", "_self");
  });
});
