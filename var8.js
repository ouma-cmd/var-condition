const prompt =require("prompt-sync")();
const age =parseFloat(prompt("Entrez ton age : "));
const permisReponse = prompt("Avez-vous un permis de conduire (oui/non) : ");
const véhiculeReponse = prompt("Avez-vous un véhicule (oui/non) : ");

const permis = (permisReponse.toLowerCase() === "oui");
const véhicule = (véhiculeReponse.toLowerCase() === "oui");

if (permis==true && véhicule==true){
    console.log("Prêt à conduire");
}else if (permis==false && véhicule==true){
    console.log("you have not permis ");
}else if(permis==true && véhicule==false){
    console.log("you have not véhicule ");
}else {

}