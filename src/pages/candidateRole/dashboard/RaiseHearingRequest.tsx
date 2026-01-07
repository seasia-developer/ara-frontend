import { useState, ChangeEvent, useEffect } from 'react';
import { Box, TextField, Typography, Stack } from '@mui/material';
import DocumentUploader from '../../../components/atom/documentUpload/DocumentUploader';
import TitleHeader from '../../../components/component/header/TitleHeader';
import CustomButton from '../../../components/atom/button/CustomButton';
import TableWrapper from '../../../components/atom/table/TableWrapper';
import { MRT_ColumnDef } from 'material-react-table';
import ConfirmationModal from '../../../components/modal/ConfirmationModal';
import { CandidateService } from '../../../services/candidate/candidateService';
import { useParams, useLocation, useNavigate } from 'react-router-dom';
import FullScreenLoader from '../../../components/loader/FullScreenLoader';
import toast from 'react-hot-toast';

type InstituteData = {
  user: string;
  discrepancyType: string;
  natureOfDiscrepancy: string;
  remarks: string;
};

const RaiseHearingRequest = () => {
   const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const dashboardData = location.state;
  const {
    getDashboardApi,
    getDashboardResponse,
    raiseCandidateApi,
    raiseCandidateLoading,
    inviteInstitutesApi,
    inviteInstitutesResponse,
    inviteInstitutesLoading,
  } = CandidateService();

  const [formData, setFormData] = useState({
    candidateName: dashboardData?.name || '-',
    candidateId: id || '-',
    instituteName: dashboardData?.instituteName || '-',
    city: dashboardData?.address || '-',
    remarks: '',
  });

  const [errors, setErrors] = useState({
    fileSizeError: false,
    fileCountError: false,
    remarksError: false,
    documentsError: false,
  });
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [fileSizeError, setFileSizeError] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const [fileCountError, setFileCountError] = useState(false);
  const instituteColumns: MRT_ColumnDef<InstituteData>[] = [
    { accessorKey: 'candidateId', header: 'User', enableColumnActions: false },
    {
      accessorKey: 'discrepancyType',
      header: 'Discrepancy Type',
      enableColumnActions: false,
    },
    {
      accessorKey: 'natureOfDiscrepancy',
      header: 'Nature of Discrepancy',
      enableColumnActions: false,
    },
    { accessorKey: 'remarks', header: 'Remarks', enableColumnActions: false },
  ];

  useEffect(() => {
    getDashboardApi();
    inviteInstitutesApi();
  }, []);

  useEffect(() => {
    if (getDashboardResponse) {
      setFormData((prev) => ({
        ...prev,
        candidateName: getDashboardResponse.name || '',
        candidateId: getDashboardResponse.candidateIdentifier || '',
        instituteName: getDashboardResponse.instituteName || '',
        city: getDashboardResponse.address || '',
      }));
    }
  }, [getDashboardResponse]);

  const instituteData: InstituteData[] = inviteInstitutesResponse || [];

  const handleInputChange =
    (field: string) => (e: ChangeEvent<HTMLInputElement>) => {
      setFormData((prev) => ({ ...prev, [field]: e.target.value }));
      if (field === 'remarks' && errors.remarksError) {
        setErrors((prev) => ({ ...prev, remarksError: false }));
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
        setErrors((prev) => ({ ...prev, documentsError: false }));
      }
    }
  };

  const removeFile = (index: number) => {
    setUploadedFiles((prev) => prev?.filter((_, i) => i !== index));
    if (uploadedFiles?.length <= 20) setFileCountError(false);
  };

  const handleSubmit = () => {
    const remarksError = !formData.remarks.trim();
    const documentsError = uploadedFiles.length === 0;

    setErrors((prev) => ({
      ...prev,
      remarksError,
      documentsError,
    }));

    if (remarksError || documentsError) {
      return;
    }

    setShowConfirmModal(true);
  };
  const handleConfirmSubmit = async () => {
    try {
      const formDataPayload = {
        candidateId: formData.candidateId || '',
        remarks: formData.remarks || ''
      };
      
      const response = await raiseCandidateApi(id, formDataPayload);
      
      if (response?.status === 200) {
        setShowConfirmModal(false);
        navigate('/');
      }
    } catch (error) {
      console.error('Error raising candidate request:', error);
    }
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', width: '100%' }}>
      <TitleHeader
        breadcrumbData={[
          { title: 'Dashboard', link: '/' },
          { title: 'Raise Hearing Request', link: '#' },
        ]}
        title="Raise Hearing Request"
        showYearOption={false}
        showBtn={false}
      />
      {raiseCandidateLoading && <FullScreenLoader />}
      <Box sx={{ p: 2, borderRadius: 2, backgroundColor: '#fafafa', mb: 2 }}>
        <Typography
          sx={{
            fontSize: '18px',
            fontWeight: '600',
            color: '#212121',
            borderBottom: '1px solid #E4E7EC',
            pb: '8px',
            mb: 3,
          }}
        >
          Review details
        </Typography>

        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3, mb: 3 }}>
          <TextField
            label="Candidate Name *"
            value={dashboardData?.name || '-'}
            InputProps={{ readOnly: true }}
            sx={{
              flex: '0 0 calc((100% - 72px) / 4)',
              '& .MuiInputBase-root': {
                height: '50px',
                boxSizing: 'border-box',
              },
            }}
          />
          <TextField
            label="Candidate ID *"
            value={dashboardData?.candidateIdentifier || '-'}
            InputProps={{ readOnly: true }}
            sx={{
              flex: '0 0 calc((100% - 72px) / 4)',
              '& .MuiInputBase-root': {
                height: '50px',
                boxSizing: 'border-box',
              },
            }}
          />
          <TextField
            label="Institute Name*"
            value={dashboardData?.instituteName || '-'}
            InputProps={{ readOnly: true }}
            sx={{
              flex: '0 0 calc((100% - 72px) / 4)',
              '& .MuiInputBase-root': {
                height: '50px',
                boxSizing: 'border-box',
              },
            }}
          />
          <TextField
            label="City*"
            value={dashboardData?.city || '-'}
            InputProps={{ readOnly: true }}
            sx={{
              flex: '0 0 calc((100% - 72px) / 4)',
              '& .MuiInputBase-root': {
                height: '50px',
                boxSizing: 'border-box',
              },
            }}
          />
        </Box>

        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3 }}>
          <Box sx={{ flex: '0 0 calc((100% - 24px) / 2)' }}>
            <Typography
              sx={{
                mb: 1,
                fontSize: '14px',
                fontWeight: 500,
                color: errors.documentsError ? '#d32f2f' : 'inherit',
              }}
            >
              Add Documents *
            </Typography>
            <DocumentUploader
              uploadedFiles={uploadedFiles}
              handleFileUpload={handleFileUpload}
              removeFile={removeFile}
              fileSizeError={fileSizeError}
              fileCountError={fileCountError}
            />
            {errors.documentsError && (
              <Typography sx={{ color: '#d32f2f', fontSize: '12px', mt: 1 }}>
                At least one document is required
              </Typography>
            )}
          </Box>
          <TextField
            label="Remarks*"
            multiline
            rows={4}
            value={formData.remarks}
            onChange={handleInputChange('remarks')}
            placeholder="Please provide additional details to support your hearing request"
            error={errors.remarksError}
            helperText={errors.remarksError ? 'Remarks are required' : ''}
            sx={{
              flex: '0 0 calc((100% - 24px) / 2)',
              '& .MuiInputBase-root': { alignItems: 'flex-start' },
            }}
          />
        </Box>
      </Box>
      <Box>
        <Stack
          direction="row"
          alignItems="center"
          flexWrap="wrap"
          sx={{
            background: '#ffffff',
            padding: '12px 16px',
            border: '1px solid #E4E7EC',
            borderTopLeftRadius: '8px',
            borderTopRightRadius: '8px',
            overflow: 'hidden',
          }}
        >
          <Box sx={{ width: 'auto', alignItems: 'center', my: 1 }}>
            <Typography
              sx={{
                fontWeight: '600',
                fontSize: '16px',
                textAlign: 'left',
              }}
            >
              Invite Institute
            </Typography>
          </Box>
        </Stack>
      </Box>

      <TableWrapper
        data={instituteData}
        columns={instituteColumns}
        enableRowSelection={false}
        isLoading={inviteInstitutesLoading}
      />

      <Box sx={{ display: 'flex', justifyContent: 'flex-end', p: 2 }}>
        <CustomButton
          variant="contained"
          name="Submit Request"
          action={handleSubmit}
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

      <ConfirmationModal
        open={showConfirmModal}
        onClose={() => setShowConfirmModal(false)}
        title="Confirm Hearing Request"
        subtitle="Are you sure you want to submit this hearing request? After confirmation, you will be redirected to the payment gateway."
        noteText="The Hearing Request will only be raised after the payment is successfully made"
        onConfirm={handleConfirmSubmit}
        confirmText="Confirm And Proceed Payment"
        cancelText="Cancel"
      />
    </Box>
  );
};

export default RaiseHearingRequest;
