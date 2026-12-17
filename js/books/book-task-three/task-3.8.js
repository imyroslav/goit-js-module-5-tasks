// Чи є в масиві хоча б одна книга, що містить слово 'and' у назві?

import {books} from "../arrays/array-books.js";

function andAnd (elems) {

    const result = elems.some(elem => elem.title.includes("and"));

    return result;
}

console.log(andAnd(books));

