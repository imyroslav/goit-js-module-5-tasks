// Чи всі книги в масиві мають слово 'the' у назві?

import {books} from "../arrays/array-books.js";

const allThe = (items) => {

    const result = items.every(item => item.title.includes("the"))

    return result;
}

console.log(allThe(books));

