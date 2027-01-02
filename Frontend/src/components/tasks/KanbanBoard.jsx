import { DndContext } from "@dnd-kit/core";
import KanbanColumn from "./KanbanColumn";
import KanbanTaskCard from "./KanbanTaskCard";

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

    // Drag complete hone par execute hoga
const handleDragEnd = ({ active, over }) => {

    // Agar task kisi column par drop nahi hua
    if (!over) return;

    const taskId = active.id;
    const newStatus = over.id;

    // Drag kiye gaye task ko find karo
    const draggedTask = tasks.find(
        (task) => task._id === taskId
    );

    if (!draggedTask) return;

    // Same column mein drop hua toh kuch nahi karna
    if (draggedTask.status === newStatus) return;

    // Backend par task status update karna
    onStatusChange(taskId, newStatus);
};

    return (
       <DndContext onDragEnd={handleDragEnd}>

    <div className="w-full overflow-x-auto pb-4">
        <div className="flex gap-4 min-w-max lg:min-w-0 lg:grid lg:grid-cols-4">

            {columns.map((column) => {

                const columnTasks = tasks.filter(
                    (task) => task.status === column.status
                );

                return (
                    <KanbanColumn
                        key={column.status}
                        column={{
                            ...column,
                            count: columnTasks.length
                        }}
                    >

                        {columnTasks.length > 0 ? (
                            columnTasks.map((task) => (
                                <KanbanTaskCard
                                    key={task._id}
                                    task={task}
                                     onEdit={onEdit}
        onDelete={onDelete}
        onAssign={onAssign}
                                />
                            ))
                        ) : (
                            <p className="text-sm text-slate-400 text-center py-6">
                                No tasks here
                            </p>
                        )}

                    </KanbanColumn>
                );
            })}

        </div>
    </div>

</DndContext>
    );
}

export default KanbanBoard;