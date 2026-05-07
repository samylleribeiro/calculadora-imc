function calcularimc() {
    let peso = parseFloat(document.getElementById('peso').value);
    let altura = parseFloat(document.getElementById('altura').value);
    let resultado = document.getElementById('resultado');
    let marcador = document.getElementById('marcador'); // A peça que faltava!

    if (isNaN(peso) || isNaN(altura) || altura <= 0) {
        resultado.innerText = "Por favor, digite seu peso e altura corretamente! ❌";
        resultado.style.color = "red";
        marcador.style.width = "0%"; // Zera a barra se der erro
        return;
    }

    let imc = peso / (altura * altura);
    let cor = "";
    let largura = 0;

    if (imc < 16) {
        resultado.innerText = `IMC = ${imc.toFixed(2)}, Desnutrição ⚠️`;
        cor = "red";
        largura = 15; // Bem no início
        document.body.style.backgroundColor = "#f8d7da"; 
    } else if (imc < 18.5) {
        resultado.innerText = `IMC = ${imc.toFixed(2)}, Baixo peso 🟡`;
        cor = "orange";
        largura = 35; 
        document.body.style.backgroundColor = "#fff3cd";
    } else if (imc < 25) {
        resultado.innerText = `IMC = ${imc.toFixed(2)}, Peso Normal ✅`;
        cor = "green";
        largura = 50; // No meio
        document.body.style.backgroundColor = "#d4edda";
    } else if (imc < 30) {
        resultado.innerText = `IMC = ${imc.toFixed(2)}, Acima do peso 🟠`;
        cor = "orange";
        largura = 75; 
        document.body.style.backgroundColor = "#fff3cd";
    } else {
        resultado.innerText = `IMC = ${imc.toFixed(2)}, Obesidade 🔴`;
        cor = "red";
        largura = 100; // Barra cheia
        document.body.style.backgroundColor = "#f8d7da";
    }

    // A MÁGICA ACONTECE AQUI:
    resultado.style.color = cor;
    marcador.style.width = largura + "%"; // Faz a barra deslizar
    marcador.style.backgroundColor = cor; // Muda a cor da barra
}

function limpar() {
    document.getElementById('peso').value = "";
    document.getElementById('altura').value = "";
    document.getElementById('resultado').innerText = "";
    document.body.style.backgroundColor = "";
    
    // Reseta a barrinha
    let marcador = document.getElementById('marcador');
    marcador.style.width = "0%";
}