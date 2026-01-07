import TitleHeader from '../../../components/component/header/TitleHeader';
import { useEffect, useRef, useState } from 'react';
import {
  // FilterIcon,
  SearchPaymentIcon,
} from '../../../assets/Sidebar/SidebarIcon';
import { Box, Typography, TextField, Stack } from '@mui/material';
import TableWrapper from '../../../components/atom/table/TableWrapper';
import DownloadIconFormatSelect from '../../../components/atom/downloadButton/DownloadIconFormat';
// import MultiSelectDropdown from '../../../components/atom/dropDown/MultiSelectDropdown';
import FilterPopup from '../../../components/Popup/FilterPopup';
// import { FilterIcon } from '../../../assets/Sidebar/SidebarIcon';
import { instituteService } from '../../../services/institute/instituteService';
// import { getStatusStyle } from '../../../components/atom/statusColor/StatusColor';
import { MRT_ColumnDef } from 'material-react-table';
// import { useNavigate } from 'react-router-dom';
import { AraReviewSpocService } from '../../../services/araReviewSpoc/araReviewSpocService';
import { useNavigate } from 'react-router-dom';
import moment from 'moment';

const ConfigHearingMeetings = () => {
  const navigate = useNavigate();

  const anchorRef = useRef<HTMLButtonElement | null>(null);

  const {
    getDownloadFormatApi,
    downloadFormatResponse,
    // academicDetailsResponse,
  } = instituteService();
  const {
    getMeetingsApi,
    getMeetingsResponse,
    getMeetingsLoading,
  } = AraReviewSpocService();

  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  // const [academicYearIds, setAcademicYearIds] = useState<string[]>([]);
  const [category, setCategory] = useState('');
  const [seatType, setSeatType] = useState('');

  const downloadOption = downloadFormatResponse || [];

  useEffect(() => {
    getDownloadFormatApi();
  
  }, []);

  const candidateColumns: MRT_ColumnDef<any>[] = [
    // {
    //   accessorKey: 'meetingId',
    //   header: 'Meeting ID',
    //   enableColumnActions: false,
    // },
    {
      accessorKey: 'fromDate',
      header: 'Date',
      enableColumnActions: false,
        accessorFn: (row: any) => {
        const date =
          row.fromDate && moment(row.fromDate).isValid()
            ? moment(row.fromDate).format('DD-MM-YYYY')
            : '-';
 
        return date;
      },
    },
    {
      accessorKey: 'startTime',
      header: 'Start Time',
      enableColumnActions: false,
      Cell: ({ cell }: any) => {
        return moment(cell.getValue(), 'HH:mm:ss').format('hh:mm A');
      },
    },
    {
      accessorKey: 'endTime',
      header: 'End Time',
      enableColumnActions: false,
      Cell: ({ cell }: any) => {
        return moment(cell.getValue(), 'HH:mm:ss').format('hh:mm A');
      },
    },
    {
      accessorKey: 'meetingVenue',
      header: 'Meeting Venue',
      enableColumnActions: false,
    },
    {
      accessorKey: 'noOfCandidates',
      header: 'No. of Candidates',
      enableColumnActions: false,
    },
    {
      accessorKey: 'mode',
      header: 'Mode',
      enableColumnActions: false,
    },
  ];

  const candidateData = getMeetingsResponse?.meetings;

  const [popupOpen, setPopupOpen] = useState(false);

  // const yearOptions = Array.isArray(academicDetailsResponse)
  //   ? academicDetailsResponse.map((year: any) => ({
  //       id: year.id.toString(),
  //       label: year.academic_year || year.stream_name || year.course_name || '',
  //     }))
  //   : [];

  const handleApplyFilter = () => {
    const payload = {
      page,
      limit,
      search: debouncedSearch,
 
      // category: category || 'All',
      // seatType: seatType || 'All',
    };
    getMeetingsApi(payload);
  };

  const handleResetFilter = () => {
    const payload = {
      page,
      limit,
      search: debouncedSearch,

      // category: 'All',
      // seatType: 'All',
    };
    getMeetingsApi(payload);
    setCategory('');
    setSeatType('');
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
    handleApplyFilter();
  }, [debouncedSearch, page, limit]);

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        // gap: '16px',
        width: '100%',
      }}
    >
      {/* {createMeetingLoading && <FullScreenLoader />} */}
      <TitleHeader
        breadcrumbData={[
          { title: 'Review Overview', link: '/review-overview' },
          { title: 'Configure Hearing Meetings', link: '#' },
        ]}
        title="Configure Hearing Meetings"
        showYearOption={false}
        showBtn={false}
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
              Meetings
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

              {/* <MultiSelectDropdown
                selectedYear={academicYearIds}
                handleYearChange={(e) => setAcademicYearIds(e.target.value)}
                yearOptions={yearOptions}
              /> */}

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

              {/* <Button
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
              </Button> */}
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
        showStatusData={false}
        showSeatType={true}
        showCategory={true}
        seatType={seatType}
        category={category}
        onSeatTypeChange={setSeatType}
        onCategoryChange={setCategory}
        onRejectionReasonsChange={() => {}}
        courseStatusListingResponse={[]}
        // seatTypeOptions={getDropdownSeatTypesResponse || []}
        // categoryOptions={getDropdownCategoriesResponse || []}
        onReset={handleResetFilter}
        onApply={handleApplyFilter}
      />
      <TableWrapper
        data={candidateData || []}
        columns={candidateColumns}
        // enableRowSelection={true}
        totalCount={getMeetingsResponse?.total}
        page={page}
        pageSize={limit}
        setPage={setPage}
        setPageSize={setLimit}
        isLoading={getMeetingsLoading}
        handlePageChange={(newPage: number) => setPage(newPage)}
        handleRowChange={(newPageSize: number) => setLimit(newPageSize)}
        muiTableBodyRowProps={({ row }: any) => ({
          onClick: () =>
            navigate('/configure-meeting/candidates', {
              state: { meetingId: row.original.meetingId },
            }),
          sx: { cursor: 'pointer' },
        })}
      />
    </Box>
  );
};

export default ConfigHearingMeetings;
