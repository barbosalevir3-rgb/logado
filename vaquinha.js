const vetor = []
let soma = 0
let pessoas = parseInt(prompt("Quantas pessoas"))
for(let i = 0; i < pessoas; i++){
    vetor[i] = parseFloat(prompt("Contribuição de cada pessoa"))
    soma+=vetor[i]
}
alert(`Vaquinha: R$ ${soma}`)
for(let i = 0; i < pessoas; i++){
    document.writeln(vetor[i])
}

//const vetor = [
// let soma = 0
//for(let i = 0; i < 20; i++){
//vetor[i] = parseFloat(prompt("Contribuição"))
// soma++
//}
//alert(`Resultado: ${soma}`)