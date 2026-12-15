<?php

use App\Http\Controllers\SiteController;
use Illuminate\Support\Facades\Route;

Route::get('/',[SiteController::class,'home'] )->name('home');

// Route::inertia('/cars','M_Pages/cars')->name('cars');
Route::get('/cars/{id?}',[SiteController::class, 'cars'])->whereNumber("id")->name('cars');


Route::get('/contact', [SiteController::class, 'create'])->name('contact.create');
Route::post('/contact', [SiteController::class, 'store'])->name('contact.store');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::inertia('dashboard', 'dashboard')->name('dashboard');
});

require __DIR__.'/settings.php';
