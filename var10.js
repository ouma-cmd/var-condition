const prompt=require("prompt-sync")();

let motpasse="oumaima1234";

let mdp=prompt("Entrez le mot  de passe: ");


let tentatives = 1;

while (mdp !== motpasse && tentatives < 3){
    console.log("repeat mot de passe: ");

    mdp=prompt("Entrez le mot  de passe :");
    tentatives++;
}
    if(mdp === motpasse){
console.log("Accès autorisé ");
}else {
    console.log("Accès bloqué");
}