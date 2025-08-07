const brasil = Number (prompt ("Qual a Populção total do Brasil: "))
const china = Number (prompt ("Qual a Populção total da China: "))

let calcBrasil = brasil - china;
let calcChina = china - brasil;

if (brasil > china)
{
    alert ("Brasil é maior em População")
}
else
{
    alert ("China é maior em População")
}

