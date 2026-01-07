import { create } from 'zustand';
import { apiWrapper } from '../../../components/interceptor/apiWrapper';

interface WorkingFlowConfigurationState {
  getRoleNamingApi: any;
  getRoleNamingResponse: any;
  getRoleNamingLoading: boolean;

  updateRoleNamingApi: any;
  updateRoleNamingResponse: any;
  updateRoleNamingLoading: boolean;

  updateWorkflowConfigurationsApi: any;
  updateWorkflowConfigurationsResponse: any;
  updateWorkflowConfigurationsLoading: boolean;

  getWorkflowHierarchyApi: any;
  getWorkflowHierarchyResponse: any;
  getWorkflowHierarchyLoading: any;

  getCommunicationConfigurationApi: any;
  getCommunicationConfigurationResponse: any;
  getCommunicationConfigurationLoading: any;

  updateCommunicationConfigurationApi: any;
  updateCommunicationConfigurationResponse: any;
  updateCommunicationConfigurationLoading: boolean;
}

export const WorkingFlowConfigurationService =
  create<WorkingFlowConfigurationState>((set) => ({
    getRoleNamingResponse: {},
    getRoleNamingLoading: false,

    updateRoleNamingResponse: {},
    updateRoleNamingLoading: false,

    updateWorkflowConfigurationsResponse: {},
    updateWorkflowConfigurationsLoading: false,

    getWorkflowHierarchyResponse: {},
    getWorkflowHierarchyLoading: false,

    getCommunicationConfigurationResponse: {},
    getCommunicationConfigurationLoading: false,

    updateCommunicationConfigurationResponse: {},
    updateCommunicationConfigurationLoading: false,

    getRoleNamingApi: async () => {
      return apiWrapper({
        url: 'admin/role-naming',
        method: 'get',
        set,
        setData: 'getRoleNamingResponse',
        loadingKey: 'getRoleNamingLoading',
      });
    },

    updateRoleNamingApi: async (data: string) => {
      return apiWrapper({
        url: `admin/role-naming`,
        method: 'put',
        payloadData: data,
        set,
        setData: 'updateRoleNamingResponse',
        loadingKey: 'updateRoleNamingLoading',
      });
    },

    updateWorkflowConfigurationsApi: async (data: any) => {
      return apiWrapper({
        url: `admin/workflow-configurations/update-hierarchy`,
        method: 'put',
        payloadData: data,
        set,
        setData: 'updateWorkflowConfigurationsResponse',
        loadingKey: 'updateWorkflowConfigurationsLoading',
      });
    },

    getWorkflowHierarchyApi: async () => {
      return apiWrapper({
        url: `admin/workflow-configurations/hierarchy`,
        method: 'get',
        set,
        setData: 'getWorkflowHierarchyResponse',
        loadingKey: 'getWorkflowHierarchyLoading',
      });
    },

    getCommunicationConfigurationApi: async () => {
      return apiWrapper({
        url: `admin/communication-configurations`,
        method: 'get',
        set,
        setData: 'getCommunicationConfigurationResponse',
        loadingKey: 'getCommunicationConfigurationLoading',
      });
    },

    updateCommunicationConfigurationApi: async (id: string, data: any) => {
      return apiWrapper({
        url: `admin/communication-configurations/update-type/${id}`,
        method: 'put',
        payloadData: data,
        set,
        setData: 'updateCommunicationConfigurationResponse',
        loadingKey: 'updateCommunicationConfigurationLoading',
      });
    },
  }));
