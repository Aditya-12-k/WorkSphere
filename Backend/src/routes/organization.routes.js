import express from "express";
import authenticateUser from "../middlewares/auth.middleware.js"
import validate from "../middlewares/validate.middleware.js";

import {createOrganization,getOrganizations} from "../controllers/organization.controller.js"

import { createOrganizationValidator } from "../validator/organization.validator.js";
import checkOrganizationMemberShip from "../middlewares/organization.middleware.js";
import authorizeRoles from "../middlewares/role.middleware.js";
const router = express.Router();
router.post(
    "/",
    authenticateUser,
    createOrganizationValidator,
    validate,
    createOrganization
);
router.get("/",authenticateUser,getOrganizations);
router.get(
    "/security-test",
    authenticateUser,
    checkOrganizationMemberShip,
    authorizeRoles("organization_admin"),
    (req, res) => {

        return res.status(200).json({
            success: true,
            message: "Organization security check passed",

            organizationId: req.organizationId,
            role: req.organizationRole
        });

    }
);

router.get(
    "/employee-test",
    authenticateUser,
    checkOrganizationMemberShip,
    authorizeRoles("employee"),
    (req, res) => {
        return res.status(200).json({
            success: true,
            message: "Employee access granted",
            role: req.organizationRole
        });
    }
);
export default router;