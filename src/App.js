import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./component/style.css";

import Navbar from "./component/Navbar";
import IndexPage from "./component/index/IndexPage";
import Home from "./component/home/Home";


export default function App() {
  return (
    <Router>
      <div>
        <Navbar />
        <Routes>
          <Route path="/" element={<IndexPage />} />
          <Route path="/home" element={<Home/>} />
        </Routes>
      </div>
    </Router>
  );
}
