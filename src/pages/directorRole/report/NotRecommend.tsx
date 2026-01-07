import { Box, Stack, TextField, Typography } from '@mui/material'
import { useEffect } from 'react'
import { SearchPaymentIcon } from '../../../assets/Sidebar/SidebarIcon'
import TableWrapper from '../../../components/atom/table/TableWrapper'
import { directorService } from '../../../services/director/directorService'

export const NotRecommend = () => {

    const { getNotRecommendedCandidates, NotRecommendedResponse } = directorService();

    useEffect(() => {
        getNotRecommendedCandidates();
    },[])

    const columns = [
        { header: 'S.No', Cell: ({ row }: any) => row.index + 1 },
        { accessorKey: 'candidate_name', header: 'Academic Year' },
        { accessorKey: 'institute_name', header: 'Director' },
        { accessorKey: 'rollNo', header: 'Institute Code' },
        { accessorKey: 'city', header: 'Course Name' },
        { accessorKey: 'stream', header: 'Candidate Name' },
        { accessorKey: 'amountPaid', header: 'CAP ApplicationID' },
        { accessorKey: 'paymentDate', header: 'Gender' },
        { accessorKey: 'entranceExam', header: 'Entrance Exam'},
        { accessorKey: 'Score', header:'Score'},
        { accessorKey: 'Rank', header:'Rank'},
        { accessorKey:'Category', header:'Category'},
        { accessorKey: 'Orphan', header:'Orphan'}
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
        <TableWrapper     data={NotRecommendedResponse?.data}     columns={columns} />
      </Box>
    </>
  )
}
