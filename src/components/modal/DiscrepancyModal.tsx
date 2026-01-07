import React from 'react';
import { Box, Typography, Divider } from '@mui/material';
import WrapperModal from './WrapperModal';

interface DiscrepancyRow {
  type: string;
  nature: string;
  source: string;
}

interface DiscrepancyModalProps {
  open: boolean;
  onClose: () => void;
  candidateInfo: string;
  discrepancies: DiscrepancyRow[];
}

const DiscrepancyModal: React.FC<DiscrepancyModalProps> = ({
  open,
  onClose,
  candidateInfo,
  discrepancies,
}) => {
  return (
    <WrapperModal
      open={open}
      onClose={onClose}
      title="View Discrepancy"
      centerTitle
      noMarginTop
    >
      <Divider />

      <Box sx={{ textAlign: 'center', my: 2 }}>
        <Typography variant="subtitle1" fontWeight="bold" color="#666666">
          {candidateInfo}
        </Typography>
      </Box>

      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          maxHeight: '300px',
          overflowY: 'auto',
        }}
      >
        {/* Header row */}
        <Box
          sx={{
            display: 'flex',
            backgroundColor: '#F5F5F5',
            fontWeight: 'bold',
            px: 2,
            py: 1,
          }}
        >
          <Box sx={{ flex: 1, color: '#666666' }}>Discrepancy Type</Box>
          <Box sx={{ flex: 1, color: '#666666' }}>Nature of Discrepancy</Box>
          {/* <Box sx={{ flex: 0.5, color: '#666666' }}>Source</Box> */}
        </Box>

        {/* Data rows */}
        {discrepancies.map((row, idx) => (
          <Box
            key={idx}
            sx={{
              display: 'flex',
              px: 2,
              py: 1,
              borderBottom: '1px solid #E0E0E0',
            }}
          >
            <Box sx={{ flex: 1 }}>{row.type}</Box>
            <Box sx={{ flex: 1 }}>{row.nature}</Box>
            {/* <Box sx={{ flex: 0.5 }}>{row.source}</Box> */}
          </Box>
        ))}
      </Box>
    </WrapperModal>
  );
};

export default DiscrepancyModal;