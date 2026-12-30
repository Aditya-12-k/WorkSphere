import TaskCard from "./TaskCard";

function KanbanBoard({
    tasks,
    onEdit,
    onDelete,
    onStatusChange,
    onAssign
}) {

    // Kanban columns configuration
    const columns = [
        {
            title: "To Do",
            status: "todo",
            color: "border-slate-400"
        },
        {
            title: "In Progress",
            status: "in_progress",
            color: "border-blue-500"
        },
        {
            title: "Review",
            status: "review",
            color: "border-yellow-500"
        },
        {
            title: "Completed",
            status: "completed",
            color: "border-green-500"
        }
    ];

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">

            {columns.map((column) => {

                // Current column ke tasks filter karo
                const columnTasks = tasks.filter(
                    (task) => task.status === column.status
                );

                return (
                    <div
                        key={column.status}
                        className={`bg-slate-100 rounded-xl p-4 border-t-4 ${column.color}`}
                    >

                        {/* Column Header */}
                        <div className="flex justify-between items-center mb-4">

                            <h2 className="font-semibold text-slate-800">
                                {column.title}
                            </h2>

                            <span className="bg-white px-3 py-1 rounded-full text-sm font-medium">
                                {columnTasks.length}
                            </span>

                        </div>

                        {/* Tasks */}
                        <div className="space-y-4">

                            {columnTasks.length > 0 ? (

                                columnTasks.map((task) => (

                                    <TaskCard
                                        key={task._id}
                                        task={task}
                                        onEdit={onEdit}
                                        onDelete={onDelete}
                                        onStatusChange={onStatusChange}
                                        onAssign={onAssign}
                                    />

                                ))

                            ) : (

                                <p className="text-sm text-slate-400 text-center py-6">
                                    No tasks here
                                </p>

                            )}

                        </div>

                    </div>
                );
            })}

        </div>
    );
}

export default KanbanBoard;