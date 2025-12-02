// - Créer une variable pour le nom de la boutique
let ShopName = "Ma boutique JS";
// - Créer une variable pour la ville
const city = "Lyon";
// - Créer une variable booléenne pour savoir si la boutique est ouverte
let isOpen = true;
// - Créer une variable pour le nombre de produits
let productcount = 0;
// - Créer une variable pour le slogan
let slogan = "Des goodies pour développeurs passionnés";
// - Afficher un message de bienvenue dans la console
//   (indice : concaténer texte + variables)

// - Afficher le slogan dans la console
console.log(slogan);
// - Selon la variable qui indique si la boutique est ouverte :
//   - afficher dans la console un message “ouverte”
//   - ou un message “fermée”
//   (indice : utiliser une condition simple avec if / else)
if (isOpen) {
    console.log("Ouverte");
} else {
    console.log("Fermée");
}

//Nouveauté EXO 2

// - Partir du slogan déjà créé à l’exercice 1

// - Créer un premier message de bienvenue en collant du texte et des variables
//   (indice : utiliser l’opérateur pour concaténer des chaînes)
let Welcome = "Bienvenue à" + " " + "Shopname";
console.log(Welcome);

// - Créer un deuxième message de bienvenue en utilisant une autre syntaxe
//   qui permet d’injecter des variables dans une chaîne
//   (indice : pensez au gabarit de chaîne avec ${...})
let Welcome2 = `Bienvenue à ${"ShopName"}`;
console.log(Welcome2);
// - Calculer la longueur du slogan
console.log(slogan.length);
// - Créer une version en majuscules du slogan
let majs = slogan.toUpperCase();
console.log(majs);
// - Créer une version du slogan où un mot est remplacé par un autre
let varre = slogan.replace("passionnés", "déterres")
console.log(varre);
//   (indice : il existe une méthode pour remplacer une partie d’un texte)
// - Afficher les deux messages, la longueur, la version majuscule
//   et la version modifiée dans la console


//Exercice 3

// priceHT = ...
let priceHT = 35;
// VAT = 0.2
let VAT = 0.2;
// priceTTC = priceHT + priceHT * VAT
let priceTTC = priceHT * (1 + VAT);

console.log("Prix HT exemple : ", priceHT)
console.log("Prix TTC exemple : ", priceTTC)

// salesCount = 0
let salecount = 0;
// salesCount++      // augmente de 1
salecount++;
console.log(salecount);
salecount++
console.log(salecount);
