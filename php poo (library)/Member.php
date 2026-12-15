<?php
require_once "Book.php";
class member {
    public string $name;
    public $id;
    public array $borrowedBooks = [];
    public function __construct($name,$id)
    {
        $this->name = $name;
        $this->id = $id;
    }

    public function borrowBook( Book $book)
    {
        try{
            if (!$book->isAvailable)
            {
                throw new Exception("book not available");
            }
            array_push($this->borrowedBooks,$book);
        }
        catch(Exception $e) {
            $e->getMessage();
        }
        finally{
            $book->isAvailable = false;
        }
    }
    public function returnBook(Book $book)
    {
        $book->isAvailable = true;
        // foreach($this->borrowedBooks as $key => $borrowedBook)
        // {
        //     if($borrowedBook === $book)
        //     {
        //         unset($this->borrowedBooks[$key]);
        //         break;
        //     }
        // }

        // 2nd method

        $this->borrowedBooks = array_filter(
            $this->borrowedBooks,
            function ($borrowedbooks) use ($book){
                return $borrowedbooks !== $book;
            }
        );
    }


}