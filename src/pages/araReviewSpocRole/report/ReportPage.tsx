import { Box, Typography } from '@mui/material'

const ReportPage = () => {
  return (
    <Box
      sx={{
        backgroundColor: '#F6F6F6',
        minHeight: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <Typography variant="h5" fontWeight="bold">
        Report
      </Typography>
    </Box>
  )
}

export default ReportPage