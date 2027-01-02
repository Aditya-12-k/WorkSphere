function TaskCard({ task,onEdit,onDelete,onStatusChange,onAssign,onComments,onAttachments }) {
    return (
        <div className="bg-white p-4 sm:p-5 rounded-lg shadow-sm border flex flex-col min-w-0">
            <h2 className="text-lg font-semibold text-slate-800 break-words">
                {task.title}
            </h2>

            <p className="text-slate-500 text-sm mt-2 break-words">
                {task.description}
            </p>

            <div className="mt-5 space-y-2 text-sm flex-1 flex flex-col">
                <p className="break-words">
                    <strong>Project:</strong>{" "}
                    {task.projectId?.name || "Not Available"}
                </p>

                <p className="break-words">
                    <strong>Assigned To:</strong>{" "}
                    {task.assignedTo?.name || "Not Assigned"}
                </p>

                <p className="capitalize">
                    <strong>Priority:</strong> {task.priority}
                </p>

                <div className="flex flex-wrap items-center gap-2">
                    <strong>Status:</strong>

                    <select
                        value={task.status}
                        onChange={(event) =>
                            onStatusChange(task._id, event.target.value)
                        }
                        className="px-2 py-1 border rounded-lg bg-white"
                    >
                        <option value="todo">To Do</option>
                        <option value="in_progress">In Progress</option>
                        <option value="review">Review</option>
                        <option value="completed">Completed</option>
                    </select>
                </div>

                <p>
                    <strong>Due Date:</strong>{" "}
                    {task.dueDate
                        ? new Date(task.dueDate).toLocaleDateString()
                        : "Not Available"}
                </p>
                <div className="mt-auto pt-5 flex flex-wrap gap-2">
                    <button
                        onClick={() => onEdit(task)}
                        className="px-3 py-1.5 sm:py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                    >
                        Edit Task
                    </button>
                    <button
                        onClick={() => onDelete(task)}
                        className="px-3 py-1.5 sm:py-2 text-sm bg-red-600 text-white rounded-lg hover:bg-red-700"
                    >
                        Delete Task
                    </button>
                    <button
                        onClick={() => onAssign(task)}
                        className="px-3 py-1.5 sm:py-2 text-sm bg-green-600 text-white rounded-lg hover:bg-green-700"
                    >
                        Assign Employee
                    </button>
                    <button
                        onClick={() => onComments(task)}
                        className="px-3 py-1.5 sm:py-2 text-sm bg-purple-600 text-white rounded-lg hover:bg-purple-700"
                    >
                        Comments
                    </button>
                    <button
                        onClick={() => onAttachments(task)}
                        className="px-3 py-1.5 sm:py-2 text-sm bg-orange-600 text-white rounded-lg hover:bg-orange-700"
                    >
                        Attachments
                    </button>
                </div>

            </div>
        </div>
    );
}

export default TaskCard;