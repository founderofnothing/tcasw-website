
import React from "react";
import { Outlet } from "react-router-dom";

import Navbar from "../components/navbar/Navbar";
import Footer from "../components/footer/Footer";

import "./Layout.css";

const Layout = () => {
  return (
    <div className="tcasw-layout">

      <header className="tcasw-layout-header">
        <Navbar />
      </header>

      <main className="tcasw-layout-main">
        <Outlet />
      </main>

      <footer className="tcasw-layout-footer">
        <Footer />
      </footer>

    </div>
  );
};

export default Layout;
