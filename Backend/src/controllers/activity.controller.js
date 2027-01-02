import Activity from "../models/Activity.js";

// Get all organization activities
export const getActivities = async (req, res) => {
    try {
        // Pagination
        const page = Math.max(1, Number(req.query.page) || 1);
        const limit = Math.min(
            100,
            Math.max(1, Number(req.query.limit) || 10)
        );

        const skip = (page - 1) * limit;

        // Base query: current organization only
        const filter = {
            organizationId: req.organizationId
        };

        // Optional filters
        if (req.query.entityType) {
            filter.entityType = req.query.entityType;
        }

        if (req.query.action) {
            filter.action = req.query.action;
        }

        if (req.query.userId) {
            filter.userId = req.query.userId;
        }

        if (req.query.entityId) {
            filter.entityId = req.query.entityId;
        }

        // Fetch activities and total count
        const [activities, totalActivities] = await Promise.all([
            Activity.find(filter)
                .populate("userId", "name profilePicture")
                .sort({ createdAt: -1 })
                .skip(skip)
                .limit(limit),

            Activity.countDocuments(filter)
        ]);

        res.status(200).json({
            success: true,
            activities,
            pagination: {
                currentPage: page,
                totalPages: Math.ceil(totalActivities / limit),
                totalActivities,
                limit
            }
        });

    } catch (error) {
        console.error("Get Activities Error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to fetch activities",
            error: error.message
        });
    }
};