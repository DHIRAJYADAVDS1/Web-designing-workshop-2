// differmce between == and ===
// == is the equality operator, it checks for value equality and performs type coercion if necessary
// === is the strict equality operator, it checks for both value and type equality without performing type coercion
console.log(5 == '5'); // true
console.log(5 === 5); // true
console.log(5 === '5'); // false, because they are of different types