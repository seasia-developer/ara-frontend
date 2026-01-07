import TitleHeader from '../../../components/component/header/TitleHeader';
import { useEffect, useRef, useState } from 'react';
import {
  FilterIcon,
  SearchPaymentIcon,
} from '../../../assets/Sidebar/SidebarIcon';

import {
  Box,
  Typography,
  TextField,
  Stack,
  Radio,
  RadioGroup,
  FormControlLabel,
  FormControl,
} from '@mui/material';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { TimePicker } from '@mui/x-date-pickers/TimePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import dayjs from 'dayjs';
import TableWrapper from '../../../components/atom/table/TableWrapper';
import CustomButton from '../../../components/atom/button/CustomButton';
import WrapperModal from '../../../components/modal/WrapperModal';
import { AraSpocService } from '../../../services/araSPOC/AraSpocService';
import toast from 'react-hot-toast';
import FullScreenLoader from '../../../components/loader/FullScreenLoader';
import { useNavigate } from 'react-router-dom';
import CustomFilterPopup from './CustomFilterPopup';

// import FilterPopup from '../../../components/Popup/FilterPopup';

const AraCommiteeMeeting = () => {
  const [academicYear, setAcademicYear] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [modalInvitationOpen, setModalInvitationOpen] = useState(false);
  const [meetingDate, setMeetingDate] = useState('');
  const [startTime, setStartTime] = useState('');
  const anchorRef = useRef<HTMLButtonElement | null>(null);
  const [endTime, setEndTime] = useState('');
  const [venue, setVenue] = useState('');
  const [meetingLink, setMeetingLink] = useState('');
  const [meetingMode, setMeetingMode] = useState('Offline');
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [selectedInstituteData, setSelectedInstituteData] = useState<
    { instituteId: string; departmentId: string }[]
  >([]);
  // const [department, setDepartment] = useState([]);
  const [popupOpen, setPopupOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [forceUpdate, setForceUpdate] = useState(false);
  const navigate = useNavigate();
  const {
    // getFinalSubmittedInstitutesApi,

    getFinalSubmittedInstitutesLoading,
    createCommitteeMeetingLoading,
    createCommitteeMeetingApi,
    getDepartmentBasedInstituteListApi,
    getDepartmentBasedInstituteListResponse,
    //  getARASpocInstituteListApi,
    // getARASpocInstituteListResponse,
    // getARASpocInstituteListLoading,
    // getARASpocCourseListApi,
    // getARASpocCourseListApiResponse,

    getAllDepartmentsAraSpocApi,
    getAllDepartmentsAraSpocResponse,
    getAllDepartmentsAraSpocLoading,
    getAllInstitutesAraSpocApi,
    getAllInstitutesAraSpocResponse,
    getAraSpocStateApi,
    getAraSpocStateResponse,
    getAraSpocStateLoading,
    getAraSpocDistrictApi,
    getAraSpocDistrictResponse,
    getAraSpocDistrictLoading,
  } = AraSpocService();

  // Filter states
  const [selectedDepartments, setSelectedDepartments] = useState<string[]>([]);
  const [selectedState, setSelectedState] = useState<string>('');
  const [selectedInstitutes, setSelectedInstitutes] = useState<string[]>([]);
  const [selectedDistricts, setSelectedDistricts] = useState<string[]>([]);

  // Loading state
  const [isLoading, setIsLoading] = useState(false);

  const stateOptions = getAraSpocStateResponse || [];

  const districtOptions = getAraSpocDistrictResponse || [];

  const mettingColumns = [
    {
      accessorKey: 'institute_name',
      header: 'Institute Name',
      enableColumnActions: false,
      Cell: ({ cell }: any) => <div>{cell.getValue() || '-'}</div>,
    },
    {
      accessorKey: 'institute_code',
      header: 'Institute Code',
      enableColumnActions: false,
      Cell: ({ cell }: any) => <div>{cell.getValue() || '-'}</div>,
    },
    {
      accessorKey: 'payment_done',
      header: 'Payment Done',
      enableColumnActions: false,
      Cell: ({ cell }: any) => <div>{cell.getValue() || '-'}</div>,
    },
    {
      accessorKey: 'institute_type',
      header: 'Institute Type',
      enableColumnActions: false,
      Cell: ({ cell }: any) => <div>{cell.getValue() || '-'}</div>,
    },
    {
      accessorKey: 'department_name',
      header: 'Department',
      enableColumnActions: false,
      Cell: ({ cell }: any) => <div>{cell.getValue() || '-'}</div>,
    },
    {
      accessorKey: 'district_name',
      header: 'City',
      enableColumnActions: false,
      Cell: ({ cell }: any) => <div>{cell.getValue() || '-'}</div>,
    },
  ];

  const scheduledMeetings = getDepartmentBasedInstituteListResponse?.data || [];

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};

    if (!meetingDate) newErrors.meetingDate = 'Meeting date is required';
    if (!startTime) newErrors.startTime = 'Start time is required';
    if (!endTime) newErrors.endTime = 'End time is required';
    if (meetingMode === 'Offline' && !venue.trim())
      newErrors.venue = 'Venue is required';
    if (meetingMode === 'Online' && !meetingLink.trim())
      newErrors.meetingLink = 'Meeting link is required';

    if (selectedInstituteData?.length === 0) {
      newErrors.institutes = 'Select at least one institute';
    }

    if (startTime && endTime && startTime >= endTime) {
      newErrors.endTime = 'End time must be after start time';
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const resetForm = () => {
    setMeetingDate('');
    setStartTime('');
    setEndTime('');
    setVenue('');
    setMeetingLink('');
    setMeetingMode('Offline');
    setSelectedInstituteData([]);
    setErrors({});
    setForceUpdate(!forceUpdate);
  };

  const handleSubmitMeeting = async () => {
    if (!validateForm()) return;

    const payload = {
      title: 'ARA Verification Meeting - Round 1',
      type: 'Verification',
      from: meetingDate,
      to: meetingDate,
      startTime,
      endTime,
      mode: meetingMode,
      meetingVenue: meetingMode === 'Offline' ? venue : '',
      meetingLink: meetingMode === 'Online' ? meetingLink : '',
      institutes: selectedInstituteData,
    };

    try {
      const response = await createCommitteeMeetingApi(payload);
      if (response.success) {
        toast.success(response.message);
        resetForm();
        navigate('/ara-committee#scheduled-meetings');
      } else {
        console.error('Failed to create meeting. Please try again.');
      }
    } catch (error) {
      console.error('An error occurred while creating the meeting.');
    }
    // setModalInvitationOpen(false);
  };

  const handleMeetingDateChange = (value: string) => {
    setMeetingDate(value);
    setErrors((prev) => {
      const updated = { ...prev };
      if (!value) {
        updated.meetingDate = 'Meeting date is required';
      } else {
        delete updated.meetingDate;
      }
      return updated;
    });
  };

  const handleStartTimeChange = (value: string) => {
    setStartTime(value);
    setErrors((prev) => {
      const updated = { ...prev };
      if (!value) {
        updated.startTime = 'Start time is required';
      } else {
        delete updated.startTime;
        if (endTime && value >= endTime) {
          updated.endTime = 'End time must be after start time';
        } else {
          delete updated.endTime;
        }
      }
      return updated;
    });
  };

  const handleEndTimeChange = (value: string) => {
    setEndTime(value);
    setErrors((prev) => {
      const updated = { ...prev };
      if (!value) {
        updated.endTime = 'End time is required';
      } else {
        delete updated.endTime;
        if (startTime && startTime >= value) {
          updated.endTime = 'End time must be after start time';
        }
      }
      return updated;
    });
  };

  const handleVenueChange = (value: string) => {
    setVenue(value);
    setErrors((prev) => {
      const updated = { ...prev };
      if (!value.trim()) {
        updated.venue = 'Venue is required';
      } else {
        delete updated.venue;
      }
      return updated;
    });
  };

  const handleInstituteSelectionChange = (
    selectedRows: Record<string, boolean>
  ) => {
    // console.log('Selected rows:', selectedRows);
    // console.log('Scheduled meetings:', scheduledMeetings);

    const selectedIndices = Object.keys(selectedRows)?.filter(
      (key) => selectedRows[key]
    );

    // console.log('Selected indices:', selectedIndices);

    const selectedInstitutes = selectedIndices
      ?.map((index) => {
        const institute = scheduledMeetings?.[parseInt(index)];
        // console.log(`Institute at index ${index}:`, institute);
        return institute;
      })
      ?.filter((inst) => !!inst && (inst.id || inst.institute_id));

    // console.log('Selected institutes:', selectedInstitutes);

    const instituteData = selectedInstitutes?.map((inst) => ({
      instituteId: inst.id || inst.institute_id,
      departmentId: inst.department_id || inst.departmentId || '',
    })) || [];

    setSelectedInstituteData(instituteData);

    setErrors((prev) => {
      const updated = { ...prev };
      if (instituteData.length === 0) {
        updated.institutes = 'Select at least one institute';
      } else {
        delete updated.institutes;
      }
      return updated;
    });
  };

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(search);
    }, 1000);

    return () => {
      clearTimeout(handler);
    };
  }, [search]);

  useEffect(() => {
    getDepartmentBasedInstituteListApi({
      page,
      limit: pageSize,
      search: debouncedSearch,
    });
  }, [page, pageSize, debouncedSearch]);

  // Handle filter reset
  const handleReset = async () => {
    try {
      setIsLoading(true);

      // Reset all filter states
      setSelectedDepartments([]);
      setSelectedState('');
      setSelectedInstitutes([]);
      setSelectedDistricts([]);

      // Call your API with reset values
      await fetchDataWithFilters({
        departments: [],
        state: '',
        institutes: [],
        districts: [],
      });
    } catch (error) {
      console.error('Error resetting filters:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Handle filter apply
  const handleApply = async () => {
    try {
      setIsLoading(true);

      // Call your API with current filter values
      await fetchDataWithFilters({
        departments: selectedDepartments,
        state: selectedState,
        institutes: selectedInstitutes,
        districts: selectedDistricts,
      });

      setPopupOpen(false);
    } catch (error) {
      console.error('Error applying filters:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Mock API call - Replace with your actual API call
  const fetchDataWithFilters = async (filters: {
    departments: string[];
    state: string;
    institutes: string[];
    districts: string[];
  }) => {
    await getDepartmentBasedInstituteListApi({
      departmentIds: filters.departments.join(','),
      stateId: filters.state,
      instituteIds: filters.institutes.join(','),
      districtIds: filters.districts.join(','),
      page,
      limit: pageSize,
      search: debouncedSearch,
    });

    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1000));
  };

  useEffect(() => {
    getAllInstitutesAraSpocApi();
    getAllDepartmentsAraSpocApi();
    getAraSpocStateApi();
  }, []);

  useEffect(() => {
    if (selectedState) {
      getAraSpocDistrictApi({ stateId: selectedState });
    }
  }, [selectedState]);

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          // gap: '16px',
          width: '100%',
        }}
      >
        {(createCommitteeMeetingLoading ||
          getAraSpocDistrictLoading ||
          getAllDepartmentsAraSpocLoading ||
          getAraSpocStateLoading) && <FullScreenLoader />}
        <TitleHeader
          breadcrumbData={[
            {
              title: 'Dashboard',
              link: '/',
            },
            { title: 'ARA Committee', link: '/ara-committee' },
            { title: 'Raise Grievance', link: '#' },
          ]}
          title="Create ARA Committee Meeting"
          subtitle="Set up a new committee meeting and invite members and institutes"
          showYearOption={false}
          btnName="Create Committee Meeting"
          showBtn={false}
          academicYear={academicYear}
          actionSelect={(value: string) => setAcademicYear(value)}
          action={() => setModalOpen(true)}
          modalOpen={modalOpen}
          setModalOpen={setModalOpen}
          sx={{
            backgroundColor: '#3F41D1',
            color: '#FFFFFF',
            fontSize: '14px',
            fontWeight: '500',
            padding: '12px 24px',
            border: '1px solid #3F41D1',
            borderRadius: '8px',
            textTransform: 'none',
            mb: 2,
          }}
          showBackButton={true}
          onBackClick={() => navigate('/ara-committee')}
        />

        <Box sx={{ p: 2, borderRadius: 2, backgroundColor: '#FFFFFF' }}>
          <Typography
            sx={{
              fontSize: '18px',
              fontWeight: '600',
              color: '#212121',
              pb: '8px',
              borderBottom: '1px solid #E4E7EC',
            }}
            mb="18px"
          >
            Meeting Details
          </Typography>
          <Box
            sx={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 2,
              mb: 2,
            }}
          >
            <DatePicker
              label="Meeting Date"
              value={meetingDate ? dayjs(meetingDate) : null}
              onChange={(newValue) =>
                handleMeetingDateChange(
                  newValue ? newValue.format('YYYY-MM-DD') : ''
                )
              }
              format="DD/MM/YYYY"
              slotProps={{
                textField: {
                  error: !!errors.meetingDate,
                  helperText: errors.meetingDate,
                  sx: {
                    flex: '1 1 calc((100% - 48px) / 3)',
                    minWidth: '200px',
                    '& .MuiInputBase-root': {
                      height: '50px',
                      boxSizing: 'border-box',
                    },
                  },
                },
              }}
            />

            <TimePicker
              label="Start Time"
              value={startTime ? dayjs(startTime, 'HH:mm') : null}
              onChange={(newValue) =>
                handleStartTimeChange(newValue ? newValue.format('HH:mm') : '')
              }
              slotProps={{
                textField: {
                  error: !!errors.startTime,
                  helperText: errors.startTime,
                  sx: {
                    flex: '1 1 calc((100% - 48px) / 3)',
                    minWidth: '200px',
                    '& .MuiInputBase-root': {
                      height: '50px',
                      boxSizing: 'border-box',
                    },
                  },
                },
              }}
            />

            <TimePicker
              label="End Time"
              value={endTime ? dayjs(endTime, 'HH:mm') : null}
              onChange={(newValue) =>
                handleEndTimeChange(newValue ? newValue.format('HH:mm') : '')
              }
              slotProps={{
                textField: {
                  error: !!errors.endTime,
                  helperText: errors.endTime,
                  sx: {
                    flex: '1 1 calc((100% - 48px) / 3)',
                    minWidth: '200px',
                    '& .MuiInputBase-root': {
                      height: '50px',
                      boxSizing: 'border-box',
                    },
                  },
                },
              }}
            />
          </Box>

          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, mb: 1 }}>
            <FormControl sx={{ flex: '1 1 100%', minWidth: '200px' }}>
              <RadioGroup
                row
                value={meetingMode}
                onChange={(e) => {
                  setMeetingMode(e.target.value);
                  setErrors((prev) => {
                    const updated = { ...prev };
                    delete updated.venue;
                    delete updated.meetingLink;
                    return updated;
                  });
                }}
                sx={{ gap: 2 }}
              >
                <FormControlLabel
                  value="Offline"
                  control={<Radio />}
                  label="Offline Hearing"
                />
                <FormControlLabel
                  value="Online"
                  control={<Radio />}
                  label="Online Hearing"
                />
              </RadioGroup>
            </FormControl>
          </Box>

          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
            {meetingMode === 'Offline' ? (
              <TextField
                label="Meeting Venue"
                value={venue}
                onChange={(e) => handleVenueChange(e.target.value)}
                error={!!errors.venue}
                helperText={errors.venue}
                sx={{
                  flex: '0 0 calc((100% - 48px) / 3)',
                  minWidth: '200px',
                  '& .MuiInputBase-root': {
                    height: '50px',
                    boxSizing: 'border-box',
                  },
                }}
              />
            ) : (
              <TextField
                label="Meeting Link"
                value={meetingLink}
                onChange={(e) => {
                  setMeetingLink(e.target.value);
                  setErrors((prev) => {
                    const updated = { ...prev };
                    if (!e.target.value.trim()) {
                      updated.meetingLink = 'Meeting link is required';
                    } else {
                      delete updated.meetingLink;
                    }
                    return updated;
                  });
                }}
                error={!!errors.meetingLink}
                helperText={errors.meetingLink}
                sx={{
                  flex: '0 0 calc((100% - 48px) / 3)',
                  minWidth: '200px',
                  '& .MuiInputBase-root': {
                    height: '50px',
                    boxSizing: 'border-box',
                  },
                }}
              />
            )}
          </Box>
        </Box>
        <Box>
          <Stack
            direction="row"
            alignItems="center"
            flexWrap="wrap"
            sx={{
              background: '#ffffff',
              padding: '12px 16px',
              border: '1px solid #E4E7EC',
              borderTopLeftRadius: '8px',
              borderTopRightRadius: '8px',
              overflow: 'hidden',
              mt: 2,
            }}
          >
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                width: '100%',
                gap: 2,
              }}
            >
              <Box sx={{ width: '100%', alignContent: 'center' }}>
                <Typography
                  sx={{
                    fontWeight: '600',
                    fontSize: '18px',
                    textAlign: 'left',
                  }}
                >
                  Add Institute
                </Typography>
              </Box>

              <Box>
                <TextField
                  placeholder="Search Institute..."
                  size="small"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  InputProps={{
                    startAdornment: (
                      <Box
                        sx={{ display: 'flex', alignItems: 'center', mr: 1 }}
                      >
                        <SearchPaymentIcon />
                      </Box>
                    ),
                  }}
                  sx={{
                    width: '288px',
                    fontSize: '14px',
                    fontWeight: '400',
                    '& .MuiOutlinedInput-root': {
                      borderRadius: '8px',
                    },
                  }}
                />
              </Box>

              <Box
                ref={anchorRef}
                sx={{
                  height: '40px',
                  width: '44px',
                  padding: '8px 12px',
                  backgroundColor: '#F6F6F6',
                  border: '1px solid #E0E0E0',
                  display: 'flex',
                  textAlign: 'center',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  borderRadius: '8px',
                }}
                onClick={() => setPopupOpen((prev) => !prev)}
              >
                <FilterIcon />
              </Box>
            </Box>
          </Stack>
        </Box>
        <TableWrapper
          key={forceUpdate ? 'force-update' : 'normal'}
          data={scheduledMeetings}
          columns={mettingColumns}
          enableRowSelection={true}
          onRowSelectionChange={handleInstituteSelectionChange}
          page={page}
          pageSize={pageSize}
          setPage={setPage}
          setPageSize={setPageSize}
          totalCount={
            getDepartmentBasedInstituteListResponse?.pagination?.total || 0
          }
          handlePageChange={(newPage: number) => setPage(newPage)}
          handleRowChange={(newPageSize: number) => {
            setPageSize(newPageSize);
            // setPage(1);
          }}
          isLoading={getFinalSubmittedInstitutesLoading}
        />

        {errors.institutes && (
          <Typography color="error" sx={{ mt: 1, fontSize: '14px' }}>
            {errors.institutes}
          </Typography>
        )}
        <Box display="flex" justifyContent="flex-end" gap={2} sx={{ mt: 2 }}>
          <CustomButton
            disabled={Object.keys(errors)?.length > 0}
            variant="contained"
            name="Send Invite"
            sx={{
              backgroundColor: '#F04438',
              color: '#FFFFFF',
              fontSize: '14px',
              fontWeight: '500',
              padding: '12px 24px',
              border: '1px solid #F04438',
              borderRadius: '8px',
              textTransform: 'none',
              height: '40px',
            }}
            action={handleSubmitMeeting}
          />
        </Box>

        <WrapperModal
          open={modalInvitationOpen}
          onClose={() => setModalInvitationOpen(false)}
          title="Confirm Invitation"
          subtitle="Are you sure you want to create a committee and send invites to 1 institute(s)?"
        >
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              // gap: '16px',
              width: '100%',
            }}
          >
            <Box display="flex" justifyContent="flex-end" gap={2}>
              <CustomButton
                name="Cancel"
                sx={{
                  borderColor: '#C2C2C2',
                  color: '#000000',
                  textTransform: 'none',
                  fontWeight: 500,
                  px: 3,
                  border: '1px solid #666666',
                  borderRadius: '8px',
                }}
                action={() => setModalInvitationOpen(false)}
              />
              <CustomButton
                variant="contained"
                name="Confirm"
                action={handleSubmitMeeting}
                sx={{
                  backgroundColor: '#099956',
                  color: '#FFFFFF',
                  fontSize: '14px',
                  fontWeight: '500',
                  padding: '12px 24px',
                  border: '1px solid #099956',
                  borderRadius: '8px',
                  textTransform: 'none',
                }}
              />
            </Box>
          </Box>
        </WrapperModal>

        {/* <FilterPopup
          open={popupOpen}
          anchorEl={anchorRef.current}
          onClose={() => setPopupOpen(false)}
          showCoursesData={false}
          showStatusData={false}
          showSeatType={false}
          showCategory={false}
          showRejectionReasons={false}
          showInstitute={false}
           department={department}
        onDepartmentChange={setDepartment}
        departmentOptions={departmentDropdown}
          onReset={() => {
           setDepartment([]);
            clearFilter();
          }}
          onApply={() => {
            applyFilter();
            setPopupOpen(false);
          }}
        /> */}

        <CustomFilterPopup
          open={popupOpen}
          anchorEl={anchorRef.current}
          onClose={() => setPopupOpen(false)}
          title="Filter Data"
          subtitle="Use the filters to refine your search results."
          loading={isLoading}
          filters={[
            {
              id: 'department',
              label: 'Department',
              type: 'multiple',
              options: getAllDepartmentsAraSpocResponse,
              value: selectedDepartments,
              onChange: (value) => setSelectedDepartments(value as string[]),
              showSelectAll: true,
            },
            {
              id: 'institute',
              label: 'Institute',
              type: 'multiple',
              options: getAllInstitutesAraSpocResponse,
              value: selectedInstitutes,
              onChange: (value) => setSelectedInstitutes(value as string[]),
              showSelectAll: true,
            },
            {
              id: 'state',
              label: 'State',
              type: 'single',
              options: stateOptions,
              value: selectedState,
              onChange: (value) => setSelectedState(value as string),
            },
            {
              id: 'district',
              label: 'District',
              type: 'multiple',
              options: districtOptions,
              value: selectedDistricts,
              onChange: (value) => setSelectedDistricts(value as string[]),
              showSelectAll: true,
            },
          ]}
          onReset={handleReset}
          onApply={handleApply}
          resetButtonText="Clear All"
          applyButtonText="Apply Filters"
          cancelButtonText="Cancel"
        />
      </Box>
    </LocalizationProvider>
  );
};

export default AraCommiteeMeeting;
