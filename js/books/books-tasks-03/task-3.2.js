//  Чи є в масиві хоча б одна книга, видана після 2000 року?

import {books} from "../arrays/array-books.js";

const editionAfteNine = (items) => {

    const result = items.some(item => item.year > 2009)

    return result;
};

console.log(editionAfteNine(books));