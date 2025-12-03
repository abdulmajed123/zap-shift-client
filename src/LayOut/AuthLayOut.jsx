import React from "react";
import Logo from "../Components/Logo/Logo";
import { Outlet } from "react-router";
import authImage from "../assets/authImage.png";

const AuthLayOut = () => {
  return (
    <div className="max-w-6xl mx-auto">
      <Logo></Logo>
      <div className="flex items-center">
        <div className="flex-1  min-h-screen flex justify-center items-center">
          <Outlet></Outlet>
        </div>
        <div className="flex-1">
          <img src={authImage} alt="" />
        </div>
      </div>
    </div>
  );
};

export default AuthLayOut;
