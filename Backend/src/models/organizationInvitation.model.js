import mongoose from "mongoose";
const organizationInvitationSchema = new mongoose.Schema({
    organizationId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"organization",
        required:true
    },
    email:{
        type:String,
        required:true,
        trim:true,
        lowercase:true
    },
    invitedBy:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },

    tokenHash:{
        type:String,
        required:true,
        select:false
    },
    expiresAt:{
        type:Date,
        required:true
    },
    status:{
        type:String,
        enum:["pending","accepted","expired"],
        default:"pending"
    }
},{timestamps:true});

// Index for searching invitations
organizationInvitationSchema.index({
    organizationId:1,
    email:1,
    status:1
});

const OrganizationInvitation = mongoose.model(
    "OrganizationInvitation",
    organizationInvitationSchema
);

export default OrganizationInvitation