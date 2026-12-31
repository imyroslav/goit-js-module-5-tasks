// Чи є в масиві хоча б одна книга з ціною меншою ніж 10 доларів?

import {books} from "../arrays/array-books.js";

const priceLessThenTen = (items) => {

const result = items.some(item => item.price < 10);

return result;

};

console.log(priceLessThenTen(books));