import React from 'react';
import { Dialog, DialogTitle, DialogContent, IconButton, Box, Typography } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';

interface WrapperModalProps {
    open: boolean;
    onClose?: () => void;
    title?: string;
    subtitle?: string;
    className?: string;
    centerTitle?: boolean;
    noMarginTop?: boolean;
    showCloseIcon?: boolean;
    headerAction?: React.ReactNode;
    children: React.ReactNode;
}

const WrapperModal: React.FC<WrapperModalProps> = ({ open, onClose, title, className, children, subtitle, centerTitle, noMarginTop, showCloseIcon = true, headerAction }) => {
    return (
        <Dialog
            open={open}
            onClose={onClose}
            PaperProps={{
                sx: {
                    width: '534px',
                    maxWidth: '90%',
                    borderRadius: '12px',
                    border: '1px solid #F0F2F4',
                    padding: '20px',
                    gap: '10px',
                },
                className,
            }}
        >
            <Box display="flex" justifyContent="space-between" alignItems="start">
                <Box sx={{ flex: 1, textAlign: centerTitle ? 'center' : 'left' }}>
                    <DialogTitle sx={{ p: 0, fontSize: '18px', fontWeight: 600 }}>
                        {title}
                    </DialogTitle>
                    {subtitle && (
                        <Typography variant="body2" sx={{ mt: 0.5, color: '#6B7280' }}>
                            {subtitle}
                        </Typography>
                    )}
                </Box>
                {headerAction || (showCloseIcon && (
                    <IconButton onClick={onClose} size="small">
                        <CloseIcon />
                    </IconButton>
                ))}
            </Box>

            <DialogContent sx={{ p: 0, mt: noMarginTop ? 0 : 2 }}>
                {children}
            </DialogContent>
        </Dialog>
    );
};

export default WrapperModal;
