import jwt from "jsonwebtoken"
const SECRET = process.env.JWT_SECRET as string

export function signToken(payload: object) {
    const expireTime = Date.now() + 1000 * 60 * 60 * 24
    return jwt.sign(payload, SECRET, {expiresIn: expireTime})
}   

export function verifyToken(token: string) {
    try {
        return jwt.verify(token, SECRET)
    } catch (error) {
        console.log(error)
        return null
    }
    
}