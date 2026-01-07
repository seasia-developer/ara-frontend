import React, { useEffect } from 'react';
import {
  Box,
  Checkbox,
  Chip,
  FormControl,
  ListItemText,
  MenuItem,
  Select,
  Stack,
  Typography,
} from '@mui/material';

interface YearOption {
  id: string;
  label: string;
}

interface MultiSelectDropdownProps {
  selectedYear: string[];
  handleYearChange: (event: any) => void;
  yearOptions: YearOption[];
}

const MultiSelectDropdown: React.FC<MultiSelectDropdownProps> = ({
  selectedYear,
  handleYearChange,
  yearOptions,
}) => {
  useEffect(() => {
    // If no year is selected but options exist
    if (selectedYear.length === 0 && yearOptions.length > 0) {
      // Trigger your existing handler with first year id
      handleYearChange({
        target: { value: [yearOptions[0].id] },
      });
    }
  }, [selectedYear, yearOptions, handleYearChange]);

  const handleSelectChange = (event: any) => {
    const value = event.target.value;

    // Check if "all" was clicked
    if (value.includes('all')) {
      // If "all" is being selected and not all items are currently selected
      if (selectedYear.length !== yearOptions.length) {
        // Select all options
        const allYearIds = yearOptions.map((option) => option.id);
        handleYearChange({
          target: { value: allYearIds },
        });
      } else {
        // If all items are selected and "all" is clicked again, deselect all
        // This will trigger the useEffect to select the first option
        handleYearChange({
          target: { value: [] },
        });
      }
    } else {
      // Normal selection logic
      const newSelection = value;

      // If user deselects all individual items, the useEffect will handle selecting first option
      if (newSelection.length === 0) {
        handleYearChange({
          target: { value: [] },
        });
      } else {
        handleYearChange({
          target: { value: newSelection },
        });
      }
    }
  };

  // Check if all options are selected
  const isAllSelected =
    selectedYear.length === yearOptions.length && yearOptions.length > 0;

  return (
    <Stack
      direction="row"
      spacing={1}
      justifyContent="center"
      alignItems="center"
    >
      <FormControl sx={{ width: '186px' }} variant="outlined">
        <Select
          displayEmpty
          multiple
          value={selectedYear}
          onChange={handleSelectChange}
          renderValue={(selected) => {
            if (selected.length === 0) {
              return (
                <Typography color="text.secondary">Academic Year</Typography>
              );
            }

            // Show "All" if all options are selected
            if (selected.length === yearOptions.length) {
              return (
                <Box
                  sx={{
                    display: 'flex',
                    gap: '2px',
                    alignItems: 'center',
                  }}
                >
                  <Chip label="All" size="small" />
                </Box>
              );
            }

            const visible = selected.slice(0, 1);
            const extra = selected.length - visible.length;
            return (
              <Box
                sx={{
                  display: 'flex',
                  gap: '2px',
                  alignItems: 'center',
                }}
              >
                {visible.map((yearId: any) => {
                  const year = yearOptions.find((y) => y.id === yearId);
                  return (
                    <Chip
                      key={yearId}
                      label={year?.label || yearId}
                      size="small"
                    />
                  );
                })}
                {extra > 0 && <Chip label={`+${extra} more`} size="small" />}
              </Box>
            );
          }}
          sx={{
            width: '186px',
            height: '40px',
            backgroundColor: 'white',
            display: 'flex',
            alignItems: 'center',
            '& .MuiSelect-select': {
              display: 'flex',
              alignItems: 'center',
            },
            '& .MuiSelect-icon': {
              color: '#49454F',
            },
          }}
        >
          {/* All option */}
          <MenuItem
            key="all"
            value="all"
            sx={{
              color: '#000000',
              '&:hover': {
                backgroundColor: '#F0F0F0',
                color: '#000000',
              },
              '&.Mui-selected': {
                backgroundColor: '#FFFFFF',
                color: '#000000',
              },
              '&.Mui-selected:hover': {
                backgroundColor: '#F0F0F0',
                color: '#000000',
              },
              '&.Mui-selected.Mui-focusVisible': {
                backgroundColor: '#FFFFFF',
                color: '#000000',
              },
            }}
          >
            <Checkbox
              sx={{
                padding: '1px',
                marginRight: '7px',
              }}
              checked={isAllSelected}
              indeterminate={
                selectedYear.length > 0 &&
                selectedYear.length < yearOptions.length
              }
            />
            <ListItemText primary="All" />
          </MenuItem>

          {/* Individual year options */}
          {yearOptions.map((year) => (
            <MenuItem
              key={year.id}
              value={year.id}
              sx={{
                color: '#000000',
                '&:hover': {
                  backgroundColor: '#F0F0F0',
                  color: '#000000',
                },
                '&.Mui-selected': {
                  backgroundColor: '#FFFFFF',
                  color: '#000000',
                },
                '&.Mui-selected:hover': {
                  backgroundColor: '#F0F0F0',
                  color: '#000000',
                },
                '&.Mui-selected.Mui-focusVisible': {
                  backgroundColor: '#FFFFFF',
                  color: '#000000',
                },
              }}
            >
              <Checkbox
                sx={{
                  padding: '1px',
                  marginRight: '7px',
                }}
                checked={selectedYear.indexOf(year.id) > -1}
              />
              <ListItemText primary={year.label} />
            </MenuItem>
          ))}
        </Select>
      </FormControl>
    </Stack>
  );
};

export default MultiSelectDropdown;
