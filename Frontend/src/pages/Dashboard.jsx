import {useEffect,useState} from "react";
import api from "../services/api";
function Dashboard() {
    const [currentDate,setCurrentDate] = useState("");
   const [employees,setEmployess] = useState([]);
   const [loading,setLoading] = useState(true);
   const [error,setError] = useState("");
    useEffect(()=>{
        const today =  new Date();
        const formattedDate = today.toLocaleDateString("en-IN",{
            weekday:"long",
            day:"numeric",
            month:"long",
            year:"numeric"
        });
        setCurrentDate(formattedDate);
    },[])

    useEffect(()=>{
        const fetchEmployees = async ()=>{
            try{
                setLoading(true);
                setError("");
            const response = await api.get("/users");
            setEmployess(response.data);
            
                
            }catch(error){
                setError(error.response?.data?.message || error.message || 
                "Failed to fetch employees"
                );
            }finally{
                setLoading(false);
            }
        };
        fetchEmployees()
    },[])
    return (
    <div className="w-full min-w-0">

            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
                Dashboard
            </h1>

            <p className="text-slate-500 mt-2">
                Welcome back! Here's your workspace overview.
            </p>
            <p className="text-sm text-blue-600 font-medium mt-3 break-words">
                Today: {currentDate}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mt-6 sm:mt-8">

                <div className="bg-white p-4 sm:p-6 rounded-xl border border-slate-200">
                    <p className="text-sm text-slate-500">
                        Total Employees
                    </p>

                    <h2 className="text-2xl sm:text-3xl font-bold mt-2">
                        25
                    </h2>
                </div>

                <div className="bg-white p-4 sm:p-6 rounded-xl border border-slate-200">
                    <p className="text-sm text-slate-500">
                        Active Projects
                    </p>

                    <h2 className="text-2xl sm:text-3xl font-bold mt-2">
                        8
                    </h2>
                </div>

                <div className="bg-white p-4 sm:p-6 rounded-xl border border-slate-200">
                    <p className="text-sm text-slate-500">
                        Pending Tasks
                    </p>

                    <h2 className="text-2xl sm:text-3xl font-bold mt-2">
                        15
                    </h2>
                </div>

                <div className="bg-white p-4 sm:p-6 rounded-xl border border-slate-200">
                    <p className="text-sm text-slate-500">
                        Completed Tasks
                    </p>

                    <h2 className="text-2xl sm:text-3xl font-bold mt-2">
                        42
                    </h2>
                </div>

            </div>



        
            
<div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-6 mt-6 sm:mt-8">

    <h2 className="text-xl font-bold text-slate-900 mb-5">
        Team Members
    </h2>

    {loading && (
        <p className="text-slate-500">
            Loading employees...
        </p>
    )}

    {error && (
        <p className="text-red-600 break-words">
            {error}
        </p>
    )}

    {!loading && !error && (

        <div className="space-y-4">

            {employees.map((employee) => (

                <div
                    key={employee.id}
                    className="flex items-start sm:items-center justify-between gap-3 border-b border-slate-100 pb-3"
                >

                    <div className="min-w-0 flex-1">
                        <h3 className="font-semibold text-slate-800 break-words">
                            {employee.name}
                        </h3>

                        <p className="text-sm text-slate-500 break-words">
                            {employee.email}
                        </p>
                    </div>

                    <span className="shrink-0 text-sm text-green-600 font-medium">
                        Active
                    </span>

                </div>

            ))}

        </div>

    )}

</div>
        </div>
        
    );
}

export default Dashboard;