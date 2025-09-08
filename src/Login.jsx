import { useState } from 'react'
import './App.css'

function Login() {
  const[email,setEmail]=useState("");
  const[password,setPassword]=useState("");
  const[number,setNumber]=useState("");
  const[error,setError]=useState("");
  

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

if(!Email(email))
{
  setError('Invalid email format');
  return;
}
if(!Password(password))
{
  setError('least 6 characters ');
  return;
}
if(!Number(number))
{
  setError('Number must 10 digits');
  return;

}
if (email && password && number)
{

alert('submitted successfully');
setEmail('');
setPassword('');
setNumber('');
setError('');
}
}
  return (
    <div>
      <div className="login">
     <h4>login:</h4>
      <form onSubmit={handlesubmit}>
        <input type="email" placeholder="Email"
         value={email} 
         onChange={(e)=>setEmail(e.target.value)}/><br></br>

        <input type="password" placeholder="Password" 
        value={password} 
        onChange={(e)=>setPassword(e.target.value)}/><br></br>

        <input type="text" placeholder="Number" 
        value={number} 
        onChange={(e)=>setNumber(e.target.value)}/><br></br>

        <button type="submit">Submit</button>
        </form>
        {error&&<p className="error">{error}</p>}
      </div>
       
    </div>
    
  )
}

export default Login;
