import React, { useState } from "react";
import { useAuth } from "../auth/AuthContext";

export default function Login() {

  const {login} = useAuth();
  const [form,setFrom] = useState({
    username: "" , email:"" , password:""
  })
  
  const [isRegister, setIsRegister] = useState(false);

  const submit = async (e) =>{
     e.preventDefault();
     await login(form);
     window.location.href = "/diary";
  }

  return (
    <>
  
    <div className="min-h-screen flex items-center px-2 justify-center bg-gray-200">
    
      <div className="w-full max-w-md p-8 rounded-3xl bg-white shadow-[20px_20px_60px_#bebebe,-20px_-20px_60px_#ffffff]">
        {/* Logo / Title */}
        <div className="text-center mb-6">
          {/* <div className="w-20 h-20 mx-auto rounded-full bg-gray-200 shadow-inner flex items-center justify-center mb-4">
            <span className="text-xl font-bold">WD</span>
          </div> */}
          <h2 className="text-2xl font-semibold">
            {isRegister ? "Register" : "Login"}
          </h2>
          <p className="text-gray-500 text-sm">
            Web Development made easy!
          </p>
        </div>

        {/* Form */}
        <form className="space-y-4" onSubmit={submit}>
          {isRegister && (
            <div className="form-group ">
              <input
                type="text"
                className="form-control rounded-pill py-2 px-4  bg-gray-400 shadow-inner border-2"
                placeholder="First Name"
                autoFocus
                onChange={(e) => setFrom({ ...form, username: e.target.value })}

              />
            </div>
          )}

          <div className="form-group">
            <input
              type="email"
              className="form-control rounded-pill py-2 px-4 bg-gray-200 shadow-inner border-2"
              placeholder="Email"
              autoFocus
              onChange={(e) => setFrom({ ...form, email: e.target.value })}
            />
          </div>

          <div className="form-group">
            <input
              type="password"
              className="form-control rounded-pill py-2 px-4 bg-gray-200 shadow-inner border-2"
              placeholder="Password"
              onChange={(e) => setFrom({ ...form, password: e.target.value })}
            />
          </div>

          <button
            type="submit"
            className="w-full py-2 rounded-pill text-white font-semibold bg-cyan-500 shadow-md hover:bg-cyan-600 transition"
          >
            {isRegister ? "Register" : "Login"}
          </button>
        </form>

        {/* Footer */}
        <div className="text-center mt-4 text-sm">
          {isRegister ? (
            <>
              Already have an account?{" "}
              <button
                className="text-cyan-600 font-semibold"
                onClick={() => setIsRegister(false)}
              >
                Login
              </button>
            </>
          ) : (
            <>
              Don’t have an account?{" "}
              <button
                className="text-cyan-600 font-semibold"
                onClick={() => setIsRegister(true)}
              >
                Register
              </button>
            </>
          )}
        </div>
      </div>
    </div>
        </>
  );
}
