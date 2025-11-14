const { log } = require("console");

const prompt = require("prompt-sync")();
let celsius=Number(prompt("Ingrese la temperatura "))
if (celsius >= 0 && celsius >= 0){ 
let fh=(celsius*1.8)+32
let kelvin=celsius+273.15

console.log(`La temperatura ingresada fue de ${celsius}°C
Su equivalencia en Fahrenheit es de ${fh}°F
Su equivalencia en kelvin es de ${kelvin}K`)
}else{
console.log("Ingrese un valor numerico")
}