//controle de ingressos no cinema
let ingressos = 50;
let pessoas = parseInt(prompt("Quantos ingressos vendidos"))
let restante = ingressos - pessoas
if(restante > 0){
    alert("Ainda tem "+restante+" ingressos")
}else{
    alert("Amanhã novos ingressos estarão disponiveis")
}
// let 