import mongoose from "mongoose";

const commentSchema = new mongoose.Schema({
    taskId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Task",
        required:true
    },
    organizationId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"organization",
        required:true
    },
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    content:{
        type:String,
        required:true,
        trim:true,
        maxlength:2000
    }
},
{timestamps:true}
);
//index for faster queries
commentSchema.index({taskId:1,createdAt:-1});
commentSchema.index({organizationId:1});
const Comment = mongoose.model("Comment",commentSchema);

export default Comment;