'use client';
import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useRouter } from 'next/navigation';
import { Heading, Subheading, Text } from '../../components/ui/Typography';
import Link from 'next/link';

export default function Register() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { register } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await register(username, email, password);
      router.push('/admin');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-black">
      <div className="glass-panel p-10 max-w-md w-full">
        <Heading className="text-center text-[var(--color-titan-gold)] mb-2">Register</Heading>
        <Subheading className="text-center mb-8">Join Digital HQ</Subheading>

        {error && <p className="text-red-500 text-center mb-4">{error}</p>}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input 
            type="text" 
            placeholder="Username" 
            className="p-3 bg-white/5 border border-white/10 rounded text-white focus:outline-none focus:border-[var(--color-titan-gold)]"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
          <input 
            type="email" 
            placeholder="Email Address" 
            className="p-3 bg-white/5 border border-white/10 rounded text-white focus:outline-none focus:border-[var(--color-titan-gold)]"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input 
            type="password" 
            placeholder="Password" 
            className="p-3 bg-white/5 border border-white/10 rounded text-white focus:outline-none focus:border-[var(--color-titan-gold)]"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          
          <button type="submit" className="mt-4 p-3 bg-[var(--color-titan-gold)] text-black font-bold rounded hover:opacity-90 transition-opacity">
            Create Account
          </button>
        </form>

        <Text className="text-center mt-6 text-sm">
          Already have an account? <Link href="/login" className="text-[var(--color-titan-gold)] hover:underline">Log in</Link>
        </Text>
      </div>
    </div>
  );
}
