import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  signInWithEmailAndPassword,
} from "firebase/auth";

import { auth } from "./firebase/firebase";

function Login() {

  const [email,setEmail]=useState("")
  const [password,setPassword]=useState("")

  const navigate=useNavigate();

  const loginUser=async()=>{
    try {

      await signInWithEmailAndPassword(
        auth,
        email,
        password
      )

      navigate("/chat")

    } catch (error) {
      alert("Email yoki password noto'g'ri")
    }
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">

      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl p-8">

        <div className="flex flex-col items-center mb-8">

          <div className="w-20 h-20 rounded-full bg-black text-white flex items-center justify-center text-3xl font-bold mb-4">
            💬
          </div>

          <h1 className="text-3xl font-bold text-gray-800">
            Welcome Back
          </h1>

          <p className="text-gray-500 mt-2 text-center">
            Login to continue chatting
          </p>

        </div>

        <div className="flex flex-col gap-5">

          <div>
            <label className="text-sm text-gray-600 mb-2 block">
              Email
            </label>

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:border-black transition"
            />
          </div>

          <div>
            <label className="text-sm text-gray-600 mb-2 block">
              Password
            </label>

            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:border-black transition"
            />
          </div>

          <button
            onClick={loginUser}
            className="bg-black text-white py-3 rounded-xl hover:opacity-90 transition font-semibold text-lg"
          >
            Login
          </button>

        </div>

      </div>

    </div>
  );
}

export default Login;