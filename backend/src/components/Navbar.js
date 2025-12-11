import React, { useEffect } from 'react'
import { useSelector } from 'react-redux';
import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  let navv=useNavigate();

 let storeObj = useSelector((store) => {
         console.log(store);
         return store.loginReducer;
       });

  useEffect(()=>{
    if(storeObj&& storeObj.loginDetails&&storeObj.loginDetails.Email){
      navv("Dash")

    }
    else{
      navv("/")
    }

  },[])
  return (
   
    <div>
      <nav>
        <Link to="/" ></Link>
        <Link to="/signup"></Link>
        <Link to="/Dash"></Link>
        <Link to="/Topnavv"></Link>
         <Link
        to="/"
        onClick={() => {
          localStorage.removeItem("token");
        }}
      >
        Signout
      </Link>
      </nav>
      
    </div>
  )
}

export default Navbar
