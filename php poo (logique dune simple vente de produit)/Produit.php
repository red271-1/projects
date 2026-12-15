<?php
abstract class Produit{
    protected $nom, $prixBase;

    public function __construct($nom,$prixBase)
    {
        $this->nom = $nom;
        $this->prixBase = $prixBase;
    }

    public function getPrixBase()
    {
        return $this->prixBase;
    }

    abstract public function calculerPrixFinal();

    

}