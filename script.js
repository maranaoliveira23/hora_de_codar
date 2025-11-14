// =========================
// EXERCÍCIO 1
// =========================
let nome_do_carro = "Fusca";
console.log(nome_do_carro);


// =========================
// EXERCÍCIO 2
// =========================
let nome = prompt("Digite seu nome:");
alert("Olá, " + nome);


// =========================
// EXERCÍCIO 3
// =========================
let nome2 = prompt("Digite seu nome novamente:");
let idade = prompt("Digite sua idade:");
alert("Olá, " + nome2 + ", sua idade é " + idade);


// =========================
// EXERCÍCIO 4 - Áreas das figuras
// (cada parte separada)
// =========================

// Retângulo
let baseR = Number(prompt("Base do retângulo:"));
let alturaR = Number(prompt("Altura do retângulo:"));
alert("Área do retângulo: " + (baseR * alturaR));

// Quadrado
let lado = Number(prompt("Lado do quadrado:"));
alert("Área do quadrado: " + (lado * lado));

// Losango
let diagMaior = Number(prompt("Diagonal maior do losango:"));
let diagMenor = Number(prompt("Diagonal menor do losango:"));
alert("Área do losango: " + ((diagMaior * diagMenor) / 2));

// Trapézio
let baseMaior = Number(prompt("Base maior do trapézio:"));
let baseMenor = Number(prompt("Base menor do trapézio:"));
let alturaT = Number(prompt("Altura do trapézio:"));
alert("Área do trapézio: " + ((baseMaior + baseMenor) * alturaT / 2));

// Paralelogramo
let baseP = Number(prompt("Base do paralelogramo:"));
let alturaP = Number(prompt("Altura do paralelogramo:"));
alert("Área do paralelogramo: " + (baseP * alturaP));

// Triângulo
let baseTri = Number(prompt("Base do triângulo:"));
let alturaTri = Number(prompt("Altura do triângulo:"));
alert("Área do triângulo: " + ((baseTri * alturaTri) / 2));

// Círculo
let raio = Number(prompt("Raio do círculo:"));
alert("Área do círculo: " + (Math.PI * (raio ** 2)));
