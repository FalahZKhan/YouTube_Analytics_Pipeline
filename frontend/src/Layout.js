import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import "./Home.css";

function Layout() {
  return (
    <div className="home-wrapper">
      <Navbar />
      <Outlet />
      <Footer />
    </div>
  );
}

export default Layout;
