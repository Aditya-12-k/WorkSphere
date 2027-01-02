function TaskCard({ task,onEdit,onDelete,onStatusChange,onAssign,onComments,onAttachments }) {
    return (
        <div className="bg-white p-5 rounded-lg shadow-sm border">
            <h2 className="text-lg font-semibold text-slate-800">
                {task.title}
            </h2>

            <p className="text-slate-500 text-sm mt-2">
                {task.description}
            </p>

            <div className="mt-5  space-y-2 text-sm ">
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

               <div>
    <strong>Status:</strong>

    <select
        value={task.status}
        onChange={(event) =>
            onStatusChange(task._id, event.target.value)
        }
        className="ml-2 px-2 py-1 border rounded-lg bg-white"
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
                <div className="mt-5 flex justify-end gap-4">
    <button
        onClick={() => onEdit(task)}
        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
    >
        Edit Task
    </button>
    <button
    onClick={() => onDelete(task)}
    className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
>
    Delete Task
</button>
<button
    onClick={() => onAssign(task)}
    className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
>
    Assign Employee
</button>
<button
    onClick={() => onComments(task)}
    className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
>
    Comments
</button>
<button
    onClick={() => onAttachments(task)}
    className="px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700"
>
    Attachments
</button>
</div>

            </div>
        </div>
    );
}

export default TaskCard;