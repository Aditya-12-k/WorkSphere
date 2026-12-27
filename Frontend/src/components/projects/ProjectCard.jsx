function ProjectCard({
    project,
    onAssignManager,
    onAssignEmployees
}) {

    return (
        <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200">

            <h2 className="text-lg font-semibold text-slate-800">
                {project.name}
            </h2>

            <p className="text-sm text-slate-500 mt-2">
                {project.description}
            </p>

            <div className="mt-4">

                <span className="text-sm text-slate-500">
                    Status:
                </span>

                <span className="ml-2 px-3 py-1 rounded-full text-xs bg-blue-100 text-blue-700">
                    {project.status}
                </span>

            </div>

            <div className="mt-4 text-sm text-slate-500">

                <p>
                    Project Manager:{" "}
                    {project.projectManager?.name || "Not Assigned"}
                </p>

                <p className="mt-1">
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
                    className="px-3 py-1 text-xs bg-emerald-100 text-emerald-700 rounded-full"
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
            <button
                onClick={() => onAssignManager(project)}
                className="mt-4 w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-lg"
            >
                Assign Manager
            </button>

            <button
                onClick={() => onAssignEmployees(project)}
                className="mt-2 w-full bg-emerald-600 hover:bg-emerald-700 text-white py-2 rounded-lg"
            >
                Assign Employees
            </button>

        </div>
    );
}

export default ProjectCard;