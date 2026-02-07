import axios from "axios";

const api = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com', 
  headers: {
    'Authorization': 'Bearer <TOKEN>'
  }
});

    api.interceptors.request.use(request =>{
    console.log('Starting request..', request);
    return request;
    }, 
    (config) => {
        const token = localStorage.getItem('token');
        if(token){
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    }, 
    (error)=> {
        console.error('Request Error: ', error);
        return Promise.reject(error);        
    }
);

export default api;