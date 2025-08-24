import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchChartData } from './analyticsSlice';
import Button from '../../components/UI/Button';
import Spinner from '../../components/UI/Spinner';
import BarChart from '../../components/charts/BarChart';
import LineChart from '../../components/charts/LineChart';
import PieChart from '../../components/charts/PieChart';
import ThreeDChart from '../../components/charts/ThreeDChart';

const AnalysisPage = () => {
  const dispatch = useDispatch();
  const { columns, fileId } = useSelector(state => state.upload);
  const { chartData, status, error } = useSelector(
    state => state.analytics
  );

  const [xAxis, setXAxis] = useState('');
  const [yAxis, setYAxis] = useState('');
  const [type, setType] = useState('bar');

  const handleAnalyze = e => {
    e.preventDefault();
    if (!fileId || !xAxis || !yAxis) return;
    dispatch(fetchChartData({ fileId, xAxis, yAxis, chartType: type }));
  };

  const renderChart = () => {
    if (!chartData) return null;
    const common = { data: chartData.data, options: chartData.options };

    switch (chartData.type) {
      case 'line':
        return <LineChart {...common} />;
      case 'pie':
        return <PieChart {...common} />;
      case '3d':
        return (
          <ThreeDChart
            data={chartData.rawValues}
            width={chartData.dimensions.width}
            height={chartData.dimensions.height}
            colors={chartData.colors}
          />
        );
      default:
        return <BarChart {...common} />;
    }
  };

  return (
    <div className="max-w-xl mx-auto mt-16 p-6 bg-white rounded-lg shadow">
      <h1 className="text-2xl font-semibold mb-4">Analyze Data</h1>

      <form onSubmit={handleAnalyze} className="space-y-4 mb-6">
        <div>
          <label className="block text-gray-700">X-Axis</label>
          <select
            required
            value={xAxis}
            onChange={e => setXAxis(e.target.value)}
            className="w-full mt-1 px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="">Select column</option>
            {columns.map(col => (
              <option key={col} value={col}>
                {col}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-gray-700">Y-Axis</label>
          <select
            required
            value={yAxis}
            onChange={e => setYAxis(e.target.value)}
            className="w-full mt-1 px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="">Select column</option>
            {columns.map(col => (
              <option key={col} value={col}>
                {col}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-gray-700">Chart Type</label>
          <select
            value={type}
            onChange={e => setType(e.target.value)}
            className="w-full mt-1 px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="bar">Bar</option>
            <option value="line">Line</option>
            <option value="pie">Pie</option>
            <option value="3d">3D Column</option>
          </select>
        </div>

        <Button type="submit" disabled={status === 'loading'}>
          {status === 'loading' ? <Spinner /> : 'Generate Chart'}
        </Button>
      </form>

      {error && <p className="text-red-600 mb-4">{error}</p>}

      <div>{renderChart()}</div>
    </div>
  );
};

export default AnalysisPage;
