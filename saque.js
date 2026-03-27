let valor = parseInt(prompt("Digite o valor pra saque"))
let notas = 0
while(valor >= 10){
    valor -= 10
    notas++
}
alert("Receberá o valaor "+notas+ " em notas de 10 R$")