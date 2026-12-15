<?php

namespace App\Http\Controllers;

use App\Models\Car;
use App\Models\Contact;
use App\Models\Category;
use Illuminate\Http\Request;
use Inertia\Inertia;

class SiteController extends Controller
{
    public function home(){
        $latest_cars = Car::with("category")->latest()->limit(4)->get();

        return Inertia::render('M_Pages/home',[
            'latest_cars' => $latest_cars
        ]);
    }
// the new way
public function cars(?int $id = null)
{

        $cars = Car::with('category')
        ->when($id,fn ($q) => $q->where("category_id",$id))
        ->get();

    

    return Inertia::render('M_Pages/cars', [
        'cars' => $cars,
        'categories' => Category::select('id', 'name')->get(),
        'activeCategory' => $id,
    ]);
}


// the older way
    // public function cars(){
    //     $cars = Car::with("category")->get();

    //     return Inertia::render('M_Pages/cars',[
    //         'cars' => $cars
    //     ]);
    // } 
    
    // public function filter($id){

    //     $filtered = Car::with("category")->where("category_id", $id)->get();

    //     return Inertia::render('M_Pages/cars',[
    //             'cars' => $filtered
    //     ]);

    // }

    public function create()
    {
        return Inertia::render('M_Pages/contact');
    }

    // Stores the data
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name'    => 'required|string|max:255',
            'email'   => 'required|email|max:255',
            'source'   => 'required|max:255',
        ]);

        Contact::create($validated);

        // return redirect()->route("cars");
        return redirect()->back();
    }
}
