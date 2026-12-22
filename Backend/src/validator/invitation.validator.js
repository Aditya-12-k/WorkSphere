import {body} from "express-validator";

export const createInvitationValidator = [
    body("email")
    .trim()
    .notEmpty()
    .withMessage("Employee email is required")
    .isEmail()
    .withMessage("Please enter a valid email address")
    .normalizeEmail()
]