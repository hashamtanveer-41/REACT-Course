import {Link, Outlet, useSearchParams } from "react-router-dom";

function About(){
    const [searchParams, setSearchParamns] = useSearchParams();
    const topic = searchParams.get('topic') || 'general';

    const handleTopic = (newTopic) => {
        setSearchParamns({topic: newTopic})
    };
     return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
            <h2
            className="text-3xl font-bold text-blue-600">About page</h2>
            <p
            className="text-gray-800 mt-4 text-lg"> Welcome to the About page. </p>

            <nav className="mt-6">
                <ul className="flex space-x-4">
                    <li><Link to='/team' className="text-2xl font-bold text-black hover:underline">Our Team</Link></li>
                    <li><Link to='/' className="text-2xl font-bold text-black hover:underline">Back to home</Link></li>
                </ul>
            </nav>
            <div className="mt-6">
                <h3 className="text-xl text-gray-700"> Choose a topic: </h3>
                <div className="flex space-x-4 mt-4">
                    <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-700" onClick={()=> handleTopic('Team')}>Team</button>
                    <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-700" onClick={()=> handleTopic('Values')}>Values</button>
                    <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-700" onClick={()=> handleTopic('Mission')}>Mission</button>
                </div>
            </div>

            <div className="mt-8 text-lg text-gray-600">
                <p> Current topic: {topic}</p>
            </div>
       <div className="mt-8 w-full max-w-4xl">
        <Outlet/>
       </div>
        </div>

        
    );
}

export default About;