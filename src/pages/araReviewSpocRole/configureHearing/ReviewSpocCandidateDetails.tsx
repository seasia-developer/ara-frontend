
import {
  Box,
  Typography,
} from '@mui/material';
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
import { useLocation, useNavigate } from 'react-router-dom';
import CustomButton from '../../../components/atom/button/CustomButton';
import WrapperModal from '../../../components/modal/WrapperModal';
import FullScreenLoader from '../../../components/loader/FullScreenLoader';
import toast from 'react-hot-toast';
import VerificationReferences from '../../../components/verificationLinks/VerificationLink';
import { MEDIA_URL } from '../../../utils/constant/constant';
import DocumentCard from '../../../components/cards/DocumentCard';
import DocumentViewer from '../../../components/atom/document/DocumentViewer';
import { AraReviewSpocService } from '../../../services/araReviewSpoc/araReviewSpocService';

const ReviewSpocCandidateDetails = () => {
  // const { id } = useParams();
  const location = useLocation();
  const id = location.state?.candidateId;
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
  const [recommendationType, setRecommendationType] = useState<
    'Approved' | 'Rejected' | null
  >(null);

  const {
    getConfigureHearingCandidateDetailsApi,
    getConfigureHearingCandidateDetailsResponse,
    getConfigureHearingCandidateDetailsLoading,
    recommendGrievanceApi,
    recommendGrievanceLoading,
  } = AraReviewSpocService();


 

  const handleRecommendationClick = (
    recommendation: 'Approved' | 'Rejected'
  ) => {
    setRecommendationType(recommendation);
    setApprovalModalOpenRecommend(true);
  };

  const handleRecommendation = async () => {
    if (!recommendationType) return;

    const payload = {
      candidateId: id,
      recommendation: recommendationType,
      academicYearIds: ["f97634c4-4bdf-4212-9233-e34826fd9c9b"],
      category: "All",
      limit: 10,
      page: 1,
      search: "",
      seatType: "All"
    };

    try {
      const response = await recommendGrievanceApi(payload);
      if (response?.status === 200) {
        toast.success(
          `Recommendation ${recommendationType.toLowerCase()} successfully`
        );
        if (id) {
          getConfigureHearingCandidateDetailsApi(id);
        }
        setApprovalModalOpenRecommend(false);
        setRecommendationType(null);
      }
    } catch (error) {
      console.error('Failed to submit recommendation');
    }
  };

  const clearSelectionStates = () => {
    setCardSelectionIDS([]);

    setSelectedDocumentPath(null);
    setOpenDocument(false);
    setApprovalModalOpenRecommend(false);
 
  };

  const details = getConfigureHearingCandidateDetailsResponse;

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
      value: details?.name ? details?.name : 'No Name found',
    },
    {
      icon: EmailIcon,
      label: 'Email Address',
      value: details?.email ? details?.email : 'No Email found',
    },
    {
      icon: PersonalInfoIcon,
      label: 'Candidate ID',
      value: details?.candidateUniqueId || 'No ID found',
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
      value: details?.admissionDate
        ? new Date(details.admissionDate)
            .toLocaleDateString('en-GB')
            .replace(/\//g, '-')
        : 'Not found',
    },
    {
      icon: StreamIcon,
      label: 'Department Name',
      value: details?.department || 'Department Not Found',
    },
    {
      icon: CurrentStatusIcon,
      label: 'Course Status',
      value: details?.courseStatus || 'Course Status Not Found',
    },
  ];

  useEffect(() => {
    if (id) {
      console.log(id);
      getConfigureHearingCandidateDetailsApi(id);
    }

    getVerificationApi();
  }, [id]);

  const docCount = Array.isArray(
    getConfigureHearingCandidateDetailsResponse?.documents
  )
    ? getConfigureHearingCandidateDetailsResponse.documents?.length
    : 0;

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',

        width: '100%',
      }}
    >
      {(soUpdateDocumentLoading ||
      getConfigureHearingCandidateDetailsLoading||
        getVerificationLoading ||
        recommendGrievanceLoading) && <FullScreenLoader />}

      <TitleHeader
        breadcrumbData={[
          { title: 'Review Overview', link: '/review-overview' },
           { title: 'Configure Hearing Meetings', link: '/configure-meeting' },
          { title: 'Configure Hearing Candidates', link: '/configure-meeting/candidates' },
          { title: 'Candidate Details', link: '#' },
        ]}
        title="Candidate Details"
        subtitle="Review and validate candidate documents and information."
        showYearOption={false}
        showBtn={false}
        showBackButton={true}
        onBackClick={() => navigate(`/configure-meeting/candidates`)}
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
            justifyContent: 'end',
            gap: '16px',
            marginBottom: '16px',
            marginTop: '16px',
          }}
        >
          <CustomButton
            name="Recommended Approval"
            variant="text"
            // disabled={disabled}
            sx={{
              color: '#FFFFFF',
              backgroundColor: '#099956',
              borderRadius: '8px',
              padding: '11px 24px',
              fontSize: '14px',
              fontWeight: '600',
              textTransform: 'none',
              '&.Mui-disabled': {
                color: '#FFFFFF',
                backgroundColor: '#099956',
              },
            }}
            action={() => handleRecommendationClick('Approved')}
          />

          <CustomButton
            name="Recommended Rejection"
            variant="text"
            // disabled={disabled}
            sx={{
              color: '#FFFFFF',
              backgroundColor: '#F04438',
              borderRadius: '8px',
              padding: '11px 24px',
              fontSize: '14px',
              fontWeight: '600',
              textTransform: 'none',

              '&.Mui-disabled': {
                color: '#FFFFFF',
                backgroundColor: '#F04438',
              },
            }}
            action={() => handleRecommendationClick('Rejected')}
          />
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

      <WrapperModal
        open={ApprovalModalOpenRecommend}
        onClose={() => {
          setApprovalModalOpenRecommend(false);
          setRecommendationType(null);
        }}
        title={`Recommend ${recommendationType}`}
        subtitle={`Are you sure you want to Recommend ${recommendationType} for ${
          details?.name || 'this candidate'
        } and confirm ARA?`}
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
                action={() => {
                  setApprovalModalOpenRecommend(false);
                  setRecommendationType(null);
                }}
              />
            </Box>
            <Box>
              <CustomButton
                name="Confirm"
                variant="text"
                sx={{
                  backgroundColor: '#099956',
                  color: '#FFFFFF',
                  fontSize: '14px',
                  fontWeight: '500',
                  padding: '12px 24px',
                  border: '1px solid #099956',
                  borderRadius: '8px',
                  textTransform: 'none',
                }}
                action={handleRecommendation}
              />
            </Box>
          </Box>
        </Box>
      </WrapperModal>
    </Box>
  );
};

export default ReviewSpocCandidateDetails;
