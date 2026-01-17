btnResultado = document.getElementById("btnResultado");



btnResultado.addEventListener("click", calculaAprovacao);

function calculaAprovacao(){

    nota1 = Number(document.getElementById("nota1").value);
    nota2 = Number(document.getElementById("nota2").value);
    
    notaTotal = nota1 + nota2;

    if(notaTotal >= 60){
        alert("Aprovado");
    }else{
        alert("Reprovado");
    }
}