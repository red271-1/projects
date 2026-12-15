<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use App\Models\Department;
use App\Enums\Type;

// the model function that we need so the images when they replaced or changed 
use Illuminate\Support\Facades\Storage;

class Employee extends Model
{
    /** @use HasFactory<\Database\Factories\EmployeeFactory> */
    use HasFactory;

    protected $guarded =[];

    protected $casts = [
        'type' => Type::class,
    ];

    public function department(){
        return $this->belongsTo(Department::class);
    }
    // the model function that we need so the images when they replaced or changed 
    protected static function booted():void{
        static::deleting(function (Employee $employee){
            if($employee->image){
                Storage::disk('public')->delete($employee->image);
            }
        });

        static::updating(function (Employee $employee){
            if($employee->isDirty('image') && $employee->getOriginal('image')){
                Storage::disk('public')->delete($employee->getOriginal('image'));
            }
        });
    }



}
