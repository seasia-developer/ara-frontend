import TitleHeader from '../../../components/component/header/TitleHeader';
import { useEffect, useRef, useState } from 'react';
import {
  // FilterIcon,
  SearchPaymentIcon,
  TrashIcon,
} from '../../../assets/Sidebar/SidebarIcon';
import AddIcon from '@mui/icons-material/Add';
import {
  Box,
  Typography,
  TextField,
  IconButton,
  Button,
  Stack,
  RadioGroup,
  FormControlLabel,
  Radio,
} from '@mui/material';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { TimePicker } from '@mui/x-date-pickers/TimePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { Dayjs } from 'dayjs';
import TableWrapper from '../../../components/atom/table/TableWrapper';
import CustomButton from '../../../components/atom/button/CustomButton';
import WrapperModal from '../../../components/modal/WrapperModal';
import DownloadIconFormatSelect from '../../../components/atom/downloadButton/DownloadIconFormat';
import MultiSelectDropdown from '../../../components/atom/dropDown/MultiSelectDropdown';
import FilterPopup from '../../../components/Popup/FilterPopup';
import { FilterIcon } from '../../../assets/Sidebar/SidebarIcon';
import { instituteService } from '../../../services/institute/instituteService';
import { getStatusStyle } from '../../../components/atom/statusColor/StatusColor';
import { MRT_ColumnDef } from 'material-react-table';
// import { useNavigate } from 'react-router-dom';
import { AraReviewSpocService } from '../../../services/araReviewSpoc/araReviewSpocService';
import toast from 'react-hot-toast';
import FullScreenLoader from '../../../components/loader/FullScreenLoader';
// import { useNavigate } from 'react-router-dom';

interface Member {
  name: string;
  designation: string;
  email: string;
  mobile: string;
}



const ConfigureHearingPage = () => {

  const [academicYear, setAcademicYear] = useState('');
  const [hearingType, setHearingType] = useState<'offline' | 'online'>(
    'offline'
  );
   const anchorRef = useRef<HTMLButtonElement | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalInvitationOpen, setModalInvitationOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Dayjs | null>(null);
  const [startTime, setStartTime] = useState<Dayjs | null>(null);
  const [endTime, setEndTime] = useState<Dayjs | null>(null);
  const [meetingLink, setMeetingLink] = useState('');
  const [meetingVenue, setMeetingVenue] = useState('');
  const [selectedCandidates, setSelectedCandidates] = useState<string[]>([]);
  const [errors, setErrors] = useState({
    date: false,
    startTime: false,
    endTime: false,
    timeRange: false,
    hearingType: false,
    meetingLink: false,
    meetingVenue: false,
    candidates: false,
  });
  // const [_value, setValue] = useState(0);

  // const handleChange = (_event: React.SyntheticEvent, newValue: number) => {
  //     setValue(newValue);
  // };
  const { 
    getDownloadFormatApi, 
    downloadFormatResponse,
    academicDetailsResponse 
  } = instituteService();
  const { 
    createMeetingApi, 
    createMeetingLoading,
    getPendingRecommendedCandidatesApi,
    getPendingRecommendedCandidatesResponse,
    getPendingRecommendedCandidatesLoading,
    getDropdownCategoriesApi,
    getDropdownCategoriesResponse,
    getDropdownSeatTypesApi,
    getDropdownSeatTypesResponse,
  } = AraReviewSpocService();

  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [academicYearIds, setAcademicYearIds] = useState<string[]>([]);
  const [category, setCategory] = useState('');
  const [seatType, setSeatType] = useState('');
  const [forceUpdate, setForceUpdate] = useState(false);

  const downloadOption = downloadFormatResponse || [];

  useEffect(() => {
    getDownloadFormatApi();
    getDropdownCategoriesApi();
    getDropdownSeatTypesApi();
  }, []);

  const candidateColumns: MRT_ColumnDef<any>[] = [
    {
      accessorKey: 'candidate_id',
      header: 'Candidate ID',
      enableColumnActions: false,
    },
    {
      accessorKey: 'candidate_name',
      header: 'Candidate Name',
      enableColumnActions: false,
    },
    { accessorKey: 'applicant_category', header: 'Category', enableColumnActions: false },
    {
      accessorKey: 'seat_type',
      header: 'Seat Type',
      enableColumnActions: false,
    },
    {
      accessorKey: 'institute_code',
      header: 'Institute Code',
      enableColumnActions: false,
    },
    {
      accessorKey: 'institute_name',
      header: 'Institute Name',
      enableColumnActions: false,
    },
    {
      accessorKey: 'grievance_identifier',
      header: 'Grievance ID',
      enableColumnActions: false,
      Cell: ({ cell }: any) => (
        <div style={getStatusStyle('Approved')}>{cell.getValue()}</div>
      ),
    },
  ];

  const candidateData = getPendingRecommendedCandidatesResponse?.candidates || [];

  const [popupOpen, setPopupOpen] = useState(false);

  const yearOptions = academicDetailsResponse?.map((year: any) => ({
    id: year.id.toString(),
    label: year.academic_year || year.stream_name || year.course_name || '',
  })) || [];

  const handleApplyFilter = () => {
    const payload = {
      page,
      limit,
      search,
      academicYearIds: academicYearIds.length > 0 ? academicYearIds : 'All',
      category: category || 'All',
      seatType: seatType || 'All',
    };
    getPendingRecommendedCandidatesApi(payload);
  };

  const handleResetFilter = () => {
    const payload = {
      page,
      limit,
      search,
      academicYearIds: 'All',
      category: 'All',
      seatType: 'All',
    };
    getPendingRecommendedCandidatesApi(payload);
    setCategory('');
    setSeatType('');
  };

  useEffect(() => {
    if (academicYearIds.length === 0) return;
    handleApplyFilter();
  }, [search, page, limit, academicYearIds, forceUpdate]);

  const [members, setMembers] = useState<Member[]>([
    { name: '', designation: '', email: '', mobile: '' },
  ]);

  const handleAddMember = () => {
    setMembers([
      ...members,
      { name: '', designation: '', email: '', mobile: '' },
    ]);
  };

  const handleRemoveMember = (index: number) => {
    const updated = [...members];
    updated.splice(index, 1);
    setMembers(updated);
  };

  const handleMemberChange = (
    index: number,
    field: keyof Member,
    value: string
  ) => {
    const updated = [...members];
    updated[index][field] = value;
    setMembers(updated);
  };

  const validateForm = () => {
    const timeRangeError = !!(
      startTime &&
      endTime &&
      endTime.isBefore(startTime)
    );

    const newErrors = {
      date: !selectedDate,
      startTime: !startTime,
      endTime: !endTime,
      timeRange: timeRangeError,
      hearingType: !hearingType,
      meetingLink: hearingType === 'online' && !meetingLink.trim(),
      meetingVenue: hearingType === 'offline' && !meetingVenue.trim(),
      candidates: selectedCandidates.length === 0,
    };

    setErrors(newErrors);
    return !Object.values(newErrors).some((error) => error);
  };

  const handleSendInvite = () => {
    if (validateForm()) {
      setModalInvitationOpen(true);
    }
  };

  const handleCreateMeeting = async () => {
    if (!validateForm()) return;

    const payload = {
      title: '',
      from: selectedDate?.format('YYYY-MM-DD'),
      to: selectedDate?.format('YYYY-MM-DD'),
      start_time: startTime?.format('HH:mm'),
      end_time: endTime?.format('HH:mm'),
      mode: hearingType === 'online' ? 'Online' : 'Offline',
      meeting_link: hearingType === 'online' ? meetingLink : '',
      meeting_venue: hearingType === 'offline' ? meetingVenue : '',
      candidateIds: selectedCandidates,
      committeeMembers: members.filter((m) => m.name.trim() && m.email.trim()),
    };

    try {
      const response = await createMeetingApi(payload);
      if (response?.status === 200) {
        toast.success('Meeting created successfully');
        setModalOpen(false);
        setForceUpdate(!forceUpdate);
      }
    } catch (error: any) {
      console.log(error);

      // toast.error('Failed to create meeting');
    }
  };

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        // gap: '16px',
        width: '100%',
      }}
    >
      {(createMeetingLoading ) && <FullScreenLoader />}
      <TitleHeader
        breadcrumbData={[
          { title: 'Review Overview', link: '/review-overview' },
          { title: 'Configure Hearing', link: '#' },
        ]}
        title="Configure Hearing"
        subtitle="Set up a hearing for John Doe (ARA2023001)"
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
        }}
      />

      <Box
        sx={{ p: 2, borderRadius: 2, backgroundColor: '#fafafa', mb: '16px' }}
      >
        <Typography
          sx={{
            fontSize: '18px',
            fontWeight: '600',
            color: '#212121',
            borderBottom: '1px solid #E4E7EC',
          }}
          mb={2}
        >
          Hearing Details
        </Typography>

        <LocalizationProvider dateAdapter={AdapterDayjs}>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3, mb: 3 }}>
            <DatePicker
              label="Date"
              value={selectedDate}
              onChange={(newValue) => {
                setSelectedDate(newValue);
                setErrors((prev) => ({ ...prev, date: false }));
              }}
              slotProps={{
                textField: {
                  error: errors.date,
                  helperText: errors.date ? 'Date is required' : '',
                },
              }}
              sx={{
                flex: '0 0 calc((100% - 48px) / 3)',
                '& .MuiInputBase-root': {
                  height: '50px',
                  boxSizing: 'border-box',
                },
              }}
            />
            <TimePicker
              label="Start Time"
              value={startTime}
              onChange={(newValue) => {
                setStartTime(newValue);
                setErrors((prev) => ({ ...prev, startTime: false }));
              }}
              slotProps={{
                textField: {
                  error: errors.startTime,
                  helperText: errors.startTime ? 'Start time is required' : '',
                },
              }}
              sx={{
                flex: '0 0 calc((100% - 48px) / 3)',
                '& .MuiInputBase-root': {
                  height: '50px',
                  boxSizing: 'border-box',
                },
              }}
            />
            <TimePicker
              label="End Time"
              value={endTime}
              onChange={(newValue) => {
                setEndTime(newValue);
                setErrors((prev) => ({
                  ...prev,
                  endTime: false,
                  timeRange: false,
                }));
              }}
              slotProps={{
                textField: {
                  error: errors.endTime || errors.timeRange,
                  helperText: errors.endTime
                    ? 'End time is required'
                    : errors.timeRange
                    ? 'End time must be after start time'
                    : '',
                },
              }}
              sx={{
                flex: '0 0 calc((100% - 48px) / 3)',
                '& .MuiInputBase-root': {
                  height: '50px',
                  boxSizing: 'border-box',
                },
              }}
            />

            <Box sx={{ flex: '0 0 100%' }}>
              <RadioGroup
                row
                value={hearingType}
                onChange={(e) => {
                  setHearingType(e.target.value as 'offline' | 'online');
                  setErrors((prev) => ({
                    ...prev,
                    hearingType: false,
                    meetingLink: false,
                    meetingVenue: false,
                  }));
                }}
              >
                <FormControlLabel
                  value="offline"
                  control={<Radio color="primary" />}
                  label="Offline Hearing"
                />
                <FormControlLabel
                  value="online"
                  control={<Radio color="primary" />}
                  label="Online Hearing"
                />
              </RadioGroup>
              {errors.hearingType && (
                <Typography
                  sx={{ color: '#d32f2f', fontSize: '0.75rem', mt: 0.5 }}
                >
                  Please select hearing type
                </Typography>
              )}
            </Box>

            {hearingType === 'offline' ? (
              <TextField
                label="Meeting Venue"
                value={meetingVenue}
                onChange={(e) => {
                  setMeetingVenue(e.target.value);
                  setErrors((prev) => ({ ...prev, meetingVenue: false }));
                }}
                error={errors.meetingVenue}
                helperText={
                  errors.meetingVenue ? 'Meeting venue is required' : ''
                }
                InputLabelProps={{ shrink: true }}
                sx={{
                  flex: '0 0 calc((100% - 48px) / 3)',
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
                  setErrors((prev) => ({ ...prev, meetingLink: false }));
                }}
                error={errors.meetingLink}
                helperText={
                  errors.meetingLink ? 'Meeting link is required' : ''
                }
                InputLabelProps={{ shrink: true }}
                sx={{
                  flex: '0 0 calc((100% - 48px) / 3)',
                  '& .MuiInputBase-root': {
                    height: '50px',
                    boxSizing: 'border-box',
                  },
                }}
              />
            )}
          </Box>
        </LocalizationProvider>
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            width: '100%',
            borderBottom: '1px solid #E4E7EC',
            // pb: 2,
            mb: 2,
          }}
        >
          <Typography
            sx={{
              fontSize: '18px',
              fontWeight: '600',
              color: '#212121',
            }}
          >
            Committee Members (Optional)
          </Typography>
          <Button
            startIcon={<AddIcon />}
            onClick={handleAddMember}
            sx={{
              ml: 2,
              color: '#212121',
              fontSize: '14px',
              fontWeight: '500',
            }}
            size="small"
          >
            Add Member
          </Button>
        </Box>

        {members?.map((member, index) => (
          <Box
            key={index}
            sx={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 2,
              alignItems: 'center',
              mb: 2,
            }}
          >
            <TextField
              label="Name"
              value={member.name}
              onChange={(e) =>
                handleMemberChange(index, 'name', e.target.value)
              }
              sx={{
                flex: '1 1 200px',
                '& .MuiInputBase-root': {
                  height: '50px',
                  boxSizing: 'border-box',
                },
              }}
            />
            <TextField
              label="Designation"
              value={member.designation}
              onChange={(e) =>
                handleMemberChange(index, 'designation', e.target.value)
              }
              sx={{
                flex: '1 1 200px',
                '& .MuiInputBase-root': {
                  height: '50px',
                  boxSizing: 'border-box',
                },
              }}
            />
            <TextField
              label="Email ID"
              value={member.email}
              onChange={(e) =>
                handleMemberChange(index, 'email', e.target.value)
              }
              sx={{
                flex: '1 1 200px',
                '& .MuiInputBase-root': {
                  height: '50px',
                  boxSizing: 'border-box',
                },
              }}
            />
            <TextField
              label="Mobile No."
              value={member.mobile}
              onChange={(e) =>
                handleMemberChange(index, 'mobile', e.target.value)
              }
              sx={{
                flex: '1 1 200px',
                '& .MuiInputBase-root': {
                  height: '50px',
                  boxSizing: 'border-box',
                },
              }}
            />
            <IconButton color="error" onClick={() => handleRemoveMember(index)}>
              <TrashIcon />
            </IconButton>
          </Box>
        ))}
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
          }}
        >
          <Box sx={{ width: 'auto', alignItems: 'center' }}>
            <Typography
              sx={{
                fontWeight: '600',
                fontSize: 'Typeface/size/Text lg',
                textAlign: 'left',
              }}
            >
              Invite Candidate
            </Typography>
          </Box>

          <Stack
            sx={{ flexGrow: 1 }}
            direction="row"
            spacing={2}
            alignItems="center"
            justifyContent="end"
          >
            <Stack direction="row" spacing={2} ml="auto">
              <TextField
                placeholder="Search by Institute name..."
                size="small"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <Box
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        mr: 1,
                      }}
                    >
                      <SearchPaymentIcon />
                    </Box>
                  ),
                }}
                sx={{
                  width: '288px',
                  height: '40px',
                  borderRadius: '8px',
                  fontSize: '14px',
                  fontWeight: '400',
                  '& .MuiOutlinedInput-root': {
                    borderRadius: '8px',
                  },
                }}
              />
              {/* <MultiSelectDropdown
            selectedYear={selectedYear}
            handleYearChange={handleYearChange}
            yearOptions={yearOptions}
          /> */}

              <MultiSelectDropdown
                selectedYear={academicYearIds}
                handleYearChange={(e) => setAcademicYearIds(e.target.value)}
                yearOptions={yearOptions}
              />

              <Stack direction="row">
                <DownloadIconFormatSelect
                  // value={selectedFormat}
                  // onChange={(e) => {
                  //   // const format = e.target.value;
                  //   // setSelectedFormat?.(format);
                  //   // handleDownload?.(format);
                  // }}
                  listArray={downloadOption}
                  title="Download"
                  // disabled={
                  //   !totalStudent?.totalCandidatesInActiveAcademicYears ||
                  //   totalStudent?.totalCandidatesInActiveAcademicYears === 0
                  // }
                />
              </Stack>

              <Button
                ref={anchorRef}
                onClick={() => setPopupOpen(!popupOpen)}
                sx={{
                  background: '#F6F6F6',
                  border: '1px solid #E0E0E0',
                  borderRadius: '8px',
                  padding: '10px 12px',
                  minWidth: 0,
                }}
              >
                <FilterIcon />
              </Button>
            </Stack>
          </Stack>
        </Stack>
      </Box>
      
      <FilterPopup
        open={popupOpen}
        anchorEl={anchorRef.current}
        onClose={() => setPopupOpen(false)}
        status={''}
        onStatusChange={() => {}}
        showCoursesData={false}
        showStatusData = {false}
        showSeatType={true}
        showCategory={true}
        seatType={seatType}
        category={category}
        onSeatTypeChange={setSeatType}
        onCategoryChange={setCategory}
        onRejectionReasonsChange={() => {}}
        courseStatusListingResponse={[]}
        seatTypeOptions={getDropdownSeatTypesResponse || []}
        categoryOptions={getDropdownCategoriesResponse || []}
        onReset={handleResetFilter}
        onApply={handleApplyFilter}
      />
      <TableWrapper
              key={forceUpdate ? 'force-update' : 'normal'}
        data={candidateData}
        columns={candidateColumns}
        enableRowSelection={true}
        totalCount={getPendingRecommendedCandidatesResponse?.total}
             page={page}
        pageSize={limit}
        setPage={setPage}
        setPageSize={setLimit}
        isLoading={getPendingRecommendedCandidatesLoading}
        handlePageChange={(newPage: number) => setPage(newPage)}
        handleRowChange={(newPageSize: number) => setLimit(newPageSize)}
        onRowSelectionChange={(selectedRows: Record<string, boolean>) => {
          const selectedIds = Object.keys(selectedRows)
            .filter((key) => selectedRows[key])
            .map((index) => candidateData[parseInt(index)]?.id)
            .filter(Boolean);
          setSelectedCandidates(selectedIds);
          setErrors((prev) => ({ ...prev, candidates: false }));
        }}
      />
      {errors.candidates && (
        <Typography
          sx={{
            color: '#d32f2f',
            fontSize: '0.85rem',
            my: 1,
            textAlign: 'end',
          }}
        >
          Please select at least one candidate
        </Typography>
      )}
      <Box display="flex" justifyContent="flex-end" gap={2}>
        <CustomButton
          variant="contained"
          name="Send Invite"
          sx={{
            backgroundColor: '#E697AB',
            color: '#FFFFFF',
            fontSize: '14px',
            fontWeight: '500',
            padding: '12px 24px',
            border: '1px solid #E697AB',
            borderRadius: '8px',
            textTransform: 'none',
          }}
          action={handleSendInvite}
        />
      </Box>

      <WrapperModal
        open={modalInvitationOpen}
        onClose={() => setModalInvitationOpen(false)}
        title="Confirm Invitation"
        subtitle="Are you sure you want to send invites to 1 candidates?"
      >
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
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
              action={() => {
                handleCreateMeeting();
                setModalInvitationOpen(false);
              }}
            />
          </Box>
        </Box>
      </WrapperModal>
    </Box>
  );
};

export default ConfigureHearingPage;
