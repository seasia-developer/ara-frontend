import { useEffect, useState } from 'react';
import { Box, Typography, Radio, Switch } from '@mui/material';
import TitleHeader from '../../../components/component/header/TitleHeader';
import { RejectionReasonsService } from '../../../services/adminService/rejectionReasonsService/rejectionReasonsService';
import CustomButton from '../../../components/atom/button/CustomButton';
import { getToast } from '../../../components/toastify/Toastify';

const PaymentSettings = () => {
  const [manualAdjustment, setManualAdjustment] = useState(true);
  const [sendNotifications, setSendNotifications] = useState(true);
  const [verificationMethod, setVerificationMethod] = useState<
    'auto' | 'manual'
  >('manual');
  const [configId, setConfigId] = useState<string | null>(null);

  const {
    getPaymentConfigurationsApi,
    getPaymentConfigurationsResponse,
    updatePaymentConfigurationsApi,
  } = RejectionReasonsService();

  useEffect(() => {
    getPaymentConfigurationsApi();
  }, []);


  useEffect(() => {
    if (getPaymentConfigurationsResponse) {
      setConfigId(getPaymentConfigurationsResponse.id);
      setVerificationMethod(
        getPaymentConfigurationsResponse.type_of_verification?.toLowerCase() === 'automatic'
          ? 'auto'
          : 'manual'
      );
      setManualAdjustment(!!getPaymentConfigurationsResponse.manual_by); // null → false, string → true
      setSendNotifications(!!getPaymentConfigurationsResponse.send_payment_verification_notification);
    }
  }, [getPaymentConfigurationsResponse]);

  
  const handleSave = async () => {
    if (!configId) return;

    const payload = {
      type_of_verification: verificationMethod === 'auto' ? 'Automatic' : 'Manual',
      manual_by: manualAdjustment ? 'ARA_SPOC' : null,
      send_payment_verification_notification: sendNotifications,
    };

    await updatePaymentConfigurationsApi(payload).then((response: any)=>{
        if(response?.success){
            getPaymentConfigurationsApi();
            getToast(response?.message,'success')
        }
    }).catch((err: Error)=>{
        console.log(err)
    })
  };

  console.log(
    sendNotifications,
    'getPaymentConfigurationsResponse'
  );

  return (
    <>
      <TitleHeader
        breadcrumbData={[{ title: '', link: '' }]}
        title="Payment Settings"
        subtitle=""
        showYearOption={false}
        btnName=""
        showBtn={false}
      />

      <Box
        sx={{
          gap: '24px',
          width: '100%',
          borderRadius: '12px',
          padding: 3,
          backgroundColor: '#fff',
          margin: 'auto',
        }}
      >
        <Box
          display="flex"
          justifyContent="space-between"
          alignItems="flex-start"
          flexWrap="wrap"
          mb={3}
        >
          {/* <Box>
            <Typography fontWeight={500} fontSize={14} color="#212121">
              Allow manual payment adjustment by ARA SPOC
            </Typography>
            <Typography fontWeight={500} fontSize={12} color="#666666">
              When enabled, ARA SPOC can manually adjust and verify payments
            </Typography>
          </Box> */}
          {/* <Switch
            color="primary"
            checked={manualAdjustment}
             onChange={(e) => {
              const newValue = e.target.checked;
              setManualAdjustment(newValue);
            }}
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

        <Box>
          <Typography fontWeight={500} fontSize={14} color="#212121" mb={1}>
            Payment Verification Method
          </Typography>

          {/* Automatic Verification */}
          <Box display="flex" alignItems="flex-start" flexWrap="wrap" mb={2}>
            <Radio
              checked={verificationMethod === 'auto'}
              onChange={() => setVerificationMethod('auto')}
              color="primary"
              sx={{ mt: '-4px' }}
            />
            <Box>
              <Typography fontWeight={500} fontSize={14} color="#212121">
                Automatic verification
              </Typography>
              <Typography fontWeight={500} fontSize={12} color="#666666">
                System automatically verifies payments based on payment gateway
                responses
              </Typography>
            </Box>
          </Box>

          <Box display="flex" alignItems="flex-start" flexWrap="wrap">
            <Radio
              checked={verificationMethod === 'manual'}
              onChange={() => setVerificationMethod('manual')}
              color="primary"
              sx={{ mt: '-4px' }}
            />
            <Box>
              <Typography fontWeight={500} fontSize={14} color="#212121">
                Manual verification
              </Typography>
              <Typography fontWeight={500} fontSize={12} color="#666666">
                ARA SPOC must manually verify each payment
              </Typography>
            </Box>
          </Box>
        </Box>

        <Box
          display="flex"
          justifyContent="space-between"
          alignItems="flex-start"
          flexWrap="wrap"
          mt={4}
        >
          <Box>
            <Typography fontWeight={500} fontSize={14} color="#212121">
              Send payment verification notifications
            </Typography>
            <Typography fontWeight={500} fontSize={12} color="#666666">
              Send notifications when payment status changes
            </Typography>
          </Box>
          <Switch
            color="primary"
            checked={sendNotifications}
            onChange={(e) => setSendNotifications(e.target.checked)}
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
          />
        </Box>
      </Box>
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
    </>
  );
};

export default PaymentSettings;
