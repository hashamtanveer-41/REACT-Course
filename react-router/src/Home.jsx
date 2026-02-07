import { useNavigate } from "react-router-dom";

function Home(){

    const navigate = useNavigate();

    const handleLogin = ()=> {
        navigate('/dashboard'); 
    };
    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
            <h2
            className="text-3xl font-bold text-blue-600">Home page</h2>
            <p
            className="text-gray-800 mt-4 text-lg"> Welcome to the home page. </p>
            <button className="text-white mt-4 text-lg bg-gray-800 p-4" onClick={handleLogin}>Login</button>
        </div>
    );
}

export default Home;