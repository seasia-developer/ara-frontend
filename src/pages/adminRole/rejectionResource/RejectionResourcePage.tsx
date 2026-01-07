import {
  Box,
  IconButton,
  Tab,
  Tabs,
  TextField,
  Typography,
} from '@mui/material';
import TitleHeader from '../../../components/component/header/TitleHeader';
import InfoCardWrapper from '../../../components/cards/WrapperCard';
import CustomButton from '../../../components/atom/button/CustomButton';
import { useEffect, useState } from 'react';
import { TrashIcon } from '../../../assets/Sidebar/SidebarIcon';
import { RejectionReasonsService } from '../../../services/adminService/rejectionReasonsService/rejectionReasonsService';
import { getToast } from '../../../components/toastify/Toastify';
import FullScreenLoader from '../../../components/loader/FullScreenLoader';

const RejectionResourcePage = () => {
  const [remarksList, setRemarksList] = useState<any[]>([]);
  const [errors, setErrors] = useState<{
    [key: number]: { type?: string; nature?: string };
  }>({});
  const {
    getDiscrepancyRemarksApi,
    getDiscrepancyRemarksResponse,
    getDiscrepancyRemarksByIdApi,
    getDiscrepancyRemarksByIdResponse,
    deleteDiscrepancyRemarksApi,
    addDiscrepancyRemarksApi,
    updateDiscrepancyRemarksApi,
    resetDiscrepancyRemarksByIdData,
    getDiscrepancyRemarksByIdLoading,
    updateDiscrepancyRemarksLoading,
    addDiscrepancyRemarksLoading,
  } = RejectionReasonsService();
  const [value, setValue] = useState<string | null>(
    getDiscrepancyRemarksResponse?.[0]?.id || null
  );
  const storedId = localStorage.getItem('selectedRejectionTabId');

  useEffect(() => {
    getDiscrepancyRemarksApi();
  }, []);

  useEffect(() => {
    if (getDiscrepancyRemarksResponse?.length) {
      let selectedId = storedId || getDiscrepancyRemarksResponse[0].id;
      if (
        storedId &&
        !getDiscrepancyRemarksResponse.some((item: any) => item.id === storedId)
      ) {
        selectedId = getDiscrepancyRemarksResponse[0].id;
      }
      getDiscrepancyRemarksByIdApi(selectedId);
      setValue(selectedId);
      localStorage.setItem('selectedRejectionTabId', selectedId);
    }
  }, [getDiscrepancyRemarksResponse]);

  useEffect(() => {
    if (getDiscrepancyRemarksByIdResponse?.length) {
      setRemarksList(getDiscrepancyRemarksByIdResponse);
    }
  }, [getDiscrepancyRemarksByIdResponse]);

  const handleChange = async (
    _event: React.SyntheticEvent,
    newValue: string
  ) => {
    setRemarksList([]);
    setErrors({});
    setValue(newValue);
    localStorage.setItem('selectedRejectionTabId', newValue);
    await getDiscrepancyRemarksByIdApi(newValue);
  };

  const handleReasonChange = (
    index: number,
    field: 'discrepancy_type' | 'discrepancy_nature',
    val: string
  ) => {
    const updated = [...remarksList];
    updated[index][field] = val;
    setRemarksList(updated);
  };

  const handleAddReason = () => {
    setRemarksList([
      ...remarksList,
      { discrepancy_type: '', discrepancy_nature: '' },
    ]);
  };

  const handleDeleteReason = async (index: number) => {
    const item = remarksList[index];
    if (item?.id) {
      await deleteDiscrepancyRemarksApi(item.id)
        .then((data: any) => {
          if (data?.success) {
            getToast(data?.message, 'success');
            getDiscrepancyRemarksByIdApi(value!);
            getDiscrepancyRemarksApi();
            setRemarksList([]);
          }
        })
        .catch((err: Error) => {
          console.log(err);
        });
    } else {
      const updated = [...remarksList];
      updated.splice(index, 1);
      setRemarksList(updated);
    }
  };

  const validateRemarks = () => {
    let valid = true;
    const newErrors: any = {};
    remarksList.forEach((item, idx) => {
      if (!item.discrepancy_type) {
        valid = false;
        newErrors[idx] = {
          ...(newErrors[idx] || {}),
          type: 'This field is required',
        };
      }
      if (!item.discrepancy_nature) {
        valid = false;
        newErrors[idx] = {
          ...(newErrors[idx] || {}),
          nature: 'This field is required',
        };
      }
    });
    setErrors(newErrors);
    return valid;
  };

  const handleSave = async () => {
    if (!validateRemarks()) return;
    const newRows = remarksList.filter((r) => !r.id);
    const updatedRows = remarksList.filter((r) => r.id);
    if (newRows.length > 0) {
      await addDiscrepancyRemarksApi({ roleId: value, remarks: newRows })
        .then((data: any) => {
          if (data?.success) {
            getToast(data?.message, 'success');
            setRemarksList([]);
            getDiscrepancyRemarksByIdApi(value);
            getDiscrepancyRemarksApi();
            resetDiscrepancyRemarksByIdData();
          }
        })
        .catch((err: Error) => {
          console.log(err);
        });
      return;
    }

    if (updatedRows.length > 0) {
      await updateDiscrepancyRemarksApi(value, { remarks: updatedRows })
        .then((data: any) => {
          if (data?.success) {
            getToast(data?.message, 'success');
            getDiscrepancyRemarksByIdApi(value);
            getDiscrepancyRemarksApi();
            setRemarksList([]);
            resetDiscrepancyRemarksByIdData();
          }
        })
        .catch((err: Error) => {
          console.log(err);
        });
      return;
    }
  };

  return (
    <Box sx={{ gap: '24px', width: '100%' }}>
      {getDiscrepancyRemarksByIdLoading && <FullScreenLoader />}
      {updateDiscrepancyRemarksLoading && <FullScreenLoader />}
      {addDiscrepancyRemarksLoading && <FullScreenLoader />}

      <TitleHeader
        breadcrumbData={[{ title: '', link: '' }]}
        title="Rejection Reasons"
        subtitle=""
        showYearOption={false}
        btnName=""
        showBtn={false}
      />

      <InfoCardWrapper
        title="Dropdown-based Rejection Reasons"
        subtitle="Configure rejection nature for each level of verification"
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
        <Box sx={{ width: '100%', mt: 2 }}>
          <Tabs value={value} onChange={handleChange}>
            {getDiscrepancyRemarksResponse?.length &&
              getDiscrepancyRemarksResponse?.map((item: any) => (
                <Tab
                  key={item.id}
                  sx={{ textTransform: 'none' }}
                  value={item.id}
                  label={`${item?.name} Level`}
                />
              ))}
          </Tabs>
        </Box>

        <Box mt={2}>
          <Box
            display="flex"
            justifyContent="space-between"
            alignItems="center"
            mb={2}
          >
            <Typography fontWeight={500} fontSize={14}>
              {getDiscrepancyRemarksResponse?.length &&
                getDiscrepancyRemarksResponse?.find((x: any) => x.id === value)
                  ?.name}{' '}
              Rejection Reasons
            </Typography>
            <CustomButton
              sx={{
                color: '#212121',
                fontSize: '14px',
                fontWeight: '600',
                boxShadow: 'none', // remove shadow
                '&:hover': {
                  boxShadow: 'none', // remove hover shadow
                },
              }}
              name="+ Add Reason"
              action={handleAddReason}
            />
          </Box>
          {remarksList && remarksList.length > 0 ? (
            remarksList.map((item, index) => (
              <Box
                key={item.id || index}
                display="flex"
                alignItems="center"
                gap={1}
                mb={1}
              >
                <TextField
                  fullWidth
                  value={item.discrepancy_type}
                  error={!!errors[index]?.type}
                  helperText={errors[index]?.type}
                  placeholder="Discrepancy Type"
                  onChange={(e) =>
                    handleReasonChange(
                      index,
                      'discrepancy_type',
                      e.target.value
                    )
                  }
                />
                <TextField
                  fullWidth
                  value={item.discrepancy_nature}
                  error={!!errors[index]?.nature}
                  helperText={errors[index]?.nature}
                  placeholder="Discrepancy Nature"
                  onChange={(e) =>
                    handleReasonChange(
                      index,
                      'discrepancy_nature',
                      e.target.value
                    )
                  }
                />
                <IconButton
                  color="error"
                  onClick={() => handleDeleteReason(index)}
                >
                  <TrashIcon />
                </IconButton>
              </Box>
            ))
          ) : (
            <Typography color="textSecondary" align="center" mt={2}>
              No data found
            </Typography>
          )}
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

export default RejectionResourcePage;
