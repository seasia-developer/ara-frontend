// io candidate details
import { Box, Typography } from '@mui/material';
import InfoCardWrapper from '../../../components/cards/WrapperCard';
import {
  AddressIcon,
  AdmissionDateIcon,
  ContactIcon,
  CourseIcon,
  CurrentStatusIcon,
  EmailIcon,
  PersonalInfoIcon,
  RegistrationIcon,
  StreamIcon,
} from '../../../assets/Sidebar/SidebarIcon';
import { useEffect, useMemo, useState } from 'react';
import WrapperModal from '../../../components/modal/WrapperModal';
import CustomSnackbar from '../../../components/toaster/ToastMessage';
import { instituteService } from '../../../services/institute/instituteService';
import { useNavigate, useParams } from 'react-router-dom';
// import { getUserdetails } from '../../../utils/userUtils/userUtils';
import CustomButton from '../../../components/atom/button/CustomButton';
import TitleHeader from '../../../components/component/header/TitleHeader';
import toast from 'react-hot-toast';
import FullScreenLoader from '../../../components/loader/FullScreenLoader';
import { useLocation } from 'react-router-dom';
import DocumentUploader from '../../../components/atom/documentUpload/DocumentUploader';
import { MEDIA_URL } from '../../../utils/constant/constant';
import DocumentViewer from '../../../components/atom/document/DocumentViewer';
import DocumentCard from '../../../components/cards/DocumentCard';

const CandidateDetailsPage = () => {
  const { id } = useParams();
  const [openDocument, setOpenDocument] = useState(false);
  const [approve, setApprove] = useState(false);
  // const [rejectionModalOpen, setRejectionModalOpen] = useState(false);
  // const [selectedReason, setSelectedReason] = useState('');
  // const [additionalComments, setAdditionalComments] = useState('');
  const [selectedDocIds, setSelectedDocIds] = useState<string[]>([]);
  const [ApprovalModalOpen, setApprovalModalOpen] = useState(false);
  // const [reasonError, setReasonError] = useState(false);
  const [selectedDocumentPath, setSelectedDocumentPath] = useState<
    string | null
  >(null);
  const [fileSizeError, setFileSizeError] = useState(false);
  const [fileCountError, setFileCountError] = useState(false);
  const [backendError, setBackendError] = useState('');
  const location = useLocation();
  const [currentMode, setCurrentMode] = useState(location.state?.mode);
  const [comments, setComments] = useState('');
  const navigate = useNavigate();

  const {
    candidateValidationByIdApi,
    candidateValidationByIdResponse,
    candidateValidationByIdLoading,
    candidateActionsApi,
    candidateActionLoading,
    UploadUserDoc,
    UploadUserDocLoading,
    GetUploadUserDoc,
    GetUploadUserDocResponse,
    GetUploadUserDocLoading,
  } = instituteService();

  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const [selectedDocsIds, setSelectedDocsIds] = useState<number[]>([]);
  const [deSelectedDocsIds, setDeSelectedDocsIds] = useState<number[]>([]);

  const mediaUrl = MEDIA_URL;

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
        // Auto-upload with drafted status
        uploadDocuments(validFiles, 'Drafted');
      }
    }
  };

  const removeFile = (index: number) => {
    const fileToRemove = uploadedFiles[index];

    // If file has an ID (from API), track it as deselected
    if (fileToRemove && (fileToRemove as any).id) {
      const docId = (fileToRemove as any).id;
      setDeSelectedDocsIds((prev) => [...prev, docId]);
      setSelectedDocsIds((prev) => prev.filter((id) => id !== docId));
    }

    setUploadedFiles((prev) => prev?.filter((_, i) => i !== index));
    if (uploadedFiles?.length <= 20) setFileCountError(false);
  };

  const details = useMemo(() => {
    return candidateValidationByIdResponse;
  }, [candidateValidationByIdResponse]);

  useEffect(() => {
    candidateValidationByIdApi({ id });
  }, []);

  useEffect(() => {
    if (location.state?.mode !== undefined) {
      setCurrentMode(location.state?.mode);
    }
  }, [location.state?.mode]);

  useEffect(() => {
    if (currentMode === 'upload' && id) {
      GetUploadUserDoc({ id });
    }
  }, [currentMode, id]);

  useEffect(() => {
    if (GetUploadUserDocResponse && Array.isArray(GetUploadUserDocResponse)) {
      const fileObjects = GetUploadUserDocResponse.map((doc: any) => {
        const file = new File([''], doc.documentName || 'Document', {
          type: 'application/octet-stream',
        });
        return Object.assign(file, {
          id: doc.id || doc.documentId || doc.doc_id,
          isFromAPI: true,
        });
      });
      setUploadedFiles(fileObjects);

      // Initialize selectedDocsIds with all existing document IDs
      const existingIds = GetUploadUserDocResponse.map(
        (doc: any) => doc.id || doc.documentId || doc.doc_id
      ).filter((id) => id !== undefined);
      setSelectedDocsIds(existingIds);
    }
  }, [GetUploadUserDocResponse]);

  const uploadDocuments = async (
    files: File[],
    submissionStatus: string,
    payload?: any
  ) => {
    try {
      const candidateId = candidateValidationByIdResponse?.candidateId;
      let res;

      if (payload) {
        // Send only payload data without files
        res = await UploadUserDoc({ id: candidateId, payload });
      } else {
        // Send files with FormData for regular upload
        const formData = new FormData();
        files.forEach((file) => {
          formData.append('documents', file);
        });
        formData.append('submissionStatus', submissionStatus);
        res = await UploadUserDoc({ id: candidateId, formData });
      }
      if (res?.status === 500) {
        setBackendError(res?.message);
        setUploadedFiles([]);
        await GetUploadUserDoc({ id });
        await candidateValidationByIdApi({ id });
      } else if (res?.status === 201) {
        toast.success(res?.message || 'Documents submitted successfully');
        setUploadedFiles([]);
        setComments('');
        await candidateValidationByIdApi({ id });
        await GetUploadUserDoc({ id });
      }
    } catch (error: any) {
      console.error('Error uploading documents:', error);
    }
  };

  const handleCancel = () => {
    setApprovalModalOpen(false);
  };

  const handleSubmit = async () => {
    const payload = {
      selectedDocsIds: [...new Set(selectedDocsIds)],
      deSelectedDocsIds: [...new Set(deSelectedDocsIds)],
      submissionStatus: 'Submitted',
    };

    await uploadDocuments([], 'Submitted', payload);
  };

  const submitCandidateAction = async ({
    status,
    rejectionReasonId,
    rejectionRemarks,
    onSuccess,
  }: {
    status: 'Recommended' | 'Not Recommended';
    rejectionReasonId?: string;
    rejectionRemarks?: string;
    onSuccess?: () => void;
  }) => {
    if (status === 'Not Recommended' && !rejectionReasonId) {
      // setReasonError(true);
      toast.error('Please select a rejection reason.');
      return;
    }

    const payload = {
      candidates: [
        {
          candidateId: details?.id,
          status,
          documentIds: selectedDocIds,
          submissionStatus: 'Drafted',
          ...(status === 'Not Recommended' && {
            rejectionReasonId,
            rejectionRemarks,
          }),
        },
      ],
      submissionStatus: 'Drafted',
      finalSubmission: false,
    };

    try {
      const res = await candidateActionsApi(payload);

      if (res?.status === 200) {
        await candidateValidationByIdApi({ id });
        setOpenDocument(false);
        setSelectedDocIds([]);
        // setReasonError(false);
        toast.success('Submission Successful');
        onSuccess?.();
      } else {
        console.log(res);
      }
    } catch (error) {
      console.error(error);
    }
  };

  const handleApprove = () => {
    submitCandidateAction({
      status: 'Recommended',
      onSuccess: () => {
        // setApprove(true);
        setApprovalModalOpen(false);
        toast.success('Submission Successful');
      },
    });
  };

  // const handleRejectStatus = () => {
  //   submitCandidateAction({
  //     status: 'Not Recommended',
  //     rejectionReasonId: selectedReason,
  //     rejectionRemarks: additionalComments,
  //   });
  // };

  const data = [
    {
      icon: PersonalInfoIcon,
      label: 'Full Name',
      value: details?.fullName ? details?.fullName : 'N/a',
    },
    {
      icon: EmailIcon,
      label: 'Email Address',
      value: details?.email ? details?.email : 'No Email found',
    },
    {
      icon: PersonalInfoIcon,
      label: 'Candidate ID',
      value: details?.candidateUniqueId ? details?.candidateUniqueId : 'N/a',
    },
    {
      icon: RegistrationIcon,
      label: 'Registration Number',
      value: details?.registrationNumber
        ? details?.registrationNumber
        : 'No Registration Number found',
    },
    {
      icon: AddressIcon,
      label: 'Address',
      value: details?.address ? details?.address : 'No Address Found',
    },
    {
      icon: ContactIcon,
      label: 'Contact Number',
      value: details?.phone ? details?.phone : 'No Contact Found',
    },
  ];

  const courseData = [
    {
      icon: CourseIcon,
      label: 'Course Name',
      value: details?.course || 'Course Name Not Found',
    },
    {
      icon: AdmissionDateIcon,
      label: 'Admission Date',
      sortingFn: 'dateSorting',
      value: details?.admissionDate
        ? new Date(details.admissionDate)
            .toLocaleDateString('en-GB')
            .replace(/\//g, '-')
        : 'Not found',
    },

    {
      icon: StreamIcon,
      label: 'Department Name',
      value: details && details?.department,
    },
    {
      icon: CurrentStatusIcon,
      label: 'Course Status',
      value: details && details?.courseStatus,
    },
  ];

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        // gap: '16px',
        width: '100%',
      }}
    >
      {(candidateValidationByIdLoading ||
        GetUploadUserDocLoading ||
        UploadUserDocLoading ||
        candidateActionLoading) && <FullScreenLoader />}
      <TitleHeader
        breadcrumbData={[
          {
            title: 'Dashboard',
            link: '/',
          },
          { title: 'Candidate Management', link: '/candidate-validation' },
          { title: 'Candidate Details', link: '#' },
        ]}
        title="Candidate Details"
        subtitle="Verification process only start after 100% candidates sent for verification."
        showBtn={false}
        showBackButton={true}
        onBackClick={() => navigate('/candidate-validation')}
        boldText="Note: "
      />

      <Box
        sx={{
          display: 'flex',
          flexWrap: 'wrap',
          width: '100%',
          alignItems: 'stretch',
          marginBottom: '16px',
        }}
      >
        <Box sx={{ width: '50%', padding: '0px 8px 0px 0px' }}>
          <InfoCardWrapper
            title="Basic details"
            subtitle="Basic details of the candidate"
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
              height: '100%',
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
                const Icon = item?.icon;
                return (
                  <Box
                    key={index}
                    sx={{
                      width: 'calc(50% - 12px)', // 50% minus half of the gap to compensate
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
                    <Box>
                      <Typography variant="body2" fontWeight={600} align="left">
                        {item.label}
                      </Typography>
                      <Typography
                        variant="body2"
                        color="text.secondary"
                        align="left"
                      >
                        {item.value}
                      </Typography>
                    </Box>
                  </Box>
                );
              })}
            </Box>
          </InfoCardWrapper>
        </Box>

        <Box sx={{ width: '50%', padding: '0px 0px 0px 8px' }}>
          <InfoCardWrapper
            title="Academic details"
            subtitle="Academic details of the candidate"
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
              height: '100%',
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
              {courseData?.map((item, index) => {
                const Icon = item?.icon;
                return (
                  <Box
                    key={index}
                    sx={{
                      width: 'calc(50% - 12px)', // 50% minus half of the gap to compensate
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
                    <Box>
                      <Typography variant="body2" fontWeight={600} align="left">
                        {item.label}
                      </Typography>
                      <Typography
                        variant="body2"
                        color="text.secondary"
                        align="left"
                      >
                        {item.value}
                      </Typography>
                    </Box>
                  </Box>
                );
              })}
            </Box>
          </InfoCardWrapper>
        </Box>
      </Box>

      <>
        <Box
          sx={{
            display: 'flex',
            flexWrap: 'wrap',
            width: '100%',
            alignItems: 'stretch',
          }}
        >
          <Box
            sx={{
              width: currentMode === 'upload' ? '50%' : '100%',
              padding: currentMode === 'upload' ? '0px 8px 0px 0px' : '0px',
            }}
          >
            <InfoCardWrapper
              title="Documents Submitted"
              subtitle="Review and validate candidate documents"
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
                sx: { color: '#666666', fontSize: '14px', fontWeight: '400' },
              }}
              cardSx={{
                borderRadius: '12px 20px',
                padding: '20px',
                width: '100%',
                height: '100%',
                boxShadow: 'none',
                border: '1px solid #E4E7EC',
              }}
            >
              <Typography
                sx={{
                  fontSize: '16px',
                  fontWeight: 600,
                  color: '#212121',
                  mb: 1,
                }}
              >
                Attached Documents
              </Typography>

              <Box
                sx={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: 3,
                  maxHeight: '380px',
                  overflowY: 'auto',
                  justifyContent: 'flex-start',
                }}
              >
                {Array.isArray(details?.documents) &&
                details.documents.length > 0 ? (
                  details?.documents?.map((doc: any, index: any) => {
                    const isSelected = selectedDocIds.includes(doc.id);

                    const isUnpaid = details?.coursePaymentStatus === 'Unpaid';
                    const isSubmitted =
                      details?.instituteSubmissionStatus === 'Submitted';
                    const isDisabled = isUnpaid || isSubmitted;

                    return (
                      <DocumentCard
                        key={index}
                        document={doc}
                        onClick={() => {
                          setOpenDocument(true);
                          setSelectedDocumentPath(doc.document_path);
                        }}
                        disabled={isDisabled}
                        isSelected={isSelected}
                        width={{
                          xs: '100%',
                          sm: 'calc(50% - 12px)',
                          md:
                            currentMode === 'upload'
                              ? 'calc(33.33% - 16px)'
                              : 'calc(25% - 18px)',
                        }}
                      />
                    );
                  })
                ) : (
                  <Typography
                    sx={{
                      width: '100%',
                      textAlign: 'center',
                      color: '#666666',
                      fontSize: '14px',
                      fontWeight: '500',
                      py: 4,
                    }}
                  >
                    No documents found
                  </Typography>
                )}
              </Box>
            </InfoCardWrapper>
          </Box>

          {/* Upload Additional Documents (50%) */}
          {currentMode === 'upload' && (
            <Box sx={{ width: '50%', padding: '0px 0px 0px 8px' }}>
              <InfoCardWrapper
                title="Upload Additional Documents"
                showDivider={true}
                dividerSx={{ my: 2, borderColor: '#E2E2E2' }}
                titleProps={{
                  sx: {
                    color: '##212121',
                    fontSize: '16px',
                    fontWeight: '600',
                  },
                }}
                subtitleProps={{
                  sx: {
                    color:
                      fileSizeError || fileCountError ? '#F04438' : '#666666',
                    fontSize: '12px',
                    fontWeight: '400',
                    mt: 1,
                  },
                }}
                cardSx={{
                  borderRadius: '12px 20px',
                  padding: '20px',
                  width: '100%',
                  height: '100%',
                  boxShadow: 'none',
                  border: '1px solid #E4E7EC',
                }}
              >
                <DocumentUploader
                  comments={comments}
                  onCommentsChange={setComments}
                  uploadedFiles={uploadedFiles}
                  fileSizeError={fileSizeError}
                  fileCountError={fileCountError}
                  backendError={backendError}
                  handleFileUpload={handleFileUpload}
                  removeFile={removeFile}
                  isCommentsRequired={false} // or false if not needed
                />
              </InfoCardWrapper>
            </Box>
          )}
        </Box>
      </>

      {currentMode === 'upload' && (
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'end',
            width: '100%',
            gap: 2,
          }}
        >
          <Box>
            <CustomButton
              action={handleSubmit}
              variant="text"
              disabled={uploadedFiles?.length > 0 ? false : true}
              sx={{
                color: '#FFFFFF',
                backgroundColor: '#F04438',
                borderRadius: '8px',
                padding: '11px 24px',
                fontSize: '14px',
                fontWeight: '600',
                marginTop: '16px',
                textTransform: 'none',
              }}
              name="Save"
            />
          </Box>
        </Box>
      )}
      <WrapperModal
        open={openDocument}
        onClose={() => setOpenDocument(false)}
        title="View Document"
      >
        <DocumentViewer
          documentPath={selectedDocumentPath}
          mediaUrl={mediaUrl}
        />
      </WrapperModal>

      {/* // Approval  */}
      <WrapperModal
        open={ApprovalModalOpen}
        onClose={() => setApprovalModalOpen(false)}
        title="Confirm Submission"
        subtitle="Are you sure you want to submit?"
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
              <CustomButton
                name="Cancel"
                variant="text"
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
                action={handleCancel}
              />
            </Box>
            <Box>
              <CustomButton
                name="Confirm"
                variant="text"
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
                action={handleApprove}
              />
            </Box>
          </Box>
        </Box>
      </WrapperModal>

      <CustomSnackbar
        open={approve}
        onClose={() => setApprove(false)}
        messageTitle="Submission Successful"
        messageSubtitle="List has been submitted to the concerned SO."
      />
    </Box>
  );
};
export default CandidateDetailsPage;
