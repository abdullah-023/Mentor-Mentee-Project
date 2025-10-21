const jwt = require('jsonwebtoken');


module.exports = (req,res,next)=>{
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({ msg: "Authorization header missing or malformed" });
        }
        const token = authHeader.split(" ")[1];
        const verify = jwt.verify(token, process.env.JWT_SECRET);
        
        if(verify){
            req.user=verify;
            next(); 
        }

    } catch (error) {
        return res.status(401).json({
            msg:"Invalid token"
        })
    }
}