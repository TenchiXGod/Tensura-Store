import React, { useEffect, useState } from 'react';
import { supabase } from '../lib/supabaseClient';

export default function AdminPage() {
  const [stats, setStats] = useState({ users: 0, files: 0, downloads: 0 });

  useEffect(() => {
    (async () => {
      // Use simple aggregate queries (could be replaced with RPC)
      const [{ count: usersCount }, { count: filesCount }, { count: downloadsCount }] = await Promise.all([
        supabase.from('users').select('*', { count: 'exact', head: true }),
        supabase.from('files').select('*', { count: 'exact', head: true }),
        supabase.from('downloads').select('*', { count: 'exact', head: true })
      ]);
      setStats({ users: Number(usersCount), files: Number(filesCount), downloads: Number(downloadsCount) });
    })();
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Admin Dashboard</h1>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 border rounded">Total users: {stats.users}</div>
        <div className="p-4 border rounded">Total files: {stats.files}</div>
        <div className="p-4 border rounded">Total downloads: {stats.downloads}</div>
      </div>
    </div>
  );
}
