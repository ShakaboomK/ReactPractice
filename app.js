const names = require('./Names')
const sayHi = require('./Utils')
require('./mindBlowin')
const amount = 12


if (amount < 10) {
    console.log('small number');
}
else {
    console.log('The number is small ')
}

console.log('This is not my first Node js code that I have written')

console.log("This is a new console log")

// console.log(__dirname)

// setInterval(() => {
//     console.log("This text appears after every 2 seconds")

// }, 2000)
// console.log(names);
// sayHi.sayHi(names.kalva)
sayHi(names.karthik)