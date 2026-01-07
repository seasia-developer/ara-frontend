import axios from 'axios';
import { BASE_URL } from '../constant/constant';
import { getUserdetails } from '../userUtils/userUtils';

const createAxiosInstance = () => {
  const baseUrl = BASE_URL;
    const loginPath = import.meta.env.VITE_APP_LOGIN_PATH;

  const axiosInstance = axios.create({
    baseURL: baseUrl,
  });

  // Add a request interceptor
  axiosInstance.interceptors.request.use(
    (config) => {
      const { token } = getUserdetails();

      const parsedAuthToken: string | null = token ? token : null;

      config.headers['Authorization'] = `Bearer ${parsedAuthToken}`;

      return config;
    },
    (error) => {
      return Promise.reject(error);
    }
  );

  // Add a response interceptor
  axiosInstance.interceptors.response.use(
    (response) => {
      return response;
    },
    (error) => {
      const status = error?.response?.status;

      if (status === 401) {
        // Clear token or session data if needed
        localStorage.clear(); // Optional: cleanup
        
        const currentPath = window.location.pathname;
       
         if (currentPath !== loginPath) {
          localStorage.clear();
          window.location.href = loginPath;
        }
        
        return Promise.reject(error); // Prevent further promise handling
      }

      if (status === 500 || status === 408 || status === 404) {
        return error?.response;
      }

      return Promise.reject(error);
    }
  );

  return axiosInstance;
};

export const baseAPI = createAxiosInstance();
