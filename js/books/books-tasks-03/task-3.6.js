//  Чи є в масиві хоча б одна книга жанру 'Romance' з ціною меншою ніж 8 доларів?

import {books} from "../arrays/array-books.js";

function genreRomance (items) {

    const result = items.some(item => item.genre === 'Romance');

    return result;
}

console.log(genreRomance(books));
