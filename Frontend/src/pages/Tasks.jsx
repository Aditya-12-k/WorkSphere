import { useEffect,useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchTasks } from "../redux/slices/taskSlice";
import TaskCard from "../components/tasks/TaskCard";
import api from "../services/api";
import CreateTaskModal from "../components/tasks/CreateTaskModal";
import EditTaskModal from "../components/tasks/EditTaskModal";
import DeleteTaskModal from "../components/tasks/DeleteTaskModal";
import AssignTaskModal from "../components/tasks/AssignTaskModal";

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
const [taskToDelete, setTaskToDelete] = useState(null);
 const [taskToAssign, setTaskToAssign] = useState(null);
const [isAssigningTask, setIsAssigningTask] = useState(false);
const [assignTaskError, setAssignTaskError] = useState(null);
const [isDeletingTask, setIsDeletingTask] = useState(false);
const [deleteTaskError, setDeleteTaskError] = useState(null);
const [searchTerm, setSearchTerm] = useState("");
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

    return (
        task.title.toLowerCase().includes(search) ||
        task.description?.toLowerCase().includes(search)
    );
});

    return (
        <div className="p-6">

            {/* Page Header */}
            <div className="mb-6">

                <h1 className="text-2xl font-bold text-slate-800">
                    Tasks
                </h1>

                <p className="text-slate-500 mt-2">
                    Manage your assigned tasks.
                </p>
                <div className="flex flex-col md:flex-row md:items-center gap-4 mt-4">
                <input
    type="text"
    placeholder="Search tasks by title or description..."
    value={searchTerm}
    onChange={(event) => setSearchTerm(event.target.value)}
    className=" w-full md:w-96 px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
/>
                <button
    onClick={() => setIsCreateModalOpen(true)}
    className= " px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
>
    + Create Task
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
                <p className="text-red-500">
                    {error}
                </p>
            )}

            {/* Empty Tasks */}
            {!isLoading && !error && tasks.length === 0 && (
                <div className="bg-white p-6 rounded-lg shadow-sm border">

                    <p className="text-slate-500">
                        No tasks found.
                    </p>

                </div>
            )}

            {/* Tasks List */}
            {!isLoading && !error && filteredTasks.length > 0 && (

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">

                 
                  {filteredTasks.map((task) => (
    <TaskCard key={task._id} task={task} onEdit={handleEditTask}
     onDelete={handleDeleteTaskClick}
     onStatusChange={handleTaskStatusChange}
     onAssign={handleAssignTaskClick}

     />
))}

                </div>

            )}

{!isLoading && !error && tasks.length > 0 && filteredTasks.length === 0 && (
    <div className="bg-white p-6 rounded-lg border text-center">
        <p className="text-slate-500">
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
        </div>
    );
}

export default Tasks;