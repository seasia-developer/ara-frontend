// candidiate details in ro

import {
  Box,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  TextField,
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
} from '../../../assets/Sidebar/SidebarIcon';
import { useEffect, useState } from 'react';
import { sosService } from '../../../services/so/soService';
import { useNavigate, useParams } from 'react-router-dom';
import CustomButton from '../../../components/atom/button/CustomButton';
import WrapperModal from '../../../components/modal/WrapperModal';
import FullScreenLoader from '../../../components/loader/FullScreenLoader';
import toast from 'react-hot-toast';
import { roService } from '../../../services/ro/roService';
import VerificationReferences from '../../../components/verificationLinks/VerificationLink';
import { MEDIA_URL } from '../../../utils/constant/constant';
import DocumentCard from '../../../components/cards/DocumentCard';
import DocumentViewer from '../../../components/atom/document/DocumentViewer';
const CandidateDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [typeError, setTypeError] = useState(false);
  const [natureError, setNatureError] = useState(false);
  const [cardSelectionIDS, setCardSelectionIDS] = useState<string[]>([]);
  const [selectedTypeError, setSelectedTypeError] = useState(false);
  const [dataOptionsError, setDataOptionsError] = useState(false);
  const [selectedDocumentPath, setSelectedDocumentPath] = useState<
    string | null
  >(null);
  const [openDocumentDetails, setOpenDocumentDetails]: any = useState({});
  const [openDocument, setOpenDocument] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [ApprovalModalOpen, setApprovalModalOpen] = useState(false);
  const [reason, setReason] = useState('');
  const [dataOptions, setDataOptions] = useState('');
  const [selectedType, setSelectedType] = useState('');
  const [selectedTypeData, setSelectedTypeData] = useState([]);
  const [nonRecommendedModalOpen, setNonRecommendedModalOpen] = useState(false);
  const [ApprovalModalOpenRecommend, setApprovalModalOpenRecommend] =
    useState(false);

  const {
    soUpdateDocumentLoading,
    getVerificationLoading,
    getVerificationApi,
    getVerificationResponse,
  } = sosService();

  const {
    getROCandidateDetailApi,
    getROCandidateDetailResponse,
    candidateActionApi,
    RoRejectionListApi,
    RoRejectionListResponse,
    RoGetNatureListApi,
  } = roService();

  useEffect(() => {
    if (selectedType) {
      RoGetNatureListApi(selectedType).then((res: any) => {
        if (res?.data) {
          setSelectedTypeData(res?.data);
        }
      });
    }
  }, [selectedType]);

  const clearSelectionStates = () => {
    setCardSelectionIDS([]);
    setSelectedDocumentPath(null);
    setOpenDocumentDetails({});
    setOpenDocument(false);
    setApprovalModalOpenRecommend(false);
    setModalOpen(false);
    setApprovalModalOpen(false);
    setReason('');
    setDataOptions('');
    setSelectedType('');
    setSelectedTypeData([]);
    setNonRecommendedModalOpen(false);
  };

  const resetModalFields = () => {
    setSelectedType('');
    setDataOptions('');
    setReason('');
    setSelectedDocumentPath('');
    setSelectedTypeError(false);
    setDataOptionsError(false);
  };

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setReason(event.target.value);
  };

  const details = getROCandidateDetailResponse;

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
      value: details?.candidateIdentifier
        ? details?.candidateIdentifier
        : 'No ID found',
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
      value: details?.courseName || 'Course Name Not Found',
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
      value: details?.departmentName || 'Department Not Found',
    },
    {
      icon: CurrentStatusIcon,
      label: 'Course Status',
      value: details?.courseStatus || 'Course Status Not Found',
    },
  ];

  useEffect(() => {
    RoRejectionListApi();
  }, []);

  const handleCancel = () => {
    setApprovalModalOpen(false);
  };

  const handleSuccessPayment = async ({ isDoc }: { isDoc: boolean }) => {
    setOpenDocument(false);

    const payload = isDoc
      ? {
          candidateIds: [id],
          documentsVerification: [
            {
              doc_id: openDocumentDetails?.id,
              verification_status: 'Approved',
            },
          ],
        }
      : {
          candidateIds: [id],
          candidateRecommendation: 'Recommended',
        };

    candidateActionApi(payload)
      .then((res: any) => {
        if (res?.status === 200) {
          clearSelectionStates();
          setApprovalModalOpen(false);
          if (id) {
            getROCandidateDetailApi({ id: id });
          }
          toast.success(res?.message);
        } else {
          clearSelectionStates();
        }
      })
      .catch((err: any) => {
        console.error('API error:', err);

        clearSelectionStates();
      });
  };

  const handleRejectModal = () => {
    setModalOpen(true);
  };

  const allNotRecommendedRoles = Array.isArray(getROCandidateDetailResponse)
    ? [
        ...new Set(
          getROCandidateDetailResponse.flatMap(
            (candidate: any) => candidate.notRecommendedByRoles || []
          )
        ),
      ].join(', ')
    : (getROCandidateDetailResponse?.notRecommendedByRoles || []).join(', ');

  const Reason =
    getROCandidateDetailResponse?.roVerification?.discrepancyRemarks?.nature;

  const handleRejectAll = ({ isDoc }: { isDoc: boolean }) => {
    const payload = isDoc
      ? {
          candidateIds: [id],
          candidateRecommendation: 'Documents Rejected',
          discrepancyId: dataOptions,
          additionalComment: reason,
          documentsVerification: [
            {
              doc_id: openDocumentDetails?.id,
              verification_status: 'Rejected',
              discrepancyId: dataOptions,
              additionalComment: reason,
            },
          ],
        }
      : {
          candidateIds: [id],
          candidateRecommendation: 'Not Recommended',
          discrepancyId: dataOptions,
          additionalComment: reason,
        };

    candidateActionApi(payload)
      .then((res: any) => {
        if (res?.status === 200) {
          clearSelectionStates();

          setModalOpen(false);

          toast.success(res?.message);
          setOpenDocument(false);
          if (id) {
            getROCandidateDetailApi({ id: id });
          }
        } else {
          clearSelectionStates();

     
          console.warn('Unexpected response:', res);
        }
      })
      .catch((err: any) => {
  
        console.error('API error:', err);
      });
    clearSelectionStates();
  };

  useEffect(() => {
    if (id) {
      getROCandidateDetailApi({ id: id });
    }
    getVerificationApi();
  }, [id]);

  const instituteId = getROCandidateDetailResponse?.instituteId;
  const courseId = getROCandidateDetailResponse?.courseId;
  const docCount = Array.isArray(getROCandidateDetailResponse?.documents)
    ? getROCandidateDetailResponse.documents?.length
    : 0;


  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        width: '100%',
      }}
    >
      {(soUpdateDocumentLoading || getVerificationLoading) && (
        <FullScreenLoader />
      )}
      <TitleHeader
        breadcrumbData={[
          { title: 'Dashboard', link: '/' },
          { title: 'Candidate Verification', link: '/candidate-verification' },
          {
            title: 'Institute Candidates',
            link: `/candidate-verification/institute-details-ro/${instituteId}/${courseId}`,
          },
          { title: 'Candidate Details', link: '#' },
        ]}
        title="Candidate Details"
        subtitle="Review and validate candidate documents and information."
        showYearOption={false}
        showBtn={false}
        showBackButton={true}
        onBackClick={() =>
          navigate(
            `/candidate-verification/institute-details-ro/${instituteId}/${courseId}`
          )
        }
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
                      width: 'calc(50% - 12px)',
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
                      width: 'calc(50% - 12px)',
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
        {getROCandidateDetailResponse?.notRecommendedByRoles == null ||
        getROCandidateDetailResponse.notRecommendedByRoles.length === 0 ? (
          <Box sx={{ width: '100%' }}>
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
                  maxHeight: '380px',
                  overflowY: 'auto',
                  justifyContent: 'flex-start',
                }}
              >
                {Array.isArray(details?.documents) && details.documents.length > 0 ? (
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
                          createdAt: doc.createdAt,
                        }}
                        onClick={() => {
                          setOpenDocument(true);
                          setOpenDocumentDetails(doc);
                          setSelectedDocumentPath(doc.url);
                        }}
                        disabled={isDisabled}
                        isSelected={isSelected}
                        verificationStatus={doc?.verificationStatus}
                        discrepancyType={doc?.discrepancyType}
                      discrepancyNature={doc?.discrepancyNature}
                        width={{
                          xs: '100%',
                          sm: 'calc(50% - 12px)',
                          md: 'calc(33.33% - 16px)',
                          lg: 'calc(25% - 18px)',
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
        ) : (
          // Show both side by side at 50% width
          <>
            <Box
              sx={{
                width: '50%',
                padding: '0px 8px 0px 0px',
              }}
            >
              <InfoCardWrapper
                title="Documents Submitted"
                subtitle={`Total ${
                  getROCandidateDetailResponse?.documents?.length || 0
                } documents found`}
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
                  {Array.isArray(details?.documents) && details.documents.length > 0 ? (
                    details?.documents?.map((doc: any, index: any) => {
                      const isSelected = cardSelectionIDS.includes(doc.id);
                      const isUnpaid =
                        details?.coursePaymentStatus === 'Unpaid';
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
                            setOpenDocumentDetails(doc);
                            setSelectedDocumentPath(doc.url);
                          }}
                          disabled={isDisabled}
                          isSelected={isSelected}
                          discrepancyType={doc?.discrepancyType}
                      discrepancyNature={doc?.discrepancyNature}
                          verificationStatus={doc?.verificationStatus}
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

            {/* not recommend  (50%) */}

            <Box sx={{ width: '50%', padding: '0px 0px 0px 8px' }}>
              <InfoCardWrapper
                title="Remarks"
                subtitle="Not Recommend reason"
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
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    alignItems: 'center',
                    gap: 3,
                  }}
                >
                  <Box
                    sx={{
                      gap: '16px',
                      alignItems: 'center',
                      width: '100%',
                    }}
                  >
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
                        sx={{
                          fontSize: '14px',
                          fontWeight: 500,
                          color: '#B3261E',
                        }}
                        align="left"
                      >
                        {` Not Recommend by ${allNotRecommendedRoles || 'N/a'}`}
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
                      Reason for Not Recommend
                    </Typography>
                    <Typography
                      sx={{
                        fontSize: '14px',
                        fontWeight: '500',
                        color: '#666666',
                      }}
                    >
                      {/* {finalSubmissionCandidateByIdResponse?.rejectionReason || */}
                      {/* {'Incomplete documentation - Missing migration certificate'} */}
                      {Reason || 'N/A'}
                    </Typography>
                  </Box>
                  {/* <CustomButton name="Raise Grievance" sx={{ color: "#FFFFFF", backgroundColor: "#3F41D1", textTransform: "none", width: "100%", fontSize: "14px", fontWeight: "500" }} action={() => setModalOpen(true)} /> */}
                </Box>
              </InfoCardWrapper>
            </Box>
          </>
        )}
      </Box>
      {getROCandidateDetailResponse?.isApplicableForAction === true && (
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
            name="Recommended"
            variant="text"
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
            action={() => setApprovalModalOpenRecommend(true)}
          />

          <CustomButton
            name="Not Recommended"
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
              // opacity: disabled ? 0.6 : 1,
              // pointerEvents: disabled ? 'none' : 'auto',
              '&.Mui-disabled': {
                color: '#FFFFFF',
                backgroundColor: '#F04438',
              },
            }}
            // action={() => setNonRecommendedModalOpen(true)}
            action={() => {
  // setRejectModal(true);
  toast.error('At least one document must be rejected.');
}}

          />
        </Box>
      )}
      <VerificationReferences links={getVerificationResponse} />
      <WrapperModal
        open={openDocument}
        onClose={() => setOpenDocument(false)}
        title="View Document"
      >
        <DocumentViewer
          documentPath={selectedDocumentPath}
          mediaUrl={MEDIA_URL}
        />
        {/* Action Buttons */}
        {getROCandidateDetailResponse?.isApplicableForAction === true && (
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'flex-end',
              width: '100%',
              gap: 2,
              mt: 3,
            }}
          >
            <Box>
              <CustomButton
                action={() => setApprovalModalOpen(true)}
                variant="text"
                sx={{
                  color: '#FFFFFF',
                  backgroundColor: '#099956',
                  borderRadius: '8px',
                  padding: '8px 16px',
                  fontSize: '14px',
                  fontWeight: '500',
                  textTransform: 'none',
                }}
                name="Approve"
              />
            </Box>
            <Box>
              <CustomButton
                action={handleRejectModal}
                variant="text"
                sx={{
                  color: '#FFFFFF',
                  backgroundColor: '#F04438',
                  borderRadius: '8px',
                  padding: '8px 16px',
                  fontSize: '14px',
                  fontWeight: '500',
                  textTransform: 'none',
                }}
                name="Reject"
              />
            </Box>
          </Box>
        )}
      </WrapperModal>

      <WrapperModal
        open={modalOpen}
        onClose={() => {
          setModalOpen(false);
          resetModalFields();
          clearSelectionStates();
          setTypeError(false);
          setNatureError(false);
        }}
        title="Provide Reason"
        subtitle=""
      >
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
            width: '100%',
          }}
        >
          {selectedDocumentPath ? (
           <DocumentViewer
          documentPath={selectedDocumentPath}
          mediaUrl={MEDIA_URL}
        />
          ) : (
            <Typography>No document selected</Typography>
          )}
          <FormControl fullWidth error={typeError}>
            <InputLabel id="type-label">Discrepancy Type</InputLabel>
            <Select
              labelId="type-label"
              value={selectedType}
              label="Discrepancy Type"
              onChange={(e) => {
                setSelectedType(e.target.value);
                setTypeError(false);
              }}
            >
              {Array.isArray(RoRejectionListResponse) &&
                RoRejectionListResponse.map((ele) => (
                  <MenuItem key={ele} value={ele}>
                    {ele}
                  </MenuItem>
                ))}
            </Select>
            {typeError && (
              <Typography variant="caption" color="error">
                Discrepancy Type is required
              </Typography>
            )}
          </FormControl>

          <FormControl fullWidth error={natureError}>
            <InputLabel id="nature-label">Nature Of Discrepancy</InputLabel>
            <Select
              labelId="nature-label"
              value={dataOptions}
              label="Nature Of Discrepancy"
              onChange={(e) => {
                setDataOptions(e.target.value);
                setNatureError(false);
              }}
            >
              {Array.isArray(selectedTypeData) &&
                selectedTypeData.map((ele: any) => (
                  <MenuItem key={ele?.id} value={ele?.id}>
                    {ele?.discrepancy_nature}
                  </MenuItem>
                ))}
            </Select>
            {natureError && (
              <Typography variant="caption" color="error">
                Nature Of Discrepancy is required
              </Typography>
            )}
          </FormControl>

          <TextField
            sx={{ mb: 2 }}
            id="outlined-multiline-static"
            multiline
            rows={3}
            value={reason}
            onChange={handleChange}
            placeholder="Additional Comments (Optional)"
          />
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
                action={() => {
                  let hasError = false;

                  if (!selectedType) {
                    setTypeError(true);
                    hasError = true;
                  }

                  if (!dataOptions) {
                    setNatureError(true);
                    hasError = true;
                  }

                  if (hasError) return;

                  handleRejectAll({ isDoc: true });
                }}
              />
            </Box>
          </Box>
        </Box>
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
                action={() => handleSuccessPayment({ isDoc: true })}
              />
            </Box>
          </Box>
        </Box>
      </WrapperModal>
      <WrapperModal
        open={nonRecommendedModalOpen}
        onClose={() => {
          setNonRecommendedModalOpen(false);
          resetModalFields();
          clearSelectionStates();
          setSelectedTypeError(false); // clear error
          setDataOptionsError(false); // clear error
        }}
        title="Provide Reason"
        subtitle=""
      >
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
            width: '100%',
          }}
        >
          <FormControl fullWidth error={selectedTypeError} sx={{ mt: 1 }}>
            <InputLabel id="discrepancy-type-label">
              Discrepancy Type
            </InputLabel>
            <Select
              labelId="discrepancy-type-label"
              value={selectedType}
              label="Discrepancy Type"
              onChange={(e) => {
                setSelectedType(e.target.value);
                setSelectedTypeError(false);
              }}
            >
              {Array.isArray(RoRejectionListResponse) &&
                RoRejectionListResponse.map((ele) => (
                  <MenuItem key={ele} value={ele}>
                    {ele}
                  </MenuItem>
                ))}
            </Select>
            {selectedTypeError && (
              <Typography variant="caption" color="error">
                Discrepancy Type is required
              </Typography>
            )}
          </FormControl>

          <FormControl fullWidth error={dataOptionsError}>
            <InputLabel id="nature-label">Nature Of Discrepancy</InputLabel>
            <Select
              labelId="nature-label"
              value={dataOptions}
              label="Nature Of Discrepancy"
              onChange={(e) => {
                setDataOptions(e.target.value);
                setDataOptionsError(false);
              }}
            >
              {Array.isArray(selectedTypeData) &&
                selectedTypeData.map((ele: any) => (
                  <MenuItem key={ele?.id} value={ele?.id}>
                    {ele?.discrepancy_nature}
                  </MenuItem>
                ))}
            </Select>
            {dataOptionsError && (
              <Typography variant="caption" color="error">
                Nature Of Discrepancy is required
              </Typography>
            )}
          </FormControl>

          <TextField
            sx={{ mb: 2 }}
            id="outlined-multiline-static"
            multiline
            rows={3}
            value={reason}
            onChange={handleChange}
            placeholder="Additional Comments (Optional)"
          />

          <Box
            sx={{
              display: 'flex',
              justifyContent: 'flex-end',
              width: '100%',
              gap: 2,
            }}
          >
            <CustomButton
              name="Submit"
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
              action={() => {
                let hasError = false;
                if (!selectedType) {
                  setSelectedTypeError(true);
                  hasError = true;
                }
                if (!dataOptions) {
                  setDataOptionsError(true);
                  hasError = true;
                }
                if (hasError) return;
                handleRejectAll({ isDoc: false });
              }}
            />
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
                action={() => handleSuccessPayment({ isDoc: false })}
              />
            </Box>
          </Box>
        </Box>
      </WrapperModal>
    </Box>
  );
};

export default CandidateDetails;
