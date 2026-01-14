import React, { useEffect, useState } from 'react';
import { listFiles } from '../services/files';

export default function Dashboard() {
  const [files, setFiles] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const data = await listFiles({ limit: 12 });
        setFiles(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Browse Files</h1>
      {loading ? <div>Loading...</div> : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {files.map(f => (
            <div key={f.id} className="p-4 border rounded bg-white dark:bg-gray-800">
              <div className="font-semibold">{f.name}</div>
              <div className="text-sm text-gray-500">{f.category}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
