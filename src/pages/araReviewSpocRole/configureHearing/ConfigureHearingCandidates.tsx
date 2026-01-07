import TitleHeader from '../../../components/component/header/TitleHeader';
import { useEffect, useRef, useState } from 'react';
import {
  // FilterIcon,
  SearchPaymentIcon,
} from '../../../assets/Sidebar/SidebarIcon';
import { Box, Typography, TextField, Button, Stack } from '@mui/material';
import TableWrapper from '../../../components/atom/table/TableWrapper';
import DownloadIconFormatSelect from '../../../components/atom/downloadButton/DownloadIconFormat';
import MultiSelectDropdown from '../../../components/atom/dropDown/MultiSelectDropdown';
import FilterPopup from '../../../components/Popup/FilterPopup';
import { FilterIcon } from '../../../assets/Sidebar/SidebarIcon';
import { instituteService } from '../../../services/institute/instituteService';
import { getStatusStyle } from '../../../components/atom/statusColor/StatusColor';
import { MRT_ColumnDef } from 'material-react-table';
// import { useNavigate } from 'react-router-dom';
import { AraReviewSpocService } from '../../../services/araReviewSpoc/araReviewSpocService';
// import FullScreenLoader from '../../../components/loader/FullScreenLoader';
import { useNavigate, useLocation } from 'react-router-dom';

const ConfigureHearingCandidates = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const meetingId = location.state?.meetingId || '';

  const anchorRef = useRef<HTMLButtonElement | null>(null);

  const {
    getDownloadFormatApi,
    downloadFormatResponse,
    academicDetailsResponse,
  } = instituteService();
  const {
    getMeetingCandidatesApi,
    getMeetingCandidatesResponse,
    getMeetingCandidatesLoading,
    getDropdownCategoriesApi,
    getDropdownCategoriesResponse,
    getDropdownSeatTypesApi,
    getDropdownSeatTypesResponse,
  } = AraReviewSpocService();

  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [academicYearIds, setAcademicYearIds] = useState<string[]>([]);
  const [category, setCategory] = useState('');
  const [seatType, setSeatType] = useState('');

  const downloadOption = downloadFormatResponse || [];

  useEffect(() => {
    getDownloadFormatApi();
    getDropdownCategoriesApi();
    getDropdownSeatTypesApi();
    if (meetingId && academicYearIds && academicYearIds.length > 0) {
      getMeetingCandidatesApi({
        id: meetingId,
        academicYearIds,
        category: 'All',
        limit,
        page,
        search: '',
        seatType: 'All'
      });
    }
  }, [meetingId , academicYearIds,limit,page]);

  const candidateColumns: MRT_ColumnDef<any>[] = [
    {
      accessorKey: 'candidateUniqueId',
      header: 'Candidate ID',
      enableColumnActions: false,
    },
    {
      accessorKey: 'name',
      header: 'Candidate Name',
      enableColumnActions: false,
    },
    {
      accessorKey: 'applicantCategory',
      header: 'Category',
      enableColumnActions: false,
    },
    {
      accessorKey: 'seatType',
      header: 'Seat Type',
      enableColumnActions: false,
    },
    {
      accessorKey: 'instituteCode',
      header: 'Institute Code',
      enableColumnActions: false,
    },
    {
      accessorKey: 'institute',
      header: 'Institute Name',
      enableColumnActions: false,
    },
    {
      accessorKey: 'latestGrievance.grievanceIdentifier',
      header: 'Grievance ID',
      enableColumnActions: false,
      Cell: ({ cell }: any) => (
        <div style={getStatusStyle('Approved')}>{cell.getValue()}</div>
      ),
    },
  ];

  const candidateData = getMeetingCandidatesResponse?.candidates || [];

  const [popupOpen, setPopupOpen] = useState(false);

  const yearOptions = Array.isArray(academicDetailsResponse)
    ? academicDetailsResponse.map((year: any) => ({
        id: year.id.toString(),
        label: year.academic_year || year.stream_name || year.course_name || '',
      }))
    : [];

  const handleApplyFilter = () => {
    if (meetingId && academicYearIds && academicYearIds.length > 0) {
      getMeetingCandidatesApi({
        id: meetingId,
        academicYearIds,
        category: category || 'All',
        limit,
        page,
        search: debouncedSearch,
        seatType: seatType || 'All'
      });
    }
  };

  const handleResetFilter = () => {
    setCategory('');
    setSeatType('');
    if (meetingId && academicYearIds && academicYearIds.length > 0) {
      getMeetingCandidatesApi({
        id: meetingId,
        academicYearIds,
        category: 'All',
        limit,
        page,
        search: '',
        seatType: 'All'
      });
    }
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
    if (academicYearIds.length === 0) return;
    handleApplyFilter();
  }, [debouncedSearch, page, limit, academicYearIds]);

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
          { title: 'Configure Hearing Meetings', link: '/configure-meeting' },
          { title: 'Configure Hearing Candidates', link: '#' },
        ]}
        title="Configure Hearing Candidates"
        // subtitle="Set up a hearing for John Doe (ARA2023001)"
        showYearOption={false}
        showBtn={false}
        showBackButton={true}
        onBackClick={() => navigate(`/configure-meeting`)}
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
        showStatusData={false}
        showSeatType={true}
        showCategory={true}
        seatType={seatType}
        category={category}
        onSeatTypeChange={setSeatType}
        onCategoryChange={setCategory}
        onRejectionReasonsChange={() => {}}
        seatTypeOptions={getDropdownSeatTypesResponse || []}
        categoryOptions={getDropdownCategoriesResponse || []}
        onReset={handleResetFilter}
        onApply={handleApplyFilter}
      />
      <TableWrapper
        data={candidateData}
        columns={candidateColumns}
        // enableRowSelection={true}
        totalCount={getMeetingCandidatesResponse?.total}
        page={page}
        pageSize={limit}
        setPage={setPage}
        setPageSize={setLimit}
        isLoading={getMeetingCandidatesLoading}
        handlePageChange={(newPage: number) => setPage(newPage)}
        handleRowChange={(newPageSize: number) => setLimit(newPageSize)}
        muiTableBodyRowProps={({ row }: any) => ({
          onClick: () =>
            navigate('/configure-meeting/candidates/candidate-details', {
              state: { candidateId: row.original.candidateId },
            }),
          sx: { cursor: 'pointer' },
        })}
      />
    </Box>
  );
};

export default ConfigureHearingCandidates;
