import { Box, Button, Stack, TextField, Typography } from '@mui/material';
import TitleHeader from '../../../components/component/header/TitleHeader';
import CustomButton from '../../../components/atom/button/CustomButton';
import TableWrapper from '../../../components/atom/table/TableWrapper';
import { MRT_ColumnDef } from 'material-react-table';
import { getStatusStyle } from '../../../components/atom/statusColor/StatusColor';
import { useEffect, useMemo, useRef, useState, useCallback } from 'react';
import WrapperModal from '../../../components/modal/WrapperModal';
import { roService } from '../../../services/ro/roService';
import { useNavigate } from 'react-router-dom';
import { instituteService } from '../../../services/institute/instituteService';
import FullScreenLoader from '../../../components/loader/FullScreenLoader';
import { getUserdetails } from '../../../utils/userUtils/userUtils';
import toast from 'react-hot-toast';
import {
  FilterIcon,
  SearchPaymentIcon,
} from '../../../assets/Sidebar/SidebarIcon';
import MultiSelectDropdown from '../../../components/atom/dropDown/MultiSelectDropdown';
import FilterPopup from '../../../components/Popup/FilterPopup';

interface AcademicYearOption {
  id: string;
  label: string;
}

const CandidateVerificationPage = () => {
  const [modelOpen, setModalOpen] = useState(false);
  const [rejectionModalOpen, setRejectionModalOpen] = useState(false);
  const [selectedData, setSelectedData] = useState<
    { instituteId: string; courseId: string }[]
  >([]);
  const { userId } = getUserdetails();
  const [additionalComments, setAdditionalComments] = useState('');
  const [selectedReason, setSelectedReason] = useState('');
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [selectedYear, setSelectedYear] = useState<string[]>([]);
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [popupOpen, setPopupOpen] = useState(false);
  const anchorRef = useRef<HTMLButtonElement | null>(null);
  const [status, setStatus] = useState('');
  const [isInitialLoad, setIsInitialLoad] = useState(true);

  const navigate = useNavigate();
  const {
    getROCandidateVerificationApi,
    getROCandidateVerificationResponse,
    getROCandidateVerificationLoading,
    candidateActionApi,
    candidateActionLoading,
  } = roService();

  const { academicDetailsResponse, academicDetailsLoading } =
    instituteService();
  const { courseStatusListingApi, courseStatusListingResponse } =
    instituteService();

  const columns: MRT_ColumnDef<any>[] = [
    {
      header: 'Institute Name',
      accessorFn: (row) => row.instituteName || '-',
      id: 'instituteName',
      enableColumnActions: false,
    },
    {
      header: 'Course',
      accessorFn: (row) => row.courseName || '-',
      id: 'courseName',
      enableColumnActions: false,
    },
    {
      header: 'No. of Candidates',
      accessorFn: (row) =>
        row.totalCandidates !== undefined && row.totalCandidates !== null
          ? row.totalCandidates
          : '-',
      id: 'totalCandidates',
      enableColumnActions: false,
    },
    {
      header: 'Status',
      accessorFn: (row) => row.status || '-',
      id: 'status',
      Cell: ({ cell }) => {
        const value = cell.getValue<string>();
        return <div style={getStatusStyle(value)}>{value}</div>;
      },
    },
    {
      header: 'Actions',
      id: 'action',
      Cell: ({ row }) => {
        const action = row.original.action;
        const instituteId = row.original.instituteId;
        const courseId = row.original.courseId;
        const candidateCount = row.original.totalCandidates;
        const isDisabled = candidateCount === 0;

        const handleClick = () => {
          if (!isDisabled) {
            navigate(
              `/candidate-verification/institute-details-ro/${instituteId}/${courseId}`
            );
          }
        };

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

  // Handle year selection changes
  const handleYearChange = (event: any) => {
    const value = event.target.value;
    setSelectedYear(typeof value === 'string' ? value.split(',') : value);
    setPage(1); // Reset to first page when filter changes
  };

  const yearOptions = useMemo(() => {
    if (!Array.isArray(academicDetailsResponse)) return [];
    return academicDetailsResponse.map((year: any) => ({
      id: year.id.toString(),
      label: year.academic_year || year.stream_name || year.course_name || '',
    }));
  }, [academicDetailsResponse]) as AcademicYearOption[];

  // Memoized function to fetch data
  const fetchCandidateVerificationData = useCallback(
    (params: any = {}) => {
      const defaultParams = {
        courseStatus: 'All',
        academicYear: selectedYear,
        page,
        limit: pageSize,
        search: debouncedSearch,
        ...params,
      };

      getROCandidateVerificationApi(defaultParams);
    },
    [
      selectedYear,
      page,
      pageSize,
      debouncedSearch,
      getROCandidateVerificationApi,
    ]
  );

  useEffect(() => {
    if (isInitialLoad) {
      courseStatusListingApi().finally(() => {
        setIsInitialLoad(false);
      });
    }
  }, [isInitialLoad, courseStatusListingApi]);

  // Fetch data when dependencies change (but not on initial load)
  useEffect(() => {
    if (!isInitialLoad) {
      fetchCandidateVerificationData();
    }
  }, [fetchCandidateVerificationData, isInitialLoad]);

  // Debounce search input
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(search);
      setPage(1); // Reset to first page when search changes
    }, 1000);

    return () => {
      clearTimeout(handler);
    };
  }, [search]);

  const handleApproveStatus = async () => {
    try {
      const response = await candidateActionApi({
        roId: userId,
        action: 'Approved',
        selected: selectedData?.map((item) => ({
          instituteId: item?.instituteId,
          courseId: item?.courseId,
        })),
        replicate: false,
      });

      // Refresh data after action
      fetchCandidateVerificationData();
      setSelectedData([]);

      if (response?.data?.created === 0) {
        toast.success('Zero candidates updated.');
      } else {
        toast.success('Candidate approval status updated successfully.');
      }
    } catch (error) {
      console.error(error);
    }
  };

  const handleRejectStatus = async () => {
    try {
      const response = await candidateActionApi({
        roId: userId,
        action: 'Rejected',
        rejectionReasonId: selectedReason,
        rejectionRemarks: additionalComments,
        selected: selectedData?.map((item) => ({
          instituteId: item?.instituteId,
          courseId: item?.courseId,
        })),
        replicate: false,
      });

      // Refresh data after action
      fetchCandidateVerificationData();
      setAdditionalComments('');
      setSelectedReason('');
      setSelectedData([]);

      if (response?.data?.created === 0) {
        toast.success('Zero candidates updated.');
      } else {
        toast.success('Candidate approval status updated successfully.');
      }
    } catch (error) {
      console.error(error);
    }
  };

  const handleApplyFilter = () => {
    setPage(1); // Reset to first page when applying filter
    fetchCandidateVerificationData({
      courseStatus: status,
    });
    setPopupOpen(false);
  };

  const handleResetFilter = () => {
    setStatus('');
    setPage(1); // Reset to first page when resetting filter
    fetchCandidateVerificationData({
      courseId: '',
      courseStatus: '',
      academicYear: '',
    });
    setPopupOpen(false);
  };

  return (
    <>
      {(candidateActionLoading ||
        academicDetailsLoading ||
        getROCandidateVerificationLoading) && <FullScreenLoader />}

      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          width: '100%',
        }}
      >
        <TitleHeader
          breadcrumbData={[
            {
              title: 'Dashboard',
              link: '/',
            },
            {
              title: 'Candidate Verification',
              link: '/candidate-verification',
            },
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
                width: '100%',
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
                  Candidate Verification
                </Typography>

                <Typography
                  sx={{
                    fontWeight: '400',
                    fontSize: '14px',
                    textAlign: 'left',
                    color: '#666666',
                  }}
                >
                  {`${
                    getROCandidateVerificationResponse?.yetToBeVerified || '0'
                  } out of ${
                    getROCandidateVerificationResponse?.totalCandidates || '0'
                  } Institutes are pending for verification`}
                </Typography>
              </Box>
              <Stack
                sx={{ flexGrow: 1 }}
                direction="row"
                spacing={'20px'}
                alignItems="center"
                justifyContent="end"
              >
                <TextField
                  placeholder="Search by institute name"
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
                    width: '389px',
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
              </Stack>
            </Box>
          </Stack>
        </Box>

        <TableWrapper
          data={getROCandidateVerificationResponse?.data || []}
          columns={columns}
          page={page}
          pageSize={pageSize}
          setPage={setPage}
          setPageSize={setPageSize}
          totalCount={getROCandidateVerificationResponse?.total || 0}
          handlePageChange={(newPage: number) => setPage(newPage)}
          handleRowChange={(newPageSize: number) => {
            setPageSize(newPageSize);
          }}
          muiTableBodyRowProps={({ row }: any) => {
            const { instituteId, courseId, totalCandidates } = row.original;

            if (totalCandidates === 0) {
              return {
                onClick: (e: any) => e.stopPropagation(),
                sx: {
                  cursor: 'not-allowed',
                  opacity: 0.5,
                  pointerEvents: 'auto',
                  '&:hover': {
                    backgroundColor: 'transparent',
                  },
                },
                title: 'No candidates available',
              };
            }

            return {
              onClick: () => {
                navigate(
                  `/candidate-verification/institute-details-ro/${instituteId}/${courseId}`
                );
              },
              sx: {
                cursor: 'pointer',
                '&:hover': { backgroundColor: '#f5f5f5' },
              },
            };
          }}
        />

        <FilterPopup
          open={popupOpen}
          anchorEl={anchorRef.current}
          onClose={() => setPopupOpen(false)}
          status={status}
          courseStatusListingResponse={courseStatusListingResponse}
          onStatusChange={setStatus}
          title={'Filter Institute'}
          subtitle={'Use the filters to refine the list.'}
          onReset={handleResetFilter}
          onApply={handleApplyFilter}
          showCoursesData={false}
        />

        <WrapperModal
          open={modelOpen}
          onClose={() => setModalOpen(false)}
          title="Are you sure?"
          subtitle="This action will be applied to all selected candidates and cannot be undone."
        >
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              gap: '16px',
              width: '100%',
            }}
          >
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'end',
                width: '100%',
                gap: 2,
              }}
            >
              <Box>
                <Button
                  variant="contained"
                  sx={{
                    backgroundColor: '#FFFFFF',
                    color: '#212121',
                    fontSize: '14px',
                    fontWeight: '500',
                    padding: '12px 24px',
                    border: '1px solid #666666',
                    borderRadius: '8px',
                    textTransform: 'none',
                  }}
                  onClick={() => setModalOpen(false)}
                >
                  Cancel
                </Button>
              </Box>
              <Box>
                <CustomButton
                  name="Yes, Proceed"
                  variant="contained"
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
                  action={() => {
                    handleApproveStatus();
                    setModalOpen(false);
                  }}
                />
              </Box>
            </Box>
          </Box>
        </WrapperModal>

        <WrapperModal
          open={rejectionModalOpen}
          onClose={() => setRejectionModalOpen(false)}
          title="Reject Submission - Provide Reason"
          subtitle=""
        >
          <TextField
            select
            fullWidth
            label="Rejection Reason"
            margin="normal"
            value={selectedReason}
            onChange={(e) => setSelectedReason(e.target.value)}
          >
            {/* Add your rejection reason options here */}
          </TextField>

          <TextField
            fullWidth
            label="Additional Comments (Optional)"
            margin="normal"
            multiline
            rows={2}
            value={additionalComments}
            onChange={(e) => setAdditionalComments(e.target.value)}
          />
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              gap: '16px',
              width: '100%',
            }}
          >
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'end',
                width: '100%',
                gap: 2,
              }}
            >
              <Box>
                <CustomButton
                  name="Submit"
                  variant="contained"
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
                  action={() => {
                    handleRejectStatus();
                    setRejectionModalOpen(false);
                  }}
                />
              </Box>
            </Box>
          </Box>
        </WrapperModal>
      </Box>
    </>
  );
};

export default CandidateVerificationPage;
