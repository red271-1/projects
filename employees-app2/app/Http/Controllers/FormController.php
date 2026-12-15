<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\models\Department;
use App\models\Employee;
use App\enums\Type;


class FormController extends Controller
{

    public function index(){
        $departments = Department::all();
        $types = Type::cases();
        return view("form",compact("departments", "types"));
    }
    public function store(Request $request){

        // the file thing
        if($request->hasFile('image')){
            $file = $request->file('image')->store("","public");
        }
        else{
            $file = null;
        }


        $employee = Employee::create([
            'name' => $request->name,
            'email' => $request->email,
            'start_date' => $request->start_date,
            'department_id' => $request->department_id,
            'type' => $request->type,
            'image' => $file
        ]);

        if($employee){
            return redirect()->route('form')->with('success', 'Employee added!');
        }
        else{
            return back()->with("error","try again");
        }
    
    }
}
