import { Box, Typography } from '@mui/material';

interface DocumentViewerProps {
  documentPath: string | null;
  mediaUrl?: string;
}

const DocumentViewer: React.FC<DocumentViewerProps> = ({ documentPath }) => {
  if (!documentPath) {
    return <Typography>No document selected</Typography>;
  }

  const isPdf = documentPath.endsWith('.pdf');

  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'center',
        textAlign: 'center',
        p: 2,
      }}
    >
      {isPdf ? (
        <iframe
          // src={`${mediaUrl}${documentPath.trim()}`}
          src={`${documentPath.trim()}#toolbar=0`}
          style={{
            width: '100%',
            height: '500px',
            border: 'none',
          }}
          title="PDF Document"
        />
      ) : (
        <img
          // crossOrigin="anonymous"
          src={`${documentPath.trim()}`}
          // src={`${mediaUrl}${documentPath.trim()}`}
          style={{
            maxWidth: '100%',
            maxHeight: '500px',
            objectFit: 'contain',
          }}
          alt="Document"
          onError={() => console.error('Image load failed')}
        />
      )}
    </Box>
  );
};

export default DocumentViewer;
