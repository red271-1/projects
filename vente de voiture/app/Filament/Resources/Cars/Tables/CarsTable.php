<?php

namespace App\Filament\Resources\Cars\Tables;

use Filament\Actions\BulkActionGroup;
use Filament\Actions\DeleteBulkAction;
use Filament\Actions\EditAction;
use Filament\Actions\DeleteAction;
use Filament\Tables\Table;

use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Columns\ImageColumn;

class CarsTable
{
    public static function configure(Table $table): Table
    {
        return $table
            ->columns([
                ImageColumn::make('image')
                ->disk('public'),

                TextColumn::make("name")
                ->sortable()
                ->searchable(),
                
                TextColumn::make("price")
                ->sortable()
                ->searchable(),

                TextColumn::make("description")
                ->sortable()
                ->searchable(),

                TextColumn::make("category.name")
                ->label("category")
                ->sortable()
                ->searchable(),
                // ->relationship("c")



            ])
            ->filters([
                //
            ])
            ->recordActions([
                EditAction::make(),
                DeleteAction::make(),
            ])
            ->toolbarActions([
                BulkActionGroup::make([
                    DeleteBulkAction::make(),
                ]),
            ]);
    }
}
