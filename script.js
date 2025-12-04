document.getElementById("botaoEnviar").addEventListener("click", validaFormulario);

function validaFormulario(){
if(document.getElementById("nome").value != "" && document.getElementById("email").value != "" && document.getElementById("number").value != ""){
alert("Prontinho! Você receberá as novidades por email.")
} else {
alert("Opa! Você não preencheu os dados!")
}
}

