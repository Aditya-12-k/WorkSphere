import mongoose from "mongoose";

const taskSchema = new mongoose.Schema(
    {
        // Task Information
        title: {
            type: String,
            required: [true, "Task title is required"],
            trim: true,
            maxlength: 150
        },

        description: {
            type: String,
            trim: true,
            maxlength: 2000
        },

        // Organization Reference
        organizationId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Organization",
            required: true
        },

        // Project Reference
        projectId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Project",
            required: true
        },

        // Employee assigned to this task
        assignedTo: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            default: null
        },

        // User who created this task
        createdBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        // Task Status
        status: {
            type: String,
            enum: [
                "todo",
                "in_progress",
                "review",
                "completed"
            ],
            default: "todo"
        },

        // Task Priority
        priority: {
            type: String,
            enum: [
                "low",
                "medium",
                "high",
                "urgent"
            ],
            default: "medium"
        },

        // Task Dates
        startDate: {
            type: Date,
            required: true
        },
 
       dueDate: {
    type: Date,
    required: true,

    validate: {
        validator: function (value) {
            return !this.startDate || value >= this.startDate;
        },
        message: "Due date cannot be before start date."
    }
},

        completedAt: {
            type: Date,
            default: null
        },

        // AI/ML Data
        estimatedHours: {
            type: Number,
            min: 0,
            default: null
        },

        actualHours: {
            type: Number,
            min: 0,
            default: null
        }
    },
    {
        timestamps: true
    }
);

// Indexes for faster queries
taskSchema.index({ organizationId: 1, projectId: 1 });
taskSchema.index({ organizationId: 1, assignedTo: 1 });
taskSchema.index({ organizationId: 1, status: 1 });

const Task = mongoose.model("Task", taskSchema);

export default Task;