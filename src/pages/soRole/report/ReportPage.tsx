import { Box } from '@mui/material';
import GrievanceReport from './GrievanceReport';
import TitleHeader from '../../../components/component/header/TitleHeader';
const ReportPage = () => {
  return (
    <Box>
      <TitleHeader
        breadcrumbData={[
          { title: 'Dashboard', link: '/' },
          { title: 'Reports', link: '/reports' },
        ]}
        title="Reports"
        subtitle="Review and validate candidate documents and information."
        showYearOption={false}
      />

      <GrievanceReport />
    </Box>
  );
};

export default ReportPage;
