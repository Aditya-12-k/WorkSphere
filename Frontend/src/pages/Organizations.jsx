import { useState,useEffect } from "react";
import {useDispatch,useSelector} from "react-redux";
import api from "../services/api";
import {
    setOrganizations,
    setCurrentOrganization
} from "../redux/slices/organizationSlice";
function Organizations() {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [logo, setLogo] = useState("");

    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    
    const [isFetching,setIsFetching] = useState(false);
    const [fetchError,setFetchError]  = useState("");
const dispatch = useDispatch();
const {organizations,currentOrganization} = useSelector(
    (state)=>state.organization
);
    const fetchOrganizations = async()=>{
        setIsFetching(true);
        setFetchError("");
        try{
            const response = await api.get("/organizations");
            dispatch(setOrganizations(response.data.organizations));
        }catch(error){
            setFetchError(
                error.response?.data?.message || "Failed to fetch organizations"
            );
        }finally{
            setIsFetching(false);
        }
    }
   useEffect(() => {

    const loadOrganizations = async () => {

        await fetchOrganizations();

        const savedOrganizationId = localStorage.getItem(
            "currentOrganizationId"
        );

        if (savedOrganizationId) {

            const response = await api.get("/organizations");

            const savedOrganization = response.data.organizations.find(
                (organization) => organization.id === savedOrganizationId
            );

            if (savedOrganization) {
                dispatch(setCurrentOrganization(savedOrganization));
            } else {
                localStorage.removeItem("currentOrganizationId");
                dispatch(setCurrentOrganization(null));
            }
        }
    };

    loadOrganizations();

}, []);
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
    <div className="w-full min-w-0">

        {/* Page Heading */}
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-800 mb-6">
            Organizations
        </h1>

        {/* Create Organization Form */}
        <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-6 shadow-sm mb-6 sm:mb-8">

            <h2 className="text-xl font-semibold text-slate-800 mb-4">
                Create Organization
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">

                    <div>
                        <label className="block text-sm font-medium mb-1">
                            Organization Name
                        </label>

                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Enter organization name"
                            className="w-full border border-slate-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1">
                            Organization Email
                        </label>

                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Enter organization email"
                            className="w-full border border-slate-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    <div className="md:col-span-2 xl:col-span-1">
                        <label className="block text-sm font-medium mb-1">
                            Organization Logo URL
                        </label>

                        <input
                            type="text"
                            value={logo}
                            onChange={(e) => setLogo(e.target.value)}
                            placeholder="Enter logo URL"
                            className="w-full border border-slate-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                </div>

                {error && (
                    <p className="text-red-600 text-sm break-words">
                        {error}
                    </p>
                )}

                {success && (
                    <p className="text-green-600 text-sm break-words">
                        {success}
                    </p>
                )}

                <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg disabled:opacity-50"
                >
                    {isLoading ? "Creating..." : "Create Organization"}
                </button>

            </form>
        </div>

        {/* Organization List */}
        <div>

            <h2 className="text-xl font-semibold text-slate-800 mb-4">
                My Organizations
            </h2>

            {/* Selected Organization */}
            {currentOrganization && (
                <p className="text-green-600 mb-4 font-medium break-words">
                    Selected Organization: {currentOrganization.name}
                </p>
            )}

            {isFetching && (
                <p className="text-slate-500">
                    Loading organizations...
                </p>
            )}

            {fetchError && (
                <p className="text-red-600 mb-4 break-words">
                    {fetchError}
                </p>
            )}

            {!isFetching && organizations.length === 0 && !fetchError && (
                <p className="text-slate-500">
                    No organizations found. Create your first organization.
                </p>
            )}

            {/* Organization Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-5">

                {organizations.map((organization) => (

                    <div
                        key={organization.id}
onClick={() => {
    dispatch(setCurrentOrganization(organization));

    localStorage.setItem(
        "currentOrganizationId",
        organization.id
    );
}}
                        className={`min-w-0 bg-white border rounded-xl p-4 sm:p-5 shadow-sm cursor-pointer transition
                            ${
                                currentOrganization?.id === organization.id
                                    ? "border-blue-600 ring-2 ring-blue-200"
                                    : "border-slate-200 hover:border-blue-400"
                            }`}
                    >

                        <h3 className="text-lg font-bold text-slate-800 break-words">
                            {organization.name}
                        </h3>

                        <p className="text-slate-500 mt-2 break-words">
                            {organization.email || "No email available"}
                        </p>

                        <div className="mt-4">
                            <span className="inline-block bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm capitalize">
                                {organization.role.replaceAll("_", " ")}
                            </span>
                        </div>

                        {currentOrganization?.id === organization.id && (
                            <p className="text-green-600 text-sm mt-3 font-medium">
                                Currently Selected
                            </p>
                        )}

                    </div>

                ))}

            </div>

        </div>

    </div>
);
 
}
export default Organizations;