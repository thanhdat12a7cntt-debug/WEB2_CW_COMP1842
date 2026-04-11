import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { PlusCircle, ArrowLeft, Tag } from "lucide-react";

const Create = () => {

  const navigate = useNavigate();

  const [key, setKey] = useState("");
  const [value, setValue] = useState("");
  const [category, setCategory] = useState("General");

  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user") || "null");

  if (user?.role !== "admin") {
    navigate("/");
  }

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {

      await axios.post(
        "http://localhost:3000/api/help",
        {
          Key: key,
          Value: value,
          Category: category
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      toast.success("Created successfully!");
      navigate("/");

    } catch (err) {

      toast.error(err.response?.data?.message || "Create failed");

    }
  };

  return (
    <div className="max-w-lg mx-auto mt-10 p-8 bg-white shadow-xl rounded-xl">

      <div className="flex items-center gap-2 mb-6">
        <button onClick={() => navigate(-1)} className="btn btn-ghost">
          <ArrowLeft size={18}/>
        </button>
        <h2 className="text-2xl font-bold">Create New Help</h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">

        <input
          type="text"
          placeholder="Issue Code"
          className="input input-bordered w-full"
          value={key}
          onChange={(e)=>setKey(e.target.value)}
          required
        />

        <select
          className="select select-bordered w-full"
          value={category}
          onChange={(e)=>setCategory(e.target.value)}
        >
          <option value="General">General</option>
          <option value="IT">IT</option>
          <option value="Billing">Billing</option>
          <option value="HR">HR</option>
          <option value="Facilities">Facilities</option>
        </select>

        <textarea
          className="textarea textarea-bordered w-full h-32"
          placeholder="Standard response..."
          value={value}
          onChange={(e)=>setValue(e.target.value)}
          required
        />

        <button className="btn btn-primary w-full">
          <PlusCircle size={18}/> Create
        </button>

      </form>
    </div>
  );
};

export default Create;