import jwt from "jsonwebtoken";
import User from "../models/user.model.js";

const authenticatedUser = async (req,res,next)=>{
    try{
        const token = req.cookies.token
        if(!token){
            return res.status(401).json({
                success:false,
                message:"Authenticated required.PLease login."
            });
        }
        // verify jwt 
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );
        const user = await User.findById(decoded.userId);
        if(!user){
            return res.status(401).json({
                success:false,
                message:"User not found. Please login again."
            });
        }
        // attach user to request
        

        req.user = user;
        next();
    }catch(error){
        return res.status(401).json({
            success:false,
            message:"Invalid or expired token. please login again"
        });
    }
}
export default authenticatedUser;