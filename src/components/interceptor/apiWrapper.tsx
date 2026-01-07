// import toast from 'react-hot-toast';
// import { baseAPI } from '../../utils/common/interceptorApi';
// import { getToast } from '../toastify/Toastify';
// // import { getToast } from '../toastify/Toastify';

// // Helper function for async/await with try-catch
// export const apiWrapper = async ({
//   url,
//   method = 'GET',
//   payloadData,
//   config = {},
//   set,
//   setData,
//   loadingKey,
//   // type = false,
//   payloadSignal,
// }: any) => {
//   try {
//     set({ [loadingKey]: true });

//     const isMultipart = payloadData instanceof FormData;
//     const isBlob = config?.responseType === 'blob';

//     const axiosConfig = {
//       url,
//       method,
//       ...(method === 'GET' || method === 'DELETE'
//         ? { params: payloadData }
//         : { data: payloadData }),
//       ...config,
//       ...(isMultipart
//         ? {
//             headers: {
//               'Content-Type': 'multipart/form-data',
//               ...config.headers,
//             },
//           }
//         : {}),
//       ...(payloadSignal ? payloadSignal : {}),
//     };

//     const response: any = await baseAPI(axiosConfig);

//     if (isBlob) {
//       set({ [loadingKey]: false });
//       return response?.data;
//     }

//     const { data } = response || {};

//     set({ [loadingKey]: false });

//     if (data?.status === 200 || data?.status === 201) {
//       set({ [loadingKey]: false, [setData]: data?.data || '' });
//       return data;
//     } else {
//       set({ [loadingKey]: false });

//       toast.error(data?.message);
//       throw data?.message || 'Something went wrong';
//     }
//   } catch (err: any) {

//     if (err?.message === 'canceled') return;

//     set({ [loadingKey]: false, error: err });

//     const rawMessage = err?.response?.data?.message || err?.message || '';
//     getToast(rawMessage, 'error');

//     return rawMessage;
//   }
// };

import { baseAPI } from '../../utils/common/interceptorApi';
import { getToast } from '../toastify/Toastify';

// Helper function for async/await with try-catch
export const apiWrapper = async ({
  url,
  method = 'GET',
  payloadData,
  config = {},
  set,
  setData,
  loadingKey,
  payloadSignal,
}: any) => {
  try {
    set({ [loadingKey]: true });

    const isMultipart = payloadData instanceof FormData;
    const isBlob = config?.responseType === 'blob';

    const axiosConfig = {
      url,
      method,
      ...(method === 'GET' || method === 'DELETE'
        ? { params: payloadData }
        : { data: payloadData }),
      ...config,
      ...(isMultipart
        ? {
            headers: {
              'Content-Type': 'multipart/form-data',
              ...config.headers,
            },
          }
        : {}),
      ...(payloadSignal ? payloadSignal : {}),
    };

    const response: any = await baseAPI(axiosConfig);

    if (isBlob) {
      set({ [loadingKey]: false });
      return response?.data;
    }

    const { data } = response || {};

    set({ [loadingKey]: false });

    if (data?.status === 200 || data?.status === 201) {
      set({ [loadingKey]: false, [setData]: data?.data || '' });
      return data;
    } else {
      set({ [loadingKey]: false, [setData]: data });

      const errorMessage = data?.message || 'Something went wrong';
      console.log(errorMessage, 'errorMessage');

      getToast(errorMessage, 'error');
      return data;
    }
  } catch (err: any) {
    if (err?.message === 'canceled') return;

    set({ [loadingKey]: false, error: err });

    // Only show toast if the error wasn't already handled in the try block
    // Check if it's a string (thrown from try block) vs an error object (from axios)
    if (typeof err === 'object' && err?.response) {
      const rawMessage =
        err?.response?.data?.message || err?.message || 'Something went wrong';
      getToast(rawMessage, 'error');
      return rawMessage;
    }

    // If it's a string thrown from try block, just return it (toast already shown)
    return err;
  }
};
