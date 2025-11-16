const prompt = require("prompt-sync")();
const prix= parseInt(prompt("Entres le prix"));
const categories=prompt("Entrez la categories ");
let resultat;

if(categories=="etudiant" ){
resultat =prix*(1-0.20);
console.log( resultat);
}else if(categories=="senior" ){
 resultat =prix*(1-0.30);
console.log( resultat);
}else if(categories=="autre" ){

console.log( prix);
}else{
    
}



