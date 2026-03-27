const vpar = [], vimpar = []
let qtde= parseInt(prompt("Quantidade de número"))
var contpar = 0, contimpar = 0
for(let i = 0; i < qtde; i++){
let numero = parseInt(prompt("Número"))
  if(numero %2==0){
  vpar[contpar] = numero
  contpar++
}
else{
    vimpar[contimpar] = numero
    contimpar++
}
}
for(let i = 0; i < contpar; i++){
    document.writeln(vpar[i])
}document.writeln("Vetor par <br>")
document.writeln("Vetor impar <br>")
for(let i = 0; i < contimpar; i++){
    document.writeln(vimpar[i])
}