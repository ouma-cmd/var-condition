const prompt =require ("prompt-sync")();
const salaire_brut=parseInt(prompt("Entres salaire brut: "));
const statut=prompt("Entrez statut: ");
let salaire_net;

if(statut==="CDI"){
    salaire_net=salaire_brut *(1 - 0.22);
    console.log(salaire_net);
}else if(statut=="CDD"){
    salaire_net=salaire_brut*(1-0.18);
    console.log(salaire_net);
}else if(statut=="Stage"){
    salaire_net=salaire_brut*(1-0.10);
    console.log(salaire_net);
}else {

}

if (salaire_net !== undefined) {
    console.log("Le salaire net est: " + salaire_net.toFixed(2) + " dh");
}