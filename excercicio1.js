
function lerNumeros() {
    const inputs = document.querySelectorAll('input[type="number"]');
    const n1 = Number(inputs[0].value);
    const n2 = Number(inputs[1].value);
    const valid = !isNaN(n1) && !isNaN(n2);
    return { n1, n2, valid };
}

function formatarResultado(num) {
    if (!isFinite(num)) return String(num); // NaN, Infinity, etc.
    return Number.isInteger(num) ? String(num) : parseFloat(num.toFixed(6)).toString();
}

function mostrarResultado(text) {
    const el = document.getElementById('resultado');
    el.innerText = 'Resultado: ' + text;
}

function somar() {
    const { n1, n2, valid } = lerNumeros();
    if (!valid) {
        mostrarResultado('Preencha os dois números corretamente.');
        return;
    }
    const resultado = n1 + n2;
    mostrarResultado(formatarResultado(resultado));
}

function subtrair() {
    const { n1, n2, valid } = lerNumeros();
    if (!valid) {
        mostrarResultado('Preencha os dois números corretamente.');
        return;
    }
    const resultado = n1 - n2;
    mostrarResultado(formatarResultado(resultado));
}

function multiplicar() {
    const { n1, n2, valid } = lerNumeros();
    if (!valid) {
        mostrarResultado('Preencha os dois números corretamente.');
        return;
    }
    const resultado = n1 * n2;
    mostrarResultado(formatarResultado(resultado));
}

function dividir() {
    const { n1, n2, valid } = lerNumeros();
    if (!valid) {
        mostrarResultado('Preencha os dois números corretamente.');
        return;
    }
    if (n2 === 0) {
        mostrarResultado('Erro: divisão por zero.');
        return;
    }
    const resultado = n1 / n2;
    mostrarResultado(formatarResultado(resultado));
}
