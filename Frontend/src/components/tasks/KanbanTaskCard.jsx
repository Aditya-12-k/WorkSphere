import { useDraggable } from "@dnd-kit/core";

function KanbanTaskCard({ task , onEdit,
    onDelete,
    onAssign}) {

    // Task ko draggable banane ke liye
    const {
        attributes,
        listeners,
        setNodeRef,
        transform
    } = useDraggable({
        id: task._id
    });

    // Drag hone par card ki position calculate karo
    const style = transform
        ? {
            transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`
        }
        : undefined;

    return (
        <div
            ref={setNodeRef}
            style={style}
           
            className="bg-white p-4 rounded-lg shadow-sm border cursor-grab active:cursor-grabbing"
        >
<button
    type="button"
    {...listeners}
    {...attributes}
    className="mb-3 text-xs text-slate-500 cursor-grab active:cursor-grabbing touch-none"
>
    ⠿ Drag Task
</button>
            <h3 className="font-semibold text-slate-800 break-words">
                {task.title}
            </h3>

            <p className="text-sm text-slate-500 mt-2 break-words">
                {task.description}
            </p>

            <div className="mt-3 text-sm space-y-1">
                <p className="capitalize">
                    <strong>Priority:</strong> {task.priority}
                </p>

                <p className="break-words">
                    <strong>Assigned To:</strong>{" "}
                    {task.assignedTo?.name || "Not Assigned"}
                </p>
                <div className="flex flex-wrap gap-2 mt-4">

    <button
        type="button"
        onClick={() => onEdit(task)}
        className="px-3 py-1 text-xs bg-blue-100 text-blue-700 rounded-md hover:bg-blue-200"
    >
        Edit
    </button>

    <button
        type="button"
        onClick={() => onAssign(task)}
        className="px-3 py-1 text-xs bg-green-100 text-green-700 rounded-md hover:bg-green-200"
    >
        Assign
    </button>

    <button
        type="button"
        onClick={() => onDelete(task)}
        className="px-3 py-1 text-xs bg-red-100 text-red-700 rounded-md hover:bg-red-200"
    >
        Delete
    </button>

</div>
            </div>

        </div>
    );
}

export default KanbanTaskCard;