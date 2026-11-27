import express from 'express'
const app = express()

app.use(express.static('public'))

import path from 'path'

console.log(path.resolve())

// import from another file
// when you import it executes the file (we had a console.log(), so it printed)
import fruitPackage from './util/fruitsUtil.js'
console.log(fruitPackage.slogan, fruitPackage.fruits)


app.get('/', (req, res) => {
    res.sendFile(path.resolve('public/frontpage/index.html'))
})

// is wrong '/public/fruits/fruits.html
app.get('/fruits', (req, res) => {
    res.sendFile(path.resolve('public/fruits/fruits.html'))
})

app.get('/redirection', (req, res) => {
    res.sendFile(path.resolve('public/redirection/redirection.html'))
})

let counter = 0

app.get('/api/counter', (req, res) =>{
    res.send({ data: ++counter})
})

app.listen(8080, () => {
    console.log('Server is running on port', 8080)
})