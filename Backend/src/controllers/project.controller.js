import Project from "../models/project.model.js";
import OrganizationMember from "../models/organizationMember.model.js";
import mongoose, { startSession } from "mongoose";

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

// update project 
// Update Project
export const updateProject = async (req, res) => {
    try {

        const { projectId } = req.params;

        const {
            name,
            description,
            startDate,
            dueDate
        } = req.body;

        // Check whether any field is provided
        if (
            name === undefined &&
            description === undefined &&
            startDate === undefined &&
            dueDate === undefined
        ) {
            return res.status(400).json({
                success: false,
                message: "At least one field is required to update"
            });
        }

        // Find project inside current organization
        const project = await Project.findOne({
            _id: projectId,
            organizationId: req.organizationId
        });

        if (!project) {
            return res.status(404).json({
                success: false,
                message: "Project not found"
            });
        }

        // Update Project Name
        if (name !== undefined) {
            if (!name.trim()) {
                return res.status(400).json({
                    success: false,
                    message: "Project name cannot be empty"
                });
            }

            project.name = name.trim();
        }

        // Update Description
        if (description !== undefined) {
            if (!description.trim()) {
                return res.status(400).json({
                    success: false,
                    message: "Project description cannot be empty"
                });
            }

            project.description = description.trim();
        }

        // Update Start Date
        if (startDate !== undefined) {
            const newStartDate = new Date(startDate);

            if (Number.isNaN(newStartDate.getTime())) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid start date"
                });
            }

            project.startDate = newStartDate;
        }

        // Update Due Date
        if (dueDate !== undefined) {
            const newDueDate = new Date(dueDate);

            if (Number.isNaN(newDueDate.getTime())) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid due date"
                });
            }

            project.dueDate = newDueDate;
        }

        // Validate Project Dates
        if (project.dueDate < project.startDate) {
            return res.status(400).json({
                success: false,
                message: "Due date cannot be before start date"
            });
        }

        // Save Updated Project
        await project.save();

        return res.status(200).json({
            success: true,
            message: "Project updated successfully",
            project
        });

    } catch (error) {

        console.error("Update Project Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to update project"
        });
    }
};

// Delete Project
export const deleteProject = async(req,res)=>{
    try{
        const {projectId} = req.params;

        // find and delete project from current organization
        const project = await Project.findOneAndDelete({
            _id:projectId,
            organizationId:req.organizationId
        });
        // check Project exist
        if(!project){
            return res.status(404).json({
                success:false,
                message:"Project not found"
            });
        }
        return res.status(200).json({
            success:true,
            message:"Project deleted successfully"
        });
    }catch(error){
        console.error("delete Project error:",error);
        return res.status(500).json({
            success:false,
            message:"failed to delete project"
        });
    }
}

// assign Project Manager
export const assignProjectManager = async(req,res)=>{
    try{
        const {projectId} = req.params;
        const {projectManagerId} = req.body;

        // validate Required field
        if(!projectManagerId){
            return res.status(400).json({
                success:false,
                message:"Proejct Manager ID is required"
            });

        }
        // find Project Manager
        const manager = await OrganizationMember.findOne({
            userId:projectManagerId,
            organizationId:req.organizationId,
            role:"project_manager",
            status:"active"
        });
        // check Valid Project Manager
        if(!manager){
            return res.status(400).json({
                success:false,
                message:"User is not an active Project Manager of this organization"
            })
        }
        // find Project
        const project = await Project.findOne({
            _id:projectId,
            organizationId:req.organizationId
        });
        if(!project){
            return res.status(404).json({
                success:false,
                message:"Project not  found"
            });
        }
        // Assign project manager
        project.projectManager = projectManagerId;
        await project.save();
        //populate project manager details
        await project.populate("projectManager","name email");
        return res.status(200).json({
            success:true,
            message:"project Manager assigned successfully",
            project
        });

    }catch(error){
        console.error("Assign Project Manager error:",error);
        return res.status(500).json({
            success:false,
            message:"Failed to assign proejct manager"
        })
    }
}

// assign employees to project
// Assign Employees to Project
export const assignEmployees = async (req, res) => {
    try {
        const { projectId } = req.params;
        const { employeeIds } = req.body;

        // Check employeeIds
        if (!Array.isArray(employeeIds) || employeeIds.length === 0) {
            return res.status(400).json({
                success: false,
                message: "Please provide employee IDs"
            });
        }

        // Validate employee IDs
        const invalidIds = employeeIds.some(
            id => !mongoose.Types.ObjectId.isValid(id)
        );

        if (invalidIds) {
            return res.status(400).json({
                success: false,
                message: "Invalid employee ID"
            });
        }

        // Find project in current organization
        const project = await Project.findOne({
            _id: projectId,
            organizationId: req.organizationId
        });

        if (!project) {
            return res.status(404).json({
                success: false,
                message: "Project not found"
            });
        }

        // Find active employees of current organization
        const employees = await OrganizationMember.find({
    userId: { $in: employeeIds },
    organizationId: req.organizationId,
    role: { $in: ["employee", "project_manager"] },
    status: "active"
});

        // Check whether all IDs belong to active employees
        const validEmployeeIds = employees.map(
            employee => employee.userId.toString()
        );

        const allEmployeesValid = employeeIds.every(
            id => validEmployeeIds.includes(id)
        );

        if (!allEmployeesValid) {
            return res.status(400).json({
                success: false,
                message: "Some employees are invalid or inactive"
            });
        }

        // Add employees without creating duplicates
        project.assignedEmployees.addToSet(...employeeIds);

        await project.save();

        // Populate employee details
        await project.populate(
            "assignedEmployees",
            "name email"
        );

        return res.status(200).json({
            success: true,
            message: "Employees assigned successfully",
            project
        });

    } catch (error) {
        console.error("Assign Employees Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to assign employees"
        });
    }
};

// update project status
// Update Project Status
export const updateProjectStatus = async (req, res) => {
    try {
        const { projectId } = req.params;
        const { status } = req.body;

        // Allowed project statuses
        const allowedStatuses = [
            "pending",
            "in_progress",
            "completed",
            "on_hold",
            "cancelled"
        ];

        // Validate status
        if (!allowedStatuses.includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid project status"
            });
        }

        // Find project in current organization
        const project = await Project.findOne({
            _id: projectId,
            organizationId: req.organizationId
        });

        if (!project) {
            return res.status(404).json({
                success: false,
                message: "Project not found"
            });
        }

        // Update status
        project.status = status;

        // Update completedAt
        if (status === "completed") {
            project.completedAt = new Date();
        } else {
            project.completedAt = null;
        }

        await project.save();

        return res.status(200).json({
            success: true,
            message: "Project status updated successfully",
            project: {
                id: project._id,
                name: project.name,
                status: project.status,
                completedAt: project.completedAt
            }
        });

    } catch (error) {
        console.error("Update Project Status Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to update project status"
        });
    }
};