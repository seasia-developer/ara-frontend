import {
  Box,
  FormControlLabel,
  Radio,
  RadioGroup,
  Switch,
  Typography,
} from '@mui/material';
import TitleHeader from '../../../components/component/header/TitleHeader';
import InfoCardWrapper from '../../../components/cards/WrapperCard';
import CustomButton from '../../../components/atom/button/CustomButton';
import { useEffect, useState } from 'react';
import { MeetingSchedulingService } from '../../../services/adminService/meetingSchedulingService/meetingSchedulingService';
import { getToast } from '../../../components/toastify/Toastify';

const AppealsConfigurationPage = () => {
  const [isHearingEnabled, setIsHearingEnabled] = useState(true);
  const [appealOption, setAppealOption] = useState('both');
  const [isAppealId, isSetAppealId] = useState('');
  const {
    getAppealConfigurationsApi,
    getAppealConfigurationsResponse,
    updateAppealConfigurationsApi,
  } = MeetingSchedulingService();

  useEffect(() => {
    getAppealConfigurationsApi();
  }, []);

  useEffect(() => {
    if (getAppealConfigurationsResponse) {
      setIsHearingEnabled(getAppealConfigurationsResponse.is_active);
      isSetAppealId(getAppealConfigurationsResponse?.id);

      if (getAppealConfigurationsResponse.appeal_by === 'Candidate') {
        setAppealOption('rejected');
      } else if (getAppealConfigurationsResponse.appeal_by === 'Institute') {
        setAppealOption('institute');
      } else if (getAppealConfigurationsResponse.appeal_by === 'Both') {
        setAppealOption('both');
      }
    }
  }, [getAppealConfigurationsResponse]);

  const handleSave = async () => {
    let appealByValue = 'Both';

    if (appealOption === 'rejected') {
      appealByValue = 'Candidate';
    } else if (appealOption === 'institute') {
      appealByValue = 'Institute';
    } else if (appealOption === 'both') {
      appealByValue = 'Both';
    }
    await updateAppealConfigurationsApi(isAppealId, {
      appeal_by: appealByValue,
    //   is_active: isHearingEnabled
    })
      .then((response: any) => {
        if (response?.success) {
          getToast(response?.message, 'success');
          getAppealConfigurationsApi();
        }
      })
      .catch((err: Error) => {
        console.error(err);
      });
  };

  return (
    <Box sx={{ gap: '24px', width: '100%' }}>
      <TitleHeader
        breadcrumbData={[{ title: '', link: '' }]}
        title="Appeal Configuration"
        subtitle=""
        showYearOption={false}
        btnName=""
        showBtn={false}
      />

      <InfoCardWrapper
        title="Appeal Settings"
        subtitle="Configure who can appeal and appeal options"
        titleProps={{
          sx: { color: '##212121', fontSize: '18px', fontWeight: '600' },
        }}
        subtitleProps={{
          sx: { color: '#666666', fontSize: '14px', fontWeight: '400' },
        }}
        cardSx={{
          borderRadius: '16px',
          padding: '20px',
          width: '100%',
          height: '100%',
          boxShadow: 'none',
          border: '1px solid #E4E7EC',
        }}
      >
        <Box sx={{ width: '100%' }}>
          {/* Header Row */}
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <Box sx={{ mt: 2 }}>
              <Typography fontWeight={500} fontSize={14} color="#212121">
                Allow rejected candidates option of hearing
              </Typography>
              <Typography fontWeight={400} fontSize={14} color="#666666">
                When enabled, rejected candidates will have the option to
                request a hearing
              </Typography>
            </Box>
            {/* <Switch
              checked={isHearingEnabled}
              onChange={(e) => setIsHearingEnabled(e.target.checked)}
              color="primary"
              sx={{
                width: 52,
                height: 25,
                padding: '2px 4px',
                '& .MuiSwitch-switchBase': {
                  padding: 0,
                  margin: 0,
                  transitionDuration: '300ms',
                  '&.Mui-checked': {
                    transform: 'translateX(24px)',
                    color: '#fff',
                    '& + .MuiSwitch-track': {
                      backgroundColor: '#3F41D1',
                      opacity: 1,
                    },
                  },
                },
                '& .MuiSwitch-thumb': {
                  boxShadow: 'none',
                  width: 24,
                  height: 24,
                  borderRadius: '50%',
                },
                '& .MuiSwitch-track': {
                  borderRadius: 50,
                  backgroundColor: '#BDBDBD',
                  opacity: 1,
                },
              }}
            /> */}
          </Box>
          {isHearingEnabled && (
            <Box mt={2}>
              <Typography fontWeight={600} fontSize={18} color="#212121">
                Who Can Appeal
              </Typography>
              <RadioGroup
                value={appealOption}
                onChange={(e) => setAppealOption(e.target.value)}
              >
                <FormControlLabel
                  value="rejected"
                  control={<Radio color="secondary" />}
                  label="Only Rejected Candidates"
                />
                <FormControlLabel
                  value="institute"
                  control={<Radio color="secondary" />}
                  label="Only Institutes"
                />
                <FormControlLabel
                  value="both"
                  control={<Radio color="primary" />}
                  label="Both Candidates and Institutes"
                />
              </RadioGroup>
              {appealOption === 'both' && (
                <Typography
                  fontWeight={400}
                  fontSize={14}
                  color="#666666"
                  mt={0.5}
                >
                  If initiated by one, then the other can't initiate (in case of
                  both).
                </Typography>
              )}
            </Box>
          )}
        </Box>
      </InfoCardWrapper>

      <Box mt={3} display="flex" justifyContent="flex-end" gap={2}>
        <CustomButton
          variant="contained"
          name="Save Changes"
          action={handleSave}
          sx={{
            backgroundColor: '#E697AB',
            color: '#FFFFFF',
            fontSize: '14px',
            fontWeight: '500',
            padding: '12px 24px',
            border: '1px solid #E697AB',
            borderRadius: '8px',
            textTransform: 'none',
          }}
        />
      </Box>
    </Box>
  );
};

export default AppealsConfigurationPage;
