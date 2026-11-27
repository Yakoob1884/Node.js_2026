// Import
const fruitOrchard = require('./fruitOrchard.json')

console.log(fruitOrchard)

// Export 
// Can only be used with node
module.exports = {
    fruits: fruitOrchard.fruits,
    slogan: 'Yummy yummy in my tummy'
}