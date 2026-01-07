import TitleHeader from '../../../components/component/header/TitleHeader';
import TableWrapper from '../../../components/atom/table/TableWrapper';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  FilterIcon,
  SearchPaymentIcon,
  SmallDocIcon,
} from '../../../assets/Sidebar/SidebarIcon';

import { Box, Tabs, Tab, Typography, TextField, Stack } from '@mui/material';

import CustomButton from '../../../components/atom/button/CustomButton';
import FilterPopup from '../../../components/Popup/FilterPopup';
import { useLocation, useNavigate } from 'react-router-dom';
import { AraSpocService } from '../../../services/araSPOC/AraSpocService';
import { getStatusStyle } from '../../../components/atom/statusColor/StatusColor';
import moment from 'moment';
import DownloadIconFormatSelect from '../../../components/atom/downloadButton/DownloadIconFormat';
import toast from 'react-hot-toast';
import { instituteService } from '../../../services/institute/instituteService';
import MultiSelectDropdown from '../../../components/atom/dropDown/MultiSelectDropdown';
import MoMModal from '../../../components/modal/MoMModal';
import AddMoMModal from '../../../components/modal/AddMoMModal';
import FullScreenLoader from '../../../components/loader/FullScreenLoader';
import { useBreadcrumbStore } from '../../../services/breadcrumbService';

function TabPanel(props: {
  children?: React.ReactNode;
  value: number;
  index: number;
}) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box>
          <Typography>{children}</Typography>
        </Box>
      )}
    </div>
  );
}

interface AcademicYearOption {
  id: string;
  label: string;
}

const AraCommittee = () => {
  const [academicYear, setAcademicYear] = useState('');
  const [modalOpen, setModalOpen] = useState(false);

  const [popupOpen, setPopupOpen] = useState(false);
  const navigate = useNavigate();
  const anchorRef = useRef<HTMLButtonElement | null>(null);
  const [selectedYear, setSelectedYear] = useState<string[]>([]);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [scheduledPage, setScheduledPage] = useState(1);
  const [scheduledPageSize, setScheduledPageSize] = useState(10);
  const [selectedFormat, setSelectedFormat] = useState('');
  const [momModalOpen, setMomModalOpen] = useState(false);
  const [addMomModalOpen, setAddMomModalOpen] = useState(false);
  const [selectedMeetingId, setSelectedMeetingId] = useState<string | null>(
    null
  );
  const [department, setDepartment] = useState([]);
  const [meetingStatus, setMeetingStatus] = useState('');
  const [search, setSearch] = useState('');
  const [scheduledSearch, setScheduledSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [debouncedScheduledSearch, setDebouncedScheduledSearch] = useState('');
  const location = useLocation();

  const {
    AraSpocComitteeInstituteApi,
    getComitteeInstituteResponse,
    getComitteeInstituteLoading,
    getScheduledCommitteeMeetingsApi,
    getScheduledCommitteeMeetingsResponse,
    getDirectorDepartmentsApi,
    getDirectorDepartmentsResponse,
    getScheduledCommitteeMeetingsLoading,
  } = AraSpocService();


  const {
    downloadFormatResponse,
    downloadFormatLoading,
    getDownloadFormatApi,
    academicDetailsResponse,
    academicDetailsLoading,
  } = instituteService();

  const departmentDropdown = getDirectorDepartmentsResponse?.data;
 const { values, setValues } = useBreadcrumbStore();

  const handleChange = (_event: React.SyntheticEvent, newValue: number) => {
    setPopupOpen(false);
    setValues(newValue);
  };

  const handleYearChange = (event: any) => {
    const value = event.target.value;
    setSelectedYear(typeof value === 'string' ? value.split(',') : value);
  };

  const yearOptions = useMemo(() => {
    if (!Array.isArray(academicDetailsResponse)) return [];
    return academicDetailsResponse.map((year: any) => ({
      id: year.id.toString(),
      label: year.academic_year || year.stream_name || year.course_name || '',
    }));
  }, [academicDetailsResponse]) as AcademicYearOption[];

  const downloadOption = downloadFormatResponse || [];

  const applyInstituteFilter = () => {
    if (values !== 0 || selectedYear.length === 0) return;
    AraSpocComitteeInstituteApi({
      search: debouncedSearch,
      academicYearIds: selectedYear,
      departmentIds: department ? department : 'All',
      meetingStatus: meetingStatus || null,
      page,
      limit: pageSize,
    });
  };

  const clearInstituteFilter = () => {
    if (values !== 0 || selectedYear.length === 0) return;
    AraSpocComitteeInstituteApi({
      search: debouncedSearch,
      academicYearIds: selectedYear,
      departmentIds: 'All',
      meetingStatus: null,
      page,
      limit: pageSize,
    });
  };

  const handleDownload = async (format: string) => {
    if (!format) {
      toast.error('Please select a format');
      return;
    }

    try {
      // const res = await downloadReportApi({
      //   courseId: '',
      //   status: status?status:'All',
      //   academicYear: selectedYear,
      //   page,

      //   search: debouncedSearch,
      //   format: format,
      // });

      const res = {
        courseId: '',
        status: status ? status : 'All',
        // academicYear: selectedYear,
        page,

        // search: debouncedSearch,
        format: format,
      };

      if (!res || !(res instanceof Blob)) {
        return;
      }

      const fileExtension = format === 'excel' ? 'xlsx' : format;
      const url = window.URL.createObjectURL(res);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `Candidate_Report.${fileExtension}`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);

      setSelectedFormat(''); // Reset format so user can re-download same again
    } catch (error: any) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (location.hash === '#scheduled-meetings') {
      setValues(1);
    }
  }, [location.hash]);

  useEffect(() => {
    if (values !== 0 || selectedYear.length === 0) return;
    AraSpocComitteeInstituteApi({
      search: debouncedSearch,
      academicYearIds: selectedYear,
      departmentIds: 'All',
      meetingStatus: meetingStatus || null,
      page,
      limit: pageSize,
    });
  }, [values, page, pageSize, debouncedSearch, selectedYear]);

  useEffect(() => {
    if (values !== 1 || selectedYear.length === 0) return;
    getScheduledCommitteeMeetingsApi({
      search: debouncedScheduledSearch,
      academicYearIds: selectedYear,
      meetingStatus: meetingStatus || null,
      page: scheduledPage,
      limit: scheduledPageSize,
    });
  }, [
    values,
    scheduledPage,
    scheduledPageSize,
    debouncedScheduledSearch,
    selectedYear,
  ]);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(search);
    }, 1000);

    return () => {
      clearTimeout(handler);
    };
  }, [search]);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedScheduledSearch(scheduledSearch);
    }, 1000);

    return () => {
      clearTimeout(handler);
    };
  }, [scheduledSearch]);

  useEffect(() => {
    getDirectorDepartmentsApi();
    getDownloadFormatApi();
 
  }, []);

  // const meetingColumns = [
  //   {
  //     accessorKey: 'name',
  //     header: 'Institute Name',
  //     enableColumnActions: false,
  //     Cell: ({ cell }: any) => <div>{cell.getValue() || '-'}</div>,
  //   },
  //   {
  //     accessorKey: 'code',
  //     header: 'Institute Code',
  //     enableColumnActions: false,
  //     Cell: ({ cell }: any) => <div>{cell.getValue() || '-'}</div>,
  //   },
  //   {
  //     accessorKey: 'type',
  //     header: 'Institute Type',
  //     enableColumnActions: false,
  //     Cell: ({ cell }: any) => <div>{cell.getValue() || '-'}</div>,
  //   },
  //   {
  //     accessorKey: 'totalCandidates',
  //     header: 'Candidates',
  //     enableColumnActions: false,
  //     Cell: ({ cell }: any) => <div>{cell.getValue() || '-'}</div>,
  //   },
  //   {
  //     accessorKey: 'approved',
  //     header: 'Approved',
  //     enableColumnActions: false,
  //     Cell: ({ cell }: any) => <div>{cell.getValue() || '0'}</div>,
  //   },
  //   {
  //     accessorKey: 'rejected',
  //     header: 'Rejected',
  //     enableColumnActions: false,
  //     Cell: ({ cell }: any) => <div>{cell.getValue() || '0'}</div>,
  //   },
  //   {
  //     accessorKey: 'cancelled',
  //     header: 'Cancelled',
  //     enableColumnActions: false,
  //     Cell: ({ cell }: any) => <div>{cell.getValue() || '0'}</div>,
  //   },
  //   {
  //     accessorKey: 'reviewRaised',
  //     header: 'Review raised',
  //     enableColumnActions: false,
  //     Cell: ({ cell }: any) => <div>{cell.getValue() || '0'}</div>,
  //   },
  //   {
  //     accessorKey: 'meetingFixed',
  //     header: 'Meeting Fixed',
  //     enableColumnActions: false,
  //     Cell: ({ cell }: any) => <div>{cell.getValue() ? 'Yes' : 'No'}</div>,
  //   },
  //   {
  //     accessorKey: 'meetingDone',
  //     header: 'Meeting Done',
  //     enableColumnActions: false,
  //     Cell: ({ cell }: any) => <div>{cell.getValue() ? 'Yes' : 'No'}</div>,
  //   },
  //   {
  //     accessorKey: 'meetingDate',
  //     header: 'Meeting Date',
  //     enableColumnActions: false,
  //     sortingFn: 'dateSorting',
  //     Cell: ({ cell }: any) => <div>{cell.getValue() || '-'}</div>,
  //   },
  //   {
  //     accessorKey: 'meetingStatus',
  //     header: 'Meeting Status',
  //     enableColumnActions: false,
  //     Cell: ({ cell }: any) => {
  //       const status = cell.getValue() || '-';
  //       return <div style={getStatusStyle(status)}>{status}</div>;
  //     },
  //   },
  // ];
  const meetingColumns = [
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
      accessorKey: 'institute_type',
      header: 'Institute Type',
      enableColumnActions: false,
      Cell: ({ cell }: any) => <div>{cell.getValue() || '-'}</div>,
    },
    {
      accessorKey: 'department_name',
      header: 'Department Name',
      enableColumnActions: false,
      Cell: ({ cell }: any) => <div>{cell.getValue() || '-'}</div>,
    },
    {
      accessorKey: 'totalCandidates',
      header: 'Total Candidates',
      enableColumnActions: false,
      Cell: ({ cell }: any) => <div>{cell.getValue() || '0'}</div>,
    },
    {
      accessorKey: 'approved',
      header: 'Approved',
      enableColumnActions: false,
      Cell: ({ cell }: any) => <div>{cell.getValue() || '0'}</div>,
    },
    {
      accessorKey: 'pending',
      header: 'Pending',
      enableColumnActions: false,
      Cell: ({ cell }: any) => <div>{cell.getValue() || '0'}</div>,
    },
    {
      accessorKey: 'rejected',
      header: 'Rejected',
      enableColumnActions: false,
      Cell: ({ cell }: any) => <div>{cell.getValue() || '0'}</div>,
    },
    {
      accessorKey: 'cancelled',
      header: 'Cancelled',
      enableColumnActions: false,
      Cell: ({ cell }: any) => <div>{cell.getValue() || '0'}</div>,
    },
    {
      accessorKey: 'reviewRaised',
      header: 'Review Raised',
      enableColumnActions: false,
      Cell: ({ cell }: any) => <div>{cell.getValue() || '0'}</div>,
    },
    {
      accessorKey: 'meetingStatus',
      header: 'Meeting Status',
      enableColumnActions: false,
      Cell: ({ cell }: any) => {
        const status = cell.getValue() || '-';
        return <div style={getStatusStyle(status)}>{status}</div>;
      },
    },
    {
      accessorKey: 'meetingDate',
      header: 'Meeting Date',
      enableColumnActions: false,
      sortingFn: 'dateSorting',
      // Cell: ({ cell }: any) => <div>{cell.getValue() || '-'}</div>,
      Cell: ({ cell }: any) => {
        const rawDate = cell.getValue(); 
        if (!rawDate) return <div>-</div>;
    
        const dateObj = new Date(rawDate);
        const formatted = dateObj.toLocaleDateString('en-GB'); 
    
        return <div>{formatted.replace(/\//g, '-')}</div>; 
      },
    },
  ];
  const scheduledColumns = [
    {
      accessorKey: 'from',
      header: 'Meeting Date',
      sortingFn: 'dateSorting',
      enableColumnActions: false,
      accessorFn: (row: any) => {
        const date =
          row.from && moment(row.from).isValid()
            ? moment(row.from).format('DD-MM-YYYY')
            : '-';

        // const time =
        //   row.start_time && moment(row.start_time, 'HH:mm:ss').isValid()
        //     ? moment(row.start_time, 'HH:mm:ss').format('hh:mm A') // e.g. 10:00 AM
        //     : '';

        return date;
      },
    },

    {
      accessorKey: 'start_time',
      header: 'From',
      enableColumnActions: false,
      accessorFn: (row: any) =>
        row.start_time && moment(row.start_time, 'HH:mm:ss').isValid()
          ? moment(row.start_time, 'HH:mm:ss').format('hh:mm A') // 01:00 PM
          : '-',
    },

    {
      accessorKey: 'end_time',
      header: 'To',
      enableColumnActions: false,
      accessorFn: (row: any) =>
        row.end_time && moment(row.end_time, 'HH:mm:ss').isValid()
          ? moment(row.end_time, 'HH:mm:ss').format('hh:mm A') // 01:00 PM
          : '-',
    },
    {
      accessorKey: 'meeting_venue',
      header: 'Venue',
      enableColumnActions: false,
    },
    {
      accessorKey: 'invitedInstituteCount',
      header: 'No. of Institutes',
      enableColumnActions: false,
    },
    {
      header: 'Actions',
      enableColumnActions: false,
      Cell: ({ row }: any) => {
        const navigate = useNavigate();
        const meetingId = row.original?.id;

        return (
          <Box sx={{ display: 'flex', gap: 1, width: '100%' }}>
            <CustomButton
              name="Inst. Approval"
              action={() =>
                navigate(`/ara-committee/ara-scheduled-meeting/${meetingId}`)
              }
              sx={{
                color: '#212121',
                fontSize: '14px',
                fontWeight: '500',
                padding: '12px 12px',
                border: '1px solid #A3A3A3',
                borderRadius: '8px',
                textTransform: 'none',
                minWidth: '144px',
                height: '34px',
              }}
            />
            <CustomButton
              name="Add MOM"
              action={() => {
                setSelectedMeetingId(meetingId);
                setAddMomModalOpen(true);
              }}
              sx={{
                color: '#212121',
                fontSize: '14px',
                fontWeight: '500',
                padding: '12px 12px',
                border: '1px solid #A3A3A3',
                borderRadius: '8px',
                textTransform: 'none',
                minWidth: '90px',
                height: '34px',
              }}
            />
            <CustomButton
              name="View MoM"
              action={() => {
                setSelectedMeetingId(meetingId); 
                setMomModalOpen(true)
              }
            }
              sx={{
                color: '#212121',
                fontSize: '14px',
                fontWeight: '500',
                padding: '12px 12px',
                border: '1px solid #A3A3A3',
                borderRadius: '8px',
                textTransform: 'none',
                height: '34px',
                minWidth: '94px',
              }}
            />
            <Box
              sx={{
                height: '33px',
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
                  icon={<SmallDocIcon />}
                  onChange={(e) => {
                    const format = e.target.value;
                    setSelectedFormat(format);
                    handleDownload(format);
                  }}
                  listArray={downloadOption}
                  title="Download"
                  // disabled={getDirectorListResponse?.total === 0}
                />
              </Stack>
            </Box>
          </Box>
        );
      },
    },
  ];

  const handleNavigate = () => {
    navigate('/ara-committee/create-ara-meeting');
  };
 console.log(values,"valueeeee")
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        // gap: '16px',
        width: '100%',
      }}
    >
      {(downloadFormatLoading || academicDetailsLoading) && (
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
          // {
          //   title: values === 0 ? 'Institute List 1':'Scheduled Meetings 1',
          //   link: '/ara-committee',
          // },

        ]}
        title="Ara Committee"
        subtitle="Manage committee meetings and approvals"
        showYearOption={false}
        btnName="Create Committee Meeting"
        showBtn={values === 1}
        academicYear={academicYear}
        actionSelect={(value: string) => setAcademicYear(value)}
        action={handleNavigate}
        modalOpen={modalOpen}
        setModalOpen={setModalOpen}
        sx={{
          backgroundColor: '#3F41D1',
          color: '#FFFFFF',
          fontSize: '14px',
          fontWeight: '500',
          height: '40px',
          padding: '12px 24px',
          border: '1px solid #3F41D1',
          borderRadius: '8px',
          textTransform: 'none',
        }}
      />
      <Box sx={{ width: '100%' }}>
        <Tabs
          value={values}
          onChange={handleChange}
          aria-label="basic tabs example"
        >
          <Tab label="Institute List" />
          <Tab label="Scheduled Meetings" />
        </Tabs>
        <TabPanel value={values} index={0}>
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
                    Approved Institute List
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

                <MultiSelectDropdown
                  selectedYear={selectedYear}
                  handleYearChange={handleYearChange}
                  yearOptions={yearOptions}
                />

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
                        handleDownload(format);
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
            data={getComitteeInstituteResponse?.institutes}
            columns={meetingColumns}
            page={page}
            pageSize={pageSize}
            setPage={setPage}
            setPageSize={setPageSize}
            totalCount={getComitteeInstituteResponse?.total}
            handlePageChange={(newPage: number) => setPage(newPage)}
            handleRowChange={(newPageSize: number) => {
              setPageSize(newPageSize);
              // setPage(1);
            }}
            isLoading={getComitteeInstituteLoading}
            // muiTableBodyRowProps={({ row }: any) => {
            //   console.log('Row Data:', row);
            //   console.log('Row Original:', row.original); // <- actual API object

            //   return {
            //     onClick: () =>
            //       navigate(
            //         `/ara-committee/spoc-candidate-verification/${row.original.institute_id}/${row.original.department_id}`
            //       ),
            //     sx: { cursor: 'pointer' },
            //   };
            // }}
            muiTableBodyRowProps={({ row }: any) => {
              return {
                onClick: () =>
                  navigate(`/ara-committee/spoc-candidate-verification`, {
                    state: {
                      instituteId: row.original.institute_id,
                      departmentId: row.original.department_id,
                    },
                  }),
                sx: { cursor: 'pointer' },
              };
            }}
          />
        </TabPanel>
        <TabPanel value={values} index={1}>
          <Box>
            {/* meetingColumns */}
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
                    }}
                  >
                    Meetings
                  </Typography>
                </Box>
                <Box>
                  <TextField
                    placeholder="Search by Meeting..."
                    size="small"
                    value={scheduledSearch}
                    onChange={(e) => setScheduledSearch(e.target.value)}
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

                <MultiSelectDropdown
                  selectedYear={selectedYear}
                  handleYearChange={handleYearChange}
                  yearOptions={yearOptions}
                />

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
                        handleDownload(format);
                      }}
                      listArray={downloadOption}
                      title="Download"
                      // disabled={getDirectorListResponse?.total === 0}
                    />
                  </Stack>
                </Box>
              </Box>
            </Stack>
          </Box>
          <TableWrapper
            data={
              Array.isArray(getScheduledCommitteeMeetingsResponse?.meetings)
                ? getScheduledCommitteeMeetingsResponse.meetings
                : []
            }
            columns={scheduledColumns}
            page={scheduledPage}
            pageSize={scheduledPageSize}
            setPage={setScheduledPage}
            setPageSize={setScheduledPageSize}
            totalCount={getScheduledCommitteeMeetingsResponse?.total || 0}
            handlePageChange={(newPage: number) => setScheduledPage(newPage)}
            isLoading={getScheduledCommitteeMeetingsLoading}
            handleRowChange={(newPageSize: number) => {
              setScheduledPageSize(newPageSize);
              // Optionally reset page to 1:
              // setScheduledPage(1);
            }}
          />
        </TabPanel>
      </Box>
      <FilterPopup
        open={popupOpen}
        anchorEl={anchorRef.current}
        onClose={() => setPopupOpen(false)}
        showCoursesData={false}
        showStatusData={false}
        showSeatType={false}
        showCategory={false}
        showRejectionReasons={false}
        showDepartment={true}
        showInstitute={false}
        showMeetingStatus={true}
        department={department}
        onDepartmentChange={setDepartment}
        departmentOptions={departmentDropdown}
        meetingStatus={meetingStatus}
        onMeetingStatusChange={setMeetingStatus}
        meetingStatusOptions={[
          { value: 'Pending', label: 'Pending' },
          { value: 'Conducted', label: 'Conducted' },
        ]}
        // onReset={() => {
        //   setDepartment([]);
        //   setMeetingStatus('');
        //   clearInstituteFilter();
        // }}
        onReset={() => {
          setDepartment([]);
          setMeetingStatus('');
          // Make sure to reset the internal state as well
          // setInternalDepartment([]);
          clearInstituteFilter();
        }}
        onApply={() => {
          applyInstituteFilter();
          setPopupOpen(false);
        }}
      />
      <MoMModal
        open={momModalOpen}
        onClose={() => setMomModalOpen(false)}
        meetingId={selectedMeetingId} 
      />
      <AddMoMModal
        open={addMomModalOpen}
        onClose={() => setAddMomModalOpen(false)}
        meetingId={selectedMeetingId}
      />
    </Box>
  );
};

export default AraCommittee;
