// Чи є в масиві хоча б одна книга, видана до 1900 року?

import {books} from '../arrays/array-books.js';

const yearNiteenHundred = (items) => {

    const result = items.some(item => item.year < 1900);

    return result;

}

console.log(yearNiteenHundred(books));

