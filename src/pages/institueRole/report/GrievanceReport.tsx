import { Box, Typography } from '@mui/material';
import TableWrapper from '../../../components/atom/table/TableWrapper';
import { DownloadIcon } from '../../../assets/Sidebar/SidebarIcon';
import { useEffect, useState } from 'react';
import { instituteService } from '../../../services/institute/instituteService';
import FullScreenLoader from '../../../components/loader/FullScreenLoader';
import { BASE_URL } from '../../../utils/constant/constant';

const GrievanceReport = () => {
  const { getReportResponse, getReportLoading, getReportApi } =
    instituteService();
  const [isDownloading, setIsDownloading] = useState(false);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const handleDownload = async (id: string) => {
    setIsDownloading(true);
    try {
      const response = await fetch(
        `${BASE_URL}institutes/reports/grievance/${id}/export`,
        {
          method: 'GET',
        }
      );

      if (!response.ok) {
        const text = await response.text();
        throw new Error(text || 'Download failed');
      }

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);

      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'Candidate_Report.xlsx');
      document.body.appendChild(link);
      link.click();
      link.remove();

      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Error downloading file:', error);
    } finally {
      setIsDownloading(false);
    }
  };

  const columns = [
    {
      header: 'S.No',
      size: 80,
      Cell: ({ row }: any) => row.index + 1,
    },
    {
      accessorKey: 'rollNo',
      header: 'Roll No',
      size: 120,
      Cell: ({ cell }: any) => cell.getValue() || '-',
    },
    {
      accessorKey: 'candidate_name',
      header: 'Candidate Name',
      size: 180,
      Cell: ({ cell }: any) => cell.getValue() || '-',
    },
    {
      accessorKey: 'institute_name',
      header: 'Institute Name',
      size: 220,
      Cell: ({ cell }: any) => cell.getValue() || '-',
    },
    {
      accessorKey: 'city',
      header: 'City',
      size: 120,
      Cell: ({ cell }: any) => cell.getValue() || '-',
    },
    {
      accessorKey: 'department',
      header: 'Department',
      size: 180,
      Cell: ({ cell }: any) => cell.getValue() || '-',
    },
    {
      accessorKey: 'stream',
      header: 'Stream',
      size: 150,
      Cell: ({ cell }: any) => cell.getValue() || '-',
    },
    {
      accessorKey: 'amountPaid',
      header: 'Amount Paid (INR)',
      size: 180,
      Cell: ({ cell }: any) => cell.getValue() || '-',
    },
    {
      accessorKey: 'paymentDate',
      header: 'Payment Date',
      sortingFn: 'dateSorting',
      size: 160,
      Cell: ({ cell }: any) => cell.getValue() || '-',
    },
    {
      accessorKey: 'grievance_date',
      header: 'Grievance Date',
      sortingFn: 'dateSorting',
      size: 160,
      Cell: ({ cell }: any) => {
        const value = cell.getValue();
        return value ? new Date(value).toLocaleDateString() : '-';
      },
    },
    {
      accessorKey: 'hearing_date_fixed',
      header: 'Hearing Date Fixed (Y/N)',
      size: 220,
      Cell: ({ cell }: any) => cell.getValue() || '-',
    },
    {
      header: 'Action',
      // accessorKey: 'action',
      Cell: ({ row }: any) => (
        <Box
          sx={{ display: 'flex', alignItems: 'center', gap: 1 }}
          onClick={() => handleDownload(row.original.grievance_uuid)}
        >
          <DownloadIcon />
          <Typography
            variant="body2"
            sx={{ cursor: 'pointer', color: '#666666' }}
          >
            Download
          </Typography>
        </Box>
      ),
    },
  ];

  useEffect(() => {
    getReportApi({
      page: page,
      limit: pageSize,
    });
  }, [page, pageSize]);

  return (
    <Box>
      {(getReportLoading || isDownloading) && <FullScreenLoader />}
      <TableWrapper
        data={getReportResponse.data}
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
