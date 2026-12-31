//  Чи всі книги в масиві є жанру 'Adventure'?


import {books} from "../arrays/array-books.js";

const allAdventure = (elems) => {

    const result = elems.every(elem => elem.genre === "Adventure");

    return result;
}

console.log(allAdventure(books));

