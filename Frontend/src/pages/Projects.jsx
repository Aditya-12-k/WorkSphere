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
const [isManagerModalOpen, setIsManagerModalOpen] = useState(false);

const [selectedProject, setSelectedProject] = useState(null);

const [managers, setManagers] = useState([]);
const [isLoadingManagers, setIsLoadingManagers] = useState(false);
const [managerError, setManagerError] = useState("");
const [selectedManagerId, setSelectedManagerId] = useState("");
 const [isAssigningManager, setIsAssigningManager] = useState(false);  

 const [isEmployeeModalOpen, setIsEmployeeModalOpen] = useState(false);

const [selectedEmployees, setSelectedEmployees] = useState([]);

const [organizationEmployees, setOrganizationEmployees] = useState([]);
const [isLoadingEmployees, setIsLoadingEmployees] = useState(false);

const [employeeError, setEmployeeError] = useState("");


const [name, setName] = useState("");
const [description, setDescription] = useState("");
const [startDate, setStartDate] = useState("");
const [dueDate, setDueDate] = useState("");
const [isCreating,setIscreating] = useState(false);
const [createError,setCreateError] = useState("");
  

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

const fetchManagers = async () => {

    try {

        setIsLoadingManagers(true);
        setManagerError("");

        // Fetch organization employees
        const response = await api.get("/employees");

        // Filter only Project Managers
     const projectManagers = response.data.employees.filter(
    (employee) =>
        employee.role === "project_manager" &&
        employee.status === "active"
);

        setManagers(projectManagers);

    } catch (error) {

        console.error("Fetch Managers Error:", error);

        setManagerError(
            error.response?.data?.message ||
            "Failed to fetch project managers."
        );

    } finally {

        setIsLoadingManagers(false);

    }
};
const fetchOrganizationEmployees = async()=>{
    try{
        setIsLoadingEmployees(true);
        setEmployeeError("");
        const response = await api.get("/employees");
        //only active employees and project maangers
        const employees = response.data.employees.filter(
            (employee)=>
                employee.status==="active" && ["employee","project_manager"].includes(employee.role)
        );
        setOrganizationEmployees(employees);
    }catch(error){
        console.error("Fetch Employees Error:",error);
        setEmployeeError(
          error.response?.data?.message || "failed to fetch employees"  
        );
    }finally{
        setIsLoadingEmployees(false);
    }
} 

const openEmployeeModal = async (project) => {

    setSelectedProject(project);

    // Already assigned employees ki IDs
    const assignedIds = project.assignedEmployees?.map(
        (employee) => employee._id || employee.id
    ) || [];

    setSelectedEmployees(assignedIds);

    setIsEmployeeModalOpen(true);

    await fetchOrganizationEmployees();
};

const openManagerModal = async (project) => {

    setSelectedProject(project);
    setSelectedManagerId(project.projectManager?._id || project.projectManager?.id || "");
    setIsManagerModalOpen(true);

    await fetchManagers();
};
const handleAssignManager = async () => {

    try {

        setIsAssigningManager(true);
        setManagerError("");

        // Assign Project Manager API
        const response = await api.patch(
            `/projects/${selectedProject._id}/manager`,
            {
                projectManagerId: selectedManagerId
            }
        );

        console.log("Manager Assigned:", response.data);

        // Close modal
        setIsManagerModalOpen(false);

        // Refresh projects
        await fetchProjects();

    } catch (error) {

        console.error("Assign Manager Error:", error);

        setManagerError(
            error.response?.data?.message ||
            "Failed to assign project manager."
        );

    } finally {

        setIsAssigningManager(false);

    }
};

    const handleCreateProject = async(e)=>{
        e.preventDefault();
        try{
            setIscreating(true);
            setCreateError("");
            // Backend API request
            const response = await api.post("/projects",{
                name,
                description,
                startDate,
                dueDate
            });
            console.log("Project Created:",response.data);
            // form reset
            setName("");
            setDescription("");
            setStartDate("");
            setDueDate("");
            //modal close
            setIsModalOpen(false);
            //refresh project list
            await fetchProjects();
        }catch(error){
            console.error("Created Project Error",error);
            setCreateError(
                error.response?.data?.message || "Failed to create project"
            );
        }finally{
            setIscreating(false);
        }
    }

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
<button
    onClick={() => openManagerModal(project)}
    className="mt-4 w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-lg"
>
    Assign Manager
</button>

<button
    onClick={() => openEmployeeModal(project)}
    className="mt-2 w-full bg-emerald-600 hover:bg-emerald-700 text-white py-2 rounded-lg"
>
    Assign Employees
</button>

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
<form onSubmit={handleCreateProject} className="space-y-4">
    {createError && (
    <p className="text-red-500 text-sm mb-3">
        {createError}
    </p>
)}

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
    disabled={isCreating}
    className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white px-4 py-2 rounded-lg"
>
    {isCreating ? "Creating..." : "Create Project"}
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
{/* Assign Manager Modal */}
{isManagerModalOpen && (

    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">

        <div className="bg-white w-full max-w-md p-6 rounded-xl shadow-lg">

            <div className="flex justify-between items-center mb-5">

                <h2 className="text-xl font-bold text-slate-800">
                    Assign Project Manager
                </h2>

                <button
                    onClick={() => setIsManagerModalOpen(false)}
                    className="text-slate-500 hover:text-red-500 text-xl"
                >
                    ✕
                </button>

            </div>

            <p className="text-sm text-slate-500 mb-4">
                Project: {selectedProject?.name}
            </p>

            {isLoadingManagers && (
                <p className="text-blue-600">
                    Loading project managers...
                </p>
            )}

            {managerError && (
                <p className="text-red-500 text-sm">
                    {managerError}
                </p>
            )}

            {!isLoadingManagers && !managerError && managers.length === 0 && (
                <p className="text-slate-500">
                    No project managers found.
                </p>
            )}

            {!isLoadingManagers && managers.length > 0 && (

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

            <div className="flex justify-end gap-3 mt-6">

                <button
                    onClick={() => setIsManagerModalOpen(false)}
                    className="bg-slate-200 hover:bg-slate-300 px-4 py-2 rounded-lg"
                >
                    Cancel
                </button>

            <button
    onClick={handleAssignManager}
    disabled={
        !selectedManagerId ||
        isLoadingManagers ||
        isAssigningManager
    }
    className="bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-300 text-white px-4 py-2 rounded-lg"
>
    {isAssigningManager ? "Assigning..." : "Assign Manager"}
</button>

            </div>

        </div>

    </div>

)}
{/* Assign Employees Modal */}
{isEmployeeModalOpen && (

    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">

        <div className="bg-white w-full max-w-md p-6 rounded-xl shadow-lg">

            <div className="flex justify-between items-center mb-5">

                <h2 className="text-xl font-bold text-slate-800">
                    Assign Employees
                </h2>

                <button
                    onClick={() => setIsEmployeeModalOpen(false)}
                    className="text-slate-500 hover:text-red-500 text-xl"
                >
                    ✕
                </button>

            </div>

            <p className="text-sm text-slate-500 mb-4">
                Project: {selectedProject?.name}
            </p>

            {isLoadingEmployees && (
                <p className="text-blue-600">
                    Loading employees...
                </p>
            )}

            {employeeError && (
                <p className="text-red-500 text-sm">
                    {employeeError}
                </p>
            )}

            {!isLoadingEmployees &&
                !employeeError &&
                organizationEmployees.length === 0 && (
                    <p className="text-slate-500">
                        No employees found.
                    </p>
                )
            }

            {!isLoadingEmployees &&
                !employeeError &&
                organizationEmployees.length > 0 && (

                    <div className="space-y-3 max-h-60 overflow-y-auto">

                        {organizationEmployees.map((employee) => (

                            <label
                                key={employee.id}
                                className="flex items-center gap-3 p-3 border rounded-lg cursor-pointer hover:bg-slate-50"
                            >

                                <input
                                    type="checkbox"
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

                                <div>
                                    <p className="font-medium text-slate-800">
                                        {employee.name}
                                    </p>

                                    <p className="text-xs text-slate-500">
                                        {employee.role.replace("_", " ")}
                                    </p>
                                </div>

                            </label>

                        ))}

                    </div>
                )
            }

            <div className="flex justify-end gap-3 mt-6">

               <button
    onClick={() => setIsEmployeeModalOpen(false)}
    className="bg-slate-200 hover:bg-slate-300 px-4 py-2 rounded-lg"
>
    Cancel
</button>

<button
    disabled={isLoadingEmployees || selectedEmployees.length === 0}
    className="bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-300 text-white px-4 py-2 rounded-lg"
>
    Assign Employees
</button>

            </div>

        </div>

    </div>

)}
        </div>
    );
}

export default Projects;