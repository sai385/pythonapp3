import React, { useEffect, useRef } from 'react'
import { useDispatch } from 'react-redux';
import { Link, useNavigate, } from "react-router-dom";

function Login() {
    let dispatch =useDispatch();
    let navigate=useNavigate();


  let tokenfun = async () => {
  let tokdata = new FormData();
  tokdata.append("token", localStorage.getItem("token"));

  let reqobj = {
    method: "POST",
    body: tokdata,
  };

  let autodata = await fetch("http://127.0.0.1:8000/valadation", reqobj);
  let response = await autodata.json();
  console.log(response);

  if (response.status === "failure") {
    alert(response.msg);
  } else {
    localStorage.setItem("token",  response.data.token);
    dispatch({ type: "login", data:response.data });
    navigate("/Dash");
  }
};

    

    useEffect(() => {
  const token1 = localStorage.getItem("token");
  if (token1) 
    tokenfun();
}, []);



let emailref=useRef();
  let passwordref=useRef();
  let loginfun= async()=>{
    let formdata= new FormData();
    formdata.append("Email",emailref.current.value)
    formdata.append("Password",passwordref.current.value)
   

    let reqoption={
      method:"Post",
      body:formdata,
    
    }
    let logindatass= await fetch("http://127.0.0.1:8000/login",reqoption)
    let response= await logindatass.json();
    console.log(response)

     if (response.status == "failure") {
      console.log("inside failure");
      alert(response.msg);
    } else {
      console.log("inside success");
       localStorage.setItem("token", response.data.token);
      
      dispatch({ type: "login", data: response.user });
      navigate("/Dash");
    }
  }
  return (
    <div>
      <form>
       <h2 style={{ textAlign: "center", marginBottom: "20px" }}>
        Login
      </h2>
        <div>
          <label>Username</label>
          <input type='email' ref={emailref}></input>
          
        </div>
        <div>
          <label>Password</label>
          <input type="password" ref={passwordref}></input>
        </div>
        <div>
          <button type="button" onClick={()=>{
            loginfun();
          }}>Login</button>
        </div>

      </form>
      <Link to="/signup" > SignUp</Link>
      
      
      
    </div>
  )
}

export default Login
