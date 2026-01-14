import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { signUp } from '../services/auth';

export default function Register() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await signUp(email, password);
      if (res.error) throw res.error;
      // Supabase signs up and sends confirmation. Redirect to login for simplicity.
      alert('Account created. Please check your email.');
      navigate('/login');
    } catch (err: any) {
      alert(err.message || 'Registration failed');
    }
  };

  return (
    <div className="max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-4">Register</h1>
      <form onSubmit={onSubmit} className="space-y-4">
        <input value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" className="w-full p-2 rounded border" />
        <input value={password} onChange={e => setPassword(e.target.value)} placeholder="Password" type="password" className="w-full p-2 rounded border" />
        <button type="submit" className="px-4 py-2 bg-green-600 rounded text-white">Register</button>
      </form>
    </div>
  );
}
