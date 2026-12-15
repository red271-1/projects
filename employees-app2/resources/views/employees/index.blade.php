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
            <th>email</th>
            <th>start_date</th>
            <th>department</th>
            <th>created at</th>
            <th>updated at</th>
        </tr>
        @forelse($employees as $employee)
        <tr>
            <td>{{ $employee->id }}</td>
            <td>{{ $employee->name }}</td>
            <td>{{ $employee->email }}</td>
            <td>{{ $employee->start_date }}</td>
            <td>{{ $employee->department->name ?? 'unassigned' }}</td>
            <td>{{ $employee->created_at }}</td>
            <td>{{ $employee->updated_at }}</td>
        </tr>
        @empty
        <tr>
            <span>nothing to show</span>
        </tr>
        
        @endforelse
    </table>
    <a href="/">home</a>

@endsection