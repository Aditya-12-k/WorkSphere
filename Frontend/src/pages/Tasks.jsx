import { useEffect,useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchTasks } from "../redux/slices/taskSlice";
import TaskCard from "../components/tasks/TaskCard";
import api from "../services/api";
import CreateTaskModal from "../components/tasks/CreateTaskModal";
import EditTaskModal from "../components/tasks/EditTaskModal";
import DeleteTaskModal from "../components/tasks/DeleteTaskModal";
import AssignTaskModal from "../components/tasks/AssignTaskModal";
import KanbanBoard from "../components/tasks/KanbanBoard";
import TaskComments from "../components/tasks/TaskComments";
import TaskAttachments from "../components/tasks/TaskAttachments";

function Tasks() {

    // Redux dispatch
    const dispatch = useDispatch();

    // Redux store se task data access
    const { tasks, isLoading, error } = useSelector(
        (state) => state.task
    );
const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
const [projects, setProjects] = useState([]);
const [employees, setEmployees] = useState([]);
const [selectedTask, setSelectedTask] = useState(null);
const [taskForComments, setTaskForComments] = useState(null);
const [taskForAttachments, setTaskForAttachments] = useState(null);

const [taskToDelete, setTaskToDelete] = useState(null);
 const [taskToAssign, setTaskToAssign] = useState(null);
const [isAssigningTask, setIsAssigningTask] = useState(false);
const [assignTaskError, setAssignTaskError] = useState(null);
const [isDeletingTask, setIsDeletingTask] = useState(false);
const [deleteTaskError, setDeleteTaskError] = useState(null);
const [searchTerm, setSearchTerm] = useState("");

// Task Filters
const [selectedStatus, setSelectedStatus] = useState("");
const [selectedPriority, setSelectedPriority] = useState("");
const [selectedEmployee, setSelectedEmployee] = useState("");
const [selectedProject, setSelectedProject] = useState("");

// Pagination States
const [currentPage, setCurrentPage] = useState(1);
const tasksPerPage = 5;

// Task View Mode: list or kanban
const [viewMode, setViewMode] = useState("list");


// Component load hone par Tasks fetch karo
    useEffect(() => {
        dispatch(fetchTasks());
    }, [dispatch]);

    useEffect(()=>{
        const fetchFormData = async()=>{
            try{
                const [projectsResponse,employeesResponse] = await Promise.all([
                    api.get("/projects"),
                    api.get("/employees")
                ]);
                setProjects(projectsResponse.data.projects);
                setEmployees(employeesResponse.data.employees);
            }catch(error){
                console.error("Failed to fetch form data:",error);
            }
        };
        fetchFormData();
    },[]);

    // Search ya filters change hone par Page 1 par reset karo
useEffect(() => {
    setCurrentPage(1);
}, [
    searchTerm,
    selectedStatus,
    selectedPriority,
    selectedEmployee,
    selectedProject
]);

// Clear all task filters
const handleClearFilters = () => {
    setSearchTerm("");
    setSelectedStatus("");
    setSelectedPriority("");
    setSelectedEmployee("");
    setSelectedProject("");
};

    const handleCreateTask = async (event)=>{
        event.preventDefault();
        const formData = new FormData(event.target);

        const taskData = {
            title:formData.get("title"),
            description:formData.get("description"),
            projectId:formData.get("projectId"),
            assignedTo:formData.get("assignedTo") || null,
            priority:formData.get("priority"),
            startDate:formData.get("startDate"),
            dueDate:formData.get("dueDate")
        };
        try {
    const response = await api.post("/tasks", taskData);

    console.log("Task Created:", response.data);

    // Modal close karo
    setIsCreateModalOpen(false);

    // Updated task list fetch karo
    dispatch(fetchTasks());

} catch (error) {
    console.error(
        "Create Task Error:",
        error.response?.data || error.message
    );

    alert(
        error.response?.data?.message ||
        "Failed to create task"
    );
}
    };
const handleEditTask = (task) => {
    setSelectedTask(task);
    console.log("Selected Task:", task);
};

// Open Task Comments
const handleOpenComments = (task) => {
    setTaskForComments(task);
};

// Close Task Comments
const handleCloseComments = () => {
    setTaskForComments(null);
};

// Open Task Attachments
const handleOpenAttachments = (task) => {
    setTaskForAttachments(task);
};

// Close Task Attachments
const handleCloseAttachments = () => {
    setTaskForAttachments(null);
};


const handleAssignTaskClick = (task) => {
    setTaskToAssign(task);
};

const handleAssignTask = async (event) => {
    event.preventDefault();

    if (!taskToAssign) return;

    const formData = new FormData(event.target);

    const assignedTo = formData.get("assignedTo");

    setIsAssigningTask(true);
    setAssignTaskError(null);

    try {
        const response = await api.patch(
            `/tasks/${taskToAssign._id}/assign`,
            { assignedTo }
        );

        console.log("Task Assigned:", response.data);

        setTaskToAssign(null);

        dispatch(fetchTasks());

    } catch (error) {
        console.error(
            "Assign Task Error:",
            error.response?.data || error.message
        );

        setAssignTaskError(
            error.response?.data?.message || "Failed to assign task"
        );

    } finally {
        setIsAssigningTask(false);
    }
};

const handleDeleteTaskClick = (task) => {
    setTaskToDelete(task);
};

const handleDeleteTask = async () => {
    if (!taskToDelete) return;

    setIsDeletingTask(true);
    setDeleteTaskError(null);

    try {
        const response = await api.delete(
            `/tasks/${taskToDelete._id}`
        );

        console.log("Task Deleted:", response.data);

        setTaskToDelete(null);

        dispatch(fetchTasks());

    } catch (error) {
        console.error(
            "Delete Task Error:",
            error.response?.data || error.message
        );

        setDeleteTaskError(
            error.response?.data?.message || "Failed to delete task"
        );

    } finally {
        setIsDeletingTask(false);
    }
};
const handleTaskStatusChange = async (taskId, newStatus) => {
    try {
        const response = await api.patch(
            `/tasks/${taskId}/status`,
            {
                status: newStatus
            }
        );

        console.log("Task Status Updated:", response.data);

        // Updated task list fetch karo
        dispatch(fetchTasks());

    } catch (error) {
        console.error(
            "Status Update Error:",
            error.response?.data || error.message
        );

        alert(
            error.response?.data?.message ||
            "Failed to update task status"
        );
    }
};

const handleUpdatetask = async(event,formData)=>{
    event.preventDefault();
    try{
        const response = await api.patch(
            `/tasks/${selectedTask._id}`,
            {
                title: formData.title,
                description: formData.description,
                startDate: formData.startDate,
                dueDate: formData.dueDate,
                priority: formData.priority
            }
        );
        console.log("Task Updated:",response.data);
        //close Edit Modal
        setSelectedTask(null);

        // refresh task list
        dispatch(fetchTasks());

    }catch(error){
        console.error(
        "Update Task error:",
        error.response?.data || error.message
        );
        alert(
            error.response?.data?.message || "Failed to uppdate task"
        );
    }
};


const filteredTasks = tasks.filter((task) => {
  

    const search = searchTerm.toLowerCase();

    // Search Filter
    const matchesSearch =
        task.title.toLowerCase().includes(search) ||
        task.description?.toLowerCase().includes(search);

    // Status Filter
    const matchesStatus =
        !selectedStatus || task.status === selectedStatus;

    // Priority Filter
    const matchesPriority =
        !selectedPriority || task.priority === selectedPriority;

    // Employee Filter
    const matchesEmployee =
        !selectedEmployee ||
        task.assignedTo?._id === selectedEmployee;

    // Project Filter
    const matchesProject =
        !selectedProject ||
        task.projectId?._id === selectedProject;


       
    return (
        matchesSearch &&
        matchesStatus &&
        matchesPriority &&
        matchesEmployee &&
        matchesProject
    );
     
});

// Pagination Calculation
const totalPages = Math.ceil(filteredTasks.length / tasksPerPage);

const startIndex = (currentPage - 1) * tasksPerPage;

const paginatedTasks = filteredTasks.slice(
    startIndex,
    startIndex + tasksPerPage
);

    return (
        <div className="w-full min-w-0">

            {/* Page Header */}
            <div className="mb-6">

                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                        <h1 className="text-2xl sm:text-3xl font-bold text-slate-800">
                            Tasks
                        </h1>

                        <p className="text-slate-500 mt-2">
                            Manage your assigned tasks.
                        </p>
                    </div>

                    <button
                        onClick={() => setIsCreateModalOpen(true)}
                        className="w-full sm:w-auto whitespace-nowrap shrink-0 px-4 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                    >
                        + Create Task
                    </button>
                </div>

                {/* Filters */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3 mt-5">
                    <input
                        type="text"
                        placeholder="Search tasks by title or description..."
                        value={searchTerm}
                        onChange={(event) => setSearchTerm(event.target.value)}
                        className="w-full min-w-0 px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 sm:col-span-2 lg:col-span-3 xl:col-span-1"
                    />

                    {/* Status Filter */}
                    <select
                        value={selectedStatus}
                        onChange={(event) => setSelectedStatus(event.target.value)}
                        className="w-full min-w-0 px-4 py-2 border border-slate-300 rounded-lg bg-white"
                    >
                        <option value="">All Status</option>
                        <option value="todo">To Do</option>
                        <option value="in_progress">In Progress</option>
                        <option value="review">Review</option>
                        <option value="completed">Completed</option>
                    </select>

                    {/* Priority Filter */}
                    <select
                        value={selectedPriority}
                        onChange={(event) => setSelectedPriority(event.target.value)}
                        className="w-full min-w-0 px-4 py-2 border border-slate-300 rounded-lg bg-white"
                    >
                        <option value="">All Priorities</option>
                        <option value="low">Low</option>
                        <option value="medium">Medium</option>
                        <option value="high">High</option>
                        <option value="urgent">Urgent</option>
                    </select>

                    {/* Employee Filter */}
                    <select
                        value={selectedEmployee}
                        onChange={(event) => setSelectedEmployee(event.target.value)}
                        className="w-full min-w-0 px-4 py-2 border border-slate-300 rounded-lg bg-white"
                    >
                        <option value="">All Employees</option>

                        {employees.map((employee) => (
                            <option key={employee.id} value={employee.id}>
                                {employee.name}
                            </option>
                        ))}
                    </select>

                    {/* Project Filter */}
                    <select
                        value={selectedProject}
                        onChange={(event) => setSelectedProject(event.target.value)}
                        className="w-full min-w-0 px-4 py-2 border border-slate-300 rounded-lg bg-white"
                    >
                        <option value="">All Projects</option>

                        {projects.map((project) => (
                            <option key={project._id} value={project._id}>
                                {project.name}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Clear & View Toggle Buttons */}
                <div className="flex flex-wrap items-center gap-2 sm:gap-3 mt-3">
                    <button
                        onClick={handleClearFilters}
                        className="flex-1 sm:flex-none whitespace-nowrap px-4 py-2 bg-slate-200 text-slate-700 text-sm rounded-lg hover:bg-slate-300"
                    >
                        Clear Filters
                    </button>

                    {/* View Toggle Buttons */}
                    <button
                        onClick={() => setViewMode("list")}
                        className={`flex-1 sm:flex-none whitespace-nowrap px-4 py-2 text-sm rounded-lg ${
                            viewMode === "list"
                                ? "bg-blue-600 text-white"
                                : "bg-slate-200 text-slate-700"
                        }`}
                    >
                        List View
                    </button>

                    <button
                        onClick={() => setViewMode("kanban")}
                        className={`flex-1 sm:flex-none whitespace-nowrap px-4 py-2 text-sm rounded-lg ${
                            viewMode === "kanban"
                                ? "bg-blue-600 text-white"
                                : "bg-slate-200 text-slate-700"
                        }`}
                    >
                        Kanban View
                    </button>
                </div>

            </div>

            {/* Loading */}
            {isLoading && (
                <p className="text-blue-600">
                    Loading tasks...
                </p>
            )}

            {/* Error */}
            {!isLoading && error && (
                <p className="text-red-500 break-words">
                    {error}
                </p>
            )}

           
     

            {/* Tasks List */}
            {!isLoading && !error && filteredTasks.length > 0 && (
<>
             {viewMode === "kanban" ? (

    <KanbanBoard
        tasks={filteredTasks}
        onEdit={handleEditTask}
        onDelete={handleDeleteTaskClick}
        onStatusChange={handleTaskStatusChange}
        onAssign={handleAssignTaskClick}
    />

) : (

    <>
        {/* Existing Task Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-5">

            {paginatedTasks.map((task) => (
                <TaskCard
                    key={task._id}
                    task={task}
                    onEdit={handleEditTask}
                    onDelete={handleDeleteTaskClick}
                    onStatusChange={handleTaskStatusChange}
                    onAssign={handleAssignTaskClick}
                    onComments={handleOpenComments}
                    onAttachments={handleOpenAttachments}
                />
            ))}

        </div>

        {/* Existing Pagination Controls */}
        {totalPages > 1 && (
            <div className="flex flex-wrap justify-center items-center gap-2 sm:gap-3 mt-8">

                <button
                    onClick={() => setCurrentPage((prev) => prev - 1)}
                    disabled={currentPage === 1}
                    className="px-3 sm:px-4 py-2 text-sm border rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-slate-100"
                >
                    Previous
                </button>

                {Array.from({ length: totalPages }, (_, index) => (
                    <button
                        key={index + 1}
                        onClick={() => setCurrentPage(index + 1)}
                        className={`px-3 sm:px-4 py-2 text-sm border rounded-lg ${
                            currentPage === index + 1
                                ? "bg-blue-600 text-white"
                                : "bg-white hover:bg-slate-100"
                        }`}
                    >
                        {index + 1}
                    </button>
                ))}

                <button
                    onClick={() => setCurrentPage((prev) => prev + 1)}
                    disabled={currentPage === totalPages}
                    className="px-3 sm:px-4 py-2 text-sm border rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-slate-100"
                >
                    Next
                </button>

            </div>
        )}
    
    
    </>

)}  

                
</>
            )}

{!isLoading && !error && tasks.length > 0 && filteredTasks.length === 0 && (
    <div className="bg-white p-6 rounded-lg border text-center">
        <p className="text-slate-500 break-words">
            No tasks found matching "{searchTerm}".
        </p>
    </div>
)}
{isCreateModalOpen && (
    <CreateTaskModal
    onClose={()=>setIsCreateModalOpen(false)}
    projects={projects}
    employees={employees}
    onSubmit={handleCreateTask}
    />
)}
{selectedTask && (
    <EditTaskModal
        task={selectedTask}
        onClose={() => setSelectedTask(null)}
        onSubmit={handleUpdatetask}
        projects={projects}
        employees={employees}
    />
)}
{taskToDelete && (
    <DeleteTaskModal
        task={taskToDelete}
        onClose={() => {
            setTaskToDelete(null);
            setDeleteTaskError(null);
        }}
        onConfirm={handleDeleteTask}
        isDeleting={isDeletingTask}
        error={deleteTaskError}
    />
)}
{taskToAssign && (
    <AssignTaskModal
        task={taskToAssign}
        employees={employees}
        onClose={() => {
            setTaskToAssign(null);
            setAssignTaskError(null);
        }}
        onSubmit={handleAssignTask}
        isAssigning={isAssigningTask}
        error={assignTaskError}
    />
)}

{/* Task Comments */}
{taskForComments && (
    <TaskComments
        task={taskForComments}
        onClose={handleCloseComments}
    />
)}

{/* Task Attachments Modal */}
{taskForAttachments && (
    <TaskAttachments
        task={taskForAttachments}
        onClose={handleCloseAttachments}
    />
)}

        </div>
    );
}

export default Tasks;