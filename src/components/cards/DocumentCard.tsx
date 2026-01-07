import { Box, Typography, Tooltip } from '@mui/material';
import {
  PdfIcon,
  PngIcon,
  JpgIcon,
  CheckMarkIcon,
  NotRecommendedIcon,
  NewIcon,
} from '../../assets/Sidebar/SidebarIcon';
import FileSize from '../fileSize/fileSize';

interface DocumentCardProps {
  document: {
    document_name: string;
    document_path: string;
    document_size: number;
    createdAt?: string;
  };
  onClick: () => void;
  disabled?: boolean;
  width?: object | string;
  isSelected?: boolean;
  verificationStatus?: 'Approved' | 'Rejected' | 'Pending';
  showUploadDate?: boolean;
  discrepancyType?: string;
  discrepancyNature?: string;
  variant?: 'default' | 'compact';
  grievanceDocument?: boolean;
}

const getFileIcon = (filePath: string) => {
  if (!filePath) return <PdfIcon />;

  const extension = filePath.toLowerCase().split('.').pop();

  switch (extension) {
    case 'pdf':
      return <PdfIcon />;
    case 'png':
      return <PngIcon />;
    case 'jpg':
    case 'jpeg':
      return <JpgIcon />;
    default:
      return <PdfIcon />;
  }
};

const DocumentCard = ({
  document,
  onClick,
  disabled = false,
  width,
  isSelected = false,
  verificationStatus,
  showUploadDate = true,
  discrepancyType,
  discrepancyNature,
  variant = 'default',
  grievanceDocument = false,
}: DocumentCardProps) => {
  const isCompact = variant === 'compact';

  const cardContent = (
    <Box
      onClick={disabled ? undefined : onClick}
      sx={{
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.6 : 1,
        width: width || {
          xs: '100%',
          sm: 'calc(50% - 12px)',
          md: 'calc(33.33% - 16px)',
        },
        minHeight: isCompact ? 'auto' : '169px',
        maxHeight: isCompact ? '169px' : 'auto',
        flexShrink: isCompact ? 0 : 1,
        display: 'flex',
        flexDirection: 'column',
        border: `2px solid ${isSelected ? '#3F41D1' : '#E0E0E0'}`,
        borderRadius: '8px',
        backgroundColor: '#fff',
        overflow: 'hidden',
        transition: 'border-color 0.3s',
      }}
    >
      <Box
        sx={{
          position: 'relative',
          backgroundColor: '#F6F6F6',
          width: '100%',
          height: isCompact ? '100px' : '100px',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          borderBottom: '1px solid #E0E0E0',
        }}
      >
        {grievanceDocument && (
          <Box
            sx={{
              position: 'absolute',
              top: 8,
              left: 8,
              zIndex: 1,
            }}
          >
            <NewIcon />
          </Box>
        )}

        {verificationStatus === 'Approved' && (
          <Box
            sx={{
              position: 'absolute',
              top: 8,
              right: 8,
              backgroundColor: '#099956',
              color: '#fff',
              borderRadius: '50%',
              width: 20,
              height: 20,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 1,
            }}
          >
            <CheckMarkIcon />
          </Box>
        )}

        {verificationStatus === 'Rejected' && (
          <Box
            sx={{
              position: 'absolute',
              top: 8,
              right: 8,
              backgroundColor: '#e53935',
              color: '#fff',
              borderRadius: '50%',
              width: 20,
              height: 20,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 1,
            }}
          >
            <NotRecommendedIcon />
          </Box>
        )}

        {isSelected && !verificationStatus && (
          <Box
            sx={{
              position: 'absolute',
              top: 8,
              right: 8,
              backgroundColor: '#3F41D1',
              color: '#fff',
              borderRadius: '50%',
              width: 20,
              height: 20,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 1,
            }}
          >
            <CheckMarkIcon />
          </Box>
        )}
        {getFileIcon(document.document_path)}
      </Box>

      <Box
        sx={{
          padding: isCompact ? '12px' : '12px',
          flexGrow: 1,
          display: 'flex',
          flexDirection: 'column',
          // gap: isCompact ? 1 : 0,
        }}
      >
        <Typography
          sx={{
            fontSize: '14px',
            fontWeight: '500',
            color: '#212121',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
          }}
        >
          {document.document_name}
        </Typography>
        <Typography
          sx={{
            fontSize: '12px',
            fontWeight: '500',
            color: '#666666',
          }}
        >
          {document.document_size ? (
            <FileSize bytes={document.document_size} />
          ) : (
            '1.3 MB'
          )}
        </Typography>

        {showUploadDate && (
          <Typography
            sx={{
              fontSize: '12px',
              fontWeight: '500',
              color: '#666666',
              mt: '12px',
            }}
          >
            Uploaded on{' '}
            {document.createdAt
              ? new Date(document.createdAt)
                  .toLocaleDateString('en-GB')
                  .replace(/\//g, '-')
              : 'N/A'}
          </Typography>
        )}
      </Box>
    </Box>
  );

  return verificationStatus === 'Rejected' ? (
    <Tooltip
      arrow
      placement="top-start"
      title={
        <Box
          sx={{
            backgroundColor: '#FFFFFF',
            padding: '5px 10px',
            borderRadius: '10px',
            boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.15)',
            border: '1px solid #E0E0E0',
            minWidth: '208px',
          }}
        >
          <Typography
            sx={{
              fontWeight: 500,
              fontSize: '14px',
              color: '#212121',
              mb: 0.5,
            }}
          >
            Discrepancy Type
          </Typography>
          <Typography
            sx={{
              fontWeight: 400,
              fontSize: '12px',
              color: '#666666',
              mb: 1.5,
            }}
          >
            {discrepancyType ?? '-'}
          </Typography>
          <Typography
            sx={{
              fontWeight: 500,
              fontSize: '12px',
              color: '#212121',
              mb: 0.5,
            }}
          >
            Nature of Discrepancy
          </Typography>
          <Typography
            sx={{
              fontWeight: 400,
              fontSize: '13px',
              color: '#666666',
            }}
          >
            {discrepancyNature ?? '-'}
          </Typography>
        </Box>
      }
      componentsProps={{
        tooltip: {
          sx: {
            backgroundColor: 'transparent',
            padding: 0,
            margin: 0,
            maxWidth: 'none',
            '& .MuiTooltip-arrow': {
              color: '#FFFFFF',
              '&::before': {
                border: '1px solid #E0E0E0',
                backgroundColor: '#FFFFFF',
                boxSizing: 'border-box',
              },
            },
          },
        },
        popper: {
          modifiers: [
            {
              name: 'offset',
              options: {
                offset: [0, -100],
              },
            },
            {
              name: 'preventOverflow',
              options: {
                padding: 8,
              },
            },
          ],
        },
      }}
    >
      {cardContent}
    </Tooltip>
  ) : (
    cardContent
  );
};

export default DocumentCard;
