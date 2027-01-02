import { useEffect, useState } from "react";
import api from "../../services/api";
import { useSelector } from "react-redux";
function TaskComments({ task, onClose }) {
// Comments State
const [comments, setComments] = useState([]);
const [isLoading, setIsLoading] = useState(false);
const [error, setError] = useState("");
const currentUser = useSelector((state) => state.auth.user);

const currentOrganization = useSelector(
    (state) => state.organization.currentOrganization
);

const isOrganizationAdmin = currentOrganization?.role === "organization_admin";

const [editingCommentId, setEditingCommentId] = useState(null);
const [editContent, setEditContent] = useState("");
const [isUpdating, setIsUpdating] = useState(false);

const [deletingCommentId, setDeletingCommentId] = useState(null);

const [content, setContent] = useState("");
const [isSubmitting, setIsSubmitting] = useState(false);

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
const handleCreateComment = async (event) => {
    event.preventDefault();

    if (!content.trim()) {
        setError("Comment cannot be empty");
        return;
    }

    setIsSubmitting(true);
    setError("");

    try {
        const response = await api.post(
            `/tasks/${task._id}/comments`,
            {
                content: content.trim()
            }
        );

        setComments((previousComments) => [
            response.data.comment,
            ...previousComments
        ]);

        setContent("");
    } catch (error) {
        setError(
            error.response?.data?.message ||
            "Failed to create comment"
        );
    } finally {
        setIsSubmitting(false);
    }
};

// Start editing a comment
const handleStartEdit = (comment) => {
    setEditingCommentId(comment._id);
    setEditContent(comment.content);
    setError("");
};

// Cancel editing
const handleCancelEdit = () => {
    setEditingCommentId(null);
    setEditContent("");
};

// Update comment
const handleUpdateComment = async (commentId) => {
    if (!editContent.trim()) {
        setError("Comment content is required");
        return;
    }

    setIsUpdating(true);
    setError("");

    try {
        const response = await api.patch(
            `/tasks/${task._id}/comments/${commentId}`,
            {
                content: editContent.trim()
            }
        );

        setComments((previousComments) =>
            previousComments.map((comment) =>
                comment._id === commentId
                    ? response.data.comment
                    : comment
            )
        );

        handleCancelEdit();
    } catch (error) {
        setError(
            error.response?.data?.message ||
            "Failed to update comment"
        );
    } finally {
        setIsUpdating(false);
    }
};
const handleDeleteComment = async(commentId)=>{
    const shouldDelete = window.confirm(
        "Are you sure you want to delete this comment?"
    );
    if(!shouldDelete) return;
    setDeletingCommentId(commentId);
    setError("");
    try{
       await api.delete(
        `/tasks/${task._id}/comments/${commentId}`
       );
       // ui se deleted comment remove karo
       setComments((previousComments)=>
        previousComments.filter(
            (comment)=>comment._id !== commentId
        ) 
    );
    }catch(error){
        setError(
            error.response?.data?.message || "Failed to delete comment"
        );
    }finally{
        setDeletingCommentId(null);
    }
}
    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4"
            onClick={onClose}
        >
            <div
                className="bg-white w-full max-w-2xl max-h-[90vh] flex flex-col rounded-2xl shadow-2xl overflow-hidden"
                onClick={(event) => event.stopPropagation()}
            >

                {/* Header */}
                <div className="flex items-center justify-between gap-3 p-4 sm:p-6 border-b border-slate-200 shrink-0">

                    <div className="min-w-0">
                        <h2 className="text-lg sm:text-xl font-bold text-slate-800">
                            Task Discussion
                        </h2>

                        <p className="text-sm text-slate-500 mt-1">
                            Share updates and discuss this task with your team.
                        </p>
                    </div>

                    <button
                        onClick={onClose}
                        className="shrink-0 w-9 h-9 flex items-center justify-center rounded-full text-slate-500 hover:bg-slate-100 hover:text-red-500 transition"
                    >
                        ✕
                    </button>

                </div>

                <div className="flex-1 overflow-y-auto">
                    {/* Task Information */}
                    <div className="p-4 sm:p-6 bg-slate-50 border-b border-slate-200">

                        <p className="text-xs font-semibold uppercase tracking-wider text-blue-600 mb-2">
                            Current Task
                        </p>

                        <h3 className="text-lg font-semibold text-slate-800 break-words">
                            {task.title}
                        </h3>

                        <p className="text-sm text-slate-500 mt-2 break-words">
                            {task.description || "No task description available."}
                        </p>

                    </div>

                    {/* Comments Area */}
                    <div className="p-4 sm:p-6">

                        <div className="flex flex-wrap items-center justify-between gap-2 mb-5">

                            <h3 className="text-lg font-semibold text-slate-800">
                                Comments
                            </h3>



                            <span className="text-xs bg-blue-100 text-blue-700 px-3 py-1 rounded-full">
                                Discussion
                            </span>

                        </div>
                        <form onSubmit={handleCreateComment} className="mb-6">
    <textarea
        value={content}
        onChange={(event) => setContent(event.target.value)}
        placeholder="Write a comment..."
        rows="3"
        maxLength={2000}
        className="w-full border border-slate-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
    />

    <div className="flex flex-wrap justify-between items-center gap-2 mt-2">
        <span className="text-xs text-slate-400">
            {content.length}/2000 characters
        </span>

        <button
            type="submit"
            disabled={isSubmitting || !content.trim()}
            className="w-full sm:w-auto px-5 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:opacity-50"
        >
            {isSubmitting ? "Posting..." : "Post Comment"}
        </button>
    </div>
</form>

{isLoading ? (
    <p className="text-center text-slate-500 py-8">
        Loading comments...
    </p>
) : error ? (
    <p className="text-center text-red-500 py-8 break-words">
        {error}
    </p>
) : comments.length === 0 ? (
    <div className="border-2 border-dashed border-slate-200 rounded-xl p-6 sm:p-8 text-center">
        <div className="text-3xl mb-3">💬</div>

        <h4 className="font-semibold text-slate-700">
            No comments yet
        </h4>

        <p className="text-sm text-slate-500 mt-2">
            Start a conversation with your team about this task.
        </p>
    </div>
) : (
    <div className="space-y-4">
        {comments.map((comment) => (
            <div
                key={comment._id}
                className="border border-slate-200 rounded-xl p-3 sm:p-4"
            >
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1 sm:gap-3 mb-2">
                    <span className="font-semibold text-slate-800 break-words">
                        {comment.userId?.name || "Unknown User"}
                    </span>

                    <span className="text-xs text-slate-400 shrink-0">
                        {new Date(comment.createdAt).toLocaleString()}
                    </span>
                </div>

                {editingCommentId === comment._id ? (
    <div className="mt-3">
        <textarea
            value={editContent}
            onChange={(event) => setEditContent(event.target.value)}
            maxLength={2000}
            rows="3"
            className="w-full border border-slate-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
        />

        <div className="flex flex-wrap justify-end gap-2 mt-2">
            <button
                onClick={handleCancelEdit}
                className="px-3 py-2 bg-slate-200 text-slate-700 rounded-lg"
            >
                Cancel
            </button>

            <button
                onClick={() => handleUpdateComment(comment._id)}
                disabled={isUpdating || !editContent.trim()}
                className="px-3 py-2 bg-purple-600 text-white rounded-lg disabled:opacity-50"
            >
                {isUpdating ? "Saving..." : "Save"}
            </button>
        </div>
    </div>
) : (
    <>
        <p className="text-sm text-slate-600 whitespace-pre-wrap break-words">
            {comment.content}
        </p>

{(
    String(currentUser?._id || currentUser?.id) ===
        String(comment.userId?._id || comment.userId?.id) ||
    isOrganizationAdmin
) && (
    <div className="flex flex-wrap justify-end gap-2 sm:gap-3 mt-3">

        {/* Edit button: sirf comment author ke liye */}
        {String(currentUser?._id || currentUser?.id) ===
            String(comment.userId?._id || comment.userId?.id) && (
            <button
                onClick={() => handleStartEdit(comment)}
                className="px-3 py-1 text-sm text-blue-600 hover:bg-blue-50 rounded-lg"
            >
                Edit
            </button>
        )}

        {/* Delete button: author ya organization admin ke liye */}
        <button
            onClick={() => handleDeleteComment(comment._id)}
            disabled={deletingCommentId === comment._id}
            className="px-3 py-1 text-sm text-red-600 hover:bg-red-50 rounded-lg disabled:opacity-50"
        >
            {deletingCommentId === comment._id
                ? "Deleting..."
                : "Delete"}
        </button>

    </div>
)}
    </>
)}
            </div>
        ))}
    </div>
)}
                    </div>
                </div>

                {/* Footer */}
                <div className="flex justify-end p-4 sm:p-5 bg-slate-50 border-t border-slate-200 shrink-0">

                    <button
                        onClick={onClose}
                        className="w-full sm:w-auto px-5 py-2.5 bg-slate-200 text-slate-700 rounded-lg hover:bg-slate-300 transition font-medium"
                    >
                        Close
                    </button>

                </div>

            </div>
        </div>
    );
}

export default TaskComments;