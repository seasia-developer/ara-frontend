import { create } from 'zustand';
import { apiWrapper } from '../../components/interceptor/apiWrapper';

interface SosServiceState {
  getInstituteSOApi: any;
  getInstituteSOResponse: any;
  getInstituteSOLoading: boolean;
  getSOCandidateDetailsApi: any;
  candidateValidationListByIdResponse: any;
  candidateValidationListByIdLoading: boolean;
  getSOCandidateStatusApi: any;
  candidateApprovalStatusResponse: any;
  candidateApprovalStatusLoading: boolean;
  soUpdateInstituteDetailsApi: any;
  soUpdateInstituteResponse: any;
  soUpdateInstituteLoading: boolean;
  getSOCandidateDetailApi: any;
  getSOCandidateDetailResponse: any;
  getSOCandidateDetailLoading: boolean;
  getSOCourseListingApi: any;
  getSOCourseListingResponse: any;
  getSOCourseListingLoading: any;
  soUpdateDocumentApi: any;
  soUpdateDocumentResponse: any;
  soUpdateDocumentLoading: any;
  getVerificationApi: any;
  getVerificationResponse: any;
  getVerificationLoading: any;
  getDashboardApi: any;
  getDashboardResponse: any;
  getDashboardLoading: any;
  roSubmitApi: any;
  roSubmitApiResponse: any;
  roSubmitApiLoading: any;
  soBulkVerificationApi: any;
  soBulkVerificationResponse: any;
  soBulkVerificationLoading: any;
  submitCandidateActionsApi: any;
  candidateActionResponse: any;
  candidateActionLoading: boolean;
  reportApi: any;
  reportResponse: any;
  reportLoading: boolean;
  instituteReportDownloadApi:any;
  reportDownloadLoading:boolean;
}
export const sosService = create<SosServiceState>((set) => ({
  getInstituteSOResponse: {},
  getInstituteSOLoading: false,
  candidateValidationListByIdResponse: {},
  candidateValidationListByIdLoading: false,
  candidateApprovalStatusResponse: {},
  candidateApprovalStatusLoading: false,
  soUpdateInstituteResponse: {},
  soUpdateInstituteLoading: false,
  getSOCandidateDetailResponse: {},
  getSOCandidateDetailLoading: false,
  getSOCourseListingResponse: {},
  getSOCourseListingLoading: false,
  soUpdateDocumentResponse: {},
  soUpdateDocumentLoading: false,
  getVerificationResponse: {},
  getVerificationLoading: false,
  getDashboardResponse: {},
  getDashboardLoading: false,
  roSubmitApiResponse: {},
  roSubmitApiLoading: false,
  soBulkVerificationResponse: {},
  soBulkVerificationLoading: false,
  candidateActionResponse: {},
  candidateActionLoading: false,
  reportResponse: {},
  reportLoading: false,
  reportDownloadLoading:false,

  getInstituteSOApi: async (payload: any) => {
    const course = payload?.courseId || '';
    const recommendedStatus = payload?.courseStatus || 'All';
    const page = payload?.page || 1;
    const limit = payload?.limit || 5;
    const academicYearIds = payload?.academicYear || 'All';
    const search = payload?.search || '';

    return apiWrapper({
      url: `/so/institutes/candidate-validation/list?search=${search}&academicYearIds=${academicYearIds}&course=${course}&recommendedStatus=${recommendedStatus}&page=${page}&limit=${limit}`,
      method: 'get',
      set,
      setData: 'getInstituteSOResponse',
      loadingKey: 'getInstituteSOLoading',
    });
  },

  getSOCandidateDetailsApi: async (payload: any) => {
    const {
      courseId,
      instituteId,

      page,
      pageSize,
      search = '',
      academicYearId,
      courseNames, // assuming course name
      recommendedStatus, // assuming recommendedStatus
      format,
    } = payload;

    let url = `so/institutes/candidate-validation/institute/${instituteId}/course/${courseId}/candidates/list?&page=${page}&limit=${pageSize}&search=${search}`;

    if (academicYearId) {
      url += `&academicYearIds=${academicYearId}`;
    }
 
    if (courseNames) {
      url += `&courseNames=${courseNames}`;
    }

    if (recommendedStatus) {
      url += `&recommendedStatus=${recommendedStatus}`;
    }

    if (format !== undefined && format !== null && format !== '') {
      url += `&format=${format}`;
    }
    return apiWrapper({
      url,
      method: 'get',
      set,
      setData: 'candidateValidationListByIdResponse',
      loadingKey: 'candidateValidationListByIdLoading',
    });
  },

  getSOCandidateStatusApi: async () => {
    return apiWrapper({
      url: `dropdown/approval-statuses`,
      method: 'get',
      set,
      setData: 'candidateApprovalStatusResponse',
      loadingKey: 'candidateApprovalStatusLoading',
    });
  },
  getSOCandidateDetailApi: async (payload: any) => {
    return apiWrapper({
      url: `so/institutes/candidate-validation/candidate/${payload?.id}/details`,
      method: 'get',
      set,
      setData: 'getSOCandidateDetailResponse',
      loadingKey: 'getSOCandidateDetailLoading',
    });
  },
  getSOCourseListingApi: async () => {
    return apiWrapper({
      url: `/dropdown/so-courses`,
      method: 'get',
      set,
      setData: 'getSOCourseListingResponse',
      loadingKey: 'getSOCourseListingLoading',
    });
  },
  soUpdateInstituteDetailsApi: async (payload: any) => {
    return apiWrapper({
      url: `so/institutes/candidate-validation/bulk-verify`,
      method: 'post',
      set,
      payloadData: payload,
      setData: 'soUpdateInstituteResponse',
      loadingKey: 'soUpdateInstituteLoading',
    });
  },
  soUpdateDocumentApi: async (payload: any) => {
    return apiWrapper({
      url: `so/institutes/candidate-validation/document-verification`,
      method: 'post',
      set,
      payloadData: payload,
      setData: 'soUpdateDocumentResponse',
      loadingKey: 'soUpdateDocumentLoading',
    });
  },
  soBulkVerificationApi: async (payload: any) => {
    return apiWrapper({
      url: `so/institutes/candidate-validation/bulk-verify`,
      method: 'post',
      set,
      payloadData: payload,
      setData: 'soBulkVerificationResponse',
      loadingKey: 'soBulkVerificationLoading',
    });
  },
  roSubmitApi: async (payload: any) => {
    return apiWrapper({
      url: `so/institutes/candidate-validation/so-candidate-submit-ro`,
      method: 'post',
      set,
      payloadData: payload,
      setData: 'roSubmitApiResponse',
      loadingKey: 'roSubmitApiLoading',
    });
  },
  getVerificationApi: async () => {
    return apiWrapper({
      url: `/so/institutes/candidate-validation/verification-references`,
      method: 'get',
      set,
      setData: 'getVerificationResponse',
      loadingKey: 'getVerificationLoading',
    });
  },
  getDashboardApi: async (payload: any) => {
    return apiWrapper({
      url: `/so/dashboard?academicYearId=${payload?.academicYearId}`,
      method: 'get',
      set,
      setData: 'getDashboardResponse',
      loadingKey: 'getDashboardLoading',
    });
  },

  submitCandidateActionsApi: async (payload?: any) => {
    return apiWrapper({
      url: `so/institutes/candidate-validation/candidates`,
      method: 'post',
      payloadData: payload,
      set,
      setData: 'candidateActionResponse',
      loadingKey: 'candidateActionLoading',
    });
  },

  reportApi: async () => {
    return apiWrapper({
      url: `so/reports/verified-candidates`,
      method: 'get',
      set,
      setData: 'reportResponse',
      loadingKey: 'reportLoading',
    });
  },

    instituteReportDownloadApi: async (payload: any) => {
    return apiWrapper({
      url: `so/institutes/candidate-validation/institute/${payload.instituteId}/course/${payload.courseId}/candidates/list?academicYearIds=${
        payload.academicYearIds || ''
      }&search=${payload.search || ''}&limit=${
        Number.MAX_SAFE_INTEGER
      }&format=${payload.format}`,
      method: 'get',
      config: { responseType: 'blob' },
      payloadData: payload,
      set,
      loadingKey: 'reportDownloadLoading',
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
}));
