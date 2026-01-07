import { Box, Stack, Tab, Tabs, TextField, Typography } from '@mui/material';
import TitleHeader from '../../../components/component/header/TitleHeader';
import TableWrapper from '../../../components/atom/table/TableWrapper';
import { useState } from 'react';
import CustomButton from '../../../components/atom/button/CustomButton';
import WrapperModal from '../../../components/modal/WrapperModal';
import SelectOpt from '../../../components/atom/selectopt/SelectOpt';

const ConfigurationValidationPage = () => {
  const [value, setValue] = useState(0);
  const [modalApprovalOpen, setModalApprovalOpen] = useState(false);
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

  const [tableData, setTableData] = useState([
    { course: 'Computer Science', baseFee: 1000, nriFee: 50000, ilFee: 25000 },
    {
      course: 'Electrical Engineering',
      baseFee: 1000,
      nriFee: 50000,
      ilFee: 22000,
    },
    {
      course: 'Mechanical Engineering',
      baseFee: 1000,
      nriFee: 50000,
      ilFee: 20000,
    },
    { course: 'Civil Engineering', baseFee: 1000, nriFee: 50000, ilFee: 50000 },
    { course: 'Computer Science', baseFee: 1000, nriFee: 50000, ilFee: 50000 },
  ]);

  type FeeField = 'baseFee' | 'nriFee' | 'ilFee';

  const handleChangeTable = (
    rowIndex: number,
    field: FeeField,
    value: string
  ) => {
    const updated = [...tableData];
    updated[rowIndex][field] = Number(value);
    setTableData(updated);
  };

  const columns = [
    {
      accessorKey: 'course',
      header: 'Course/Department',
    },
    {
      accessorKey: 'baseFee',
      header: 'Base Fee',
      Cell: ({ row, cell }: any) => (
        <TextField
          type="number"
          size="small"
          value={cell.getValue()}
          onChange={(e) =>
            handleChangeTable(row.index, 'baseFee', e.target.value)
          }
        />
      ),
    },
    {
      accessorKey: 'nriFee',
      header: 'NRI Fee per candidate',
      Cell: ({ row, cell }: any) => (
        <TextField
          type="number"
          size="small"
          value={cell.getValue()}
          onChange={(e) =>
            handleChangeTable(row.index, 'nriFee', e.target.value)
          }
        />
      ),
    },
    {
      accessorKey: 'ilFee',
      header: 'IL Fee (per candidate)',
      Cell: ({ row, cell }: any) => (
        <TextField
          type="number"
          size="small"
          value={cell.getValue()}
          onChange={(e) =>
            handleChangeTable(row.index, 'ilFee', e.target.value)
          }
        />
      ),
    },
  ];

  return (
    <>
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
            title: 'Configuration',
            link: '/configuration',
          },
          ]}
          title="Configuration"
          subtitle="Configure system settings and parameters"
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
              sx={{
                textTransform: 'none',
                fontSize: '16px',
                fontWeight: '500',
              }}
              label="Course-Wise Fee"
            />
            <Tab
              sx={{
                textTransform: 'none',
                fontSize: '16px',
                fontWeight: '500',
              }}
              label="Grievance Configuration"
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
                    gap: 2,
                  }}
                >
                  <Box>
                    <Typography
                      sx={{
                        fontWeight: '600',
                        fontSize: '18px',
                        textAlign: 'left',
                      }}
                    >
                      Set Course-Wise Fee
                    </Typography>
                  </Box>

                  <Box>
                    <SelectOpt title="2023-2024" />
                  </Box>
                </Box>
              </Stack>

              <TableWrapper data={tableData} columns={columns} />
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
                  borderBottom: '1px solid #E4E7EC',
                }}
              >
                <Box sx={{}}>
                  <Typography
                    sx={{
                      fontWeight: '600',
                      fontSize: '18px',
                      textAlign: 'left',
                    }}
                  >
                    Meeting Details
                  </Typography>
                </Box>
              </Box>

              <Box sx={{ mt: 2, width: '100%' }}>
                <Box
                  sx={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '24px',
                  }}
                >
                  {/* Grievance Fee per Candidate */}
                  <Box sx={{ flex: '1 1 calc((100% - 24px) / 2)' }}>
                    <TextField
                      fullWidth
                      label="Grievance Fee per Candidate (₹)"
                      variant="outlined"
                      defaultValue="1000"
                    />
                  </Box>

                  {/* Appeal Deadline */}
                  <Box sx={{ flex: '1 1 calc((100% - 24px) / 2)' }}>
                    <TextField
                      fullWidth
                      label="Appeal Deadline (Days)"
                      variant="outlined"
                      defaultValue="7"
                    />
                  </Box>

                  {/* Payment Deadline */}
                  <Box sx={{ flex: '1 1 calc((100% - 24px) / 2)' }}>
                    <TextField
                      fullWidth
                      label="Payment Deadline for Grievance Resolution (Days)"
                      variant="outlined"
                      defaultValue="15"
                    />
                  </Box>

                  {/* Auto Rejection */}
                  <Box sx={{ flex: '1 1 calc((100% - 24px) / 2)' }}>
                    <TextField
                      fullWidth
                      label="Auto-Rejection if No Action (Days)"
                      variant="outlined"
                      defaultValue="30"
                    />
                  </Box>
                </Box>
              </Box>
            </Stack>

            <Box display="flex" justifyContent="flex-end" gap={2} mt={2}>
              <CustomButton
                variant="contained"
                name="Save Configuration"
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
              gap: '16px',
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
    </>
  );
};

export default ConfigurationValidationPage;
