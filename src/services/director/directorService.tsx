import { create } from 'zustand';
import { apiWrapper } from '../../components/interceptor/apiWrapper';

interface DirectorServiceState {
  roListDataResponse: any;
  roListLoading: boolean;
  getRoListApi: any;
  updateRoStatusApi: any;
  updateRoStatusStatusResponse: any;
  updateRoStatusStatusLoading: boolean;
  roDataResponse: any;
  addRoApi: any;
  roLoading: boolean;
  addRoMappingApi: any;
  instituteListDataResponse: any;
  instituteListLoading: boolean;
  getInstituteListApi: any;
  bulkUpdateCandidateStatusApi: any;
  bulkUpdateStatusResponse: any;
  bulkUpdateStatusLoading: boolean;
  getCourseCandidatesListApi: any;
  courseCandidatesListDataResponse: any;
  courseCandidatesListLoading: boolean;
  UpdateCandidateStatusApi: any;
  UpdateStatusResponse: any;
  UpdateStatusLoading: boolean;
  getDirectorDashboardApi: any;
  dashboardDataResponse: any;
  dashboardDataLoading: boolean;
  rejectedInstitutesResponse: any;
  rejectedInstitutesLoading: boolean;
  rejectedCandidatesResponse: any;
  rejectedCandidatesLoading: boolean;
  getRejectedInstitutesApi: any;
  getRejectedCandidatesApi: any;
  dropdownInstituteList: any;
  dropdownInstituteListLoading: boolean;
  getDropdownInstituteListApi: any;
  coursesByInstituteResponse: any;
  coursesByInstituteLoading: boolean;
  getCoursesByInstituteApi: any;
  getNotRecommendedCandidates: any;
  NotRecommendedResponse: any;
  NotRecommendedLoading: boolean;
  getInstituteSummary: any;
  InstituteSummaryResponse: any;
  InstituteSummaryLoading: boolean;
  getDirectorCourseListingResponse: any;
  getDirectorCourseListingLoading: boolean;
  getDirectorCourseListingApi: any;
  getDirectorStateApi: any;
  getDirectorStateResponse: any;
  getDirectorStateApiLoading: boolean;
  getDirectorDistrictApi: any;
  getDirectorDistrictApiResponse: any;
  getDirectorDistrictApiLoading: boolean;
  getUserStatusApi: any;
  getUserStatusResponse: any;
  getUserStatusLoading: boolean;
  getActiveUsersApi: any;
  activeUsersResponse: any;
  activeUsersLoading: boolean;
  roDistrictInstituteResponse: any;
  roDistrictInstituteLoading: boolean;
  getRoDistrictInstituteApi: any;
  getRoMappingList: any;
  roMappingListResponse: any;
  roMappingListLoading: boolean;
  editRoApi: any;
  editRoResponse: any;
  editRoLoading: boolean;
  getUserMapping: any;
  getUserMappingResponse: any;
  getUserMappingLoading: boolean;
  editRoMappingApi: any;
  editRoMappingResponse: any;
  editRoMappingLoading: boolean;
  getRODetailApi: any;
  getRODetailResponse: any;
  getRODetailLoading: boolean;
  getCandidateVerificationDetailApi: any;
  candidateVerificationDetailResponse: any;
  candidateVerificationDetailLoading: boolean;
  getDiscrepancyNaturesApi: any;
  discrepancyNaturesResponse: any;
  discrepancyNaturesLoading: boolean;
  getDiscrepancyTypesApi: any;
  discrepancyTypesResponse: any;
  discrepancyTypesLoading: boolean;
  submitToInstituteApi: any;
  submitToInstituteResponse: any;
  submitToInstituteLoading: boolean;
  replicateFromRoApi: any;
  replicateFromRoResponse: any;
  replicateFromRoLoading: boolean;
  updateCandidatesApi: any;
  updateCandidatesResponse: any;
  updateCandidatesLoading: boolean;
  directorRejectionListApi: any;
  directorRejectionListResponse: any;
  directorRejectionListLoading: boolean;
  getDirectorCandidateDetailApi: any;
  getDirectorCandidateDetailsResponse: any;
  getDirectorCandidateDetailLoading: boolean;
  downloadReportApi: any;
  downloadReportResponse: any;
  downloadReportLoading: boolean;
  downloadRoMappingApi: any;
  downloadRoMappingResponse: any;
  downloadRoMappingLoading: boolean;
  getDownloadInstituteListApi: any;
  getDownloadInstituteListResponse: any;
  getDownloadInstituteListLoading: boolean;
  downloadCandidateVerificationListApi: any;
  downloadCandidateVerificationListResponse: any;
  downloadCandidateVerificationListLoading: boolean;
  getEditRoMappingApi: any;
  getEditRoDataResponse: any;
  getEditRoLoading: boolean;
  getRoMappingDistrictsApi: any;
  getRoMappingDistrictsResponse: any;
  getRoMappingDistrictsLoading: boolean;
}
export const directorService = create<DirectorServiceState>((set) => ({
  roListDataResponse: {},
  roListLoading: false,
  updateRoStatusStatusResponse: {},
  updateRoStatusStatusLoading: false,
  roLoading: false,
  roDataResponse: {},
  getEditRoDataResponse: {},
  getEditRoLoading: false,
  instituteListDataResponse: {},
  instituteListLoading: false,
  bulkUpdateStatusResponse: {},
  bulkUpdateStatusLoading: false,
  courseCandidatesListDataResponse: {},
  courseCandidatesListLoading: false,
  UpdateStatusResponse: {},
  UpdateStatusLoading: false,
  dashboardDataResponse: {},
  dashboardDataLoading: false,
  rejectedInstitutesResponse: {},
  rejectedInstitutesLoading: false,
  rejectedCandidatesResponse: {},
  rejectedCandidatesLoading: false,
  dropdownInstituteList: {},
  dropdownInstituteListLoading: false,
  coursesByInstituteResponse: {},
  coursesByInstituteLoading: false,
  NotRecommendedResponse: {},
  NotRecommendedLoading: false,
  InstituteSummaryResponse: {},
  InstituteSummaryLoading: false,
  getDirectorCourseListingResponse: {},
  getDirectorCourseListingLoading: false,
  getDirectorStateResponse: {},
  getDirectorStateApiLoading: false,
  getDirectorDistrictApiResponse: {},
  getDirectorDistrictApiLoading: false,
  getUserStatusResponse: {},
  getUserStatusLoading: false,
  activeUsersResponse: {},
  activeUsersLoading: false,
  roDistrictInstituteResponse: {},
  roDistrictInstituteLoading: false,
  roMappingListLoading: false,
  roMappingListResponse: {},
  editRoResponse: {},
  editRoLoading: false,
  getUserMappingLoading: false,
  getUserMappingResponse: {},
  editRoMappingResponse: {},
  editRoMappingLoading: false,
  getRODetailResponse: {},
  getRODetailLoading: false,
  candidateVerificationDetailResponse: {},
  candidateVerificationDetailLoading: false,
  discrepancyNaturesResponse: {},
  discrepancyNaturesLoading: false,
  discrepancyTypesResponse: {},
  discrepancyTypesLoading: false,
  submitToInstituteResponse: {},
  submitToInstituteLoading: false,
  replicateFromRoResponse: {},
  replicateFromRoLoading: false,
  updateCandidatesResponse: {},
  updateCandidatesLoading: false,
  directorRejectionListResponse: {},
  directorRejectionListLoading: false,
  getDirectorCandidateDetailsResponse: {},
  getDirectorCandidateDetailLoading: false,
  downloadReportResponse: {},
  downloadReportLoading: false,
  downloadRoMappingResponse: {},
  downloadRoMappingLoading: false,
  getDownloadInstituteListResponse: {},
  getDownloadInstituteListLoading: false,
  downloadCandidateVerificationListResponse: {},
  downloadCandidateVerificationListLoading: false,
  getRoMappingDistrictsResponse: {},
  getRoMappingDistrictsLoading: false,

  getRoListApi: async (payload: any) => {
    const recommendedStatus = payload?.status || 'All';
    const page = payload?.page || 1;
    const limit = payload?.limit;
    const academicYearIds = payload?.academicYear || 'All';
    const search = payload?.search || '';

    return apiWrapper({
      url: `/director/user-management/ro/list?search=${search}&academicYearIds=${academicYearIds}&status=${recommendedStatus}&page=${page}&limit=${limit}`,
      method: 'get',
      set,
      setData: 'roListDataResponse',
      loadingKey: 'roListLoading',
    });
  },
  updateRoStatusApi: async (payload: any) => {
    return apiWrapper({
      url: `/director/user-management/ro/${payload?.userId}/update-status`,
      method: 'patch',
      set,
      payloadData: payload,
      setData: 'updateRoStatusStatusResponse',
      loadingKey: 'updateRoStatusStatusLoading',
    });
  },

  addRoMappingApi: async (payload: any) => {
    return apiWrapper({
      url: '/director/ro-institute-mapping/map',
      method: 'post',
      set,
      payloadData: payload,
      setData: 'roDataResponse',
      loadingKey: 'roLoading',
    });
  },
  getEditRoMappingApi: async (payload: any) => {
    return apiWrapper({
      url: `/director/user-management/get-ro/${payload.id}`,
      method: 'get',
      set,
      payloadData: payload,
      setData: 'getEditRoDataResponse',
      loadingKey: 'getEditRoLoading',
    });
  },

  getInstituteListApi: async (payload: any) => {
    // &academicYearIds=${payload.academicYearIds}
    return apiWrapper({
      url: `/director/candidate-verification/institutes/list?search=${payload.search}&courseNames=${payload.course}&recommendedStatus=${payload.status}&page=${payload?.page}&limit=${payload?.limit}&academicYearIds=${payload?.academicYearIds}`,

      method: 'get',
      set,
      setData: 'instituteListDataResponse',
      loadingKey: 'instituteListLoading',
    });
  },

  bulkUpdateCandidateStatusApi: async (payload: any) => {
    return apiWrapper({
      url: '/director/candidate-verification/bulk-update-candidate-status',
      method: 'post',
      set,
      payloadData: payload,
      setData: 'bulkUpdateStatusResponse',
      loadingKey: 'bulkUpdateStatusLoading',
    });
  },

  getCourseCandidatesListApi: async (payload: any) => {
    return apiWrapper({
      url: `/director/candidate-verification/institute/${payload.instituteId}/course/${payload.courseId}/candidates/list?academicYearId=${payload.academicYearId}&page=${payload?.page}&limit=${payload?.limit}`,
      // 'http://localhost:4000/director/candidate-verification/institute/081ba931-8c80-4da1-87e0-a7c8de7b3a8e/course/8e5cbca3-0c18-43f5-be76-f190679906c7/candidates/list' \
      method: 'get',
      set,
      setData: 'courseCandidatesListDataResponse',
      loadingKey: 'courseCandidatesListLoading',
    });
  },

  UpdateCandidateStatusApi: async (payload: any) => {
    return apiWrapper({
      url: '/director/candidate-verification/candidates',
      method: 'post',
      set,
      payloadData: payload,
      setData: 'UpdateStatusResponse',
      loadingKey: 'UpdateStatusLoading',
    });
  },

  // /director/dashboard
  getDirectorDashboardApi: async (payload: any) => {
    return apiWrapper({
      url: `/director/dashboard?academicYearId=${payload.academicYearId}`,
      method: 'get',
      set,
      setData: 'dashboardDataResponse',
      loadingKey: 'dashboardDataLoading',
    });
  },

  getRejectedInstitutesApi: async (payload: any) => {
    return apiWrapper({
      url: `/director/candidate-verification/summary?courseId=${payload.courseId}&instituteId=${payload.instituteId}&page=${payload?.page}&limit=${payload?.limit}`,
      method: 'get',
      set,
      setData: 'rejectedInstitutesResponse',
      loadingKey: 'rejectedInstitutesLoading',
    });
  },

  getRejectedCandidatesApi: async (payload: any) => {
    return apiWrapper({
      url: `/director/candidate-verification/detail?courseId=${payload.courseId}&instituteId=${payload.instituteId}&page=${payload?.page}&limit=${payload?.limit}`,
      method: 'get',
      set,
      setData: 'rejectedCandidatesResponse',
      loadingKey: 'rejectedCandidatesLoading',
    });
  },

  getDropdownInstituteListApi: async () => {
    return apiWrapper({
      url: `/dropdown/institutes/list`,
      method: 'get',
      set,
      setData: 'dropdownInstituteList',
      loadingKey: 'dropdownInstituteListLoading',
    });
  },

  getCoursesByInstituteApi: async (payload: any) => {
    return apiWrapper({
      url: `/dropdown/${payload.instituteId}/courses`,
      method: 'get',
      set,
      setData: 'coursesByInstituteResponse',
      loadingKey: 'coursesByInstituteLoading',
    });
  },

  getNotRecommendedCandidates: async () => {
    return apiWrapper({
      url: `/director/reports/not-recommended`,
      method: 'get',
      set,
      setData: 'NotRecommendedResponse',
      loadingKey: 'NotRecommendedLoading',
    });
  },

  getInstituteSummary: async () => {
    return apiWrapper({
      url: `/director/reports/institute-summary-performa-a`,
      method: 'get',
      set,
      setData: 'InstituteSummaryResponse',
      loadingKey: 'InstituteSummaryLoading',
    });
  },

  getActiveUsersApi: async (payload: any) => {
    return apiWrapper({
      url: `/director/ro-institute-mapping/district/${payload.districtId}/active-users?get=${payload.get}`,
      method: 'get',
      set,
      setData: 'activeUsersResponse',
      loadingKey: 'activeUsersLoading',
    });
  },

  getRoDistrictInstituteApi: async (payload: { districtId: string }) => {
    return apiWrapper({
      url: `/director/ro-institute-mapping/district/${payload.districtId}/institutes`,
      method: 'get',
      set,
      setData: 'roDistrictInstituteResponse',
      loadingKey: 'roDistrictInstituteLoading',
    });
  },

  getRoMappingList: async (payload: any) => {
    return apiWrapper({
      url: `/director/ro-institute-mapping/mapped?search=${payload.search}&academicYearIds=${payload.academicYearIds}&page=${payload.page}&limit=${payload.limit}`,
      method: 'get',
      set,
      setData: 'roMappingListResponse',
      loadingKey: 'roMappingListLoading',
    });
  },

  getUserMapping: async (payload: any) => {
    return apiWrapper({
      url: `/director/ro-institute-mapping/mapping/${payload.id}`,
      method: 'get',
      set,
      data: payload,
      setData: 'getUserMappingResponse',
      loadingKey: 'getUserMappingLoading',
    });
  },

  editRoMappingApi: async (payload: any) => {
    return apiWrapper({
      url: '/director/ro-institute-mapping/map',
      method: 'post',
      set,
      payloadData: payload,
      setData: 'editRoMappingResponse',
      loadingKey: 'editRoMappingLoading',
    });
  },

  addRoApi: async (payload: any) => {
    return apiWrapper({
      url: '/director/user-management/add-ro',
      method: 'post',
      set,
      payloadData: payload,
      setData: 'roDataResponse',
      loadingKey: 'roLoading',
    });
  },

  getRODetailApi: async (payload: any) => {
    return apiWrapper({
      url: `/director/user-management/get-ro/${payload?.id}`,
      method: 'get',
      set,
      setData: 'getRODetailResponse',
      loadingKey: 'getRODetailLoading',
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
  getDirectorCourseListingApi: async () => {
    return apiWrapper({
      url: `/dropdown/director-courses`,
      method: 'get',
      set,
      setData: 'getDirectorCourseListingResponse',
      loadingKey: 'getDirectorCourseListingLoading',
    });
  },

  getDirectorStateApi: async () => {
    return apiWrapper({
      url: `dropdown/states`,
      method: 'get',
      set,
      setData: 'getDirectorStateResponse',
      loadingKey: 'getDirectorStateApiLoading',
    });
  },

  getDirectorDistrictApi: async (payload: { stateId: string }) => {
    return apiWrapper({
      url: `/director/user-management/state/${payload?.stateId}/districts`,
      method: 'get',
      set,
      setData: 'getDirectorDistrictApiResponse',
      loadingKey: 'getDirectorDistrictApiLoading',
    });
  },

  getRoMappingDistrictsApi: async (payload: any) => {
    let url = `/director/ro-institute-mapping/state/${payload?.stateId}/districts`;
    if (payload.selectedRO) {
      url += `?selectedRO=${payload.selectedRO}`;
    }
    return apiWrapper({
      url,
      method: 'get',
      set,
      setData: 'getRoMappingDistrictsResponse',
      loadingKey: 'getRoMappingDistrictsLoading',
    });
  },

  getUserStatusApi: async () => {
    return apiWrapper({
      url: `dropdown/user/statuses`,
      method: 'get',
      set,
      setData: 'getUserStatusResponse',
      loadingKey: 'getUserStatusLoading',
    });
  },
  editRoApi: async (payload: any, id: string) => {
    return apiWrapper({
      url: `director/user-management/update-ro/${id}`,
      method: 'put',
      set,
      payloadData: payload,
      setData: 'editRoResponse',
      loadingKey: 'editRoLoading',
    });
  },

  getCandidateVerificationDetailApi: async (payload: any) => {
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
      set,
      setData: 'candidateVerificationDetailResponse',
      loadingKey: 'candidateVerificationDetailLoading',
    });
  },

  getDiscrepancyNaturesApi: async (payload: any) => {
    const encodedType = payload ? encodeURIComponent(payload) : '';
    return apiWrapper({
      url: `/director/candidate-verification/discrepancy/natures?type=${encodedType}`,
      method: 'get',
      set,
      setData: 'discrepancyNaturesResponse',
      loadingKey: 'discrepancyNaturesLoading',
    });
  },

  getDiscrepancyTypesApi: async () => {
    return apiWrapper({
      url: '/director/candidate-verification/discrepancy/types',
      method: 'get',
      set,
      setData: 'discrepancyTypesResponse',
      loadingKey: 'discrepancyTypesLoading',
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

  replicateFromRoApi: async (payload: any) => {
    return apiWrapper({
      url: '/director/candidate-verification/candidates/replicate-from-ro',
      method: 'post',
      set,
      payloadData: payload,
      setData: 'replicateFromRoResponse',
      loadingKey: 'replicateFromRoLoading',
    });
  },

  updateCandidatesApi: async (payload: any) => {
    return apiWrapper({
      url: '/director/candidate-verification/candidates',
      method: 'post',
      set,
      payloadData: payload,
      setData: 'updateCandidatesResponse',
      loadingKey: 'updateCandidatesLoading',
    });
  },

  directorRejectionListApi: async () => {
    return apiWrapper({
      url: `director/candidate-verification/discrepancy/types`,
      method: 'get',
      set,
      setData: 'directorRejectionListResponse',
      loadingKey: 'directorRejectionListLoading',
    });
  },

  getDirectorCandidateDetailApi: async (payload: any) => {
    return apiWrapper({
      url: `director/candidate-verification/candidate/${payload?.id}/details`,
      method: 'get',
      set,
      setData: 'getDirectorCandidateDetailsResponse',
      loadingKey: 'getDirectorCandidateDetailLoading',
    });
  },

  downloadReportApi: async (payload: any) => {
    const recommendedStatus = payload?.status || 'All';
    const page = payload?.page;
    const academicYearIds = payload?.academicYear || 'All';
    const search = payload?.search || '';

    return apiWrapper({
      url: `/director/user-management/ro/list?search=${search}&academicYearIds=${academicYearIds}&status=${recommendedStatus}&page=${page}&limit=${Number.MAX_SAFE_INTEGER}&format=${payload.format}`,
      method: 'get',
      config: { responseType: 'blob' },

      set,
      setData: 'downloadReportResponse',
      loadingKey: 'downloadReportLoading',
    });
  },

  downloadRoMappingApi: async (payload: any) => {
    return apiWrapper({
      url: `/director/ro-institute-mapping/mapped?search=${payload.search}&academicYearIds=${payload.academicYearIds}&page=${payload.page}}&limit=${Number.MAX_SAFE_INTEGER}&format=${payload.format}`,
      method: 'get',
      config: { responseType: 'blob' },

      set,
      setData: 'downloadRoMappingResponse',
      loadingKey: 'downloadRoMappingLoading',
    });
  },

  getDownloadInstituteListApi: async (payload: any) => {
    // &academicYearIds=${payload.academicYearIds}
    return apiWrapper({
      url: `/director/candidate-verification/institutes/list?search=${payload.search}&courseNames=${payload.course}&recommendedStatus=${payload.status}&page=${payload?.page}&limit=${Number.MAX_SAFE_INTEGER}&format=${payload.format}&academicYearIds=${payload?.academicYearIds}`,
      config: { responseType: 'blob' },

      method: 'get',
      set,
      setData: 'getDownloadInstituteListResponse',
      loadingKey: 'getDownloadInstituteListLoading',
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
}));
