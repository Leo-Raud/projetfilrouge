/*************************************************
 * EXERCICE 6 - Tableaux simples & foreach
 * Notions : tableaux simples, foreach, index,
 *           réutilisation des fonctions de prix
 *************************************************/

/* --- Correction Exercice 1 - Variables & infos de base --- */

const shopName = "Ma Boutique JS";
const city = "Lyon";
let isOpen = true;
let productCount = 3;
let slogan = "Des goodies pour développeurs passionnés !";

console.log("Bienvenue dans " + shopName + " située à " + city);
console.log("Slogan :", slogan);

if (isOpen) {
    console.log("La boutique est ouverte.");
} else {
    console.log("La boutique est fermée.");
}

const taglineElement = document.querySelector(".site-tagline");
if (taglineElement) {
    taglineElement.textContent = `Bienvenue dans ${shopName} à ${city} 👋`;
}

const yearSpan = document.getElementById("year");
if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
}

/* --- Correction Exercice 2 - Strings & messages --- */

let welcomeMessage =
    "Bienvenue dans " + shopName + " située à " + city + " !";
let welcomeMessage2 = `Bienvenue dans ${shopName} à ${city} !`;

let sloganLength = slogan.length;
let sloganUppercase = slogan.toUpperCase();
let sloganModified = slogan.replace("goodies", "trésors");

console.log("welcomeMessage :", welcomeMessage);
console.log("welcomeMessage2 :", welcomeMessage2);
console.log("Longueur du slogan :", sloganLength);
console.log("Slogan en majuscules :", sloganUppercase);
console.log("Slogan modifié :", sloganModified);

const cartMessageElementEx2 = document.getElementById("cart-message");
if (cartMessageElementEx2) {
    cartMessageElementEx2.textContent =
        sloganModified + ` (${sloganLength} caractères dans le slogan original)`;
}

/* --- Correction Exercice 3 - Nombres & calculs --- */

let priceHTExample = 20;
const TVA = 0.2;

let priceTTCExample = priceHTExample + priceHTExample * TVA;

console.log("Prix HT d'exemple :", priceHTExample);
console.log("Prix TTC d'exemple :", priceTTCExample);

let salesCount = 0;
salesCount++;
console.log("Nombre de ventes après incrémentation :", salesCount);

/* --- Correction Exercice 4 - Fonctions de prix --- */

function calculatePriceTTC(priceHT) {
    return priceHT + priceHT * TVA;
}

function formatPrice(price) {
    return price.toFixed(2) + " €";
}

console.log("Test TTC :", formatPrice(calculatePriceTTC(10)));

/* --- Correction Exercice 5 - Produit vedette (DOM, sans objets) --- */

let featuredProductName = "T-shirt Code & Chill";
let featuredProductPriceHT = 19.99;
let featuredProductDescription = "Parfait pour coder confortablement.";
let featuredProductImage = "https://solly-creaandco.fr/wp-content/uploads/2024/10/Citrouille-1-800x1067.png";

const productList = document.getElementById("product-list");

function createFeaturedProductCard() {
    const article = document.createElement("article");
    article.classList.add("product-card");

    const img = document.createElement("img");
    img.src = featuredProductImage;
    img.alt = featuredProductName;

    const title = document.createElement("h3");
    title.textContent = featuredProductName;

    const priceElt = document.createElement("p");
    priceElt.textContent = formatPrice(calculatePriceTTC(featuredProductPriceHT));

    const desc = document.createElement("p");
    desc.textContent = featuredProductDescription;

    article.appendChild(img);
    article.appendChild(title);
    article.appendChild(priceElt);
    article.appendChild(desc);

    return article;
}

// if (productList) {
//     productList.innerHTML = "";
//     productList.appendChild(createFeaturedProductCard());
// }

/* --- Nouveautés Exercice 6 - foreach sur tableaux simples --- */

// 1) Deux tableaux synchronisés
const productNames = ["T-shirt JS", "Mug Debug", "Sticker Bug Free"];
const productPricesHT = [19.99, 9.99, 2.5];

console.log("Nombre de produits :", productNames.length);

// 2) Fonction d'affichage console
function displayProductsInConsole() {
    productNames.forEach((name, index) => {
        const priceHT = productPricesHT[index];
        const priceTTC = calculatePriceTTC(priceHT);
        const formattedPrice = formatPrice(priceTTC);

        console.log(`${index + 1} - ${name} — ${formattedPrice} TTC`);
    });
}

displayProductsInConsole();

console.log("Exercice 6 chargé ✅");

/* --- Exercice 7 - Tableaux d'objets & affichage DOM --- */

// - Créer un tableau contenant plusieurs produits
//   (chaque produit regroupe ses informations dans une même structure)
//   (indice : utiliser une syntaxe qui permet de stocker plusieurs propriétés ensemble)

// - Chaque produit doit au minimum contenir :
//     • un identifiant
//     • un nom
//     • un prix HT
//     • une description
//     • une image (URL)
let liste_article = [
    {
        id: 1,
        Nom: "T-shirt",
        priceHT: 15.99,
        description: "voici un super T-shirt avec un renard brodé",
        imageUrl: "https://solly-creaandco.fr/wp-content/uploads/2024/10/Citrouille-1-800x1067.png",
    },
    {
        id: 2,
        Nom: "Mug",
        priceHT: 30.5,
        description: "voici un super mug pour vos meilleures boissons chaudes",
        imageUrl: "https://solly-creaandco.fr/wp-content/uploads/2024/10/Citrouille-1-800x1067.png",
    },
    {
        id: 3,
        Nom: "Pull",
        priceHT: 12.5,
        description: "voici un super pull pour vous tenir chaud en hiver",
        imageUrl: "https://solly-creaandco.fr/wp-content/uploads/2024/10/Citrouille-1-800x1067.png",
    },
    {
        id: 4,
        Nom: "Veste",
        priceHT: 38.5,
        description: "voici une super veste pour vous tenir chaud en hiver",
        imageUrl: "https://solly-creaandco.fr/wp-content/uploads/2024/10/Citrouille-1-800x1067.png",
    },
]
// - Récupérer la zone du DOM où tous les produits doivent être affichés
// don't forget this step !!!


function productcard(produit) {
    let card = document.createElement("article");
    card.classList.add("product-card");

    const image = document.createElement("img");
    image.src = produit.imageUrl;
    image.classList.add("product-image");

    let H3 = document.createElement("h3");
    H3.textContent = produit.Nom;
    H3.classList.add("product-title");

    let price = formatPrice(calculatePriceTTC(produit.priceHT));
    let priceitem = document.createElement("p");
    priceitem.textContent = price;
    priceitem.classList.add("product-price");

    let descriptionitem = document.createElement("p");
    descriptionitem.textContent = produit.description;
    descriptionitem.classList.add("product-description");

    let button = document.createElement("button");
    button.textContent = "Ajouter au panier";
    button.classList.add("btn-add");

    button.addEventListener("click", function () {
        addToCart(produit);
        updateCartDisplay();
    })

    card.appendChild(image);
    card.appendChild(H3);
    card.appendChild(priceitem);
    card.appendChild(descriptionitem);
    card.appendChild(button);


    return card;
}

// productcard(productLists[0]);

function displayProductsInPage() {
    liste_article.innerHTML = "";
    liste_article.forEach((produit) => {
        productList.appendChild(productcard(produit));
    });
}

// - Adapter ou créer une fonction qui :
//     • reçoit un produit en paramètre
//     • crée un conteneur pour la carte
//     • crée les éléments nécessaires (image, nom, prix TTC, description)
//     • utilise les propriétés du produit pour remplir ces éléments
//     • réutilise les fonctions de calcul et de formatage de prix
//     • renvoie la carte complète

// - Créer une fonction qui :
//     • vide le contenu de la zone d’affichage des produits
//     • parcourt le tableau de produits
//     • pour chaque produit :
//         - crée une carte à partir de ce produit
//         - ajoute cette carte dans la zone d’affichage

// - Appeler cette fonction pour afficher tous les produits dans la page


//  /* --- Exercice 8 - mise à jour du panier (DOM & tableaux d'objets) --- */

let cartItemCount = 0;
let cartTotal = 0;

let cartCountHeader = document.getElementById("cart-count");
let cartTotalHeader = document.getElementById("cart-total");
let cartCountAside = document.getElementById("cart-count-aside");
let cartTotalAside = document.getElementById("cart-total-aside");
let cartMessage = document.getElementById("cart-message");

function getCartMessage(total) {
    if (cartTotal === 0) {
        return "Votre panier est vide.";
    }
    else if (cartTotal < 50) {
        return "Encore " + formatPrice(50 - cartTotal) + " pour atteindre un panier de 50€ et bénéficier de la livraison gratuite !";
    }
    else {
        return "Félicitations 🎉 ! Vous bénéficiez de la livraison gratuite.";
    }
}

getCartMessage(cartTotal);
console.log(getCartMessage(cartTotal));

function updateCartDisplay() {
    if (cartCountHeader != null) {
        cartCountHeader.textContent = cartItemCount;
    }
    if (cartTotalHeader != null) {
        cartTotalHeader.textContent = formatPrice(cartTotal);
    }
    if (cartCountAside != null) {
        cartCountAside.textContent = cartItemCount;
    }
    if (cartTotalAside != null) {
        cartTotalAside.textContent = formatPrice(cartTotal);
    }
    if (cartMessage != null) {
        cartMessage.textContent = getCartMessage(cartTotal);
    }
}

/* --- Exercice 9 - rendre clicable les articles et mettre à jour le panier--- */

function addToCart(produit) {

    let prixArticle = calculatePriceTTC(produit.priceHT);
    cartTotal = cartTotal + prixArticle;
    cartItemCount++;
}

displayProductsInPage();
updateCartDisplay();

