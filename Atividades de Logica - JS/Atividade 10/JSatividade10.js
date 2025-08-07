const ladoA = parseFloat (prompt("Fale o Lado1 do triangulo: "))
const ladoB = parseFloat (prompt("Fale o Lado2 do triangulo: "))
const ladoC = parseFloat (prompt("Fale o Lado3 do triangulo: "))

if (ladoA == ladoB && ladoB == ladoC)
{
    alert ("Tipo de triango: Equilátero")
}
else if (ladoA == ladoB  || ladoA == ladoC || ladoB == ladoC)
{
    alert ("Tipo de triango: Isósceles")
}
else
{
    alert ("Tipo de triango: Escaleno")
}