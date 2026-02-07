function NotFound(){
    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
            <h2
            className="text-3xl font-bold text-blue-600">404</h2>
            <p
            className="text-gray-800 mt-4 text-lg"> Page you are looking for not found.</p>
        </div>
    );
}

export default NotFound;