import express from "express";
import { registerUser,loginUser,getCurrentUser,logoutUser } from "../controllers/auth.controller.js";
import authenticatedUser from "../middlewares/auth.middleware.js";
import { registerValidator,loginValidator } from "../validator/auth.validator.js";

import validate from "../middlewares/validate.middleware.js";

const router = express.Router();

router.post("/register",registerValidator,validate,registerUser);
router.post("/login",loginValidator,validate,loginUser);
router.get("/me",authenticatedUser,getCurrentUser)
router.post("/logout",logoutUser);
export default router;