const tabuada = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
const vetorResultado = []
var n = parseInt(prompt(" Número "))
for(let i = 0; i < 10; i++){
    vetorResultado[i]  = tabuada[i] * n
}
for(let i = 0; i < 10; i++){
    document.writeln(`${n} * ${tabuada[i]} = ${vetorResultado[i]} <br>`)
}