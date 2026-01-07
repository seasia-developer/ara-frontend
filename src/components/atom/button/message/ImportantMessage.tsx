
import React from 'react';
import { Box, Typography } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { InfoIcon } from '../../../../assets/Sidebar/SidebarIcon';

interface ImportantMessageProps {
    title: string;
    message: string;
}

const ImportantMessage: React.FC<ImportantMessageProps> = ({ title, message }) => {
    const theme = useTheme();

    return (
        <Box
            p={2}
            bgcolor="#F0F9FF"
            borderRadius={2}
            mb={2}
            border={`1px solid ${theme.palette.info.main}`}
        >
            <Box display="flex" alignItems="center" gap={1} mb={1}>
                <Typography><InfoIcon /></Typography>
                <Typography
                    variant="subtitle1"
                    sx={{ color: "#212121", fontSize: "14px", fontWeight: 600 }}
                >
                    {title}
                </Typography>
            </Box>
            <Typography
                variant="body2"

                sx={{ color: "#666666", fontSize: "14px", fontWeight: 400 }}
                align='left'
            >
                {message}
            </Typography>
        </Box>
    );
};

export default ImportantMessage;
