import React, { useEffect, useState } from 'react';
import { Select, MenuItem } from '@mui/material';

interface AcademicYearSelectProps {
  value?: string;
  onChange?: any;
  listArray?: any;
  title?: string;
}

const SelectOpt: React.FC<AcademicYearSelectProps> = ({
  value,
  onChange,
  listArray,
  title,
}) => {
  const [selectedValue, setSelectedValue] = useState<any>(listArray);

  useEffect(() => {
    if (listArray?.length > 0) {
      setSelectedValue(listArray);
    }
  }, [listArray]);

  // Find the selected item to display its name
  const getSelectedLabel = () => {
    if (!value) return title || 'Select Academic Year';
    const selectedItem = selectedValue?.find(
      (item: any) => item.id.toString() === value.toString()
    );
    return (
      selectedItem?.academic_year ||
      selectedItem?.stream_name ||
      selectedItem?.label ||
      selectedItem?.course_name ||
      title ||
      'Select Academic Year'
    );
  };

  return (
    <Select
      value={value || ''}
      onChange={onChange}
      displayEmpty
      sx={{
        width: '169px',
        height: '40px',
        color: value ? '#49454F' : '#49454F',
        backgroundColor: 'white',
        '& .MuiSelect-icon': {
          color: '#49454F',
        },
      }}
      renderValue={() => (
        <span style={{ color: value ? '#49454F' : '#49454F' }}>
          {getSelectedLabel()}
        </span>
      )}
    >
      {/* <MenuItem value="" sx={{ color: '#49454F' }} >
                {'All'}
            </MenuItem>
  */}
      {Array.isArray(selectedValue) && selectedValue?.length > 0 ? (
        selectedValue?.map(
          (data: {
            id: string | number;
            academic_year: string;
            stream_name: string;
            course_name: string;
            label: string;
          }) => (
            <MenuItem
              key={data?.id}
              value={data?.id}
              sx={{
                color: '#49454F',
                '&:hover': {
                  backgroundColor: '#3F41D1',
                  color: '#F4F4FF',
                },
                '&.Mui-selected': {
                  backgroundColor: '#3F41D1',
                  color: '#F4F4FF',
                },
                '&.Mui-selected:hover': {
                  backgroundColor: '#3F41D1',
                  color: '#F4F4FF',
                },
                '&.Mui-selected.Mui-focusVisible': {
                  backgroundColor: '#3F41D1',
                  color: '#F4F4FF',
                },
              }}
            >
              {data?.academic_year ||
                data?.stream_name ||
                data?.course_name ||
                data?.label}
            </MenuItem>
          )
        )
      ) : (
        <MenuItem>No options available</MenuItem>
      )}
    </Select>
  );
};

export default SelectOpt;