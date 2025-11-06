import React from 'react';
import { Link } from 'react-router-dom';

export default function Navbar(){
  return (
    <nav style={{background:'#0f172a', color:'#fff', padding:'12px 20px'}}>
      <div style={{maxWidth:880, margin:'0 auto', display:'flex', justifyContent:'space-between', alignItems:'center'}}>
        <Link to="/" style={{color:'#fff', fontWeight:700}}>ExamPortal</Link>
        <div style={{display:'flex', gap:12}}>
          <Link to="/login" style={{color:'#cbd5e1'}}>Login</Link>
          <Link to="/register" style={{color:'#cbd5e1'}}>Register</Link>
        </div>
      </div>
    </nav>
  );
}
