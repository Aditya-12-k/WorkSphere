import { useEffect, useState } from "react";
import api from "../../services/api";

function TaskComments({ task, onClose }) {
// Comments State
const [comments, setComments] = useState([]);
const [isLoading, setIsLoading] = useState(false);
const [error, setError] = useState("");

// fetch task comments
useEffect(() => {
    const fetchComments = async () => {
        setIsLoading(true);
        setError("");

        try {
            const response = await api.get(
                `/tasks/${task._id}/comments`
            );

            setComments(response.data.comments);
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Failed to fetch comments"
            );
        } finally {
            setIsLoading(false);
        }
    };

    fetchComments();
}, [task._id]);

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4"
            onClick={onClose}
        >
            <div
                className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden"
                onClick={(event) => event.stopPropagation()}
            >

                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b border-slate-200">

                    <div>
                        <h2 className="text-xl font-bold text-slate-800">
                            Task Discussion
                        </h2>

                        <p className="text-sm text-slate-500 mt-1">
                            Share updates and discuss this task with your team.
                        </p>
                    </div>

                    <button
                        onClick={onClose}
                        className="w-9 h-9 flex items-center justify-center rounded-full text-slate-500 hover:bg-slate-100 hover:text-red-500 transition"
                    >
                        ✕
                    </button>

                </div>

                {/* Task Information */}
                <div className="p-6 bg-slate-50 border-b border-slate-200">

                    <p className="text-xs font-semibold uppercase tracking-wider text-blue-600 mb-2">
                        Current Task
                    </p>

                    <h3 className="text-lg font-semibold text-slate-800">
                        {task.title}
                    </h3>

                    <p className="text-sm text-slate-500 mt-2">
                        {task.description || "No task description available."}
                    </p>

                </div>

                {/* Comments Area */}
                <div className="p-6">

                    <div className="flex items-center justify-between mb-5">

                        <h3 className="text-lg font-semibold text-slate-800">
                            Comments
                        </h3>

                        <span className="text-xs bg-blue-100 text-blue-700 px-3 py-1 rounded-full">
                            Discussion
                        </span>

                    </div>

{isLoading ? (
    <p className="text-center text-slate-500 py-8">
        Loading comments...
    </p>
) : error ? (
    <p className="text-center text-red-500 py-8">
        {error}
    </p>
) : comments.length === 0 ? (
    <div className="border-2 border-dashed border-slate-200 rounded-xl p-8 text-center">
        <div className="text-3xl mb-3">💬</div>

        <h4 className="font-semibold text-slate-700">
            No comments yet
        </h4>

        <p className="text-sm text-slate-500 mt-2">
            Start a conversation with your team about this task.
        </p>
    </div>
) : (
    <div className="space-y-4 max-h-80 overflow-y-auto">
        {comments.map((comment) => (
            <div
                key={comment._id}
                className="border border-slate-200 rounded-xl p-4"
            >
                <div className="flex justify-between items-center gap-3 mb-2">
                    <span className="font-semibold text-slate-800">
                        {comment.userId?.name || "Unknown User"}
                    </span>

                    <span className="text-xs text-slate-400">
                        {new Date(comment.createdAt).toLocaleString()}
                    </span>
                </div>

                <p className="text-sm text-slate-600 whitespace-pre-wrap">
                    {comment.content}
                </p>
            </div>
        ))}
    </div>
)}


                </div>

                {/* Footer */}
                <div className="flex justify-end p-5 bg-slate-50 border-t border-slate-200">

                    <button
                        onClick={onClose}
                        className="px-5 py-2.5 bg-slate-200 text-slate-700 rounded-lg hover:bg-slate-300 transition font-medium"
                    >
                        Close
                    </button>

                </div>

            </div>
        </div>
    );
}

export default TaskComments;