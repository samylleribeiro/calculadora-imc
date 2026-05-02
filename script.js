function calcularimc() {
    // 1. Pegar os valores que o usuário digitou
    let peso = parseFloat(document.getElementById('peso').value);
    let altura = parseFloat(document.getElementById('altura').value);
    let resultado = document.getElementById('resultado');

    // 2. Verificar se os campos não estão vazios
    if (isNaN(peso) || isNaN(altura)) {
        resultado.innerText = "Por favor, digite seu peso e altura para calcular seu IMC! ❌";
        resultado.style.color = "red";
        return;
    }
    // 3. calcularimc
    let imc = peso/(altura*altura);
   // 4. resultado na tela
   if (imc < 16) {
       resultado.innerText = `imc = ${imc.toFixed(2)}, Desnutrição`;
        resultado.style.color = "red";
        document.body.style.backgroundColor = "#f8d7da"; 

    } else if (imc < 18.4) {
        resultado.innerText = `imc = ${imc.toFixed(2)}, Baixo peso`;
        resultado.style.color = "orange";
        document.body.style.backgroundColor = "#fff3cd";
    }
     else if (imc < 24.9) {
        resultado.innerText = `imc = ${imc.toFixed(2)}, peso normal`;
        resultado.style.color = "green";
        document.body.style.backgroundColor = "#d4edda";

    } else if (imc < 29.9) {
        resultado.innerText = `imc = ${imc.toFixed(2)}, acima do peso`;
        resultado.style.color = "orange";
        document.body.style.backgroundColor = "#fff3cd";

    } else {
        resultado.innerText = `imc = ${imc.toFixed(2)}, Obesidade`;
        resultado.style.color = "red";
        document.body.style.backgroundColor = "#f8d7da";
    }
  }
    function limpar() {
    // Limpa os valores dos inputs
    document.getElementById('peso').value = "";
    document.getElementById('altura').value = "";
    // Limpa o texto do resultado 
    document.getElementById('resultado').innerText = "";
    document.getElementById('resultado').style.color = "black";
    document.body.style.backgroundColor = "";
}
