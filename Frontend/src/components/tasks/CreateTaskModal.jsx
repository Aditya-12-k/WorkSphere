
function CreateTaskModal({ onClose, onSubmit,projects,employees }) {
    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl shadow-lg w-full max-w-xl max-h-[90vh] overflow-y-auto p-5 sm:p-6">

                {/* Modal Header */}
                <div className="flex justify-between items-center gap-3 mb-6">
                    <h2 className="text-xl font-bold text-slate-800">
                        Create New Task
                    </h2>

                    <button
                        type="button"
                        onClick={onClose}
                        className="shrink-0 text-slate-500 hover:text-red-500 text-xl"
                    >
                        &times;
                    </button>
                </div>

                {/* Task Form */}
                <form onSubmit={onSubmit} className="space-y-4">

                    {/* Task Title */}
                    <div>
                        <label className="block text-sm font-medium mb-1">
                            Task Title
                        </label>

                        <input
                            type="text"
                            name="title"
                            placeholder="Enter task title"
                            required
                            className="w-full border rounded-lg p-2 outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    {/* Description */}
                    <div>
                        <label className="block text-sm font-medium mb-1">
                            Description
                        </label>

                        <textarea
                            name="description"
                            placeholder="Enter task description"
                            rows="3"
                            className="w-full border rounded-lg p-2 outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {/* Select Project */}
                        <div>
                            <label className="block text-sm font-medium mb-1">
                                Project
                            </label>

                            <select
                                name="projectId"
                                required
                                className="w-full border rounded-lg p-2"
                            >
                                <option value="">Select Project</option>

                                {projects?.map((project) => (
                                    <option key={project._id} value={project._id}>
                                        {project.name}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Assign Employee */}
                        <div>
                            <label className="block text-sm font-medium mb-1">
                                Assign Employee
                            </label>

                            <select
                                name="assignedTo"
                                className="w-full border rounded-lg p-2"
                            >
                                <option value="">Unassigned</option>

                                {employees?.map((employee) => (
                                    <option key={employee.id} value={employee.id}>
                                        {employee.name}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>

                    {/* Priority */}
                    <div>
                        <label className="block text-sm font-medium mb-1">
                            Priority
                        </label>

                        <select
                            name="priority"
                            defaultValue="medium"
                            className="w-full border rounded-lg p-2"
                        >
                            <option value="low">Low</option>
                            <option value="medium">Medium</option>
                            <option value="high">High</option>
                            <option value="urgent">Urgent</option>
                        </select>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {/* Start Date */}
                        <div>
                            <label className="block text-sm font-medium mb-1">
                                Start Date
                            </label>

                            <input
                                type="date"
                                name="startDate"
                                required
                                className="w-full border rounded-lg p-2"
                            />
                        </div>

                        {/* Due Date */}
                        <div>
                            <label className="block text-sm font-medium mb-1">
                                Due Date
                            </label>

                            <input
                                type="date"
                                name="dueDate"
                                required
                                className="w-full border rounded-lg p-2"
                            />
                        </div>
                    </div>

                    {/* Form Actions */}
                    <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-3 pt-4">
                        <button
                            type="button"
                            onClick={onClose}
                            className="w-full sm:w-auto px-4 py-2 border rounded-lg hover:bg-slate-100"
                        >
                            Cancel
                        </button>

{/* Clear Filters Button */}

                        <button
                            type="submit"
                            className="w-full sm:w-auto px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                        >
                            Create Task
                        </button>
                    </div>

                </form>
            </div>
        </div>
    );
}

export default CreateTaskModal;