import { Box, Typography } from '@mui/material';
import TitleHeader from '../../../components/component/header/TitleHeader';
import InfoCardWrapper from '../../../components/cards/WrapperCard';
import {
  PersonalInfoIcon,
  EmailIcon,
  RegistrationIcon,
  AddressIcon,
  ContactIcon,
  CourseIcon,
  AdmissionDateIcon,
  StreamIcon,
  CurrentStatusIcon,
  InfoIconRed,
  InfoIconGreen,
} from '../../../assets/Sidebar/SidebarIcon';
import { useEffect, useState } from 'react';
import { sosService } from '../../../services/so/soService';
import { useNavigate, useLocation } from 'react-router-dom';
import CustomButton from '../../../components/atom/button/CustomButton';
import WrapperModal from '../../../components/modal/WrapperModal';
import FullScreenLoader from '../../../components/loader/FullScreenLoader';
import toast from 'react-hot-toast';
import VerificationReferences from '../../../components/verificationLinks/VerificationLink';
import { MEDIA_URL } from '../../../utils/constant/constant';

import DocumentCard from '../../../components/cards/DocumentCard';
import DocumentViewer from '../../../components/atom/document/DocumentViewer';
import { AraReviewSpocService } from '../../../services/araReviewSpoc/araReviewSpocService';

const GrievanceCandidateDetails = () => {
  const location = useLocation();
  const candidateId = location.state?.candidateId || '';

  const [cardSelectionIDS, setCardSelectionIDS] = useState<string[]>([]);
  const [selectedDocumentPath, setSelectedDocumentPath] = useState<
    string | null
  >(null);
  const [openDocument, setOpenDocument] = useState(false);
  const navigate = useNavigate();
  const {
    soUpdateDocumentLoading,

    getVerificationLoading,
    getVerificationApi,
    getVerificationResponse,
  } = sosService();
  const [ApprovalModalOpenRecommend, setApprovalModalOpenRecommend] =
    useState(false);
  const [recommendationModalOpen, setRecommendationModalOpen] = useState(false);
  const [recommendationType, setRecommendationType] = useState<
    'approve' | 'reject'
  >('approve');

  const {
    updateRecommendationForHearingApi,
    updateRecommendationForHearingLoading,
    getCandidateDetailsApi,
    getCandidateDetailsLoading,
    getCandidateDetailsResponse,
  } = AraReviewSpocService();

  const [ApprovalModalOpen, setApprovalModalOpen] = useState(false);

  const clearSelectionStates = () => {
    setCardSelectionIDS([]);

    setSelectedDocumentPath(null);

    setOpenDocument(false);
    setApprovalModalOpenRecommend(false);

    setApprovalModalOpen(false);

    setRecommendationModalOpen(false);
    setRecommendationType('approve');
  };

  const details = getCandidateDetailsResponse || [];

  const verificationData = {
    soVerification: details?.verification?.so,
    roVerification: details?.verification?.ro,
    directorVerification: details?.verification?.director,
    araSpocVerification: details?.verification?.araSpoc,
  };

  const data = [
    {
      icon: PersonalInfoIcon,
      label: 'Full Name',
      value: details?.name || 'No Name found',
    },
    {
      icon: EmailIcon,
      label: 'Email Address',
      value: details?.email || 'No Email found',
    },
    {
      icon: PersonalInfoIcon,
      label: 'Candidate Code',
      value: details?.candidateUniqueId || 'No Code found',
    },
    {
      icon: RegistrationIcon,
      label: 'Registration Number',
      value: details?.registrationNumber || 'No Registration Number found',
    },
    {
      icon: AddressIcon,
      label: 'Address',
      value: details?.address || 'No Address Found',
    },
    {
      icon: ContactIcon,
      label: 'Contact Number',
      value: details?.phone || 'No Contact Found',
    },
  ];

  const courseData = [
    {
      icon: CourseIcon,
      label: 'Course',
      value: details?.course || 'Course Not Found',
    },
    {
      icon: AdmissionDateIcon,
      label: 'Admission Date',
      value: details?.admissionDate
        ? new Date(details.admissionDate)
            .toLocaleDateString('en-GB')
            .replace(/\//g, '-')
        : 'Not found',
    },
    {
      icon: StreamIcon,
      label: 'Department',
      value: details?.department || 'Department Not Found',
    },
    {
      icon: CurrentStatusIcon,
      label: 'Course Status',
      value: details?.courseStatus || 'Not Available',
    },
  ];

  const handleCancel = () => {
    setApprovalModalOpen(false);
  };

  useEffect(() => {
    if (candidateId) {
      getCandidateDetailsApi(candidateId);
    }

    getVerificationApi();
  }, [candidateId]);

  const instituteId = getCandidateDetailsResponse?.instituteId;
  const docCount = Array.isArray(getCandidateDetailsResponse?.documents)
    ? getCandidateDetailsResponse.documents?.length
    : 0;

  const handleRecommendationClick = (type: 'approve' | 'reject') => {
    setRecommendationType(type);
    setRecommendationModalOpen(true);
  };

  const handleRecommendationSubmit = async () => {
    const payload = {
      candidateIds: [candidateId],
      recommended: recommendationType === 'approve',
    };

    try {
      const res = await updateRecommendationForHearingApi(payload);
      if (res?.status === 200) {
        toast.success(res?.message || 'Recommendation updated successfully');
        setRecommendationModalOpen(false);
        if (candidateId) {
          getCandidateDetailsApi(candidateId);
        }
      }
    } catch (err: any) {
      console.error('API error:', err);
    }
  };

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',

        width: '100%',
      }}
    >
      {(soUpdateDocumentLoading ||
        getVerificationLoading ||
        updateRecommendationForHearingLoading ||
        getCandidateDetailsLoading) && <FullScreenLoader />}

      <TitleHeader
        breadcrumbData={[
          { title: 'Review Overview', link: `/review-overview` },
          { title: 'Candidate List', link: `/review-overview/${instituteId} `},
          { title: 'Candidate Details', link: '#' },
        ]}
        title="Candidate Details"
        subtitle="Review and validate candidate documents and information."
        showYearOption={false}
        showBtn={false}
        showBackButton={true}
        onBackClick={() => navigate(`/review-overview/${instituteId}`)}
      />

      {/* {getDirectorCandidateDetailsResponse?.isApplicableForAction == true && (
        <> */}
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
            width: '50%',
            padding: '0px 8px 0px 0px',
          }}
        >
          <InfoCardWrapper
            title="Documents Submitted"
            subtitle={`Total ${docCount} documents found`}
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
              sx: {
                color: '#666666',
                fontSize: '14px',
                fontWeight: '400',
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
            {/* New Title Section after Divider */}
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
                maxHeight: '200px',
                overflowY: 'auto',
                justifyContent: 'flex-start',
              }}
            >
              {Array.isArray(details?.documents) &&
              details.documents.length > 0 ? (
                details?.documents?.map((doc: any, index: any) => {
                  const isSelected = cardSelectionIDS.includes(doc.id);
                  const isUnpaid = details?.coursePaymentStatus === 'Unpaid';
                  const isSubmitted =
                    details?.instituteSubmissionStatus === 'Submitted';
                  const isDisabled = isUnpaid || isSubmitted;

                  return (
                    <DocumentCard
                      key={index}
                      document={{
                        document_name: doc.name,
                        document_path: doc.url,
                        document_size: doc.size || 0,
                        createdAt: doc.uploadedAt,
                      }}
                      onClick={() => {
                        setOpenDocument(true);

                        setSelectedDocumentPath(doc.url);
                      }}
                      disabled={isDisabled}
                      isSelected={isSelected}
                      verificationStatus={doc?.verificationStatus}
                      grievanceDocument={doc?.grievanceDocument}
                      discrepancyType={doc?.discrepancyType}
                      discrepancyNature={doc?.discrepancyNature}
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

        <Box sx={{ width: '50%', padding: '0px 0px 0px 8px' }}>
          <InfoCardWrapper
            title="Verification Status"
            subtitle="Verification details by role"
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
              sx: {
                color: '#666666',
                fontSize: '14px',
                fontWeight: '400',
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
            <Box
              sx={{
                // flexDirection: 'column',
                // gap: 2,
                display: 'flex',
                flexWrap: 'wrap',
                gap: 2,
                maxHeight: '200px',
                overflowY: 'auto',
                justifyContent: 'flex-start',
              }}
            >
              {Object.entries(verificationData).map(
                ([role, verification]: [string, any]) => {
                  if (!verification) return null;

                  const isAraSpoc = role === 'araSpocVerification';

                  // Get the correct status field for each role
                  let displayStatus;
                  if (isAraSpoc) {
                    displayStatus = verification.approvalStatus;
                  } else {
                    displayStatus = verification.recommendedStatus;
                  }

                  const isNotRecommended =
                    displayStatus === 'Not Recommended' ||
                    displayStatus === 'Rejected';

                  const roleLabels: Record<string, string> = {
                    soVerification: 'Scrutiny Officer',
                    roVerification: 'Regional Officer',
                    directorVerification: 'Director',
                    araSpocVerification: 'ARA SPOC',
                  };

                  return (
                    <Box key={role} sx={{ width: '100%' }}>
                      <Box
                        sx={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 1,
                          backgroundColor: isNotRecommended
                            ? '#F9DEDC'
                            : '#0999561A',
                          padding: '12px 16px',
                          borderRadius: '8px',
                        }}
                      >
                        {isNotRecommended ? <InfoIconRed /> : <InfoIconGreen />}
                        <Typography
                          sx={{
                            fontSize: '14px',
                            fontWeight: 500,
                            color: isNotRecommended ? '#B3261E' : '#099956',
                          }}
                        >
                          {`${displayStatus} by ${roleLabels[role]}`}
                        </Typography>
                      </Box>

                      {isNotRecommended && verification.discrepancyRemarks && (
                        <Box sx={{ mt: 1, mx: 0.5 }}>
                          <Typography
                            sx={{
                              fontSize: '14px',
                              fontWeight: '600',
                              color: '#212121',
                              lineHeight: '28px',
                            }}
                          >
                            Reason for{' '}
                            {displayStatus === 'Rejected'
                              ? 'Rejection'
                              : 'Not Recommend'}
                          </Typography>
                          <Typography
                            sx={{
                              fontSize: '12px',
                              fontWeight: '500',
                              color: '#212121',
                            }}
                          >
                            Type: {verification.discrepancyRemarks.type}
                          </Typography>
                          <Typography
                            sx={{
                              fontSize: '12px',
                              fontWeight: '400',
                              color: '#666666',
                            }}
                          >
                            Nature: {verification.discrepancyRemarks.nature}
                          </Typography>
                        </Box>
                      )}
                    </Box>
                  );
                }
              )}
            </Box>
          </InfoCardWrapper>
        </Box>
      </Box>
      {details?.isApplicableForAction === true && (
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'flex-end',
            width: '100%',
            gap: 2,
            mt: 2,
          }}
        >
          <Box>
            <CustomButton
              name="Reject"
              variant="text"
              action={() => handleRecommendationClick('reject')}
              sx={{
                color: '#FFFFFF',
                backgroundColor: '#F04438',
                borderRadius: '8px',
                padding: '0 24px',
                height: '40px',
                fontSize: '14px',
                fontWeight: '500',
                textTransform: 'none',
              }}
            />
          </Box>
          <Box>
            <CustomButton
              name="Recommended for Hearing"
              variant="text"
              action={() => handleRecommendationClick('approve')}
              sx={{
                color: '#FFFFFF',
                backgroundColor: '#099956',
                borderRadius: '8px',
                padding: '0 24px',
                height: '40px',
                fontSize: '14px',
                fontWeight: '500',
                textTransform: 'none',
              }}
            />
          </Box>
        </Box>
      )}

      <VerificationReferences links={getVerificationResponse} />

      <WrapperModal
        open={openDocument}
        onClose={() => {
          setOpenDocument(false);
          clearSelectionStates();
        }}
        title="View Document"
      >
        <DocumentViewer
          documentPath={selectedDocumentPath}
          mediaUrl={MEDIA_URL}
        />
      </WrapperModal>

      {/* // Approval  */}
      <WrapperModal
        open={ApprovalModalOpen}
        onClose={() => {
          setApprovalModalOpen(false);
          clearSelectionStates();
        }}
        title="Confirm Submission"
        subtitle="Do you want to proceed with this."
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
                // action={() => handleSuccessPayment({ isDoc: true })}
              />
            </Box>
          </Box>
        </Box>
      </WrapperModal>

      <WrapperModal
        open={ApprovalModalOpenRecommend}
        onClose={() => {
          setApprovalModalOpenRecommend(false);

          clearSelectionStates();
        }}
        title="Confirm Submission"
        subtitle="Do you want to proceed with this."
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
                // action={() => handleSuccessPayment({ isDoc: false })}
              />
            </Box>
          </Box>
        </Box>
      </WrapperModal>

      {/* Recommendation Modal */}
      <WrapperModal
        open={recommendationModalOpen}
        onClose={() => setRecommendationModalOpen(false)}
        title="Are you sure?"
        subtitle={`You are ${
          recommendationType === 'approve'
            ? 'recommending for admission approval'
            : 'rejecting the recommendation'
        } for this candidate. Are you sure you want to send the request to ARA?`}
      >
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'end',
            width: '100%',
            gap: 2,
          }}
        >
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
            action={() => setRecommendationModalOpen(false)}
          />
          <CustomButton
            name={recommendationType === 'approve' ? 'Approve' : 'Reject'}
            variant="text"
            sx={{
              backgroundColor:
                recommendationType === 'approve' ? '#099956' : '#F04438',
              color: '#FFFFFF',
              fontSize: '14px',
              fontWeight: '500',
              padding: '12px 24px',
              borderRadius: '8px',
              textTransform: 'none',
            }}
            action={handleRecommendationSubmit}
          />
        </Box>
      </WrapperModal>
    </Box>
  );
};

export default GrievanceCandidateDetails;
