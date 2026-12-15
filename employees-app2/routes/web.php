<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\EmployeeController;
use App\Http\Controllers\DepartmentController;
use App\Http\Controllers\FormController;

Route::get('/', function () {
    return view('welcome');
});

Route::get('/employees',[EmployeeController::class,"index"]);
Route::get('/departments',[DepartmentController::class,"index"]);


// test for the get of the data from a form and put it in the db

Route::get("/form",[FormController::class,"index"])->name("form");
Route::post("/form/store",[FormController::class, "store"])->name("store");





