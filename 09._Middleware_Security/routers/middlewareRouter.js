import { Router } from "express"

const router = Router()

function ipLogger(req, res, next) {
    console.log(req.ip)
    next()
}

router.use("/room", ipLogger) // vigtig rækkefølge. I top virker den på alle /room, ellers sætter man den før hvad end man vil se

function butler ( req, res, next) {
    if (req.query.name?.toLowerCase() === "steve") {
        return res.send({ data: "You are not allowed in, Steve"})
    }
    req.coatCondition = "off"
    next()
}

function doorway (req, res, next) {
    console.log("Come on in")
    next()
}

router.get("/room", butler, doorway, (req, res, next) =>{
    console.log("You are in the hallway, and your code is", req.coatCondition)
    next()
}, (req, res, next) => {
    console.log("You are in room 1")
    next()
    //res.send({ data: "You are in room 1"})
})

router.get("/room", (req, res) => {
    res.send({ data: "You are in room 2"})
})


export default router