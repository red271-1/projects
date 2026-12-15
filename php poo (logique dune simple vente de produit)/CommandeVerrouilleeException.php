<?php
class CommandeVerrouilleeException extends Exception{
    public function __construct($message = "impossible d'ajouter d'autres produit la commande est deja paye", $code = 0, ? Throwable $previous = null )
    {
        parent::__construct($message,$code,$previous);
    }
}