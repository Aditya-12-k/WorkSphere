import crypto from "crypto";

import User from "../models/user.model.js";
import Organization from "../models/organization.model.js";
import OrganizationMember from "../models/organizationMember.model.js";
import OrganizationInvitation from "../models/organizationInvitation.model.js";

import sendEmail from "../services/email.service.js";
import mongoose from "mongoose";
export const createInvitation = async (req, res) => {
    try {
        const { email } = req.body;

        const normalizedEmail = email.toLowerCase().trim();

        // Check if user is inviting themselves
        if (normalizedEmail === req.user.email) {
            return res.status(400).json({
                success: false,
                message: "You cannot invite yourself"
            });
        }

        // Check whether employee already exists
        const existingUser = await User.findOne({
            email: normalizedEmail
        });

        // Check existing organization membership
        if (existingUser) {
            const existingMembership = await OrganizationMember.findOne({
                userId: existingUser._id,
                organizationId: req.organizationId,
                status: "active"
            });

            if (existingMembership) {
                return res.status(409).json({
                    success: false,
                    message: "This user is already an organization member"
                });
            }
        }

        // Check existing pending invitation
        const existingInvitation = await OrganizationInvitation.findOne({
            organizationId: req.organizationId,
            email: normalizedEmail,
            status: "pending"
        });

        if (existingInvitation) {

            if (existingInvitation.expiresAt > new Date()) {
                return res.status(409).json({
                    success: false,
                    message: "An invitation is already pending for this email"
                });
            }

            existingInvitation.status = "expired";
            await existingInvitation.save();
        }

        // Generate secure invitation token
        const invitationToken = crypto.randomBytes(32).toString("hex");

        // Hash invitation token
        const tokenHash = crypto
            .createHash("sha256")
            .update(invitationToken)
            .digest("hex");

        // Set invitation expiry (24 hours)
        const expiresAt = new Date(
            Date.now() + 24 * 60 * 60 * 1000
        );

        // Create invitation in database
        const invitation = await OrganizationInvitation.create({
            organizationId: req.organizationId,
            email: normalizedEmail,
            invitedBy: req.user._id,
            tokenHash,
            expiresAt
        });

        // Get organization details
        const organization = await Organization.findById(
            req.organizationId
        );

        // Generate invitation link
        const invitationLink =
            `${process.env.FRONTEND_URL}/accept-invitation?token=${invitationToken}`;

        // Send invitation email
        try {
            await sendEmail(
                normalizedEmail,
                `Invitation to join ${organization.name}`,
                `You have been invited to join ${organization.name}. Accept your invitation: ${invitationLink}`,
                `
                    <h2>WorkSphere Invitation</h2>
                    <p>You have been invited to join <b>${organization.name}</b>.</p>
                    <p>Click the button below to accept your invitation.</p>
                    <a href="${invitationLink}">
                        Accept Invitation
                    </a>
                    <p>This invitation expires in 24 hours.</p>
                `
            );
        } catch (emailError) {

            // Delete invitation if email sending fails
            await OrganizationInvitation.findByIdAndDelete(
                invitation._id
            );

            throw emailError;
        }

        return res.status(201).json({
            success: true,
            message: "Invitation sent successfully",
            invitation: {
                id: invitation._id,
                email: invitation.email,
                status: invitation.status,
                expiresAt: invitation.expiresAt
            }
        });

    } catch (error) {
        console.error("Create Invitation Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to send invitation"
        });
    }
};

export const acceptInvitation = async(req,res)=>{
    const session = await mongoose.startSession();
    try{
        const {token} = req.body;
        // check invitation token
        if(!token){
            return res.status(400).json({
                success:false,
                message:"Invitation token is required."
            });
        }
        // hash received token
        const tokenHash = crypto.createHash("sha256")
        .update(token)
        .digest("hex");

        // find invitation using token hash
        const invitation = await OrganizationInvitation
        .findOne({tokenHash})
        .select("+tokenHash");

        // check invitation exist
        if(!invitation){
            return res.status(404).json({
                success:false,
                message:"Invalid invitation token"
            })
        }
        // check invitation status
        if(invitation.status !== "pending"){
            return res.status(400).json({
                success:false,
                message:"This invitation is no longer active"
            });
        }
        // check invitation expiry
        if(invitation.expiresAt <= new Date()){
            invitation.status = "expired";
            await invitation.save();

            return res.status(410).json({
                success:false,
                message:"Invitation has expired"
            });
        }
        // verify logged in user email
        if(
            invitation.email.toLowerCase() !== req.user.email.toLowerCase()
        ){
            return res.status(403).json({
                success:false,
                message:"This invitation belongs to another email address"
            })
        }
        // check existing membership 
        const existingMembership = await OrganizationMember.findOne({
            userId:"req.user._id",
            organizationId:invitation.organizationId,
            status:"active"
        });
        if(existingMembership){
            return res.status(409).json({
                success:false,
                message:"You are already a member of this organization"
            });
        }
        // create membership and update invitation atomatically
        await session.withTransaction(async ()=>{
            await OrganizationMember.create([{
                userId:req.user._id,
                organizationId:invitation.organizationId,
                role:"employee",
                status:"active"
            }],
        {session});
        invitation.status = "accepted";
        await invitation.save({session});
        });
        return res.status(200).json({
            success:true,
            message:"Invitation accepted successfully",
            organizationId:invitation.organizationId,
            role:"employee"
        });

    }catch(error){
        console.error("Accepted invitation error:",error);
        return res.status(500).json({
            success:false,
            message:"Failed to accept invitation"
        });
    }finally{
        await session.endSession();
    }
}