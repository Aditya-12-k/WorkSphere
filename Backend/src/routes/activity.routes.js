import express from "express";

import authenticatedUser from "../middlewares/auth.middleware.js";
import checkOrganizationMemberShip from "../middlewares/organization.middleware.js";

import { getActivities } from "../controllers/activity.controller.js";

const router = express.Router();

// Get organization activities
router.get(
    "/",
    authenticatedUser,
    checkOrganizationMemberShip,
    getActivities
);

export default router;