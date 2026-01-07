import {
  Box,
  Menu,
  MenuItem,
  Stack,
  TextField,
  Tooltip,
  Typography,
} from '@mui/material';
import { useEffect, useMemo, useRef, useState } from 'react';
import CustomButton from '../../../components/atom/button/CustomButton';
import TitleHeader from '../../../components/component/header/TitleHeader';
import TableWrapper from '../../../components/atom/table/TableWrapper';
import { instituteService } from '../../../services/institute/instituteService';
import { getStatusStyle } from '../../../components/atom/statusColor/StatusColor';
import {
  CheckMarkIcon,
  FilterIcon,
  GrievanceIcon,
  PdfIcon,
  SearchPaymentIcon,
} from '../../../assets/Sidebar/SidebarIcon';

import { useNavigate } from 'react-router-dom';
import FullScreenLoader from '../../../components/loader/FullScreenLoader';
import WrapperModal from '../../../components/modal/WrapperModal';
import MultiSelectDropdown from '../../../components/atom/dropDown/MultiSelectDropdown';
import FilterPopup from '../../../components/Popup/FilterPopup';
import { getUserdetails } from '../../../utils/userUtils/userUtils';

interface AcademicYearOption {
  id: string;
  label: string;
}

const GrievancePage = () => {
  const navigate = useNavigate();

  const {
    grievanceListingApi,
    grievanceCandidateLoading,
    grievanceCandidatesResponse,
    academicDetailsResponse,
    grievanceByIdApi,
    grievanceCandidateByIdLoading,
    candidateCourseListingApi,
    candidateCourseListingResponse,
    courseStatusListingApi,
    courseStatusListingResponse,
  } = instituteService();
  const [popupOpen, setPopupOpen] = useState(false);
  const anchorRef = useRef<HTMLButtonElement | null>(null);
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const totalCandidate = grievanceCandidatesResponse?.totalCount;
  const [selectedYear, setSelectedYear] = useState<string[]>([]);
  const [selectedDocIds, setSelectedDocIds] = useState<string[]>([]);
  const [openDocument, setOpenDocument] = useState(false);
  const [selectedDocumentPath, setSelectedDocumentPath] = useState('');
  const [reviewModalOpen, setReviewModalOpen] = useState(false);
  const [selectedCandidate, setSelectedCandidate] = useState<any>(null);
  const [course, setCourse] = useState<string[]>([]);
  const [status, setStatus] = useState('');
  const { institute } = getUserdetails();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const toggleDocSelection = (docId: string) => {
    setSelectedDocIds((prev) =>
      prev.includes(docId)
        ? prev.filter((id) => id !== docId)
        : [...prev, docId]
    );
  };

  const yearOptions = useMemo(() => {
    if (!Array.isArray(academicDetailsResponse)) return [];
    return academicDetailsResponse.map((year: any) => ({
      id: year.id.toString(),
      label: year.academic_year || year.stream_name || year.course_name || '',
    }));
  }, [academicDetailsResponse]) as AcademicYearOption[];

  const handleOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleSortSelect = (order: 'asc' | 'desc') => {
    handleClose();

    grievanceListingApi({
      search: debouncedSearch,
      sort: order,
      academicYearId: selectedYear,
      page,
      limit: pageSize,
      status,
      courses: course,
    });
  };

  const columns = [
    {
      header: 'Candidate ID',
      accessorFn: (row: any) => row?.candidate_id ?? '-',
      sortingFn: 'candidateIdNumeric',
    },
    { header: 'Candidate Name', accessorKey: 'name' },
    {
      header: 'Course',
      accessorFn: (row: any) => row.course?.course_name ?? '-',
    },
    { header: 'Department', accessorFn: (row: any) => row?.department ?? '-' },
    {
      header: 'Rejection Date',
      sortingFn: 'dateSorting',
      accessorFn: (row: any) =>
        row?.rejection_date
          ? new Date(row.rejection_date)
              .toLocaleDateString('en-GB')
              .replace(/\//g, '-')
          : '-',
    },

    {
      header: 'Discrepancy Type',
      accessorFn: (row: any) => row?.verificationLog?.discrepancy_type ?? '-',
    },
    {
      header: 'Nature Of Discrepancy',
      accessorFn: (row: any) => row?.verificationLog?.discrepancy_nature ?? '-',
    },

    {
      header: 'Status',
      accessorKey: 'grievance_status',
      Cell: ({ cell }: any) => (
        <div style={getStatusStyle(cell.getValue())}>{cell.getValue()}</div>
      ),
    },
    {
      header: 'Action',
      // accessorKey: 'action',
      Cell: ({ row }: any) => {
        const { grievance_status, id } = row.original;
        const isRaised = grievance_status === 'Raised';

        return (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            {isRaised ? (
              <CustomButton
                name="Review Raised"
                // disabled
                sx={{
                  color: '#FFFFFF',
                  backgroundColor: '#099956',
                  borderRadius: '8px',
                  borderWidth: 1,
                  paddingLeft: '24px',
                  paddingRight: '24px',
                  textTransform: 'none',
                  fontWeight: 600,
                  fontSize: '14px',
                  opacity: 1,
                  gap: '10px',
                  '&:hover': {
                    backgroundColor: '#099956',
                  },
                }}
                action={async () => {
                  try {
                    const response = await grievanceByIdApi(id);
                    setSelectedCandidate(response?.data);
                    setReviewModalOpen(true);
                  } catch (error) {
                    console.error('Failed to fetch grievance data:', error);
                  }
                }}
              />
            ) : (
              <CustomButton
                name="Raise Review"
                sx={{
                  color: '#FFFFFF',
                  backgroundColor: '#F04438',
                  border: '1px solid #F04438',
                  borderRadius: '8px',
                  paddingLeft: '24px',
                  paddingRight: '24px',
                  textTransform: 'none',
                  fontWeight: 600,
                  fontSize: '14px',
                  opacity: 1,
                  gap: '10px',
                  '&:hover': {
                    backgroundColor: 'transparent',
                    color: '#F04438',
                  },
                }}
                action={() => navigate(`/grievances/raise-grievance/${id}`)}
              />
            )}
          </Box>
        );
      },
    },
  ];

  const candidateData1 = useMemo(() => {
    return grievanceCandidatesResponse?.candidates;
  }, [grievanceCandidatesResponse]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 500);

    return () => {
      clearTimeout(timer);
    };
  }, [search]);

  useEffect(() => {
    if (selectedYear?.length > 0) {
      grievanceListingApi({
        search: debouncedSearch,
        academicYearId: selectedYear,
        sort: '',
        page,
        limit: pageSize,
        status,
        courses: course,
      });
    }
  }, [debouncedSearch, selectedYear, page, pageSize]);

  useEffect(() => {
    candidateCourseListingApi(institute);
    courseStatusListingApi();
  }, []);

  const handleYearChange = (event: any) => {
    const value = event.target.value;
    // Convert to array if it's a string (when using multiple selection)
    setSelectedYear(typeof value === 'string' ? value.split(',') : value);
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', width: '100%' }}>
      <>
        <TitleHeader
          breadcrumbData={[
            { title: 'Dashboard', link: '/' },
            { title: 'Review Management', link: '/grievances' },
          ]}
          title="Review Management"
          subtitle="Review and manage candidate Reviews efficiently."
          showYearOption={false}
          showBtn={false}
          selectOpt={selectedYear}
          actionSelect={handleYearChange}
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

        {(grievanceCandidateLoading ||
          grievanceCandidateByIdLoading) && <FullScreenLoader />}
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
                  ? `Total ${totalCandidate} Candidate Found`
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
                placeholder="Search by candidate ID, name, or course..."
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
                  width: '364px',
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

              <Stack
                onClick={handleOpen}
                sx={{
                  gap: 2,
                  height: '40px',
                  width: '40px',
                  background: '#F6F6F6',
                  border: '1px solid #E0E0E0',
                  borderRadius: '8px',
                  alignItems: 'center',
                  justifyContent: 'center',
                  minWidth: 0,
                  cursor: 'pointer',
                }}
              >
                <GrievanceIcon />
              </Stack>

              <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={handleClose}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                transformOrigin={{ vertical: 'top', horizontal: 'right' }}
              >
                <MenuItem onClick={() => handleSortSelect('asc')}>
                  Ascending
                </MenuItem>
                <MenuItem onClick={() => handleSortSelect('desc')}>
                  Descending
                </MenuItem>
              </Menu>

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
          // key={forceUpdate ? 'force-update' : 'normal'}
          data={candidateData1}
          columns={columns}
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
          totalCount={grievanceCandidatesResponse?.totalCount || 0}
        />

        <WrapperModal
          open={reviewModalOpen}
          onClose={() => {
            setReviewModalOpen(false);
            setSelectedCandidate(null);
          }}
          title="Review Management"
          subtitle="Fill in the details to raise a Review for the rejected candidate."
        >
          <Box display="flex" flexWrap="wrap" gap={2} mt={2}>
            <TextField
              fullWidth
              label="Candidate ID"
              value={selectedCandidate?.candidate_id || '-'}
              disabled
              sx={{ flex: '1 1 45%' }}
            />
            <TextField
              fullWidth
              label="Candidate Name"
              value={selectedCandidate?.name || '-'}
              disabled
              sx={{ flex: '1 1 45%' }}
            />
            <TextField
              fullWidth
              label="Course Name"
              value={selectedCandidate?.course_name || '-'}
              disabled
              sx={{ flex: '1 1 45%' }}
            />
            <TextField
              fullWidth
              label="Institute ID"
              value={selectedCandidate?.institute_id || 'N/A'}
              disabled
              sx={{ flex: '1 1 45%' }}
            />
            <TextField
              fullWidth
              label="Institute Name"
              value={selectedCandidate?.institute_name || 'N/A'}
              disabled
              sx={{ flex: '1 1 45%' }}
            />
            <TextField
              fullWidth
              label="Course ID"
              value={selectedCandidate?.course_ids || 'N/A'}
              disabled
              sx={{ flex: '1 1 45%' }}
            />

            <TextField
              fullWidth
              label="Discrepancy Type"
              value={selectedCandidate?.discrepancy_type || 'N/A'}
              disabled
              sx={{ flex: '1 1 45%' }}
            />
            <TextField
              fullWidth
              label="Nature of Discrepancy"
              value={selectedCandidate?.nature_of_discrepancy || 'N/A'}
              disabled
              sx={{ flex: '1 1 45%' }}
            />
            <TextField
              fullWidth
              label="Fee"
              value={selectedCandidate?.fee || 'N/A'}
              disabled
              sx={{ flex: '1 1 100%' }}
            />

            {selectedCandidate?.grievance_documents?.length > 0 ? (
              <Typography
                sx={{ fontSize: '14px', fontWeight: '500', marginTop: '4px' }}
              >
                Uploaded Document
              </Typography>
            ) : (
              ''
            )}

            {/* Uploaded Documents Section */}
            {selectedCandidate?.grievance_documents?.length > 0 ? (
              <Box
                display="flex"
                flexWrap="wrap"
                gap={2}
                // mt={2}
                width="100%"
                justifyContent="flex-start"
              >
                {selectedCandidate.grievance_documents.map(
                  (doc: any, index: number) => {
                    const isSelected = selectedDocIds.includes(doc.id);

                    return (
                      <Box
                        key={doc.id || index}
                        sx={{
                          position: 'relative',
                          width: {
                            xs: '100%',
                            sm: 'calc(50% - 12px)',
                            md: 'calc(33.33% - 16px)',
                            // lg: 'calc(25% - 18px)',
                          },
                          minHeight: '147px',
                          display: 'flex',
                          flexDirection: 'column',
                          border: `2px solid ${
                            isSelected ? '#3F41D1' : '#E0E0E0'
                          }`,
                          borderRadius: '8px',
                          backgroundColor: '#fff',
                          cursor: 'pointer',
                          transition: 'border-color 0.3s',
                        }}
                      >
                        {/* Checkmark if selected */}
                        {isSelected && (
                          <Box
                            onClick={() => toggleDocSelection(doc.id)}
                            sx={{
                              position: 'absolute',
                              top: 8,
                              right: 8,
                              backgroundColor: '#3F41D1',
                              color: '#fff',
                              borderRadius: '50%',
                              width: 20,
                              height: 20,
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              zIndex: 1,
                            }}
                          >
                            <CheckMarkIcon />
                          </Box>
                        )}

                        {/* PDF Icon Box */}
                        <Box
                          sx={{
                            backgroundColor: '#F6F6F6',
                            width: '100%',
                            height: '66px',
                            display: 'flex',
                            justifyContent: 'center',
                            alignItems: 'center',
                            borderBottom: '1px solid #E0E0E0',
                          }}
                        >
                          <PdfIcon />
                        </Box>

                        {/* Info */}
                        <Box
                          sx={{
                            padding: '12px',
                            height: '58px',
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'space-between',
                            // gap: 1,
                          }}
                        >
                          <Tooltip title={doc.name}>
                            {doc.name?.length > 10
                              ? `${doc.name.slice(0, 10)}...`
                              : doc.name}
                          </Tooltip>
                          <Typography
                            sx={{
                              fontSize: '12px',
                              color: '#666666',
                              fontWeight: 500,
                            }}
                          >
                            {doc.size}
                          </Typography>
                          <Typography
                            onClick={(e) => {
                              e.stopPropagation();
                              setOpenDocument(true);
                              setSelectedDocumentPath(doc.path);
                            }}
                            sx={{
                              fontSize: '12px',
                              fontWeight: '700',
                              color: '#3F41D1',
                              textDecoration: 'underline',
                              cursor: 'pointer',
                              '&:hover': {
                                color: '#2e30a3',
                              },
                            }}
                          >
                            View Document
                          </Typography>
                        </Box>
                      </Box>
                    );
                  }
                )}
              </Box>
            ) : (
              <Typography
                sx={{
                  textAlign: 'left',
                  color: '#666',
                  fontSize: '14px',
                  fontWeight: 500,
                  py: 2,
                }}
              >
                No documents found
              </Typography>
            )}
          </Box>
        </WrapperModal>

        <WrapperModal
          open={openDocument}
          onClose={() => setOpenDocument(false)}
          title="View Document"
        >
          <Box sx={{ textAlign: 'center', p: 2 }}>
            {selectedDocumentPath ? (
              <>
                {selectedDocumentPath && selectedDocumentPath.endsWith('.pdf') ? (
                  <iframe
                    src={`${selectedDocumentPath}`}
                    style={{
                      width: '100%',
                      height: '500px',
                      border: 'none',
                    }}
                    title="PDF Document"
                  />
                ) : (
                  <img
                    crossOrigin="anonymous"
                    src={`${selectedDocumentPath}`}
                    style={{
                      maxWidth: '100%',
                      maxHeight: 'auto',
                    }}
                    alt="Document"
                  />
                )}
              </>
            ) : (
              <Typography>No document selected</Typography>
            )}
          </Box>
        </WrapperModal>

        <FilterPopup
          open={popupOpen}
          anchorEl={anchorRef.current}
          onClose={() => setPopupOpen(false)}
          status={status}
          course={course}
          courseStatusListingResponse={courseStatusListingResponse}
          candidateCourseListingResponse={candidateCourseListingResponse}
          onCourseChange={setCourse}
          onStatusChange={setStatus}
          title={'Filter Candidates'}
          subtitle={'Use the filters to refine the list.'}
          onReset={() => {
            setCourse([]);
            setStatus('');
            grievanceListingApi({
              search: debouncedSearch,
              academicYearId: selectedYear,
              courses: [],
              status: '',
              page,
              limit: pageSize,
            });
          }}
          onApply={() => {
            grievanceListingApi({
              search: debouncedSearch,
              academicYearId: selectedYear,
              courses: course,
              status: status,
              page,
              limit: pageSize,
            });
          }}
        />
      </>
    </Box>
  );
};
export default GrievancePage;
