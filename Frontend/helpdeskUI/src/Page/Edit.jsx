import React,{useEffect,useState} from "react";
import {useParams,useNavigate} from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import {Save,ArrowLeft,Loader2} from "lucide-react";

const Edit = ()=>{

  const {id}=useParams();
  const navigate=useNavigate();

  const [formData,setFormData]=useState({
    Key:"",
    Value:"",
    Category:"General"
  });

  const [loading,setLoading]=useState(true);

  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user") || "null");

  if(user?.role !== "admin"){
    navigate("/");
  }

  useEffect(()=>{

    const fetchData = async()=>{

      try{

        const res = await axios.get(
          `http://localhost:3000/api/help/${id}`,
          {
            headers:{ Authorization:`Bearer ${token}` }
          }
        );

        setFormData(res.data);

      }catch{

        toast.error("Cannot load data");

      }finally{

        setLoading(false);

      }

    };

    fetchData();

  },[id]);

  const handleUpdate = async(e)=>{

    e.preventDefault();

    try{

      await axios.put(
        `http://localhost:3000/api/help/${id}`,
        formData,
        {
          headers:{ Authorization:`Bearer ${token}` }
        }
      );

      toast.success("Updated successfully");

      navigate("/");

    }catch{

      toast.error("Update failed");

    }

  };

  if(loading) return (
    <div className="flex justify-center mt-20">
      <Loader2 className="animate-spin" size={40}/>
    </div>
  );

  return (

    <div className="max-w-2xl mx-auto p-6 bg-white shadow-xl rounded-xl mt-10">

      <div className="flex items-center gap-2 mb-6">

        <button onClick={()=>navigate(-1)} className="btn btn-ghost">
          <ArrowLeft size={18}/>
        </button>

        <h2 className="text-2xl font-bold">Edit Help</h2>

      </div>

      <form onSubmit={handleUpdate} className="space-y-4">

        <input
          type="text"
          className="input input-bordered w-full"
          value={formData.Key}
          onChange={(e)=>setFormData({...formData,Key:e.target.value})}
        />

        <select
          className="select select-bordered w-full"
          value={formData.Category}
          onChange={(e)=>setFormData({...formData,Category:e.target.value})}
        >
          <option value="General">General</option>
          <option value="IT">IT</option>
          <option value="Billing">Billing</option>
          <option value="HR">HR</option>
          <option value="Facilities">Facilities</option>
        </select>

        <textarea
          className="textarea textarea-bordered h-32 w-full"
          value={formData.Value}
          onChange={(e)=>setFormData({...formData,Value:e.target.value})}
        />

        <button className="btn btn-primary w-full">
          <Save size={18}/> Save Changes
        </button>

      </form>

    </div>

  );

};

export default Edit;