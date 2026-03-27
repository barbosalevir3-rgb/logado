let quantidade, contPar=0, contImpar=0, numeros;
quantidade = parseInt(prompt("Quantos numeros"))
for(let i = 0; i<quantidade; i++){
    numeros = parseInt(prompt())
    if(numeros %2==0){
        contPar++
    }
    else
        contImpar++
        alert(`${contPar} pares foram digitados\n${contImpar} impares foram digitados`)
    
} 