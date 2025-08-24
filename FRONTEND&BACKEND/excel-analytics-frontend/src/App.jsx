// src/App.jsx

import React, { Suspense, lazy } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

// Explicit relative imports with .jsx extensions
import Layout from './components/Layout.js';
import Login  from './pages/Login.jsx';

const Dashboard  = lazy(() => import('./pages/Dashboard.jsx'));
const Analytics  = lazy(() => import('./pages/Analytics.jsx'));
const Upload     = lazy(() => import('./pages/Upload.jsx'));
const AdminPanel = lazy(() => import('./pages/AdminPanel.jsx'));
const NotFound   = lazy(() => import('./pages/NotFound.jsx'));

function PrivateRoute({ children }) {
  const user = useSelector((state) => state.auth.user);
  return user ? children : <Navigate to="/login" replace />;
}

export default function App() {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center h-screen">
          <span className="text-lg text-gray-500">Loading…</span>
        </div>
      }
    >
      <Routes>
        {/* Public route */}
        <Route path="login" element={<Login />} />

        {/* Protected routes inside Layout */}
        <Route
          path="/"
          element={
            <PrivateRoute>
              <Layout />
            </PrivateRoute>
          }
        >
          <Route index         element={<Dashboard />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="upload"    element={<Upload />} />
          <Route path="admin"     element={<AdminPanel />} />
        </Route>

        {/* Fallback 404 */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  );
}
