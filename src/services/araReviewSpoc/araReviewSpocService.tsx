import { create } from 'zustand';
import { apiWrapper } from '../../components/interceptor/apiWrapper';

interface AraReviewSpocServiceState {
  getFinalApprovalApi: any;
  getFinalApprovalResponse: any;
  getFinalApprovalLoading: boolean;
  getAraGrievancesApi: any;
  getAraGrievancesResponse: any;
  getAraGrievancesLoading: boolean;
  createMeetingApi: any;
  createMeetingResponse: any;
  createMeetingLoading: boolean;
  getDropdownCategoriesApi: any;
  getDropdownCategoriesResponse: any;
  getDropdownCategoriesLoading: boolean;
  getDropdownSeatTypesApi: any;
  getDropdownSeatTypesResponse: any;
  getDropdownSeatTypesLoading: boolean;
  updateRecommendationForHearingApi: any;
  updateRecommendationForHearingResponse: any;
  updateRecommendationForHearingLoading: boolean;
  getCandidateDetailsApi: any;
  getCandidateDetailsResponse: any;
  getCandidateDetailsLoading: boolean;
  getPendingRecommendedCandidatesApi: any;
  getPendingRecommendedCandidatesResponse: any;
  getPendingRecommendedCandidatesLoading: boolean;
  recommendGrievanceApi: any;
  recommendGrievanceResponse: any;
  recommendGrievanceLoading: boolean;
  getConfigureHearingCandidateDetailsApi: any;
  getConfigureHearingCandidateDetailsResponse: any;
  getConfigureHearingCandidateDetailsLoading: boolean;
  getMeetingsApi: any;
  getMeetingsResponse: any;
  getMeetingsLoading: any;
  getMeetingCandidatesApi: any;
  getMeetingCandidatesResponse: any;
  getMeetingCandidatesLoading: boolean;
}

export const AraReviewSpocService = create<AraReviewSpocServiceState>(
  (set) => ({
    getFinalApprovalResponse: {},
    getFinalApprovalLoading: false,
    getAraGrievancesResponse: {},
    getAraGrievancesLoading: false,
    createMeetingResponse: {},
    createMeetingLoading: false,
    getDropdownCategoriesResponse: {},
    getDropdownCategoriesLoading: false,
    getDropdownSeatTypesResponse: {},
    getDropdownSeatTypesLoading: false,
    updateRecommendationForHearingResponse: {},
    updateRecommendationForHearingLoading: false,
    getCandidateDetailsResponse: {},
    getCandidateDetailsLoading: false,
    getPendingRecommendedCandidatesResponse: {},
    getPendingRecommendedCandidatesLoading: false,
    recommendGrievanceResponse: {},
    recommendGrievanceLoading: false,
    getConfigureHearingCandidateDetailsResponse: {},
    getConfigureHearingCandidateDetailsLoading: false,
    getMeetingsResponse: {},
    getMeetingsLoading: false,
    getMeetingCandidatesResponse: {},
    getMeetingCandidatesLoading: false,

    getFinalApprovalApi: async (payload: any) => {
      return apiWrapper({
        url: '/ara-review/review-overview/institutes/final-approval',
        method: 'post',
        set,
        payloadData: payload,
        setData: 'getFinalApprovalResponse',
        loadingKey: 'getFinalApprovalLoading',
      });
    },

    getAraGrievancesApi: async (payload: any) => {
      return apiWrapper({
        url: '/ara-review/review-overview/candidates/ara-grievances',
        method: 'post',
        set,
        payloadData: payload,
        setData: 'getAraGrievancesResponse',
        loadingKey: 'getAraGrievancesLoading',
      });
    },

    createMeetingApi: async (payload: any) => {
      return apiWrapper({
        url: '/ara-review/configure-hearing/create-meeting',
        method: 'post',
        set,
        payloadData: payload,
        setData: 'createMeetingResponse',
        loadingKey: 'createMeetingLoading',
      });
    },

    getDropdownCategoriesApi: async () => {
      return apiWrapper({
        url: 'dropdown/categories',
        method: 'get',
        set,
        setData: 'getDropdownCategoriesResponse',
        loadingKey: 'getDropdownCategoriesLoading',
      });
    },

    getDropdownSeatTypesApi: async () => {
      return apiWrapper({
        url: 'dropdown/seat-types',
        method: 'get',
        set,
        setData: 'getDropdownSeatTypesResponse',
        loadingKey: 'getDropdownSeatTypesLoading',
      });
    },

    updateRecommendationForHearingApi: async (payload: any) => {
      return apiWrapper({
        url: '/ara-review/review-overview/update-recommendation-for-hearing',
        method: 'post',
        set,
        payloadData: payload,
        setData: 'updateRecommendationForHearingResponse',
        loadingKey: 'updateRecommendationForHearingLoading',
      });
    },

    getCandidateDetailsApi: async (id: string) => {
      return apiWrapper({
        url: `/ara-review/review-overview/candidates/${id}`,
        method: 'get',
        set,
        setData: 'getCandidateDetailsResponse',
        loadingKey: 'getCandidateDetailsLoading',
      });
    },

    getPendingRecommendedCandidatesApi: async (payload: any) => {
      return apiWrapper({
        url: '/ara-review/configure-hearing/pending-recommended',
        method: 'post',
        set,
        payloadData: payload,
        setData: 'getPendingRecommendedCandidatesResponse',
        loadingKey: 'getPendingRecommendedCandidatesLoading',
      });
    },

    recommendGrievanceApi: async (payload: any) => {
      return apiWrapper({
        url: '/ara-review/configure-hearing/recommend-grievance',
        method: 'post',
        set,
        payloadData: payload,
        setData: 'recommendGrievanceResponse',
        loadingKey: 'recommendGrievanceLoading',
      });
    },

    getConfigureHearingCandidateDetailsApi: async (id: string) => {
      return apiWrapper({
        url: `/ara-review/configure-hearing/candidates/${id}`,
        method: 'get',
        set,
        setData: 'getConfigureHearingCandidateDetailsResponse',
        loadingKey: 'getConfigureHearingCandidateDetailsLoading',
      });
    },

    getMeetingsApi: async (payload: any) => {
      return apiWrapper({
        url: `/ara-review/configure-hearing/meetings?search=${payload?.search}&limit=${payload.limit}&page=${payload.page}`,
        method: 'get',
        set,
        payloadData: payload,
        setData: 'getMeetingsResponse',
        loadingKey: 'getMeetingsLoading',
      });
    },

    getMeetingCandidatesApi: async (payload:any) => {
      const { id, ...filters } = payload;
      const queryParams = new URLSearchParams(filters).toString();
      return apiWrapper({
        url: `/ara-review/configure-hearing/meetings/${id}/candidates?${queryParams}`,
        method: 'get',
        set,
        setData: 'getMeetingCandidatesResponse',
        loadingKey: 'getMeetingCandidatesLoading',
      });
    },

    resetAllAuthenticateServiceService: () => {
      set((state: any) =>
        Object.keys(state).reduce((acc, key) => {
          acc[key] =
            typeof state[key] === 'function'
              ? state[key] // Preserve functions
              : Array.isArray(state[key])
              ? []
              : typeof state[key] === 'boolean'
              ? false
              : typeof state[key] === 'object' && state[key] !== null
              ? {} // Reset objects
              : undefined; // Reset everything else to undefined
          return acc;
        }, {} as any)
      );
    },
  })
);
