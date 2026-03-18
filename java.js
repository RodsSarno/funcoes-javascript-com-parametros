function mostrarNome(nome){
    if (typeof nome === 'undefined') {
        nome = prompt('Digite um nome!');
    }
    alert('Olá, ' + nome + '!');
}

function calcularAreaTriangulo(base, altura){
    if (typeof base === 'undefined') {
        base = parseFloat(prompt('Digite um valor para a base.'));
    }
    if (typeof altura === 'undefined') {
        altura = parseFloat(prompt('Agora digite um valor para a altura.'));
    }
    const resultado = (base * altura) / 2;
    document.getElementById('eng').innerHTML = resultado;
}

function calcularIdadeDias(anos){
    if (typeof anos === 'undefined') {
        anos = parseInt(prompt('Digite a sua idade.'));
    }
    const resultado = 365 * anos;
    document.getElementById('eng').innerHTML = resultado;
}

function converterIdade(anos){
    if (typeof anos === 'undefined') {
        anos = parseInt(prompt('Digite a sua idade.'));
    }
    const resultado1 = 365 * anos;
    const resultado2 = 12 * anos;
    alert('Sua idade em dias: ' + resultado1);
    alert('Sua idade em meses: ' + resultado2);
}

function calcularMedia(nota1, nota2, nota3){
    if (typeof nota1 === 'undefined') {
        nota1 = parseFloat(prompt('Informe a sua primeira nota.'));
    }
    if (typeof nota2 === 'undefined') {
        nota2 = parseFloat(prompt('Informe a sua segunda nota.'));
    }
    if (typeof nota3 === 'undefined') {
        nota3 = parseFloat(prompt('Informe a sua terceira nota.'));
    }
    const resultado = (nota1 + nota2 + nota3) / 3;
    document.getElementById('eng').innerHTML = resultado;
}

function calcularDesconto(preco, desconto){
    if (typeof preco === 'undefined') {
        preco = parseFloat(prompt('Informe o valor original do produto.'));
    }
    if (typeof desconto === 'undefined') {
        desconto = parseFloat(prompt('Informe o valor do desconto em %.'));
    }
    const resultado = preco * (1 - desconto / 100);
    document.getElementById('eng').innerHTML = resultado;
}

function tabuada(numero){
    if (typeof numero === 'undefined') {
        numero = parseInt(prompt('Informe um número de 1 até 10.'));
    }
    let saida = '';
    for (let i = 1; i <= 10; i++) {
        saida += `${numero} x ${i} = ${numero * i}<br>`;
    }
    document.getElementById('eng').innerHTML = saida;
}

function converterMedida(metros){
    if (typeof metros === 'undefined') {
        metros = parseFloat(prompt('Informe um valor em metros'));
    }
    const resultado = metros * 100;
    document.getElementById('eng').innerHTML = resultado;
}