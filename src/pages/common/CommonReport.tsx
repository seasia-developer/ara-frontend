import { ROLETYPE } from '../../utils/constant/path';
import InstitueReportPage from '../institueRole/report/ReportPage';
import SoReportPage from '../soRole/report/ReportPage';
import DirectorReportPage from '../directorRole/report/ReportPage';
import AraSpocReportPage from '../araSpocRole/report/ReportPage';
import AraGrievanceSpocReportPage from '../araReviewSpocRole/report/ReportPage';
import AdminReportPage from '../adminRole/report/ReportPage';
import { getUserdetails } from '../../utils/userUtils/userUtils';
import ReportPage from '../roRole/report/ReportPage';

const CommonReportPage = () => {
  const { role } = getUserdetails();
  const renderReportPage = () => {
    switch (role) {
      case ROLETYPE.INSTITUTE_ROLE:
        return <InstitueReportPage />;
      case ROLETYPE.SO_ROLE:
        return <SoReportPage />;
      case ROLETYPE.RO_ROLE:
        return <ReportPage />;
      case ROLETYPE.DIRECTOR_ROLE:
        return <DirectorReportPage />;
      case ROLETYPE.ARA_SPOC_ROLE:
        return <AraSpocReportPage />;
      case ROLETYPE.ARA_GRIEVANCE_SPOC_ROLE:
        return <AraGrievanceSpocReportPage />;
      case ROLETYPE.ADMIN_ROLE:
        return <AdminReportPage />;
      default:
        return <div>No Report page for this role.</div>;
    }
  };
  return <div>{renderReportPage()}</div>;
};
export default CommonReportPage;
