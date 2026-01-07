import React from 'react';
import { Snackbar, SnackbarContent, Typography, Box } from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

interface CustomSnackbarProps {
    open: boolean;
    messageTitle: string;
    messageSubtitle: string;
    onClose: () => void;
}

const CustomSnackbar: React.FC<CustomSnackbarProps> = ({
    open,
    messageTitle,
    messageSubtitle,
    onClose,
}) => {
    return (
        <Snackbar
            open={open}
            onClose={onClose}
            autoHideDuration={4000}
            anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
            sx={{ mt: 8 }}
        >
            <SnackbarContent
                sx={{
                    backgroundColor: '#ECFDF3',
                    color: '#000',
                    width: '369px',
                    minHeight: '76px',
                    border: '1px solid #099956',
                    borderRadius: '8px',
                    boxShadow: '0px 2px 4px rgba(0,0,0,0.05)',
                    padding: '12px 16px',
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '8px',
                }}
                message={
                    <Box display="flex" alignItems="flex-start" gap={1}>
                        <CheckCircleIcon fontSize="small" sx={{ color: '#00A65A', mt: '3px' }} />
                        <Box>
                            <Typography fontWeight={500} fontSize="16px" sx={{ color:"#212121"}} align='left'>
                                {messageTitle}
                            </Typography>
                            <Typography fontSize="14px" color="#666666" align='left'>
                                {messageSubtitle}
                            </Typography>
                        </Box>
                    </Box>
                }
            />
        </Snackbar>
    );
};

export default CustomSnackbar;
