const jwt=require('jsonwebtoken')
require('dotenv').config();

const verifytoken=(req,res,next)=>{
    const authheader=req.headers.authorization;
    const token=authheader.split(' ')[1];//token
    if(!token){
        return res.status(401).send("not authorised")
    }
    const decoded=jwt.verify(token,process.env.SECRET_KEY)
    req.user=decoded
    next()
}
module.exports=verifytoken