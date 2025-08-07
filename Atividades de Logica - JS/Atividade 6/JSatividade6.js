const valor1 = parseInt (prompt("Digite o Valor 1: "))

const valor2 = parseInt (prompt("Digite o Valor 2: "))

const valor3 = parseInt (prompt("Digite o Valor 3: "))

if (valor1 >= valor2 && valor1 >= valor3) 
{    
    alert("O Valor 1 é o maior!!");
} 
else if (valor2 >= valor1 && valor2 >= valor3) 
{
    alert("O Valor 2 é o maior!!");
} 
else
{
    alert("O Valor 3 é o maior!!");
}