
import { Box} from '@mui/material'; //, Typography 
import TableWrapper from '../../../components/atom/table/TableWrapper';
import { useEffect, useState } from 'react';
import { instituteService } from '../../../services/institute/instituteService';
import FullScreenLoader from '../../../components/loader/FullScreenLoader';
import { sosService } from '../../../services/so/soService';
const GrievanceReport = () => {
  const {  getReportLoading } =
    instituteService();

  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const {reportApi, reportResponse} = sosService();
  
  useEffect(() => {
    reportApi();
  },[])



 const columns = [
  {
    header: 'S.No',
    size: 80,
    Cell: ({ row }:any) => row.index + 1,
  },
  {
    accessorKey: 'instituteName',
    header: 'Institute Name',
    size: 220,
    Cell: ({ cell }:any) => cell.getValue() || '-',
  },

  {
    accessorKey: 'district',
    header: 'District',
    size: 120,
    Cell: ({ cell }:any) => cell.getValue() || '-',
  },
  {
    accessorKey: 'departmentName',
    header: 'Department',
    size: 180,
    Cell: ({ cell }:any) => cell.getValue() || '-',
  },
  {
    accessorKey: 'courseName',
    header: 'Course',
    size: 150,
    Cell: ({ cell }:any) => cell.getValue() || '-',
  },

  {
    accessorKey: 'validatorName',
    header: 'SO Name',
    size: 180,
    Cell: ({ cell }:any) => cell.getValue() || '-',
  },
  {
    accessorKey: 'combinedStatus',
    header: 'Verification Status',
    size: 220,
    Cell: ({ cell }:any) => cell.getValue() || '-',
  },
  {
    accessorKey: 'verification_dates',
    header: 'Verification Dates',
    size: 180,
    Cell: ({ cell }:any) => cell.getValue() || '-',
  },
  {
    accessorKey: 'candidateCount',
    header: 'Candidate Count',
    size: 250,
    Cell: ({ cell }:any) => cell.getValue() || '-',
  },
];


  return (
    <Box
   
    >

   
      {(getReportLoading ) && <FullScreenLoader />}
      <TableWrapper
        data={reportResponse?.data}
        columns={columns}
        page={page}
        pageSize={pageSize}
        setPage={setPage}
        setPageSize={setPageSize}
        handlePageChange={(newPage: number) => {
          setPage(newPage);
        }}
      />
    </Box>
  );
};

export default GrievanceReport;

