import React from 'react';
import { Box, TextField } from '@mui/material';
import WrapperModal from './WrapperModal';
import CustomButton from '../atom/button/CustomButton';

interface PaymentFormModalProps {
  open: boolean;
  onClose: () => void;
  onSave: () => void;
  totalFee: string;
  setTotalFee: (value: string) => void;
  remarks: string;
  setRemarks: (value: string) => void;
  errors: { totalFee: string; remarks: string };
  setErrors: React.Dispatch<React.SetStateAction<{ totalFee: string; remarks: string }>>;
  title?: string;
  subtitle?: string;
}

const PaymentFormModal: React.FC<PaymentFormModalProps> = ({
  open,
  onClose,
  onSave,
  totalFee,
  setTotalFee,
  remarks,
  setRemarks,
  errors,
  setErrors,
  title = "Change Payment Details",
  subtitle = "Update the total fee and provide remarks for the change."
}) => {
  return (
    <WrapperModal
      open={open}
      onClose={onClose}
      title={title}
      subtitle={subtitle}
    >
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: '16px', pt: 1 }}>
        <Box component="form" display="flex" flexWrap="wrap" gap={2}>
          <TextField
            fullWidth
            required
            label="Changed Total Fee"
            value={totalFee}
            onChange={(e) => {
              setTotalFee(e.target.value);
              if (errors.totalFee) {
                setErrors((prev) => ({ ...prev, totalFee: '' }));
              }
            }}
            error={!!errors.totalFee}
            helperText={errors.totalFee}
            sx={{ flex: '1 1 auto', minWidth: '100%' }}
          />
          <TextField
            fullWidth
            required
            label="Remarks"
            value={remarks}
            onChange={(e) => {
              setRemarks(e.target.value);
              if (errors.remarks) {
                setErrors((prev) => ({ ...prev, remarks: '' }));
              }
            }}
            error={!!errors.remarks}
            helperText={errors.remarks}
            sx={{ flex: '1 1 100%' }}
          />
        </Box>
        <Box mt={3} display="flex" justifyContent="flex-end" gap={2}>
          <CustomButton
            name="Cancel"
            sx={{
              borderColor: '#C2C2C2',
              backgroundColor: 'transparent',
              color: '#000000',
              textTransform: 'none',
              fontWeight: 500,
              px: 3,
              border: '1px solid #666666',
              borderRadius: '8px',
              boxShadow: 'none',
            }}
            action={onClose}
          />
          <CustomButton
            variant="contained"
            name="Save Changes"
            sx={{
              backgroundColor: '#E697AB',
              color: '#FFFFFF',
              fontSize: '14px',
              fontWeight: '500',
              padding: '12px 24px',
              border: '1px solid #E697AB',
              borderRadius: '8px',
              textTransform: 'none',
              boxShadow: 'none',
            }}
            action={onSave}
          />
        </Box>
      </Box>
    </WrapperModal>
  );
};

export default PaymentFormModal;