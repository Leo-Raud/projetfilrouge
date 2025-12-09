/*************************************************
 * EXERCICE 4 - Fonctions de prix
 * Notions : function, paramètres, return, toFixed
 *************************************************/

/* --- Correction Exercice 1, 2 & 3 --- */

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

const TVA = 0.2;
let examplePriceHT = 20;
let examplePriceTTC = examplePriceHT + examplePriceHT * TVA;
let salesCount = 2;

/* --- Nouveautés Exercice 4 --- */

// Fonction qui calcule un prix TTC à partir d'un prix HT
function calculatePriceTTC(priceHT) {
    return priceHT + priceHT * TVA;
}

// Fonction qui formate un prix en "xx,xx €"
function formatPrice(price) {
    return price.toFixed(2).replace(".", ",") + " €";
}

// Tests dans la console
console.log("Prix TTC pour 10€ HT :", formatPrice(calculatePriceTTC(10)));
console.log(
    "Prix TTC pour 19,99€ HT :",
    formatPrice(calculatePriceTTC(19.99))
);

/* --- Rendu visuel Exo 4 --- */

const cartMessageElement = document.getElementById("cart-message");
if (cartMessageElement) {
    cartMessageElement.textContent =
        "Les fonctions de calcul et de formatage des prix sont prêtes ✅";
}

console.log("Exercice 4 chargé ✅");

/* --- Nouveautés Exercice 5 --- */

// - Créer des variables pour :
//   nom du produit (featuredProductName), prix HT (featuredProductPriceHT), description (featuredProductDescription), image (featuredProductImage)
let featuredProductName = "pull";
let featuredProductPriceHT = 22.99;
let featuredProductDescription = "voici un super pull avec un renard brodé";
let featuredProductImage = "https://solly-creaandco.fr/wp-content/uploads/2024/10/Citrouille-1-800x1067.png";
// - Récupérer la section HTML où afficher le produit
const card = document.getElementById("product-list");
//   (indice : utilisez une méthode du DOM qui sélectionne un élément par son id)

// - Définir une fonction (createFeaturedProductCard()) qui :
//     • crée un conteneur pour la carte
function createFeaturedProductCard() {

    const image = document.createElement("img");
    image.src = featuredProductImage;
    image.classList.add("product-image");

    let H3 = document.createElement("h3");
    H3.textContent = featuredProductName;
    H3.classList.add("product-title");

    let price = formatPrice(calculatePriceTTC(featuredProductPriceHT));
    let priceitem = document.createElement("p");
    priceitem.textContent = price;
    priceitem.classList.add("product-price");


    let descriptionitem = document.createElement("p");
    descriptionitem.textContent = featuredProductDescription;
    descriptionitem.classList.add("product-description");

    card.appendChild(image);
    card.appendChild(H3);
    card.appendChild(priceitem);
    card.appendChild(descriptionitem);
    card.classList.add("product-card");

    return card;
}
console.log(createFeaturedProductCard());

//       (indice : il existe une méthode du DOM pour créer un élément HTML)
//     • crée une image :
//         - lui donner la source de l'image
//       (indice : pensez aux propriétés des balises <img>)
//     • crée un titre et lui mettre le nom du produit
//       (indice : une propriété permet d’écrire du texte dans un élément)
//     • calcule le prix TTC en utilisant la fonction vue dans l’exercice précédent
//       (indice : vous avez déjà une fonction qui fait un calcul à partir du prix HT)
//     • formate ce prix TTC avec la fonction prévue pour ça
//     • crée un paragraphe pour afficher le prix TTC
//     • crée un autre paragraphe pour la description
//     • assemble tous les éléments dans le conteneur
//       (indice : pensez à une méthode qui ajoute un enfant dans un élément)
//     • retourne ce conteneur

// - Avant d’afficher la carte, vider ce qu’il y a déjà dans la section
//   (indice : il existe une propriété qui permet de supprimer tout le contenu HTML d’un élément)

// - Appeler la fonction pour créer la carte

// - Ajouter le résultat dans la section prévue
//   (indice : même méthode que pour assembler les éléments dans la carte)



/* --- Nouveautés Exercice 6 --- */

// - créer tableau (productNames)

let productNames = ["T-shirt", "Mug", "porte clés", "pull"];

// - créer tableau (productPricesHT)

let productPricesHT = [15.99, 8.5, 5.0, 22.99];

// - afficher dans la console la longueur du tableau (le nombre d'éléments à l'intérieur)

console.log("Nombre de produits :", productNames.length);

// - définir fonction (afficherProduitsConsole()):
//   - `Pour chaque nom dans mon tableau productNames:`
//     (indice : il faudra récupérer l'index de chaque nom en plus. Donc on doit récupérer 2 informations.)
//       - récupérer prix HT via `prixHT[index]`
//       - calculer le prix TTC (avec une fonction créée plus tôt dans nos exercices)
//       - formatter prix (avec une fonction créée plus tôt dans nos exercices)
//       - afficher dans la console la phrase : "Produit : Nom — Prix : XX,XX €"
function afficherProduitsConsole() {
    productNames.forEach(element => {
        const prixTTC = calculatePriceTTC(productPricesHT[productNames.indexOf(element)]);
        const prixFormatte = formatPrice(prixTTC);
        //
        console.log("Le produit " + element + " à pour prix " + prixFormatte + " €");
    });
}

// let i = -1;
// productNames.forEach(element => {
//     // console.log(element);
//     // console.log(productNames.indexOf(element));
//     // console.log(productPricesHT[productNames.indexOf(element)]);
//     // console.log("Le produit " + element + " à pour prix " + productPricesHT[productNames.indexOf(element)] + " €");

//     i++;
//     console.log(productNames[i]);
//     console.log(productPricesHT[i]);

//     // console.log(
//     // "le produit " + element + " à pour prix " + productPricesHT(index));

// });


// - appeler la fonction
afficherProduitsConsole();