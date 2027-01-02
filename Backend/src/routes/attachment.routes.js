import express from "express";

import { uploadAttachment,getAttachments,deleteAttachment } from "../controllers/attachment.controller.js";

import authenticatedUser from "../middlewares/auth.middleware.js";
import checkOrganizationMemberShip from "../middlewares/organization.middleware.js";

import upload from "../config/multer.js";
const router = express.Router();

//upload Attachment
router.post(
    "/:taskId/attachments",
    authenticatedUser,
    checkOrganizationMemberShip,
 upload.fields([
    { name: "file", maxCount: 1 },
    { name: "Value", maxCount: 1 }
]),
(req, res, next) => {
    req.file = req.files?.file?.[0] || req.files?.Value?.[0];
    next();
},
uploadAttachment
);
//get Task Attachments
router.get(
    "/:taskId/attachments",
    authenticatedUser,
    checkOrganizationMemberShip,
    getAttachments
);
//delete attachment 
router.delete(
    "/:taskId/attachments/:attachmentId",
    authenticatedUser,
    checkOrganizationMemberShip,
    deleteAttachment
);
export default router;