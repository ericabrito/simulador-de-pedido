// Função que será chamada quando clicar no botão
//Função um blo de codigo reutilizavel que executa um  tarefa específica

function calcular(){
    //------------------------------
    //1 Pega os elementos da tela
    //-------------------------------

    // Aqui pegamos cada checkbox pelo Id
    let hambúrguer = document.getElementById("hamburguer")
    let batata = document.getElementById("batata")
    let coca = document.getElementById("coca-cola")
    let nuggets = document.getElementById("nuggets")
    let sorvete = document.getElementById("sorvete")
    let pizza = document.getElementById("pizza")
    //==================================
    // 2 VARIÁVEIS INICIAIS
    //=====================================
    // total começa com 0
    let total = 0
    //String para guardar os os itens escolhidos
    let itens = ""
    ///======================================
    // 3 VERIFICAR CADA PRODUTO
    //===================================
    // Se o checkbox estiver marcado (true)
    if(hamburguer.checked){
        total = total + 25 // soma o valor do hambúguer
        itens = itens +" hamburguer <br>" //adiciona ao texto dos produtos
    }
    if(batata.checked){
        total = total + 10
        itens = itens + " batata <br>"
     }
     if(nuggets.checked){
        total = total + 15
        itens = itens + " nuggets <br>"
     }
     if(coca
        .checked){
        total = total + 15
        itens = itens + " coca-cola <br>"
     }
     if(sorvete.checked){
        total = total + 20
        itens = itens + " sorvete <br>"
     }
     if(pizza.checked){
        total = total + 50
        itens = itens + " pizza <br>"
    }
//------------------------------------
// 4 PEGAR DIV DO RESULTADO
//---------------------------------
let resultado = document.getElementById("resultado")
///--------------------------------
// 5 Validação
// Se não escolheu nada
if(total === 0){
resultado.innerHTML = "Escolha pelo menos um item!"
return // para função aqui
}
//==========================
// 6 Desconto
//=========================
let subtotal = total
let desconto = 0
// SE o valor for maior ou igual a 30, aplicamos o desconto de 10%
if(subtotal >= 30){
    desconto = subtotal * 0.10 // 10%
}
//-------------------------
// 7 ENTREGA
//---------------------
let entrega = 5
// Se passar 50 -> entrega grátis
if( subtotal - desconto >= 50){
    entrega = 0
}
//--------------------------
// 8 Total final
//-------------------
let totalFinal = subtotal - desconto + entrega

//-------------------------------
// 9 Mostrar o resultado
//-------------------------------
resultado.innerHTML =
"<strong>Itens:</strong><br>"+
itens + 
"<br> Subtotal: R$ " + subtotal.toFixed(2)+
"<br> Desconto: R$ " + desconto.toFixed(2)+
"<br> Entrega: R$ " + entrega.toFixed(2)+
"<br><strong> Total: R$ " + total.toFixed(2) + "</strong>"


}
