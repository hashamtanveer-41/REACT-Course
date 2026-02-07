import  { useEffect } from 'react'
import './App.css'
import { useForm } from 'react-hook-form'

function App() {

    const {register, handleSubmit,reset,  watch, formState: {errors}} = useForm();
    const onSubmit = (data)=>{
       console.log(data);
        reset();
      }

      const existingUsernames =['admin','admin123', 'user123'];
      const validateExistingUsernameExists = async (username)=>{
        await new Promise(resolve => setTimeout(resolve, 1000));
        return existingUsernames.includes(username);
      };
    
    // const watchName = watch('name');
    // const watchEmail = watch('email');

    // useEffect(()=>{
    //   console.log('Name: ', watchName);
    // }, [watchName]);

    // useEffect(()=>{
    //   console.log('Email: ', watchEmail);
    // }, [watchEmail]);

    // const validateName = (value)=>{
    //     if(value !== 'admin' && value !== 'Admin') return 'Admin is only allowed to send the data';
    //     return true;
    // };

  // const [formData, setFormData] = useState({
  //   name: ''
  // });

  // const [errors, setErrors] = useState({});

  // const validate = ()=> {
  //     const newErrors = {};
  //     if(!formData.name.trim()){
  //         newErrors.name = "Name is required";
  //     }
  //     return newErrors;
  // };
  // const handleSubmit = (e) => {
  //     e.preventDefault();

  //     const validationErrors = validate();
  //     if(Object.keys(validationErrors).length > 0){
  //       setErrors(validationErrors);
  //     }else{
  //     console.log('Form-data submitted', formData);
  //     }
  // };

  // const handleChange = (e) => {
  //   const {name, value} = e.target; 
  //   setFormData({
  //     ...formData, 
  //     [name]: value, 
  //   })

  //   if(errors[name]){
  //     const newErrors = {...errors};
  //     delete newErrors[name];
  //     setErrors(newErrors);
  //   }
  // };


  return (
    <>
    <div>
      <h2>Forms in react</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
      <label>
        Name: 
        <input {...register('name', { 
          required: 'Name is required',
          minLength: {value: 2,
           message: "The name should of minimum of 2 length"},
           validate: {
            notAdmin: (value)=> value !== 'admin' || 'Admin is not supposed to enter the data', 
            notNumber: (value) => isNaN(value) || 'Numbers cannot be name' , 
            checkUsername: async (value) => {
              const exist = await validateExistingUsernameExists(value);
              return !exist || 'Username is already taken';
            }
           }
           })} />
      </label>
      {errors.name && <p>{errors.name.message}</p>}
      <label>
        Email: 
        <input {...register('email', {required: 'Email is mandatory', pattern:{ value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, message: 'Email should be of pattern abc@gmail.com'}})}/>
        {errors.email && <p>{errors.email.message}</p>}
     
      </label>

      <label>
        Password: 
        <input type='password'
          {...register('password',{ 
            required: true, 
            minLength: 2
          })} />
          {errors.password && <p>{errors.password.message}</p>}
      </label>
     

      <label>
        Confirm Password: 
        <input type='password'
          {...register('confirmPassword',{ 
            required: true, 
            minLength: 2,
            validate: value => value === watch('password') || 'Passwords do not match'
          })} />
          {errors.confirmPassword && <p>{errors.confirmPassword.message}</p>}
      </label>
      
       <button>Submit</button>
      <button onClick={()=>reset()}>Reset</button>
      </form>
      {/* <form onSubmit={handleSubmit}>
        <label>
          Name: 
     
      <input
       type="text"
       name= 'name'
        value={formData.name}
        onChange={handleChange}
      />
      <br/>
      {errors.name && <span style={{color: 'red'}}> {errors.name}</span>}
         </label>
      <button type='submit' onClick={handleSubmit}>Submit</button>
      </form> */}

     </div>
    </>
  )
}

export default App
