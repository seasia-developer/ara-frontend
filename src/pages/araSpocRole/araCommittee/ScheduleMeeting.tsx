import {
  Box,
  Card,
  Divider,
  Grid,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import TitleHeader from '../../../components/component/header/TitleHeader';
import React, { useEffect, useRef, useState } from 'react';
import {
  FilterIcon,
  PersonalInfoIcon,
  SearchPaymentIcon,
} from '../../../assets/Sidebar/SidebarIcon';
import { getStatusStyle } from '../../../components/atom/statusColor/StatusColor';
import { AraSpocService } from '../../../services/araSPOC/AraSpocService';
import { useParams, useNavigate } from 'react-router-dom';
import DownloadIconFormatSelect from '../../../components/atom/downloadButton/DownloadIconFormat';
import FilterPopup from '../../../components/Popup/FilterPopup';
import { instituteService } from '../../../services/institute/instituteService';
import FullScreenLoader from '../../../components/loader/FullScreenLoader';
import TableWrapper from '../../../components/atom/table/TableWrapper';

const formatTime = (timeString: string) => {
  const [hours, minutes] = timeString.split(':');
  const date = new Date();
  date.setHours(parseInt(hours), parseInt(minutes));
  return date.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });
};

const ScheduleMeeting = () => {
  const navigate = useNavigate();
  const {
    getMeetingDetailsApi,
    getMeetingDetailsResponse,
    getMeetingDetailsLoading,
  } = AraSpocService();

  const {
    downloadFormatResponse,
    downloadFormatLoading,
    getDownloadFormatApi,
  } = instituteService();

  const { id: meetingId } = useParams();
  const anchorRef = useRef<HTMLButtonElement | null>(null);
  const [popupOpen, setPopupOpen] = useState(false);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [selectedFormat, setSelectedFormat] = useState('');
  const [meetingStatus, setMeetingStatus] = useState('');

  const downloadOption = downloadFormatResponse || [];

  useEffect(() => {
    getDownloadFormatApi();
  }, []);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(search);
    }, 1000);

    return () => {
      clearTimeout(handler);
    };
  }, [search]);

  useEffect(() => {
    if (meetingId) {
      getMeetingDetailsApi({
        id: meetingId,
        page,
        limit: pageSize,
        search: debouncedSearch,
      });
    }
  }, [meetingId, page, pageSize, debouncedSearch]);

  const applyInstituteFilter = () => {
    getMeetingDetailsApi({
      id: meetingId,
      page,
      limit: pageSize,
      search: debouncedSearch,
      status: meetingStatus,
    });
  };

  const clearInstituteFilter = () => {
    setMeetingStatus('');
    getMeetingDetailsApi({
      id: meetingId,
      page,
      limit: pageSize,
      search: debouncedSearch,
    });
  };

  const meeting = getMeetingDetailsResponse?.meeting;
  const institutes = getMeetingDetailsResponse?.institutes || [];
  const pagination = getMeetingDetailsResponse?.pagination;

  const members = [
    {
      name: 'Meeting Timing',
      role: meeting
        ? `${formatTime(meeting.start_time)} - ${formatTime(meeting.end_time)}`
        : 'Loading...',
    },
    {
      name: 'Count of Institutes',
      role: pagination ? `${pagination.total} Institutes` : 'Loading...',
    },
    {
      name: 'Meeting Venue',
      role: meeting?.meeting_venue || 'Loading...',
    },
  ];

  const meetingColumns = [
    {
      accessorKey: 'instituteCode',
      header: 'Institute Code',
      enableColumnActions: false,
    },
    {
      accessorKey: 'instituteName',
      header: 'Institute Name',
      enableColumnActions: false,
    },
    {
      accessorKey: 'departmentName',
      header: 'Department',
      enableColumnActions: false,
    },
    {
      accessorKey: 'meeting_venue',
      header: 'Venue',
      enableColumnActions: false,
      Cell: () => <Typography>{meeting?.meeting_venue || '-'}</Typography>,
    },
    {
      accessorKey: 'meetingDate',
      header: 'Meeting Date',
      enableColumnActions: false,
      Cell: () => (
        <Typography>
          {meeting?.from
              ? new Date(meeting?.from)
                  .toLocaleDateString('en-GB')
                  .replace(/\//g, '-')
              : '-'}
        </Typography>
       
      ),
    },
    {
      accessorKey: 'status',
      header: 'Meeting Status',
      enableColumnActions: false,
      Cell: () => (
        <Typography sx={getStatusStyle(meeting?.status)}>
          {meeting?.status || '-'}
        </Typography>
      ),
    },
  ];

  return (
    <>
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          // gap: '16px',
          width: '100%',
        }}
      >
        {(downloadFormatLoading || getMeetingDetailsLoading) && (
          <FullScreenLoader />
        )}
        <TitleHeader
          breadcrumbData={[
            {
              title: 'Dashboard',
              link: '/',
            },
            {
              title: 'ARA Committee',
              link: '/ara-committee',
            },
            {
              title: 'Scheduled Meetings',
              link: '/#',
            },
            //  {
            //   title: 'Candidate Verification',
            //   link: '/#',
            // },
          ]}
          title={ 'Scheduled Meetings'}
          subtitle="View and manage upcoming committee meetings"
          showYearOption={false}
          showBtn={false}
           showBackButton={true}
          onBackClick={() => navigate('/ara-committee')}
        />

        <Card
          sx={{
            p: 2,
            borderRadius: '8px',
            boxShadow: 'none',
            border: '1px solid #E4E7EC',
          }}
        >
          <Typography
            sx={{ fontSize: '16px', fontWeight: '600', color: '#212121' }}
            fontWeight={600}
          >
            Meeting Details
          </Typography>
          <Typography
            sx={{ fontSize: '14px', fontWeight: '400', color: '#666666' }}
            mb={2}
          >
            Details of the meeting
          </Typography>

          <Divider sx={{ mb: 2 }} />

          <Grid container spacing={2} justifyContent="space-between">
            {members?.map((member, index) => (
              <React.Fragment key={index}>
                <Box display="flex" alignItems="center" gap={2}>
                  <Box
                    sx={{
                      display: 'flex',
                      width: '38px',
                      height: '38px',
                      justifyContent: 'center',
                      alignItems: 'center',
                      borderRadius: '8px',
                      background: '#EBF2FF',
                    }}
                  >
                    <PersonalInfoIcon />
                  </Box>
                  <Box>
                    <Typography
                      sx={{
                        fontSize: '14px',
                        fontWeight: '500',
                        color: '#212121',
                      }}
                    >
                      {member.name}
                    </Typography>
                    <Typography
                      sx={{
                        fontSize: '14px',
                        fontWeight: '500',
                        color: '#666666',
                      }}
                      color="text.secondary"
                    >
                      {member.role}
                    </Typography>
                  </Box>
                </Box>
                {index < members?.length - 1 && (
                  <Divider
                    orientation="vertical"
                    flexItem
                    sx={{ display: { xs: 'none', md: 'block' }, mx: 1 }}
                  />
                )}
              </React.Fragment>
            ))}
          </Grid>
        </Card>

        <Box mt={2}>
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
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                width: '100%',
                gap: 2,
              }}
            >
              <Box sx={{ width: '100%' }}>
                <Typography
                  sx={{
                    fontWeight: '600',
                    fontSize: '18px',
                    textAlign: 'left',
                    display: 'flex',
                    alignItems: 'center',
                  }}
                >
                  Institutes
                </Typography>
              </Box>
              <Box>
                <TextField
                  placeholder="Search by Institute Name..."
                  size="small"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  InputProps={{
                    startAdornment: (
                      <Box
                        sx={{
                          display: 'flex',
                          alignItems: 'center',
                          mr: 1, // spacing between icon and input text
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
              </Box>

              <Box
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
              >
                <Stack direction="row">
                  <DownloadIconFormatSelect
                    value={selectedFormat}
                    onChange={(e) => {
                      const format = e.target.value;
                      setSelectedFormat(format);
                      // handleDownload(format);
                    }}
                    listArray={downloadOption}
                    title="Download"
                    // disabled={getDirectorListResponse?.total === 0}
                  />
                </Stack>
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
                onClick={() => setPopupOpen(!popupOpen)}
              >
                {' '}
                <FilterIcon />
              </Box>
            </Box>
          </Stack>
        </Box>
        <TableWrapper
          data={institutes}
          columns={meetingColumns}
          page={page}
          pageSize={pageSize}
          setPage={setPage}
          setPageSize={setPageSize}
          totalCount={pagination?.total || 0}
          handlePageChange={(newPage: number) => setPage(newPage)}
          handleRowChange={(newPageSize: number) => {
            setPageSize(newPageSize);
          }}
          isLoading={getMeetingDetailsLoading}
          muiTableBodyRowProps={({ row }: any) => {
            console.log(row, 'rowssssssssssss',row.original.institute_id);
            return {
              onClick: () =>
                navigate(`/ara-committee/spoc-candidate-verification`, {
                  state: {
                    instituteId: row.original.instituteId,
                    departmentId: row.original.departmentId
,
                  },
                }),
              sx: { cursor: 'pointer' },
            };
          }}
        />

        <FilterPopup
          open={popupOpen}
          anchorEl={anchorRef.current}
          onClose={() => setPopupOpen(false)}
          showCoursesData={false}
          showStatusData={false}
          showSeatType={false}
          showCategory={false}
          showRejectionReasons={false}
          showInstitute={false}
          showMeetingStatus={true}
          meetingStatus={meetingStatus}
          onMeetingStatusChange={setMeetingStatus}
          meetingStatusOptions={[
            { value: 'Scheduled', label: 'Scheduled' },
            { value: 'Conducted', label: 'Conducted' },
            { value: 'Cancelled', label: 'Cancelled' },
            { value: 'Rescheduled', label: 'Rescheduled' }
          ]}
          onReset={() => {
            setMeetingStatus('');
            clearInstituteFilter();
          }}
          onApply={() => {
            applyInstituteFilter();
            setPopupOpen(false);
          }}
        />
      </Box>
    </>
  );
};

export default ScheduleMeeting;
