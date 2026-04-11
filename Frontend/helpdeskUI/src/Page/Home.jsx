import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { Trash2, Edit, Loader2, Search, Copy, GraduationCap, Plus, Eye } from "lucide-react";
import toast from "react-hot-toast";
import Navbar from "../Components/Navbar";

const Home = () => {

  const [helps, setHelps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user") || "null");
  const token = localStorage.getItem("token");

  const isAdmin = user?.role === "admin";

  useEffect(() => {

    if (!token) {
      navigate("/login");
      return;
    }

    fetchHelps();

  }, []);

  const fetchHelps = async () => {

    try {

      const res = await axios.get(
        "http://localhost:3000/api/help",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setHelps(res.data);

    } catch (err) {

      if (err.response?.status === 401 || err.response?.status === 403) {

        toast.error("Session expired. Please login again.");

        localStorage.removeItem("token");
        localStorage.removeItem("user");

        navigate("/login");

      } else {

        toast.error("Cannot connect to server");

      }

    } finally {

      setLoading(false);

    }

  };

  const handleDelete = async (id) => {

    const item = helps.find((help) => help._id === id);
    if (!window.confirm(`Are you sure you want to delete ${item.Key}?`)) return;

    try {

      await axios.delete(
        `http://localhost:3000/api/help/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      toast.success("Deleted successfully");

      fetchHelps();

    } catch (err) {

      toast.error("You do not have permission to delete");

    }

  };

  const copyToClipboard = (text) => {

    navigator.clipboard.writeText(text);

    toast.success("Copied!");

  };

  const filteredHelps = helps.filter(item =>
    item.Key?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.Category?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50">

      <Navbar />

      <main className="max-w-7xl mx-auto p-6">

        {/* HEADER */}
        <div className="flex justify-between items-center mb-8">

          <div>
            <h1 className="text-3xl font-bold">Helpdesk Library</h1>
            <p className="text-gray-500 text-sm">
              Manage helpdesk responses
            </p>
          </div>

          <div className="flex gap-3">

       <Link to="/quiz" className="btn btn-secondary gap-2">
      Training Quiz
        </Link>
            {isAdmin && (
              <Link
                to="/create"
                className="btn btn-primary gap-2"
              >
                <Plus size={18} />
                New Help
              </Link>
            )}

          </div>

        </div>

        {/* SEARCH */}
        <div className="mb-6">

          <input
            type="text"
            placeholder="Search by Key or Category..."
            className="input input-bordered w-full"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

        </div>

        {loading ? (

          <div className="flex justify-center mt-20">
            <Loader2 className="animate-spin" size={40} />
          </div>

        ) : (

          <div className="bg-white shadow rounded-xl overflow-hidden">

            <table className="table w-full">

              <thead>
                <tr>
                  <th>Key</th>
                  <th>Value</th>
                  <th>Category</th>
                  <th className="text-center">Action</th>
                </tr>
              </thead>

              <tbody>

                {filteredHelps.map((item) => (

                  <tr key={item._id}>

                    <td className="font-bold">{item.Key}</td>

                    <td>

                      <div className="flex gap-2 items-start">

                        <span className="line-clamp-2">
                          {item.Value}
                        </span>

                        <button
                          onClick={() => copyToClipboard(item.Value)}
                          className="btn btn-xs"
                        >
                          <Copy size={14} />
                        </button>

                      </div>

                    </td>

                    <td>{item.Category}</td>

                    <td>

                      <div className="flex justify-center gap-2">

                        <Link
                          to={`/detail/${item._id}`}
                          className="btn btn-sm btn-success"
                        >
                          <Eye size={16} />
                        </Link>

                        {isAdmin && (
                          <>
                            <Link
                              to={`/edit/${item._id}`}
                              className="btn btn-sm btn-info"
                            >
                              <Edit size={16} />
                            </Link>

                            <button
                              onClick={() => handleDelete(item._id)}
                              className="btn btn-sm btn-error"
                            >
                              <Trash2 size={16} />
                            </button>
                          </>
                        )}

                      </div>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        )}

      </main>

    </div>
  );

};

export default Home;