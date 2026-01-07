// user management in director-table listing
import {
  Box,
  MenuItem,
  TextField,
  Typography,
  InputLabel,
  Select,
  FormControl,
  Stack,
  IconButton,
} from '@mui/material';
import CancelOutlinedIcon from '@mui/icons-material/CancelOutlined';
import TitleHeader from '../../../components/component/header/TitleHeader';
import TableWrapper from '../../../components/atom/table/TableWrapper';
import { MRT_ColumnDef } from 'material-react-table';
import CustomButton from '../../../components/atom/button/CustomButton';
import { useEffect, useMemo, useRef, useState } from 'react';
import WrapperModal from '../../../components/modal/WrapperModal';
import {
  AddSoIcon,
  ArrowEditIcon,
  FilterIcon,
  // IconDownload,
  ModalFileIcon,
  SearchPaymentIcon,
  UploadIcon,
} from '../../../assets/Sidebar/SidebarIcon';
import { directorService } from '../../../services/director/directorService';
import FullScreenLoader from '../../../components/loader/FullScreenLoader';
import toast from 'react-hot-toast';
import { instituteService } from '../../../services/institute/instituteService';
import MultiSelectDropdown from '../../../components/atom/dropDown/MultiSelectDropdown';
import FilterPopup from '../../../components/Popup/FilterPopup';
import { getStatusStyle } from '../../../components/atom/statusColor/StatusColor';
import DownloadIconFormatSelect from '../../../components/atom/downloadButton/DownloadIconFormat';
import { roService } from '../../../services/ro/roService';

type Candidate = {
  roName: string;
  noOfSo: string;
  academicYear: string;
  id: any;
  status: 'Active' | 'Inactive';
};
interface AcademicYearOption {
  id: string;
  label: string;
}

const allowedTypes = [
  'image/jpeg',
  'image/png',
  'image/jpg',
  'application/pdf',
];

const UserManagement = () => {
  const [academicYear, setAcademicYear] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [statusField, setStatusField] = useState('');
  const [password, setPassword] = useState('');
  // const [idProofs, setIdProofs] = useState<File[]>([]);
  const [selectedYear, setSelectedYear] = useState<string[]>([]);
  const [submitModalOpen, setSubmitModalOpen] = useState(false);
  const [files, setFiles] = useState<File[]>([]);
  const [selectedFormat, setSelectedFormat] = useState('');

  const [errors, setErrors] = useState({
    name: '',
    email: '',
    phone: '',
    state: '',
    district: '',
    password: '',
    academicYear: '',
    statusField: '',
    address: '',
  });

  const [search, setSearch] = useState('');

  const [popupOpen, setPopupOpen] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [selectedEditData, setSelectedEditData] = useState<any>(null);

  const anchorRef = useRef<HTMLButtonElement | null>(null);
  const [selectedState, setSelectedState] = useState('');
  const [selectedDistrict, setSelectedDistrict] = useState('');
  const [uploadError, setUploadError] = useState('');
  const [showAllFiles, setShowAllFiles] = useState(false);

  const {
    getRoListApi,
    roListDataResponse,
    roListLoading,
    addRoApi,
    updateRoStatusStatusLoading,
    getDirectorCourseListingApi,
    getDirectorCourseListingResponse,
    getDirectorCourseListingLoading,
    getDirectorStateApi,
    getDirectorStateResponse,
    getDirectorStateApiLoading,
    getDirectorDistrictApi,
    getUserStatusApi,
    getUserStatusResponse,
    getUserStatusLoading,
    editRoApi,
    editRoLoading,
    getDirectorDistrictApiResponse,
    downloadReportApi,
    getEditRoMappingApi,
    getEditRoDataResponse,
  } = directorService();
  const { downloadFormatResponse, getDownloadFormatApi } = instituteService();
  const {
    getCurrentAcademicYearApi,
    currentAcademicDetailsResponse,
    currentAcademicDetailsLoading,
  } = roService();
  const downloadOption = downloadFormatResponse || [];
  const loader =
    getDirectorCourseListingLoading ||
    getDirectorStateApiLoading ||
    getUserStatusLoading ||
    editRoLoading ||
    roListLoading ||
    updateRoStatusStatusLoading ||
    currentAcademicDetailsLoading;

  useEffect(() => {
    getUserStatusApi();
    getDirectorCourseListingApi();
    getDownloadFormatApi();
  }, []);
  const { academicDetailsResponse } = instituteService();
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [course, setCourse] = useState<string[]>([]);
  const [status, setStatus] = useState('');
  const handleAddRO = () => {
    getCurrentAcademicYearApi();
    setModalOpen(true);
  };

  const [debouncedSearch, setDebouncedSearch] = useState(search);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(search);
    }, 1000);

    return () => {
      clearTimeout(handler);
    };
  }, [search]);

  useEffect(() => {
    if (!selectedYear || selectedYear.length === 0) return;

    getRoListApi({
      courseId: '',
      courseStatus: 'All',
      academicYear: selectedYear,
      page,
      limit: pageSize,
      search: debouncedSearch,
    });
  }, [page, pageSize, selectedYear, debouncedSearch]);

  useEffect(() => {
    if (getEditRoDataResponse && isEditMode) {
      const data = getEditRoDataResponse;
      setSelectedEditData(data);
      setName(data.name || '');
      setEmail(data.email || '');
      setPhone(data.phone || '');
      setAddress(data.address || '');
      setAcademicYear(data.academicYear?.id || '');
      setSelectedState(data.state_id || '');
      setSelectedDistrict(data.district_id || '');
      setStatusField(data.status || '');
      setFiles([]);
      setPassword('');
      setModalOpen(true);
    }
  }, [getEditRoDataResponse, isEditMode]);

  const transformedData = roListDataResponse?.users?.map((user: any) => ({
    id: user?.id,
    created_at: user.created_at,
    roName: user?.name,
    email: user?.email,
    phone: user?.phone,
    documents: user?.documents,
    address: user?.address || '',
    academicsYear: user?.academic_year,
    academicYear: {
      id: user?.academic_year_id,
      label: user?.academic_year,
    },
    state: {
      id: user?.state_id,
      name: user?.state_name,
    },
    district: {
      id: user?.district_id,
      name: user?.district_name,
    },
    status: user?.status,
    noOfSo: user?.soCount,
  }));

  const columns: MRT_ColumnDef<Candidate>[] = [
    { accessorKey: 'roName', header: 'RO Name', enableColumnActions: false },
    {
      accessorKey: 'created_at',
      header: 'RO Creation Date',
      sortingFn: 'dateSorting',
      enableColumnActions: false,
      Cell: ({ cell }) => {
        const rawDate = cell.getValue() as string;
        const formattedDate = rawDate
          ? new Date(rawDate).toLocaleDateString('en-GB').replace(/\//g, '-')
          : '';
        return formattedDate;
      },
    },
    { accessorKey: 'noOfSo', header: 'No. of SO', enableColumnActions: false },

    {
      accessorKey: 'academicsYear',
      header: 'Academic Year of Creation',
      enableColumnActions: false,
    },

    {
      accessorKey: 'status',
      header: 'Status',
      Cell: ({ cell }: any) => {
        const value = cell.getValue();
        return <div style={getStatusStyle(value)}>{value || '-'}</div>;
      },
    },
    {
      // accessorKey: 'action',
      header: 'Actions',
      enableColumnActions: false,
      Cell: ({ row }: any) => {
        const id = row.original.id;
        return (
          <Box sx={{ display: 'flex', gap: 1 }}>
            <IconButton
              onClick={() => {
                getEditRoMappingApi({ id });
                setIsEditMode(true);
              }}
            >
              <ArrowEditIcon />
            </IconButton>
          </Box>
        );
      },
    },
  ];

  const validateForm = () => {
    const newErrors: any = {};
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    const indianPhoneRegex = /^[6-9]\d{9}$/;
    const passwordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{8,}$/;
    const nameRegex = /^[A-Za-z\s]+$/; // Reuse regex

    // Name validation (required + format)
    if (!name.trim()) {
      newErrors.name = 'RO Name is required';
    } else if (!nameRegex.test(name)) {
      newErrors.name = 'Name must contain only letters and spaces';
    }

    if (!email) {
      newErrors.email = 'Email is required';
    } else if (!emailRegex.test(email)) {
      newErrors.email = 'Invalid email format';
    }

    if (!phone) {
      newErrors.phone = 'Phone number is required';
    } else if (!indianPhoneRegex.test(phone)) {
      newErrors.phone = 'Invalid Indian phone number';
    }

    if (!selectedState) newErrors.state = 'State is required';
    if (!selectedDistrict) newErrors.district = 'District is required';

    if (!isEditMode) {
      if (!password) {
        newErrors.password = 'Password is required';
      } else if (!passwordRegex.test(password)) {
        newErrors.password =
          'Password must be at least 8 characters and include uppercase, lowercase, number, and special character';
      }
    }

    if (!academicYear) newErrors.academicYear = 'Academic Year is required';
    if (!statusField) newErrors.statusField = 'RO Status is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (field: string, value: string) => {
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    const indianPhoneRegex = /^[6-9]\d{9}$/;
    const passwordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{8,}$/;

    const nameRegex = /^[A-Za-z\s]+$/;

    switch (field) {
      case 'name':
        setName(value);
        setErrors((prev: any) => ({
          ...prev,
          name: !value.trim()
            ? 'RO Name is required'
            : !nameRegex.test(value)
            ? 'Name must contain only letters and spaces'
            : '',
        }));
        break;

      case 'email':
        setEmail(value);
        setErrors((prev: any) => ({
          ...prev,
          email: !value.trim()
            ? 'Email is required'
            : !emailRegex.test(value.trim())
            ? 'Invalid email format'
            : '',
        }));
        break;

      case 'phone':
        setPhone(value);
        setErrors((prev: any) => ({
          ...prev,
          phone: !value.trim()
            ? 'Phone number is required'
            : !indianPhoneRegex.test(value)
            ? 'Invalid Indian phone number'
            : '',
        }));
        break;

      case 'password':
        setPassword(value);
        setErrors((prev: any) => ({
          ...prev,
          password: !value.trim()
            ? 'Password is required'
            : !passwordRegex.test(value)
            ? 'Password must be at least 8 characters long and include uppercase, lowercase, number, and special character'
            : '',
        }));
        break;

      case 'statusField':
        setStatusField(value);
        setErrors((prev: any) => ({
          ...prev,
          statusField: !value.trim() ? 'RO Status is required' : '',
        }));
        break;

      case 'address':
        setAddress(value);
        break;

      default:
        break;
    }
  };

  const handleSave = async () => {
    if (!validateForm()) return;

    const formData = new FormData();
    formData.append('name', name);
    formData.append('email', email);
    formData.append('phone', phone);
    formData.append('address', address);
    formData.append('academicYearId', academicYear);
    formData.append('districtId', selectedDistrict);
    formData.append('status', statusField);

    if (!isEditMode) {
      formData.append('password', password);
    }

    files.forEach((file) => {
      formData.append('documents', file);
    });

    try {
      const response = isEditMode
        ? await editRoApi(formData, selectedEditData?.id)
        : await addRoApi(formData);

      if (response.status === 200) {
        toast.success(`RO ${isEditMode ? 'updated' : 'added'} successfully!`);
        resetForm();
        setModalOpen(false);
        setSubmitModalOpen(false);
        setIsEditMode(false);
        setSelectedEditData(null);
        getRoListApi({ page, limit: pageSize, academicYear: selectedYear });
      } else {
        console.log(response);
      }
    } catch (err) {
      console.warn(err);
      toast.error(
        `Failed to ${isEditMode ? 'update' : 'add'} RO. Please try again.`
      );
    }
  };

  const handleYearChange = (event: any) => {
    const value = event.target.value;
    setSelectedYear(typeof value === 'string' ? value.split(',') : value);
  };

  const yearOptions = useMemo(() => {
    if (!Array.isArray(academicDetailsResponse)) return [];
    return academicDetailsResponse.map((year: any) => ({
      id: year.id.toString(),
      label: year.academic_year || year.stream_name || year.course_name || '',
    }));
  }, [academicDetailsResponse]) as AcademicYearOption[];

  const handleApplyFilter = () => {
    getRoListApi({
      academicYear: selectedYear,
      page,
      limit: pageSize,
      search: debouncedSearch,
      status: status,
    });
  };

  const handleResetFilter = () => {
    setCourse([]);
    setStatus('');
    setSelectedYear([]);
    getRoListApi({
      academicYear: selectedYear,
      page,
      limit: pageSize,
      search: debouncedSearch,
      status: status,
    });
  };

  const resetForm = () => {
    setName('');
    setEmail('');
    setPhone('');
    setFiles([]);

    setPassword('');
    setAcademicYear('');
    setAddress('');
    setSelectedState('');
    setSelectedDistrict('');
    setStatusField('');
    // setIdProofs([]);
    setErrors({
      name: '',
      email: '',
      phone: '',
      state: '',
      district: '',
      password: '',
      academicYear: '',
      statusField: '',
      address: '',
    });
  };

  const handleDistrictChange = (event: any) => {
    const selectedValue = event.target.value;
    setSelectedDistrict(selectedValue);

    setErrors((prevErrors: any) => ({
      ...prevErrors,
      district: !selectedValue ? 'District selection is required' : '',
    }));
  };
  const handleStateChange = (event: any) => {
    const selectedValue = event.target.value;
    setSelectedState(selectedValue);

    setErrors((prevErrors: any) => ({
      ...prevErrors,
      state: !selectedValue ? 'State selection is required' : '',
    }));
  };

  useEffect(() => {
    getDirectorStateApi();
    getCurrentAcademicYearApi();
  }, []);

  useEffect(() => {
    if (selectedState) {
      getDirectorDistrictApi({ stateId: selectedState });
    }
  }, [selectedState]);

  const removeFile = (index: number) => {
    setFiles((prevFiles) => {
      const updatedFiles = prevFiles.filter((_, i) => i !== index);
      return updatedFiles;
    });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const newFiles = Array.from(e.target.files);
      setUploadError('');

      const invalidFiles = newFiles.filter(
        (file) => !allowedTypes.includes(file.type)
      );

      if (invalidFiles.length > 0) {
        setUploadError('Only JPG, PNG, JPEG, and PDF files are allowed.');
        return;
      }

      const existingSignatures = new Set(
        files.map((file) => file.name + file.size)
      );
      const filteredFiles = newFiles.filter(
        (file) => !existingSignatures.has(file.name + file.size)
      );

      const totalFiles = files.length + filteredFiles.length;

      if (filteredFiles.length < newFiles.length) {
        setUploadError('Some duplicate files were skipped.');
      } else {
        setUploadError('');
      }

      if (totalFiles > 20) {
        setUploadError('You can upload up to 20 documents only.');
        return;
      }

      setFiles((prevFiles) => [...prevFiles, ...filteredFiles]);
    }
  };

  const handleDownload = async (format: string) => {
    if (!format) {
      toast.error('Please select a format');
      return;
    }

    try {
      const res = await downloadReportApi({
        courseId: '',
        courseStatus: 'All',
        academicYear: selectedYear,
        page,

        search: debouncedSearch,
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
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        // gap: '16px',
        width: '100%',
      }}
    >
      {loader && <FullScreenLoader />}

      <TitleHeader
        breadcrumbData={[
          { title: 'Dashboard', link: '/' },
          { title: 'User Management', link: '/user-management' },
        ]}
        title="User  Management"
        subtitle="Manage Reporting Officers (ROs)"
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
            <Box mb={2} sx={{ width: '100%', alignContent: 'center' }}>
              <Typography
                sx={{
                  fontWeight: '600',
                  fontSize: '18px',
                  textAlign: 'left',
                }}
              >
                User Management
              </Typography>
            </Box>
            <Box
              sx={{
                display: 'flex',
                width: '100%',
                gap: 1,
                justifyContent: 'end',
              }}
            >
              <Stack
                sx={{ flexGrow: 1 }}
                direction="row"
                spacing={'20px'}
                alignItems="center"
                justifyContent="end"
              >
                <CustomButton
                  name="Add New RO"
                  variant="text"
                  startIcon={<AddSoIcon />}
                  sx={{
                    backgroundColor: '#3F41D1',
                    color: '#FFFFFF',
                    fontSize: '14px',
                    fontWeight: '500',
                    padding: '12px 16px',
                    border: '1px solid #3F41D1',
                    borderRadius: '8px',
                    textTransform: 'none',
                    width: '145px',
                    height: '40px',
                  }}
                  action={handleAddRO}
                />

                <TextField
                  placeholder="Search by RO name, Status..."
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
                  {/* <IconDownload />
                   */}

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
                      disabled={roListDataResponse?.total === 0}
                    />
                  </Stack>
                </Box>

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
                  onClick={() => setPopupOpen((prev) => !prev)}
                >
                  <FilterIcon />
                </Box>
              </Stack>
            </Box>
          </Box>
        </Stack>
      </Box>

      <TableWrapper
        data={transformedData || []}
        columns={columns}
        page={page}
        pageSize={pageSize}
        setPage={setPage}
        setPageSize={setPageSize}
        totalCount={roListDataResponse?.total || 0}
        handlePageChange={(newPage: number) => setPage(newPage)}
        handleRowChange={(newPageSize: number) => {
          setPageSize(newPageSize);
          // setPage(1);
        }}
      />

      <WrapperModal
        open={modalOpen}
        onClose={() => {
          setModalOpen(false);
          resetForm();
          setIsEditMode(false);
          setSelectedEditData(null);
        }}
        title={isEditMode ? 'Edit RO Details' : 'Add New RO'}
        subtitle={
          isEditMode
            ? 'Update the RO details. Changes will be saved immediately.'
            : 'Fill in the details to add a new RO. An email with login details will be sent.'
        }
      >
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
            width: '100%',
          }}
        >
          <Box>
            <Box
              component="form"
              display="flex"
              flexWrap="wrap"
              gap={2}
              sx={{ mt: '6px' }}
            >
              <TextField
                fullWidth
                required
                label="RO Name"
                value={name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                error={Boolean(errors.name)}
                helperText={errors.name}
                sx={{
                  flex: '1 1 45%',
                  '& .MuiInputBase-root': {
                    height: 48,
                  },
                }}
              />
              <TextField
                fullWidth
                required
                label="RO Email ID"
                autoComplete="off"
                value={email}
                onChange={(e) => handleInputChange('email', e.target.value)}
                error={Boolean(errors.email)}
                helperText={errors.email}
                sx={{
                  flex: '1 1 45%',
                  '& .MuiInputBase-root': {
                    height: 48,
                  },
                }}
              />

              <FormControl
                required
                error={Boolean(errors.state)}
                sx={{
                  flex: '1 1 35%',
                  mt: 1,
                  '& .MuiInputBase-root': {
                    height: 48,
                  },
                }}
              >
                <InputLabel id="state-label">State</InputLabel>
                <Select
                  labelId="state-label"
                  value={selectedState}
                  onChange={handleStateChange}
                  label="All States"
                  required
                >
                  {Array.isArray(getDirectorStateResponse) &&
                  getDirectorStateResponse.length > 0 ? (
                    getDirectorStateResponse.map((state: any) => (
                      <MenuItem key={state?.id} value={state?.id}>
                        {state.name}
                      </MenuItem>
                    ))
                  ) : (
                    <MenuItem disabled value="">
                      No data available
                    </MenuItem>
                  )}
                </Select>
                {errors.state && (
                  <Typography variant="caption" color="error">
                    {errors.state}
                  </Typography>
                )}
              </FormControl>

              {/* <FormControl
                required
                error={Boolean(errors.district)}
                sx={{
                  flex: '1 1 35%',
                  mt: 1,
                  '& .MuiInputBase-root': {
                    height: 48,
                  },
                }}
              >
                <InputLabel id="district-label">All Districts</InputLabel>
                <Select
                  labelId="district-label"
                  value={selectedDistrict}
                  onChange={handleDistrictChange}
                  label="All Districts"
                  required
                >
                  {Array.isArray(getDirectorDistrictApiResponse) &&
                  getDirectorDistrictApiResponse?.length > 0 ? (
                    getDirectorDistrictApiResponse?.map((dis: any) => (
                      <MenuItem key={dis?.id} value={dis?.id}>
                        {dis.name}
                      </MenuItem>
                    ))
                  ) : (
                    <MenuItem disabled value="">
                      No data available
                    </MenuItem>
                  )}
                </Select>
                {errors.district && (
                  <Typography variant="caption" color="error">
                    {errors.district}
                  </Typography>
                )}
              </FormControl> */}

              <FormControl
                required
                error={Boolean(errors.district)}
                sx={{
                  flex: '1 1 35%',
                  mt: 1,
                  '& .MuiInputBase-root': {
                    height: 48,
                  },
                }}
              >
                <InputLabel id="district-label">Districts</InputLabel>
                <Select
                  labelId="district-label"
                  value={selectedDistrict}
                  onChange={handleDistrictChange}
                  label="All Districts"
                  required
                >
                  {Array.isArray(getDirectorDistrictApiResponse) &&
                  getDirectorDistrictApiResponse?.length > 0 ? (
                    getDirectorDistrictApiResponse.map((dis: any) => (
                      <MenuItem
                        key={dis.id}
                        value={dis.id}
                        disabled={dis.isAssigned}
                      >
                        {dis.name}
                      </MenuItem>
                    ))
                  ) : (
                    <MenuItem disabled value="">
                      No data available
                    </MenuItem>
                  )}
                </Select>
                {errors.district && (
                  <Typography variant="caption" color="error">
                    {errors.district}
                  </Typography>
                )}
              </FormControl>

              <TextField
                fullWidth
                required
                label="RO Phone No."
                error={Boolean(errors.phone)}
                value={phone}
                onChange={(e) => handleInputChange('phone', e.target.value)}
                sx={{
                  flex: '1 1 45%',
                  '& .MuiInputBase-root': {
                    height: 48,
                  },
                }}
                helperText={errors.phone}
              />
              <TextField
                fullWidth
                label="RO Address"
                value={address}
                onChange={(e) => handleInputChange('address', e.target.value)}
                sx={{
                  flex: '1 1 45%',
                  '& .MuiInputBase-root': {
                    height: 48,
                  },
                }}
              />
              {!isEditMode && (
                <TextField
                  fullWidth
                  label="Password"
                  type="password"
                  autoComplete="new-password"
                  error={Boolean(errors.password)}
                  required
                  value={password}
                  onChange={(e) =>
                    handleInputChange('password', e.target.value)
                  }
                  helperText={errors.password}
                  sx={{
                    flex: '1 1 45%',
                    '& .MuiInputBase-root': {
                      height: 48,
                    },
                  }}
                />
              )}
              <FormControl
                fullWidth
                required
                error={Boolean(errors.statusField)}
                sx={{
                  flex: '1 1 45%',
                  '& .MuiInputBase-root': {
                    height: 48,
                  },
                }}
              >
                <InputLabel id="status-label">Status</InputLabel>
                <Select
                  labelId="status-label"
                  value={statusField}
                  label="Status"
                  onChange={(e) => {
                    const value = e.target.value;
                    handleInputChange('statusField', value);

                    setErrors((prev: any) => ({
                      ...prev,
                      statusField: value ? '' : 'RO Status is required',
                    }));
                  }}
                >
                  <MenuItem value="Active">Active</MenuItem>
                  <MenuItem value="Inactive">Inactive</MenuItem>
                </Select>
                {errors.statusField && (
                  <Typography variant="caption" color="error">
                    {errors.statusField}
                  </Typography>
                )}
              </FormControl>

              <Box sx={{ width: '100%' }}>
                <Typography
                  sx={{
                    color: '#666666',
                    fontSize: '14px',
                    fontWeight: '600',
                    // mb: 1,
                  }}
                >
                  RO ID Proof
                </Typography>

                <Box
                  component="label"
                  htmlFor="id-proof-upload"
                  sx={{
                    flex: '1 1 100%',
                    border: '2px dashed #3F41D1',
                    bgcolor: '#F4F4FF',
                    borderRadius: '8px',
                    p: 2,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 1,
                    cursor: 'pointer',
                  }}
                >
                  <input
                    id="id-proof-upload"
                    type="file"
                    accept=".pdf,.jpg,.png"
                    multiple
                    hidden
                    onChange={(e) => {
                      handleFileChange(e);
                      e.target.value = '';
                      // setUploadError(''); // Clear error on new upload
                    }}
                  />

                  <Box
                    display="flex"
                    alignItems="center"
                    justifyContent="center"
                  >
                    <UploadIcon />
                    <Typography
                      sx={{
                        color: '#3F41D1',
                        fontWeight: 500,
                        ml: 1,
                        fontSize: '14px',
                      }}
                    >
                      Upload Files
                    </Typography>
                  </Box>
                </Box>

                {uploadError && (
                  <Typography color="error" sx={{ mt: 1, fontSize: '13px' }}>
                    {uploadError}
                  </Typography>
                )}

                <Box display="flex" flexWrap="wrap" gap={2} mt={2}>
                  {(showAllFiles ? files : files.slice(0, 2)).map(
                    (file: any, index) => {
                      const isUploaded = !(file instanceof File); // means it's from server

                      return (
                        <Box
                          key={index}
                          display="flex"
                          alignItems="center"
                          justifyContent="space-between"
                          sx={{
                            width: '48%',
                            border: '1px solid #099956',
                            borderRadius: '6px',
                            bgcolor: '#E8F5E9',
                            px: 2,
                            py: 1,
                            gap: 1,
                          }}
                        >
                          <Box>
                            <ModalFileIcon />
                          </Box>
                          <Typography
                            component={isUploaded ? 'a' : 'p'}
                            href={isUploaded ? file.url : undefined}
                            target={isUploaded ? '_blank' : undefined}
                            sx={{
                              flexGrow: 1,
                              color: '#099956',
                              fontSize: '14px',
                              fontWeight: 500,
                              whiteSpace: 'nowrap',
                              overflow: 'hidden',
                              textOverflow: 'ellipsis',
                              textDecoration: isUploaded ? 'underline' : 'none',
                            }}
                          >
                            {file.name}
                          </Typography>

                          <IconButton
                            size="small"
                            onClick={(e) => {
                              e.stopPropagation();
                              removeFile(index);
                            }}
                          >
                            <CancelOutlinedIcon
                              fontSize="small"
                              sx={{ color: '#099956' }}
                            />
                          </IconButton>
                        </Box>
                      );
                    }
                  )}

                  {files.length > 2 && (
                    <Box
                      width="100%"
                      display="flex"
                      justifyContent="center"
                      // mt={1}
                    >
                      <CustomButton
                        name={showAllFiles ? 'Show Less' : 'Show More'}
                        variant="text"
                        sx={{
                          textTransform: 'none',
                          fontSize: '14px',
                          color: '#3F41D1',
                        }}
                        action={() => setShowAllFiles((prev) => !prev)}
                      />
                    </Box>
                  )}
                </Box>
              </Box>

              <FormControl
                required
                error={Boolean(errors.academicYear)}
                sx={{
                  flex: '1 1 100%',
                  mt: 1,
                  '& .MuiInputBase-root': {
                    height: 48,
                  },
                }}
              >
                <InputLabel>Academic Year</InputLabel>
                <Select
                  value={academicYear}
                  onChange={(e) => {
                    setAcademicYear(e.target.value);
                    setErrors((prev: any) => ({
                      ...prev,
                      academicYear: !e.target.value
                        ? 'Academic Year is required'
                        : '',
                    }));
                  }}
                  label="Academic Year"
                >
                  {Array.isArray(currentAcademicDetailsResponse) &&
                  currentAcademicDetailsResponse.length > 0 ? (
                    currentAcademicDetailsResponse.map((ele: any, ind: any) => (
                      <MenuItem key={ind} value={ele.id}>
                        {ele.academic_year}
                      </MenuItem>
                    ))
                  ) : currentAcademicDetailsResponse &&
                    currentAcademicDetailsResponse.id ? (
                    <MenuItem value={currentAcademicDetailsResponse.id}>
                      {currentAcademicDetailsResponse.academic_year}
                    </MenuItem>
                  ) : (
                    <MenuItem disabled value="">
                      No academic years available
                    </MenuItem>
                  )}
                  {/* <MenuItem value={'2024-2025'}>2024-2025</MenuItem> */}
                </Select>
                {errors.academicYear && (
                  <Typography variant="caption" color="error">
                    {errors.academicYear}
                  </Typography>
                )}
              </FormControl>
            </Box>

            <Box mt={3} display="flex" justifyContent="flex-end" gap={2}>
              <CustomButton
                name="Cancel"
                sx={{
                  borderColor: '#C2C2C2',
                  color: '#000000',
                  textTransform: 'none',
                  fontWeight: 500,
                  px: 3,
                  border: '1px solid #666666',
                  borderRadius: '8px',
                  boxShadow: 'none',
                }}
                action={() => {
                  setModalOpen(false);
                  resetForm();
                }}
              />

              <CustomButton
                variant="contained"
                name="   Save And Send Email"
                sx={{
                  backgroundColor: '#E697AB',
                  color: '#FFFFFF',
                  fontSize: '14px',
                  fontWeight: '500',
                  padding: '12px 24px',
                  border: '1px solid #E697AB',
                  borderRadius: '8px',
                  textTransform: 'none',
                  boxShadow: 'none',
                }}
                action={() => {
                  if (validateForm()) {
                    setSubmitModalOpen(true);
                  }
                }}
              />
            </Box>
          </Box>
        </Box>
      </WrapperModal>
      <FilterPopup
        open={popupOpen}
        showCoursesData={false}
        anchorEl={anchorRef.current}
        onClose={() => setPopupOpen(false)}
        course={course}
        status={status}
        onCourseChange={setCourse}
        candidateCourseListingResponse={getDirectorCourseListingResponse}
        courseStatusListingResponse={getUserStatusResponse}
        onStatusChange={setStatus}
        title={'Filter Institute'}
        subtitle={'Use the filters to refine the list.'}
        onReset={async () => {
          await handleResetFilter();
        }}
        onApply={() => {
          handleApplyFilter();
        }}
      />
      <WrapperModal
        open={submitModalOpen}
        onClose={() => {
          setSubmitModalOpen(false);
        }}
        title={isEditMode ? 'Edit RO' : 'Add RO'}
        subtitle=""
      >
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            gap: '24px',
            width: '100%',
          }}
        >
          <Box>
            <Typography
              variant="subtitle1"
              sx={{ fontSize: '16px', fontWeight: 500, color: '#1D2939' }}
            >
              {isEditMode
                ? `The RO "${name}" will be updated. Do you want to continue?`
                : `New RO "${name}" will be added. Do you want to continue?`}
            </Typography>
          </Box>

          <Box
            sx={{
              display: 'flex',
              justifyContent: 'flex-end',
              gap: 2,
            }}
          >
            <CustomButton
              name="Cancel"
              variant="text"
              sx={{
                backgroundColor: '#FFFFFF',
                color: '#666666',
                fontSize: '14px',
                fontWeight: '500',
                padding: '12px 24px',
                border: '1px solid #666666',
                borderRadius: '8px',
                textTransform: 'none',
              }}
              action={() => {
                setSubmitModalOpen(false);
              }}
            />
            <CustomButton
              name="Yes, Proceed"
              variant="text"
              sx={{
                backgroundColor: '#E697AB',
                color: '#FFFFFF',
                fontSize: '14px',
                fontWeight: '500',
                padding: '12px 24px',
                border: '1px solid #E697AB',
                borderRadius: '8px',
                textTransform: 'none',
              }}
              action={handleSave}
            />
          </Box>
        </Box>
      </WrapperModal>
    </Box>
  );
};

export default UserManagement;
