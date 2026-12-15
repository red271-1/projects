<?php
class Library{
    private array $books = [];
    public function addBook(Book $book):void
    {
        array_push($this->books,$book);
    }

    public function findBookByTitle(string $title):?Book{
        foreach($this->books as $book)
        {
            if( $title === $book->title)
            {
                return $book;
            }
        }
    }

    public function listAvailableBooks():array{
        $available = [];
        foreach($this->books as $book)
        {
            if ($book->isAvailable === true)
            {
                array_push($available,$book);
            }
        }
        return $available;
    }

}