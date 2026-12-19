import mongoose from "mongoose";
const organizationMemberSchema = new mongoose.Schema({
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    organizationId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Organization",
        required:true
    },
    role:{
        type:String,
        enum:[
            "organization_admin",
            "project_manager",
            "employee"
        ],
        default:"employee"
    },
    status:{
        type:String,
        enum:[
            "active",
            "pending",
            "suspended"
        ],
        default:"active"
    },
    joinedAt:{
        type:Date,
        default:Date.now()
    }
},{timestamps:true});

// same user cannot join the same organzation twice
organizationMemberSchema.index(
    {userId:1,organizationId:1},
    {unique:true}
);

const OrganizationMember = mongoose.model(
    "OrganizationMember",
    organizationMemberSchema,
    "organizationmembers"
);

export default OrganizationMember;