import { Box } from '@mui/material';
import StatusCards from '../../../components/cards/StatusCards';
import DashboardHeader from '../../../components/component/header/DashboardHeader';
import {
  araSpocCardData,
  directorCardData,
  instituteCardData,
  roCardData,
  soCardData,
} from '../../../components/component/cardData/CardData';
import { ROLETYPE } from '../../../utils/constant/path';
import { getUserdetails } from '../../../utils/userUtils/userUtils';
import { useEffect, useState } from 'react';
import { instituteService } from '../../../services/institute/instituteService';
import { sosService } from '../../../services/so/soService';
import { directorService } from '../../../services/director/directorService';
import { roService } from '../../../services/ro/roService';
import { AraSpocService } from '../../../services/araSPOC/AraSpocService';
import AdmissionWorkflowStepper from '../../../components/atom/stepper/AdmissionWorkflowStepper';
import FullScreenLoader from '../../../components/loader/FullScreenLoader';

const DashboardPage = () => {
  const [selectedYear, setSelectedYear] = useState('');
  const { academicDetailsResponse } = instituteService();
  const [isInitialized, setIsInitialized] = useState(false);

  const handleYearChange = (e: any) => {
    setSelectedYear(e.target.value);
  };

  const { role }: any = getUserdetails();

  const getCardDataByRole = (role: any) => {
    switch (role) {
      case ROLETYPE.INSTITUTE_ROLE:
        return instituteCardData();
      case ROLETYPE.SO_ROLE:
        return soCardData();
      case ROLETYPE.RO_ROLE:
        return roCardData();
      case ROLETYPE.DIRECTOR_ROLE:
        return directorCardData();
         case ROLETYPE.ARA_SPOC_ROLE:
        return araSpocCardData();
      default:
        return [];
    }
  };
  const {
    getDashboardDataApi,
    getWorkflowDataApi,
    workflowDataResponse,
    dashboardLoading,
    workflowDataLoading,
  } = instituteService();
  const { getDashboardApi, getDashboardLoading } = sosService();
  const { getDirectorDashboardApi, dashboardDataLoading } = directorService();
  const { getRoDashboardApi, getRODashboardLoading } = roService();
  const { getDashboardApi: getAraSpocDashboardApi, getDashboardLoading: getAraSpocDashboardLoading } = AraSpocService();
  const loader =
    getDashboardLoading ||
    dashboardDataLoading ||
    dashboardLoading ||
    workflowDataLoading ||
    getRODashboardLoading ||
    getAraSpocDashboardLoading;
  const ROLE = localStorage.getItem('role') || '';

  useEffect(() => {
    if (!isInitialized && academicDetailsResponse?.length) {
      setSelectedYear(academicDetailsResponse[0].id);
      setIsInitialized(true);
    }
  }, [academicDetailsResponse, isInitialized]);

  useEffect(() => {
    if (!isInitialized) return;

    if (ROLE === 'Institute') {
      getDashboardDataApi({
        academicYearId: selectedYear,
      });
      getWorkflowDataApi({
        academicYearId: selectedYear,
      });
    } else if (ROLE === 'SO') {
      getDashboardApi({
        academicYearId: selectedYear,
      });
    } else if (ROLE === 'RO') {
      getRoDashboardApi({
        academicYearId: selectedYear,
      });
    } else if (ROLE === 'Director') {
      getDirectorDashboardApi({
        academicYearId: selectedYear,
      });
    } else if (ROLE === 'ARA SPOC') {
      getAraSpocDashboardApi({
        academicYearId: selectedYear,
      });
    }
  }, [selectedYear]);
  const activeStep = workflowDataResponse?.stage;

  return (
    <Box>
      {loader && <FullScreenLoader />}
      <DashboardHeader
        role={role}
        showYearOption={selectedYear}
        handleYearChange={handleYearChange}
        academicDetailsResponse={academicDetailsResponse}
      />
      <StatusCards data={getCardDataByRole(role)} />

      {role === ROLETYPE.INSTITUTE_ROLE && (
        <AdmissionWorkflowStepper activeStep={activeStep || 0} />
      )}
    </Box>
  );
};

export default DashboardPage;
