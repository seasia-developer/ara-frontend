import {
  Box,
  Button,
  IconButton,
  Modal,
  Paper,
  Stack,
  Typography,
} from '@mui/material';
import TableWrapper from '../../../components/atom/table/TableWrapper';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  DownloadIcon,
  FilterIcon,
  GreenTickIcon,
  PaymentStatusIcon,
} from '../../../assets/Sidebar/SidebarIcon';
import SelectOpt from '../../../components/atom/selectopt/SelectOpt';
import { instituteService } from '../../../services/institute/instituteService';
import moment from 'moment';
import FullScreenLoader from '../../../components/loader/FullScreenLoader';
import WrapperModal from '../../../components/modal/WrapperModal';
import CustomButton from '../../../components/atom/button/CustomButton';
import CloseIcon from '@mui/icons-material/Close';
import StatusCards from '../../../components/cards/StatusCards';
import { getStatusStyle } from '../../../components/atom/statusColor/StatusColor';
import TitleHeader from '../../../components/component/header/TitleHeader';
import { getUserdetails } from '../../../utils/userUtils/userUtils';
import { useNavigate } from 'react-router-dom';
import FilterPopup from '../../../components/Popup/FilterPopup';

const PaymentPage = () => {
  const navigate = useNavigate();
  const userDetails = getUserdetails();

  const [modelOpen, setModalOpen] = useState(false);
  const [successModal, setSuccessModal] = useState(false);
  // const [selectedCourseId, setSelectedCourseId] = useState('');
  const [selectedYear, setSelectedYear] = useState('');
  const [course, setCourse] = useState<string[]>([]);
  const [popupOpen, setPopupOpen] = useState(false);
  // For Payment History Table
  const [paymentHistoryPage, setPaymentHistoryPage] = useState(1);
  const [paymentHistoryPageSize, setPaymentHistoryPageSize] = useState(10);
  // For Pending Payments Table (already exists, rename if needed)
  const [pendingPaymentsPage, setPendingPaymentsPage] = useState(1);
  const [pendingPaymentsPageSize, setPendingPaymentsPageSize] = useState(10);

  const anchorRef = useRef<HTMLButtonElement | null>(null);

  const handleCancel = () => {
    setModalOpen(false);
  };

  const {
    academicDetailsResponse,
    getInstitutePaymentApi,
    getApplicationPaymentResponse,
    getInstitutePendingPaymentApi,
    getInstitutePendingPaymentResponse,
    getInstitutePendingPaymentLoading,
    getApplicationPaymentLoading,
    getInstitutePaymentSummaryApi,
    getInstitutePaymentSummaryLoading,
    getInstitutePaymentSummaryResponse,
    candidateCourseListingApi,
    candidateCourseListingResponse,
    courseStatusListingLoading,
  } = instituteService();

  const handleYearChange = (e: any) => {
    setSelectedYear(e.target.value);
  };

  // const handleCourseChange = (e: any) => {
  //   setSelectedCourseId(e.target.value);
  // };

  const cardData = [
    {
      title: 'Total Payment Made',
      value: `₹${new Intl.NumberFormat('en-IN').format(
        getInstitutePaymentSummaryResponse?.totalPaidAmount ?? 0
      )}`,
      icon: <PaymentStatusIcon />,
      // progress: null,
    },
    {
      title: 'Total Payment Pending',
      value: `₹${new Intl.NumberFormat('en-IN').format(
        getInstitutePaymentSummaryResponse?.totalPendingAmount ?? 0
      )}`,
      icon: <PaymentStatusIcon />,
      // progress: null,
    },
  ];

  const paymentHistoryColumns = useMemo(
    () => [
      {
        header: 'Academic Year',
        accessorFn: (row: any) => row?.academic_year || '-',
      },
      {
        header: 'Course Code',
        accessorFn: (row: any) => row?.choice_code_display || '-',
      },
      {
        header: 'Course Name',
        accessorFn: (row: any) => row?.course_name || '-',
      },
      {
        header: 'Payment Amount',
        accessorFn: (row: any) => row?.total_fee ? `₹${Intl.NumberFormat('en-IN').format(row.total_fee)}` : '-',
        // accessorFn: (row) => {
        //   const [paid, total] = (row.paid_share || '0 / 0')
        //     .split('/')
        //     .map((v: any) => Number(v.trim()));

        //   const formattedPaid = isNaN(paid)
        //     ? '₹0'
        //     : `₹${Intl.NumberFormat('en-IN').format(paid)}`;
        //   const formattedTotal = isNaN(total)
        //     ? '₹0'
        //     : `₹${Intl.NumberFormat('en-IN').format(total)}`;

        //   return `${formattedPaid} / ${formattedTotal}`;
        // },
      },
      {
        header: 'Payment Date',
        sortingFn: 'dateSorting',
        accessorFn: (row: any) =>
          row?.payment_date && moment(row.payment_date).isValid()
            ? new Date(row.payment_date)
                .toLocaleDateString('en-GB')
                .replace(/\//g, '-')
            : '-',
      },

      {
        header: 'Transaction ID',
        accessorFn: (row) => row.transaction_id || '-',
      },
      {
        header: 'Payment Status',
        accessorKey: 'status',
        Cell: ({ cell }: any) => (
          <div style={getStatusStyle(cell.getValue())}>{cell.getValue()}</div>
        ),
      },
      {
        header: 'Receipt',
        Cell: () => (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <DownloadIcon />
          </Box>
        ),
      },
    ],
    []
  );

  const pendingPaymentColumns = useMemo(
    () => [
      {
        header: 'Academic Year',
        accessorKey: 'academic_year',
      },
      {
        header: 'Course Code',
        accessorFn: (row: any) => row?.course_choice_code || '-',
      },
      {
        header: 'Students',
        accessorFn: (row: any) => row?.course_choice_code || '-',
      },
      {
        header: 'Course Name',
        accessorFn: (row: any) => row?.course_name || '-',
      },
      {
        header: 'Payment Amount',
        accessorFn: (row: any) =>
          row.total_unpaid_amount === 0
            ? '₹0'
            : row.total_unpaid_amount
            ? `₹${Intl.NumberFormat('en-IN').format(row.total_unpaid_amount)}`
            : '-',
      },
      {
        header: 'Due Date',
        sortingFn: 'dateSorting',
        accessorFn: (row: any) =>
          row?.due_date && moment(row.due_date).isValid()
            ? new Date(row.due_date)
                .toLocaleDateString('en-GB')
                .replace(/\//g, '-')
            : '-',
      },

      {
        header: 'Receipt',
        accessorKey: 'receipt',
        Cell: ({ row }: any) => {
          return (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Button
                variant="contained"
                // onClick={handleMakePayment}
                onClick={() =>
                  navigate(
                    `/payments/payment-details/${row.original?.academic_year_id}`
                  )
                }
                disabled={
                  !row.original.total_unpaid_amount ||
                  row.original.total_unpaid_amount <= 0
                }
                sx={{
                  width: '146px',
                  backgroundColor: '#3F41D1',
                  color: '#FFFFFF',
                  border: '1px solid #3F41D1',
                  borderRadius: '8px',
                  textTransform: 'none',
                  boxShadow: 'none',
                  transition: 'all 0.2s ease-in-out',
                  '&:hover': {
                    backgroundColor: 'transparent',
                    color: '#3F41D1',
                    border: '1px solid #3F41D1',
                  },
                  '&.Mui-disabled': {
                    backgroundColor: '#E0E0E0',
                    color: '#9E9E9E',
                    border: '1px solid #E0E0E0',
                    cursor: 'not-allowed',
                  },
                }}
              >
                Payment Details
              </Button>
            </Box>
          );
        },
      },
    ],
    []
  );

  const fetchPaymentHistory = (courseFilter = course) => {
    if (selectedYear) {
      getInstitutePaymentApi({
        academicYearId: selectedYear,
        search: '',
        course: courseFilter,
        page: paymentHistoryPage,
        limit: paymentHistoryPageSize,
      });
    }
  };

  useEffect(() => {
    fetchPaymentHistory();
  }, [
    selectedYear,
    paymentHistoryPage,
    paymentHistoryPageSize,
    // course,
  ]);

  useEffect(() => {
    getInstitutePaymentSummaryApi();
  }, []);

  useEffect(() => {
    getInstitutePendingPaymentApi({
      page: pendingPaymentsPage,
      limit: pendingPaymentsPageSize,
    });
  }, [pendingPaymentsPage, pendingPaymentsPageSize]);

  useEffect(() => {
    candidateCourseListingApi({ id: userDetails?.institute?.id });
  }, []);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    if (successModal) {
      timer = setTimeout(() => {
        setSuccessModal(false);
      }, 500); // Auto-close after 3 seconds
    }
    return () => clearTimeout(timer);
  }, [successModal]);

  // const rawCourses = Array.isArray(candidateCourseListingResponse)
  //   ? candidateCourseListingResponse
  //   : candidateCourseListingResponse?.courses ||
  //     candidateCourseListingResponse?.data ||
  //     [];

  // const courseOptions = [{ id: 'All', label: 'All Courses' }, ...rawCourses];

  useEffect(() => {
    if (academicDetailsResponse?.length > 0 && !selectedYear) {
      setSelectedYear(academicDetailsResponse[0]?.id || '');
    }
  }, [academicDetailsResponse]);

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', width: '100%' }}>
      <>
        <TitleHeader
          breadcrumbData={[
            { title: 'Dashboard', link: '/' },
            { title: 'Payment Management', link: '#' },
          ]}
          title="Payment Management"
          subtitle="Manage payments, view transaction history, and download receipts."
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

        <Box
          display="flex"
          justifyContent="space-between"
          alignItems="center"
          // mb={3}
        >
          {(getInstitutePendingPaymentLoading ||
            getInstitutePaymentSummaryLoading ||
            getApplicationPaymentLoading ||
            courseStatusListingLoading) && <FullScreenLoader />}
        </Box>
        <Box mb={4} sx={{ width: '100%' }}>
          <StatusCards data={cardData} />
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
            <Box mb={1} mt={1} sx={{ width: 'auto' }}>
              <Typography
                sx={{
                  fontWeight: '600',
                  fontSize: '18px',
                  textAlign: 'left',
                }}
              >
                Pending Payments
              </Typography>
            </Box>
          </Stack>

          <TableWrapper
            data={getInstitutePendingPaymentResponse?.pendingPayments}
            columns={pendingPaymentColumns}
            page={pendingPaymentsPage}
            pageSize={pendingPaymentsPageSize}
            setPage={setPendingPaymentsPage}
            setPageSize={setPendingPaymentsPageSize}
            handlePageChange={(newPage: number) => {
              setPendingPaymentsPage(newPage);
            }}
            handleRowChange={(newSize: number) => {
              setPendingPaymentsPageSize(newSize);
            }}
            totalCount={
              getInstitutePendingPaymentResponse?.pagination?.total || 0
            }
          />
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
            <Box sx={{ width: 'auto', alignItems: 'center' }}>
              <Typography
                sx={{
                  fontWeight: '600',
                  fontSize: '18px',
                  textAlign: 'left',
                }}
              >
                Payment History
              </Typography>
            </Box>

            <Stack
              sx={{ flexGrow: 1 }}
              direction="row"
              spacing={2}
              alignItems="center"
              justifyContent="end"
            >
              <Stack direction="row" spacing={1}>
                <SelectOpt
                  title="Filter by Year"
                  onChange={(value: string) => handleYearChange(value)}
                  listArray={[
                    { id: 'All', label: 'All Years' },
                    ...(Array.isArray(academicDetailsResponse)
                      ? academicDetailsResponse
                      : []),
                  ]}
                  value={selectedYear}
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
          <TableWrapper
            data={getApplicationPaymentResponse?.payments}
            columns={paymentHistoryColumns}
            page={paymentHistoryPage}
            pageSize={paymentHistoryPageSize}
            setPage={setPaymentHistoryPage}
            setPageSize={setPaymentHistoryPageSize}
            handlePageChange={(newPage: number) => {
              setPaymentHistoryPage(newPage);
            }}
            handleRowChange={(newSize: number) => {
              setPaymentHistoryPageSize(newSize);
            }}
            totalCount={getApplicationPaymentResponse?.pagination?.total || 0}
          />
        </Box>

          {/* Grand Total Fee Display */}
      <Box px={4} py={1.5} bgcolor="#F9FAFB">
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
        >
          <Typography
            sx={{
              fontSize: '14px',
              fontWeight: '500',
              lineHeight: '18px',
            }}
            color="#212121"
          >
            Total Fee
          </Typography>
          <Typography
            sx={{
              fontSize: '16px',
              fontWeight: '600',
              lineHeight: '18px',
            }}
            color="#212121"
          >
            {getApplicationPaymentResponse?.totalCourseFee != null
              ? `₹ ${getApplicationPaymentResponse.totalCourseFee.toLocaleString(
                  'en-IN'
                )}`
              : '₹ 0'} 
              
          </Typography>
        </Stack>
      </Box>

        <WrapperModal
          open={modelOpen}
          onClose={() => setModalOpen(false)}
          title="Confirm Submission"
          subtitle="Do you want to proceed with making a payment."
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
                  // action={handleSuccessPayment}
                />
              </Box>
            </Box>
          </Box>
        </WrapperModal>

        <Modal open={successModal} onClose={() => setSuccessModal(false)}>
          <Box
            display="flex"
            justifyContent="center"
            alignItems="center"
            height="100vh"
          >
            <Paper
              elevation={3}
              sx={{
                position: 'relative',
                alignItems: 'center',
                gap: 2,
                p: 3,
                borderRadius: 3,
                width: 500,
              }}
            >
              <IconButton
                onClick={() => setSuccessModal(false)}
                sx={{
                  position: 'absolute',
                  top: 8,
                  right: 8,
                }}
              >
                <CloseIcon />
              </IconButton>
              <Box
                sx={{
                  width: 40,
                  height: 40,
                }}
              >
                <GreenTickIcon />
              </Box>
              <Box>
                <Typography variant="h6" fontWeight="600">
                  Payment Successfully
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Thank you! Your application has been successfully submitted.
                </Typography>
              </Box>
            </Paper>
          </Box>
        </Modal>

        <FilterPopup
          open={popupOpen}
          anchorEl={anchorRef.current}
          onClose={() => setPopupOpen(false)}
          course={course}
          candidateCourseListingResponse={candidateCourseListingResponse}
          onCourseChange={setCourse}
          title={'Filter Payment History'}
          subtitle={'Use the filters to refine the payment history list.'}
          onReset={() => {
            setCourse([]);
            fetchPaymentHistory([]);
          }}
          onApply={() => {
            fetchPaymentHistory();
          }}
          showStatusData={false}
        />
      </>
    </Box>
  );
};

export default PaymentPage;
