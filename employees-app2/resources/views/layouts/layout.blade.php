<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    @yield("name")
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/7.3.1/css/all.min.css" integrity="sha512-..." crossorigin="anonymous" referrerpolicy="no-referrer" />
    <link rel="stylesheet" href="{{ asset('css/style.min.css') }}">
    
</head>
<body>
    <header>
        <nav>
            <a href="/employees">Employees</a>
            <a href="/departments">Departments</a>
            <a href="/form">Form</a>
        </nav>
    </header>

        @yield("content")

        <footer>
            &copy; copyright 2026. ALL Reserved.
        </footer>
    
</body>
</html>