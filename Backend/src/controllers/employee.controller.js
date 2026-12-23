import OrganizationMember from "../models/organizationMember.model.js";

// Get Organization Employees
export const getEmployees = async (req, res) => {
    try {

        const employees = await OrganizationMember.find({
            organizationId: req.organizationId,
            status: { $in: ["active", "suspended"] }
        })
        .populate("userId", "name email profilePicture")
        .sort({ createdAt: -1 });

        const employeeList = employees
            .filter((member) => member.userId)
            .map((member) => ({
                id: member.userId._id,
                name: member.userId.name,
                email: member.userId.email,
                profilePicture: member.userId.profilePicture,
                role: member.role,
                status: member.status,
                joinedAt: member.joinedAt
            }));

        return res.status(200).json({
            success: true,
            count: employeeList.length,
            employees: employeeList
        });

    } catch (error) {

        console.error("Get Employees Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch employees"
        });
    }
};


// Update Employee Role
export const updateEmployeeRole = async (req, res) => {
    try {

        const { employeeId } = req.params;
        const { role } = req.body;

        // Only allowed roles
        const allowedRoles = [
            "employee",
            "project_manager"
        ];

        if (!allowedRoles.includes(role)) {
            return res.status(400).json({
                success: false,
                message: "Invalid employee role"
            });
        }

        // Find employee inside current organization
        const employee = await OrganizationMember.findOne({
            userId: employeeId,
            organizationId: req.organizationId,
            status: "active"
        });

        if (!employee) {
            return res.status(404).json({
                success: false,
                message: "Employee not found"
            });
        }

        // Prevent changing own role
        if (employee.userId.toString() === req.user._id.toString()) {
            return res.status(400).json({
                success: false,
                message: "You cannot change your own role"
            });
        }

        // Update role
        employee.role = role;

        await employee.save();

        return res.status(200).json({
            success: true,
            message: "Employee role updated successfully",
            employee: {
                id: employee.userId,
                role: employee.role
            }
        });

    } catch (error) {
        console.error("Update Employee Role Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to update employee role"
        });
    }
};

// update employee status
// Update Employee Status
export const updateEmployeeStatus = async (req, res) => {
    try {

        const { employeeId } = req.params;
        const { status } = req.body;

        // Allowed statuses
        const allowedStatuses = [
            "active",
            "suspended"
        ];

        if (!allowedStatuses.includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid employee status"
            });
        }

        // Find employee in current organization
        const employee = await OrganizationMember.findOne({
            userId: employeeId,
            organizationId: req.organizationId,
            status: { $in: ["active", "suspended"] }
        });

        if (!employee) {
            return res.status(404).json({
                success: false,
                message: "Employee not found"
            });
        }

        // Prevent changing own status
        if (
            employee.userId.toString() ===
            req.user._id.toString()
        ) {
            return res.status(400).json({
                success: false,
                message: "You cannot change your own status"
            });
        }

        // Protect Organization Admin
        if (employee.role === "organization_admin") {
            return res.status(403).json({
                success: false,
                message: "Organization Admin cannot be suspended"
            });
        }

        // Update employee status
        employee.status = status;

        await employee.save();

        return res.status(200).json({
            success: true,
            message: `Employee ${status} successfully`,
            employee: {
                id: employee.userId,
                status: employee.status
            }
        });

    } catch (error) {
        console.error("Update Employee Status Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to update employee status"
        });
    }
};


// remove employee from organization
export const removeEmployee = async(req,res)=>{
    try{
        const {employeeId} = req.params;
        //find employee in current organziation
        const employee = await OrganizationMember.findOne({
            userId:employeeId,
            organizationId:req.organizationId,
            status:{$in:["active","suspended"]}
        });
        if(!employee){
            return res.status(404).json({
                success:false,
                message:"Employee not found"
            });
        }
        // Prevent removing yourself
        if(employee.userId.toString()=== req.user._id.toString()){
            return res.status(400).json({
                success:false,
                message:"You cannot remove yourself"
            });
        }
        // Proctect Organization Admin
        if(employee.role==="organization_admin"){
            return res.status(403).json({
                success:false,
                message:"Organization Admin cannot be removed"
            });
        }
        // remove organiization membership 
        await OrganizationMember.deleteOne({
            _id:employee.id
        });
        return res.status(200).json({
            success:true,
            message:"Employee removed successfully"
        });
    }catch(error){
        console.error("Remove Employee Error:",error);
        return res.status(500).json({
            success:false,
            message:"Failed to remove employee"
        })
    }
}