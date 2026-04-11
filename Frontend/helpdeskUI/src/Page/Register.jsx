import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import toast from "react-hot-toast";

const Register = () => {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    Username: "",
    Password: "",
    role: "user"
  });

  const [loading, setLoading] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();

    if (!formData.Username || !formData.Password) {
      toast.error("Please fill all fields");
      return;
    }

    setLoading(true);

    try {

      await axios.post(
        "http://localhost:3000/api/auth/register",
        formData
      );

      toast.success("Account created successfully!");

      setFormData({
        Username: "",
        Password: "",
        role: "user"
      });

      navigate("/login");

    } catch (err) {

      toast.error(
        err.response?.data?.message || "Register failed!"
      );

    } finally {

      setLoading(false);

    }
  };

  return (

    <div className="min-h-screen flex items-center justify-center bg-gray-100">

      <div className="max-w-md w-full p-8 bg-white shadow-xl rounded-2xl">

        <h2 className="text-3xl font-bold text-center mb-6">
          Create Account
        </h2>

        <form onSubmit={handleRegister} className="space-y-4">

          <input
            type="text"
            placeholder="Username"
            className="input input-bordered w-full"
            value={formData.Username}
            onChange={(e) =>
              setFormData({
                ...formData,
                Username: e.target.value
              })
            }
          />

          <input
            type="password"
            placeholder="Password"
            className="input input-bordered w-full"
            value={formData.Password}
            onChange={(e) =>
              setFormData({
                ...formData,
                Password: e.target.value
              })
            }
          />

          <select
            className="select select-bordered w-full"
            value={formData.role}
            onChange={(e) =>
              setFormData({
                ...formData,
                role: e.target.value
              })
            }
          >
            <option value="user">Staff</option>
            <option value="admin">Manager</option>
          </select>

          <button
            type="submit"
            className="btn btn-primary w-full"
            disabled={loading}
          >
            {loading ? "Creating..." : "Create Account"}
          </button>

        </form>

        <p className="text-center mt-5 text-sm">
          Already have an account?{" "}
          <Link to="/login" className="text-primary font-bold">
            Login
          </Link>
        </p>

      </div>

    </div>

  );
};

export default Register;