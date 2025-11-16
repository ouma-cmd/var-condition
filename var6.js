const prompt=require("prompt-sync")();
const note=parseFloat(prompt("entrez la note entre 0 et 20 : "));

if (note==20){
    console.log("Parfait 🎉");
}else if (note>=16 && note<=19){
    console.log("Très bien");
}else if (note>=12 && note<=15){
    console.log("Assez bien");
}else if (note>=10 && note<=11){
    console.log("Peut mieux faire");
}else if (note<10 && note>=0) {
    console.log("Échec");
}else {
     console.log("Note invalide");
}