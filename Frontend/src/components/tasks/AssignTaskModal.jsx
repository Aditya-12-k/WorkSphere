function AssignTaskModal({
    task,
    employees,
    onClose,
    onSubmit,
    isAssigning,
    error
}) {
    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">

            <div className="bg-white p-5 sm:p-6 rounded-xl shadow-xl w-full max-w-md max-h-[90vh] overflow-y-auto">

                <h2 className="text-xl font-bold text-slate-800">
                    Assign Employee
                </h2>

                <p className="text-slate-500 mt-2 break-words">
                    Task: <strong>{task.title}</strong>
                </p>

                <form onSubmit={onSubmit}>

                    <div className="mt-5">

                        <label className="block text-sm font-medium mb-2">
                            Select Employee
                        </label>

                        <select
                            name="assignedTo"
                            defaultValue={task.assignedTo?._id || ""}
                            required
                            className="w-full border rounded-lg px-3 py-2"
                        >
                            <option value="" disabled>
                                Select an employee
                            </option>

                            {employees.map((employee) => (
                                <option
                                    key={employee.id}
                                    value={employee.id}
                                >
                                    {employee.name}
                                </option>
                            ))}
                        </select>

                    </div>

                    {error && (
                        <p className="text-red-600 text-sm mt-3 break-words">
                            {error}
                        </p>
                    )}

                    <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-3 mt-6">

                        <button
                            type="button"
                            onClick={onClose}
                            disabled={isAssigning}
                            className="w-full sm:w-auto px-4 py-2 bg-slate-200 rounded-lg"
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            disabled={isAssigning}
                            className="w-full sm:w-auto px-4 py-2 bg-green-600 text-white rounded-lg disabled:opacity-50"
                        >
                            {isAssigning ? "Assigning..." : "Assign Employee"}
                        </button>

                    </div>

                </form>

            </div>

        </div>
    );
}

export default AssignTaskModal;