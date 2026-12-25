import mongoose, { mongo } from "mongoose";

const projectSchema = new mongoose.Schema({
    // project Name
    name:{
        type:String,
        required:true,
        trim:true
    },
    // project description
    description:{
        type:String,
        required:true,
        trim:true
    },
    // organization that owns this project
    organizationId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Organization",
        required:true
    },
    //User who created the project 
    createdBy:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    // assingned prooject manager
    projectManager:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        default:null
    },
    // assigned employess
    assignedEmployees:[
        {
            types:mongoose.Schema.Types.ObjectId,
            ref:"User"
        }
    ],
    // project Start Date
    startDate:{
        type:Date,
        required:true
    },
    //expected completion date
    dueDate:{
        type:Date,
        required:true
    },
    // Actual completion date
    completedAt:{
        type:Date,
        default:null
    },
    // project status
    status:{
        type:String,
        enum:[
            "pending",
            "in_progress",
            "completed",
            "on_hold",
            "cancelled"
        ],
        default:"pending"
    }
},{timestamps:true});
const Project = mongoose.model("Project",projectSchema);
export default Project;