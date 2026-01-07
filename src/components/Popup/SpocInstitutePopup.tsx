import React from 'react';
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

interface SpocPopupProps {
  open: boolean;
  anchorEl: null | HTMLElement;
  onClose?: () => void;
  academicYear?: any;
  status?: string;
  institute?: string;
  course?: string;
  onAcademicYearChange?: (value: string) => void;
  onStatusChange?: (value: string) => void;
  onInstituteChange?: (value: string) => void;
  onCourseChange?: (value: string) => void;
  onReset?: () => void;
  onApply?: () => void;
  academicYearOptions?: string[];
  statusOptions?: { value: string; label: string }[];
  instituteOptions?: string[];
  courseOptions?: string[];
}

const SpocPopup: React.FC<SpocPopupProps> = ({
  open,
  anchorEl,
  onClose,
  // academicYear,
  status,
  institute,
  course,
  // onAcademicYearChange,
  onStatusChange,
  onInstituteChange,
  onCourseChange,
  onReset,
  onApply,
  // academicYearOptions = [],
  statusOptions = [],
  instituteOptions = [],
  courseOptions = [],
}) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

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
        <Box
          display="flex"
          justifyContent="space-between"
          alignItems="flex-start"
        >
          <Box>
            <Typography
              sx={{ fontSize: '16px', fontWeight: 600, color: '#212121' }}
            >
              Filter Institute
            </Typography>
            <Typography
              sx={{ fontSize: '14px', fontWeight: 400, color: '#666666' }}
            >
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
          {/* <FormControl fullWidth size="small">
            <InputLabel>Academic Year</InputLabel>
            <Select
              value={academicYear || ''}
              label="Academic Year"
              onChange={(e: SelectChangeEvent) =>
                onAcademicYearChange?.(e.target.value)
              }
            >
              {Array.isArray(academicYearOptions) &&
                academicYearOptions?.map((year: any) => {
                  return (
                    <MenuItem key={year?.id} value={year?.id}>
                      {year?.academic_year}
                    </MenuItem>
                  );
                })}
            </Select>
          </FormControl> */}

          <FormControl fullWidth size="small">
            <InputLabel>Status</InputLabel>
            <Select
              value={status || ''}
              label="Status"
              onChange={(e: SelectChangeEvent) =>
                onStatusChange?.(e.target.value)
              }
            >
              {statusOptions?.map((status) => (
                <MenuItem key={status.value} value={status.value}>
                  {status.label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          {/* <FormControl fullWidth size="small">
            <InputLabel>Select Institute</InputLabel>
            <Select
              value={institute || ''}
              // disabled={!academicYear}
              label="Select Institute"
              sx={{
                // opacity: !academicYear ? 0.6 : 1,
                // pointerEvents: !academicYear ? 'none' : 'auto',
                opacity:  1,
                pointerEvents:'auto',
                '&.Mui-disabled': {
                  color: '#FFFFFF',
                  backgroundColor: '#D3D3D3',
                },
              }}
              onChange={(e: SelectChangeEvent) =>
                onInstituteChange?.(e.target.value)
              }
            >
              {Array.isArray(instituteOptions) &&
                instituteOptions?.map((institute: any) => {

                  return (
                    <MenuItem key={institute} value={institute?.id}>
                      {institute?.institute_name}
                    </MenuItem>
                  );
                })}
            </Select>
          </FormControl> */}

          {/* <FormControl fullWidth size="small">
            <InputLabel>Course</InputLabel>
            <Select
              value={course || ''}
              disabled={!institute}
              sx={{
                opacity: !institute ? 0.6 : 1,
                pointerEvents: !institute ? 'none' : 'auto',
                '&.Mui-disabled': {
                  color: '#FFFFFF',
                  backgroundColor: '#D3D3D3',
                },
              }}
              label="Course"
              onChange={(e: SelectChangeEvent) =>
                onCourseChange?.(e.target.value)
              }
            >
              {Array.isArray(courseOptions) &&
                courseOptions?.map((course: any) => (
                  <MenuItem key={course} value={course?.id}>
                    {course?.name}
                  </MenuItem>
                ))}
            </Select>
          </FormControl> */}

          <FormControl fullWidth size="small">
            <InputLabel>Select Department</InputLabel>
            <Select
              multiple
              value={Array.isArray(course) ? course : []}
              label="Select Department"
              onChange={(e: SelectChangeEvent<string[]>) => {
                onCourseChange?.(e.target.value as any);
              }}
              renderValue={(selected : any) =>
                Array.isArray(selected) && selected.length > 0
                  ? courseOptions
                      .filter((c: any) => selected.includes(c.id))
                      .map((c: any) => c.department_name)
                      .join(', ')
                  : 'Select Department'
              }
              MenuProps={{
                PaperProps: {
                  style: { maxHeight: 300 },
                },
                // This ensures the menu closes after selection
                onClose: () => {
                  // Optional: Add any custom logic when menu closes
                },
              }}
            >
              {Array.isArray(courseOptions) &&
                courseOptions.map((c: any) => (
                  <MenuItem key={c.id} value={c.id}>
                    {c.department_name}
                  </MenuItem>
                ))}
            </Select>
          </FormControl>
        </Box>

        <FormControl fullWidth size="medium">
          <InputLabel>Select Institute</InputLabel>
          <Select
            multiple
            value={Array.isArray(institute) ? institute : []} // ✅ ensures string[]
            label="Select Institute"
            sx={{
              opacity: 1,
              pointerEvents: 'auto',
              '&.Mui-disabled': {
                color: '#FFFFFF',
                backgroundColor: '#D3D3D3',
              },
            }}
            onChange={(e: SelectChangeEvent<string[]>) =>
              onInstituteChange?.(e.target.value as any)
            }
            renderValue={(selected : any) =>
              Array.isArray(selected) && selected.length > 0
                ? instituteOptions
                    .filter((inst: any) => selected.includes(inst.id))
                    .map((inst: any) => inst.institute_name)
                    .join(', ')
                : 'Select Institute'
            }
          >
            {Array.isArray(instituteOptions) &&
              instituteOptions.map((inst: any) => (
                <MenuItem key={inst.id} value={inst.id}>
                  {inst.institute_name}
                </MenuItem>
              ))}
          </Select>
        </FormControl>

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

export default SpocPopup;
