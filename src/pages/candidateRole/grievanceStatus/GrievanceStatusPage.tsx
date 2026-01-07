import { Box, Typography } from '@mui/material';
import { useState, useEffect } from 'react';
import { CandidateService } from '../../../services/candidate/candidateService';
import InfoCardWrapper from '../../../components/cards/WrapperCard';
import DiscrepancyModal from '../../../components/modal/DiscrepancyModal';
import DocumentViewer from '../../../components/atom/document/DocumentViewer';
import WrapperModal from '../../../components/modal/WrapperModal';
import { MEDIA_URL } from '../../../utils/constant/constant';
import {
  RequestRaisedIcon,
  ReviewNoIcon,
  VenueIcon,
  PersonalInfoIcon,
  CandidateIdIcon,
  EmailIcon,
  ContactIcon,
  HearingDateIcon,
  HearingTimeIcon,
  RemarksIcon,
  DocumentsIcon,
  DiscrepanciesIcon,
  StatusIcon,
} from '../../../assets/Sidebar/SidebarIcon';
import { getStatusStyle } from '../../../components/atom/statusColor/StatusColor';
import TitleHeader from '../../../components/component/header/TitleHeader';
import FullScreenLoader from '../../../components/loader/FullScreenLoader';

const GrievanceStatusPage = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [documentViewerOpen, setDocumentViewerOpen] = useState(false);
  const [selectedDocument, setSelectedDocument] = useState({
    url: '',
    name: '',
  });

  const {
    getReviewStatusApi,
    getReviewStatusResponse,
    getReviewStatusLoading,
  } = CandidateService();
const loader=getReviewStatusLoading
  useEffect(() => {
    getReviewStatusApi();
  }, []);

  const discrepancies = [
    {
      type: 'SSC & HSC Marksheet',
      nature: 'Name Mismatch',
      source: 'Document',
    },
    { type: 'Address Proof', nature: 'Issue', source: 'Verification' },
  ];

  const handleDiscrepancyClick = () => {
    setModalOpen(true);
  };

  const handleDocumentClick = (docName: string) => {
    setSelectedDocument({
      url: `${docName}`,
      name: docName,
    });
    setDocumentViewerOpen(true);
  };

  
  const reviewData = getReviewStatusResponse || {};

  const data = [
    {
      icon: RequestRaisedIcon,
      label: 'Request Raised on',
      value: reviewData.createdAt || '-',
    },
    {
      icon: ReviewNoIcon,
      label: 'Review No',
      value: <Typography style={getStatusStyle('Paid')}>N/A</Typography>,
    },
    {
      icon: VenueIcon,
      label: 'Venue',
      value: reviewData.course || '-',
    },
    {
      icon: PersonalInfoIcon,
      label: 'Name',
      value: reviewData.name || '-',
    },
    {
      icon: CandidateIdIcon,
      label: 'Candidate ID',
      value: reviewData.candidate_id || '-',
    },
    {
      icon: CandidateIdIcon,
      label: 'Address',
      value: reviewData.address || '-',
    },
    {
      icon: EmailIcon,
      label: 'Email Address',
      value: reviewData.email_address || '-',
    },
    {
      icon: ContactIcon,
      label: 'Institute',
      value: reviewData.instituteName || '-',
    },
    {
      icon: PersonalInfoIcon,
      label: 'Online Link',
      value: reviewData.link || '-',
    },
    {
      icon: HearingDateIcon,
      label: 'Hearing Date',
      value: reviewData.date || '-',
    },
    {
      icon: HearingTimeIcon,
      label: 'Hearing Time',
      value: reviewData.time || '-',
    },
    {
      icon: DiscrepanciesIcon,
      label: 'Discrepancies',
      value: (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
            cursor: 'pointer',
          }}
          onClick={handleDiscrepancyClick}
        >
          {discrepancies.length > 0 ? (
            <>
              {discrepancies[0].type}

              {discrepancies.length > 1 && (
                <span
                  style={{
                    backgroundColor: '#F0F0F0',
                    color: '#666666',
                    padding: '2px 6px',
                    borderRadius: '12px',
                    fontSize: '12px',
                    fontWeight: '500',
                  }}
                >
                  +{discrepancies.length - 1}
                </span>
              )}
            </>
          ) : (
            '-'
          )}
        </div>
      ),
    },
    {
      icon: RemarksIcon,
      label: 'Remarks',
      value: reviewData.remarks || '-',
    },
    {
      icon: DocumentsIcon,
      label: 'Documents',
      value: (
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {['N/A', 'N/A'].map((doc, idx) => (
            <span
              key={idx}
              style={{
                color: '#3F41D1',
                cursor: 'pointer',
                textDecoration: 'underline',
              }}
              onClick={() => handleDocumentClick(doc)}
            >
              {doc}
            </span>
          ))}
        </div>
      ),
    },
    {
      icon: StatusIcon,
      label: 'Status',
      value: <Typography style={getStatusStyle('Paid')}>N/A</Typography>,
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
      {loader && <FullScreenLoader/>}
      
      <TitleHeader
        breadcrumbData={[
          { title: 'Dashboard', link: '/' },
          { title: 'Review Status', link: '#' },
        ]}
        title="Review Status"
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
        <Box sx={{ width: '100%' }}>
          <InfoCardWrapper
            title="Raised Request"
            subtitle="Your personal and application details"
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
                gap: 3,
              }}
            >
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3 }}>
                {data?.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <Box
                      key={index}
                      sx={{
                        width: 'calc(33.33% - 16px)',
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: 2,
                        mb: 2,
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
                          flexShrink: 0,
                        }}
                      >
                        <Icon />
                      </Box>
                      <Box sx={{ minWidth: 0 }}>
                        <Typography
                          variant="body2"
                          fontWeight={600}
                          align="left"
                          sx={{ mb: 0.5 }}
                        >
                          {item.label}
                        </Typography>
                        <Typography
                          variant="body2"
                          color="text.secondary"
                          align="left"
                          sx={{ wordBreak: 'break-word' }}
                        >
                          {item.value}
                        </Typography>
                      </Box>
                    </Box>
                  );
                })}
              </Box>
            </Box>
          </InfoCardWrapper>
        </Box>
      </Box>

      <DiscrepancyModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        candidateInfo="Rahul Sharma - CAND123456"
        discrepancies={discrepancies}
      />

      <WrapperModal
        open={documentViewerOpen}
        onClose={() => setDocumentViewerOpen(false)}
        title="View Document"
      >
        <DocumentViewer
          documentPath={selectedDocument.url}
          mediaUrl={MEDIA_URL}
        />
      </WrapperModal>
    </Box>
  );
};
export default GrievanceStatusPage;
