// so institue candidates
import {
  Box,
  Typography,
  Button,
  TextField,
  MenuItem,
  Stack,
  Tooltip,
} from '@mui/material';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import { useEffect, useMemo, useRef, useState } from 'react';
import TableWrapper from '../../../components/atom/table/TableWrapper';
import CustomButton from '../../../components/atom/button/CustomButton';
import WrapperModal from '../../../components/modal/WrapperModal';
import VerificationLinks from '../../../components/verificationLinks/VerificationLink';
import { sosService } from '../../../services/so/soService';
import { useNavigate, useParams } from 'react-router-dom';
import { getUserdetails } from '../../../utils/userUtils/userUtils';
import {
  FilterIcon,
  SearchPaymentIcon,
} from '../../../assets/Sidebar/SidebarIcon';
import FilterPopup from '../../../components/Popup/FilterPopup';
import { instituteService } from '../../../services/institute/instituteService';
import FullScreenLoader from '../../../components/loader/FullScreenLoader';
import toast from 'react-hot-toast';
import TitleHeader from '../../../components/component/header/TitleHeader';
import MultiSelectDropdown from '../../../components/atom/dropDown/MultiSelectDropdown';
import { getStatusStyle } from '../../../components/atom/statusColor/StatusColor';
import DownloadIconFormatSelect from '../../../components/atom/downloadButton/DownloadIconFormat';
import { DiscrepancyStyle } from '../../../components/atom/statusColor/DiscrepancyStyle';
import DiscrepancyModal from '../../../components/modal/DiscrepancyModal';

interface AcademicYearOption {
  id: string;
  label: string;
}

const InstituteDetails = () => {
  const navigate = useNavigate();

  const { courseId, instituteId } = useParams();

  const [forceUpdate, setForceUpdate] = useState(false);
  const [course, setCourse]: any = useState('');
  const [status, setStatus] = useState('');

  const [popupOpen, setPopupOpen] = useState(false);
  const anchorRef = useRef<HTMLButtonElement | null>(null);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [rejectModal, setRejectModal] = useState(false);

  const [additionalComments, setAdditionalComments] = useState('');
  const [recModalOpen, setRecModalOpen] = useState(false);
  const [roModalOpen, setRoModalOpen] = useState(false);
  const [notRecModalOpen, setNotRecModalOpen] = useState(false);
  const [rejectionModalOpen, setRejectionModalOpen] = useState(false);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [selectedTypeData, setSelectedTypeData] = useState([]);
  const [dataOptions, setDataOptions] = useState('');
  const [selectedType, setSelectedType] = useState('');

  const [selectedYear, setSelectedYear] = useState<string[]>([]);
  const [selectedTypeError, setSelectedTypeError] = useState(false);
  const [dataOptionsError, setDataOptionsError] = useState(false);
  const [search, setSearch] = useState('');
  const [selectedFormat, setSelectedFormat] = useState('');
  const [discrepancyModal, setDiscrepancyModal] = useState(false);
  const [selectedDiscrepancies, setSelectedDiscrepancies] = useState([]);
  const [selectedCandidateInfo, setSelectedCandidateInfo] = useState('');
  const {
    courseStatusListingResponse,
    RejectionListApi,
    candidateRejectionListResponse,
    courseStatusListingApi,
    GetNatureListApi,
  } = instituteService();

  const { soId } = getUserdetails();

  const {
    getSOCandidateDetailsApi,
    candidateValidationListByIdResponse,
    candidateValidationListByIdLoading,
    getVerificationApi,
    getVerificationResponse,
    getSOCourseListingApi,
    getSOCourseListingResponse,
    submitCandidateActionsApi,
    candidateActionLoading,
    roSubmitApi,
    roSubmitApiLoading,
    instituteReportDownloadApi,
  } = sosService();

  const {
    downloadFormatResponse,
    getDownloadFormatApi,
    downloadFormatLoading,
    academicDetailsResponse,
  } = instituteService();

  const downloadOption = downloadFormatResponse || [];

  useEffect(() => {
    if (selectedType) {
      GetNatureListApi(selectedType).then((res: any) => {
        if (res?.data) {
          setSelectedTypeData(res?.data);
        }
      });
    }
  }, [selectedType]);

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
  };

  const handlePageSizeChange = (newPageSize: number) => {
    setPageSize(newPageSize);
  };

  const handleDownload = async (format: string) => {
    if (!format) {
      toast.error('Please select a format');
      return;
    }

    try {
      const res = await instituteReportDownloadApi({
        courseId: courseId,
        instituteId: instituteId,
        academicYearIds: selectedYear,
        page,
        pageSize: Number.MAX_SAFE_INTEGER,
        format: format,
        search,
      });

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
    getVerificationApi();
    RejectionListApi();
    getSOCourseListingApi({ id: soId?.id });
    courseStatusListingApi();
  }, []);

  const handleSelectionChange = (selectedRows: Record<string, boolean>) => {
    const ids = Object.keys(selectedRows)
      ?.map((key) => {
        const index = parseInt(key);
        const candidate =
          candidateValidationListByIdResponse?.candidates?.[index];

        // Only include if isApplicableForAction is true
        return candidate?.isApplicableForAction
          ? candidate?.candidate_id
          : null;
      })
      ?.filter(Boolean); // removes null/undefined

    setSelectedIds(ids);
  };

  const handleCancel = () => {
    setRecModalOpen(false);
  };

  const handleSuccessPayment = async () => {
    const payload = {
      candidateIds: selectedIds,
      candidateRecommendation: 'Recommended',
    };

    await submitCandidateActionsApi(payload)
      .then((res: any) => {
        if (res?.status === 200) {
          handleResetFilter();
          setForceUpdate(!forceUpdate);
          setRecModalOpen(false);
          toast.success(res?.message);
          setAdditionalComments('');
          setSelectedIds([]);
        }
      })
      .catch((error: any) => {
        console.log(error);
      });
  };

  const handleRoSubmit = async () => {
    const res = await roSubmitApi();

    if (res?.status === 200) {
      await getSOCandidateDetailsApi({
        courseId: courseId,
        instituteId: instituteId,
        approvalStatus: '',
        page,
        pageSize,
      });
      setForceUpdate(!forceUpdate);
      setRoModalOpen(false);
      toast.success(res?.message);
      setAdditionalComments('');
      setSelectedIds([]);
    }
  };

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

  const enrichedCandidates =
    candidateValidationListByIdResponse?.candidates?.map((candidate: any) => ({
      ...candidate,
      candidateValidationListByIdResponse,
    }));

  const handleModalClose = async () => {
    const isTypeValid = !!selectedType;
    const isNatureValid = !!dataOptions;

    setSelectedTypeError(!isTypeValid);
    setDataOptionsError(!isNatureValid);

    if (isTypeValid && isNatureValid) {
      const payload = {
        candidateIds: selectedIds,
        candidateRecommendation: 'Not Recommended',
        discrepancyId: dataOptions,
        additionalComment: additionalComments,
      };
      const res = await submitCandidateActionsApi(payload);

      if (res?.status === 200) {
        await getSOCandidateDetailsApi({
          courseId: courseId,
          instituteId: instituteId,
          approvalStatus: '',
          page,
          pageSize,
        });
        setForceUpdate(!forceUpdate);
        setRejectModal(false);

        toast.success(res?.message);
        setAdditionalComments('');

        setSelectedIds([]);
        setDataOptions('');
        setSelectedType('');
        setSelectedTypeData([]);
        setNotRecModalOpen(false);
      } else {
        console.log(res?.message);
      }
      setRejectModal(false);
      resetModalFields();
    }
  };

  const instituteData = candidateValidationListByIdResponse;

  const handleResetFilter = () => {
    setCourse('');
    setStatus('');
    getSOCandidateDetailsApi({
      instituteId: instituteId,
      courseId: courseId,
      approvalStatus: '',
      page,
      pageSize,
    });
  };

  const handleApplyFilter = () => {
    getSOCandidateDetailsApi({
      instituteId: instituteId,
      courseId: courseId,
      // approvalStatus: status,
      page,
      pageSize,
      search: debouncedSearch ? debouncedSearch : '',
      academicYearId: selectedYear,
      courseNames: course,
      recommendedStatus: status,
    });
  };

  const columns = [
    {
      accessorKey: 'candidate_reference_id',
      header: 'Candidate ID',
      sortingFn: 'candidateIdNumeric',
      enableColumnActions: false,
      Cell: ({ cell, row }: { cell: any; row: any }) => {
        const candidateId = cell.getValue() as string;
        const rowData = row.original as any;

        if (rowData.isCancelled) {
          return (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
              <span>{candidateId}</span>
              <Tooltip
                title={
                  <Box
                    sx={{
                      p: 1,
                      backgroundColor: 'white',
                      color: 'black',
                      fontSize: '14px',
                      lineHeight: 1.5,
                    }}
                  >
                    <div>
                      <strong>Cancellation Reason:</strong>{' '}
                      {rowData.cancellationReason || 'N/A'}
                    </div>
                    <div>
                      <strong>Additional Comment:</strong>{' '}
                      {rowData.additionalCancellationComment || 'N/A'}
                    </div>
                    <div>
                      <strong>Cancellation Date:</strong>{' '}
                      {rowData.cancellationDate
                        ? new Date(rowData.cancellationDate)
                            .toLocaleDateString('en-GB')
                            .replace(/\//g, '-')
                        : 'N/A'}
                    </div>
                  </Box>
                }
                arrow
                componentsProps={{
                  tooltip: {
                    sx: {
                      bgcolor: 'white',
                      color: 'black',
                      border: '1px solid #ccc',
                      boxShadow: 2,
                      fontSize: '14px',
                    },
                  },
                  arrow: {
                    sx: {
                      color: 'white',
                      '&::before': {
                        border: '1px solid #ccc',
                      },
                    },
                  },
                }}
              >
                <InfoOutlinedIcon sx={{ fontSize: 16, color: '#666' }} />
              </Tooltip>
            </Box>
          );
        }
        return candidateId;
      },
    },
    {
      accessorKey: 'candidate_name',
      header: 'Candidate Name',
      enableColumnActions: false,
      cell: ({ row }: any) => row.original.candidates?.candidateName ?? '-',
    },
    {
      accessorKey: 'course_name',
      header: 'Course Name',
      enableColumnActions: false,
      cell: ({ row }: any) => row.original.candidates?.courseName ?? '-',
    },
    {
      accessorKey: 'department_name',
      header: 'Department',
      enableColumnActions: false,
      cell: ({ row }: any) => row.original.candidates?.departmentName ?? '-',
    },

    {
      accessorKey: 'soRecommendedStatus',
      header: 'So Status',
      Cell: ({ cell }: { cell: any }) => (
        <div style={getStatusStyle(cell.getValue())}>{cell.getValue()}</div>
      ),
    },
    {
      accessorKey: 'discrepancy',
      header: 'Discrepancy Type',
      size: 220,
      enableColumnActions: false,
      Cell: ({ row }: any) => {
        const discrepancies = row.original.soDiscrepancies || [];
        const handleDiscrepancyClick = (e: any) => {
          e.stopPropagation();
          if (discrepancies.length === 0) return;
          setSelectedDiscrepancies(discrepancies);
          setSelectedCandidateInfo(
            `${row.original.candidate_reference_id}  | ${row.original.candidate_name} | ${row.original.course_name}`
          );
          setDiscrepancyModal(true);
        };

        return (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              cursor: 'pointer',
            }}
            onClick={handleDiscrepancyClick}
          >
            {discrepancies.length > 0 ? (
              <>
                <span style={DiscrepancyStyle('Discrepancy Type')}>
                  {discrepancies[0].type}
                </span>
                {discrepancies.length > 1 && (
                  <span
                    style={{
                      backgroundColor: '#F0F0F0',
                      color: '#666666',
                      padding: '2px 6px',
                      borderRadius: '12px',
                      fontSize: '12px',
                      fontWeight: '500',
                    }}
                  >
                    +{discrepancies.length - 1}
                  </span>
                )}
              </>
            ) : (
              '-'
            )}
          </div>
        );
      },
    },
    {
      accessorKey: 'natureOfDiscrepancy',
      header: 'Nature of Discrepancy',
      size: 250,
      enableColumnActions: false,
      Cell: ({ row }: any) => {
        const discrepancies = row.original.soDiscrepancies || [];
        const handleDiscrepancyClick = (e: any) => {
          e.stopPropagation();
          if (discrepancies.length === 0) return;
          setSelectedDiscrepancies(discrepancies);
          setSelectedCandidateInfo(
            `${row.original.candidate_reference_id} | ${row.original.candidate_name} | ${row.original.course_name}`
          );
          setDiscrepancyModal(true);
        };

        return (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              cursor: 'pointer',
            }}
            onClick={handleDiscrepancyClick}
          >
            {discrepancies.length > 0 ? (
              <>
                <span style={DiscrepancyStyle('Nature of Discrepancy')}>
                  {discrepancies[0].nature?.trim()}
                </span>
                {discrepancies.length > 1 && (
                  <span
                    style={{
                      backgroundColor: '#F0F0F0',
                      color: '#666666',
                      padding: '2px 6px',
                      borderRadius: '12px',
                      fontSize: '12px',
                      fontWeight: '500',
                    }}
                  >
                    +{discrepancies.length - 1}
                  </span>
                )}
              </>
            ) : (
              '-'
            )}
          </div>
        );
      },
    },
  ];

  const [debouncedSearch, setDebouncedSearch] = useState(search);

  useEffect(() => {
    if (selectedYear?.length > 0 && courseId && instituteId) {
      getSOCandidateDetailsApi({
        courseId,
        instituteId,
        approvalStatus: '',
        page,
        pageSize,
        search: debouncedSearch ? debouncedSearch : '',
        academicYearId: selectedYear,
        // courseNames: course || 'All',
        // recommendedStatus: status || 'All',
      });
    }
  }, [courseId, instituteId, page, pageSize, debouncedSearch, selectedYear]);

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
    getDownloadFormatApi();
  }, []);

  const resetModalFields = () => {
    setSelectedType('');
    setDataOptions('');
    setAdditionalComments('');
    setSelectedTypeData([]);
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
      {(candidateActionLoading ||
        candidateValidationListByIdLoading ||
        downloadFormatLoading ||
        roSubmitApiLoading) && <FullScreenLoader />}

      <TitleHeader
        breadcrumbData={[
          { title: 'Dashboard', link: '/' },
          { title: 'Candidate Verification', link: '/candidate-validation' },
          { title: 'Institute Candidates', link: '#' },
        ]}
        title="Institute Candidates"
        subtitle="Verification process will start only after 100% candidates are verified"
        showYearOption={false}
        showBtn={false}
        showBackButton={true}
        onBackClick={() => navigate('/candidate-validation')}
      />

      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          flexDirection: { xs: 'column', md: 'row' },
          width: '100%',
          background: '#ffffff',
          padding: '12px 16px',
          border: '1px solid #E4E7EC',
          borderTopLeftRadius: '8px',
          borderTopRightRadius: '8px',
          overflow: 'hidden',
          gap: 2,
          flexWrap: 'wrap',
        }}
      >
        {/* Left - Institute Info */}
        <Box sx={{ mb: { xs: 1, md: 0 }, flex: 1 }}>
          <Typography
            sx={{
              fontWeight: '600',
              fontSize: '18px',
              textAlign: 'left',
            }}
          >
            {instituteData.instituteName || 'Institute Not Found'}
          </Typography>
          <Typography
            sx={{
              fontWeight: '400',
              fontSize: '14px',
              textAlign: 'left',
              color: '#666666',
            }}
          >
            {/* {`Total ${instituteData.totalCandidates || '-'} Institute found`} */}
            {instituteData.totalCandidates
              ? `${instituteData.yetToBeVerifiedCount || 0} out of ${
                  instituteData.totalCandidates
                } candidates are yet to be verified`
              : 'No candidates'}
          </Typography>
        </Box>

        {/* Right - Button Group */}
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'flex-end',
            alignItems: 'center',
            textAlign: 'center',
            gap: 2,
            flex: 1,
          }}
        >
          <TextField
            placeholder="Search by candidate Name..."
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
              disabled={
                candidateValidationListByIdResponse?.candidateCount === 0
              }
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
        </Box>
      </Box>

      <TableWrapper
        key={forceUpdate ? 'force-update' : 'normal'}
        columns={columns}
        data={enrichedCandidates || []}
        enableRowSelection={true}
        onRowSelectionChange={handleSelectionChange}
        page={page}
        pageSize={pageSize}
        setPage={setPage}
        setPageSize={setPageSize}
        handlePageChange={handlePageChange}
        handleRowChange={handlePageSizeChange}
        totalCount={candidateValidationListByIdResponse?.totalCandidates || 0}
        muiTableBodyRowProps={({ row }: any) => ({
          onClick: row?.original?.isCancelled
            ? undefined
            : () => {
                navigate(
                  `/candidate-validation/institute-details-so/candidate-details-so/${row.original.candidate_id}`
                );
              },
          sx: {
            cursor: row?.original?.isCancelled ? 'default' : 'pointer',
            backgroundColor: row?.original?.isCancelled ? '#f5f5f5' : 'inherit',
            opacity: row?.original?.isCancelled ? 0.5 : 1,
            '&:hover': {
              backgroundColor: row?.original?.isCancelled
                ? '#f5f5f5'
                : '#f5f5f5',
            },
          },
        })}
      />

      <Box
        sx={{
          display: 'flex',
          justifyContent: 'flex-end',
          width: '100%',
          gap: 2,
        }}
      >
        {selectedIds?.length > 0 && (
          <Box>
            <CustomButton
              name="Recommended"
              action={() => setRecModalOpen(true)}
              // disabled={!finalSubmission}
              variant="text"
              sx={{
                color: '#FFFFFF',
                backgroundColor: '#099956',
                borderRadius: '8px',
                padding: '0 24px',
                height: '40px',
                fontSize: '14px',
                fontWeight: '500',
                textTransform: 'none',
              }}
            />
          </Box>
        )}
        {selectedIds?.length > 0 && (
          <Box>
            <CustomButton
              name="Not Recommended"
              variant="text"
              // disabled={!submitStatus}
              // action={() => setNotRecModalOpen(true)}
              action={() => {
                setRejectionModalOpen(true);
              }}
              sx={{
                color: '#FFFFFF',
                backgroundColor: '#F04438',
                borderRadius: '8px',
                padding: '0 24px',
                height: '40px',
                fontSize: '14px',
                fontWeight: '500',
                textTransform: 'none',
              }}
            />
          </Box>
        )}

        {selectedIds?.length === 0 && (
          <Box>
            <CustomButton
              name="Submit to RO"
              variant="text"
              disabled={
                candidateValidationListByIdResponse.isApplicableForSubmitTORO ==
                false
              }
              sx={{
                color: '#FFFFFF',
                backgroundColor:
                  candidateValidationListByIdResponse.isApplicableForSubmitTORO
                    ? '#E697AB'
                    : '#A3A3A3',
                borderRadius: '8px',
                padding: '11px 24px',
                fontSize: '14px',
                fontWeight: '600',
                textTransform: 'none',
                height: '40px',
              }}
              action={() => setRoModalOpen(true)}
            />
          </Box>
        )}
      </Box>

      <WrapperModal
        open={rejectModal}
        onClose={() => {
          setRejectModal(false);
          resetModalFields();
          setSelectedTypeError(false);
          setDataOptionsError(false);
        }}
        title="Reject Submission - Provide Reason"
      >
        <TextField
          select
          fullWidth
          label="Discrepancy Type"
          margin="normal"
          value={selectedType}
          onChange={(e) => {
            setSelectedType(e.target.value);
            setSelectedTypeError(false);
          }}
          error={selectedTypeError}
          helperText={
            selectedTypeError ? 'Please select a discrepancy type' : ''
          }
        >
          {Array.isArray(candidateRejectionListResponse) &&
            candidateRejectionListResponse?.map((ele) => (
              <MenuItem key={ele} value={ele}>
                {ele}
              </MenuItem>
            ))}
        </TextField>

        <TextField
          select
          fullWidth
          label="Nature Of Discrepancy"
          margin="normal"
          value={dataOptions}
          onChange={(e) => {
            setDataOptions(e.target.value);
            setDataOptionsError(false);
          }}
          error={dataOptionsError}
          helperText={
            dataOptionsError ? 'Please select nature of discrepancy' : ''
          }
        >
          {Array.isArray(selectedTypeData) &&
            selectedTypeData.map((ele: any) => (
              <MenuItem key={ele?.id} value={ele?.id}>
                {ele?.discrepancy_nature}
              </MenuItem>
            ))}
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

        <Box mt={2} textAlign="right">
          <Button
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
            onClick={handleModalClose}
          >
            Submit
          </Button>
        </Box>
      </WrapperModal>

      <VerificationLinks links={getVerificationResponse} />
      <FilterPopup
        open={popupOpen}
        anchorEl={anchorRef.current}
        onClose={() => setPopupOpen(false)}
        course={course}
        status={status}
        onCourseChange={setCourse}
        onStatusChange={setStatus}
        candidateCourseListingResponse={getSOCourseListingResponse}
        courseStatusListingResponse={courseStatusListingResponse}
        onReset={async () => {
          await handleResetFilter();
        }}
        onApply={() => {
          handleApplyFilter();
        }}
      />
      {/* // approval */}
      <WrapperModal
        open={recModalOpen}
        onClose={() => setRecModalOpen(false)}
        title="Recommend Candidate"
        subtitle={
          selectedIds?.length > 0
            ? `Are you sure you want to recommend the following ${selectedIds?.length} candidate(s)?`
            : 'No candidates selected.'
        }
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
              <CustomButton
                name="Cancel"
                variant="text"
                sx={{
                  backgroundColor: '#FFFFFF',
                  color: '#666666',
                  fontSize: '14px',
                  fontWeight: '500',
                  padding: '12px 24px',
                  border: '1px solid #666666',
                  borderRadius: '8px',
                  textTransform: 'none',
                }}
                action={handleCancel}
              />
            </Box>
            <Box>
              <CustomButton
                name="Confirm"
                variant="text"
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
                action={handleSuccessPayment}
              />
            </Box>
          </Box>
        </Box>
      </WrapperModal>

      <WrapperModal
        open={roModalOpen}
        onClose={() => setRoModalOpen(false)}
        title="Confirm Submission"
        subtitle="Do you want to proceed with this."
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
              <CustomButton
                name="Cancel"
                variant="text"
                sx={{
                  backgroundColor: '#FFFFFF',
                  color: '#666666',
                  fontSize: '14px',
                  fontWeight: '500',
                  padding: '12px 24px',
                  border: '1px solid #666666',
                  borderRadius: '8px',
                  textTransform: 'none',
                }}
                action={() => setRoModalOpen(false)}
              />
            </Box>
            <Box>
              <CustomButton
                name="Confirm"
                variant="text"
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
                action={handleRoSubmit}
              />
            </Box>
          </Box>
        </Box>
      </WrapperModal>

      {/* Submit Modal */}
      <WrapperModal
        open={notRecModalOpen}
        onClose={() => setNotRecModalOpen(false)}
        title="Non-Recommend Candidate"
        subtitle="Kindly submit your discrepancy against this candidate"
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
              <CustomButton
                name="Cancel"
                variant="text"
                sx={{
                  backgroundColor: '#FFFFFF',
                  color: '#666666',
                  fontSize: '14px',
                  fontWeight: '500',
                  padding: '12px 24px',
                  border: '1px solid #666666',
                  borderRadius: '8px',
                  textTransform: 'none',
                }}
                action={() => setNotRecModalOpen(false)}
              />
            </Box>
            <Box>
              <CustomButton
                name="Confirm"
                variant="text"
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
                  // handleSubmitData();
                  setRejectModal(true);
                }}
              />
            </Box>
          </Box>
        </Box>
      </WrapperModal>

      <WrapperModal
        open={rejectionModalOpen}
        onClose={() => setRejectionModalOpen(false)}
        title="Non-Recommend Candidate"
        subtitle="Kindly submit your discrepancy against this candidate"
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
              <CustomButton
                name="Cancel"
                variant="text"
                sx={{
                  backgroundColor: '#FFFFFF',
                  color: '#666666',
                  fontSize: '14px',
                  fontWeight: '500',
                  padding: '12px 24px',
                  border: '1px solid #666666',
                  borderRadius: '8px',
                  textTransform: 'none',
                }}
                action={() => setRejectionModalOpen(false)}
              />
            </Box>
            <Box>
              <CustomButton
                name="Confirm"
                variant="text"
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
                  // setRejectModal(true);
                  toast.error('At least one document must be rejected.');
                }}
              />
            </Box>
          </Box>
        </Box>
      </WrapperModal>

      <DiscrepancyModal
        open={discrepancyModal}
        onClose={() => setDiscrepancyModal(false)}
        candidateInfo={selectedCandidateInfo}
        discrepancies={selectedDiscrepancies}
      />
    </Box>
  );
};
export default InstituteDetails;
