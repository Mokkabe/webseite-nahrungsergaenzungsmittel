import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import Start from "./Start";

export default function App() {
  return (
   <Router>
      <div className="flex flex-col min-h-screen bg-blue-50">
        <Header />
        <div className="flex-grow">
          <Routes>
            <Route path="/" element={<Start />} />
            {/* Weitere Routen können hier hinzugefügt werden */}
          </Routes>
        </div>
        <Footer />
      </div>
   </Router>
   
  );
}
