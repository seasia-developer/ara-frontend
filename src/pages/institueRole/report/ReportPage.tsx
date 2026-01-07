import { Box, Stack, Typography } from '@mui/material';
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
        subtitle="Generate and download various reports"
        showYearOption={false}
      />
      <Box>
        <Stack
          direction="row"
          alignItems="center"
          flexWrap="wrap"
          sx={{
            background: '#ffffff',
            padding: '12px 16px',
            border: '1px solid #E4E7EC',
            borderTopLeftRadius: '8px',
            borderTopRightRadius: '8px',
            overflow: 'hidden',
          }}
        >
          <Box sx={{ width: 'auto' ,alignItems:'center', }}>
            <Typography
              sx={{
                fontWeight: '600',
                fontSize: '18px',
                textAlign: 'left',
              }}
            >
              Reports
            </Typography>
          </Box>
        </Stack>
      </Box>

      {/* </Box> */}
      <GrievanceReport />
    </Box>
  );
};

export default ReportPage;
