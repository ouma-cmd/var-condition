const prompt =require("prompt-sync")();
const montant_achate=parseFloat(prompt("Entrez la montant d'achat: "));
const pays =prompt("Entrez le pays: ");


if (montant_achate>=50){
    console.log("livraison gratuite");

}else if (pays=="France"){
  let total=montant_achate+5;
  console .log(total);

}else {
    
    total=montant_achate+10;
    console.log(total);

}