import { Box } from '@mui/material';
import TableWrapper from '../../../components/atom/table/TableWrapper';
import TitleHeader from '../../../components/component/header/TitleHeader';

const ReportPage = () => {

  const columns = [
    {
      header: 'S.No',
      size: 80,
      Cell: ({ row }: any) => row.index + 1,
    },
    {
      accessorKey: 'instituteName',
      header: 'Institute Name',
      size: 220,
      Cell: ({ cell }: any) => cell.getValue() || '-',
    },
    {
      accessorKey: 'location',
      header: 'Location',
      size: 180,
      Cell: ({ cell }: any) => cell.getValue() || '-',
    },
    {
      accessorKey: 'city',
      header: 'City',
      size: 120,
      Cell: ({ cell }: any) => cell.getValue() || '-',
    },
    {
      accessorKey: 'departmentName',
      header: 'Department',
      size: 180,
      Cell: ({ cell }: any) => cell.getValue() || '-',
    },
    {
      accessorKey: 'courseName',
      header: 'Stream',
      size: 150,
      Cell: ({ cell }: any) => cell.getValue() || '-',
    },
    {
      accessorKey: 'ro_name',
      header: 'RO Name',
      size: 180,
      Cell: ({ cell }: any) => cell.getValue() || '-',
    },
    {
      accessorKey: 'validatorName',
      header: 'SO Name',
      size: 180,
      Cell: ({ cell }: any) => cell.getValue() || '-',
    },
    {
      accessorKey: 'combinedStatus',
      header: 'SO Verification Status',
      size: 220,
      Cell: ({ cell }: any) => cell.getValue() || '-',
    },
    {
      accessorKey: 'verification_dates',
      header: 'Verification Dates',
      size: 180,
      Cell: ({ cell }: any) => cell.getValue() || '-',
    },
    {
      accessorKey: 'candidateCount',
      header: 'Candidate Count (Approved by institute)',
      size: 250,
      Cell: ({ cell }: any) => cell.getValue() || '-',
    },
  ];

  return (
    <Box>
      <TitleHeader
        breadcrumbData={[
          { title: 'Dashboard', link: '/' },
          { title: 'Reports', link: '/reports' },
        ]}
        title="Reports"
        subtitle="Review and validate candidate documents and information."
        showYearOption={false}
      />

      {/* { && <FullScreenLoader />} */}
      <TableWrapper  columns={columns} />
    </Box>
  );
};

export default ReportPage;
