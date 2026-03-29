let idade = parseInt(prompt("Digite sua idade"))
let autorizacao = prompt("Você tem autorização? (True or false)")
if(idade >= 18 && autorizacao === "True"){
    alert("Divirta-se")
}else{
    alert("Você não pode entrar")
}