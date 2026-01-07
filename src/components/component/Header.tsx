// Header.tsx
import React, {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  AppBar,
  Toolbar,
  IconButton,
  Typography,
  Box,
  // Avatar,
  Menu,
  MenuItem,
  Divider,
  Popover,
} from '@mui/material';
// import MenuIcon from '@mui/icons-material/Menu';
// import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import MenuIcon from '@mui/icons-material/Menu';
import {
  NotificationBellIcon,
  // SearchIcon,
  ProfileIcon,
  LogoutIcon,
  ArrowDropDownIcon,
} from '../../assets/Sidebar/SidebarIcon';
import { instituteService } from '../../services/institute/instituteService';
import { authenticateService } from '../../services/authenticate/authenticateService';
import { useNavigate } from 'react-router-dom';
import { getUserdetails } from '../../utils/userUtils/userUtils';
import profileImage from '../../assets/logo/Avatar.png';

import CloseIcon from '@mui/icons-material/Close';
import { useLocation } from 'react-router-dom';
import { protectedRoutes } from '../../routes/routesConfig';

interface HeaderProps {
  isCollapsed?: boolean;
  onToggleSidebar: () => void;
}

const Header: React.FC<HeaderProps> = ({ isCollapsed, onToggleSidebar }) => {
  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const email = localStorage.getItem('email') || '';
  const name = getUserdetails();
  const [menuWidth, setMenuWidth] = useState<number | undefined>(undefined);
  const anchorRef = useRef<HTMLDivElement>(null);
  const [isNotificationOpen, setNotificationOpen] = useState(false);

  //  const ROLE = decryptData(localStorage.getItem('role') || '');
  // const ROLE = decryptData(localStorage.getItem('role') || '');
  const userDetails: any = getUserdetails();
  const location = useLocation();

  const activeRouteName = useMemo(() => {
    const match = protectedRoutes.find(
      (route) =>
        location.pathname === route.path ||
        location.pathname.startsWith(`${route.path}/`)
    );
    return match?.name || '';
  }, [location.pathname]);

  const handleMenuClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    handleClose();

    authenticateService.getState().resetAllAuthenticateServiceService();

    localStorage.clear();

    navigate('/login');
  };

  const { getAcademicYearApi } = instituteService();

  useEffect(() => {
    getAcademicYearApi();
  }, []);

  useLayoutEffect(() => {
    if (anchorRef.current) {
      const width = anchorRef.current.offsetWidth;
      setMenuWidth(width);
    }
  }, [name, email]);

  const handleNotificationClick = () => {
    setNotificationOpen(true);
  };
  const handleNotificationClose = () => {
    setNotificationOpen(false);
  };

  useEffect(() => {
    // Run cleanup if user leaves /rejection-resources
    if (location.pathname !== "/rejection-resources") {
      localStorage.removeItem("selectedRejectionTabId");
    }
  }, [location.pathname]);


  return (
    <AppBar
      position="sticky"
      color="inherit"
      elevation={0}
      sx={{ borderBottom: '1px solid #e0e0e0', height: '68px' }}
    >
      <Toolbar sx={{ display: 'flex', justifyContent: 'space-between' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          {isCollapsed && (
            <IconButton edge="start" color="inherit" onClick={onToggleSidebar}>
              <MenuIcon />
            </IconButton>
          )}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            {userDetails?.role === 'Institute' ? (
              <>
                <Box sx={{ fontWeight: '600', fontSize: '20px' }}>
                  Institute Name
                </Box>
                <Box
                  sx={{
                    backgroundColor: '#EBF2FF',
                    borderRadius: ' 6px',
                    px: '10px',
                    py: '4px',
                  }}
                >
                  <Typography
                    sx={{
                      fontSize: '12px',
                      fontWeight: '500',
                    }}
                    color="#3F41D1"
                  >
                    ID: INS12345
                  </Typography>
                </Box>
              </>
            ) : (
              <Typography sx={{ fontWeight: '600', fontSize: '20px' }}>
                {activeRouteName}
              </Typography>
            )}
          </Box>
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Typography
            sx={{ display: 'flex', alignItems: 'center', gap: 3 }}
            onClick={handleNotificationClick}
            style={{ cursor: 'pointer' }}
            data-notification-anchor
          >
            <NotificationBellIcon />
          </Typography>

          <img
            src={profileImage}
            alt="User"
            draggable={false}
            onDragStart={(e) => e.preventDefault()}
          />

          <Box
            ref={anchorRef}
            sx={{
              display: 'flex',
              alignItems: 'center',
              cursor: 'pointer',
              gap: '4px',
            }}
            onClick={handleMenuClick}
            onDragStart={(e) => e.preventDefault()}
          >
            <Box sx={{ textAlign: 'left' }}>
              <Typography sx={{ fontSize: '18px' }} fontWeight={600}>
                {name.userName}
              </Typography>
              <Typography variant="body2" fontWeight={500}>
                {email && email}
              </Typography>
            </Box>
            {/* <ArrowDropDownIcon /> */}
            <ArrowDropDownIcon />
          </Box>

          <Menu
            anchorEl={anchorEl}
            open={open}
            onClose={handleClose}
            anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
            transformOrigin={{ vertical: 'top', horizontal: 'right' }}
            PaperProps={{
              sx: {
                width: `${menuWidth}px`,
                padding: '6px',
                marginTop: '8px',
                borderBottomLeftRadius: '8px',
                borderBottomRightRadius: '8px',
                // height: '100px',
              },
            }}
          >
            <MenuItem
              onClick={handleClose}
              disableRipple
              sx={{
                backgroundColor: '#FFFFFF',
                '&:hover': {
                  backgroundColor: '#FFFFFF !important',
                },
                '&:focus': {
                  backgroundColor: '#FFFFFF !important',
                },
                '&:active': {
                  backgroundColor: '#FFFFFF !important',
                },
                '&.Mui-selected': {
                  backgroundColor: '#FFFFFF !important',
                },
                '&.Mui-selected:hover': {
                  backgroundColor: '#FFFFFF !important',
                },
              }}
            >
              <Box sx={{ display: 'flex', gap: '8px' }}>
                <ProfileIcon />
                Profile
              </Box>
            </MenuItem>
            {/* <MenuItem >Settings</MenuItem> */}
            <Divider />
            <MenuItem
              onClick={handleLogout}
              sx={{
                borderRadius: '4px',
                padding: '12px',
                backgroundColor: '#F044381A', // your semi-transparent red
                '&:hover': {
                  backgroundColor: '#F0443833', // optional: darker on hover
                },
              }}
            >
              <Box
                sx={{
                  display: 'flex',
                  gap: '8px',
                  color: 'red',
                  borderRadius: '16px',
                }}
              >
                <LogoutIcon />
                Log out
              </Box>
            </MenuItem>
          </Menu>
          <Popover
            open={isNotificationOpen}
            onClose={handleNotificationClose}
            anchorEl={document.querySelector('[data-notification-anchor]')}
            anchorOrigin={{
              vertical: 'bottom',
              horizontal: 'right',
            }}
            transformOrigin={{
              vertical: 'top',
              horizontal: 'right',
            }}
            PaperProps={{
              sx: {
                width: 320,
                maxHeight: '400px',
                mt: 1,
                borderRadius: 3,
                boxShadow:
                  '0px 4px 6px -2px #10182808, 0px 12px 16px -4px #10182814',
                overflow: 'hidden',
              },
            }}
          >
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                p: 2,
                bgcolor: 'white',
                position: 'sticky',
                top: 0,
                zIndex: 1,
              }}
            >
              <Typography variant="h6" sx={{ fontWeight: 600 }}>
                Notifications
              </Typography>
              <IconButton size="small" onClick={handleNotificationClose}>
                <CloseIcon fontSize="small" />
              </IconButton>
            </Box>
            <Box sx={{ px: 2 }}>
              <Divider sx={{ borderColor: '#E4E7EC' }} />
            </Box>

            <Box sx={{ maxHeight: '352px', overflowY: 'auto', pb: '12px' }}>
              {[
                {
                  name: 'Jocelyn Kenter',
                  action: 'requested changes to the',
                  project: 'ARA document',
                  time: '1 hr ago',
                  avatar: 'P',
                  color: '#9c27b0',
                },
                {
                  name: 'Jocelyn Kenter',
                  action: 'requested to update',
                  project: 'ARA Project (ARA2025)',
                  time: '5 min ago',
                  avatar: 'A',
                  color: '#3f51b5',
                },
                {
                  name: 'Jocelyn Kenter',
                  action: 'submitted a change request for',
                  project: 'ARA2025',
                  time: '8 min ago',
                  avatar: 'B',
                  color: '#2196f3',
                },
                {
                  name: 'Jocelyn Kenter',
                  action: 'asked to modify ARA workflow',
                  project: 'ARA workflow',
                  time: '15 min ago',
                  avatar: 'H',
                  color: '#673ab7',
                },
                {
                  name: 'Jocelyn Kenter',
                  action: 'requested changes to the',
                  project: 'ARA document',
                  time: '1 hr ago',
                  avatar: 'P',
                  color: '#9c27b0',
                },
              ].map((notification, index, array) => (
                <React.Fragment key={index}>
                  <Box
                    sx={{
                      display: 'flex',
                      gap: 1.5,
                      px: '12px',
                      py: '12px',
                      '&:hover': { bgcolor: '#f5f5f5' },
                    }}
                  >
                    <Box
                      sx={{
                        bgcolor: notification.color,
                        color: '#fff',
                        borderRadius: '50%',
                        width: 32,
                        height: 32,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontWeight: 'bold',
                        fontSize: '14px',
                        flexShrink: 0,
                      }}
                    >
                      {notification.avatar}
                    </Box>
                    <Box sx={{ flex: 1 }}>
                      <Typography
                        variant="body2"
                        sx={{ fontSize: '13px', lineHeight: 1.4 }}
                      >
                        <strong>{notification.name}</strong>{' '}
                        {notification.action}{' '}
                        <strong>{notification.project}</strong>.
                      </Typography>
                      <Typography
                        variant="caption"
                        color="text.secondary"
                        sx={{ fontSize: '12px' }}
                      >
                        {notification.time}
                      </Typography>
                    </Box>
                  </Box>
                  {index < array.length - 1 && (
                    <Box sx={{ px: 2 }}>
                      <Divider
                        sx={{ borderRadius: '2px', borderColor: '#e0e0e0' }}
                      />
                    </Box>
                  )}
                </React.Fragment>
              ))}
            </Box>
          </Popover>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Header;
