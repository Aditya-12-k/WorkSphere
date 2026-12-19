import { useState,useEffect } from "react";
import api from "../services/api";

function Organizations() {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [logo, setLogo] = useState("");

    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const [organizations,setOrganizations] = useState([]);
    const [isFetching,setIsFetching] = useState(false);
    const [fetchError,setFetchError]  = useState("");

    const fetchOrganizations = async()=>{
        setIsFetching(true);
        setFetchError("");
        try{
            const response = await api.get("/organizations");
            setOrganizations(response.data.organizations);
        }catch(error){
            setFetchError(
                error.response?.data?.message || "Failed to fetch organizations"
            );
        }finally{
            setIsFetching(false);
        }
    }
    useEffect(()=>{
        fetchOrganizations();
    },[]);
    const handleSubmit = async (e) => {
        e.preventDefault();
        
        setError("");
        setSuccess("");
        setIsLoading(true);

        try {
            const response = await api.post("/organizations", {
                name,
                email,
                logo
            });

            setSuccess(response.data.message);

            setName("");
            setEmail("");
            setLogo("");
            await fetchOrganizations()
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Organization creation failed"
            );
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="max-w-2xl mx-auto p-6">

            <h1 className="text-2xl font-bold text-slate-800 mb-2">
                Create Organization
            </h1>

            <p className="text-slate-500 mb-6">
                Create your organization to start managing projects and employees.
            </p>

            <form
                onSubmit={handleSubmit}
                className="bg-white p-6 rounded-xl border border-slate-200 space-y-5"
            >

                <div>
                    <label className="block mb-2 font-medium">
                        Organization Name
                    </label>

                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Enter organization name"
                        required
                        className="w-full border border-slate-300 rounded-lg p-3"
                    />
                </div>

                <div>
                    <label className="block mb-2 font-medium">
                        Organization Email
                    </label>

                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter organization email"
                        className="w-full border border-slate-300 rounded-lg p-3"
                    />
                </div>

                <div>
                    <label className="block mb-2 font-medium">
                        Organization Logo URL
                    </label>

                    <input
                        type="text"
                        value={logo}
                        onChange={(e) => setLogo(e.target.value)}
                        placeholder="Enter logo URL"
                        className="w-full border border-slate-300 rounded-lg p-3"
                    />
                </div>

                {error && (
                    <p className="text-red-600">{error}</p>
                )}

                {success && (
                    <p className="text-green-600">{success}</p>
                )}

                <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 disabled:opacity-50"
                >
                    {isLoading ? "Creating..." : "Create Organization"}
                </button>

            </form>
            
            {/* Organization List */}

<div className="mt-10">

    <h2 className="text-xl font-bold text-slate-800 mb-5">
        My Organizations
    </h2>

    {isFetching && (
        <p className="text-slate-500">
            Loading organizations...
        </p>
    )}

    {fetchError && (
        <p className="text-red-600">
            {fetchError}
        </p>
    )}

    {!isFetching && !fetchError && organizations.length === 0 && (
        <p className="text-slate-500">
            No organizations found.
        </p>
    )}

    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

        {organizations.map((organization) => (

            <div
                key={organization.id}
                className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm"
            >

                <h3 className="text-lg font-bold text-slate-800">
                    {organization.name}
                </h3>

                <p className="text-slate-500 mt-2">
                    {organization.email || "No email available"}
                </p>

                <div className="mt-4">

                    <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">
                        {organization.role.replaceAll("_", " ")}
                    </span>

                </div>

            </div>

        ))}

    </div>

</div>

        </div>
    );
}

export default Organizations;