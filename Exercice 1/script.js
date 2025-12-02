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