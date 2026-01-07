

import { Button } from '@mui/material';
import React, { memo, ReactNode } from 'react';
import isEqual from 'react-fast-compare';

interface ButtonShowProps {
  name: string;
  variant?: any;
  action?: any;
  sx?: any;
  disabled?: any;
  type?: any;
  startIcon?: ReactNode;
}

// Helper to add opacity to hex colors (e.g., #82CEAA => #82CEAA80)
const fadeHexColor = (color: string | undefined, alphaHex = '80') => {
  if (typeof color === 'string' && color.startsWith('#') && color.length === 7) {
    return color + alphaHex;
  }
  return color; // fallback to original if not a 6-digit hex
};

const   CustomButton: React.FC<ButtonShowProps> = memo(
  ({ name, variant, action, sx = {}, disabled, type, startIcon }) => {
        const hasBg = !!sx?.backgroundColor;
    const baseBg = fadeHexColor(sx?.backgroundColor || '#ffffff');
    const baseColor = fadeHexColor(sx?.color || '#000000');
    // const baseBorder = sx?.borderColor ? fadeHexColor(sx.borderColor, '') : undefined;

    return (
      <Button
        disabled={disabled}
        type={type}
        variant={variant ?? 'contained'}
        startIcon={startIcon}
        onClick={() => action?.()}
          sx={{
          backgroundColor: hasBg ? sx.backgroundColor : 'transparent',
          color: sx?.color,
          border: sx?.border,
          ...sx,
          '&.Mui-disabled': {
            backgroundColor: hasBg ? baseBg : 'transparent',
            color: baseColor,
            borderColor: baseColor,
            boxShadow: 'none',
            cursor: 'not-allowed',
          },
        }}
      >
        {name}
      </Button>
    );
  },
  isEqual
);

export default CustomButton;

