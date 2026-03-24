const prompt = require("prompt-sync")()

function saudacao() {
    console.log('Olá, seja bem-vindo!')
}

function mostrarNome(nome) {
    console.log(`Olá, ${nome}`)
}

function soma(valorA, valorB) {
    return valorA + valorB
}

function dobro(valorA) {
    return valorA * 2
}

function parOuImpar(numero) {
    if (numero % 2 == 0) {
        console.log(`O número ${numero} é par`)
    }
    else {
        console.log(`O número ${numero} é ímpar`)
    }
}

function maiorNumero(valorA, valorB) {
    if (valorA > valorB) {
        console.log(`O valor ${valorA} é maior que o ${valorB}`)
    }
    else if (valorA === valorB) {
        console.log(`O valor ${valorA} é igual o ${valorB}`)
    }
    else {
        console.log(`O valor ${valorB} é maior que o ${valorA}`)
    }
}

function media(valorA, valorB, valorC) {
    let media = (valorA + valorB + valorC) / 3;
    return media
}

function converterCelsius(celsius) {
    let fahrenheit = (celsius * 1.8) + 32
    return fahrenheit
}

function contador(numero) {
    let contador = 0;
    while (true) {
        contador++
        console.log(`Contador: ${contador}`)
        if (contador == numero) {
            console.log('Chegou ao fim')
            return
        }
    }
}

function tabuada(numero) {
    for (let i = 1; i <= 10; i++) {
        console.log(`${numero} x ${i} = ${numero*i}`)
    }
}
