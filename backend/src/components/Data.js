import React, { useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Data() {
  let nameref = useRef();
  let ageref = useRef();
  let countryref = useRef();
  let departmentref = useRef();
  let profileref = useRef();
  let emailref = useRef();
  let passwordref = useRef();
  let navvv = useNavigate();
  let [profile, setprofile] = useState(
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRiZfk_mBRRAnMVpDjIrMbiU5DUxjWeZ5nqRQ&s"
  );

  let fromdata = async () => {
    let datasend = new FormData();
    datasend.append("Name", nameref.current.value);
    datasend.append("Age", ageref.current.value);
    datasend.append("Country", countryref.current.value);
    datasend.append("Department", departmentref.current.value);
    datasend.append("Email", emailref.current.value);
    datasend.append("Password", passwordref.current.value);
      if (profileref.current.files.length > 0) {
    datasend.append("Profilepic", profileref.current.files[0]);
  }

    let requestoption = {
      body: datasend,
      method: "POST",
    };

    let data = await fetch("http://127.0.0.1:8000/upload", requestoption);
    let response = await data.json();
    console.log(response);
  };
  return (
    <div>
      <form
        style={{
          border: "2px solid black",
          height: "400px",
          width: "400px",
          backgroundColor: "lightcoral",
          textAlign: "center",
        }}
      >
        <h1>Sign UP Form</h1>
        <div>
          <label>Name</label>
          <input type="text" ref={nameref}></input>
        </div>
        <div>
          <label>Age</label>
          <input type="text" ref={ageref}></input>
        </div>
        <div>
          <label>Country</label>
          <input type="text" ref={countryref}></input>
        </div>
        <div>
          <label>Department</label>
          <input type="text" ref={departmentref}></input>
        </div>
        <div>
          <label>Email</label>
          <input type="email" ref={emailref}></input>
        </div>
        <div>
          <label>Password</label>
          <input type="password" ref={passwordref}></input>
        </div>
        <div>
          <label>Profilepic</label>
          <div>
            <img src={profile} style={{ width: "150px", height: "100px" }} />
          </div>

          <input
            type="file"
            multiple
            ref={profileref}
            onChange={(e) => {
              let setimage = URL.createObjectURL(e.target.files[0]);
              setprofile(setimage);
            }}
          />
        </div>
        <div>
          <button
            type="button"
            onClick={() => {
              fromdata();
            }}
          >
            Submit
          </button>
        </div>
        <Link to="/">Login</Link>
      </form>
    </div>
  );
}

export default Data;
