import React from 'react';
import { Box, Typography, IconButton } from '@mui/material';
import { ArrowBack } from '@mui/icons-material';
import BreadCrumb from '../../atom/breadcrumb/BreadCrumb';
import SelectOpt from '../../atom/selectopt/SelectOpt';
import CustomButton from '../../atom/button/CustomButton';
import { instituteService } from '../../../services/institute/instituteService';

interface CandidateValidationHeaderProps {
  // breadcrumbData?: string[];
  breadcrumbData?: { title: string; link: string }[];
  title?: string;
  subtitle?: any;
  messageTitle?: string;
  messageText?: string;
  children?: any;
  showYearOption?: any;
  showBtn?: any;
  btnName?: any;
  action?: any;
  selectOpt?: any;
  actionSelect?: any;
  sx?: any;
  btnVariant?: any;
  academicYear?: any;
  setAcademicYear?: any;
  modalOpen?: any;
  setModalOpen?: any;
  categoryOption?: any;
  showYearTitle?: any;
  categoryTitle?: any;
  showBackButton?: boolean;
  onBackClick?: () => void;
  boldText?:string;
}

const TitleHeader: React.FC<CandidateValidationHeaderProps> = ({
  breadcrumbData,
  title = '',
  subtitle = '',
  showYearTitle,
  categoryTitle,
  showYearOption = false,
  showBtn = false,
  btnName,
  action,
  selectOpt,
  actionSelect,
  btnVariant,
  sx,
  categoryOption,
  showBackButton = false,
  onBackClick,boldText,
}) => {
  const { academicDetailsResponse } = instituteService();
  return (
    <>
      <Box mb={2}>
        <BreadCrumb breadcrumbData={breadcrumbData || []} />
      </Box>

      <Box
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        mb={2}
      >
        <Box display="flex" alignItems="center" gap={1}>
          {showBackButton && (
            <IconButton onClick={onBackClick} size="small">
              <ArrowBack />
            </IconButton>
          )}
          <Box>
            <Typography sx={{ fontSize: '20px', fontWeight: 600 }}>
              {title}
            </Typography>
            <Typography
              sx={{ color: '#666666', fontSize: '14px', fontWeight: 400 }}
            >

              {
                boldText&&(
                  <span style={{ fontWeight: 700 }}>{boldText}</span> 

                )
              }
             
             
              {subtitle}
            </Typography>
          </Box>
        </Box>

        <Box sx={{ display: 'flex' }}>
          <Box>
            {showYearOption ? (
              <SelectOpt
                title={showYearTitle}
                onChange={(value: string) => actionSelect?.(value)}
                listArray={academicDetailsResponse}
                value={selectOpt}
              />
            ) : showBtn ? (
              <CustomButton
                name={btnName || 'Submit'}
                sx={sx}
                action={() => action?.()}
                variant={btnVariant}
              />
            ) : null}
          </Box>

          <Box>
            {showYearOption && categoryOption && (
              <SelectOpt
                title={categoryTitle}
                onChange={(value: string) => actionSelect?.(value)}
                listArray={academicDetailsResponse}
                value={selectOpt}
              />
            )}
          </Box>
        </Box>
      </Box>
    </>
  );
};

export default TitleHeader;