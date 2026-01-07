import { Box, Typography } from '@mui/material';
import InfoCardWrapper from '../cards/WrapperCard';
import { InfoIconGreen, InfoIconRed } from '../../assets/Sidebar/SidebarIcon';
import CustomButton from '../atom/button/CustomButton';

interface VerificationStatus {
  status?: string;
  discrepancyRemarks?: string;
}

interface CandidateDetails {
  araSpocVerification?: VerificationStatus;
  soVerification?: VerificationStatus;
  roVerification?: VerificationStatus;
  directorVerification?: VerificationStatus;
  isAdmissionCancel?: boolean;
  cancellationReason?: string;
}

interface ApplicationStatusCardProps {
  details: CandidateDetails;
  buttonText: string;
  buttonColor: string;
  onButtonClick: () => void;
  showButton?: boolean;
  showCancellationStatus?: boolean;
}

const ApplicationStatusCard = ({
  details,
  buttonText,
  buttonColor,
  onButtonClick,
  showButton = true,
  showCancellationStatus = false,
}: ApplicationStatusCardProps) => {
  const araSpocStatus = details?.araSpocVerification?.status;
  const isRecommended = araSpocStatus === 'Recommended';
  const isNotRecommended = araSpocStatus === 'Not Recommended';

  const filteredItems = [
    {
      status: `${details?.soVerification?.status} by SO`,
      type:
        details?.soVerification?.status === 'Recommended'
          ? 'recommended'
          : 'not-recommended',
      role: 'SO',
      reason: details?.soVerification?.discrepancyRemarks,
    },
    {
      status: `${details?.roVerification?.status} by RO`,
      type:
        details?.roVerification?.status === 'Recommended'
          ? 'recommended'
          : 'not-recommended',
      role: 'RO',
      reason: details?.roVerification?.discrepancyRemarks,
    },
    {
      status: `${details?.directorVerification?.status} by Director`,
      type:
        details?.directorVerification?.status === 'Recommended'
          ? 'recommended'
          : 'not-recommended',
      role: 'Director',
      reason: details?.directorVerification?.discrepancyRemarks,
    },
  ].filter((item) => item.status && !item.status.includes('undefined'));

  return (
    <Box sx={{ position: 'relative' }}>
      <InfoCardWrapper
        title="Application Status"
        subtitle="Current status of your application"
        showDivider={true}
        dividerSx={{ my: 2, borderColor: '#E2E2E2' }}
        titleProps={{
          sx: {
            color: '#212121',
            fontSize: '16px',
            fontWeight: '600',
          },
        }}
        subtitleProps={{
          sx: {
            color: '#666666',
            fontSize: '14px',
            fontWeight: '400',
          },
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
        {araSpocStatus && (isRecommended || isNotRecommended) && (
          <Box
            sx={{
              position: 'absolute',
              top: '20px',
              right: '20px',
              display: 'flex',
              alignItems: 'center',
              gap: 1,
              backgroundColor: isRecommended ? '#0999561A' : '#F9DEDC',
              padding: '8px 12px',
              borderRadius: '12px',
            }}
          >
            {isRecommended ? <InfoIconGreen /> : <InfoIconRed />}
            <Typography
              sx={{
                fontSize: '12px',
                fontWeight: 500,
                color: isRecommended ? '#099956' : '#B3261E',
              }}
            >
              {isRecommended ? 'Recommended' : 'Rejected'} by ARA SPOC*
            </Typography>
          </Box>
        )}

        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            gap: 2,
            mt: 2,
            maxHeight: '200px',
            overflowY: 'auto',
          }}
        >
          {showCancellationStatus && details?.isAdmissionCancel ? (
            <Box sx={{ width: '100%' }}>
              <Box
                sx={{
                  backgroundColor: '#F9DEDC',
                  borderRadius: '8px',
                  padding: '12px 16px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                }}
              >
                <InfoIconRed />
                <Typography sx={{ color: '#B3261E', fontWeight: 500, fontSize: '14px' }}>
                  Cancelled by N/A*
                </Typography>
              </Box>
              
              {details?.cancellationReason && (
                <Box sx={{ mt: 1, mx: 0.5 }}>
                  <Typography
                    sx={{
                      fontSize: '14px',
                      fontWeight: '600',
                      color: '#212121',
                      lineHeight: '28px',
                    }}
                  >
                    Reason for Cancellation
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: '12px',
                      fontWeight: '500',
                      color: '#212121',
                    }}
                  >
                    {details?.cancellationReason}
                  </Typography>
                </Box>
              )}
            </Box>
          ) : filteredItems.length === 0 ? (
            <Typography
              sx={{
                textAlign: 'center',
                color: '#666666',
                fontSize: '14px',
                mt: 4,
              }}
            >
              No data found
            </Typography>
          ) : (
            filteredItems.map((item, index) => {
              const isRejected = item.type === 'rejected';
              const isNotRecommended = item.type === 'not-recommended';

              return (
                <Box key={index} sx={{ width: '100%' }}>
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 1,
                      backgroundColor:
                        isRejected || isNotRecommended
                          ? '#F9DEDC'
                          : '#0999561A',
                      padding: '12px 16px',
                      borderRadius: '12px',
                    }}
                  >
                    {isRejected || isNotRecommended ? (
                      <InfoIconRed />
                    ) : (
                      <InfoIconGreen />
                    )}
                    <Typography
                      sx={{
                        fontSize: '14px',
                        fontWeight: 500,
                        color:
                          isRejected || isNotRecommended
                            ? '#B3261E'
                            : '#099956',
                      }}
                    >
                      {item.status}
                    </Typography>
                  </Box>

                  {isNotRecommended && item.reason && (
                    <Box sx={{ mt: 1, mx: 0.5 }}>
                      <Typography
                        sx={{
                          fontSize: '14px',
                          fontWeight: '600',
                          color: '#212121',
                          lineHeight: '28px',
                        }}
                      >
                        Reason for Not Recommend
                      </Typography>
                      <Typography
                        sx={{
                          fontSize: '12px',
                          fontWeight: '500',
                          color: '#212121',
                        }}
                      >
                        {item.reason}
                      </Typography>
                    </Box>
                  )}
                </Box>
              );
            })
          )}

          {showButton && (
            <CustomButton
              variant="contained"
              name={buttonText}
              sx={{
                width: '100%',
                minHeight: '40px',
                borderRadius: '8px',
                padding: '0 16px',
                gap: '4px',
                backgroundColor: buttonColor,
                color: '#FFFFFF',
                textTransform: 'none',
                fontWeight: 500,
                mt: 2,
              }}
              action={onButtonClick}
            />
          )}
        </Box>
      </InfoCardWrapper>
    </Box>
  );
};

export default ApplicationStatusCard;
