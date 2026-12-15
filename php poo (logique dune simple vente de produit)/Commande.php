<?php
require_once "CommandeVerrouilleeException.php";
class Commande
{
    private array $produits = [];
    private string $statut = "en attente";

    public function payer()
    {
        $this->statut = "payee";
    }

    public function ajouterProduit(Produit $produit)
    {
            if ($this->statut == "payee") 
            {
                throw new CommandeVerrouilleeException();
            }
            else{
                $this->produits[] = $produit;
            }
    }

    public function calculerTotal()
    {
        $total = 0;

        foreach($this->produits as $produit)
        {
            $total  += $produit->calculerPrixFinal();
        }
        return $total;
    }
        
}