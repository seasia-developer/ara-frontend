import React, { useEffect, useState } from 'react';
import { Select, MenuItem } from '@mui/material';

interface DownloadFormat {
  label: string;
  value: string | number;
}

interface DownloadFormatSelectProps {
  value?: string | number;
  onChange?: (e: any) => void;
  listArray: DownloadFormat[];
  title?: string;
  disabled?: boolean;
}

const DownloadFormatSelect: React.FC<DownloadFormatSelectProps> = ({
  value,
  onChange,
  listArray,
  title = 'Download Format',
  disabled = false,
}) => {
  const [selectedValue, setSelectedValue] =
    useState<DownloadFormat[]>(listArray);

  useEffect(() => {
    if (Array.isArray(listArray) && listArray.length > 0) {
      setSelectedValue(listArray);
    }
  }, [listArray]);

  const getSelectedLabel = () => {
    if (!value) return title;
    const selectedItem = selectedValue.find(
      (item) => item.value.toString() === value.toString()
    );
    return selectedItem?.label || title;
  };

  return (
    <Select
      value={value || ''}
      onChange={onChange}
      displayEmpty
      disabled={disabled}
      sx={{
        width: '114px',
        height: '39px',
        backgroundColor: 'white',
        borderRadius: '8px',
        opacity: disabled ? 0.6 : 1,
        cursor: disabled ? 'not-allowed' : 'pointer',
        '& .MuiSelect-icon': {
          color: '#49454F',
        },
      }}
      renderValue={() => (
        <span
          style={{
            fontWeight: 500,
            fontSize: '14px',
            color: disabled ? '#9e9e9e' : '#212121',
          }}
        >
          {getSelectedLabel()}
        </span>
      )}
    >
      {Array.isArray(selectedValue) && selectedValue.length > 0 ? (
        selectedValue.map((item) => (
          <MenuItem
            key={item.value}
            value={item.value}
            // sx={{ color: '#49454F' }}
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
            {item.label}
          </MenuItem>
        ))
      ) : (
        <MenuItem disabled sx={{ color: '#49454F' }}>
          No options available
        </MenuItem>
      )}
    </Select>
  );
};

export default DownloadFormatSelect;
