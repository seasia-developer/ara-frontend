//spoc Candidate verification

import {
  Box,
  Typography,
  Stack,
  TextField,
  MenuItem,
  Button,
} from '@mui/material';
import TitleHeader from '../../../components/component/header/TitleHeader';
import TableWrapper from '../../../components/atom/table/TableWrapper';
import CustomButton from '../../../components/atom/button/CustomButton';
import { useEffect, useState, useCallback, useMemo, useRef } from 'react';
import { getStatusStyle } from '../../../components/atom/statusColor/StatusColor';
import CustomSnackbar from '../../../components/toaster/ToastMessage';
import { useLocation, useNavigate } from 'react-router-dom';
import WrapperModal from '../../../components/modal/WrapperModal';
import ConfirmationModal from '../../../components/modal/ConfirmationModal';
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
import { AraSpocService } from '../../../services/araSPOC/AraSpocService';
import { useBreadcrumbStore } from '../../../services/breadcrumbService';

interface AcademicYearOption {
  id: string;
  label: string;
}

const SpocCandidateVerification = () => {
  const navigate = useNavigate();
  const [modelOpen, setModalOpen] = useState(false);
  const [replicateSOModal, setReplicateSOModal] = useState(false);
  const [submitModal, setSubmitModal] = useState(false);
  const [submitsModal, setSubmitsModal] = useState(false);
  const [submit, setSubmit] = useState(false);
  const [rejectionModalOpen, setRejectionModalOpen] = useState(false);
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
  const [course, setCourse]: any = useState('');
  const [selectedDiscrepancies, setSelectedDiscrepancies] = useState([]);
  const [selectedCandidateInfo, setSelectedCandidateInfo] = useState('');
  const [discrepancyModal, setDiscrepancyModal] = useState(false);
  const { values } = useBreadcrumbStore();
  const {
    academicDetailsResponse,
    downloadFormatResponse,
    getDownloadFormatApi,
    downloadFormatLoading,
    // courseStatusListingResponse,
    courseStatusListingApi,
  } = instituteService();

  // const { instituteParamsId: instituteId, courseParamsId: courseId } =
  //   useParams();
  const location = useLocation();

  const [instituteId, setInstituteId] = useState('');
  const [departmentId, setDepartmentId] = useState('');

  useEffect(() => {
    // Check if we have data in location.state (first load)
    if (location.state && location.state.instituteId && location.state.departmentId) {
      const { instituteId: instId, departmentId: deptId } = location.state;
      setInstituteId(instId);
      setDepartmentId(deptId);
      
      // Save to sessionStorage for page refreshes
      sessionStorage.setItem('instituteId', instId);
      sessionStorage.setItem('departmentId', deptId);
    } else {
      // Check if we have data in sessionStorage (page refresh)
      const savedInstituteId = sessionStorage.getItem('instituteId');
      const savedDepartmentId = sessionStorage.getItem('departmentId');
      
      if (savedInstituteId && savedDepartmentId) {
        setInstituteId(savedInstituteId);
        setDepartmentId(savedDepartmentId);
      } else {
        // No data available, redirect back
        navigate('/ara-committee');
      }
    }
  }, [location.state, navigate]);
console.log(instituteId, departmentId,"instituteIddepartmentId",location)
  const {
    getCandidateVerificationDetailApi,
    candidateVerificationDetailResponse,
    candidateVerificationDetailLoading,
    getDiscrepancyTypesApi,
    discrepancyTypesResponse,
    getAraSpocCourseListingApi,
    getAraSpocCourseListingLoading,
    getAraSpocCourseListingResponse,
    updateCandidatesApi,
    updateCandidatesLoading,

    getDiscrepancyNaturesApi,
    replicateFromRoApi,
    submitToInstituteApi,
    submitToInstituteLoading,

    downloadCandidateVerificationListApi,
  } = AraSpocService();

  const {
    getVerificationResponse,

    getVerificationLoading,
  } = sosService();

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
  };

  const handlePageSizeChange = (newPageSize: number) => {
    setPageSize(newPageSize);
    // setPage(1); // reset to first page when changing rows per page
  };

  // Debounce search input by 3 seconds
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(search);
    }, 1000);

    return () => {
      clearTimeout(handler); // Clear timeout on cleanup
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
      getDiscrepancyNaturesApi(selectedType).then((res: any) => {
        if (res?.data) {
          setSelectedTypeData(res?.data);
        }
      });
    }
  }, [selectedType]);

  // const memoizedCandidateDetailsApi = useCallback(
  //   (params: any) => getCandidateVerificationDetailApi(params),
  //   [getCandidateVerificationDetailApi]
  // );
  const memoizedCandidateDetailsApi = useCallback(
    (params: any) =>
      getCandidateVerificationDetailApi(params, instituteId, departmentId),
    [getCandidateVerificationDetailApi, instituteId, departmentId]
  );
  const memoizedCandidateApprovalApi = useCallback(
    (params: any) => updateCandidatesApi(params),
    [updateCandidatesApi]
  );

  const showToast = useCallback(
    (message: string, type: 'success' | 'error' = 'success') => {
      toast[type](message);
    },
    []
  );

  const resetForm = useCallback(() => {
    setAdditionalComments('');
    // setSelectedReason('');
    setSelectedData([]);
  }, []);

  const updateCandidateDetails = useCallback(async () => {
    await memoizedCandidateDetailsApi({
      instituteId,
      // courseId,
      selectedYear,
      debouncedSearch,
      page,
      limit:pageSize,
    });
    setForceUpdate((prev) => !prev);
  }, [
    instituteId,
    // courseId,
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
      const res = await downloadCandidateVerificationListApi({
        instituteId,
        page,
        limit: pageSize,
        search: debouncedSearch || '',
        academicYearId: selectedYear,
        courseNames: course || 'All',
        recommendedStatus: status || 'All',
        format: format,
      });

      if (!res || !(res instanceof Blob)) {
        return;
      }

      const fileExtension = format === 'excel' ? 'xlsx' : format;
      const url = window.URL.createObjectURL(res);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `Candidate_final_Report.${fileExtension}`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);

      setSelectedFormat(''); // Reset format so user can re-download same again
    } catch (error: any) {
      console.log(error?.message);
    }
  };

  const handleCandidateSubmission = useCallback(async () => {
    try {
      const allCandidateIds =
        candidateVerificationDetailResponse?.candidates?.map(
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
      console.error(error);
    }
  }, [
    candidateVerificationDetailResponse?.candidates,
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
        const row = candidateVerificationDetailResponse?.candidates[index];
        return {
          instituteId: row.instituteId,
          courseId: row.courseId,
          candidateId: row.candidateId,
        };
      });

      setSelectedData(selected);
    },
    [candidateVerificationDetailResponse]
  );

  const yearOptions = useMemo(() => {
    if (!Array.isArray(academicDetailsResponse)) return [];
    return academicDetailsResponse.map((year: any) => ({
      id: year.id.toString(),
      label: year.academic_year || year.stream_name || year.course_name || '',
    }));
  }, [academicDetailsResponse]) as AcademicYearOption[];

  const downloadOption = downloadFormatResponse || [];

  // useEffect(() => {
  //   if (!selectedYear || selectedYear.length === 0) return;

  //   if (instituteId && courseId) {
  //     getCandidateVerificationDetailApi({
  //       courseId,
  //       instituteId,
  //       page,
  //       pageSize,
  //       search: debouncedSearch || '',
  //       academicYearId: selectedYear,
  //       courseNames: course || 'All',
  //       recommendedStatus: status || 'All',
  //     });
  //   }
  // }, [courseId, instituteId, page, pageSize, debouncedSearch, selectedYear]);

  useEffect(() => {
    if (!selectedYear || selectedYear.length === 0) return;
    if (!instituteId || !departmentId) return;

    getCandidateVerificationDetailApi(
      {
        // courseId,
        page,
        limit: pageSize,
        search: debouncedSearch || '',
        academicYearId: selectedYear,
        courseNames: course || 'All',
        recommendedStatus: status || 'All',
      },
      instituteId,
      departmentId
    );
  }, [
    instituteId,
    departmentId,
    page,
    pageSize,
    debouncedSearch,
    selectedYear,
  ]);

  useEffect(() => {
    courseStatusListingApi();
    getAraSpocCourseListingApi();
  }, []);

  const handleApplyFilter = () => {
    if (!instituteId || !departmentId) return;

    getCandidateVerificationDetailApi(
      {
        // courseId,
        page,
        limit:pageSize,
        search: debouncedSearch || '',
        academicYearId: selectedYear,
        courseNames: course || 'All',
        recommendedStatus: status || 'All',
      },
      instituteId,
      departmentId
    );
  };

  const handleResetFilter = () => {
    if (!instituteId || !departmentId) return;

    getCandidateVerificationDetailApi(
      {
        // courseId: '', // clear course
        page: 1, // reset to first page
        limit: pageSize,
        search: '', // clear search
        academicYearId: selectedYear,
        courseNames: 'All',
        recommendedStatus: 'All',
      },
      instituteId,
      departmentId
    );
  };

  useEffect(() => {
    getDownloadFormatApi();
    const { roleId } = getUserdetails();
    getDiscrepancyTypesApi({ id: roleId?.id });
  }, []);

  const columns = [
    {
      accessorKey: 'candidateUniqueId',
      header: 'Candidate ID',
      enableColumnActions: false,
      sortingFn: 'candidateIdNumeric',
      cell: ({ row }: any) =>
        row.original.candidates?.candidateId ? (
          <span>{row.original.candidates.candidateId}</span>
        ) : (
          <span style={{ color: 'gray', fontStyle: 'italic' }}>N/A</span>
        ),
    },
    {
      accessorKey: 'candidateName',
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
      accessorKey: 'directorStatus',
      header: 'Director Status',
      Cell: ({ cell }: any) => {
        const value = cell.getValue?.();
        const displayValue = value || '-';
        return <div style={getStatusStyle(value)}>{displayValue}</div>;
      },
    },
    {
      accessorKey: 'araStatus',
      header: 'ARA Status',
      Cell: ({ cell }: any) => {
        const value = cell.getValue?.();
        const displayValue = value || '-';
        return <div style={getStatusStyle(value)}>{displayValue}</div>;
      },
    },

    {
      accessorKey: 'discrepancyType',
      header: 'Discrepancy Type',
      size: 220,
      enableColumnActions: false,
      Cell: ({ row }: any) => {
        const discrepancies = row.original.discrepancyType || [];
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
      accessorKey: 'nature',
      header: 'Nature of Discrepancy',
      size: 250,
      enableColumnActions: false,
      Cell: ({ row }: any) => {
        const discrepancies = row.original.nature || [];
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
      approvalStatus: 'Approved',
      ...(candidateVerificationDetailResponse?.isGrievanceSendToInstitute && {
        reVerification: true,
      }),
    };

    await updateCandidatesApi(payload)
      .then((res: any) => {
        if (res?.status === 200) {
          handleResetFilter();
          setForceUpdate(!forceUpdate);
          setModalOpen(false);
          resetForm();

          toast.success(res?.message);
          setAdditionalComments('');
        }
      })
      .catch((error: any) => {
        toast.error(error);
      });
  };

  const handleReplicateAsPerSO = async () => {
    const candidateIds = selectedData?.map((c) => c.candidateId);

    const payload = {
      candidateIds: candidateIds,
    };

    await replicateFromRoApi(payload)
      .then((res: any) => {
        if (res?.status === 200) {
          handleResetFilter();
          setForceUpdate(!forceUpdate);
          setModalOpen(false);
          toast.success(res?.message);
          setAdditionalComments('');
          resetForm();

          resetModalFields();
        }
      })
      .catch((error: any) => {
        toast.error(error);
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
      approvalStatus: 'Rejected',
      discrepancyId: dataOptions,
      additionalComment: additionalComments,
      ...(candidateVerificationDetailResponse?.isGrievanceSendToInstitute && {
        reVerification: true,
      }),
    };
    const res = await updateCandidatesApi(payload);

    // const res= {status: 200, message: 'Candidates rejected successfully'};
    if (res?.status === 200) {
      getCandidateVerificationDetailApi({
        // courseId,
        instituteId,
        page,
        limit:pageSize,
        search: debouncedSearch ? debouncedSearch : '',
        academicYearId: selectedYear,
        courseNames: course || 'All',
        recommendedStatus: status || 'All',
      });
      setForceUpdate(!forceUpdate);
      setRejectModal(false);

      toast.success(res?.message);
      setAdditionalComments('');

      setDataOptions('');
      setSelectedType('');
      setSelectedTypeData([]);
      setRejectModal(false);
      setRejectionModalOpen(false);
    } else {
      setAdditionalComments('');
      setDataOptions('');
      setSelectedType('');
      setSelectedTypeData([]);
      setRejectModal(false);
      setRejectionModalOpen(false);
    }
  };
  const handleSubmitToInstitute = async () => {
    const payload =
      candidateVerificationDetailResponse?.isApplicableForReverificationSendToInstitute
        ? { reVerification: true }
        : {};
    const res = await submitToInstituteApi(payload);
    if (res?.status === 200) {
      getCandidateVerificationDetailApi({
        // courseId,
        instituteId,
        page,
        limit:pageSize,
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

      setDataOptions('');
      setSelectedType('');
      setSelectedTypeData([]);
      setRejectModal(false);
      setRejectionModalOpen(false);
      setSubmitsModal(false);
    } else {
      setAdditionalComments('');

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
        // gap: '16px',
        width: '100%',
      }}
    >
      {(candidateVerificationDetailLoading ||
        getAraSpocCourseListingLoading ||
        getVerificationLoading ||
        downloadFormatLoading ||
        submitToInstituteLoading ||
        updateCandidatesLoading) && <FullScreenLoader />}

      <TitleHeader
        breadcrumbData={[
          { title: 'Dashboard', link: '/' },
          { title: 'ARA Committee', link: '/ara-committee' },
           ...(values !== 0
            ? [{ title: 'Scheduled Meetings', link: '/ara-committee' }]
            : []),
          {
            title: 'Candidate Verification',
            link: '/ara-committee/spoc-candidate-verification/',
          },
        ]}
        title="Candidate Verification"
        subtitle="Verification process will start only after 100% candidates are verified"
        showYearOption={false}
        showBtn={false}
        showBackButton={true}
        onBackClick={() => navigate('/ara-committee')}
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
            {candidateVerificationDetailResponse?.instituteInfo
              ?.instituteName || 'Institute Not Found'}
          </Typography>
          <Typography
            sx={{
              fontWeight: '600',
              fontSize: '18px',
              textAlign: 'left',
            }}
          >
            {candidateVerificationDetailResponse?.instituteInfo
              ?.departmentName || 'Department Not Found'}
          </Typography>

          <Typography
            sx={{
              fontWeight: '400',
              fontSize: '14px',
              textAlign: 'left',
              color: '#666666',
            }}
          >
            {/* {`Total ${'-'} Institute found`} */}
            {candidateVerificationDetailResponse?.instituteInfo?.totalCandidates
              ? `${
                  candidateVerificationDetailResponse?.yetToBeVerifiedCount || 0
                } out of ${
                  candidateVerificationDetailResponse?.instituteInfo
                    ?.totalCandidates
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
              disabled={candidateVerificationDetailResponse?.total === 0}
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
        candidateCourseListingResponse={getAraSpocCourseListingResponse}
        // courseStatusListingResponse={courseStatusListingResponse}
        courseStatusListingResponse={[
          { value: 'Approved', label: 'Approved' },
          { value: 'Pending', label: 'Pending' },
          { value: 'Rejected', label: 'Rejected' },
        ]}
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
        data={
          Array.isArray(candidateVerificationDetailResponse?.candidates)
            ? candidateVerificationDetailResponse.candidates
            : []
        }
        enableRowSelection={true}
        onRowSelectionChange={handleSelectionChange}
        page={page}
        pageSize={pageSize}
        setPage={setPage}
        setPageSize={setPageSize}
        handlePageChange={handlePageChange}
        handleRowChange={handlePageSizeChange}
        totalCount={candidateVerificationDetailResponse?.pagination?.total || 0}
        muiTableBodyRowProps={({ row }: any) => ({
          onClick: row?.original?.isCancelled ? undefined : () => {
            console.log(
              row?.original?.candidateId,
              'row?.orignal?.candidateId'
            );
            if ( row?.original?.isApplicable !== true) {
            navigate(
              `/ara-committee/spoc-candidate-verification/candidate-details`,
              {
                state: {
                  candidateId: row?.original?.candidateId,
                  instituteId: instituteId,
                },
              }
            );
            }
          },
          // sx: {
          //   cursor: 'pointer',
          //   '&:hover': {
          //     backgroundColor: '#f5f5f5', // optional: hover effect
          //   },
          // },
          sx: {
            cursor: row?.original?.isCancelled ? 'default' : 'pointer',
            backgroundColor: row?.original?.isCancelled ? '#f5f5f5' : 'inherit',
            opacity: row?.original?.isCancelled ? 0.5 : 1,
            '&:hover': {
              backgroundColor: row?.original?.isCancelled ? '#f5f5f5' : '#f5f5f5',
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
              name="Replicate as per Director"
              variant="text"
              // disabled=
              // backgroundColor: true ? '#A3A3A3' : '#E697AB',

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
              // disabled={selectedData?.length === 0}
            />
          </Box>
        )}

        {selectedData?.length > 0 && (
          <Box>
            <CustomButton
              name="Reject"
              variant="text"
              // disabled={!submitStatus}
              action={() => setRejectionModalOpen(true)}
              sx={{
                color: '#FFFFFF',
                backgroundColor: '#F04438',
                borderRadius: '8px',
                padding: '0 24px',
                height: '40px',
                fontSize: '14px',
                fontWeight: '600',
                textTransform: 'none',
              }}
            />
          </Box>
        )}

        {selectedData?.length > 0 && (
          <Box>
            <CustomButton
              name="Approve"
              action={() => setModalOpen(true)}
              // disabled={!finalSubmission}
              variant="text"
              sx={{
                color: '#FFFFFF',
                backgroundColor: '#099956',

                borderRadius: '8px',
                padding: '0 24px',
                height: '40px',
                fontSize: '14px',
                fontWeight: '600',
                textTransform: 'none',
              }}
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
          {Array.isArray(discrepancyTypesResponse) &&
            discrepancyTypesResponse?.map((ele) => (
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
            // onClick={handleRejectStatus}
            onClick={handleModalClose}
          >
            Submit
          </Button>
        </Box>
      </WrapperModal>

      <ConfirmationModal
        open={modelOpen}
        onClose={() => setModalOpen(false)}
        onConfirm={handleSuccessPayment}
        title="Approve Candidate"
        subtitle={
          selectedData?.length > 0
            ? `Are you sure you want to Approve the following ${selectedData?.length} candidate(s)?`
            : 'No candidates selected.'
        }
      />

      <ConfirmationModal
        open={submitModal}
        onClose={() => setSubmitModal(false)}
        onConfirm={handleSubmit}
        title="Are you sure?"
        subtitle="This action will be applied to all drafted candidates and cannot be undone."
      />

      <ConfirmationModal
        open={rejectionModalOpen}
        onClose={() => setRejectionModalOpen(false)}
        onConfirm={() => {
          toast.error('At least one document must be rejected.');
        }}
        title="Reject Candidate"
        subtitle="Kindly submit your discrepancy against this candidate"
      />

      <ConfirmationModal
        open={replicateSOModal}
        onClose={() => setReplicateSOModal(false)}
        onConfirm={handleReplicateAsPerSO}
        title="Replicate as per Director"
        subtitle={
          selectedData?.length > 0
            ? `Are you sure you want to recommend the following ${selectedData?.length} candidate(s) replicate as per Director?`
            : 'No candidates selected.'
        }
      />

      <ConfirmationModal
        open={submitsModal}
        onClose={() => setSubmitsModal(false)}
        onConfirm={handleSubmitToInstitute}
        title="Submit To N/A"
        subtitle="Are you sure you want to submit to N/A?"
      />

      <DiscrepancyModal
        open={discrepancyModal}
        onClose={() => setDiscrepancyModal(false)}
        candidateInfo={selectedCandidateInfo}
        discrepancies={selectedDiscrepancies}
      />
    </Box>
  );
};

export default SpocCandidateVerification;
