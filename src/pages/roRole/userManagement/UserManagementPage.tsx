// user managemnet ro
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
  SelectChangeEvent,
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
  ModalFileIcon,
  SearchPaymentIcon,
  UploadIcon,
} from '../../../assets/Sidebar/SidebarIcon';
import { roService } from '../../../services/ro/roService';
import { getUserdetails } from '../../../utils/userUtils/userUtils';
import toast from 'react-hot-toast';
import { instituteService } from '../../../services/institute/instituteService';
import FullScreenLoader from '../../../components/loader/FullScreenLoader';
import MultiSelectDropdown from '../../../components/atom/dropDown/MultiSelectDropdown';
import FilterPopup from '../../../components/Popup/FilterPopup';
import { getStatusStyle } from '../../../components/atom/statusColor/StatusColor';
import { directorService } from '../../../services/director/directorService';
import DownloadIconFormatSelect from '../../../components/atom/downloadButton/DownloadIconFormat';

type Candidate = {
  id: string | number; // Make sure you have an ID field
  soName: string;
  creationDate: string;
  academicYear: string;
  status: 'Active' | 'Inactive';
};

interface AcademicYearOption {
  id: string;
  label: string;
}

const UserManagement = () => {
  const getUserDetails = getUserdetails();

  const [academicYear, setAcademicYear] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [popupOpen, setPopupOpen] = useState(false);
  const [status, setStatus] = useState('');
  const [isEditMode, setIsEditMode] = useState(false);
  const [selectedEditData, setSelectedEditData] = useState<any>(null);
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState(search);
  const [uploadError, setUploadError] = useState('');
  const [showAllFiles, setShowAllFiles] = useState(false);
  const [statusField, setStatusField] = useState('');
  const [submitModalOpen, setSubmitModalOpen] = useState(false);
  const [selectedFormat, setSelectedFormat] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [password, setPassword] = useState('');
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [selectedState, setSelectedState] = useState('');
  const [selectedDistrict, setSelectedDistrict] = useState('');
  const [modalDelete, setModalDelete] = useState(false);
  const [selectedDeleteId, setSelectedDeleteId] = useState<string | null>(null);
  const [selectedYear, setSelectedYear] = useState<string[]>([]);
  const anchorRef = useRef<HTMLButtonElement | null>(null);
  const [files, setFiles] = useState<File[]>([]);
  const [errors, setErrors] = useState<any>({});

  const {
    getUserManagementROResponse,
    getUserManagementROApi,
    addNewSoApi,
    getUserManagementROLoading,
    soDeleteApi,
    soDeleteLoading,
    addNewSoLoading,
    getRoStateLoading,
    getRoDistrictLoading,
    updateSOApi,
    getSODetailApi,
    getSODetailResponse,
    getSODetailLoading,
    downloadRoManagentApi,
        getRoUserManagementDistrictsApi,
    getRoUserManagementDistrictsResponse,
    getRoUserManagementDistrictsLoading,
  } = roService();

  const {
    getDirectorCourseListingResponse,
    getDirectorStateApi,
    getDirectorStateResponse,
    getUserStatusApi,
    getUserStatusResponse,
  } = directorService();
  const { academicDetailsResponse } = instituteService();
  const { downloadFormatResponse, getDownloadFormatApi } = instituteService();
  const handleAddSSO = () => {
    setModalOpen(true);
  };
  const downloadOption = downloadFormatResponse || [];
  useEffect(() => {
    getDownloadFormatApi();
  }, []);
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(search);
    }, 500);

    return () => {
      clearTimeout(handler); // Prevent multiple triggers
    };
  }, [search]);

  const allowedTypes = [
    'image/jpeg',
    'image/png',
    'image/jpg',
    'application/pdf',
  ];

  const removeFile = (index: number) => {
    setFiles((prevFiles) => {
      const updatedFiles = prevFiles.filter((_, i) => i !== index);

      // Clear uploadError if the reason for error is now resolved
      if (updatedFiles.length < 20 && uploadError.includes('20 documents')) {
        setUploadError('');
      } else if (
        uploadError.includes('duplicate') &&
        updatedFiles.length === 0
      ) {
        setUploadError('');
      }

      return updatedFiles;
    });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const newFiles = Array.from(e.target.files);

      setUploadError('');
      // Check if all files are allowed types
      const invalidFiles = newFiles.filter(
        (file) => !allowedTypes.includes(file.type)
      );

      if (invalidFiles.length > 0) {
        setUploadError('Only JPG, PNG, JPEG, and PDF files are allowed.');
        return;
      }

      // Remove duplicates based on name + size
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

  // Handle year selection changes
  const handleYearChange = (event: any) => {
    const value = event.target.value;
    // Convert to array if it's a string (when using multiple selection)
    setSelectedYear(typeof value === 'string' ? value.split(',') : value);
  };

  const yearOptions = useMemo(() => {
    if (!Array.isArray(academicDetailsResponse)) return [];
    return academicDetailsResponse?.map((year: any) => ({
      id: year.id.toString(),
      label: year.academic_year || year.stream_name || year.course_name || '',
    }));
  }, [academicDetailsResponse]) as AcademicYearOption[];

  useEffect(() => {
    getUserStatusApi();
    getDirectorStateApi();
  }, []);

  useEffect(() => {
    if (selectedState && getRoUserManagementDistrictsApi) {
      getRoUserManagementDistrictsApi({ stateId: selectedState });
    }
  }, [selectedState]);

  const handleApplyFilter = () => {
    getUserManagementROApi({
      academicYear: selectedYear,
      page,
      limit: pageSize,
      search: debouncedSearch,
      status: status,
    });
  };
  const handleResetFilter = () => {
    setStatus('');
    getUserManagementROApi({
      academicYear: selectedYear,
      page,
      limit: pageSize,
      search: debouncedSearch,
      status: status,
    });
  };

  const transformedData = getUserManagementROResponse?.users?.map(
    (user: any) => ({
      id: user?.id,
      created_at: user.created_at,
      name: user?.name,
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
    })
  );

  const columns: MRT_ColumnDef<Candidate>[] = [
    {
      accessorKey: 'name',
      header: 'SO Name',
      enableColumnActions: false,
    },
  {
  accessorKey: 'created_at',
  header: 'SO Creation Date',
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
      accessorFn: (row: any) => row.academicsYear,
      id: 'academicsYear',
      header: 'Academic Year',
      enableColumnActions: false,
    },
    {
      accessorFn: (row: any) => row.district?.name,
      id: 'district',
      header: 'District',
      enableColumnActions: false,
    },
    {
      accessorKey: 'status',
      header: 'Status',
      enableColumnActions: false,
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
        const id = row.original?.id;

        return (
          <Box sx={{ display: 'flex', gap: 1 }}>
            <IconButton
              onClick={() => {
                setIsEditMode(true);
                getSODetailApi({ id });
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
      newErrors.name = 'SO Name is required';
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
    if (!statusField) newErrors.statusField = 'SO Status is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (field: string, value: string) => {
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    const indianPhoneRegex = /^[6-9]\d{9}$/;
    // const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;
    const passwordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{8,}$/;

    const nameRegex = /^[A-Za-z\s]+$/;

    switch (field) {
      case 'name':
        setName(value);
        setErrors((prev: any) => ({
          ...prev,
          name: !value.trim()
            ? 'SO Name is required'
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
          statusField: !value.trim() ? 'SO Status is required' : '',
        }));
        break;

      case 'address':
        setAddress(value);
        break;

      default:
        break;
    }
  };

  const resetForm = () => {
    setName('');
    setEmail('');
    setPhone('');
    setAddress('');
    setAcademicYear('');
    setPassword('');
    setSelectedDistrict('');
    setSelectedState('');
    setErrors({});
    setFiles([]);
    setIsEditMode(false);
    setSelectedEditData(null);
    setStatusField('');
    setUploadError('');
  };

  useEffect(() => {
    if (selectedYear.length > 0) {
      getUserManagementROApi({
        courseId: '',
        courseStatus: 'All',
        academicYear: selectedYear,
        page,
        limit: pageSize,
        search: debouncedSearch,
      });
    }
  }, [page, pageSize, selectedYear, debouncedSearch]);

  useEffect(() => {
    if (getSODetailResponse && isEditMode) {
      const data = getSODetailResponse;

      setSelectedEditData(data);
      setName(data.name || '');
      setEmail(data.email || '');
      setPhone(data.phone || '');
      setAddress(data.address || '');
      setAcademicYear(data.academicYear?.id || data.academic_year_id || '');
      setSelectedDistrict(data.district?.id || data.district_id || '');
      setSelectedState(data.state?.id || data.state_id || '');
      setStatus(data.status || '');
      setStatusField(data.status || '');

      const initialDocs = Array.isArray(data.id_proof)
        ? data.id_proof.map((doc: any) => ({
            name: doc.name,
            url: doc.url,
          }))
        : [];

      setFiles(initialDocs);
      setModalOpen(true);
    }
  }, [getSODetailResponse, isEditMode]);

  const handleSave = async () => {
    if (!validateForm()) return;
    const formData = new FormData();
    formData.append('name', name);
    formData.append('email', email);
    formData.append('phone', phone);
    formData.append('address', address);

    if (!isEditMode && password) {
      formData.append('password', password);
    }

    formData.append('academicYearId', academicYear);
    formData.append('status', statusField);
    formData.append('districtId', selectedDistrict);
    formData.append('role_id', getUserDetails?.roleId?.id);

    files.forEach((file) => {
      formData.append('documents', file);
    });

    try {
      const response = isEditMode
        ? await updateSOApi(selectedEditData?.id, formData)
        : await addNewSoApi(formData);

      if (response?.status === 200) {
        toast.success(`SO ${isEditMode ? 'updated' : 'added'} successfully!`);
        resetForm();
        setModalOpen(false);
        setSubmitModalOpen(false);
        getUserManagementROApi({
          page,
          limit: pageSize,
          id: getUserDetails?.roleId?.id,
          academicYear: selectedYear,
        });
      }
    } catch (err: any) {
      console.warn(err);
    }
  };
  const handleStateChange = (event: SelectChangeEvent) => {
    const selectedValue = event.target.value;
    setSelectedState(selectedValue);

    // Validate state selection in real-time
    setErrors((prevErrors: any) => ({
      ...prevErrors,
      state: !selectedValue ? 'State selection is required' : '',
    }));
  };

  const handleDistrictChange = (event: SelectChangeEvent) => {
    const selectedValue = event.target.value;
    setSelectedDistrict(selectedValue);

    // Validate district selection in real-time
    setErrors((prevErrors: any) => ({
      ...prevErrors,
      district: !selectedValue ? 'District selection is required' : '',
    }));
  };

  const handleDownload = async (format: string) => {
    if (!format) {
      toast.error('Please select a format');
      return;
    }

    try {
      const res = await downloadRoManagentApi({
        academicYear: selectedYear,
        page,
        limit: pageSize,
        search: debouncedSearch,
        status: status,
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
        width: '100%',
      }}
    >
      {(
        soDeleteLoading ||
        getUserManagementROLoading ||
        addNewSoLoading ||
        getRoStateLoading ||
        getRoDistrictLoading ||
        getSODetailLoading || getRoUserManagementDistrictsLoading) && <FullScreenLoader />}

      <TitleHeader
        breadcrumbData={[
          { title: 'Dashboard', link: '/' },
          { title: 'User Management', link: '/user-management' },
        ]}
        title="User Management"
        subtitle="Here's an overview of your users"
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
                User Management
              </Typography>
            </Box>
            <Stack
              sx={{ flexGrow: 1 }}
              direction="row"
              spacing={'20px'}
              alignItems="center"
              justifyContent="end"
            >
              <CustomButton
                name="Add New SO"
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
                action={handleAddSSO}
              />

              <TextField
                placeholder="Search by SO name, district"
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
                <IconDownload />
              </Box> */}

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
                  disabled={getUserManagementROResponse?.total === 0}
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
                onClick={() => setPopupOpen((prev) => !prev)}
              >
                <FilterIcon />
              </Box>
            </Stack>
          </Box>
        </Stack>
      </Box>
      <TableWrapper
        data={transformedData}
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
        totalCount={getUserManagementROResponse?.total ?? 0}
      />

      <WrapperModal
        open={modalOpen}
        onClose={() => {
          setModalOpen(false);
          resetForm();
          setIsEditMode(false);
          setSelectedEditData(null);
        }}
        title={isEditMode ? 'Edit SO Details' : 'Add New SO'}
        subtitle={
          isEditMode
            ? 'Update the SO details. Changes will be saved immediately.'
            : 'Fill in the details to add a new SO. An email with login details will be sent.'
        }
      >
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
            width: '100%',
            marginTop: '10px',
          }}
        >
          <Box>
            <Box component="form" display="flex" flexWrap="wrap" gap={2}>
              <TextField
                fullWidth
                required
                label="SO Name"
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
                label="SO Email ID"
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
                <InputLabel id="state-label">All State</InputLabel>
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
                <InputLabel id="district-label">All Districts</InputLabel>
                <Select
                  labelId="district-label"
                  value={selectedDistrict}
                  onChange={handleDistrictChange}
                  label="All Districts"
                  required
                >
                  {Array.isArray(getRoUserManagementDistrictsResponse) &&
                  getRoUserManagementDistrictsResponse?.length > 0 ? (
                    getRoUserManagementDistrictsResponse?.map((dis: any) => (
                      <MenuItem key={dis?.id} value={dis?.id} disabled={dis?.isAssigned && !isEditMode}>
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
              {/* </Box> */}
              <TextField
                fullWidth
                required
                label="SO Phone No."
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
                label="SO Address"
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
                  onChange={(e) => handleInputChange('password', e.target.value)}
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
                      statusField: value ? '' : 'SO Status is required',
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
              {/* <Box sx={{width: "100%",}}>
              <Typography sx={{color:"#666666", fontSize: "14px", fontWeight: '600', mb:1}}>SO ID Proof</Typography>
             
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
                  alignItems: 'center',
                  justifyContent: idProof ? 'space-between' : 'center',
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
                    if (e.target.files?.[0]) {
                      setIdProof(e.target.files[0]);
                    }
                  }}
                />

                {!idProof ? (
                  <>
                    <UploadIcon />
                    <Typography
                      sx={{
                        color: '#3F41D1',
                        fontWeight: 500,
                        ml: 1,
                        fontSize: '14px',
                      }}
                    >
                      Upload
                    </Typography>
                  </>
                ) : (
                  <>
                    <Typography
                      sx={{
                        color: '#3F41D1',
                        fontWeight: 500,
                        fontSize: '14px',
                        mr: 1,
                      }}
                    >
                      {idProof.name}
                    </Typography>
                    <IconButton
                      size="small"
                      onClick={(e) => {
                        e.stopPropagation(); // Prevent label from triggering file input
                        setIdProof(null);
                      }}
                    >
                      <CloseIcon fontSize="small" />
                    </IconButton>
                  </>
                )}
              </Box>
              </Box> */}
              <Box sx={{ width: '100%' }}>
                <Typography
                  sx={{
                    color: '#666666',
                    fontSize: '14px',
                    fontWeight: '600',
                    // mb: 1,
                  }}
                >
                  SO ID Proof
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
                      Upload
                    </Typography>
                  </Box>
                </Box>

                {uploadError && (
                  <Typography color="error" sx={{ mt: 1, fontSize: '13px' }}>
                    {uploadError}
                  </Typography>
                )}

                {files.length > 0 && (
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
                                textDecoration: isUploaded
                                  ? 'underline'
                                  : 'none',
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
                )}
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
                  {Array?.isArray(academicDetailsResponse) &&
                    academicDetailsResponse?.length > 0 &&
                    academicDetailsResponse?.map((ele: any, ind: any) => {
                      return (
                        <MenuItem key={ind} value={ele && ele?.id}>
                          {ele && ele?.academic_year}
                        </MenuItem>
                      );
                    })}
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
      <WrapperModal
        open={modalDelete}
        onClose={() => {
          setModalDelete(false);
          setSelectedDeleteId(null); // Clear ID on close
        }}
        title="Confirm Submission"
        subtitle="Do you want to delete?"
      >
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
            width: '100%',
          }}
        >
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'end',
              width: '100%',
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
                setModalDelete(false);
                setSelectedDeleteId(null);
              }}
            />
            <CustomButton
              name="Delete"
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
              action={async () => {
                if (selectedDeleteId) {
                  await soDeleteApi({ userId: selectedDeleteId });
                  await getUserManagementROApi({
                    id: getUserDetails?.roleId?.id,
                    page,
                    limit: pageSize,
                    academicYear: selectedYear,
                  });
                  setModalDelete(false);
                  setSelectedDeleteId(null);
                }
              }}
            />
          </Box>
        </Box>
      </WrapperModal>

      <FilterPopup
        open={popupOpen}
        anchorEl={anchorRef.current}
        onClose={() => setPopupOpen(false)}
        status={status}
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
        showCoursesData={false}
      />

      <WrapperModal
        open={submitModalOpen}
        onClose={() => {
          setSubmitModalOpen(false);
        }}
        title={isEditMode ? 'Edit SO' : 'Add SO'}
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
                ? `The SO "${name}" will be updated. Do you want to continue?`
                : `New SO "${name}" will be added. Do you want to continue?`}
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
