import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const[email,setEmail]=useState("");
  const[password,setPassword]=useState("");
  const[number,setNumber]=useState("");
  const[error,setError]=useState('');
  

const Email=(email)=>{
  const valid=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return valid.test(email);
};
const Password=(password)=>{
  return password.length>=6;
};
const Number=(number)=>{
  const valid=/^\d{10}$/;
  return valid.test(number);
};

function handlesubmit(e)
{
  e.preventDefault();
  setError('');
}
if(!Email(email))
{
  setError('Invalid email format');
  return;
}
if(!Password(password))
{
  setError('Password must be at least 6 characters long');
  return;
}
if(!Number(number))
{
  setError('Number must be exactly 10 digits');
  return;

}
if (email && password && number)
{

alert('Form submitted successfully');
setEmail('');

setPassword('');
setNumber('');
setError('');
}

  return
   (
    <>
      <div className="login">
     <h4>login:</h4>
      <form onSubmit={handlesubmit}>
        <input type="email" placeholder="Email"
         value={email} 
         onChange={(e)=>setEmail(e.target.value)}/>
        <input type="password" placeholder="Password" 
        value={password} 
        onChange={(e)=>setPassword(e.target.value)}/>
        <input type="text" placeholder="Number" 
        value={number} 
        onChange={(e)=>setNumber(e.target.value)}/>
        <button type="submit">Submit</button>
        </form>
        {error&&<p className="error">{error}</p> }



      </div>
       
    </>
  )
}

export default App
