import { ROLETYPE } from '../../utils/constant/path';
import { getUserdetails } from '../../utils/userUtils/userUtils';
import GrievanceOverviewPage from '../araReviewSpocRole/grievanceOverview/GrievanceOverviewPage';

import CandidateDashboardPage from '../candidateRole/dashboard/DashboardPage';
import DashboardPage from './dashboard/DashboardPage';

const CommonDashboard = () => {
    const { role } = getUserdetails();

    const renderDashboard = () => {
        switch (role) {
            case ROLETYPE.INSTITUTE_ROLE:
            case ROLETYPE.SO_ROLE:
            case ROLETYPE.RO_ROLE:
            case ROLETYPE.DIRECTOR_ROLE:
                case ROLETYPE.ARA_SPOC_ROLE:
                return <DashboardPage />;
            case ROLETYPE.CANDIDATE_PORTAL_ROLE:
                return <CandidateDashboardPage />;
            case ROLETYPE.ARA_GRIEVANCE_SPOC_ROLE:
                return <GrievanceOverviewPage />
            default:
                return <div>No dashboard available for this role.</div>;
        }
    };
    return <div>{renderDashboard()}</div>;
};
export default CommonDashboard;
