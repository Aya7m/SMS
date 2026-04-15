import React from "react";
import LoginLeftSide from "../components/LoginLeftSide";
import LoginForm from "../components/LoginForm";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const LoginLoading = () => {
  return (
    <div className="flex flex-col md:flex-row  min-h-screen overflow-hidden">
      <LoginLeftSide />
      <div className="w-full md:w-1/2 flex flex-col items-center justify-center p-6 sm:p-12 lg:p-16 overflow-y-auto min-h-screen">
        <div className="w-full max-w-md animate-fade-in relative z-10">
          {/* header */}
          <div className="text-center md:text-left mb-5">
            <h2 className="text-fuchsia-500 font-semibold text-4xl">
              Welcome back
            </h2>
            <p className="text-sm text-neutral-500">
              Select Your portal To access Your System
            </p>
          </div>

          {/* portal */}
          <Link
            to={"/login/admin"}
            className="w-full border border-fuchsia-400 p-3 mt-3 flex items-center justify-between group"
          >
            Admin Portal
            <ArrowRight
              className="text-fuchsia-400 group-hover:translate-x-1 transition-all duration-300"
              size={16}
            />
          </Link>

           <Link
            to={"/login/teacher"}
            className="w-full border border-fuchsia-400 p-3 mt-3 flex items-center justify-between group"
          >
            Teacher Portal
            <ArrowRight
              className="text-fuchsia-400 group-hover:translate-x-1 transition-all duration-300"
              size={16}
            />
          </Link>

           <Link
            to={"/login/student"}
            className="w-full border border-fuchsia-400 p-3 mt-3 flex items-center justify-between group"
          >
            Student Portal
            <ArrowRight
              className="text-fuchsia-400 group-hover:translate-x-1 transition-all duration-300"
              size={16}
            />
          </Link>
        </div>

        {/* footer */}
        <div className="mt-6 flex text-start">
          <p className="text-neutral-600">{new Date().getFullYear()}-By YoYo</p>
        </div>
      </div>
    </div>
  );
};

export default LoginLoading;
