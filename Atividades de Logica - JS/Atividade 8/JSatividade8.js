const peso = parseFloat (prompt("Informe o seu Peso: "))
const altura = parseFloat (prompt("Informe sua Altura: "))

let imc = peso / (altura * altura)

if (imc <= 16.9)
{
    alert ("Muito abaixo do peso")
}
else if (imc >= 17 && imc <= 18.9)
{
    alert ("Abaixo do peso")
}
else if (imc >= 19 && imc <= 26.9)
{
    alert ("Normal")
}
else if (imc >= 27 && imc <= 31.9)
{
    alert ("Acima do peso")
}
else
{
    alert ("Obesidade")
}

