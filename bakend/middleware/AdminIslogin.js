import jwt from "jsonwebtoken"

export const isLogin = async(req,res,next)=>{
    const token = req.cookies.token;
    if(!token){
        res.status(302).json({message:"Unauthorized Admin"})
    }else{
       try {
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            req.adminId = decoded.adminid;
            next();
        } catch (error) {
            console.log(error)
            return res.status(401).json({ message: "Unauthorized: Invalid token" });
        }
    }
}