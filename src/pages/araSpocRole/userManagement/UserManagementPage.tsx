// user management in ARA-SPOC-ROLE listing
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
import ConfirmationModal from '../../../components/modal/ConfirmationModal';
import {
  AddSoIcon,
  ArrowEditIcon,
  FilterIcon,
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
import { AraSpocService } from '../../../services/araSPOC/AraSpocService';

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
  const [selectedYear, setSelectedYear] = useState<string[]>([]);
  const [submitModalOpen, setSubmitModalOpen] = useState(false);
  const [files, setFiles] = useState<File[]>([]);
  const [selectedFormat, setSelectedFormat] = useState('');

  const [errors, setErrors] = useState({
    name: '',
    email: '',
    phone: '',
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
  const [selectedDepartment, setSelectedDepartment] = useState('');
  const [uploadError, setUploadError] = useState('');
  const [showAllFiles, setShowAllFiles] = useState(false);
  const [debouncedSearch, setDebouncedSearch] = useState(search);

  const {
    updateRoStatusStatusLoading,
    getUserStatusApi,
    getUserStatusResponse,
    getUserStatusLoading,
    downloadReportApi,
  } = directorService();

  const { downloadFormatResponse, getDownloadFormatApi } = instituteService();

  const {
    getDirectorDepartmentsApi,
    getDirectorDepartmentsResponse,
    addDirectorDetailsApi,
    addDirectorDetailsLoading,
    getDirectorDepartmentsLoading,
    getDirectorListApi,
    getDirectorListResponse,
    getDirectorListLoading,
    getDirectorDetailApi,
    getDirectorDetailResponse,
    editDirectorApi,
    editDirectorLoading,
  } = AraSpocService();

  const {
    getCurrentAcademicYearApi,
    currentAcademicDetailsResponse,
    currentAcademicDetailsLoading,
  } = roService();

  const { academicDetailsResponse } = instituteService();

  const downloadOption = downloadFormatResponse || [];

  const loader =
    getDirectorDepartmentsLoading ||
    getUserStatusLoading ||
    editDirectorLoading ||
    getDirectorListLoading ||
    updateRoStatusStatusLoading ||
    currentAcademicDetailsLoading ||
    addDirectorDetailsLoading;

  useEffect(() => {
    getUserStatusApi();
    getDownloadFormatApi();
  }, []);

  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [status, setStatus] = useState('');

  const handleAddDirector = () => {
    getCurrentAcademicYearApi();
    // getDirectorDepartmentsApi(); // Fetch departments for add mode
    resetForm(); // Reset form before opening
    setIsEditMode(false); // Ensure we're in add mode
    setSelectedEditData(null); // Clear any edit data
    setModalOpen(true); // Open the modal
  };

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

    getDirectorListApi({
      courseId: '',
      status: status ? status : 'All',
      academicYear: selectedYear,
      page,
      limit: pageSize,
      search: debouncedSearch,
    });
  }, [page, pageSize, selectedYear, debouncedSearch]);

  const transformedData = getDirectorListResponse?.users?.map((user: any) => ({
    id: user?.id,
    created_at: user.created_at,
    roName: user?.name,
    email: user?.email,
    phone: user?.phone,
    documents: user?.documents,
    address: user?.address || '',
    academicsYear: user?.academicYear?.academic_year, // For displaying plain value
    academicYear: {
      // For dropdowns or filters
      id: user?.academicYear?.id,
      label: user?.academicYear?.academic_year,
    },
    state: {
      id: user?.state_id,
      name: user?.state_name,
    },
    departmentId: {
      id: user?.district_id,
      name: user?.district_name,
    },
    status: user?.status,
    noOfSo: user?.soCount,
  }));

  const columns: MRT_ColumnDef<Candidate>[] = [
    { accessorKey: 'roName', header: 'Name', enableColumnActions: false },
    {
      accessorKey: 'created_at',
      header: 'Director Creation Date ',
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
    {
      accessorKey: 'academicsYear',
      header: 'Academic Year',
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
      accessorKey: 'action',
      header: 'Actions',
      enableColumnActions: false,
      Cell: ({ row }: any) => {
        const id = row.original.id;
        return (
          <Box sx={{ display: 'flex', gap: 1 }}>
            <IconButton
              onClick={() => {
                getDirectorDetailApi({ id });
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
    const nameRegex = /^[A-Za-z\s]+$/;

    // Name validation
    if (!name.trim()) {
      newErrors.name = 'Director Name is required';
    } else if (!nameRegex.test(name)) {
      newErrors.name = 'Name must contain only letters and spaces';
    }

    // Email validation
    if (!email) {
      newErrors.email = 'Email is required';
    } else if (!emailRegex.test(email)) {
      newErrors.email = 'Invalid email format';
    }

    // Phone validation
    if (!phone) {
      newErrors.phone = 'Phone number is required';
    } else if (!indianPhoneRegex.test(phone)) {
      newErrors.phone = 'Invalid Indian phone number';
    }

    // Password validation (only for new users)
    if (!isEditMode) {
      if (!password) {
        newErrors.password = 'Password is required';
      } else if (!passwordRegex.test(password)) {
        newErrors.password =
          'Password must be at least 8 characters and include uppercase, lowercase, number, and special character';
      }
    }

    // Department validation
    if (!selectedDepartment) {
      newErrors.district = 'Department selection is required';
    }

    // Address validation
    if (!address.trim()) {
      newErrors.address = 'Address is required';
    }

    // Academic year validation
    if (!academicYear) {
      newErrors.academicYear = 'Academic Year is required';
    }

    // Status validation
    if (!statusField) {
      newErrors.statusField = 'Director Status is required';
    }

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
            ? 'Director Name is required'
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
          statusField: !value.trim() ? 'Status is required' : '',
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
    formData.append('departmentId', selectedDepartment);
    formData.append('status', statusField);

    if (!isEditMode) {
      formData.append('password', password);
    }

    files.forEach((file) => {
      formData.append('documents', file);
    });
    try {
      const response = isEditMode
        ? await editDirectorApi(formData, selectedEditData?.id)
        : await addDirectorDetailsApi(formData);

      if (response.status === 200) {
        toast.success(
          `Director ${isEditMode ? 'updated' : 'added'} successfully!`
        );
        resetForm();
        setModalOpen(false);
        setSubmitModalOpen(false);
        setIsEditMode(false);
        setSelectedEditData(null);
        getDirectorListApi({
          academicYear: selectedYear,
          page,
          limit: pageSize,
          search: debouncedSearch,
          status: 'All',
        });
      } else {
        console.log(response);
      }
    } catch (err) {
      console.warn(err);
      toast.error(
        `Failed to ${isEditMode ? 'update' : 'add'} Director. Please try again.`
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
    getDirectorListApi({
      academicYear: selectedYear,
      page,
      limit: pageSize,
      search: debouncedSearch,
      status: status,
    });
  };

  const handleResetFilter = () => {
    setStatus('');
    setSelectedYear([]);
    getDirectorListApi({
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
    setAddress('');
    setAcademicYear('');
    setSelectedDepartment('');
    setStatusField('');
    setPassword('');
    setFiles([]);
    setErrors({
      name: '',
      email: '',
      phone: '',
      district: '',
      password: '',
      academicYear: '',
      statusField: '',
      address: '',
    });
  };

  useEffect(() => {
    getDirectorDepartmentsApi();
    getCurrentAcademicYearApi();
  }, []);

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
        status: status ? status : 'All',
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
  const departmentOptions = useMemo(() => {
    // If in edit mode, use departmentList from edit response
    if (
      isEditMode &&
      Array.isArray(getDirectorDetailResponse?.departmentList)
    ) {
      return getDirectorDetailResponse.departmentList.map((dept: any) => ({
        value: dept.id,
        label: dept.department_name,
        isEnabled: dept.isEnabled,
      }));
    }

    // Otherwise use regular departments API
    if (!getDirectorDepartmentsResponse?.data) return [];

    const data = Array.isArray(getDirectorDepartmentsResponse.data)
      ? getDirectorDepartmentsResponse.data
      : [getDirectorDepartmentsResponse.data];

    return data.map((dept: any) => ({
      value: dept.id,
      label: dept.department_name,
      isEnabled: dept.isEnabled,
    }));
  }, [
    getDirectorDepartmentsResponse?.data,
    isEditMode,
    getDirectorDetailResponse?.departmentList,
  ]);

  useEffect(() => {
    if (getDirectorDetailResponse?.user && isEditMode) {
      const userData = getDirectorDetailResponse.user;
      setSelectedEditData(userData);
      setName(userData?.name || '');
      setEmail(userData?.email || '');
      setPhone(userData?.phone || '');
      setAddress(userData?.address || '');
      setAcademicYear(userData?.academicYear?.id || '');
      setSelectedDepartment(userData?.department?.id || '');
      setStatusField(userData?.status || '');
      setFiles([]);
      setPassword('');
      setModalOpen(true);
    }
  }, [getDirectorDetailResponse, isEditMode]);

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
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
        subtitle="Manage directors and users in the system"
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
                Directors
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
                  name="Add Director"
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
                  action={handleAddDirector}
                />

                <TextField
                  placeholder="Search by Director name..."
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
                      disabled={getDirectorListResponse?.total === 0}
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
        totalCount={getDirectorListResponse?.total || 0}
        handlePageChange={(newPage: number) => setPage(newPage)}
        handleRowChange={(newPageSize: number) => {
          setPageSize(newPageSize);
          // setPage(1);
        }}
      />

      <WrapperModal
        open={modalOpen}
        onClose={() => {
          resetForm();
          setModalOpen(false);
          setIsEditMode(false);
          setSelectedEditData(null);
        }}
        title={isEditMode ? 'Edit Director' : 'Add Director'}
        subtitle={
          isEditMode
            ? 'Fill in the details to edit Director.'
            : 'Fill in the details to add a Director. An email with login details will be sent.'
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
                label="Director Name"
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
                label="Director Email ID"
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
                error={Boolean(errors.academicYear)}
                sx={{
                  flex: '1 1 35%',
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
                      academicYear: '',
                    }));
                  }}
                  label="Academic Year"
                  error={Boolean(errors.academicYear)}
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
                </Select>
                {errors.academicYear && (
                  <Typography variant="caption" color="error">
                    {errors.academicYear}
                  </Typography>
                )}
              </FormControl>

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
                <InputLabel id="departmentId-label">Department</InputLabel>
                <Select
                  labelId="departmentId-label"
                  value={selectedDepartment}
                  onChange={(e) => {
                    setSelectedDepartment(e.target.value);
                    setErrors((prev) => ({ ...prev, district: '' }));
                  }}
                  label="Department"
                  error={Boolean(errors.district)}
                >
                  {Array.isArray(departmentOptions) &&
                  departmentOptions?.length > 0 ? (
                    departmentOptions.map((dis: any) => (
                      <MenuItem
                        key={dis.value}
                        value={dis.value}
                        disabled={
                          isEditMode
                            ? !dis.isEnabled &&
                              dis.value !==
                                getDirectorDetailResponse?.user?.department?.id
                            : !dis.isEnabled
                        }
                      >
                        {dis.label}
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
                label="Director Phone No. "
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
                required
                fullWidth
                label="Director Address"
                value={address}
                onChange={(e) => {
                  setAddress(e.target.value);
                  setErrors((prev) => ({ ...prev, address: '' }));
                }}
                error={Boolean(errors.address)}
                helperText={errors.address}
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
                      statusField: value ? '' : 'Director Status is required',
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
                      Upload ID proof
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
                      const isUploaded = !(file instanceof File);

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
                    <Box width="100%" display="flex" justifyContent="center">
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
                name="Add and Send Email"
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
        // course={course}
        status={status}
        // onCourseChange={setCourse}
        // candidateCourseListingResponse={getDirectorCourseListingResponse}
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
      <ConfirmationModal
        open={submitModalOpen}
        onClose={() => setSubmitModalOpen(false)}
        onConfirm={handleSave}
        title={isEditMode ? 'Edit Director' : 'Add Director'}
        subtitle={
          isEditMode
            ? `Are you sure you want to edit "${name}"`
            : `New "${name}" will be added`
        }
      />
    </Box>
  );
};

export default UserManagement;
