// Отримати масив назв всіх книжок.

import {books} from "../arrays/array-books.js";

function arrayOfNames (items) {

    const bookTitles = items.map(item => {
        return item.title;
    });

    const result = bookTitles.join(",")
}

console.log(arrayOfNames(books));

