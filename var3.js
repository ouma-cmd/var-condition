const prompt=require("prompt-sync")();
const note1=parseInt(prompt("Entre la premiere note : "));
const note2=parseInt(prompt("Entre la deuxiem note : "));
const note3=parseInt(prompt("Entre la troixiem note : "));

let moyenne=(note1+note2+note3)/3;

if (moyenne>=16){
    console.log("Excellent");
}else if (moyenne>=12 && moyenne<=15){
    console.log("Bien");
}else if (moyenne>=10 && moyenne<=11){
    console.log("Passable");
}else{
    console.log("Échec");
}