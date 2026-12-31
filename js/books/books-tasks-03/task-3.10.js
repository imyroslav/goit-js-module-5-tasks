//  Чи є в масиві хоча б одна книга жанру 'Historical' з рейтингом вище 4.7?

import {books} from "../arrays/array-books.js";

const genreHistory = (items) => {

    const result = items.some(item => item.genre === 'Historical');

    return result;
}

console.log(genreHistory(books));