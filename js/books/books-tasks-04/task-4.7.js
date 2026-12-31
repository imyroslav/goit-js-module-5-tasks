// Чи всі книги в масиві видані до 2000 року?

import {books} from "../arrays/array-books.js";

function allBooksYear (ul) {

    const result = ul.every(li => li.year < 2000)

    return result;
}

console.log(allBooksYear(books));