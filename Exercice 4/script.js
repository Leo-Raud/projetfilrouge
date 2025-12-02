// // - Créer une variable pour le nom de la boutique
// let ShopName = "Ma boutique JS";
// // - Créer une variable pour la ville
// const city = "Lyon";
// // - Créer une variable booléenne pour savoir si la boutique est ouverte
// let isOpen = true;
// // - Créer une variable pour le nombre de produits
// let productcount = 0;
// // - Créer une variable pour le slogan
// let slogan = "Des goodies pour développeurs passionnés";
// // - Afficher un message de bienvenue dans la console
// //   (indice : concaténer texte + variables)

// // - Afficher le slogan dans la console
// console.log(slogan);
// // - Selon la variable qui indique si la boutique est ouverte :
// //   - afficher dans la console un message “ouverte”
// //   - ou un message “fermée”
// //   (indice : utiliser une condition simple avec if / else)
// if (isOpen) {
//     console.log("Ouverte");
// } else {
//     console.log("Fermée");
// }

// //Nouveauté EXO 2

// // - Partir du slogan déjà créé à l’exercice 1

// // - Créer un premier message de bienvenue en collant du texte et des variables
// //   (indice : utiliser l’opérateur pour concaténer des chaînes)
// let Welcome = "Bienvenue à" + " " + "Shopname";
// console.log(Welcome);

// // - Créer un deuxième message de bienvenue en utilisant une autre syntaxe
// //   qui permet d’injecter des variables dans une chaîne
// //   (indice : pensez au gabarit de chaîne avec ${...})
// let Welcome2 = `Bienvenue à ${"ShopName"}`;
// console.log(Welcome2);
// // - Calculer la longueur du slogan
// console.log(slogan.length);
// // - Créer une version en majuscules du slogan
// let majs = slogan.toUpperCase();
// console.log(majs);
// // - Créer une version du slogan où un mot est remplacé par un autre
// let varre = slogan.replace("passionnés", "déterres")
// console.log(varre);
// //   (indice : il existe une méthode pour remplacer une partie d’un texte)
// // - Afficher les deux messages, la longueur, la version majuscule
// //   et la version modifiée dans la console


// //Exercice 3

// // priceHT = ...
// let priceHT = 35;
// // VAT = 0.2
// let VAT = 0.2;
// // priceTTC = priceHT + priceHT * VAT
// let priceTTC = priceHT * (1 + VAT);

// console.log("Prix HT exemple : ", priceHT)
// console.log("Prix TTC exemple : ", priceTTC)

// // salesCount = 0
// let salecount = 0;
// // salesCount++      // augmente de 1
// salecount++;
// console.log(salecount);
// salecount++
// console.log(salecount);
/*************************************************
 * EXERCICE 3 - Nombres, calculs & TVA
 * Notions : opérations mathématiques, incrémentation
 *************************************************/

/* --- Correction Exercice 1 & 2 --- */

const shopName = "Ma Boutique JS";
const city = "Lyon";
let isOpen = true;
let productCount = 3;
let slogan = "Des goodies pour développeurs passionnés !";

const taglineElement = document.querySelector(".site-tagline");
if (taglineElement) {
    taglineElement.textContent =
        "Bienvenue dans " + shopName + " à " + city + " 👋";
}

const yearSpan = document.getElementById("year");
if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
}

let welcomeMessage =
    "Bienvenue dans " + shopName + " située à " + city + " !";
let welcomeMessage2 = `Bienvenue dans ${shopName} à ${city} !`;
let sloganLength = slogan.length;
let sloganUppercase = slogan.toUpperCase();
let sloganModified = slogan.replace("goodies", "trésors");

/* --- Nouveautés Exercice 3 --- */

// Prix d'exemple et TVA


let examplePriceHT = 20;
const TVA = 0.2;

let examplePriceTTC = examplePriceHT + (examplePriceHT * TVA);

console.log("Prix HT exemple :", examplePriceHT);
console.log("Prix TTC exemple :", examplePriceTTC);

// Compteur de ventes
let salesCount = 0;
salesCount++;
salesCount++;

console.log("Nombre de ventes :", salesCount);


/* --- Rendu visuel Exo 3 --- */

const cartTotalHeader = document.getElementById("cart-total");
const cartTotalAside = document.getElementById("cart-total-aside");

if (cartTotalHeader) {
    cartTotalHeader.textContent = examplePriceTTC.toFixed(2) + " €";
}
if (cartTotalAside) {
    cartTotalAside.textContent = examplePriceTTC.toFixed(2) + " €";
}

const cartMessageElement = document.getElementById("cart-message");
if (cartMessageElement) {
    cartMessageElement.textContent =
        "Exemple de prix TTC affiché dans le panier (exercice 3).";
}

console.log("Exercice 3 chargé ✅");

// Exercice 4 :

// function calculatePriceTTC(priceHT):
//     TTC = priceHT + priceHT * VAT
//     return TTC

function calculatePriceTTC(priceHT) {
    let TTC = priceHT + priceHT * VAT;
    return TTC;
}
let VAT = 0.2;
calculatePriceTTC(12.99);
console.log("hfdjskhdskf: " + calculatePriceTTC(12.99));

// function formatPrice(price):
//     formatted = price.toFixed(2)
//     return formatted + " €"

function formatPrice(price) {
    let prixformat = price.toFixed(2);
    // console.log("priceform: " + price.toFixed(2));

    return prixformat;
}

formatPrice(calculatePriceTTC(12.99));
console.log("dlksqjoireziroruoi: " + formatPrice(calculatePriceTTC(12.99)));

// console.log(TTC);

// test1 = calculatePriceTTC(10)
// console.log(formatPrice(test1))

calculatePriceTTC(10);
console.log("le prix TTC est de : " + calculatePriceTTC(10)) + "€";

// test2 = calculatePriceTTC(19.99)
// console.log(formatPrice(test2))

calculatePriceTTC(19.99)
console.log("le prix TTC est de : " + calculatePriceTTC(19.99)) + "€";

formatPrice(calculatePriceTTC(19.99));
console.log("le prix TTC arrondi est de : " + formatPrice(calculatePriceTTC(19.99)) + "€");

