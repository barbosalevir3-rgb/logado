//lista de tarefas diárias 
let quantidade = parseInt(prompt("Quantas atividades feitas hoje?"))
for(let i = 0; i < quantidade; i++){
    let atividade = prompt("Digite sua atividade")
    alert("Atividade " + (i + 1) + ": " + atividade)
}