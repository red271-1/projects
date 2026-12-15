<?php
require_once "Produit.php";
require_once "ProduitNumerique.php";
require_once "ProduitPhysique.php";
require_once "CommandeVerrouilleeException.php";
require_once "Commande.php";
// require_once "";

try {
    $livre = new ProduitPhysique("Livre POO PHP", 20, 1.5); // 20€, 1.5kg
    $formation = new ProduitNumerique("Formation Avancée PHP", 100); // 100€
    
    // Appliquer un code promo sur la formation (Grâce à l'interface)
    $formation->appliquerCodePromo(10); // -10% -> prix base passe à 90€
    
    $commande = new Commande();
    $commande->ajouterProduit($livre);
    $commande->ajouterProduit($formation);
    
    echo "Total de la commande : " . $commande->calculerTotal() . " €<br>";
    
    // Test de l'exception
    $commande->payer(); // Change le statut en "payée"
    $commande->ajouterProduit($livre); // Doit lever l'exception !
    
} catch (CommandeVerrouilleeException $e) {
    echo "Erreur : " . $e->getMessage();
}