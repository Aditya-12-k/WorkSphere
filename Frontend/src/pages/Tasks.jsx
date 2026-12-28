import { useEffect,useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchTasks } from "../redux/slices/taskSlice";
import TaskCard from "../components/tasks/TaskCard";
import api from "../services/api";
import CreateTaskModal from "../components/tasks/CreateTaskModal";
import EditTaskModal from "../components/tasks/EditTaskModal";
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

const handleUpdatetask = async(event,formData)=>{
    event.preventDefault();
    try{
        const response = await api.patch(
            `tasks/${selectedTask._id}`,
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
                <button
    onClick={() => setIsCreateModalOpen(true)}
    className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
>
    + Create Task
</button>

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
            {!isLoading && !error && tasks.length > 0 && (

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">

                  {tasks.map((task) => (
    <TaskCard key={task._id} task={task} onEdit={handleEditTask} />
))}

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
        </div>
    );
}

export default Tasks;