import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import api from "../services/api";

function AcceptInvitation() {

    const navigate = useNavigate();
    const [searchParams] = useSearchParams();

    const token = searchParams.get("token");

    const [isLoading, setIsLoading] = useState(false);
    const [message, setMessage] = useState("");
    const [isSuccess, setIsSuccess] = useState(false);

    const handleAcceptInvitation = async () => {

        if (!token) {
            setMessage("Invitation token is missing or invalid.");
            return;
        }

        try {
            setIsLoading(true);
            setMessage("");

            const response = await api.post(
                "/invitations/accept",
                { token }
            );

            // Save newly joined organization ID
            localStorage.setItem(
                "currentOrganizationId",
                response.data.organizationId
            );

            setIsSuccess(true);
            setMessage(response.data.message);

        } catch (error) {

            console.error(
                "Accept Invitation Error:",
                error.response?.data || error.message
            );

            setMessage(
                error.response?.data?.message ||
                "Failed to accept invitation."
            );

        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-[calc(100vh-8rem)] flex items-center justify-center bg-slate-50 px-4 py-6">

            <div className="bg-white p-6 sm:p-8 rounded-xl shadow-md w-full max-w-md text-center">

                <h1 className="text-2xl font-bold mb-4">
                    WorkSphere Invitation
                </h1>

                {!isSuccess && (
                    <>
                        <p className="text-gray-600 mb-6">
                            You have been invited to join an organization
                            on WorkSphere.
                        </p>

                        <button
                            onClick={handleAcceptInvitation}
                            disabled={isLoading || !token}
                            className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 disabled:opacity-50"
                        >
                            {isLoading
                                ? "Accepting Invitation..."
                                : "Accept Invitation"}
                        </button>
                    </>
                )}

                {message && (
                    <p className={`mt-5 ${
                        isSuccess
                            ? "text-green-600"
                            : "text-red-500"
                    }`}>
                        {message}
                    </p>
                )}

                {isSuccess && (
                    <button
                        onClick={() => navigate("/organizations")}
                        className="mt-5 w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700"
                    >
                        Go to Organizations
                    </button>
                )}

            </div>

        </div>
    );
}

export default AcceptInvitation;