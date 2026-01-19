class Book {
    title;
    author;
    publishedOn;
    nbOfPages;
    nbOfCopies;
    
    constructor(title, author, publishedOn, nbOfPages, nbOfCopies) 
    {
        this.title = title;
        this.author = author;
        this.publishedOn = publishedOn;
        this.nbOfCopies = nbOfCopies;
    }
    
    exist() 
    {
        if (!this.title) {
            console.log("Cette référence n'existe pas")
        } else {
            console.log("existe");
        }
    }
    
    isAvailable()
    {
        
    }
}