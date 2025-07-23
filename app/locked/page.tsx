'use client';
import { useState, useEffect } from 'react';

export default function LockedPage() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [passcode, setPasscode] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const isLoggedIn = localStorage.getItem('locked_logged_in');
      if (isLoggedIn === 'true') {
        setLoggedIn(true);
      }
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const res = await fetch('/api/validate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ passcode }),
    });
    const data = await res.json();
    if (data.valid) {
      setLoggedIn(true);
      if (typeof window !== 'undefined') {
        localStorage.setItem('locked_logged_in', 'true');
      }
    } else {
      setError('Incorrect passcode.');
    }
  };

  return (
    <>
      <main className="flex flex-col items-center justify-start min-h-[100vh] bg-black pt-24" style={{ minHeight: '100vh' }}>
        {!loggedIn ? (
          <form onSubmit={handleSubmit} className="flex flex-col items-center bg-zinc-900 p-8 rounded shadow">
            <h2 className="text-2xl font-bold mb-4 text-white">Enter Passcode</h2>
            <input
              type="password"
              value={passcode}
              onChange={e => setPasscode(e.target.value)}
              className="mb-4 px-4 py-2 rounded border border-zinc-700 bg-zinc-800 text-white focus:outline-none"
              placeholder="Passcode"
              autoFocus
            />
            <button
              type="submit"
              className="bg-gradient-to-r from-zinc-800 via-black to-zinc-900 text-white px-6 py-2 rounded shadow-lg hover:from-zinc-700 hover:to-black transition-all duration-200 border border-zinc-700"
              style={{ letterSpacing: '0.1em', fontWeight: 600 }}
            >
              Unlock
            </button>
            {error && <p className="text-red-500 mt-2">{error}</p>}
          </form>
        ) : (
          <div>
            <h2 className="text-2xl font-bold mb-4 text-white">🔓 Welcome to the Locked Page</h2>
            <p className="text-zinc-300">You have accessed a special area.</p>
          </div>
        )}
      </main>
    </>
  );
} 