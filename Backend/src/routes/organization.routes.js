import express from "express";
import authenticateUser from "../middlewares/auth.middleware.js"
import validate from "../middlewares/validate.middleware.js";

import {createOrganization,getOrganizations} from "../controllers/organization.controller.js"

import { createOrganizationValidator } from "../validator/organization.validator.js";

const router = express.Router();
router.post(
    "/",
    authenticateUser,
    createOrganizationValidator,
    validate,
    createOrganization
);
router.get("/",authenticateUser,getOrganizations);
export default router;