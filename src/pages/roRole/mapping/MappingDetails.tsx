import {
  Box,
  Checkbox,
  Chip,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  SelectChangeEvent,
  Typography,
  OutlinedInput,
  ListItemText,
  Divider,
} from '@mui/material';
import TitleHeader from '../../../components/component/header/TitleHeader';
import InfoCardWrapper from '../../../components/cards/WrapperCard';
import CustomButton from '../../../components/atom/button/CustomButton';
import { useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import WrapperModal from '../../../components/modal/WrapperModal';
import { roService } from '../../../services/ro/roService';
import toast from 'react-hot-toast';
import FullScreenLoader from '../../../components/loader/FullScreenLoader';

const DirectorRoMappingDetails = () => {
  const navigate = useNavigate();
  const [selectedSO, setSelectedSO] = useState('');
  const [selectedState, setSelectedState] = useState('');
  const [selectedDistrict, setSelectedDistrict] = useState('');
  const [selectedInstitutes, setSelectedInstitutes] = useState<string[]>([]);
  const [selectedDepartment, setSelectedDepartment] = useState('');
  const [submitModalOpen, setSubmitModalOpen] = useState(false);
  const [modalType, setModalType] = useState<'add' | 'edit' | 'remove'>('add');
  const [errors, setErrors] = useState<any>({});
  const [academicYear, setAcademicYear] = useState('');
  const [editingSoId, setEditingSoId] = useState<string | null>(null);
  const [deselectedAssignedIds, setDeselectedAssignedIds] = useState<string[]>(
    []
  );
  const [isStateChangedByUser, setIsStateChangedByUser] = useState(false);
  const [isDistrictChangedByUser, setIsDistrictChangedByUser] = useState(false);

  const {
    getRoStateApi,
    getRoStateResponse,
    getRoStateLoading,
    getRoSoMappingDistrictsApi,
    getRoSoMappingDistrictsResponse,
    getRoSoMappingDistrictsLoading,
    addSoApi,
    currentAcademicDetailsResponse,
    getCurrentAcademicYearApi,
    getROSOInstitutesResponse,
    getROActiveSOResponse,
    getROActiveSOApi,
    getROSoInstitutesApi,
    getRoDepartmentApi,
    getRoDepartmentApiResponse,
    getMappingDataApi,
    getMappingDataApiResponse,
    updateMappingApi,
  } = roService();

  const loader = getRoStateLoading || getRoSoMappingDistrictsLoading;

  const location = useLocation();
  const isEditMode = location.state?.mode === 'edit';
  const mappingId = location.state?.id;

  useEffect(() => {
    if (getMappingDataApiResponse) {
      const assignedInstitutes = (
        getMappingDataApiResponse?.institutes || []
      ).filter((inst: any) => inst?.assigned === true);

      setSelectedSO(getMappingDataApiResponse?.soId || '');
      setSelectedState(getMappingDataApiResponse?.stateId || '');
      setSelectedDistrict(getMappingDataApiResponse?.districtId || '');
      setAcademicYear(getMappingDataApiResponse?.academicYearId || '');
      setEditingSoId(getMappingDataApiResponse?.id || null);
      setSelectedDepartment(
        getMappingDataApiResponse?.departments?.[0]?.departmentId || ''
      );

      // This will only set IDs of assigned institutes
      setSelectedInstitutes(
        assignedInstitutes.map((inst: any) => inst?.instituteId)
      );
    }
  }, [getMappingDataApiResponse]);

  useEffect(() => {
    if (selectedDistrict) {
      getROActiveSOApi({
        districtId: selectedDistrict,
        get: isEditMode ? 'edit' : 'add',
      });
      getROSoInstitutesApi({ districtId: selectedDistrict });
    }
  }, [selectedDistrict]);

  const handleSOChange = (event: SelectChangeEvent) => {
    const value = event.target.value;
    setSelectedSO(value);

    setErrors((prev: any) => ({
      ...prev,
      so: value ? '' : 'SO is required',
    }));
  };
  const handleDepartmentChange = (event: SelectChangeEvent) => {
    const selectedValue = event.target.value;
    setSelectedDepartment(selectedValue);

    setErrors((prevErrors: any) => ({
      ...prevErrors,
      department: !selectedValue ? 'Department is required' : '',
    }));
  };

  const soMap = useMemo(() => {
    if (!Array.isArray(getROActiveSOResponse)) return new Map();

    return new Map(
      getROActiveSOResponse.map((so: any) => [so.id, so.name || 'Unnamed SO'])
    );
  }, [getROActiveSOResponse]);

  const instituteOptions = Array.isArray(
    isEditMode
      ? getMappingDataApiResponse?.institutes
      : getROSOInstitutesResponse
  )
    ? isEditMode
      ? getMappingDataApiResponse?.institutes
      : getROSOInstitutesResponse
    : [];

  const getModalSubtitle = () => {
    const count = selectedInstitutes.length;
    const joinedNames = selectedInstitutes
      .map((id) => instituteMap.get(id) || 'Unknown')
      .join(', ');
    const soName = soMap.get(selectedSO) || 'Unknown SO';

    if (modalType === 'add') {
      return `Are you sure you want to map ${count} institute(s) to ${soName}?`;
    }

    if (modalType === 'edit') {
      return `Are you sure you want to update this mapping of ${joinedNames} to ${soName}?`;
    }

    if (modalType === 'remove') {
      return `Are you sure you want to remove this mapping of ${joinedNames} to ${soName}?`;
    }

    return '';
  };

  useEffect(() => {
    getRoStateApi();
    getCurrentAcademicYearApi();
  }, []);

  useEffect(() => {
    if (selectedState) {
      const payload: any = { stateId: selectedState };
      if (isEditMode && selectedSO && !isDistrictChangedByUser && !isStateChangedByUser) {
        payload.selectedSO = selectedSO;
      }
      getRoSoMappingDistrictsApi(payload);
      getRoDepartmentApi();
    }
  }, [selectedState, isEditMode]);

  const resetForm = () => {
    setSelectedState('');
    setSelectedDistrict('');
    setSelectedSO('');
    setSelectedInstitutes([]);
    setAcademicYear('');
    setSelectedDepartment('');
    setEditingSoId(null);
    setDeselectedAssignedIds([]);
    setErrors({
      state: '',
      district: '',
      so: '',
      academicYear: '',
      institutes: '',
      department: '',
    });
  };

  const handleValidation = () => {
    const newErrors = {
      state: selectedState ? '' : 'State is required',
      district: selectedDistrict ? '' : 'District is required',
      so: selectedSO ? '' : 'SO is required',
      academicYear: academicYear ? '' : 'Academic Year is required',
      institutes:
        selectedInstitutes?.length > 0
          ? ''
          : 'At least one institute must be selected',
      department: selectedDepartment ? '' : 'Department is required',
    };

    setErrors(newErrors);
    return Object.values(newErrors).some((error) => error !== '');
  };

  const handleSubmit = async () => {
    const payload = {
      soId: selectedSO,
      academicYearId: academicYear,
      instituteIds: selectedInstitutes,
      districtId: selectedDistrict,
      departmentId: selectedDepartment,
    };

    try {
      const response = isEditMode
        ? await updateMappingApi(payload, editingSoId)
        : await addSoApi(payload);

      if (response?.success) {
        toast.success(
          `SO mapping ${isEditMode ? 'updated' : 'added'} successfully`
        );
        resetForm();
        navigate('/mapping');
      }
    } catch (error: any) {
      console.log(error);
    } finally {
      setSubmitModalOpen(false);
    }
  };

  const instituteMap = useMemo(() => {
    const sourceInstitutes = isEditMode
      ? getMappingDataApiResponse?.institutes
      : getROSOInstitutesResponse;

    // Ensure it's an array before mapping
    if (!Array.isArray(sourceInstitutes)) return new Map();

    return new Map(
      sourceInstitutes?.map((ele: any) => [
        ele.instituteId || ele.id,
        ele.instituteName || ele.institute_name || 'Unnamed',
      ])
    );
  }, [
    isEditMode,
    getMappingDataApiResponse?.institutes,
    getROSOInstitutesResponse,
  ]);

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
      setSelectedSO('');
      setSelectedInstitutes([]);
      setAcademicYear('');
      setDeselectedAssignedIds([]);
      setIsStateChangedByUser(false);
    }
  }, [selectedState]);

  useEffect(() => {
    if (isDistrictChangedByUser && !isEditMode) {
      setSelectedSO('');
      setSelectedInstitutes([]);
      setDeselectedAssignedIds([]);
      setIsDistrictChangedByUser(false);
    }
  }, [selectedDistrict]);

  useEffect(() => {
    if (mappingId) {
      getMappingDataApi({ id: mappingId });
    } else {
      resetForm();
    }
  }, [mappingId]);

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
          { title: 'Mapping', link: '/mapping' },
          { title: isEditMode ? 'Edit Mapping' : 'Add Mapping', link: '#' },
        ]}
        title="Mapping"
        subtitle="Assign institutes to Scrutiny Officers (SOs) for verification and approval processes."
        showYearOption={false}
        showBtn={false}
        showBackButton={true}
        onBackClick={() => navigate('/mapping')}
      />
      <Box sx={{ width: '100%' }}>
        <InfoCardWrapper
          title="Institute-SO Mapping"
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
          <Divider sx={{ my: 2 }} />
          <Box display="flex" flexWrap="wrap" gap={2}>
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
                  {Array.isArray(getRoStateResponse) &&
                  getRoStateResponse.length > 0 ? (
                    getRoStateResponse.map((state: any) => (
                      <MenuItem key={state?.id} value={state?.id}>
                        {state.name}
                      </MenuItem>
                    ))
                  ) : (
                    <MenuItem disabled>No states found</MenuItem>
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
                  {Array.isArray(getRoSoMappingDistrictsResponse) &&
                  getRoSoMappingDistrictsResponse.length > 0 ? (
                    getRoSoMappingDistrictsResponse.map((dis: any) => (
                      <MenuItem key={dis?.id} value={dis?.id} disabled={dis.isAssigned}>
                        {dis.name}
                      </MenuItem>
                    ))
                  ) : (
                    <MenuItem disabled>No districts found</MenuItem>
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
                <InputLabel>Select Active SO</InputLabel>
                <Select
                  labelId="so-label"
                  value={selectedSO}
                  onChange={handleSOChange}
                  label="Select Active SO"
                >
                  {Array.isArray(getROActiveSOResponse) &&
                  getROActiveSOResponse.length > 0 ? (
                    getROActiveSOResponse.map((ele: any, ind: number) => (
                      <MenuItem key={ele?.id || ind} value={ele?.id}>
                        {ele?.name}
                      </MenuItem>
                    ))
                  ) : (
                    <MenuItem disabled>No SOs found</MenuItem>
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
                      const instituteName =
                        ele?.institute_name || ele?.instituteName || 'Unnamed';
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
                {errors.academicYear && (
                  <Typography variant="caption" color="error">
                    {errors.academicYear}
                  </Typography>
                )}
              </FormControl>
            </Box>

            {/* Department */}
            <Box flex="1 1 48%">
              <FormControl fullWidth size="small" error={!!errors.department}>
                <InputLabel>Institute Department</InputLabel>
                <Select
                  value={selectedDepartment}
                  onChange={handleDepartmentChange}
                  label="Institute Department"
                >
                  {Array.isArray(getRoDepartmentApiResponse) &&
                  getRoDepartmentApiResponse.length > 0 ? (
                    getRoDepartmentApiResponse.map((dept: any) => (
                      <MenuItem key={dept.id} value={dept.id}>
                        {dept.department_name}
                      </MenuItem>
                    ))
                  ) : (
                    <MenuItem disabled>No departments available</MenuItem>
                  )}
                </Select>
                {errors.department && (
                  <Typography variant="caption" color="error">
                    {errors.department}
                  </Typography>
                )}
              </FormControl>
            </Box>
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

export default DirectorRoMappingDetails;
