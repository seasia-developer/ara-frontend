import { JSX, lazy } from 'react';
import LazyLoad from '../utils/common/lazyLoad';
import { ROLETYPE, ROUTEPATH } from '../utils/constant/path';
import {
  BarChartIcon,
  CheckCircleIcon,
  DashboardIcon,
  DescriptionIcon,
  IconPeople,
  // DescriptionIcon,
  PaymentIcon,
  ReportProblemIcon,
} from '../assets/Sidebar/SidebarIcon';
import CandidateDetailsPage from '../pages/institueRole/candidateValidation/CandidateDetailsPage';
import InstituteDetails from '../pages/soRole/candidateValidation/InstituteDetails';
import CandidateDeatils from '../pages/soRole/candidateValidation/CandidateDeatils';
import RaiseGrievance from '../pages/institueRole/grievances/RaiseGrievance';
import CandidateVerificationDetails from '../pages/roRole/candidateVerification/CandidateVerificationDetails';
import CandidateVerificationDirector from '../pages/directorRole/CandidateVerification/CandidateVerificationDetails';
import MappingDetails from '../pages/roRole/mapping/MappingDetails';
import CreateAraMeeting from '../pages/araSpocRole/araCommittee/AraCommiteeMeeting';
import ScheduledMeeting from '../pages/araSpocRole/araCommittee/ScheduleMeeting';
import AraInstituteDetails from '../pages/araSpocRole/araCommittee/AraInstituteDetails';
import AdmissionCancellation from '../pages/institueRole/admissionCancellation/AdmissionCancellation';
import FinalSubmission from '../pages/institueRole/finalSubmission/FinalSubmission';
import FinalSubmissionDetails from '../pages/institueRole/finalSubmission/FinalSubmissionDetails';
import PaymentDetails from '../pages/institueRole/payments/PaymentDetails';
import CandidateDetails from '../pages/roRole/candidateVerification/CandidateDetails';
import DirectorCandidateDetails from '../pages/directorRole/CandidateVerification/DirectorCandidateDetails';
import SpocPaymentDetails from '../pages/araSpocRole/institutePayments/SpocPaymentDetails';
import SpocCandidateVerification from '../pages/araSpocRole/araCommittee/SpocCandidateVerification';
import SpocCandidateDetails from '../pages/araSpocRole/araCommittee/SpocCandidateDetails';
import GrievanceCandidates from '../pages/araReviewSpocRole/grievanceOverview/GrievanceCandidates';
import RaiseHearingRequest from '../pages/candidateRole/dashboard/RaiseHearingRequest';
import CancelAdmission from '../pages/candidateRole/admissionCancellation/CancelAdmission';
import ReviewSpocCandidateDetails from '../pages/araReviewSpocRole/configureHearing/ReviewSpocCandidateDetails';
import GrievanceCandidateDetails from '../pages/araReviewSpocRole/grievanceOverview/GrievanceCandidateDetails';
import ConfigureHearingCandidates from '../pages/araReviewSpocRole/configureHearing/ConfigureHearingCandidates';
import ConfigHearingMeetings from '../pages/araReviewSpocRole/configureHearing/ConfigHearingMeetings';
// import RoReport from '../pages/roRole/report/RoReport';

const LoginPage = lazy(() => import('../pages/authenticate/Login'));

const AraCommittee = lazy(
  () => import('../pages/araSpocRole/araCommittee/AraCommittee')
);
const CommonCandidateValidationPage = lazy(
  () => import('../pages/common/CommonCandidateValidation')
);

const CommonReportPage = lazy(() => import('../pages/common/CommonReport'));
const CommonUserManagementPage = lazy(
  () => import('../pages/common/CommonUserManagement')
);
const CommonCandidateVerificationPage = lazy(
  () => import('../pages/common/CommonCandidateVerification')
);
const PageNotFoundPage = lazy(() => import('../components/other/PageNotFound'));
const UnAuthorizedPage = lazy(() => import('../components/other/UnAuthorized'));
const DashboardPage = lazy(() => import('../pages/common/CommonDashboard'));
// const ApplicationPage = lazy(
//   () => import('../pages/institueRole/applications/ApplicationPage')
// );
const MappingPage = lazy(() => import('../pages/roRole/mapping/MappingPage'));
const InstitutePaymentsPage = lazy(
  () => import('../pages/araSpocRole/institutePayments/InstitutePaymentsPage')
);

const RejectedCandidatePage = lazy(
  () => import('../pages/directorRole/rejectedCandidate/RejectedCandidatePage')
);

const PaymentPage = lazy(
  () => import('../pages/institueRole/payments/PaymentPage')
);
// const PaymentDetails = lazy(
//   ()=>import('../pages/institueRole/payments/PaymentDetails')
// )
const GrievancesPage = lazy(
  () => import('../pages/institueRole/grievances/GrievancePage')
);

const WorkflowConfigurationPage = lazy(
  () =>
    import('../pages/adminRole/workflowConfiguration/WorkflowConfigurationPage')
);

const CommunicationSettingPage = lazy(
  () =>
    import('../pages/adminRole/communicationSetting/CommunicationSettingPage')
);

const MeetingSchedulingPage = lazy(
  () => import('../pages/adminRole/meetingScheduling/MeetingSchedulingPage')
);

const AppealsConfigurationPage = lazy(
  () =>
    import('../pages/adminRole/appealsConfiguration/AppealsConfigurationPage')
);

const RoleNamingPage = lazy(
  () => import('../pages/adminRole/roleNaming/RoleNamingPage')
);
const RejectionResourcePage = lazy(
  () => import('../pages/adminRole/rejectionResource/RejectionResourcePage')
);
const PaymentSettingPage = lazy(
  () => import('../pages/adminRole/paymentSetting/PaymentSettingPage')
);

const GrievanceOverviewPage = lazy(
  () =>
    import(
      '../pages/araReviewSpocRole/grievanceOverview/GrievanceOverviewPage'
    )
);

const ConfigureHearingPage = lazy(
  () =>
    import(
      '../pages/araReviewSpocRole/configureHearing/ConfigureHearingPage'
    )
);

const GrievanceStatusPage = lazy(
  () => import('../pages/candidateRole/grievanceStatus/GrievanceStatusPage')
);

const ConfigurationValidationPage = lazy(
  () =>
    import(
      '../pages/araSpocRole/configurationValidation/ConfigurationValidationPage'
    )
);

const DirectorRoMapping = lazy(
  () => import('../pages/directorRole/roMapping/mapping/MappingPage')
);

const DirectorRoMappingDetails = lazy(
  () => import('../pages/directorRole/roMapping/mapping/MappingDetails')
);

export const publicRoutes: AppRoute[] = [
  {
    path: ROUTEPATH.LOGIN.path,
    name: ROUTEPATH.LOGIN.name,
    element: LazyLoad(LoginPage),
    roles: [],
  },
  {
    path: '*',
    name: '',
    element: LazyLoad(PageNotFoundPage),
    roles: [],
  },
  {
    path: '/unauthorized',
    name: '',
    element: LazyLoad(UnAuthorizedPage),
    roles: [],
  },
];

export interface AppRoute {
  path: string;
  element: JSX.Element;
  roles: string[];
  icon?: any;
  name?: string;
}
export const protectedRoutes: AppRoute[] = [
  {
    path: ROUTEPATH.DASHBOARD.path,
    element: LazyLoad(DashboardPage),
    name: ROUTEPATH.DASHBOARD.name,
    icon: DashboardIcon,
    roles: [
      ROLETYPE.INSTITUTE_ROLE,
      ROLETYPE.SO_ROLE,
      ROLETYPE.RO_ROLE,
      ROLETYPE.DIRECTOR_ROLE,
      ROLETYPE.ARA_SPOC_ROLE,
      ROLETYPE.CANDIDATE_PORTAL_ROLE,
      ROLETYPE.ADMIN_ROLE,
    ],
  },
  {
    path: ROUTEPATH.CANDIDATE_VALIDATION.path,
    name: ROUTEPATH.CANDIDATE_VALIDATION.name,
    icon: CheckCircleIcon,
    element: LazyLoad(CommonCandidateValidationPage),
    roles: [ROLETYPE.INSTITUTE_ROLE, ROLETYPE.SO_ROLE],
  },
  // {
  //   path: ROUTEPATH.APPLICATION.path,
  //   name: ROUTEPATH.APPLICATION.name,
  //   icon: DescriptionIcon,
  //   element: LazyLoad(ApplicationPage),
  //   roles: [ROLETYPE.INSTITUTE_ROLE],
  // },
  {
    path: ROUTEPATH.PAYMENT.path,
    name: ROUTEPATH.PAYMENT.name,
    icon: PaymentIcon,
    element: LazyLoad(PaymentPage),
    roles: [ROLETYPE.INSTITUTE_ROLE],
  },
  {
    path: ROUTEPATH.FINAL_SUBMISSION.path,
    name: ROUTEPATH.FINAL_SUBMISSION.name,
    icon: CheckCircleIcon,
    element: LazyLoad(FinalSubmission),
    roles: [ROLETYPE.INSTITUTE_ROLE],
  },
  {
    path: ROUTEPATH.GRIEVANCES.path,
    name: ROUTEPATH.GRIEVANCES.name,
    element: LazyLoad(GrievancesPage),
    icon: ReportProblemIcon,
    roles: [ROLETYPE.INSTITUTE_ROLE],
  },
  {
    path: ROUTEPATH.ADMISSIONCANCEL.path,
    name: ROUTEPATH.ADMISSIONCANCEL.name,
    element: LazyLoad(AdmissionCancellation),
    icon: DescriptionIcon,
    roles: [ROLETYPE.INSTITUTE_ROLE],
  },
  {
    path: ROUTEPATH.USER_MANAGEMENT.path,
    name: ROUTEPATH.USER_MANAGEMENT.name,
    element: LazyLoad(CommonUserManagementPage),
    icon: ReportProblemIcon,
    roles: [
      // ROLETYPE.INSTITUTE_ROLE,
      ROLETYPE.RO_ROLE,
      ROLETYPE.DIRECTOR_ROLE,
      ROLETYPE.ARA_SPOC_ROLE,
      ROLETYPE.ADMIN_ROLE,
      // ROLETYPE.SO_ROLE
    ],
  },
  {
    path: ROUTEPATH.MAPPING.path,
    name: ROUTEPATH.MAPPING.name,
    icon: BarChartIcon,
    element: LazyLoad(MappingPage),
    roles: [ROLETYPE.RO_ROLE],
  },

  {
    path: ROUTEPATH.RO_MAPPING.path,
    name: ROUTEPATH.RO_MAPPING.name,
    element: LazyLoad(DirectorRoMapping),
    icon: IconPeople,
    roles: [ROLETYPE.DIRECTOR_ROLE],
  },
  {
    path: ROUTEPATH.CANDIDATE_VERIFICATION.path,
    name: ROUTEPATH.CANDIDATE_VERIFICATION.name,
    element: LazyLoad(CommonCandidateVerificationPage),
    icon: PaymentIcon,
    roles: [ROLETYPE.RO_ROLE, ROLETYPE.DIRECTOR_ROLE],
  },
    {
    path: ROUTEPATH.GRIEVANCE_OVERVIEW.path,
    name: ROUTEPATH.GRIEVANCE_OVERVIEW.name,
    element: LazyLoad(GrievanceOverviewPage),
    icon: BarChartIcon,
    roles: [ROLETYPE.ARA_GRIEVANCE_SPOC_ROLE],
  },
  {
    path: ROUTEPATH.CONFIGURE_HEARING.path,
    name: ROUTEPATH.CONFIGURE_HEARING.name,
    icon: BarChartIcon,
    element: LazyLoad(ConfigureHearingPage),
    roles: [ROLETYPE.ARA_GRIEVANCE_SPOC_ROLE],
  },
  {
    path: ROUTEPATH.CONFIGURE_HEARING_CANDIDATE.path,
    name: ROUTEPATH.CONFIGURE_HEARING_CANDIDATE.name,
    icon: BarChartIcon,
    element: LazyLoad(ConfigHearingMeetings),
    roles: [ROLETYPE.ARA_GRIEVANCE_SPOC_ROLE],
  },
  {
    path: ROUTEPATH.REPORTS.path,
    name: ROUTEPATH.REPORTS.name,
    element: LazyLoad(CommonReportPage),
    icon: BarChartIcon,
    roles: [
      ROLETYPE.INSTITUTE_ROLE,
      ROLETYPE.SO_ROLE,
      ROLETYPE.DIRECTOR_ROLE,
      ROLETYPE.ARA_SPOC_ROLE,
      ROLETYPE.ARA_GRIEVANCE_SPOC_ROLE,
      ROLETYPE.ADMIN_ROLE,
      ROLETYPE.RO_ROLE,
    ],
  },

  {
    path: ROUTEPATH.REJECTED_CANDIDATED.path,
    name: ROUTEPATH.REJECTED_CANDIDATED.name,
    element: LazyLoad(RejectedCandidatePage),
    icon: PaymentIcon,
    roles: [ROLETYPE.DIRECTOR_ROLE],
  },
  {
    path: ROUTEPATH.INSTITUTE_PAYMENTS.path,
    name: ROUTEPATH.INSTITUTE_PAYMENTS.name,
    element: LazyLoad(InstitutePaymentsPage),
    icon: BarChartIcon,
    roles: [ROLETYPE.ARA_SPOC_ROLE],
  },
  {
    path: ROUTEPATH.ARA_COMMITTEE.path,
    name: ROUTEPATH.ARA_COMMITTEE.name,
    icon: BarChartIcon,
    element: LazyLoad(AraCommittee),
    roles: [ROLETYPE.ARA_SPOC_ROLE],
  },
  {
    path: ROUTEPATH.CONFIGURATION.path,
    name: ROUTEPATH.CONFIGURATION.name,
    icon: BarChartIcon,
    element: LazyLoad(ConfigurationValidationPage),
    roles: [ROLETYPE.ARA_SPOC_ROLE],
  },
  {
    path: ROUTEPATH.CANDIDATE_CANCEL_ADMISSION.path,
    name: ROUTEPATH.CANDIDATE_CANCEL_ADMISSION.name,
    icon: BarChartIcon,
    element: LazyLoad(CancelAdmission),
    roles: [ROLETYPE.CANDIDATE_PORTAL_ROLE],
  },
  {
    path: ROUTEPATH.GRIEVANCE_STATUS.path,
    name: ROUTEPATH.GRIEVANCE_STATUS.name,
    icon: BarChartIcon,
    element: LazyLoad(GrievanceStatusPage),
    roles: [ROLETYPE.CANDIDATE_PORTAL_ROLE],
  },
  {
    path: ROUTEPATH.WORKFLOW_CONFIGURATION.path,
    name: ROUTEPATH.WORKFLOW_CONFIGURATION.name,
    icon: BarChartIcon,
    element: LazyLoad(WorkflowConfigurationPage),
    roles: [ROLETYPE.ADMIN_ROLE],
  },
  {
    path: ROUTEPATH.COMMUNICATION_SETTINGS.path,
    name: ROUTEPATH.COMMUNICATION_SETTINGS.name,
    icon: BarChartIcon,
    element: LazyLoad(CommunicationSettingPage),
    roles: [ROLETYPE.ADMIN_ROLE],
  },
  {
    path: ROUTEPATH.METTINGS_SCHEDULING.path,
    name: ROUTEPATH.METTINGS_SCHEDULING.name,
    icon: BarChartIcon,
    element: LazyLoad(MeetingSchedulingPage),
    roles: [ROLETYPE.ADMIN_ROLE],
  },
  {
    path: ROUTEPATH.APPEALS_CONFIGURATION.path,
    name: ROUTEPATH.APPEALS_CONFIGURATION.name,
    element: LazyLoad(AppealsConfigurationPage),
    icon: BarChartIcon,
    roles: [ROLETYPE.ADMIN_ROLE],
  },
  {
    path: ROUTEPATH.ROLE_NAMING.path,
    name: ROUTEPATH.ROLE_NAMING.name,
    icon: BarChartIcon,
    element: LazyLoad(RoleNamingPage),
    roles: [ROLETYPE.ADMIN_ROLE],
  },
  {
    path: ROUTEPATH.REJECTION_RESOURCES.path,
    name: ROUTEPATH.REJECTION_RESOURCES.name,
    element: LazyLoad(RejectionResourcePage),
    icon: BarChartIcon,
    roles: [ROLETYPE.ADMIN_ROLE],
  },
  {
    path: ROUTEPATH.PAYMENT_SETTINGS.path,
    name: ROUTEPATH.PAYMENT_SETTINGS.name,
    icon: BarChartIcon,
    element: LazyLoad(PaymentSettingPage),
    roles: [ROLETYPE.ADMIN_ROLE],
  },

  {
    path: '*',
    name: '',
    element: LazyLoad(PageNotFoundPage),
    roles: ['All'], // public
  },
  {
    path: '/unauthorized',
    name: '',
    element: LazyLoad(UnAuthorizedPage),
    roles: ['All'], // public
  },
  {
    path: '/candidate-validation/candidate-details/:id',
    name: '',
    element: LazyLoad(CandidateDetailsPage),
    roles: ['All'], // public
  },
  {
    path: '/candidate-validation/institute-details-so/candidate-details-so/:id',
    name: '',
    element: LazyLoad(CandidateDeatils),
    roles: ['All'], // public
  },
  {
    path: '/candidate-validation/institute-details-so/:instituteId/:courseId',
    name: '',
    element: LazyLoad(InstituteDetails),
    roles: ['All'], // public
  },
  {
    path: '/grievances/raise-grievance/:id',
    name: '',
    element: LazyLoad(RaiseGrievance),
    roles: ['All'], // public
  },
  {
    path: '/candidate-verification/institute-details-ro/:instituteId/:courseId',
    name: '',
    element: LazyLoad(CandidateVerificationDetails),
    roles: ['All'], // public
  },
  {
    path: '/candidate-verification/institute-details-ro/candidate-details-ro/:id',
    name: '',
    element: LazyLoad(CandidateDetails),
    roles: ['All'], // public
  },
  {
    path: '/mapping/mapping-details-ro',
    name: '',
    element: LazyLoad(MappingDetails),
    roles: ['All'], // public
  },
  {
    path: '/candidate-verification/institute-details-director/:instituteParamsId/:courseParamsId',
    name: '',
    element: LazyLoad(CandidateVerificationDirector),
    roles: ['All'], // public
  },
  {
    path: '/ara-committee/create-ara-meeting',
    name: '',
    element: LazyLoad(CreateAraMeeting),
    roles: ['All'], // public
  },
  {
    path: '/ara-committee/ara-scheduled-meeting/:id',
    name: '',
    element: LazyLoad(ScheduledMeeting),
    roles: ['All'], // public
  },
  {
    path: '/ara-committee/ara-institute-details/:id',
    name: '',
    element: LazyLoad(AraInstituteDetails),
    roles: ['All'], // public
  },
  {
    path: '/payments/payment-details/:id',
    name: '',
    element: LazyLoad(PaymentDetails),
    roles: ['All'], // public
  },

  {
    path: '/final-submission/candidate-details/:id',
    name: '',
    element: LazyLoad(FinalSubmissionDetails),
    roles: ['All'], // public
  },

  {
    path: '/ro-mapping/mapping-details',
    name: '',
    element: LazyLoad(DirectorRoMappingDetails),
    roles: ['All'], // public
  },

  {
    path: '/candidate-verification/institute-details-director/candidate-details-director/:id',
    name: '',
    element: LazyLoad(DirectorCandidateDetails),
    roles: ['All'], // public
  },
   {
    path: '/institute-payments/payment-details/:instituteId/:departmentId',
    name: '',
    element: LazyLoad(SpocPaymentDetails),
    roles: ['All'],
  },
  {
    path:'/ara-committee/spoc-candidate-verification',
    name:'',
    element:LazyLoad(SpocCandidateVerification),
    roles:['All'],
  },
  {
    path:'/ara-committee/spoc-candidate-verification/candidate-details',
    name:'',
    element:LazyLoad(SpocCandidateDetails),
    roles:['All'],
  },
  // /review-overview
  {
    path:'/review-overview/:id',
    name:'',
    element:LazyLoad(GrievanceCandidates),
    roles:['All'],
  },
    {
    path:'/configure-meeting/candidates',
    name:'',
    element:LazyLoad(ConfigureHearingCandidates),
    roles:['All'],
  },
  {
    path:'/configure-meeting/candidates/candidate-details',
    name:'',
    element:LazyLoad(ReviewSpocCandidateDetails),
    roles:['All'],
  },
   {
    path:'/review-overview/candidate-details',
    name:'',
    element:LazyLoad(GrievanceCandidateDetails),
    roles:['All'],
  },
  // candidate 
  {
    path:'/raise-hearing-request/:id',
    name:'',
    element:LazyLoad(RaiseHearingRequest),
    roles:['All'],
  },
 
];
