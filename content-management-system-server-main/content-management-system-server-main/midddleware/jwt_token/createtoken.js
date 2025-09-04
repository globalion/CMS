import jwt from 'jsonwebtoken'

 export const CreateJWTtoken = (user) => {
    if (!process.env.JWT_SECRETKEY || !process.env.EXPIRESIN) {
        throw Error("❌ Missing environment settings: JWT_SECRET or EXPIRESIN. Please check your .env file.")
    }
    return jwt.sign(
        {id:user._id,email:user.email},
        process.env.JWT_SECRETKEY,
        {
            expiresIn: process.env.EXPIRESIN
        }
    )


};