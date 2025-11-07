import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./components/Home";
import ExcuseList from "./components/ExcuseList";
import ExcuseForm from "./components/ExcuseForm";
import RandomExcuse from "./components/RandomExcuse";

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<Home />} />            {/* Main page */}
          <Route path="/view" element={<ExcuseList />} />  {/* View all excuses */}
          <Route path="/add" element={<ExcuseForm />} />   {/* Add new excuse */}
          <Route path="/edit/:id" element={<ExcuseForm />} /> {/* Edit existing */}
          <Route path="/random" element={<RandomExcuse />} /> {/* Random excuse */}
        </Routes>
      </div>
    </Router>
  );
}

export default App;
