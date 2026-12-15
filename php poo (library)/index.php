<?php
require_once "Book.php";
require_once "Library.php";
require_once "Member.php";

$library = new Library();
$library->addBook(new Book("1984", "George Orwell", "111"));
$library->addBook(new Book("Brave New World", "Aldous Huxley", "222"));

$member = new Member("Alice", 1);
$book = $library->findBookByTitle("1984");
$member->borrowBook($book);

echo $book->getSummary(); // should show book still exists, just unavailable
print_r($library->listAvailableBooks()); // should only show "Brave New World"