import {
  Box,
  // Checkbox,
  // Chip,
  // FormControl,
  // ListItemText,
  // MenuItem,
  // Select,
  Stack,
  // TextField,
  Typography,
} from '@mui/material';
// import ImportantMessage from '../../../components/atom/button/message/ImportantMessage';
// import DataTableGridTable from '../../../components/atom/table/DataTableGridTable';
import { MRT_ColumnDef } from 'material-react-table';
import { useEffect, useMemo, useRef, useState } from 'react';
import CustomSnackbar from '../../../components/toaster/ToastMessage';
import WrapperModal from '../../../components/modal/WrapperModal';
import TitleHeader from '../../../components/component/header/TitleHeader';
import { instituteService } from '../../../services/institute/instituteService';
import { getStatusStyle } from '../../../components/atom/statusColor/StatusColor';
import { getUserdetails } from '../../../utils/userUtils/userUtils';
import FullScreenLoader from '../../../components/loader/FullScreenLoader';
import CustomButton from '../../../components/atom/button/CustomButton';
import moment from 'moment';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import TableWrapper from '../../../components/atom/table/TableWrapper';
// import { GrievanceIcon } from '../../../assets/Sidebar/SidebarIcon';
import MultiSelectDropdown from '../../../components/atom/dropDown/MultiSelectDropdown';
import DownloadIconFormatSelect from '../../../components/atom/downloadButton/DownloadIconFormat';
import { FilterIcon } from '../../../assets/Sidebar/SidebarIcon';
import FilterPopup from '../../../components/Popup/FilterPopup';
type Candidate = {
  id: any;
  name: string;
  regNo: string;
  admissionDate: string;
  course: string;
  status: any;
  submission_date: string;
  submissionDate: string;
  verifications?: {
    approval_status: StatusType;
  }[];
};
interface AcademicYearOption {
  id: string;
  label: string;
}

type StatusType = 'Pending' | 'Approved' | 'Rejected' | 'All';

const FinalSubmission = () => {
  const [popupOpen, setPopupOpen] = useState(false);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [finalSubmitModalOpen, setFinalSubmitModalOpen] = useState(false);
  const [submitModalOpen, setSubmitModalOpen] = useState(false);
  // const [course, setCourse] = useState('');
  // const [reasonError, setReasonError] = useState(false);
  const [successMessage, _] = useState('');
  const [forceUpdate, setForceUpdate] = useState(false);
  const [selectedFormat, setSelectedFormat] = useState('');
  const [course, setCourse] = useState<string[]>([]);
  const [selectedYear, setSelectedYear] = useState<string[]>([]);
  const anchorRef = useRef<HTMLButtonElement | null>(null);

  const navigate = useNavigate();
  const {
    finalSubmissionCandidatesApi,
    finalSubmissionCandidatesResponse,
    finalSubmissionCandidatesLoading,
    candidateCourseListingApi,
    candidateCourseListingResponse,
    getDownloadFormatApi,
    downloadFormatResponse,
    candidateValidationLoading,
    candidateCourseListingLoading,
    candidateRejectionListLoading,
    courseStatusListingLoading,
    // candidateActionsApi,
    getAcademicYearApi,
    academicDetailsResponse,
    finalSubmissionSubmitApi,
    finalSubmissionSubmitLoading,
    finalReportDownloadApi,
    finalDownloadLoading,
  } = instituteService();

  const userDetails = getUserdetails();
  // const [debouncedSearch, setDebouncedSearch] = useState('');
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  // const disabled = Object.keys(selectedIds)?.length === 0;

  const disabledARA = finalSubmissionCandidatesResponse.isApplicableToSendToARA;

  const disableDirector =
    selectedIds.length === 0 ||
    selectedIds.some((id) => {
      const candidate = candidateData?.find((c: any) => c.id === id);
      return candidate?.isApplicableToSendToDirector === false;
    });

  const candidateData = useMemo(() => {
    return finalSubmissionCandidatesResponse?.candidates;
  }, [finalSubmissionCandidatesResponse]);

  const handleDownload = async (format: string) => {
    if (!format) {
      toast.error('Please select a format');
      return;
    }

    try {
      const res = await finalReportDownloadApi({
        academicYearId: selectedYear,
        courseId: course,
        format: format,
      });

      if (!res || !(res instanceof Blob)) {
        toast.error('Download failed: Invalid response');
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
      console.log(error);
    }
  };

  const downloadOption = downloadFormatResponse || [];
  const candidateColumns: MRT_ColumnDef<Candidate>[] = [
    {
      accessorKey: 'canddateCode',
      header: 'Candidate ID',
      enableColumnActions: false,
      sortingFn: 'candidateIdNumeric',
    },
    {
      accessorKey: 'name',
      header: 'Name',
      enableColumnActions: false,
    },
    {
      accessorKey: 'courseName',
      header: 'Course',
      enableColumnActions: false,
    },
    {
      accessorKey: 'departmentName',
      header: 'Department',
      enableColumnActions: false,
    },

    {
      header: 'SO Status',
      accessorKey: 'soStatus',
      enableColumnActions: false,
      Cell: ({ cell }) => {
        const status = cell.getValue<StatusType>() || '-';
        return <div style={getStatusStyle(status)}>{status}</div>;
      },
    },
    {
      header: 'RO Status',
      accessorKey: 'roStatus',
      enableColumnActions: false,
      Cell: ({ cell }) => {
        const status = cell.getValue<StatusType>() || '-';
        return <div style={getStatusStyle(status)}>{status}</div>;
      },
    },
    {
      header: 'Director Status',
      accessorKey: 'directorStatus',
      enableColumnActions: false,
      Cell: ({ cell }) => {
        const status = cell.getValue<StatusType>() || '-';
        return <div style={getStatusStyle(status)}>{status}</div>;
      },
    },
    {
      header: 'Final Proposal Submission',
      accessorKey: 'finalSubmissionStatus',
      enableColumnActions: false,
      Cell: ({ cell }) => {
        const status = cell.getValue<StatusType>() || '-';
        return <div style={getStatusStyle(status)}>{status}</div>;
      },
    },
   {
      header: 'Proposal Submission Date',
      sortingFn: 'dateSorting',
      accessorFn: (row: any) =>
        row?.submissionDate && moment(row.submissionDate).isValid()
          ? new Date(row.submissionDate)
              .toLocaleDateString('en-GB')
              .replace(/\//g, '-')
          : '-',
    },
  ];

  const handleSelectionChange = (selectedRows: Record<string, boolean>) => {
    const ids = Object.keys(selectedRows)
      ?.map((key) => {
        const index = parseInt(key);
        const candidate =
          finalSubmissionCandidatesResponse?.candidates?.[index];

        return candidate?.id;
      })
      ?.filter(Boolean);

    setSelectedIds(ids);
  };

  const fetchCandidates = (courseFilter = course) => {
    if (selectedYear?.length > 0) {
      finalSubmissionCandidatesApi({
        id: userDetails?.institute?.id,
        academicYearId: selectedYear,
        courseId: courseFilter,
        page: page,
        limit: pageSize,
      });
    }
  };

  useEffect(() => {
    fetchCandidates();
  }, [selectedYear, page, pageSize]);

  const handleFinalSubmitData = async () => {
    try {
      const res = await finalSubmissionSubmitApi();
      if (res?.status === 200) {
        await finalSubmissionCandidatesApi({
          id: userDetails?.institute?.id,
          academicYearId: selectedYear,
          courseId: course,
          page: page,
          limit: pageSize,
        });

        setFinalSubmitModalOpen(false);
        setSelectedIds([]);
        setForceUpdate(!forceUpdate);
        toast.success(res?.message);
      }
    } catch (error: any) {
      console.error('Final submit failed:', error);
      console.log(error?.response?.data?.message || error?.message);
    }
  };

  const handleYearChange = (e: any) => {
    setSelectedYear(e.target.value);
  };

  useEffect(() => {
    candidateCourseListingApi({ id: userDetails?.institute?.id });
  }, []);

  useEffect(() => {
    getDownloadFormatApi();
    getAcademicYearApi();
  }, []);

  // useEffect(() => {
  //   if (Array.isArray(candidateCourseListingResponse)) {
  //     const mappedCourses = [
  //       { id: 'All', label: 'All Courses' }, // Optional default
  //       ...candidateCourseListingResponse.map((course: any) => ({
  //         id: course.id,
  //         label: course.course_name,
  //       })),
  //     ];
  //     setCourseOptions(mappedCourses);
  //   }
  // }, [candidateCourseListingResponse]);

  const yearOptions = useMemo(() => {
    if (!Array.isArray(academicDetailsResponse)) return [];
    return academicDetailsResponse.map((year: any) => ({
      id: year.id.toString(),
      label: year.academic_year || year.stream_name || year.course_name || '',
    }));
  }, [academicDetailsResponse]) as AcademicYearOption[];

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        width: '100%',
      }}
    >
      <>
        {(
          courseStatusListingLoading ||
          candidateRejectionListLoading ||
          candidateValidationLoading ||
          candidateCourseListingLoading ||
          finalSubmissionCandidatesLoading ||
          finalSubmissionSubmitLoading ||
          finalDownloadLoading) && <FullScreenLoader />}

        <TitleHeader
          breadcrumbData={[
            {
              title: 'Dashboard',
              link: '/',
            },
            { title: 'Final Proposal Submission', link: 'final-submission' },
          ]}
          title="Final Proposal Submission"
          subtitle="Manage course-wise candidate lists with approval/rejection actions"
          showYearOption={false}
          selectOpt={selectedYear}
          actionSelect={handleYearChange}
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
            <Box sx={{ width: 'auto', alignItems: 'center' }}>
              <Typography
                sx={{
                  fontWeight: '600',
                  fontSize: '18px',
                  textAlign: 'left',
                }}
              >
                Candidate List
              </Typography>
              <Typography
                sx={{
                  fontWeight: '400',
                  fontSize: '14px',
                  textAlign: 'left',
                  color: '#666666',
                }}
              >
                {finalSubmissionCandidatesResponse?.total &&
                finalSubmissionCandidatesResponse?.total > 0
                  ? `Total ${finalSubmissionCandidatesResponse?.total} Candidate Found`
                  : 'No Candidate Found'}
                {/* No Candidate Found */}
              </Typography>
            </Box>

            <Stack
              sx={{ flexGrow: 1 }}
              direction="row"
              spacing={2}
              alignItems="center"
              justifyContent="end"
            >
              <Typography
                sx={{
                  fontWeight: '400',
                  fontSize: '14px',
                  color: '#666666',
                }}
              >
                {selectedIds.length === 0
                  ? 'No candidate selected'
                  : `Total ${selectedIds.length} candidate${
                      selectedIds.length > 1 ? 's' : ''
                    } selected`}
              </Typography>

              {/* Year Filter Section */}
              <MultiSelectDropdown
                selectedYear={selectedYear}
                handleYearChange={handleYearChange}
                yearOptions={yearOptions}
              />

              {/* <Stack direction="row">
                <SelectOpt
                  title="All Courses"
                  value={selectedCourse}
                  onChange={(e: any) => {
                    const selected = e.target.value;
                    setSelectedCourse(selected);
                  }}
                  listArray={courseOptions}
                />
              </Stack> */}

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
                  disabled={!candidateData || candidateData.length === 0}
                />
              </Stack>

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
          enableRowSelection={true}
          onRowSelectionChange={handleSelectionChange}
          data={candidateData}
          columns={candidateColumns}
          page={page}
          pageSize={pageSize}
          setPage={setPage}
          setPageSize={setPageSize}
          handlePageChange={(newPage: number) => setPage(newPage)}
          handleRowChange={(newSize: number) => setPageSize(newSize)}
          totalCount={finalSubmissionCandidatesResponse?.total || 0}
          muiTableBodyRowProps={({ row }: any) => {
            const isDisabled =
              row.original?.isApplicableForSendToDirector === false;
            return {
              onClick: () => {
                if (!isDisabled) {
                  navigate(
                    `/final-submission/candidate-details/${row.original.candidateId}`
                  );
                }
              },
              sx: {
                cursor: isDisabled ? 'not-allowed' : 'pointer',
                backgroundColor: isDisabled ? '#f0f0f0' : 'inherit',
                color: isDisabled ? '#a0a0a0' : 'inherit',
                pointerEvents: isDisabled ? 'none' : 'auto',
                '&:hover': {
                  backgroundColor: isDisabled ? '#f0f0f0' : '#f5f5f5',
                },
                opacity: isDisabled ? 0.6 : 1,
              },
            };
          }}
        />

        <Box
          sx={{
            display: 'flex',
            justifyContent: 'flex-end',
            width: '100%',
            gap: 2,
          }}
        >
          <Box>
            <CustomButton
              name="Send Proposal to ARA"
              action={() => setFinalSubmitModalOpen(true)}
              disabled={!disabledARA}
              variant="text"
              sx={{
                color: '#d24669',
                backgroundColor: '#FFFFFF',
                // border: '1px solid #666666',
                borderRadius: '8px',
                padding: '0 24px',
                height: '40px',
                fontSize: '14px',
                fontWeight: '500',
                textTransform: 'none',
                border: '1px solid #d24669',
              }}
            />
          </Box>
          <Box>
            <CustomButton
              name="Submission to Director"
              variant="text"
              disabled={disableDirector}
              action={() => setSubmitModalOpen(true)}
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
        </Box>

        <CustomSnackbar
          open={snackbarOpen}
          onClose={() => {
            setSnackbarOpen(false);
          }}
          messageTitle="Submission Successful"
          messageSubtitle={successMessage && successMessage}
        />

        {/* Submit Modal */}
        <WrapperModal
          open={submitModalOpen}
          onClose={() => setSubmitModalOpen(false)}
          title="Confirm Submission"
          subtitle="Are you sure you want to submit?"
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
                  action={() => setSubmitModalOpen(false)}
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
                    setSubmitModalOpen(false);
                  }}
                />
              </Box>
            </Box>
          </Box>
        </WrapperModal>

        {/* finalSubmission */}
        <WrapperModal
          open={finalSubmitModalOpen}
          onClose={() => setFinalSubmitModalOpen(false)}
          title="Confirm Final Submission"
          subtitle="Are you sure you want to finalize this submission? This action cannot be undone."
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
                  action={() => setFinalSubmitModalOpen(false)}
                />
              </Box>
              <Box>
                <CustomButton
                  name="Confirm Final Submission"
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
                    handleFinalSubmitData();
                    setFinalSubmitModalOpen(false);
                  }}
                />
              </Box>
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
      </>
    </Box>
  );
};
export default FinalSubmission;
