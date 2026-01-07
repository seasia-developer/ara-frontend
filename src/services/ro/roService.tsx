import { create } from 'zustand';
import { apiWrapper } from '../../components/interceptor/apiWrapper';

interface roServiceState {
  getUserManagementROApi: any;
  getUserManagementROResponse: any;
  getUserManagementROLoading: boolean;
  getROMappingApi: any;
  getROMappingResponse: any;
  getROMappingLoading: boolean;
  getROCandidateVerificationApi: any;
  getROCandidateVerificationResponse: any;
  getROCandidateVerificationLoading: boolean;
  addNewSoApi: any;
  addNewSoResponse: any;
  addNewSoLoading: boolean;
  updateSoApi: any;
  updateMappingResponse: any;
  updateMappingLoading: boolean;
  getROActiveSOApi: any;
  getROActiveSOResponse: any;
  getROActiveSOLoading: boolean;
  getROInstitutesApi: any;
  getRoStateApi: any;
  getRoDistrictApi: any;
  addSoApi: any;
  addMappingResponse: any;
  addMappingLoading: boolean;
  getROInstitutesResponse: any;
  getRoStateResponse: any;
  getRoDistrictResponse: any;
  getROInstitutesLoading: boolean;
  getRoStateLoading: boolean;
  getRoDistrictLoading: boolean;
  candidateActionApi: any;
  candidateActionResponse: any;
  candidateActionLoading: boolean;
  candidateDetailsApi: any;
  candidateDetailsApiResponse: any;
  candidateDetailsApiLoading: boolean;
  downloadCandidatesApi: any;
  getCurrentAcademicYearApi: any;
  currentAcademicDetailsResponse: any;
  currentAcademicDetailsLoading: boolean;
  getROSoInstitutesApi: any;
  getROSOInstitutesResponse: any;
  getROSOInstitutesLoading: boolean;
  soDeleteApi: any;
  soDeleteResponse: any;
  soDeleteLoading: boolean;
  getRoDashboardApi: any;
  getRODashboardResponse: any;
  RoRejectionListApi: any;
  RoRejectionListResponse: any;
  RoRejectionListLoading: any;
  getRODashboardLoading: false;
  RoGetNatureListApi: any;
  RoGetNatureListResponse: any;
  RoGetNatureListLoading: any;

  updateSOApi: any;
  updateSOResponse: any;
  updateSOLoading: any;
  getRoDepartmentApi: any;
  getRoDepartmentApiResponse: any;
  getRoDepartmentApiLoading: boolean;
  getMappingDataApi: any;
  getMappingDataApiResponse: any;
  getMappingDataApiLoading: boolean;
  updateMappingApi: any;
  updateMappingApiResponse: any;
  updateMappingApiLoading: boolean;
  getROCandidateDetailApi: any;

  getROCandidateDetailResponse: any;

  getROCandidateDetailLoading: any;
  replicateCandidateActionApi: any;
  replicateCandidateActionResponse: any;
  replicateCandidateActionLoading: any;
  submitToDirectorApi: any;
  submitToDirectorResponse: any;
  submitToDirectorLoading: any;
  downloadRoManagentApi: any;
  downloadRoManagentResponse: any;
  downloadRoManagentLoading: any;

  getROCourseListingApi: any;
  getROCourseListingResponse: any;
  getROCourseListingLoading: any;

  getSODetailApi: any;
  getSODetailResponse: any;
  getSODetailLoading: boolean;

  getRoUserManagementDistrictsApi: any;
  getRoUserManagementDistrictsResponse: any;
  getRoUserManagementDistrictsLoading: boolean;

  getRoSoMappingDistrictsApi: any;
  getRoSoMappingDistrictsResponse: any;
  getRoSoMappingDistrictsLoading: boolean;
}
export const roService = create<roServiceState>((set) => ({
  getUserManagementROResponse: {},
  getUserManagementROLoading: false,
  getROMappingResponse: {},
  getROMappingLoading: false,
  getROCandidateVerificationResponse: {},
  getROCandidateVerificationLoading: false,
  addNewSoResponse: {},
  addNewSoLoading: false,
  getROActiveSOResponse: {},
  getROActiveSOLoading: false,
  getROInstitutesResponse: {},
  getRoStateResponse: {},
  getRoDistrictResponse: {},
  getROInstitutesLoading: false,
  getRoStateLoading: false,
  addMappingResponse: {},
  addMappingLoading: false,
  getRoDistrictLoading: false,
  updateMappingResponse: {},
  updateMappingLoading: false,
  candidateActionResponse: {},
  candidateActionLoading: false,
  candidateDetailsApiResponse: {},
  candidateDetailsApiLoading: false,
  currentAcademicDetailsResponse: {},
  currentAcademicDetailsLoading: false,
  getROSOInstitutesResponse: {},
  getROSOInstitutesLoading: false,
  soDeleteResponse: {},
  soDeleteLoading: false,
  getRODashboardResponse: {},
  getRODashboardLoading: false,
  updateSOResponse: {},
  updateSOLoading: false,
  getRoDepartmentApiResponse: {},
  getRoDepartmentApiLoading: false,
  getMappingDataApiResponse: {},
  getMappingDataApiLoading: false,
  updateMappingApiResponse: {},
  updateMappingApiLoading: false,
  RoRejectionListResponse: {},
  RoRejectionListLoading: false,
  RoGetNatureListResponse: {},
  RoGetNatureListLoading: false,
  getROCandidateDetailResponse: {},
  getROCandidateDetailLoading: false,
  replicateCandidateActionResponse: {},
  replicateCandidateActionLoading: false,
  submitToDirectorResponse: {},
  submitToDirectorLoading: false,
  downloadRoManagentResponse: {},
  downloadRoManagentLoading: false,
  getROCourseListingResponse: {},
  getROCourseListingLoading: false,
  getSODetailResponse: {},
  getSODetailLoading: false,
  getRoUserManagementDistrictsResponse: {},
  getRoUserManagementDistrictsLoading: false,
  getRoSoMappingDistrictsResponse: {},
  getRoSoMappingDistrictsLoading: false,

  getRoDashboardApi: async (payload: any) => {
    return apiWrapper({
      url: `ro/dashboard?academicYearId=${payload.academicYearId}`,
      method: 'get',
      set,
      setData: 'getRODashboardResponse',
      loadingKey: 'getRODashboardLoading',
    });
  },

  getUserManagementROApi: async (payload: any) => {
    const recommendedStatus = payload?.status || 'All';
    const page = payload?.page || 1;
    const limit = payload?.limit || 5;
    const academicYearIds = payload?.academicYear || 'All';
    const search = payload?.search || '';
    // const status = payload?.status || "";
    return apiWrapper({
      url: `/ro/user-management/so/list?search=${search}&academicYearIds=${academicYearIds}&status=${recommendedStatus}&page=${page}&limit=${limit}`,
      method: 'get',
      set,
      setData: 'getUserManagementROResponse',
      loadingKey: 'getUserManagementROLoading',
    });
  },

  getROMappingApi: async (payload: any) => {
    return apiWrapper({
      url: `ro/so-institute-mapping/mapped?search=${payload.search}&academicYearIds=${payload.academicYearIds}&page=${payload.page}&limit=${payload.limit}`,
      method: 'get',
      set,
      setData: 'getROMappingResponse',
      loadingKey: 'getROMappingLoading',
    });
  },

  getROCandidateVerificationApi: async (payload: any) => {
    const recommendedStatus = payload?.courseStatus || 'All';
    const page = payload?.page || 1;
    const limit = payload?.limit || 5;
    const academicYearIds = payload?.academicYear || 'All';
    const search = payload?.search || '';

    return apiWrapper({
      url: `/ro/candidate-verification/institutes/list?search=${search}&academicYearIds=${academicYearIds}&recommendedStatus=${recommendedStatus}&page=${page}&limit=${limit}`,
      method: 'get',
      set,
      setData: 'getROCandidateVerificationResponse',
      loadingKey: 'getROCandidateVerificationLoading',
    });
  },

  getROActiveSOApi: async (payload: any) => {
    return apiWrapper({
      url: `ro/so-institute-mapping/district/${payload.districtId}/active-users?get=${payload.get}`,
      method: 'get',
      set,
      setData: 'getROActiveSOResponse',
      loadingKey: 'getROActiveSOLoading',
    });
  },

  getRoDepartmentApi: async () => {
    return apiWrapper({
      url: `/ro/so-institute-mapping/department-list`,
      method: 'get',
      set,
      setData: 'getRoDepartmentApiResponse',
      loadingKey: 'getRoDepartmentApiLoading',
    });
  },

  getMappingDataApi: async (payload: any) => {
    return apiWrapper({
      url: `/ro/so-institute-mapping/mapping/${payload.id}`,
      method: 'get',
      set,
      setData: 'getMappingDataApiResponse',
      loadingKey: 'getMappingDataApiLoading',
    });
  },
  // /update/:soId

  updateMappingApi: async (payload: any) => {
    return apiWrapper({
      url: `/ro/so-institute-mapping/update/${payload.soId}`,
      method: 'put',
      set,
      payloadData: payload,
      setData: 'updateMappingApiResponse',
      loadingKey: 'updateMappingApiLoading',
    });
  },

  getROInstitutesApi: async () => {
    return apiWrapper({
      url: `ro/so-institute-mapping/institutes`,
      method: 'get',
      set,
      setData: 'getROInstitutesResponse',
      loadingKey: 'getROInstitutesLoading',
    });
  },
  getROSoInstitutesApi: async (payload: { districtId: string }) => {
    return apiWrapper({
      url: `ro/so-institute-mapping/district/${payload.districtId}/institutes`,
      method: 'get',
      set,
      setData: 'getROSOInstitutesResponse',
      loadingKey: 'getROSOInstitutesLoading',
    });
  },
  getRoStateApi: async () => {
    return apiWrapper({
      url: `/dropdown/states`,
      method: 'get',
      set,
      setData: 'getRoStateResponse',
      loadingKey: 'getRoStateLoading',
    });
  },
  getRoDistrictApi: async (payload: { stateId: string }) => {
    return apiWrapper({
      url: `/dropdown/state/${payload.stateId}/districts`,
      method: 'get',
      set,
      setData: 'getRoDistrictResponse',
      loadingKey: 'getRoDistrictLoading',
    });
  },
  addSoApi: async (payload: any) => {
    return apiWrapper({
      url: `ro/so-institute-mapping/map`,
      method: 'post',
      payloadData: payload,
      set,
      setData: 'addMappingResponse',
      loadingKey: 'addMappingLoading',
    });
  },
  updateSoApi: async (payload: any, id: string) => {
    return apiWrapper({
      url: `ro/so-institute-mapping/update/${id}`,
      method: 'post',
      payloadData: payload,
      set,
      setData: 'updateMappingResponse',
      loadingKey: 'updateMappingLoading',
    });
  },
  addNewSoApi: async (payload: any) => {
    return apiWrapper({
      url: `/ro/user-management/add-so`,
      method: 'post',
      set,
      payloadData: payload,
      setData: 'addNewSoResponse',
      loadingKey: 'addNewSoLoading',
    });
  },
  candidateActionApi: async (payload: any) => {
    return apiWrapper({
      url: `/ro/candidate-verification/candidates`,
      method: 'post',
      set,
      payloadData: payload,
      setData: 'candidateActionResponse',
      loadingKey: 'candidateActionLoading',
    });
  },

  candidateDetailsApi: async (payload: any) => {
    const {
      courseId,
      instituteId,
      page,
      pageSize,
      search = '',
      academicYearId,
      courseNames,
      recommendedStatus,
    } = payload;

    let url = `/ro/candidate-verification/institute/${instituteId}/course/${courseId}/candidates/list?&page=${page}&limit=${pageSize}&search=${search}`;

    if (academicYearId) {
      url += `&academicYearIds=${academicYearId}`;
    }
    if (courseNames) {
      url += `&courseNames=${courseNames}`;
    }
    if (recommendedStatus) {
      url += `&recommendedStatus=${recommendedStatus}`;
    }

    return apiWrapper({
      url,
      method: 'get',
      set,
      setData: 'candidateDetailsApiResponse',
      loadingKey: 'candidateDetailsApiLoading',
    });
  },

  downloadCandidatesApi: async (payload: any) => {
    const {
      courseId,
      instituteId,
      format,
      page,
      pageSize,
      search = '',
      academicYearId,
      courseNames,
      recommendedStatus,
    } = payload;

    let url = `/ro/candidate-verification/institute/${instituteId}/course/${courseId}/candidates/list?&page=${page}&limit=${pageSize}&search=${search}&format=${format}`;

    if (academicYearId) {
      url += `&academicYearIds=${academicYearId}`;
    }
    if (courseNames) {
      url += `&courseNames=${courseNames}`;
    }
    if (recommendedStatus) {
      url += `&recommendedStatus=${recommendedStatus}`;
    }

    return apiWrapper({
      url,
      method: 'get',
      config: { responseType: 'blob' },
      set,
      setData: 'downloadCandidatesApiResponse',
      loadingKey: 'downloadCandidatesApiLoading',
    });
  },

  // current-academic-year
  getCurrentAcademicYearApi: async (payload?: any) => {
    return apiWrapper({
      url: '/dropdown/current-academic-year',
      method: 'get',
      payloadData: payload,
      set,
      setData: 'currentAcademicDetailsResponse',
      loadingKey: 'currentAcademicDetailsLoading',
    });
  },

  soDeleteApi: async (payload: any) => {
    return apiWrapper({
      url: `/ro/user-management/so/${payload?.userId}/delete`,
      method: 'delete',
      set,
      payloadData: payload,
      setData: 'soDeleteResponse',
      loadingKey: 'soDeleteLoading',
    });
  },

  getSODetailApi: async (payload: any) => {
    return apiWrapper({
      url: `ro/user-management/get-so/${payload?.id}`,
      method: 'get',
      set,
      setData: 'getSODetailResponse',
      loadingKey: 'getSODetailLoading',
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

  updateSOApi: async (id: string, payload: any) => {
    return apiWrapper({
      url: `ro/user-management/update-so/${id}`,
      method: 'put',
      set,
      payloadData: payload,
      setData: 'updateSOResponse',
      loadingKey: 'updateSOLoading',
    });
  },

  RoRejectionListApi: async () => {
    return apiWrapper({
      // url: `dropdown/rejection-reasons/ba2eac00-261e-4cdb-99c3-76c4ff1e0ad0`,
      url: `ro/candidate-verification/discrepancy/types`,
      method: 'get',
      // payloadData: payload,
      set,
      setData: 'RoRejectionListResponse',
      loadingKey: 'RoRejectionListLoading',
    });
  },
  RoGetNatureListApi: async (payload?: any) => {
    const encodedType = payload ? encodeURIComponent(payload) : '';

    return apiWrapper({
      url: `ro/candidate-verification/discrepancy/natures?type=${encodedType}`,
      method: 'get',
      set,
      setData: 'RoGetNatureListResponse',
      loadingKey: 'RoGetNatureListLoading',
    });
  },

  getROCandidateDetailApi: async (payload: any) => {
    return apiWrapper({
      url: `ro/candidate-verification/candidate/${payload?.id}/details`,
      method: 'get',
      set,
      setData: 'getROCandidateDetailResponse',
      loadingKey: 'getROCandidateDetailLoading',
    });
  },

  replicateCandidateActionApi: async (payload: any) => {
    return apiWrapper({
      url: `ro/candidate-verification/candidates/replicate-from-so`,
      method: 'post',
      set,
      payloadData: payload,
      setData: 'replicateCandidateActionResponse',
      loadingKey: 'replicateCandidateActionLoading',
    });
  },

  submitToDirectorApi: async () => {
    return apiWrapper({
      url: `ro/candidate-verification/ro-candidate-submit-director`,
      method: 'post',
      set,
      // payloadData: payload,
      setData: 'submitToDirectorResponse',
      loadingKey: 'submitToDirectorLoading',
    });
  },
  downloadRoManagentApi: async (payload: any) => {
    const recommendedStatus = payload?.status || 'All';
    const page = payload?.page || 1;
    const academicYearIds = payload?.academicYear || 'All';
    const search = payload?.search || '';

    return apiWrapper({
      url: `/ro/user-management/so/list?search=${search}&academicYearIds=${academicYearIds}&status=${recommendedStatus}&page=${page}&limit=${Number.MAX_SAFE_INTEGER}&format=${payload.format}`,
      method: 'get',
      config: { responseType: 'blob' },
      payloadData: payload,
      set,
      setData: 'downloadRoManagentResponse',
      loadingKey: 'downloadRoManagentLoading',
    });
  },

  getROCourseListingApi: async () => {
    return apiWrapper({
      url: `/dropdown/ro-courses`,
      method: 'get',
      set,
      setData: 'getROCourseListingResponse',
      loadingKey: 'getROCourseListingLoading',
    });
  },

  getRoUserManagementDistrictsApi: async (payload: { stateId: string }) => {
    return apiWrapper({
      url: `/ro/user-management/state/${payload?.stateId}/districts`,
      method: 'get',
      set,
      setData: 'getRoUserManagementDistrictsResponse',
      loadingKey: 'getRoUserManagementDistrictsLoading',
    });
  },

  getRoSoMappingDistrictsApi: async (payload: any) => {
    let url = `/ro/so-institute-mapping/state/${payload?.stateId}/districts`;
    if (payload.selectedSO) {
      url += `?selectedSO=${payload.selectedSO}`;
    }
    return apiWrapper({
      url,
      method: 'get',
      set,
      setData: 'getRoSoMappingDistrictsResponse',
      loadingKey: 'getRoSoMappingDistrictsLoading',
    });
  },
}));
