import React, { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { ArrowLeft, Edit, Tag, Calendar } from "lucide-react";
import toast from "react-hot-toast";

const Detail = () => {

  const { id } = useParams();
  const navigate = useNavigate();

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user") || "null");

  useEffect(()=>{

    const fetchDetail = async()=>{

      try{

        const res = await axios.get(
          `http://localhost:3000/api/help/${id}`,
          {
            headers:{ Authorization:`Bearer ${token}` }
          }
        );

        setData(res.data);

      }catch{

        toast.error("Cannot load data");

      }finally{

        setLoading(false);

      }

    };

    fetchDetail();

  },[id]);

  if(loading) return <div className="text-center mt-20">Loading...</div>;
  if(!data) return <div className="text-center mt-20">Not found</div>;

  return (

    <div className="max-w-4xl mx-auto p-6 bg-white shadow-xl rounded-xl mt-10">

      <div className="flex justify-between mb-6">

        <button onClick={()=>navigate(-1)} className="btn btn-ghost">
          <ArrowLeft size={18}/> Back
        </button>

        {user?.role === "admin" && (
          <Link to={`/edit/${data._id}`} className="btn btn-info">
            <Edit size={16}/> Edit
          </Link>
        )}

      </div>

      <h1 className="text-3xl font-bold">{data.Key}</h1>

      <div className="flex gap-4 mt-2 text-gray-500 text-sm">

        <span className="flex gap-1">
          <Tag size={14}/> {data.Category}
        </span>

        <span className="flex gap-1">
          <Calendar size={14}/> {new Date(data.createdAt).toLocaleDateString()}
        </span>

      </div>

      <div className="mt-6 p-5 bg-gray-50 rounded-lg">

        <h3 className="font-bold mb-2">Standard Response</h3>

        <p className="whitespace-pre-wrap">
          {data.Value}
        </p>

      </div>

    </div>

  );
};

export default Detail;