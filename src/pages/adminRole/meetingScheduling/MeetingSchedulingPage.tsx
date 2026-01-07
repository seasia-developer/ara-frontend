import {
  Box,
  FormControlLabel,
  Radio,
  RadioGroup,
  TextField,
  Typography,
} from '@mui/material';
import TitleHeader from '../../../components/component/header/TitleHeader';
import InfoCardWrapper from '../../../components/cards/WrapperCard';
import CustomButton from '../../../components/atom/button/CustomButton';
import { useEffect, useState } from 'react';
import { MeetingSchedulingService } from '../../../services/adminService/meetingSchedulingService/meetingSchedulingService';
import { getToast } from '../../../components/toastify/Toastify';

const MeetingSchedulingPage = () => {
  const [selectedOption, setSelectedOption] = useState<'auto' | 'manual'>(
    'auto'
  );
  const {
    getMeetingConfigurationsApi,
    getMeetingConfigurationsResponse,
    updateMeetingConfigurationsApi,
    updateMeetingConfigurationsLoading,
  } = MeetingSchedulingService();

  const [configId, setConfigId] = useState('');
  const [minPendingApproval, setMinPendingApproval] = useState('');
  const [schedulingAdvanceDays, setSchedulingAdvanceDays] = useState('');
  const [date, setDate] = useState('');
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [durationMinutes, setDurationMinutes] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
console.log(errors,"errorserrors")
  useEffect(() => {
    getMeetingConfigurationsApi();
  }, []);

  useEffect(() => {
    if (getMeetingConfigurationsResponse) {
      const res = getMeetingConfigurationsResponse;
      setConfigId(res.id || '');

      if (res.scheduling_type?.toLowerCase() === 'auto') {
        setSelectedOption('auto');
        setMinPendingApproval(res.min_pending_approval?.toString() || '');
        setSchedulingAdvanceDays(res.scheduling_advance_days?.toString() || '');
      } else if (res.scheduling_type?.toLowerCase() === 'manual') {
        setSelectedOption('manual');
        setDate(res.date || '');
        setStartTime(res.start_time || '');
        setEndTime(res.end_time || '');
        setDurationMinutes(res.duration_minutes?.toString() || '');
      }
    }
  }, [getMeetingConfigurationsResponse]);

 // Helper: Calculate duration in minutes
 const calculateDuration = (start: string, end: string) => {
    if (!start || !end) return '';
    const [sh, sm] = start.split(':').map(Number);
    const [eh, em] = end.split(':').map(Number);
    const startMinutes = sh * 60 + sm;
    const endMinutes = eh * 60 + em;
    return endMinutes > startMinutes ? String(endMinutes - startMinutes) : '';
  };

  const validateField = (name: string, value: string) => {
    let error = '';
  
    if (selectedOption === 'auto') {
      if (['minPendingApproval', 'schedulingAdvanceDays'].includes(name)) {
        if (!value) {
          error = 'This field is required';
        } else if (!/^\d+$/.test(value)) {
          error = 'Only numbers are allowed';
        } else if (parseInt(value, 10) === 0) {
          error = 'Zero is not allowed';
        }
      }

      if (['date', 'startTime', 'endTime'].includes(name)) {
        error = '';
      }
    }
  
    if (selectedOption === 'manual') {
      if (['date', 'startTime', 'endTime'].includes(name) && !value) {
        error = 'This field is required';
      }
  
      if (name === 'endTime' && endTime) {
        const duration = calculateDuration(startTime, endTime);
        if (!duration) {
          error = 'End time must be after start time';
        } else {
          setDurationMinutes(duration);
        }
      }
      
    }
  
    setErrors((prev) => ({ ...prev, [name]: error }));
  };
  

  console.log(selectedOption,"selectedOptionselectedOption")

  useEffect(()=>{
    if (selectedOption) {
        setErrors({})
    }
  },[selectedOption])

  const handleSave = async () => {
    // Final validation pass for active tab
    if (selectedOption === 'auto') {
       validateField('minPendingApproval', minPendingApproval);
      validateField('schedulingAdvanceDays', schedulingAdvanceDays);
    } else {
      validateField('date', date);
      validateField('startTime', startTime);
      validateField('endTime', endTime);
    }

    if(selectedOption=== 'auto'){
      if((minPendingApproval == '' ||  minPendingApproval == '0') && (schedulingAdvanceDays == '' || schedulingAdvanceDays == '0')){
      // getToast('Please fix validation errors before saving', 'error');
      return;
      }
    }else{
      if(date == '' && startTime == '' && endTime == ''){
        // getToast('Please fix validation errors before saving', 'error');
        return;
      }
    }
    // Stop if there are errors
    if (Object.values(errors).some((err) => err)) {
      // getToast('Please fix validation errors before saving', 'error');
      return;
    }

    // Build payload
    const payload: any = { scheduling_type: selectedOption };
    if (selectedOption === 'auto') {
      payload.min_pending_approval = Number(minPendingApproval);
      payload.scheduling_advance_days = Number(schedulingAdvanceDays);
    } else {
      payload.date = date;
      payload.start_time = startTime;
      payload.end_time = endTime;
      payload.duration_minutes = Number(durationMinutes);
    }

    await updateMeetingConfigurationsApi(configId, payload)
      .then((response: any) => {
        if (response?.success) {
          getMeetingConfigurationsApi();
          getToast(response?.message, 'success');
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
        title="Meeting Scheduling"
        subtitle=""
        showYearOption={false}
        btnName=""
        showBtn={false}
      />

      <InfoCardWrapper
        title="ARA Meeting Scheduling Rules"
        subtitle="Configure how ARA meetings are scheduled"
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
        <Box sx={{ width: '100%' }}>
          <RadioGroup
            value={selectedOption}
            onChange={(e) =>
              setSelectedOption(e.target.value as 'auto' | 'manual')
            }
          >
            <FormControlLabel
              sx={{ mt: 2 }}
              value="auto"
              control={<Radio color="primary" />}
              label={
                <Box>
                  <Typography fontWeight={600}>
                    Auto-schedule based on pending approvals
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Automatically schedule meetings on the next working date
                    when there are pending approvals
                  </Typography>
                </Box>
              }
            />

            {selectedOption === 'auto' && (
              <Box
                sx={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '24px',
                  mt: 2,
                }}
              >
                <TextField
                  fullWidth
                  label="Minimum pending approvals to trigger scheduling"
                  value={minPendingApproval}
                  onChange={(e) => {
                    setMinPendingApproval(e.target.value);
                    validateField('minPendingApproval', e.target.value);
                  }}
                  error={!!errors.minPendingApproval}
                  helperText={errors.minPendingApproval}
                  sx={{ flex: '1 1 calc((100% - 24px)/2)' }}
                />
                <TextField
                  fullWidth
                  label="Schedule meetings in advance (days)"
                  value={schedulingAdvanceDays}
                  onChange={(e) => {
                    setSchedulingAdvanceDays(e.target.value);
                    validateField('schedulingAdvanceDays', e.target.value);
                  }}
                  error={!!errors.schedulingAdvanceDays}
                  helperText={errors.schedulingAdvanceDays}
                  sx={{ flex: '1 1 calc((100% - 24px)/2)' }}
                />
              </Box>
            )}

            <FormControlLabel
              sx={{ mt: 2 }}
              value="manual"
              control={<Radio color="primary" />}
              label={
                <Box>
                  <Typography fontWeight={600}>
                    Set meeting dates manually
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Manually set the dates for ARA meetings
                  </Typography>
                </Box>
              }
            />

            {selectedOption === 'manual' && (
              <Box
                sx={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '24px',
                  mt: 2,
                }}
              >
                <TextField
                  fullWidth
                  type="date"
                  label="Select Date"
                  InputLabelProps={{ shrink: true }}
                  value={date}
                  onChange={(e) => {
                    setDate(e.target.value);
                    validateField('date', e.target.value);
                  }}
                  error={!!errors.date}
                  helperText={errors.date}
                  sx={{ flex: '1 1 calc((100% - 72px)/4)' }}
                />
                <TextField
                  fullWidth
                  type="time"
                  label="Start Time"
                  InputLabelProps={{ shrink: true }}
                  value={startTime}
                  onChange={(e) => {
                    setStartTime(e.target.value);
                    validateField('startTime', e.target.value);
                  }}
                  error={!!errors.startTime}
                  helperText={errors.startTime}
                  sx={{ flex: '1 1 calc((100% - 72px)/4)' }}
                />
                <TextField
                  fullWidth
                  type="time"
                  label="End Time"
                  InputLabelProps={{ shrink: true }}
                  value={endTime}
                  onChange={(e) => {
                    setEndTime(e.target.value);
                    validateField('endTime', e.target.value);
                  }}
                  inputProps={{
                    min: startTime || undefined,
                  }}
                  error={!!errors.endTime}
                  helperText={errors.endTime}
                  sx={{ flex: '1 1 calc((100% - 72px)/4)' }}
                />
                <TextField
                  fullWidth
                  label="Default Meeting Duration (minutes)"
                  value={durationMinutes}
                  disabled
                  sx={{ flex: '1 1 calc((100% - 72px)/4)' }}
                />
              </Box>
            )}
          </RadioGroup>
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

export default MeetingSchedulingPage;
