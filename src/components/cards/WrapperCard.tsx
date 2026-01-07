import React from "react";
import {
    Card,
    Typography,
    Divider,
    SxProps,
    TypographyProps,
    Box,
    TextField
} from "@mui/material";
import CustomButton from "../atom/button/CustomButton";
import { SearchPaymentIcon } from "../../assets/Sidebar/SidebarIcon";
import SelectOpt from "../atom/selectopt/SelectOpt";

interface InfoCardWrapperProps {
  title?: string;
  subtitle?: string;
  showDivider?: boolean;
  dividerSx?: SxProps;
  acceptAll?: any;
  rejectAll?: any;
  selectAll?: any;
  textField?: any;
  select?: any;
  titleProps?: TypographyProps;
  cardSx?: SxProps;
  subtitleProps?: TypographyProps;
  children?: React.ReactNode;
  approvalStatus?: any;
  actionSelect?: any;
  listArray?: any;
  selectOpt?:any;
}

const InfoCardWrapper: React.FC<InfoCardWrapperProps> = ({
  title,
  subtitle,
  showDivider,
  dividerSx = { mb: 2 },
  titleProps,
  subtitleProps,
  cardSx,
  children,
  acceptAll,
  rejectAll,
  selectAll,
  textField,
  select,
  approvalStatus,
  actionSelect,
  listArray,
  selectOpt,
}) => {

  return (
    <Card
      sx={{
        ...cardSx,
      }}
    >
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          width: '100%',
        }}
      >
        <Box>
          <Typography
            sx={{
              fontSize: '16px',
              fontWeight: 600,
              color: '#212121',
              ...titleProps?.sx,
            }}
            align={titleProps?.align || 'left'}
            {...titleProps}
          >
            {title}
          </Typography>

          {subtitle && (
            <Typography
              sx={{
                fontSize: '14px',
                fontWeight: 400,
                color: '#666666',
                mb: 2,
                ...subtitleProps?.sx,
              }}
              align={subtitleProps?.align || 'left'}
              {...subtitleProps}
            >
              {subtitle}
            </Typography>
          )}
        </Box>
        {
          <Box sx={{ display: 'flex', gap: 1 }}>
            {approvalStatus === true && (
              <>
                {rejectAll && (
                  <CustomButton
                    name="Not Recommended"
                    variant="outlined"
                    sx={{
                      textTransform: 'none',
                      fontWeight: 500,
                      fontSize: '14px',
                      backgroundColor: '#F04438',
                      borderColor: '#F04438',
                      borderRadius: '8px',
                     minWidth: '100px',
                      height: '47px',
                      color: '#FFFFFF',
                      padding: '12px 24px',
                    }}
                    action={rejectAll}
                  />
                )}

                {acceptAll && (
                  <CustomButton
                    name="Recommended "
                    variant="outlined"
                    sx={{
                      textTransform: 'none',
                      color: '#FFFFFF',
                      fontWeight: 500,
                      fontSize: '14px',
                      borderColor: '#099956',
                      borderRadius: '8px',
                      backgroundColor: '#099956',
                      width: '127px',
                      height: '47px',
                      padding: '12px 24px',
                    }}
                    action={acceptAll}
                  />
                )}

                {selectAll && (
                  <CustomButton
                    name="Select All"
                    variant="outlined"
                    sx={{
                      textTransform: 'none',
                      color: '#212121',
                      fontWeight: 500,
                      fontSize: '14px',
                      borderColor: '#666666',
                      borderRadius: '8px',
                      backgroundColor: '#FFFFFF',
                      width: '127px',
                      height: '47px',
                      padding: '12px 24px',
                    }}
                    action={selectAll}
                  />
                )}
              </>
           ) 
             } 

            <Box>
              {textField && (
                <TextField
                  placeholder="Search by SO Name"
                  size="small"
                  // value={search}
                  // onChange={(e) => setSearch(e.target.value)}
                  InputProps={{
                    startAdornment: (
                      <Box
                        sx={{
                          display: 'flex',
                          alignItems: 'center',
                          mr: 1, // spacing between icon and input text
                        }}
                      >
                        <SearchPaymentIcon />
                      </Box>
                    ),
                  }}
                  sx={{
                    width: '259px',
                    height: '40px',
                    borderRadius: '8px',
                    fontSize: '14px',
                    fontWeight: '400',
                  }}
                />
              )}
            </Box>
            {select && (
              <Box>
                <SelectOpt
                  title={'Academic Year'}
                  onChange={(value: string) => actionSelect(value)}
                  listArray={listArray}
                  value={selectOpt}
                />
              </Box>
            )}
          </Box>
        }
      </Box>

      {showDivider && <Divider sx={dividerSx} />}
      {children}
    </Card>
  );
};

export default InfoCardWrapper;
