import { Box, IconButton, TextField, Tooltip, Typography } from '@mui/material';
import { FileIcon, UploadIcon } from '../../../assets/Sidebar/SidebarIcon';
import CancelOutlinedIcon from '@mui/icons-material/CancelOutlined';
import { ChangeEvent, useState } from 'react';

interface DocumentUploaderProps {
  title?: string;
  comments?: string;
  onCommentsChange?: (value: string) => void;
  uploadedFiles: File[];
  fileSizeError?: boolean;
  fileCountError?: boolean;
  backendError?: string;
  handleFileUpload: (e: ChangeEvent<HTMLInputElement>) => void;
  removeFile: (index: number) => void;
  isCommentsRequired?: boolean;
  commentsError?: boolean;
}

const DocumentUploader = ({
  title,
  comments,
  onCommentsChange,
  uploadedFiles,
  fileSizeError,
  fileCountError,
  backendError,
  handleFileUpload,
  removeFile,
  isCommentsRequired = false,
  commentsError,
}: DocumentUploaderProps) => {
  const [showAllFiles, setShowAllFiles] = useState(false);

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      {/* Conditional Comment Field */}
      {isCommentsRequired && (
        <TextField
          label="Additional Comments"
          multiline
          fullWidth
          value={comments}
          onChange={(e) => onCommentsChange?.(e.target.value)}
          error={commentsError}
          helperText={commentsError ? 'Comments are required' : ''}
          sx={{
            '& .MuiInputBase-inputMultiline': {
              minHeight: '77px',
            },
          }}
        />
      )}

      {/* Upload Dropzone */}
      <Box
        component="label"
        htmlFor="additional-docs-upload"
        sx={{
          border: '2px dashed #3F41D1',
          backgroundColor: '#F4F4FF',
          borderRadius: '8px',
          p: 2,
          height: '112px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          '&:hover': { backgroundColor: '#EBF2FF' },
        }}
      >
        <input
          id="additional-docs-upload"
          type="file"
          accept=".pdf,.jpg,.png,.doc,.docx"
          hidden
          multiple
          onChange={(e) => {
            handleFileUpload(e);
            e.target.value = '';
          }}
        />
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <UploadIcon />
          <Typography
            sx={{
              color: '#3F41D1',
              fontWeight: 500,
              ml: 1,
              fontSize: '14px',
            }}
          >
            {title || 'Upload Documents'}
          </Typography>
        </Box>
      </Box>

      {/* Error Messages */}
      {fileSizeError && (
        <Typography sx={{ color: '#F04438', fontSize: '12px', mt: -2 }}>
          One or more files exceed the 5 MB limit.
        </Typography>
      )}
      {fileCountError && (
        <Typography sx={{ color: '#F04438', fontSize: '12px', mt: -2 }}>
          You can upload a maximum of 20 documents.
        </Typography>
      )}
      {backendError && (
        <Typography sx={{ color: '#F04438', fontSize: '12px', mt: -2 }}>
          {backendError}
        </Typography>
      )}

      {/* Uploaded Files List */}
      <Box>
        {uploadedFiles?.length > 0 ? (
          <>
            {showAllFiles ? (
              <Box
                sx={{
                  maxHeight: '300px',
                  overflowY: 'auto',
                  // border: '1px dashed #3F41D1',
                  // backgroundColor: '#F4F4FF',
                  borderRadius: '4px',
                  p: 1,
                  mt: 1,
                }}
              >
                {uploadedFiles.map((file, index) => (
                  <Box
                    key={index}
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      border: '1px solid #099956',
                      backgroundColor: '#ECFDF3',
                      padding: '12px 16px',
                      borderRadius: '4px',
                      height: '45px',
                      mb: 1,
                    }}
                  >
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <FileIcon />
                      <Tooltip title={file.name}>
                        <Typography
                          sx={{
                            color: '#099956',
                            fontWeight: 500,
                            fontSize: '14px',
                            maxWidth: '260px',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap',
                          }}
                        >
                          {file.name}
                        </Typography>
                      </Tooltip>
                    </Box>
                    <IconButton
                      size="small"
                      onClick={(e) => {
                        e.stopPropagation();
                        removeFile(index);
                      }}
                    >
                      <CancelOutlinedIcon
                        fontSize="small"
                        sx={{ color: '#099956' }}
                      />
                    </IconButton>
                  </Box>
                ))}
              </Box>
            ) : (
              <>
                {uploadedFiles.slice(0, 5).map((file, index) => (
                  <Box
                    key={index}
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      border: '1px solid #099956',
                      backgroundColor: '#ECFDF3',
                      padding: '12px 16px',
                      borderRadius: '4px',
                      height: '45px',
                      mb: 1,
                    }}
                  >
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <FileIcon />
                      <Tooltip title={file.name}>
                        <Typography
                          sx={{
                            color: '#099956',
                            fontWeight: 500,
                            fontSize: '14px',
                            maxWidth: '260px',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap',
                          }}
                        >
                          {file.name}
                        </Typography>
                      </Tooltip>
                    </Box>
                    <IconButton
                      size="small"
                      onClick={(e) => {
                        e.stopPropagation();
                        removeFile(index);
                      }}
                    >
                      <CancelOutlinedIcon
                        fontSize="small"
                        sx={{ color: '#099956' }}
                      />
                    </IconButton>
                  </Box>
                ))}

                {/* ✅ Show "More" toggle */}
                {uploadedFiles.length > 5 && (
                  <Box
                    sx={{
                      border: '1px dashed #3F41D1',
                      backgroundColor: '#F4F4FF',
                      padding: '12px 16px',
                      borderRadius: '4px',
                      display: 'flex',
                      justifyContent: 'center',
                      alignItems: 'center',
                      cursor: 'pointer',
                    }}
                    onClick={() => setShowAllFiles(true)}
                  >
                    <Typography
                      sx={{
                        color: '#3F41D1',
                        fontWeight: 500,
                        fontSize: '14px',
                      }}
                    >
                      +{uploadedFiles.length - 5} View more document
                      {uploadedFiles.length - 5 > 1 ? 's' : ''}
                    </Typography>
                  </Box>
                )}
              </>
            )}
          </>
        ) : (
          <Typography
            sx={{ color: '#666666', fontSize: '12px', textAlign: 'center' }}
          >
            No documents uploaded yet
          </Typography>
        )}
      </Box>
    </Box>
  );
};

export default DocumentUploader;
