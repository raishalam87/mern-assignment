import React, {useState} from 'react';
import axios from 'axios';

export default function Register(){
  const [name,setName] = useState('');
  const [email,setEmail] = useState('');
  const [password,setPassword] = useState('');
  const [msg,setMsg] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    try{
      const res = await axios.post((process.env.REACT_APP_API_URL || 'http://localhost:5000') + '/api/auth/register', { name, email, password });
      setMsg('Registered successfully. You can now login.');
      setName(''); setEmail(''); setPassword('');
    }catch(err){
      setMsg(err.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div>
      <h3>Register</h3>
      <form className="form" onSubmit={submit}>
        <input value={name} onChange={e=>setName(e.target.value)} placeholder="Full name" required />
        <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" type="email" required />
        <input value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" type="password" required />
        <button type="submit">Register</button>
      </form>
      {msg && <p className="note">{msg}</p>}
    </div>
  );
}
