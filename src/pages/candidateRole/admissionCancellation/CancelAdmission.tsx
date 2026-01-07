import {
  Box,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  Typography,
} from '@mui/material';
import { useEffect, useState } from 'react';
import { CandidateService } from '../../../services/candidate/candidateService';
import CustomButton from '../../../components/atom/button/CustomButton';
import AdmissionWorkflowStepper from '../../../components/atom/stepper/AdmissionWorkflowStepper';
import FullScreenLoader from '../../../components/loader/FullScreenLoader';
import WrapperModal from '../../../components/modal/WrapperModal';
import TitleHeader from '../../../components/component/header/TitleHeader';
import CandidateInfoCard from '../../../components/candidate/CandidateInfoCard';
import ApplicationStatusCard from '../../../components/candidate/ApplicationStatusCard';


const DashboardPage = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [cancellationReason, setCancellationReason] = useState('');
  const [comments, setComments] = useState('');
  const [errors, setErrors] = useState({ cancellationReason: '' });
  const [otpModalOpen, setOtpModalOpen] = useState(false);
  const [otp, setOtp] = useState(['', '', '', '']);
  const [otpError, setOtpError] = useState(false);

  const resetForm = () => {
    setCancellationReason('');
    setComments('');
    setErrors({ cancellationReason: '' });
    setOtp(['', '', '', '']);
    setOtpError(false);
  };

  const handleSubmit = () => {
    if (!cancellationReason) {
      setErrors({ cancellationReason: 'Cancellation reason is required' });
      return;
    }
    setModalOpen(false);
    setOtpModalOpen(true);
  };

  const handleOtpChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    setOtpError(false);

    if (value && index < 3) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      nextInput?.focus();
    }
  };

  const handleOtpSubmit = async () => {
    const otpValue = otp.join('');
    if (otpValue.length !== 4) {
      setOtpError(true);
      return;
    }

    const response = await approveCancellationApi({
      candidateId: details?.candidateId,
      cancellationReasonId: cancellationReason,
      additionalComment: comments,
      otp: otpValue,
    });

    if (response?.status === 200) {
      await getDashboardApi();
    }

    setOtpModalOpen(false);
    resetForm();
  };
  const {
    getDashboardApi,
    getDashboardResponse,
    getDashboardLoading,
    getWorkflowProgressApi,
    getWorkflowProgressResponse,
    getWorkflowProgressLoading,
    approveCancellationApi,
  } = CandidateService();

  const Loading =
    getDashboardLoading || getWorkflowProgressLoading || !getDashboardResponse;
  const activeStep = getWorkflowProgressResponse?.stage;

  const details = getDashboardResponse;

  useEffect(() => {
    getDashboardApi();
    getWorkflowProgressApi();
  }, []);

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        // gap: '16px',
        width: '100%',
      }}
    >
      {Loading && <FullScreenLoader />}

      <TitleHeader
        breadcrumbData={[
          { title: 'Dashboard', link: '/' },
          { title: 'Cancel Admission', link: '#' },
        ]}
        title="Cancel Admission"
        showYearOption={false}
        showBtn={false}
      />

      <Box
        sx={{
          display: 'flex',
          flexWrap: 'wrap',
          width: '100%',
          alignItems: 'stretch',
        }}
      >
        <Box sx={{ width: '50%', padding: '0px 8px 0px 0px' }}>
          <CandidateInfoCard details={details} />
        </Box>

        <Box sx={{ width: '50%', padding: '0px 0px 0px 8px' }}>
          <ApplicationStatusCard
            details={details}
            buttonText="Cancel Admission"
            buttonColor="#F04438"
            onButtonClick={() => setModalOpen(true)}
            showButton={details?.isAdmissionCancel === false}
            showCancellationStatus={true}
          />
        </Box>
      </Box>

      <AdmissionWorkflowStepper activeStep={activeStep || '0'} />
      <WrapperModal
        open={modalOpen}
        onClose={() => {
          setModalOpen(false);
          resetForm();
        }}
        title="Cancel Admission"
        subtitle={`Process admission cancellation for ${
          details?.fullName || 'Candidate'
        }`}
      >
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
            width: '100%',
            marginTop: '10px',
          }}
        >
          <Box component="form" display="flex" flexWrap="wrap" gap={2}>
            <TextField
              fullWidth
              label="Candidate ID"
              value={details?.registrationNumber || 'N/A'}
              disabled
              sx={{ flex: '1 1 45%' }}
            />
            <TextField
              fullWidth
              label="Candidate Name"
              value={details?.name || 'N/A'}
              disabled
              sx={{ flex: '1 1 45%' }}
            />
            <TextField
              fullWidth
              label="Course"
              value={details?.courseName || 'N/A'}
              disabled
              sx={{ flex: '1 1 45%' }}
            />
            <TextField
              fullWidth
              label="Admission Status"
              value={details?.cancellation_status || 'N/A'}
              disabled
              sx={{ flex: '1 1 45%' }}
            />

            <FormControl
              fullWidth
              sx={{ flex: '1 1 100%' }}
              required
              error={!!errors.cancellationReason}
            >
              <InputLabel
                id="cancel-reason-label"
                sx={{
                  color: errors.cancellationReason
                    ? 'error.main'
                    : 'text.primary',
                }}
              >
                Cancellation Reason
              </InputLabel>
              <Select
                labelId="cancel-reason-label"
                value={cancellationReason}
                onChange={(e) => {
                  setCancellationReason(e.target.value);
                  setErrors((prev) => ({ ...prev, cancellationReason: '' }));
                }}
                label="Cancellation Reason"
                error={!!errors.cancellationReason}
              >
                <MenuItem value="" disabled>
                  Select a cancellation reason
                </MenuItem>
                {Array.isArray(details?.cancellationReasons) &&
                  details.cancellationReasons.map((item: any) => (
                    <MenuItem key={item.id} value={item.id}>
                      {item.reason}
                    </MenuItem>
                  ))}
              </Select>
              {errors.cancellationReason && (
                <Typography variant="caption" color="error">
                  {errors.cancellationReason}
                </Typography>
              )}
            </FormControl>

            <TextField
              fullWidth
              label="Additional Comments"
              placeholder="Enter additional details about the cancellation..."
              multiline
              rows={3}
              value={comments}
              onChange={(e) => setComments(e.target.value)}
              sx={{ flex: '1 1 100%' }}
            />

            <Box
              display="flex"
              justifyContent="flex-end"
              gap={2}
              sx={{ width: '100%' }}
            >
              <CustomButton
                name="Cancel Admission & notify to Institute, ARA"
                variant="contained"
                sx={{
                  backgroundColor: '#F08080',
                  color: '#FFFFFF',
                  height: '40px',
                  fontSize: '14px',
                  fontWeight: 500,
                  px: 3,
                  borderRadius: '8px',
                  textTransform: 'none',
                  mb: 1,
                }}
                action={handleSubmit}
              />
            </Box>
          </Box>
        </Box>
      </WrapperModal>

      <WrapperModal
        open={otpModalOpen}
        onClose={() => {
          setOtpModalOpen(false);
          resetForm();
        }}
        title="Verification Code"
        subtitle="We have sent the code verification to your Mobile number."
      >
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
            // gap: '24px',
            width: '100%',
          }}
        >
          <Box
            sx={{
              display: 'flex',
              gap: '12px',
              width: '100%',
            }}
          >
            {otp.map((digit, index) => (
              <TextField
                key={index}
                id={`otp-${index}`}
                value={digit}
                onChange={(e) => handleOtpChange(index, e.target.value)}
                error={otpError && !digit}
                inputProps={{
                  maxLength: 1,
                  style: {
                    textAlign: 'center',
                    fontSize: '18px',
                    fontWeight: '600',
                  },
                }}
                sx={{
                  width: '60px',
                  height: '60px',
                  '& .MuiOutlinedInput-root': {
                    borderRadius: '8px',
                  },
                  '& .MuiFormHelperText-root': {
                    display: 'none',
                  },
                }}
              />
            ))}
          </Box>

          {otpError && (
            <Typography variant="caption" color="error" sx={{ mt: 1 }}>
              Please enter all 4 digits
            </Typography>
          )}

          <Box
            sx={{ width: '100%', display: 'flex', justifyContent: 'flex-end' }}
          >
            <CustomButton
              name="Submit"
              variant="contained"
              sx={{
                backgroundColor: '#E697AB',
                color: '#FFFFFF',
                height: '40px',
                fontSize: '14px',
                fontWeight: 500,
                px: 4,
                borderRadius: '8px',
                textTransform: 'none',
              }}
              action={handleOtpSubmit}
            />
          </Box>
        </Box>
      </WrapperModal>
    </Box>
  );
};
export default DashboardPage;
