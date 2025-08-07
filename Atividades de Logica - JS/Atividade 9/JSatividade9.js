const nota1 = parseFloat (prompt("Digite o valor da nota1 de 0 a 10: "))
const nota2 = parseFloat (prompt("Digite o valor da nota2 de 0 a 10: "))
const nota3 = parseFloat (prompt("Digite o valor da nota3 de 0 a 10: "))
const nota4 = parseFloat (prompt("Digite o valor da nota4 de 0 a 10: "))

let media = (nota1 + nota2 + nota3 + nota4) / 4

if (media >= 7)
{
    alert ("estado do aluno: aprovado")
}
else if (media >= 5 && media <= 6.9)
{
    alert ("estado do aluno: recuperação")
}
else
{
    alert ("estado do aluno: reprovado")
}

