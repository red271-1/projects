<?php
require_once "Produit.php";
require_once "Taxable.php";
require_once "promotable.php";

class ProduitNumerique extends Produit implements Promotable
{
    use Taxable;
    public function calculerPrixFinal()
    {
        return $this->appliquerTVA($this->prixBase) ;
    }

    public function appliquercodePromo($pourcentage)
    {
        $this->prixBase  = $this->prixBase - ($this->prixBase * ($pourcentage/100));
    }

}