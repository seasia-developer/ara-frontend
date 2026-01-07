import React, { useState } from 'react';
import { Box } from '@mui/material';
import Header from './Header';
import Sidebar from './Sidebar';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isCollapsed, setIsCollapsed] = useState<any>(false);

  return (
    <Box sx={{ display: 'flex' }}>
      <Sidebar isCollapsed={isCollapsed} />
      <Box sx={{ flexGrow: 1 }}>
        <Header onToggleSidebar={() => setIsCollapsed(!isCollapsed)} />
        <Box sx={{ padding: 2 }}>{children}</Box>
      </Box>
    </Box>
  );
};

export default Layout;