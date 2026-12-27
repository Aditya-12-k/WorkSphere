import express, { Router } from "express";
 import {createTask,
    getTasks,
    getTaskById,
    updateTask,
    deleteTask,
    assignTask,
    updateTaskStatus
 } from "../controllers/task.controller.js"

 import authenticateUser from "../middlewares/auth.middleware.js";

 import checkOrganizationMembership from "../middlewares/organization.middleware.js";

 import authorizeRoles from "../middlewares/role.middleware.js";

 const  router = Router();
 // create task
 router.post("/",
    authenticateUser,
    checkOrganizationMembership,
    authorizeRoles("organization_admin","project_manager"),
    createTask
 );

 // get all task
 router.get("/",
    authenticateUser,
    checkOrganizationMembership,
    getTasks
 );

 // get Single Task
 router.get(
    "/:taskId",
    authenticateUser,
    checkOrganizationMembership,
    getTaskById
 );

 // update Task 
 router.patch("/:taskId",
    authenticateUser,
    checkOrganizationMembership,
    authorizeRoles("organization_admin","project_manager"),
    updateTask
 );

 // delete task
 router.delete(
    "/:taskId",
    authenticateUser,
    checkOrganizationMembership,
    authorizeRoles("organization_admin","project_manager"),
    deleteTask
 );

 // assign task 
 router.patch(
    "/:taskId/assign",
    authenticateUser,
    checkOrganizationMembership,
    authorizeRoles("organization_admin","project_manager"),
    assignTask
 );

 // update task status
 router.patch(
    "/:taskId/status",
    authenticateUser,
    checkOrganizationMembership,
    authorizeRoles("organization_admin","project_manager"),
    updateTaskStatus
 );
 export default router;