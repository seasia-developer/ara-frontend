import React from 'react';
import { Box, Typography } from '@mui/material';
import WrapperModal from './WrapperModal';
import CustomButton from '../atom/button/CustomButton';

interface ConfirmationModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  subtitle?: string;
  onConfirm: () => void;
  confirmText?: string;
  cancelText?: string;
  noteText?: string;
}

const ConfirmationModal: React.FC<ConfirmationModalProps> = ({
  open,
  onClose,
  title = 'Are you sure?',
  subtitle = 'You want to make changes in the final fee Payment.',
  onConfirm,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  noteText,
}) => {
  return (
    <WrapperModal open={open} onClose={onClose} title={title} subtitle={subtitle}>
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
          width: '100%',
        }}
      >
        {noteText && (
          <Typography
            sx={{
              fontSize: '14px',
              color: '#666666',
              fontWeight: 500,
              mt: 1
            }}
          >
            <strong>Note:</strong> {noteText}
          </Typography>
        )}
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
              name={cancelText}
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
              action={onClose}
            />
          </Box>
          <Box>
            <CustomButton
              name={confirmText}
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
              action={onConfirm}
            />
          </Box>
        </Box>
      </Box>
    </WrapperModal>
  );
};

export default ConfirmationModal;