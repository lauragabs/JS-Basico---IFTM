btnDobrar = document.getElementById("btnDobrar")
txtValor = document.getElementById("txtValor")
caixa = document.getElementById("resultado")

btnDobrar.addEventListener("click", dobrarValor)

function dobrarValor(){
    if(txtValor.value.trim() == ""){
        alert("O campo esta em branco. Informe um número")
    }else if (isNaN(txtValor.value)){
        alert("Voce não informou um número. Informe apenas números ")
    } else{
        caixa.value = (txtValor.value*2)
    }
}