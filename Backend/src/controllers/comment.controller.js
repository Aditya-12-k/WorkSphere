import mongoose, { connect } from "mongoose";
import Comment from "../models/Comment.js";
import Task from "../models/Task.js";

//Create comment
export const createComment = async(req,res)=>{
    try{
        const {taskId} = req.params;
        const {content} = req.body;

        // validate TaskId
        if(!mongoose.Types.ObjectId.isValid(taskId)){
            return res.status(400).json({
                success:false,
                message:"Invalid task Id"
            });

        }

        // validate comment content
        if(!content || !content.trim()){
            return res.status(400).json({
                success:false,
                message:"Comment content is required"
            });
        }
        //find task inside current organization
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
        //create comment
        const comment = await Comment.create({
            taskId,
            organizationId:req.organizationId,
            userId:req.user._id,
            content:content.trim()
        });
        //populate author details
        await comment.populate("userId", "name email");
        return res.status(201).json({
            success:true,
            message:"Comment created successfully",
            comment
        });

    }catch(error){
        console.error("Create Comment Error:",error);

        return res.status(500).json({
            success:false,
            message:"Failed to create comment"
        });
    }
}
//  get all comment of a task
export const getComments = async(req,res)=>{
    try{
        const {taskId} = req.params;

        //validate yask Id
        if(!mongoose.Types.ObjectId.isValid(taskId)){
            return res.status(400).json({
                success:false,
                message:"Invalid task Id"
            });

        }
        // check task belongs to current organization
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
        // fetch comments 
        const comments = await Comment.find({
            taskId,
            organizationId:req.organizationId
        })
        .populate("userId", "name email")
        .sort({createdAt:-1});
        return res.status(200).json({
            success:true,
            count:comments.length,
            comments
        });
    }catch(error){
        console.error("Get Comments Error:",error);
        return res.status(500).json({
            success:false,
            message:"Failed to fetch comments"
        });
    }
}

// update comment
export const updateComment = async(req,res)=>{
    try{
        const {taskId,commentId} = req.params;
        const {content} = req.body;
        //validate task Id
        if(!mongoose.Types.ObjectId.isValid(taskId)){
            return res.status(400).json({
                success:false,
                message:"Invalid task Id"
            })
        }
        // validate comment Id
        if(!mongoose.Types.ObjectId.isValid(commentId)){
            return res.status(400).json({
                success:false,
                message:"Invalid comment Id"
            })
        }
        // Validate comment content
        if(typeof content !== "string" || !content.trim()){
            return res.status(400).json({
                success:false,
                message:"Comment content is required"
            });
        }
        // checktask belong to current organization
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
        //find comment inside this task and organization
        const comment = await Comment.findOne({
            _id:commentId,
            taskId,
            organizationId:req.organizationId
        }) 
        if(!comment){
            return res.status(404).json({
                success:false,
                message:"Comment not found"
            })
        }
        // Only comment author can update
        console.log("Comment userId:", comment.userId);
console.log("Logged-in user:", req.user);
        if(comment.userId.toString() !== req.user._id.toString()){
            return res.status(403).json({
                success:false,
                message:"You can only edit your own comments"
            });
        }
        // update comment
        comment.content = content.trim();
        await comment.save();
        await comment.populate("userId","name email");
        return res.status(200).json({
            success:true,
            message:"comment update successfully",
            comment
        });
} catch (error) {
    console.error("Update Comment Error:", error.stack);

    return res.status(500).json({
        success: false,
        message: error.message
    });
}
}

// delete comment 
export const deleteComment = async(req,res)=>{
    try{
        const {taskId,commentId} = req.params;
        //validate task Id
        if(!mongoose.Types.ObjectId.isValid(taskId)){
            return res.status(400).json({
                success:false,
                message:"Invalid task Id"
            });
        }
        // validate comment Id
        if(!mongoose.Types.ObjectId.isValid(commentId)){
            return res.status(400).json({
                success:false,
                message:"Invalid comment Id"
            });
        }
        // check task belongs to current organization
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
        // find comment
        const comment = await Comment.findOne({
            _id:commentId,
            taskId,
            organizationId:req.organizationId
        });
        if(!comment){
            return res.status(404).json({
                success:false,
                message:"Comment not found"
            });
        }
        // only author or organization admin can delete
        const isAuthor  = comment.userId.toString()===req.user._id.toString();
        const isOrganizationAdmin = req.organizationRole === "organization_admin";
        if(!isAuthor && !isOrganizationAdmin){
            return res.status(403).json({
                success:false,
                message:"You are not allowed to delete this comment"
            });
        }
        // delete comment
        await comment.deleteOne();
        return res.status(200).json({
            success:true,
            message:"Comment deleted successfully"
        });
    }catch(error){
        console.error("Delete comment error:",error.stack);
        return res.status(500).json({
            success:false,
            message:error.message
        });
    }
}