import User from "../models/user.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
export const registerUser = async(req,res)=>{
    try{
        const {name,email,password} = req.body;
        const existingUser = await User.findOne({email});
        if(existingUser){
            return res.status(409).json({
                success:false,
                message:"User already exists with this email"
            });
        }
        const user = new User({
            name,
            email,
            password
        });
        await user.save();
        return res.status(201).json({
            success:true,
            message:"User registered successfully",
            user:{
                id:user._id,
                name:user.name,
                email:user.email
            }
        });
    }catch(error){
        console.error("Register Error:",error);
        return res.status(500).json({
            success:false,
            message:"Internal Server error"
        })
    }
}

export const loginUser = async(req,res)=>{
    try{
        const {email,password} = req.body;
        const user = await User.findOne({email})
        .select("+password");
        if(!user){
            return res.status(401).json({
                success:false,
                message:"Invalid email or password"
            });
        }
        const isMatch = await bcrypt.compare(
            password,
            user.password
        );
        if(!isMatch){
            return res.status(401).json({
                success:false,
                message:"Invalid email or password"
            });
        }
        const token = jwt.sign(
            {
                userId:user._id
            },
            process.env.JWT_SECRET,
            {
                expiresIn:process.env.JWT_EXPIRES_IN || "7d"
            }
        );
        console.log("JWT Generated:", Boolean(token));
console.log("NODE_ENV:", process.env.NODE_ENV);

res.cookie("token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 7 * 24 * 60 * 60 * 1000
});

console.log("Set-Cookie Header:", res.getHeader("Set-Cookie"));
        return res.status(200).json({
            success:true,
            message:"Login successfull",
            user:{
                id:user._id,
                name:user.name,
                email:user.email,
                profilePicture:user.profilePicture
            }
        });
    }catch(error){
        console.error("Login Error:",error);
        return res.status(500).json({
            success:false,
            message:"Internal server error"
        });
    }
}

export const getCurrentUser = async(req,res)=>{
    return res.status(200).json({
        success:true,
        user:{
            id:req.user._id,
            name:req.user.name,
            email:req.user.email,
            profilePicture:req.user.profilePicture
        }
    });
} ;

export const logoutUser = async (req,res)=>{
    res.clearCookie("token",{
        httpOnly:true,
        secure:process.env.NODE_ENV === "production",
        samesite:"lax"
    });
    return res.status(200).json({
        success:true,
        message:"Logout successful"
    })
}