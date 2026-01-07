// so candidate verification listing

import { Box, Stack, TextField, Typography } from '@mui/material';
import TableWrapper from '../../../components/atom/table/TableWrapper';
import { getStatusStyle } from '../../../components/atom/statusColor/StatusColor';
import FilterPopup from '../../../components/Popup/FilterPopup';
import { useEffect, useMemo, useRef, useState } from 'react';
import { sosService } from '../../../services/so/soService';
import { instituteService } from '../../../services/institute/instituteService';
import { useNavigate } from 'react-router-dom';
import FullScreenLoader from '../../../components/loader/FullScreenLoader';
import TitleHeader from '../../../components/component/header/TitleHeader';
import CustomButton from '../../../components/atom/button/CustomButton';
import {
  FilterIcon,
  SearchPaymentIcon,
} from '../../../assets/Sidebar/SidebarIcon';
import MultiSelectDropdown from '../../../components/atom/dropDown/MultiSelectDropdown';

interface AcademicYearOption {
  id: string;
  label: string;
}

const CandiateValidationPage = () => {
  const [popupOpen, setPopupOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [course, setCourse] = useState<string[]>([]);
  const [status, setStatus] = useState('');
  const [selectedYear, setSelectedYear] = useState<string[]>([]);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [debouncedSearch, setDebouncedSearch] = useState(search);

  const anchorRef = useRef<HTMLButtonElement | null>(null);
  const navigate = useNavigate();

  const {
    getInstituteSOApi,
    getInstituteSOResponse,
    getInstituteSOLoading,
    getSOCourseListingApi,
    getSOCourseListingResponse,
  } = sosService();

  const {
    academicDetailsResponse,
    courseStatusListingApi,
    courseStatusListingResponse,
  } = instituteService();

  // Handle year selection changes
  const handleYearChange = (event: any) => {
    const value = event.target.value;
    // Convert to array if it's a string (when using multiple selection)
    setSelectedYear(typeof value === 'string' ? value.split(',') : value);
  };

  const yearOptions = useMemo(() => {
    if (!Array.isArray(academicDetailsResponse)) return [];
    return academicDetailsResponse.map((year: any) => ({
      id: year.id.toString(),
      label: year.academic_year || year.stream_name || year.course_name || '',
    }));
  }, [academicDetailsResponse]) as AcademicYearOption[];

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
  };

  const handlePageSizeChange = (newPageSize: number) => {
    setPageSize(newPageSize);
  };

  const totalInstitute = getInstituteSOResponse;

  const columns = [
    {
      accessorKey: 'instituteName',
      header: 'Institute Name',
      enableColumnActions: false,
    },
    {
      accessorKey: 'courseName',
      header: 'Course',
      enableColumnActions: false,
    },
    {
      accessorKey: 'totalCandidates',
      header: 'No. of Candidates',
      enableColumnActions: false,
    },
    {
      accessorKey: 'status',
      header: 'Status',
      Cell: ({ cell }: any) => {
        const value = cell.getValue();
        return <div style={getStatusStyle(value)}>{value || '-'}</div>;
      },
    },
    {
      header: 'Actions',
      // accessorKey: 'action',
      Cell: ({ row }: any) => {
        const action = row.original.action;
        const instituteId = row.original.instituteId;
        const courseId = row.original.courseId;
        const candidateCount = row.original.totalCandidates;
        const isDisabled = candidateCount === 0;

        const handleClick = () => {
          if (!isDisabled) {
            navigate(
              `/candidate-validation/institute-details-so/${instituteId}/${courseId}`
            );
          }
        };

        // Define styles and label based on action
        let buttonLabel = action;
        const buttonStyles: any = {
          borderRadius: '8px',
          height: '34px',
          width: '130px',
          padding: '0px 24px',
          whiteSpace: 'nowrap',
          textAlign: 'center',
          textTransform: 'none',
          fontSize: '12px',
          cursor: isDisabled ? 'default' : 'pointer',
        };

        if (isDisabled || action === 'No Candidates') {
          buttonLabel = 'No Candidates';
          buttonStyles.backgroundColor = '#E0E0E0';
          buttonStyles.color = '#A3A3A3';
          buttonStyles.border = 'none';
        } else if (action === 'Verify Candidates') {
          buttonStyles.backgroundColor = '#3F41D1';
          buttonStyles.color = '#FFFFFF';
          buttonStyles.border = 'none';
          buttonStyles['&:hover'] = { backgroundColor: '#2C2EB5' };
        } else if (action === 'View Details') {
          buttonStyles.backgroundColor = '#FFFFFF';
          buttonStyles.color = '#000000';
          buttonStyles.border = '1px solid #000000';
          buttonStyles['&:hover'] = { backgroundColor: '#F0F0F0' };
        } else if (action === 'Verified Candidates') {
          buttonStyles.backgroundColor = '#099956';
          buttonStyles.color = '#FFFFFF';
          buttonStyles.border = 'none';
          buttonStyles['&:hover'] = { backgroundColor: '#077F45' };
        }

        return (
          <Box
            sx={{ display: 'flex', alignItems: 'center', gap: '10px' }}
            onClick={(e) => e.stopPropagation()}
          >
            <CustomButton
              action={isDisabled ? undefined : handleClick}
              variant="text"
              name={buttonLabel}
              disabled={isDisabled}
              sx={buttonStyles}
            />
          </Box>
        );
      },
    },
  ];

  // Debounce search input by 3 seconds
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(search);
    }, 2000);

    return () => {
      clearTimeout(handler); // Clear timeout on cleanup
    };
  }, [search]);
  useEffect(() => {
    setPage(1);
  }, [search]);
  useEffect(() => {
    if (selectedYear?.length > 0) {
      getInstituteSOApi({
        courseId: '',
        courseStatus: 'All',
        academicYear: selectedYear,
        page,
        limit: pageSize,
        search: debouncedSearch,
      });
    }
  }, [page, pageSize, selectedYear, debouncedSearch]);

  useEffect(() => {
    getSOCourseListingApi();
    courseStatusListingApi();
  }, []);

  const handleApplyFilter = () => {
    getInstituteSOApi({
      courseId: course,
      courseStatus: status,
      academicYear: selectedYear,
      page,
      limit: pageSize,
    });
  };

  const handleResetFilter = () => {
    setCourse([]);
    setStatus('');
    setSelectedYear([]);
    getInstituteSOApi({
      courseId: '',
      courseStatus: '',
      academicYear: '',
      page,
      limit: pageSize,
    });
  };

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        width: '100%',
      }}
    >
      {getInstituteSOLoading && <FullScreenLoader />}

      <TitleHeader
        breadcrumbData={[
          { title: 'Dashboard', link: '/' },
          { title: 'Candidate Verification', link: '/candidate-validation' },
        ]}
        title="Candidate Verification"
        subtitle="Review and validate candidate documents and information."
        showYearOption={false}
        showBtn={false}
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
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',

              width: '100%',
            }}
          >
            <Box
              // mb={2}
              sx={{ width: 'auto' }}
            >
              <Typography
                sx={{
                  fontWeight: '600',
                  fontSize: '18px',
                  textAlign: 'left',
                }}
              >
                Institute
              </Typography>
              <Typography
                sx={{
                  fontWeight: '400',
                  fontSize: '14px',
                  textAlign: 'left',
                  color: '#666666',
                }}
              >
           
                {`${totalInstitute.total || '0'} out ${
                  totalInstitute.total || '0'
                } Institutes are pending for verification`}
              </Typography>
            </Box>

            <Stack
              sx={{ flexGrow: 1 }}
              direction="row"
              spacing={2}
              alignItems="center"
              justifyContent="end"
            >
              <TextField
                placeholder="Search by Institute name"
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

              <MultiSelectDropdown
                selectedYear={selectedYear}
                handleYearChange={handleYearChange}
                yearOptions={yearOptions}
              />
              <Box
                ref={anchorRef}
                sx={{
                  height: '44px',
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
            </Stack>
          </Box>
        </Stack>
      </Box>
      <TableWrapper
        data={getInstituteSOResponse.data}
        columns={columns}
        page={page}
        pageSize={pageSize}
        setPage={setPage}
        setPageSize={setPageSize}
        handlePageChange={handlePageChange}
        handleRowChange={handlePageSizeChange}
        totalCount={getInstituteSOResponse?.total || 0}
        muiTableBodyRowProps={({ row }: any) => {
          const candidateCount = row.original.totalCandidates;
          const instituteId = row.original.instituteId;
          const courseId = row.original.courseId;

          if (candidateCount === 0) {
            return {
              onClick: (e: any) => e.stopPropagation(), // Do nothing
              sx: {
                cursor: 'not-allowed',
                opacity: 0.5,
                pointerEvents: 'auto',
                '&:hover': {
                  backgroundColor: 'transparent',
                },
              },
              title: 'No candidates available', // Tooltip on hover
            };
          }

          return {
            onClick: () => {
              navigate(
                `/candidate-validation/institute-details-so/${instituteId}/${courseId}`
              );
            },
            sx: {
              cursor: 'pointer',
              '&:hover': {
                backgroundColor: '#f5f5f5',
              },
            },
          };
        }}
      />

      <FilterPopup
        open={popupOpen}
        anchorEl={anchorRef.current}
        onClose={() => setPopupOpen(false)}
        course={course}
        status={status}
        onCourseChange={setCourse}
        candidateCourseListingResponse={getSOCourseListingResponse}
        courseStatusListingResponse={courseStatusListingResponse}
        onStatusChange={setStatus}
        title={'Filter Institute'}
        subtitle={'Use the filters to refine the list.'}
        onReset={async () => {
          await handleResetFilter();
        }}
        onApply={() => {
          handleApplyFilter();
        }}
      />
    </Box>
  );
};
export default CandiateValidationPage;
