import { useEffect, useState } from "react";

function EditTaskModal({ task, onClose, onSubmit, projects, employees }) {

    const [formData, setFormData] = useState({
        title: "",
        description: "",
        projectId: "",
        assignedTo: "",
        priority: "medium",
        startDate: "",
        dueDate: ""
    });

    // Existing Task Data Form mein Set karo
    useEffect(() => {
        if (task) {
            setFormData({
                title: task.title || "",
                description: task.description || "",
                projectId: task.projectId?._id || "",
                assignedTo: task.assignedTo?._id || "",
                priority: task.priority || "medium",
                startDate: task.startDate
                    ? new Date(task.startDate).toISOString().split("T")[0]
                    : "",
                dueDate: task.dueDate
                    ? new Date(task.dueDate).toISOString().split("T")[0]
                    : ""
            });
        }
    }, [task]);

    // Input Changes Handle karo
    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((previousData) => ({
            ...previousData,
            [name]: value
        }));
    };

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl shadow-lg w-full max-w-xl max-h-[90vh] overflow-y-auto p-5 sm:p-6">

                <div className="flex justify-between items-center gap-3 mb-6">
                    <h2 className="text-xl font-bold text-slate-800">
                        Edit Task
                    </h2>

                    <button
                        type="button"
                        onClick={onClose}
                        className="shrink-0 text-slate-500 hover:text-red-500 text-xl"
                    >
                        &times;
                    </button>
                </div>

                <form
                    onSubmit={(event) => onSubmit(event, formData)}
                    className="space-y-4"
                >

                    {/* Task Title */}
                    <div>
                        <label className="block text-sm font-medium mb-1">
                            Task Title
                        </label>

                        <input
                            type="text"
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            required
                            className="w-full border rounded-lg p-2"
                        />
                    </div>

                    {/* Description */}
                    <div>
                        <label className="block text-sm font-medium mb-1">
                            Description
                        </label>

                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            rows="3"
                            className="w-full border rounded-lg p-2"
                        />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {/* Project */}
                        <div>
                            <label className="block text-sm font-medium mb-1">
                                Project
                            </label>

                            <select
                                name="projectId"
                                value={formData.projectId}
                                onChange={handleChange}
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

                        {/* Employee */}
                        <div>
                            <label className="block text-sm font-medium mb-1">
                                Assign Employee
                            </label>

                            <select
                                name="assignedTo"
                                value={formData.assignedTo}
                                onChange={handleChange}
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
                            value={formData.priority}
                            onChange={handleChange}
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
                                value={formData.startDate}
                                onChange={handleChange}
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
                                value={formData.dueDate}
                                onChange={handleChange}
                                required
                                className="w-full border rounded-lg p-2"
                            />
                        </div>
                    </div>

                    {/* Buttons */}
                    <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-3 pt-4">
                        <button
                            type="button"
                            onClick={onClose}
                            className="w-full sm:w-auto px-4 py-2 border rounded-lg hover:bg-slate-100"
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            className="w-full sm:w-auto px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                        >
                            Update Task
                        </button>
                    </div>

                </form>
            </div>
        </div>
    );
}

export default EditTaskModal;