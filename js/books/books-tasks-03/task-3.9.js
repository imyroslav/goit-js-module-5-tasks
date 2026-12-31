//  Чи є в масиві хоча б одна книга, автором якої є 'J.R.R. Tolkien'?

import {books} from "../arrays/array-books.js";

function authorTolkien (items) {

    const result = items.some(item => item.author === 'J.R.R. Tolkien');

    return result;
}

console.log(authorTolkien(books));

