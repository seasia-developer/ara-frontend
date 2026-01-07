export const ROUTEPATH = {
  LOGIN: { path: '/login', name: 'login' },
  DASHBOARD: { path: '/', name: 'Dashboard' },
  APPLICATION: {
    path: '/applications',
    name: 'Applications',
  },
  PAYMENT: { path: '/payments', name: 'Payment Management' },
  ADMISSIONCANCEL: {
    path: '/admission-cancellation',
    name: 'Admission Cancellation',
  },
  GRIEVANCES: { path: '/grievances', name: 'Review Management' },
  REPORTS: { path: '/reports', name: 'Reports' },
  CANDIDATE_VALIDATION: {
    path: '/candidate-validation',
    name: 'Candidate Verification',
  },
  FINAL_SUBMISSION: { path: '/final-submission', name: 'Final Proposal Submission' },
  USER_MANAGEMENT: { path: '/user-management', name: 'User Management' },
  MAPPING: { path: '/mapping', name: 'SO Mapping' },
  CANDIDATE_VERIFICATION: {
    path: '/candidate-verification',
    name: 'Candidate Verification',
  },
  RO_REPORTS: { path: '/reports', name: 'Reports' },
  REJECTED_CANDIDATED: {
    path: '/rejected-candidates',
    name: 'Rejected Candidates',
  },
  INSTITUTE_PAYMENTS: { path: '/institute-payments', name: 'Institute Payments' },
  ARA_COMMITTEE: { path: '/ara-committee', name: 'ARA Committee' },
  CONFIGURATION: { path: '/configuration', name: 'Configuration' },
  GRIEVANCE_OVERVIEW: {
    path: '/review-overview',
    name: 'Review Overview',
  },
  CANDIDATE_CANCEL_ADMISSION: {
    path: '/cancel-admission',
    name: 'Cancel Admission',
  },
  CONFIGURE_HEARING: { path: '/configure-hearing', name: 'Configure Hearing' },
    CONFIGURE_HEARING_CANDIDATE: { path: '/configure-meeting', name: 'Hearing Meeting' },
  GRIEVANCE_STATUS: { path: '/review-status', name: 'Review Status' },
  WORKFLOW_CONFIGURATION: {
    path: '/workflow-configuration',
    name: 'Workflow Configuration',
  },
  COMMUNICATION_SETTINGS: {
    path: '/communication-settings',
    name: 'Communication Settings',
  },
  METTINGS_SCHEDULING: {
    path: '/mettings-scheduling',
    name: 'Mettings Scheduling',
  },
  APPEALS_CONFIGURATION: {
    path: '/appeals-configuration',
    name: 'Appeals Configuration',
  },
  ROLE_NAMING: { path: '/role-naming', name: 'Role Naming' },
  REJECTION_RESOURCES: {
    path: '/rejection-resources',
    name: 'Rejection Resources',
  },
  PAYMENT_SETTINGS: { path: '/payment-settings', name: 'Payment Settings' },
  RO_MAPPING: { path: '/ro-mapping', name: 'Ro Mapping' },
};

export const ROLETYPE = {
  INSTITUTE_ROLE: 'Institute',
  SO_ROLE: 'SO',
  RO_ROLE: 'RO',
  DIRECTOR_ROLE: 'Director',
  ARA_SPOC_ROLE: 'ARA SPOC',
  ARA_GRIEVANCE_SPOC_ROLE: 'ARA Grievance Officer',
  CANDIDATE_PORTAL_ROLE: 'Candidate',
  ADMIN_ROLE: 'Admin',
};
export type RoleType = (typeof ROLETYPE)[keyof typeof ROLETYPE];
