import { body } from "express-validator";
export const createOrganizationValidator = [
    body("name")
    .trim()
    .notEmpty()
    .withMessage("Organization name is required")
    .isLength({min:2, max:100})
    .withMessage("Organizaton name must be between 2 and 100 characters"),

    body("email")
    .optional({checkFalsy:true})
    .trim()
    .isEmail()
    .withMessage("Please enter a valid organization email"),

    body("logo")
    .optional()
    .isString()
    .withMessage("Logo must be a valid string")

];