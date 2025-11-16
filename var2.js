const prompt=require("prompt-sync")();
const n=parseInt(prompt("Entrez la nomber"));

if (n==8){
    console.log("Exact !");
}else if (n>8){
    console.log("Trop bas");
}else if (n<8){
    console.log("Trop haut");
}else{

}
