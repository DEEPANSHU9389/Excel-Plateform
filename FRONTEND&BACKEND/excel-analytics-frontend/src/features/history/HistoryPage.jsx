import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchHistory } from './historySlice';
import Spinner from '../../components/UI/Spinner';
import { Link } from 'react-router-dom';

const HistoryPage = () => {
  const dispatch = useDispatch();
  const { items, status, error } = useSelector(state => state.history);

  useEffect(() => {
    dispatch(fetchHistory());
  }, [dispatch]);

  if (status === 'loading') {
    return <Spinner />;
  }

  if (error) {
    return <p className="text-red-600">{error}</p>;
  }

  return (
    <div className="overflow-x-auto mt-16 mx-auto max-w-4xl">
      <h1 className="text-2xl font-semibold mb-4">Upload History</h1>
      <table className="min-w-full bg-white rounded-lg shadow">
        <thead className="bg-gray-100">
          <tr>
            <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">
              File Name
            </th>
            <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">
              Uploaded At
            </th>
            <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">
              Action
            </th>
          </tr>
        </thead>
        <tbody>
          {items.map(record => (
            <tr key={record.id} className="border-b">
              <td className="px-6 py-4 text-sm text-gray-600">
                {record.fileName}
              </td>
              <td className="px-6 py-4 text-sm text-gray-600">
                {new Date(record.uploadedAt).toLocaleString()}
              </td>
              <td className="px-6 py-4">
                <Link
                  to={`/history/${record.id}`}
                  className="text-indigo-600 hover:underline"
                >
                  View
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default HistoryPage;
