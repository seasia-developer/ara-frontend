import { create } from 'zustand';
import { apiWrapper } from '../../../components/interceptor/apiWrapper';

interface UserManagementServiceState {
  getUserManagementRoleApi: any;
  getUserManagementRole: any;
  getUserManagementRoleLoading: boolean;

  getUserRoleByIdApi: any;
  getUserRoleByIdResponse: any;
  getUserRoleByIdLoading: boolean;

  updateUserStatusApi: any;
  updateUserStatusResponse: any;
  updateUserStatusLoading: boolean;

  getUserDetailsApi: any;
getUserDetailsResponse: any;
getUserDetailsLoading: any;

addUserApi: any;
addUserResponse: any;
addUserLoading: any;

getCurrentAcademicYearApi:any;
getCurrentAcademicYearResponse:any;
getCurrentAcademicYearLoading:any;

}

export const UserManagementService = create<UserManagementServiceState>(
  (set) => ({
    getUserManagementRole: {},
    getUserManagementRoleLoading: false,

    getUserRoleByIdResponse: {},
    getUserRoleByIdLoading: false,

    updateUserStatusResponse: {},
    updateUserStatusLoading: false,

    getUserDetailsResponse: {},
getUserDetailsLoading: false,

addUserResponse: {},
addUserLoading: false,

getCurrentAcademicYearResponse:{},
getCurrentAcademicYearLoading:false,

    getUserManagementRoleApi: async () => {
      return apiWrapper({
        url: '/admin/user-management/roles',
        method: 'get',
        set,
        setData: 'getUserManagementRole',
        loadingKey: 'getUserManagementRoleLoading',
      });
    },

    getUserRoleByIdApi: async (id: string) => {
      return apiWrapper({
        url: `/admin/user-management/users/role/${id}`,
        method: 'get',
        set,
        setData: 'getUserRoleByIdResponse',
        loadingKey: 'getUserRoleByIdLoading',
      });
    },

    updateUserStatusApi: async (id: string,status: any) => {
      return apiWrapper({
        url: `/admin/user-management/user/${id}/update-status`,
        method: 'patch',
        payloadData:status,
        set,
        setData: 'updateUserStatusResponse',
        loadingKey: 'updateUserStatusLoading',
      });
    },

    getUserDetailsApi: async (id: string) => {
        return apiWrapper({
          url: `/admin/user-management/user/${id}`,
          method: 'get',
          set,
          setData: 'getUserDetailsResponse',
          loadingKey: 'getUserDetailsLoading',
        });
      },

    addUserApi: async (data: any) => {
        return apiWrapper({
          url: `admin/user-management/user`,
          method: 'post',
        payloadData:data,
          set,
          setData: 'addUserResponse',
          loadingKey: 'addUserLoading',
        });
      },

      getCurrentAcademicYearApi: async () => {
        return apiWrapper({
          url: `dropdown/current-academic-year`,
          method: 'get',
          set,
          setData: 'getCurrentAcademicYearResponse',
          loadingKey: 'getCurrentAcademicYearLoading',
        });
      },
  })
);
