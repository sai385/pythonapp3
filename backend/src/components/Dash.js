import React from 'react'
import {  useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";



function Dash() {
  
    let storeObj = useSelector((store) => {
        console.log(store);
        return store.loginReducer;
      });

      let navationn=useNavigate();

      let deletefun=async ()=>{

        let reqoptions={
          method:"DELETE",

        }
        let data5=await fetch(`http://127.0.0.1:8000/del?Email=${storeObj.loginDetails.Email}`,reqoptions) 
        let respoo=await data5.json();
        console.log(respoo)

        if(respoo.status==="suscess"){
          navationn("/")
        }
      }
    
  return (
    <div>
      
      
      <h2>Dashboard</h2>
             <p>Name: {storeObj.loginDetails?.Name}</p>
      <p>Country: {storeObj.loginDetails?.Country}</p>
       
        <div>
       
          
          <button type="button" onClick={()=>{
            deletefun();
            
          }}>Delete Account</button>
          <Link to="/">LOGIN</Link>
        </div>
        <div>
        
         <Link to="/signup">Signup</Link>
        </div>
       
         
    </div>
    
  )
}

export default Dash
