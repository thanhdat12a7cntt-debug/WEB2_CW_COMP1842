import React from "react";
import { Routes, Route } from "react-router-dom";

import Home from "./Page/Home";
import Detail from "./Page/Detail";
import Create from "./Page/Create";
import Edit from "./Page/Edit";
import Quiz from "./Page/quiz";
import Login from "./Page/Login";
import Register from "./Page/Register";

const App = () => {

  return (

    <Routes>

      <Route path="/" element={<Home />} />

      <Route path="/detail/:id" element={<Detail />} />

      <Route path="/create" element={<Create />} />

      <Route path="/edit/:id" element={<Edit />} />

      <Route path="/quiz" element={<Quiz />} />

      <Route path="/login" element={<Login />} />

      <Route path="/register" element={<Register />} />

    </Routes>

  );

};

export default App;