import {
  MaterialReactTable,
  MRT_ColumnDef,
  useMaterialReactTable,
} from 'material-react-table';
import { useState } from 'react';

const TableWrapper = <T extends Record<string, any>>({
  data = [],
  columns,
  enableRowSelection,
  onRowSelectionChange,
  enableColumnResizing,
  page,
  pageSize,
  setPage,
  setPageSize,
  muiTableBodyRowProps,
  handlePageChange,
  handleRowChange,
  selectedIds,
  totalCount,
  isLoading = false,
  ...rest
}: {
  data?: T[];
  columns: MRT_ColumnDef<T>[];
  rest?: any;
  rowSelection?: Record<string, boolean>;
  setRowSelection?: React.Dispatch<
    React.SetStateAction<Record<string, boolean>>
  >;
  onRowSelectionChange?: (rows: Record<string, boolean>) => void;
  enableRowSelection?: boolean;
  enableColumnResizing?: boolean;
  page?: number;
  pageSize?: number;
  setPage?: (page: number) => void;
  setPageSize?: (size: number) => void;
  handleSelectionChange?: any;
  selectedIds?: any;
  muiTableBodyRowProps?: any;
  handlePageChange?: (page: number) => void;
  handleRowChange?: (pageSize: number) => void;
  totalCount?: number;
  isLoading?: boolean;
}) => {
  const [rowSelection, setRowSelection] = useState({});

  const ROLE = localStorage.getItem('role') || '';

  const isRowSelectable = (row: T) => {
    if (ROLE === 'Institute') {
      return (
        row.isApplicableToSendToDirector || row.isApplicableForSendToDirector
      );
    } else if (ROLE === 'SO') {
      return row.isApplicableForAction == true;
    } else if (ROLE === 'ARA SPOC') {
      const hasApprovalStatus = row.ara_approval_status !== undefined;
      const hasMeetingAssigned = row.isMeetingAssigned !== undefined;
      const hasApplicable = row.isApplicable !== undefined;
      const hasCanAction = row.canAction !== undefined;

      if (hasApprovalStatus) {
        return row.ara_approval_status !== 'Approved';
      } else if (hasMeetingAssigned) {
        return row.isMeetingAssigned !== true;
      } 
      else if (hasCanAction) {
        return row.canAction == true;
      }
    else if (hasApplicable) {
        return row.isApplicable === true;
      }
      return true;
    } else if (ROLE === 'RO') {
      return row.isApplicableForAction == true;
    } else if (ROLE === 'Director') {
      return row.isApplicableForAction == true || row.isGrievance == true;
    }

    return true;
  };

  const table = useMaterialReactTable({
    columns,
    sortingFns: {
      candidateIdNumeric: (rowA, rowB, columnId) => {
        const numA = parseInt(
          String(rowA.getValue(columnId)).replace(/\D/g, ''),
          10
        );
        const numB = parseInt(
          String(rowB.getValue(columnId)).replace(/\D/g, ''),
          10
        );
        return numA - numB;
      },
      dateSorting: (rowA, rowB, columnId) => {
        const dateA = new Date(
          String(rowA.getValue(columnId)).split('-').reverse().join('-')
        );
        const dateB = new Date(
          String(rowB.getValue(columnId)).split('-').reverse().join('-')
        );
        return dateA.getTime() - dateB.getTime();
      },
    },
    enableTopToolbar: false,
    enableColumnFilters: false,
    enablePagination: true,
    enableColumnActions: false,
    enableSorting: true,
    muiTablePaperProps: { elevation: 0, sx: { boxShadow: '#F6F6F6' } },

    muiTableContainerProps: {
      sx: {
        boxShadow: 'none',
        overflowX: 'auto',
      },
    },

    muiTableHeadCellProps: {
      sx: {
        height: { xs: '36px', sm: '42px' },
        padding: 0,
        paddingLeft: { xs: 1, sm: 2 },
        fontSize: { xs: '12px', sm: '14px' },
        color: '#666666 !important',
        background: '#F6F6F6 !important',
        whiteSpace: 'nowrap',
      },
    },

    muiTableHeadRowProps: {
      sx: {
        height: { xs: '36px', sm: '42px' },
      },
    },

    muiTableBodyCellProps: {
      sx: {
        height: { xs: '48px', sm: '56px', md: '66px' },
        backgroundColor: '#ffffff',

        color: '#666666 !important',
        fontSize: { xs: '12px', sm: '14px' },
        px: { xs: 1, sm: 2 },
        minWidth: '100px',
        '&:hover': {
          cursor: 'pointer',
        },
      },
    },

    muiTableBodyRowProps: muiTableBodyRowProps ?? {
      sx: {
        color: '#666666 !important',
        '&:hover': {
          backgroundColor: '#f5f5f5 !important',
          cursor: 'pointer',
        },
      },
    },

    muiSelectCheckboxProps: ({ row }) => ({
      disabled: !isRowSelectable(row.original),
    }),

    getRowId: (_row, index) => index.toString(),

    enableRowSelection: enableRowSelection
      ? (row) => isRowSelectable(row.original)
      : false,
    enableColumnResizing: enableColumnResizing || false,

    onRowSelectionChange: (updater) => {
      const newSelection =
        typeof updater === 'function' ? updater(rowSelection) : updater;
      setRowSelection(newSelection);
      onRowSelectionChange?.(newSelection);
    },

    // Keep checkbox disabled state for visual consistency

    manualPagination: true,
    rowCount: totalCount ?? data?.length,
    state: {
      pagination: {
        pageIndex: (page ?? 1) - 1,
        pageSize: pageSize ?? 10,
      },
      rowSelection,
      isLoading,
    },
    onPaginationChange: (updater) => {
      const pagination =
        typeof updater === 'function'
          ? updater({
              pageIndex: (page ?? 1) - 1,
              pageSize: pageSize ?? 10,
            })
          : updater;
      const newPageIndex = pagination.pageIndex;
      const newPageSize = pagination.pageSize;
      setPage?.(newPageIndex + 1);
      setPageSize?.(newPageSize);
      handlePageChange?.(newPageIndex + 1);
      handleRowChange?.(newPageSize);

      setRowSelection({});
      onRowSelectionChange?.({});
    },
    data,
    ...rest,
  });

  return (
    <div style={{ width: '100%', overflowX: 'auto' }}>
      <MaterialReactTable table={table} />
    </div>
  );
};

export default TableWrapper;
