import React, { useEffect, useState } from 'react';
import {
  Box,
  Button,
  Popper,
  Typography,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Paper,
  useMediaQuery,
  useTheme,
  Checkbox,
  ListItemText,
  OutlinedInput,
} from '@mui/material';

// Enhanced filter configuration interface
interface FilterConfig {
  id: string;
  label: string;
  type: 'single' | 'multiple';
  options: Array<{
    id?: string;
    value: string;
    label: string;
    key?: string;
    name?: string;
    course_name?: string;
    department_name?: string;
    institute_name?: string;
  }>;
  value?: string | string[];
  onChange: (value: string | string[]) => void;
  placeholder?: string;
  disabled?: boolean;
  showSelectAll?: boolean;
}

interface FilterPopupProps {
  open: boolean;
  anchorEl: null | HTMLElement;
  onClose: () => void;
  onReset: () => void;
  onApply: () => void;
  title?: string;
  subtitle?: string;
  filters: FilterConfig[];
  loading?: boolean;
  resetButtonText?: string;
  applyButtonText?: string;
  cancelButtonText?: string;
}

const CustomFilterPopup: React.FC<FilterPopupProps> = ({
  open,
  anchorEl,
  onClose,
  onReset,
  onApply,
  title = 'Filter Data',
  subtitle = 'Use the filters to refine the list.',
  filters = [],
  loading = false,
  resetButtonText = 'Reset Filters',
  applyButtonText = 'Apply Filters',
  cancelButtonText = 'Cancel',
}) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  
  // Internal state for multiple select filters
  const [internalValues, setInternalValues] = useState<Record<string, string[]>>({});

  // Initialize internal state for multiple select filters
  useEffect(() => {
    const initialState: Record<string, string[]> = {};
    filters.forEach(filter => {
      if (filter.type === 'multiple') {
        initialState[filter.id] = Array.isArray(filter.value) ? filter.value : [];
      }
    });
    setInternalValues(initialState);
  }, [filters]);

  // Update internal state when filter values change
  useEffect(() => {
    const updatedState: Record<string, string[]> = {};
    filters.forEach(filter => {
      if (filter.type === 'multiple') {
        updatedState[filter.id] = Array.isArray(filter.value) ? filter.value : [];
      }
    });
    setInternalValues(updatedState);
  }, [filters]);

  const handleMultipleSelectChange = (filterId: string, selectedValues: string[], options: FilterConfig['options'], onChange: FilterConfig['onChange']) => {
    if (selectedValues.includes('all')) {
      const allIds = options.map(item => item.id || item.value || item.key || '');
      const currentValues = internalValues[filterId] || [];
      const newValues = currentValues.length === options.length ? [] : allIds;
      setInternalValues(prev => ({ ...prev, [filterId]: newValues }));
      onChange(newValues);
    } else {
      setInternalValues(prev => ({ ...prev, [filterId]: selectedValues }));
      onChange(selectedValues);
    }
  };

  const getDisplayValue = (filter: FilterConfig) => {
    if (filter.type === 'single') {
      const selectedOption = filter.options.find(opt => (opt.id || opt.value) === filter.value);
      return selectedOption?.name || selectedOption?.label || selectedOption?.department_name || selectedOption?.institute_name || '';
    } else {
      const selectedValues = internalValues[filter.id] || [];
      return filter.options
        ?.filter((item) => selectedValues.includes(item.id || item.value || item.key || ''))
        ?.map((item) => item.name || item.label || item.course_name || item.department_name || item.institute_name || item.value)
        ?.join(', ') || '';
    }
  };

  const renderSelectItems = (filter: FilterConfig) => {
    const items = [];

    // Add "Select All" option for multiple select with showSelectAll enabled
    if (filter.type === 'multiple' && filter.showSelectAll !== false && filter.options.length > 0) {
      const currentValues = internalValues[filter.id] || [];
      items.push(
        <MenuItem
          key={`${filter.id}-all`}
          value="all"
          sx={{ minHeight: '36px', py: '4px' }}
        >
          <Checkbox
            checked={currentValues.length === filter.options.length && currentValues.length > 0}
            indeterminate={currentValues.length > 0 && currentValues.length < filter.options.length}
            size="small"
            sx={{ py: 0 }}
          />
          <ListItemText primary="Select All" sx={{ my: 0 }} />
        </MenuItem>
      );
    }

    // Add regular options
    if (filter.options.length > 0) {
      filter.options.forEach((option) => {
        const optionId = option.id || option.value || option.key || '';
        const optionLabel = option.name || option.label || option.course_name || option.department_name || option.institute_name || option.value;
        
        if (filter.type === 'multiple') {
          const currentValues = internalValues[filter.id] || [];
          items.push(
            <MenuItem
              key={`${filter.id}-${optionId}`}
              value={optionId}
              sx={{ minHeight: '36px', py: '4px' }}
            >
              <Checkbox
                checked={currentValues.includes(optionId)}
                size="small"
                sx={{ py: 0 }}
              />
              <ListItemText primary={optionLabel} sx={{ my: 0 }} />
            </MenuItem>
          );
        } else {
          items.push(
            <MenuItem key={`${filter.id}-${optionId}`} value={optionId}>
              {optionLabel}
            </MenuItem>
          );
        }
      });
    } else {
      items.push(
        <MenuItem key={`${filter.id}-no-options`} disabled>
          No options found
        </MenuItem>
      );
    }

    return items;
  };

  const handleReset = () => {
    onReset();
    onClose();
  };

  const handleApply = () => {
    onApply();
    onClose();
  };

  const visibleFiltersCount = filters.length;

  return (
    <Popper
      open={open}
      anchorEl={anchorEl}
      placement="bottom-end"
      style={{ zIndex: 1300 }}
    >
      <Paper
        sx={{
          width: 580,
          maxWidth: '95vw',
          border: '1px solid #E0E0E0',
          borderRadius: '12px',
          padding: '16px 20px',
          display: 'flex',
          flexDirection: 'column',
          gap: '9px',
          boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.1)',
        }}
      >
        {/* Header */}
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <Box>
            <Typography
              sx={{ fontSize: '16px', fontWeight: '600', color: '#212121' }}
            >
              {title}
            </Typography>
            <Typography
              sx={{ fontSize: '14px', fontWeight: '400', color: '#666666' }}
            >
              {subtitle}
            </Typography>
          </Box>

          <Box>
            <Button
              variant="text"
              onClick={handleReset}
              disabled={loading}
              sx={{
                padding: '12px',
                border: '1px solid #E0E0E0',
                borderRadius: '8px',
                height: '37px',
                textTransform: 'none',
                fontSize: '12px',
                fontWeight: '500',
                color: '#212121',
                '&:hover': {
                  backgroundColor: '#f5f5f5',
                },
                '&:disabled': {
                  color: '#999999',
                  borderColor: '#f0f0f0',
                },
              }}
            >
              {resetButtonText}
            </Button>
          </Box>
        </Box>

        {/* Filters Grid */}
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: isMobile
              ? '1fr'
              : visibleFiltersCount === 1
              ? '1fr'
              : 'repeat(2, 1fr)',
            gap: 2,
            mt: 1,
          }}
        >
          {filters.map((filter) => (
            <FormControl key={filter.id} fullWidth size="small">
              <InputLabel
                sx={{
                  fontSize: 'Body Large/Size',
                  fontWeight: '400',
                  color: '#49454F',
                  height: filter.type === 'multiple' ? '40px' : 'auto',
                }}
              >
                {filter.label}
              </InputLabel>
              <Select
                multiple={filter.type === 'multiple'}
                value={filter.type === 'multiple' ? (internalValues[filter.id] || []) : (filter.value || '')}
                onChange={(e) => {
                  e.preventDefault();
                  const selectedValues = e.target.value as string | string[];
                  
                  if (filter.type === 'multiple') {
                    handleMultipleSelectChange(
                      filter.id,
                      selectedValues as string[],
                      filter.options,
                      filter.onChange
                    );
                  } else {
                    filter.onChange(selectedValues as string);
                  }
                }}
                input={filter.type === 'multiple' ? <OutlinedInput label={filter.label} /> : undefined}
                label={filter.type === 'single' ? filter.label : undefined}
                renderValue={filter.type === 'multiple' ? () => getDisplayValue(filter) : undefined}
                disabled={filter.disabled || loading}
                MenuProps={{
                  disableScrollLock: true,
                  PaperProps: {
                    sx: {
                      maxHeight: '200px',
                      '& .MuiMenuItem-root': {
                        minHeight: '36px',
                        paddingY: '4px',
                      },
                    },
                  },
                }}
                sx={{
                  height: '40px',
                }}
              >
                {renderSelectItems(filter)}
              </Select>
            </FormControl>
          ))}
        </Box>

        {/* Action Buttons */}
        <Box
          sx={{
            width: '100%',
            display: 'flex',
            justifyContent: 'flex-end',
            gap: 1,
            mt: 1,
          }}
        >
          <Button
            variant="outlined"
            onClick={onClose}
            disabled={loading}
            sx={{
              backgroundColor: '#FFFFFF',
              border: '1px solid #D0D5DD',
              borderRadius: '8px',
              fontSize: '14px',
              fontWeight: '500',
              color: '#344054',
              textTransform: 'none',
              padding: '12px 24px',
              height: '40px',
              minWidth: '100px',
              '&:hover': {
                backgroundColor: '#F9FAFB',
                border: '1px solid #D0D5DD',
              },
              '&:disabled': {
                color: '#999999',
                borderColor: '#f0f0f0',
              },
            }}
          >
            {cancelButtonText}
          </Button>
          <Button
            variant="contained"
            onClick={handleApply}
            disabled={loading}
            sx={{
              backgroundColor: '#E697AB',
              border: 'none',
              borderRadius: '8px',
              fontSize: '14px',
              fontWeight: '500',
              color: '#FFFFFF',
              textTransform: 'none',
              padding: '12px 24px',
              height: '40px',
              minWidth: '120px',
              boxShadow: 'none',
              '&:hover': {
                backgroundColor: '#D8859F',
                boxShadow: 'none',
              },
              '&:disabled': {
                backgroundColor: '#cccccc',
                color: '#666666',
              },
            }}
          >
            {loading ? 'Applying...' : applyButtonText}
          </Button>
        </Box>
      </Paper>
    </Popper>
  );
};

export default CustomFilterPopup;