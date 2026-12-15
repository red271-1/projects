@extends("layouts.layout")

@section("title")
    <title>
        form
    </title>
@endsection

@section("content")
    <h2>for adding employees</h2>
    <form action="{{ route('store') }}" method="POST" enctype="multipart/form-data" >

   
        @csrf
        <label for="image">image</label><br>
        <input type="file" name="image" id="image"><br><br>

        <label for="name">name</label><br>
        <input type="text" name = "name" id = "name"><br><br>

        <label for="email">email</label><br>
        <input type="email" name="email" id="email"><br><br>

        <label for="date">start_date</label><br>
        <input type="date" name="start_date" id="date"><br><br>

        <label for="department">Department</label><br>
        <select name="department_id" id="department">
            @foreach($departments as $department)
                <option value="{{ $department->id }}">{{ $department->name }}</option>
            @endforeach
        </select><br><br>

        <label for="type">type</label>
        <select name="type" id="type">
            @foreach($types as $type)
            <option value="{{ $type->value }}">{{ $type->getLabel() }}</option>
            @endforeach
        </select>

        <input type="submit" value="Submit">

    </form>

    @if(session("success"))
        <div>
            {{session("success")}}
        </div>
    @endif
@endsection