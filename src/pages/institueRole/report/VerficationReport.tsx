import { Box } from '@mui/material'
import TableWrapper from '../../../components/atom/table/TableWrapper'
const VerificationReport = () => {
    const columns = [
        { header: 'S.No', accessorKey: 'sNo' },
        { header: 'Roll No', accessorKey: 'rollNo' },
        { header: 'Candidate Name', accessorKey: 'candidateName' },
        { header: 'Institute Name', accessorKey: 'instituteName' },
        { header: 'City', accessorKey: 'city' },
        { header: 'Department', accessorKey: 'department' },
        { header: 'Stream', accessorKey: 'stream' },
        { header: 'Amount Paid (INR)', accessorKey: 'amountPaid' },
        { header: 'Payment Date', accessorKey: 'paymentDate' },
        { header: 'Grievance Date', accessorKey: 'grievanceDate' },
        { header: 'Hearing Date Fixed (Y/N)', accessorKey: 'hearingDateFixed' },
    ];



    const candidateData = [{
        sNo: 1,
        rollNo: 'A123',
        candidateName: 'John Doe',
        instituteName: 'ABC Institute',
        city: 'New York',
        department: 'Engineering',
        stream: 'Computer Science',
        amountPaid: 15000,
        paymentDate: '2024-04-10',
        grievanceDate: '2024-04-12',
        hearingDateFixed: 'Y',
    }
    ]
    return (
        <Box
        // sx={{
        //   backgroundColor: '#F6F6F6',
        //   minHeight: '100vh',
        //   display: 'flex',
        //   justifyContent: 'center',
        //   alignItems: 'center',
        // }}
        >

            <TableWrapper data={candidateData} columns={columns} />
        </Box>
    )
}

export default VerificationReport