import { create } from 'zustand';
import { apiWrapper } from '../../components/interceptor/apiWrapper';

interface CandidateServiceState {
  getDashboardApi: any;
  getDashboardResponse: any;
  getDashboardLoading: boolean;
  getWorkflowProgressApi: any;
  getWorkflowProgressResponse: any;
  getWorkflowProgressLoading: boolean;
  inviteInstitutesApi: any;
  inviteInstitutesResponse: any;
  inviteInstitutesLoading: boolean;
  raiseCandidateApi: any;
  raiseCandidateResponse: any;
  raiseCandidateLoading: boolean;
  approveCancellationApi: any;
  approveCancellationResponse: any;
  approveCancellationLoading: boolean;
  getReviewStatusApi: any;
  getReviewStatusResponse: any;
  getReviewStatusLoading: boolean;
}

export const CandidateService = create<CandidateServiceState>((set) => ({
  getDashboardResponse: {},
  getDashboardLoading: false,
  getWorkflowProgressResponse: {},
  getWorkflowProgressLoading: false,
  inviteInstitutesResponse: {},
  inviteInstitutesLoading: false,
  raiseCandidateResponse: {},
  raiseCandidateLoading: false,
  approveCancellationResponse: {},
  approveCancellationLoading: false,
  getReviewStatusResponse: {},
  getReviewStatusLoading: false,

  getDashboardApi: async () => {
    return apiWrapper({
      url: 'candidate/dashboard',
      method: 'get',
      set,
      setData: 'getDashboardResponse',
      loadingKey: 'getDashboardLoading',
    });
  },

  getWorkflowProgressApi: async () => {
    return apiWrapper({
      url: 'candidate/dashboard/candidate/workflow-progress',
      method: 'get',
      set,
      setData: 'getWorkflowProgressResponse',
      loadingKey: 'getWorkflowProgressLoading',
    });
  },

  inviteInstitutesApi: async () => {
    return apiWrapper({
      url: 'candidate/dashboard/invite/institutes',
      method: 'get',
      set,
      setData: 'inviteInstitutesResponse',
      loadingKey: 'inviteInstitutesLoading',
    });
  },

  raiseCandidateApi: async (id: string, payload: FormData) => {
    return apiWrapper({
      url: `candidate/dashboard/candidate/${id}/raise`,
      method: 'post',
      set,
      payloadData: payload,
      setData: 'raiseCandidateResponse',
      loadingKey: 'raiseCandidateLoading',
    });
  },

  approveCancellationApi: async (payload: any) => {
    return apiWrapper({
      url: `candidate/admission-cancellation/candidate/${payload.candidateId}/approve-cancellation`,
      method: 'post',
      set,
      payloadData: payload,
      setData: 'approveCancellationResponse',
      loadingKey: 'approveCancellationLoading',
    });
  },

  getReviewStatusApi: async () => {
    return apiWrapper({
      url: 'candidate/review-status',
      method: 'get',
      set,
      setData: 'getReviewStatusResponse',
      loadingKey: 'getReviewStatusLoading',
    });
  },

  resetCandidateService: () => {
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
