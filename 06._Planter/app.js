//import dotenv from 'dotenv'
//dotenv.config()
import 'dotenv/config'

console.log(process.env.SECRET_VALUE)

import express from 'express'

const app = express()

app.use(express.static('public'))

app.use(express.urlencoded())

import pagesRouter from './routers/pagesRouter.js'
app.use(pagesRouter)

import plantsRouter from './routers/plantsRouter.js'
app.use(plantsRouter)

import contactRouter from './routers/contactRouter.js'
app.use(contactRouter)


// short-circuit operator
// console.log(undefined || 0 || "" || 8080 || true)
//console.log(false && 8080 && null)

// nullish coalescence -  0 or undefined
//console.log(undefined ?? 8080)

const PORT = process.env.PORT ?? 8080



const server = app.listen(PORT, (error) => {
    if (error){
        console.log('Error starting the server', error)
        return
    }
    console.log('Server is running on port ',  server.address().port)
})
  
