// Чи всі книги в масиві коштують менше 20 доларів?

import {books} from "../arrays/array-books.js";

const allBooksCheaper = (items) => {

    const result = items.every(item => item.price < 20)

    return result;
}

console.log(allBooksCheaper(books));

