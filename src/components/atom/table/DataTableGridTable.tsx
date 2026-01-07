import { useMemo, useRef, useState } from 'react';
import { Box } from '@mui/material';
import { MRT_ColumnDef } from 'material-react-table';
import FilterPopup from '../../Popup/FilterPopup';
import TableWrapper from './TableWrapper';
import HeaderWithFilters from './tableHeader/HeaderWithFilters';
import { useNavigate } from 'react-router-dom';

type DataTableGridTableProps<T extends Record<string, any>> = {
  title?: string;
  data: T[];
  columns: MRT_ColumnDef<T>[];
  statusField?: keyof T;
  onApprove?: (row: T) => void;
  onReject?: (row: T) => void;
  search?: any;
  setSearch?: any;
  setFilterStatus?: any;
  candidateCourseListingResponse?: any;
  courseStatusListingResponse?: any;
  setCourse?: any;
  setStatus?: any;
  course?: any;
  status?: any;
  handleApplyFilter?: any;
  handleResetFilter?: any;
  page?: number;
  pageSize?: number;
  setPage?: (page: number) => void;
  setPageSize?: (pageSize: number) => void;
  userId?: string;
  debouncedSearch?: any;
  filterStatus?: any;
  selectedYear?: any;
  handleSelectionChange?: any;
  selectedIds?: any;
  totalCount?: number;
  downloadOption?: any;
  courseOptions?: any;
  onCourseChange?: any;
  yearOptions?: any;
  handleYearChange?: any;
  totalStudent?: any;
  handlePageChange?: (newPage: number) => void;
  handleRowChange?: (newPageSize: number) => void;
  selectedCourse?: string | string[];
  setSelectedCourse?: (val: string | string[]) => void;
  selectedFormat?: string;
  setSelectedFormat?: (val: string) => void;
  handleDownload?: (format: string) => void;
};

const getStatusStyle = (status: string) => {
  switch (status) {
    case 'Approved':
      return {
        backgroundColor: '#ECFDF3',
        color: '#099956',
        border: '1px solid #099956',
      };
    case 'Pending':
      return {
        backgroundColor: '#FFFAEB',
        color: '#DC6803',
        border: '1px solid #DC6803',
      };
    case 'Rejected':
      return {
        backgroundColor: '#FFF0F0',
        color: '#F04438',
        border: '1px solid #F04438',
      };
    default:
      return { background: '#E0E0E0', color: '#424242' };
  }
};

const DataTableGridTable = <T extends Record<string, any>>({
  title,
  data = [],
  columns,
  statusField = 'status',
  onApprove,
  onReject,
  search,
  setSearch,
  filterStatus,
  setFilterStatus,
  totalStudent,
  candidateCourseListingResponse,
  // courseStatusListingResponse,
  setCourse,
  course,
  // status,
  setStatus,
  handleApplyFilter,
  handleResetFilter,
  page,
  pageSize,
  setPage,
  setPageSize,
  userId,
  debouncedSearch,
  selectedYear,
  selectedIds,
  handleSelectionChange,
  totalCount,
  handlePageChange,
  handleRowChange,
  downloadOption,
  courseOptions,
  onCourseChange,
  yearOptions,
  handleYearChange,
  selectedCourse,
  setSelectedCourse,
  selectedFormat,
  setSelectedFormat,
  handleDownload,
}: DataTableGridTableProps<T>) => {
  const [popupOpen, setPopupOpen] = useState(false);
  const anchorRef = useRef<HTMLButtonElement | null>(null);
  const filteredData = useMemo(() => {
    return data;
  }, [data]);

  const navigate = useNavigate();
  const enhancedColumns = useMemo<MRT_ColumnDef<T>[]>(() => {
    const newCols = columns?.map((col) => {
      if (col.accessorKey === statusField) {
        return {
          ...col,
          Cell: ({ cell }: any) => {
            const status = cell.getValue() as string;
            const style = getStatusStyle(status);
            return (
              <Box
                sx={{
                  px: 1.5,
                  py: 0.5,
                  fontSize: 12,
                  borderRadius: 1.5,
                  fontWeight: 500,
                  display: 'inline-block',
                  ...style,
                }}
              >
                {status}
              </Box>
            );
          },
        };
      }
      return col;
    });

    return newCols;
  }, [columns, statusField]);

  return (
    <Box
      sx={{
        border: '1px solid #E4E7EC',
        borderRadius: '8px',
        boxShadow: 'none',
        width: '100%',
      }}
    >
      <HeaderWithFilters
        title={title}
        totalStudent={totalStudent}
        filteredDataLength={filteredData.length}
        search={search}
        setSearch={setSearch}
        filterStatus={filterStatus}
        setFilterStatus={setFilterStatus}
        popupOpen={popupOpen}
        setPopupOpen={setPopupOpen}
        anchorRef={anchorRef}
        userId={userId}
        debouncedSearch={debouncedSearch}
        selectedYear={selectedYear}
        onApprove={onApprove}
        onReject={onReject}
        selectedIds={selectedIds}
        downloadOptions={downloadOption}
        courseOptions={courseOptions}
        onCourseChange={onCourseChange}
        yearOptions={yearOptions}
        handleYearChange={handleYearChange}
        selectedCourse={selectedCourse}
        setSelectedCourse={setSelectedCourse}
        selectedFormat={selectedFormat}
        setSelectedFormat={setSelectedFormat}
        handleDownload={handleDownload}
      />

      <TableWrapper
        data={filteredData}
        columns={enhancedColumns}
        page={page}
        pageSize={pageSize}
        setPage={setPage}
        setPageSize={setPageSize}
        totalCount={totalCount}
        handlePageChange={handlePageChange}
        handleRowChange={handleRowChange}
        onRowSelectionChange={handleSelectionChange}
        muiTableBodyRowProps={({ row }: any) => ({
          onClick: row?.original?.isCancelled ? undefined : () => {
            if ( row?.original?.isSubmittedToSO !== true) {
              navigate(
                `/candidate-validation/candidate-details/${row?.original?.candidateId}`,
                {
                  state: {
                    mode: 'upload',
                  },
                }
              );
            } else {
              navigate(
                `/candidate-validation/candidate-details/${row?.original?.candidateId}`
              );
            }
          },
          sx: {
            cursor: row?.original?.isCancelled ? 'default' : 'pointer',
            backgroundColor: row?.original?.isCancelled ? '#f5f5f5' : 'inherit',
            opacity: row?.original?.isCancelled ? 0.5 : 1,
            '&:hover': {
              backgroundColor: row?.original?.isCancelled ? '#f5f5f5' : '#f5f5f5',
            },
          },
        })}
      />
      <FilterPopup
        open={popupOpen}
        anchorEl={anchorRef.current}
        onClose={() => setPopupOpen(false)}
        course={course}
        onCourseChange={setCourse}
        candidateCourseListingResponse={candidateCourseListingResponse}
        title={'Filter Candidates'}
        subtitle={'Use the filters to refine the list.'}
        onReset={async () => {
          await handleResetFilter();
          setCourse(Array.isArray(course) ? [] : '');
          setStatus('');
        }}
        onApply={() => {
          handleApplyFilter();
        }}
         showStatusData={false}
      />
    </Box>
  );
};

export default DataTableGridTable;
