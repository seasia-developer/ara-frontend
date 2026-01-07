import React, { useEffect, useMemo, useState } from 'react';
import {
  Box,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import { Link, useLocation } from 'react-router-dom';
import Logo from '../../assets/Logo Icon.svg';
import TailAdmin from '../../assets/TailAdmin.svg';
import { Collapse } from '../../assets/Sidebar/SidebarIcon';
import { protectedRoutes } from '../../routes/routesConfig';
import { getUserdetails } from '../../utils/userUtils/userUtils';

type SidebarProps = {
  isCollapsed: boolean;
  onToggleSidebar?: any;
};

const Sidebar: React.FC<SidebarProps> = ({ isCollapsed }) => {
  const location = useLocation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const [collapsed, setCollapsed] = useState(false);

  const handleLogoClick = () => {
    if (isMobile) {
      setCollapsed((prev) => !prev); // Toggle collapse on mobile
    } else if (isCollapsed) {
      setCollapsed(false); // Toggle collapse on mobile
    } else {
      setCollapsed((prev) => !prev); // Toggle collapse on mobile
    }
  };

  useEffect(() => {
    if (isMobile) {
      setCollapsed(true); // Auto-collapse on mobile
    } else {
      setCollapsed(false); // Expand on larger screens
    }
  }, [isMobile]);

  const drawerWidth = collapsed ? 70 : 240;
  const userDetails: any = getUserdetails();

  const menuItems = useMemo(() => {
    return (
      protectedRoutes?.filter((data) =>
        data?.roles?.includes(userDetails?.role)
      ) || []
    );
  }, [userDetails]);

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        [`& .MuiDrawer-paper`]: {
          width: drawerWidth,
          boxSizing: 'border-box',
          transition: 'width 0.4s ease-in-out',
        },
      }}
    >
      <Toolbar
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: collapsed ? 'center' : 'space-between',
          py: 2,
          height: '68px',
          borderBottom: '1px solid #E4E7EC',
        }}
      >
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 1,
            cursor: 'pointer',
          }}
          onClick={handleLogoClick}
        >
          <img
            src={Logo}
            alt="Logo"
            className="h-8"
            draggable={false}
            onDragStart={(e) => e.preventDefault()}
          />
          {!collapsed && (
            <img
              src={TailAdmin}
              alt="ARA"
              className="!h-4"
              draggable={false}
              onDragStart={(e) => e.preventDefault()}
            />
          )}
        </Box>

        {!collapsed && !isMobile && (
          <IconButton size="small" onClick={() => setCollapsed(true)}>
            <Collapse />
          </IconButton>
        )}
      </Toolbar>

      <List sx={{ padding: '16px 16px' }}>
        {menuItems?.map((item, index) => {
          // const isActive = location.pathname === item.path;
          let isActive =
            location.pathname === item.path ||
            location.pathname.startsWith(`${item.path}/`);

          // Special case for candidate dashboard - show as active when on raise-hearing-request
          if (
            item.path === '/' &&
            userDetails?.role === 'Candidate' &&
            (location.pathname.startsWith('/raise-hearing-request') ||
              location.pathname.includes('/raise-hearing-request'))
          ) {
            isActive = true;
          }

          return (
            <ListItemButton
              key={index}
              component={Link}
              to={item.path}
              sx={{
                mb: 1.5,
                borderRadius: 1.5,
                backgroundColor: isActive ? '#3F41D1' : 'transparent',
                color: isActive ? '#fff' : '#666666',
                px: collapsed ? 1 : 2,
                py: 1,
                '&:hover': {
                  backgroundColor: '#3F41D1',
                  color: '#fff',
                  '& .MuiListItemIcon-root': {
                    color: '#fff',
                  },
                  '& .MuiTypography-root': {
                    color: '#fff',
                  },
                },
                '& .MuiListItemIcon-root': {
                  color: isActive ? '#fff' : '#666666',
                },
              }}
            >
              <ListItemIcon sx={{ minWidth: 30 }}>
                <item.icon />
              </ListItemIcon>
              {!collapsed && (
                <ListItemText
                  primary={item.name}
                  slotProps={{
                    primary: {
                      sx: {
                        fontSize: '14px',
                        fontWeight: 500,
                        color: isActive ? '#fff' : '#666666',
                        // whiteSpace: 'nowrap'
                        whiteSpace: 'normal',
                      },
                    },
                  }}
                />
              )}
            </ListItemButton>
          );
        })}
      </List>
    </Drawer>
  );
};

export default Sidebar;
