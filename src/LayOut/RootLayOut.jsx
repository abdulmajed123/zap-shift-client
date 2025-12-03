import React from "react";
import { Outlet } from "react-router";
import Navabr from "../Pages/Shared/Navbar/Navabr";
import Footer from "../Pages/Shared/Footer/Footer";

const RootLayOut = () => {
  return (
    <div className="max-w-6xl mx-auto py-3">
      <Navabr></Navabr>
      <div className="mt-3 rounded-4xl">
        <Outlet></Outlet>
      </div>
      <Footer></Footer>
    </div>
  );
};

export default RootLayOut;
