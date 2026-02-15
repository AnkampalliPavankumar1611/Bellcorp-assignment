import {useState} from "react";
import {useNavigate} from "react-router-dom";
import "./register.css"

export default function Login(){
    const [email,setEmail]=useState("")
    const [password,setpassword]=useState("")
    const login =async ()=>{
        const res= await fetch("http://localhost:5000/login",{
            method:"POST",
            headers:{"Content-Type":"applaction/json"},
            body:JSON.stringify({email,password})
        })
        const data=await res.json();
        if (data.id){
            localStorage.setItem("user",JSON.stringify(data));
            navigate("/dashbord");
        }
    };

    return(
        <div className="form">
         <h2>Login</h2>
         <input placeholder="Email" onChange={e=>setEmail(e.target.value)}/>
         <input placeholder="Password" onChange={e=>setpassword(e.target.value)}/>
         <button onClick={login}>Login</button>
        </div>
    );
};