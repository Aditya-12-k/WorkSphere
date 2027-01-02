import mongoose from "mongoose";
import Attachment from "../models/Attachment.js";
import Task from "../models/Task.js";
import uploadToCloudinary from "../services/cloudinary.service.js";
import cloudinary from "../config/cloudinary.js";

export const uploadAttachment = async(req,res)=>{
    try{
        const {taskId} = req.params;
        //check whether file was uploaded
        if(!req.file){
            return res.status(400).json({
                success:false,
                message:"Please select a file to upload"
            });
        }
        //validate task Id
        if(!mongoose.Types.ObjectId.isValid(taskId)){
            return res.status(400).json({
                success:false,
                message:"Invalid task Id"
            });
        }
        //check whether task belongs to current organization
        const task = await Task.findOne({
            _id:taskId,
            organizationId:req.organizationId
        });
        if(!task){
            return res.status(404).json({
                success:false,
                message:"task not found"
            });
        }
        // upload file to cloudinary

        const result = await uploadToCloudinary(req.file.buffer);
        // save attachement metadata in mongoDb
        const attachment = await Attachment.create({
            taskId:task.id,
            organizationId:req.organizationId,
            uploadedBy:req.user._id,
            originalName:req.file.originalname,
            publicId:result.public_id,
            secureUrl:result.secure_url,
            mimeType:req.file.mimetype,
            size:result.bytes,
            format:result.format,
            resourceType:result.resource_type
        });
        return res.status(201).json({
            success:true,
            message:"Attachment uploaded successfully",
            attachment
        });
    }catch(error){
        console.error("Cloudinary Upload Error:", {
    message: error.message,
    http_code: error.http_code,
    name: error.name,
    response: error.response,
    errorDetails: error.error
});
        return res.status(500).json({
            success:false,
            message:"Failed to upload attachment"
        });
    }
};

export const getAttachments = async(req,res)=>{
    try{
        const {taskId} = req.params;
        // validate task Id
        if(!mongoose.Types.ObjectId.isValid(taskId)){
            return res.status(400).json({
                success:false,
                message:"Invalid Task Id"
            });
        }
        // verify task belong to current orgnaization
        const task = await Task.findOne({
            _id:taskId,
            organizationId:req.organizationId
        });
        if(!task){
            return res.status(404).json({
                success:false,
                message:"Task not found"
            });
        }
        // fetch task attachment
        const attachments = await Attachment.find({
            taskId:task.id,
            organizationId:req.organizationId
        })
        .populate("uploadedBy","name email")
        .sort({createdAt:-1});
        return res.status(200).json({
            success:true,
            message:"Attachment fetched successfully",
            attachments
        });
    }catch(error){
        console.error("Get Attachments Error:",error);
        return res.status(500).json({
            success:false,
            message:"Failed to fetch attachment"
        })
    }
} 

export const deleteAttachment = async(req,res)=>{
    try{
        const {taskId,attachmentId} = req.params;
        //validate Id
        if(
            !mongoose.Types.ObjectId.isValid(taskId) ||
            !mongoose.Types.ObjectId.isValid(attachmentId)
        ){
            return res.status(400).json({
                success:false,
                message:"Invalid Task Id or Attachment ID"
            });
        }
        //verify task
        const task = await Task.findOne({
            _id:taskId,
            organizationId:req.organizationId
        });
        if(!task){
            return res.status(404).json({
                success:false,
                message:"Task not found"
            });
        }
        // find attachment
        const attachment = await Attachment.findOne({
            _id:attachmentId,
            taskId:taskId,
            organizationId:req.organizationId
        });
        if(!attachment){
            return res.status(404).json({
                success:false,
                message:"Attachment not found"
            });
        }
        // check permission
        const isUploader = attachment.uploadedBy.toString()===req.user._id.toString();
        const isAdmin = req.organizationRole === "organization_admin";
        if(!isUploader && !isAdmin){
            return res.status(403).json({
                success:false,
                message:"You are not allowed to delete this attachment"
            });
        }
        // delete file from Cloudinary
        await cloudinary.uploader.destroy(
            attachment.publicId,
            {
                resource_type:attachment.resourceType,
                invalidate:true
            }
        );
        // delete metadata from mongoDb
        await Attachment.findByIdAndDelete(attachment._id);
        return res.status(200).json({
            success:true,
            message:"Attachment deleted successfully"
        });
    }catch(error){
        console.error("Delete Attachment Error:",error);
        return res.status(500).json({
            success:false,
            message:"failed to delete attachement"
        })
    }
}