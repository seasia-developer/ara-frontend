import {
  Box,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import { useEffect, useMemo, useRef, useState } from 'react';
import CustomButton from '../../../components/atom/button/CustomButton';
import TitleHeader from '../../../components/component/header/TitleHeader';
import TableWrapper from '../../../components/atom/table/TableWrapper';
import { instituteService } from '../../../services/institute/instituteService';
import { SearchPaymentIcon } from '../../../assets/Sidebar/SidebarIcon';
import FullScreenLoader from '../../../components/loader/FullScreenLoader';
import { getUserdetails } from '../../../utils/userUtils/userUtils';
import WrapperModal from '../../../components/modal/WrapperModal';
import { getStatusStyle } from '../../../components/atom/statusColor/StatusColor';
import toast from 'react-hot-toast';
import MultiSelectDropdown from '../../../components/atom/dropDown/MultiSelectDropdown';
import { FilterIcon } from '../../../assets/Sidebar/SidebarIcon';
import FilterPopup from '../../../components/Popup/FilterPopup';

interface AcademicYearOption {
  id: string;
  label: string;
}

const AdmissionCancellation = () => {
  const [course, setCourse] = useState<string[]>([]);
  const [popupOpen, setPopupOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [candidateUUID, setCandidateUUID] = useState('');
  const [candidateId, setCandidateId] = useState('');
  const [candidateName, setCandidateName] = useState('');
  const [admissionStatus, setAdmissionStatus] = useState('');
  const [cancellationReason, setCancellationReason] = useState('');
  const [cancellationDate, setCancellationDate] = useState('');
  const [selectedYear, setSelectedYear] = useState<string[]>([]);
  const [cancellationStatus, setCancellationStatus] = useState('');
  const [admissionDate, setAdmissionDate] = useState('');

  const [comments, setComments] = useState('');
  const anchorRef = useRef<HTMLButtonElement | null>(null);
  const {
    admissionCancellationApi,
    admissionCancellationLoading,
    admissionCancellationResponse,
    candidateCourseListingApi,
    candidateCourseListingResponse,
    candidateCourseListingLoading,
    admissionCancellationApproveApi,
    admissionCancellationReasonsApi,
    admissionCancellationReasonsResponse,
    admissionCancellationApproveLoading,
    academicDetailsResponse,
  } = instituteService();
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [forceUpdate, _] = useState(false);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [errors, setErrors] = useState<{ cancellationReason?: string }>({});
  const userDetails = getUserdetails();

  const totalCandidate = admissionCancellationResponse?.total;

  const isCancelled =
    cancellationStatus === 'Cancelled' || cancellationStatus === 'Rejected';

  const handleYearChange = (e: any) => {
    setSelectedYear(e.target.value);
  };

  const handleSubmit = async () => {
    const newErrors: typeof errors = {};

    if (!cancellationReason) {
      newErrors.cancellationReason = 'Cancellation reason is required';
    }

    setErrors(newErrors);

    if (Object.keys(newErrors)?.length > 0) return;

    try {
      const res = await admissionCancellationApproveApi({
        candidateId: candidateUUID,
        cancellationReasonId: cancellationReason,
        additionalComment: comments,
      });

      if (res?.success) {
        toast.success('Admission cancellation processed successfully');
        setModalOpen(false);
        resetForm();

        admissionCancellationApi({
          searchIds: debouncedSearch,
          courseId: setCourse,
          page,
          limit: pageSize,
          academicYearId: selectedYear,
        });
      } else {
        toast.error(res?.message || 'Cancellation failed');
        console.error('Cancellation failed:', res?.message || 'Unknown error');
      }
    } catch (error) {
      console.error('Error during cancellation:', error);
      toast.error('Something went wrong while processing the cancellation');
    }
  };

  const resetForm = () => {
    setCandidateUUID('');
    setCandidateId('');
    setCandidateName('');
    setCourse([]);
    setAdmissionStatus('');
    setCancellationReason('');
    setComments('');
    setCancellationDate('');
    setCancellationStatus('');
    setAdmissionDate('');

    setErrors({});
  };

  const candidateData = useMemo(() => {
    return admissionCancellationResponse?.candidates;
  }, [admissionCancellationResponse]);

  const hasActionableCandidate = candidateData?.some(
    (row: any) => row?.cancellationStatus !== 'Cancelled'
  );

  const baseColumns = [
    {
      header: 'Candidate ID',
      accessorFn: (row: any) => row?.candidateCode ?? '-',
      sortingFn: 'candidateIdNumeric',
    },
    {
      header: 'Candidate Name',
      accessorKey: 'candidateName',
    },
    {
      header: 'Course',
      accessorFn: (row: any) => row?.courseName ?? '-',
    },
    {
      header: 'Department',
      accessorFn: (row: any) => row?.departmentName ?? '-',
    },
    {
      header: 'Admission Status',
      accessorFn: (row: any) => row?.admissionStatus ?? '-',
      Cell: ({ cell }: any) => (
        <div style={getStatusStyle(cell.getValue())}>{cell.getValue()}</div>
      ),
    },
    {
      header: 'Cancellation Date',
      sortingFn: 'dateSorting',
      accessorFn: (row: any) =>
        row?.cancellationDate
          ? new Date(row.cancellationDate)
              .toLocaleDateString('en-GB')
              .replace(/\//g, '-')
          : '-',
    },
    {
      header: 'Cancellation Status',
      accessorFn: (row: any) => row?.cancellationStatus ?? '-',
      Cell: ({ cell }: any) => (
        <div style={getStatusStyle(cell.getValue())}>{cell.getValue()}</div>
      ),
    },
  ];

  const actionColumn = {
    header: 'Action',
    // accessorKey: 'action',
    Cell: ({ row }: any) => {
      const { cancellationStatus } = row.original;

      const cancelStatus =
        cancellationStatus === 'Applied' || cancellationStatus === 'Rejected';

      const commonStyles = {
        border: '1px solid',
        borderRadius: '8px',
        fontSize: '12px',
        fontWeight: 500,
        textTransform: 'none',
        width: '146px',
        padding: '8px 16px',
        transition: 'all 0.3s ease',
      };

      return (
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <CustomButton
            name={
              cancellationStatus === 'Rejected'
                ? 'Rejected'
                : cancelStatus
                ? 'Cancelled'
                : 'Cancel Admission'
            }
            disabled={false}
            sx={{
              ...commonStyles,
              color: cancelStatus ? '#F04438' : '#F04438',
              backgroundColor: cancelStatus ? '#FFF0F0' : '#FFF0F0',
              borderColor: '#F04438',
              boxShadow: 'none',
              '&:hover': {
                backgroundColor: cancelStatus ? '#FFF0F0' : '#FFFFFF',
                color: '#F04438',
                borderColor: '#F04438',
              },
            }}
            action={() => {
              setCandidateUUID(row.original.candidateId);
              setCandidateId(row.original.candidateCode);
              setCandidateName(row.original.candidateName);
              setCourse(row.original.courseName);
              setAdmissionStatus(row.original.admissionStatus);

              if (cancelStatus) {
                setCancellationReason(row.original.additionalComment || '');
                setComments(row.original.additionalComment || '');
                setCancellationDate(row.original.cancellationDate || '');
                setCancellationStatus(row.original.cancellationStatus || '');
                setAdmissionDate(row.original.admissionDate || '');
              } else {
                setCancellationReason('');
                setComments('');
              }

              setModalOpen(true);
            }}
          />
        </Box>
      );
    },
  };

  const columns = useMemo(() => {
    return hasActionableCandidate
      ? [...baseColumns, actionColumn] // add action column
      : baseColumns; // skip action column completely
  }, [candidateData]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 500);

    return () => {
      clearTimeout(timer);
    };
  }, [search]);

  const fetchCandidates = (courseFilter = course) => {
    if (selectedYear?.length > 0) {
      admissionCancellationApi({
        searchIds: debouncedSearch,
        courseId: courseFilter,
        page,
        academicYearId: selectedYear,
        limit: pageSize,
      });
    }
  };

  useEffect(() => {
    fetchCandidates();
  }, [debouncedSearch, selectedYear, setCourse, page, pageSize]);

  const yearOptions = useMemo(() => {
    if (!Array.isArray(academicDetailsResponse)) return [];
    return academicDetailsResponse.map((year: any) => ({
      id: year.id.toString(),
      label: year.academic_year || year.stream_name || year.course_name || '',
    }));
  }, [academicDetailsResponse]) as AcademicYearOption[];

  useEffect(() => {
    candidateCourseListingApi({ id: userDetails?.institute?.id });
  }, []);

  useEffect(() => {
    admissionCancellationReasonsApi({ id: userDetails.roleId.id });
  }, []);

  // const handleCourseChange = (e: any) => {
  //   setSelectedCourse(e.target.value);
  // };

  // const courseOptions = useMemo(() => {
  //   if (!Array.isArray(candidateCourseListingResponse)) return [];
  //   return [
  //     { id: 'All', label: 'All Courses' },
  //     ...candidateCourseListingResponse,
  //   ];
  // }, [candidateCourseListingResponse]);

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', width: '100%' }}>
      <>
        <TitleHeader
          breadcrumbData={[
            { title: 'Dashboard', link: '/' },
            { title: 'Admission Cancellation', link: '/grievances' },
          ]}
          title="Admission Cancellation"
          subtitle="Process admission cancellations for both pre-approval and post-approval cases"
          showYearOption={false}
          showBtn={false}
          btnVariant={'contained'}
          sx={{
            backgroundColor: '##3F41D1',
            color: '#FFFFFF',
            width: '146px',
            boxShadow: 'none',
            border: '1px solid 3F41D1',
            borderRadius: '8px',
            textTransform: 'none',
          }}
        />

        {(admissionCancellationApproveLoading ||
          candidateCourseListingLoading) && <FullScreenLoader />}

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
                  fontSize: '18px',
                  textAlign: 'left',
                }}
              >
                Candidates
              </Typography>
              <Typography
                sx={{
                  fontWeight: '400',
                  fontSize: '14px',
                  textAlign: 'left',
                  color: '#666666',
                }}
              >
                {totalCandidate && totalCandidate > 0
                  ? `Total ${totalCandidate} Cancelled Candidates`
                  : 'No Candidate Found'}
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
                placeholder="Search by Candidate ID... "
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
                  width: '338px',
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

              {/* <Stack direction="row" spacing={1}>
                <SelectOpt
                  title="Course"
                  onChange={(value: string) => handleCourseChange(value)}
                  listArray={courseOptions}
                  value={selectedCourse}
                />
              </Stack> */}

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
          </Stack>
        </Box>

        <TableWrapper
          key={forceUpdate ? 'force-update' : 'normal'}
          data={candidateData}
          isLoading={
            admissionCancellationLoading
            // admissionCancellationApproveLoading ||
            // candidateCourseListingLoading
          }
          // rowSelection={rowSelection}
          // columns={columns}
          columns={columns}
          // enableRowSelection={true}
          // onRowSelectionChange={handleSelectionChange}
          page={page}
          pageSize={pageSize}
          setPage={setPage}
          setPageSize={setPageSize}
          handlePageChange={(newPage: number) => {
            setPage(newPage);
          }}
          handleRowChange={(newSize: number) => {
            setPageSize(newSize);
            // setPage(1);
          }}
          totalCount={admissionCancellationResponse?.total || 0}
          muiTableBodyRowProps={({ row }: any) => ({
            onClick: () => {
              const candidate = row.original;

              setCandidateUUID(candidate.candidateId);
              setCandidateId(candidate.candidateCode);
              setCandidateName(candidate.candidateName);
              setCourse(candidate.courseName);
              setAdmissionStatus(candidate.admissionStatus);

              // Always set values, but prefill only if already cancelled/applied/rejected
              const isPrefill =
                candidate.cancellationStatus === 'Active' ||
                candidate.cancellationStatus === 'Rejected' ||
                candidate.cancellationStatus === 'Cancelled';

              if (isPrefill) {
                setCancellationReason(candidate.cancellationReason || '');
                setComments(candidate.additionalComment || '');
                setCancellationDate(candidate.cancellationDate || '');
                setCancellationStatus(candidate.cancellationStatus || '');
                setAdmissionDate(candidate.admissionDate || '');
              } else {
                setCancellationReason('');
                setComments('');
                setCancellationDate('');
                setCancellationStatus('');
                setAdmissionDate('');
              }

              setModalOpen(true);
            },
          })}
        />
      </>
      {/* )} */}

      <WrapperModal
        open={modalOpen}
        onClose={() => {
          setModalOpen(false);
          resetForm();
        }}
        title={
          cancellationStatus === 'Rejected'
            ? 'Admission Cancellation Rejected'
            : isCancelled
            ? 'Admission Cancelled'
            : 'Cancel Admission'
        }
        subtitle={`Admission ${
          cancellationStatus === 'Rejected'
            ? 'cancellation rejected'
            : isCancelled
            ? 'cancelled'
            : 'cancellation'
        } for ${candidateName}`}
      >
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
            width: '100%',
            marginTop: '10px',
          }}
        >
          <Box component="form" display="flex" flexWrap="wrap" gap={2}>
            {/* Candidate info fields */}
            <TextField
              fullWidth
              label="Candidate ID"
              value={candidateId}
              disabled
              sx={{ flex: '1 1 45%' }}
            />
            <TextField
              fullWidth
              label="Candidate Name"
              value={candidateName}
              disabled
              sx={{ flex: '1 1 45%' }}
            />
            <TextField
              fullWidth
              label="Course"
              value={course || 'N/A'}
              disabled
              sx={{ flex: '1 1 45%' }}
            />
            {isCancelled ? (
              <TextField
                fullWidth
                label="Admission Date"
                value={
                  admissionDate
                    ? new Date(admissionDate)
                        .toLocaleDateString('en-GB')
                        .replace(/\//g, '-')
                    : 'N/A'
                }
                disabled
                sx={{ flex: '1 1 45%' }}
              />
            ) : (
              <TextField
                fullWidth
                label="Admission Status"
                value={admissionStatus}
                disabled
                sx={{ flex: '1 1 45%' }}
              />
            )}

            {/* Cancelled Info */}
            {isCancelled && (
              <>
                <TextField
                  fullWidth
                  label="Cancelled Date"
                  value={
                    cancellationDate
                      ? new Date(cancellationDate)
                          .toLocaleDateString('en-GB')
                          .replace(/\//g, '-')
                      : 'N/A'
                  }
                  disabled
                  sx={{ flex: '1 1 45%' }}
                />
                <TextField
                  fullWidth
                  label="Cancellation Status"
                  value={cancellationStatus || 'N/A'}
                  disabled
                  sx={{ flex: '1 1 45%' }}
                />

                <TextField
                  fullWidth
                  label="Reason for cancellation"
                  value={
                    // Array.isArray(admissionCancellationReasonsResponse)
                    //   ? admissionCancellationReasonsResponse.find(
                    //       (r: any) => r.id === cancellationReason
                    //     )?.reason || 'N/A'
                    //   : cancellationReason || 'N/A'
                    cancellationReason || 'N/A'
                  }
                  disabled
                  sx={{ flex: '1 1 100%' }}
                />
              </>
            )}

            {/* Cancellation Reason Selector (if not cancelled) */}
            {!isCancelled && (
              <FormControl
                fullWidth
                sx={{ flex: '1 1 100%' }}
                required
                error={!!errors.cancellationReason}
              >
                <InputLabel
                  id="cancel-reason-label"
                  sx={{
                    color: errors.cancellationReason
                      ? 'error.main'
                      : 'text.primary',
                  }}
                >
                  Cancellation Reason
                </InputLabel>
                <Select
                  labelId="cancel-reason-label"
                  value={cancellationReason}
                  onChange={(e: any) => {
                    setCancellationReason(e.target.value);
                    setErrors((prev) => ({ ...prev, cancellationReason: '' }));
                  }}
                  label="Cancellation Reason"
                  error={!!errors.cancellationReason}
                >
                  <MenuItem value="" disabled>
                    Select a cancellation reason
                  </MenuItem>
                  {Array.isArray(admissionCancellationReasonsResponse) &&
                    admissionCancellationReasonsResponse.map((item: any) => (
                      <MenuItem key={item.id} value={item.id}>
                        {item.reason}
                      </MenuItem>
                    ))}
                </Select>
                {errors.cancellationReason && (
                  <Typography variant="caption" color="error">
                    {errors.cancellationReason}
                  </Typography>
                )}
              </FormControl>
            )}

            {/* Additional Comments and Submit Button */}
            {!isCancelled && (
              <>
                <TextField
                  fullWidth
                  label="Additional Comments"
                  placeholder="Enter additional details about the cancellation..."
                  // multiline
                  rows={3}
                  value={comments}
                  onChange={(e) => setComments(e.target.value)}
                  sx={{ flex: '1 1 100%' }}
                />

                <Box
                  display="flex"
                  justifyContent="flex-end"
                  gap={2}
                  sx={{ width: '100%' }}
                >
                  <CustomButton
                    name="Process Cancellation & Notify ARA"
                    variant="contained"
                    sx={{
                      backgroundColor: '#F08080',
                      color: '#FFFFFF',
                      height: '40px',
                      fontSize: '14px',
                      fontWeight: 500,
                      px: 3,
                      borderRadius: '8px',
                      textTransform: 'none',
                      mb: 1,
                    }}
                    action={handleSubmit}
                  />
                </Box>
              </>
            )}
          </Box>
        </Box>
      </WrapperModal>

      <FilterPopup
        open={popupOpen}
        anchorEl={anchorRef.current}
        onClose={() => setPopupOpen(false)}
        course={course}
        candidateCourseListingResponse={candidateCourseListingResponse}
        onCourseChange={setCourse}
        title={'Filter Candidates'}
        subtitle={'Use the filters to refine the list.'}
        onReset={() => {
          setCourse([]);
          fetchCandidates([]);
        }}
        onApply={() => {
          fetchCandidates();
        }}
        showStatusData={false}
      />
    </Box>
  );
};
export default AdmissionCancellation;
