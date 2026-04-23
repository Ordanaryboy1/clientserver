import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

export default function Login() {
  const [data, setData] = useState({ email: "", password: "" });
  const navigate = useNavigate();

  const submit = async () => {
    try {
      const res = await API.post("/auth/login", data);

      console.log("LOGIN RESPONSE:", res.data); 

      localStorage.setItem("token", res.data.token);

      console.log("TOKEN SAVED:", localStorage.getItem("token")); 

      navigate("/dashboard"); 
    } catch (err) {
      console.log(err);
      alert("Login failed");
    }
  };

  return (
    <div className="flex h-screen justify-center items-center bg-gray-950 text-white">
      <div className="bg-gray-900 p-6 rounded w-80">
        <h2 className="text-xl mb-4">Login</h2>

        <input
          placeholder="Email"
          className="w-full p-2 mb-2 bg-gray-800 rounded"
          onChange={(e) => setData({ ...data, email: e.target.value })}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full p-2 mb-2 bg-gray-800 rounded"
          onChange={(e) => setData({ ...data, password: e.target.value })}
        />

        <button
          onClick={submit}
          className="bg-blue-600 w-full p-2 rounded mt-2"
        >
          Login
        </button>
      </div>
    </div>
  );
}