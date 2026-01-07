// candidate verifocation listing in director

import { Box, Button, Stack, TextField, Typography } from '@mui/material';
import TitleHeader from '../../../components/component/header/TitleHeader';
import CustomButton from '../../../components/atom/button/CustomButton';
import TableWrapper from '../../../components/atom/table/TableWrapper';
import { MRT_ColumnDef } from 'material-react-table';
import { getStatusStyle } from '../../../components/atom/statusColor/StatusColor';
import { useEffect, useMemo, useRef, useState } from 'react';
import WrapperModal from '../../../components/modal/WrapperModal';
import { useNavigate } from 'react-router-dom';
import { directorService } from '../../../services/director/directorService';
import toast from 'react-hot-toast';
import { getUserdetails } from '../../../utils/userUtils/userUtils';
import { instituteService } from '../../../services/institute/instituteService';
import {
  FilterIcon,
  // IconDownload,
  SearchPaymentIcon,
} from '../../../assets/Sidebar/SidebarIcon';
import MultiSelectDropdown from '../../../components/atom/dropDown/MultiSelectDropdown';
import FullScreenLoader from '../../../components/loader/FullScreenLoader';
import FilterPopup from '../../../components/Popup/FilterPopup';
import DownloadIconFormatSelect from '../../../components/atom/downloadButton/DownloadIconFormat';

type Candidate = {
  id?: any;
  instituteId: string;
  courseId: string;
  instituteName: string;
  courseName: string;
  noOfCandidates: number;
  directorStatus: string;
  soStatus: string;
  soApproved: number;
  soRejected: number;
  roStatus: string;
  roApproved: number;
  roRejected: number;
  action: string;
  totalCandidates: number;
};
interface AcademicYearOption {
  id: string;
  label: string;
}
const CandidateVerificationPage = () => {
  const [course, setCourse] = useState<string[]>([]);
  const [status, setStatus] = useState('');
  const anchorRef = useRef<HTMLButtonElement | null>(null);
  const [roApproveModalOpen, setRoApproveModalOpen] = useState(false);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const { academicDetailsResponse } = instituteService();
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState(search);
  const { userId } = getUserdetails();
  const [popupOpen, setPopupOpen] = useState(false);
  const [selectedData, setSelectedData] = useState<
    { instituteId: string; courseId: string }[]
  >([]);
  const [selectedFormat, setSelectedFormat] = useState('');
  const {
    downloadFormatResponse,
    getDownloadFormatApi,
    courseStatusListingResponse,
    courseStatusListingApi,
  } = instituteService();
  const downloadOption = downloadFormatResponse || [];

  const {
    getInstituteListApi,
    instituteListDataResponse,
    instituteListLoading,
    bulkUpdateCandidateStatusApi,
    getDirectorCourseListingApi,
    getDirectorCourseListingResponse,
    getDirectorCourseListingLoading,
    getUserStatusLoading,
    getDownloadInstituteListApi,
  } = directorService();

  const loader =
    instituteListLoading ||
    getDirectorCourseListingLoading ||
    getUserStatusLoading;

  const handleApproveStatus = async (replicate: boolean = false) => {
    try {
      const response = await bulkUpdateCandidateStatusApi({
        directorId: userId,
        action: 'Approved',
        selected: selectedData?.map((item) => ({
          instituteId: item.instituteId,
          courseId: item.courseId,
        })),
        replicate, // true for RO-based approval
      });

      await getInstituteListApi();
      setSelectedData([]);

      if (response.data.created === 0) {
        toast.success('Zero candidates updated.');
      } else {
        toast.success('Candidate approval status updated successfully.');
      }
    } catch (error) {
      console.error(error);
      toast.error('An error occurred while updating candidate status.');
    }
  };

  const navigate = useNavigate();
  const columns: MRT_ColumnDef<Candidate>[] = [
    {
      accessorKey: 'instituteName',
      header: 'Institute Name',
      enableColumnActions: false,
    },

    { accessorKey: 'courseName', header: 'Course', enableColumnActions: false },
    {
      accessorKey: 'totalCandidates',
      header: 'No of Candidates',
      enableColumnActions: false,
    },

    {
      accessorKey: 'soStatus',
      header: 'SO Status',
      Cell: ({ cell }) => {
        const value = cell.getValue<string>();
        return <div style={getStatusStyle(value)}>{value ? value : '-'}</div>;
      },
    },

    {
      accessorKey: 'soRecommended',
      header: 'Approved by SO',
      enableColumnActions: false,
    },
    {
      accessorKey: 'soNotRecommended',
      header: 'Rejected by SO',
      enableColumnActions: false,
    },

    {
      accessorKey: 'roStatus',
      header: 'RO Status',
      Cell: ({ cell }) => {
        const value = cell.getValue<string>();
        return (
          <div style={getStatusStyle(value || '')}>{value ? value : '-'}</div>
        );
      },
    },

    {
      accessorKey: 'roRecommended',
      header: 'Approved by RO',
      enableColumnActions: false,
    },
    {
      accessorKey: 'roNotRecommended',
      header: 'Rejected by RO',
      enableColumnActions: false,
    },
    {
      accessorKey: 'directorStatus',
      header: 'Director Status',
      Cell: ({ cell }) => {
        const value = cell.getValue<string>();
        return <div style={getStatusStyle(value)}>{value ? value : '-'}</div>;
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
              `/candidate-verification/institute-details-director/${instituteId}/${courseId}`
            );
          }
        };

        let buttonLabel = action;
        let buttonStyles: any = {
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
        }else if (action === 'Reverification') {
          buttonStyles.backgroundColor = '#1976D2';
          buttonStyles.color = '#FFFFFF';
          buttonStyles.border = 'none';
          buttonStyles['&:hover'] = { backgroundColor: '#2C2EB5' };
        } else if (action === 'View Detail') {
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
  const [selectedYear, setSelectedYear] = useState<string[]>([]);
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

  useEffect(() => {
    Promise.all([getDirectorCourseListingApi(), courseStatusListingApi()]);
  }, []);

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
      getInstituteListApi({
        page,
        limit: pageSize,
        search: debouncedSearch,
        academicYearIds: selectedYear,
        status,
        course,
      });
      getDownloadFormatApi();
    }
  }, [page, pageSize, debouncedSearch, selectedYear]);

  const handleApplyFilter = () => {
    getInstituteListApi({
      academicYearIds: selectedYear,
      page,
      limit: pageSize,
      search: debouncedSearch,
      status,
      course,
    });
  };

  const handleResetFilter = () => {
    setCourse([]);
    setStatus('');
    getInstituteListApi({
      academicYearIds: selectedYear,
      page,
      limit: pageSize,
      search: debouncedSearch,
      status,
      course,
    });
  };
  const handleDownload = async (format: string) => {
    if (!format) {
      toast.error('Please select a format');
      return;
    }

    try {
      const res = await getDownloadInstituteListApi({
        academicYear: selectedYear,
        page,
        format: format,
        search: search,
        academicYearIds: selectedYear,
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
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        // gap: '16px',
        width: '100%',
      }}
    >
      {loader && <FullScreenLoader />}
      <TitleHeader
        breadcrumbData={[
          { title: 'Dashboard', link: '/' },
          { title: 'Candidate Verification', link: '/candidate-verification' },
        ]}
        title="Candidate Verification"
        subtitle="Verify candidates from different institutes"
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
            <Box sx={{ width: '100%' }}>
              {' '}
              {/*mb={2}*/}
              <Typography
                sx={{
                  fontWeight: '600',
                  fontSize: '18px',
                  textAlign: 'left',
                }}
              >
                Candidate Verification
              </Typography>
            </Box>

            <Box display="flex" gap={2}>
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
              >
                {/* <IconDownload /> */}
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
                     disabled={instituteListDataResponse?.total === 0}
                  />
                </Stack>
              </Box>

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
            </Box>
          </Box>
        </Stack>
      </Box>
      <TableWrapper<any>
        data={instituteListDataResponse?.records || []}
        columns={columns}
        page={page}
        pageSize={pageSize}
        setPage={setPage}
        setPageSize={setPageSize}
        totalCount={instituteListDataResponse?.total || 0}
        handlePageChange={(newPage: number) => setPage(newPage)}
        handleRowChange={(newPageSize: number) => {
          setPageSize(newPageSize);
          // setPage(1);
        }}
        muiTableBodyRowProps={({ row }: any) => {
          const noOfCandidates = row.original.totalCandidates;
          const { courseId, instituteId } = row.original;

          const handleClick = () => {
            if (noOfCandidates > 0) {
              navigate(
                `/candidate-verification/institute-details-director/${instituteId}/${courseId}`
              );
            }
          };

          if (noOfCandidates === 0) {
            return {
              sx: {
                cursor: 'default',
                opacity: 0.6,
                filter: 'blur(0.5px)',
                '&:hover': {
                  backgroundColor: 'transparent',
                },
              },
              title: 'No candidates available',
            };
          } else {
            return {
              onClick: handleClick,
              sx: {
                cursor: 'pointer',
                '&:hover': {
                  backgroundColor: '#f5f5f5',
                },
              },
            };
          }
        }}
      />

      {/* 
      {selectedIds.length >= 2 && ( */}
      <WrapperModal
        open={roApproveModalOpen}
        onClose={() => setRoApproveModalOpen(false)}
        title="Are you sure?"
        subtitle="This action will approve candidates as per RO's approval. It cannot be undone."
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
              onClick={() => setRoApproveModalOpen(false)}
            >
              Cancel
            </Button>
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
              onClick={() => {
                handleApproveStatus(true);
                setRoApproveModalOpen(false);
              }}
            >
              Yes, Proceed
            </Button>
          </Box>
        </Box>
      </WrapperModal>

      {/* )} */}

      <FilterPopup
        open={popupOpen}
        showCoursesData={true}
        anchorEl={anchorRef.current}
        onClose={() => setPopupOpen(false)}
        course={course}
        status={status}
        onCourseChange={setCourse}
        candidateCourseListingResponse={getDirectorCourseListingResponse}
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

export default CandidateVerificationPage;
