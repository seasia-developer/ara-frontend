import { create } from 'zustand';
import { apiWrapper } from '../../../components/interceptor/apiWrapper';

interface MeetingSchedulingState {
  getMeetingConfigurationsApi: any;
  getMeetingConfigurationsResponse: any;
  getMeetingConfigurationsLoading: boolean;

  updateMeetingConfigurationsApi: any;
  updateMeetingConfigurationsResponse: any;
  updateMeetingConfigurationsLoading: boolean;

  getAppealConfigurationsApi: any;
  getAppealConfigurationsResponse: any;
  getAppealConfigurationsLoading: boolean;

  updateAppealConfigurationsApi: any;
  updateAppealConfigurationsResponse: any;
  updateAppealConfigurationsLoading: boolean;
}

export const MeetingSchedulingService = create<MeetingSchedulingState>(
  (set) => ({
    getMeetingConfigurationsResponse: {},
    getMeetingConfigurationsLoading: false,

    updateMeetingConfigurationsResponse: {},
    updateMeetingConfigurationsLoading: false,

    getAppealConfigurationsResponse: {},
    getAppealConfigurationsLoading: false,

    updateAppealConfigurationsResponse: {},
    updateAppealConfigurationsLoading: false,

    getMeetingConfigurationsApi: async () => {
      return apiWrapper({
        url: `/admin/meeting-configurations`,
        method: 'get',
        set,
        setData: 'getMeetingConfigurationsResponse',
        loadingKey: 'getMeetingConfigurationsLoading',
      });
    },

    updateMeetingConfigurationsApi: async (id: string, data: any) => {
      console.log(id, 'checkidData', data);
      return apiWrapper({
        url: `/admin/meeting-configurations/update/${id}`,
        method: 'put',
        payloadData: data,
        set,
        setData: 'updateMeetingConfigurationsResponse',
        loadingKey: 'updateMeetingConfigurationsLoading',
      });
    },

    getAppealConfigurationsApi: async () => {
      return apiWrapper({
        url: `/admin/appeal-configurations`,
        method: 'get',
        set,
        setData: 'getAppealConfigurationsResponse',
        loadingKey: 'getAppealConfigurationsLoading',
      });
    },

    updateAppealConfigurationsApi: async (id: string,data: any) => {
      return apiWrapper({
        url: `/admin/appeal-configurations/update/${id}`,
        method: 'put',
        payloadData: data,
        set,
        setData: 'updateAppealConfigurationsResponse',
        loadingKey: 'updateAppealConfigurationsLoading',
      });
    },
  })
);
