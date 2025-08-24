import { useEffect, useState } from 'react';
import useAuth from '../hooks/useAuth';
import useAxiosPrivate from '../hooks/useAxiosPrivate';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  useAuth();
  const axiosPrivate = useAxiosPrivate();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const { data } = await axiosPrivate.get('/analytics/summary');
        setStats(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, [axiosPrivate]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <p>Loading dashboard...</p>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-4 bg-white rounded shadow">
          <h2 className="text-xl">Total Uploads</h2>
          <p className="text-4xl font-semibold">{stats.uploadCount}</p>
        </div>
        <div className="p-4 bg-white rounded shadow">
          <h2 className="text-xl">Processed Rows</h2>
          <p className="text-4xl font-semibold">{stats.rowCount}</p>
        </div>
        <div className="p-4 bg-white rounded shadow">
          <h2 className="text-xl">Active Charts</h2>
          <p className="text-4xl font-semibold">{stats.chartCount}</p>
        </div>
      </div>

      <Link
        to="/analytics"
        className="inline-block mt-6 bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition"
      >
        View Analytics
      </Link>
    </div>
  );
};

export default Dashboard;
