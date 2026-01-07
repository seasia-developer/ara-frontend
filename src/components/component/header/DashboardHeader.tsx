// dashboard director
import { Box, Typography } from '@mui/material';
import SelectOpt from '../../atom/selectopt/SelectOpt';
import ImportantMessage from '../../atom/button/message/ImportantMessage';
import { RoleType } from '../../../utils/constant/path';

interface DashboardHeaderProps {
  role: RoleType;
  instituteName?: string;
  showModal?: boolean;
  showYearOption?: any;
  categoryTitle?: any;
  academicDetailsResponse?: any;
  selectOpt?: any;
  handleYearChange?: any;
}

const DashboardHeader: React.FC<DashboardHeaderProps> = ({
  role,
  instituteName = 'User',
  showModal,
  showYearOption,
  handleYearChange,
  academicDetailsResponse,
}) => {
  let title = '';
  let subtitle = '';

  switch (role) {
    case 'SO':
      title = `Welcome, Scrutiny Officer`;
      subtitle = `Here's an overview of your verification activities`;
      break;
    case 'Institute':
      title = `Dashboard Overview`;
      subtitle = `Welcome back, ${instituteName}! Here's what's happening with your account today.`;
      break;
    case 'Director':
      title = `Welcome, Director`;
      subtitle = `Here's an overview of your users`;
      break;
    case 'RO':
      title = `Dashboard Overview`;
      subtitle = `Here's an overview`;
      break;
       case 'ARA SPOC':
      title = `Welcome, ARA SPOC`;
      subtitle = `Here's an overview of your users`;
      break;
    default:
      title = ``;
      subtitle = ``;
  }

  return (
    <>
      <Box
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        mb={2}
      >
        <Box>
          <Typography sx={{ fontSize: '20px', fontWeight: '600' }} align="left">
            {title}
          </Typography>
          <Typography
            variant="body2"
            sx={{ color: '#666666', fontSize: '14px', fontWeight: '400' }}
          >
            {subtitle}
          </Typography>
        </Box>
        <SelectOpt
          title="Select Academic Year"
          onChange={(value: string) => handleYearChange(value)}
          listArray={academicDetailsResponse}
          value={showYearOption}
        />
      </Box>
      {role === 'institute' && showModal && (
        <Box sx={{ paddingBottom: '10px' }}>
          <ImportantMessage
            title="Important Notice"
            message="The last date for candidate validation is May 30, 2025. Please ensure all documents are verified before the deadline."
          />
        </Box>
      )}
    </>
  );
};

export default DashboardHeader;
