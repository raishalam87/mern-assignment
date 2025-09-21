import React, {useState} from 'react';
import axios from 'axios';

export default function Login(){
  const [email,setEmail] = useState('');
  const [password,setPassword] = useState('');
  const [msg,setMsg] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    try{
      const res = await axios.post((process.env.REACT_APP_API_URL || 'http://localhost:5000') + '/api/auth/login', { email, password });
      setMsg('Login successful. Token saved to localStorage.');
      localStorage.setItem('token', res.data.token);
      setEmail(''); setPassword('');
    }catch(err){
      setMsg(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div>
      <h3>Login</h3>
      <form className="form" onSubmit={submit}>
        <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" type="email" required />
        <input value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" type="password" required />
        <button type="submit">Login</button>
      </form>
      {msg && <p className="note">{msg}</p>}
    </div>
  );
}
