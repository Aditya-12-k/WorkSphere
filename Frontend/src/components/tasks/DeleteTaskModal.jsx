function DeleteTaskModal({ task, onClose, onConfirm, isDeleting, error }) {
    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">

            <div className="bg-white p-5 sm:p-6 rounded-xl shadow-xl w-full max-w-md max-h-[90vh] overflow-y-auto">

                <h2 className="text-xl font-bold text-slate-800">
                    Delete Task
                </h2>

                <p className="text-slate-600 mt-3 break-words">
                    Are you sure you want to delete{" "}
                    <strong>{task.title}</strong>?
                    This action cannot be undone.
                </p>

                {error && (
                    <p className="text-red-600 text-sm mt-3 break-words">
                        {error}
                    </p>
                )}

                <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-3 mt-6">

                    <button
                        onClick={onClose}
                        disabled={isDeleting}
                        className="w-full sm:w-auto px-4 py-2 bg-slate-200 rounded-lg hover:bg-slate-300"
                    >
                        Cancel
                    </button>

                    <button
                        onClick={onConfirm}
                        disabled={isDeleting}
                        className="w-full sm:w-auto px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:opacity-50"
                    >
                        {isDeleting ? "Deleting..." : "Confirm Delete"}
                    </button>

                </div>

            </div>
        </div>
    );
}

export default DeleteTaskModal;