import React, { useState } from "react";
import LoginLeftSide from "./LoginLeftSide";
import { ArrowLeft, Eye, EyeClosedIcon, Loader } from "lucide-react";
import { Link } from "react-router-dom";

const LoginForm = ({ role, title, subtitle }) => {
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const handleSubmit = (e) => {
    e.preventDefault();
  };
  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      <LoginLeftSide />
      <div className="max-w-md w-full animate-fade-in mb-6">
        {/* header */}
        <Link
          to="/login"
          className="flex items-center gap-4 p-5 hover:-translate-x-1 transition duration-300"
        >
          <ArrowLeft className="text-fuchsia-500" />
          <p>Go back To Portal</p>
        </Link>

        <div className="flex flex-col   mt-24 p-8 leading-tight px-10 sm:px-12 lg:px-24">
          <h2 className="text-4xl text-fuchsia-600 font-bold  text-center">
            {title}
          </h2>
          <p className="text-sm text-fuchsia-400 font-medium text-center">
            {subtitle}
          </p>

          

          <form
            onSubmit={handleSubmit}
            className="flex-start flex-col mt-4 items-center justify-center"
          >
            <div className="my-2">
              <label htmlFor="email" className="my-2 text-neutral-500">
                Email Address
              </label>
              <input
                type="email"
                placeholder="aya@gmail.com"
                className="border border-fuchsia-400 p-1.5 w-full rounded-md focus:border-fuchsia-800 mb-2"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                id="email"
                required
              />
            </div>

            <label htmlFor="password" className="my-3 text-neutral-500">
              Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="..."
                className="border border-fuchsia-400 p-1.5 w-full rounded-md focus:border-fuchsia-800 mb-2"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />

              {showPassword ? (
                <Eye
                  className="absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer text-fuchsia-500"
                  size={16}
                  onClick={() => setShowPassword(false)}
                />
              ) : (
                <EyeClosedIcon
                  className="absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer text-fuchsia-500"
                  size={16}
                  onClick={() => setShowPassword(true)}
                />
              )}
            </div>

            <button
              className="w-full text-center border bg-fuchsia-600 text-white p-3 rounded-md cursor-pointer hover:bg-fuchsia-900"
              disabled={loading}
            >
              <div className="flex items-center justify-center">
                {loading ? <Loader className="animate-spin" /> : <p>Sign In</p>}
              </div>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;
