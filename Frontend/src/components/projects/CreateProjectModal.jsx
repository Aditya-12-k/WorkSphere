function CreateProjectModal({
    isOpen,
    onClose,
    name,
    setName,
    description,
    setDescription,
    startDate,
    setStartDate,
    dueDate,
    setDueDate,
    isCreating,
    createError,
    onSubmit
}) {

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">

            <div className="bg-white w-full max-w-lg max-h-[90vh] overflow-y-auto p-5 sm:p-6 rounded-xl shadow-lg">

                <div className="flex justify-between items-center gap-3 mb-5">

                    <h2 className="text-xl font-bold text-slate-800">
                        Create New Project
                    </h2>

                    <button
                        onClick={onClose}
                        className="shrink-0 text-slate-500 hover:text-red-500 text-xl"
                    >
                        ✕
                    </button>

                </div>

                <form onSubmit={onSubmit} className="space-y-4">

                    {createError && (
                        <p className="text-red-500 text-sm mb-3 break-words">
                            {createError}
                        </p>
                    )}

                    <div>
                        <label className="block text-sm font-medium mb-1">
                            Project Name
                        </label>

                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Enter project name"
                            className="w-full border border-slate-300 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1">
                            Description
                        </label>

                        <textarea
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            placeholder="Enter project description"
                            rows="3"
                            className="w-full border border-slate-300 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                            required
                        />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                        <div>
                            <label className="block text-sm font-medium mb-1">
                                Start Date
                            </label>

                            <input
                                type="date"
                                value={startDate}
                                onChange={(e) => setStartDate(e.target.value)}
                                className="w-full border border-slate-300 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-1">
                                Due Date
                            </label>

                            <input
                                type="date"
                                value={dueDate}
                                onChange={(e) => setDueDate(e.target.value)}
                                min={startDate || undefined}
                                className="w-full border border-slate-300 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                                required
                            />
                        </div>

                    </div>

                    <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-3 pt-3">

                        <button
                            type="button"
                            onClick={onClose}
                            className="w-full sm:w-auto bg-slate-200 hover:bg-slate-300 px-4 py-2 rounded-lg"
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            disabled={isCreating}
                            className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white px-4 py-2 rounded-lg"
                        >
                            {isCreating ? "Creating..." : "Create Project"}
                        </button>

                    </div>

                </form>

            </div>

        </div>
    );
}

export default CreateProjectModal;