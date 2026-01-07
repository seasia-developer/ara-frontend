import { ROLETYPE } from "../../utils/constant/path";
import { getUserdetails } from "../../utils/userUtils/userUtils";
import InstitueCandidateValidationPage from "../institueRole/candidateValidation/CandiateValidationPage"
import SoCandidateValidationPage from "../soRole/candidateValidation/CandiateValidationPage"

const CommonCandidateValidation = () => {
    const { role } = getUserdetails()
    const renderReportPage = () => {
        switch (role) {
            case ROLETYPE.INSTITUTE_ROLE:
                return <InstitueCandidateValidationPage />;
            case ROLETYPE.SO_ROLE:
                return <SoCandidateValidationPage />;
            default:
                return <div>No Report page for this role.</div>;
        }
    };
    return <div>{renderReportPage()}</div>;

}
export default CommonCandidateValidation