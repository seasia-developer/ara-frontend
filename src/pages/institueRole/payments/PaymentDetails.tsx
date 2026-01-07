import { Box, Divider, Stack, Typography } from '@mui/material';
import TitleHeader from '../../../components/component/header/TitleHeader';
import CustomButton from '../../../components/atom/button/CustomButton';
import TableWrapper from '../../../components/atom/table/TableWrapper';
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { instituteService } from '../../../services/institute/instituteService';
import FullScreenLoader from '../../../components/loader/FullScreenLoader';
import { MRT_ColumnDef } from 'material-react-table';
import WrapperModal from '../../../components/modal/WrapperModal';
import toast from 'react-hot-toast';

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

const PaymentDetails = () => {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const { id } = useParams();
  const [modelOpen, setModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [selectedPaymentDetails, setSelectedPaymentDetails] =
    useState<any>(null);
    const navigate = useNavigate();
  const {
    getInstituteUnpaidPaymentApi,
    getInstituteUnpaidPaymentResponse,
    getInstituteUnpaidPaymentLoading,
    makeCoursePayment,
    makeCoursePaymentLoading,
  } = instituteService();

  const instituteData = getInstituteUnpaidPaymentResponse?.institute;
  const academicYear = getInstituteUnpaidPaymentResponse?.academic_year;

  const onMakePaymentClick = () => {
    const amount = getInstituteUnpaidPaymentResponse?.total_amount_pending;
    const instituteId = instituteData?.id;

    if (!amount || amount <= 0) {
      toast.error('Payment amount must be greater than zero.');
      return;
    }

    setSelectedPaymentDetails({
      instituteId,
      courseIds:
        getInstituteUnpaidPaymentResponse?.courses?.map(
          (course: any) => course.course_id
        ) || [],
      status: 'done',
      paymentMode: 'Online',
      customerEmail: instituteData?.email || 'institute@example.com',
      customerPhone: instituteData?.phone || '9876543210',
      remarks: `Payment for ${academicYear?.academic_year} academic year`,
    });

    setModalOpen(true);
  };

  const handleSuccessPayment = async () => {
    if (!selectedPaymentDetails) {
      toast.error('Payment details not found.');
      return;
    }

    const amount = getInstituteUnpaidPaymentResponse?.total_amount_pending;

    if (!amount || amount <= 0) {
      toast.error('Payment amount must be greater than zero.');
      return;
    }

    setLoading(true);
    try {
      const response = await makeCoursePayment(selectedPaymentDetails);

      // if (response?.success && response.data?.airpay) {
      const newWindow = window.open('', '_blank');

      if (newWindow) {
        const doc = newWindow.document as Document;
        (doc as any).open();
        (doc as any).write(response.data.airpay);
        (doc as any).close();
      } else {
        toast.error('Please allow pop-ups to complete payment.');
      }
      // }
    } catch (error: any) {
      console.log(error);
      
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getInstituteUnpaidPaymentApi({ id, page, pageSize });
  }, [id, page, pageSize]);

  const columns: MRT_ColumnDef<CoursePayment>[] = [
    {
      accessorKey: 'course_name',
      header: 'Course Name',
      Cell: ({ cell }) => cell.getValue<string>() ?? '-',
    },
    {
      accessorKey: 'course_choice_code',
      header: 'Course Code',
      Cell: ({ cell }) => cell.getValue<string>() ?? '-',
    },
    {
      accessorKey: 'sanctioned_intake',
      header: 'Sanctioned Intake',
      Cell: ({ cell }) => cell.getValue<number>() ?? '-',
    },
    {
      accessorKey: 'cap_intake',
      header: 'CAP Intake',
      Cell: ({ cell }) => cell.getValue<number>() ?? '-',
    },
    {
      accessorKey: 'tfws_seats',
      header: 'TFWS Seats',
      Cell: ({ cell }) => cell.getValue<number>() ?? '-',
    },
    {
      accessorKey: 'ews_seats',
      header: 'EWS Seats',
      Cell: ({ cell }) => cell.getValue<number>() ?? '-',
    },
    {
      accessorKey: 'other_scheme_seats',
      header: 'Other Scheme Seats',
      Cell: ({ cell }) => cell.getValue<number>() ?? '-',
    },
    {
      accessorKey: 'total_cap_seats',
      header: 'Total CAP Seats',
      Cell: ({ cell }) => cell.getValue<number>() ?? '-',
    },
    {
      accessorKey: 'il_intake',
      header: 'IL Intake',
      Cell: ({ cell }) => cell.getValue<number>() ?? '-',
    },
    {
      accessorKey: 'nri_seats',
      header: 'NRI Seats',
      Cell: ({ cell }) => cell.getValue<number>() ?? '-',
    },
    {
      accessorKey: 'total_amount_pending',
      header: 'Payment Amount',
      Cell: ({ cell }) => {
        const value = cell.getValue<number>();
        return value != null ? `₹ ${value.toLocaleString('en-IN')}` : '-';
      },
    },
  ];

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        width: '100%',
      }}
    >
      {(getInstituteUnpaidPaymentLoading ||
        loading ||
        makeCoursePaymentLoading) && <FullScreenLoader />}
      <TitleHeader
        breadcrumbData={[
          { title: 'Dashboard', link: '/' },
          { title: 'Payment Management', link: '/payments' },
          { title: 'Payment Details', link: '#' },
        ]}
        title="Payment Details"
        subtitle="Manage payments, view transaction history, and download receipts."
        showYearOption={false}
        showBtn={false}
        showBackButton={true}
        onBackClick={() => navigate('/payments')}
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
            {instituteData?.name || 'N/a'}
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
            {academicYear?.academic_year || 'N/a'}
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
            {getInstituteUnpaidPaymentResponse?.total_candidates || 'N/a'}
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
            {'N/a'}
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
          </Box>
        </Stack>
      </Box>
      <TableWrapper
        // key={forceUpdate ? 'force-update' : 'normal'}
        data={getInstituteUnpaidPaymentResponse?.courses || []}
        columns={columns}
        enableRowSelection={false}
        // onRowSelectionChange={handleSelectionChange}
        page={page}
        pageSize={pageSize}
        setPage={setPage}
        setPageSize={setPageSize}
        // totalCount={candidateCount}
        handlePageChange={(newPage: number) => setPage(newPage)}
        handleRowChange={(newPageSize: number) => {
          setPageSize(newPageSize);
          // setPage(1);
        }}
      />

      {/* Grand Total Fee Display */}
      <Box px={2} py={1.5} bgcolor="#F9FAFB">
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
            {getInstituteUnpaidPaymentResponse?.total_amount_pending != null
              ? `₹ ${getInstituteUnpaidPaymentResponse.total_amount_pending.toLocaleString(
                  'en-IN'
                )}`
              : '₹ 0'}
          </Typography>
        </Stack>
      </Box>
      <Box mt={3} display="flex" justifyContent="flex-end" gap={2}>
        <CustomButton
          variant="contained"
          name="Make Payment"
          sx={{
            backgroundColor: '#F04438',

            color: '#FFFFFF',
            gap: '10px',
            fontSize: '14px',
            fontWeight: '500',
            padding: '12px 24px',

            borderRadius: '8px',
            textTransform: 'none',
          }}
          action={onMakePaymentClick}
        />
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
    </Box>
  );
};

export default PaymentDetails;
