import mongoose from "mongoose";
import OrganizationMember from "../models/organizationMember.model.js";

 const checkOrganizationMemberShip = async(req,res,next)=>{
    try{
        // organization id frontend se receive karega
        const organizationId = req.headers["x-organization-id"];

        // check organization id exist or not 
        if(!organizationId){
            return res.status(400).json({
                success:false,
                message:"Organization ID is required"
            });
        }
        // Validate mongoDB ObjectId
        if(!mongoose.Types.ObjectId.isValid(organizationId)){
            return res.status(400).json({
                success:false,
                message:"Invalid Organization Id"
            })
        }
        console.log("Logged-in User ID:", req.user._id);

console.log("Requested Organization ID:", organizationId);

console.log("Database Name:", OrganizationMember.db.name);
console.log("Model Collection Name:", OrganizationMember.collection.name);

console.log("Model Database:", OrganizationMember.db.name);
        // Check user membership in database
        const membership = await OrganizationMember.findOne({
            userId:req.user._id,
            organizationId:organizationId,
            status:"active"
        });
        console.log("Found Membership:", membership);
        // If user is not active member
        if(!membership){
            return res.status(403).json({
                success:false,
                message:"You are not an active member of this organization."
            });
        }
        console.log("Found Membership:", membership);
        // store verified organization details in request
        req.organizationId = membership.organizationId;
        req.OrganizationMember= membership;
        req.organizationRole = membership.role;
        next();
    }catch(error){
        console.error("Organization MemberShip Error:",error);
        return res.status(500).json({
            success:false,
            message:"Organization authorization failed"
        });
    }
}
export default  checkOrganizationMemberShip;