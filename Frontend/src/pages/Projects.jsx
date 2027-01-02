import { useEffect, useState } from "react";
import api from "../services/api";
import AssignEmployeesModal from "../components/projects/AssignEmployeesModal";
import CreateProjectModal from "../components/projects/CreateProjectModal";
import AssignManagerModal from "../components/projects/AssignManagerModal";
import ProjectCard from "../components/projects/ProjectCard";
import EditProjectModal from "../components/projects/EditProjectModal";
import DeleteProjectModal from "../components/projects/DeleteProjectModal";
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
const [isAssigningEmployees, setIsAssigningEmployees] = useState(false);
// Project status update loading state
const [isUpdatingStatus, setIsUpdatingStatus] = useState(false);


const [name, setName] = useState("");
const [description, setDescription] = useState("");
const [startDate, setStartDate] = useState("");
const [dueDate, setDueDate] = useState("");
// Edit Project States
const [isEditModalOpen, setIsEditModalOpen] = useState(false);

const [editName, setEditName] = useState("");
const [editDescription, setEditDescription] = useState("");
const [editStartDate, setEditStartDate] = useState("");
const [editDueDate, setEditDueDate] = useState("");

const [isUpdatingProject, setIsUpdatingProject] = useState(false);
const [editError, setEditError] = useState("");

// Delete Project States
const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
const [isDeletingProject, setIsDeletingProject] = useState(false);
const [deleteError, setDeleteError] = useState("");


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

// Open Edit Project Modal
const openEditModal = (project) => {

    // Selected project save karo
    setSelectedProject(project);

    // Existing project details form mein load karo
    setEditName(project.name || "");
    setEditDescription(project.description || "");

    setEditStartDate(
        project.startDate
            ? new Date(project.startDate).toISOString().split("T")[0]
            : ""
    );

    setEditDueDate(
        project.dueDate
            ? new Date(project.dueDate).toISOString().split("T")[0]
            : ""
    );

    // Error clear karo
    setEditError("");

    // Modal open karo
    setIsEditModalOpen(true);
};

// Open Delete Confirmation Modal
const openDeleteModal = (project) => {

    setSelectedProject(project);

    setDeleteError("");

    setIsDeleteModalOpen(true);

};

// Delete Project API
const handleDeleteProject = async () => {

    try {

        setIsDeletingProject(true);
        setDeleteError("");

        // Backend Delete API
        const response = await api.delete(
            `/projects/${selectedProject._id}`
        );

        console.log("Project Deleted:", response.data);

        // Close Delete Modal
        setIsDeleteModalOpen(false);

        // Clear selected project
        setSelectedProject(null);

        // Refresh Projects List
        await fetchProjects();

    } catch (error) {

        console.error("Delete Project Error:", error);

        setDeleteError(
            error.response?.data?.message ||
            "Failed to delete project."
        );

    } finally {

        setIsDeletingProject(false);

    }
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
const handleAssignEmployees = async () => {

    try {

        setIsAssigningEmployees(true);
        setEmployeeError("");

        // Assign Employees API
        const response = await api.patch(
            `/projects/${selectedProject._id}/employees`,
            {
                employeeIds: selectedEmployees
            }
        );

        console.log("Employees Assigned:", response.data);

        // Close modal
        setIsEmployeeModalOpen(false);

        // Refresh projects
        await fetchProjects();

    } catch (error) {

        console.error("Assign Employees Error:", error);

        setEmployeeError(
            error.response?.data?.message ||
            "Failed to assign employees."
        );

    } finally {

        setIsAssigningEmployees(false);

    }
};
//update Project status
const handleUpdateStatus = async(projectId,newStatus)=>{
    try{
        setIsUpdatingStatus(true);
        setError("");
        //update project status api
        const response  = await api.patch(
            `/projects/${projectId}/status`,
            {
                status:newStatus
            }
        );
        console.log("Project Status Updated:",response.data);
        //Refresh Project list
        await fetchProjects();
    }catch(error){
        console.error("Update Project Status Error:",error);
        setError(
            error.response?.data?.message ||
            "Failed to update project status"
        );
    }finally{
        setIsUpdatingStatus(false);
    }
}
// Update Project Details API
const handleUpdateProject = async (e) => {

    e.preventDefault();

    try {

        setIsUpdatingProject(true);
        setEditError("");

        const response = await api.patch(
            `/projects/${selectedProject._id}`,
            {
                name: editName,
                description: editDescription,
                startDate: editStartDate,
                dueDate: editDueDate
            }
        );

        console.log("Project Updated:", response.data);

        // Close Edit Modal
        setIsEditModalOpen(false);

        // Clear selected project
        setSelectedProject(null);

        // Refresh projects list
        await fetchProjects();

    } catch (error) {

        console.error("Update Project Error:", error);

        setEditError(
            error.response?.data?.message ||
            "Failed to update project."
        );

    } finally {

        setIsUpdatingProject(false);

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
        <div className="w-full min-w-0">

            {/* Page Header */}
           {/* Page Header */}
<div className="mb-6 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">

    <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-800">
            Projects
        </h1>

        <p className="text-slate-500 mt-2">
            Manage your organization projects.
        </p>
    </div>

    <button
        onClick={() => setIsModalOpen(true)}
        className="w-full sm:w-auto whitespace-nowrap shrink-0 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-lg"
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
                <p className="text-red-500 break-words">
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

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-5">

                    {projects.map((project) => (
<ProjectCard
    key={project._id}
    project={project}
    onAssignManager={openManagerModal}
    onAssignEmployees={openEmployeeModal}
    onUpdateStatus={handleUpdateStatus}
    isUpdatingStatus={isUpdatingStatus}
    onEditProject={openEditModal}
    onDeleteProject={openDeleteModal}
/>
                      
                    ))}

                </div>

            )}
            {/* Create Project Modal */}
{/* Create Project Modal */}
<CreateProjectModal
    isOpen={isModalOpen}
    onClose={() => setIsModalOpen(false)}
    name={name}
    setName={setName}
    description={description}
    setDescription={setDescription}
    startDate={startDate}
    setStartDate={setStartDate}
    dueDate={dueDate}
    setDueDate={setDueDate}
    isCreating={isCreating}
    createError={createError}
    onSubmit={handleCreateProject}
/>
{/* Assign Manager Modal */}
{/* Assign Manager Modal */}
<AssignManagerModal
    isOpen={isManagerModalOpen}
    onClose={() => setIsManagerModalOpen(false)}
    project={selectedProject}
    managers={managers}
    isLoading={isLoadingManagers}
    error={managerError}
    selectedManagerId={selectedManagerId}
    setSelectedManagerId={setSelectedManagerId}
    isAssigning={isAssigningManager}
    onAssign={handleAssignManager}
/>
{/* Assign Employees Modal */}
<AssignEmployeesModal
    isOpen={isEmployeeModalOpen}
    onClose={() => setIsEmployeeModalOpen(false)}
    project={selectedProject}
    employees={organizationEmployees}
    isLoading={isLoadingEmployees}
    error={employeeError}
    selectedEmployees={selectedEmployees}
    setSelectedEmployees={setSelectedEmployees}
        onAssign={handleAssignEmployees}
    isAssigning={isAssigningEmployees}
/>
{/* Edit Project Modal */}
<EditProjectModal
    isOpen={isEditModalOpen}
    onClose={() => setIsEditModalOpen(false)}
    project={selectedProject}
    name={editName}
    setName={setEditName}
    description={editDescription}
    setDescription={setEditDescription}
    startDate={editStartDate}
    setStartDate={setEditStartDate}
    dueDate={editDueDate}
    setDueDate={setEditDueDate}
    onSubmit={handleUpdateProject}
    isUpdating={isUpdatingProject}
    error={editError}
/>
{/* Delete Project Modal */}
<DeleteProjectModal
    isOpen={isDeleteModalOpen}
    project={selectedProject}
    onClose={() => setIsDeleteModalOpen(false)}
    onConfirm={handleDeleteProject}
    isDeleting={isDeletingProject}
    error={deleteError}
/>
        </div>
    );
}

export default Projects;