import { useState } from "react";
import axios from "axios";

function AdminLogin(){

  const[email,setEmail]=useState("");
  const[password,setPassword]=useState("");

  const loginAdmin=async(e)=>{

    e.preventDefault();

    try{

      const res=await axios.post(
        "http://localhost:3000/admin/login",
        {
          email,
          password
        }
      );

      alert(res.data.message);

    }catch(err){

      alert(err.response?.data?.message||"Login Failed");

    }

  };

  return(

    <div>

      <h2>Admin Login</h2>

      <form onSubmit={loginAdmin}>

        <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e)=>setEmail(e.target.value)}
        />

        <br/><br/>

        <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e)=>setPassword(e.target.value)}
        />

        <br/><br/>

        <button>Login</button>

      </form>

    </div>

  );

}

export default AdminLogin;