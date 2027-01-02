import mongoose from "mongoose";

const activitySchema = new mongoose.Schema(
    {
        // Organization reference
        organizationId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Organization",
            required: true
        },

        // User who performed the activity
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        // Action performed by user
        action: {
            type: String,
            enum: [
                "created",
                "updated",
                "deleted",
                "assigned",
                "status_changed",
                "uploaded"
            ],
            required: true
        },

        // Type of entity
        entityType: {
            type: String,
            enum: [
                "task",
                "project",
                "comment",
                "attachment"
            ],
            required: true
        },

        // ID of the related entity
        entityId: {
            type: mongoose.Schema.Types.ObjectId,
            required: true
        },

        // Human-readable activity description
        description: {
            type: String,
            required: true,
            trim: true,
            maxlength: 500
        },

        // Additional activity information
        metadata: {
            type: mongoose.Schema.Types.Mixed,
            default: {}
        }
    },
    {
        timestamps: true
    }
);

// Indexes for faster activity queries
activitySchema.index({
    organizationId: 1,
    createdAt: -1
});

activitySchema.index({
    organizationId: 1,
    entityType: 1,
    entityId: 1
});

activitySchema.index({
    organizationId: 1,
    userId: 1,
    createdAt: -1
});

const Activity = mongoose.model("Activity", activitySchema);

export default Activity;