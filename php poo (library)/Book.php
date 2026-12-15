<?php
class Book{
    public string $title;
    public string $author;
    public $isbn;
    public bool $isAvailable = true;

    public function __construct($title,$author,$isbn)
    {
        $this->title = $title;
        $this->author = $author;
        $this->isbn = $isbn;
    }

    public function getSummary()
    {
        return $this->title." by ".$this->author." (ISBN: ".$this->isbn.")<br>";
    }

    
}