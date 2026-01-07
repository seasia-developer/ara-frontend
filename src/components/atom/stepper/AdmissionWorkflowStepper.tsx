import { Box, Typography } from '@mui/material';
import CheckIcon from '@mui/icons-material/Check';

interface AdmissionWorkflowStepperProps {
  activeStep: number;
}

const AdmissionWorkflowStepper: React.FC<AdmissionWorkflowStepperProps> = ({ activeStep }) => {
  const steps = [
    'Institute',
    'SO',
    'RO',
    'Director',
    'ARA',
    // 'ARA Review',
    // 'Secretary',
  ];

  const zeroBasedStep = activeStep > 0 ? Math.min(activeStep - 1, steps.length - 1) : -1;
  const marginX = 30; // pixels of margin on left & right

  return (
    <Box sx={{ 
      background: '#fff', 
      borderRadius: 2,
      width: '100%',
      marginTop: '24px',
      padding: '16px'
    }}>
      <Typography variant="h6" fontWeight="600">
        Admission Approval Workflow Progress
      </Typography>
      <Typography variant="body2" color="text.secondary" mb={3}>
      Track your submission through each stage - from Institute initiation to final approval by the Secretary.
      </Typography>

      <Box sx={{ position: 'relative', width: '100%', height: 60 }}>
        {/* Background line with margin */}
        <Box
          sx={{
            position: 'absolute',
            left: `${marginX}px`,
            right: `${marginX}px`,
            top: '8px',
            height: 2,
            backgroundColor: '#D4D4D4',
            zIndex: 0,
          }}
        />

        {/* Active line with same margin */}
        {zeroBasedStep > 0 && (
          <Box
            sx={{
              position: 'absolute',
              left: `${marginX}px`,
              width:
              zeroBasedStep === steps.length - 1
                ? `calc(100% - ${marginX * 2}px)` // subtract both sides when fully complete
                : `calc(${(zeroBasedStep / (steps.length - 1)) * 100}% - ${marginX}px)`,
              // width: `calc(${(zeroBasedStep / (steps.length - 1)) * 100}% - ${zeroBasedStep === steps.length - 1 ? marginX : 0}px)`,
              top: '8px',
              height: 2,
              backgroundColor: '#3B3BFF',
              zIndex: 0,
            }}
          />
        )}

        {steps.map((label, index) => {
          // Circle positions respecting margin
          const leftPosition =
            index === 0
              ? `${marginX}px`
              : index === steps.length - 1
              ? `calc(100% - ${marginX}px)`
              : `calc(${(index / (steps.length - 1)) * 100}% )`;

          return (
            <Box
              key={index}
              sx={{
                position: 'absolute',
                left: leftPosition,
                transform: 'translateX(-50%)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
              }}
            >
              <Box
                sx={{
                  width: 20,
                  height: 20,
                  borderRadius: '50%',
                  backgroundColor: index <= zeroBasedStep ? '#3B3BFF' : '#D4D4D4',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  zIndex: 1,
                }}
              >
                <CheckIcon sx={{ color: '#fff', fontSize: 12 }} />
              </Box>

              <Typography
                variant="caption"
                sx={{
                  mt: 1,
                  textAlign: 'center',
                  whiteSpace: 'nowrap',
                  color: index < activeStep ? 'text.primary' : 'text.secondary',
                  fontWeight: index < activeStep ? '600' : '400',
                }}
              >
                {label}
              </Typography>
            </Box>
          );
        })}
      </Box>
    </Box>
  );
};

export default AdmissionWorkflowStepper;
