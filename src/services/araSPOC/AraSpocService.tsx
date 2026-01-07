import { create } from 'zustand';
import { apiWrapper } from '../../components/interceptor/apiWrapper';

interface AraSpocServiceState {
  getARASpocInstituteListingApi: any;
  getARASpocInstituteListingResponse: any;
  getARASpocInstituteListingLoading: boolean;
  ARASpocInstitutePaymentApproveApi: any;
  ARASpocInstitutePaymentApproveResponse: any;
  ARASpocInstitutePaymentApproveLoading: boolean;
  getARASpocInstituteListApi: any;
  getARASpocInstituteListResponse: any;
  getARASpocInstituteListLoading: boolean;
  getARASpocCourseListApi: any;
  getARASpocCourseListApiResponse: any;
  getARASpocCourseListApiLoading: boolean;
  ARASpocInstitutePaymentApi: any;
  ARASpocInstitutePaymentResponse: any;
  ARASpocInstitutePaymentLoading: boolean;
  getDirectorListApi: any;
  getDirectorListResponse: any;
  getDirectorListLoading: boolean;
  updateDirectorStatusApi: any;
  updateDirectorStatusResponse: any;
  updateDirectorStatusLoading: boolean;
  addDirectorApi: any;
  addDirectorResponse: any;
  addDirectorLoading: boolean;
  deleteDirectorApi: any;
  deleteDirectorResponse: any;
  deleteDirectorLoading: boolean;
  AraSpocComitteeInstituteApi: any;
  getComitteeInstituteResponse: any;
  getComitteeInstituteLoading: boolean;
  createCommitteeMeetingApi: any;
  createCommitteeMeetingResponse: any;
  createCommitteeMeetingLoading: boolean;
  getFinalSubmittedInstitutesApi: any;
  getFinalSubmittedInstitutesResponse: any;
  getFinalSubmittedInstitutesLoading: boolean;
  getScheduledCommitteeMeetingsApi: any;
  getScheduledCommitteeMeetingsResponse: any;
  getScheduledCommitteeMeetingsLoading: boolean;
  getCommitteeMeetingInstituteListApi: any;
  getCommitteeMeetingInstituteListResponse: any;
  getCommitteeMeetingInstituteListLoading: boolean;
  getInstituteCandidateListApi: any;
  getInstituteCandidateListResponse: any;
  getInstituteCandidateListLoading: boolean;
  getDropdownDepartmentsListApi: any;
  dropdownDepartmentsList: any;
  dropdownDepartmentsListLoading: boolean;
  getStatusApi: any;
  getStatusResponse: any;
  getStatusLoading: boolean;
  getDirectorDepartmentsApi: any;
  getDirectorDepartmentsResponse: any;
  getDirectorDepartmentsLoading: boolean;
  addDirectorDetailsApi: any;
  addDirectorDetailsResponse: any;
  addDirectorDetailsLoading: boolean;
  getDirectorDetailApi: any;
  getDirectorDetailResponse: any;
  getDirectorDetailLoading: boolean;
  editDirectorApi: any;
  editDirectorResponse: any;
  editDirectorLoading: boolean;
  getARASpocInstituteDepartmentReportApi: any;
  getARASpocInstituteDepartmentReportResponse: any;
  getARASpocInstituteDepartmentReportLoading: boolean;
  getAllDepartmentsAraSpocApi: any;
  getAllDepartmentsAraSpocResponse: any;
  getAllDepartmentsAraSpocLoading: boolean;
  getAllInstitutesAraSpocApi: any;
  getAllInstitutesAraSpocResponse: any;
  getAllInstitutesAraSpocLoading: boolean;
  getCandidateVerificationDetailApi: any;
  candidateVerificationDetailResponse: any;
  candidateVerificationDetailLoading: boolean;
  getDiscrepancyTypesApi: any;
  discrepancyTypesResponse: any;
  discrepancyTypesLoading: boolean;
  getAraSpocCourseListingApi: any;
  getAraSpocCourseListingResponse: any;
  getAraSpocCourseListingLoading: boolean;
  AraSpocRejectionListApi: any;
  AraSpocRejectionListResponse: any;
  AraSpocRejectionListLoading: boolean;
  updateAraSpocCandidatesApi: any;
  updateAraSpocCandidatesResponse: any;
  updateAraSpocCandidatesLoading: boolean;
  getAraSpocCandidateDetailApi: any;
  getAraSpocCandidateDetailsResponse: any;
  getAraSpocCandidateDetailLoading: boolean;
  getDiscrepancyNaturesApi: any;
  discrepancyNaturesResponse: any;
  discrepancyNaturesLoading: boolean;
  getMeetingDetailsApi: any;
  getMeetingDetailsResponse: any;
  getMeetingDetailsLoading: boolean;
  updateCandidatesApi: any;
  updateCandidatesResponse: any;
  updateCandidatesLoading: boolean;
  replicateFromRoApi: any;
  replicateFromRoResponse: any;
  replicateFromRoLoading: boolean;
  submitToInstituteApi: any;
  submitToInstituteResponse: any;
  submitToInstituteLoading: boolean;
  downloadCandidateVerificationListApi: any;
  downloadCandidateVerificationListResponse: any;
  downloadCandidateVerificationListLoading: boolean;
  getDepartmentBasedInstituteListApi: any;
  getDepartmentBasedInstituteListResponse: any;
  getDepartmentBasedInstituteListLoading: boolean;
  getAraSpocStateApi: any;
  getAraSpocStateResponse: any;
  getAraSpocStateLoading: boolean;
  getAraSpocDistrictApi: any;
  getAraSpocDistrictResponse: any;
  getAraSpocDistrictLoading: boolean;
  addMomApi: any;
  addMomResponse: any;
  addMomLoading: boolean;
  getMomApi:any;
  getMomResponse:any;
  getMomLoading: boolean;
  getTemplateApi:any
  getTemplateResponse: any;
  getTemplateLoading: boolean;
  getDashboardApi: any;
  getDashboardResponse: any;
  getDashboardLoading: boolean;
}
export const AraSpocService = create<AraSpocServiceState>((set) => ({
  getARASpocInstituteListingResponse: {},
  getARASpocInstituteListingLoading: false,
  ARASpocInstitutePaymentApproveResponse: {},
  ARASpocInstitutePaymentApproveLoading: false,
  getARASpocInstituteListResponse: {},
  getARASpocInstituteListLoading: false,
  getARASpocCourseListApiResponse: {},
  getARASpocCourseListApiLoading: false,
  ARASpocInstitutePaymentResponse: {},
  ARASpocInstitutePaymentLoading: false,
  getDirectorListResponse: {},
  getDirectorListLoading: false,
  updateDirectorStatusResponse: {},
  updateDirectorStatusLoading: false,
  addDirectorResponse: {},
  addDirectorLoading: false,
  deleteDirectorResponse: {},
  deleteDirectorLoading: false,
  getComitteeInstituteResponse: {},
  getComitteeInstituteLoading: false,
  createCommitteeMeetingResponse: {},
  createCommitteeMeetingLoading: false,
  getFinalSubmittedInstitutesResponse: {},
  getFinalSubmittedInstitutesLoading: false,
  getScheduledCommitteeMeetingsResponse: {},
  getScheduledCommitteeMeetingsLoading: false,
  getCommitteeMeetingInstituteListResponse: {},
  getCommitteeMeetingInstituteListLoading: false,
  getInstituteCandidateListResponse: {},
  getInstituteCandidateListLoading: false,
  dropdownDepartmentsList: {},
  dropdownDepartmentsListLoading: false,
  getStatusResponse: {},
  getStatusLoading: false,
  getDirectorDepartmentsResponse: {},
  getDirectorDepartmentsLoading: false,
  addDirectorDetailsResponse: {},
  addDirectorDetailsLoading: false,
  getDirectorDetailResponse: {},
  getDirectorDetailLoading: false,
  editDirectorResponse: {},
  editDirectorLoading: false,
  getARASpocInstituteDepartmentReportResponse: {},
  getARASpocInstituteDepartmentReportLoading: false,
  getAllDepartmentsAraSpocResponse: {},
  getAllDepartmentsAraSpocLoading: false,
  getAllInstitutesAraSpocResponse: {},
  getAllInstitutesAraSpocLoading: false,
  getMeetingDetailsResponse: {},
  getMeetingDetailsLoading: false,
  getDepartmentBasedInstituteListResponse: {},
  getDepartmentBasedInstituteListLoading: false,
  candidateVerificationDetailResponse: {},
  candidateVerificationDetailLoading: false,
  discrepancyTypesResponse: {},
  discrepancyTypesLoading: false,
  getAraSpocCourseListingResponse: {},
  getAraSpocCourseListingLoading: false,
  AraSpocRejectionListResponse: {},
  AraSpocRejectionListLoading: false,
  updateAraSpocCandidatesResponse: {},
  updateAraSpocCandidatesLoading: false,
  getAraSpocCandidateDetailsResponse: {},
  getAraSpocCandidateDetailLoading: false,
  discrepancyNaturesResponse: {},
  discrepancyNaturesLoading: false,
  updateCandidatesResponse: {},
  updateCandidatesLoading: false,
  replicateFromRoResponse: {},
  replicateFromRoLoading: false,
  submitToInstituteResponse: {},
  submitToInstituteLoading: false,
  downloadCandidateVerificationListResponse: {},
  downloadCandidateVerificationListLoading: false,
  getAraSpocStateResponse: {},
  getAraSpocStateLoading: false,
  getAraSpocDistrictResponse: {},
  getAraSpocDistrictLoading: false,
  addMomResponse: {},
  addMomLoading: false,
  getMomResponse: {},
  getMomLoading: false,
  getTemplateResponse: {},
  getTemplateLoading: false,
  getDashboardResponse: {},
  getDashboardLoading: false,

  getARASpocInstituteListingApi: async (payload: any) => {
    return apiWrapper({
      url: `ara-spoc/institute-payments/paymentreport?search=${
        payload?.search
      }&academicYearIds=${payload?.academicYearId || ''}&instituteIds=${
        payload?.instituteId || ''
      }&departmentIds=${payload?.courseId || ''}&approvalStatus=${
        payload.status
      }&page=${payload?.page}&limit=${payload?.pageSize}`,
      method: 'get',
      set,
      setData: 'getARASpocInstituteListingResponse',
      loadingKey: 'getARASpocInstituteListingLoading',
    });
  },

  // getARASpocInstituteDepartmentReportApi: async (payload: any) => {
  //   return apiWrapper({
  //     url: `ara-spoc/institute-payments/paymentreport/institute/${payload?.instituteId}/department/${payload?.departmentId}`,
  //     method: 'get',
  //     set,
  //     setData: 'getARASpocInstituteDepartmentReportResponse',
  //     loadingKey: 'getARASpocInstituteDepartmentReportLoading',
  //   });
  // },
  getARASpocInstituteDepartmentReportApi: async (payload: {
    instituteId: string;
    departmentId: string;
    page?: number;
    pageSize?: number;
    search?: string;
  }) => {
    // build query params dynamically
    const query = new URLSearchParams();

    if (payload.page) query.append('page', String(payload.page));
    if (payload.pageSize) query.append('pageSize', String(payload.pageSize));
    if (payload.search) query.append('search', payload.search);

    return apiWrapper({
      url: `ara-spoc/institute-payments/paymentreport/institute/${
        payload.instituteId
      }/department/${payload.departmentId}?${query.toString()}`,
      method: 'get',
      set,
      setData: 'getARASpocInstituteDepartmentReportResponse',
      loadingKey: 'getARASpocInstituteDepartmentReportLoading',
    });
  },

  getARASpocInstituteListApi: async (payload: any) => {
    return apiWrapper({
      url: `ara-spoc/institute-payments/academic-year/${payload?.id}/institutes`,
      method: 'get',
      set,
      setData: 'getARASpocInstituteListResponse',
      loadingKey: 'getARASpocInstituteListLoading',
    });
  },
  getARASpocCourseListApi: async (payload: any) => {
    return apiWrapper({
      url: `ara-spoc/institute-payments/institute/${payload?.instituteId}/academic-year/${payload?.academic_year_id}/courses`,
      method: 'get',
      set,
      setData: 'getARASpocCourseListApiResponse',
      loadingKey: 'getARASpocCourseListApiLoading',
    });
  },

  ARASpocInstitutePaymentApproveApi: async (payload: any) => {
    return apiWrapper({
      // url: `ara-spoc/institute-payments/institute/courses/approve-bulk`,
      url: `ara-spoc/institute-payments/institute/department/courses/approve-bulk`,

      method: 'post',
      set,
      payloadData: payload,
      setData: 'ARASpocInstitutePaymentApproveResponse',
      loadingKey: 'ARASpocInstitutePaymentApproveLoading',
    });
  },

  ARASpocInstitutePaymentApi: async (
    instituteId: any,
    courseId: any,
    payload: any
  ) => {
    return apiWrapper({
      url: `ara-spoc/institute-payments/institute/${instituteId}/courses/${courseId}/update-amount`,
      method: 'post',
      set,
      payloadData: payload,
      setData: 'ARASpocInstitutePaymentResponse',
      loadingKey: 'ARASpocInstitutePaymentLoading',
    });
  },

  AraSpocComitteeInstituteApi: async (payload: any) => {
    return apiWrapper({
      url: `ara-spoc/committee/institutes-final-approval/list`,
      method: 'post',
      set,
      payloadData: payload,
      setData: 'getComitteeInstituteResponse',
      loadingKey: 'getComitteeInstituteLoading',
    });
  },

  // getDirectorListApi: async (payload: any) => {
  //   return apiWrapper({
  //     url: `ara-spoc/user-management/director/list?search=${payload?.search}&page=${payload.page}&limit=${payload.limit}`,
  //     method: 'get',
  //     set,
  //     setData: 'getDirectorListResponse',
  //     loadingKey: 'getDirectorListLoading',
  //   });
  // },

  updateDirectorStatusApi: async (payload: any) => {
    return apiWrapper({
      url: `ara-spoc/user-management/director/${payload.userId}/update-status`,
      method: 'patch',
      set,
      payloadData: payload,
      setData: 'updateDirectorStatusResponse',
      loadingKey: 'updateDirectorStatusLoading',
    });
  },

  deleteDirectorApi: async (payload: any) => {
    return apiWrapper({
      url: `ara-spoc/user-management/director/${payload.userId}/delete`,
      method: 'delete',
      set,
      setData: 'deleteDirectorResponse',
      loadingKey: 'deleteDirectorLoading',
    });
  },

  addDirectorApi: async (payload: any) => {
    return apiWrapper({
      url: `ara-spoc/user-management/add-director`,
      method: 'post',
      set,
      payloadData: payload,
      setData: 'addDirectorResponse',
      loadingKey: 'addDirectorLoading',
    });
  },

  createCommitteeMeetingApi: async (payload: any) => {
    return apiWrapper({
      url: `ara-spoc/committee/meetings/create`,
      method: 'post',
      set,
      payloadData: payload,
      setData: 'createCommitteeMeetingResponse',
      loadingKey: 'createCommitteeMeetingLoading',
    });
  },

  getFinalSubmittedInstitutesApi: async (payload: any) => {
    return apiWrapper({
      url: `ara-spoc/committee/institutes/final-submitted?search=${payload?.search}&page=${payload.page}&limit=${payload.pageSize}`,
      method: 'get',
      set,
      setData: 'getFinalSubmittedInstitutesResponse',
      loadingKey: 'getFinalSubmittedInstitutesLoading',
    });
  },

  getDepartmentBasedInstituteListApi: async (payload: any) => {
    return apiWrapper({
      url: `ara-spoc/committee/institutes/department-based-list`,
      method: 'post',
      set,
      payloadData: payload,
      setData: 'getDepartmentBasedInstituteListResponse',
      loadingKey: 'getDepartmentBasedInstituteListLoading',
    });
  },

  getScheduledCommitteeMeetingsApi: async (payload: any) => {
    const params = new URLSearchParams();

    if (payload.search) params.append('search', payload.search);
    if (payload.academicYearIds)
      params.append('academicYearIds', payload.academicYearIds);
    if (payload.departmentIds)
      params.append('departmentIds', payload.departmentIds);
    if (payload.meetingStatus)
      params.append('meetingStatus', payload.meetingStatus);

    params.append('page', payload.page);
    params.append('limit', payload.limit);

    return apiWrapper({
      url: `ara-spoc/committee/meetings/scheduled?${params.toString()}`,
      method: 'get',
      set,
      setData: 'getScheduledCommitteeMeetingsResponse',
      loadingKey: 'getScheduledCommitteeMeetingsLoading',
    });
  },

  getMeetingDetailsApi: async (payload: any) => {
    const query = new URLSearchParams();
    query.append('page', payload.page || 1);
    query.append('limit', payload.limit || 10);
    if (payload.search) query.append('search', payload.search);
    if (payload.status) query.append('meetingStatus', payload.status);
    return apiWrapper({
      url: `ara-spoc/committee/meetings/${
        payload.id
      }/details?${query.toString()}`,
      method: 'get',
      set,
      setData: 'getMeetingDetailsResponse',
      loadingKey: 'getMeetingDetailsLoading',
    });
  },

  getCommitteeMeetingInstituteListApi: async (payload: any) => {
    return apiWrapper({
      url: `ara-spoc/candidate-verification/meeting/${
        payload.meetingId
      }/institutes?districtId=${payload.districtId || ''}&departmentId=${
        payload.departmentId
      }&approvalStatus=${payload.approvalStatus}&page=${payload.page}&limit=${
        payload.limit
      }`,
      method: 'get',
      set,
      setData: 'getCommitteeMeetingInstituteListResponse',
      loadingKey: 'getCommitteeMeetingInstituteListLoading',
    });
  },

  getInstituteCandidateListApi: async (payload: any) => {
    return apiWrapper({
      url: `ara-spoc/candidate-verification/institutes/${payload.instituteId}/candidates?page=${payload.page}&limit=${payload.limit}`,
      method: 'get',
      set,
      setData: 'getInstituteCandidateListResponse',
      loadingKey: 'getInstituteCandidateListLoading',
    });
  },

  getDropdownDepartmentsListApi: async () => {
    return apiWrapper({
      url: `/dropdown/departments`,
      method: 'get',
      set,
      setData: 'dropdownDepartmentsList',
      loadingKey: 'dropdownDepartmentsListLoading',
    });
  },

  getStatusApi: async () => {
    return apiWrapper({
      url: `dropdown/approval-statuses`,
      method: 'get',
      set,
      setData: 'getStatusResponse',
      loadingKey: 'getStatusLoading',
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

  getDirectorDepartmentsApi: async () => {
    return apiWrapper({
      url: `ara-spoc/user-management/director/departments`,
      method: 'get',
      set,
      setData: 'getDirectorDepartmentsResponse',
      loadingKey: 'getDirectorDepartmentsLoading',
    });
  },

  addDirectorDetailsApi: async (payload: any) => {
    return apiWrapper({
      url: '/ara-spoc/user-management/add-director',
      method: 'post',
      set,
      payloadData: payload,
      setData: 'addDirectorDetailsResponse',
      loadingKey: 'addDirectorDetailsLoading',
    });
  },
  getDirectorListApi: async (payload: any) => {
    // const recommendedStatus = payload?.status || 'All';
    const page = payload?.page || 1;
    const limit = payload?.limit;
    const academicYearIds = payload?.academicYear || 'All';
    const search = payload?.search || '';
    const status = payload?.status || '';

    return apiWrapper({
      url: `ara-spoc/user-management/director/list?search=${search}&academicYearIds=${academicYearIds}&page=${page}&limit=${limit}&status=${status}`,
      method: 'get',
      set,
      setData: 'getDirectorListResponse',
      loadingKey: 'getDirectorListLoading',
    });
  },

  getDirectorDetailApi: async (payload: any) => {
    return apiWrapper({
      url: `ara-spoc/user-management/get-director/${payload?.id}`,
      method: 'get',
      set,
      setData: 'getDirectorDetailResponse',
      loadingKey: 'getDirectorDetailLoading',
    });
  },

  // downloadReportApi: async (payload: any) => {
  //   const recommendedStatus = payload?.status || 'All';
  //   const page = payload?.page;
  //   const academicYearIds = payload?.academicYear || 'All';
  //   const search = payload?.search || '';

  //   return apiWrapper({
  //     url: `/director/user-management/ro/list?search=${search}&academicYearIds=${academicYearIds}&status=${recommendedStatus}&page=${page}&limit=${Number.MAX_SAFE_INTEGER}&format=${payload.format}`,
  //     method: 'get',
  //     config: { responseType: 'blob' },

  //     set,
  //     setData: 'downloadReportResponse',
  //     loadingKey: 'downloadReportLoading',
  //   });
  // },

  editDirectorApi: async (payload: any, id: string) => {
    return apiWrapper({
      url: `ara-spoc/user-management/update-director/${id}`,
      method: 'put',
      set,
      payloadData: payload,
      setData: 'editDirectorResponse',
      loadingKey: 'editDirectorLoading',
    });
  },

  getAllDepartmentsAraSpocApi: async () => {
    return apiWrapper({
      url: `ara-spoc/institute-payments/alldepartments`,
      method: 'get',
      set,
      setData: 'getAllDepartmentsAraSpocResponse',
      loadingKey: 'getAllDepartmentsAraSpocLoading',
    });
  },
  getAllInstitutesAraSpocApi: async () => {
    return apiWrapper({
      url: `ara-spoc/institute-payments/allinstitutes`,
      method: 'get',
      set,
      setData: 'getAllInstitutesAraSpocResponse',
      loadingKey: 'getAllInstitutesAraSpocLoading',
    });
  },
  getCandidateVerificationDetailApi: async (
    payload: any,
    id: string,
    dId: string
  ) => {
    return apiWrapper({
      url: `ara-spoc/committee/institute/${id}/department/${dId}/candidates`,
      method: 'post',
      set,
      payloadData: payload,
      setData: 'candidateVerificationDetailResponse',
      loadingKey: 'candidateVerificationDetailLoading',
    });
  },

  getDiscrepancyTypesApi: async () => {
    return apiWrapper({
      url: 'ara-spoc/committee/discrepancy/types',
      method: 'get',
      set,
      setData: 'discrepancyTypesResponse',
      loadingKey: 'discrepancyTypesLoading',
    });
  },

  getAraSpocCourseListingApi: async () => {
    return apiWrapper({
      url: `dropdown/ara-spoc-courses`,
      method: 'get',
      set,
      setData: 'getAraSpocCourseListingResponse',
      loadingKey: 'getAraSpocCourseListingLoading',
    });
  },

  AraSpocRejectionListApi: async () => {
    return apiWrapper({
      url: `ara-spoc/committee/discrepancy/types`,
      method: 'get',
      set,
      setData: 'AraSpocRejectionListResponse',
      loadingKey: 'AraSpocRejectionListLoading',
    });
  },

  updateAraSpocCandidatesApi: async (payload: any) => {
    return apiWrapper({
      url: '/director/candidate-verification/candidates',
      method: 'post',
      set,
      payloadData: payload,
      setData: 'updateAraSpocCandidatesResponse',
      loadingKey: 'updateAraSpocCandidatesLoading',
    });
  },

  getAraSpocCandidateDetailApi: async (payload: any) => {
    return apiWrapper({
      url: `ara-spoc/committee/institute/${payload.instituteId}/candidates/${payload.candidateId}`,
      method: 'get',
      set,
      setData: 'getAraSpocCandidateDetailsResponse',
      loadingKey: 'getAraSpocCandidateDetailLoading',
    });
  },

  getDiscrepancyNaturesApi: async (payload: any) => {
    const encodedType = payload ? encodeURIComponent(payload) : '';
    return apiWrapper({
      url: `ara-spoc/committee/discrepancy/natures?type=${encodedType}`,
      method: 'get',
      set,
      setData: 'discrepancyNaturesResponse',
      loadingKey: 'discrepancyNaturesLoading',
    });
  },

  updateCandidatesApi: async (payload: any) => {
    return apiWrapper({
      url: '/ara-spoc/committee/verify/candidates',
      method: 'post',
      set,
      payloadData: payload,
      setData: 'updateCandidatesResponse',
      loadingKey: 'updateCandidatesLoading',
    });
  },

  replicateFromRoApi: async (payload: any) => {
    return apiWrapper({
      url: '/ara-spoc/committee/candidates/replicate-from-director',
      method: 'post',
      set,
      payloadData: payload,
      setData: 'replicateFromRoResponse',
      loadingKey: 'replicateFromRoLoading',
    });
  },

  submitToInstituteApi: async (payload: any) => {
    return apiWrapper({
      url: '/director/candidate-verification/submited-to-institute',
      method: 'post',
      set,
      payloadData: payload,
      setData: 'submitToInstituteResponse',
      loadingKey: 'submitToInstituteLoading',
    });
  },

  downloadCandidateVerificationListApi: async (payload: any) => {
    let url = `/director/candidate-verification/institute/${
      payload.instituteId
    }/course/${payload.courseId}/candidates/list?page=${
      payload.page || 1
    }&limit=${payload.pageSize || 10}&search=${payload.search || ''}`;

    if (payload.academicYearId) {
      url += `&academicYearId=${payload.academicYearId}`;
    }
    if (payload.courseNames) {
      url += `&courseNames=${payload.courseNames}`;
    }
    if (payload.recommendedStatus) {
      url += `&recommendedStatus=${payload.recommendedStatus}`;
    }
    if (payload.format) {
      url += `&format=${payload.format}`;
    }

    return apiWrapper({
      url,
      method: 'get',
      config: { responseType: 'blob' },
      set,
      setData: 'downloadCandidateVerificationListResponse',
      loadingKey: 'downloadCandidateVerificationListLoading',
    });
  },

  getAraSpocStateApi: async () => {
    return apiWrapper({
      url: `/dropdown/states`,
      method: 'get',
      set,
      setData: 'getAraSpocStateResponse',
      loadingKey: 'getAraSpocStateLoading',
    });
  },

  getAraSpocDistrictApi: async (payload: { stateId: string }) => {
    return apiWrapper({
      url: `/dropdown/state/${payload.stateId}/districts`,
      method: 'get',
      set,
      setData: 'getAraSpocDistrictResponse',
      loadingKey: 'getAraSpocDistrictLoading',
    });
  },
  addMomApi: async (payload: any, id: string) => {
    return apiWrapper({
      url: `/ara-spoc/committee/meetings/${id}/create-mom`,
      // /ara-spoc/committee/meetings/:meetingId/create-mom
      method: 'post',
      set,
      payloadData: payload,
      setData: 'addMomResponse',
      loadingKey: 'addMomLoading',
    });
  },
  getMomApi: async ( id: string) => {
    return apiWrapper({
      url: `/ara-spoc/committee/meetings/${id}/mom`,
      method: 'get',
      set,
      setData: 'getMomResponse',
      loadingKey: 'getMomLoading',
    });
  },
  getTemplateApi: async ( ) => {
    return apiWrapper({
      url: `ara-spoc/committee/templates`,
      method: 'get',
      set,
      setData: 'getTemplateResponse',
      loadingKey: 'getTemplateLoading',
      // config: { responseType: "blob" }, 
    });
  },

  getDashboardApi: async (payload: any) => {
    return apiWrapper({
      url: `ara-spoc/dashboard?academicYearId=${payload.academicYearId}`,
      method: 'get',
      set,
      setData: 'getDashboardResponse',
      loadingKey: 'getDashboardLoading',
    });
  },

}));
