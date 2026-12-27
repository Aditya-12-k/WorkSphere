import Task from "../models/Task.js"
import Project from "../models/project.model.js";
import OrganizationMember from "../models/organizationMember.model.js"
import mongoose, { mongo } from "mongoose";

// create a new task
export const createTask = async(req,res)=>{
    try{
        const {
            title,
            description,
            projectId,
            assignedTo,
            startDate,
            dueDate,
            priority,
            estimatedHours
        } = req.body;
        // 1) validate required fields
        if(!title || !projectId || !startDate || !dueDate){
            return res.status(400).json({
                success:false,
                message:"Title,project,start date and due date are required."
            });
        }
        // 2) validate projectId
        if(!mongoose.Types.ObjectId.isValid(projectId)){
            return res.status(400).json({
                success:false,
                message:"Invalid project Id"
            });
        }
        // 3) Check whether project belongs to current organization
        const project = await OrganizationMember.find({
            _id:projectId,
            organizationId:req.organizationId
        })
        if(!project){
            return res.status(404).json({
                success:false,
                message:"Project not found in this organization."
            });
        }
        //4) validate dates
        const taskStartDate = new Date(startDate);
        const taskDueDate = new Date(dueDate);
        if(isNaN(taskStartDate.getTime()) ||
    isNaN(taskDueDate.getTime())
    ){
        return res.status(400).json({
            success:false,
            message:"Invalid start date or due date"
        });
    }
    //5)validate assigned employee
    if(assignedTo){
        if(!mongoose.Types.ObjectId.isValid(assignedTo)){
            return res.status(400).json({
                success:false,
                message:"Invalid assigned to employee Id"
            })
        }
        const member = await OrganizationMember.findOne({
            userId:assignedTo,
            organizationId:req.organizationId,
            status:"active",
            role:{$in:["employee","project_manager"]}
        });
        if(!member){
            return res.status(400).json({
                success:false,
                message:"Assigned user is not an active employee or project maanger"
            })
        }
    }
    // 6) create Task
    const task = await Task.create({
        title,
        description,
        organizationId:req.organizationId,
        projectId,
        assignedTo:assignedTo || null,
        createdBy:req.user._id,
        dueDate:taskDueDate,
        priority,
        estimatedHours
    });
    return res.status(201).json({
        success:true,
        message:"Task created successfully.",
        task
    });
    }catch(error){
        console.error("Create Task Error:",error);
        return res.status(500).json({
            success:false,
            message:"Internal server Error."
        });
    }
}

// get all task of current organization
export const getTasks = async(req,res)=>{
    try{
        const tasks = await Task.find({
            organizationId:req.organizationId
        })
        .populate("projectId","name")
        .populate("assignedTo","name email")
        .populate("createdBy","name email")
        .sort({createdAt:-1});
        return res.status(200).json({
            success:true,
            count:tasks.length,
            tasks
        });

    }catch(error){
        console.error("Get Tasks error:",error);
        return res.status(500).json({
            success:false,
            message:"Internal server Error"
        });
    }
}

// get a single task by Id
export const getTaskById =  async(req,res)=>{
    try{
        const {taskId} = req.params;
        //1)validate task Id
        if(!mongoose.Types.ObjectId.isValid(taskId)){
            return res.status(400).json({
                success:false,
                message:"Invalid task Id"
            })
        }
        //2) find task in current organization
        const task = await OrganizationMember.findOne({
            _id:taskId,
            organizationId:req.organizationId
        })
        .populate("projectId","name")
        .populate("assignedTo","name email")
        .populate("createdBy","name email");
    }
}