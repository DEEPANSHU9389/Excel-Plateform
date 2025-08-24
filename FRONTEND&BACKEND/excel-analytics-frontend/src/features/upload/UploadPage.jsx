import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { uploadFile } from './uploadSlice';
import { useNavigate } from 'react-router-dom';
import Button from '../../components/UI/Button';
import Spinner from '../../components/UI/Spinner';

const UploadPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { fileId, status, error } = useSelector(state => state.upload);

  const [file, setFile] = useState(null);

  const handleFileChange = e => {
    setFile(e.target.files[0]);
  };

  const handleUpload = () => {
    if (!file) return;
    const formData = new FormData();
    formData.append('file', file);
    dispatch(uploadFile(formData));
  };

  useEffect(() => {
    if (status === 'succeeded') {
      navigate('/analysis');
    }
  }, [status, navigate]);

  return (
    <div className="max-w-lg mx-auto mt-16 p-6 bg-white rounded-lg shadow">
      <h1 className="text-2xl font-semibold mb-4">Upload Excel File</h1>
      {error && <p className="text-red-600 mb-2">{error}</p>}
      <input
        type="file"
        accept=".xls,.xlsx"
        onChange={handleFileChange}
        className="block mb-4"
      />
      <Button onClick={handleUpload} disabled={!file || status === 'loading'}>
        {status === 'loading' ? <Spinner /> : 'Upload'}
      </Button>
    </div>
  );
};

export default UploadPage;
