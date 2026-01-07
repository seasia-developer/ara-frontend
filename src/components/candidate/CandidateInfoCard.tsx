import { Box, Typography } from '@mui/material';
import InfoCardWrapper from '../cards/WrapperCard';
import {
  AddressIcon,
  ContactIcon,
  EmailIcon,
  PersonalInfoIcon,
  RegistrationIcon,
} from '../../assets/Sidebar/SidebarIcon';

interface CandidateDetails {
  name?: string;
  email?: string;
  candidateIdentifier?: string;
  instituteName?: string;
  address?: string;
}

interface CandidateInfoCardProps {
  details: CandidateDetails;
}

const CandidateInfoCard = ({ details }: CandidateInfoCardProps) => {
  const data = [
    {
      icon: PersonalInfoIcon,
      label: 'Full Name',
      value: details?.name || '-',
    },
    {
      icon: EmailIcon,
      label: 'Email Address',
      value: details?.email || 'No Email found',
    },
    {
      icon: RegistrationIcon,
      label: 'Candidate ID',
      value: details?.candidateIdentifier || 'No Candidate ID found',
    },
    {
      icon: ContactIcon,
      label: 'Institute',
      value: details?.instituteName || 'Not found',
    },
    {
      icon: AddressIcon,
      label: 'Address',
      value: details?.address || '-',
    },
  ];

  return (
    <InfoCardWrapper
      title="Candidate Information"
      subtitle="Your personal and application details"
      showDivider={true}
      dividerSx={{ my: 2, borderColor: '#E2E2E2' }}
      titleProps={{
        sx: { color: '##212121', fontSize: '16px', fontWeight: '600' },
      }}
      subtitleProps={{
        sx: { color: '#666666', fontSize: '14px', fontWeight: '400' },
      }}
      cardSx={{
        borderRadius: '12px 20px',
        padding: '20px',
        width: '100%',
        height: '337px',
        boxShadow: 'none',
        border: '1px solid #E4E7EC',
      }}
    >
      <Box
        sx={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: 3,
        }}
      >
        {data?.map((item, index) => {
          const Icon = item.icon;
          return (
            <Box
              key={index}
              sx={{
                width: 'calc(50% - 12px)',
                display: 'flex',
                alignItems: 'center',
                gap: 2,
              }}
            >
              <Box
                sx={{
                  display: 'flex',
                  width: '38px',
                  height: '38px',
                  justifyContent: 'center',
                  alignItems: 'center',
                  borderRadius: '8px',
                  background: '#EBF2FF',
                }}
              >
                <Icon />
              </Box>
              <Box sx={{ maxWidth: '187px' }}>
                <Typography variant="body2" fontWeight={600} align="left">
                  {item.label}
                </Typography>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  align="left"
                  sx={{ wordWrap: 'break-word' }}
                >
                  {item.value}
                </Typography>
              </Box>
            </Box>
          );
        })}
      </Box>
    </InfoCardWrapper>
  );
};

export default CandidateInfoCard;