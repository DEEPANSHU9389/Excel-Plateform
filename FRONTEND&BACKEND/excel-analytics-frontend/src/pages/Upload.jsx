import { useState } from 'react';
import useAuth from '../hooks/useAuth';
import useAxiosPrivate from '../hooks/useAxiosPrivate';

const Upload = () => {
  useAuth();
  const axiosPrivate = useAxiosPrivate();

  const [file, setFile] = useState(null);
  const [progress, setProgress] = useState(0);
  const [message, setMessage] = useState('');

  const handleFileChange = e => {
    setFile(e.target.files[0]);
    setProgress(0);
    setMessage('');
  };

  const handleUpload = async () => {
    if (!file) return;

    const form = new FormData();
    form.append('excel', file);

    try {
      const response = await axiosPrivate.post('/upload', form, {
        headers: { 'Content-Type': 'multipart/form-data' },
        onUploadProgress: evt => {
          setProgress(Math.round((evt.loaded / evt.total) * 100));
        },
      });
      setMessage(response.data.message || 'Upload successful');
    } catch (err) {
      setMessage(err.response?.data?.message || 'Upload failed');
    }
  };

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold">Upload Excel File</h1>

      <input
        type="file"
        accept=".xlsx, .xls"
        onChange={handleFileChange}
        className="block mb-4"
      />

      {file && (
        <button
          onClick={handleUpload}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
        >
          Upload
        </button>
      )}

      {progress > 0 && (
        <div className="w-full bg-gray-200 rounded mt-4">
          <div
            className="bg-green-500 text-xs text-white text-center rounded h-4"
            style={{ width: `${progress}%` }}
          >
            {progress}%
          </div>
        </div>
      )}

      {message && <p className="mt-4">{message}</p>}
    </div>
  );
};

export default Upload;
