// Candidate details in so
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
} from '../../../assets/Sidebar/SidebarIcon';
import VerificationReferences from '../../../components/verificationLinks/VerificationLink';
import React, { useEffect, useState } from 'react';
import { sosService } from '../../../services/so/soService';
import { useNavigate, useParams } from 'react-router-dom';
import CustomButton from '../../../components/atom/button/CustomButton';
import WrapperModal from '../../../components/modal/WrapperModal';
import DocumentCard from '../../../components/cards/DocumentCard';
import FullScreenLoader from '../../../components/loader/FullScreenLoader';
import { instituteService } from '../../../services/institute/instituteService';
import toast from 'react-hot-toast';
import { MEDIA_URL } from '../../../utils/constant/constant';
import DocumentViewer from '../../../components/atom/document/DocumentViewer';

const CandidateDeatils = () => {
  const { id } = useParams();

  const [selectedDocumentPath, setSelectedDocumentPath] = useState<
    string | null
  >(null);
  const [openDocument, setOpenDocument] = useState(false);
  const [openDocumentDetails, setOpenDocumentDetails]: any = useState({});

  const {
    getSOCandidateDetailApi,
    getSOCandidateDetailResponse,
    getSOCandidateDetailLoading,
    soUpdateDocumentLoading,
    getVerificationApi,
    getVerificationResponse,
    getVerificationLoading,
    submitCandidateActionsApi,
    candidateActionLoading,
  } = sosService();

  const { RejectionListApi, candidateRejectionListResponse, GetNatureListApi } =
    instituteService();

  const [modalOpen, setModalOpen] = useState(false);
  const [ApprovalModalOpen, setApprovalModalOpen] = useState(false);
  const [ApprovalModalOpenRecommend, setApprovalModalOpenRecommend] =
    useState(false);
  const [reason, setReason] = useState('');
  const [dataOptions, setDataOptions] = useState('');
  const [selectedType, setSelectedType] = useState('');
  const [selectedTypeData, setSelectedTypeData] = useState([]);
  const [nonRecommendedModalOpen, setNonRecommendedModalOpen] = useState(false);
  const [selectedTypeError, setSelectedTypeError] = useState(false);
  const [dataOptionsError, setDataOptionsError] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (selectedType) {
      GetNatureListApi(selectedType).then((res: any) => {
        if (res?.data) {
          setSelectedTypeData(res?.data);
        }
      });
    }
  }, [selectedType]);

  const clearSelectionStates = () => {
    setModalOpen(false);
    setApprovalModalOpen(false);
    setApprovalModalOpenRecommend(false);
    setOpenDocument(false);
    setOpenDocumentDetails(false);
    setReason('');
    setDataOptions('');
    setSelectedType('');
    setSelectedTypeData([]);
    setNonRecommendedModalOpen(false);
    setSelectedDocumentPath('');
  };

  const resetModalFields = () => {
    setSelectedType('');
    setDataOptions('');
    setReason('');
    setSelectedDocumentPath('');
  };

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setReason(event.target.value);
  };

  const documents = (getSOCandidateDetailResponse?.documents || []).map(
    (doc: any) => ({
      document_name: doc?.name,
      document_path: doc?.url,
      document_size: 0,
      createdAt: doc?.createdAt,
      id: doc?.id,
      documentApprovalStatus: doc?.verificationStatus,
      type: doc?.discrepancyType,
      natureOfDiscrepancy: doc?.discrepancyNature,
    })
  );

  const approvalStatus = getSOCandidateDetailResponse?.isApplicableForAction;
  const details = getSOCandidateDetailResponse;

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
    RejectionListApi();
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

    submitCandidateActionsApi(payload)
      .then((res: any) => {
        if (res?.status === 200) {
          clearSelectionStates();
          setApprovalModalOpen(false);
          if (id) {
            getSOCandidateDetailApi({ id: id });
          } else {
            clearSelectionStates();
          }
          toast.success(res?.message);
        }
      })
      .catch((err: any) => {
        console.error('API error:', err);
      });
  };

  const handleRejectModal = () => {
    setModalOpen(true);
  };

  const handleRejectAll = ({ isDoc }: { isDoc: boolean }) => {
    const isValidType = !!selectedType;
    const isValidNature = !!dataOptions;

    setSelectedTypeError(!isValidType);
    setDataOptionsError(!isValidNature);

    if (isValidType && isValidNature) {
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

      submitCandidateActionsApi(payload)
        .then((res: any) => {
          if (res?.status === 200) {
            clearSelectionStates();
            setModalOpen(false);
            toast.success(res?.message);
            setOpenDocument(false);
            if (id) {
              getSOCandidateDetailApi({ id: id });
            }
          } else {
            clearSelectionStates();
            console.warn('Unexpected response:', res);
          }
        })
        .catch((err: any) => {
          clearSelectionStates();
          console.error('API error:', err);
        });

      setModalOpen(false);
      resetModalFields();
      clearSelectionStates();
    }
  };

  useEffect(() => {
    if (id) {
      getSOCandidateDetailApi({ id: id });
    }
    getVerificationApi();
  }, [id]);

  const docCount = Array.isArray(getSOCandidateDetailResponse?.documents)
    ? getSOCandidateDetailResponse.documents?.length
    : 0;

  const instituteId = getSOCandidateDetailResponse?.instituteId;
  const courseId = getSOCandidateDetailResponse?.courseId;

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        width: '100%',
      }}
    >
      {(getSOCandidateDetailLoading ||
        soUpdateDocumentLoading ||
        candidateActionLoading ||
        getVerificationLoading) && <FullScreenLoader />}

      <TitleHeader
        breadcrumbData={[
          { title: 'Dashboard', link: '/' },
          { title: 'Candidate Verification', link: '/candidate-validation' },
          {
            title: 'Institute Candidates',
            link: `/candidate-validation/institute-details-so/${instituteId}/${courseId}`,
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
            `/candidate-validation/institute-details-so/${instituteId}/${courseId}`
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
              sx: { color: '#212121', fontSize: '16px', fontWeight: '600' },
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

      <InfoCardWrapper
        title="Documents"
        subtitle={`Total ${docCount} document${
          docCount !== 1 ? 's' : ''
        } found`}
        approvalStatus={approvalStatus}
        showDivider={true}
        dividerSx={{ mb: 2, borderColor: '#E2E2E2' }}
        cardSx={{
          borderRadius: '12px 20px',
          padding: '20px',
          width: '100%',
          height: '100%',
          overflowX: 'auto',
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
            flexWrap: 'nowrap',
            gap: 3,
            justifyContent: 'flex-start',
            marginRight: '20px',
          }}
        >
          {Array.isArray(documents) &&
            documents.map((doc: any, index: any) => (
              <DocumentCard
                key={index}
                document={doc}
                verificationStatus={doc.documentApprovalStatus}
                onClick={() => {
                  setOpenDocument(true);
                  setSelectedDocumentPath(doc.document_path);
                  setOpenDocumentDetails(doc);
                }}
                //  width={{
                //   // xs: '100%',
                //   sm: 'calc(50% - 12px)',
                //   // md: 'calc(25% - 18px)',
                // }}
                width="142.3px"
                variant="compact"
                discrepancyType={doc?.type}
                discrepancyNature={doc?.natureOfDiscrepancy}
                showUploadDate={true}
              />
            ))}
        </Box>
      </InfoCardWrapper>
      {getSOCandidateDetailResponse?.isApplicableForAction === true && (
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
              '&.Mui-disabled': {
                color: '#FFFFFF',
                backgroundColor: '#F04438',
              },
            }}
            // action={() => setNonRecommendedModalOpen(true)}
            action={() => {
              toast.error('At least one document must be rejected.');
            }}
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
        {/* Action Buttons */}
        {getSOCandidateDetailResponse?.isApplicableForAction === true && (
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
          setSelectedTypeError(false);
          setDataOptionsError(false);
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
          <FormControl fullWidth error={selectedTypeError} required>
            <InputLabel id="status-label">Discrepancy Type</InputLabel>
            <Select
              labelId="status-label"
              value={selectedType}
              label="Discrepancy Type *"
              onChange={(e) => {
                setSelectedType(e.target.value);
                setSelectedTypeError(false);
              }}
            >
              {Array.isArray(candidateRejectionListResponse) &&
                candidateRejectionListResponse.map((ele, index) => (
                  <MenuItem key={`rejection-modal-${index}-${ele}`} value={ele}>
                    {ele}
                  </MenuItem>
                ))}
            </Select>
            {selectedTypeError && (
              <Typography variant="caption" color="error">
                Please select a discrepancy type
              </Typography>
            )}
          </FormControl>
          <FormControl fullWidth error={dataOptionsError} required>
            <InputLabel id="nature-label">Nature Of Discrepancy</InputLabel>
            <Select
              labelId="nature-label"
              value={dataOptions}
              label="Nature Of Discrepancy *"
              onChange={(e) => {
                setDataOptions(e.target.value);
                setDataOptionsError(false);
              }}
            >
              {Array.isArray(selectedTypeData) &&
                selectedTypeData.map((ele: any, index) => (
                  <MenuItem
                    key={ele?.id || `nature-modal-${index}`}
                    value={ele?.id}
                  >
                    {ele?.discrepancy_nature}
                  </MenuItem>
                ))}
            </Select>
            {dataOptionsError && (
              <Typography variant="caption" color="error">
                Please select nature of discrepancy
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
                action={() => handleRejectAll({ isDoc: true })}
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

      <WrapperModal
        open={nonRecommendedModalOpen}
        onClose={() => {
          setNonRecommendedModalOpen(false);
          resetModalFields();
          clearSelectionStates();
          setSelectedTypeError(false);
          setDataOptionsError(false);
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
          <FormControl fullWidth error={selectedTypeError}>
            <InputLabel id="status-label">Discrepancy Type</InputLabel>
            <Select
              labelId="status-label"
              value={selectedType}
              label="Discrepancy Type"
              onChange={(e) => {
                setSelectedType(e.target.value);
                setSelectedTypeError(false);
              }}
            >
              {Array.isArray(candidateRejectionListResponse) &&
                candidateRejectionListResponse.map((ele) => (
                  <MenuItem key={ele} value={ele}>
                    {ele}
                  </MenuItem>
                ))}
            </Select>
            {selectedTypeError && (
              <Typography variant="caption" color="error">
                Please select a discrepancy type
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
                Please select nature of discrepancy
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
              action={() => handleRejectAll({ isDoc: false })}
            />
          </Box>
        </Box>
      </WrapperModal>
    </Box>
  );
};

export default CandidateDeatils;
