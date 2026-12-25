// Чи всі книги в масиві є жанру 'Fiction'?


import {books} from "../arrays/array-books.js"


function allBooksGenreFantasy (items) {

    const result = items.every(item => item.genre === "Fantasy")

    return result;
}

console.log(allBooksGenreFantasy(books));

