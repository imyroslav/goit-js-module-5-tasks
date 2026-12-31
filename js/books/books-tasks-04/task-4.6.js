// Чи всі книги в масиві є жанру 'Romance' з ціною меншою ніж 15 доларів?

import {books} from "../arrays/array-books.js";

function genreAndPrice (items) {

    const result = items.every(item => (item.genre === "Romance" & item.price < 15))

    return result;
}


console.log(genreAndPrice(books));

