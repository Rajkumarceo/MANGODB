'use client';
import React, { useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useRouter } from 'next/navigation';
import { Heading, Subheading, Text } from '../../components/ui/Typography';
import Link from 'next/link';

export default function AdminDashboard() {
  const { user, loading, logout } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    }
  }, [user, loading, router]);

  if (loading || !user) {
    return (
      <div className="min-h-screen w-full flex items-center justify-center bg-black">
        <Text>Loading Dashboard...</Text>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full bg-black p-10">
      <div className="glass-panel p-10 max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-8 border-b border-white/10 pb-4">
          <div>
            <Heading className="text-[var(--color-titan-gold)]">Command Center</Heading>
            <Subheading>Welcome back, {user.username}</Subheading>
          </div>
          <button 
            onClick={() => {
              logout();
              router.push('/');
            }}
            className="px-4 py-2 bg-red-500/20 text-red-500 hover:bg-red-500/30 rounded transition-colors"
          >
            Logout
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 bg-white/5 border border-white/10 rounded">
            <h3 className="text-xl font-bold text-white mb-2">Profile Details</h3>
            <p className="text-gray-400"><strong>Email:</strong> {user.email}</p>
            <p className="text-gray-400"><strong>Role:</strong> {user.role.toUpperCase()}</p>
          </div>
          
          <div className="p-6 bg-white/5 border border-white/10 rounded flex flex-col justify-center items-center text-center">
            <h3 className="text-xl font-bold text-white mb-2">Content Management</h3>
            <p className="text-gray-400 text-sm mb-4">Manage the 3D models and textual content shown on the front page.</p>
            <button className="px-4 py-2 bg-[var(--color-titan-gold)] text-black font-bold rounded opacity-50 cursor-not-allowed">
              Coming Soon
            </button>
          </div>
        </div>

        <div className="mt-8 text-center">
          <Link href="/" className="text-gray-400 hover:text-white transition-colors">
            ← Return to Homepage
          </Link>
        </div>
      </div>
    </div>
  );
}
