import mongoose, { mongo } from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true,
        trim:true
    },
    email:{
        type:String,
        required:true,
        unique:true,
        lowercase:true,
        trim:true
    },
    password:{
        type:String,
        select:false,
    },
    googleId:{
        type:String,
        default:null
    },
    isEmailVerified:{
        type:Boolean,
        default:false
    }
},
{
    timestamps:true
});

// Password hashing 
userSchema.pre("save",async function (){
    if(!this.isModified("password") || !this.password){
        return
    }
    this.password = await bcrypt.hash(this.password,12);
});

const User = mongoose.model("User",userSchema);
export default User;