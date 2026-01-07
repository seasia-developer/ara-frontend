import { Box } from '@mui/material';
import PuffLoader from 'react-spinners/PuffLoader';

const FullScreenLoader = () => {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        width: '100%',
        position: 'fixed',
        inset: 0,
        zIndex: 99999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.5)', // semi-transparent black
        backdropFilter: 'blur(4px)', // optional: soft blur behind
      }}
    >
      <PuffLoader color="#3F41D1" size={60} />
    </Box>
  );
};

export default FullScreenLoader;
