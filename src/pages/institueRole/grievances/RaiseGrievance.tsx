import InfoCardWrapper from '../../../components/cards/WrapperCard';
import { Box, TextField, Typography, Button } from '@mui/material';
import WrapperModal from '../../../components/modal/WrapperModal';
import { useEffect, useMemo, useState } from 'react';
import CustomButton from '../../../components/atom/button/CustomButton';
import { instituteService } from '../../../services/institute/instituteService';
import { useNavigate, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import TitleHeader from '../../../components/component/header/TitleHeader';
import FullScreenLoader from '../../../components/loader/FullScreenLoader';
import DocumentUploader from '../../../components/atom/documentUpload/DocumentUploader';
const RaiseGrievance = () => {
  const {
    grievanceByIdApi,
    grievanceCandidatesByIdResponse,
    grievanceCandidatesByIdLoading,
    raiseGrievanceApi,
    raiseGrievanceLoading,
  } = instituteService();
  const navigate = useNavigate();
  const { id } = useParams();
  const [modelOpen, setModalOpen] = useState(false);
  const [textValue, setTextValue] = useState('');
  const [errors, setErrors] = useState<{ text: boolean; file: boolean }>({
    text: false,
    file: false,
  });
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const [fileSizeError, setFileSizeError] = useState(false);
  const [fileCountError, setFileCountError] = useState(false);

  const handleSubmit = () => {
    const textError = textValue.trim() === '';
    const fileError = uploadedFiles?.length === 0;

    setErrors({ text: textError, file: fileError });

    if (!textError && !fileError) {
      setModalOpen(true);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setFileSizeError(false);
      setFileCountError(false);

      const newFiles = Array.from(e.target.files);
      let validFiles: File[] = [];
      let hasSizeError = false;
      let hasDuplicate = false;

      // Check total file count first
      if (uploadedFiles.length + newFiles.length > 20) {
        setFileCountError(true);
        toast.error('Maximum of 20 documents allowed.');
        return;
      }

      for (const file of newFiles) {
        // Check for duplicates by name and size
        const isDuplicate = uploadedFiles.some(
          (f) => f.name === file.name && f.size === file.size
        );

        if (isDuplicate) {
          hasDuplicate = true;
          continue; // Skip duplicate
        }

        if (file.size > 5 * 1024 * 1024) {
          hasSizeError = true;
          continue; // Skip large file
        }

        validFiles.push(file);
      }

      if (hasDuplicate) {
        toast.error('Duplicate files were ignored.');
      }

      if (hasSizeError) {
        setFileSizeError(true);
        toast.error(
          'One or more files exceed the 5 MB limit and were not added.'
        );
      }

      if (uploadedFiles.length + validFiles.length > 20) {
        setFileCountError(true);
        toast.error(
          'Adding these files would exceed the maximum of 20 documents.'
        );
        return;
      }

      if (validFiles.length > 0) {
        setUploadedFiles((prev) => [...prev, ...validFiles]);
      }
    }
  };

  const handleModalClose = () => {
    handleGrievanceSubmit('Submitted');
  };

  const handleGrievanceSubmit = async (status: 'Drafted' | 'Submitted') => {
    try {
      const formData = new FormData();

      formData.append('grievanceRemarks', textValue || '');
      uploadedFiles.forEach((file) => {
        formData.append('documents', file);
      });

      formData.append('submission_status', status);
      const response = await raiseGrievanceApi(formData, id);

      if (response?.success) {
        setModalOpen(false);
        navigate(-1);
        toast.success(response?.message);
      }
    } catch (error) {
      console.error('Error submitting grievance:', error);
    }
  };

  const removeFile = (index: number) => {
    setUploadedFiles((prev) => prev?.filter((_, i) => i !== index));
    if (uploadedFiles?.length <= 20) setFileCountError(false);
  };

  const details = useMemo(() => {
    return grievanceCandidatesByIdResponse;
  }, [grievanceCandidatesByIdResponse]);

  useEffect(() => {
    grievanceByIdApi(id);
  }, [id]);
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',

        width: '100%',
      }}
    >
      {(grievanceCandidatesByIdLoading || raiseGrievanceLoading) && (
        <FullScreenLoader />
      )}

      <TitleHeader
        breadcrumbData={[
          { title: 'Dashboard', link: '/' },
          { title: 'Review Management', link: '/grievances' },
          { title: 'Raise Review', link: '#' },
        ]}
        title="Raise Review"
        subtitle="Fill in the details to raise a Review for the rejected candidate."
        showYearOption={false}
        showBtn={false}
        // selectOpt={selectedYear}
        // actionSelect={handleYearChange}
        btnVariant={'contained'}
        sx={{
          backgroundColor: '##3F41D1',
          color: '#FFFFFF',
          width: '146px',
          boxShadow: 'none',
          border: '1px solid 3F41D1',
          borderRadius: '8px',
          textTransform: 'none',
        }}
      />

      <InfoCardWrapper
        cardSx={{
          borderRadius: '8px',
          padding: '20px',
          width: '100%',
          height: '100%',
          boxShadow: 'none',
          border: '1px solid #E4E7EC',
        }}
      >
        <Box display="flex" flexWrap="wrap" gap={1.5}>
          <Box sx={{ flex: '1 1 calc((100% - 24px) / 3)' }}>
            <Box sx={{ width: '100%' }}>
              <TextField
                disabled
                fullWidth
                label="Candidate ID"
                value={details && details?.candidate_id}
                InputProps={{
                  readOnly: true,
                }}
                InputLabelProps={{ shrink: true }}
              />
            </Box>
          </Box>

          <Box sx={{ flex: '1 1 calc((100% - 24px) / 3)' }}>
            <Box sx={{ width: '100%' }}>
              <TextField
                disabled
                fullWidth
                label="Candidate Name"
                value={details && details?.name}
                InputProps={{
                  readOnly: true,
                }}
                InputLabelProps={{ shrink: true }}
              />
            </Box>
          </Box>

          <Box sx={{ flex: '1 1 calc((100% - 24px) / 3)' }}>
            <Box sx={{ width: '100%' }}>
              <TextField
                disabled
                fullWidth
                label="Course"
                value={details && details?.course_name}
                InputProps={{
                  readOnly: true,
                }}
                InputLabelProps={{ shrink: true }}
              />
            </Box>
          </Box>

          <Box sx={{ flex: '1 1 calc((100% - 24px) / 3)' }}>
            <Box sx={{ width: '100%' }}>
              <TextField
                disabled
                fullWidth
                label="Department"
                value={details && details?.department_name}
                InputProps={{
                  readOnly: true,
                }}
                InputLabelProps={{ shrink: true }}
              />
            </Box>
          </Box>

          <Box sx={{ flex: '1 1 calc((100% - 24px) / 3)' }}>
            <Box sx={{ width: '100%' }}>
              <TextField
                disabled
                fullWidth
                label="Rejection Date"
                value={
                  details &&
                  new Date(details.rejection_date).toLocaleDateString()
                }
                InputProps={{
                  readOnly: true,
                }}
                InputLabelProps={{ shrink: true }}
              />
            </Box>
          </Box>

          <Box sx={{ flex: '1 1 calc((100% - 24px) / 3)' }}>
            <Box sx={{ width: '100%' }}>
              <TextField
                disabled
                fullWidth
                label="Rejection Remarks"
                value={details && details?.rejection_remarks}
                InputProps={{
                  readOnly: true,
                }}
                InputLabelProps={{ shrink: true }}
              />
            </Box>
          </Box>

          <Box sx={{ flex: '1 1 calc((100% - 24px) / 3)' }}>
            <Box sx={{ width: '100%' }}>
              <TextField
                disabled
                fullWidth
                label="Discrepancy Type"
                value={details && details?.rejection_remarks}
                InputProps={{
                  readOnly: true,
                }}
                InputLabelProps={{ shrink: true }}
              />
            </Box>
          </Box>

          <Box sx={{ flex: '1 1 calc((100% - 24px) / 3)' }}>
            <Box sx={{ width: '100%' }}>
              <TextField
                disabled
                fullWidth
                label="Nature of Discrepancy"
                value={details && details?.rejection_remarks}
                InputProps={{
                  readOnly: true,
                }}
                InputLabelProps={{ shrink: true }}
              />
            </Box>
          </Box>
          <Box sx={{ flex: '1 1 calc((100% - 24px) / 3)' }}>
            <Box sx={{ width: '100%' }}>
              <TextField
                disabled
                fullWidth
                label="Review Fee"
                value={details && details?.rejection_remarks}
                InputProps={{
                  readOnly: true,
                }}
                InputLabelProps={{ shrink: true }}
              />
            </Box>
          </Box>
        </Box>
      </InfoCardWrapper>
      <Box
        sx={{
          display: 'flex',
          borderRadius: '8px',
          gap: '16px',
          mt: 2,
          padding: '20px',
          width: '100%',
          height: '100%',
          boxShadow: 'none',
          border: '1px solid #E4E7EC',
          backgroundColor: 'white',
        }}
      >
        <Box sx={{ width: '50%' }}>
          <TextField
            fullWidth
            multiline
            required
            label="Review Remarks"
            rows={3}
            value={textValue}
            onChange={(e) => {
              setTextValue(e.target.value);
              if (e.target.value.trim()) {
                setErrors((prev) => ({ ...prev, text: false }));
              }
            }}
            error={errors.text}
            helperText={errors.text ? 'Grievance Remarks is required' : ''}
            sx={{ color: '#49454F' }}
            InputLabelProps={{ shrink: true }}
          />
        </Box>
        {/* </Box> */}
        <Box sx={{ width: '50%' }}>
          <Typography fontWeight={500} fontSize="14px" mb={1}>
            Attachment
          </Typography>

          <DocumentUploader
            title={'Upload'}
            uploadedFiles={uploadedFiles}
            fileSizeError={fileSizeError}
            fileCountError={fileCountError}
            handleFileUpload={handleFileUpload}
            removeFile={removeFile}
            isCommentsRequired={false}
          />
        </Box>
      </Box>

      <Box
        sx={{ display: 'flex', justifyContent: 'end', width: '100%', gap: 2 }}
      >
        <Box></Box>
        <Box
          sx={{
            mt: 2,
          }}
        >
          <CustomButton
            name="Raise Review"
            variant="text"
            sx={{
              color: '#FFFFFF',
              backgroundColor: '#E697AB',
              borderRadius: '8px',
              padding: '12px 24px',
              fontSize: '14px',
              fontWeight: '500',
              textTransform: 'none',
            }}
            action={handleSubmit}
          />
        </Box>
      </Box>

      <WrapperModal
        open={modelOpen}
        onClose={() => setModalOpen(false)}
        title="Confirm Submission"
        subtitle="  Are you sure you want to submit? You can't edit after submission."
      >
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
            width: '100%',
          }}
        >
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'end',
              width: '100%',
              gap: 2,
            }}
          >
            <Box>
              <Button
                variant="contained"
                sx={{
                  backgroundColor: '#FFFFFF',
                  color: '#666666',
                  fontSize: '14px',
                  fontWeight: '500',
                  padding: '12px 24px',
                  border: '1px solid #666666',
                  borderRadius: '8px',
                  textTransform: 'none',
                }}
                onClick={() => setModalOpen(false)}
              >
                Cancel
              </Button>
            </Box>
            <Box>
              <Button
                variant="contained"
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
                onClick={handleModalClose}
              >
                Submit
              </Button>
            </Box>
          </Box>
        </Box>
      </WrapperModal>
    </Box>
  );
};
export default RaiseGrievance;
