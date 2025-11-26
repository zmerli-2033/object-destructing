/*        Version classique : 
const personne = {
    nom: "Mohamed",
    age: 33,
    adresse: { rue: 14, ville: "Tunis" }
};*/

/*const nom = personne.nom;
const age = personne.age;
const rue = personne.adresse.rue;
const ville = personne.adresse.ville;

console.log(nom, age, rue, ville);*/


//est identique à:
//const {nom,age,adresse:{rue},adresse:{ville}}=personne
//console.log(nom,age,rue,ville)




// Destructing avec fonction : 

const personne = {
    nom: "Mohamed",
    age: 33,
    adresse: { rue: 14, ville: "Tunis" }
};

function presentation({ nom, age, adresse: { rue, ville } }) {
    console.log("salut", nom, age, rue, ville);
}

presentation(personne);
