import { useEffect, useState } from 'react';
import { getGroups, type Group } from './api/groups';
import GroupCard from './components/GroupCard';

export default function App() {
  const [groups, setGroups] = useState<Group[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getGroups()
      .then((data) => {
        setGroups(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-blue-600 text-white px-4 py-3">
        <a href="#" className="text-lg font-semibold">
          沸点传送门
        </a>
      </nav>
      <div className="max-w-7xl mx-auto px-4 py-2">
        {loading && <p className="text-center mt-8 text-gray-500">加载中...</p>}
        {error && (
          <p className="text-center mt-8 text-red-500">加载失败：{error}</p>
        )}
        <div className="flex flex-wrap -mx-2">
          {groups.map((group) => (
            <GroupCard key={group.gid + group.name} group={group} />
          ))}
        </div>
      </div>
    </div>
  );
}
