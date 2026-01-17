btnExibir = document.getElementById("btnExibir")
txtNome = document.getElementById("txtNome")


btnExibir.addEventListener("click", exibirNome)

function exibirNome(){
    alert(txtNome.value.toUpperCase())
}