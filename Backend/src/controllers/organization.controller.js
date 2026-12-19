import mongoose from "mongoose";
import Organization from "../models/organization.model.js";
import OrganizationMember from "../models/organizationMember.model.js";

export const createOrganization = async (req, res) => {

    const session = await mongoose.startSession();

    try {

        const { name, email, logo } = req.body;

        let organization;

        // Start MongoDB Transaction
        await session.withTransaction(async () => {

            // Create Organization
            const organizations = await Organization.create(
                [{
                    name,
                    email,
                    logo,
                    createdBy: req.user._id
                }],
                { session }
            );

            organization = organizations[0];

            // Create Organization Membership
            await OrganizationMember.create(
                [{
                    userId: req.user._id,
                    organizationId: organization._id,
                    role: "organization_admin",
                    status: "active"
                }],
                { session }
            );

        });

        return res.status(201).json({
            success: true,
            message: "Organization created successfully",
            organization: {
                id: organization._id,
                name: organization.name,
                email: organization.email,
                logo: organization.logo
            },
            role: "organization_admin"
        });

    } catch (error) {

        console.error("Create Organization Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to create organization"
        });

    } finally {
        await session.endSession();
    }
};

export const getOrganizations = async (req,res)=>{
    try{
        const memberShips = await OrganizationMember.find({
            userId:req.user._id,
            status:"active"
        }).populate(
            "organizationId",
            "name email logo createdBy"
        );
        const organizations = memberShips.filter((member)=>member.organizationId).map((member)=>({
            id:member.organizationId._id,
            name:member.organizationId.name,
            email:member.organizationId.email,
            logo:member.organizationId.logo,
            role:member.role
        }));
        return res.status(200).json({
            success:true,
            count:organizations.length,
            organizations
        })
    }catch(error){
        console.error("Get Organizations error:",error);
        return res.status(500).json({
            success:false,
            message:"Failed to fetch organizations"
        });
    }
};
