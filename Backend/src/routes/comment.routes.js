import express, { Router } from "express";
import { createComment } from "../controllers/comment.controller.js";

import  {authenticateUser} from "../middlewares/auth.middleware.js";

import {requireOrganizationMember} from "../middlewares/organization.middleware.js";

const router = express.Router();

// create comment 
router.post("/:taskId/comments",
    authenticateUser,
    requireOrganizationMember,
    createComment
);
express default router;