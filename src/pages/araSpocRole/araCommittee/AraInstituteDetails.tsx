import {
  Box,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  Tab,
  Tabs,
  TextField,
  Typography,
} from '@mui/material';
import TitleHeader from '../../../components/component/header/TitleHeader';
import {
  SearchPaymentIcon,
  UploadIcon,
} from '../../../assets/Sidebar/SidebarIcon';
import TableWrapper from '../../../components/atom/table/TableWrapper';
import { useEffect, useState } from 'react';
import CustomButton from '../../../components/atom/button/CustomButton';
import WrapperModal from '../../../components/modal/WrapperModal';
import { useParams } from 'react-router-dom';
import { AraSpocService } from '../../../services/araSPOC/AraSpocService';

const AraInstituteDetails = () => {
  const [value, setValue] = useState(0);
  const [modalApprovalOpen, setModalApprovalOpen] = useState(false);
  const { id: instituteId } = useParams();
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const { getInstituteCandidateListApi, getInstituteCandidateListResponse } =
    AraSpocService();

  const instituteName = getInstituteCandidateListResponse?.institute?.name;
  const instituteCode = getInstituteCandidateListResponse?.institute?.code;
  const instituteType = getInstituteCandidateListResponse?.institute?.type;

  useEffect(() => {
    getInstituteCandidateListApi({
      page,
      limit: pageSize,
      instituteId,
    });
  }, [page, pageSize, instituteId]);

  const handleChange = (_event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  function TabPanel(props: {
    children?: React.ReactNode;
    value: number;
    index: number;
  }) {
    const { children, value, index, ...other } = props;

    return (
      <div
        role="tabpanel"
        hidden={value !== index}
        id={`simple-tabpanel-${index}`}
        aria-labelledby={`simple-tab-${index}`}
        {...other}
      >
        {value === index && (
          <Box>
            <Typography>{children}</Typography>
          </Box>
        )}
      </div>
    );
  }

  const candidateColumns = [
    {
      accessorKey: 'registrationNumber',
      header: 'Registration No',
      enableColumnActions: false,
    },
    {
      accessorKey: 'candidateName',
      header: 'Name',
      enableColumnActions: false,
    },
    { accessorKey: 'courseName', header: 'Course', enableColumnActions: false },

    {
      accessorKey: 'directorStatus',
      header: 'Director Status',
      enableColumnActions: false,
    },
    {
      accessorKey: 'committeeStatus',
      header: 'Committee Status',
      enableColumnActions: false,
      Cell: () => {
        return (
          <>
            {/* <div style={getStatusStyle(cell.getValue())}>
                            {cell.getValue()}
                        </div> */}
            <FormControl fullWidth>
              <InputLabel
                sx={{
                  fontSize: 'Body Large/Size',
                  fontWeight: '400',
                  color: '#49454F',
                }}
              >
                Status
              </InputLabel>
              <Select
                // value={status}
                // onChange={(e) => onStatusChange(e.target.value)}
                // onChange={(e) => {
                //     e.preventDefault(); // Prevent default behavior
                //     onStatusChange(e.target.value); // Custom function to handle the change
                // }}
                label="Committee Status"
              >
                {/* {Array.isArray(courseStatusListing) && courseStatusListing?.map(ele => (
                                    <MenuItem value={ele?.value}>
                                        {ele && ele?.label}
                                    </MenuItem>
                                ))} */}
                <MenuItem value="In-Progress">In-Progress</MenuItem>
                <MenuItem value="Completed">Completed</MenuItem>
                <MenuItem value="Pending">Pending</MenuItem>
                <MenuItem value="Approved">Approved</MenuItem>
              </Select>
            </FormControl>
          </>
        );
      },
    },
    // {
    //   accessorKey: 'action',
    //   header: 'Action',
    //   enableColumnActions: false,
    //   Cell: () => {
    //     return (
    //       <>
    //         <Box sx={{ display: 'flex', gap: 1 }}>
    //           <CustomButton
    //             variant="outlined"
    //             name="Approve"
    //             sx={{
    //               background: '#099956',
    //               border: '1px solid #099956',
    //               borderRadius: '8px',
    //               color: '#FFFFFF',
    //               fontSize: '14px',
    //               fontWeight: '500',
    //               padding: '10px 15px',
    //               textTransform: 'none',
    //             }}
    //           />
    //           <CustomButton
    //             variant="outlined"
    //             name="Add MOM"
    //             sx={{
    //               background: '#FFFFFF',
    //               border: '1px solid #A3A3A3',
    //               borderRadius: '8px',
    //               color: '#212121',
    //               fontSize: '14px',
    //               fontWeight: '500',
    //               padding: '9.5px 15px',
    //               textTransform: 'none',
    //             }}
    //           />
    //           <CustomButton
    //             variant="outlined"
    //             name="Attach Doc"
    //             sx={{
    //               background: '#FFFFFF',
    //               border: '1px solid #A3A3A3',
    //               borderRadius: '8px',
    //               color: '#212121',
    //               fontSize: '14px',
    //               fontWeight: '500',
    //               padding: '10px 15px',
    //               textTransform: 'none',
    //             }}
    //           />
    //         </Box>
    //       </>
    //     );
    //   },
    // },
  ];

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
        width: '100%',
      }}
    >
      <TitleHeader
        breadcrumbData={[
          {
            title: 'Dashboard',
            link: '/',
          },
          {
            title: 'ARA Committee',
            link: '/ara-committee',
          },
          {
            title: 'Scheduled Meetings',
            link: '#',
          },
          {
            title: 'Scheduled Meetings',
            link: '#',
          },
        ]}
        title={instituteName || 'NA'}
        subtitle={`Institute Code: ${instituteCode || 'NA'} | Type: ${
          instituteType || 'NA'
        }`}
        showYearOption={false}
        btnName=""
        showBtn={false}
      />
      <Box sx={{ width: '100%' }}>
        <Tabs
          value={value}
          onChange={handleChange}
          aria-label="basic tabs example"
        >
          <Tab
            sx={{ textTransform: 'none', fontSize: '16px', fontWeight: '500' }}
            label="Candidates"
          />
          <Tab
            sx={{ textTransform: 'none', fontSize: '16px', fontWeight: '500' }}
            label="Meeting Minutes"
          />
        </Tabs>
        <TabPanel value={value} index={0}>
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
                  alignItems: 'center',
                  gap: 2,
                }}
              >
                <Typography
                  sx={{
                    fontWeight: '600',
                    fontSize: '18px',
                    textAlign: 'left',
                  }}
                >
                  Candidate Approval
                </Typography>

                <Box>
                  <TextField
                    placeholder="Search by Institute Code and Institute Name..."
                    size="small"
                    // value={search}
                    // onChange={(e) => setSearch(e.target.value)}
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
                      width: '356px',
                      height: '40px',
                      borderRadius: '8px',
                      fontSize: '14px',
                      fontWeight: '400',
                    }}
                  />
                </Box>
              </Box>
            </Stack>

            <TableWrapper
              data={getInstituteCandidateListResponse?.candidates}
              columns={candidateColumns}
              enableRowSelection={true}
              page={page}
              pageSize={pageSize}
              setPage={setPage}
              setPageSize={setPageSize}
              totalCount={getInstituteCandidateListResponse?.total}
              handlePageChange={(newPage: number) => setPage(newPage)}
              handleRowChange={(newPageSize: number) => {
                setPageSize(newPageSize);
                // setPage(1);
              }}
            />
            <Box display="flex" justifyContent="flex-end" gap={2}>
              <CustomButton
                variant="contained"
                name="Save Changes"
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
                action={() => setModalApprovalOpen(true)}
              />
            </Box>
          </Box>
        </TabPanel>
        <TabPanel value={value} index={1}>
          <Box
            sx={{
              backgroundColor: '#fff',
              border: '1px solid #E0E0E0',
              borderRadius: 2,
            }}
          >
            <Box
              sx={{
                padding: 2,
                display: 'flex',
                justifyContent: 'space-between',
                gap: 2,
                width: '100%',
              }}
            >
              <Box>
                <Typography variant="subtitle1" fontWeight={600} gutterBottom>
                  Meeting Minutes
                </Typography>
                <Typography variant="body2" color="text.secondary" mb={2}>
                  Record the minutes of the meeting for this institute
                </Typography>
              </Box>
              <Box>
                <CustomButton
                  name="Reschedule Meeting"
                  variant="contained"
                  sx={{
                    backgroundColor: '#ffffff',
                    width: '170px',
                    height: '40px',
                    color: '#3F41D1',
                    border: '1px solid #3F41D1',
                    borderRadius: '8px',
                    padding: '12px 16px',
                    textTransform: 'none',
                    boxShadow: 'none',
                  }}
                />
              </Box>
            </Box>
            <Box
              sx={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: 2,
                p: 2,
              }}
            >
              {/* Minutes of Meeting */}
              <Box
                sx={{
                  flex: '1 1 calc(60% - 8px)', // 60% width with gap compensation
                  minWidth: '300px',
                }}
              >
                <TextField
                  fullWidth
                  required
                  multiline
                  minRows={6}
                  label="Minutes of Meeting (MoM)"
                  variant="outlined"
                  sx={{
                    color: '#49454F',
                    fontSize: 'Body Large/Size',
                    fontWeight: '400',
                  }}
                />
              </Box>

              <Box
                sx={{
                  flex: '1 1 calc(40% - 8px)', // 40% width with gap compensation
                  minWidth: '250px',
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                <Box
                  sx={{
                    flex: '1 1 100%',
                    border: '2px dashed #3F41D1',
                    bgcolor: '#F4F4FF',
                    borderRadius: '8px',
                    p: 2,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                  }}
                >
                  <UploadIcon />
                  <Typography
                    sx={{
                      color: '#3F41D1',
                      fontWeight: 500,
                      ml: 1,
                      fontSize: '14px',
                    }}
                  >
                    Upload
                  </Typography>
                </Box>
              </Box>
            </Box>
          </Box>
          <Box display="flex" justifyContent="flex-end" gap={2} mt={2}>
            <CustomButton
              variant="contained"
              name="Save Minutes"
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
            />
          </Box>
        </TabPanel>
      </Box>

      <WrapperModal
        open={modalApprovalOpen}
        onClose={() => setModalApprovalOpen(false)}
        title="Save Changes"
        subtitle="Are you sure you want to make these changes?"
      >
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            // gap: '16px',
            width: '100%',
          }}
        >
          <Box display="flex" justifyContent="flex-end" gap={2}>
            <CustomButton
              name="Cancel"
              sx={{
                borderColor: '#C2C2C2',
                color: '#000000',
                textTransform: 'none',
                fontWeight: 500,
                px: 3,
                border: '1px solid #666666',
                borderRadius: '8px',
              }}
              action={() => setModalApprovalOpen(false)}
            />
            <CustomButton
              variant="contained"
              name="Save Changes"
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
            />
          </Box>
        </Box>
      </WrapperModal>
    </Box>
  );
};

export default AraInstituteDetails;
