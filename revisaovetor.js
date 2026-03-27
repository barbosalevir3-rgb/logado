const vetor = []
let numeros = parseInt(prompt("Informe a quantidade de números"))
for(let i = 0; i < numeros; i++){
    vetor[i] = parseInt(prompt("Digite os números"))
}
for(let i = 0; i < numeros; i++){
    document.writeln(vetor[i] + ",")
}