<?php

namespace App\Filament\Resources\Cars\Schemas;

use Filament\Schemas\Schema;

use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\FileUpload;
use Filament\Forms\Components\Select;

class CarForm
{
    public static function configure(Schema $schema): Schema
    {
        return $schema
            ->components([
                FileUpload::make("image")
                ->disk("public"),

                TextInput::make('name'),
                
                TextInput::make('price'),
                
                TextInput::make('description'),

                Select::make("category_id")
                ->label("category")
                ->relationship("category","name"),
            ]);
    }
}
