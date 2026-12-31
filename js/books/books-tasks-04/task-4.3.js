// Чи всі книги в масиві видані після 1950 року?

import {books} from "../arrays/array-books.js"

function allEditionAfter (items) {

    const result = items.every(item => item.year > 1950)

    return result;
}

console.log(allEditionAfter(books));

