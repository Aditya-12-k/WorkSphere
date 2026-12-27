import Task from "../models/Task.js"
import Project from "../models/project.model.js";
import OrganizationMember from "../models/organizationMember.model.js"
import mongoose, { mongo } from "mongoose";
import { tasks } from "googleapis/build/src/apis/tasks/index.js";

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
        startDate:startDate,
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
        const task = await Task.findOne({
            _id:taskId,
            organizationId:req.organizationId
        })
        .populate("projectId","name")
        .populate("assignedTo","name email")
        .populate("createdBy","name email");

        //3) check whether task exist 
        if(!task){
            return res.status(404).json({
                success:false,
                message:"Task not found"
            });
        }
        return res.status(200).json({
            success:true,
            task
        });
    }catch(error){
        console.error("Get task By ID Error:",error);
        return res.status(500).json({
            success:false,
            message:"Internal server error."
        });
    }
};

// Update task details
export const updateTask = async(req,res)=>{
    try{
        const {taskId} = req.params;
        const {title,description,
            startDate,
            dueDate,
            priority,
            estimatedHours
        } = req.body;
        // 1) validate task id
        if(!mongoose.Types.ObjectId.isValid(taskId)){
            return res.status(400).json({

                success:false,
                message:"Invalid task Id"
            });
        }
        // 2) find task in current organization
        const task = await Task.findOne({
            _id:taskId,
            organizationId:req.organizationId
        });
        if(!task){
            return res.status(404).json({
                success:false,
                message:"Task not Found"
            });
        }
        // 3) validate title
        if(title !== undefined){
            if(typeof title !== "string" || !title.trim()){
                return res.status(400).json({
                    success:false,
                    message:"Task title cannot be empty"
                });
            }
            task.title = title.trim();
        }
        // update description 
        if(description !== undefined){
            task.description = description;
        }
        //5) validate and update dates
        const newStartDate = startDate !== undefined ? new Date(startDate): task.startDate;
        const newDueDate = dueDate !== undefined ? new Date(dueDate) : task.dueDate;
        if(isNaN(newStartDate.getTime()) || isNaN(newDueDate.getTime())){
            return res.status(400).json({
                success:false,
                message:"Invalid start date or due date."
            });
        }
        if(newDueDate < newStartDate){
            return res.status(400).json({
                success:false,
                message:"Due date cannot be before start date"
            });
        }
        task.startDate = newStartDate;
        task.dueDate = newDueDate;
        // 6) update priority
        if(priority !== undefined){
            if(!["low","medium","high","urgent"].includes(priority)){

                return res.status(400).json({
                    success:false,
                    message:"Invalid task priority"
                });
            }
            task.priority = priority;

        }
        // 7) update estimated hour
        if(estimatedHours !== undefined){
            if(typeof estimatedHours !== "number" || !Number.isFinite(estimatedHours) 
            || estimatedHours < 0
            ){
                return res.status(400).json({
                    success:false,
                    message:"Estimated hours must be a valid non-negative number"
                });
            }
            task.estimatedHours = estimatedHours;
        }
        // 8) save update task
        await task.save(); 
        return res.status(200).json({
            success:true,
            message:"Task updated successfully",
            task
        });

    }catch(error){

        console.error("Update Task Error:",error);
        return res.status(500).json({
            success:false,
            message:"Internal server Error"
        })
    }
}

// Delete task
export const deleteTask = async (req, res) => {
    try {
        const { taskId } = req.params;

        // 1. Validate Task ID
        if (!mongoose.Types.ObjectId.isValid(taskId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid task ID."
            });
        }

        // 2. Find and delete task from current organization
        const task = await Task.findOneAndDelete({
            _id: taskId,
            organizationId: req.organizationId
        });

        // 3. Check whether task exists
        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found."
            });
        }

        return res.status(200).json({
            success: true,
            message: "Task deleted successfully."
        });

    } catch (error) {
        console.error("Delete Task Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error."
        });
    }
};

// assign task to an employee
export const assignTask = async(req,res)=>{
    try{
        const {taskId} = req.params;
        const {assignedTo} = req.body;
        // 1) validate taskId
        if(!mongoose.Types.ObjectId.isValid(taskId)){
            return res.status(400).json({
                success:false,
                message:"Invalid task ID"
            });
        }
        // 2) validate Employee Id
        if(!assignedTo || !mongoose.Types.ObjectId.isValid(assignedTo)){
            return res.status(400).json({
                success:false,
                message:"Valid employee ID is required."
            });
        }
        // 3) find Task in current organization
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
        // 4) check active organization membership
        const member = await OrganizationMember.findOne({
            userId:assignedTo,
            organizationId:req.organizationId,
            status:"active",
            role:{$in:["employee","project_manager"]}
        });
        if(!member){
            return res.status(400).json({

                success:false,
                message:"User is not an active employee or project maanger."
            });
        }
        // 5) Assign employee
        task.assignedTo = assignedTo;
        await task.save();

        // 6) populate employee details
        await task.populate("assignedTo", "name email");
        return res.status(200).json({
            success:true,
            message:"Task assigned successfully",
            task
        });
    }catch(error){
        console.error("Assign task Error:",error);
        return res.status(500).json({
            success:false,
            message:"Internal Server error"
        });
    }
}

//update task status
export const updateTaskStatus = async (req,res)=>{
    try{
        const {taskId} = req.params;
        const {status} = req.body;
        // 1) validate task Id
        if(!mongoose.Types.ObjectId.isValid(taskId)){
            return res.status(400).json({
                success:false,
                message:"Invalid task Id"
            });
        }
        // 2) validate status
        const allowedStatuses = [
            "todo",
            "in_progress",
            "review",
            "completed"
        ];
        if(!allowedStatuses.includes(status)){
            return res.status(400).json({
                success:false,
                message:"Invalid task status"
            });
        }
        // 3) find task in current organization
        const task = await Task.findOne({
            _id:taskId,
            organizationId:req.organizationId
        });
        if(!task){
            return res.status(404).json({
                success:false,
                message:"task not found"
            })
        }
        // 4) update status
        task.status = status;

        //5) Manage completion date
      if(status === "completed"){
    if (!task.completedAt) {
        task.completedAt = new Date();
    }
}else{
    task.completedAt = null;
}
        await task.save();
        return res.status(200).json({
            success:true,
            message:"Task status updated successfully",
            task:task
        });

    }catch (error) {
        console.error("Update Task Status Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error."
        });
    }
}