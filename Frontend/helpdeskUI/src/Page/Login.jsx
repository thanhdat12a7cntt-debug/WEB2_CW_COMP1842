import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import toast from "react-hot-toast";

const Login = () => {

  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!username || !password) {
      toast.error("Please enter username and password");
      return;
    }

    setLoading(true);

    try {

      const res = await axios.post(
        "http://localhost:3000/api/auth/login",
        {
          Username: username,
          Password: password
        }
      );

      // lưu token
      localStorage.setItem("token", res.data.token);

      // lưu user info
      localStorage.setItem("user", JSON.stringify({
        id: res.data.id,
        username: res.data.username,
        role: res.data.role
      }));

      toast.success(`Welcome back ${res.data.username}!`);

      navigate("/");

    } catch (err) {

      toast.error(
        err.response?.data?.message || "Invalid username or password"
      );

    } finally {

      setLoading(false);

    }
  };

  return (

    <div className="min-h-screen flex items-center justify-center bg-gray-50">

      <div className="max-w-md w-full p-8 bg-white shadow-xl rounded-3xl">

        <h2 className="text-3xl font-bold text-center mb-6">
          Login
        </h2>

        <form onSubmit={handleLogin} className="space-y-4">

          <input
            type="text"
            placeholder="Username"
            className="input input-bordered w-full"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            className="input input-bordered w-full"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            type="submit"
            className="btn btn-secondary w-full text-lg"
            disabled={loading}
          >
            {loading ? "Logging in..." : "Login"}
          </button>

        </form>

        <p className="text-center mt-5 text-sm">
          Don't have an account?{" "}
          <Link to="/register" className="text-secondary font-bold">
            Register
          </Link>
        </p>

      </div>

    </div>

  );
};

export default Login;