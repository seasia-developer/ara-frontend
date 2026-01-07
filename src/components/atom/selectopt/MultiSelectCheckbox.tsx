import React from 'react';
import { 
  Checkbox, 
  Chip, 
  FormControl, 
  InputLabel, 
  ListItemText, 
  MenuItem, 
  Select, 
  SelectChangeEvent 
} from '@mui/material';

interface MultiSelectCheckboxProps {
  options: { id: string; label: string }[];
  selectedValues: string[];
  onChange: (selected: string[]) => void;
  label?: string;
}

const MultiSelectCheckbox: React.FC<MultiSelectCheckboxProps> = ({
  options,
  selectedValues,
  onChange,
  label = 'Status'
}) => {
  const handleChange = (event: SelectChangeEvent<string[]>) => {
    const value = event.target.value;
    onChange(typeof value === 'string' ? value.split(',') : value);
  };

  return (
    <FormControl sx={{ width: '228px' }}>
      <InputLabel>{label}</InputLabel>
      <Select
        multiple
        value={selectedValues}
        onChange={handleChange}
        renderValue={(selected) => (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
            {selected.map((value) => (
              <Chip
                key={value}
                label={options.find(opt => opt.id === value)?.label || value}
                size="small"
              />
            ))}
          </div>
        )}
        sx={{
          height: '40px',
          backgroundColor: 'white',
          '& .MuiSelect-select': {
            paddingTop: '8px',
            paddingBottom: '8px',
            minHeight: 'auto'
          }
        }}
      >
        {options.map((option) => (
          <MenuItem key={option.id} value={option.id}>
            <Checkbox checked={selectedValues.indexOf(option.id) > -1} />
            <ListItemText primary={option.label} />
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
};

export default MultiSelectCheckbox;