import { Box, TextField } from '@mui/material';
import TitleHeader from '../../../components/component/header/TitleHeader';
import InfoCardWrapper from '../../../components/cards/WrapperCard';
import CustomButton from '../../../components/atom/button/CustomButton';
import { WorkingFlowConfigurationService } from '../../../services/adminService/workflowConfigurationService/workflowConfigurationService';
import { useEffect, useState } from 'react';
import { getToast } from '../../../components/toastify/Toastify';

const AppealsConfigurationPage = () => {
  const [roles, setRoles] = useState<any[]>([]);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const { getRoleNamingApi, getRoleNamingResponse, updateRoleNamingApi } =
    WorkingFlowConfigurationService();

  useEffect(() => {
    getRoleNamingApi();
  }, []);

  useEffect(() => {
    if (getRoleNamingResponse && Array.isArray(getRoleNamingResponse)) {
      setRoles(getRoleNamingResponse);
    }
  }, [getRoleNamingResponse]);

  const handleChange = (id: string, value: string) => {
    setRoles((prev) =>
      prev.map((role) =>
        role.id === id ? { ...role, role_name_display: value } : role
      )
    );
    setErrors((prev) => ({
      ...prev,
      [id]: value ? '' : 'This field is required',
    }));
  };

  const handleSave = async () => {
    let newErrors: { [key: string]: string } = {};
    roles.forEach((role) => {
      if (!role.role_name_display || role.role_name_display.trim() === '') {
        newErrors[role.id] = 'This field is required';
      }
    });

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) return;

    const payload = {
      updates: roles.map((role) => ({
        id: role.id,
        role_name_display: role.role_name_display,
      })),
    };
    await updateRoleNamingApi(payload)
      .then((response: any) => {
        if (response?.success) {
          getToast(response?.data?.message, 'success');
          getRoleNamingApi();
        }
      })
      .catch((err: Error) => {
        console.log(err);
      });
  };

  return (
    <Box sx={{ gap: '24px', width: '100%' }}>
      <TitleHeader
        breadcrumbData={[{ title: '', link: '' }]}
        title="Role Naming"
        subtitle=""
        showYearOption={false}
        btnName=""
        showBtn={false}
      />

      <InfoCardWrapper
        title="Role Display Names"
        subtitle="Customize how role names are displayed throughout the system"
        titleProps={{
          sx: { color: '##212121', fontSize: '18px', fontWeight: '600' },
        }}
        subtitleProps={{
          sx: { color: '#666666', fontSize: '14px', fontWeight: '400' },
        }}
        cardSx={{
          borderRadius: '16px',
          padding: '20px',
          width: '100%',
          height: '100%',
          boxShadow: 'none',
          border: '1px solid #E4E7EC',
        }}
      >
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            gap: 2,
            width: '100%',
            mt: 2,
          }}
        >
          {roles.map((role) => (
            <TextField
              key={role.id}
              fullWidth
              label={role.name} // show name as label
              variant="outlined"
              value={role.role_name_display || ''}
              onChange={(e) => handleChange(role.id, e.target.value)}
              error={Boolean(errors[role.id])}
              helperText={errors[role.id]}
            />
          ))}
        </Box>
      </InfoCardWrapper>

      <Box mt={3} display="flex" justifyContent="flex-end" gap={2}>
        <CustomButton
          variant="contained"
          name="Save Changes"
          action={handleSave}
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
  );
};

export default AppealsConfigurationPage;
