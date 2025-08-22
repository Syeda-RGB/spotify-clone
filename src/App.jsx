import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "./App.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
import Navbar from "./component/navbar";
import Sidebar from "./component/Sidebar";
import Call from "./component/Call";


import Main_Component from "./component/Main_Component";
import Player from "./component/Player";

import Info from "./component/Info";

function App() {

  return (
    <div className="App">
     <Navbar/>
     <Sidebar/>
     <Call/>
    
     
    </div>
  );
}


export default App;
