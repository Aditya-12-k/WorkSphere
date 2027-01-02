function AssignEmployeesModal({
    isOpen,
    onClose,
    project,
    employees,
    isLoading,
    error,
    selectedEmployees,
    setSelectedEmployees,
    onAssign,
    isAssigning
}) {

    // Modal open nahi hai toh kuch render nahi hoga
    if (!isOpen) return null;

    return (

        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">

            <div className="bg-white w-full max-w-md max-h-[90vh] overflow-y-auto p-5 sm:p-6 rounded-xl shadow-lg">

                <div className="flex justify-between items-center gap-3 mb-5">

                    <h2 className="text-xl font-bold text-slate-800">
                        Assign Employees
                    </h2>

                    <button
                        onClick={onClose}
                        className="shrink-0 text-slate-500 hover:text-red-500 text-xl"
                    >
                        ✕
                    </button>

                </div>

                <p className="text-sm text-slate-500 mb-4 break-words">
                    Project: {project?.name}
                </p>

                {isLoading && (
                    <p className="text-blue-600">
                        Loading employees...
                    </p>
                )}

                {error && (
                    <p className="text-red-500 text-sm break-words">
                        {error}
                    </p>
                )}

                {!isLoading &&
                    !error &&
                    employees.length === 0 && (
                        <p className="text-slate-500">
                            No employees found.
                        </p>
                    )
                }

                {!isLoading &&
                    !error &&
                    employees.length > 0 && (

                        <div className="space-y-3 max-h-60 overflow-y-auto">

                            {employees.map((employee) => (

                                <label
                                    key={employee.id}
                                    className="flex items-center gap-3 p-3 border rounded-lg cursor-pointer hover:bg-slate-50"
                                >

                                    <input
                                        type="checkbox"
                                        className="shrink-0"
                                        checked={selectedEmployees.includes(employee.id)}
                                        onChange={(e) => {

                                            if (e.target.checked) {

                                                setSelectedEmployees((prev) => [
                                                    ...prev,
                                                    employee.id
                                                ]);

                                            } else {

                                                setSelectedEmployees((prev) =>
                                                    prev.filter(
                                                        (id) => id !== employee.id
                                                    )
                                                );

                                            }

                                        }}
                                    />

                                    <div className="min-w-0">
                                        <p className="font-medium text-slate-800 break-words">
                                            {employee.name}
                                        </p>

                                        <p className="text-xs text-slate-500 capitalize">
                                            {employee.role.replace("_", " ")}
                                        </p>
                                    </div>

                                </label>

                            ))}

                        </div>
                    )
                }

                <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-3 mt-6">

                    <button
                        onClick={onClose}
                        className="w-full sm:w-auto bg-slate-200 hover:bg-slate-300 px-4 py-2 rounded-lg"
                    >
                        Cancel
                    </button>

<button
    onClick={onAssign}
    disabled={
        isLoading ||
        selectedEmployees.length === 0 ||
        isAssigning
    }
    className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-300 text-white px-4 py-2 rounded-lg"
>
    {isAssigning ? "Assigning..." : "Assign Employees"}
</button>

                </div>

            </div>

        </div>

    );
}

export default AssignEmployeesModal;