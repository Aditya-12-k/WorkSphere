import express, { Router } from "express";
import { createComment,getComments,updateComment,deleteComment} from "../controllers/comment.controller.js";

// import  {authenticatedUser} from "../middlewares/auth.middleware.js";
import  authenticatedUser  from "../middlewares/auth.middleware.js";

import checkOrganizationMemberShip from "../middlewares/organization.middleware.js";

const router = express.Router();

// create comment 
router.post("/:taskId/comments",
    authenticatedUser,
    checkOrganizationMemberShip,
    createComment
);
// get all comment
router.get("/:taskId/comments",
    authenticatedUser,
    checkOrganizationMemberShip,
    getComments
);

// update comment
router.patch(
    "/:taskId/comments/:commentId",
    authenticatedUser,
    checkOrganizationMemberShip,
    updateComment
)
//delete comment
router.delete(
    "/:taskId/comments/:commentId",
    authenticatedUser,
    checkOrganizationMemberShip,
    deleteComment
);
export default router;