const prompt=require("prompt-sync")();
const nom=prompt("Entrez ton nom : ");
const age=parseFloat(prompt("Entrez ton age : "));
const email=prompt ("Entrez ton email");

if (nom!="" && age>=13 && email.includes("@")){
    console.log("Formulaire valide");
}else {
    console.log("Erreur dans le formulaire");
}