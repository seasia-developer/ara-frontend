import React, { useState, ReactNode } from 'react';
import { Box } from '@mui/material';
import Header from '../Header';
import Sidebar from '../Sidebar';

interface MainLayoutProps {
    children: ReactNode;
}

const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
    const [isCollapsed, setIsCollapsed] = useState(false);

    return (
        <Box display="flex">
            <Sidebar isCollapsed={isCollapsed} onToggleSidebar={() => setIsCollapsed(!isCollapsed)} />
            <Box flexGrow={1}>
                <Header isCollapsed={isCollapsed} onToggleSidebar={() => setIsCollapsed(!isCollapsed)} />
                <Box p={3} width="100%">
                    {children}
                </Box>
            </Box>
        </Box>
    );
};

export default MainLayout;
