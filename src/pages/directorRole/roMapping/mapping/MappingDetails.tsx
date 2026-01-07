import {
  SelectChangeEvent,
  Box,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Typography,
  OutlinedInput,
  Chip,
  Checkbox,
  ListItemText,
} from '@mui/material';
import { useState, useEffect, useMemo } from 'react';
import toast from 'react-hot-toast';
import { useLocation, useNavigate } from 'react-router-dom';
import CustomButton from '../../../../components/atom/button/CustomButton';
import InfoCardWrapper from '../../../../components/cards/WrapperCard';
import TitleHeader from '../../../../components/component/header/TitleHeader';
import WrapperModal from '../../../../components/modal/WrapperModal';
import { roService } from '../../../../services/ro/roService';
import FullScreenLoader from '../../../../components/loader/FullScreenLoader';
import { directorService } from '../../../../services/director/directorService';

const DirectorRoMapping = () => {
  const [selectedRO, setSelectedRO] = useState('');
  const [selectedState, setSelectedState] = useState('');
  const [selectedDistrict, setSelectedDistrict] = useState('');
  const [selectedInstitutes, setSelectedInstitutes] = useState<string[]>([]);
  const [isStateChangedByUser, setIsStateChangedByUser] = useState(false);
  const [isDistrictChangedByUser, setIsDistrictChangedByUser] = useState(false);
  const navigate = useNavigate();
  const [submitModalOpen, setSubmitModalOpen] = useState(false);
  const [modalType, setModalType] = useState<'add' | 'edit' | 'remove'>('add');
  const [errors, setErrors] = useState<any>({});
  const [academicYear, setAcademicYear] = useState('');
  const [editingRoId, setEditingRoId] = useState<string | null>(null);

  const [deselectedAssignedIds, setDeselectedAssignedIds] = useState<string[]>(
    []
  );

  const { currentAcademicDetailsResponse, getCurrentAcademicYearApi } =
    roService();

  const {
    getDirectorStateApi,
    getDirectorStateResponse,
    getDirectorStateApiLoading,
    getRoMappingDistrictsApi,
    getRoMappingDistrictsResponse,
    getRoMappingDistrictsLoading,
    getActiveUsersApi,
    activeUsersResponse,
    activeUsersLoading,
    getRoDistrictInstituteApi,
    roDistrictInstituteResponse,
    roDistrictInstituteLoading,
    addRoMappingApi,
    roLoading,
    getUserMapping,
    getUserMappingResponse,
    getUserMappingLoading,
    editRoMappingApi,
    //  editRoMappingResponse,
    editRoMappingLoading,
  } = directorService();

  const loader =
    getDirectorStateApiLoading ||
    getRoMappingDistrictsLoading ||
    activeUsersLoading ||
    roDistrictInstituteLoading ||
    getUserMappingLoading ||
    roLoading ||
    editRoMappingLoading;

  const location = useLocation();
  const isEditMode = location.state?.mode === 'edit';
  const mappingId = location.state?.id;

  const roMap = useMemo(() => {
    if (!Array.isArray(activeUsersResponse)) return new Map();
    return new Map(activeUsersResponse.map((ro: any) => [ro.id, ro.name]));
  }, [activeUsersResponse]);

  useEffect(() => {
    if (getUserMappingResponse) {
      const assignedInstitutes = (
        getUserMappingResponse?.institutes || []
      ).filter((inst: any) => inst.assigned === true);

      setSelectedRO(getUserMappingResponse.roId || '');
      setSelectedState(getUserMappingResponse.stateId || '');
      setSelectedDistrict(getUserMappingResponse.districtId || '');
      setAcademicYear(getUserMappingResponse.academicYearId || '');
      setEditingRoId(getUserMappingResponse.id || null);

      // This will only set IDs of assigned institutes
      setSelectedInstitutes(
        assignedInstitutes.map((inst: any) => inst.instituteId)
      );
    }
  }, [getUserMappingResponse]);

  useEffect(() => {
    if (selectedDistrict) {
      getActiveUsersApi({
        districtId: selectedDistrict,
        get: isEditMode ? 'edit' : 'add',
      });
      getRoDistrictInstituteApi({ districtId: selectedDistrict });
    }
  }, [selectedDistrict]);

  const handleSOChange = (event: SelectChangeEvent) => {
    const value = event.target.value;
    setSelectedRO(value);

    setErrors((prev: any) => ({
      ...prev,
      so: value ? '' : 'RO is required',
    }));
  };

  const instituteOptions = useMemo(() => {
    if (isEditMode && !isDistrictChangedByUser) {
      return Array.isArray(getUserMappingResponse?.institutes)
        ? getUserMappingResponse.institutes
        : [];
    } else {
      return Array.isArray(roDistrictInstituteResponse)
        ? roDistrictInstituteResponse
        : [];
    }
  }, [
    isEditMode,
    isDistrictChangedByUser,
    getUserMappingResponse,
    roDistrictInstituteResponse,
  ]);

  const getModalSubtitle = () => {
    const count = selectedInstitutes.length;
    const joinedNames = selectedInstitutes
      .map((id) => instituteMap.get(id) || 'Unknown')
      .join(', ');

    const roName = roMap.get(selectedRO) || 'selected RO';

    if (modalType === 'add') {
      return `Are you sure you want to map ${count} institute(s) to ${roName}?`;
    }

    if (modalType === 'edit') {
      return `Are you sure you want to update this mapping of ${joinedNames} to ${roName}?`;
    }

    if (modalType === 'remove') {
      return `Are you sure you want to remove this mapping of ${joinedNames} to ${roName}?`;
    }

    return '';
  };

  useEffect(() => {
    // getROInstitutesApi();
    getDirectorStateApi();
    getCurrentAcademicYearApi();

    // }
  }, []);

  useEffect(() => {
    if (selectedState) {
      const payload: any = { stateId: selectedState };
      // Only add selectedRO in edit mode when RO is selected and it's the initial load (not district changed)
      if (
        isEditMode &&
        selectedRO &&
        !isDistrictChangedByUser &&
        !isStateChangedByUser
      ) {
        payload.selectedRO = selectedRO;
      }
      getRoMappingDistrictsApi(payload);
    }
  }, [selectedState, isEditMode]);

  const resetForm = () => {
    setSelectedState('');
    setSelectedDistrict('');
    setSelectedRO('');
    setSelectedInstitutes([]);
    setAcademicYear('');
    // setSelectedDepartment('');
    // setEditMode(false);
    setEditingRoId(null);
    setDeselectedAssignedIds([]);
    setErrors({
      state: '',
      district: '',
      so: '',
      academicYear: '',
      institutes: '',
    });
  };

  const handleValidation = () => {
    const newErrors = {
      state: selectedState ? '' : 'State is required',
      district: selectedDistrict ? '' : 'District is required',
      so: selectedRO ? '' : 'RO is required',
      academicYear: academicYear ? '' : 'Academic Year is required',
      institutes:
        selectedInstitutes?.length > 0
          ? ''
          : 'At least one institute must be selected',
    };

    setErrors(newErrors);
    return Object.values(newErrors).some((error) => error !== '');
  };

  const handleSubmit = async () => {
    const payload = {
      userId: selectedRO,
      academicYearId: academicYear,
      instituteIds: selectedInstitutes,
      districtId: selectedDistrict,
    };

    try {
      const response = isEditMode
        ? await editRoMappingApi(payload, editingRoId)
        : await addRoMappingApi(payload);

      if (response?.success) {
        toast.success(
          `RO mapping ${isEditMode ? 'updated' : 'added'} successfully`
        );

        // setModalOpen(false);
        resetForm();
        navigate('/ro-mapping');
        // getROMappingApi({ page, limit: pageSize });
      }
    } catch (error: any) {
      toast.error(error.message || 'Failed to submit RO mapping');
    } finally {
      setSubmitModalOpen(false);
    }
  };

  const instituteMap = useMemo(() => {
    const sourceInstitutes = isEditMode
      ? getUserMappingResponse?.institutes
      : roDistrictInstituteResponse;

    // Ensure it's an array before mapping
    if (!Array.isArray(sourceInstitutes)) return new Map();

    return new Map(
      sourceInstitutes?.map((ele: any) => [
        ele.instituteId || ele.id,
        ele.instituteName,
      ])
    );
  }, [
    isEditMode,
    getUserMappingResponse?.institutes,
    roDistrictInstituteResponse,
  ]);

  const handleStateChange = (event: SelectChangeEvent) => {
    const selectedValue = event.target.value;
    setIsStateChangedByUser(true);
    setSelectedState(selectedValue);

    // Validate state selection in real-time
    setErrors((prevErrors: any) => ({
      ...prevErrors,
      state: !selectedValue ? 'State selection is required' : '',
    }));
  };

  const handleDistrictChange = (event: SelectChangeEvent) => {
    const selectedValue = event.target.value;
    setIsDistrictChangedByUser(true);
    setSelectedDistrict(selectedValue);

    // Reset institute fields and RO when district changes
    setSelectedInstitutes([]);
    setDeselectedAssignedIds([]);
    setSelectedRO('');

    // Validate district selection in real-time
    setErrors((prevErrors: any) => ({
      ...prevErrors,
      district: !selectedValue ? 'District selection is required' : '',
      institutes: '', // Clear institute error when resetting
      so: '', // Clear RO error when resetting
    }));
  };

  const handleInstituteChange = (event: SelectChangeEvent<string[]>) => {
    const {
      target: { value },
    } = event;

    const selected = typeof value === 'string' ? value.split(',') : value;
    setSelectedInstitutes(selected);

    setErrors((prev: any) => ({
      ...prev,
      institutes:
        selected?.length > 0 ? '' : 'At least one institute must be selected',
    }));
  };

  const handleCheckboxToggle = (id: string, isAssigned: boolean) => {
    setSelectedInstitutes((prev) =>
      prev.includes(id) ? prev?.filter((sid) => sid !== id) : [...prev, id]
    );

    if (isAssigned) {
      setDeselectedAssignedIds((prev) =>
        prev.includes(id) ? prev?.filter((sid) => sid !== id) : [...prev, id]
      );
    }
  };

  useEffect(() => {
    if (isStateChangedByUser && !isEditMode) {
      setSelectedDistrict('');
      setSelectedRO('');
      setSelectedInstitutes([]);
      setAcademicYear('');
      setDeselectedAssignedIds([]);
      setIsStateChangedByUser(false);
    }
  }, [selectedState]);

  useEffect(() => {
    if (isDistrictChangedByUser && !isEditMode) {
      setSelectedRO('');
      setSelectedInstitutes([]);
      setDeselectedAssignedIds([]);
      setIsDistrictChangedByUser(false);
    }
  }, [selectedDistrict]);

  useEffect(() => {
    if (mappingId) {
      getUserMapping({ id: mappingId });
    } else {
      resetForm();
    }
  }, [mappingId]);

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
        // breadcrumbData={['User Management', 'Mapping']}
        breadcrumbData={[
          { title: 'Dashboard', link: '/' },
          { title: 'RO Mapping', link: '/ro-mapping' },
          {
            title: isEditMode ? 'Edit RO Mapping' : 'Add RO Mapping',
            link: '/ro-mapping',
          },
        ]}
        title="RO Mapping"
        subtitle="Assign institutes to Regional Officers (ROs) for verification and approval processes"
        showYearOption={false}
        showBtn={false}
        showBackButton={true}
        onBackClick={() => navigate('/ro-mapping')}
      />
      <Box sx={{ width: '100%' }}>
        <InfoCardWrapper
          title="Institute-RO Mapping"
          subtitle="Choose the academic year and stream using dropdowns."
          cardSx={{
            borderRadius: '12px 20px',
            width: '100%',
            padding: '16px',
            height: '100%',
            boxShadow: 'none',
            border: '1px solid #E4E7EC',
          }}
        >
          <Box display="flex" flexWrap="wrap" gap={2}>
            {/* State */}
            <Box flex="1 1 48%">
              <FormControl fullWidth size="small" error={!!errors.state}>
                <InputLabel>States*</InputLabel>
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
                    <MenuItem disabled>No states available</MenuItem>
                  )}
                </Select>
                {errors.state && (
                  <Typography variant="caption" color="error">
                    {errors.state}
                  </Typography>
                )}
              </FormControl>
            </Box>

            {/* District */}
            <Box flex="1 1 48%">
              <FormControl fullWidth size="small" error={!!errors.district}>
                <InputLabel>Districts*</InputLabel>
                <Select
                  labelId="district-label"
                  value={selectedDistrict}
                  onChange={handleDistrictChange}
                  label="All Districts"
                  required
                >
                  {Array.isArray(getRoMappingDistrictsResponse) &&
                  getRoMappingDistrictsResponse.length > 0 ? (
                    getRoMappingDistrictsResponse.map((dis: any) => (
                      <MenuItem
                        key={dis.id}
                        value={dis.id}
                        disabled={dis.isAssigned}
                      >
                        {dis.name}
                      </MenuItem>
                    ))
                  ) : (
                    <MenuItem disabled>No districts available</MenuItem>
                  )}
                </Select>
                {errors.district && (
                  <Typography variant="caption" color="error">
                    {errors.district}
                  </Typography>
                )}
              </FormControl>
            </Box>

            {/* SO */}
            <Box flex="1 1 48%">
              <FormControl fullWidth size="small" error={!!errors.so}>
                <InputLabel>Select Active RO</InputLabel>
                <Select
                  labelId="ro-label"
                  value={selectedRO}
                  onChange={handleSOChange}
                  label="Select Active RO"
                >
                  {Array.isArray(activeUsersResponse) &&
                  activeUsersResponse.length > 0 ? (
                    activeUsersResponse.map((ele: any, ind: number) => (
                      <MenuItem key={ele?.id || ind} value={ele?.id}>
                        {ele?.name}
                      </MenuItem>
                    ))
                  ) : (
                    <MenuItem disabled>No active ROs available</MenuItem>
                  )}
                </Select>
                <Typography variant="caption" color="error">
                  {errors.so}
                </Typography>
              </FormControl>
            </Box>

            {/* Institutes */}
            <Box flex="1 1 48%">
              <FormControl fullWidth size="small" error={!!errors.institutes}>
                <InputLabel>Select Institute(s)</InputLabel>
                <Select
                  labelId="institute-label"
                  multiple
                  value={selectedInstitutes}
                  onChange={handleInstituteChange}
                  input={<OutlinedInput label="Select Institute(s)" />}
                  renderValue={() => {
                    const count = selectedInstitutes.length;
                    return `${count} institute${
                      count === 1 ? '' : 's'
                    } selected`;
                  }}
                  MenuProps={{
                    PaperProps: {
                      style: {
                        maxHeight: 300,
                      },
                    },
                  }}
                >
                  {instituteOptions?.length > 0 ? (
                    instituteOptions.map((ele: any) => {
                      const instituteId = ele?.instituteId || ele?.id;
                      const instituteName = ele?.instituteName || 'Unnamed';
                      const isManuallyDeselected =
                        isEditMode &&
                        ele?.assigned &&
                        deselectedAssignedIds?.includes(instituteId);
                      const isSelected =
                        selectedInstitutes?.includes(instituteId) &&
                        !isManuallyDeselected;

                      return (
                        <MenuItem
                          key={instituteId}
                          value={instituteId}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleCheckboxToggle(
                              instituteId,
                              ele.assigned || false
                            );
                          }}
                        >
                          <Checkbox checked={isSelected} />
                          <ListItemText primary={instituteName} />
                        </MenuItem>
                      );
                    })
                  ) : (
                    <MenuItem disabled>No institutes available</MenuItem>
                  )}
                </Select>
                <Typography variant="caption" color="error">
                  {errors.institutes}
                </Typography>
              </FormControl>

              {/* Chip List */}
              <Box mt={1} display="flex" gap={1} flexWrap="wrap">
                {selectedInstitutes.map((inst) => (
                  <Chip
                    key={inst}
                    label={instituteMap.get(inst) || 'Unknown'}
                    onDelete={(e) => {
                      e.stopPropagation(); // Prevent dropdown from opening
                      setSelectedInstitutes((prev) =>
                        prev.filter((id) => id !== inst)
                      );
                      // Optional: update error state if needed
                      if (selectedInstitutes.length === 1) {
                        setErrors((prev: any) => ({
                          ...prev,
                          institutes: '', // Clear error if one was shown
                        }));
                      }
                    }}
                    sx={{
                      border: '1px solid #E0E0E0',
                      borderRadius: '12px',
                      backgroundColor: '#fff',
                      fontWeight: 500,
                    }}
                  />
                ))}
              </Box>
            </Box>

            {/* Academic Year */}
            <Box flex="1 1 48%">
              <FormControl fullWidth size="small" error={!!errors.academicYear}>
                <InputLabel>Academic year*</InputLabel>
                <Select
                  value={academicYear}
                  onChange={(e) => {
                    const value = e.target.value;
                    setAcademicYear(value);
                    // Clear error when a value is selected
                    setErrors((prev: any) => ({
                      ...prev,
                      academicYear: value ? '' : 'Academic Year is required',
                    }));
                  }}
                  label="Academic Year"
                >
                  {currentAcademicDetailsResponse ? (
                    <MenuItem value={currentAcademicDetailsResponse.id}>
                      {currentAcademicDetailsResponse.academic_year}
                    </MenuItem>
                  ) : (
                    <MenuItem disabled>No academic year available</MenuItem>
                  )}
                </Select>
                <Typography variant="caption" color="error">
                  {errors.academicYear}
                </Typography>
              </FormControl>
            </Box>

            <Box flex="1 1 48%"></Box>
          </Box>
        </InfoCardWrapper>
      </Box>
      <Box
        sx={{ display: 'flex', justifyContent: 'end', width: '100%', gap: 2 }}
      >
        <Box>
          <CustomButton
            name={isEditMode ? 'Update Mapping' : 'Save Mapping'}
            variant="text"
            sx={{
              color: '#FFFFFF',
              backgroundColor: '#E697AB',
              mt: '16px',
              height: '40px',
              borderRadius: '8px',
              padding: '12px 24px',
              fontSize: '14px',
              fontWeight: '500',
              textTransform: 'none',
            }}
            action={() => {
              const hasErrors = handleValidation();
              if (!hasErrors) {
                setModalType(isEditMode ? 'edit' : 'add');
                setSubmitModalOpen(true);
              }
            }}
          />
        </Box>
      </Box>

      <WrapperModal
        open={submitModalOpen}
        onClose={() => {
          setSubmitModalOpen(false);
          // setInstituteToRemove(null);
        }}
        title={
          modalType === 'remove'
            ? 'Remove Mapping'
            : modalType === 'edit'
            ? 'Update Mapping'
            : 'Add Mapping'
        }
        subtitle={getModalSubtitle()}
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
            <Box>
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
            </Box>
            <Box>
              <CustomButton
                name="Confirm"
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
                action={handleSubmit}
              />
            </Box>
          </Box>
        </Box>
      </WrapperModal>
    </Box>
  );
};

export default DirectorRoMapping;
