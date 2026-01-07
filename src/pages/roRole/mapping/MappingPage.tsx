import { Box, Typography, Stack, IconButton, TextField } from '@mui/material';
import TitleHeader from '../../../components/component/header/TitleHeader';
import TableWrapper from '../../../components/atom/table/TableWrapper';
import { MRT_ColumnDef } from 'material-react-table';
import CustomButton from '../../../components/atom/button/CustomButton';
import { useEffect, useMemo, useState } from 'react';
import {
  ActionIcon,
  AddSoIcon,
  // FilterIcon,
  SearchPaymentIcon,
} from '../../../assets/Sidebar/SidebarIcon';
import { roService } from '../../../services/ro/roService';
import FullScreenLoader from '../../../components/loader/FullScreenLoader';
import MultiSelectDropdown from '../../../components/atom/dropDown/MultiSelectDropdown';
import { instituteService } from '../../../services/institute/instituteService';
import { useNavigate } from 'react-router-dom';

type Candidate = {
  so_name: string;
  mapped_institute_names: string;
  mapped_count: string;
  status: any;
};

interface AcademicYearOption {
  id: string;
  label: string;
}

const MappingPage = () => {
  const {
    getROMappingApi,
    getROMappingResponse,
    getROMappingLoading,
    getRoStateLoading,
    addMappingLoading,
  } = roService();

  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [selectedYear, setSelectedYear] = useState<string[]>([]);
  // const anchorRef = useRef<HTMLButtonElement | null>(null);
  const navigate = useNavigate();
  const { academicDetailsResponse } = instituteService();
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');

  // Handle year selection changes
  const handleYearChange = (event: any) => {
    const value = event.target.value;
    // Convert to array if it's a string (when using multiple selection)
    setSelectedYear(typeof value === 'string' ? value.split(',') : value);
  };

  const yearOptions = useMemo(() => {
    if (!Array.isArray(academicDetailsResponse)) return [];
    return academicDetailsResponse.map((year: any) => ({
      id: year.id.toString(),
      label: year.academic_year || year.stream_name || year.course_name || '',
    }));
  }, [academicDetailsResponse]) as AcademicYearOption[];

  useEffect(() => {
    if (selectedYear?.length > 0) {
      getROMappingApi({
        page,
        limit: pageSize,
        search: debouncedSearch,
        academicYearIds: selectedYear.join(','),
      });
    }
  }, [page, pageSize, debouncedSearch, selectedYear]);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(search);
    }, 500);
    return () => clearTimeout(handler);
  }, [search]);

  const handleAddSO = () => {
    navigate(`/mapping/mapping-details-ro`);
  };

  const columns: MRT_ColumnDef<Candidate>[] = [
    {
      accessorKey: 'soName',
      header: 'SO Name',
      enableColumnActions: false,
    },
    {
      accessorKey: 'instituteCount',
      header: 'Mapped Institutes',
      enableColumnActions: false,
      Cell: ({ row }: any) => {
        const count = row.original.mappedInstitutes?.length ?? 0;
        return <span>{count > 0 ? count : '-'}</span>;
      },
    },
    {
      accessorKey: 'mappedInstitutes',
      header: 'Mapped Institute Names',
      enableColumnActions: false,
      Cell: ({ row }: any) => {
        const rawInstitutes = row.original.mappedInstitutes || [];
        const visibleInstitutes = rawInstitutes.slice(0, 1);
        const remainingCount = rawInstitutes.length - visibleInstitutes.length;

        return (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            {visibleInstitutes.map((institute: any, idx: number) => (
              <Typography
                key={idx}
                variant="body2"
                sx={{ whiteSpace: 'nowrap' }}
              >
                {institute.instituteName}
              </Typography>
            ))}
            {remainingCount > 0 && (
              <Box
                sx={{
                  backgroundColor: '#F2F2F2',
                  borderRadius: '50%',
                  width: 24,
                  height: 24,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '12px',
                  color: '#555',
                }}
              >
                +{remainingCount}
              </Box>
            )}
          </Box>
        );
      },
    },
    {
      // accessorKey: 'action',
      header: 'Actions',
      enableColumnActions: false,
      Cell: ({ row }: any) => {
        const mappingId = row?.original?.soId;
        const handleClick = () => {
          navigate(`/mapping/mapping-details-ro`, {
            state: { mode: 'edit', id: mappingId },
          });
        };

        return (
          <IconButton onClick={handleClick}>
            <ActionIcon />
          </IconButton>
        );
      },
    },
  ];

  return (
    <>
      {(getROMappingLoading || addMappingLoading || getRoStateLoading) && (
        <FullScreenLoader />
      )}

      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          // gap: '16px',
          width: '100%',
        }}
      >
        <TitleHeader
          breadcrumbData={[
            { title: 'Dashboard', link: '/' },
            { title: 'Mapping', link: '/mapping' },
          ]}
          title="Mapping"
          subtitle="Assign institutes to Scrutiny Officers (SOs) for verification and approval processes"
          showYearOption={false}
          showBtn={false}
        />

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
              <Box sx={{ width: '100%', alignContent: 'center' }}>
                <Typography
                  sx={{
                    fontWeight: '600',
                    fontSize: '18px',
                    textAlign: 'left',
                  }}
                >
                  Mapping
                </Typography>
              </Box>
              <Box
                sx={{
                  display: 'flex',
                  width: '100%',
                  gap: '20px',
                  justifyContent: 'end',
                }}
              >
                <CustomButton
                  name="SO Mapping"
                  startIcon={<AddSoIcon />}
                  variant="text"
                  sx={{
                    backgroundColor: '#3F41D1',
                    color: '#FFFFFF',
                    fontSize: '14px',
                    height: '40px',
                    width: '145px',
                    fontWeight: '500',
                    padding: '12px 16px',
                    border: '1px solid #3F41D1',
                    borderRadius: '8px',
                    textTransform: 'none',
                  }}
                  action={handleAddSO}
                />

                <TextField
                  placeholder="Search by SO Name..."
                  size="small"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  InputProps={{
                    startAdornment: (
                      <Box
                        sx={{
                          display: 'flex',
                          alignItems: 'center',
                          mr: 1, // spacing between icon and input text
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

                {/* <Box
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
                >
                  <FilterIcon />
                </Box> */}
              </Box>
            </Box>
          </Stack>
        </Box>

        <TableWrapper
          data={getROMappingResponse?.records || []}
          columns={columns}
          page={page}
          pageSize={pageSize}
          setPage={setPage}
          setPageSize={setPageSize}
          handlePageChange={(newPage: number) => {
            setPage(newPage);
          }}
          handleRowChange={(newPageSize: number) => {
            setPageSize(newPageSize);
          }}
          totalCount={getROMappingResponse?.totalRecords || 0}
        />
      </Box>
    </>
  );
};

export default MappingPage;
