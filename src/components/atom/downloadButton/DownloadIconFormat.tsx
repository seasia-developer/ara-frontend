import React, { useEffect, useState } from 'react';
import { Select, MenuItem } from '@mui/material';
import { IconFileDownload } from '../../../assets/Sidebar/SidebarIcon';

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
  icon?: any;
}

const DownloadIconFormatSelect: React.FC<DownloadFormatSelectProps> = ({
  value,
  onChange,
  listArray,
  // title = 'Download Format',
  disabled = false,
  icon,
}) => {
  const [selectedValue, setSelectedValue] =
    useState<DownloadFormat[]>(listArray);

  useEffect(() => {
    if (Array.isArray(listArray) && listArray.length > 0) {
      setSelectedValue(listArray);
    }
  }, [listArray]);

  return (
    <Select
      value={value || ''}
      onChange={onChange}
      displayEmpty
      disabled={disabled}
      sx={{
        width: '48px', // Reduced width for icon-only display
        height: '39px',
        background: '#F6F6F6',
        border: '1px solid #E0E0E0',
        borderRadius: '8px',
        opacity: disabled ? 0.6 : 1,
        cursor: disabled ? 'not-allowed' : 'pointer',
        '& .MuiSelect-select': {
          padding: '10px 12px !important',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        },
        '& .MuiSelect-icon': {
          display: 'none', // Hide the dropdown arrow
        },
      }}
      renderValue={() => (icon ? icon : <IconFileDownload />)}
    >
      {Array.isArray(selectedValue) && selectedValue.length > 0 ? (
        selectedValue.map((item) => (
          <MenuItem
            key={item.value}
            value={item.value}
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

export default DownloadIconFormatSelect;