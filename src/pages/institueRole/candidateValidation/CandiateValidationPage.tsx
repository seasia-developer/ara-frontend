import { Box, MenuItem, TextField, Tooltip } from '@mui/material';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import DataTableGridTable from '../../../components/atom/table/DataTableGridTable';
import { MRT_ColumnDef } from 'material-react-table';
import { useEffect, useMemo, useState } from 'react';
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
import { getToast } from '../../../components/toastify/Toastify';

type Candidate = {
  id: any;
  name: string;
  regNo: string;
  admissionDate: string;
  course: string;
  status: any;
  submission_date: string;
  submissionDate: any;
  verifications?: {
    approval_status: StatusType;
  }[];
};

interface AcademicYearOption {
  id: string;
  label: string;
}

type StatusType = 'Pending' | 'Approved' | 'Rejected' | 'All';

const CandiateValidationPage = () => {
  const [filterStatus, setFilterStatus] = useState<StatusType>('All');
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [rejectionModalOpen, setRejectionModalOpen] = useState(false);
  const [ApprovalModalOpen, setApprovalModalOpen] = useState(false);
  const [submitModalOpen, setSubmitModalOpen] = useState(false);
  const [course, setCourse] = useState<string[]>([]);
  const [status, setStatus] = useState('');
  const [selectedYear, setSelectedYear] = useState<string[]>([]);
  const [reasonError, setReasonError] = useState(false);
  const [selectedReason, setSelectedReason] = useState('');
  const [successMessage, _] = useState('');
  const [additionalComments, setAdditionalComments] = useState('');
  const [forceUpdate, setForceUpdate] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState<string[]>([]);
  const [selectedFormat, setSelectedFormat] = useState('');
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const { candidateReportDownloadApi } = instituteService();

  const {
    candidateValidationApi,
    candidateCourseListingApi,
    candidateCourseListingResponse,
    candidateValidationListDataResponse,
    candidateRejectionListResponse,
    courseStatusListingApi,
    courseStatusListingResponse,
    getDownloadFormatApi,
    downloadFormatResponse,
    candidateValidationLoading,
    candidateCourseListingLoading,
    candidateRejectionListLoading,
    courseStatusListingLoading,
    candidateActionsApi,
    academicDetailsResponse,
  } = instituteService();

  const userDetails = getUserdetails();
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const totalStudent = candidateValidationListDataResponse?.stats;

  const candidateData = useMemo(() => {
    return candidateValidationListDataResponse?.candidates;
  }, [candidateValidationListDataResponse]);

  const handleCourseChange = (selectedCourse: any) => {
    setCourse(selectedCourse);
    setPage(1);
    candidateValidationApi({
      approvalStatus: status,
      id: userDetails?.institute?.id,
      academicYearId: selectedYear,
      courseId: selectedCourse,
      page: page,
      limit: pageSize,
      search: debouncedSearch,
    });
  };

  const handleApplyFilter = () => {
    setPage(1);
    candidateValidationApi({
      approvalStatus: status,
      id: userDetails?.institute?.id,
      academicYearId: selectedYear,
      courseId: course,
      page: 1,
      limit: pageSize,
      search: debouncedSearch,
    });
  };

  const handleResetFilter = async () => {
    setCourse([]);
    setStatus('');
    setPage(1);
    await candidateValidationApi({
      approvalStatus: '',
      id: userDetails?.institute?.id,
      academicYearId: selectedYear,
      courseId: [],
      page: 1,
      limit: pageSize,
      search: debouncedSearch,
    });
  };

  const downloadOption = downloadFormatResponse || [];

  const candidateColumns: MRT_ColumnDef<Candidate>[] = [
    {
      accessorKey: 'candidateUniqueId',
      header: 'Candidate ID',
      enableColumnActions: false,
      sortingFn: 'candidateIdNumeric',
      Cell: ({ cell, row }) => {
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
      accessorKey: 'candidateName',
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
      header: 'Submission Date',
      sortingFn: 'dateSorting',
      accessorFn: (row: any) =>
        row?.submissionDate && moment(row.submissionDate).isValid()
          ? new Date(row.submissionDate)
              .toLocaleDateString('en-GB')
              .replace(/\//g, '-')
          : '-',
    },
    {
      header: 'SO Status',
      accessorKey: 'soStatus',
      enableColumnActions: false,
      Cell: ({ cell }) => {
        const approvalStatus = cell.getValue<StatusType>() || '-';
        return (
          <div style={getStatusStyle(approvalStatus)}>{approvalStatus}</div>
        );
      },
    },
    {
      header: 'RO Status',
      accessorKey: 'roStatus',
      enableColumnActions: false,
      Cell: ({ cell }) => {
        const approvalStatus = cell.getValue<StatusType>() || '-';
        return (
          <div style={getStatusStyle(approvalStatus)}>{approvalStatus}</div>
        );
      },
    },
    {
      header: 'Director Status',
      accessorKey: 'directorStatus',
      enableColumnActions: false,
      Cell: ({ cell }) => {
        const approvalStatus = cell.getValue<StatusType>() || '-';
        return (
          <div style={getStatusStyle(approvalStatus)}>{approvalStatus}</div>
        );
      },
    },
    {
      header: 'Final Submission',
      accessorKey: 'submissionStatus',
      enableColumnActions: false,
      Cell: ({ cell }) => {
        const approvalStatus = cell.getValue<StatusType>() || '-';
        return (
          <div style={getStatusStyle(approvalStatus)}>{approvalStatus}</div>
        );
      },
    },
    {
      header: 'ARA Status',
      accessorKey: 'araStatus',
      enableColumnActions: false,
      Cell: ({ cell }) => {
        const araStatus = cell.getValue<StatusType>() || '-';
        return (
          <div style={getStatusStyle(araStatus)}>{araStatus}</div>
        );
      },
    },
  ];

  const handleSelectionChange = (selectedRows: Record<string, boolean>) => {
    const ids = Object.keys(selectedRows)
      ?.map((key) => {
        const index = parseInt(key);
        const candidate =
          candidateValidationListDataResponse?.candidates?.[index];

        return candidate?.id;
      })
      ?.filter(Boolean);

    setSelectedIds(ids);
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
    if (selectedYear?.length > 0) {
      candidateValidationApi({
        approvalStatus: status,
        id: userDetails?.institute?.id,
        academicYearId: selectedYear,
        courseId: course,
        courseStatus: status,
        page: page,
        limit: pageSize,
        search: debouncedSearch,
      });
    }
  }, [filterStatus, selectedYear, page, pageSize, debouncedSearch]);

  const handleApprove = () => {
    candidateActionsApi()
      .then((res: any) => {
        if (res?.status === 200) {
          toast.success(res?.data?.message);

          return candidateValidationApi({
            approvalStatus: status,
            id: userDetails?.institute?.id,
            academicYearId: selectedYear,
            courseId: course,
            courseStatus: status,
            page: page,
            limit: pageSize,
            search: debouncedSearch,
          }).then(() => {
            setApprovalModalOpen(false);
            setSelectedReason('');
            setSelectedIds([]);
            setAdditionalComments('');
            setForceUpdate(!forceUpdate);
          });
        }
      })
      .catch((error: any) => {
        const message =
          error?.response?.data?.message ||
          error?.message ||
          'Something went wrong.';
        console.error('Error during approval:', error, message);
      });
  };

  const handleYearChange = (e: any) => {
    setSelectedYear(e.target.value);
  };

  const yearOptions = useMemo(() => {
    if (!Array.isArray(academicDetailsResponse)) return [];
    return academicDetailsResponse.map((year: any) => ({
      id: year.id.toString(),
      label: year.academic_year || year.stream_name || year.course_name || '',
    }));
  }, [academicDetailsResponse]) as AcademicYearOption[];

  useEffect(() => {
    candidateCourseListingApi({ id: userDetails?.institute?.id });
    courseStatusListingApi();
  }, []);

  useEffect(() => {
    getDownloadFormatApi();
  }, []);

  const courseOptions = useMemo(() => {
    if (!Array.isArray(candidateCourseListingResponse)) return [];

    return candidateCourseListingResponse.map((course: any) => ({
      id: course.id,
      label: course.course_name || '',
    }));
  }, [candidateCourseListingResponse]);

  const handleDownload = async (format: string) => {
    if ((candidateValidationListDataResponse?.candidates?.length || 0) === 0) {
      getToast('No Data Available', 'error');
      return;
    }

    if (!format) {
      toast.error('Please select a format');
      return;
    }

    try {
      const res = await candidateReportDownloadApi({
        academicYearId: selectedYear,
        courseId: course,
        format,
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
      console.log(error);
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
      <>
        {(
          courseStatusListingLoading ||
          candidateRejectionListLoading ||
          candidateValidationLoading ||
          candidateCourseListingLoading) && <FullScreenLoader />}

        <TitleHeader
          breadcrumbData={[
            {
              title: 'Dashboard',
              link: '/',
            },
            { title: 'Candidate Management', link: 'candidate-validation' },
          ]}
          title="Candidate Management"
          subtitle={
            <>
              <strong>Note:</strong> Verification process only starts after 100%
              candidates are sent for verification.
            </>
          }
          showYearOption={false}
          selectOpt={selectedYear}
          actionSelect={handleYearChange}
          showBtn={false}
        />

        <Box mb={2}>
          <DataTableGridTable
            key={forceUpdate ? 'force-update' : 'normal'}
            title="Candidate List"
            data={candidateData}
            columns={candidateColumns}
            courseOptions={courseOptions}
            filterStatus={filterStatus}
            setFilterStatus={setFilterStatus}
            search={search}
            setSearch={setSearch}
            setCourse={setCourse}
            status={status}
            course={course}
            setStatus={setStatus}
            onApprove={() => setApprovalModalOpen(true)}
            candidateCourseListingResponse={candidateCourseListingResponse}
            onCourseChange={handleCourseChange}
            courseStatusListingResponse={courseStatusListingResponse}
            handleApplyFilter={handleApplyFilter}
            handleResetFilter={handleResetFilter}
            page={page}
            setPage={setPage}
            pageSize={pageSize}
            setPageSize={setPageSize}
            totalCount={
              candidateValidationListDataResponse?.pagination?.total || 0
            }
            totalStudent={totalStudent}
            handlePageChange={(newPage: number) => setPage(newPage)}
            handleRowChange={(newPageSize: number) => {
              setPageSize(newPageSize);
            }}
            userId={userDetails?.institute?.id}
            downloadOption={downloadOption}
            selectedYear={selectedYear}
            handleSelectionChange={handleSelectionChange}
            selectedIds={selectedIds}
            yearOptions={yearOptions}
            handleYearChange={handleYearChange}
            selectedCourse={selectedCourse}
            setSelectedCourse={(val: string | string[]) => {
              if (Array.isArray(val)) {
                setSelectedCourse(val);
              } else {
                setSelectedCourse([val]);
              }
            }}
            selectedFormat={selectedFormat}
            setSelectedFormat={setSelectedFormat}
            handleDownload={handleDownload}
          />
        </Box>

        <CustomSnackbar
          open={snackbarOpen}
          onClose={() => {
            setSnackbarOpen(false);
            setReasonError(false);
            setAdditionalComments('');
            setSelectedReason('');
          }}
          messageTitle="Submission Successful"
          messageSubtitle={successMessage && successMessage}
        />

        <WrapperModal
          open={rejectionModalOpen}
          title="Non-Recommend Candidate"
          subtitle="Please provide a reason for rejection"
          onClose={() => {
            setRejectionModalOpen(false);
            setReasonError(false);
            setAdditionalComments('');
            setSelectedReason('');
          }}
        >
          <TextField
            select
            fullWidth
            label="Rejection Reason"
            margin="normal"
            value={selectedReason}
            onChange={(e) => {
              setSelectedReason(e.target.value);
              setReasonError(false); // reset error on change
            }}
            error={reasonError}
            helperText={reasonError ? 'Please select a rejection reason.' : ''}
          >
            {Array.isArray(candidateRejectionListResponse) &&
              candidateRejectionListResponse?.map((ele: any, ind: any) => {
                return (
                  <MenuItem key={ind} value={ele?.id}>
                    {ele?.reason ? ele?.reason : ''}
                  </MenuItem>
                );
              })}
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
                    if (!selectedReason) {
                      setReasonError(true);
                      return;
                    }
                    setRejectionModalOpen(false);
                    setReasonError(false);
                  }}
                />
              </Box>
            </Box>
          </Box>
        </WrapperModal>

        <WrapperModal
          open={ApprovalModalOpen}
          onClose={() => setApprovalModalOpen(false)}
          title="Confirm Submission"
          subtitle={`Are you sure you want to send ${
            totalStudent?.yetToBeSentForVerificationCount || 0
          } candidate(s) for verification?`}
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
                  action={() => setApprovalModalOpen(false)}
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
                  action={handleApprove}
                />
              </Box>
            </Box>
          </Box>
        </WrapperModal>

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
      </>
    </Box>
  );
};
export default CandiateValidationPage;
