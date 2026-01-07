import {
  Box,
  Typography,
  Stack,
  TextField,
  MenuItem,
  Button,
  Tooltip,
} from '@mui/material';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import TitleHeader from '../../../components/component/header/TitleHeader';
import TableWrapper from '../../../components/atom/table/TableWrapper';
import CustomButton from '../../../components/atom/button/CustomButton';
import { useEffect, useState, useCallback, useMemo, useRef } from 'react';
import { getStatusStyle } from '../../../components/atom/statusColor/StatusColor';
import CustomSnackbar from '../../../components/toaster/ToastMessage';
import { roService } from '../../../services/ro/roService';
import { useNavigate, useParams } from 'react-router-dom';
import WrapperModal from '../../../components/modal/WrapperModal';
import toast from 'react-hot-toast';
import FullScreenLoader from '../../../components/loader/FullScreenLoader';
import { instituteService } from '../../../services/institute/instituteService';
import { getUserdetails } from '../../../utils/userUtils/userUtils';
import VerificationLinks from '../../../components/verificationLinks/VerificationLink';
import {
  FilterIcon,
  SearchPaymentIcon,
} from '../../../assets/Sidebar/SidebarIcon';
import MultiSelectDropdown from '../../../components/atom/dropDown/MultiSelectDropdown';
import { sosService } from '../../../services/so/soService';
import FilterPopup from '../../../components/Popup/FilterPopup';
import DownloadIconFormatSelect from '../../../components/atom/downloadButton/DownloadIconFormat';
import { DiscrepancyStyle } from '../../../components/atom/statusColor/DiscrepancyStyle';
import DiscrepancyModal from '../../../components/modal/DiscrepancyModal';

interface AcademicYearOption {
  id: string;
  label: string;
}

const CandidateVerificationDetails = () => {
  const navigate = useNavigate();
  const [modelOpen, setModalOpen] = useState(false);
  const [replicateSOModal, setReplicateSOModal] = useState(false);
  const [submitModal, setSubmitModal] = useState(false);
  const [submitsModal, setSubmitsModal] = useState(false);
  const [submit, setSubmit] = useState(false);
  const [rejectionModalOpen, setRejectionModalOpen] = useState(false);
  // const [selectedReason, setSelectedReason] = useState('');
  const [typeError, setTypeError] = useState(false);
  const [natureError, setNatureError] = useState(false);
  const [additionalComments, setAdditionalComments] = useState('');
  const [selectedYear, setSelectedYear] = useState<string[]>([]);
  const [selectedFormat, setSelectedFormat] = useState<string>('');
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [selectedData, setSelectedData] = useState<
    { instituteId: string; courseId: string; candidateId: string }[]
  >([]);
  const [forceUpdate, setForceUpdate] = useState(false);
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState(search);
  const [selectedType, setSelectedType] = useState('');
  const [dataOptions, setDataOptions] = useState('');
  const [selectedTypeData, setSelectedTypeData] = useState([]);
  const [rejectModal, setRejectModal] = useState(false);
  const [popupOpen, setPopupOpen] = useState(false);
  const anchorRef = useRef<HTMLButtonElement | null>(null);
  const [status, setStatus] = useState('');
  // const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [course, setCourse]: any = useState('');
  const [discrepancyModal, setDiscrepancyModal] = useState(false);
  const [selectedDiscrepancies, setSelectedDiscrepancies] = useState([]);
  const [selectedCandidateInfo, setSelectedCandidateInfo] = useState('');

  const {
    academicDetailsResponse,
    downloadFormatResponse,
    getDownloadFormatApi,
    downloadFormatLoading,
    courseStatusListingResponse,
    courseStatusListingApi,
  } = instituteService();

  const { instituteId, courseId } = useParams();
  const {
    candidateDetailsApi,
    candidateDetailsApiResponse,
    candidateDetailsApiLoading,
    candidateActionApi,
    candidateActionLoading,
    RoRejectionListApi,
    RoRejectionListResponse,
    RoGetNatureListApi,
    replicateCandidateActionApi,
    submitToDirectorApi,
    submitToDirectorLoading,
    getROCourseListingApi,
    getROCourseListingResponse,
    downloadCandidatesApi,
  } = roService();

  const { getVerificationResponse, getVerificationLoading } = sosService();

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
  };

  const handlePageSizeChange = (newPageSize: number) => {
    setPageSize(newPageSize);
  };

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(search);
    }, 1000);

    return () => {
      clearTimeout(handler);
    };
  }, [search]);

  const resetModalFields = () => {
    setSelectedType('');
    setDataOptions('');
    setAdditionalComments('');
    setSelectedTypeData([]);
    setReplicateSOModal(false);
  };

  useEffect(() => {
    if (selectedType) {
      RoGetNatureListApi(selectedType).then((res: any) => {
        if (res?.data) {
          setSelectedTypeData(res?.data);
        }
      });
    }
  }, [selectedType]);

  const memoizedCandidateDetailsApi = useCallback(
    (params: any) => candidateDetailsApi(params),
    [candidateDetailsApi]
  );

  const memoizedCandidateApprovalApi = useCallback(
    (params: any) => candidateActionApi(params),
    [candidateActionApi]
  );

  const showToast = useCallback(
    (message: string, type: 'success' | 'error' = 'success') => {
      toast[type](message);
    },
    []
  );

  const resetForm = useCallback(() => {
    setAdditionalComments('');
    setSelectedData([]);
  }, []);

  const updateCandidateDetails = useCallback(async () => {
    await memoizedCandidateDetailsApi({
      instituteId,
      courseId,
      selectedYear,
      debouncedSearch,
      page,
      pageSize,
    });
    setForceUpdate((prev) => !prev);
  }, [
    instituteId,
    courseId,
    memoizedCandidateDetailsApi,
    debouncedSearch,
    selectedYear,
    page,
    pageSize,
  ]);

  const handleYearChange = (e: any) => {
    setSelectedYear(e.target.value);
  };

  const handleDownload = async (format: string) => {
    if (!format) {
      toast.error('Please select a format');
      return;
    }

    try {
      const res = await downloadCandidatesApi({
        academicYearIds: selectedYear,
        pageSize: Number.MAX_SAFE_INTEGER,
        courseId,
        instituteId,
        page,
        search,
        academicYearId: selectedYear,
        recommendedStatus: status || 'All',
        courseNames: course || 'All',
        format: format,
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

      setSelectedFormat('');
    } catch (error: any) {
      console.log(error?.message);
    }
  };

  const handleCandidateSubmission = useCallback(async () => {
    try {
      const allCandidateIds =
        candidateDetailsApiResponse?.candidates?.map(
          (candidate: any) => candidate.candidateId
        ) || [];

      if (allCandidateIds?.length === 0) {
        showToast('No candidates available to submit', 'error');
        return;
      }

      const payload = {
        submissionStatus: 'Submitted',
        candidates: allCandidateIds,
      };

      const response = await memoizedCandidateApprovalApi(payload);

      await updateCandidateDetails();
      resetForm();
      setSubmitModal(true);

      if (response?.status === 200) {
        toast.success(response?.message || 'Status updated successfully.');
        setSubmitModal(false);
      }
    } catch (error: any) {
      showToast(
        `An error occurred while submitting candidates: ${
          error?.message || ''
        }`,
        'error'
      );
    }
  }, [
    candidateDetailsApiResponse?.candidates,
    memoizedCandidateApprovalApi,
    updateCandidateDetails,
    resetForm,
    showToast,
  ]);

  const handleSubmit = useCallback(async () => {
    await handleCandidateSubmission();
  }, [handleCandidateSubmission]);

  const handleSelectionChange = useCallback(
    (selectedRows: Record<string, boolean>) => {
      const selectedIndexes = Object.keys(selectedRows)?.map(Number);
      const selected = selectedIndexes?.map((index) => {
        const row = candidateDetailsApiResponse?.candidates[index];
        return {
          instituteId: row.instituteId,
          courseId: row.courseId,
          candidateId: row.candidateId,
        };
      });

      setSelectedData(selected);
    },
    [candidateDetailsApiResponse]
  );

  const yearOptions = useMemo(() => {
    if (!Array.isArray(academicDetailsResponse)) return [];
    return academicDetailsResponse.map((year: any) => ({
      id: year.id.toString(),
      label: year.academic_year || year.stream_name || year.course_name || '',
    }));
  }, [academicDetailsResponse]) as AcademicYearOption[];

  const downloadOption = downloadFormatResponse || [];

  useEffect(() => {
    if (!selectedYear || selectedYear.length === 0) return;

    if (instituteId && courseId) {
      candidateDetailsApi({
        courseId,
        instituteId,
        page,
        pageSize,
        search: debouncedSearch || '',
        academicYearId: selectedYear,
        courseNames: course || 'All',
        recommendedStatus: status || 'All',
      });
    }
  }, [courseId, instituteId, page, pageSize, debouncedSearch, selectedYear]);

  useEffect(() => {
    courseStatusListingApi();
    getROCourseListingApi();
  }, []);

  const handleApplyFilter = () => {
    candidateDetailsApi({
      courseId,
      instituteId,
      page,
      pageSize,
      search: debouncedSearch ? debouncedSearch : '',
      academicYearId: selectedYear,
      courseNames: course || 'All',
      recommendedStatus: status || 'All',
    });
  };
  const handleResetFilter = () => {
    candidateDetailsApi({
      courseId,
      instituteId,
      course: '',
      page,
      pageSize,
      search: debouncedSearch ? debouncedSearch : '',
      academicYearId: selectedYear,
      courseNames: course || 'All',
      recommendedStatus: 'All',
    });
  };

  useEffect(() => {
    getDownloadFormatApi();
    const { roleId } = getUserdetails();
    RoRejectionListApi({ id: roleId?.id });
  }, []);

  const columns = [
    {
      accessorKey: 'candidateIdentifier',
      header: 'Candidate ID',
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
      accessorKey: 'name',
      header: 'Candidate Name',
      enableColumnActions: false,
      cell: ({ row }: any) => row.original.candidates?.candidateName ?? '-',
    },
    {
      accessorKey: 'courseName',
      header: 'Course Name',
      enableColumnActions: false,
      cell: ({ row }: any) => row.original.candidates?.courseName ?? '-',
    },
    {
      accessorKey: 'departmentName',
      header: 'Department',
      enableColumnActions: false,
      cell: ({ row }: any) => row.original.candidates?.departmentName ?? '-',
    },
    {
      accessorKey: 'soStatus',
      header: 'SO Status',
      Cell: ({ cell }: any) => (
        <div style={getStatusStyle(cell.getValue())}>{cell.getValue()}</div>
      ),
    },

    {
      accessorKey: 'roStatus',
      header: 'RO Status',
      Cell: ({ cell }: any) => {
        const value = cell.getValue?.();
        const displayValue = value || '-';
        return <div style={getStatusStyle(value)}>{displayValue}</div>;
      },
    },
    {
      accessorKey: 'discrepancy',
      header: 'Discrepancy Type',
      size: 220,
      enableColumnActions: false,
      Cell: ({ row }: any) => {
        const discrepancies = row.original.roDiscrepancies || [];
        const handleDiscrepancyClick = (e: any) => {
          e.stopPropagation();
          if (discrepancies.length === 0) return;
          setSelectedDiscrepancies(discrepancies);
          setSelectedCandidateInfo(
            `${row.original.candidateIdentifier}  | ${row.original.name} | ${row.original.courseName}`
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
        const discrepancies = row.original.roDiscrepancies || [];
        const handleDiscrepancyClick = (e: any) => {
          e.stopPropagation();
          if (discrepancies.length === 0) return;
          setSelectedDiscrepancies(discrepancies);
          setSelectedCandidateInfo(
            `${row.original.candidateIdentifier} | ${row.original.name} | ${row.original.courseName}`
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

  const handleSuccessPayment = async () => {
    const candidateIds = selectedData?.map((c) => c.candidateId);

    const payload = {
      candidateIds: candidateIds,
      candidateRecommendation: 'Recommended',
    };

    await candidateActionApi(payload)
      .then((res: any) => {
        if (res?.status === 200) {
          handleResetFilter();
          setForceUpdate(!forceUpdate);
          setModalOpen(false);
          toast.success(res?.message);
          resetForm();
          setAdditionalComments('');
          // setSelectedReason('');
          // setSelectedIds([]);
        }
      })
      .catch((error: any) => {
        console.log(error);
      });
  };

  const handleReplicateAsPerSO = async () => {
    const candidateIds = selectedData?.map((c) => c.candidateId);

    const payload = {
      candidateIds: candidateIds,
    };

    await replicateCandidateActionApi(payload)
      .then((res: any) => {
        if (res?.status === 200) {
          handleResetFilter();
          setForceUpdate(!forceUpdate);
          setModalOpen(false);
          toast.success(res?.message);
          setAdditionalComments('');
          // setSelectedReason('');
          // setSelectedIds([]);
          setSelectedData([]);
          resetModalFields();
        }
      })
      .catch((error: any) => {
        console.log(error);
      });
  };

  const handleModalClose = async () => {
    let hasError = false;

    if (!selectedType) {
      setTypeError(true);
      hasError = true;
    }

    if (!dataOptions) {
      setNatureError(true);
      hasError = true;
    }

    if (hasError) return;

    const candidateIds = selectedData?.map((c) => c.candidateId);

    const payload = {
      candidateIds: candidateIds,
      candidateRecommendation: 'Not Recommended',
      discrepancyId: dataOptions,
      additionalComment: additionalComments,
    };
    const res = await candidateActionApi(payload);

    if (res?.status === 200) {
      candidateDetailsApi({
        courseId,
        instituteId,
        page,
        pageSize,
        search: debouncedSearch ? debouncedSearch : '',
        academicYearId: selectedYear,
        courseNames: course || 'All',
        recommendedStatus: status || 'All',
      });
      setForceUpdate(!forceUpdate);
      setRejectModal(false);
      toast.success(res?.message);
      setAdditionalComments('');
      setSelectedData([]);
      // setSelectedReason('');
      // setSelectedIds([]);
      setDataOptions('');
      setSelectedType('');
      setSelectedTypeData([]);
      setRejectModal(false);
      setRejectionModalOpen(false);
    } else {
      setAdditionalComments('');
      // setSelectedReason('');
      setSelectedData([]);
      setDataOptions('');
      setSelectedType('');
      setSelectedTypeData([]);
      setRejectModal(false);
      setRejectionModalOpen(false);
    }
  };
  const handleSubmitToDirector = async () => {
    const res = await submitToDirectorApi();
    if (res?.status === 200) {
      candidateDetailsApi({
        courseId,
        instituteId,
        page,
        pageSize,
        search: debouncedSearch ? debouncedSearch : '',
        academicYearId: selectedYear,
        recommendedStatus: status || 'All',
        courseNames: course || 'All',
      });
      setForceUpdate(!forceUpdate);
      setRejectModal(false);
      resetForm();
      toast.success(res?.message);
      setAdditionalComments('');
      // setSelectedReason('');
      setSelectedData([]);
      setDataOptions('');
      setSelectedType('');
      setSelectedTypeData([]);
      setRejectModal(false);
      setRejectionModalOpen(false);
      setSubmitsModal(false);
    } else {
      setAdditionalComments('');
      // setSelectedReason('');
      setSelectedData([]);
      setDataOptions('');
      setSelectedType('');
      setSelectedTypeData([]);
      setRejectModal(false);
      setRejectionModalOpen(false);
      setSubmitsModal(false);
    }
  };
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        width: '100%',
      }}
    >
      {(candidateDetailsApiLoading ||
        getVerificationLoading ||
        downloadFormatLoading ||
        submitToDirectorLoading ||
        candidateActionLoading) && <FullScreenLoader />}

      <TitleHeader
        breadcrumbData={[
          { title: 'Dashboard', link: '/' },
          { title: 'Candidate Verification', link: '/candidate-verification' },
          { title: 'Institute Candidates', link: '#' },
        ]}
        title="Institute Candidates"
        subtitle="Verification process will start only after 100% candidates are verified"
        showYearOption={false}
        showBtn={false}
        showBackButton={true}
        onBackClick={() => navigate('/candidate-verification')}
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
        <Box sx={{ mb: { xs: 1, md: 0 }, flex: 1 }}>
          <Typography
            sx={{
              fontWeight: '600',
              fontSize: '18px',
              textAlign: 'left',
            }}
          >
            {candidateDetailsApiResponse.instituteName || 'Institute Not Found'}
          </Typography>
          <Typography
            sx={{
              fontWeight: '400',
              fontSize: '14px',
              textAlign: 'left',
              color: '#666666',
            }}
          >
            {candidateDetailsApiResponse?.total
              ? `${
                  candidateDetailsApiResponse?.yetToBeVerifiedCount || 0
                } out of ${
                  candidateDetailsApiResponse?.total
                } candidates are yet to be verified`
              : 'No candidates'}
          </Typography>
        </Box>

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
              disabled={candidateDetailsApiResponse?.total === 0}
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
      <FilterPopup
        open={popupOpen}
        anchorEl={anchorRef.current}
        onClose={() => setPopupOpen(false)}
        course={course}
        status={status}
        onCourseChange={setCourse}
        onStatusChange={setStatus}
        candidateCourseListingResponse={getROCourseListingResponse}
        courseStatusListingResponse={courseStatusListingResponse}
        onReset={async () => {
          await handleResetFilter();
          setCourse('');
          setStatus('');
        }}
        onApply={() => {
          handleApplyFilter();
        }}
      />
      <TableWrapper
        key={forceUpdate ? 'force-update' : 'normal'}
        columns={columns}
        data={candidateDetailsApiResponse?.candidates}
        enableRowSelection={true}
        onRowSelectionChange={handleSelectionChange}
        page={page}
        pageSize={pageSize}
        setPage={setPage}
        setPageSize={setPageSize}
        handlePageChange={handlePageChange}
        handleRowChange={handlePageSizeChange}
        totalCount={candidateDetailsApiResponse?.total || 0}
        muiTableBodyRowProps={({ row }: any) => ({
          onClick: row?.original?.isCancelled
            ? undefined
            : () => {
                navigate(
                  `/candidate-verification/institute-details-ro/candidate-details-ro/${row.original.candidateId}`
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
        {selectedData?.length > 0 && (
          <Box>
            <CustomButton
              name="Replicate as per SO"
              variant="text"
              sx={{
                color: '#3F41D1',
                backgroundColor: 'transparent',
                border: '1px solid #3F41D1',
                borderRadius: '8px',
                padding: '11px 24px',
                fontSize: '14px',
                fontWeight: '600',
                textTransform: 'none',
                height: '40px',
              }}
              action={() => {
                setReplicateSOModal(true);
              }}
              disabled={selectedData?.length === 0}
            />
          </Box>
        )}

        {selectedData?.length > 0 && (
          <Box>
            <CustomButton
              name="Recommended"
              action={() => setModalOpen(true)}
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

        {selectedData?.length > 0 && (
          <Box>
            <CustomButton
              name="Not Recommended"
              variant="text"
              action={() => setRejectionModalOpen(true)}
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

        {selectedData?.length === 0 && (
          <Box>
            <CustomButton
              name="Submit to Director"
              variant="text"
              disabled={
                candidateDetailsApiResponse?.isApplicableToSendForDirector ===
                false
              }
              sx={{
                color: '#FFFFFF',
                backgroundColor:
                  candidateDetailsApiResponse?.isApplicableToSendForDirector ===
                  false
                    ? '#A3A3A3'
                    : '#4CAF50',
                borderRadius: '8px',
                padding: '11px 24px',
                fontSize: '14px',
                fontWeight: '600',
                textTransform: 'none',
                height: '40px',
              }}
              action={() => setSubmitsModal(true)}
            />
          </Box>
        )}
      </Box>

      <VerificationLinks links={getVerificationResponse} />

      <CustomSnackbar
        open={submit}
        onClose={() => setSubmit(false)}
        messageTitle="Submission Successful"
        messageSubtitle="List has been submitted to the concerned Director."
      />

      <WrapperModal
        open={rejectModal}
        onClose={() => {
          setRejectModal(false);
          resetModalFields();
          setTypeError(false);
          setNatureError(false);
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
            setTypeError(false);
          }}
          error={typeError}
          helperText={typeError ? 'Discrepancy Type is required' : ''}
        >
          {Array.isArray(RoRejectionListResponse) &&
            RoRejectionListResponse?.map((ele) => (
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
            setNatureError(false);
          }}
          error={natureError}
          helperText={natureError ? 'Nature of Discrepancy is required' : ''}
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

      <WrapperModal
        open={modelOpen}
        onClose={() => setModalOpen(false)}
        title="Recommend Candidate"
        subtitle={
          selectedData?.length > 0
            ? `Are you sure you want to recommend the following ${selectedData?.length} candidate(s)?`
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
                action={() => setModalOpen(false)}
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
        open={submitModal}
        onClose={() => setSubmitModal(false)}
        title="Are you sure?"
        subtitle="This action will be applied to all drafted candidates and cannot be undone."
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
                onClick={() => setSubmitModal(false)}
              >
                Cancel
              </Button>
            </Box>
            <Box>
              <CustomButton
                name="  Yes, Proceed"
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
                action={handleSubmit}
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

      <WrapperModal
        open={replicateSOModal}
        onClose={() => setReplicateSOModal(false)}
        title="Replicate As Per SO"
        subtitle={
          selectedData?.length > 0
            ? `Are you sure you want to recommend the following ${selectedData?.length} candidate(s) replicate as per SO ?`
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
                action={() => setReplicateSOModal(false)}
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
                action={handleReplicateAsPerSO}
              />
            </Box>
          </Box>
        </Box>
      </WrapperModal>

      <WrapperModal
        open={submitsModal}
        onClose={() => setSubmitsModal(false)}
        title="Submit To Director"
        subtitle="Are you sure you want to submit to director?"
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
                action={() => setSubmitsModal(false)}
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
                action={handleSubmitToDirector}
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

export default CandidateVerificationDetails;
