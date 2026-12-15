<?php

namespace App\Filament\Resources\Employees\Schemas;

use Filament\Schemas\Schema;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\DatePicker;
use Filament\Forms\Components\Select;
use Filament\Forms\Components\FileUpload;
use Filament\Forms\Components\TextArea;
use Filament\Forms\Components\ToggleButtons;
use App\Models\Department;
use App\Enums\Type;

class EmployeeForm
{
    public static function configure(Schema $schema): Schema
    {
        return $schema
            ->components([
                TextInput::make("name"),
                
                FileUpload::make("image")
                ->disk('public'),
                
                TextInput::make("email")
                ->unique(),

                //TextInput::make('email')
                // ->numeric()
                // ->inputMode('decimal'),
                
                DatePicker::make("start_date"),
                
                Select::make('department_id')
                ->label("department")
                ->options(Department::pluck('name', 'id')) // pluck('name', 'id') creates [id => name] pairs
                ->searchable(),
                
                // Select::make('department_id') // This is your foreign key column on the employees table
                // ->relationship('department', 'name') // Matches public function department() in your Employee model
                // ->searchable()
                // ->required(),
                
                ToggleButtons::make("type")
                ->label("Type")
                ->options(Type::class),
            ]);
    }
}
