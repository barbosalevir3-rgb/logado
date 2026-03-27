let qtddAlunos = parseInt(prompt("Quantidade de alunos"))
let somanotas = 0
for(let i = 0; i < qtddAlunos; i++){
    let nota = parseFloat(prompt("Nota do aluno" + ( i + 1)))
    somanotas+=nota
}
let media = somanotas/qtddAlunos
alert("media: " + media.toFixed(2))
if(media >= 7){
    alert("Turma aprovada")
}else{
    alert("Turma em recuperação")
}
