// Чи всі книги в масиві мають рейтинг 4.5 і вище?

import {books} from "../arrays/array-books.js";

function allHigherRating (elems) {

    const result = elems.every(elem => elem.rating >= 4.5)

    return result;
}

console.log(allHigherRating(books));
