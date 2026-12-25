import express from "express";

import { createProject,getProjects } from "../controllers/project.controller.js";

import authenticateUser from "../middlewares/auth.middleware.js";

import checkOrganizationMembership from "../middlewares/organization.middleware.js";

import authorizeRoles from "../middlewares/role.middleware.js";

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
export default router;