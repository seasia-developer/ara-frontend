import { create } from 'zustand';
import { apiWrapper } from '../../components/interceptor/apiWrapper';

interface InstituteServiceState {
  candidateValidationLoading: boolean;
  candidateValidationListDataResponse: any;
  academicDetailsResponse: any;
  academicDetailsLoading: boolean;
  candidateValidationApi: any;
  getAcademicYearApi: any;
  candidateApprovalApi: any;
  candidateApprovalResponse: any;
  candidateApprovalLoading: boolean;
  RejectionListApi: any;
  candidateRejectionListResponse: any;
  candidateRejectionListLoading: boolean;
  candidateValidationByIdResponse: any;
  candidateValidationByIdLoading: boolean;
  candidateValidationByIdApi: any;
  grievanceCandidatesResponse: any;
  grievanceCandidateLoading: boolean;
  grievanceListingApi: any;
  grievanceByIdApi: any;
  grievanceCandidatesByIdResponse: any;
  grievanceCandidatesByIdLoading: boolean;
  candidateDownloadLoading: boolean;
  raiseGrievanceResponse: any;
  raiseGrievanceLoading: boolean;
  raiseGrievanceApi: any;
  getDashboardDataApi: any;
  dashboardDataResponse: any;
  dashboardLoading: boolean;
  candidateCourseListingResponse: any;
  candidateCourseListingLoading: boolean;
  candidateCourseListingApi: any;
  courseStatusListingResponse: any;
  courseStatusListingLoading: boolean;
  courseStatusListingApi: any;
  getApplicationTableValueApi: any;
  getApplicationTableValueResponse: any;
  getApplicationTableValueLoading: boolean;
  getReportApi: any;
  getReportResponse: any;
  getReportLoading: boolean;
  getInstitutePaymentApi: any;
  getApplicationPaymentResponse: any;
  getApplicationPaymentLoading: boolean;
  getInstitutePendingPaymentApi: any;
  getInstitutePendingPaymentResponse: any;
  getInstitutePendingPaymentLoading: boolean;
  getInstitutePaymentSummaryApi: any;
  getInstitutePaymentSummaryResponse: any;
  getInstitutePaymentSummaryLoading: boolean;
  makeCoursePayment: any;
  makeCoursePaymentResponse: any;
  makeCoursePaymentLoading: boolean;
  candidateActionsApi: any;
  candidateActionResponse: any;
  candidateActionLoading: boolean;
  UploadUserDoc: any;
  UploadUserDocResponse: any;
  UploadUserDocLoading: boolean;
  getDownloadFormatApi: any;
  downloadFormatResponse: any;
  downloadFormatLoading: boolean;
  admissionCancellationResponse: any;
  admissionCancellationLoading: boolean;
  admissionCancellationApi: any;
  admissionCancellationApproveApi: any;
  admissionCancellationApproveResponse: any;
  admissionCancellationApproveLoading: boolean;
  admissionCancellationReasonsResponse: any;
  admissionCancellationReasonsLoading: boolean;
  admissionCancellationReasonsApi: any;
  institutePaymentApi: any;
  institutePaymentResponse: any;
  institutePaymentLoading: boolean;
  getInstituteUnpaidPaymentApi: any;
  getInstituteUnpaidPaymentResponse: any;
  getInstituteUnpaidPaymentLoading: boolean;
  finalSubmissionCandidatesResponse: any;
  finalSubmissionCandidatesLoading: boolean;
  finalSubmissionCandidatesApi: any;
  finalSubmissionCandidateByIdApi: any;
  finalSubmissionCandidateByIdResponse: any;
  finalSubmissionCandidateByIdLoading: boolean;
  finalSubmissionSubmitApi: any;
  finalSubmissionSubmitResponse: any;
  finalSubmissionSubmitLoading: boolean;
  submitDirectorGrievanceApi: any;
  directorGrievanceResponse: any;
  directorGrievanceLoading: boolean;
  candidateReportDownloadApi: any;
  finalReportDownloadApi: any;
  finalDownloadLoading: boolean;
  grievanceCandidateByIdLoading: boolean;
  getWorkflowDataApi: any;
  workflowDataResponse: any;
  workflowDataLoading: boolean;
  GetNatureListApi: any;
  GetNatureListResponse: any;
  GetNatureListResponseLoading: boolean;
  GetUploadUserDoc: any;
  GetUploadUserDocResponse: any;
  GetUploadUserDocLoading: boolean;
}
export const instituteService = create<InstituteServiceState>((set) => ({
  candidateValidationListDataResponse: {},
  candidateValidationLoading: false,
  academicDetailsLoading: false,
  academicDetailsResponse: {},
  candidateApprovalResponse: {},
  candidateApprovalLoading: false,
  candidateRejectionListResponse: {},
  candidateRejectionListLoading: false,
  candidateValidationByIdResponse: {},
  candidateValidationByIdLoading: false,
  grievanceCandidatesResponse: {},
  grievanceCandidateLoading: false,
  grievanceCandidatesByIdResponse: {},
  grievanceCandidatesByIdLoading: false,
  candidateDownloadLoading: false,
  raiseGrievanceResponse: {},
  raiseGrievanceLoading: false,
  dashboardDataResponse: {},
  dashboardLoading: false,
  candidateCourseListingResponse: {},
  candidateCourseListingLoading: false,
  courseStatusListingResponse: {},
  courseStatusListingLoading: false,
  getApplicationTableValueResponse: {},
  getApplicationTableValueLoading: false,
  getReportResponse: {},
  getReportLoading: false,
  getApplicationPaymentResponse: {},
  getApplicationPaymentLoading: false,
  getInstitutePendingPaymentResponse: {},
  getInstitutePendingPaymentLoading: false,
  getInstitutePaymentSummaryResponse: {},
  getInstitutePaymentSummaryLoading: false,
  makeCoursePaymentResponse: {},
  makeCoursePaymentLoading: false,
  candidateActionResponse: {},
  candidateActionLoading: false,
  UploadUserDocResponse: {},
  UploadUserDocLoading: false,
  downloadFormatResponse: {},
  downloadFormatLoading: false,
  admissionCancellationResponse: {},
  admissionCancellationLoading: false,
  admissionCancellationApproveResponse: {},
  admissionCancellationApproveLoading: false,
  admissionCancellationReasonsResponse: {},
  admissionCancellationReasonsLoading: false,
  institutePaymentResponse: {},
  institutePaymentLoading: false,
  getInstituteUnpaidPaymentResponse: {},
  getInstituteUnpaidPaymentLoading: false,
  finalSubmissionCandidatesResponse: {},
  finalSubmissionCandidatesLoading: false,
  finalSubmissionCandidateByIdResponse: {},
  finalSubmissionCandidateByIdLoading: false,
  finalSubmissionSubmitResponse: {},
  finalSubmissionSubmitLoading: false,
  directorGrievanceResponse: {},
  directorGrievanceLoading: false,
  finalDownloadLoading: false,
  grievanceCandidateByIdLoading: false,
  workflowDataResponse: {},
  workflowDataLoading: false,
  GetNatureListResponse: {},
  GetNatureListResponseLoading: false,
  GetUploadUserDocResponse: {},
  GetUploadUserDocLoading: false,

  getDashboardDataApi: async (payload: any) => {
    return apiWrapper({
      url: `/institutes/dashboard?academicYearId=${payload?.academicYearId}`,
      method: 'get',
      set,
      setData: 'dashboardDataResponse',
      loadingKey: 'dashboardLoading',
    });
  },

  getWorkflowDataApi: async (payload: any) => {
    return apiWrapper({
      url: `/institutes/dashboard/workflow-progress?academicYearId=${payload?.academicYearId}`,
      method: 'get',
      set,
      setData: 'workflowDataResponse',
      loadingKey: 'workflowDataLoading',
    });
  },

    candidateValidationApi: async (payload: any) => {
    return apiWrapper({
      url: `/institutes/candidate-management/candidates`,
      method: 'post',
      payloadData: payload,
      set,
      setData: 'candidateValidationListDataResponse',
      loadingKey: 'candidateValidationLoading',
    });
  },
  candidateValidationByIdApi: async (payload?: any) => {
    return apiWrapper({
      url: `institutes/candidate-management/candidate-detail/${payload?.id}`,
      method: 'get',
      payloadData: payload,
      set,
      setData: 'candidateValidationByIdResponse',
      loadingKey: 'candidateValidationByIdLoading',
    });
  },
  getAcademicYearApi: async (payload?: any) => {
    return apiWrapper({
      url: '/dropdown/academic-years',
      method: 'get',
      payloadData: payload,
      set,
      setData: 'academicDetailsResponse',
      loadingKey: 'academicDetailsLoading',
    });
  },
  getDownloadFormatApi: async (payload?: any) => {
    return apiWrapper({
      url: '/dropdown/download-format',
      method: 'get',
      payloadData: payload,
      set,
      setData: 'downloadFormatResponse',
      loadingKey: 'downloadFormatLoading',
    });
  },

  candidateActionsApi: async (payload?: any) => {
    return apiWrapper({
      url: `institutes/candidate-management/send-for-verification`,
      method: 'post',
      payloadData: payload,
      set,
      setData: 'candidateActionResponse',
      loadingKey: 'candidateActionLoading',
    });
  },

  RejectionListApi: async () => {
    return apiWrapper({
      url: `so/institutes/candidate-validation/discrepancy/types`,
      method: 'get',
      // payloadData: payload,
      set,
      setData: 'candidateRejectionListResponse',
      loadingKey: 'candidateRejectionListLoading',
    });
  },

  GetNatureListApi: async (payload?: any) => {
    const encodedType = payload ? encodeURIComponent(payload) : '';

    return apiWrapper({
      url: `so/institutes/candidate-validation/discrepancy/natures?type=${encodedType}`,
      method: 'get',
      set,
      setData: 'GetNatureListResponse',
      loadingKey: 'GetNatureListResponseLoading',
    });
  },

  candidateApprovalApi: async (payload?: any) => {
    return apiWrapper({
      url: `institutes/${payload?.instituteId}/candidate-validation/candidate/${payload?.candidateId}/verification-status/update`,
      method: 'post',
      payloadData: payload,
      set,
      setData: 'candidateApprovalResponse',
      loadingKey: 'candidateApprovalLoading',
    });
  },
  candidateCourseListingApi: async (payload?: any) => {
    return apiWrapper({
      url: `dropdown/institute/${payload?.id}/courses`,
      method: 'get',
      payloadData: payload,
      set,
      setData: 'candidateCourseListingResponse',
      loadingKey: 'candidateCourseListingLoading',
    });
  },
  courseStatusListingApi: async (payload?: any) => {
    return apiWrapper({
      url: `dropdown/recommended-statuses`,
      method: 'get',
      payloadData: payload,
      set,
      setData: 'courseStatusListingResponse',
      loadingKey: 'courseStatusListingLoading',
    });
  },
  grievanceListingApi: async (payload: any) => {
    const sortParam = payload?.sort ? `&sort=${payload.sort}` : '';
    return apiWrapper({
      url: `/institutes/candidate-review/candidates?search=${payload?.search}&academicYearIds=${payload?.academicYearId}&page=${payload?.page}&limit=${payload?.limit}&courseIds=${payload?.courses}&approvalStatus=${payload?.status}${sortParam}`,
      method: 'get',
      payloadData: payload,
      set,
      setData: 'grievanceCandidatesResponse',
      loadingKey: 'grievanceCandidateLoading',
    });
  },

  grievanceByIdApi: async (payload: any) => {
    return apiWrapper({
      url: `/institutes/candidate-review/candidate/${payload}`,
      method: 'get',
      payloadData: payload,
      set,
      setData: 'grievanceCandidatesByIdResponse',
      loadingKey: 'grievanceCandidateByIdLoading',
    });
  },
  raiseGrievanceApi: async (payload: any, userId: string) => {
    return apiWrapper({
      url: `/institutes/candidate-review/candidate/${userId}/raise`,
      method: 'post',
      payloadData: payload,
      set,
      setData: 'raiseGrievanceResponse',
      loadingKey: 'raiseGrievanceLoading',
    });
  },

  getApplicationTableValueApi: async (payload: any) => {
    return apiWrapper({
      url: `institutes/courses/applications/detail?academicYearId=${payload?.academicYearId}&search=${payload?.search}&page=${payload?.page}&limit=${payload?.limit}`,
      method: 'get',
      set,
      setData: 'getApplicationTableValueResponse',
      loadingKey: 'getApplicationTableValueLoading',
    });
  },
  getReportApi: async (payload: any) => {
    return apiWrapper({
      url: `/institutes/reports/grievances?&page=${payload?.page}&limit=${payload?.limit}`,
      method: 'get',
      set,
      setData: 'getReportResponse',
      loadingKey: 'getReportLoading',
    });
  },
  getInstitutePaymentApi: async (payload: any) => {
    return apiWrapper({
      url: `institutes/payments/history?academicYearId=${
        payload.academicYearId
      }&search=${payload.search}&courseId=${payload.course || 'All'}&page=${
        payload?.page
      }&limit=${payload?.limit}`,
      method: 'get',
      set,
      setData: 'getApplicationPaymentResponse',
      loadingKey: 'getApplicationPaymentLoading',
    });
  },
  getInstitutePendingPaymentApi: async (payload: any) => {
    return apiWrapper({
      url: `institutes/payments/pending?&page=${payload?.page}&limit=${payload?.limit}`,
      method: 'get',
      set,
      setData: 'getInstitutePendingPaymentResponse',
      loadingKey: 'getInstitutePendingPaymentLoading',
    });
  },
  getInstitutePaymentSummaryApi: async () => {
    return apiWrapper({
      url: `institutes/payments/summary`,
      method: 'get',
      set,
      setData: 'getInstitutePaymentSummaryResponse',
      loadingKey: 'getInstitutePaymentSummaryLoading',
    });
  },

  makeCoursePayment: async (payload: any) => {
    return apiWrapper({
      url: `/institutes/payments/course/make`,
      method: 'post',
      payloadData: {
        amount: payload.amount,
        paymentMode: payload.paymentMode,
        status: payload.status,
        academicYearId: payload.academicYearId,
      },
      set,
      setData: 'makeCoursePaymentResponse',
      loadingKey: 'makeCoursePaymentLoading',
    });
  },

  UploadUserDoc: async (payload: any) => {
    console.log(payload);
    return apiWrapper({
      url: `/institutes/candidate-documents/candidate/${payload.id}/add`,
      method: 'post',
      payloadData: payload?.formData || payload,
      set,
      setData: 'UploadUserDocResponse',
      loadingKey: 'UploadUserDocLoading',
    });
  },

  GetUploadUserDoc: async (payload: any) => {
    return apiWrapper({
      url: `/institutes/candidate-documents/candidate/${payload.id}/drafted`,
      method: 'get',
      set,
      setData: 'GetUploadUserDocResponse',
      loadingKey: 'GetUploadUserDocLoading',
    });
  },

 admissionCancellationApi: async (payload: any) => {
    return apiWrapper({
      url: `/institutes/admission-cancellation/candidates`,
      method: 'post',
       payloadData: payload,
      set,
      setData: 'admissionCancellationResponse',
      loadingKey: 'admissionCancellationLoading',
    });
  },

  admissionCancellationApproveApi: async (payload: any) => {
    return apiWrapper({
      url: `/institutes/admission-cancellation/candidates/${payload.candidateId}/approve-cancellation`,
      method: 'post',
      payloadData: payload,
      set,
      setData: 'admissionCancellationApproveResponse',
      loadingKey: 'admissionCancellationApproveLoading',
    });
  },

  admissionCancellationReasonsApi: async (payload?: any) => {
    return apiWrapper({
      url: `dropdown/${payload?.id}/cancellation-reasons`,
      method: 'get',
      payloadData: payload,
      set,
      setData: 'admissionCancellationReasonsResponse',
      loadingKey: 'admissionCancellationReasonsLoading',
    });
  },
  institutePaymentApi: async (payload?: any) => {
    return apiWrapper({
      url: `/institutes/payments/course/${payload?.id}/make`,
      method: 'get',
      payloadData: payload,
      set,
      setData: 'institutePaymentResponse',
      loadingKey: 'institutePaymentLoading',
    });
  },

  getInstituteUnpaidPaymentApi: async (payload?: any) => {
    return apiWrapper({
      url: `/institutes/payments/course-pending/${payload.id}?page=${payload.page}&limit=${payload.pageSize}`,
      method: 'get',
      payloadData: payload,
      set,
      setData: 'getInstituteUnpaidPaymentResponse',
      loadingKey: 'getInstituteUnpaidPaymentLoading',
    });
  },

  finalSubmissionCandidatesApi: async (payload: any) => {
    return apiWrapper({
      url: `/institutes/final-submission/candidates?academicYearId=${
        payload.academicYearId || 'All'
      }&courseId=${payload.courseId || 'All'}&page=${payload?.page}&limit=${
        payload?.limit
      }`,
      method: 'get',
      payloadData: payload,
      set,
      setData: 'finalSubmissionCandidatesResponse',
      loadingKey: 'finalSubmissionCandidatesLoading',
    });
  },
  finalSubmissionCandidateByIdApi: async (payload: { id: string }) => {
    return apiWrapper({
      url: `/institutes/final-submission/candidate/${payload.id}`,
      method: 'get',
      payloadData: payload,
      set,
      setData: 'finalSubmissionCandidateByIdResponse',
      loadingKey: 'finalSubmissionCandidateByIdLoading',
    });
  },

  finalSubmissionSubmitApi: async (payload: any) => {
    return apiWrapper({
      url: `/institutes/final-submission/submit`,
      method: 'post',
      payloadData: payload,
      set,
      setData: 'finalSubmissionSubmitResponse',
      loadingKey: 'finalSubmissionSubmitLoading',
    });
  },

  submitDirectorGrievanceApi: async (payload: any) => {
    return apiWrapper({
      url: `/institutes/final-submission/grievance/director/${payload.id}`,
      method: 'post',
      payloadData: payload.formData,
      set,
      setData: 'directorGrievanceResponse',
      loadingKey: 'directorGrievanceLoading',
    });
  },

  candidateReportDownloadApi: async (payload: any) => {
    return apiWrapper({
      url: `/institutes/candidate-management/candidates`,
      method: 'post',
      config: { responseType: 'blob' },
      payloadData: payload,
      set,
      loadingKey: 'candidateDownloadLoading',
    });
  },

  finalReportDownloadApi: async (payload: any) => {
    return apiWrapper({
      url: `/institutes/final-submission/candidates?academicYearId=${
        payload.academicYearId || ''
      }&courseId=${payload.courseId || 'All'}&limit=${
        Number.MAX_SAFE_INTEGER
      }&format=${payload.format}`,
      method: 'get',
      config: { responseType: 'blob' },
      payloadData: payload,
      set,
      loadingKey: 'finalDownloadLoading',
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
