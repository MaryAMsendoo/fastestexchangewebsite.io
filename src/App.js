import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./component/style.css";
import Home from "./component/index";
import Navbar from "./component/Navbar";

export default function App() {
  return (
    <Router>
      <div>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </div>
    </Router>
  );
}
