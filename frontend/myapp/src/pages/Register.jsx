import { useState } from "react";
import API from "../api/axios";

export default function Register() {
  const [data, setData] = useState({
    name: "",
    email: "",
    password: ""
  });

  const submit = async () => {
    await API.post("/auth/register", data);
    alert("Registered successfully");
    location.href = "/login";
  };

  return (
    <div className="flex h-screen justify-center items-center bg-gray-950 text-white">
      <div className="bg-gray-900 p-6 rounded w-80">
        <h2 className="text-xl mb-4">Register</h2>

        <input
          placeholder="Name"
          className="w-full p-2 mb-2 bg-gray-800 rounded"
          onChange={(e) => setData({ ...data, name: e.target.value })}
        />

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
          className="bg-green-600 w-full p-2 rounded mt-2"
        >
          Register
        </button>

        <p
          className="text-sm mt-3 cursor-pointer text-blue-400"
          onClick={() => (location.href = "/login")}
        >
          Already have account? Login
        </p>
      </div>
    </div>
  );
}