import { useEffect, useState } from "react";
import api from "../../services/api";

function TaskAttachments({ task, onClose }) {
    const [attachments, setAttachments] = useState([]);
    const [selectedFile, setSelectedFile] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [isUploading, setIsUploading] = useState(false);
    const [error, setError] = useState("");

    // Fetch attachments
    const fetchAttachments = async () => {
        try {
            setIsLoading(true);
            setError("");

            const response = await api.get(
                `/tasks/${task._id}/attachments`
            );

            setAttachments(response.data.attachments);
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Failed to fetch attachments"
            );
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchAttachments();
    }, [task._id]);

    // Upload attachment
    const handleUpload = async (event) => {
        event.preventDefault();

        if (!selectedFile) {
            setError("Please select a file");
            return;
        }

        try {
            setIsUploading(true);
            setError("");

            const formData = new FormData();

            formData.append("file", selectedFile);

            await api.post(
                `/tasks/${task._id}/attachments`,
                formData
            );

            setSelectedFile(null);

            event.target.reset();

            await fetchAttachments();

        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Failed to upload attachment"
            );
        } finally {
            setIsUploading(false);
        }
    };

    // Delete attachment
    const handleDelete = async (attachmentId) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this attachment?"
        );

        if (!confirmDelete) return;

        try {
            setError("");

            await api.delete(
                `/tasks/${task._id}/attachments/${attachmentId}`
            );

            setAttachments((previousAttachments) =>
                previousAttachments.filter(
                    (attachment) => attachment._id !== attachmentId
                )
            );

        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Failed to delete attachment"
            );
        }
    };

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">

            <div className="bg-white w-full max-w-2xl rounded-xl shadow-lg p-4 sm:p-6 max-h-[90vh] overflow-y-auto">

                <div className="flex justify-between items-center gap-3 mb-5">

                    <h2 className="text-lg sm:text-xl font-semibold text-slate-800">
                        Task Attachments
                    </h2>

                    <button
                        onClick={onClose}
                        className="shrink-0 text-slate-500 hover:text-red-600 text-xl"
                    >
                        ✕
                    </button>

                </div>

                <p className="text-sm text-slate-500 mb-5 break-words">
                    Task: {task.title}
                </p>

                {/* Error Message */}

                {error && (
                    <p className="bg-red-100 text-red-700 p-3 rounded-lg mb-4 text-sm break-words">
                        {error}
                    </p>
                )}

                {/* Upload Form */}

                <form onSubmit={handleUpload} className="mb-6">

                    <label className="block text-sm font-medium text-slate-700 mb-2">
                        Select Attachment
                    </label>

                    <input
                        type="file"
                        accept=".pdf,.doc,.docx,.xls,.xlsx,.png,.jpg,.jpeg"
                        onChange={(event) =>
                            setSelectedFile(event.target.files[0])
                        }
                        className="w-full border border-slate-300 rounded-lg p-2 text-sm"
                    />

                    <button
                        type="submit"
                        disabled={isUploading || !selectedFile}
                        className="mt-3 w-full sm:w-auto px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
                    >
                        {isUploading ? "Uploading..." : "Upload Attachment"}
                    </button>

                </form>

                <hr className="mb-5" />

                {/* Attachment List */}

                <h3 className="font-semibold text-slate-800 mb-3">
                    Uploaded Files
                </h3>

                {isLoading ? (
                    <p className="text-slate-500">
                        Loading attachments...
                    </p>
                ) : attachments.length === 0 ? (
                    <p className="text-slate-500 text-sm">
                        No attachments available.
                    </p>
                ) : (

                    <div className="space-y-3">

                        {attachments.map((attachment) => (

                            <div
                                key={attachment._id}
                                className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border rounded-lg p-3"
                            >

                                <div className="min-w-0">

                                    <p className="font-medium text-slate-800 break-words">
                                        {attachment.originalName}
                                    </p>

                                    <p className="text-xs text-slate-500 mt-1 break-words">
                                        Uploaded by:{" "}
                                        {attachment.uploadedBy?.name || "Unknown"}
                                    </p>

                                    <p className="text-xs text-slate-500">
                                        {(attachment.size / 1024).toFixed(2)} KB
                                    </p>

                                </div>

                                <div className="flex flex-wrap gap-2 shrink-0">

                                    <a
                                        href={attachment.secureUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex-1 sm:flex-none text-center px-3 py-2 bg-green-600 text-white rounded-lg text-sm hover:bg-green-700"
                                    >
                                        Open
                                    </a>

                                    <button
                                        onClick={() =>
                                            handleDelete(attachment._id)
                                        }
                                        className="flex-1 sm:flex-none px-3 py-2 bg-red-600 text-white rounded-lg text-sm hover:bg-red-700"
                                    >
                                        Delete
                                    </button>

                                </div>

                            </div>

                        ))}

                    </div>

                )}

            </div>

        </div>
    );
}

export default TaskAttachments;