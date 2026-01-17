btnEntrar = document.getElementById("btnEntrar");
btnEntrar.addEventListener("click", validarFormulario);

function validarFormulario() {
  login = document.getElementById("login").value;
  senha = document.getElementById("senha").value;
  confirmarSenha = document.getElementById("confirmarSenha").value;

  if (login.trim() === "") {
    alert("Por favor, digite o login.");
    document.getElementById("login").focus();
    return false;
  }

  if (senha !== confirmarSenha) {
    alert("As senhas digitadas não são iguais. Por favor, digite novamente.");
    document.getElementById("senha").value = "";
    document.getElementById("confirmarSenha").value = "";
    document.getElementById("senha").focus();
    return false;
  }

  alert("Todos os campos foram digitados corretamente!");
  return true;
}
