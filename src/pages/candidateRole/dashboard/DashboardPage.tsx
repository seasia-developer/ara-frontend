import { Box, Typography, TextField } from '@mui/material';
import { useEffect, useState } from 'react';
import { CandidateService } from '../../../services/candidate/candidateService';
import { useNavigate } from 'react-router-dom';
import AdmissionWorkflowStepper from '../../../components/atom/stepper/AdmissionWorkflowStepper';
import FullScreenLoader from '../../../components/loader/FullScreenLoader';
import CandidateInfoCard from '../../../components/candidate/CandidateInfoCard';
import ApplicationStatusCard from '../../../components/candidate/ApplicationStatusCard';
import WrapperModal from '../../../components/modal/WrapperModal';
import CustomButton from '../../../components/atom/button/CustomButton';

const DashboardPage = () => {
  const navigate = useNavigate();
  const [reviewModalOpen, setReviewModalOpen] = useState(false);
  const [remarks, setRemarks] = useState('');
  const {
    getDashboardApi,
    getDashboardResponse,
    getDashboardLoading,
    getWorkflowProgressApi,
    getWorkflowProgressResponse,
    getWorkflowProgressLoading,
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

      <Box display="flex" justifyContent="space-between" alignItems="center">
        <Box>
          <Typography
            sx={{ fontSize: '20px', fontWeight: '600', mb: 2 }}
            align="left"
          >
            Dashboard
          </Typography>
        </Box>
      </Box>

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
            buttonText={details?.raiseReview ? "View Review Status" : "Raise Review"}
            buttonColor={details?.raiseReview ? "#099956" : "#3F41D1"}
            onButtonClick={() => {
              if (details?.raiseReview) {
                setReviewModalOpen(true);
              } else {
                navigate(`/raise-hearing-request/${details?.candidateId}`, { state: details });
              }
            }}
            showButton={details?.raiseReview !== null && details?.raiseReview !== undefined}
          />
        </Box>
      </Box>

      <AdmissionWorkflowStepper activeStep={activeStep || '0'} />
      
      <WrapperModal
        open={reviewModalOpen}
        onClose={() => setReviewModalOpen(false)}
        title="Review Raised"
        subtitle=""
        headerAction={
          <Box sx={{ 
            height: '34px',
            backgroundColor: '#3F41D1', 
            color: 'white', 
            padding: '8px 12px', 
            borderRadius: '6px', 
            fontSize: '12px',
            display: 'flex',
            alignItems: 'center',
            border: '1px solid #3F41D1'
          }}>
            Review No: /25-26/EN25100009987/154/100202510000001
          </Box>
        }
      >
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: '16px', width: '100%', mt:1}}>
          <Box component="form" display="flex" flexWrap="wrap" gap={2}>
            <TextField
              fullWidth
              label="Name"
              value={details?.name || 'N/A'}
              disabled
              sx={{ flex: '1 1 45%' }}
            />
            <TextField
              fullWidth
              label="Candidate ID"
              value={details?.registrationNumber || 'N/A'}
              disabled
              sx={{ flex: '1 1 45%' }}
            />
            <TextField
              fullWidth
              label="Institute Name"
              value={details?.instituteName || 'N/A'}
              disabled
              sx={{ flex: '1 1 45%' }}
            />
            <TextField
              fullWidth
              label="City"
              value={details?.city || 'N/A'}
              disabled
              sx={{ flex: '1 1 45%' }}
            />
          </Box>
          
          <Typography variant="subtitle2" sx={{ fontWeight: 500, mt: 1 }}>
            Add Documents
          </Typography>
          
          <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
            <Box sx={{ 
              backgroundColor: '#E8F5E8', 
              color: '#099956', 
              padding: '8px 16px', 
              borderRadius: '20px', 
              fontSize: '14px',
              display: 'flex',
              alignItems: 'center',
              gap: 1
            }}>
              📄 Uploaded file 1.docx ✓
            </Box>
            <Box sx={{ 
              backgroundColor: '#E8F5E8', 
              color: '#099956', 
              padding: '8px 16px', 
              borderRadius: '20px', 
              fontSize: '14px',
              display: 'flex',
              alignItems: 'center',
              gap: 1
            }}>
              📄 Uploaded file 1.docx ✓
            </Box>
          </Box>
          
          <TextField
            fullWidth
            label="Remarks"
            placeholder="Please provide additional details to support your hearing request"
            multiline
            rows={3}
            value={remarks}
            onChange={(e) => setRemarks(e.target.value)}
            sx={{ mt: 1 }}
          />
          
          <Box sx={{ display: 'flex', justifyContent: 'flex-end'}}>
            <CustomButton
              name="Close"
              variant="contained"
              sx={{
                backgroundColor: '#E697AB',
                color: '#FFFFFF',
                fontSize: '14px',
                fontWeight: '500',
                padding: '12px 24px',
                borderRadius: '8px',
                textTransform: 'none',
              }}
              action={() => setReviewModalOpen(false)}
            />
          </Box>
        </Box>
      </WrapperModal>
    </Box>
  );
};
export default DashboardPage;
