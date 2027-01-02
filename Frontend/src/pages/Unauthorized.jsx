function Unauthorized() {

    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 px-4 py-6 text-center">

            <h1 className="text-5xl font-bold text-red-600">
                403
            </h1>

            <h2 className="text-2xl font-semibold mt-4">
                Access Denied
            </h2>

            <p className="text-slate-500 mt-2">
                You don't have permission to access this page.
            </p>

        </div>
    );
}

export default Unauthorized;