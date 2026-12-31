//  Чи є в масиві хоча б одна книга з рейтингом 4.8 і вище?

import {books} from "../arrays/array-books.js";

const ratingHigher = (elems) => {

    const result = elems.some(elem => elem.rating >= 4.8);

    return result;
}

console.log(ratingHigher(books));

