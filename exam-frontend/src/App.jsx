import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Login from '../pages/Login';
import Register from '../pages/Register';
import ExamList from '../pages/ExamList';
import TakeExam from '../pages/TakeExam';
import Navbar from '../components/Navbar';

export default function App(){
  return (
    <>
      <Navbar />
      <div className="container">
        <Routes>
          <Route path="/" element={<ExamList />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/exam/:id" element={<TakeExam />} />
        </Routes>
      </div>
    </>
  );
}
