<?php

namespace App\Filament\Resources\Employees\Tables;

use Filament\Actions\BulkActionGroup;
use Filament\Actions\DeleteBulkAction;
use Filament\Actions\EditAction;
use Filament\Actions\DeleteAction;

use Filament\Tables\Table;

use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Columns\ImageColumn;

use Filament\Support\Icons\Heroicon;


class EmployeesTable
{
    public static function configure(Table $table): Table
    {
        return $table
            ->columns([
                TextColumn::make("id")
                ->badge()
                ->color('thirdly')
                ->searchable()
                ->sortable(),

                TextColumn::make("name"),

                ImageColumn::make("image")
                ->disk("public")
                ->Width(100)
                ->imageHeight(100),
                
                TextColumn::make("email")
                ->icon(Heroicon::Envelope),


                TextColumn::make("start_date"),
                
                TextColumn::make("department.name")
                ->label("department")
                ->searchable()
                ->sortable(),

                TextColumn::make("type")
                ->label("Type")->badge(),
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
