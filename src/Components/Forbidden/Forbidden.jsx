import React from "react";
import { Link } from "react-router";
import Animation from "../Animation/Animation";

const Forbidden = () => {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center ">
      <Animation></Animation>
      <h2 className="text-3xl font-bold text-red-300">
        You are Forbidden to Acceess This Page
      </h2>
      <p className="text-green-500">
        Please contract the administrator if you believe this is on error
      </p>
      <div>
        <Link to="/" className="btn btn-secondary text-primary mr-3">
          Go to Home
        </Link>
        <Link to="/dashboard" className="btn btn-primary text-white">
          Go to Dashbaord
        </Link>
      </div>
    </div>
  );
};

export default Forbidden;
