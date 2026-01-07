import TitleHeader from '../../../components/component/header/TitleHeader';
import TableWrapper from '../../../components/atom/table/TableWrapper';
import CancelOutlinedIcon from '@mui/icons-material/CancelOutlined';
import { useEffect, useState } from 'react';
import {
  ActionIcon,
  ModalFileIcon,
  UploadIcon,
} from '../../../assets/Sidebar/SidebarIcon';
import {
  Box,
  Tabs,
  Tab,
  Typography,
  TextField,
  Stack,
  Switch,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  IconButton,
} from '@mui/material';
import { TabPanel } from '../../../components/atom/tabs/Tabs';
import CustomButton from '../../../components/atom/button/CustomButton';
import WrapperModal from '../../../components/modal/WrapperModal';
import { UserManagementService } from '../../../services/adminService/userManagement/userManagementService';
import { getToast } from '../../../components/toastify/Toastify';
import FullScreenLoader from '../../../components/loader/FullScreenLoader';
import { z } from 'zod';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { instituteService } from '../../../services/institute/instituteService';

const UserManagement = () => {
  const [adminModal, setAdminModal] = useState<{
    open: boolean;
    mode: 'add' | 'edit';
  }>({
    open: false,
    mode: 'add',
  });
  const [spocModal, setSpocModal] = useState<{
    open: boolean;
    mode: 'add' | 'edit';
  }>({
    open: false,
    mode: 'add',
  });

  const [grievanceModal, setGrievanceModal] = useState<{
    open: boolean;
    mode: 'add' | 'edit';
  }>({
    open: false,
    mode: 'add',
  });
  const [users, setUsers] = useState<any[]>([]);
  const [roleId, setRoleId] = useState('');
  const [userId, setUserId] = useState('');
  const [tabIndex, setTabIndex] = useState(0);
  const [roles, setRoles] = useState<any[]>([]);
  const {
    getUserManagementRoleApi,
    getUserManagementRole,
    getUserRoleByIdApi,
    getUserRoleByIdResponse,
    updateUserStatusApi,
    getUserRoleByIdLoading,
    getUserDetailsApi,
    getUserDetailsLoading,
    getUserDetailsResponse,
    addUserApi,
  }: any = UserManagementService();

  const { academicDetailsResponse } = instituteService();

  const userFormSchema = z.object({
    name: z.string().min(1, 'This field is required'),
    email: z.string().email('Invalid email address'),
    password: z
      .string()
      .optional()
      .refine(
        (val) => {
          if (
            spocModal.mode === 'add' &&
            grievanceModal.mode === 'add' &&
            !val
          ) {
            return false;
          }
          return true;
        },
        { message: 'Password must be at least 6 characters' }
      )
      .refine((val) => !val || val.length >= 6, {
        message: 'Password must be at least 6 characters',
      }),
    phone: z.string().min(10, 'Phone must be at least 10 digits'),
    address: z.string().min(1, 'This field is required'),
    academicYear: z.string().min(1, 'Academic year is required'),
  });

  type UserFormValues = z.infer<typeof userFormSchema>;

  const {
    register: registerUser,
    handleSubmit: handleSubmitUser,
    reset: resetUser,
    setValue,
    control,
    formState: { errors: userErrors },
  } = useForm<UserFormValues>({
    resolver: zodResolver(userFormSchema),
    defaultValues: {
      name: '',
      email: '',
      password: '',
      phone: '',
      address: '',
      academicYear: '',
    },
  });

  const adminSchema = z.object({
    name: z.string().min(1, 'Name must be at least 1 character'),
    email: z.string().email('Invalid email address'),
    password:
      adminModal.mode === 'add'
        ? z.string().min(6, 'Password must be at least 6 characters')
        : z.string().optional(),
  });

  type AdminFormValues = z.infer<typeof adminSchema>;

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<AdminFormValues>({
    resolver: zodResolver(adminSchema),
    defaultValues: {
      name: '',
      email: '',
      password: '',
    },
  });

  const onSubmit = async (data: AdminFormValues) => {
    const userEditId = userId;
    const roleDataId = roleId;
    adminModal.mode === 'add';
    const payload: any = {
      name: data.name,
      email: data.email,
      ...(adminModal.mode === 'add' && { password: data.password }),
      roleId: roleDataId,
      ...(userEditId && { userId: userEditId }),
    };

    try {
      const userResponse = await addUserApi(payload);
      if (userResponse?.success) {
        getUserRoleByIdApi(roleDataId);
        getToast(userResponse?.message, 'success');
      }
    } catch (error) {
      console.error(error);
    }
    reset();
    setAdminModal({ open: false, mode: 'add' });
  };

  const onSubmitUser = async (data: any, mode: 'add' | 'edit') => {
    const userEditId = userId;
    const roleDataId = roleId;
    const payload = new FormData();

    payload.append('name', data.name);
    payload.append('email', data.email);
    payload.append('phone', data.phone);
    payload.append('academicYearId', data?.academicYear);
    payload.append('address', data.address);
    payload.append('roleId', roleDataId);

    if (mode === 'add') {
      payload.append('password', data.password);
    }
    if (mode === 'edit') {
      payload.append('userId', userEditId);
    }

    files.forEach((file) => {
      payload.append('documents', file);
    });

    try {
      const userResponse = await addUserApi(payload);
      if (userResponse?.success) {
        await getUserRoleByIdApi(roleDataId);

        getToast(
          mode === 'add'
            ? 'User created successfully'
            : 'User updated successfully',
          'success'
        );
      }
    } catch (error) {
      console.error('Failed to save user', error);
      getToast('Something went wrong. Please try again.', 'error');
    }

    resetUser();
    if (roleId && tabIndex === 1) {
      setGrievanceModal({ open: false, mode: 'add' });
    } else if (roleId && tabIndex === 2) {
      setSpocModal({ open: false, mode: 'add' });
    }
  };
  const [uploadError, setUploadError] = useState('');
  const [files, setFiles] = useState<File[]>([]);
  const [showAllFiles, setShowAllFiles] = useState(false);

  const allowedTypes = [
    'image/jpeg',
    'image/png',
    'image/jpg',
    'application/pdf',
  ];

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

  useEffect(() => {
    if (spocModal.open || grievanceModal.open) {
      setFiles([]);
      resetUser();
    }
  }, [spocModal.open, grievanceModal.open, resetUser]);

  useEffect(() => {
    setFiles([]);
    resetUser();
  }, [tabIndex, resetUser]);

  useEffect(() => {
    if (
      (spocModal.mode === 'edit' || grievanceModal.mode === 'edit') &&
      getUserDetailsResponse
    ) {
      setValue('name', getUserDetailsResponse.name || '');
      setValue('email', getUserDetailsResponse.email || '');
      setValue('phone', getUserDetailsResponse.phone || '');
      setValue('address', getUserDetailsResponse.address || '');
      setValue('academicYear', getUserDetailsResponse.academicYearId || '');

      setFiles(getUserDetailsResponse.files || []);
    } else if (spocModal.mode === 'add' || grievanceModal.mode === 'add') {
      setFiles([]);
      resetUser();
    }
  }, [
    spocModal.mode,
    grievanceModal.mode,
    getUserDetailsResponse,
    setValue,
    resetUser,
  ]);

  useEffect(() => {
    getUserManagementRoleApi();
  }, []);

  useEffect(() => {
    if (getUserManagementRole?.length > 0) {
      setRoles(getUserManagementRole);

      const defaultIndex = getUserManagementRole.findIndex(
        (role: any) => role.roleName === 'Admin'
      );

      if (defaultIndex !== -1) {
        setTabIndex(defaultIndex);
        const roleId = getUserManagementRole[defaultIndex].id;
        setRoleId(roleId);
        getUserRoleByIdApi(roleId);
      }
    }
  }, [getUserManagementRole]);

  useEffect(() => {
    if (adminModal.mode === 'edit' && getUserDetailsResponse) {
      reset({
        name: getUserDetailsResponse.name || '',
        email: getUserDetailsResponse.email || '',
        password: '',
      });
    }

    if (adminModal.mode === 'add') {
      reset({
        name: '',
        email: '',
        password: '',
      });
    }
  }, [getUserDetailsResponse, adminModal.mode, reset]);

  useEffect(() => {
    if (getUserRoleByIdResponse?.users) {
      setUsers(getUserRoleByIdResponse.users);
    }
  }, [getUserRoleByIdResponse]);

  const handleChange = async (
    _event: React.SyntheticEvent,
    newIndex: number
  ) => {
    setTabIndex(newIndex);
    const roleId = roles[newIndex]?.id;
    setRoleId(roleId);
    await getUserRoleByIdApi(roleId);
  };

  const mettingColumns = [
    { accessorKey: 'name', header: 'Name', enableColumnActions: false },
    { accessorKey: 'email', header: 'Email', enableColumnActions: false },
    { accessorKey: 'role', header: 'Role', enableColumnActions: false },
    {
      accessorKey: 'status',
      header: 'Status',
      enableColumnActions: false,
      Cell: ({ row }: any) => {
        const isActive = row.original.status === 'Active';
        const userId = row.original.id;

        const handleStatusChange = async (
          event: React.ChangeEvent<HTMLInputElement>
        ) => {
          const newStatus = event.target.checked ? 'Active' : 'Inactive';
          setUsers((prev) =>
            prev.map((u) => (u.id === userId ? { ...u, status: newStatus } : u))
          );
          try {
            const response = await updateUserStatusApi(userId, {
              status: newStatus,
            });
            if (response?.success) {
              getToast(response?.message, 'success');
            }
          } catch (error) {
            setUsers((prev) =>
              prev.map((u) =>
                u.id === userId
                  ? { ...u, status: isActive ? 'Active' : 'Inactive' }
                  : u
              )
            );
            console.error('Failed to update user status', error);
          }
        };

        return (
          <Box display="flex" alignItems="center" gap={1}>
            <Switch
              checked={isActive}
              onChange={handleStatusChange}
              sx={{
                width: 52,
                height: 25,
                padding: '2px 4px',
                '& .MuiSwitch-switchBase': {
                  padding: 0,
                  margin: 0,
                  transitionDuration: '300ms',
                  '&.Mui-checked': {
                    transform: 'translateX(24px)',
                    color: '#fff',
                    '& + .MuiSwitch-track': {
                      backgroundColor: '#3F41D1',
                      opacity: 1,
                    },
                  },
                },
                '& .MuiSwitch-thumb': {
                  boxShadow: 'none',
                  width: 24,
                  height: 24,
                  borderRadius: '50%',
                },
                '& .MuiSwitch-track': {
                  borderRadius: 50,
                  backgroundColor: '#BDBDBD',
                  opacity: 1,
                },
              }}
            />
            <Typography variant="body2">
              {isActive ? 'Active' : 'In-active'}
            </Typography>
          </Box>
        );
      },
    },
    {
      accessorKey: 'action',
      header: 'Action',
      enableColumnActions: false,
      Cell: ({ row }: any) => {
        return (
          <Stack direction="row" spacing={1}>
            <Box
              onClick={() => {
                getUserDetailsApi(row?.original?.id),
                  setUserId(row?.original?.id);
                if (tabIndex == 0) {
                  setAdminModal({ open: true, mode: 'edit' });
                } else if (tabIndex == 1) {
                  setGrievanceModal({ open: true, mode: 'edit' });
                } else if (tabIndex == 2) {
                  setSpocModal({ open: true, mode: 'edit' });
                }
              }}
            >
              <ActionIcon />
            </Box>
            {/* <Box>
              <TrashIcon />
            </Box> */}
          </Stack>
        );
      },
    },
  ];

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        // gap: '16px',
        width: '100%',
      }}
    >
      {getUserRoleByIdLoading && <FullScreenLoader />}
      {getUserDetailsLoading && <FullScreenLoader />}

      <TitleHeader
        breadcrumbData={[{ title: '', link: '' }]}
        title="User Management"
        subtitle=""
        showYearOption={false}
        btnName="Create Committee Meeting"
        showBtn={false}
      />
      <Box sx={{ width: '100%' }}>
        <Tabs
          value={tabIndex}
          onChange={handleChange}
          aria-label="user roles tabs"
        >
          {roles.map((role) => (
            <Tab
              key={role.id}
              sx={{ textTransform: 'none' }}
              label={role.roleName}
            />
          ))}
        </Tabs>

        <TabPanel value={tabIndex} index={0}>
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
                  alignItems: 'center',
                  gap: 2,
                }}
              >
                <Box sx={{ width: '100%' }}>
                  <Typography
                    sx={{
                      fontWeight: '600',
                      fontSize: '18px',
                      textAlign: 'left',
                    }}
                  >
                    {tabIndex == 0
                      ? 'Admin Users'
                      : tabIndex == 1
                      ? 'ARA SPOC Users'
                      : 'ARA Grievance SPOC Users'}
                  </Typography>
                  <Typography
                    sx={{
                      fontWeight: '400',
                      fontSize: '14px',
                      textAlign: 'left',
                      color: '#666666',
                    }}
                  >
                    {tabIndex == 0
                      ? 'Create a new Admin'
                      : tabIndex == 1
                      ? 'Create a new ARA Grievance SPOC'
                      : 'Create a new ARA SPOC'}
                  </Typography>
                </Box>

                <Box>
                  <CustomButton
                    name="+ Add Admin"
                    variant="contained"
                    sx={{
                      backgroundColor: '#3F41D1',
                      color: '#FFFFFF',
                      textTransform: 'none',
                      fontSize: '14px',
                      fontWeight: '400',
                      padding: '8px 16px',
                      width: '135px',
                      borderRadius: '8px',
                    }}
                    action={() => {
                      setUserId(''), setAdminModal({ open: true, mode: 'add' });
                    }}
                  />
                </Box>
              </Box>
            </Stack>
          </Box>
          <TableWrapper data={users} columns={mettingColumns} />
          <WrapperModal
            open={adminModal.open}
            onClose={() => setAdminModal({ open: false, mode: 'add' })}
            title={adminModal.mode === 'add' ? 'Add Admin' : 'Edit Admin'}
            subtitle={
              adminModal.mode === 'add'
                ? 'Create a new admin.'
                : 'Update admin details.'
            }
          >
            <Box
              component="form"
              onSubmit={handleSubmit(onSubmit)}
              sx={{
                display: 'flex',
                flexDirection: 'column',
                gap: '16px',
                width: '100%',
              }}
            >
              <Box display="flex" flexWrap="wrap" gap={2} mt={1}>
                <TextField
                  fullWidth
                  label="Name"
                  {...register('name')}
                  error={!!errors.name}
                  helperText={errors.name?.message}
                  sx={{ flex: '1 1 100%' }}
                />
                <TextField
                  fullWidth
                  label="Email"
                  {...register('email')}
                  autoComplete="new-email"
                  error={!!errors.email}
                  helperText={errors.email?.message}
                  sx={{ flex: '1 1 100%' }}
                />

                {adminModal.mode === 'add' && (
                  <TextField
                    fullWidth
                    label="Password"
                    type="password"
                    {...register('password', {
                      required: adminModal.mode === 'add',
                    })}
                    error={!!errors.password}
                    autoComplete="new-password"
                    helperText={errors.password?.message}
                    sx={{ flex: '1 1 100%' }}
                  />
                )}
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
                  }}
                  action={() => setAdminModal({ open: false, mode: 'add' })}
                />
                <CustomButton
                  type="submit"
                  variant="contained"
                  name="Save Changes"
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
                />
              </Box>
            </Box>
          </WrapperModal>
        </TabPanel>

        <TabPanel value={tabIndex} index={1}>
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
                  alignItems: 'center',
                  gap: 2,
                }}
              >
                <Box sx={{ width: '100%' }}>
                  <Typography
                    sx={{
                      fontWeight: '600',
                      fontSize: '18px',
                      textAlign: 'left',
                    }}
                  >
                    ARA Grievance SPOC Users
                  </Typography>
                  <Typography
                    sx={{
                      fontWeight: '400',
                      fontSize: '14px',
                      textAlign: 'left',
                      color: '#666666',
                    }}
                  >
                    Create a new ARA Grievance SPOC
                  </Typography>
                </Box>

                <Box>
                  <CustomButton
                    name="+ Add ARA Grievance SPOC"
                    variant="contained"
                    sx={{
                      backgroundColor: '#3F41D1',
                      color: '#FFFFFF',
                      textTransform: 'none',
                      fontSize: '14px',
                      fontWeight: '400',
                      padding: '8px 16px',
                      width: '220px',
                      borderRadius: '8px',
                    }}
                    action={() =>
                      setGrievanceModal({ open: true, mode: 'add' })
                    }
                  />
                </Box>
              </Box>
            </Stack>
          </Box>
          <TableWrapper data={users} columns={mettingColumns} />
          <WrapperModal
            open={grievanceModal.open}
            onClose={() => setGrievanceModal({ open: false, mode: 'add' })}
            title="Add New ARA Grievance SPOC"
            subtitle="Fill in the details to add a new ARA Grievance SPOC"
          >
            <Box
              component="form"
              onSubmit={handleSubmitUser((data) =>
                onSubmitUser(data, grievanceModal.mode)
              )}
              display="flex"
              flexWrap="wrap"
              gap={2}
            >
              <TextField
                fullWidth
                label="Name"
                {...registerUser('name')}
                error={!!userErrors.name}
                helperText={userErrors.name?.message}
                sx={{ flex: '1 1 45%' }}
              />
              <TextField
                fullWidth
                label="Email"
                {...registerUser('email')}
                error={!!userErrors.email}
                helperText={userErrors.email?.message}
                sx={{ flex: '1 1 45%' }}
              />
              <TextField
                fullWidth
                label="Phone No."
                {...registerUser('phone')}
                error={!!userErrors.phone}
                helperText={userErrors.phone?.message}
                sx={{ flex: '1 1 45%' }}
              />
              {grievanceModal.mode === 'add' && (
                <TextField
                  fullWidth
                  label="Password"
                  type="password"
                  {...registerUser('password')}
                  error={!!userErrors.password}
                  helperText={userErrors.password?.message}
                  sx={{ flex: '1 1 45%' }}
                />
              )}

              <FormControl
                fullWidth
                error={Boolean(userErrors.academicYear)}
                sx={{ flex: '1 1 45%' }}
              >
                <InputLabel sx={{background:"#fff",px:"2px"}}>Academic Year</InputLabel>
                <Controller
                  name="academicYear"
                  control={control}
                  render={({ field }) => (
                    <Select {...field}>
                      {academicDetailsResponse?.map((data: any) => (
                        <MenuItem key={data?.id} value={data?.id}>
                          {data?.academic_year}
                        </MenuItem>
                      ))}
                    </Select>
                  )}
                />
                {userErrors.academicYear && (
                  <p
                    style={{
                      color: '#d32f2f',
                      fontWeight: '400',
                      fontSize: '0.75rem',
                      marginTop: '3px',
                      marginLeft: '14px',
                    }}
                  >
                    {userErrors.academicYear.message}
                  </p>
                )}
              </FormControl>

              <TextField
                fullWidth
                label="Address"
                {...registerUser('address')}
                error={!!userErrors.address}
                helperText={userErrors.address?.message}
                sx={{
                  flex: grievanceModal.mode === 'add' ? '1 1 45%' : 'unset',
                }}
              />

              <Typography
                align="left"
                sx={{
                  color: '#666666',
                  fontSize: '14px',
                  fontWeight: '500',
                }}
              >
                ID Proof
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
                  alignItems: 'center',
                  justifyContent: 'center',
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

                <Box display="flex" alignItems="center" justifyContent="center">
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
                  }}
                  action={() => setGrievanceModal({ open: false, mode: 'add' })}
                />
                <CustomButton
                  type="submit"
                  variant="contained"
                  name="Save And Send Email"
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
                />
              </Box>
            </Box>
          </WrapperModal>
        </TabPanel>

        <TabPanel value={tabIndex} index={2}>
          <Box>
            <Stack
              direction="row"
              component="form"
              onSubmit={handleSubmitUser((data) =>
                onSubmitUser(data, grievanceModal.mode)
              )}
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
                  alignItems: 'center',
                  gap: 2,
                }}
              >
                <Box sx={{ width: '100%' }}>
                  <Typography
                    sx={{
                      fontWeight: '600',
                      fontSize: '18px',
                      textAlign: 'left',
                    }}
                  >
                    ARA SPOC Users
                  </Typography>
                  <Typography
                    sx={{
                      fontWeight: '400',
                      fontSize: '14px',
                      textAlign: 'left',
                      color: '#666666',
                    }}
                  >
                    Create a new ARA SPOC
                  </Typography>
                </Box>

                <Box>
                  <CustomButton
                    name="+ Add ARA SPOC"
                    variant="contained"
                    sx={{
                      backgroundColor: '#3F41D1',
                      color: '#FFFFFF',
                      textTransform: 'none',
                      fontSize: '14px',
                      fontWeight: '400',
                      padding: '8px 16px',
                      width: '165px',
                      borderRadius: '8px',
                    }}
                    action={() => setSpocModal({ open: true, mode: 'add' })}
                  />
                </Box>
              </Box>
            </Stack>
          </Box>
          <TableWrapper data={users} columns={mettingColumns} />

          <WrapperModal
            open={spocModal.open}
            onClose={() => setSpocModal({ open: false, mode: 'add' })}
            title="Add ARA SPOC"
            subtitle="Fill in the details to add a new ARA SPOC"
          >
            <Box
              component="form"
              onSubmit={handleSubmitUser((data) =>
                onSubmitUser(data, grievanceModal.mode)
              )}
              mt={"16px"}
              sx={{
                display: 'flex',
                flexDirection: 'column',
                gap: '16px',
                width: '100%',
              }}
            >
              <Box>
                <Box component="form" display="flex" flexWrap="wrap" gap={2}>
                  <TextField
                    fullWidth
                    required
                    label="Name"
                    {...registerUser('name')}
                    error={!!userErrors.name}
                    helperText={userErrors.name?.message}
                    sx={{ flex: '1 1 45%' }}
                  />
                  <TextField
                    fullWidth
                    required
                    label="Email ID"
                    {...registerUser('email')}
                    error={!!userErrors.email}
                    helperText={userErrors.email?.message}
                    sx={{ flex: '1 1 45%' }}
                  />
                  <TextField
                    fullWidth
                    required
                    label="Phone No."
                    {...registerUser('phone')}
                    error={!!userErrors.phone}
                    helperText={userErrors.phone?.message}
                    sx={{ flex: '1 1 45%' }}
                  />
                  {spocModal.mode === 'add' && (
                    <TextField
                      fullWidth
                      label="Password"
                      type="password"
                      {...registerUser('password')}
                      error={!!userErrors.password}
                      helperText={userErrors.password?.message}
                      sx={{ flex: '1 1 45%' }}
                    />
                  )}

                  <FormControl
                    fullWidth
                    error={Boolean(userErrors.academicYear)}
                    sx={{ flex: '1 1 45%' }}
                  >
                    <InputLabel sx={{background:"#fff",px:"2px"}}>Academic Year</InputLabel>
                    <Controller
                      name="academicYear"
                      control={control}
                      render={({ field }) => (
                        <Select {...field}>
                          {academicDetailsResponse?.map((data: any) => (
                            <MenuItem key={data?.id} value={data?.id}>
                              {data?.academic_year}
                            </MenuItem>
                          ))}
                        </Select>
                      )}
                    />
                    {userErrors.academicYear && (
                      <p
                        style={{
                          color: '#d32f2f',
                          fontWeight: '400',
                          fontSize: '0.75rem',
                          marginTop: '3px',
                          marginLeft: '14px',
                        }}
                      >
                        {userErrors.academicYear.message}
                      </p>
                    )}
                  </FormControl>

                  <TextField
                    fullWidth
                    required
                    label="Address"
                    {...registerUser('address')}
                    error={!!userErrors.address}
                    helperText={userErrors.address?.message}
                    sx={{
                      flex: spocModal.mode === 'add' ? '1 1 45%' : 'unset',
                    }}
                  />
                  <Typography
                    align="left"
                    sx={{
                      color: '#666666',
                      fontSize: '14px',
                      fontWeight: '500',
                    }}
                  >
                    ID Proof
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
                      alignItems: 'center',
                      justifyContent: 'center',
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
                          ></IconButton>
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
                    }}
                    action={() => setSpocModal({ open: false, mode: 'add' })}
                  />
                  <CustomButton
                    type="submit"
                    variant="contained"
                    name="Save And Send Email"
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
                  />
                </Box>
              </Box>
            </Box>
          </WrapperModal>
        </TabPanel>
      </Box>
    </Box>
  );
};

export default UserManagement;
