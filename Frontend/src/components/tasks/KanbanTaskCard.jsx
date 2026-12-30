import { useDraggable } from "@dnd-kit/core";

function KanbanTaskCard({ task }) {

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
            {...listeners}
            {...attributes}
            className="bg-white p-4 rounded-lg shadow-sm border cursor-grab active:cursor-grabbing"
        >

            <h3 className="font-semibold text-slate-800">
                {task.title}
            </h3>

            <p className="text-sm text-slate-500 mt-2">
                {task.description}
            </p>

            <div className="mt-3 text-sm">
                <p>
                    <strong>Priority:</strong> {task.priority}
                </p>

                <p>
                    <strong>Assigned To:</strong>{" "}
                    {task.assignedTo?.name || "Not Assigned"}
                </p>
            </div>

        </div>
    );
}

export default KanbanTaskCard;