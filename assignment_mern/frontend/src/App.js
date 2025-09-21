import React from 'react';
import Login from './components/Login';
import Register from './components/Register';

export default function App(){
  return (
    <div className="container">
      <h1>MERN Assignment - Auth</h1>
      <p className="note">Use register first, then login. Backend uses MongoDB (see backend/.env.example)</p>
      <div style={{display:'flex', gap:20}}>
        <div style={{flex:1}}>
          <Register />
        </div>
        <div style={{flex:1}}>
          <Login />
        </div>
      </div>
    </div>
  );
}
