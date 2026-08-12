import React, { useState, useEffect } from 'react';
import axios from 'axios';
import HelpList from '../Component/HelpList';

const API_URL = '/api/help';

const Home = () => {
  const [helps, setHelps] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const response = await axios.get(API_URL);
        setHelps(response.data);
      } catch (error) {
        console.error("Fail to fetch Data", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleEdit = async (id, updateKey, updateValue, updateCategory) => {
    if (!updateKey || !updateValue || !updateCategory) return;

    setLoading(true);
    try {
      const response = await axios.put(`${API_URL}/${id}`, {
        Key: updateKey,
        Value: updateValue,
        Category: updateCategory,
      });

      const updatedHelp = helps.map((help) =>
        help._id === id ? response.data : help
      );
      setHelps(updatedHelp);

      alert('Successfully Updated');
    } catch (error) {
      console.error("Update Error:", error);
      alert('Update Failed');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are You Sure To Delete This One?')) return;

    setLoading(true);
    try {
      await axios.delete(`${API_URL}/${id}`);

      const deleteHelp = helps.filter((help) => help._id !== id);
      setHelps(deleteHelp);

      alert('Successfully Deleted');
    } catch (error) {
      console.error("Error During Delete:", error);
      alert('Failed to Delete');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        minHeight: "100vh",
        padding: "20px",
      }}
    >
      <h1>Help List</h1>
      <p>Welcome to List</p>

      <HelpList
        helps={helps}
        loading={loading}
        handleEdit={handleEdit}
        handleDelete={handleDelete}
      />
    </div>
  );
};

export default Home;