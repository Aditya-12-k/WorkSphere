import { useEffect, useState } from "react";
import api from "../services/api";

function Projects() {

    // Projects store karne ke liye state
    const [projects, setProjects] = useState([]);

    // Loading state
    const [isLoading, setIsLoading] = useState(true);

    // Error state
    const [error, setError] = useState("");
    const [isModalOpen, setIsModalOpen] = useState(false);

    const [name, setName] = useState("");
const [description, setDescription] = useState("");
const [startDate, setStartDate] = useState("");
const [dueDate, setDueDate] = useState("");

    // Backend se projects fetch karna
    const fetchProjects = async () => {

        try {
            setIsLoading(true);
            setError("");

            const response = await api.get("/projects");

            console.log("Projects Response:", response.data);

            setProjects(response.data.projects || []);

        } catch (error) {

            console.error("Fetch Projects Error:", error);

            setError(
                error.response?.data?.message ||
                "Failed to fetch projects."
            );

        } finally {
            setIsLoading(false);
        }
    };

    // Component load hone par API call
    useEffect(() => {
        fetchProjects();
    }, []);

    return (
        <div className="p-6">

            {/* Page Header */}
           {/* Page Header */}
<div className="mb-6 flex justify-between items-center">

    <div>
        <h1 className="text-2xl font-bold text-slate-800">
            Projects
        </h1>

        <p className="text-slate-500 mt-2">
            Manage your organization projects.
        </p>
    </div>

    <button
        onClick={() => setIsModalOpen(true)}
        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
    >
        + Create Project
    </button>

</div>

            {/* Loading */}
            {isLoading && (
                <p className="text-blue-600">
                    Loading projects...
                </p>
            )}

            {/* Error */}
            {!isLoading && error && (
                <p className="text-red-500">
                    {error}
                </p>
            )}

            {/* Empty Projects */}
            {!isLoading && !error && projects.length === 0 && (
                <div className="bg-white p-6 rounded-lg shadow-sm border">
                    <p className="text-slate-500">
                        No projects found.
                    </p>
                </div>
            )}

            {/* Projects List */}
            {!isLoading && !error && projects.length > 0 && (

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">

                    {projects.map((project) => (

                        <div
                            key={project._id}
                            className="bg-white p-5 rounded-xl shadow-sm border border-slate-200"
                        >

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

                        </div>

                    ))}

                </div>

            )}
            {/* Create Project Modal */}
{isModalOpen && (

    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">

        <div className="bg-white w-full max-w-lg p-6 rounded-xl shadow-lg">

            <div className="flex justify-between items-center mb-5">

                <h2 className="text-xl font-bold text-slate-800">
                    Create New Project
                </h2>

                <button
                    onClick={() => setIsModalOpen(false)}
                    className="text-slate-500 hover:text-red-500 text-xl"
                >
                    ✕
                </button>

            </div>

          <form className="space-y-4">

    {/* Project Name */}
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

    {/* Description */}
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

    {/* Start Date */}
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

    {/* Due Date */}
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

    <div className="flex justify-end gap-3 pt-3">

        <button
            type="button"
            onClick={() => setIsModalOpen(false)}
            className="bg-slate-200 hover:bg-slate-300 px-4 py-2 rounded-lg"
        >
            Cancel
        </button>

        <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
        >
            Create Project
        </button>

    </div>

</form>

            <div className="flex justify-end mt-6">

                <button
                    onClick={() => setIsModalOpen(false)}
                    className="bg-slate-200 hover:bg-slate-300 px-4 py-2 rounded-lg"
                >
                    Close
                </button>

            </div>

        </div>

    </div>

)}

        </div>
    );
}

export default Projects;