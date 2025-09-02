

// === Estrutura básica de criação de app === //

/* Enunciado do exercício:
    A. Escreva um algoritmo que receba 2 valores.
    Some os valores e mostre o resultado.
*/

// 1. Declaraçao das variáveis
let valor1;
let valor2;
let resultado;

// 2. Atribuição de Valores (ENTRADA)
valor1 = 5;
valor2 = 4;

// 3. Cálculos e Validações (PROCESSAMENTO)
resultado = valor1 + valor2;

// 4. Mostra o Resultado (SAÍDA)
// console.log(resultado);



/*  B. Escreva um algoritmo que receba 3 valores.
    Calcule a média dos valores.
    Mostre o resultado.
*/

// 1. Declaraçao das variáveis
let nota1;
let nota2;
let nota3;
let media;

// 2. Atribuição de Valores (ENTRADA)
nota1 = 6;
nota2 = 7;
nota3 = 8;

// 3. Cálculos e Validações (PROCESSAMENTO)
media = (nota1 + nota2 + nota3) / 3;

// 4. Mostra o Resultado (SAÍDA)
// console.log("A média é: ", media);

/*  C. Escreva um algoritmo que receba 2 valores:
    - valorA e valorB
    Inverta os valores e mostre o resultado.
*/

// 1. Declaraçao das variáveis
let valorA;
let valorB;

// 2. Atribuição de Valores (ENTRADA)
valorA = "Café";
valorB = "Suco de Laranja";

console.log("ValorA: ", valorA);
console.log("ValorB: ", valorB);

// 3. Cálculos e Validações (PROCESSAMENTO)
let aux = valorA;
valorA = valorB;
valorB = aux;

// 4. Mostra o Resultado (SAÍDA)
console.log("ValorA: ", valorA);
console.log("ValorB: ", valorB);

// Concatenação (juntar texto e variável, por ex.)
// console.log("Média: ", media.toFixed(2));

// Interpolação (Template String)
// console.log(`A média de 6, 7, 3 é: 5.33`);
console.log(`A média de ${nota1}, ${nota2}, ${nota3} é: ${media}`);

// Exenplo ruim, com concatenação
console.log("A média de " + nota1 + ", " + nota2 + ", " + nota3 + " é: " + media);



/*  1. Escreva um algoritmo que calcule e
    mostre a área de um quadrado.
    Exemplo 1:
        Entrada: 3
        Saída: 9
    Exemplo 2:
        Entrada: 5
        Saída: 25
    Exemplo 3:
        Entrada: 15
        Saída: 225
*/

// 1. Declaraçao das variáveis
let lado;
let area;

// 2. Atribuição de Valores (ENTRADA)
// lado = 15;

// O usuário informa o valor
lado = 8;

// 3. Cálculos e Validações (PROCESSAMENTO)
area = lado * lado;

// 4. Mostra o Resultado (SAÍDA)
// console.log(area);
console.log(area);

/*  2. Escreva um algoritmo que receba 4 valores. Calcule o produto* dos dois
primeiros e some com o produto dos dois últimos. Mostre na tela.
Exemplo 1:
Entrada: 2, 3, 8, 5
Saída: 46
Exemplo 2:
Entrada: 14, 9, 17, 3
Saída: 177
Exemplo 3:
Entrada: 6, 1, 7, 4
Saída: 34
* Produto, na matemática.
*/

let n1;
let n2;
let n3;
let n4;
let produto1;
let produto2;
let somaProdutos;

n1 = 6;
n2 = 1;
n3 = 7;
n4 = 4;

produto1 = n1 * n2;
produto2 = n3 * n4;

somaProdutos = produto1 + produto2;

console.log(somaProdutos);  

/*  3. Escreva um algoritmo para calcular o desconto de 10% sobre o preço de
compra de um produto (um bem, um objeto). Apresente o novo preço na tela.
Exemplo 1:
Entrada: 500.00 (ex: Monitor 24")
Saída:
Preço do produto: R$ 500.0
Desconto de 10%: R$ 25.0
Preço do produto com desconto: 475.0

Exemplo 2:
Entrada: 2500.00 (ex: TV)
Saída:
Preço do produto: R$ 2500.0
Desconto de 10%: R$ 250.0
Preço do produto com desconto: 2250.0

Exemplo 3:
Entrada: 157.34 (ex: Headset)
Saída:
Preço do produto: R$ 157.34
Desconto de 10%: R$ 15.73
Preço do produto com desconto: 141.60
*/

let precoTV;
let desconto;
let precoComDesconto;


precoTV = 157.34;

desconto = precoTV * 0.10;

precoComDesconto = precoTV - desconto;

console.log('O preço da TV é R$ ' + precoTV.toFixed(2));
console.log('O desconto de 10% é R$ ' + desconto.toFixed(2));  
console.log('O preço da TV  com desconto é R$ ' + precoComDesconto.toFixed(2));

/* 4. Escreva um algoritmo que receba um percentual de desconto e calcule esse
desconto sobre o preço do produto, apresentando o valor do desconto e o novo
preço do produto.
Exemplo 1:
Entrada: 10 (ex: desconto), 500.00 (ex: Monitor)
Saída:
Preço do produto: R$ 500.0
Desconto de 10.0%: R$ 50.0
Preço do produto com desconto: 450.0

Exemplo 2:
Entrada: 5 (ex: desconto) 500.00 (ex: Monitor)
Saída:
Preço do produto: R$ 500.0
Desconto de 10%: R$ 25.0
Preço do produto com desconto: 475.0

Exemplo 3:
Entrada: 23 (ex: desconto) 500.00 (ex: Monitor)
Saída:
Preço do produto: R$ 500.0
Desconto de 23.0%: R$ 115.0
Preço do produto com desconto: 385.0
*/

let precoMonitor;
let percentDesconto;
let valorDesconto;
let precoFinal;

precoMonitor = 500.00;
percentDesconto = 10;

valorDesconto = (precoMonitor * percentDesconto) / 100;

precoFinal = precoMonitor - valorDesconto;

console.log('O preço do monitor é R$ ' + precoMonitor.toFixed(2));
console.log('O desconto de ' + percentDesconto + '% é R$ ' + valorDesconto.toFixed(2));  
console.log('O preço do monitor com desconto é R$ ' + precoFinal.toFixed(2));

/* 5. Escreva um algoritmo que receba 2 números inteiros. Inverta os números
informados e mostre na tela. Ex: valorA passa a ter o conteúdo de valorB e valorB
passa a ter o conteúdo de valorA.
Exemplo:
Entrada:
valorA recebe 3
valorB recebe 5
Saída:
Valores originais:
- Valor A: 3
- Valor B: 5
Valores invertidos:
- Valor A: 5
- Valor B: 3
*/

let X;
let Y;
let troca;

X = 6;
Y = 1;

troca = X;
X = Y;
Y = troca;

console.log("Valor de X: ", X);
console.log("Valor de Y: ", Y);

/* 6. Considerando que, para um consórcio, sabe-se o número total de parcelas, a
quantidade de parcelas pagas e o valor da parcela (fixa), escreva um algoritmo
que mostre o saldo devedor do cliente.
Exemplo:
Entrada:
Total de Parcelas: 60
Número de parcelas pagas: 18
Valor das parcelas: R$ 566.78
Saída:
Valor total do consórcio: R$ 34006.80
Saldo devedor: R$ 23804.76
*/

let totalParcelas;
let parcelasPagas;
let valorParcelas;
let saldoDevedor;
let valorTotal;

totalParcelas = 12;
parcelasPagas = 5;
valorParcelas = 566.78;

valorTotal = totalParcelas * valorParcelas;

saldoDevedor = (totalParcelas - parcelasPagas) * valorParcelas;

console.log('O valor total do consórcio é R$ ' + valorTotal.toFixed(2));
console.log('O seu saldo devedor é R$ ' + saldoDevedor.toFixed(2));

/* 7. Escreva um algoritmo que receba 3 notas de um estudante. Calcule a média
das notas e mostre na tela.
Exemplo:
Entrada:
nota 1: 7
nota 2: 6.3
nota 3: 8
Saída:
Média: 7.1
*/

let cadeira1;
let cadeira2;
let cadeira3;
let mediaCadeiras;

cadeira1 = 7;
cadeira2 = 6.3;
cadeira3 = 8;

mediaCadeiras = (cadeira1 + cadeira2 + cadeira3) / 3;

console.log('A média das cadeiras é ' + mediaCadeiras.toFixed(2));

/* 8. Escreva um algoritmo que receba 4 notas. Calcule a média das notas e mostre
na tela. Se a média for maior ou igual a 6, escreva "Aprovado", senão escreva
"Reprovado".
Exemplo:
Entrada:
nota 1: 7
nota 2: 6.3
nota 3: 8
nota 4: 5.5
Saída:
Média: 6.7
Aprovado!
*/
function exercicio8(){
let notaA = parseFloat(prompt("Digite a primeira nota:"));
let notaB = parseFloat(prompt("Digite a senda nota:"));
let notaC = parseFloat(prompt("Digite a terceira nota:"));
let notaD = parseFloat(prompt("Digite a quarta nota:"));

let mediaNotas = (notaA + notaB + notaC + notaD) / 4;

console.log('A média das notas é:', mediaNotas.toFixed(2));

if (mediaNotas >= 6) {
    console.log("Aprovado!");
} else {
    console.log("Reprovado!");
}
}
/* 9. Escreva um algoritmo que verifique se o usuário informou o nome. Se o nome
estiver em branco, mostre a frase "Bem-vindo(a) visitante!", senão escreva
"Bem-vindo(a) " e o nome do usuário (ex: "Bem-vindo(a) Marnei").
Exemplo 1:
Entrada:
nome recebe "Marnei"
Saída:
"Bem-vindo(a) Marnei!"

Exemplo 2:
Entrada:
nome recebe ""
Saída:
"Bem-vindo(a) visitante!"
*/
function exercicio9(){
let nomeCliente = prompt("Digite seu nome:");

if (nomeCliente === ""){
    console.log("Bem-vindo(a) visitante!");
}
else{
    console.log("Bem-vindo(a) " + nomeCliente + "!");
}
}
/* 10. Escreva um algoritmo que verifique se o usuário informou o valor. Se o valor
for nulo, mostre a frase "Erro ao acessar um valor nulo na memória", senão
escreva "Valor informado: " e o valor (ex: "Valor informado: 23").
Exemplo 1:
Entrada:
valor recebe 23
Saída:
"Valor informado: 23"

Exemplo 2:
Entrada:
valor não recebe nada
Saída:
"Erro ao acessar um valor nulo na memória"
*/
function exercicio10(){
let info = prompt("Digite um valor:");

if (info === null || info === ""){
    console.log("Erro ao acessar um valor nulo na memória");
}
else{
    console.log("Valor informado: " + info);
}
}
/* 11. Escreva um algoritmo que receba 1 valor inteiro. Mostre se o valor informado é:
Par, Ímpar ou Zero.
Exemplo 1:
Entrada: 11
Saída: Ímpar
Exemplo 2:
Entrada: 32
Saída: Par
Exemplo 3:
Entrada: 0
Saída: Zero
*/
function exercicio11(){
let numero = parsetFloat(prompt("Digite um número inteiro:"));

if (numero === 0){
    console.log("Zero");
}
else if (numero % 2 === 0){
    console.log("Par");
}
else{
    console.log("Ímpar");
}
}

/* 12. Escreva um algoritmo que receba 2 valores. Verifique qual o maior valor, qual
o menor valor, ou se são iguais.
Exemplo 1:
Entrada: 11, 43
Saída:
Maior valor: 43
Menor valor: 11

Exemplo 2:
Entrada: 5, 5
Saída: "Valores iguais"
*/
function exercicio12(){
let num1 = parseFloat(prompt("Digite o primeiro número:"));
let num2 = parseFloat(prompt("Digite o segundo número:"));

if (num1 > num2){
    console.log("Maior valor: " + num1);
    console.log("Menor valor: " + num2);
}
else if (num2 > num1){
    console.log("Maior valor: " + num2);
    console.log("Menor valor: " + num1);
}
else{
    console.log("Valores iguais");
}
}

/*13. Tendo como entrada a altura e o sexo (F: feminino ou M: masculino) de uma
pessoa, escreva um algoritmo que calcule e imprima seu peso ideal, utilizando as
seguintes fórmulas:
Mulheres: (62.1 * altura) - 44.7
Homens: (72.7 * altura) - 58
Exemplo 1:
Entrada: 1.85, m
Saída:
Peso ideal: 76.495 Kg

Exemplo 2:
Entrada: 1.65, F
Saída:
Peso ideal: 57.765 Kg
*/

function exercicio13(){
    let altura = parseFloat(prompt("Digite sua altura:"));
    let sexo = prompt("Digite seu sexo: (F para feminino ou M para masculino)");
    let pesoideal;

    if (sexo === "F" || sexo === "f"){
        pesoideal = (62.1 * altura) - 44.7;
        console.log("Peso ideal: " + pesoideal.toFixed(3) + " Kg");
    }
    else if (sexo === "M" || sexo === "m"){
        pesoideal = (72.7 * altura) - 58;
        console.log("Peso ideal: " + pesoideal.toFixed(3) + " Kg");
    }
    else{
        console.log("Sexo inválido!");
    }
}

/* 14. Escreva um algoritmo que construa um menu de cadastro com as opções:
C) Create (Cadastrar/Inserir)
R) Read (Buscar/Ler)
U) Update (Editar/Atualizar)
D) Delete (Excluir/Apagar)
Exemplo:
Entrada: r (ou R)
Saída:
"Buscar/Ler"
*/

function exercicio14(){
    let opcao = prompt("Digite uma opção do menu: \n C) Create (Cadastrar/Inserir) \n R) Read (Buscar/Ler) \n U) Update (Editar/Atualizar) \n D) Delete (Excluir/Apagar)");

    switch (opcao.toUpperCase ()){
        case "C":
            console.log("Cadastrar/Inserir");
            break;
        case "R":
            console.log("Buscar/Ler");
            break;
        case "U":
            console.log("Editar/Atualizar");
            break;
        case "D":
            console.log("Excluir/Apagar");
            break;
        default:
            console.log("Opção inválida!");
    }
}


/* Desafio #1: Ano bissexto
15. Todo ano a Terra completa um movimento chamado Translação, que é uma
volta ao redor do Sol, e dura 365 dias e 6 horas. A cada 4 anos, essas 6 horas
somadas, adicionam 1 dia (6 * 4 = 24) no mês de fevereiro (dia 29) e o ano é
chamado de Bissexto.
Para saber se um ano é Bissexto, verificamos se o ano é divisível por 4. Depois
verificamos se o ano NÃO é divisível por 100, exceto se o ano for divisível por 400.
Escreva um algoritmo que verifique se o ano informado é Bissexto.
Exemplo 1:
Entrada: 1900
Saída:
Exemplo 2:
Entrada: 1996
Saída: "Ano bissexto"
Exemplo 3:
Entrada: 1997
Saída:
Exemplo 4:
Entrada: 2000
Saída: "Ano bissexto"
*/


function exercicio15(){
    function descobrirano1(ano){
        if ((ano % 4 === 0 )){
            console.log("Ano bissexto");
        }else{
            console.log("Não é ano bissexto");
        }
        return;
    } 
    
        let ano = parseInt(prompt("Digite o ano que deseja verificar se é bissexto ou não:"));
        descobrirano1(ano);
   

}
// ================= MENU =================
let escolha = prompt("Digite 8 para Exercício 8 (Média de notas) \nDigite 9 para Exercício 9 (  Visistante) \nDigite 10 para Exercício 10 (Valor nulo) \nDigite 11 para Exercício 11 (Par, Ímpar ou Zero) \nDigite 12 para Exercício 12 \nDigite 13 para Exercício 13 \nDigite 14 para Exercício 14 \nDigite 15 para Exercício 15");

if (escolha == "8") {
    exercicio8();
} else if (escolha == "9") {
    exercicio9();
}else if (escolha == "10") {
    exercicio10();
}else if (escolha == "11") {
    exercicio11();
}else if (escolha == "12") {
    exercicio12();
}else if (escolha == "13") {
    exercicio13();
}else if (escolha == "14") {
    exercicio14();
}else if (escolha == "15") {
    exercicio15();
    
}else {
    alert("Opção inválida!");
}