function DeleteProjectModal({
    isOpen,
    project,
    onClose,
    onConfirm,
    isDeleting,
    error
}) {

    if (!isOpen || !project) {
        return null;
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">

            <div className="bg-white w-full max-w-md max-h-[90vh] overflow-y-auto rounded-xl p-5 sm:p-6 shadow-xl">

                <h2 className="text-xl font-bold text-slate-800">
                    Delete Project
                </h2>

                <p className="text-sm text-slate-600 mt-3 break-words">
                    Are you sure you want to delete{" "}
                    <span className="font-semibold">
                        {project.name}
                    </span>
                    ?
                </p>

                <p className="text-sm text-red-600 mt-2">
                    This action cannot be undone.
                </p>

                {error && (
                    <p className="text-sm text-red-600 mt-3 break-words">
                        {error}
                    </p>
                )}

                <div className="flex flex-col-reverse sm:flex-row gap-3 mt-6">

                    <button
                        onClick={onClose}
                        disabled={isDeleting}
                        className="w-full sm:flex-1 bg-slate-200 hover:bg-slate-300 text-slate-800 py-2 rounded-lg"
                    >
                        Cancel
                    </button>

                    <button
                        onClick={onConfirm}
                        disabled={isDeleting}
                        className="w-full sm:flex-1 bg-red-600 hover:bg-red-700 text-white py-2 rounded-lg"
                    >
                        {isDeleting ? "Deleting..." : "Yes, Delete"}
                    </button>

                </div>

            </div>

        </div>
    );
}

export default DeleteProjectModal;