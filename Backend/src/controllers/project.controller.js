import Project from "../models/project.model.js";
import OrganizationMember from "../models/organizationMember.model.js";

// create project 
export const createProject = async(req,res)=>{
    try{
        const {
            name,
            description,
            startDate,
            dueDate
        } = req.body;
        // validate required fields
        if(!name || !description || !startDate || !dueDate){
            return res.status(400).json({
                success:false,
                message:"All required fileds must be provided"
            });
        }
        // validate project dates
        const projectStartDate = new Date(startDate);
        const projectDueDate = new Date(dueDate);
        if(
            Number.isNaN(projectStartDate.getTime()) ||
            Number.isNaN(projectDueDate.getTime())
        ){
            return res.status(400).json({
                success:false,
                message:"Invalid project dates"
            });
        }
        if(projectDueDate < projectStartDate){
            return res.status(400).json({
                success:false,
                message:"Due date cannot be before start date"
            });
        }
        // create new project
        const project = await Project.create({
            name,
            description,
            organizationId:req.organizationId,
            createdBy:req.user._id,
            startDate:projectStartDate,
            dueDate:projectDueDate
        });
        return res.status(201).json({
            success:true,
            message:"Project created successfully",
            project
        })
    }
    catch(error){
        console.error("Create Project Error:",error);
    }
    return res.status(500).json({
        success:false,
        message:"Failed to create project"
    });
}

// get all projects 
export const getProjects = async(req,res)=>{
    try{
        // find projects of current organization only
        const projects = await Project.find({
            organizationId:req.organizationId
        })
        .populate("createdBy", "name email")
        .populate("projectManager", "name email")
        .populate("assignedEmployees","name email")
        .sort({createdAt:-1});
        return res.status(200).json({
            success:true,
            count:projects.length,
            projects
        })
    }catch(error){
        console.error("Get Projects error:",error);
        return res.status(500).json({
          success:false,
          message:"Failed to fetch projects"  
        })
    }
}

// get single project details
export const getprojectById = async(req,res)=>{
    try{
        const {projectId} = req.params;
        
        // find project inside current organization
        const project  = await Project.findOne({
            _id:projectId,
            organizationId:req.organizationId
        })
        .populate("createdBy","name email")
        .populate("projectManager", "name email")
        .populate("assignedEmployees","name email")

        // check project exist 
        if(!project){
            return res.status(404).json({
                success:false,
                message:"Project not found"
            });
        }
        return res.status(200).json({
            success:true,
            project
        })
    }catch(error){
        console.error("Get Project Error:",error );
        return res.status(500).json({
            success:false,
            message:"failed to fetch project"
        });
    }
}