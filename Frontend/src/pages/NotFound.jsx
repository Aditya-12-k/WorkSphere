import { Link } from "react-router-dom";

function NotFound() {

    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 px-4 py-6 text-center">

            <h1 className="text-6xl sm:text-8xl font-bold text-blue-600">
                404
            </h1>

            <h2 className="text-2xl font-semibold mt-4 text-slate-900">
                Page Not Found
            </h2>

            <p className="text-slate-500 mt-2">
                Sorry, the page you are looking for does not exist.
            </p>

            <Link
                to="/"
                className="mt-6 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
            >
                Back to Dashboard
            </Link>

        </div>
    );
}

export default NotFound;