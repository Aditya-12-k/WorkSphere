import { useParams } from "react-router-dom";

function ProjectDetails() {

    const { projectId } = useParams();

    return (
        <div className="w-full min-w-0 bg-white rounded-xl border border-slate-200 p-4 sm:p-6">
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-800">
                Project Details
            </h1>
            <p className="text-slate-600 mt-2 break-all">
                Project ID: {projectId}
            </p>
        </div>
    );
}

export default ProjectDetails;