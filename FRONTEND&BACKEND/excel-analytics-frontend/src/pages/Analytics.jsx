import { useEffect, useState } from 'react';
import { Bar, Line } from 'react-chartjs-2';
import useAuth from '../hooks/useAuth';
import useAxiosPrivate from '../hooks/useAxiosPrivate';
import useChartConfig from '../hooks/useChartConfig';

const Analytics = () => {
  useAuth();
  const axiosPrivate = useAxiosPrivate();

  const [raw, setRaw] = useState({ labels: [], datasets: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchChartData = async () => {
      try {
        const { data } = await axiosPrivate.get('/analytics/chart-data');
        setRaw({
          labels: data.labels,
          datasets: [
            { label: 'Revenue', data: data.revenue },
            { label: 'Cost', data: data.cost },
          ],
        });
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchChartData();
  }, [axiosPrivate]);

  const { data, options } = useChartConfig({
    labels: raw.labels,
    datasets: raw.datasets,
    title: 'Monthly P&L Overview',
  });

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <p>Loading analytics...</p>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-8">
      <h1 className="text-3xl font-bold">Analytics</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 h-[400px]">
        <div className="bg-white p-4 rounded shadow">
          <Bar data={data} options={options} />
        </div>
        <div className="bg-white p-4 rounded shadow">
          <Line data={data} options={options} />
        </div>
      </div>
    </div>
  );
};

export default Analytics;
