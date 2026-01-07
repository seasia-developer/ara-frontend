import { Box, Typography, Stack, TextField, Button } from '@mui/material';
import TitleHeader from '../../../components/component/header/TitleHeader';
import TableWrapper from '../../../components/atom/table/TableWrapper';
import CustomButton from '../../../components/atom/button/CustomButton';
import { useEffect, useState, useCallback, useMemo, useRef } from 'react';
import { getStatusStyle } from '../../../components/atom/statusColor/StatusColor';
import { useNavigate, useParams } from 'react-router-dom';

import toast from 'react-hot-toast';
import FullScreenLoader from '../../../components/loader/FullScreenLoader';
import { instituteService } from '../../../services/institute/instituteService';

import {
  FilterIcon,
  SearchPaymentIcon,
} from '../../../assets/Sidebar/SidebarIcon';
import MultiSelectDropdown from '../../../components/atom/dropDown/MultiSelectDropdown';
import { sosService } from '../../../services/so/soService';
import FilterPopup from '../../../components/Popup/FilterPopup';
import DownloadIconFormatSelect from '../../../components/atom/downloadButton/DownloadIconFormat';
import { directorService } from '../../../services/director/directorService';
import DiscrepancyModal from '../../../components/modal/DiscrepancyModal';
import { AraReviewSpocService } from '../../../services/araReviewSpoc/araReviewSpocService';
import ConfirmationModal from '../../../components/modal/ConfirmationModal';
import { DiscrepancyStyle } from '../../../components/atom/statusColor/DiscrepancyStyle';

interface AcademicYearOption {
  id: string;
  label: string;
}

const GrievanceCandidates = () => {
  const navigate = useNavigate();
  const [modelOpen, setModalOpen] = useState(false);

  const [submitModal, setSubmitModal] = useState(false);

  const [rejectionModalOpen, setRejectionModalOpen] = useState(false);

  const [additionalComments, setAdditionalComments] = useState('');
  console.log(additionalComments)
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
  // const [selectedType, setSelectedType] = useState('');
  // const [dataOptions, setDataOptions] = useState('');

  const [popupOpen, setPopupOpen] = useState(false);
  const anchorRef = useRef<HTMLButtonElement | null>(null);
  const [status, setStatus] = useState('');
  const [course, setCourse]: any = useState('');
  const [selectedDiscrepancies, setSelectedDiscrepancies] = useState([]);
  console.log(setSelectedDiscrepancies);

  const [selectedCandidateInfo, setSelectedCandidateInfo] = useState('');
  const [discrepancyModal, setDiscrepancyModal] = useState(false);
  const [seatType, setSeatType] = useState('');
  const [category, setCategory] = useState('');
  const [rejectionReasons, setRejectionReasons] = useState('');
  const [showAraFilters, setShowAraFilters] = useState(false);
  console.log(rejectionReasons);

  const {
    academicDetailsResponse,
    downloadFormatResponse,
    getDownloadFormatApi,
    downloadFormatLoading,
  } = instituteService();

  const { id: instituteId } = useParams();

  const {
    getCandidateVerificationDetailApi,
    candidateVerificationDetailResponse,
    candidateVerificationDetailLoading,
    updateCandidatesApi,
    updateCandidatesLoading,
    downloadCandidateVerificationListApi,
  } = directorService();

  const {
    getVerificationResponse,

    getVerificationLoading,
  } = sosService();
  console.log(getVerificationResponse);

  const {
    getAraGrievancesApi,
    getAraGrievancesResponse,
    getAraGrievancesLoading,
    getDropdownCategoriesApi,
    getDropdownCategoriesResponse,
    getDropdownCategoriesLoading,
    getDropdownSeatTypesApi,
    getDropdownSeatTypesResponse,
    getDropdownSeatTypesLoading,
    updateRecommendationForHearingApi,
    updateRecommendationForHearingLoading,
  } = AraReviewSpocService();
  const loader = getAraGrievancesLoading;
  console.log(loader);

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

  const memoizedCandidateDetailsApi = useCallback(
    (params: any) => getCandidateVerificationDetailApi(params),
    [getCandidateVerificationDetailApi]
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
      selectedYear,
      debouncedSearch,
      page,
      pageSize,
    });
    setForceUpdate((prev) => !prev);
  }, [
    instituteId,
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
        pageSize,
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
      showToast(
        `An error occurred while submitting candidates: ${
          error?.message || ''
        }`,
        'error'
      );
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
        const row = getAraGrievancesResponse?.candidates[index];
        return {
          instituteId: row.institute_id || instituteId,
          courseId: row.course_id,
          candidateId: row.id || row.candidate_id,
        };
      });

      setSelectedData(selected);
    },
    [getAraGrievancesResponse, instituteId]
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

    if (instituteId) {
      getAraGrievancesApi({
        instituteId,
        page,
        limit: pageSize,
        search: debouncedSearch || '',
        academicYearIds: selectedYear,
      });
    }
  }, [instituteId, page, pageSize, debouncedSearch, selectedYear]);

  useEffect(() => {
    if (
      getAraGrievancesResponse &&
      Object.keys(getAraGrievancesResponse).length > 0
    ) {
      setShowAraFilters(true);
    }
  }, [getAraGrievancesResponse]);

  const handleApplyFilter = () => {
    getAraGrievancesApi({
      instituteId,
      page,
      limit: pageSize,
      search: debouncedSearch || '',
      academicYearIds: selectedYear,
      category: category || undefined,
      seatType: seatType || undefined,
      status: status || undefined,
    });
  };
  const handleResetFilter = () => {
    getAraGrievancesApi({
      instituteId,
      page,
      limit: pageSize,
      search: debouncedSearch || '',
      academicYearIds: selectedYear,
    });
  };

  useEffect(() => {
    getDownloadFormatApi();
    getDropdownCategoriesApi();
    getDropdownSeatTypesApi();
  }, []);

  const columns = [
    {
      accessorKey: 'candidate_id',
      header: 'Candidate ID',
      enableColumnActions: false,
      sortingFn: 'candidateIdNumeric',
      Cell: ({ cell }: any) => cell.getValue() ?? '-',
    },
    {
      accessorKey: 'candidate_name',
      header: 'Candidate Name',
      enableColumnActions: false,
      Cell: ({ cell }: any) => cell.getValue() ?? '-',
    },
    {
      accessorKey: 'applicant_category',
      header: 'Category',
      enableColumnActions: false,
      Cell: ({ cell }: any) => cell.getValue() ?? '-',
    },
    {
      accessorKey: 'seat_type',
      header: 'Seat Type',
      enableColumnActions: false,
      Cell: ({ cell }: any) => cell.getValue() ?? '-',
    },
    {
      accessorKey: 'review_raised_on',
      header: 'Review Raised Date',
      enableColumnActions: false,
      Cell: ({ cell }: any) => {
        const value = cell.getValue();
        return value ? new Date(value).toLocaleDateString() : '-';
      },
    },
    {
      accessorKey: 'discrepancy_remarks',
      header: 'Rejection Reasons',
      size: 250,
      enableColumnActions: false,
      Cell: ({ row }: any) => {
        const discrepancies = row.original.discrepancy_remarks || [];
        const handleDiscrepancyClick = (e: any) => {
          e.stopPropagation();
          if (discrepancies.length === 0) return;
          setSelectedDiscrepancies(discrepancies);
          setSelectedCandidateInfo(
            `${row.original.candidate_id} | ${row.original.candidate_name} `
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

    {
      accessorKey: 'payment_date',
      header: 'Payment Date',
      enableColumnActions: false,
      Cell: ({ cell }: any) => {
        const value = cell.getValue();
        return value ? new Date(value).toLocaleDateString() : '-';
      },
    },
    {
      accessorKey: 'hearing_fixed',
      header: 'Hearing Fixed',
      enableColumnActions: false,
      Cell: ({ cell }: any) => {
        const value = cell.getValue();
        return value === true ? 'True' : value === false ? 'False' : '-';
      },
    },
    {
      accessorKey: 'final_status',
      header: 'Final Status',
      enableColumnActions: false,
      Cell: ({ cell }: any) => {
        const value = cell.getValue();
        return value ? <div style={getStatusStyle(value)}>{value}</div> : '-';
      },
    },
  ];

  const handleApprove = async () => {
    const candidateIds = selectedData?.map((c) => c.candidateId);

    const payload = {
      candidateIds: candidateIds,
      recommended: true,
    };

    await updateRecommendationForHearingApi(payload)
      .then((res: any) => {
        if (res?.status === 200) {
          handleApplyFilter();
          setForceUpdate(!forceUpdate);
          setModalOpen(false);
          resetForm();
          toast.success(res?.message || 'Candidates approved successfully.');
        }
      })
      .catch((error: any) => {
        toast.error(error?.message || 'Failed to approve candidates.');
      });
  };

  const handleReject = async () => {
    const candidateIds = selectedData?.map((c) => c.candidateId);

    const payload = {
      candidateIds: candidateIds,
      recommended: false,
    };

    await updateRecommendationForHearingApi(payload)
      .then((res: any) => {
        if (res?.status === 200) {
          handleApplyFilter();
          setForceUpdate(!forceUpdate);
          setRejectionModalOpen(false);
          resetForm();
          toast.success(res?.message || 'Candidates rejected successfully.');
        }
      })
      .catch((error: any) => {
        toast.error(error?.message || 'Failed to reject candidates.');
      });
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
        getVerificationLoading ||
        downloadFormatLoading ||
        updateCandidatesLoading ||
        getDropdownCategoriesLoading ||
        getDropdownSeatTypesLoading ||
        updateRecommendationForHearingLoading) && <FullScreenLoader />}

      <TitleHeader
        breadcrumbData={[
          { title: 'Review Overview', link: '/review-overview' },
          { title: 'Candidate List', link: '#' },
        ]}
        title="Institute Candidates"
        subtitle="Review Details and Status Overview"
        showYearOption={false}
        showBtn={false}
        showBackButton={true}
        onBackClick={() => navigate('/review-overview')}
      />

      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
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
        {/* Left - Info */}

        <Box>
          <Typography
            sx={{
              fontWeight: '600',
              fontSize: 'Typeface/size/Text lg',
              textAlign: 'left',
            }}
          >
            Review Management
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
              disabled={getAraGrievancesResponse?.total === 0}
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
        status={status}
        onStatusChange={setStatus}
        showCoursesData={false}
        showSeatType={showAraFilters}
        showCategory={showAraFilters}
        seatType={seatType}
        category={category}
        onSeatTypeChange={setSeatType}
        onCategoryChange={setCategory}
        onRejectionReasonsChange={setRejectionReasons}
        courseStatusListingResponse={[
          { value: 'Approved', label: 'Approved' },
          { value: 'Rejected', label: 'Rejected' },
          { value: 'Pending', label: 'Pending' },
        ]}
        seatTypeOptions={getDropdownSeatTypesResponse || []}
        categoryOptions={getDropdownCategoriesResponse || []}
        onReset={async () => {
          await handleResetFilter();
          setCourse('');
          setStatus('');
          setSeatType('');
          setCategory('');
        }}
        onApply={() => {
          handleApplyFilter();
        }}
      />
      <TableWrapper
        key={forceUpdate ? 'force-update' : 'normal'}
        columns={columns}
        data={getAraGrievancesResponse?.candidates}
        enableRowSelection={true}
        onRowSelectionChange={handleSelectionChange}
        page={page}
        pageSize={pageSize}
        setPage={setPage}
        setPageSize={setPageSize}
        handlePageChange={handlePageChange}
        handleRowChange={handlePageSizeChange}
        totalCount={getAraGrievancesResponse?.total || 0}
        muiTableBodyRowProps={({ row }: any) => ({
          onClick: () => {
            navigate(`/review-overview/candidate-details`, {
              state: {
                candidateId: row.original.id || row.original.candidate_id,
              },
            });
          },
          sx: {
            cursor: 'pointer',
            '&:hover': {
              backgroundColor: '#f5f5f5', // optional: hover effect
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
                fontWeight: '500',
                textTransform: 'none',
              }}
            />
          </Box>
        )}

        {selectedData?.length > 0 && (
          <Box>
            <CustomButton
              name="Recommended for Hearing"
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
                fontWeight: '500',
                textTransform: 'none',
              }}
            />
          </Box>
        )}
      </Box>

      <ConfirmationModal
        open={modelOpen}
        onClose={() => setModalOpen(false)}
        title="Are you sure?"
        subtitle="You are recommending for admission approval for this candidate. Are you sure you want to send the request to ARA?"
        onConfirm={handleApprove}
      />

      <ConfirmationModal
        open={submitModal}
        onClose={() => setSubmitModal(false)}
        title="Are you sure?"
        subtitle="This action will be applied to all drafted candidates and cannot be undone."
        onConfirm={handleSubmit}
        confirmText="Yes, Proceed"
      />

      <ConfirmationModal
        open={rejectionModalOpen}
        onClose={() => setRejectionModalOpen(false)}
        title="Are you sure?"
        subtitle="You are rejecting the admission approval for this candidate. Are you sure you want to send the request to ARA?"
        onConfirm={handleReject}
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

export default GrievanceCandidates;
