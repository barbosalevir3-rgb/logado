/*Fazer um programa que "pensa" em um numero e o usuário advinha*/
let numeroPensado = 3;
let n = parseInt(prompt("Digite um numero correto"))
if(n === numeroPensado){
    alert("Você acertou!!")
}else{
    alert("Tente novemente")
}
let x = parseInt(prompt("Digite novamente"))
if(x===numeroPensado){
    alert("Parabens, você conseguiu!!")
}else{
    alert("Que pena. O numuro era " +numeroPensado)
}