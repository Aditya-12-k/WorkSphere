function TaskCard({ task,onEdit }) {
    return (
        <div className="bg-white p-5 rounded-lg shadow-sm border">
            <h2 className="text-lg font-semibold text-slate-800">
                {task.title}
            </h2>

            <p className="text-slate-500 text-sm mt-2">
                {task.description}
            </p>

            <div className="mt-4 space-y-2 text-sm">
                <p>
                    <strong>Project:</strong>{" "}
                    {task.projectId?.name || "Not Available"}
                </p>

                <p>
                    <strong>Assigned To:</strong>{" "}
                    {task.assignedTo?.name || "Not Assigned"}
                </p>

                <p>
                    <strong>Priority:</strong> {task.priority}
                </p>

                <p>
                    <strong>Status:</strong> {task.status}
                </p>

                <p>
                    <strong>Due Date:</strong>{" "}
                    {task.dueDate
                        ? new Date(task.dueDate).toLocaleDateString()
                        : "Not Available"}
                </p>
                <div className="mt-5 flex justify-end">
    <button
        onClick={() => onEdit(task)}
        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
    >
        Edit Task
    </button>
</div>
            </div>
        </div>
    );
}

export default TaskCard;