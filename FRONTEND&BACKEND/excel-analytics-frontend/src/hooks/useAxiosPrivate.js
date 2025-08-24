import { useEffect } from 'react';
import axios from 'axios';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../features/auth/authSlice';

/**
 * Returns an Axios instance that:
 *  - Injects the Bearer token into request headers
 *  - Logs out the user on 401 responses
 */
const useAxiosPrivate = () => {
  const dispatch = useDispatch();
  const token = useSelector(state => state.auth.token);

  // create instance once
  const axiosPrivate = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
    withCredentials: true,
    headers: { 'Content-Type': 'application/json' },
  });

  useEffect(() => {
    const reqInterceptor = axiosPrivate.interceptors.request.use(
      config => {
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      error => Promise.reject(error)
    );

    const resInterceptor = axiosPrivate.interceptors.response.use(
      response => response,
      error => {
        if (error.response?.status === 401) {
          // token expired or invalid
          dispatch(logout());
        }
        return Promise.reject(error);
      }
    );

    return () => {
      axiosPrivate.interceptors.request.eject(reqInterceptor);
      axiosPrivate.interceptors.response.eject(resInterceptor);
    };
  }, [token, dispatch]);

  return axiosPrivate;
};

export default useAxiosPrivate;
