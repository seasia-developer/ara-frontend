import React, { useEffect, useState } from 'react';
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
  // SelectChangeEvent,
  Checkbox,
  ListItemText,
  OutlinedInput,
} from '@mui/material';

interface FilterPopupProps {
  open: boolean;
  anchorEl: null | HTMLElement;
  onClose: () => void;
  course?: string[];
  status?: string;
  onCourseChange?: any;
  onStatusChange?: any;
  onReset: () => void;
  onApply: () => void;
  candidateCourseListingResponse?: any;
  courseStatusListingResponse?: any;
  title?: string;
  subtitle?: string;
  showCoursesData?: boolean;
  showStatusData?: boolean;
  showSeatType?: boolean;
  showCategory?: boolean;
  showRejectionReasons?: boolean;
  showDepartment?: boolean;
  showInstitute?: boolean;
  showMeetingStatus?: boolean;
  seatType?: string;
  category?: string;
  rejectionReasons?: string;
  department?: string[];
  institute?: string[];
  meetingStatus?: string;
  onSeatTypeChange?: any;
  onCategoryChange?: any;
  onRejectionReasonsChange?: any;
  onDepartmentChange?: any;
  onInstituteChange?: any;
  onMeetingStatusChange?: any;
  seatTypeOptions?: any[];
  categoryOptions?: any[];
  rejectionReasonsOptions?: any[];
  departmentOptions?: any[];
  instituteOptions?: any[];
  meetingStatusOptions?: any[];
}

const FilterPopup: React.FC<FilterPopupProps> = ({
  open,
  anchorEl,
  onClose,
  course,
  status,
  onCourseChange,
  onStatusChange,
  onReset,
  onApply,
  candidateCourseListingResponse,
  courseStatusListingResponse,
  title,
  subtitle,
  showCoursesData = true,
  showStatusData = true,
  showSeatType = false,
  showCategory = false,
  showRejectionReasons = false,
  showDepartment = false,
  showInstitute = false,
  showMeetingStatus = false,
  seatType,
  category,
  rejectionReasons,
  department,
  institute,
  meetingStatus,
  onSeatTypeChange,
  onCategoryChange,
  onRejectionReasonsChange,
  onDepartmentChange,
  onInstituteChange,
  onMeetingStatusChange,
  seatTypeOptions = [],
  categoryOptions = [],
  rejectionReasonsOptions = [],
  departmentOptions = [],
  instituteOptions = [],
  meetingStatusOptions = [],
}) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const [candidateCourseListing, setCandidateCourseListing] = useState<any[]>(
    []
  );
  const [courseStatusListing, setCourseStatusListing] = useState<any[]>([]);
  const [internalCourse, setInternalCourse] = useState<string[]>([]);
  const [internalDepartment, setInternalDepartment] = useState<string[]>([]);
  const [internalInstitute, setInternalInstitute] = useState<string[]>([]);
  useEffect(() => {
    if (candidateCourseListingResponse) {
      setCandidateCourseListing(candidateCourseListingResponse);
    }
    if (courseStatusListingResponse) {
      setCourseStatusListing(courseStatusListingResponse);
    }
  }, [candidateCourseListingResponse, courseStatusListingResponse]);

  useEffect(() => {
    if (Array.isArray(course)) {
      setInternalCourse(course);
    } else {
      setInternalCourse([]);
    }
  }, [course]);

  useEffect(() => {
    if (Array.isArray(department)) {
      setInternalDepartment(department);
    } else {
      setInternalDepartment([]);
    }
  }, [department]);

  useEffect(() => {
    if (Array.isArray(institute)) {
      setInternalInstitute(institute);
    } else {
      setInternalInstitute([]);
    }
  }, [institute]);

  const visibleFiltersCount = [
    showCoursesData,
    showStatusData,
    showSeatType,
    showCategory,
    showRejectionReasons,
    showDepartment,
    showInstitute,
    showMeetingStatus,
  ].filter(Boolean).length;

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
          padding: '16px 20px',
          display: 'flex',
          flexDirection: 'column',
          gap: '9px',
          boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.1)',
        }}
      >
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <Box>
            <Typography
              sx={{ fontSize: '16px', fontWeight: '600', color: '#212121' }}
            >
              {title || 'Filter Candidates'}
            </Typography>
            <Typography
              sx={{ fontSize: '14px', fontWeight: '400', color: '#666666' }}
            >
              {subtitle || 'Use the filters to refine the list.'}
            </Typography>
          </Box>

          <Box>
            <Button
              variant="text"
              onClick={() => {
                onReset();
                onClose();
              }}
              sx={{
                padding: '12px',
                border: '1px solid #E0E0E0',
                borderRadius: '8px',
                height: '37px',
                textTransform: 'none',
                fontSize: '12px',
                fontWeight: '500',
                color: '#212121',
                '&:hover': {
                  backgroundColor: '#f5f5f5',
                },
              }}
            >
              Reset Filters
            </Button>
          </Box>
        </Box>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: isMobile
              ? '1fr'
              : visibleFiltersCount === 1
              ? '1fr'
              : 'repeat(2, 1fr)',
            gap: 2,
            mt: 1,
          }}
        >
          {showCoursesData && (
            <FormControl fullWidth size="small">
              <InputLabel
                sx={{
                  fontSize: 'Body Large/Size',
                  fontWeight: '400',
                  color: '#49454F',
                  height: '40px',
                }}
              >
                Course
              </InputLabel>
              <Select
                multiple
                value={internalCourse}
                onChange={(e) => {
                  const selectedValues = e.target.value as string[];
                  
                  if (selectedValues.includes('all')) {
                    // If "Select All" is clicked
                    if (internalCourse.length === candidateCourseListing.length) {
                      // If all items are selected, deselect all
                      setInternalCourse([]);
                      onCourseChange([]);
                    } else {
                      // If not all items are selected, select all
                      const allIds = candidateCourseListing.map(item => item.id || item.key);
                      setInternalCourse(allIds);
                      onCourseChange(allIds);
                    }
                  } else {
                    // Regular selection/deselection
                    setInternalCourse(selectedValues);
                    onCourseChange(selectedValues);
                  }
                }}
                input={<OutlinedInput label="Course" />}
                renderValue={(selected) =>
                  candidateCourseListing
                    ?.filter((item) => selected.includes(item.id || item.key))
                    ?.map(
                      (item) => item.course_name || item.value || item.label
                    )
                    ?.join(', ')
                }
                MenuProps={{
                  PaperProps: {
                    sx: {
                      '& .MuiMenuItem-root': {
                        minHeight: '36px',
                        paddingY: '4px',
                      },
                    },
                  },
                }}
                sx={{
                  height: '40px',
                }}
              >
                {Array.isArray(candidateCourseListing) &&
                candidateCourseListing.length > 0
                  ? [
                      <MenuItem
                        key="all"
                        value="all"
                        sx={{ minHeight: '36px', py: '4px' }}
                      >
                        <Checkbox
                          checked={
                            internalCourse.length ===
                            candidateCourseListing.length
                          }
                          indeterminate={
                            internalCourse.length > 0 &&
                            internalCourse.length <
                              candidateCourseListing.length
                          }
                          size="small"
                          sx={{ py: 0 }}
                        />
                        <ListItemText primary="Select All" sx={{ my: 0 }} />
                      </MenuItem>,
                      ...candidateCourseListing.map((courseItem) => (
                        <MenuItem
                          key={courseItem.id || courseItem.key}
                          value={courseItem.id || courseItem.key}
                          sx={{ minHeight: '36px', py: '4px' }}
                        >
                          <Checkbox
                            checked={internalCourse.indexOf(courseItem.id || courseItem.key) > -1}
                            size="small"
                            sx={{ py: 0 }}
                          />
                          <ListItemText
                            primary={
                              courseItem.course_name ||
                              courseItem.value ||
                              courseItem.label
                            }
                            sx={{ my: 0 }}
                          />
                        </MenuItem>
                      )),
                    ]
                  : [
                      <MenuItem key="no-courses" disabled>
                        No courses found
                      </MenuItem>,
                    ]}
              </Select>
            </FormControl>
          )}
          {showStatusData && (
            <FormControl fullWidth size="small">
              <InputLabel
                sx={{
                  fontSize: 'Body Large/Size',
                  fontWeight: '400',
                  color: '#49454F',
                }}
              >
                Status
              </InputLabel>
              <Select
                value={status}
                onChange={(e) => {
                  e.preventDefault();
                  onStatusChange(e.target.value);
                }}
                label="Status"
                MenuProps={{
                  disableScrollLock: true,
                  PaperProps: {
                    sx: {
                      maxHeight: '200px',
                    },
                  },
                }}
                sx={{
                  height: '40px',
                }}
              >
                {Array.isArray(courseStatusListing) &&
                courseStatusListing.length > 0 ? (
                  courseStatusListing.map((ele) => (
                    <MenuItem key={ele?.value} value={ele?.value}>
                      {ele?.label}
                    </MenuItem>
                  ))
                ) : (
                  <MenuItem disabled>No status options found</MenuItem>
                )}
              </Select>
            </FormControl>
          )}
          {showSeatType && (
            <FormControl fullWidth size="small">
              <InputLabel
                sx={{
                  fontSize: 'Body Large/Size',
                  fontWeight: '400',
                  color: '#49454F',
                }}
              >
                Seat Type
              </InputLabel>
              <Select
                value={seatType}
                onChange={(e) => onSeatTypeChange(e.target.value)}
                label="Seat Type"
                sx={{
                  height: '40px',
                }}
              >
                {Array.isArray(seatTypeOptions) && seatTypeOptions.length > 0 ? (
                  seatTypeOptions.map((option) => (
                    <MenuItem key={option.id || option.value} value={option.id || option.value}>
                      {option.name || option.label}
                    </MenuItem>
                  ))
                ) : (
                  <MenuItem disabled>No seat type options found</MenuItem>
                )}
              </Select>
            </FormControl>
          )}
          {showCategory && (
            <FormControl fullWidth size="small">
              <InputLabel
                sx={{
                  fontSize: 'Body Large/Size',
                  fontWeight: '400',
                  color: '#49454F',
                }}
              >
                Category
              </InputLabel>
              <Select
                value={category}
                onChange={(e) => onCategoryChange(e.target.value)}
                label="Category"
                sx={{
                  height: '40px',
                }}
              >
                {Array.isArray(categoryOptions) && categoryOptions.length > 0 ? (
                  categoryOptions.map((option) => (
                    <MenuItem key={option.id || option.value} value={option.id || option.value}>
                      {option.category_name || option.label}
                    </MenuItem>
                  ))
                ) : (
                  <MenuItem disabled>No category options found</MenuItem>
                )}
              </Select>
            </FormControl>
          )}
          {showRejectionReasons && (
            <FormControl fullWidth size="small">
              <InputLabel
                sx={{
                  fontSize: 'Body Large/Size',
                  fontWeight: '400',
                  color: '#49454F',
                }}
              >
                Rejection Reasons
              </InputLabel>
              <Select
                value={rejectionReasons}
                onChange={(e) => onRejectionReasonsChange(e.target.value)}
                label="Rejection Reasons"
                sx={{
                  height: '40px',
                }}
              >
                {Array.isArray(rejectionReasonsOptions) && rejectionReasonsOptions.length > 0 ? (
                  rejectionReasonsOptions.map((option) => (
                    <MenuItem key={option.value} value={option.value}>
                      {option.label}
                    </MenuItem>
                  ))
                ) : (
                  <MenuItem disabled>No rejection reason options found</MenuItem>
                )}
              </Select>
            </FormControl>
          )}
          {/* {showDepartment && (
            <FormControl fullWidth size="small">
              <InputLabel
                sx={{
                  fontSize: 'Body Large/Size',
                  fontWeight: '400',
                  color: '#49454F',
                  height: '40px',
                }}
              >
                Department
              </InputLabel>
              <Select
                multiple
                value={internalDepartment}
                onChange={(e) => {
                  const selectedValues = e.target.value as string[];
                  if (selectedValues.includes('all')) {
                    const allIds = departmentOptions.map(item => item.id || item.value);
                    const newValues = internalDepartment.length === departmentOptions.length ? [] : allIds;
                    setInternalDepartment(newValues);
                    onDepartmentChange(newValues.length === 0 ? [] : 'All');
                  } else {
                    setInternalDepartment(selectedValues);
                    onDepartmentChange(selectedValues.length === departmentOptions.length ? 'All' : selectedValues);
                  }
                }}
                input={<OutlinedInput label="Department" />}
                renderValue={(selected) =>
                  departmentOptions
                    ?.filter((item) => selected.includes(item.id || item.value))
                    ?.map(
                      (item) => item.department_name || item.name || item.label
                    )
                    ?.join(', ')
                }
                MenuProps={{
                  disableScrollLock: true,
                  PaperProps: {
                    sx: {
                      maxHeight: '200px',
                      '& .MuiMenuItem-root': {
                        minHeight: '36px',
                        paddingY: '4px',
                      },
                    },
                  },
                }}
                sx={{
                  height: '40px',
                }}
              >
                {Array.isArray(departmentOptions) &&
                departmentOptions.length > 0
                  ? [
                      <MenuItem
                        key="all"
                        value="all"
                        sx={{ minHeight: '36px', py: '4px' }}
                      >
                        <Checkbox
                          checked={
                            internalDepartment.length ===
                            departmentOptions.length
                          }
                          indeterminate={
                            internalDepartment.length > 0 &&
                            internalDepartment.length < departmentOptions.length
                          }
                          size="small"
                          sx={{ py: 0 }}
                        />
                        <ListItemText primary="Select All" sx={{ my: 0 }} />
                      </MenuItem>,
                      ...departmentOptions.map((departmentItem) => (
                        <MenuItem
                          key={departmentItem.id || departmentItem.value}
                          value={departmentItem.id || departmentItem.value}
                          sx={{ minHeight: '36px', py: '4px' }}
                        >
                          <Checkbox
                            checked={internalDepartment.indexOf(departmentItem.id || departmentItem.value) > -1}
                            size="small"
                            sx={{ py: 0 }}
                          />
                          <ListItemText
                            primary={
                              departmentItem.department_name ||
                              departmentItem.name ||
                              departmentItem.label
                            }
                            sx={{ my: 0 }}
                          />
                        </MenuItem>
                      )),
                    ]
                  : [
                      <MenuItem key="no-departments" disabled>
                        No departments found
                      </MenuItem>,
                    ]}
              </Select>
            </FormControl>
          )} */}

{showDepartment && (
  <FormControl fullWidth size="small">
    <InputLabel
      sx={{
        fontSize: 'Body Large/Size',
        fontWeight: '400',
        color: '#49454F',
        height: '40px',
      }}
    >
      Department
    </InputLabel>
    <Select
      multiple
      value={internalDepartment}
      onChange={(e) => {
        const selectedValues = e.target.value as string[];
        
        if (selectedValues.includes('all')) {
          // If "Select All" is clicked
          if (internalDepartment.length === departmentOptions.length) {
            // If all items are selected, deselect all
            setInternalDepartment([]);
            onDepartmentChange([]);
          } else {
            // If not all items are selected, select all
            const allIds = departmentOptions.map(item => item.id || item.value);
            setInternalDepartment(allIds);
            onDepartmentChange(allIds);
          }
        } else {
          // Regular selection/deselection
          setInternalDepartment(selectedValues);
          onDepartmentChange(selectedValues);
        }
      }}
      input={<OutlinedInput label="Department" />}
      renderValue={(selected) =>
        departmentOptions
          ?.filter((item) => selected.includes(item.id || item.value))
          ?.map(
            (item) => item.department_name || item.name || item.label
          )
          ?.join(', ')
      }
      MenuProps={{
        disableScrollLock: true,
        PaperProps: {
          sx: {
            maxHeight: '200px',
            '& .MuiMenuItem-root': {
              minHeight: '36px',
              paddingY: '4px',
            },
          },
        },
      }}
      sx={{
        height: '40px',
      }}
    >
      {Array.isArray(departmentOptions) &&
      departmentOptions.length > 0
        ? [
            <MenuItem
              key="all"
              value="all"
              sx={{ minHeight: '36px', py: '4px' }}
            >
              <Checkbox
                checked={
                  internalDepartment.length === departmentOptions.length &&
                  internalDepartment.length > 0
                }
                indeterminate={
                  internalDepartment.length > 0 &&
                  internalDepartment.length < departmentOptions.length
                }
                size="small"
                sx={{ py: 0 }}
              />
              <ListItemText primary="Select All" sx={{ my: 0 }} />
            </MenuItem>,
            ...departmentOptions.map((departmentItem) => (
              <MenuItem
                key={departmentItem.id || departmentItem.value}
                value={departmentItem.id || departmentItem.value}
                sx={{ minHeight: '36px', py: '4px' }}
              >
                <Checkbox
                  checked={internalDepartment.indexOf(departmentItem.id || departmentItem.value) > -1}
                  size="small"
                  sx={{ py: 0 }}
                />
                <ListItemText
                  primary={
                    departmentItem.department_name ||
                    departmentItem.name ||
                    departmentItem.label
                  }
                  sx={{ my: 0 }}
                />
              </MenuItem>
            )),
          ]
        : [
            <MenuItem key="no-departments" disabled>
              No departments found
            </MenuItem>,
          ]}
    </Select>
  </FormControl>
)}
          {showInstitute && (
            <FormControl fullWidth size="small">
              <InputLabel
                sx={{
                  fontSize: 'Body Large/Size',
                  fontWeight: '400',
                  color: '#49454F',
                  height: '40px',
                }}
              >
                Institute
              </InputLabel>
              <Select
                multiple
                value={internalInstitute}
                onChange={(e) => {
                  const selectedValues = e.target.value as string[];
                  
                  if (selectedValues.includes('all')) {
                    // If "Select All" is clicked
                    if (internalInstitute.length === instituteOptions.length) {
                      // If all items are selected, deselect all
                      setInternalInstitute([]);
                      onInstituteChange([]);
                    } else {
                      // If not all items are selected, select all
                      const allIds = instituteOptions.map(item => item.id || item.value);
                      setInternalInstitute(allIds);
                      onInstituteChange(allIds);
                    }
                  } else {
                    // Regular selection/deselection
                    setInternalInstitute(selectedValues);
                    onInstituteChange(selectedValues);
                  }
                }}
                input={<OutlinedInput label="Institute" />}
                renderValue={(selected) =>
                  instituteOptions
                    ?.filter((item) => selected.includes(item.id || item.value))
                    ?.map(
                      (item) => item.institute_name || item.name || item.label
                    )
                    ?.join(', ')
                }
                MenuProps={{
                  disableScrollLock: true,
                  PaperProps: {
                    sx: {
                      maxHeight: '200px',
                      '& .MuiMenuItem-root': {
                        minHeight: '36px',
                        paddingY: '4px',
                      },
                    },
                  },
                }}
                sx={{
                  height: '40px',
                }}
              >
                {Array.isArray(instituteOptions) && instituteOptions.length > 0
                  ? [
                      <MenuItem
                        key="all"
                        value="all"
                        sx={{ minHeight: '36px', py: '4px' }}
                      >
                        <Checkbox
                          checked={
                            internalInstitute.length === instituteOptions.length
                          }
                          indeterminate={
                            internalInstitute.length > 0 &&
                            internalInstitute.length < instituteOptions.length
                          }
                          size="small"
                          sx={{ py: 0 }}
                        />
                        <ListItemText primary="Select All" sx={{ my: 0 }} />
                      </MenuItem>,
                      ...instituteOptions.map((instituteItem) => (
                        <MenuItem
                          key={instituteItem.id || instituteItem.value}
                          value={instituteItem.id || instituteItem.value}
                          sx={{ minHeight: '36px', py: '4px' }}
                        >
                          <Checkbox
                            checked={internalInstitute.indexOf(instituteItem.id || instituteItem.value) > -1}
                            size="small"
                            sx={{ py: 0 }}
                          />
                          <ListItemText
                            primary={
                              instituteItem.institute_name ||
                              instituteItem.name ||
                              instituteItem.label
                            }
                            sx={{ my: 0 }}
                          />
                        </MenuItem>
                      )),
                    ]
                  : [
                      <MenuItem key="no-institutes" disabled>
                        No institutes found
                      </MenuItem>,
                    ]}
              </Select>
            </FormControl>
          )}
          {showMeetingStatus && (
            <FormControl fullWidth size="small">
              <InputLabel
                sx={{
                  fontSize: 'Body Large/Size',
                  fontWeight: '400',
                  color: '#49454F',
                }}
              >
                Meeting Status
              </InputLabel>
              <Select
                value={meetingStatus}
                onChange={(e) => onMeetingStatusChange(e.target.value)}
                label="Meeting Status"
                sx={{
                  height: '40px',
                }}
              >
                {meetingStatusOptions.map((option) => (
                  <MenuItem key={option.value} value={option.value}>
                    {option.label}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          )}
        </Box>

        <Box
          sx={{
            width: '100%',
            display: 'flex',
            justifyContent: 'flex-end',
            gap: 1,
            mt: 1,
          }}
        >
          <Button
            variant="outlined"
            onClick={onClose}
            sx={{
              backgroundColor: '#FFFFFF',
              border: '1px solid #D0D5DD',
              borderRadius: '8px',
              fontSize: '14px',
              fontWeight: '500',
              color: '#344054',
              textTransform: 'none',
              padding: '12px 24px',
              height: '40px',
              minWidth: '100px',
              '&:hover': {
                backgroundColor: '#F9FAFB',
                border: '1px solid #D0D5DD',
              },
            }}
          >
            Cancel
          </Button>
          <Button
            variant="contained"
            sx={{
              backgroundColor: '#E697AB',
              border: 'none',
              borderRadius: '8px',
              fontSize: '14px',
              fontWeight: '500',
              color: '#FFFFFF',
              textTransform: 'none',
              padding: '12px 24px',
              height: '40px',
              minWidth: '120px',
              boxShadow: 'none',
              '&:hover': {
                backgroundColor: '#D8859F',
                boxShadow: 'none',
              },
            }}
            onClick={() => {
              onApply();
              onClose();
            }}
          >
            Apply Filters
          </Button>
        </Box>
      </Paper>
    </Popper>
  );
};

export default FilterPopup;
