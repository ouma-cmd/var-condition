const propmt=require("prompt-sync")();
const pays=propmt("Entrez ton pays : ");
const age=parseFloat(propmt("Entrez ton Age : "));

if(pays=="France" && age>=18){
    console.log("tu es majeur");

}else if (pays=="France" && age<18 ){
    console.log("tu es mineur");

}else if (pays=="US" && age>=21){
    console.log("tu es majeur");

}else if  (pays=="US" && age<21){
    console.log("tu es mineur");
}else {
    
}
