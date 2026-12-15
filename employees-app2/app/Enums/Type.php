<?php

namespace App\Enums;
// calling the haslabel and hascolor interface so we assure that we create the functions get label and get color
use Filament\Support\Contracts\HasColor;
use Filament\Support\Contracts\HasLabel;

enum Type: string implements HasLabel, HasColor
{
    // the cases we have
    case CDI = 'CDI';
    case CDD = 'CDD';
    case Temporary = 'temporary';
    case Intern = 'intern';

    public function getColor(): String|array|null
    {
        return match ($this) {
            self::CDI => "first" ,
            self::CDD => "second" ,
            self::Temporary => "third",
            self::Intern => "fourth",
        };
    }

    public function getLabel(): ?String
    {
        return ucfirst($this->value);
    }


}
