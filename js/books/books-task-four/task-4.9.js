// Чи всі книги в масиві мають рейтинг вище 4.0?

import {books} from "../arrays/array-books.js";

function ratingHigher (items) {

    const result = items.every(item => item.rating > 4.0 )
    return result;
}

console.log(ratingHigher(books));

