import { create } from 'zustand';
import axios from 'axios';
import toast from 'react-hot-toast';
import { BASE_URL } from '../../utils/constant/constant';

interface AuthenticateServiceState {
  authLoading: boolean;
  loginResponse: any;
  socialResponse: any;
  verifyTokenData: any;
  socialCheckLoading: boolean;
  otpVerifyLoading: boolean;
  postAuthOtpApi: (payload: any) => Promise<any>;
  loginApi: (payload: any) => Promise<any>;
  resetAllAuthenticateServiceService: () => void;
}

export const authenticateService = create<AuthenticateServiceState>((set) => ({
  authLoading: false,
  loginResponse: {},
  socialResponse: {},
  verifyTokenData: {},
  socialCheckLoading: false,
  otpVerifyLoading: false,

  postAuthOtpApi: async (payload: any) => {
    set({ authLoading: true });
    try {
      const response = await axios.post(
        `${BASE_URL}/auth/otp`,
        payload
      );
      return response.data;
    } catch (error: any) {
      toast.error(error?.response?.data?.message || 'OTP verification failed');
      throw error;
    } finally {
      set({ authLoading: false });
    }
  },

  loginApi: async (payload) => {
    set({ authLoading: true });
    try {
      const response = await axios.post(
        `${BASE_URL}user/login`,
        payload
      );

      const res = response.data;
      if (res?.data?.token) {
        toast.success('Login successful');
        localStorage.setItem('token', res.data.token);
        localStorage.setItem('userName', res.data.name);
        localStorage.setItem('userId', res.data.userId);
        localStorage.setItem('role', res.data.role);
        localStorage.setItem('email', res.data.email);
        localStorage.setItem('instituteId', res.data.instituteId);
        localStorage.setItem('roleId', res.data.role_id);

        set({ loginResponse: res });
      } else {
        // const msg = res?.message?.trim();
        // if (msg) {
        // }
      }

      return res;
    } catch (error: any) {
      console.log(error);
      
      throw error;
    } finally {
      set({ authLoading: false });
    }
  },

  resetAllAuthenticateServiceService: () => {
    set((state: any) =>
      Object.keys(state).reduce((acc, key) => {
        acc[key] =
          typeof state[key] === 'function'
            ? state[key]
            : Array.isArray(state[key])
            ? []
            : typeof state[key] === 'boolean'
            ? false
            : typeof state[key] === 'object' && state[key] !== null
            ? {}
            : undefined;
        return acc;
      }, {} as any)
    );
  },
}));
