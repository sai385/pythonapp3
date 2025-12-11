
import './App.css';
import Data from './components/Data';
import ReactDOM from "react-dom/client";
import { BrowserRouter , Route,Routes } from "react-router-dom";
import Login from './components/Login';
import Dash from './components/Dash';
import Navbar from './components/Navbar';





function App() {
  return (
    <div className="App">
    
      <BrowserRouter>
        <Navbar></Navbar>
      <Routes>
        <Route path='/' element={<Login></Login>}></Route>
        <Route path="/signup" element={<Data></Data>}></Route>
        <Route path="/Dash" element={<Dash></Dash>}></Route>
       
      </Routes>
      </BrowserRouter>
     
    </div>
  );
}

export default App;
