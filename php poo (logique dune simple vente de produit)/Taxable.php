<?php
trait Taxable{
    public function appliquerTVA($prix)
    {
        return $prix *1.2;
    }
}