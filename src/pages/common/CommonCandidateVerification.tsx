import { ROLETYPE } from "../../utils/constant/path.tsx";

import RoCandidateVerificationPage from "../roRole/candidateVerification/CandidateVerificationPage";
import DirectorCandidateVerificationPage from "../directorRole/CandidateVerification/CandidateVerificationPage"
import { getUserdetails } from "../../utils/userUtils/userUtils.ts";


const CommonCandidateVerification = () => {
    const { role } = getUserdetails()
    const renderCandidateVerficationPage = () => {
        switch (role) {
            case ROLETYPE.RO_ROLE:
                return <RoCandidateVerificationPage />;
            case ROLETYPE.DIRECTOR_ROLE:
                return <DirectorCandidateVerificationPage />;
            default:
                return <div>No Report page for this role.</div>;
        }
    };
    return <div>{renderCandidateVerficationPage()}</div>;

}
export default CommonCandidateVerification