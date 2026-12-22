import express from "express";

import authenticateUser from "../middlewares/auth.middleware.js";
import checkOrganizationMembership from "../middlewares/organization.middleware.js";
import authorizeRoles from "../middlewares/role.middleware.js";
import validate from "../middlewares/validate.middleware.js";

import {
    createInvitation
} from "../controllers/invitation.controller.js";

import {
    createInvitationValidator
} from "../validator/invitation.validator.js";

const router = express.Router();

router.post(
    "/",
    authenticateUser,
    checkOrganizationMembership,
    authorizeRoles("organization_admin"),
    createInvitationValidator,
    validate,
    createInvitation
);

export default router;