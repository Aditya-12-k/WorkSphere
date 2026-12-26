import express from "express";

import { createProject,getProjects,getprojectById,
    updateProject, deleteProject,assignProjectManager,assignEmployees,updateProjectStatus
 } from "../controllers/project.controller.js";

import authenticateUser from "../middlewares/auth.middleware.js";

import checkOrganizationMembership from "../middlewares/organization.middleware.js";

import authorizeRoles from "../middlewares/role.middleware.js";
import { auth } from "googleapis/build/src/apis/abusiveexperiencereport/index.js";

const router = express.Router();

// create project 
router.post("/",authenticateUser,
    checkOrganizationMembership,
    authorizeRoles("organization_admin"),
    createProject
);
router.get("/",
    authenticateUser,
    checkOrganizationMembership,
    getProjects
)

// get single project details
router.get("/:projectId",
    authenticateUser,
    checkOrganizationMembership,
    getprojectById
);

// update Project
router.patch("/:projectId",
    authenticateUser,
    checkOrganizationMembership,
    authorizeRoles("organization_admin"),
    updateProject
);

// Delete Project
router.delete(
    "/:projectId",
    authenticateUser,
    checkOrganizationMembership,
    authorizeRoles("organization_admin"),
    deleteProject
);

// Assign Project Manager
router.patch(
    "/:projectId/manager",
    authenticateUser,
    checkOrganizationMembership,
    authorizeRoles("organization_admin"),
    assignProjectManager
);

router.patch(
    "/:projectId/employees",
    authenticateUser,
    checkOrganizationMembership,
    authorizeRoles("organization_admin", "project_manager"),
    assignEmployees
);
router.patch(
    "/:projectId/status",
    authenticateUser,
    checkOrganizationMembership,
    authorizeRoles("organization_admin", "project_manager"),
    updateProjectStatus
);
export default router;