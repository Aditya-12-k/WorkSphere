import mongoose from "mongoose";

const attachmentSchema = new mongoose.Schema(
    {
        taskId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Task",
            required: true
        },

        organizationId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Organization",
            required: true
        },

        uploadedBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        originalName: {
            type: String,
            required: true,
            trim: true
        },

        publicId: {
            type: String,
            required: true
        },

        secureUrl: {
            type: String,
            required: true
        },

        mimeType: {
            type: String,
            required: true
        },

        size: {
            type: Number,
            required: true
        },
        resourceType: {
    type: String,
    required: true,
    enum: ["image", "video", "raw", "auto"]
},

        format: {
            type: String
        }
        
    },
    {
        timestamps: true
    }
);

// Indexes
attachmentSchema.index({ taskId: 1, createdAt: -1 });
attachmentSchema.index({ organizationId: 1 });

const Attachment = mongoose.model(
    "Attachment",
    attachmentSchema
);

export default Attachment;