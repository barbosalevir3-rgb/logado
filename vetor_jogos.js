const jogos_inverno = []
let inverno = 1924, i = 0
var eventos = 0
for(let inverno = 1924; inverno <= 2026; inverno +=4){
   jogos_inverno[eventos] = inverno
   eventos++
}for(let i = 0; i < eventos; i++){
    document.writeln(jogos_inverno[i])
}