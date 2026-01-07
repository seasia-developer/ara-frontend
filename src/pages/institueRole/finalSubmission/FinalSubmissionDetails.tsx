import { Box, Typography } from '@mui/material';
import InfoCardWrapper from '../../../components/cards/WrapperCard';
import {
  CourseIcon,
  InfoIconRed,
  PersonalInfoIcon,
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
import DocumentUploader from '../../../components/atom/documentUpload/DocumentUploader';
import { MEDIA_URL } from '../../../utils/constant/constant';
import DocumentViewer from '../../../components/atom/document/DocumentViewer';
import DocumentCard from '../../../components/cards/DocumentCard';



const FinalSubmissionDetails = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [openDocument, setOpenDocument] = useState(false);
  const [approve, setApprove] = useState(false);
  // const [rejectionModalOpen, setRejectionModalOpen] = useState(false);
  // const [selectedReason, setSelectedReason] = useState('');
  // const [additionalComments, setAdditionalComments] = useState('');
  // const [selectedDocIds, setSelectedDocIds] = useState<string[]>([]);
  const [ApprovalModalOpen, setApprovalModalOpen] = useState(false);
  // const [reasonError, setReasonError] = useState(false);
  const [selectedDocumentPath, setSelectedDocumentPath] = useState<
    string | null
  >(null);
  const [fileSizeError, setFileSizeError] = useState(false);
  const [fileCountError, setFileCountError] = useState(false);
  // const [selectedDocs, setSelectedDocs] = useState<number[]>([]);
  // const { roleId } = getUserdetails();
  const [comments, setComments] = useState('');
  const [commentsError, setCommentsError] = useState(false);

  const {
    finalSubmissionCandidateByIdApi,
    finalSubmissionCandidateByIdResponse,
    finalSubmissionCandidateByIdLoading,
    submitDirectorGrievanceApi,
    directorGrievanceLoading,
  } = instituteService();
  // const { RejectionListApi, candidateRejectionListResponse } =
  //   instituteService();

  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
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
      }
    }
  };

  const removeFile = (index: number) => {
    setUploadedFiles((prev) => prev?.filter((_, i) => i !== index));
    if (uploadedFiles?.length <= 20) setFileCountError(false);
  };

  const details = useMemo(() => {
    return finalSubmissionCandidateByIdResponse;
  }, [finalSubmissionCandidateByIdResponse]);

  // useEffect(() => {
  //   RejectionListApi({ id: roleId?.id });
  // }, []);

  useEffect(() => {
    finalSubmissionCandidateByIdApi({ id });
  }, []);

  // const documents = (
  //   finalSubmissionCandidateByIdResponse?.documents || []
  // )?.map((doc: any) => ({
  //   title: doc?.name,
  //   size: '1.3 MB',
  //   date: '12 Mar 2023',
  //   documentPath: doc?.url,
  //   id: doc?.id,
  // }));

  const handleCancel = () => {
    setApprovalModalOpen(false);
  };

  // const toggleDocSelection = (index: number) => {
  //   setSelectedDocs((prevSelected) => {
  //     const doc = documents[index];
  //     if (!doc) return prevSelected;

  //     const docId = doc.id;
  //     const alreadySelected = selectedDocIds.includes(docId);

  //     // Use functional update to avoid stale state
  //     setSelectedDocIds((prevIds) => {
  //       if (alreadySelected) {
  //         return prevIds?.filter((id) => id !== docId);
  //       } else {
  //         return [...new Set([...prevIds, docId])]; // ensures uniqueness
  //       }
  //     });

  //     if (alreadySelected) {
  //       return prevSelected?.filter((i) => i !== index);
  //     } else {
  //       return [...new Set([...prevSelected, index])]; // ensures uniqueness
  //     }
  //   });
  // };

  const handleSubmit = async () => {
    if (uploadedFiles?.length === 0) {
      toast.error('Please upload at least one document');
      return;
    }

    if (comments.trim() === '') {
      setCommentsError(true);
      return;
    }

    setCommentsError(false);

    const id = finalSubmissionCandidateByIdResponse?.candidateId;
    const formData = new FormData();
    formData.append('remarks', comments.trim());

    uploadedFiles.forEach((file) => {
      formData.append('documents', file);
    });

    const response = await submitDirectorGrievanceApi({ id, formData });
    if (response.status === 200) {
      toast.success('Documents uploaded successfully');
      setUploadedFiles([]);
      setComments('');
      setOpenDocument(false);
      await finalSubmissionCandidateByIdApi({ id });
    }
  };

  const data = [
    {
      icon: PersonalInfoIcon,
      label: 'Full Name',
      value: details?.fullName || 'N/a',
    },
    {
      icon: PersonalInfoIcon,
      label: 'Candidate ID',
      value: details?.candidateUniqueId || 'N/a',
    },
    {
      icon: CourseIcon,
      label: 'Course Name',
      value: details?.course || 'N/a',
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
      {(finalSubmissionCandidateByIdLoading || directorGrievanceLoading) && (
        <FullScreenLoader />
      )}
      <TitleHeader
        breadcrumbData={[
          {
            title: 'Dashboard',
            link: '/',
          },
          { title: 'Final Submission', link: '/final-submission' },
          { title: 'Candidate Details', link: '#' },
        ]}
        title="Candidate Details"
        subtitle="Review candidate information and documents."
        showBtn={false}
        showBackButton={true}
        onBackClick={() => navigate('/final-submission')}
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
        <Box sx={{ width: '50%', padding: '0px 16px 0px 0px' }}>
          <InfoCardWrapper
            title="Personal Information"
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
        <Box sx={{ width: '50%' }}>
          <InfoCardWrapper
            title="Remarks"
            //   subtitle="Rejection reason "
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
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                gap: 3,
              }}
            >
              <Box sx={{ gap: '16px', alignItems: 'center', width: '100%' }}>
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1, // spacing between icon and text
                    backgroundColor: '#F9DEDC',
                    padding: '12px 16px',
                    borderRadius: '8px',
                  }}
                >
                  <InfoIconRed />
                  <Typography
                    sx={{ fontSize: '14px', fontWeight: 500, color: '#B3261E' }}
                    align="left"
                  >
                    {` Not Recommend by ${
                      finalSubmissionCandidateByIdResponse?.verification
                        ?.validatedBy || 'N/a'
                    }*`}
                  </Typography>
                </Box>
                <Typography
                  sx={{
                    fontSize: '16px',
                    fontWeight: '600',
                    color: '#212121',
                    mt: 2,
                  }}
                  align="left"
                >
                  Nature of Discrepancy
                </Typography>
                <Typography
                  sx={{ fontSize: '14px', fontWeight: '500', color: '#666666' }}
                >
                  {finalSubmissionCandidateByIdResponse?.rejectionReason ||
                    'Incomplete documentation - Missing migration certificate'}
                </Typography>
              </Box>
              {/* <CustomButton name="Raise Grievance" sx={{ color: "#FFFFFF", backgroundColor: "#3F41D1", textTransform: "none", width: "100%", fontSize: "14px", fontWeight: "500" }} action={() => setModalOpen(true)} /> */}
            </Box>
          </InfoCardWrapper>
        </Box>
      </Box>

      {/* Documents Submitted section - conditionally rendered based on mode */}

      <>
        <Box
          sx={{
            display: 'flex',
            flexWrap: 'wrap',
            width: '100%',
            alignItems: 'stretch',
          }}
        >
          {/* Documents Submitted (50%) */}
          <Box sx={{ width: '50%', padding: '0px 16px 0px 0px' }}>
            <InfoCardWrapper
              title="Documents Submitted"
              //   subtitle="Review and validate candidate documents"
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
              {/* New Title Section after Divider */}
              <Typography
                sx={{
                  fontSize: '14px',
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
                {Array.isArray(details?.documents) && details.documents.length > 0 ? (
                  details?.documents?.map((doc: any, index: any) => {
                    const isUnpaid = details?.coursePaymentStatus === 'Unpaid';
                    const isSubmitted = details?.instituteSubmissionStatus === 'Submitted';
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
                        width={{
                          xs: '100%',
                          sm: 'calc(50% - 12px)',
                          md: 'calc(33.33% - 16px)',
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
          <Box sx={{ width: '50%', padding: '0px 0px 0px 0px' }}>
            <InfoCardWrapper
              title="Upload Additional Documents"
              //   subtitle={`Maximum 10 documents, 5MB each. ${uploadedFiles?.length}/10 uploaded`}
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
              {/* Upload box content */}
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                <DocumentUploader
                  comments={comments}
                  // onCommentsChange={setComments}
                  uploadedFiles={uploadedFiles}
                  fileSizeError={fileSizeError}
                  fileCountError={fileCountError}
                  handleFileUpload={handleFileUpload}
                  removeFile={removeFile}
                  isCommentsRequired={true} // or false if not needed
                  onCommentsChange={(val) => {
                    setComments(val);
                    if (val.trim() !== '') setCommentsError(false);
                  }}
                  commentsError={commentsError}
                />
              </Box>
            </InfoCardWrapper>
          </Box>
        </Box>
      </>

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
              textTransform: 'none',
              marginTop: '16px',
            }}
            name="Submission to Director"
          />
        </Box>
      </Box>

      <WrapperModal
        open={openDocument}
        onClose={() => setOpenDocument(false)}
        title="View Document"
      >
        <DocumentViewer documentPath={selectedDocumentPath} mediaUrl={mediaUrl} />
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
                // action={handleApprove}
              />
            </Box>
          </Box>
        </Box>
      </WrapperModal>

      {/* <WrapperModal
        open={rejectionModalOpen}
        title="Reject Submission - Provide Reason"
        subtitle=""
        onClose={() => {
          setRejectionModalOpen(false);
          setReasonError(false);
          setAdditionalComments('');
          setSelectedReason('');
        }}
      >
        <TextField
          select
          fullWidth
          label="Rejection Reason"
          margin="normal"
          value={selectedReason}
          onChange={(e) => {
            setSelectedReason(e.target.value);
            setReasonError(false); // reset error on change
          }}
          error={reasonError}
          helperText={reasonError ? 'Please select a rejection reason.' : ''}
        >
          {Array.isArray(candidateRejectionListResponse) &&
            candidateRejectionListResponse?.map((ele: any, ind: any) => {
              return (
                <MenuItem key={ind} value={ele?.id}>
                  {ele?.reason ? ele?.reason : ''}
                </MenuItem>
              );
            })}
        </TextField>

        <TextField
          fullWidth
          label="Additional Comments (Optional)"
          margin="normal"
          multiline
          rows={2}
          value={additionalComments}
          onChange={(e) => setAdditionalComments(e.target.value)}
        />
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
                name="Submit"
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
                action={() => {
                  if (!selectedReason) {
                    setReasonError(true);
                    return;
                  }
                  // handleRejectStatus();
                  setRejectionModalOpen(false);
                  setReasonError(false); // reset if successful
                }}
              />
            </Box>
          </Box>
        </Box>
      </WrapperModal> */}

      <CustomSnackbar
        open={approve}
        onClose={() => setApprove(false)}
        messageTitle="Submission Successful"
        messageSubtitle="List has been submitted to the concerned SO."
      />
    </Box>
  );
};
export default FinalSubmissionDetails;
