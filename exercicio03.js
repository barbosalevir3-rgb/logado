let quantidade = parseInt(prompt("Quantos produtos comprados?"))
let total = 0
for(let i = 0; i < quantidade; i++){
let valoresprodutos = parseFloat(prompt("Informe os preços"))
 total = total + valoresprodutos
}
alert(` total: ${total} valor da compra`)