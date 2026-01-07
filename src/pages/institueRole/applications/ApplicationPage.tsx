import InfoCardWrapper from '../../../components/cards/WrapperCard';
import { useEffect, useMemo, useState } from 'react';
import SelectOpt from '../../../components/atom/selectopt/SelectOpt';
import {
  Box,
  TextField,
  Typography,
  Paper,
  Modal,
  IconButton,
} from '@mui/material';
import CustomButton from '../../../components/atom/button/CustomButton';
import WrapperModal from '../../../components/modal/WrapperModal';
import {
  GreenTickIcon,
  SearchPaymentIcon,
} from '../../../assets/Sidebar/SidebarIcon';
import CloseIcon from '@mui/icons-material/Close';
import { instituteService } from '../../../services/institute/instituteService';
import FullScreenLoader from '../../../components/loader/FullScreenLoader';
import TitleHeader from '../../../components/component/header/TitleHeader';
import TableWrapper from '../../../components/atom/table/TableWrapper';
import { getStatusStyle } from '../../../components/atom/statusColor/StatusColor';

const ApplicationPage = () => {
  const [modelOpen, setModalOpen] = useState(false);
  const [successModal, setSuccessModal] = useState(false);
  const handleSubmit = () => {
    setModalOpen(true);
  };
  const handleSuccessPayment = async () => {
    setSuccessModal(true);
    setModalOpen(false);
  };
  const [search, setSearch] = useState('');
  const [selectedYear, setSelectedYear] = useState('');
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const {
    getApplicationTableValueApi,
    getApplicationTableValueResponse,
    academicDetailsResponse,
    getAcademicYearApi,
    academicDetailsLoading,
    getApplicationTableValueLoading,
  } = instituteService();
  const handleYearChange = (e: any) => {
    setSelectedYear(e.target.value);
  };

  useEffect(() => {
    getApplicationTableValueApi({
      academicYearId: selectedYear,
      search: search,
      page: page,
      limit: pageSize,
    });
    getAcademicYearApi();
  }, [selectedYear, search, page, pageSize]);


  const courses = getApplicationTableValueResponse?.data?.courses || [];

  const paymentHistoryColumns = useMemo(
    () => [
      {
        header: 'Academic Year',
        accessorFn: (row: any) => row.academicYear?.academic_year || '',
      },
      { header: 'Total CAP students', accessorKey: 'total_cap_seats' },
      {
        header: 'Category Intake',
        accessorKey: 'cap_intake',
      },
      {
        header: 'NRI Intake',
        accessorKey: 'nri_seats',
      },
      {
        header: 'IL Intake',
        accessorKey: 'il_intake',
      },
      {
        header: 'Base Fee (INR)',
        accessorKey: 'amount_payable_as_processing_fee',
      },
      {
        header: 'Category Candidate Fee (INR)',
        accessorKey: 'cap_amount',
      },
      {
        header: 'NRI Fee (INR)',
        accessorKey: 'nri_amount',
      },
      {
        header: 'IL Fee (INR)',
        accessorKey: 'il_amount',
      },
      {
        header: 'Total Fee (INR)',
        accessorKey: 'total_fee',
      },
      {
        header: 'Payment Approval Status',
        accessorKey: 'approval_status',
        Cell: ({ cell }: any) => (
          <div style={getStatusStyle(cell.getValue())}>{cell.getValue()}</div>
        ),
      },
    ],
    []
  );

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
        width: '100%',
      }}
    >
      {(getApplicationTableValueLoading || academicDetailsLoading) && (
        <FullScreenLoader />
      )}
      <TitleHeader
        breadcrumbData={[
          { title: 'Dashboard', link: '/' },
          { title: 'Applications', link: '/applications' },
        ]}
        title="Applications"
        subtitle="Manage courses and submit applications."
        showYearOption={false}
        // selectOpt={selectedYear}
        // actionSelect={handleYearChange}
        showBtn={false}
      />

      <Box
        sx={{ display: 'flex', flexDirection: 'column', width: '100%', gap: 2 }}
      >
        <InfoCardWrapper>
          <Box
            sx={{
              width: '100%',
              gap: '10px',
              padding: '20px 24px',
              boxShadow: 'none',
            }}
          >
            <Box sx={{ display: 'flex', width: '100%' }}>
              <Box sx={{ display: 'flex', width: '100%', gap: 1 }}>
                <Typography
                  sx={{ fontSize: '18px', fontWeight: 600, color: '#212121' }}
                  align="left"
                >
                  Free Breakup
                </Typography>
              </Box>

              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'end',
                  width: '100%',
                  gap: 2,
                }}
              >
                <Box>
                  <TextField
                    placeholder="Search by Year or Amount..."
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
                      width: '259px',
                      height: '40px',
                      borderRadius: '8px',
                      fontSize: '14px',
                      fontWeight: '400',
                    }}
                  />
                </Box>

                <Box>
                  <SelectOpt
                    title="Select Academic Year"
                    onChange={(value: string) => handleYearChange(value)}
                    listArray={academicDetailsResponse}
                    value={selectedYear}
                  />
                </Box>
              </Box>
            </Box>
          </Box>
          <TableWrapper
            data={courses}
            columns={paymentHistoryColumns}
            page={page}
            pageSize={pageSize}
            setPage={setPage}
            setPageSize={setPageSize}
            totalCount={getApplicationTableValueResponse?.pagination?.total}
            handlePageChange={(newPage: number) => setPage(newPage)}
            handleRowChange={(newSize: number) => {
              setPageSize(newSize);
              // setPage(1);
            }}
          />
        </InfoCardWrapper>
      </Box>

      {getApplicationTableValueResponse?.data?.courses?.length > 0 && (
        <Box
          sx={{ display: 'flex', justifyContent: 'end', width: '100%', gap: 2 }}
        >
        
        </Box>
      )}

      <WrapperModal
        open={modelOpen}
        onClose={() => setModalOpen(false)}
        title="Confirm Submission"
        subtitle="You can't modify the details once submitted."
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
                action={handleSubmit}
              />
            </Box>
            <Box>
              <CustomButton
                name="Proceed to Payment"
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
              // display: 'flex',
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
                // bgcolor: '#12B76A',
                width: 40,
                height: 40,
              }}
            >
              <GreenTickIcon />
            </Box>
            <Box>
              <Typography variant="h6" fontWeight="600">
                Application Submitted Successfully
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Thank you! Your application has been successfully submitted.
              </Typography>
            </Box>
          </Paper>
        </Box>
      </Modal>
    </Box>
  );
};
export default ApplicationPage;
