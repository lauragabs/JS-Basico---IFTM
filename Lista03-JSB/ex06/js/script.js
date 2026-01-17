resultado = document.getElementById("resultado")


//Soma
btnSoma = document.getElementById("btnSoma");
btnSoma.addEventListener("click", soma);

function soma(){

    valor1 = Number(document.getElementById("valor1").value);
    valor2 = Number(document.getElementById("valor2").value);
    
    resultado.value = (valor1 + valor2);
}

//Subtração
btnSubtracao = document.getElementById("btnSubtracao"); 
btnSubtracao.addEventListener("click", subtracao);

function subtracao(){

    valor1 = Number(document.getElementById("valor1").value);
    valor2 = Number(document.getElementById("valor2").value);
    
    resultado.value = (valor1 - valor2);
}

//Multiplicação
btnMultiplicacao = document.getElementById("btnMultiplicacao"); 
btnMultiplicacao.addEventListener("click", multiplicacao);

function multiplicacao(){

    valor1 = Number(document.getElementById("valor1").value);
    valor2 = Number(document.getElementById("valor2").value);
    
    resultado.value = (valor1 * valor2);
}

//Divisão
btnDivisao = document.getElementById("btnDivisao"); 
btnDivisao.addEventListener("click", divisao);

function divisao(){

    valor1 = Number(document.getElementById("valor1").value);
    valor2 = Number(document.getElementById("valor2").value);
    
    resultado.value = (valor1 / valor2);
}