import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, TextField, Typography, Stack } from '@mui/material';
import TitleHeader from '../../../components/component/header/TitleHeader';
import TableWrapper from '../../../components/atom/table/TableWrapper';
import { MRT_ColumnDef } from 'material-react-table';
import {
  FilterIcon,
  SearchPaymentIcon,
} from '../../../assets/Sidebar/SidebarIcon';
import CustomButton from '../../../components/atom/button/CustomButton';
import FilterPopup from '../../../components/Popup/FilterPopup';
import { AraSpocService } from '../../../services/araSPOC/AraSpocService';
import { getUserdetails } from '../../../utils/userUtils/userUtils';
import { instituteService } from '../../../services/institute/instituteService';
import FullScreenLoader from '../../../components/loader/FullScreenLoader';
import toast from 'react-hot-toast';
import DownloadIconFormatSelect from '../../../components/atom/downloadButton/DownloadIconFormat';
import MultiSelectDropdown from '../../../components/atom/dropDown/MultiSelectDropdown';
import { getStatusStyle } from '../../../components/atom/statusColor/StatusColor';
import ConfirmationModal from '../../../components/modal/ConfirmationModal';

interface AcademicYearOption {
  id: string;
  label: string;
}

const InstitutePaymentsPage = () => {
  const navigate = useNavigate();
  const [popupOpen, setPopupOpen] = useState(false);
  const [page, setPage] = useState(1);

  const [pageSize, setPageSize] = useState(10);
  const anchorRef = useRef<HTMLButtonElement | null>(null);
  const [rowSelection, setRowSelection] = useState<Record<string, boolean>>({});
  const [selectedYear, setSelectedYear] = useState<string[]>([]);
  // const [selectedPaymentData, setSelectedPaymentData] = useState<{
  //   institute?: string;
  //   course?: string;
  // }>({});

  const {
    getARASpocInstituteListingApi,
    getARASpocInstituteListingResponse,
    ARASpocInstitutePaymentApproveApi,
    ARASpocInstitutePaymentApproveLoading,
    getARASpocCourseListApiLoading,
    // getARASpocInstituteListApi,
    getAllInstitutesAraSpocApi,
    // getARASpocInstituteListResponse,
    getAllInstitutesAraSpocResponse,
    // getARASpocCourseListApi,
    // getARASpocCourseListApiResponse,
    // getARASpocInstituteListLoading,
    getAllDepartmentsAraSpocApi,
    getAllDepartmentsAraSpocResponse,
    getAllDepartmentsAraSpocLoading,
    getAllInstitutesAraSpocLoading,
    getARASpocInstituteListingLoading,
  } = AraSpocService();

  const { downloadFormatResponse, getDownloadFormatApi } = instituteService();

  const downloadOption = downloadFormatResponse || [];
  const [course, setCourse] = useState([]);
  const [modelOpen, setModalOpen] = useState(false);

  const [forceUpdate, setForceUpdate] = useState(false);
  const [status, setStatus] = useState<string>('');
  const [institute, setInstitute] = React.useState<any>([]);

  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const [selectedCourseIds, setSelectedCourseIds] = useState<string[]>([]);

  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const UserDetails = getUserdetails();

  const { academicDetailsResponse } = instituteService();

  const handleYearChange = (event: any) => {
    const value = event.target.value;
    setSelectedYear(typeof value === 'string' ? value.split(',') : value);
  };

  const yearOptions = useMemo(() => {
    if (!Array.isArray(academicDetailsResponse)) return [];
    return academicDetailsResponse.map((year: any) => ({
      id: year.id.toString(),
      label: year.academic_year || year.stream_name || year.course_name || '',
    }));
  }, [academicDetailsResponse]) as AcademicYearOption[];

  const [selectedFormat, setSelectedFormat] = useState('');

  // useEffect(() => {
  //   if (!selectedYear || selectedYear.length === 0) return;
  //   if (selectedYear) {
  //     getARASpocInstituteListApi({
  //       id: selectedYear,
  //     });
  //   }
  //   if (institute && selectedYear) {
  //     getARASpocCourseListApi({
  //       instituteId: institute,
  //       academic_year_id: selectedYear,
  //     });
  //   }
  //   // eslint-disable-next-line react-hooks/exhaustive-deps
  // }, [selectedYear, institute]);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(search);
    }, 1000);

    return () => {
      clearTimeout(handler);
    };
  }, [search]);

  useEffect(() => {
    if (!selectedYear || selectedYear.length === 0) return;

    getARASpocInstituteListingApi({
      id: UserDetails?.araspocId?.id,
      page,
      pageSize,
      search: debouncedSearch,

      status,
      academicYearId: selectedYear,
    });
  }, [page, pageSize, selectedYear, debouncedSearch]);

  useEffect(() => {
    getDownloadFormatApi();
    getAllInstitutesAraSpocApi();
    getAllDepartmentsAraSpocApi();
  }, []);

  const defaultCell = ({ cell }: any) => cell.getValue() || '-';

  const columns: MRT_ColumnDef<any>[] = [
    {
      accessorKey: 'institute_code',
      header: 'Institute Code',
      enableColumnActions: false,
      Cell: defaultCell,
    },
    {
      accessorKey: 'institute_name',
      header: 'Institute Name',
      enableColumnActions: false,
      Cell: defaultCell,
    },
    {
      accessorKey: 'institute_type',
      header: 'Institute Type',
      enableColumnActions: false,
      Cell: defaultCell,
    },
    {
      accessorKey: 'department',
      header: 'Dept Name',
      enableColumnActions: false,
      Cell: defaultCell,
    },
    {
      accessorKey: 'sanctioned_intake',
      header: 'Sanctioned Intake',
      enableColumnActions: false,
      Cell: defaultCell,
    },
    {
      accessorKey: 'cap_intake',
      header: 'CAP Intake',
      enableColumnActions: false,
      Cell: defaultCell,
    },
    {
      accessorKey: 'tfws_seats',
      header: 'TFWS Seats',
      enableColumnActions: false,
      Cell: defaultCell,
    },
    {
      accessorKey: 'ews_seats',
      header: 'EWS Seats',
      enableColumnActions: false,
      Cell: defaultCell,
    },
    {
      accessorKey: 'other_scheme_seats',
      header: 'Any Other Scheme Seats',
      enableColumnActions: false,
      Cell: defaultCell,
    },
    {
      accessorKey: 'total_cap_seats',
      header: 'Total No. of CAP Seats',
      enableColumnActions: false,
      Cell: defaultCell,
    },
    {
      accessorKey: 'total_cap_amount',
      header: 'Cap Amount (Minimum Rs. 20,000/-)',
      enableColumnActions: false,
      Cell: defaultCell,
    },
    {
      accessorKey: 'total_il_intake',
      header: 'IL Intake',
      enableColumnActions: false,
      Cell: defaultCell,
    },
    {
      accessorKey: 'total_il_amount',
      header: 'IL Amount',
      enableColumnActions: false,
      Cell: defaultCell,
    },
    {
      accessorKey: 'total_nri_seats',
      header: 'NRI Seats',
      enableColumnActions: false,
      Cell: defaultCell,
    },
    {
      accessorKey: 'total_nri_amount',
      header: 'NRI Amount',
      enableColumnActions: false,
      Cell: defaultCell,
    },
    {
      accessorKey: 'total_amount_payable_as_processing_fee',
      header: 'Amount Payable as processing FEES',
      enableColumnActions: false,
      Cell: defaultCell,
    },
    {
      accessorKey: 'ara_approval_status',
      header: 'ARA Approval Status',
      enableColumnActions: false,
      Cell: ({ cell }: any) => (
        <div style={getStatusStyle(cell.getValue())}>{cell.getValue()}</div>
      ),
    },
    {
      accessorKey: 'payment_status',
      header: 'Payment Status',
      enableColumnActions: false,
      Cell: ({ cell }: any) => (
        <div style={getStatusStyle(cell.getValue())}>{cell.getValue()}</div>
      ),
    },
    {
      header: 'Action',
      enableColumnActions: false,
      Cell: ({ cell }: any) => {
        const rowData = cell.row.original;
        // console.log(rowData);
        return (
          <Box sx={{ display: 'flex', gap: 1, width: '100%' }}>
            <CustomButton
              name="Change"
              disabled={rowData.ara_approval_status === 'Approved'}
              sx={{
                backgroundColor: 'transparent',
                color:
                  rowData.ara_approval_status === 'Approved'
                    ? '#A3A3A3'
                    : '#212121',
                fontSize: '14px',
                fontWeight: '600',
                padding: '10px 17px',
                border: '1px solid #A3A3A3',
                borderRadius: '8px',
                textTransform: 'none',
              }}
              action={() => {
                navigate(
                  `/institute-payments/payment-details/${rowData.institute_id}/${rowData.department_id}`
                );
              }}
            />
          </Box>
        );
      },
    },
  ];

  // const handleSelectionChange = (selectedRows: Record<string, boolean>) => {
  //   console.log(selectedRows,getARASpocInstituteListingResponse,"selectedRows");
    
  //   const selectedData = Object.keys(selectedRows)
  //     ?.map((key) => {
  //       const course =
  //         getARASpocInstituteListingResponse?.instituteList[parseInt(key)];
  //       return course
  //         ? { instituteId: course?.institute_id, courseId: course?.department_id }
  //         : null;
  //     })
  //     ?.filter(Boolean) as { instituteId: string; courseId: string }[];
  //   const instituteIds = selectedData?.map((data) => data?.institute_id);
  //   const courseIds = selectedData?.map((data) => data?.department_id);
  //   setSelectedIds(instituteIds);
  //   setSelectedCourseIds(courseIds);
  //   setRowSelection(selectedRows);
  // };
  const handleSelectionChange = (selectedRows: Record<string, boolean>) => {
    
    const selectedData = Object.keys(selectedRows)
      ?.map((key) => {
        const course =
          getARASpocInstituteListingResponse?.instituteList[parseInt(key)];
        return course
          ? {
              instituteId: course?.institute_id,
              courseId: course?.department_id,
            }
          : null;
      })
      ?.filter(Boolean) as { instituteId: string; courseId: string }[];

    // Fixed: Access the correct properties from the mapped objects
    const instituteIds = selectedData?.map((data) => data?.instituteId);
    const courseIds = selectedData?.map((data) => data?.courseId);

    setSelectedIds(instituteIds);
    setSelectedCourseIds(courseIds);
    setRowSelection(selectedRows);
  };
  // const handleOpenConfirmApprovalModal = () => {
  //   setConfirmApprovalModalOpen(true);
  // };

  // const handleApprove = async () => {
  //   try {
  //     // const courseApprovals = selectedIds.map((instituteId, index) => ({
  //     //   instituteId,
  //     //   courseIds: Array.isArray(selectedCourseIds[index])
  //     //     ? selectedCourseIds[index]
  //     //     : [selectedCourseIds[index]], // Force single string to array
  //     // }));

  //     // const payload:any = {
  //     //   approvedBy: UserDetails?.araspocId?.id,
  //     //   courseApprovals,
  //     // };

  //     const payload = {
  //       courseApprovals:[
  //         {
  //           // approvedBy: UserDetails?.araspocId?.id,
  //           instituteIds: selectedIds,
  //           courseIds: selectedCourseIds,
  //         },
  //       ]
  //     };

  //     const response = await ARASpocInstitutePaymentApproveApi(payload);

  //     if (response?.status === 200) {
  //       setSelectedIds([]);
  //       setRowSelection({});
  //       setForceUpdate(!forceUpdate);
  //       await getARASpocInstituteListingApi({
  //         id: UserDetails?.araspocId?.id,
  //         page,
  //         pageSize,
  //         search,
  //         status,
  //       });
  //       toast.success(response?.message);
  //       setConfirmApprovalModalOpen(false);
  //     } else {
  //       console.error('Approval API did not return status 200:', response);
  //     }
  //   } catch (error) {
  //     console.error('Error during approve operation:', error);
  //   }
  // };

  const handleApprove = async () => {
    try {
      const grouped: Record<string, string[]> = {};

      selectedIds.forEach((instituteId, index) => {
        const courses = Array.isArray(selectedCourseIds[index])
          ? selectedCourseIds[index]
          : [selectedCourseIds[index]];

        if (grouped[instituteId]) {
          grouped[instituteId].push(...courses);
        } else {
          grouped[instituteId] = [...courses];
        }
      });

      //       const courseApprovals = Object.entries(grouped).map(
      //         ([instituteId, courseIds]) => ({
      //           instituteId: instituteId,
      //           courseIds: [...new Set(courseIds)],
      //         })
      //       );

      //       const payload = {
      //         courseApprovals,
      //       };
      // console.log(payload,"payloadpayloadpayload");
      const courseApprovals = Object.entries(grouped).map(
        ([instituteId, courseIds]) =>
          [...new Set(courseIds)].map((departmentId) => ({
            instituteId,
            departmentId,
          }))
      );

      // flatten nested arrays
      const approvals = courseApprovals.flat();

      const payload = { approvals };

      const response = await ARASpocInstitutePaymentApproveApi(payload);

      if (response?.success) {
        setSelectedIds([]);
        setRowSelection({});
        setForceUpdate(!forceUpdate);
        setModalOpen(false);
        await getARASpocInstituteListingApi({
          id: UserDetails?.araspocId?.id,
          page,
          pageSize,
          search,
          status,
        });
        toast.success(response?.message);
        // toast.success(response?.message);
        setModalOpen(false);
      } else {
        console.error('Approval API did not return status 200:', response);
      }
    } catch (error) {
      console.error('Error during approve operation:', error);
    }
  };

  const handleDownload = async (format: string) => {
    if (!format) {
      toast.error('Please select a format');
      return;
    }

    try {
      // const res = await downloadReportApi({
      //   courseId: '',
      //   status: status?status:'All',
      //   academicYear: selectedYear,
      //   page,

      //   search: debouncedSearch,
      //   format: format,
      // });
      const res = {
        courseId: '',
        status: status ? status : 'All',
        academicYear: selectedYear,
        page,
        format: format,
      };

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
      {(getARASpocInstituteListingLoading ||
        getAllDepartmentsAraSpocLoading ||
        ARASpocInstitutePaymentApproveLoading ||
        getARASpocCourseListApiLoading ||
        getAllInstitutesAraSpocLoading) && <FullScreenLoader />}

      <TitleHeader
        breadcrumbData={[
          {
            title: 'Dashboard',
            link: '/',
          },
          {
            title: 'Institute Payments',
            link: '/institute-payments',
          },
        ]}
        title="Institute Payments"
        subtitle="Review and approve institute payment details"
        showYearOption={false}
        btnName="Add New Director"
        showBtn={false}
        sx={{
          backgroundColor: '#3F41D1',
          color: '#FFFFFF',
          fontSize: '14px',
          fontWeight: '500',
          padding: '12px 24px',
          border: '1px solid #3F41D1',
          borderRadius: '8px',
          textTransform: 'none',
        }}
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
              gap: 2,
            }}
          >
            <Box sx={{ width: '100%', alignContent: 'center' }}>
              <Typography
                sx={{ fontWeight: '600', fontSize: '18px', textAlign: 'left' }}
              >
                Institute List
              </Typography>
            </Box>

            <Box>
              <TextField
                placeholder="Search by Institute Name..."
                size="small"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <Box sx={{ display: 'flex', alignItems: 'center', mr: 1 }}>
                      <SearchPaymentIcon />
                    </Box>
                  ),
                }}
                sx={{
                  width: '288px',
                  height: '40px',
                  fontSize: '14px',
                  fontWeight: '400',
                  '& .MuiOutlinedInput-root': {
                    borderRadius: '8px',
                  },
                }}
              />
            </Box>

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
                  // disabled={getDirectorListResponse?.total === 0}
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
        </Stack>
      </Box>

      <TableWrapper
        key={forceUpdate ? 'force-update' : 'normal'}
        data={getARASpocInstituteListingResponse?.instituteList || []}
        columns={columns}
        enableRowSelection={true}
        onRowSelectionChange={handleSelectionChange}
        rowSelection={rowSelection}
        page={page}
        pageSize={pageSize}
        setPage={setPage}
        setPageSize={setPageSize}
        handlePageChange={(newPage) => setPage(newPage)}
        handleRowChange={(newPageSize) => {
          setPageSize(newPageSize);
          // setPage(1); // reset to page 1 on size change
        }}
        totalCount={getARASpocInstituteListingResponse?.total || 0}
        isLoading={getARASpocInstituteListingLoading}
      />

      {/* buttons */}

      <Box
        sx={{
          display: 'flex',
          justifyContent: 'flex-end',
          width: '100%',
          gap: 2,
        }}
      >
        {/* {selectedData?.length > 0 && ( */}
        {/* <Box>
          <CustomButton
            name="Reject"
            variant="text"
            // disabled={!submitStatus}
            // action={() => setRejectionModalOpen(true)}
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
        </Box> */}
        {/* )} */}

        {Object.keys(rowSelection).length > 0 && (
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
                fontWeight: '500',
                textTransform: 'none',
              }}
            />
          </Box>
        )}
      </Box>

      <FilterPopup
        open={popupOpen}
        anchorEl={anchorRef.current}
        onClose={() => setPopupOpen(false)}
        showCoursesData={false}
        showStatusData={true}
        showDepartment={true}
        showInstitute={true}
        status={status}
        department={Array.isArray(course) ? course : course ? [course] : []}
        institute={institute}
        courseStatusListingResponse={[
          { value: 'Approved', label: 'Approved' },
          { value: 'Pending', label: 'Pending' },
          { value: 'Rejected', label: 'Rejected' },
        ]}
        departmentOptions={getAllDepartmentsAraSpocResponse}
        instituteOptions={getAllInstitutesAraSpocResponse}
        onStatusChange={setStatus}
        onDepartmentChange={setCourse}
        onInstituteChange={setInstitute}
        onReset={async () => {
          await getARASpocInstituteListingApi({
            id: UserDetails?.araspocId?.id,
            academicYearId: selectedYear,
            instituteId: '',
            courseId: '',
            page,
            pageSize,
            search,
            status,
          });
          setCourse([]);
          setStatus('');
          setInstitute([]);
        }}
        onApply={() => {
          getARASpocInstituteListingApi({
            id: UserDetails?.araspocId?.id,
            academicYearId: selectedYear,
            instituteId: Array.isArray(institute)
              ? institute.join(',')
              : institute,
            // courseId: course,

            courseId: Array.isArray(course) ? course.join(',') : course,

            page,
            pageSize,
            search,
            status,
          });
        }}
      />

      <ConfirmationModal
        open={modelOpen}
        onClose={() => setModalOpen(false)}
        title="Confirm Approval"
        subtitle="Are you sure you want to approve the selected payments?"
        onConfirm={handleApprove}
      />
    </Box>
  );
};

export default InstitutePaymentsPage;
