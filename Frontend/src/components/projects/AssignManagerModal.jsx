function AssignManagerModal({
    isOpen,
    onClose,
    project,
    managers,
    isLoading,
    error,
    selectedManagerId,
    setSelectedManagerId,
    isAssigning,
    onAssign
}) {

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">

            <div className="bg-white w-full max-w-md max-h-[90vh] overflow-y-auto p-5 sm:p-6 rounded-xl shadow-lg">

                <div className="flex justify-between items-center gap-3 mb-5">

                    <h2 className="text-xl font-bold text-slate-800">
                        Assign Project Manager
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
                        Loading project managers...
                    </p>
                )}

                {error && (
                    <p className="text-red-500 text-sm break-words">
                        {error}
                    </p>
                )}

                {!isLoading && !error && managers.length === 0 && (
                    <p className="text-slate-500">
                        No project managers found.
                    </p>
                )}

                {!isLoading && managers.length > 0 && (
                    <div>

                        <label className="block text-sm font-medium mb-2">
                            Select Project Manager
                        </label>

                        <select
                            value={selectedManagerId}
                            onChange={(e) => setSelectedManagerId(e.target.value)}
                            className="w-full border border-slate-300 rounded-lg px-3 py-2"
                        >

                            <option value="">
                                Select Manager
                            </option>

                            {managers.map((manager) => (
                                <option
                                    key={manager.id}
                                    value={manager.id}
                                >
                                    {manager.name}
                                </option>
                            ))}

                        </select>

                    </div>
                )}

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
                            !selectedManagerId ||
                            isLoading ||
                            isAssigning
                        }
                        className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-300 text-white px-4 py-2 rounded-lg"
                    >
                        {isAssigning ? "Assigning..." : "Assign Manager"}
                    </button>

                </div>

            </div>

        </div>
    );
}

export default AssignManagerModal;