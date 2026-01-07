import { Box, Typography, IconButton, Stack, TextField } from '@mui/material';
import { MRT_ColumnDef } from 'material-react-table';
import { useState, useMemo, useEffect } from 'react';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import {
  ActionIcon,
  AddSoIcon,
  SearchPaymentIcon,
} from '../../../../assets/Sidebar/SidebarIcon';
import CustomButton from '../../../../components/atom/button/CustomButton';
import MultiSelectDropdown from '../../../../components/atom/dropDown/MultiSelectDropdown';
import TableWrapper from '../../../../components/atom/table/TableWrapper';
import TitleHeader from '../../../../components/component/header/TitleHeader';
import FullScreenLoader from '../../../../components/loader/FullScreenLoader';
import { instituteService } from '../../../../services/institute/instituteService';
import { roService } from '../../../../services/ro/roService';
import { directorService } from '../../../../services/director/directorService';
import DownloadIconFormatSelect from '../../../../components/atom/downloadButton/DownloadIconFormat';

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

const DirectorRoMapping = () => {
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState(search);
  const {
    getROMappingLoading,
    getRoStateLoading,
    addMappingLoading,
    getCurrentAcademicYearApi,
    currentAcademicDetailsLoading,
  } = roService();

  const { getRoMappingList, roMappingListResponse, downloadRoMappingApi } =
    directorService();
  const { downloadFormatResponse, getDownloadFormatApi } = instituteService();

  const downloadOption = downloadFormatResponse || [];
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [selectedYear, setSelectedYear] = useState<string[]>([]);
  const navigate = useNavigate();
  const { academicDetailsResponse } = instituteService();
  const [selectedFormat, setSelectedFormat] = useState('');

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
    const handler = setTimeout(() => {
      setDebouncedSearch(search);
    }, 1000);

    return () => {
      clearTimeout(handler);
    };
  }, [search]);

  useEffect(() => {
    getCurrentAcademicYearApi();
    getDownloadFormatApi();
    // }
  }, []);

  useEffect(() => {
    if (!selectedYear || selectedYear.length === 0) return;

    getRoMappingList({
      page,
      limit: pageSize,
      search: debouncedSearch,
      academicYearIds: selectedYear,
    });
  }, [page, pageSize, debouncedSearch, selectedYear]);

  const handleAddSO = () => {
    navigate(`/ro-mapping/mapping-details`);
  };

  const columns: MRT_ColumnDef<Candidate>[] = [
    {
      accessorKey: 'roName',
      header: 'RO Name',
      enableColumnActions: false,
    },
    {
      accessorKey: 'totalInstitutes',
      header: 'Mapped Institutes',
      enableColumnActions: false,
      Cell: ({ row }: any) => {
        const count = row.original.totalInstitutes;
        return <span>{count ? count : '-'}</span>;
      },
    },
    {
      accessorKey: 'instituteNames',
      header: 'Mapped Institute Names',
      enableColumnActions: false,
      Cell: ({ row }: any) => {
        const names = row.original.instituteNames || [];
        const visibleNames = names.slice(0, 1);
        const remainingCount = names.length - visibleNames.length;

        return (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            {visibleNames.map((name: string, idx: number) => (
              <Typography
                key={idx}
                variant="body2"
                sx={{ whiteSpace: 'nowrap' }}
              >
                {name}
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
      accessorKey: 'action',
      header: 'Actions',
      enableColumnActions: false,
      Cell: ({ row }: any) => {
        const mappingId = row?.original?.roId;
        const handleClick = () => {
          navigate(`/ro-mapping/mapping-details`, {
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

  const handleDownload = async (format: string) => {
    if (!format) {
      toast.error('Please select a format');
      return;
    }

    try {
      const res = await downloadRoMappingApi({
        academicYear: selectedYear,
        page,
        format: format,
      });

      if (!res || !(res instanceof Blob)) {
        return;
      }

      const fileExtension = format === 'excel' ? 'xlsx' : format;
      const url = window.URL.createObjectURL(res);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `Candidate_Report.${fileExtension}`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);

      setSelectedFormat(''); // Reset format so user can re-download same again
    } catch (error: any) {
      console.log(error);
    }
  };

  return (
    <>
      {(getROMappingLoading ||
        currentAcademicDetailsLoading ||
        addMappingLoading ||
        getRoStateLoading) && <FullScreenLoader />}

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
            { title: 'RO Mapping', link: '/ro-mapping' },
          ]}
          title="RO Mapping"
          subtitle="Assign institutes to Regional Officers (ROs) for verification and approval processes"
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
                  name="RO Mapping"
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
                {/* <AddSoIcon /> */}

                <TextField
                  placeholder="Search by RO Name..."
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
                <Box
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
                  {/* <IconDownload /> */}

                  <Stack direction="row">
                    <DownloadIconFormatSelect
                      value={selectedFormat}
                      onChange={(e) => {
                        const format = e.target.value;
                        setSelectedFormat(format);
                        handleDownload(format);
                      }}
                      listArray={downloadOption}
                      title="Download"
                      disabled={roMappingListResponse?.totalRecords === 0}
                    />
                  </Stack>
                </Box>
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
                  // onClick={() => setPopupOpen((prev) => !prev)}
                >
                  <FilterIcon />
                </Box> */}
              </Box>
            </Box>
          </Stack>
        </Box>

        <TableWrapper
          data={roMappingListResponse?.records || []}
          // data={dummyData}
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
            // setPage(1);
          }}
          totalCount={roMappingListResponse?.totalRecords || 0}
        />
      </Box>
    </>
  );
};

export default DirectorRoMapping;
