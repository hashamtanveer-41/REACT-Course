import { useEffect, useState } from "react";

function DarkModeToggle(){
    const [darkMode, setDarkMode] = useState(
        ()=> {
            return localStorage.getItem('theme') === 'dark';
        }
    );

    useEffect( ()=> {
      if(darkMode){
          document.documentElement.classList.add('dark');
        localStorage.setItem('theme', 'dark')
      }else{
          document.documentElement.classList.remove('dark');
        localStorage.setItem('theme', 'white')
      }
    }, [darkMode])
    return (
        <button
        onClick={()=> setDarkMode(!darkMode)}
        className="p-2  bg-gray-200 text-gray-800 dark:bg-gray-900 dark:text-white rounded"
        > Dark Mode</button>
    );
}

export default DarkModeToggle;