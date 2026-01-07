import { create } from 'zustand';
import { apiWrapper } from '../../../components/interceptor/apiWrapper';

interface WorkingFlowConfigurationState {
  getDiscrepancyRemarksApi: any;
  getDiscrepancyRemarksResponse: any;
  getDiscrepancyRemarksLoading: boolean;

  getDiscrepancyRemarksByIdApi: any;
  getDiscrepancyRemarksByIdResponse: any;
  getDiscrepancyRemarksByIdLoading: boolean;

  deleteDiscrepancyRemarksApi: any;
  deleteDiscrepancyRemarksResponse: any;
  deleteDiscrepancyRemarksLoading: boolean;

  addDiscrepancyRemarksApi: any;
  addDiscrepancyRemarksResponse: any;
  addDiscrepancyRemarksLoading: boolean;

  getPaymentConfigurationsApi: any;
  getPaymentConfigurationsResponse: any;
  getPaymentConfigurationsLoading: boolean;

  updatePaymentConfigurationsApi: any;
  updatePaymentConfigurationsResponse: any;
  updatePaymentConfigurationsLoading: boolean;

  updateDiscrepancyRemarksApi: any;
updateDiscrepancyRemarksResponse: any;
updateDiscrepancyRemarksLoading: boolean;

resetDiscrepancyRemarksByIdData:any
}

export const RejectionReasonsService = create<WorkingFlowConfigurationState>(
  (set) => ({
    getDiscrepancyRemarksResponse: {},
    getDiscrepancyRemarksLoading: false,

    getDiscrepancyRemarksByIdResponse: {},
    getDiscrepancyRemarksByIdLoading: false,

    deleteDiscrepancyRemarksResponse: {},
    deleteDiscrepancyRemarksLoading: false,

    addDiscrepancyRemarksResponse: {},
    addDiscrepancyRemarksLoading: false,

    getPaymentConfigurationsResponse: {},
    getPaymentConfigurationsLoading: false,

    updatePaymentConfigurationsResponse: {},
    updatePaymentConfigurationsLoading: false,

    updateDiscrepancyRemarksResponse: {},
    updateDiscrepancyRemarksLoading: false,

    getDiscrepancyRemarksApi: async () => {
      return apiWrapper({
        url: 'admin/discrepancy-remarks/roles',
        method: 'get',
        set,
        setData: 'getDiscrepancyRemarksResponse',
        loadingKey: 'getDiscrepancyRemarksLoading',
      });
    },

    getDiscrepancyRemarksByIdApi: async (id: string) => {
      return apiWrapper({
        url: `admin/discrepancy-remarks/assigned/${id}`,
        method: 'get',
        set,
        setData: 'getDiscrepancyRemarksByIdResponse',
        loadingKey: 'getDiscrepancyRemarksByIdLoading',
      });
    },

    deleteDiscrepancyRemarksApi: async (id: string) => {
      return apiWrapper({
        url: `admin/discrepancy-remarks/${id}`,
        method: 'delete',
        set,
        setData: 'deleteDiscrepancyRemarksResponse',
        loadingKey: 'deleteDiscrepancyRemarksLoading',
      });
    },

    updateDiscrepancyRemarksApi: async (id: string, data: any) => {
        return apiWrapper({
          url: `admin/discrepancy-remarks/bulk-edit/${id}`,
          method: 'put',
          payloadData: data,
          set,
          setData: 'updateDiscrepancyRemarksResponse',
          loadingKey: 'updateDiscrepancyRemarksLoading',
        });
      },

    addDiscrepancyRemarksApi: async (data: any) => {
      return apiWrapper({
        url: `admin/discrepancy-remarks/add`,
        method: 'post',
        payloadData: data,
        set,
        setData: 'addDiscrepancyRemarksResponse',
        loadingKey: 'addDiscrepancyRemarksLoading',
      });
    },

    getPaymentConfigurationsApi: async () => {
      return apiWrapper({
        url: `admin/payment-configurations`,
        method: 'get',
        set,
        setData: 'getPaymentConfigurationsResponse',
        loadingKey: 'getPaymentConfigurationsLoading',
      });
    },

    updatePaymentConfigurationsApi: async (data: any) => {
      return apiWrapper({
        url: `admin/payment-configurations`,
        method: 'put',
        payloadData: data,
        set,
        setData: 'updatePaymentConfigurationsResponse',
        loadingKey: 'updatePaymentConfigurationsLoading',
      });
    },

    resetDiscrepancyRemarksByIdData: async () => {
      set({ getDiscrepancyRemarksByIdResponse: {} });
    },

  })
);
