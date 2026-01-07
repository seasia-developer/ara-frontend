import React, { useEffect } from 'react';
import { Box, Typography, Divider } from '@mui/material';
import WrapperModal from './WrapperModal';
import { EyeIcon } from '../../assets/Sidebar/SidebarIcon';
import { AraSpocService } from '../../services/araSPOC/AraSpocService';
import FullScreenLoader from '../loader/FullScreenLoader';

interface MoMData {
  date: string;
  organization: string;
  meetingDate: string;
  time: string;
  venue: string;
  meetingType: string;
}

interface MoMModalProps {
  open: boolean;
  onClose: () => void;
  data?: MoMData;
  meetingId: string | null;
}

const MoMModal: React.FC<MoMModalProps> = ({
  open,
  onClose,
  data,
  meetingId,
}) => {
  const { getMomApi, getMomResponse, getMomLoading } = AraSpocService();

  useEffect(() => {
    if (open) {
      getMomApi(meetingId);
    }
  }, [open]);

  console.log(getMomResponse?.mom, 'getMomResponse');

  return (
    <WrapperModal
      open={open}
      onClose={onClose}
      title={`Minutes Of the Meeting ${data?.date || '<date>'}`}
      noMarginTop
    >
      <Box sx={{ display: 'flex', flexDirection: 'column' }}>
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            mb: 2,
          }}
        >
          <Typography
            variant="body2"
            sx={{ color: '#666666', fontSize: '14px' }}
          >
            Record the minutes of the meeting.
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: '2px' }}>
            <EyeIcon />
            <Typography
              sx={{ color: '#3F41D1', fontSize: '14px', fontWeight: '500' }}
            >
              View only
            </Typography>
          </Box>
        </Box>

        <Divider
          sx={{ borderColor: '#F2F4F7', borderWidth: '1px', mb: '13px' }}
        />
        <Box
          sx={{
            backgroundColor: '#FFFFFF',
            padding: '16px',
            borderRadius: '8px',
            border: '2px solid #E0E0E0',
            maxHeight: '209px',
            overflowY: 'auto',
          }}
        >
          <Typography
            sx={{
              fontWeight: '600',
              fontSize: '16px',
              mb: 1,
              color: '#333333',
            }}
          >
            Minutes of Meeting (MoM)
          </Typography>
          {getMomLoading ? (
          <FullScreenLoader />
          ) : (
            <Box>
              <Box
                sx={{
                  fontSize: '14px',
                  color: '#666666',
                  lineHeight: 1.6,
                  '& ul': { pl: '20px', mb: '8px', listStyleType: 'disc' },
                  '& ol': { pl: '20px', mb: '8px', listStyleType: 'decimal' },
                  '& li': { mb: '4px' },
                  '& p': { m: 0 },
                }}
                dangerouslySetInnerHTML={{ __html: getMomResponse?.mom || '' }}
              />

              {/* Attachments */}
              {getMomResponse?.documents?.length > 0 && (
                <Box mt={2}>
                  <Typography fontWeight={600} mb={1}>
                    Attachments
                  </Typography>
                  {getMomResponse.documents.map((file: any, idx: number) =>
                    file.type === 'image' ? (
                      <img
                        // crossOrigin="anonymous"
                        src={file.path}
                        style={{
                          maxWidth: '100%',
                          maxHeight: '500px',
                          objectFit: 'contain',
                        }}
                        alt="Document"
                        onError={() => console.error('Image load failed')}
                      />
                    ) : (
                      // <Box key={idx} component="img" src={file.path} crossOrigin="anonymous" sx={{ maxWidth: '100%', borderRadius: 2, mb: 1 }} />
                      <Typography key={idx}>
                        📄{' '}
                        <a
                          href={file.path}
                          target="_blank"
                          rel="noopener noreferrer"
                        >{`Document ${idx + 1}`}</a>
                      </Typography>
                    )
                  )}
                </Box>
              )}
            </Box>
          )}
        </Box>
      </Box>
    </WrapperModal>
  );
};

export default MoMModal;
