import { useEffect, useState } from "react";
import api from "../services/api";

function Employees() {

    const [employees, setEmployees] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState("");

    // Fetch Organization Employees
    useEffect(() => {

        const fetchEmployees = async () => {
            try {
                setIsLoading(true);
                setError("");

                const response = await api.get("/employees");

                setEmployees(response.data.employees);

            } catch (error) {
                console.error("Fetch Employees Error:", error);

                setError(
                    error.response?.data?.message ||
                    "Failed to load employees."
                );

            } finally {
                setIsLoading(false);
            }
        };

        fetchEmployees();

    }, []);

    // Update Employee Role
    const handleRoleChange = async (employeeId, newRole) => {
        try {
            console.log("Selected Role:", newRole);

            const response = await api.patch(
                `/employees/${employeeId}/role`,
                {
                    role: newRole
                }
            );

            console.log("Backend Response:", response.data);

            setEmployees((previousEmployees) =>
                previousEmployees.map((employee) =>
                    employee.id === employeeId
                        ? {
                            ...employee,
                            role: response.data.employee.role
                        }
                        : employee
                )
            );

        } catch (error) {
            console.error(
                "Update Role Error:",
                error.response?.data || error.message
            );

            alert(
                error.response?.data?.message ||
                "Failed to update employee role."
            );
        }
    };
    // Update Employee Status
const handleStatusChange = async (employeeId, newStatus) => {
    try {

        const response = await api.patch(
            `/employees/${employeeId}/status`,
            {
                status: newStatus
            }
        );

        // Update frontend state
        setEmployees((previousEmployees) =>
            previousEmployees.map((employee) =>
                employee.id === employeeId
                    ? {
                        ...employee,
                        status: response.data.employee.status
                    }
                    : employee
            )
        );

    } catch (error) {

        console.error(
            "Update Status Error:",
            error.response?.data || error.message
        );

        alert(
            error.response?.data?.message ||
            "Failed to update employee status."
        );
    }
};
    return (
        <div className="space-y-6">

            {/* Page Header */}
            <div>
                <h1 className="text-2xl font-bold text-slate-800">
                    Employees
                </h1>

                <p className="text-slate-500 mt-2">
                    Manage your organization employees.
                </p>
            </div>

            {/* Employee Count */}
            <div className="bg-white p-5 rounded-xl shadow-sm border">
                <p className="text-slate-500 text-sm">
                    Total Employees
                </p>

                <h2 className="text-3xl font-bold mt-2">
                    {employees.length}
                </h2>
            </div>

            {/* Loading */}
            {isLoading && (
                <p className="text-blue-600">
                    Loading employees...
                </p>
            )}

            {/* Error */}
            {error && (
                <p className="text-red-500">
                    {error}
                </p>
            )}

            {/* Employee Table */}
            {!isLoading && !error && (
                <div className="bg-white rounded-xl shadow-sm border overflow-x-auto">

                    <table className="w-full text-left">

                        <thead className="bg-slate-50 border-b">
                            <tr>
                                <th className="p-4">Employee</th>
                                <th className="p-4">Email</th>
                                <th className="p-4">Role</th>
                                <th className="p-4">Status</th>
                                <th className="p-4">Action</th>
                            </tr>
                        </thead>

                        <tbody>
                            {employees.length > 0 ? (
                                employees.map((employee) => (
                                    <tr
                                        key={employee.id}
                                        className="border-b hover:bg-slate-50"
                                    >
                                        <td className="p-4 font-medium">
                                            {employee.name}
                                        </td>

                                        <td className="p-4 text-slate-600">
                                            {employee.email}
                                        </td>

                                        <td className="p-4">

                                            {employee.role === "organization_admin" ? (

                                                <span className="font-medium text-purple-700">
                                                    Organization Admin
                                                </span>

                                            ) : (

                                                <select
                                                    value={employee.role}
                                                    onChange={(e) =>
                                                        handleRoleChange(
                                                            employee.id,
                                                            e.target.value
                                                        )
                                                    }
                                                    className="border border-slate-300 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500"
                                                >
                                                    <option value="employee">
                                                        Employee
                                                    </option>

                                                    <option value="project_manager">
                                                        Project Manager
                                                    </option>

                                                </select>

                                            )}

                                        </td>

                                        <td className="p-4">
                                            <span className={`px-3 py-1 rounded-full text-sm ${
                                                employee.status === "active"
                                                    ? "bg-green-100 text-green-700"
                                                    : "bg-red-100 text-red-700"
                                            }`}>
                                                {employee.status}
                                            </span>
                                        </td>
                                        {/* Status Column */}


{/* Action Column */}
<td className="p-4">

    {employee.role === "organization_admin" ? (

        <span className="text-slate-400 text-sm">
            Not Available
        </span>

    ) : (

        <button
            onClick={() =>
                handleStatusChange(
                    employee.id,
                    employee.status === "active"
                        ? "suspended"
                        : "active"
                )
            }
            className={`px-4 py-2 rounded-lg text-sm font-medium ${
                employee.status === "active"
                    ? "bg-red-100 text-red-700 hover:bg-red-200"
                    : "bg-green-100 text-green-700 hover:bg-green-200"
            }`}
        >
            {employee.status === "active"
                ? "Suspend"
                : "Activate"}
        </button>

    )}

</td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td
                                        colSpan="5"
                                        className="p-6 text-center text-slate-500"
                                    >
                                        No employees found.
                                    </td>
                                </tr>
                            )}
                        </tbody>

                    </table>

                </div>
            )}

        </div>
    );
}

export default Employees;