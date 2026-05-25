import {  signInWithEmailAndPassword } from "firebase/auth"
import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { auth } from "../firebase/firebase"
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";

function TaskLogin() {
const [email,setEmail]=useState("")
const [password,setPassword]=useState("")
const navigate=useNavigate()

const handleLogin=async ()=>{

    try{
        if(email==="admin@gmail.com" && password==="admin123"){
            navigate("/admin")
            return
        }

      await  signInWithEmailAndPassword(auth,email,password)
     navigate("/");
     
    }
    catch(error){
        console.log(error);

    }


}


const googleLogin = async () => {
  try {
    const provider = new GoogleAuthProvider();

    await signInWithPopup(auth, provider);

    navigate("/");
  } catch (error) {
    console.log(error);
  }
};


  return (
    <div className='h-screen flex items-center justify-center'>
<div className='card w-25 py-3 px-2'>
    <div className='card-header bg-primary text-white'>Login</div>
    <div className='card-body'>
        <input 
        value={email}
        onChange={(e)=>setEmail(e.target.value)}
        className='form-control' type="email" placeholder='email' />
        <input 
        value={password}
        onChange={(e)=>setPassword(e.target.value)}
        className='form-control mt-2' type="password" placeholder='password' />
    </div>
    <div className='card-footer'>
        <button onClick={handleLogin} className='btn btn-primary w-100'>Login</button>
        <button
  onClick={googleLogin}
  className="btn btn-danger w-100 mt-2"
>
  Login with Google
</button>
    </div>
</div>



    </div>
  )
}

export default TaskLogin
