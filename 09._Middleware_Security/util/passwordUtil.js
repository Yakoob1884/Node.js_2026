import bcrypt from 'bcrypt'

const saltRounds = 14
const plaintextPassword = "MortySmagerGodt:P"
const hashedPassword = "$2b$14$g4Bmkdkdks2Fk5lvI2na/OsgXYtrY/TCbZOo5NLBg3PUnx4qKAOn6"

const hash = await bcrypt.hash(plaintextPassword, saltRounds)

console.log(hash)

const comparison = await bcrypt.compare(plaintextPassword, hashedPassword)
console.log(comparison)
