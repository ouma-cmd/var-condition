const prompt = require("prompt-sync")();

const n1 = parseFloat(prompt("Entrez le premier nombre : "));
const n2 = parseFloat(prompt("Entrez le deuxième nombre : "));
const n3 = parseFloat(prompt("Entrez le troisième nombre : "));

let arr = [n1, n2, n3];


if (n1 !== n2 && n1 !== n3 && n2 !== n3) {

    arr.sort((a, b) => b-a); 

    console.log("Ordre croissant :", arr);

} else {
    console.log("Les nombres doivent être uniques");
}
