import React, { useEffect, useRef } from 'react';
import {
  Box,
  Button,
  Popper,
  Typography,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Paper,
  useMediaQuery,
  useTheme,
  SelectChangeEvent,
} from '@mui/material';

interface InstituteApprovalPopupProps {
  open: boolean;
  anchorEl: null | HTMLElement;
  onClose?: () => void;
  department?: string;
  meetingStatus?: string;
  status?: string;
  city?: string;
  onDepartmentChange?: (value: string) => void;
  onMeetingStatusChange?: (value: string) => void;
  onStatusChange?: (value: string) => void;
  onCityChange?: (value: string) => void;
  onReset?: () => void;
  onApply?: () => void;
  departmentOptions?: { id: string; department_name: string }[];
  meetingStatusOptions?: { value: string; label: string }[];
  statusOptions?: { value: string; label: string }[];
  cityOptions?: { value: string; label: string }[];
}

const InstituteApprovalPopup: React.FC<InstituteApprovalPopupProps> = ({
  open,
  anchorEl,
  onClose,
  department,
  meetingStatus,
  status,
  city,
  onDepartmentChange,
  onMeetingStatusChange,
  onStatusChange,
  onCityChange,
  onReset,
  onApply,
  departmentOptions = [],
  meetingStatusOptions,
  statusOptions = [],
  cityOptions,
}) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const popupRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        popupRef.current &&
        !popupRef.current.contains(event.target as Node) &&
        anchorEl &&
        !anchorEl.contains(event.target as Node)
      ) {
        onClose?.();
      }
    };

    if (open) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [open, anchorEl, onClose]);

  return (
    <Popper
      open={open}
      anchorEl={anchorEl}
      placement="bottom-end"
      style={{ zIndex: 1300 }}
    >
      <Paper
        sx={{
          width: 580,
          maxWidth: '95vw',
          border: '1px solid #E0E0E0',
          borderRadius: '12px',
          padding: '20px',
          boxShadow: 'none',
        }}
      >
        {/* Header */}
        <Box display="flex" justifyContent="space-between" alignItems="flex-start">
          <Box>
            <Typography sx={{ fontSize: '16px', fontWeight: 600, color: '#212121' }}>
              Filter Institute
            </Typography>
            <Typography sx={{ fontSize: '14px', fontWeight: 400, color: '#666666' }}>
              Use the filters to refine the list.
            </Typography>
          </Box>
          <Button
            variant="outlined"
            onClick={() => {
              onReset?.();
              onClose?.();
            }}
            sx={{
              height: '36px',
              padding: '4px 12px',
              fontSize: '12px',
              textTransform: 'none',
              borderColor: '#E0E0E0',
              borderRadius: '8px',
              color: '#212121',
              fontWeight: '500',
            }}
          >
            Reset Filters
          </Button>
        </Box>

        {/* Filters */}
        <Box
          display="grid"
          gridTemplateColumns={isMobile ? '1fr' : '1fr 1fr'}
          gap={2}
          mt={2}
          sx={{ borderBottom: '1px solid #E0E0E0', paddingBottom: 2 }}
        >
          {/* Department */}
          <FormControl fullWidth size="small">
            <InputLabel>Department</InputLabel>
            <Select
              value={department || ''}
              label="Department"
              onChange={(e: SelectChangeEvent) =>
                onDepartmentChange?.(e.target.value)
              }
            >
              {Array.isArray(departmentOptions) && departmentOptions.length > 0 ? (
                departmentOptions.map((option) => (
                  <MenuItem key={option.id} value={option.id}>
                    {option.department_name}
                  </MenuItem>
                ))
              ) : (
                <MenuItem disabled value="">
                  No data found
                </MenuItem>
              )}
            </Select>
          </FormControl>

          {/* Conditionally Meeting Status or City */}
          {meetingStatusOptions ? (
            <FormControl fullWidth size="small">
              <InputLabel>Meeting Status</InputLabel>
              <Select
                value={meetingStatus || ''}
                label="Meeting Status"
                onChange={(e: SelectChangeEvent) =>
                  onMeetingStatusChange?.(e.target.value)
                }
              >
                {Array.isArray(meetingStatusOptions) && meetingStatusOptions.length > 0 ? (
                  meetingStatusOptions.map((option) => (
                    <MenuItem key={option.value} value={option.value}>
                      {option.label}
                    </MenuItem>
                  ))
                ) : (
                  <MenuItem disabled value="">
                    No data found
                  </MenuItem>
                )}
              </Select>
            </FormControl>
          ) : cityOptions ? (
            <FormControl fullWidth size="small">
              <InputLabel>City</InputLabel>
              <Select
                value={city || ''}
                label="City"
                onChange={(e: SelectChangeEvent) =>
                  onCityChange?.(e.target.value)
                }
              >
                {Array.isArray(cityOptions) && cityOptions.length > 0 ? (
                  cityOptions.map((option) => (
                    <MenuItem key={option.value} value={option.value}>
                      {option.label}
                    </MenuItem>
                  ))
                ) : (
                  <MenuItem disabled value="">
                    No data found
                  </MenuItem>
                )}
              </Select>
            </FormControl>
          ) : null}

          {/* Status */}
          <FormControl fullWidth size="small">
            <InputLabel>Status</InputLabel>
            <Select
              value={status || ''}
              label="Select Status"
              onChange={(e: SelectChangeEvent) =>
                onStatusChange?.(e.target.value)
              }
            >
              {Array.isArray(statusOptions) && statusOptions.length > 0 ? (
                statusOptions.map((option) => (
                  <MenuItem key={option.value} value={option.value}>
                    {option.label}
                  </MenuItem>
                ))
              ) : (
                <MenuItem disabled value="">
                  No data found
                </MenuItem>
              )}
            </Select>
          </FormControl>
        </Box>

        {/* Footer */}
        <Box mt={2} display="flex" justifyContent="flex-end">
          <Button
            variant="contained"
            onClick={() => {
              onApply?.();
              onClose?.();
            }}
            sx={{
              backgroundColor: '#E697AB',
              color: '#fff',
              textTransform: 'none',
              fontWeight: 500,
              fontSize: '14px',
              padding: '10px 24px',
              borderRadius: '8px',
              '&:hover': {
                backgroundColor: '#EC6C99',
              },
            }}
          >
            Apply Filters
          </Button>
        </Box>
      </Paper>
    </Popper>
  );
};

export default InstituteApprovalPopup;
