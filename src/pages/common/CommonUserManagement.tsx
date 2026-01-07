import { ROLETYPE } from "../../utils/constant/path";
import RoUserManagementPage from "../roRole/userManagement/UserManagementPage"
import DirectorUserManagementPage from "../directorRole/userManagement/UserManagementPage"
import AraSpocUserManagementPage from "../araSpocRole/userManagement/UserManagementPage"
import AdminUserManagementPage from "../adminRole/userManagement/UserManagementPage"
import { getUserdetails } from "../../utils/userUtils/userUtils";
// import CandiateValidationPage from "../institueRole/candidateValidation/CandiateValidationPage";

const CommonUserManagement = () => {

    const { role } = getUserdetails()
    const renderUserManagementPage = () => {
        switch (role) {
            // case ROLETYPE.INSTITUTE_ROLE:
            //     return<CandiateValidationPage />;
            case ROLETYPE.RO_ROLE:
                return <RoUserManagementPage />;
            case ROLETYPE.DIRECTOR_ROLE:
                return <DirectorUserManagementPage />;
            case ROLETYPE.ARA_SPOC_ROLE:
                return <AraSpocUserManagementPage />;
            case ROLETYPE.ADMIN_ROLE:
                return <AdminUserManagementPage />;
            default:
                return <div>No User Management page for this role.</div>;
        }
    };
    return <div>{renderUserManagementPage()}</div>;

}
export default CommonUserManagement