<?php
require_once "Produit.php";
require_once "Taxable.php";

class ProduitPhysique extends Produit{
    use Taxable;
    private $poids;

    public function __construct($nom, $prixBase,$poids)
    {
        parent::__construct($nom, $prixBase);
        $this->poids = $poids;
    }

    public function calculerPrixFinal()
    {
        $prix = $this->prixBase + (5 * $this->poids);
        return $this->appliquerTVA($prix);
    }
}