function ProjectCard({
    project,
    onAssignManager,
    onAssignEmployees,
    onEditProject,
    onUpdateStatus,
    isUpdatingStatus,
    onDeleteProject
}) {

    return (
        <div className="bg-white p-4 sm:p-5 rounded-xl shadow-sm border border-slate-200 flex flex-col min-w-0">

            <h2 className="text-lg font-semibold text-slate-800 break-words">
                {project.name}
            </h2>

            <p className="text-sm text-slate-500 mt-2 break-words">
                {project.description}
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-2">

                <span className="text-sm text-slate-500">
                    Status:
                </span>

                <span className="px-3 py-1 rounded-full text-xs bg-blue-100 text-blue-700 capitalize">
                    {project.status}
                </span>

            </div>
{/* Update Project Status */}
<div className="mt-4">

    <label className="block text-sm font-medium text-slate-700 mb-2">
        Update Status
    </label>

    <select
        value={project.status}
        onChange={(e) =>
            onUpdateStatus(project._id, e.target.value)
        }
        disabled={isUpdatingStatus}
        className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
    >

        <option value="pending">Pending</option>
        <option value="in_progress">In Progress</option>
        <option value="completed">Completed</option>
        <option value="on_hold">On Hold</option>
        <option value="cancelled">Cancelled</option>

    </select>

    {isUpdatingStatus && (
        <p className="text-xs text-indigo-600 mt-1">
            Updating status...
        </p>
    )}

</div>
            <div className="mt-4 text-sm text-slate-500 space-y-1">

                <p className="break-words">
                    Project Manager:{" "}
                    {project.projectManager?.name || "Not Assigned"}
                </p>

                <p>
                    Due Date:{" "}
                    {project.dueDate
                        ? new Date(project.dueDate).toLocaleDateString()
                        : "Not Set"}
                </p>

            </div>
{/* Assigned Employees */}
<div className="mt-4">

    <p className="text-sm font-medium text-slate-700">
        Assigned Employees ({project.assignedEmployees?.length || 0})
    </p>

    {project.assignedEmployees?.length > 0 ? (

        <div className="flex flex-wrap gap-2 mt-2">

            {project.assignedEmployees.map((employee, index) => (

                <span
                    key={employee._id || employee.id || index}
                    className="px-3 py-1 text-xs bg-emerald-100 text-emerald-700 rounded-full break-words"
                >
                    {employee.name}
                </span>

            ))}

        </div>

    ) : (

        <p className="text-sm text-slate-400 mt-2">
            No employees assigned
        </p>

    )}

</div>
            <div className="mt-auto pt-4 grid grid-cols-1 sm:grid-cols-2 gap-2">
                <button
                    onClick={() => onEditProject(project)}
                    className="w-full bg-amber-500 hover:bg-amber-600 text-white py-2 px-3 rounded-lg text-sm font-medium"
                >
                    Edit Project
                </button>
                <button
                    onClick={() => onAssignManager(project)}
                    className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 px-3 rounded-lg text-sm font-medium"
                >
                    Assign Manager
                </button>
                <button
                    onClick={() => onAssignEmployees(project)}
                    className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-2 px-3 rounded-lg text-sm font-medium"
                >
                    Assign Employees
                </button>
                {/* Delete Project */}
                <button
                    onClick={() => onDeleteProject(project)}
                    className="w-full bg-red-600 hover:bg-red-700 text-white py-2 px-3 rounded-lg text-sm font-medium"
                >
                    Delete Project
                </button>
            </div>
        </div>
    );
}

export default ProjectCard;