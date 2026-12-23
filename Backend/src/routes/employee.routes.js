import express from "express";

import authenticateUser from "../middlewares/auth.middleware.js";
import checkOrganizationMembership from "../middlewares/organization.middleware.js";
import authorizeRoles from "../middlewares/role.middleware.js";

import {
    getEmployees,updateEmployeeRole,updateEmployeeStatus,removeEmployee
} from "../controllers/employee.controller.js";

const router = express.Router();

// Get Organization Employees
router.get(
    "/",
    authenticateUser,
    checkOrganizationMembership,
    authorizeRoles("organization_admin"),
    getEmployees
);

// Update Employee Role
router.patch(
    "/:employeeId/role",
    authenticateUser,
    checkOrganizationMembership,
    authorizeRoles("organization_admin"),
    updateEmployeeRole
);

//update Employee status
router.patch("/:employeeId/status",
    authenticateUser,
    checkOrganizationMembership,
    authorizeRoles("organization_admin"),
    updateEmployeeStatus
);

// remove Employee
router.delete(
    "/:employeeId",
    authenticateUser,
    checkOrganizationMembership,
    authorizeRoles("organization_admin"),
    removeEmployee
);


export default router;