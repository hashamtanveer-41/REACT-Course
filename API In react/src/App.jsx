import { useEffect, useState } from 'react'
import './App.css'
import api from './api/api.js'
function App() {

  const [data, setData] = useState([]);

  // post request
  const handleSubmit = (event) => {
    event.preventDefault();
    const newPost = {
      title: 'Software engineer', 
      body: 'bar',
      userId: 2
    };
    api.post('https://jsonplaceholder.typicode.com/posts', newPost)
    .then( response => {
      console.log("New post added: ", response.data);
      setData([response.data]);      
    })
  };  

  // GET request
  // const [loading, setLoading] = useState(false);
  // const [error, setError] = useState("");


  // useEffect(()=>{
  //   setLoading(true);
  //   axios.all([ axios.get('https://jsonplaceholder.typicode.com/posts'), 
  //        axios.get('https://jsonplaceholder.typicode.com/users')
  //   ])
  //  .then(axios.spread((posts, users)=>{
  //   console.log(users.data);
  //   console.log(posts.data);
  //   setData(posts.data);
  //     setLoading(false);
  //    // throw new Error;
  //     }))
  //     .catch((error) => {
  //       console.error("Error fetching data");
  //       setError('failed fetching data');
  //       setLoading(false);
  //     })
  // }, []);

  // if(loading){
  //   return <p>Loading. Please wait</p>
  // }

  // if(error){
  //   return <p>{error}</p>
  // }


  return (
    <>
    <div>
      <h2>APi call</h2>
      <button onClick={handleSubmit}>Submit</button>
      {/*GET Request <ul>
        {data.map((post)=>(
          <li key={post.id}>
            <p>{post.title}</p>
            <p>{post.body}</p>
          </li>
        ))}
      </ul> */}
     </div>
    </>
  )
}

export default App
