// Чи є в масиві хоча б одна книга, автором якої є 'Fyodor Dostoevsky'?

import {books} from "../arrays/array-books.js";

function authorFedya (elems) {

    const result = elems.some(elem => elem.author === 'Fyodor Dostoevsky');

    return result;
};


console.log(authorFedya(books));