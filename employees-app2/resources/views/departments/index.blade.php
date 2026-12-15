@extends("layouts.layout")

@section("name")
    <title>
        Employees
    </title>
@endsection

@section("content")
    <table>
        <tr>
            <th>id</th>
            <th>name</th>
            <th>total_employees</th>
            <th>created at</th>
            <th>updated at</th>
        </tr>
        @forelse($departments as $department)
        <tr>
            <td>{{$department->id}}</td>
            <td>{{$department->name}}</td>
            <td>{{$department->total_employees}}</td>
            <td>{{$department->created_at}}</td>
            <td>{{$department->updated_at}}</td>
        </tr>
        @empty
        <tr>
            <span>nothing to show</span>
        </tr>
        @endforelse
    </table>
    <a href="/">home</a>

@endsection