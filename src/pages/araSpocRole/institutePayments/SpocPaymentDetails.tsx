import { Box, Divider, Stack, TextField, Typography } from '@mui/material';
import TitleHeader from '../../../components/component/header/TitleHeader';
import CustomButton from '../../../components/atom/button/CustomButton';
import TableWrapper from '../../../components/atom/table/TableWrapper';
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { instituteService } from '../../../services/institute/instituteService';
import FullScreenLoader from '../../../components/loader/FullScreenLoader';
import { MRT_ColumnDef } from 'material-react-table';
import toast from 'react-hot-toast';
import {
  // FilterIcon,
  SearchPaymentIcon,
} from '../../../assets/Sidebar/SidebarIcon';
import DownloadIconFormatSelect from '../../../components/atom/downloadButton/DownloadIconFormat';
import ConfirmationModal from '../../../components/modal/ConfirmationModal';
import PaymentFormModal from '../../../components/modal/PaymentFormModal';
import { AraSpocService } from '../../../services/araSPOC/AraSpocService';
// import FilterPopup from '../../../components/Popup/FilterPopup';

type CoursePayment = {
  course_name: string | null;
  course_choice_code: string | null;
  sanctioned_intake: number | null;
  cap_intake: number | null;
  tfws_seats: number | null;
  ews_seats: number | null;
  other_scheme_seats: number | null;
  total_cap_seats: number | null;
  il_intake: number | null;
  nri_seats: number | null;
  payment_amount: number | null;
};

const SpocPaymentDetails = () => {
  // const anchorRef = useRef<HTMLButtonElement | null>(null);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const { instituteId, departmentId } = useParams();
  const [modelOpen, setModalOpen] = useState(false);
  const [paymentModal, setPaymentModal] = useState(false);
  const [totalFee, setTotalFee] = useState('');
  const [remarks, setRemarks] = useState('');
  const [errors, setErrors] = useState({ totalFee: '', remarks: '' });
  const [search, setSearch] = useState('');
  const [course, setCourse] = useState('');
  const [confirmModelOpen, setConfirmModalOpen] = useState(false);
  const navigate = useNavigate();
  const [selectedFormat, setSelectedFormat] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');

  const {
    getARASpocInstituteDepartmentReportApi,
    getARASpocInstituteDepartmentReportResponse,
    getARASpocInstituteDepartmentReportLoading,
    ARASpocInstitutePaymentApi,
    ARASpocInstitutePaymentLoading,
    ARASpocInstitutePaymentApproveApi,
    ARASpocInstitutePaymentApproveLoading,
  } = AraSpocService();

  // const instituteData = getARASpocInstituteDepartmentReportResponse?.institute;
  const instituteData = getARASpocInstituteDepartmentReportResponse;

  const showTotalFee =
    getARASpocInstituteDepartmentReportResponse?.data?.totalFee || '-';

  const academicYear =
    getARASpocInstituteDepartmentReportResponse?.data?.academicYear || '-';

  const { downloadFormatResponse, getDownloadFormatApi } = instituteService();

  const downloadOption = downloadFormatResponse || [];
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
        // academicYear: selectedYear,
        page,

        // search: debouncedSearch,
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

  // const onMakePaymentClick = () => {
  //   const amount = getARASpocInstituteDepartmentReportResponse?.total_amount_pending;
  //   const instituteId = instituteData?.id;

  //   if (!amount || amount <= 0) {
  //     toast.error('Payment amount must be greater than zero.');
  //     return;
  //   }

  //   setSelectedPaymentDetails({
  //     instituteId,
  //     courseIds:
  //       getARASpocInstituteDepartmentReportResponse?.courses?.map(
  //         (course: any) => course.course_id
  //       ) || [],
  //     status: 'done',
  //     paymentMode: 'Online',
  //     customerEmail: instituteData?.email || 'institute@example.com',
  //     customerPhone: instituteData?.phone || '9876543210',
  //     remarks: `Payment for ${academicYear?.academic_year} academic year`,
  //   });

  //   setModalOpen(true);
  // };

  const clearForm = () => {
    setTotalFee('');
    setRemarks('');
    setErrors({ totalFee: '', remarks: '' });
  };

  const validateForm = () => {
    const newErrors = { totalFee: '', remarks: '' };

    if (!totalFee.trim()) {
      newErrors.totalFee = 'Total fee is required';
    } else if (isNaN(Number(totalFee)) || Number(totalFee) <= 0) {
      newErrors.totalFee = 'Please enter a valid number greater than 0';
    }

    if (!remarks.trim()) {
      newErrors.remarks = 'Remarks is required';
    }

    setErrors(newErrors);
    return !newErrors.totalFee && !newErrors.remarks;
  };

  const handleApprove = async () => {
    try {
      const payload = {
        approvals: [
          {
            instituteId,
            departmentId,
          },
        ],
      };

      const response = await ARASpocInstitutePaymentApproveApi(payload);

      if (response?.success) {
        setConfirmModalOpen(false);
        await getARASpocInstituteDepartmentReportApi({
          instituteId,
          departmentId,
          page,
          pageSize,
          search: debouncedSearch,
        });
        toast.success(response?.message || 'Payment approved successfully');
      }
    } catch (error) {
      console.error('Error approving payment:', error);
      toast.error('Failed to approve payment');
    }
  };

  const handleSaveChanges = async () => {
    const isTotalFeeEmpty = totalFee.trim() === '';
    const isTotalFeeNotNumber = isNaN(Number(totalFee));
    const isRemarksEmpty = remarks.trim() === '';

    const newErrors = {
      totalFee: isTotalFeeEmpty
        ? 'Total Fee is required'
        : isTotalFeeNotNumber
        ? 'Total Fee must be a number'
        : '',
      remarks: isRemarksEmpty ? 'Remarks are required' : '',
    };

    setErrors(newErrors);

    const hasError = Object.values(newErrors).some((error) => error !== '');
    if (hasError) return;

    try {
      const res = await ARASpocInstitutePaymentApi(instituteId, course, {
        totalFee,
        remarks,
      });

      if (res.status === 200) {
        setPaymentModal(false);
        setTotalFee('');
        setRemarks('');
        setModalOpen(false);
        await getARASpocInstituteDepartmentReportApi({
          instituteId,
          departmentId,
          page,
          pageSize,
          search: debouncedSearch,
        });

        toast.success(res?.message);
      }
    } catch (error) {
      console.error('Failed to update amount:', error);
    }
  };

  useEffect(() => {
    if (instituteId && departmentId) {
      getARASpocInstituteDepartmentReportApi({
        instituteId,
        departmentId,
        page,
        pageSize,
        search: debouncedSearch,
      });
    }
  }, [instituteId, departmentId, page, pageSize, debouncedSearch]);

  useEffect(() => {
    getDownloadFormatApi();
  }, []);

  const columns: MRT_ColumnDef<CoursePayment>[] = [
    {
      accessorKey: 'courseName',
      header: 'Course Name',
      Cell: ({ cell }) => cell.getValue<string>() ?? '-',
    },
    {
      accessorKey: 'courseCode',
      header: 'Course Code',
      Cell: ({ cell }) => cell.getValue<string>() ?? '-',
    },
    {
      accessorKey: 'sanctionedIntake',
      header: 'Sanctioned Intake',
      Cell: ({ cell }) => cell.getValue<number>() ?? '-',
    },
    {
      accessorKey: 'capIntake',
      header: 'CAP Intake',
      Cell: ({ cell }) => cell.getValue<number>() ?? '-',
    },
    {
      accessorKey: 'tfwsSeats',
      header: 'TFWS Seats',
      Cell: ({ cell }) => cell.getValue<number>() ?? '-',
    },
    {
      accessorKey: 'ewsSeats',
      header: 'EWS Seats',
      Cell: ({ cell }) => cell.getValue<number>() ?? '-',
    },
    {
      accessorKey: 'otherScheme',
      header: 'Other Scheme Seats',
      Cell: ({ cell }) => cell.getValue<number>() ?? '-',
    },
    {
      accessorKey: 'totalCapSeats',
      header: 'Total CAP Seats',
      Cell: ({ cell }) => cell.getValue<number>() ?? '-',
    },
    {
      accessorKey: 'ilIntake',
      header: 'IL Intake',
      Cell: ({ cell }) => cell.getValue<number>() ?? '-',
    },
    {
      accessorKey: 'nriSeats',
      header: 'NRI Seats',
      Cell: ({ cell }) => cell.getValue<number>() ?? '-',
    },
    {
      accessorKey: 'paymentAmount',
      header: 'Payment Amount',
      Cell: ({ cell }) => {
        const value = cell.getValue<number>();
        return value != null ? `₹ ${value.toLocaleString('en-IN')}` : '-';
      },
    },

    {
      accessorKey: 'remarks',
      header: 'Remarks',
      Cell: ({ cell }) => cell.getValue<string>() ?? '-',
    },

    {
      header: 'Action',
      enableColumnActions: false,
      Cell: ({ cell }: any) => {
        const rowData = cell.row.original;
        console.log(rowData);
        return (
          <Box sx={{ display: 'flex', gap: 1, width: '100%' }}>
            <CustomButton
              name="Change"
              sx={{
                backgroundColor: 'transparent',
                color: '#212121',
                fontSize: '14px',
                fontWeight: '600',
                padding: '10px 17px',
                border: '1px solid #A3A3A3',
                borderRadius: '8px',
                textTransform: 'none',
              }}
              action={() => {
                clearForm();
                setCourse(rowData.course_id);
                setPaymentModal(true);
              }}
            />
          </Box>
        );
      },
    },
  ];
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(search);
    }, 1000);

    return () => {
      clearTimeout(handler);
    };
  }, [search]);
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        width: '100%',
      }}
    >
      {(getARASpocInstituteDepartmentReportLoading ||
        ARASpocInstitutePaymentApproveLoading ||
        ARASpocInstitutePaymentLoading) && <FullScreenLoader />}
      <TitleHeader
        breadcrumbData={[
          { title: 'Dashboard', link: '/' },
          { title: 'Institute Payments', link: '/institute-payments' },
          { title: 'Payment Details', link: '#' },
        ]}
        title="Payment Details"
        subtitle="Update the total fee and provide remarks for the change."
        showYearOption={false}
        showBtn={false}
        showBackButton={true}
        onBackClick={() => navigate('/institute-payments')}
      />

      <Box
        sx={{
          border: '1px solid #e0e0e0',
          borderRadius: '8px',
          p: 2,
          marginBottom: 2,
          backgroundColor: '#fafafa',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        {/* Institute Name */}
        <Box sx={{ flex: 1 }}>
          <Typography
            sx={{ fontSize: '12px', fontWeight: 400, color: '#888888' }}
          >
            Institute Name
          </Typography>
          <Typography
            sx={{ fontSize: '14px', fontWeight: 600, color: '#000000' }}
          >
            {instituteData?.data?.instituteName || 'N/a'}
          </Typography>
        </Box>

        <Divider
          orientation="vertical"
          flexItem
          sx={{ mx: 2, height: 'auto', borderColor: '#e0e0e0' }}
        />

        {/* Academic Year */}
        <Box sx={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
          <Typography
            sx={{
              textAlign: 'center',
              fontSize: '12px',
              fontWeight: 400,
              color: '#888888',
            }}
          >
            Academic Year
          </Typography>
          <Typography
            sx={{
              textAlign: 'center',
              fontSize: '14px',
              fontWeight: 600,
              color: '#000000',
            }}
          >
            {academicYear || 'N/a'}
          </Typography>
        </Box>

        <Divider
          orientation="vertical"
          flexItem
          sx={{ mx: 2, height: 'auto', borderColor: '#e0e0e0' }}
        />

        {/* Number of Candidates */}
        <Box sx={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
          <Typography
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '12px',
              fontWeight: 400,
              color: '#888888',
            }}
          >
            Number of Candidates
          </Typography>
          <Typography
            sx={{
              textAlign: 'center',
              fontSize: '14px',
              fontWeight: 600,
              color: '#000000',
            }}
          >
            {getARASpocInstituteDepartmentReportResponse?.data
              ?.overallCandidateCount || 'N/a'}
          </Typography>
        </Box>

        <Divider
          orientation="vertical"
          flexItem
          sx={{ mx: 2, height: 'auto', borderColor: '#e0e0e0' }}
        />

        {/* Due Date */}
        <Box sx={{ flex: 1 }}>
          <Typography
            sx={{
              textAlign: 'end',
              fontSize: '12px',
              fontWeight: 400,
              color: '#888888',
            }}
          >
            Due Date
          </Typography>
          <Typography
            sx={{
              textAlign: 'end',
              fontSize: '14px',
              fontWeight: 600,
              color: '#000000',
            }}
          >
            {getARASpocInstituteDepartmentReportResponse?.data?.dueDate ||
              ' - '}
          </Typography>
        </Box>
      </Box>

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
              width: '100%',
            }}
          >
            <Box
              // mb={2}
              sx={{
                width: '100%',
                display: 'flex',
                gap: 2,
                alignItems: 'center',
              }}
            >
              <Typography
                sx={{
                  fontWeight: '600',
                  fontSize: '18px',
                  textAlign: 'left',
                }}
              >
                Payment Details
              </Typography>
            </Box>

            <Box
              sx={{
                display: 'flex',
                width: '100%',
                gap: 1,
                justifyContent: 'end',
              }}
            >
              <Stack
                sx={{ flexGrow: 1 }}
                direction="row"
                spacing={'20px'}
                alignItems="center"
                justifyContent="end"
              >
                <TextField
                  placeholder="Search by Course name..."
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

                {/* <Box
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
                  // onClick={() => setPopupOpen((prev) => !prev)}
                >
                  <FilterIcon />
                </Box> */}
              </Stack>
            </Box>
          </Box>
        </Stack>
      </Box>
      <TableWrapper
        // key={forceUpdate ? 'force-update' : 'normal'}
        data={getARASpocInstituteDepartmentReportResponse?.data?.courses || []}
        columns={columns}
        enableRowSelection={false}
        // onRowSelectionChange={handleSelectionChange}
        page={page}
        pageSize={pageSize}
        setPage={setPage}
        setPageSize={setPageSize}
        totalCount={
          getARASpocInstituteDepartmentReportResponse?.pagination?.totalRecords
        }
        handlePageChange={(newPage: number) => setPage(newPage)}
        handleRowChange={(newPageSize: number) => {
          setPageSize(newPageSize);
          // setPage(1);
        }}
      />

      {/* Grand Total Fee Display */}
      <Box px={2} py={1.5} bgcolor="#F9FAFB">
        <Stack direction="row" justifyContent="end">
          <Typography
            sx={{
              fontSize: '14px',
              fontWeight: '500',
              lineHeight: '18px',
            }}
            color="#212121"
          >
            Grand Total Fee
          </Typography>
          <Typography
            sx={{
              fontSize: '16px',
              fontWeight: '600',
              lineHeight: '18px',
            }}
            color="#212121"
          >
            {showTotalFee != null
              ? ` ₹ ${showTotalFee.toLocaleString('en-IN')}`
              : '₹ 0'}
          </Typography>
        </Stack>
      </Box>

      {getARASpocInstituteDepartmentReportResponse?.data?.isApproved !==
        'Approved' && (
        <Box mt={3} display="flex" justifyContent="flex-end" gap={2}>
          <CustomButton
            variant="contained"
            name="Approve"
            sx={{
              backgroundColor: '#099956',
              color: '#FFFFFF',
              gap: '10px',
              fontSize: '14px',
              fontWeight: '500',
              padding: '12px 24px',
              borderRadius: '8px',
              textTransform: 'none',
            }}
            action={() => setConfirmModalOpen(true)}
          />
        </Box>
      )}

      <ConfirmationModal
        open={modelOpen}
        onClose={() => {
          {
            setModalOpen(false);
            clearForm();
          }
        }}
        onConfirm={handleSaveChanges}
      />

      <PaymentFormModal
        open={paymentModal}
        onClose={() => {
          {
            setPaymentModal(false);
            clearForm();
          }
        }}
        onSave={() => {
          if (validateForm()) {
            setPaymentModal(false);
            setModalOpen(true);
          }
        }}
        totalFee={totalFee}
        setTotalFee={setTotalFee}
        remarks={remarks}
        setRemarks={setRemarks}
        errors={errors}
        setErrors={setErrors}
      />

      <ConfirmationModal
        open={confirmModelOpen}
        onClose={() => setConfirmModalOpen(false)}
        title="Confirm Approval"
        subtitle="Are you sure you want to approve the payments?"
        onConfirm={handleApprove}
      />
    </Box>
  );
};

export default SpocPaymentDetails;
