function EditProjectModal({
    isOpen,
    onClose,
    project,
    name,
    setName,
    description,
    setDescription,
    startDate,
    setStartDate,
    dueDate,
    setDueDate,
    onSubmit,
    isUpdating,
    error
}) {

    if (!isOpen || !project) {
        return null;
    }

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">

            <div className="bg-white w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-xl p-5 sm:p-6 shadow-lg">

                <h2 className="text-xl font-bold text-slate-800 mb-5">
                    Edit Project
                </h2>

                <form onSubmit={onSubmit}>

                    <div className="mb-4">
                        <label className="block text-sm font-medium mb-2">
                            Project Name
                        </label>

                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                            className="w-full border rounded-lg px-3 py-2"
                        />
                    </div>

                    <div className="mb-4">
                        <label className="block text-sm font-medium mb-2">
                            Description
                        </label>

                        <textarea
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            required
                            rows="3"
                            className="w-full border rounded-lg px-3 py-2"
                        />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">

                        <div>
                            <label className="block text-sm font-medium mb-2">
                                Start Date
                            </label>

                            <input
                                type="date"
                                value={startDate}
                                onChange={(e) => setStartDate(e.target.value)}
                                required
                                className="w-full border rounded-lg px-3 py-2"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-2">
                                Due Date
                            </label>

                            <input
                                type="date"
                                value={dueDate}
                                onChange={(e) => setDueDate(e.target.value)}
                                required
                                className="w-full border rounded-lg px-3 py-2"
                            />
                        </div>

                    </div>

                    {error && (
                        <p className="text-sm text-red-500 mb-4 break-words">
                            {error}
                        </p>
                    )}

                    <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-3">

                        <button
                            type="button"
                            onClick={onClose}
                            className="w-full sm:w-auto px-4 py-2 border rounded-lg"
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            disabled={isUpdating}
                            className="w-full sm:w-auto px-4 py-2 bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-300 text-white rounded-lg"
                        >
                            {isUpdating ? "Updating..." : "Update Project"}
                        </button>

                    </div>

                </form>

            </div>

        </div>
    );
}

export default EditProjectModal;