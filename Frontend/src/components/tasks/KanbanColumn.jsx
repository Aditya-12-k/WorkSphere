import { useDroppable } from "@dnd-kit/core";
import React from "react";
function KanbanColumn({ column, children }) {

    // Column ko drop target banate hain
    const { isOver, setNodeRef } = useDroppable({
        id: column.status
    });

    return (
        <div
            ref={setNodeRef}
            className={`w-72 shrink-0 lg:w-auto lg:min-w-0 rounded-xl p-4 border-t-4 transition-colors ${
                isOver ? "bg-blue-100" : "bg-slate-100"
            } ${column.color}`}
        >
            {/* Column Header */}
            <div className="flex justify-between items-center mb-4">
                <h2 className="font-semibold text-slate-800">
                    {column.title}
                </h2>

                <span className="bg-white px-3 py-1 rounded-full text-sm font-medium">
                    {React.Children.count(children)}
                </span>
            </div>

            {/* Tasks */}
            <div className="space-y-4 min-h-40">
                {children}
            </div>
        </div>
    );
}

export default KanbanColumn;