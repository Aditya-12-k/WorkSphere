import Activity from "../models/Activity.js";

const logActivity = async ({
    organizationId,
    userId,
    action,
    entityType,
    entityId,
    description,
    metadata = {}
}) => {
    try {
        const activity = await Activity.create({
            organizationId,
            userId,
            action,
            entityType,
            entityId,
            description,
            metadata
        });

        return activity;

    } catch (error) {
        console.error("Activity Logging Error:", error.message);

        // Activity logging fail hone par primary operation
        // (jaise task create/update) fail nahi hona chahiye.
        return null;
    }
};

export default logActivity;