// Review Details and Status Overview

import { Box, TextField, Typography, Stack } from '@mui/material';
import TitleHeader from '../../../components/component/header/TitleHeader';
import TableWrapper from '../../../components/atom/table/TableWrapper';
import { MRT_ColumnDef } from 'material-react-table';
// import { useState } from 'react';
import {
  FilterIcon,
  SearchPaymentIcon,
} from '../../../assets/Sidebar/SidebarIcon';
import { getStatusStyle } from '../../../components/atom/statusColor/StatusColor';
import { useNavigate } from 'react-router-dom';
import DownloadIconFormatSelect from '../../../components/atom/downloadButton/DownloadIconFormat';
import { instituteService } from '../../../services/institute/instituteService';
import { AraReviewSpocService } from '../../../services/araReviewSpoc/araReviewSpocService';
import { useEffect, useState, useRef, useMemo } from 'react';
import CustomFilterPopup from '../../araSpocRole/araCommittee/CustomFilterPopup';
import MultiSelectDropdown from '../../../components/atom/dropDown/MultiSelectDropdown';

interface AcademicYearOption {
  id: string;
  label: string;
}

type Institute = {
  id: string;
  name: string;
  code: string;
  no_of_rejected_candidates: number;
  payment_date: string | null;
  hearing_fixed: string | null;
  final_status: string;
};
const GrievanceOverviewPage = () => {
  const [popupOpen, setPopupOpen] = useState(false);
  const [selectedYear, setSelectedYear] = useState<string[]>([]);
  const [selectedStatus, setSelectedStatus] = useState<string[]>([]);
  const anchorRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState(search);

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
  };

  const handlePageSizeChange = (newPageSize: number) => {
    setPageSize(newPageSize);
  };
  const {
    getDownloadFormatApi,
    downloadFormatResponse,
    academicDetailsResponse,
  } = instituteService();

  const {
    getFinalApprovalApi,
    getFinalApprovalResponse,
    getFinalApprovalLoading,
  } = AraReviewSpocService();

  const handleYearChange = (e: any) => {
    setSelectedYear(e.target.value);
  };
  const yearOptions = useMemo(() => {
    if (!Array.isArray(academicDetailsResponse)) return [];
    return academicDetailsResponse.map((year: any) => ({
      id: year.id.toString(),
      label: year.academic_year || year.stream_name || year.course_name || '',
    }));
  }, [academicDetailsResponse]) as AcademicYearOption[];

  const downloadOption = downloadFormatResponse || [];

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(search);
    }, 1000);

    return () => {
      clearTimeout(handler);
    };
  }, [search]);

  useEffect(() => {
    getDownloadFormatApi();
  }, []);

  useEffect(() => {
    if (!selectedYear || selectedYear.length === 0) return;

    const payload = {
      page,
      limit: pageSize,
      search: debouncedSearch,
      academicYearIds: selectedYear,
    };

    getFinalApprovalApi(payload);
  }, [page, pageSize, debouncedSearch, selectedYear]);

  const handleReset = () => {
    setSelectedStatus([]);

    const payload = {
      page,
      limit: pageSize,
      search: debouncedSearch,
      academicYearIds: selectedYear,
    };

    getFinalApprovalApi(payload);
  };

  const handleApply = () => {
    const payload = {
      page,
      limit: pageSize,
      search: debouncedSearch,
      academicYearIds: selectedYear,
      status: selectedStatus,
    };

    getFinalApprovalApi(payload);
  };

  const columns: MRT_ColumnDef<Institute>[] = [
    {
      accessorKey: 'name',
      header: 'Institute Name',
      enableColumnActions: false,
      Cell: ({ cell }: any) => cell.getValue() || '-',
    },
    {
      accessorKey: 'code',
      header: 'Institute Code',
      enableColumnActions: false,
      Cell: ({ cell }: any) => cell.getValue() || '-',
    },
    {
      accessorKey: 'no_of_rejected_candidates',
      header: 'Rejected Candidates',
      enableColumnActions: false,
      Cell: ({ cell }: any) => cell.getValue() ?? '-',
    },
    {
      accessorKey: 'final_status',
      header: 'Final Status',
      enableColumnActions: false,
      Cell: ({ cell }: any) => {
        const value = cell.getValue();
        return value ? <div style={getStatusStyle(value)}>{value}</div> : '-';
      },
    },
  ];

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        width: '100%',
      }}
    >
      <TitleHeader
        title="Review Overview"
        subtitle="Review Details and Status Overview"
      />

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
        <Box sx={{ width: 'auto', alignItems: 'center' }}>
          <Typography
            sx={{
              fontWeight: '600',
              fontSize: 'Typeface/size/Text lg',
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
          <Stack direction="row" spacing={2} ml="auto">
            <TextField
              placeholder="Search by Institute name..."
              size="small"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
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
                width: '288px',
                height: '40px',
                borderRadius: '8px',
                fontSize: '14px',
                fontWeight: '400',
                '& .MuiOutlinedInput-root': {
                  borderRadius: '8px',
                },
              }}
            />
            <MultiSelectDropdown
              selectedYear={selectedYear}
              handleYearChange={handleYearChange}
              yearOptions={yearOptions}
            />

            <Stack direction="row">
              <DownloadIconFormatSelect
                // value={selectedFormat}
                // onChange={(e) => {
                //   // const format = e.target.value;
                //   // setSelectedFormat?.(format);
                //   // handleDownload?.(format);
                // }}
                listArray={downloadOption}
                title="Download"
                // disabled={
                //   !totalStudent?.totalCandidatesInActiveAcademicYears ||
                //   totalStudent?.totalCandidatesInActiveAcademicYears === 0
                // }
              />
            </Stack>

            <Box
              ref={anchorRef}
              sx={{
                height: '40px',
                width: '44px',
                padding: '8px 12px',
                backgroundColor: '#F6F6F6',
                border: '1px solid #E0E0E0',
                display: 'flex',
                textAlign: 'center',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                borderRadius: '8px',
              }}
              onClick={() => setPopupOpen(!popupOpen)}
            >
              <FilterIcon />
            </Box>
          </Stack>
        </Stack>
      </Stack>
      <TableWrapper
        data={getFinalApprovalResponse?.institutes || []}
        columns={columns}
        page={page}
        pageSize={pageSize}
        setPage={setPage}
        setPageSize={setPageSize}
        handlePageChange={handlePageChange}
        handleRowChange={handlePageSizeChange}
        totalCount={getFinalApprovalResponse?.total}
        isLoading={getFinalApprovalLoading}
        muiTableBodyRowProps={({ row }: any) => ({
          onClick: () => navigate(`/review-overview/${row.original.id}`),
          sx: { cursor: 'pointer' },
        })}
      />

      <CustomFilterPopup
        open={popupOpen}
        anchorEl={anchorRef.current}
        onClose={() => setPopupOpen(false)}
        title="Filter Data"
        subtitle="Use the filters to refine the list."
        filters={[
          {
            id: 'status',
            label: 'Status',
            type: 'single',
            options: [
              { value: 'Pending', label: 'Pending' },
              { value: 'Approved', label: 'Approved' },
              { value: 'Rejected', label: 'Rejected' },
            ],
            value: selectedStatus,
            onChange: (value) => setSelectedStatus(value as string[]),
          },
        ]}
        onReset={handleReset}
        onApply={handleApply}
      />
    </Box>
  );
};

export default GrievanceOverviewPage;
