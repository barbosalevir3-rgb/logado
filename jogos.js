/*pan 1951, cont pan = 0, winter 1924, cont winter */
let pan, contPan = 0, winter, contWinter = 0
for(let pan = 1924; pan <=1992; pan+=4){
    contPan++
    document.writeln(pan)
}
alert(contPan)
document.writeln(`<br>Recomeço dos jogos<br>`)
for(let winter = 1994; winter <=2026; winter+=4){
    contWinter++
    document.writeln(winter)
}
alert(contWinter)