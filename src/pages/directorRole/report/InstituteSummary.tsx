import { Box, Stack, TextField, Typography } from '@mui/material'
import  { useEffect } from 'react'
import { SearchPaymentIcon } from '../../../assets/Sidebar/SidebarIcon'
import TableWrapper from '../../../components/atom/table/TableWrapper'
import { directorService } from '../../../services/director/directorService'

export const InstituteSummary = () => {

    const { getInstituteSummary, InstituteSummaryResponse} = directorService();

    useEffect(() => {
        getInstituteSummary();
    },[])

    const columns = [
        { header: 'Sr. No', accessorKey: 'index', Cell: ({ row }: any) => row.index + 1 },
        { header: 'Institute Code', accessorKey: 'institute_code' },
        { header: 'Institute Name', accessorKey: 'institute_name' },
        { header: 'Institute Types', accessorKey: 'institute_types' },
        { header: 'Department', accessorKey: 'department' },
        { header: 'City', accessorKey: 'city' },
        { header: 'Processing Fee Status (YES/NO)', accessorKey: 'processing_fee_status' },
        { header: 'Payment Status (Paid/Not Paid)', accessorKey: 'payment_status' },
        { header: 'Date of Proposal Submitted to ARA', accessorKey: 'date_of_proposal' }
    ]
  return (
    <>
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
            <Box
              mb={2}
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
                Review Management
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
                placeholder="Search candidate Name..."
                size="small"
                InputProps={{
                  startAdornment: (
                    <Box
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        mr: 1,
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

              <Stack direction="row" spacing={1}>
              </Stack>
            </Stack>
          </Box>
        </Stack>
        <TableWrapper     data={InstituteSummaryResponse?.data}     columns={columns} />
      </Box>
    </>
  )
}
