import { Box, TextField } from '@mui/material';
import TitleHeader from '../../../components/component/header/TitleHeader';
import InfoCardWrapper from '../../../components/cards/WrapperCard';
import CustomButton from '../../../components/atom/button/CustomButton';
import { WorkingFlowConfigurationService } from '../../../services/adminService/workflowConfigurationService/workflowConfigurationService';
import { useEffect, useState } from 'react';
import { getToast } from '../../../components/toastify/Toastify';

const CommunicationSettingPage = () => {
  const {
    getCommunicationConfigurationApi,
    getCommunicationConfigurationResponse,
    updateCommunicationConfigurationApi,
  } = WorkingFlowConfigurationService();

  const [selectedChannels, setSelectedChannels] = useState<string[]>([]);
  const [configId, setConfigId] = useState<string>('');

  useEffect(() => {
    getCommunicationConfigurationApi();
  }, []);

  useEffect(() => {
    if (getCommunicationConfigurationResponse?.type) {
      setConfigId(getCommunicationConfigurationResponse?.id || '');

      // Convert API value into array
      if (getCommunicationConfigurationResponse.type === 'Both') {
        setSelectedChannels(['Email', 'SMS']);
      } else {
        setSelectedChannels([getCommunicationConfigurationResponse.type]);
      }
    }
  }, [getCommunicationConfigurationResponse]);

  const handleCheckboxChange = (value: string) => {
    if (value === 'Both') {
      // toggle both
      if (
        selectedChannels.includes('Email') &&
        selectedChannels.includes('SMS')
      ) {
        setSelectedChannels([]); // uncheck both
      } else {
        setSelectedChannels(['Email', 'SMS']);
      }
      return;
    }

    // toggle individual
    if (selectedChannels.includes(value)) {
      setSelectedChannels(selectedChannels.filter((c) => c !== value));
    } else {
      setSelectedChannels([...selectedChannels, value]);
    }
  };

  const handleSave = async () => {
    let type = '';
    if (
      selectedChannels.includes('Email') &&
      selectedChannels.includes('SMS')
    ) {
      type = 'Both';
    } else if (selectedChannels.length === 1) {
      type = selectedChannels[0];
    }
    else if(!type){
        getToast('Please select at least one communication type.','error')
    }

    if (type) {
      await updateCommunicationConfigurationApi(configId, { type: type })
        .then((response: any) => {
          if (response?.success) {
            getToast(response?.message, 'success');
            getCommunicationConfigurationApi();
          }
        })
        .catch((err: Error) => {
          console.error(err);
        });
    }
  };

  return (
    <Box sx={{ gap: '24px', width: '100%' }}>
      <TitleHeader
        breadcrumbData={[{ title: '', link: '' }]}
        title="Communication Settings"
        subtitle=""
        showYearOption={false}
        btnName=""
        showBtn={false}
      />

      <InfoCardWrapper
        title="Communication Channels"
        subtitle="Configure which channels to use for notifications"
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
        <Box sx={{ mt: '16px' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <input
              type="checkbox"
              checked={selectedChannels.includes('Email')}
              onChange={() => handleCheckboxChange('Email')}
            />
            <Box sx={{ display: 'flex', flexDirection: 'column' }}>
              <label htmlFor="email">Email Notification</label>
              <label
                style={{
                  color: '#666666',
                  fontSize: '12px',
                  fontWeight: '400',
                }}
                htmlFor="email"
              >
                Send notifications via email
              </label>
            </Box>
          </Box>
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: '16px',
              mt: '16px',
            }}
          >
            <input
              type="checkbox"
              checked={selectedChannels.includes('SMS')}
              onChange={() => handleCheckboxChange('SMS')}
            />
            <Box sx={{ display: 'flex', flexDirection: 'column' }}>
              <label htmlFor="sms">SMS Notification</label>
              <label
                style={{
                  color: '#666666',
                  fontSize: '12px',
                  fontWeight: '400',
                }}
                htmlFor="email"
              >
                Send notifications via SMS
              </label>
            </Box>
          </Box>

          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: '16px',
              mt: '16px',
            }}
          >
            <input
              type="checkbox"
              checked={
                selectedChannels.includes('Email') &&
                selectedChannels.includes('SMS')
              }
              onChange={() => handleCheckboxChange('Both')}
            />
            <Box sx={{ display: 'flex', flexDirection: 'column' }}>
              <label htmlFor="sms">Both</label>
              {/* <label style={{ color: "#666666", fontSize: "12px", fontWeight: "400" }} htmlFor="email">Send notifications via SMS</label> */}
            </Box>
          </Box>
        </Box>
      </InfoCardWrapper>

      {/* <InfoCardWrapper
                title="Email Notification Templates"
                subtitle="Customize email templates for different notification types"
                titleProps={{ sx: { color: "##212121", fontSize: "18px", fontWeight: "600" } }}
                subtitleProps={{ sx: { color: "#666666", fontSize: "14px", fontWeight: "400" } }}
                cardSx={{
                    borderRadius: "16px",
                    padding: "20px",
                    width: "100%",
                    height: '100%',
                    boxShadow: 'none',
                    border: "1px solid #E4E7EC",
                    mt: 2 
                }}
            >
                <Box sx={{ display: "flex", flexWrap: "wrap", width: "100%", gap: "24px"}}>
                    <Box
                        sx={{
                            flex: "1 1 calc((100% - 24px) / 2)",
                        }}
                    >
                        <TextField
                            fullWidth
                            label="Approval Notification"
                            multiline
                            rows={4}
                            variant="outlined"
                        />
                    </Box>

                    <Box
                        sx={{
                            flex: "1 1 calc((100% - 24px) / 2)",
                        }}
                    >
                        <TextField
                            fullWidth
                            label="Rejection Notification"
                            multiline
                            rows={4}
                            variant="outlined"
                        />
                    </Box>


                </Box>
                <Box
                    mt={3}
                    display="flex"
                    justifyContent="flex-end"
                    gap={2}
                >
                    <CustomButton
                        name="Reset To Default"
                        sx={{
                            borderColor: "#C2C2C2",
                            color: "#000000",
                            textTransform: "none",
                            fontWeight: 500,
                            px: 3,
                            border: "1px solid #666666",
                            borderRadius: "8px"
                        }}
                    />
                   
                    <CustomButton
                        name="Save Template"
                        sx={{
                            borderColor: "#C2C2C2",
                            color: "#000000",
                            textTransform: "none",
                            fontWeight: 500,
                            px: 3,
                            border: "1px solid #666666",
                            borderRadius: "8px"
                        }}
                    />
                </Box>
            </InfoCardWrapper> */}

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

export default CommunicationSettingPage;
