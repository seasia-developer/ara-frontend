import {
  DocIcon,
  IconPendingFifteenDays,
  PaymentStatusIcon,
  SoStatusIcon,
  ValidationIcon,
} from '../../../assets/Sidebar/SidebarIcon';
import { directorService } from '../../../services/director/directorService';
import { instituteService } from '../../../services/institute/instituteService';
import { sosService } from '../../../services/so/soService';
import { roService } from '../../../services/ro/roService';
import { AraSpocService } from '../../../services/araSPOC/AraSpocService';
import { useNavigate } from 'react-router-dom';

const formatValue = (val: any, prefix = '', fallback = '0') =>
  typeof +val === 'number' && !isNaN(val) ? `${prefix}${val}` : fallback;

export const araSpocCardData = () => {
  const { getDashboardResponse } = AraSpocService();

  return [
    {
      title: 'Total Institutes',
      value: formatValue(getDashboardResponse?.totalInstitutes),
      icon: <ValidationIcon />,
      height: '127px',
    },
    {
      title: 'Verified by Director',
      value: formatValue(getDashboardResponse?.verifiedByDirector),
      icon: <ValidationIcon />,
      height: '127px',
    },
    {
      title: 'Pending at RO',
      value: formatValue(getDashboardResponse?.pendingAtRO),
      icon: <DocIcon />,
      height: '127px',
    },
    {
      title: 'Pending at SO',
      value: formatValue(getDashboardResponse?.pendingAtSO),
      icon: <ValidationIcon />,
      height: '127px',
    },
    {
      title: 'Payment Done',
      value: formatValue(getDashboardResponse?.paymentDone),
      icon: <PaymentStatusIcon />,
      height: '127px',
    },
    {
      title: 'Pending Payments',
      value: formatValue(getDashboardResponse?.pendingPayments),
      icon: <DocIcon />,
      height: '127px',
    },
    {
      title: 'Hearing Scheduled',
      value: formatValue(getDashboardResponse?.hearingScheduled),
      icon: <ValidationIcon />,
      height: '127px',
    },
    {
      title: 'Hearing Conducted',
      value: formatValue(getDashboardResponse?.hearingConducted),
      icon: <ValidationIcon />,
      height: '127px',
    },
    {
      title: 'Pending Hearing',
      value: formatValue(getDashboardResponse?.pendingHearing),
      icon: <ValidationIcon />,
      height: '127px',
    },
    {
      title: 'Pending Candidates for ARA Verification',
      value: formatValue(getDashboardResponse?.pendingCandidatesForARAVerification),
      icon: <ValidationIcon />,
      height: '127px',
    },
    {
      title: 'Done Candidates',
      value: formatValue(getDashboardResponse?.doneCandidates),
      icon: <DocIcon />,
      height: '127px',
    },
  ];
};

export const directorCardData = () => {
  const { dashboardDataResponse } = directorService();

  return [
    {
      title: 'No. of SOs',
      value: formatValue(dashboardDataResponse?.totalSO),
      icon: <ValidationIcon />,
      height: '127px',
    },
    {
      title: 'No. of ROs',
      value: formatValue(dashboardDataResponse?.totalRO),
      icon: <ValidationIcon />,
      height: '127px',


    },
    {
      title: 'Active SOs with no Institute Mapping',
      value: formatValue(dashboardDataResponse?.activeSOWithoutInstitute),
      icon: <DocIcon />,
      height: '127px',
    },
    {
      title: 'Institutes for Validation',
      value: formatValue(dashboardDataResponse?.totalInstitutes),
      icon: <SoStatusIcon />,
      height: '127px',
    },
    {
      title: 'Candidates for Validation',
      value: formatValue(dashboardDataResponse?.totalCandidates),
      icon: <ValidationIcon />,
      height: '127px',

    },
    {
      title: 'Candidates Validated by SO',
      value: formatValue(dashboardDataResponse?.validatedBySO),
      icon: <IconPendingFifteenDays />,
      height: '127px',

    },
    {
      title: 'Candidates Validated by RO',
      value: formatValue(dashboardDataResponse?.validatedByRO),
     icon: <ValidationIcon />,
      height: '127px',

    },
    {
      title: 'Candidates Rejected by SO',
      value: formatValue(dashboardDataResponse?.rejectedBySO),
      icon: <ValidationIcon />,
      height: '127px',

    },
    {
      title: 'Candidates Rejected by RO',
      value: formatValue(dashboardDataResponse?.rejectedByRO),
      icon: <DocIcon />,
      height: '127px',

    },

    {
      title: 'Pending validation',
      value: formatValue(dashboardDataResponse?.pendingValidation),
      icon: <ValidationIcon />,
      height: '127px',

    },
    {
      title: 'Pending < 15 days',
      value: formatValue(dashboardDataResponse?.pendingLast15),
      icon: <ValidationIcon />,
      height: '127px',

    },
    {
      title: 'Pending 15-30 days',
      value: formatValue(dashboardDataResponse?.pending15To30),
      icon: <DocIcon />,
      height: '127px',

    },
    {
      title: 'Pending > 30 days ',
      value: formatValue(dashboardDataResponse?.pendingMoreThan30),
     icon: <ValidationIcon />,
      height: '127px',

    },
  ];
};

export const roCardData = () => {
  const { getRODashboardResponse } = roService();

  return [
    {
      title: 'Total No. of SOs',
      value: formatValue(getRODashboardResponse?.totalSO),
      icon: <ValidationIcon />,

      height: '127px',
    },
    {
      title: 'No. of Active SOs',
      value: formatValue(getRODashboardResponse?.activeSO),
      icon: <ValidationIcon />,

      height: '127px',
    },
    {
      title: 'No. of Active SOs with No Institute Mapping',
      value: formatValue(getRODashboardResponse?.soWithoutMappedInstitutes),
      icon: <DocIcon />,

      height: '127px',
    },
    {
      title: 'No. of Institutes for Validation',
      value: formatValue(getRODashboardResponse?.totalInstitutes),
      icon: <ValidationIcon />,

      height: '127px',
    },
    {
      title: 'No. of Candidates for Validation',
      value: formatValue(getRODashboardResponse?.totalCandidates),
      icon: <ValidationIcon />,

      height: '127px',
    },
    {
      title: 'No. of Candidates Validated by SO',
      value: formatValue(getRODashboardResponse?.validatedBySO),
      icon: <ValidationIcon />,

      height: '127px',
    },
    {
      title: 'No. of Candidates Rejected by SO',
      value: formatValue(getRODashboardResponse?.rejectedBySO),
      icon: <DocIcon />,
      height: '127px',
    },
    {
      title: 'Pending validation',
      value: formatValue(getRODashboardResponse?.pendingValidation),
      icon: <ValidationIcon />,
      height: '127px',
    },
    {
      title: 'Pending < 15 days',
      value: formatValue(getRODashboardResponse?.pendingLast15),
      icon: <ValidationIcon />,
      height: '127px',
    },
    {
      title: 'Pending 15–30 days',
      value: formatValue(getRODashboardResponse?.pending15To30),
      icon: <DocIcon />,
      height: '127px',
    },
    {
      title: 'Pending > 30 days ',
      value: formatValue(getRODashboardResponse?.pendingMoreThan30),
      icon: <ValidationIcon />,
      height: '127px',
    },
  ];
};

export const soCardData = () => {
  const { getDashboardResponse } = sosService();

  return [
    {
      title: 'Total institutes allocated',
      value: `${getDashboardResponse?.totalInstitutesAllocated || 0}`,
      icon: <ValidationIcon />,
      height: '127px',
     
    },
    {
      title: 'Total Candidates',
      value: `${getDashboardResponse?.totalCandidates || 0}`,
      subtitle: '156/200 candidates validated',
      icon: <ValidationIcon />,
      height: '127px',
  
    },
    {
      title: 'Candidates validated',
      value: `${getDashboardResponse?.validatedBySO || 0}`,
      icon: <DocIcon />,
      height: '127px',
   
    },
    {
      title: 'Pending validation',
      value: `${getDashboardResponse?.pendingValidationBySO || 0}`,
      icon: <ValidationIcon />,
      height: '127px',
  
    },
    {
      title: 'Pending < 15 days',
      value: `${getDashboardResponse?.pending15Days || 0}`,
      icon: <ValidationIcon />,
      height: '127px',
   
    },
    {
      title: 'Pending 15-30 days',
      value: `${getDashboardResponse?.pending15To30Days || 0}`,
      icon: <DocIcon />,
      height: '127px',
     
    },
    {
      title: 'Pending > 30 days',
      value: `${getDashboardResponse?.pendingMoreThan30Days || 0}`,
      icon: <ValidationIcon />,
      height: '127px',
     
    },
  ];
};

export const instituteCardData = () => {
  const { dashboardDataResponse } = instituteService();
  const navigate = useNavigate();

  const safeFloor = (value: number | undefined | null): number | string =>
    isNaN(Math.floor(value ?? NaN)) ? '0' : Math.floor(value!);

  const safePercentage = (value: number | undefined | null): number | null =>
    isNaN(Math.floor(value ?? NaN)) ? null : Math.floor(value!);

  return [
    {
      title: 'Payment Completed',
      value: `₹ ${(
        dashboardDataResponse?.paymentSummary?.totalPaidAmount ?? 0
      ).toLocaleString('en-IN')}`,
      subtitle: `${(
        dashboardDataResponse?.paymentSummary?.pendingPaymentCount ?? 0
      ).toLocaleString('en-IN')} pending`,
      status: dashboardDataResponse?.paymentSummary?.status ?? '',
      icon: <PaymentStatusIcon />,
      progress: null,
      onClick: () => navigate('/payments'),
    },
    {
      title: 'Candidate Validation',
      value: `${safeFloor(
        dashboardDataResponse?.candidateSummary?.validatedCount || 0
      )}`,
      subtitle: `${dashboardDataResponse?.candidateSummary?.validatedCount ?? 0}/${
        dashboardDataResponse?.candidateSummary?.totalCandidates ?? 0
      } candidates validated`,
      status: dashboardDataResponse?.candidateSummary?.status ?? '',
      icon: <ValidationIcon />,
      progress: safePercentage(
        (dashboardDataResponse?.candidateSummary?.validatedCount ?? 0) /
          (dashboardDataResponse?.candidateSummary?.totalCandidates || 1) *
          100
      ),
    },
    {
      title: 'SO',
      value: `${safeFloor(
        dashboardDataResponse?.verificationSummary?.soVerification?.count ?? 0
      )}`,
      subtitle: 'Status of the SO.',
      status:
        dashboardDataResponse?.verificationSummary?.soVerification?.status ??
        '',
      icon: <SoStatusIcon />,
      progress: safePercentage(
        dashboardDataResponse?.verificationSummary?.soVerification?.count ?? 0
      ),
    },
    {
      title: 'RO',
      value: `${safeFloor(
        dashboardDataResponse?.verificationSummary?.roVerification?.count ?? 0
      )}`,
      subtitle: 'Status of the RO.',
      status:
        dashboardDataResponse?.verificationSummary?.roVerification?.status ??
        '',
      icon: <SoStatusIcon />,
      progress: safePercentage(
        dashboardDataResponse?.verificationSummary?.roVerification?.count ?? 0
      ),
    },
    {
      title: 'Director',
      value: `${safeFloor(
        dashboardDataResponse?.verificationSummary?.directorVerification
          ?.count ?? 0
      )}`,
      subtitle: 'Status of the Director.',
      status:
        dashboardDataResponse?.verificationSummary?.directorVerification
          ?.status ?? '',
      icon: <SoStatusIcon />,
      progress: safePercentage(
        dashboardDataResponse?.verificationSummary?.directorVerification
          ?.count ?? 0
      ),
    },
    {
      title: 'Approval ',
      value: `${safeFloor(
        dashboardDataResponse?.verificationSummary?.araSpocVerification?.count ?? 0
      )}`,
      subtitle: 'Status of the ARA Committee.',
      status:
        dashboardDataResponse?.verificationSummary?.araSpocVerification?.status ??
        '',
      icon: <SoStatusIcon />,
      progress: safePercentage(
        dashboardDataResponse?.verificationSummary?.araSpocVerification?.count ?? 0
      ),
    },
  ];
};
