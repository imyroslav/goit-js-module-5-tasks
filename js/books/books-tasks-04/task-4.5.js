// Чи всі книги в масиві мають автора з ім'ям, що починається на 'J'?

import {books} from "../arrays/array-books.js";


const authorStartsWithJ = (elems) => {

    const author = elems.every(elem => elem.author.trim().toUpperCase().startsWith('J'))

    return author;
}


console.log(authorStartsWithJ(books));