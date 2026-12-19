import mongoose, { mongo } from "mongoose";

const organizationschema = new mongoose.Schema({
    name:{
        type:String,

        required:true,
        trim:true
    },
    email:{
        type:String,
        trim:true,
        lowercase:true,
    },
    logo:{
        type:String,
        default:""
    },
    createdBy:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true,
    }
},{
    timestamps:true
});
const Organization = mongoose.model("Organization",organizationschema);
export default  Organization;